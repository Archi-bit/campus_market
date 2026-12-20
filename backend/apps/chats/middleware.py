from urllib.parse import parse_qs

from channels.db import database_sync_to_async
from django.conf import settings
from django.contrib.auth.models import AnonymousUser
from django.core.cache import cache
from rest_framework_simplejwt.tokens import AccessToken

from apps.accounts.models import User


@database_sync_to_async
def _get_user_from_ticket(ticket: str):
    key = f"ws_ticket:{ticket}"
    user_id = cache.get(key)
    if not user_id:
        return AnonymousUser()
    cache.delete(key)  # Single-use ticket
    try:
        return User.objects.get(id=user_id, is_active=True)
    except User.DoesNotExist:
        return AnonymousUser()


@database_sync_to_async
def _get_user_from_token(raw_token: str):
    try:
        token = AccessToken(raw_token)
        return User.objects.get(id=token["user_id"], is_active=True)
    except Exception:
        return AnonymousUser()


class JWTAuthMiddleware:
    """
    ASGI middleware authenticating WebSocket connections.
    - Production & preferred path: single-use short-lived ?ticket=<ticket> (never exposes JWT in URLs/logs).
    - Dev/test fallback: ?token=<jwt> allowed only when DEBUG=True or running automated tests.
    """

    def __init__(self, app):
        self.app = app

    async def __call__(self, scope, receive, send):
        qs = parse_qs(scope.get("query_string", b"").decode("utf-8"))
        ticket_list = qs.get("ticket")
        token_list = qs.get("token")

        if ticket_list:
            scope["user"] = await _get_user_from_ticket(ticket_list[0])
        elif token_list and (settings.DEBUG or getattr(settings, "RUNNING_TESTS", False)):
            scope["user"] = await _get_user_from_token(token_list[0])
        else:
            scope["user"] = AnonymousUser()

        return await self.app(scope, receive, send)
