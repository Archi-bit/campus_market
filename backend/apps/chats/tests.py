import secrets

from channels.testing import WebsocketCommunicator
from django.core.cache import cache
from django.core.management import call_command
from django.test import TransactionTestCase

from apps.accounts.models import User
from apps.chats.models import Conversation
from config.asgi import application


class RealtimeChatWebSocketTests(TransactionTestCase):
    def setUp(self):
        call_command("seed_campus_data")
        self.buyer = User.objects.get(email="alina.e@alatoo.edu.kg")
        self.seller = User.objects.get(email="aizhan.s@alatoo.edu.kg")
        self.stranger = User.objects.get(email="timur.k@alatoo.edu.kg")
        self.conv = Conversation.objects.filter(buyer=self.buyer, seller=self.seller).first()

    def _issue_ticket(self, user: User) -> str:
        t = secrets.token_urlsafe(32)
        cache.set(f"ws_ticket:{t}", str(user.id), timeout=30)
        return t

    async def test_two_users_realtime_messages_typing_read_notifications_and_ticket_security(self):
        origin_headers = [(b"origin", b"http://localhost:3000")]

        buyer_ticket = self._issue_ticket(self.buyer)
        seller_ticket = self._issue_ticket(self.seller)
        notif_ticket = self._issue_ticket(self.seller)
        stranger_ticket = self._issue_ticket(self.stranger)

        c_buyer = WebsocketCommunicator(
            application, f"/ws/chats/{self.conv.id}/?ticket={buyer_ticket}", headers=origin_headers
        )
        c_seller = WebsocketCommunicator(
            application, f"/ws/chats/{self.conv.id}/?ticket={seller_ticket}", headers=origin_headers
        )
        n_seller = WebsocketCommunicator(
            application, f"/ws/notifications/?ticket={notif_ticket}", headers=origin_headers
        )

        ok1, _ = await c_buyer.connect()
        ok2, _ = await c_seller.connect()
        ok3, _ = await n_seller.connect()
        self.assertTrue(ok1 and ok2 and ok3)

        # Single-use ticket cannot be replayed
        replay = WebsocketCommunicator(
            application, f"/ws/chats/{self.conv.id}/?ticket={buyer_ticket}", headers=origin_headers
        )
        ok_replay, _ = await replay.connect()
        self.assertFalse(ok_replay)

        # Stranger cannot join private conversation
        c_stranger = WebsocketCommunicator(
            application, f"/ws/chats/{self.conv.id}/?ticket={stranger_ticket}", headers=origin_headers
        )
        ok_stranger, _ = await c_stranger.connect()
        self.assertFalse(ok_stranger)

        # Evil cross-site origin rejected by AllowedHostsOriginValidator
        bad_origin_ticket = self._issue_ticket(self.buyer)
        c_evil = WebsocketCommunicator(
            application,
            f"/ws/chats/{self.conv.id}/?ticket={bad_origin_ticket}",
            headers=[(b"origin", b"https://evil-attacker.example")],
        )
        ok_evil, _ = await c_evil.connect()
        self.assertFalse(ok_evil)

        # 1. Typing indicator
        await c_buyer.send_json_to({"type": "typing", "is_typing": True})
        typing_evt = await c_seller.receive_json_from()
        self.assertEqual(typing_evt["type"], "typing")
        self.assertTrue(typing_evt["is_typing"])

        # 2. Real-time chat message + user-level notification
        await c_buyer.send_json_to({"type": "message", "body": "Real-time WS hello!"})
        msg_buyer = await c_buyer.receive_json_from()
        msg_seller = await c_seller.receive_json_from()
        notif_seller = await n_seller.receive_json_from()

        self.assertEqual(msg_buyer["message"]["body"], "Real-time WS hello!")
        self.assertEqual(msg_seller["message"]["body"], "Real-time WS hello!")
        self.assertEqual(notif_seller["type"], "new_message")
        self.assertEqual(notif_seller["conversation_id"], str(self.conv.id))

        # 3. Overlong message (>2000 chars) rejected cleanly
        await c_buyer.send_json_to({"type": "message", "body": "x" * 2001})
        err_evt = await c_buyer.receive_json_from()
        self.assertEqual(err_evt["type"], "error")

        # 4. Real-time read receipt
        await c_seller.send_json_to({"type": "read"})
        read_evt = await c_buyer.receive_json_from()
        self.assertEqual(read_evt["type"], "read")
        self.assertEqual(read_evt["reader_id"], str(self.seller.id))

        await c_buyer.disconnect()
        await c_seller.disconnect()
        await n_seller.disconnect()
