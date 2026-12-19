from decimal import Decimal

from django.core.management.base import BaseCommand
from django.utils import timezone

from apps.accounts.models import User
from apps.chats.models import Conversation, Message
from apps.listings.models import Favorite, Listing, ListingImage, StudentRequest
from apps.universities.models import Category, University


UNIVERSITIES_DATA = [
    {
        "slug": "aiu",
        "short_name": "AIU",
        "name_en": "Ala-Too International University",
        "name_ru": "Международный университет Ала-Тоо",
        "city_en": "Bishkek · Pilot campus",
        "city_ru": "Бишкек · Пилотный кампус",
        "email_domains": ["alatoo.edu.kg"],
        "campus_spots": ["AIU Main Building Lobby", "AIU Block B", "AIU Library 2nd Floor", "AIU Dormitory Entrance"],
        "is_default": True,
        "sort_order": 1,
    },
    {
        "slug": "auca",
        "short_name": "AUCA",
        "name_en": "American University of Central Asia",
        "name_ru": "АУЦА (Американский университет)",
        "city_en": "Bishkek",
        "city_ru": "Бишкек",
        "email_domains": ["auca.kg"],
        "campus_spots": ["AUCA Main Atrium", "AUCA Library 3rd Floor", "AUCA Coffee Corner"],
        "is_default": False,
        "sort_order": 2,
    },
    {
        "slug": "krsu",
        "short_name": "KRSU",
        "name_en": "Kyrgyz-Russian Slavic University",
        "name_ru": "КРСУ им. Б.Н. Ельцина",
        "city_en": "Bishkek",
        "city_ru": "Бишкек",
        "email_domains": ["krsu.edu.kg"],
        "campus_spots": ["КРСУ Главный корпус (ул. Киевская 44)", "КРСУ Корпус на Чуй 42", "КРСУ Библиотека"],
        "is_default": False,
        "sort_order": 3,
    },
    {
        "slug": "kstu",
        "short_name": "KSTU",
        "name_en": "Kyrgyz State Technical University",
        "name_ru": "КГТУ им. И. Раззакова",
        "city_en": "Bishkek",
        "city_ru": "Бишкек",
        "email_domains": ["kstu.kg"],
        "campus_spots": ["КГТУ Главный корпус (пр. Ч. Айтматова 66)", "КГТУ Корпус 2 (Политех)", "Общежитие КГТУ"],
        "is_default": False,
        "sort_order": 4,
    },
    {
        "slug": "bsu",
        "short_name": "BSU",
        "name_en": "Bishkek State University",
        "name_ru": "БГУ им. К. Карасаева",
        "city_en": "Bishkek",
        "city_ru": "Бишкек",
        "email_domains": ["bsu.kg"],
        "campus_spots": ["БГУ Главный корпус (пр. Ч. Айтматова 27)", "БГУ Читальный зал", "БГУ Главный холл"],
        "is_default": False,
        "sort_order": 5,
    },
]

CATEGORIES_DATA = [
    {"slug": "textbooks", "name_en": "Textbooks", "name_ru": "Учебники", "icon_key": "i-book", "sort_order": 1},
    {"slug": "dorm", "name_en": "Dorm essentials", "name_ru": "Для общежития", "icon_key": "i-lamp", "sort_order": 2},
    {"slug": "electronics", "name_en": "Electronics", "name_ru": "Электроника", "icon_key": "i-laptop", "sort_order": 3},
    {"slug": "clothing", "name_en": "Clothing", "name_ru": "Одежда", "icon_key": "i-shirt", "sort_order": 4},
    {"slug": "accessories", "name_en": "Accessories", "name_ru": "Аксессуары", "icon_key": "i-bag", "sort_order": 5},
    {"slug": "other", "name_en": "Other", "name_ru": "Другое", "icon_key": "i-grid", "sort_order": 6},
]

USERS_DATA = [
    ("u1", "alina.e@alatoo.edu.kg", "Alina Epkinova", "aiu", True, "5.00", 8),
    ("u2", "aizhan.s@alatoo.edu.kg", "Aizhan S.", "aiu", True, "4.90", 12),
    ("u3", "timur.k@alatoo.edu.kg", "Timur K.", "aiu", True, "4.80", 5),
    ("u4", "daniyar.m@kstu.kg", "Daniyar M.", "kstu", True, "4.70", 4),
    ("u5", "nurai.b@alatoo.edu.kg", "Nurai B.", "aiu", True, "5.00", 6),
    ("u6", "bermet.t@auca.kg", "Bermet T.", "auca", True, "4.90", 9),
    ("u7", "eldar.a@auca.kg", "Eldar A.", "auca", True, "4.80", 7),
    ("u8", "kseniya.r@krsu.edu.kg", "Kseniya R.", "krsu", True, "4.90", 11),
    ("u9", "nurlan.j@gmail.com", "Nurlan J.", "krsu", False, "4.60", 3),
    ("u10", "aibek.o@kstu.kg", "Aibek O.", "kstu", True, "4.90", 8),
    ("u11", "madina.k@bsu.kg", "Madina K.", "bsu", True, "5.00", 5),
    ("u12", "sanzhar.e@gmail.com", "Sanzhar E.", "bsu", False, "4.70", 4),
]

LISTINGS_DATA = [
    # AIU
    ("u2", "aiu", "textbooks", "Calculus Textbook (8th Edition)", "sell", 1200, "good", "en", "AIU Main Building Lobby",
     "Stewart Calculus 8th Edition used for MATH-101 and MATH-102 at AIU. Clean hardcover, light pencil notes in Chapter 2.", "calculus-textbook.jpg", "active"),
    ("u1", "aiu", "dorm", "LED Desk Lamp", "swap", None, "like_new", None, "AIU Dormitory Entrance",
     "Warm adjustable study lamp with matte green shade. Open to swap for an electric kettle or Python textbook.", "dorm-desk-lamp.jpg", "active"),
    ("u5", "aiu", "clothing", "Hoodie (L size)", "sell", 850, "great", None, "AIU Block B",
     "Heavyweight slate-blue cotton hoodie, worn twice. Clean and ready for campus pickup.", "campus-hoodie.jpg", "active"),
    ("u3", "aiu", "textbooks", "Physics Lecture Notes Pack", "free", 0, "good", "en", "AIU Library 2nd Floor",
     "Complete handwritten Physics I & II spiral notebooks with solved midterm problems. Giving away to freshmen.", "physics-notes.jpg", "active"),
    ("u2", "aiu", "electronics", "Wireless Earbuds (Completed Demo)", "sell", 3500, "like_new", None, "AIU Main Building Lobby",
     "Compact matte white earbuds with charging case and USB-C cable.", "wireless-earbuds.jpg", "sold"),
    # AUCA
    ("u6", "auca", "textbooks", "FYS & Microeconomics Reader Bundle", "sell", 1450, "great", "en", "AUCA Main Atrium (7/6 Aaly Tokombaev)",
     "Printed AUCA First Year Seminar anthology + Mankiw Principles of Microeconomics. Highlighted cleanly.", "calculus-textbook.jpg", "active"),
    ("u7", "auca", "electronics", 'Ultrabook 14" (i5, 8GB, 256GB SSD)', "sell", 16500, "great", None, "AUCA Library 3rd Floor",
     "Lightweight aluminum laptop, battery holds 5+ hours. Used for essays, Stata, and Figma. Charger included.", "student-laptop.jpg", "active"),
    ("u6", "auca", "accessories", "Noise-Cancelling Earbuds", "swap", None, "like_new", None, "AUCA Coffee Corner",
     "Matte white earbuds in great condition. Open to swap for a desk lamp or Statistics textbook.", "wireless-earbuds.jpg", "active"),
    ("u7", "auca", "dorm", "Minimalist Reading Lamp", "sell", 950, "like_new", None, "AUCA Main Entrance",
     "Warm LED study lamp, moving out after graduation and selling dorm desk items.", "dorm-desk-lamp.jpg", "active"),
    # KRSU
    ("u8", "krsu", "textbooks", "Конспекты по анатомии и биохимии (2 курс)", "sell", 700, "great", "ru", "КРСУ Главный корпус (ул. Киевская 44)",
     "Аккуратные тетради со схемами, таблицами и разбором экзаменационных билетов медфака КРСУ.", "physics-notes.jpg", "active"),
    ("u9", "krsu", "dorm", "Настольная лампа для общаги", "sell", 800, "good", None, "КРСУ Корпус на Чуй 42",
     "Устойчивая лампа с тёплым светом, не слепит глаза ночью во время подготовки к сессии.", "dorm-desk-lamp.jpg", "active"),
    ("u8", "krsu", "clothing", "Оверсайз худи унисекс (размер L)", "swap", None, "like_new", None, "КРСУ Главный вход",
     "Плотное хлопковое худи серо-синего цвета. Обменяю на учебник по высшей математике или наушники.", "campus-hoodie.jpg", "active"),
    ("u9", "krsu", "textbooks", "Сборник задач по матанализу (Демидович)", "free", 0, "fair", "ru", "КРСУ Библиотека",
     "Отдам даром первокурсникам, все страницы на месте, немного потёртая обложка.", "calculus-textbook.jpg", "active"),
    # KSTU
    ("u4", "kstu", "electronics", "Laptop (i5, 8GB RAM, 256GB SSD)", "sell", 12000, "good", None, "КГТУ Главный корпус (пр. Ч. Айтматова 66)",
     "Надёжный ноутбук для Python, AutoCAD и лабораторных. Батарея держит 4 часа.", "student-laptop.jpg", "active"),
    ("u10", "kstu", "textbooks", "Лабораторные и лекции по физике и ТОЭ", "sell", 550, "good", "ru", "КГТУ Корпус 2 (Политех)",
     "Решённые задачи и аккуратные чертежи по физике и электротехнике для 1–2 курса.", "physics-notes.jpg", "active"),
    ("u4", "kstu", "electronics", "Беспроводные наушники TWS", "sell", 2200, "like_new", None, "КГТУ Столовая / Главный холл",
     "Чистый звук, заряд держат 5 часов, кейс без царапин. Можно проверить при встрече.", "wireless-earbuds.jpg", "active"),
    ("u10", "kstu", "dorm", "Лампа на письменный стол (тёплый свет)", "swap", None, "great", None, "Общежитие КГТУ",
     "Обменяю лампу на USB-хаб или инженерный калькулятор Casio.", "dorm-desk-lamp.jpg", "active"),
    # BSU
    ("u11", "bsu", "textbooks", "English Grammar & Academic Writing Pack", "sell", 900, "great", "en", "БГУ Главный корпус (пр. Ч. Айтматова 27)",
     "Murphy Grammar in Use + Academic Writing workbook. Отлично подойдёт для факультета лингвистики БГУ.", "calculus-textbook.jpg", "active"),
    ("u12", "bsu", "clothing", "Тёплое худи (размер M/L)", "sell", 950, "like_new", None, "БГУ Вход со стороны сквера",
     "Очень мягкий флис внутри, надевал пару раз. Отдам при встрече между парами.", "campus-hoodie.jpg", "active"),
    ("u11", "bsu", "textbooks", "Тетради и шпаргалки по переводоведению", "free", 0, "good", "ru", "БГУ Читальный зал",
     "Передам даром младшим курсам БГУ — конспекты, глоссарий терминов и образцы эссе.", "physics-notes.jpg", "active"),
    ("u12", "bsu", "accessories", "Беспроводные наушники для аудирования", "sell", 2600, "great", None, "БГУ Главный холл",
     "Удобно сидят, хороший микрофон для онлайн-занятий и языковых клубов.", "wireless-earbuds.jpg", "active"),
]

REQUESTS_DATA = [
    ("u3", "aiu", "dorm", "Looking for an electric kettle for AIU dorm", "Need a clean working kettle (1.5L or 1.7L) for dorm room. Can pick up at Main Building.", "sell", 1400, "AIU Dormitory"),
    ("u5", "aiu", "textbooks", "Need Linear Algebra textbook (Lay or Strang, EN)", "Looking for an English edition for Spring semester. Ready to buy or swap for Calculus notes.", "sell", 1200, "AIU Block B"),
    ("u2", "aiu", "dorm", "Anyone selling a mini fridge before graduation?", "Sharing a dorm room with 2 classmates, looking for a compact working mini fridge.", "sell", 6500, "AIU Campus"),
    ("u6", "auca", "textbooks", "Looking for Introduction to Econometrics (Stock & Watson)", "English paperback or clean printed copy needed by Monday. Can meet in AUCA Atrium.", "sell", 1500, "AUCA Main Atrium"),
    ("u7", "auca", "electronics", "Need USB-C to HDMI adapter for class presentations", "Can buy or swap for an extra laptop stand.", "swap", 900, "AUCA Library"),
    ("u6", "auca", "accessories", "Looking for a 15-inch laptop backpack", "Minimalist dark backpack with padded sleeve, clean zippers.", "sell", 2200, "AUCA Main Entrance"),
    ("u8", "krsu", "textbooks", "Ищу атлас анатомии Синельникова (1 или 2 том)", "Куплю б/у в хорошем состоянии для 1 курса медфака КРСУ, заберу в главном корпусе.", "sell", 1800, "КРСУ ул. Киевская 44"),
    ("u9", "krsu", "clothing", "Нужен белый медицинский халат (размер M)", "Чистый хлопковый халат на длинный рукав для практикумов.", "sell", 1000, "КРСУ Медфак"),
    ("u8", "krsu", "dorm", "Ищу настольную лампу или удлинитель для общаги", "Готова купить или обменять на конспекты по химии.", "swap", 900, "КРСУ Главный вход"),
    ("u10", "kstu", "electronics", "Ищу инженерный калькулятор Casio fx-991EX", "Нужен для экзаменов по сопромату и высшей математике. Заберу в Политехе.", "sell", 1600, "КГТУ Главный корпус"),
    ("u4", "kstu", "accessories", "Нужен тубус для чертежей формата A1", "Пластиковый телескопический тубус с ремешком, можно б/у.", "sell", 600, "КГТУ Корпус 2"),
    ("u10", "kstu", "electronics", "Ищу планку ОЗУ DDR4 8GB для ноутбука", "Куплю или обменяю на настольную лампу / мышку.", "swap", 2000, "КГТУ Столовая"),
    ("u11", "bsu", "textbooks", "Ищу учебники HSK 3 / HSK 4 или IELTS Cambridge", "Нужны для подготовки на факультете востоковедения и лингвистики БГУ.", "sell", 1100, "БГУ Главный корпус"),
    ("u12", "bsu", "electronics", "Ищу недорогую подставку под ноутбук", "Складная алюминиевая подставка для учёбы в библиотеке.", "sell", 800, "БГУ Читальный зал"),
    ("u11", "bsu", "dorm", "Нужен органайзер для книг и канцелярии на стол", "Готова купить или обменять на учебник по английской грамматике.", "swap", 700, "БГУ Главный холл"),
]


class Command(BaseCommand):
    help = "Seed Campus Market with all 5 Bishkek universities, 6 categories, students, listings, requests, and starter chats."

    def handle(self, *args, **options):
        unis = {}
        for row in UNIVERSITIES_DATA:
            u, _ = University.objects.update_or_create(slug=row["slug"], defaults=row)
            unis[row["slug"]] = u

        cats = {}
        for row in CATEGORIES_DATA:
            c, _ = Category.objects.update_or_create(slug=row["slug"], defaults=row)
            cats[row["slug"]] = c

        users = {}
        for code, email, name, uni_slug, verified, rating, rev_cnt in USERS_DATA:
            user, created = User.objects.get_or_create(
                email=email,
                defaults={
                    "username": code,
                    "full_name": name,
                    "university": unis[uni_slug],
                    "is_verified_student": verified,
                    "verified_email": email if verified else "",
                    "rating_avg": Decimal(rating),
                    "reviews_count": rev_cnt,
                },
            )
            if created:
                user.set_unusable_password()
                user.save()
            users[code] = user

        # Idempotent listings seed
        if not Listing.objects.exists():
            created_listings = []
            for seller_code, uni_slug, cat_slug, title, deal, price, cond, lang, spot, desc, photo, status_val in LISTINGS_DATA:
                sold_to = users["u1"] if status_val == "sold" else None
                listing = Listing.objects.create(
                    seller=users[seller_code],
                    university=unis[uni_slug],
                    category=cats[cat_slug],
                    title=title,
                    deal_type=deal,
                    price_kgs=price,
                    condition=cond,
                    language=lang,
                    pickup_spot=spot,
                    description=desc,
                    status=status_val,
                    sold_to_user=sold_to,
                    sold_at=timezone.now() if status_val == "sold" else None,
                )
                ListingImage.objects.create(listing=listing, image=f"listings/{photo}", sort_order=0)
                created_listings.append(listing)

            # Starter favorites for Alina (u1)
            for idx in (0, 2, 6, 13):
                if idx < len(created_listings):
                    Favorite.objects.get_or_create(user=users["u1"], listing=created_listings[idx])

            # Starter chats for Alina (u1)
            c1 = Conversation.objects.create(
                listing=created_listings[0],
                buyer=users["u1"],
                seller=users["u2"],
                last_message_preview="Sure! Main Building lobby at 13:00 works great. See you then.",
            )
            Message.objects.create(conversation=c1, sender=users["u1"], body="Hi! Is the Calculus textbook still available?", is_read=True)
            Message.objects.create(conversation=c1, sender=users["u2"], body="Yes, it is available! Are you on AIU campus today or tomorrow?", is_read=True)
            Message.objects.create(conversation=c1, sender=users["u1"], body="Yes! Can I pick it up tomorrow near Main Building around 13:00?", is_read=True)
            Message.objects.create(conversation=c1, sender=users["u2"], body="Sure! Main Building lobby at 13:00 works great. See you then.", is_read=False)

            c2 = Conversation.objects.create(
                listing=created_listings[1],
                buyer=users["u3"],
                seller=users["u1"],
                last_message_preview="Hi! Would you swap the LED desk lamp for a Python programming book?",
            )
            Message.objects.create(conversation=c2, sender=users["u3"], body="Hi! Would you swap the LED desk lamp for a Python programming book?", is_read=False)

        if not StudentRequest.objects.exists():
            for author_code, uni_slug, cat_slug, title, desc, deal, budget, spot in REQUESTS_DATA:
                StudentRequest.objects.create(
                    author=users[author_code],
                    university=unis[uni_slug],
                    category=cats[cat_slug],
                    title=title,
                    description=desc,
                    deal_type=deal,
                    budget_kgs=budget,
                    pickup_spot=spot,
                )

        self.stdout.write(
            self.style.SUCCESS(
                f"Seeded Campus Market: {University.objects.count()} universities, "
                f"{Category.objects.count()} categories, {Listing.objects.count()} listings, "
                f"{StudentRequest.objects.count()} student requests."
            )
        )
