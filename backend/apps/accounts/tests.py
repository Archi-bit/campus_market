import hashlib
import hmac
import io
import time

from django.core.files.uploadedfile import SimpleUploadedFile
from django.core.management import call_command
from django.test import override_settings
from PIL import Image
from rest_framework import status
from rest_framework.test import APITestCase

from apps.accounts.models import User
from apps.listings.models import Listing


def _make_png_file(name="photo.png") -> SimpleUploadedFile:
    buf = io.BytesIO()
    Image.new("RGB", (64, 64), color=(20, 120, 80)).save(buf, format="PNG")
    return SimpleUploadedFile(name, buf.getvalue(), content_type="image/png")


class CampusMarketSecurityAndAPITests(APITestCase):
    def setUp(self):
        call_command("seed_campus_data")
        # Assign known test passwords for seeded accounts used in lifecycle tests
        for email in ("alina.e@alatoo.edu.kg", "timur.k@alatoo.edu.kg", "aizhan.s@alatoo.edu.kg"):
            u = User.objects.get(email=email)
            u.set_password("CampusTest#2026")
            u.save(update_fields=["password"])

    def test_meta_endpoint_returns_universities_categories_and_support(self):
        health = self.client.get("/api/v1/health/")
        self.assertEqual(health.status_code, status.HTTP_200_OK)
        self.assertEqual(health.data["status"], "ok")
        self.assertEqual(health.data["db"], "ok")
        self.assertEqual(health.data["cache"], "ok")

        res = self.client.get("/api/v1/meta/")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(len(res.data["universities"]), 5)
        self.assertEqual(len(res.data["categories"]), 6)
        self.assertIn("auth", res.data)
        self.assertEqual(res.data["support"]["phone"], "+996 709 92 82 35")
        self.assertEqual(res.data["support"]["whatsapp_url"], "https://wa.me/996709928235")

    def test_register_login_logout_and_mass_assignment_defense(self):
        # 1. Attempting to escalate privileges via mass assignment on register is ignored
        reg = self.client.post(
            "/api/v1/auth/register/",
            {
                "email": "new.student@alatoo.edu.kg",
                "password": "CampusStrong#2026",
                "password_confirm": "CampusStrong#2026",
                "full_name": "New AIU Student",
                "is_superuser": True,
                "is_staff": True,
                "is_verified_student": True,
            },
            format="json",
        )
        self.assertEqual(reg.status_code, status.HTTP_201_CREATED)
        self.assertFalse(reg.data["needs_onboarding"])
        self.assertEqual(reg.data["user"]["university_slug"], "aiu")
        self.assertEqual(reg.data["user"]["role"], "student")
        self.assertFalse(reg.data["user"]["is_staff"])
        self.assertFalse(reg.data["user"]["is_verified_student"])

        user = User.objects.get(email="new.student@alatoo.edu.kg")
        self.assertFalse(user.is_superuser)
        self.assertFalse(user.is_staff)

        # 2. Duplicate registration is rejected
        dup = self.client.post(
            "/api/v1/auth/register/",
            {
                "email": "new.student@alatoo.edu.kg",
                "password": "CampusStrong#2026",
                "password_confirm": "CampusStrong#2026",
            },
            format="json",
        )
        self.assertEqual(dup.status_code, status.HTTP_400_BAD_REQUEST)

        # 3. Wrong password returns 401
        bad_login = self.client.post(
            "/api/v1/auth/login/",
            {"email": "new.student@alatoo.edu.kg", "password": "WrongPassword#1"},
            format="json",
        )
        self.assertEqual(bad_login.status_code, status.HTTP_401_UNAUTHORIZED)

        # 4. Valid login works & logout blacklists refresh token
        ok_login = self.client.post(
            "/api/v1/auth/login/",
            {"email": "new.student@alatoo.edu.kg", "password": "CampusStrong#2026"},
            format="json",
        )
        self.assertEqual(ok_login.status_code, status.HTTP_200_OK)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {ok_login.data['access']}")

        # PATCH /me/ cannot modify email or privilege flags
        patch_me = self.client.patch(
            "/api/v1/me/",
            {"email": "hijack@alatoo.edu.kg", "is_staff": True, "is_verified_student": True, "full_name": "Updated Name"},
            format="json",
        )
        self.assertEqual(patch_me.status_code, status.HTTP_200_OK)
        self.assertEqual(patch_me.data["email"], "new.student@alatoo.edu.kg")
        self.assertFalse(patch_me.data["is_staff"])
        self.assertEqual(patch_me.data["full_name"], "Updated Name")

        # Password change validation: reject missing/wrong current_password when password exists
        bad_empty = self.client.post(
            "/api/v1/auth/change-password/",
            {"current_password": "", "new_password": "NewStrongPassword#2", "new_password_confirm": "NewStrongPassword#2"},
            format="json",
        )
        self.assertEqual(bad_empty.status_code, status.HTTP_400_BAD_REQUEST)

        bad_cur = self.client.post(
            "/api/v1/auth/change-password/",
            {"current_password": "WrongPassword#9", "new_password": "NewStrongPassword#2", "new_password_confirm": "NewStrongPassword#2"},
            format="json",
        )
        self.assertEqual(bad_cur.status_code, status.HTTP_400_BAD_REQUEST)

        # Logout revokes refresh token
        logout_res = self.client.post("/api/v1/auth/logout/", {"refresh": ok_login.data["refresh"]}, format="json")
        self.assertEqual(logout_res.status_code, status.HTTP_200_OK)
        refresh_after = self.client.post(
            "/api/v1/auth/token/refresh/", {"refresh": ok_login.data["refresh"]}, format="json"
        )
        self.assertEqual(refresh_after.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_change_password_for_oauth_user_without_password(self):
        oauth_user = User.objects.create(username="oauth_test", email="oauth.test@gmail.com", full_name="OAuth Test")
        oauth_user.set_unusable_password()
        oauth_user.save()

        login_user = User.objects.get(email="oauth.test@gmail.com")
        self.client.force_authenticate(user=login_user)
        me = self.client.get("/api/v1/me/")
        self.assertFalse(me.data["has_password"])

        # Passing a bogus current_password when no password exists must be rejected (400)
        bogus = self.client.post(
            "/api/v1/auth/change-password/",
            {"current_password": "wrong_value", "new_password": "NewStrongPassword#2", "new_password_confirm": "NewStrongPassword#2"},
            format="json",
        )
        self.assertEqual(bogus.status_code, status.HTTP_400_BAD_REQUEST)

        # Leaving current_password empty sets the initial password cleanly
        ok_set = self.client.post(
            "/api/v1/auth/change-password/",
            {"current_password": "", "new_password": "NewStrongPassword#2", "new_password_confirm": "NewStrongPassword#2"},
            format="json",
        )
        self.assertEqual(ok_set.status_code, status.HTTP_200_OK)
        self.assertTrue(ok_set.data["has_password"])

        # Subsequent change with wrong current password MUST fail (400)
        second_wrong = self.client.post(
            "/api/v1/auth/change-password/",
            {"current_password": "WrongPassword#9", "new_password": "AnotherStrongPassword#3", "new_password_confirm": "AnotherStrongPassword#3"},
            format="json",
        )
        self.assertEqual(second_wrong.status_code, status.HTTP_400_BAD_REQUEST)

    def test_passwordless_gmail_takeover_blocked(self):
        # Bare email login without Google OAuth id_token must NEVER succeed
        res = self.client.post("/api/v1/auth/gmail/", {"email": "alina.e@alatoo.edu.kg"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_503_SERVICE_UNAVAILABLE)

    def test_personal_email_requires_onboarding(self):
        res = self.client.post(
            "/api/v1/auth/register/",
            {
                "email": "personal.user@gmail.com",
                "password": "CampusStrong#2026",
                "password_confirm": "CampusStrong#2026",
            },
            format="json",
        )
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertTrue(res.data["needs_onboarding"])

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {res.data['access']}")
        ob = self.client.post("/api/v1/auth/onboarding/", {"university_slug": "auca"}, format="json")
        self.assertEqual(ob.status_code, status.HTTP_200_OK)
        self.assertFalse(ob.data["needs_onboarding"])
        self.assertEqual(ob.data["user"]["university_slug"], "auca")

    @override_settings(TELEGRAM_BOT_TOKEN="test_campus_bot_token", DEBUG=True)
    def test_telegram_replay_defense_and_two_step_otp_email_verification(self):
        # Stale auth_date (>24h old) must be rejected
        stale = {"id": 77712345, "first_name": "Nursultan", "username": "nurs_kg", "auth_date": 1700000000}
        check_stale = "\n".join(f"{k}={v}" for k, v in sorted(stale.items()))
        secret = hashlib.sha256(b"test_campus_bot_token").digest()
        stale["hash"] = hmac.new(secret, check_stale.encode(), hashlib.sha256).hexdigest()
        res_stale = self.client.post("/api/v1/auth/telegram/", stale, format="json")
        self.assertEqual(res_stale.status_code, status.HTTP_403_FORBIDDEN)

        # Fresh auth_date accepted
        payload = {"id": 77712345, "first_name": "Nursultan", "username": "nurs_kg", "auth_date": int(time.time())}
        check_str = "\n".join(f"{k}={v}" for k, v in sorted(payload.items()))
        payload["hash"] = hmac.new(secret, check_str.encode(), hashlib.sha256).hexdigest()

        res = self.client.post("/api/v1/auth/telegram/", payload, format="json")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertTrue(res.data["needs_onboarding"])
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {res.data['access']}")

        ob = self.client.post("/api/v1/auth/onboarding/", {"university_slug": "kstu"}, format="json")
        self.assertEqual(ob.status_code, status.HTTP_200_OK)

        # 2-step OTP email verification
        req_otp = self.client.post("/api/v1/auth/verify-email/", {"email": "nurs@kstu.kg"}, format="json")
        self.assertEqual(req_otp.status_code, status.HTTP_200_OK)
        self.assertEqual(req_otp.data["status"], "code_sent")
        dev_code = req_otp.data["dev_code"]

        bad_otp = self.client.post(
            "/api/v1/auth/verify-email/", {"email": "nurs@kstu.kg", "code": "000000"}, format="json"
        )
        self.assertEqual(bad_otp.status_code, status.HTTP_400_BAD_REQUEST)

        ok_otp = self.client.post(
            "/api/v1/auth/verify-email/", {"email": "nurs@kstu.kg", "code": dev_code}, format="json"
        )
        self.assertEqual(ok_otp.status_code, status.HTTP_200_OK)
        self.assertTrue(ok_otp.data["user"]["is_verified_student"])

    def test_malicious_upload_rejected_and_real_image_sanitized_to_webp(self):
        login = self.client.post(
            "/api/v1/auth/login/",
            {"email": "alina.e@alatoo.edu.kg", "password": "CampusTest#2026"},
            format="json",
        ).data
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {login['access']}")

        # Uploading SVG / text payload disguised as image must fail with 400
        bad_svg = SimpleUploadedFile(
            "evil.svg",
            b'<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
            content_type="image/svg+xml",
        )
        bad_res = self.client.post(
            "/api/v1/listings/",
            {
                "title": "Bad Upload Test",
                "category_slug": "textbooks",
                "university_slug": "aiu",
                "deal_type": "sell",
                "price_kgs": 500,
                "condition": "good",
                "uploaded_images": bad_svg,
            },
            format="multipart",
        )
        self.assertEqual(bad_res.status_code, status.HTTP_400_BAD_REQUEST)

        # Uploading real PNG succeeds and re-encodes to .webp with randomized filename
        ok_res = self.client.post(
            "/api/v1/listings/",
            {
                "title": "Clean Photo Listing",
                "category_slug": "textbooks",
                "university_slug": "aiu",
                "deal_type": "sell",
                "price_kgs": 900,
                "condition": "good",
                "uploaded_images": _make_png_file("my_photo.png"),
            },
            format="multipart",
        )
        self.assertEqual(ok_res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(len(ok_res.data["images"]), 1)
        self.assertTrue(ok_res.data["images"][0]["url"].endswith(".webp"))
        self.assertNotIn("my_photo", ok_res.data["images"][0]["url"])

    def test_idor_archived_visibility_and_verified_buyer_lifecycle(self):
        seller_auth = self.client.post(
            "/api/v1/auth/login/",
            {"email": "alina.e@alatoo.edu.kg", "password": "CampusTest#2026"},
            format="json",
        ).data
        buyer_auth = self.client.post(
            "/api/v1/auth/login/",
            {"email": "timur.k@alatoo.edu.kg", "password": "CampusTest#2026"},
            format="json",
        ).data
        stranger_auth = self.client.post(
            "/api/v1/auth/login/",
            {"email": "aizhan.s@alatoo.edu.kg", "password": "CampusTest#2026"},
            format="json",
        ).data

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {seller_auth['access']}")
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

        # Archive listing -> stranger cannot view it (404), seller can view it (200)
        self.client.post(f"/api/v1/listings/{listing_id}/status/", {"status": "archived"}, format="json")
        self.assertEqual(self.client.get(f"/api/v1/listings/{listing_id}/").status_code, status.HTTP_200_OK)

        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {stranger_auth['access']}")
        self.assertEqual(self.client.get(f"/api/v1/listings/{listing_id}/").status_code, status.HTTP_404_NOT_FOUND)

        # Reactivate for sale lifecycle
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {seller_auth['access']}")
        self.client.post(f"/api/v1/listings/{listing_id}/status/", {"status": "active"}, format="json")

        # Cannot mark sold to a user who never chatted about this listing
        fake_sold = self.client.post(
            f"/api/v1/listings/{listing_id}/status/",
            {"status": "sold", "sold_to_user_id": stranger_auth["user"]["id"]},
            format="json",
        )
        self.assertEqual(fake_sold.status_code, status.HTTP_400_BAD_REQUEST)

        # Buyer starts chat + sends message
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {buyer_auth['access']}")
        chat_res = self.client.post("/api/v1/chats/", {"listing_id": listing_id}, format="json")
        self.assertEqual(chat_res.status_code, status.HTTP_201_CREATED)
        chat_id = chat_res.data["id"]

        # Overlong message (>2000 chars) rejected
        long_msg = self.client.post(
            f"/api/v1/chats/{chat_id}/messages/", {"body": "a" * 2001}, format="json"
        )
        self.assertEqual(long_msg.status_code, status.HTTP_400_BAD_REQUEST)

        msg_res = self.client.post(f"/api/v1/chats/{chat_id}/messages/", {"body": "Meet at 14:00?"}, format="json")
        self.assertEqual(msg_res.status_code, status.HTTP_201_CREATED)

        # Stranger cannot read or post in buyer/seller chat (403)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {stranger_auth['access']}")
        self.assertEqual(self.client.get(f"/api/v1/chats/{chat_id}/messages/").status_code, status.HTTP_403_FORBIDDEN)

        # Seller marks Sold to verified chat buyer (Timur)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {seller_auth['access']}")
        sold_res = self.client.post(
            f"/api/v1/listings/{listing_id}/status/",
            {"status": "sold", "sold_to_user_id": buyer_auth["user"]["id"]},
            format="json",
        )
        self.assertEqual(sold_res.status_code, status.HTTP_200_OK)

        # Buyer submits verified 5-star review
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {buyer_auth['access']}")
        rev_res = self.client.post(
            f"/api/v1/listings/{listing_id}/reviews/",
            {"rating": 5, "comment": "Smooth campus handover!"},
            format="json",
        )
        self.assertEqual(rev_res.status_code, status.HTTP_201_CREATED)

    def test_student_requests_filter_by_university(self):
        res = self.client.get("/api/v1/requests/?university=bsu")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertEqual(len(res.data["results"]), 3)
