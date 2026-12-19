from django.conf import settings
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Category, University
from .serializers import CategorySerializer, UniversitySerializer


class MetaView(APIView):
    """Public metadata endpoint for web & mobile clients (universities, categories, enums, support contacts)."""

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
                "support": {
                    "phone": settings.SUPPORT_PHONE,
                    "tel": "tel:+996709928235",
                    "whatsapp_url": settings.SUPPORT_WHATSAPP_URL,
                },
            }
        )
