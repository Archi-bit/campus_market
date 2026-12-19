from django.urls import path
from .views import ListingReviewCreateView, PendingReviewsView, UserReviewListView

urlpatterns = [
    path("listings/<uuid:listing_id>/reviews/", ListingReviewCreateView.as_view(), name="listing-review-create"),
    path("users/<uuid:user_id>/reviews/", UserReviewListView.as_view(), name="user-reviews"),
    path("me/pending-reviews/", PendingReviewsView.as_view(), name="pending-reviews"),
]
