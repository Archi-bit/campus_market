from django.urls import path

from .views import (
    FavoriteListView,
    FavoriteToggleView,
    ListingBuyersView,
    ListingDetailView,
    ListingListCreateView,
    ListingStatusView,
    MyListingsView,
    StudentRequestListCreateView,
)

urlpatterns = [
    path("listings/", ListingListCreateView.as_view(), name="listing-list"),
    path("listings/<uuid:id>/", ListingDetailView.as_view(), name="listing-detail"),
    path("listings/<uuid:id>/status/", ListingStatusView.as_view(), name="listing-status"),
    path("listings/<uuid:id>/buyers/", ListingBuyersView.as_view(), name="listing-buyers"),
    path("me/listings/", MyListingsView.as_view(), name="my-listings"),
    path("requests/", StudentRequestListCreateView.as_view(), name="request-list"),
    path("favorites/", FavoriteListView.as_view(), name="favorite-list"),
    path("favorites/<uuid:listing_id>/", FavoriteToggleView.as_view(), name="favorite-toggle"),
]
