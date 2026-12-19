from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import status
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.listings.models import Listing, StudentRequest

from .consumers import serialize_message_ws
from .models import Conversation, Message
from .serializers import ConversationSerializer, MessageSerializer, StartConversationSerializer


def _get_member_conversation(conv_id, user):
    conv = get_object_or_404(
        Conversation.objects.select_related(
            "buyer", "seller", "listing", "listing__university", "student_request", "student_request__university"
        ).prefetch_related("listing__images", "messages"),
        id=conv_id,
    )
    if user.id not in (conv.buyer_id, conv.seller_id):
        raise PermissionDenied("You are not a participant of this conversation.")
    return conv


def _broadcast_message(conv: Conversation, msg: Message):
    channel_layer = get_channel_layer()
    if not channel_layer:
        return
    ws_payload = serialize_message_ws(msg)
    conv_id = str(conv.id)
    async_to_sync(channel_layer.group_send)(
        f"chat_{conv_id}",
        {"type": "chat.message", "message": ws_payload},
    )
    for uid in (str(conv.buyer_id), str(conv.seller_id)):
        async_to_sync(channel_layer.group_send)(
            f"user_{uid}",
            {"type": "notify.message", "conversation_id": conv_id, "message": ws_payload},
        )


class ConversationListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        role = request.query_params.get("role", "all")
        qs = (
            Conversation.objects.filter(Q(buyer=request.user) | Q(seller=request.user))
            .select_related("buyer", "seller", "listing", "listing__university", "student_request", "student_request__university")
            .prefetch_related("listing__images", "messages")
        )
        if role == "buying":
            qs = qs.filter(buyer=request.user)
        elif role == "selling":
            qs = qs.filter(seller=request.user)

        return Response(ConversationSerializer(qs, many=True, context={"request": request}).data)

    def post(self, request):
        serializer = StartConversationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        listing_id = serializer.validated_data.get("listing_id")
        request_id = serializer.validated_data.get("request_id")
        initial_message = (serializer.validated_data.get("initial_message") or "").strip()

        if listing_id:
            listing = get_object_or_404(Listing, id=listing_id)
            if listing.seller_id == request.user.id:
                return Response({"detail": "Cannot start a chat with yourself."}, status=status.HTTP_400_BAD_REQUEST)
            conv, created = Conversation.objects.get_or_create(
                listing=listing,
                buyer=request.user,
                defaults={"seller": listing.seller},
            )
            default_msg = initial_message or f"Hi! Is \"{listing.title}\" still available?"
        else:
            req_obj = get_object_or_404(StudentRequest, id=request_id)
            if req_obj.author_id == request.user.id:
                return Response({"detail": "Cannot respond to your own request."}, status=status.HTTP_400_BAD_REQUEST)
            conv, created = Conversation.objects.get_or_create(
                student_request=req_obj,
                buyer=req_obj.author,
                seller=request.user,
            )
            default_msg = initial_message or f"Hi! I can help with your request: \"{req_obj.title}\""

        if created and default_msg:
            msg = Message.objects.create(conversation=conv, sender=request.user, body=default_msg)
            conv.last_message_preview = default_msg[:240]
            conv.last_message_at = timezone.now()
            conv.save(update_fields=["last_message_preview", "last_message_at"])
            _broadcast_message(conv, msg)

        return Response(
            ConversationSerializer(conv, context={"request": request}).data,
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )


class ConversationMessagesView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, conversation_id):
        conv = _get_member_conversation(conversation_id, request.user)
        return Response(MessageSerializer(conv.messages.all(), many=True, context={"request": request}).data)

    def post(self, request, conversation_id):
        conv = _get_member_conversation(conversation_id, request.user)
        body = (request.data.get("body") or "").strip()
        attachment = request.FILES.get("attachment")
        if not body and not attachment:
            return Response({"detail": "Message body is required."}, status=status.HTTP_400_BAD_REQUEST)

        msg = Message.objects.create(conversation=conv, sender=request.user, body=body, attachment=attachment)
        conv.last_message_preview = (body or "[Photo]")[:240]
        conv.last_message_at = timezone.now()
        conv.save(update_fields=["last_message_preview", "last_message_at"])

        _broadcast_message(conv, msg)
        return Response(MessageSerializer(msg, context={"request": request}).data, status=status.HTTP_201_CREATED)


class ConversationMarkReadView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, conversation_id):
        conv = _get_member_conversation(conversation_id, request.user)
        updated = conv.messages.filter(is_read=False).exclude(sender=request.user).update(is_read=True)
        if updated > 0:
            channel_layer = get_channel_layer()
            if channel_layer:
                async_to_sync(channel_layer.group_send)(
                    f"chat_{conv.id}",
                    {"type": "chat.read", "reader_id": str(request.user.id), "conversation_id": str(conv.id)},
                )
        return Response({"marked_read": updated})
