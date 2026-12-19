from rest_framework import serializers

from apps.accounts.serializers import PublicUserSerializer

from .models import Conversation, Message


class MessageSerializer(serializers.ModelSerializer):
    sender_id = serializers.UUIDField(read_only=True)
    attachment_url = serializers.SerializerMethodField()

    class Meta:
        model = Message
        fields = ["id", "conversation", "sender_id", "body", "attachment_url", "is_read", "created_at"]
        read_only_fields = ["id", "conversation", "sender_id", "is_read", "created_at"]

    def get_attachment_url(self, obj):
        if not obj.attachment:
            return ""
        request = self.context.get("request")
        return request.build_absolute_uri(obj.attachment.url) if request else obj.attachment.url


class ConversationSerializer(serializers.ModelSerializer):
    peer = serializers.SerializerMethodField()
    role = serializers.SerializerMethodField()
    unread_count = serializers.SerializerMethodField()
    listing_summary = serializers.SerializerMethodField()
    request_summary = serializers.SerializerMethodField()

    class Meta:
        model = Conversation
        fields = [
            "id",
            "peer",
            "role",
            "unread_count",
            "listing_summary",
            "request_summary",
            "last_message_preview",
            "last_message_at",
            "created_at",
        ]

    def get_peer(self, obj):
        me = self.context["request"].user
        peer = obj.seller if obj.buyer_id == me.id else obj.buyer
        return PublicUserSerializer(peer).data

    def get_role(self, obj) -> str:
        me = self.context["request"].user
        return "buying" if obj.buyer_id == me.id else "selling"

    def get_unread_count(self, obj) -> int:
        me = self.context["request"].user
        return obj.messages.filter(is_read=False).exclude(sender=me).count()

    def get_listing_summary(self, obj):
        if not obj.listing:
            return None
        l = obj.listing
        first_img = l.images.first()
        request = self.context.get("request")
        cover = request.build_absolute_uri(first_img.image.url) if (first_img and first_img.image and request) else ""
        return {
            "id": str(l.id),
            "title": l.title,
            "deal_type": l.deal_type,
            "price_kgs": l.price_kgs,
            "status": l.status,
            "seller_id": str(l.seller_id),
            "university_short": l.university.short_name,
            "cover_image": cover,
        }

    def get_request_summary(self, obj):
        if not obj.student_request:
            return None
        r = obj.student_request
        return {
            "id": str(r.id),
            "title": r.title,
            "deal_type": r.deal_type,
            "budget_kgs": r.budget_kgs,
            "university_short": r.university.short_name,
        }


class StartConversationSerializer(serializers.Serializer):
    listing_id = serializers.UUIDField(required=False)
    request_id = serializers.UUIDField(required=False)
    initial_message = serializers.CharField(required=False, allow_blank=True, max_length=1000)

    def validate(self, attrs):
        if not attrs.get("listing_id") and not attrs.get("request_id"):
            raise serializers.ValidationError("Provide listing_id or request_id.")
        return attrs
