FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

WORKDIR /app

# Install minimal runtime packages for Pillow, healthchecks, and clean non-root privilege drop
RUN apt-get update && apt-get install -y --no-install-recommends curl gosu libwebp7 && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN addgroup --system appgroup && adduser --system --ingroup appgroup appuser \
    && mkdir -p /app/media/listings /app/media/chat_attachments /app/staticfiles \
    && chown -R appuser:appgroup /app

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=45s --retries=3 \
    CMD curl -fsS http://127.0.0.1:8000/api/v1/health/ || exit 1

CMD ["sh", "-c", "mkdir -p /app/media/listings /app/media/chat_attachments /app/staticfiles && chown -R appuser:appgroup /app/media /app/staticfiles && exec gosu appuser sh -c 'python manage.py migrate --noinput && python manage.py collectstatic --noinput && if [ \"$SEED_ON_BOOT\" = \"true\" ]; then python manage.py seed_campus_data; fi && exec daphne -b 0.0.0.0 -p 8000 config.asgi:application'"]
