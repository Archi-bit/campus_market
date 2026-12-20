from rest_framework.permissions import SAFE_METHODS, BasePermission


class IsOwnerOrAdminOrReadOnly(BasePermission):
    """Object-level authorization: only the owner (seller/author) or staff may mutate."""

    owner_field = "seller_id"

    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True
        if not request.user or not request.user.is_authenticated:
            return False
        if request.user.is_staff or request.user.is_superuser:
            return True
        return getattr(obj, self.owner_field, None) == request.user.id


class IsListingOwnerOrAdmin(IsOwnerOrAdminOrReadOnly):
    owner_field = "seller_id"


class IsRequestAuthorOrAdmin(IsOwnerOrAdminOrReadOnly):
    owner_field = "author_id"


class IsConversationParticipant(BasePermission):
    """Object-level authorization: only conversation buyer or seller can access a chat."""

    def has_object_permission(self, request, view, obj):
        if not request.user or not request.user.is_authenticated:
            return False
        return request.user.id in (obj.buyer_id, obj.seller_id)
