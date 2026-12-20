# Пошаговая инструкция: запуск Campus Market на бесплатном сервере (`market-campus.duckdns.org`)

Эта инструкция написана максимально просто: **куда именно нажать, что именно вписать и откуда скопировать ключ**, без непонятных терминов.

> **Совет перед стартом:** откройте пустой файл в «Блокноте» на компьютере. По ходу Шага 1 вы соберёте туда 6–8 строчек (IP-адрес и ключи), а на Шаге 2 просто вставите их в один файл `.env` на сервере.

---

## Что у нас получится в итоге (всё за 0 сом)
- Адрес сайта: **`https://market-campus.duckdns.org`** (зелёный замок HTTPS/SSL обновляется сам)
- Защита от взлома и DDoS: **Caddy + Coraza WAF + лимит запросов + Fail2ban + UFW**
- Вход через **почту + пароль**, через кнопку **Google (Gmail)** и через **Telegram**
- **6-значные коды** на вузовскую почту для бейджа «Подтверждённый студент»
- **Мониторинг** (пришлёт оповещение, если сайт упадёт или случится ошибка) + **ежедневный бэкап базы в Telegram**

---

# ШАГ 1. Собираем сервер и ключи (всё через браузер)

---

## 1.1. Бесплатный домен `market-campus.duckdns.org` (2 минуты)

1. Откройте сайт **https://www.duckdns.org**
2. Сверху справа нажмите кнопку входа через **Google** или **GitHub** (как удобнее).
3. После входа вы увидите блок **Domains**:
   - В пустое белое поле перед `.duckdns.org` впишите: `campus-market`
   - Нажмите зелёную кнопку **`add domain`**
   - *(Если напишет, что `campus-market` уже кем-то занято — попробуйте `campus-market-kg` и дальше везде пишите его вместо `campus-market`.)*
4. Сверху страницы найдите строку **`token`** (длинная строка вида `a1b2c3d4-xxxx-xxxx-xxxx-xxxxxxxxxxxx`).
   - **Скопируйте её в Блокнот** как: `DUCKDNS_TOKEN = ...`
5. Вкладку DuckDNS пока **не закрывайте** — через 5 минут мы вставим сюда IP-адрес сервера.

---

## 1.2. Создание бесплатного сервера в Oracle Cloud (10 минут)

*(Вы уже вошли в Oracle Cloud Console на https://cloud.oracle.com — если интерфейс на русском, ниже указаны оба названия кнопок: Английский / Русский.)*

### Часть А. Создаём сам сервер (виртуальную машину)

1. В самом верхнем левом углу нажмите кнопку меню **`☰`** (три полоски).
2. В открывшемся меню нажмите **`Compute`** *(Вычисления)* → затем **`Instances`** *(Экземпляры)*.
3. Нажмите синюю кнопку **`Create instance`** *(Создать экземпляр)*.
4. **Поле `Name` *(Имя)*:** впишите `campus-market-vps`.
5. **Блок `Placement` *(Размещение)*:** ничего не трогайте.
6. **Блок `Image and shape` *(Образ и конфигурация)* — нажмите справа кнопку `Edit` *(Редактировать)*:**
   - **Меняем операционную систему (Image):**
     1. Нажмите **`Change image`** *(Изменить образ)*.
     2. В списке поставьте галочку напротив **`Canonical Ubuntu`**.
     3. Справа в выпадающем списке версии выберите **`24.04`** *(если есть «24.04 Minimal» и обычная «24.04», берите обычную **`Canonical Ubuntu 24.04`**)*.
     4. Нажмите внизу синюю кнопку **`Select image`** *(Выбрать образ)*.
   - **Меняем мощность сервера (Shape):**
     1. Нажмите **`Change shape`** *(Изменить конфигурацию)*.
     2. Тип: **`Virtual machine`** *(Виртуальная машина)*.
     3. Серия процессора: выберите **`Ampere`** *(это бесплатные мощные ARM-процессоры Always Free)*.
     4. Поставьте галочку напротив **`VM.Standard.A1.Flex`** *(рядом должен быть зелёный бейдж `Always Free-eligible`)*.
     5. Раскройте стрелочку у этой строки — появятся 2 ползунка:
        - **Number of OCPUs *(Количество OCPU)*:** поставьте **`2`** *(можно до 4 бесплатно)*
        - **Amount of memory (GB) *(Память)*:** поставьте **`12`** *(можно до 24 ГБ бесплатно)*
     6. Нажмите внизу **`Select shape`** *(Выбрать конфигурацию)*.
7. **Блок `Primary VNIC information` / `Networking` *(Сеть)*:**
   - Ничего не меняйте, просто убедитесь, что выбраны:
     - **`Create new virtual cloud network`** *(Создать новую VCN)*
     - **`Create new public subnet`** *(Создать новую публичную подсеть)*
     - **`Assign a public IPv4 address`** *(Назначить публичный IPv4-адрес)* — должна стоять точка!
8. **Блок `Add SSH keys` *(Добавить SSH-ключи)* — ОЧЕНЬ ВАЖНО!**
   - Oracle не даёт пароль для входа на сервер — вход идёт строго по файлу-ключу.
   - Оставьте выбранным **`Generate a key pair for me`** *(Создать пару ключей для меня)*.
   - Нажмите кнопку **`Save private key`** *(Сохранить закрытый ключ)* — в папку `Загрузки` скачается файл вида `ssh-key-2026-12-20.key`. **Не удаляйте его!** Без него на сервер потом не зайти.
   - Нажмите также **`Save public key`** на всякий случай.
9. **Блок `Boot volume` *(Загрузочный том)*:** ничего не трогайте (по умолчанию ~47 ГБ, бесплатно).
10. В самом низу нажмите синюю кнопку **`Create`** *(Создать)*.

> **Если Oracle выдал красную ошибку `Out of host capacity` (нет свободных ARM-серверов в этом дата-центре):**
> - Не паникуйте, это частая ситуация у Oracle Always Free. Попробуйте 3 вещи по очереди:
>   1. Уменьшите ползунки до **`1 OCPU`** и **`6 GB RAM`** и снова нажмите `Create`.
>   2. В блоке **`Placement` → `Edit`** выберите другой **`Availability domain`** (например, `AD-2` или `AD-3` вместо `AD-1`) и снова нажмите `Create`.
>   3. Если всё равно занято: в **`Change shape`** выберите **`Specialty and previous generation`** → **`VM.Standard.E2.1.Micro`** (1 OCPU / 1 GB RAM, тоже *Always Free-eligible* — сайт с нашим 2 ГБ swap там тоже заработает!).

11. Подождите 1–2 минуты, пока оранжевый квадрат **`PROVISIONING`** станет зелёным **`RUNNING`**.
12. На этой же странице справа найдите строку **`Public IP address`** *(Публичный IP-адрес)* — например, `130.61.123.45`.
    - **Скопируйте этот IP в Блокнот** как: `VPS_IP = ...`
    - **Вернитесь на вкладку DuckDNS (Шаг 1.1)**, вставьте этот IP в поле **`current ip`** напротив `campus-market` и нажмите **`update ip`** (появится зелёная надпись `ip updated`).

---

### Часть Б. Открываем доступ к сайту в файрволе Oracle (порты 80 и 443)

**Обязательный шаг!** Без него сайт в браузере вообще не откроется, даже если сервер работает.

1. Оставаясь на странице вашего сервера `campus-market-vps`, пролистайте чуть вниз до блока **`Primary VNIC`** *(Основной VNIC)* (или вкладки **`Networking`** в новом интерфейсе).
2. Найдите строку **`Subnet`** *(Подсеть)* и **нажмите на синюю ссылку** рядом с ней (обычно называется `subnet-2026...`).
3. Откроется страница подсети. Пролистайте вниз до блока **`Security Lists`** *(Списки безопасности)* и **нажмите на синюю ссылку** `Default Security List for vcn-...`.
4. Слева (или во вкладках) убедитесь, что открыт раздел **`Ingress Rules`** *(Правила входящего трафика)*.
5. Нажмите синюю кнопку **`Add Ingress Rules`** *(Добавить правила входящего трафика)* и создайте **3 правила**:

   **Правило 1 (HTTP для выпуска SSL):**
   - `Stateless` *(Без отслеживания состояния)*: **НЕ ставить галочку**
   - `Source Type` *(Тип источника)*: **`CIDR`**
   - `Source CIDR` *(CIDR источника)*: **`0.0.0.0/0`**
   - `IP Protocol` *(Протокол IP)*: **`TCP`**
   - `Source Port Range`: **оставить пустым**
   - `Destination Port Range` *(Диапазон портов назначения)*: **`80`**
   - `Description` *(Описание)*: `HTTP`
   - Нажмите снизу **`+ Another Ingress Rule`** *(+ Ещё одно правило)*.

   **Правило 2 (HTTPS для сайта и WebSocket-чата):**
   - `Source Type`: **`CIDR`**
   - `Source CIDR`: **`0.0.0.0/0`**
   - `IP Protocol`: **`TCP`**
   - `Source Port Range`: **оставить пустым**
   - `Destination Port Range`: **`443`**
   - `Description`: `HTTPS`
   - Нажмите **`+ Another Ingress Rule`**.

   **Правило 3 (HTTP/3 быстрый протокол для Caddy):**
   - `Source Type`: **`CIDR`**
   - `Source CIDR`: **`0.0.0.0/0`**
   - `IP Protocol`: **`UDP`**
   - `Source Port Range`: **оставить пустым**
   - `Destination Port Range`: **`443`**
   - `Description`: `HTTP3`

6. Нажмите внизу синюю кнопку **`Add Ingress Rules`** *(Добавить правила)*. Готово — сеть Oracle открыта!

---

### Часть В. Проверяем подключение к серверу с вашего компьютера

1. Откройте **Терминал** на вашем Linux-компьютере (`Ctrl + Alt + T`).
2. Переместите скачанный из Oracle ключ в безопасную папку и задайте ему правильные права (иначе SSH откажется подключаться):
   ```bash
   mkdir -p ~/.ssh
   mv ~/Загрузки/ssh-key-*.key ~/.ssh/oracle_campus.key
   chmod 400 ~/.ssh/oracle_campus.key
   ```
   *(Если у вас папка называется `Downloads`, напишите `~/Downloads/ssh-key-*.key`.)*
3. Подключитесь к серверу (замените `ВАШ_IP` на реальный IP из Oracle):
   ```bash
   ssh -i ~/.ssh/oracle_campus.key ubuntu@ВАШ_IP
   ```
4. Появится вопрос `Are you sure you want to continue connecting (yes/no)?` — напишите **`yes`** и нажмите `Enter`.
5. Вы увидите приглашение вида `ubuntu@campus-market-vps:~$` — **поздравляю, вы внутри вашего сервера!**

*(Запасной вариант, если вдруг решите использовать DigitalOcean вместо Oracle: подтвердите студента на https://education.github.com/pack, заберите купон $200 в DigitalOcean, создайте Droplet Ubuntu 24.04 LTS и заходите командой `ssh root@ВАШ_IP`.)*

---

## 1.3. Кнопка «Войти через Google (Gmail)» (`GOOGLE_CLIENT_ID`, 5 минут)

*(Этот шаг нужен, чтобы на сайте появилась официальная кнопка «Войти через Google». Вход по почте + паролю работает и без него, но с Google студентам удобнее.)*

1. Откройте **https://console.cloud.google.com** и войдите в свой обычный Gmail.
2. В самом верху слева (рядом с логотипом Google Cloud) нажмите на **выпадающий список проектов** → нажмите **`New Project`** *(Новый проект)*:
   - Имя: `Campus Market`
   - Нажмите **`Create`** *(Создать)*.
   - Через 5 секунд выберите созданный проект `Campus Market` в том же верхнем меню.
3. В верхней строке поиска Google Cloud введите **`Google Auth Platform`** и нажмите на найденный пункт *(если его нет — ищите **`OAuth consent screen`**)*.
4. Если появится кнопка **`Get Started`** *(Начать)* — нажмите её и заполните 4 шага:
   - **App name *(Название приложения)*:** `Campus Market`
   - **User support email *(Почта поддержки)*:** выберите ваш Gmail из списка → **`Next`**
   - **Audience *(Аудитория)*:** выберите **`External`** *(Внешняя — чтобы могли входить любые студенты)* → **`Next`**
   - **Contact Information *(Email разработчика)*:** впишите ваш Gmail → **`Next`**
   - Поставьте галочку согласия с политикой → **`Continue`** → **`Create`**.
5. **ВАЖНО — опубликуйте экран входа (иначе пустит только вас!):**
   - В левом меню внутри *Google Auth Platform* нажмите **`Audience`** *(Аудитория)*.
   - Нажмите кнопку **`Publish App`** *(Опубликовать приложение)* → подтвердите **`Confirm`**. Статус станет **`In production`**.
6. **Создаём сам `Client ID`:**
   - В левом меню нажмите **`Clients`** *(Клиенты)* (или *APIs & Services → Credentials*).
   - Нажмите сверху **`+ Create client`** *(+ Создать клиента)*.
   - **Application type *(Тип приложения)*:** выберите **`Web application`** *(Веб-приложение)*.
   - **Name *(Название)*:** `Campus Market Web`.
   - **Authorized JavaScript origins *(Авторизованные источники JavaScript)*:** нажмите **`+ Add URI`** и впишите точно:
     ```
     https://market-campus.duckdns.org
     ```
   - **Authorized redirect URIs *(Авторизованные URI перенаправления)*:** нажмите **`+ Add URI`** и впишите то же самое:
     ```
     https://market-campus.duckdns.org
     ```
   - Нажмите синюю кнопку **`Create`** *(Создать)*.
7. Появится всплывающее окно — скопируйте строку **`Client ID`** (выглядит как `1234567890-abcdefg.apps.googleusercontent.com`).
   - **Сохраните в Блокнот:** `GOOGLE_CLIENT_ID = ...`
   - *(Client Secret нам даже не нужен — используется защищённый ID-token flow.)*

---

## 1.4. Отправка 6-значных кодов подтверждения на Gmail (3 минуты)

Чтобы сайт сам отправлял студентам письма с 6-значным кодом подтверждения вузовской почты (до **500 писем в день бесплатно**):

1. Откройте настройки вашего Google-аккаунта: **https://myaccount.google.com/security**
2. Найдите пункт **`2-Step Verification`** *(Двухэтапная аутентификация)*. Если она выключена — **включите её** (привяжите номер телефона). Без неё Google не даст создать пароль приложения.
3. Теперь откройте прямую ссылку: **https://myaccount.google.com/apppasswords**
4. В поле **`App name`** *(Название приложения)* введите: `Campus Market` и нажмите **`Create`** *(Создать)*.
5. Появится жёлтое окно с **16 английскими буквами** (например, `abcd efgh ijkl mnop`).
6. Скопируйте эти 16 букв и **УБЕРИТЕ ВСЕ ПРОБЕЛЫ** (должно получиться `abcdefghijklmnop`).
   - **Сохраните в Блокнот:**
     - `EMAIL_HOST_USER = ваш_адрес@gmail.com`
     - `EMAIL_HOST_PASSWORD = abcdefghijklmnop` *(16 букв без пробелов, НЕ ваш обычный пароль от Gmail!)*

*(Если не хотите привязывать личный Gmail, можно за 2 минуты бесплатно зарегистрировать https://www.brevo.com → раздел **SMTP & API → SMTP** и взять их бесплатный SMTP на 300 писем/день.)*

---

## 1.5. Telegram-бот для входа и бесплатных бэкапов базы (3 минуты)

1. Откройте Telegram и найдите официального бота **`@BotFather`** (с синей галочкой!).
2. Отправьте ему команду `/newbot`.
3. Введите красивое имя бота: например, `Campus Market KG`.
4. Введите username бота (должен заканчиваться на `bot`): например, `CampusMarketBishkekBot`.
5. `@BotFather` пришлёт сообщение со строкой `Use this token to access the HTTP API:` и длинным токеном вида `7123456789:AAHxxxxxxxxxxxxxxxxxxxxxxxx`.
   - **Сохраните в Блокнот:**
     - `TELEGRAM_BOT_TOKEN = 7123456789:AAH...`
     - `TELEGRAM_BOT_USERNAME = CampusMarketBishkekBot` *(без значка `@`!)*
6. **Привязываем домен к боту (для кнопки «Войти через Telegram»):**
   - Отправьте `@BotFather` команду `/setdomain`
   - Выберите вашего бота (`@CampusMarketBishkekBot`)
   - Отправьте ему: `market-campus.duckdns.org`
7. **Включаем бесплатные ежедневные бэкапы базы в ваш личный Telegram:**
   - Найдите своего нового бота `@CampusMarketBishkekBot` в Telegram и нажмите **`Запустить` (`/start`)** (чтобы бот мог писать вам первым!).
   - Узнайте свой числовой `Chat ID`: напишите боту **`@userinfobot`** команду `/start` — он ответит строкой **`Id: 123456789`**.
   - **Сохраните в Блокнот:**
     - `TELEGRAM_BACKUP_BOT_TOKEN = (тот же токен бота)`
     - `TELEGRAM_BACKUP_CHAT_ID = 123456789`

---

## 1.6. Бесплатный мониторинг ошибок и падений (3 минуты, без карты)

### А. Sentry (ловит все ошибки кода, 5000 событий/мес бесплатно)
1. Откройте **https://sentry.io/signup/** и войдите через GitHub или Google (выберите бесплатный тариф **Developer**).
2. Создайте 1-й проект: выберите платформу **`Django`** → имя `campus-backend` → нажмите **Create Project**.
   - На экране настройки найдите строку `dsn="https://xxxx@xxxx.ingest.sentry.io/xxxx"` и скопируйте ссылку внутри кавычек.
   - **Сохраните в Блокнот:** `SENTRY_DSN = https://...`
3. Создайте 2-й проект (слева **Projects → Create Project**): выберите **`Next.js`** → имя `campus-frontend` → скопируйте второй `DSN`.
   - **Сохраните в Блокнот:** `NEXT_PUBLIC_SENTRY_DSN = https://...`
   - *(Если лень создавать сейчас — можно оставить эти два поля пустыми и добавить позже, сайт отлично работает и без них.)*

### Б. UptimeRobot (проверяет сайт каждые 5 минут 24/7 и шлёт алерт, если он упал)
1. Зарегистрируйтесь бесплатно на **https://uptimerobot.com** (тариф **Free**).
2. Нажмите зелёную кнопку **`+ New Monitor`** *(или `+ Add New Monitor`)*.
3. Заполните:
   - **Monitor Type:** `HTTP / website monitoring`
   - **URL to monitor:** `https://market-campus.duckdns.org/api/v1/health/`
   - **Monitoring interval:** `5 minutes`
   - **Notify when down:** отметьте ваш Email (можно и Telegram).
4. Нажмите **`Create Monitor`** *(можно сделать уже после Шага 2, когда сайт запустится)*.

---

# ШАГ 2. Запуск сайта на сервере (делается один раз, 5–7 минут)

Подключитесь к вашему серверу Oracle Cloud в терминале:
```bash
ssh -i ~/.ssh/oracle_campus.key ubuntu@ВАШ_IP
```

Дальше просто копируйте и запускайте блоки команд **по очереди**:

### 2.1. Переходим в права администратора и чистим дефолтный блок Oracle
```bash
sudo -i
iptables -P INPUT ACCEPT
iptables -P FORWARD ACCEPT
iptables -P OUTPUT ACCEPT
iptables -F
netfilter-persistent save 2>/dev/null || true
```

### 2.2. Скачиваем проект Campus Market с GitHub
```bash
git clone https://github.com/Archi-bit/campus_market.git /opt/campus_market
cd /opt/campus_market
```

### 2.3. Запускаем автоматическую установку Docker, Firewall (UFW), Fail2ban и анти-DDoS
```bash
bash deploy/scripts/setup-vps.sh
```
*(Скрипт сам установит Docker, создаст 2 ГБ swap, закроет все лишние порты, включит Fail2ban и настроит автобэкапы. Ждите ~2 минуты до надписи `✅ VPS hardening complete!`.)*

### 2.4. Создаём файл с секретами `.env`
Сначала скопируйте шаблон и сгенерируйте 3 случайных пароля:
```bash
cp .env.prod.example .env
echo "SECRET_KEY=$(openssl rand -hex 32)"
echo "POSTGRES_PASSWORD=$(openssl rand -hex 20)"
echo "REDIS_PASSWORD=$(openssl rand -hex 20)"
```
Скопируйте 3 сгенерированные строки с экрана, затем откройте `.env` в редакторе:
```bash
nano .env
```

> **Как пользоваться редактором `nano` (если открыли впервые):**
> - Двигайтесь стрелками на клавиатуре, стирайте старый текст-заглушку и вставляйте свои значения из Блокнота (вставка в терминале Linux: `Ctrl + Shift + V` или правая кнопка мыши → *Вставить*).
> - **Сохранить файл:** нажмите **`Ctrl + O`**, затем **`Enter`**.
> - **Выйти из редактора:** нажмите **`Ctrl + X`**.

Заполните в `.env` строки своими данными:
- `DOMAIN=market-campus.duckdns.org`
- `ACME_EMAIL=ваш@gmail.com` *(сюда Let's Encrypt пришлёт письмо, если вдруг что-то с SSL)*
- `DUCKDNS_SUBDOMAIN=market-campus`
- `DUCKDNS_TOKEN=` *(из Шага 1.1)*
- `SECRET_KEY=` *(сгенерированная строка 64 символа)*
- `ADMIN_URL_SLUG=campus-admin-secret-94k` *(придумайте любое своё секретное слово — это будет адрес админки вместо `/admin/`)*
- `POSTGRES_PASSWORD=` *(сгенерированная строка)*
- `REDIS_PASSWORD=` *(сгенерированная строка)*
- `SEED_ON_BOOT=true` *(для самого первого запуска, чтобы загрузились 5 вузов и 6 категорий)*
- `GOOGLE_CLIENT_ID=` *(из Шага 1.3)*
- `EMAIL_HOST=smtp.gmail.com`
- `EMAIL_HOST_USER=` *(ваш Gmail из Шага 1.4)*
- `EMAIL_HOST_PASSWORD=` *(16-буквенный App Password БЕЗ пробелов из Шага 1.4)*
- `DEFAULT_FROM_EMAIL=Campus Market <ваш@gmail.com>`
- `TELEGRAM_BOT_TOKEN=` и `TELEGRAM_BOT_USERNAME=` *(из Шага 1.5)*
- `SENTRY_DSN=` и `NEXT_PUBLIC_SENTRY_DSN=` *(из Шага 1.6, можно оставить пустыми)*
- `TELEGRAM_BACKUP_BOT_TOKEN=` и `TELEGRAM_BACKUP_CHAT_ID=` *(из Шага 1.5)*

Сохраните (`Ctrl + O` → `Enter`) и закройте (`Ctrl + X`).

### 2.5. Привязываем DuckDNS и запускаем сайт!
```bash
bash deploy/scripts/update-duckdns.sh
# Должно написать: DuckDNS (market-campus.duckdns.org): OK

docker compose -f docker-compose.prod.yml up -d --build
```
*(Самая первая сборка займёт **4–7 минут** — Docker соберёт Caddy с OWASP WAF, бэкенд Django и фронтенд Next.js. Последующие обновления будут быстрыми.)*

### 2.6. Проверяем, что всё запустилось, и создаём своего админа
```bash
# 1. Проверяем, что все 5 контейнеров в статусе Up / healthy:
docker compose -f docker-compose.prod.yml ps

# 2. Создаём суперпользователя для входа в Django-админку:
docker compose -f docker-compose.prod.yml exec backend python manage.py createsuperuser

# 3. Отключаем повторный сидинг демо-данных:
#    откройте .env, поменяйте SEED_ON_BOOT=true на SEED_ON_BOOT=false и сохраните (Ctrl+O, Enter, Ctrl+X)
nano .env
```

---

# ШАГ 3. Проверка работающего сайта (2 минуты)

1. Откройте в браузере **`https://market-campus.duckdns.org`** — через 15–30 секунд после старта Caddy автоматически получит бесплатный SSL-сертификат Let's Encrypt и появится зелёный замок!
2. Проверьте здоровье сервера: **`https://market-campus.duckdns.org/api/v1/health/`** → должно показать `{"status":"ok","db":"ok","cache":"ok"}`.
3. Проверьте, что скрытые файлы закрыты: **`https://market-campus.duckdns.org/.env`** → должно быть **`404`**.
4. Проверьте работу WAF (защита от SQL-инъекций): откройте **`https://market-campus.duckdns.org/?id=1%20UNION%20SELECT%201`** → Caddy/Coraza должен заблокировать запрос ошибкой **`403 Forbidden`**.
5. Проверьте админку: **`https://market-campus.duckdns.org/<ваш_ADMIN_URL_SLUG>/`** (обычный `/admin/` вернёт `404`).
6. Проверьте бэкап базы в Telegram командой на сервере:
   ```bash
   bash /opt/campus_market/deploy/scripts/backup-to-telegram.sh
   ```
   В Telegram от вашего бота сразу придёт архив `campus_market_....sql.gz`!

---

# ШАГ 4. (По желанию) Автоматическое обновление сайта при каждом `git push`

В репозитории уже лежит готовый автодеплой `.github/workflows/ci-deploy.yml`. Чтобы сайт сам обновлялся после каждого пуша в GitHub:
1. Откройте свой репозиторий на GitHub → вкладка **`Settings`** → слева **`Secrets and variables`** → **`Actions`**.
2. Нажмите **`New repository secret`** и добавьте 3 секрета:
   - `VPS_HOST` → IP-адрес вашего Oracle-сервера
   - `VPS_USER` → `ubuntu`
   - `VPS_SSH_KEY` → всё содержимое файла `~/.ssh/oracle_campus.key` (вывести командой `cat ~/.ssh/oracle_campus.key` на своём компьютере).

---

## Полезные команды на сервере (если что-то пошло не так)

```bash
cd /opt/campus_market

# Посмотреть логи, если какой-то контейнер не запускается:
docker compose -f docker-compose.prod.yml logs -f caddy
docker compose -f docker-compose.prod.yml logs -f backend
docker compose -f docker-compose.prod.yml logs -f frontend

# Обновить сайт вручную после изменений в GitHub:
git pull origin main && docker compose -f docker-compose.prod.yml up -d --build

# Посмотреть, какие IP забанил Fail2ban за атаки:
fail2ban-client status caddy-waf
```
