from rest_framework import serializers
from apps.accounts.serializers import PublicUserSerializer
from .models import Review


class ReviewSerializer(serializers.ModelSerializer):
    reviewer = PublicUserSerializer(read_only=True)
    listing_title = serializers.CharField(source="listing.title", read_only=True)

    class Meta:
        model = Review
        fields = ["id", "listing", "listing_title", "reviewer", "seller", "rating", "comment", "created_at"]
        read_only_fields = ["id", "listing", "reviewer", "seller", "created_at"]
