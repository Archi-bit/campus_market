#!/usr/bin/env bash
set -euo pipefail

# Updates market-campus.duckdns.org DNS A record automatically (100% free)
APP_DIR="${APP_DIR:-/opt/campus_market}"
ENV_FILE="${APP_DIR}/.env"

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
  DUCKDNS_SUBDOMAIN="${DUCKDNS_SUBDOMAIN:-$(read_env DUCKDNS_SUBDOMAIN)}"
  DUCKDNS_TOKEN="${DUCKDNS_TOKEN:-$(read_env DUCKDNS_TOKEN)}"
fi

if [ -z "${DUCKDNS_SUBDOMAIN:-}" ] || [ -z "${DUCKDNS_TOKEN:-}" ]; then
  echo "DUCKDNS_SUBDOMAIN or DUCKDNS_TOKEN is not set in ${ENV_FILE}" >&2
  exit 1
fi

RESP="$(curl -fsS "https://www.duckdns.org/update?domains=${DUCKDNS_SUBDOMAIN}&token=${DUCKDNS_TOKEN}&ip=")"
echo "$(date -Iseconds) DuckDNS (${DUCKDNS_SUBDOMAIN}.duckdns.org): ${RESP}"
