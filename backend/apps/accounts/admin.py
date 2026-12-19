from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ("username", "full_name", "email", "university", "is_verified_student", "rating_avg")
    list_filter = ("is_verified_student", "university", "preferred_locale")
