from django.urls import path
from .views import HealthCheckView, MetaView

urlpatterns = [
    path("health/", HealthCheckView.as_view(), name="health"),
    path("meta/", MetaView.as_view(), name="meta"),
]
