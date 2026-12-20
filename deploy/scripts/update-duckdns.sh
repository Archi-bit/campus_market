#!/usr/bin/env bash
set -euo pipefail

# Updates campus-market.duckdns.org DNS A record automatically (100% free)
APP_DIR="${APP_DIR:-/opt/campus_market}"
if [ -f "${APP_DIR}/.env" ]; then
  set -a
  # shellcheck disable=SC1091
  source "${APP_DIR}/.env"
  set +a
fi

if [ -z "${DUCKDNS_SUBDOMAIN:-}" ] || [ -z "${DUCKDNS_TOKEN:-}" ]; then
  echo "DUCKDNS_SUBDOMAIN or DUCKDNS_TOKEN is not set in ${APP_DIR}/.env" >&2
  exit 1
fi

RESP="$(curl -fsS "https://www.duckdns.org/update?domains=${DUCKDNS_SUBDOMAIN}&token=${DUCKDNS_TOKEN}&ip=")"
echo "$(date -Iseconds) DuckDNS (${DUCKDNS_SUBDOMAIN}.duckdns.org): ${RESP}"
