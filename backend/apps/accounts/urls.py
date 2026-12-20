from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView

from .views import (
    ChangePasswordView,
    GmailAuthView,
    LoginView,
    LogoutView,
    MeView,
    OnboardingView,
    PublicUserDetailView,
    RegisterView,
    TelegramAuthView,
    VerifyUniversityEmailView,
)

urlpatterns = [
    path("auth/register/", RegisterView.as_view(), name="auth-register"),
    path("auth/login/", LoginView.as_view(), name="auth-login"),
    path("auth/logout/", LogoutView.as_view(), name="auth-logout"),
    path("auth/change-password/", ChangePasswordView.as_view(), name="auth-change-password"),
    path("auth/gmail/", GmailAuthView.as_view(), name="auth-gmail"),
    path("auth/google/", GmailAuthView.as_view(), name="auth-google"),
    path("auth/telegram/", TelegramAuthView.as_view(), name="auth-telegram"),
    path("auth/onboarding/", OnboardingView.as_view(), name="auth-onboarding"),
    path("auth/verify-email/", VerifyUniversityEmailView.as_view(), name="auth-verify-email"),
    path("auth/token/refresh/", TokenRefreshView.as_view(), name="token-refresh"),
    path("me/", MeView.as_view(), name="me"),
    path("users/<uuid:user_id>/", PublicUserDetailView.as_view(), name="user-detail"),
]
