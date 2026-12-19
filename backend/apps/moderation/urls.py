from django.urls import path
from .views import PilotMetricsView, ReportCreateView

urlpatterns = [
    path("reports/", ReportCreateView.as_view(), name="report-create"),
    path("admin/metrics/", PilotMetricsView.as_view(), name="admin-metrics"),
]
