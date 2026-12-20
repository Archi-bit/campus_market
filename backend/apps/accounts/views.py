import hashlib
import hmac
import re
import secrets
import time
import uuid

from django.conf import settings
from django.contrib.auth.hashers import make_password
from django.core.cache import cache
from django.shortcuts import get_object_or_404
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token as google_id_token
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken

from apps.universities.models import University

from .email_utils import send_verification_otp_email
from .models import User
from .serializers import (
    ChangePasswordSerializer,
    GoogleOAuthSerializer,
    LoginSerializer,
    LogoutSerializer,
    MeSerializer,
    OnboardingSerializer,
    PublicUserSerializer,
    RegisterSerializer,
    TelegramAuthSerializer,
    VerifyUniversityEmailSerializer,
)

# Precomputed dummy hash to prevent timing-based account enumeration on login
_DUMMY_HASH = make_password("campus-market-timing-mitigation-placeholder")
TELEGRAM_AUTH_MAX_AGE_SECONDS = 86400  # 24h anti-replay window
OTP_TTL_SECONDS = 600  # 10 minutes
OTP_MAX_ATTEMPTS = 5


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


def _unique_username_from_email(email: str) -> str:
    base_username = re.sub(r"[^a-zA-Z0-9_]", "_", email.split("@")[0])[:24] or "student"
    username = base_username
    if User.objects.filter(username=username).exists():
        username = f"{base_username}_{uuid.uuid4().hex[:6]}"
    return username


def _verify_telegram_hmac(data: dict, bot_token: str) -> bool:
    received_hash = data.get("hash", "")
    if not received_hash:
        return False
    auth_date = data.get("auth_date")
    if auth_date is None:
        return False
    try:
        age = abs(int(time.time()) - int(auth_date))
    except (TypeError, ValueError):
        return False
    if age > TELEGRAM_AUTH_MAX_AGE_SECONDS:
        return False

    check_fields = {k: str(v) for k, v in data.items() if k != "hash" and v not in (None, "")}
    data_check_string = "\n".join(f"{k}={v}" for k, v in sorted(check_fields.items()))
    secret_key = hashlib.sha256(bot_token.encode()).digest()
    computed = hmac.new(secret_key, data_check_string.encode(), hashlib.sha256).hexdigest()
    return hmac.compare_digest(computed, str(received_hash))


def _issue_email_otp(user: User, email: str) -> str:
    otp = f"{secrets.randbelow(1_000_000):06d}"
    cache.set(
        f"verify_otp:{user.id}",
        {"email": email, "code": otp, "attempts": 0},
        timeout=OTP_TTL_SECONDS,
    )
    send_verification_otp_email(email, otp)
    return otp


class RegisterView(APIView):
    """
    Create a new Campus Market account with email + strong password.
    - University domain email: auto-assigns university (and sends 6-digit verification code for Verified badge).
    - Personal email: requires university selection (either in form or on /onboarding).
    """

    permission_classes = [AllowAny]
    throttle_scope = "auth"

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data["email"]
        password = serializer.validated_data["password"]
        full_name = (serializer.validated_data.get("full_name") or "").strip()
        selected_uni = serializer.validated_data.get("university_slug")

        matched_uni = University.match_email_domain(email)
        assigned_uni = matched_uni or selected_uni

        user = User(
            username=_unique_username_from_email(email),
            email=email,
            full_name=full_name or _name_from_email(email),
            university=assigned_uni,
            is_verified_student=False,
            verified_email="",
        )
        user.set_password(password)
        user.save()

        payload = _issue_jwt_payload(user)
        if matched_uni:
            otp = _issue_email_otp(user, email)
            payload["verification_sent"] = True
            if settings.DEBUG:
                payload["dev_verification_code"] = otp
        return Response(payload, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    """Authenticate an existing account with email + password and issue JWT tokens."""

    permission_classes = [AllowAny]
    throttle_scope = "auth"

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        email = serializer.validated_data["email"].strip().lower()
        password = serializer.validated_data["password"]

        user = User.objects.filter(email__iexact=email).first()
        if user is None:
            # Constant-time dummy check to mitigate timing-based account enumeration
            User(password=_DUMMY_HASH).check_password(password)
            return Response(
                {"detail": "Invalid email or password."},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        if not user.is_active or not user.check_password(password):
            return Response(
                {"detail": "Invalid email or password."},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        return Response(_issue_jwt_payload(user), status=status.HTTP_200_OK)


class LogoutView(APIView):
    """Revoke (blacklist) a refresh token so the session cannot be renewed."""

    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = LogoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            token = RefreshToken(serializer.validated_data["refresh"])
            token.blacklist()
        except TokenError:
            return Response({"detail": "Invalid or expired refresh token."}, status=status.HTTP_400_BAD_REQUEST)
        return Response({"detail": "Logged out."}, status=status.HTTP_200_OK)


class ChangePasswordView(APIView):
    """Authenticated user updates their password."""

    permission_classes = [IsAuthenticated]
    throttle_scope = "auth"

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = request.user
        current = serializer.validated_data.get("current_password") or ""
        if user.has_usable_password():
            if not current or not user.check_password(current):
                return Response(
                    {"detail": "Current password is incorrect."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
        elif current:
            return Response(
                {"detail": "This account has no password set yet. Leave current password empty to create one."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        user.set_password(serializer.validated_data["new_password"])
        user.save(update_fields=["password"])
        return Response({"detail": "Password updated successfully.", "has_password": True}, status=status.HTTP_200_OK)


class GmailAuthView(APIView):
    """
    Production-safe Google OAuth2 sign-in.
    Strictly verifies a cryptographic Google ID token against GOOGLE_CLIENT_ID.
    Passwordless bare-email sign-in is disabled to prevent account takeover.
    """

    permission_classes = [AllowAny]
    throttle_scope = "auth"

    def post(self, request):
        if not settings.GOOGLE_CLIENT_ID:
            return Response(
                {"detail": "Google OAuth is not configured on this server. Please use email and password sign-in."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        serializer = GoogleOAuthSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        token = serializer.validated_data["id_token"]
        full_name = (serializer.validated_data.get("full_name") or "").strip()

        try:
            idinfo = google_id_token.verify_oauth2_token(
                token,
                google_requests.Request(),
                settings.GOOGLE_CLIENT_ID,
            )
        except ValueError:
            return Response({"detail": "Invalid Google ID token."}, status=status.HTTP_400_BAD_REQUEST)

        if not idinfo.get("email_verified"):
            return Response({"detail": "Google account email is not verified."}, status=status.HTTP_403_FORBIDDEN)

        email = (idinfo.get("email") or "").strip().lower()
        if not email:
            return Response({"detail": "Valid email is required."}, status=status.HTTP_400_BAD_REQUEST)

        full_name = full_name or idinfo.get("name", "")
        avatar_url = idinfo.get("picture", "")

        matched_uni = University.match_email_domain(email)
        user = User.objects.filter(email__iexact=email).first()

        if user is None:
            user = User.objects.create(
                username=_unique_username_from_email(email),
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
            if not user.is_active:
                return Response({"detail": "Account is disabled."}, status=status.HTTP_403_FORBIDDEN)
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
    Sign in via Telegram Login Widget (HMAC-SHA256 + 24h anti-replay auth_date verified
    when TELEGRAM_BOT_TOKEN is set; fails closed in production).
    """

    permission_classes = [AllowAny]
    throttle_scope = "auth"

    def post(self, request):
        serializer = TelegramAuthSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        if settings.TELEGRAM_BOT_TOKEN:
            if not _verify_telegram_hmac(request.data, settings.TELEGRAM_BOT_TOKEN):
                return Response({"detail": "Invalid or expired Telegram signature."}, status=status.HTTP_403_FORBIDDEN)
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
        elif not user.is_active:
            return Response({"detail": "Account is disabled."}, status=status.HTTP_403_FORBIDDEN)

        return Response(_issue_jwt_payload(user), status=status.HTTP_200_OK)


class OnboardingView(APIView):
    """Save mandatory university choice for personal email / Telegram users."""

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
    """
    2-step OTP verification for the Verified Student badge:
    1. POST {"email": "name@alatoo.edu.kg"} -> sends a 6-digit OTP code via email (10 min TTL).
    2. POST {"email": "name@alatoo.edu.kg", "code": "123456"} -> verifies OTP and grants Verified badge.
    """

    permission_classes = [IsAuthenticated]
    throttle_scope = "auth"

    def post(self, request):
        serializer = VerifyUniversityEmailSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data["email"].strip().lower()
        code = (serializer.validated_data.get("code") or "").strip()

        uni = University.match_email_domain(email)
        if not uni:
            return Response(
                {
                    "detail": "Email domain does not match any supported university (@alatoo.edu.kg, @auca.kg, @krsu.edu.kg, @kstu.kg, @bsu.kg)."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        if User.objects.filter(verified_email__iexact=email).exclude(id=request.user.id).exists():
            return Response(
                {"detail": "This university email is already verified by another account."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        cache_key = f"verify_otp:{request.user.id}"

        # Step 1: Issue 6-digit OTP code
        if not code:
            otp = _issue_email_otp(request.user, email)
            resp = {
                "status": "code_sent",
                "email": email,
                "detail": "Verification code sent to your university email.",
            }
            if settings.DEBUG:
                resp["dev_code"] = otp
            return Response(resp, status=status.HTTP_200_OK)

        # Step 2: Confirm OTP code
        record = cache.get(cache_key)
        if not record or record.get("email") != email:
            return Response(
                {"detail": "Verification code expired or not requested for this email."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if record.get("attempts", 0) >= OTP_MAX_ATTEMPTS:
            cache.delete(cache_key)
            return Response(
                {"detail": "Too many failed attempts. Request a new verification code."},
                status=status.HTTP_429_TOO_MANY_REQUESTS,
            )

        if not hmac.compare_digest(str(record["code"]), code):
            record["attempts"] = record.get("attempts", 0) + 1
            cache.set(cache_key, record, timeout=OTP_TTL_SECONDS)
            return Response({"detail": "Invalid verification code."}, status=status.HTTP_400_BAD_REQUEST)

        cache.delete(cache_key)
        user = request.user
        user.is_verified_student = True
        user.verified_email = email
        user.university = uni
        user.save(update_fields=["is_verified_student", "verified_email", "university"])
        return Response({"status": "verified", "user": MeSerializer(user).data}, status=status.HTTP_200_OK)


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
        user = get_object_or_404(User, id=user_id, is_active=True)
        return Response(PublicUserSerializer(user).data)
