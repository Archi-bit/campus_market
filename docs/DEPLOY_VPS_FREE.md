# Деплой Campus Market на 100% бесплатный VPS (`campus-market.duckdns.org`)

Эта инструкция позволяет развернуть весь проект **полностью бесплатно** на одном Ubuntu VPS:
- **Домен:** `campus-market.duckdns.org` (DuckDNS Free)
- **HTTPS / SSL:** автоматический Let's Encrypt через **Caddy** (автопродление без cron)
- **WAF и защита от DDoS:** встроенный **Coraza WAF (OWASP CRS)** + **caddy-ratelimit** + **Fail2ban** + **UFW** + kernel **sysctl SYN-flood** + **DRF Throttling**
- **Вход через Google (Gmail) + 6-значные коды на Gmail:** Google Cloud Console OAuth Free + Gmail App Password / Brevo Free SMTP
- **Вход через Telegram:** бесплатный Telegram Bot (`@BotFather`)
- **Хранение фото:** Docker volume `backend_media` + безопасная раздача через Caddy (`sandbox` CSP + `nosniff`, все фото перекодируются в `.webp` через Pillow)
- **Мониторинг и бэкапы:** **Sentry Developer Free** + **UptimeRobot Free** (`/api/v1/health/`) + ежедневные бэкапы PostgreSQL в ваш приватный Telegram-чат

---

## Шаг 1. Получите бесплатные ключи и сервер (ручные шаги, ~15–20 мин)

### 1.1. Бесплатный поддомен DuckDNS (2 мин)
1. Перейдите на https://www.duckdns.org и войдите через GitHub или Google.
2. В поле **sub domain** введите `campus-market` → нажмите **add domain**.
3. Скопируйте ваш **`token`** (пригодится для `DUCKDNS_TOKEN`).
4. После создания VPS (Шаг 1.2) вставьте IP-адрес сервера напротив `campus-market.duckdns.org` и нажмите **update ip**.

### 1.2. Бесплатный VPS Ubuntu 22.04 / 24.04 (5 мин)
Выберите один из двух бесплатных вариантов:
- **Вариант A (рекомендуется для студентов):** [GitHub Student Developer Pack](https://education.github.com/pack) (подтверждается вузовской почтой `@alatoo.edu.kg` и др.) → активируйте **$200 кредита в DigitalOcean** → создайте Droplet **Ubuntu 24.04 LTS** (1–2 GB RAM, Frankfurt/Singapore/Amsterdam — хватит на ~2 года бесплатно).
- **Вариант B (навсегда бесплатно):** [Oracle Cloud Always Free](https://www.oracle.com/cloud/free/) → создайте **VM.Standard.A1.Flex** (Ubuntu 24.04, до 4 OCPU / 24 GB RAM). *Важно для Oracle Cloud:* в панели Oracle VCN → Security List откройте входящие TCP-порты `80` и `443` (и UDP `443`).

### 1.3. Google Sign-In (`GOOGLE_CLIENT_ID`, 5 мин, бесплатно)
1. Откройте https://console.cloud.google.com → создайте проект `Campus Market`.
2. **APIs & Services → OAuth consent screen** → выберите **External**, заполните название и ваш email.
3. **Credentials → Create Credentials → OAuth client ID → Web application**:
   - **Authorized JavaScript origins:** `https://campus-market.duckdns.org`
   - **Authorized redirect URIs:** `https://campus-market.duckdns.org`
4. Скопируйте **`Client ID`** (`*.apps.googleusercontent.com`) → это ваш `GOOGLE_CLIENT_ID`.

### 1.4. Отправка 6-значных OTP-кодов на Gmail (3 мин, бесплатно)
- **Способ А — через ваш Gmail (до 500 писем/день бесплатно):**
  1. Включите 2-шаговую аутентификацию в Google-аккаунте.
  2. Откройте https://myaccount.google.com/apppasswords → создайте пароль приложения «Campus Market».
  3. Скопируйте 16-символьный пароль → впишите в `.env` как `EMAIL_HOST_PASSWORD` (а `EMAIL_HOST=smtp.gmail.com`, `EMAIL_HOST_USER=ваш@gmail.com`).
- **Способ Б — Brevo Free (300 писем/день, без личного Gmail):**
  1. Зарегистрируйтесь на https://www.brevo.com → **SMTP & API → SMTP**.
  2. Впишите `EMAIL_HOST=smtp-relay.brevo.com`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`.

### 1.5. Telegram Bot для входа и бэкапов (2 мин, бесплатно)
1. Откройте `@BotFather` в Telegram → `/newbot` → задайте имя и username (например, `CampusMarketKgBot`).
2. Скопируйте токен → `TELEGRAM_BOT_TOKEN`, username без `@` → `TELEGRAM_BOT_USERNAME`.
3. Привяжите домен командой `/setdomain` → выберите бота → отправьте `campus-market.duckdns.org`.
4. *(Для бесплатных ежедневных бэкапов БД в Telegram)*: напишите своему боту `/start` (или создайте отдельного бота), узнайте свой `chat_id` через `@userinfobot` → впишите `TELEGRAM_BACKUP_BOT_TOKEN` и `TELEGRAM_BACKUP_CHAT_ID`.

### 1.6. Бесплатный мониторинг (3 мин, без карты)
1. **Sentry Free (ошибки):** https://sentry.io → создайте 2 проекта (**Django** и **Next.js**) → скопируйте `SENTRY_DSN` и `NEXT_PUBLIC_SENTRY_DSN`.
2. **UptimeRobot Free (аптайм 24/7):** https://uptimerobot.com → **Add New Monitor (HTTP(s))**:
   - URL: `https://campus-market.duckdns.org/api/v1/health/`
   - Interval: `5 minutes`
   - Подключите Alert Contact (Email / Telegram).

---

## Шаг 2. Установка и запуск на сервере (5 минут)

Подключитесь к VPS по SSH (`ssh root@<IP_СЕРВЕРА>`) и выполните по порядку:

```bash
# 1. Клонируем проект в /opt/campus_market
git clone https://github.com/Archi-bit/campus_market.git /opt/campus_market
cd /opt/campus_market

# 2. Запускаем автоматическую защиту VPS (Docker, UFW, Fail2ban, sysctl, swap, cron)
sudo bash deploy/scripts/setup-vps.sh

# 3. Создаём боевой .env из шаблона
cp .env.prod.example .env

# Сгенерируйте надёжные секреты для .env:
openssl rand -hex 32   # -> вставьте в SECRET_KEY
openssl rand -hex 20   # -> вставьте в POSTGRES_PASSWORD
openssl rand -hex 20   # -> вставьте в REDIS_PASSWORD

# Откройте .env и впишите все ключи из Шага 1:
nano .env
```

После сохранения `.env`:

```bash
# 4. Привязываем IP сервера к campus-market.duckdns.org
bash deploy/scripts/update-duckdns.sh

# 5. Собираем и запускаем весь прод-стек (Caddy WAF/SSL + Next.js + Django/Daphne + Postgres + Redis)
docker compose -f docker-compose.prod.yml up -d --build

# 6. Проверяем статус контейнеров (все должны быть healthy / running)
docker compose -f docker-compose.prod.yml ps

# 7. Создаём аккаунт главного администратора (для Django Admin)
docker compose -f docker-compose.prod.yml exec backend python manage.py createsuperuser

# 8. После первого успешного запуска отключите повторный сидинг в .env:
#    поменяйте SEED_ON_BOOT=true на SEED_ON_BOOT=false
nano .env
```

---

## Шаг 3. Проверка после запуска

1. Откройте **https://campus-market.duckdns.org** — браузер должен показать зелёный замок HTTPS (Let's Encrypt выдаётся Caddy автоматически в течение 10–30 секунд после первого старта).
2. Проверьте Healthcheck: **https://campus-market.duckdns.org/api/v1/health/** → должно вернуть `{"status":"ok","db":"ok","cache":"ok"}`.
3. Проверьте защиту скрытых файлов: `https://campus-market.duckdns.org/.env` и `/.git/config` → строго **`404`**.
4. Проверьте работу WAF: запрос с тестовым SQLi-параметром `https://campus-market.duckdns.org/?id=1%20UNION%20SELECT%201` → Caddy/Coraza вернёт **`403 Forbidden`**.
5. Проверьте админку: `https://campus-market.duckdns.org/<ваш_ADMIN_URL_SLUG>/` (обычный `/admin/` вернёт `404`).
6. Проверьте бэкап БД вручную: `sudo bash /opt/campus_market/deploy/scripts/backup-to-telegram.sh` — архив `.sql.gz` прилетит в ваш Telegram!

---

## Шаг 4. (Опционально) Автодеплой через GitHub Actions

В репозитории уже готов workflow `.github/workflows/ci-deploy.yml`. Чтобы каждый `git push` в `main` автоматически тестировал и обновлял сайт на VPS:
1. Откройте на GitHub: **Settings → Secrets and variables → Actions → New repository secret**.
2. Добавьте 3 секрета:
   - `VPS_HOST` — IP-адрес вашего VPS (или `campus-market.duckdns.org`)
   - `VPS_USER` — `root` (или ваш SSH-пользователь с правами docker)
   - `VPS_SSH_KEY` — приватный SSH-ключ для входа на сервер.
