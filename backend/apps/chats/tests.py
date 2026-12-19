from channels.testing import WebsocketCommunicator
from django.core.management import call_command
from django.test import TransactionTestCase
from rest_framework_simplejwt.tokens import AccessToken

from apps.accounts.models import User
from apps.chats.models import Conversation
from config.asgi import application


class RealtimeChatWebSocketTests(TransactionTestCase):
    def setUp(self):
        call_command("seed_campus_data")
        self.buyer = User.objects.get(email="alina.e@alatoo.edu.kg")
        self.seller = User.objects.get(email="aizhan.s@alatoo.edu.kg")
        self.conv = Conversation.objects.filter(buyer=self.buyer, seller=self.seller).first()
        self.buyer_token = str(AccessToken.for_user(self.buyer))
        self.seller_token = str(AccessToken.for_user(self.seller))

    async def test_two_users_realtime_messages_typing_read_and_notifications(self):
        c_buyer = WebsocketCommunicator(application, f"/ws/chats/{self.conv.id}/?token={self.buyer_token}")
        c_seller = WebsocketCommunicator(application, f"/ws/chats/{self.conv.id}/?token={self.seller_token}")
        n_seller = WebsocketCommunicator(application, f"/ws/notifications/?token={self.seller_token}")

        ok1, _ = await c_buyer.connect()
        ok2, _ = await c_seller.connect()
        ok3, _ = await n_seller.connect()
        self.assertTrue(ok1 and ok2 and ok3)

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

        # 3. Real-time read receipt
        await c_seller.send_json_to({"type": "read"})
        read_evt = await c_buyer.receive_json_from()
        self.assertEqual(read_evt["type"], "read")
        self.assertEqual(read_evt["reader_id"], str(self.seller.id))

        await c_buyer.disconnect()
        await c_seller.disconnect()
        await n_seller.disconnect()
