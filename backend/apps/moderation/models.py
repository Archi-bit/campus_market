import uuid

from django.conf import settings
from django.db import models


class Report(models.Model):
    TARGET_CHOICES = [
        ("listing", "Listing"),
        ("user", "User"),
        ("message", "Message"),
        ("support", "Support / Feedback"),
    ]
    STATUS_CHOICES = [
        ("open", "Open"),
        ("resolved", "Resolved"),
        ("dismissed", "Dismissed"),
    ]

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    reporter = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        null=True,
        blank=True,
        on_delete=models.SET_NULL,
        related_name="reports",
    )
    target_type = models.CharField(max_length=16, choices=TARGET_CHOICES, default="support")
    target_id = models.CharField(max_length=64, blank=True)
    reason = models.TextField(max_length=2000)
    status = models.CharField(max_length=16, choices=STATUS_CHOICES, default="open")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
