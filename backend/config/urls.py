from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

urlpatterns = [
    path("admin/", admin.site.urls),
    # OpenAPI 3 schema & Swagger UI (contract for web + future mobile apps)
    path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
    path("api/docs/", SpectacularSwaggerView.as_view(url_name="schema"), name="swagger-ui"),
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
