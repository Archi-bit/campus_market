import uuid

from django.conf import settings
from django.db import models


class Listing(models.Model):
    DEAL_CHOICES = [
        ("sell", "Sell"),
        ("swap", "Swap"),
        ("free", "Free"),
    ]
    CONDITION_CHOICES = [
        ("new", "New"),
        ("like_new", "Like new"),
        ("great", "Great"),
        ("good", "Good"),
        ("fair", "Fair"),
    ]
    LANGUAGE_CHOICES = [
        ("en", "English"),
        ("ru", "Russian"),
        ("kg", "Kyrgyz"),
        ("other", "Other"),
    ]
    STATUS_CHOICES = [
        ("active", "Active"),
        ("reserved", "Reserved"),
        ("sold", "Sold"),
        ("archived", "Archived"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    seller = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="listings")
    category = models.ForeignKey("universities.Category", on_delete=models.PROTECT, related_name="listings")
    university = models.ForeignKey("universities.University", on_delete=models.PROTECT, related_name="listings")
    title = models.CharField(max_length=160)
    description = models.TextField(blank=True)
    deal_type = models.CharField(max_length=12, choices=DEAL_CHOICES, default="sell")
    price_kgs = models.PositiveIntegerField(null=True, blank=True)
    condition = models.CharField(max_length=16, choices=CONDITION_CHOICES, default="good")
    language = models.CharField(max_length=12, choices=LANGUAGE_CHOICES, null=True, blank=True)
    pickup_spot = models.CharField(max_length=160, blank=True)
    status = models.CharField(max_length=16, choices=STATUS_CHOICES, default="active", db_index=True)
    sold_to_user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="purchased_listings",
    )
    views_count = models.PositiveIntegerField(default=0)
    is_promoted = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    sold_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.title} ({self.university.short_name})"


class ListingImage(models.Model):
    listing = models.ForeignKey(Listing, on_delete=models.CASCADE, related_name="images")
    image = models.ImageField(upload_to="listings/")
    sort_order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "id"]


class StudentRequest(models.Model):
    DEAL_CHOICES = [
        ("sell", "Buy"),
        ("swap", "Swap"),
    ]
    STATUS_CHOICES = [
        ("active", "Active"),
        ("fulfilled", "Fulfilled"),
        ("archived", "Archived"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    author = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="student_requests")
    category = models.ForeignKey("universities.Category", on_delete=models.PROTECT, related_name="student_requests")
    university = models.ForeignKey("universities.University", on_delete=models.PROTECT, related_name="student_requests")
    title = models.CharField(max_length=160)
    description = models.TextField(blank=True)
    deal_type = models.CharField(max_length=12, choices=DEAL_CHOICES, default="sell")
    budget_kgs = models.PositiveIntegerField(null=True, blank=True)
    pickup_spot = models.CharField(max_length=160, blank=True)
    status = models.CharField(max_length=16, choices=STATUS_CHOICES, default="active", db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"Request: {self.title} ({self.university.short_name})"


class Favorite(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="favorites")
    listing = models.ForeignKey(Listing, on_delete=models.CASCADE, related_name="favorited_by")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["user", "listing"], name="unique_user_listing_favorite"),
        ]
        ordering = ["-created_at"]
