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

### 1.2. Бесплатный VPS Ubuntu 24.04 LTS (подробная инструкция)

Выберите один из двух полностью бесплатных вариантов (для студентов в Кыргызстане проще всего **Вариант A**, а если нужен сервер «навсегда» — **Вариант B**).

> **Подготовка (1 минута) — создайте SSH-ключ на своём компьютере, если его ещё нет:**
> ```bash
> ssh-keygen -t ed25519 -C "campus-market-vps"
> # Нажимайте Enter на всех вопросах
> cat ~/.ssh/id_ed25519.pub
> ```
> Скопируйте выведенную строку (`ssh-ed25519 AAAA...`) — это ваш публичный ключ для безопасного входа на сервер без пароля.

---

#### Вариант A — GitHub Student Developer Pack → DigitalOcean ($200 бесплатно на 1 год)

Самый стабильный и простой вариант для запуска пилота в вузе.

1. **Подтвердите статус студента на GitHub:**
   - Откройте https://education.github.com/pack → нажмите **Sign up for Student Developer Pack** → **Get student benefits**.
   - Войдите в свой GitHub и добавьте вузовскую почту (например, `@alatoo.edu.kg`, `@auca.kg`, `@krsu.edu.kg`, `@kstu.kg`, `@bsu.kg`) в настройках GitHub (**Settings → Emails**).
   - Укажите свой университет. Если GitHub попросит подтверждение — загрузите фото студенческого билета или справки с датой обучения (проверка занимает от нескольких минут до 1–3 дней).
2. **Заберите бесплатные $200 в DigitalOcean:**
   - После одобрения откройте https://education.github.com/pack/offers, найдите карточку **DigitalOcean ($200 credit for 1 year)** и перейдите по ссылке (промокод применится автоматически).
   - Зарегистрируйте новый аккаунт DigitalOcean.
   - *Нюанс по карте:* для защиты от ботов DigitalOcean просит привязать карту Visa/Mastercard (из Кыргызстана обычно подходят карты MBank, DemirBank, Optima, Bakai с включёнными интернет-платежами) — спишется и вернётся проверочный холд, после чего зачислится **$200 бонуса на 12 месяцев**. Обязательно поставьте себе напоминание за неделю до окончания года, чтобы не было неожиданных списаний.
3. **Создайте сервер (Droplet):**
   - В панели DigitalOcean нажмите **Create → Droplets**.
   - **Choose Region:** `Frankfurt (FRA1)` или `Amsterdam (AMS3)` (хороший пинг до Бишкека) либо `Singapore (SGP1)`.
   - **Choose an image:** вкладка **OS** → **Ubuntu** → **24.04 (LTS) x64**.
   - **Choose Size:** **Basic** → **Regular (SSD)**:
     - Оптимально для комфортной сборки Docker + Caddy WAF + Next.js: **$12/мес (2 GB RAM / 1 vCPU / 50 GB SSD)** — $200 кредита с запасом покроют весь год ($144/год).
     - Экономно: **$6/мес (1 GB RAM / 1 vCPU / 25 GB SSD)** — тоже сработает благодаря 2 ГБ swap из `setup-vps.sh`.
   - **Authentication Method:** выберите **SSH Key** → **New SSH Key** → вставьте вашу строку `ssh-ed25519 AAAA...` из шага подготовки.
   - **Hostname:** `campus-market-vps`.
   - Нажмите **Create Droplet** и подождите ~40 секунд.
4. **Скопируйте IPv4-адрес и проверьте вход:**
   - В списке Droplets появится публичный IP (например, `164.92.xx.xx`).
   - Вставьте этот IP в **DuckDNS** (Шаг 1.1) напротив `campus-market.duckdns.org` → **update ip**.
   - Проверьте вход с вашего компьютера:
     ```bash
     ssh root@<IP_СЕРВЕРА>
     ```
   - Если спросит `Are you sure you want to continue connecting?` — введите `yes` и нажмите Enter. Вы внутри сервера!

---

#### Вариант B — Oracle Cloud Always Free (навсегда бесплатно, до 4 vCPU / 24 GB RAM)

Очень мощный бесплатный сервер без ограничения в 1 год, но регистрация и сетевые настройки чуть строже.

1. **Регистрация аккаунта Always Free:**
   - Перейдите на https://www.oracle.com/cloud/free/ → **Start for free**.
   - Заполните имя, почту и выберите **Home Region** (выбирайте внимательно, позже поменять нельзя!): лучше всего **Germany Central (Frankfurt)**, **UAE East (Dubai)** или **Singapore**.
   - Привяжите банковскую карту Visa/Mastercard для антифрод-проверки (временно блокируется ~$1 и сразу возвращается; на бесплатном тарифе Oracle **никогда** не списывает деньги без вашего ручного перехода на Pay-As-You-Go).
2. **Создайте виртуальную машину (Compute Instance):**
   - В консоли Oracle Cloud откройте меню **☰ → Compute → Instances → Create instance**.
   - **Name:** `campus-market-vps`.
   - **Image and shape** → нажмите **Edit**:
     - **Image:** нажмите **Change image** → выберите **Canonical Ubuntu** → **24.04** (или **24.04 Minimal**).
     - **Shape:** нажмите **Change shape** → выберите **Ampere (ARM)** → **`VM.Standard.A1.Flex`** (отмечено бейджем *Always Free-eligible*). Выставьте **2 OCPU и 12 GB RAM** (или до 4 OCPU / 24 GB RAM — всё входит в Always Free; наши Docker-образы `python:3.12-slim`, `node:20-alpine`, `caddy:2.8-alpine`, `postgres:16-alpine`, `redis:7-alpine` полностью поддерживают ARM64!).
     - *Если при нажатии Create выдаст `Out of host capacity`*: попробуйте уменьшить до **1 OCPU / 6 GB RAM**, сменить **Availability Domain** (`AD-1` / `AD-2` / `AD-3`), или временно взять `VM.Standard.E2.1.Micro` (AMD, 1 GB RAM — тоже Always Free).
   - **Networking:** оставьте создание нового VCN по умолчанию, убедитесь что стоит галочка **Assign a public IPv4 address**.
   - **Add SSH keys:** выберите **Paste public keys** и вставьте ваш `ssh-ed25519 AAAA...` (или нажмите **Save Private Key**, сохраните `.key`-файл и выполните `chmod 400 ~/ssh-key-*.key`).
   - Нажмите **Create** и дождитесь статуса **Running**. Скопируйте **Public IP address** и впишите его в **DuckDNS** (Шаг 1.1).
3. **ОБЯЗАТЕЛЬНО откройте порты 80 и 443 в Oracle VCN Firewall:**
   *(По умолчанию Oracle блокирует весь входящий веб-трафик, даже если на самом Ubuntu открыт UFW!)*
   - На странице вашего инстанса кликните по ссылке **Subnet** (в блоке *Primary VNIC*).
   - В разделе **Security Lists** кликните на **`Default Security List for ...`**.
   - Нажмите **Add Ingress Rules** и добавьте **3 правила** (для всех **Source CIDR:** `0.0.0.0/0`):
     1. **IP Protocol:** `TCP`, **Destination Port Range:** `80`, Description: `HTTP Let's Encrypt`
     2. **IP Protocol:** `TCP`, **Destination Port Range:** `443`, Description: `HTTPS`
     3. **IP Protocol:** `UDP`, **Destination Port Range:** `443`, Description: `HTTP/3 QUIC`
   - Сохраните правила.
4. **Подключитесь по SSH и уберите встроенный блок `iptables` в Ubuntu от Oracle:**
   - Вход на Oracle Ubuntu идёт под пользователем `ubuntu` (не `root`):
     ```bash
     # Если использовали свой ключ ~/.ssh/id_ed25519:
     ssh ubuntu@<IP_СЕРВЕРА>

     # Или если скачали ключ из панели Oracle:
     ssh -i ~/путь/к/ssh-key.key ubuntu@<IP_СЕРВЕРА>
     ```
   - Внутри сервера переключитесь на `root` и очистите дефолтные блокирующие правила Oracle `iptables` (после этого нашу защиту сразу возьмёт на себя UFW + Fail2ban из `setup-vps.sh`):
     ```bash
     sudo -i
     iptables -P INPUT ACCEPT
     iptables -P FORWARD ACCEPT
     iptables -P OUTPUT ACCEPT
     iptables -F
     netfilter-persistent save 2>/dev/null || true
     ```
   - После этого переходите прямо к **Шагу 2** ниже!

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
