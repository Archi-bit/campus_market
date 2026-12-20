from django.urls import path
from .views import (
    ConversationListCreateView,
    ConversationMarkReadView,
    ConversationMessagesView,
    WebSocketTicketView,
)

urlpatterns = [
    path("chats/", ConversationListCreateView.as_view(), name="chat-list"),
    path("chats/ws-ticket/", WebSocketTicketView.as_view(), name="chat-ws-ticket"),
    path("chats/<uuid:conversation_id>/messages/", ConversationMessagesView.as_view(), name="chat-messages"),
    path("chats/<uuid:conversation_id>/read/", ConversationMarkReadView.as_view(), name="chat-read"),
]
