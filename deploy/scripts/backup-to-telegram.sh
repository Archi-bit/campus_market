#!/usr/bin/env bash
set -euo pipefail

# Free daily PostgreSQL backup + optional upload to private Telegram Bot chat
APP_DIR="${APP_DIR:-/opt/campus_market}"
ENV_FILE="${APP_DIR}/.env"
BACKUP_DIR="${APP_DIR}/backups"
mkdir -p "${BACKUP_DIR}"

read_env() {
  local key="$1"
  local line
  line="$(grep -E "^${key}=" "${ENV_FILE}" | tail -n1 | cut -d'=' -f2- || true)"
  line="${line%$'\r'}"
  line="${line#\"}"
  line="${line%\"}"
  line="${line#\'}"
  line="${line%\'}"
  printf '%s' "${line}"
}

if [ -f "${ENV_FILE}" ]; then
  POSTGRES_USER="${POSTGRES_USER:-$(read_env POSTGRES_USER)}"
  POSTGRES_DB="${POSTGRES_DB:-$(read_env POSTGRES_DB)}"
  TELEGRAM_BACKUP_BOT_TOKEN="${TELEGRAM_BACKUP_BOT_TOKEN:-$(read_env TELEGRAM_BACKUP_BOT_TOKEN)}"
  TELEGRAM_BACKUP_CHAT_ID="${TELEGRAM_BACKUP_CHAT_ID:-$(read_env TELEGRAM_BACKUP_CHAT_ID)}"
fi

STAMP="$(date +%Y-%m-%d_%H-%M)"
OUT_FILE="${BACKUP_DIR}/campus_market_${STAMP}.sql.gz"

cd "${APP_DIR}"
docker compose -f docker-compose.prod.yml exec -T postgres \
  pg_dump -U "${POSTGRES_USER:-campus}" "${POSTGRES_DB:-campus_market}" | gzip -9 > "${OUT_FILE}"

# Keep last 7 days locally
find "${BACKUP_DIR}" -name "campus_market_*.sql.gz" -mtime +7 -delete

# Upload compressed backup to private Telegram chat if configured (100% free cloud backup)
if [ -n "${TELEGRAM_BACKUP_BOT_TOKEN:-}" ] && [ -n "${TELEGRAM_BACKUP_CHAT_ID:-}" ]; then
  curl -fsS -X POST "https://api.telegram.org/bot${TELEGRAM_BACKUP_BOT_TOKEN}/sendDocument" \
    -F "chat_id=${TELEGRAM_BACKUP_CHAT_ID}" \
    -F "caption=Campus Market DB backup (${STAMP})" \
    -F "document=@${OUT_FILE}" >/dev/null
  echo "$(date -Iseconds) Backup uploaded to Telegram: ${OUT_FILE}"
else
  echo "$(date -Iseconds) Local backup created: ${OUT_FILE}"
fi
