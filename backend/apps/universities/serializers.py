from rest_framework import serializers
from .models import Category, University


class UniversitySerializer(serializers.ModelSerializer):
    class Meta:
        model = University
        fields = [
            "id",
            "slug",
            "short_name",
            "name_en",
            "name_ru",
            "city_en",
            "city_ru",
            "email_domains",
            "campus_spots",
            "is_default",
        ]


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "slug", "name_en", "name_ru", "icon_key", "sort_order"]
