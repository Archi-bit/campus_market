# Этап 2. Архитектура проекта — Campus Market

> **Статус:** Согласовано  
> **Архитектурный стиль:** Монорепозиторий с независимым headless API-first бэкендом (единый API для веб-сайта и будущего мобильного приложения)

---

## 1. Технологический стек и структура монорепозитория

### Выбранный стек
- **Backend (независимый headless API, без Django Templates):**
  - **Python 3.12+ / Django 5.x + Django REST Framework (DRF)** — REST API (`/api/v1/...`).
  - **Django Channels + Redis** — WebSocket-сервер для real-time чата, статусов прочтения и индикатора `Online`.
  - **PostgreSQL 16** — основная БД + встроенный полнотекстовый поиск (`Full-Text Search` + `pg_trgm` для EN/RU).
  - **SimpleJWT (`djangorestframework-simplejwt`)** — stateless JWT-аутентификация (`access` + `refresh` токены), одинаково удобная для веба и нативных мобильных приложений (iOS/Android/Flutter/React Native).
  - **drf-spectacular** — автоматическая генерация OpenAPI 3 схемы и Swagger UI (`/api/schema/`, `/api/docs/`) как единый контракт для фронтенда и будущих мобильных клиентов.
  - **Pillow + `django-storages` (S3 / Cloudflare R2 / MinIO)** — валидация, оптимизация (WebP) и хранение фото объявлений и вложений чата.
- **Frontend (Mobile-First Web App):**
  - **Next.js (App Router) + React + TypeScript** — чистый клиент к DRF API, без рендеринга через Django Templates.
  - **Tailwind CSS + доступные UI-примитивы (Radix UI) + Lucide Icons**.
  - **next-intl** — локализация интерфейса (`EN` / `RU`).
  - **TanStack Query + OpenAPI TypeScript types** — кэширование запросов, оптимистичные обновления (лайки, сообщения) и строгая типизация по контракту DRF.
- **Инфраструктура (Dev / Prod):**
  - **Docker Compose** для локального запуска всего стека одной командой (`postgres`, `redis`, `minio`, `backend`, `frontend`).

### Структура монорепозитория
```text
campus_market/
├── docs/                     # Документация этапов (концепция, архитектура, дизайн-решения)
│   ├── 01-concept.md
│   └── 02-architecture.md
├── backend/                  # Независимый Django + DRF + Channels API
│   ├── config/               # settings, urls, asgi.py (HTTP + WebSocket)
│   └── apps/
│       ├── accounts/         # Auth (Google OAuth, Telegram HMAC), JWT, User, Onboarding
│       ├── universities/     # Справочник вузов, домены почты, точки кампуса, категории
│       ├── listings/         # Объявления, фото, поиск/фильтры, статусы, избранное
│       ├── chats/            # Диалоги, сообщения, WebSocket consumers (Channels)
│       ├── reviews/          # Оценки и отзывы после сделки, пересчёт рейтинга
│       └── moderation/       # Жалобы, поддержка, админ-метрики пилота (5 KPI)
├── frontend/                 # Mobile-First Next.js веб-клиент (EN/RU)
│   └── src/
│       ├── app/              # Маршруты Next.js App Router
│       ├── components/       # UI-кит и общие компоненты (Mobile/Tablet/Desktop)
│       ├── features/         # Модули по доменам (auth, listings, chat, profile)
│       ├── lib/api/          # Единый API-клиент (HTTP + WS + JWT refresh)
│       └── messages/         # Словари переводов en.json / ru.json
└── docker-compose.yml
```

---

## 2. Карта сайта (Sitemap)

| Маршрут (URL) | Страница / Экран | Доступ | Назначение |
|---|---|---|---|
| `/` | Home | Public | Выбор вуза, поиск, 6 категорий, свежие объявления |
| `/listings` | Browse Listings | Public | Каталог с чипами категорий, типом сделки, сортировкой и фильтрами |
| `/search` | Search & Filters | Public | Полноэкранные фильтры (на мобильных); на десктопе — панель в `/listings` |
| `/listings/[id]` | Product Details | Public | Галерея, характеристики, точка встречи, продавец с рейтингом, `Message Seller` |
| `/auth` | Sign In / Sign Up | Guest | Вход через Google (вузовский/личный Gmail) или Telegram |
| `/onboarding` | University Selection | Auth (new) | Обязательный выбор вуза для личного Gmail и Telegram |
| `/listings/new` | Create Listing | Auth | Публикация объявления с фото, типом сделки, ценой/обменом/даром |
| `/listings/[id]/edit` | Edit Listing | Auth (owner) | Редактирование объявления |
| `/chats` | Chats List | Auth | Список диалогов с превью товара и непрочитанными |
| `/chats/[id]` | Chat Room | Auth (member) | Чат 1-на-1 с привязкой к товару, фото-вложениями и статусом прочтения |
| `/favorites` | Favorites | Auth | Избранные объявления |
| `/profile` | Profile | Auth | Аватар, статус студента, статистика (`Listings / Favorites / Sold`), меню |
| `/profile/listings` | My Listings | Auth | Управление своими объявлениями (`Active / Sold / Archived`), закрытие сделки |
| `/profile/settings` | Settings | Auth | Язык (`EN/RU`), смена вуза, привязка вузовской почты, выход |
| `/users/[id]` | Public Seller Profile | Public | Активные товары продавца и его отзывы |
| `/support` | Help & Support | Public | FAQ, правила безопасного обмена на кампусе, обращение в поддержку |
| `/admin` | Django Admin / Pilot Dashboard | Admin | Модерация жалоб, справочники вузов/категорий, 5 метрик пилота |

---

## 3. Система навигации (Mobile-First → Tablet / Desktop)

- **Mobile (`< 768px`):**
  - Нижний фиксированный таббар (5 вкладок): `Home` · `Catalog` · `+ Sell` (центральный акцент) · `Chats` (счётчик непрочитанных) · `Profile`.
  - Верхняя шапка на главных экранах: логотип + выбор вуза (`AIU ▾`), иконка `Favorites` (сердце), переключатель языка (`EN/RU`).
  - На внутренних экранах (`Product Details`, `Create Listing`, `Chat Room`, `Search & Filters`) таббар скрывается, вверху — кнопка `← Back`.
- **Tablet (`768–1023px`) и Desktop (`>= 1024px`):**
  - Верхняя фиксированная навигация: логотип + выбор вуза, строка поиска, кнопка `+ Post Listing`, иконки `Favorites`, `Chats`, `EN/RU`, аватар `Profile`.
  - В каталоге фильтры вынесены в левую колонку; в чатах — split-view (список диалогов слева + открытый чат справа); в карточке товара — 2-колоночная композиция.

---

## 4. Модель данных (PostgreSQL)

1. **`universities`**: `id`, `slug`, `name_en`, `name_ru`, `short_name`, `city`, `email_domains` (ArrayField), `campus_spots` (ArrayField), `is_default` (`true` для AIU).
2. **`users`** (кастомный `AbstractUser`): `id` (UUID), `full_name`, `avatar_url`, `email` (nullable), `telegram_id` (unique, nullable), `telegram_username`, `university_id` (FK, nullable до onboarding), `is_verified_student` (bool), `verified_email`, `preferred_locale` (`en | ru`), `rating_avg` (Decimal), `reviews_count` (int), `last_active_at`, `created_at`.
3. **`categories`**: `id`, `slug`, `name_en`, `name_ru`, `icon_key`, `sort_order`.
4. **`listings`**: `id` (UUID), `seller_id` (FK), `category_id` (FK), `university_id` (FK), `title`, `description`, `deal_type` (`sell | swap | free`), `price_kgs` (int, nullable), `condition` (`new | like_new | great | good | fair`), `language` (`en | ru | kg | other`, nullable — для учебников), `pickup_spot` (str, nullable), `status` (`active | reserved | sold | archived`), `sold_to_user_id` (FK, nullable), `views_count`, `is_promoted` (bool, задел на будущее), `created_at`, `updated_at`, `sold_at`.
5. **`listing_images`**: `id`, `listing_id` (FK), `image` (storage path/URL), `sort_order`.
6. **`favorites`**: `user_id` (FK), `listing_id` (FK), `created_at` — `UniqueConstraint(user, listing)`.
7. **`conversations`**: `id` (UUID), `listing_id` (FK), `buyer_id` (FK), `seller_id` (FK), `last_message_preview`, `last_message_at`, `created_at` — `UniqueConstraint(listing, buyer)`.
8. **`messages`**: `id` (UUID), `conversation_id` (FK), `sender_id` (FK), `body`, `attachment_url`, `is_read`, `created_at`.
9. **`reviews`**: `id` (UUID), `listing_id` (FK), `reviewer_id` (FK), `seller_id` (FK), `rating` (1..5), `comment`, `created_at` — `UniqueConstraint(listing, reviewer)` + проверка `listing.status == 'sold'` и `listing.sold_to_user_id == reviewer_id`.
10. **`reports`**: `id`, `reporter_id`, `target_type` (`listing | user | message | support`), `target_id`, `reason`, `status` (`open | resolved | dismissed`), `created_at`.

---

## 5. Единый API-контракт (`/api/v1/` + WebSocket `/ws/`)

Спроектирован одинаково для веб-клиента и будущих мобильных приложений (JWT `Authorization: Bearer <access_token>`):

- **Auth (`/api/v1/auth/`):**
  - `POST /google/` — обмен Google ID token → проверка домена email по `universities.email_domains` → выдача JWT + флаг `needs_onboarding` (`false` для вузовского email, `true` для личного Gmail без вуза).
  - `POST /telegram/` — проверка HMAC-SHA256 подписи Telegram Login Widget → выдача JWT + флаг `needs_onboarding`.
  - `POST /onboarding/` — сохранение обязательного `university_id`.
  - `POST /token/refresh/`, `POST /logout/`.
- **Справочники:** `GET /api/v1/meta/` (вузы, категории `EN/RU`, допустимые состояния и языки).
- **Объявления (`/api/v1/listings/`):**
  - `GET /` (фильтры: `q`, `category`, `university`, `deal_type`, `condition`, `language`, `min_price`, `max_price`, `sort`, cursor/page pagination).
  - `POST /` (multipart или JSON + предварительно загруженные фото), `GET /:id/`, `PATCH /:id/`, `DELETE /:id/`.
  - `POST /:id/status/` — смена статуса (`active / reserved / sold / archived`, + `sold_to_user_id`).
- **Избранное:** `GET /api/v1/favorites/`, `POST /api/v1/favorites/:listing_id/`, `DELETE /api/v1/favorites/:listing_id/`.
- **Чаты (HTTP + WebSocket):**
  - `GET /api/v1/chats/`, `POST /api/v1/chats/` (создать/получить диалог по `listing_id`).
  - `GET /api/v1/chats/:id/messages/`, `POST /api/v1/chats/:id/messages/`, `POST /api/v1/chats/:id/read/`.
  - `WS /ws/chats/:conversation_id/?token=<jwt>` — мгновенная доставка сообщений, галочки прочтения, статус `Online`.
- **Отзывы и профиль:**
  - `GET /api/v1/users/:id/`, `GET /api/v1/users/:id/reviews/`, `POST /api/v1/listings/:id/reviews/`.
  - `GET/PATCH /api/v1/me/`, `GET /api/v1/me/listings/`.
- **Поддержка и пилот-аналитика:**
  - `POST /api/v1/reports/`, `GET /api/v1/admin/metrics/` (5 KPI пилота).
- **Документация контракта:** `GET /api/schema/`, `GET /api/docs/` (Swagger UI).
