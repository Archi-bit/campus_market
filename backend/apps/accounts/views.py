import hashlib
import hmac
import re
import uuid

from django.conf import settings
from django.shortcuts import get_object_or_404
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token as google_id_token
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from apps.universities.models import University

from .models import User
from .serializers import (
    GmailAuthSerializer,
    MeSerializer,
    OnboardingSerializer,
    PublicUserSerializer,
    TelegramAuthSerializer,
    VerifyUniversityEmailSerializer,
)


def _issue_jwt_payload(user: User) -> dict:
    refresh = RefreshToken.for_user(user)
    return {
        "access": str(refresh.access_token),
        "refresh": str(refresh),
        "needs_onboarding": user.university_id is None,
        "user": MeSerializer(user).data,
    }


def _name_from_email(email: str) -> str:
    local = email.split("@")[0]
    cleaned = re.sub(r"[._-]+", " ", local).strip()
    return " ".join(w.capitalize() for w in cleaned.split()) or "Campus Student"


def _verify_telegram_hmac(data: dict, bot_token: str) -> bool:
    received_hash = data.get("hash", "")
    if not received_hash:
        return False
    check_fields = {k: str(v) for k, v in data.items() if k != "hash" and v not in (None, "")}
    data_check_string = "\n".join(f"{k}={v}" for k, v in sorted(check_fields.items()))
    secret_key = hashlib.sha256(bot_token.encode()).digest()
    computed = hmac.new(secret_key, data_check_string.encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(computed, received_hash)


class GmailAuthView(APIView):
    """
    Sign in via university or personal Gmail (or Google OAuth id_token).
    - University domain (@alatoo.edu.kg, @auca.kg, etc.): auto-assigns university + Verified Student badge.
    - Personal Gmail: requires mandatory university selection on /onboarding.
    """

    permission_classes = [AllowAny]

    def post(self, request):
        serializer = GmailAuthSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = (serializer.validated_data.get("email") or "").strip().lower()
        full_name = (serializer.validated_data.get("full_name") or "").strip()
        avatar_url = ""
        token = serializer.validated_data.get("id_token")

        if token and settings.GOOGLE_CLIENT_ID:
            try:
                idinfo = google_id_token.verify_oauth2_token(
                    token,
                    google_requests.Request(),
                    settings.GOOGLE_CLIENT_ID,
                )
                email = (idinfo.get("email") or "").strip().lower()
                full_name = full_name or idinfo.get("name", "")
                avatar_url = idinfo.get("picture", "")
            except ValueError:
                return Response({"detail": "Invalid Google ID token."}, status=status.HTTP_400_BAD_REQUEST)

        if not email:
            return Response({"detail": "Valid email is required."}, status=status.HTTP_400_BAD_REQUEST)

        matched_uni = University.match_email_domain(email)
        user = User.objects.filter(email__iexact=email).first()

        if user is None:
            base_username = re.sub(r"[^a-zA-Z0-9_]", "_", email.split("@")[0])[:24] or "student"
            username = base_username
            if User.objects.filter(username=username).exists():
                username = f"{base_username}_{uuid.uuid4().hex[:6]}"
            user = User.objects.create(
                username=username,
                email=email,
                full_name=full_name or _name_from_email(email),
                avatar_url=avatar_url,
                university=matched_uni,
                is_verified_student=matched_uni is not None,
                verified_email=email if matched_uni else "",
            )
            user.set_unusable_password()
            user.save()
        else:
            updated = False
            if matched_uni and not user.is_verified_student:
                user.is_verified_student = True
                user.verified_email = email
                if user.university_id is None:
                    user.university = matched_uni
                updated = True
            if full_name and not user.full_name:
                user.full_name = full_name
                updated = True
            if updated:
                user.save()

        return Response(_issue_jwt_payload(user), status=status.HTTP_200_OK)


class TelegramAuthView(APIView):
    """
    Sign in via Telegram Login Widget (HMAC-SHA256 verified when TELEGRAM_BOT_TOKEN is set).
    Always requires mandatory university selection on /onboarding for new users.
    """

    permission_classes = [AllowAny]

    def post(self, request):
        serializer = TelegramAuthSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        if settings.TELEGRAM_BOT_TOKEN:
            if not _verify_telegram_hmac(request.data, settings.TELEGRAM_BOT_TOKEN):
                return Response({"detail": "Invalid Telegram signature."}, status=status.HTTP_403_FORBIDDEN)
        elif not settings.DEBUG:
            return Response({"detail": "Telegram login is not configured."}, status=status.HTTP_503_SERVICE_UNAVAILABLE)

        tg_id = data.get("id") or 996709001
        tg_username = data.get("username") or "campus_tg_student"
        full_name = f"{data.get('first_name', '')} {data.get('last_name', '')}".strip() or "Telegram Student"

        user = User.objects.filter(telegram_id=tg_id).first()
        if user is None:
            username = f"tg_{tg_id}"
            user = User.objects.create(
                username=username,
                full_name=full_name,
                telegram_id=tg_id,
                telegram_username=tg_username,
                avatar_url=data.get("photo_url", ""),
                university=None,  # Mandatory university selection on onboarding
                is_verified_student=False,
            )
            user.set_unusable_password()
            user.save()

        return Response(_issue_jwt_payload(user), status=status.HTTP_200_OK)


class OnboardingView(APIView):
    """Save mandatory university choice for personal Gmail / Telegram users."""

    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = OnboardingSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = request.user
        user.university = serializer.validated_data["university_slug"]
        if serializer.validated_data.get("full_name"):
            user.full_name = serializer.validated_data["full_name"].strip()
        user.save(update_fields=["university", "full_name"])
        return Response({"needs_onboarding": False, "user": MeSerializer(user).data})


class VerifyUniversityEmailView(APIView):
    """Upgrade a personal Gmail or Telegram account to Verified Student via a campus email."""

    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = VerifyUniversityEmailSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data["email"].strip().lower()
        uni = University.match_email_domain(email)
        if not uni:
            return Response(
                {"detail": "Email domain does not match any supported university (@alatoo.edu.kg, @auca.kg, @krsu.edu.kg, @kstu.kg, @bsu.kg)."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        user = request.user
        user.is_verified_student = True
        user.verified_email = email
        user.university = uni
        user.save(update_fields=["is_verified_student", "verified_email", "university"])
        return Response({"user": MeSerializer(user).data})


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(MeSerializer(request.user).data)

    def patch(self, request):
        serializer = MeSerializer(request.user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class PublicUserDetailView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, user_id):
        user = get_object_or_404(User, id=user_id)
        return Response(PublicUserSerializer(user).data)
