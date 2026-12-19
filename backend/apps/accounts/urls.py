from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    GmailAuthView,
    MeView,
    OnboardingView,
    PublicUserDetailView,
    TelegramAuthView,
    VerifyUniversityEmailView,
)

urlpatterns = [
    path("auth/gmail/", GmailAuthView.as_view(), name="auth-gmail"),
    path("auth/google/", GmailAuthView.as_view(), name="auth-google"),
    path("auth/telegram/", TelegramAuthView.as_view(), name="auth-telegram"),
    path("auth/onboarding/", OnboardingView.as_view(), name="auth-onboarding"),
    path("auth/verify-email/", VerifyUniversityEmailView.as_view(), name="auth-verify-email"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("me/", MeView.as_view(), name="me"),
    path("users/<uuid:user_id>/", PublicUserDetailView.as_view(), name="user-detail"),
]
