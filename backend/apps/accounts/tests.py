import hashlib
import hmac

from django.core.management import call_command
from django.test import override_settings
from rest_framework import status
from rest_framework.test import APITestCase

from apps.accounts.models import User
from apps.listings.models import Listing


class CampusMarketAPITests(APITestCase):
    def setUp(self):
        call_command("seed_campus_data")

    def test_meta_endpoint_returns_universities_categories_and_support(self):
        res = self.client.get("/api/v1/meta/")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(len(res.data["universities"]), 5)
        self.assertEqual(len(res.data["categories"]), 6)
        self.assertEqual(res.data["support"]["phone"], "+996 709 92 82 35")
        self.assertEqual(res.data["support"]["whatsapp_url"], "https://wa.me/996709928235")

    def test_university_gmail_auto_verifies_without_onboarding(self):
        res = self.client.post("/api/v1/auth/gmail/", {"email": "new.student@alatoo.edu.kg"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertFalse(res.data["needs_onboarding"])
        self.assertTrue(res.data["user"]["is_verified_student"])
        self.assertEqual(res.data["user"]["university_slug"], "aiu")
        self.assertIn("access", res.data)

    def test_personal_gmail_requires_mandatory_onboarding(self):
        res = self.client.post("/api/v1/auth/gmail/", {"email": "personal.user@gmail.com"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertTrue(res.data["needs_onboarding"])
        self.assertFalse(res.data["user"]["is_verified_student"])

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {res.data['access']}")
        ob = self.client.post("/api/v1/auth/onboarding/", {"university_slug": "auca"}, format="json")
        self.assertEqual(ob.status_code, status.HTTP_200_OK)
        self.assertFalse(ob.data["needs_onboarding"])
        self.assertEqual(ob.data["user"]["university_slug"], "auca")

    @override_settings(TELEGRAM_BOT_TOKEN="test_campus_bot_token")
    def test_telegram_login_requires_onboarding_and_email_verification_upgrade(self):
        payload = {"id": 77712345, "first_name": "Nursultan", "username": "nurs_kg", "auth_date": 1734600000}
        check_str = "\n".join(f"{k}={v}" for k, v in sorted(payload.items()))
        secret = hashlib.sha256(b"test_campus_bot_token").digest()
        payload["hash"] = hmac.new(secret, check_str.encode(), hashlib.sha256).hexdigest()

        res = self.client.post("/api/v1/auth/telegram/", payload, format="json")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertTrue(res.data["needs_onboarding"])
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {res.data['access']}")

        ob = self.client.post("/api/v1/auth/onboarding/", {"university_slug": "kstu"}, format="json")
        self.assertEqual(ob.status_code, status.HTTP_200_OK)

        verify = self.client.post("/api/v1/auth/verify-email/", {"email": "nurs@kstu.kg"}, format="json")
        self.assertEqual(verify.status_code, status.HTTP_200_OK)
        self.assertTrue(verify.data["user"]["is_verified_student"])

    def test_full_marketplace_lifecycle_listing_chat_sold_verified_review(self):
        # Seller signs in (Alina at AIU)
        seller_auth = self.client.post("/api/v1/auth/gmail/", {"email": "alina.e@alatoo.edu.kg"}, format="json").data
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {seller_auth['access']}")

        # Create listing
        create_res = self.client.post(
            "/api/v1/listings/",
            {
                "title": "Linear Algebra Textbook",
                "category_slug": "textbooks",
                "university_slug": "aiu",
                "deal_type": "sell",
                "price_kgs": 1100,
                "condition": "great",
                "language": "en",
                "pickup_spot": "AIU Main Building",
                "description": "Clean copy",
                "sample_photo": "calculus-textbook.jpg",
            },
            format="json",
        )
        self.assertEqual(create_res.status_code, status.HTTP_201_CREATED)
        listing_id = create_res.data["id"]

        # Buyer signs in (Timur at AIU)
        buyer_auth = self.client.post("/api/v1/auth/gmail/", {"email": "timur.k@alatoo.edu.kg"}, format="json").data
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {buyer_auth['access']}")

        # Favorite + start chat + send message
        fav_res = self.client.post(f"/api/v1/favorites/{listing_id}/")
        self.assertEqual(fav_res.status_code, status.HTTP_201_CREATED)

        chat_res = self.client.post("/api/v1/chats/", {"listing_id": listing_id}, format="json")
        self.assertEqual(chat_res.status_code, status.HTTP_201_CREATED)
        chat_id = chat_res.data["id"]

        msg_res = self.client.post(f"/api/v1/chats/{chat_id}/messages/", {"body": "Meet at 14:00?"}, format="json")
        self.assertEqual(msg_res.status_code, status.HTTP_201_CREATED)

        # Buyer cannot review before Sold
        early_rev = self.client.post(f"/api/v1/listings/{listing_id}/reviews/", {"rating": 5}, format="json")
        self.assertEqual(early_rev.status_code, status.HTTP_400_BAD_REQUEST)

        # Seller marks Sold to Timur
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {seller_auth['access']}")
        buyers_res = self.client.get(f"/api/v1/listings/{listing_id}/buyers/")
        self.assertEqual(len(buyers_res.data), 1)
        buyer_id = buyers_res.data[0]["id"]

        sold_res = self.client.post(
            f"/api/v1/listings/{listing_id}/status/",
            {"status": "sold", "sold_to_user_id": buyer_id},
            format="json",
        )
        self.assertEqual(sold_res.status_code, status.HTTP_200_OK)
        self.assertEqual(sold_res.data["status"], "sold")

        # Buyer submits verified 5-star review
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {buyer_auth['access']}")
        rev_res = self.client.post(
            f"/api/v1/listings/{listing_id}/reviews/",
            {"rating": 5, "comment": "Smooth campus handover!"},
            format="json",
        )
        self.assertEqual(rev_res.status_code, status.HTTP_201_CREATED)

        # OpenAPI schema endpoint works
        schema_res = self.client.get("/api/schema/")
        self.assertEqual(schema_res.status_code, status.HTTP_200_OK)

    def test_student_requests_filter_by_university(self):
        res = self.client.get("/api/v1/requests/?university=bsu")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(len(res.data["results"]), 3)
