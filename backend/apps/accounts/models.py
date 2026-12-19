import uuid
from decimal import Decimal

from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    full_name = models.CharField(max_length=120, blank=True)
    avatar_url = models.URLField(blank=True)
    telegram_id = models.BigIntegerField(unique=True, null=True, blank=True)
    telegram_username = models.CharField(max_length=64, blank=True)
    university = models.ForeignKey(
        "universities.University",
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="students",
    )
    is_verified_student = models.BooleanField(default=False)
    verified_email = models.EmailField(blank=True)
    preferred_locale = models.CharField(
        max_length=4,
        choices=[("en", "English"), ("ru", "Russian")],
        default="ru",
    )
    rating_avg = models.DecimalField(max_digits=3, decimal_places=2, default=Decimal("5.00"))
    reviews_count = models.PositiveIntegerField(default=0)
    last_active_at = models.DateTimeField(auto_now=True)

    @property
    def display_name(self) -> str:
        if self.full_name:
            return self.full_name
        full = f"{self.first_name} {self.last_name}".strip()
        return full or self.username

    @property
    def initials(self) -> str:
        parts = [p for p in self.display_name.split() if p]
        if len(parts) >= 2:
            return (parts[0][0] + parts[1][0]).upper()
        if parts:
            return parts[0][:2].upper()
        return "ST"

    def __str__(self) -> str:
        return self.display_name
