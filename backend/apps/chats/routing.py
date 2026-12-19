from django.urls import re_path
from .consumers import ChatConsumer, UserNotificationConsumer

websocket_urlpatterns = [
    re_path(r"^ws/chats/(?P<conversation_id>[0-9a-f-]+)/$", ChatConsumer.as_asgi()),
    re_path(r"^ws/notifications/$", UserNotificationConsumer.as_asgi()),
]
