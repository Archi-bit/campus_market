from rest_framework import serializers

from apps.accounts.serializers import PublicUserSerializer
from apps.universities.models import Category, University

from .image_utils import validate_and_sanitize_image
from .models import Listing, ListingImage, StudentRequest

ALLOWED_SAMPLE_PHOTOS = {
    "calculus-textbook.jpg",
    "dorm-desk-lamp.jpg",
    "campus-hoodie.jpg",
    "student-laptop.jpg",
    "physics-notes.jpg",
    "wireless-earbuds.jpg",
}


class ListingImageSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()

    class Meta:
        model = ListingImage
        fields = ["id", "url", "sort_order"]

    def get_url(self, obj):
        if not obj.image:
            return ""
        request = self.context.get("request")
        if request:
            return request.build_absolute_uri(obj.image.url)
        return obj.image.url


class ListingSerializer(serializers.ModelSerializer):
    seller = PublicUserSerializer(read_only=True)
    category_slug = serializers.SlugRelatedField(source="category", slug_field="slug", queryset=Category.objects.all())
    university_slug = serializers.SlugRelatedField(source="university", slug_field="slug", queryset=University.objects.all())
    university_short = serializers.CharField(source="university.short_name", read_only=True)
    university_name_en = serializers.CharField(source="university.name_en", read_only=True)
    university_name_ru = serializers.CharField(source="university.name_ru", read_only=True)
    images = ListingImageSerializer(many=True, read_only=True)
    cover_image = serializers.SerializerMethodField()
    is_favorited = serializers.SerializerMethodField()
    can_review = serializers.SerializerMethodField()
    has_reviewed = serializers.SerializerMethodField()
    sample_photo = serializers.CharField(write_only=True, required=False, allow_blank=True)

    class Meta:
        model = Listing
        fields = [
            "id",
            "seller",
            "category_slug",
            "university_slug",
            "university_short",
            "university_name_en",
            "university_name_ru",
            "title",
            "description",
            "deal_type",
            "price_kgs",
            "condition",
            "language",
            "pickup_spot",
            "status",
            "sold_to_user",
            "views_count",
            "images",
            "cover_image",
            "is_favorited",
            "can_review",
            "has_reviewed",
            "sample_photo",
            "created_at",
            "updated_at",
            "sold_at",
        ]
        read_only_fields = ["id", "seller", "views_count", "created_at", "updated_at", "sold_at", "sold_to_user"]

    def get_cover_image(self, obj):
        first = obj.images.first()
        if not first or not first.image:
            return ""
        request = self.context.get("request")
        return request.build_absolute_uri(first.image.url) if request else first.image.url

    def get_is_favorited(self, obj) -> bool:
        request = self.context.get("request")
        if not request or not request.user.is_authenticated:
            return False
        return obj.favorited_by.filter(user=request.user).exists()

    def get_can_review(self, obj) -> bool:
        request = self.context.get("request")
        if not request or not request.user.is_authenticated:
            return False
        return (
            obj.status == "sold"
            and obj.sold_to_user_id == request.user.id
            and not obj.reviews.filter(reviewer=request.user).exists()
        )

    def get_has_reviewed(self, obj) -> bool:
        request = self.context.get("request")
        if not request or not request.user.is_authenticated:
            return False
        return obj.reviews.filter(reviewer=request.user).exists()

    def validate(self, attrs):
        deal_type = attrs.get("deal_type", getattr(self.instance, "deal_type", "sell"))
        price_kgs = attrs.get("price_kgs", getattr(self.instance, "price_kgs", None))
        if deal_type == "sell" and (price_kgs is None or price_kgs <= 0):
            raise serializers.ValidationError({"price_kgs": "Price in KGS must be greater than 0 for Sell listings."})
        if deal_type == "free":
            attrs["price_kgs"] = 0
        elif deal_type == "swap":
            attrs["price_kgs"] = None

        # Validate and sanitize any uploaded files BEFORE persisting anything to DB
        request = self.context.get("request")
        if request is not None:
            uploaded_files = request.FILES.getlist("uploaded_images") or request.FILES.getlist("images")
            if len(uploaded_files) > 6:
                raise serializers.ValidationError({"uploaded_images": "Maximum 6 images are allowed per listing."})
            sanitized = [validate_and_sanitize_image(f) for f in uploaded_files]
            self._sanitized_images = sanitized
        else:
            self._sanitized_images = []
        return attrs

    def create(self, validated_data):
        sample_photo = validated_data.pop("sample_photo", "")
        request = self.context["request"]
        sanitized_files = getattr(self, "_sanitized_images", [])
        listing = Listing.objects.create(seller=request.user, **validated_data)

        for idx, clean_file in enumerate(sanitized_files[:6]):
            ListingImage.objects.create(listing=listing, image=clean_file, sort_order=idx)

        if not sanitized_files and sample_photo:
            fname = sample_photo.split("/")[-1]
            if fname in ALLOWED_SAMPLE_PHOTOS:
                ListingImage.objects.create(listing=listing, image=f"listings/{fname}", sort_order=0)

        return listing

    def update(self, instance, validated_data):
        sample_photo = validated_data.pop("sample_photo", "")
        sanitized_files = getattr(self, "_sanitized_images", [])
        for attr, val in validated_data.items():
            setattr(instance, attr, val)
        instance.save()

        if sanitized_files:
            instance.images.all().delete()
            for idx, clean_file in enumerate(sanitized_files[:6]):
                ListingImage.objects.create(listing=instance, image=clean_file, sort_order=idx)
        elif sample_photo:
            fname = sample_photo.split("/")[-1]
            if fname in ALLOWED_SAMPLE_PHOTOS:
                instance.images.all().delete()
                ListingImage.objects.create(listing=instance, image=f"listings/{fname}", sort_order=0)
        return instance


class ListingStatusSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=["active", "reserved", "sold", "archived"])
    sold_to_user_id = serializers.UUIDField(required=False, allow_null=True)


class StudentRequestSerializer(serializers.ModelSerializer):
    author = PublicUserSerializer(read_only=True)
    category_slug = serializers.SlugRelatedField(source="category", slug_field="slug", queryset=Category.objects.all())
    university_slug = serializers.SlugRelatedField(source="university", slug_field="slug", queryset=University.objects.all())
    university_short = serializers.CharField(source="university.short_name", read_only=True)

    class Meta:
        model = StudentRequest
        fields = [
            "id",
            "author",
            "category_slug",
            "university_slug",
            "university_short",
            "title",
            "description",
            "deal_type",
            "budget_kgs",
            "pickup_spot",
            "status",
            "created_at",
        ]
        read_only_fields = ["id", "author", "created_at"]

    def create(self, validated_data):
        return StudentRequest.objects.create(author=self.context["request"].user, **validated_data)
