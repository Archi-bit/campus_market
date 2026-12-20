from datetime import timedelta

from django.db.models import Count
from django.utils import timezone
from rest_framework import serializers, status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.models import User
from apps.chats.models import Conversation
from apps.listings.models import Listing, StudentRequest
from apps.reviews.models import Review

from .models import Report


class ReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = Report
        fields = ["id", "target_type", "target_id", "reason", "status", "created_at"]
        read_only_fields = ["id", "status", "created_at"]


class ReportCreateView(APIView):
    permission_classes = [AllowAny]
    throttle_scope = "reports"

    def post(self, request):
        serializer = ReportSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        reporter = request.user if request.user.is_authenticated else None
        report = serializer.save(reporter=reporter)
        return Response(ReportSerializer(report).data, status=status.HTTP_201_CREATED)


class PilotMetricsView(APIView):
    """5 agreed pilot KPI metrics from the Campus Market Pitch Deck."""

    permission_classes = [IsAdminUser]

    def get(self, request):
        now = timezone.now()
        wau = User.objects.filter(last_active_at__gte=now - timedelta(days=7)).count()
        dau = User.objects.filter(last_active_at__gte=now - timedelta(days=1)).count()

        sold_listings = Listing.objects.filter(status="sold", sold_at__isnull=True)
        sold_with_time = Listing.objects.filter(status="sold", sold_at__isnull=False)
        durations = [(l.sold_at - l.created_at).total_seconds() / 3600.0 for l in sold_with_time]
        avg_hours = round(sum(durations) / len(durations), 2) if durations else None

        repeat_sellers = User.objects.annotate(c=Count("listings")).filter(c__gte=2).count()

        return Response(
            {
                "active_users": {"dau": dau, "wau": wau, "total_users": User.objects.count()},
                "listings": {
                    "active": Listing.objects.filter(status="active").count(),
                    "sold": Listing.objects.filter(status="sold").count(),
                    "requests_active": StudentRequest.objects.filter(status="active").count(),
                    "total": Listing.objects.count(),
                },
                "buyer_seller_matches": Conversation.objects.count(),
                "avg_time_to_sale_hours": avg_hours,
                "feedback_and_repeat_use": {
                    "verified_reviews_count": Review.objects.count(),
                    "repeat_sellers_count": repeat_sellers,
                    "open_reports": Report.objects.filter(status="open").count(),
                },
            }
        )
