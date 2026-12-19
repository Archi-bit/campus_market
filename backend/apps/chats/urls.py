from django.urls import path
from .views import ConversationListCreateView, ConversationMarkReadView, ConversationMessagesView

urlpatterns = [
    path("chats/", ConversationListCreateView.as_view(), name="chat-list"),
    path("chats/<uuid:conversation_id>/messages/", ConversationMessagesView.as_view(), name="chat-messages"),
    path("chats/<uuid:conversation_id>/read/", ConversationMarkReadView.as_view(), name="chat-read"),
]
