from decimal import Decimal

from django.db.models import Avg
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.models import User
from apps.listings.models import Listing

from .models import Review
from .serializers import ReviewSerializer


class ListingReviewCreateView(APIView):
    """
    Create a verified buyer review (1-5 stars) strictly after the seller marks the listing Sold
    and selects this buyer as the recipient.
    """

    permission_classes = [IsAuthenticated]

    def post(self, request, listing_id):
        listing = get_object_or_404(Listing, id=listing_id)
        if listing.status != "sold":
            raise ValidationError("Reviews can only be submitted after the listing is marked as Sold.")
        if listing.sold_to_user_id != request.user.id:
            raise PermissionDenied("Only the confirmed buyer can review this transaction.")
        if Review.objects.filter(listing=listing, reviewer=request.user).exists():
            raise ValidationError("You have already reviewed this transaction.")

        serializer = ReviewSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        review = serializer.save(listing=listing, reviewer=request.user, seller=listing.seller)

        # Recalculate seller rating cleanly
        agg = Review.objects.filter(seller=listing.seller).aggregate(avg=Avg("rating"))
        cnt = Review.objects.filter(seller=listing.seller).count()
        listing.seller.rating_avg = Decimal(str(round(float(agg["avg"] or 5.0), 2)))
        listing.seller.reviews_count = cnt
        listing.seller.save(update_fields=["rating_avg", "reviews_count"])

        return Response(ReviewSerializer(review).data, status=status.HTTP_201_CREATED)


class UserReviewListView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, user_id):
        user = get_object_or_404(User, id=user_id)
        reviews = Review.objects.filter(seller=user).select_related("reviewer", "listing")
        return Response(ReviewSerializer(reviews, many=True).data)


class PendingReviewsView(APIView):
    """Returns sold listings where the authenticated user is the confirmed buyer and hasn't reviewed yet."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        listings = (
            Listing.objects.filter(status="sold", sold_to_user=request.user)
            .exclude(reviews__reviewer=request.user)
            .select_related("seller")
        )
        return Response(
            [
                {
                    "listing_id": str(l.id),
                    "listing_title": l.title,
                    "seller_id": str(l.seller_id),
                    "seller_name": l.seller.display_name,
                }
                for l in listings
            ]
        )
