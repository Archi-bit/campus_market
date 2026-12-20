from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView
from rest_framework.permissions import AllowAny, IsAdminUser

_docs_permissions = [AllowAny] if settings.DEBUG else [IsAdminUser]

urlpatterns = [
    path(settings.ADMIN_URL, admin.site.urls),
    # OpenAPI 3 schema & Swagger UI (open in dev, admin-only in production)
    path(
        "api/schema/",
        SpectacularAPIView.as_view(permission_classes=_docs_permissions),
        name="schema",
    ),
    path(
        "api/docs/",
        SpectacularSwaggerView.as_view(url_name="schema", permission_classes=_docs_permissions),
        name="swagger-ui",
    ),
    # API v1
    path("api/v1/", include("apps.universities.urls")),
    path("api/v1/", include("apps.accounts.urls")),
    path("api/v1/", include("apps.listings.urls")),
    path("api/v1/", include("apps.chats.urls")),
    path("api/v1/", include("apps.reviews.urls")),
    path("api/v1/", include("apps.moderation.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
