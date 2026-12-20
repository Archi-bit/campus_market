from urllib.parse import urlparse

from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from apps.universities.models import University
from apps.universities.serializers import UniversitySerializer

from .models import User


def _validate_http_url(value: str) -> str:
    if not value:
        return ""
    parsed = urlparse(value)
    if parsed.scheme not in ("http", "https"):
        raise serializers.ValidationError("Only http:// and https:// URLs are allowed.")
    return value


class PublicUserSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source="display_name", read_only=True)
    initials = serializers.CharField(read_only=True)
    university_slug = serializers.SerializerMethodField()
    university_short = serializers.SerializerMethodField()
    rating = serializers.FloatField(source="rating_avg", read_only=True)

    class Meta:
        model = User
        fields = [
            "id",
            "name",
            "initials",
            "avatar_url",
            "university_slug",
            "university_short",
            "is_verified_student",
            "rating",
            "reviews_count",
        ]

    def get_university_slug(self, obj):
        return obj.university.slug if obj.university else None

    def get_university_short(self, obj):
        return obj.university.short_name if obj.university else None


class MeSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source="display_name", read_only=True)
    initials = serializers.CharField(read_only=True)
    role = serializers.SerializerMethodField()
    university_detail = UniversitySerializer(source="university", read_only=True)
    university_slug = serializers.SlugRelatedField(
        source="university",
        slug_field="slug",
        queryset=University.objects.all(),
        required=False,
        allow_null=True,
    )
    needs_onboarding = serializers.SerializerMethodField()
    has_password = serializers.SerializerMethodField()
    rating = serializers.FloatField(source="rating_avg", read_only=True)
    stats = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "full_name",
            "name",
            "initials",
            "role",
            "is_staff",
            "avatar_url",
            "telegram_username",
            "university_slug",
            "university_detail",
            "is_verified_student",
            "verified_email",
            "preferred_locale",
            "needs_onboarding",
            "has_password",
            "rating",
            "reviews_count",
            "stats",
        ]
        read_only_fields = [
            "id",
            "username",
            "email",
            "role",
            "is_staff",
            "is_verified_student",
            "verified_email",
            "rating",
            "reviews_count",
        ]

    def validate_avatar_url(self, value: str) -> str:
        return _validate_http_url(value)

    def get_role(self, obj) -> str:
        if obj.is_superuser:
            return "admin"
        if obj.is_staff:
            return "moderator"
        return "student"

    def get_needs_onboarding(self, obj) -> bool:
        return obj.university_id is None

    def get_has_password(self, obj) -> bool:
        return obj.has_usable_password()

    def get_stats(self, obj) -> dict:
        return {
            "active_listings": obj.listings.filter(status="active").count(),
            "sold_listings": obj.listings.filter(status="sold").count(),
            "favorites": obj.favorites.count(),
        }


class RegisterSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=8, max_length=128)
    password_confirm = serializers.CharField(write_only=True, min_length=8, max_length=128)
    full_name = serializers.CharField(required=False, allow_blank=True, max_length=120)
    university_slug = serializers.SlugRelatedField(
        slug_field="slug",
        queryset=University.objects.all(),
        required=False,
        allow_null=True,
    )

    def validate_email(self, value: str) -> str:
        clean = value.strip().lower()
        if User.objects.filter(email__iexact=clean).exists():
            raise serializers.ValidationError("An account with this email already exists.")
        return clean

    def validate(self, attrs):
        if attrs["password"] != attrs["password_confirm"]:
            raise serializers.ValidationError({"password_confirm": "Passwords do not match."})
        validate_password(attrs["password"])
        return attrs


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, max_length=128)


class LogoutSerializer(serializers.Serializer):
    refresh = serializers.CharField(write_only=True)


class ChangePasswordSerializer(serializers.Serializer):
    current_password = serializers.CharField(write_only=True, required=False, allow_blank=True, max_length=128)
    new_password = serializers.CharField(write_only=True, min_length=8, max_length=128)
    new_password_confirm = serializers.CharField(write_only=True, min_length=8, max_length=128)

    def validate(self, attrs):
        if attrs["new_password"] != attrs["new_password_confirm"]:
            raise serializers.ValidationError({"new_password_confirm": "Passwords do not match."})
        validate_password(attrs["new_password"])
        return attrs


class GoogleOAuthSerializer(serializers.Serializer):
    id_token = serializers.CharField(required=True, allow_blank=False)
    full_name = serializers.CharField(required=False, allow_blank=True, max_length=120)


class TelegramAuthSerializer(serializers.Serializer):
    id = serializers.IntegerField(required=False)
    first_name = serializers.CharField(required=False, default="Telegram Student", max_length=80)
    last_name = serializers.CharField(required=False, allow_blank=True, default="", max_length=80)
    username = serializers.CharField(required=False, allow_blank=True, default="", max_length=64)
    photo_url = serializers.URLField(required=False, allow_blank=True, default="")
    auth_date = serializers.IntegerField(required=False)
    hash = serializers.CharField(required=False, allow_blank=True)

    def validate_photo_url(self, value: str) -> str:
        return _validate_http_url(value)


class OnboardingSerializer(serializers.Serializer):
    university_slug = serializers.SlugRelatedField(
        slug_field="slug",
        queryset=University.objects.all(),
    )
    full_name = serializers.CharField(required=False, allow_blank=True, max_length=120)


class VerifyUniversityEmailSerializer(serializers.Serializer):
    email = serializers.EmailField()
    code = serializers.CharField(required=False, allow_blank=True, max_length=6)
