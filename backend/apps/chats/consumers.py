import json
import time
from collections import deque

from channels.db import database_sync_to_async
from channels.generic.websocket import AsyncWebsocketConsumer
from django.utils import timezone

from .models import Conversation, Message

MAX_MESSAGE_LENGTH = 2000
WS_RATE_LIMIT_MAX_MSGS = 20
WS_RATE_LIMIT_WINDOW_SEC = 10.0


def serialize_message_ws(msg: Message) -> dict:
    """Strictly JSON-serializable payload (all UUIDs converted to str)."""
    return {
        "id": str(msg.id),
        "conversation": str(msg.conversation_id),
        "sender_id": str(msg.sender_id),
        "body": msg.body,
        "attachment_url": msg.attachment.url if msg.attachment else "",
        "is_read": bool(msg.is_read),
        "created_at": msg.created_at.isoformat(),
    }


class ChatConsumer(AsyncWebsocketConsumer):
    """Real-time 1-on-1 conversation WebSocket: instant messages, typing indicator, and read receipts."""

    async def connect(self):
        self.conversation_id = str(self.scope["url_route"]["kwargs"]["conversation_id"])
        self.room_group_name = f"chat_{self.conversation_id}"
        self._msg_timestamps: deque[float] = deque()
        user = self.scope.get("user")

        if not user or not user.is_authenticated:
            await self.close(code=4001)
            return

        members = await self._get_members(self.conversation_id)
        if not members or str(user.id) not in members:
            await self.close(code=4003)
            return

        self.member_ids = members
        await self.channel_layer.group_add(self.room_group_name, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        if hasattr(self, "room_group_name"):
            await self.channel_layer.group_discard(self.room_group_name, self.channel_name)

    def _allow_message_rate(self) -> bool:
        now = time.monotonic()
        while self._msg_timestamps and now - self._msg_timestamps[0] > WS_RATE_LIMIT_WINDOW_SEC:
            self._msg_timestamps.popleft()
        if len(self._msg_timestamps) >= WS_RATE_LIMIT_MAX_MSGS:
            return False
        self._msg_timestamps.append(now)
        return True

    async def receive(self, text_data=None, bytes_data=None):
        if not text_data or len(text_data) > 8192:
            return
        try:
            payload = json.loads(text_data)
        except json.JSONDecodeError:
            return

        event_type = payload.get("type", "message")
        user_id = str(self.scope["user"].id)

        if event_type == "typing":
            await self.channel_layer.group_send(
                self.room_group_name,
                {
                    "type": "chat.typing",
                    "sender_id": user_id,
                    "is_typing": bool(payload.get("is_typing", False)),
                },
            )
            return

        if event_type == "read":
            updated = await self._mark_read(self.conversation_id, user_id)
            if updated > 0:
                await self.channel_layer.group_send(
                    self.room_group_name,
                    {"type": "chat.read", "reader_id": user_id, "conversation_id": self.conversation_id},
                )
            return

        body = (payload.get("body") or "").strip()
        if not body:
            return
        if len(body) > MAX_MESSAGE_LENGTH:
            await self.send(
                text_data=json.dumps(
                    {"type": "error", "detail": f"Message cannot exceed {MAX_MESSAGE_LENGTH} characters."}
                )
            )
            return
        if not self._allow_message_rate():
            await self.send(text_data=json.dumps({"type": "error", "detail": "Too many messages. Please slow down."}))
            return

        msg_data, member_ids = await self._save_message(self.conversation_id, user_id, body)
        await self.channel_layer.group_send(
            self.room_group_name,
            {"type": "chat.message", "message": msg_data},
        )
        # Notify both participants on their global user channels so chat lists & unread badges update live
        for uid in member_ids:
            await self.channel_layer.group_send(
                f"user_{uid}",
                {
                    "type": "notify.message",
                    "conversation_id": self.conversation_id,
                    "message": msg_data,
                },
            )

    async def chat_message(self, event):
        await self.send(text_data=json.dumps({"type": "message", "message": event["message"]}))

    async def chat_typing(self, event):
        if event["sender_id"] == str(self.scope["user"].id):
            return
        await self.send(
            text_data=json.dumps(
                {"type": "typing", "sender_id": event["sender_id"], "is_typing": event["is_typing"]}
            )
        )

    async def chat_read(self, event):
        await self.send(
            text_data=json.dumps(
                {
                    "type": "read",
                    "reader_id": event["reader_id"],
                    "conversation_id": event["conversation_id"],
                }
            )
        )

    @database_sync_to_async
    def _get_members(self, conv_id: str):
        conv = Conversation.objects.filter(id=conv_id).values("buyer_id", "seller_id").first()
        if not conv:
            return None
        return [str(conv["buyer_id"]), str(conv["seller_id"])]

    @database_sync_to_async
    def _save_message(self, conv_id: str, user_id: str, body: str):
        conv = Conversation.objects.get(id=conv_id)
        msg = Message.objects.create(conversation=conv, sender_id=user_id, body=body)
        conv.last_message_preview = body[:240]
        conv.last_message_at = timezone.now()
        conv.save(update_fields=["last_message_preview", "last_message_at"])
        return serialize_message_ws(msg), [str(conv.buyer_id), str(conv.seller_id)]

    @database_sync_to_async
    def _mark_read(self, conv_id: str, user_id: str) -> int:
        return (
            Message.objects.filter(conversation_id=conv_id, is_read=False)
            .exclude(sender_id=user_id)
            .update(is_read=True)
        )


class UserNotificationConsumer(AsyncWebsocketConsumer):
    """Per-user WebSocket for real-time unread chat badges and live conversation list updates across all pages."""

    async def connect(self):
        user = self.scope.get("user")
        if not user or not user.is_authenticated:
            await self.close(code=4001)
            return

        self.user_group = f"user_{user.id}"
        await self.channel_layer.group_add(self.user_group, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        if hasattr(self, "user_group"):
            await self.channel_layer.group_discard(self.user_group, self.channel_name)

    async def notify_message(self, event):
        await self.send(
            text_data=json.dumps(
                {
                    "type": "new_message",
                    "conversation_id": str(event["conversation_id"]),
                    "message": event["message"],
                }
            )
        )
