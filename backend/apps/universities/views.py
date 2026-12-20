from django.conf import settings
from django.core.cache import cache
from django.db import connection
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Category, University
from .serializers import CategorySerializer, UniversitySerializer


class HealthCheckView(APIView):
    """
    Production healthcheck for Docker HEALTHCHECK and free UptimeRobot monitoring.
    Verifies both database connectivity and cache/Redis responsiveness.
    """

    permission_classes = [AllowAny]
    authentication_classes = []
    throttle_classes = []

    def get(self, request):
        db_ok = False
        cache_ok = False
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
                db_ok = cursor.fetchone()[0] == 1
        except Exception:
            db_ok = False

        try:
            cache.set("healthcheck_ping", "pong", timeout=15)
            cache_ok = cache.get("healthcheck_ping") == "pong"
        except Exception:
            cache_ok = False

        healthy = db_ok and cache_ok
        return Response(
            {
                "status": "ok" if healthy else "degraded",
                "db": "ok" if db_ok else "error",
                "cache": "ok" if cache_ok else "error",
            },
            status=status.HTTP_200_OK if healthy else status.HTTP_503_SERVICE_UNAVAILABLE,
        )


class MetaView(APIView):
    """Public metadata endpoint for web & mobile clients (universities, categories, enums, auth config, support)."""

    permission_classes = [AllowAny]

    def get(self, request):
        return Response(
            {
                "universities": UniversitySerializer(University.objects.all(), many=True).data,
                "categories": CategorySerializer(Category.objects.all(), many=True).data,
                "deal_types": [
                    {"id": "sell", "en": "Sell", "ru": "Продажа"},
                    {"id": "swap", "en": "Swap", "ru": "Обмен"},
                    {"id": "free", "en": "Free", "ru": "Даром"},
                ],
                "conditions": [
                    {"id": "new", "en": "New", "ru": "Новое"},
                    {"id": "like_new", "en": "Like new", "ru": "Как новое"},
                    {"id": "great", "en": "Great", "ru": "Отличное"},
                    {"id": "good", "en": "Good", "ru": "Хорошее"},
                    {"id": "fair", "en": "Fair", "ru": "Удовлетворительное"},
                ],
                "book_languages": [
                    {"id": "en", "en": "English", "ru": "Английский"},
                    {"id": "ru", "en": "Russian", "ru": "Русский"},
                    {"id": "kg", "en": "Kyrgyz", "ru": "Кыргызский"},
                    {"id": "other", "en": "Other", "ru": "Другой"},
                ],
                "auth": {
                    "google_client_id": settings.GOOGLE_CLIENT_ID,
                    "telegram_bot_username": settings.TELEGRAM_BOT_USERNAME,
                },
                "support": {
                    "phone": settings.SUPPORT_PHONE,
                    "tel": "tel:+996709928235",
                    "whatsapp_url": settings.SUPPORT_WHATSAPP_URL,
                },
            }
        )
