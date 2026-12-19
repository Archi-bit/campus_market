import json

from channels.db import database_sync_to_async
from channels.generic.websocket import AsyncWebsocketConsumer
from django.utils import timezone

from .models import Conversation, Message


class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.conversation_id = self.scope["url_route"]["kwargs"]["conversation_id"]
        self.room_group_name = f"chat_{self.conversation_id}"
        user = self.scope.get("user")

        if not user or not user.is_authenticated:
            await self.close(code=4001)
            return

        is_member = await self._is_member(self.conversation_id, user.id)
        if not is_member:
            await self.close(code=4003)
            return

        await self.channel_layer.group_add(self.room_group_name, self.channel_name)
        await self.accept()

    async def disconnect(self, close_code):
        if hasattr(self, "room_group_name"):
            await self.channel_layer.group_discard(self.room_group_name, self.channel_name)

    async def receive(self, text_data=None, bytes_data=None):
        if not text_data:
            return
        try:
            payload = json.loads(text_data)
        except json.JSONDecodeError:
            return

        body = (payload.get("body") or "").strip()
        if not body:
            return

        msg_data = await self._save_message(self.conversation_id, self.scope["user"].id, body)
        await self.channel_layer.group_send(
            self.room_group_name,
            {"type": "chat.message", "message": msg_data},
        )

    async def chat_message(self, event):
        await self.send(text_data=json.dumps({"type": "message", "message": event["message"]}))

    @database_sync_to_async
    def _is_member(self, conv_id, user_id) -> bool:
        return Conversation.objects.filter(id=conv_id).filter(buyer_id=user_id).exists() or Conversation.objects.filter(
            id=conv_id, seller_id=user_id
        ).exists()

    @database_sync_to_async
    def _save_message(self, conv_id, user_id, body: str) -> dict:
        conv = Conversation.objects.get(id=conv_id)
        msg = Message.objects.create(conversation=conv, sender_id=user_id, body=body)
        conv.last_message_preview = body[:240]
        conv.last_message_at = timezone.now()
        conv.save(update_fields=["last_message_preview", "last_message_at"])
        return {
            "id": str(msg.id),
            "conversation_id": str(conv.id),
            "sender_id": str(msg.sender_id),
            "body": msg.body,
            "is_read": msg.is_read,
            "created_at": msg.created_at.isoformat(),
        }
