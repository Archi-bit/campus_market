from django.db import models


class University(models.Model):
    slug = models.SlugField(unique=True, max_length=32)
    short_name = models.CharField(max_length=16)
    name_en = models.CharField(max_length=160)
    name_ru = models.CharField(max_length=160)
    city_en = models.CharField(max_length=80, default="Bishkek")
    city_ru = models.CharField(max_length=80, default="Бишкек")
    email_domains = models.JSONField(default=list, blank=True)
    campus_spots = models.JSONField(default=list, blank=True)
    is_default = models.BooleanField(default=False)
    sort_order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "short_name"]
        verbose_name_plural = "Universities"

    def __str__(self) -> str:
        return f"{self.short_name} — {self.name_en}"

    @classmethod
    def match_email_domain(cls, email: str):
        if not email or "@" not in email:
            return None
        domain = email.strip().lower().split("@")[-1]
        for uni in cls.objects.all():
            domains = [d.lower() for d in (uni.email_domains or [])]
            if domain in domains:
                return uni
        return None


class Category(models.Model):
    slug = models.SlugField(unique=True, max_length=32)
    name_en = models.CharField(max_length=80)
    name_ru = models.CharField(max_length=80)
    icon_key = models.CharField(max_length=32, default="i-grid")
    sort_order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "slug"]
        verbose_name_plural = "Categories"

    def __str__(self) -> str:
        return self.name_en
