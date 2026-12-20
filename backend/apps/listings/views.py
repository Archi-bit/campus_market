from django.db.models import F, Q
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import generics, status
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.models import User
from apps.accounts.permissions import IsListingOwnerOrAdmin
from apps.accounts.serializers import PublicUserSerializer
from apps.chats.models import Conversation

from .models import Favorite, Listing, StudentRequest
from .serializers import ListingSerializer, ListingStatusSerializer, StudentRequestSerializer


def _apply_archive_visibility(qs, user):
    """Hide archived listings from everyone except their owner or staff."""
    if user and user.is_authenticated:
        if user.is_staff or user.is_superuser:
            return qs
        return qs.filter(~Q(status="archived") | Q(seller=user))
    return qs.exclude(status="archived")


class ListingListCreateView(generics.ListCreateAPIView):
    serializer_class = ListingSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get_queryset(self):
        qs = (
            Listing.objects.select_related("seller", "seller__university", "category", "university")
            .prefetch_related("images", "favorited_by", "reviews")
        )
        qs = _apply_archive_visibility(qs, self.request.user)
        params = self.request.query_params
        status_param = params.get("status", "active")
        if status_param != "all":
            qs = qs.filter(status=status_param)

        uni = params.get("university")
        if uni and uni != "all":
            qs = qs.filter(university__slug=uni)

        cat = params.get("category")
        if cat and cat != "all":
            qs = qs.filter(category__slug=cat)

        deal_type = params.get("deal_type")
        if deal_type and deal_type != "all":
            qs = qs.filter(deal_type=deal_type)

        condition = params.get("condition")
        if condition and condition != "all":
            qs = qs.filter(condition=condition)

        language = params.get("language")
        if language and language != "all":
            qs = qs.filter(language=language)

        seller_id = params.get("seller")
        if seller_id:
            qs = qs.filter(seller_id=seller_id)

        min_price = params.get("min_price")
        if min_price and min_price.isdigit():
            qs = qs.filter(price_kgs__gte=int(min_price))

        max_price = params.get("max_price")
        if max_price and max_price.isdigit():
            qs = qs.filter(price_kgs__lte=int(max_price))

        q = (params.get("q") or "").strip()
        if q:
            qs = qs.filter(
                Q(title__icontains=q)
                | Q(description__icontains=q)
                | Q(pickup_spot__icontains=q)
                | Q(university__short_name__icontains=q)
            )

        sort = params.get("sort", "newest")
        if sort == "price_asc":
            qs = qs.order_by(F("price_kgs").asc(nulls_last=True), "-created_at")
        elif sort == "price_desc":
            qs = qs.order_by(F("price_kgs").desc(nulls_last=True), "-created_at")
        else:
            qs = qs.order_by("-created_at")

        return qs


class ListingDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ListingSerializer
    permission_classes = [IsAuthenticatedOrReadOnly, IsListingOwnerOrAdmin]
    parser_classes = [JSONParser, MultiPartParser, FormParser]
    lookup_field = "id"

    def get_queryset(self):
        qs = (
            Listing.objects.select_related("seller", "seller__university", "category", "university")
            .prefetch_related("images", "favorited_by", "reviews")
        )
        return _apply_archive_visibility(qs, self.request.user)

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        Listing.objects.filter(pk=instance.pk).update(views_count=F("views_count") + 1)
        instance.refresh_from_db()
        return Response(self.get_serializer(instance).data)

    def perform_update(self, serializer):
        if serializer.instance.seller_id != self.request.user.id and not self.request.user.is_staff:
            raise PermissionDenied("Only the seller can edit this listing.")
        serializer.save()

    def perform_destroy(self, instance):
        if instance.seller_id != self.request.user.id and not self.request.user.is_staff:
            raise PermissionDenied("Only the seller can delete this listing.")
        instance.delete()


class ListingStatusView(APIView):
    """Seller updates listing status (Active / Reserved / Sold / Archived) and optional verified chat buyer."""

    permission_classes = [IsAuthenticated]

    def post(self, request, id):
        listing = get_object_or_404(Listing, id=id)
        if listing.seller_id != request.user.id and not request.user.is_staff:
            raise PermissionDenied("Only the seller can change listing status.")

        serializer = ListingStatusSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        new_status = serializer.validated_data["status"]
        buyer_id = serializer.validated_data.get("sold_to_user_id")

        listing.status = new_status
        if new_status == "sold":
            listing.sold_at = timezone.now()
            if buyer_id:
                if str(buyer_id) == str(listing.seller_id):
                    raise ValidationError({"sold_to_user_id": "Seller cannot mark themselves as the buyer."})
                has_chat = Conversation.objects.filter(
                    listing=listing,
                    buyer_id=buyer_id,
                    seller_id=listing.seller_id,
                ).exists()
                if not has_chat:
                    raise ValidationError(
                        {"sold_to_user_id": "Confirmed buyer must be a user who chatted about this listing."}
                    )
                listing.sold_to_user = User.objects.filter(id=buyer_id).first()
            else:
                listing.sold_to_user = None
        else:
            listing.sold_at = None
            listing.sold_to_user = None
        listing.save()
        return Response(ListingSerializer(listing, context={"request": request}).data)


class ListingBuyersView(APIView):
    """Returns users who have chatted with the seller about this listing (for Mark Sold buyer picker)."""

    permission_classes = [IsAuthenticated]

    def get(self, request, id):
        listing = get_object_or_404(Listing, id=id)
        if listing.seller_id != request.user.id and not request.user.is_staff:
            raise PermissionDenied("Only the seller can view listing buyers.")
        buyers = User.objects.filter(buying_conversations__listing=listing).distinct()
        return Response(PublicUserSerializer(buyers, many=True).data)


class MyListingsView(generics.ListAPIView):
    serializer_class = ListingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = (
            Listing.objects.filter(seller=self.request.user)
            .select_related("seller", "seller__university", "category", "university")
            .prefetch_related("images", "favorited_by", "reviews")
        )
        status_param = self.request.query_params.get("status")
        if status_param and status_param != "all":
            qs = qs.filter(status=status_param)
        return qs


class StudentRequestListCreateView(generics.ListCreateAPIView):
    serializer_class = StudentRequestSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        qs = StudentRequest.objects.filter(status="active").select_related(
            "author", "author__university", "category", "university"
        )
        params = self.request.query_params
        uni = params.get("university")
        if uni and uni != "all":
            qs = qs.filter(university__slug=uni)
        cat = params.get("category")
        if cat and cat != "all":
            qs = qs.filter(category__slug=cat)
        deal_type = params.get("deal_type")
        if deal_type and deal_type != "all":
            qs = qs.filter(deal_type=deal_type)
        q = (params.get("q") or "").strip()
        if q:
            qs = qs.filter(Q(title__icontains=q) | Q(description__icontains=q) | Q(pickup_spot__icontains=q))
        return qs


class FavoriteListView(generics.ListAPIView):
    serializer_class = ListingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return (
            Listing.objects.filter(favorited_by__user=self.request.user)
            .exclude(status="archived")
            .select_related("seller", "seller__university", "category", "university")
            .prefetch_related("images", "favorited_by", "reviews")
            .order_by("-favorited_by__created_at")
        )


class FavoriteToggleView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, listing_id):
        listing = get_object_or_404(_apply_archive_visibility(Listing.objects.all(), request.user), id=listing_id)
        Favorite.objects.get_or_create(user=request.user, listing=listing)
        return Response({"is_favorited": True, "listing_id": str(listing.id)}, status=status.HTTP_201_CREATED)

    def delete(self, request, listing_id):
        Favorite.objects.filter(user=request.user, listing_id=listing_id).delete()
        return Response({"is_favorited": False, "listing_id": str(listing_id)}, status=status.HTTP_200_OK)
