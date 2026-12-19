# Campus Market — Buy · Sell · Swap

Полноценный студенческий peer-to-peer маркетплейс для университетов Бишкека (**AIU, AUCA, KRSU, KSTU, BSU**).

- **Служба поддержки / WhatsApp:** `+996 709 92 82 35` (https://wa.me/996709928235)
- **Интерактивный прототип (GitHub Pages):** https://archi-bit.github.io/campus_market/

## Архитектура монорепозитория
- `backend/` — независимый headless **Django 5 + DRF + Django Channels + SimpleJWT + drf-spectacular** (без Django Templates; единый REST + WebSocket API для веба и будущих мобильных приложений).
  - OpenAPI 3 / Swagger UI: `/api/docs/` и `/api/schema/`
  - WebSocket чат: `ws://<host>:8000/ws/chats/<conversation_id>/?token=<jwt>`
- `frontend/` — **Next.js 14 (App Router) + React + TypeScript** с дизайн-системой **v3 («Campus Ink & Signal»)** и двуязычием **RU / EN**.
- `design-system/campus-market/` — W3C дизайн-токены (`MASTER.md`, `tokens.json`, `tokens.css`).
- `docs/` — концепция, архитектура и руководство пользователя.

## Быстрый запуск (Docker Compose — PostgreSQL 16 + Redis 7)
```bash
docker compose up --build
```
- Веб-сайт: http://localhost:3000
- API & Swagger Docs: http://localhost:8000/api/docs/

## Быстрый локальный запуск (без Docker)
### 1. Backend (Django + Daphne ASGI)
```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/python manage.py migrate
.venv/bin/python manage.py seed_campus_data
.venv/bin/daphne -b 127.0.0.1 -p 8000 config.asgi:application
```

### 2. Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
Откройте http://localhost:3000 (вход для быстрого теста: `alina.e@alatoo.edu.kg` или `student@gmail.com`).

## Автотесты бэкенда
```bash
backend/.venv/bin/python backend/manage.py test apps.accounts.tests -v 2
```
