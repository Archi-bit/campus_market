from rest_framework import serializers

from apps.universities.models import University
from apps.universities.serializers import UniversitySerializer

from .models import User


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
    university_detail = UniversitySerializer(source="university", read_only=True)
    university_slug = serializers.SlugRelatedField(
        source="university",
        slug_field="slug",
        queryset=University.objects.all(),
        required=False,
        allow_null=True,
    )
    needs_onboarding = serializers.SerializerMethodField()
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
            "avatar_url",
            "telegram_username",
            "university_slug",
            "university_detail",
            "is_verified_student",
            "verified_email",
            "preferred_locale",
            "needs_onboarding",
            "rating",
            "reviews_count",
            "stats",
        ]
        read_only_fields = [
            "id",
            "username",
            "is_verified_student",
            "verified_email",
            "rating",
            "reviews_count",
        ]

    def get_needs_onboarding(self, obj) -> bool:
        return obj.university_id is None

    def get_stats(self, obj) -> dict:
        return {
            "active_listings": obj.listings.filter(status="active").count(),
            "sold_listings": obj.listings.filter(status="sold").count(),
            "favorites": obj.favorites.count(),
        }


class GmailAuthSerializer(serializers.Serializer):
    email = serializers.EmailField(required=False)
    id_token = serializers.CharField(required=False, allow_blank=True)
    full_name = serializers.CharField(required=False, allow_blank=True, max_length=120)

    def validate(self, attrs):
        if not attrs.get("email") and not attrs.get("id_token"):
            raise serializers.ValidationError("Provide either email or Google id_token.")
        return attrs


class TelegramAuthSerializer(serializers.Serializer):
    id = serializers.IntegerField(required=False)
    first_name = serializers.CharField(required=False, default="Telegram Student", max_length=80)
    last_name = serializers.CharField(required=False, allow_blank=True, default="", max_length=80)
    username = serializers.CharField(required=False, allow_blank=True, default="", max_length=64)
    photo_url = serializers.URLField(required=False, allow_blank=True, default="")
    auth_date = serializers.IntegerField(required=False)
    hash = serializers.CharField(required=False, allow_blank=True)


class OnboardingSerializer(serializers.Serializer):
    university_slug = serializers.SlugRelatedField(
        slug_field="slug",
        queryset=University.objects.all(),
    )
    full_name = serializers.CharField(required=False, allow_blank=True, max_length=120)


class VerifyUniversityEmailSerializer(serializers.Serializer):
    email = serializers.EmailField()
