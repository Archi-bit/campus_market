#!/usr/bin/env bash
set -euo pipefail

# =====================================================================
# Campus Market — 100% FREE Ubuntu 22.04 / 24.04 VPS Hardening & Setup
# Run once as root: sudo bash deploy/scripts/setup-vps.sh
# =====================================================================

APP_DIR="${APP_DIR:-/opt/campus_market}"

echo "[1/7] Updating OS packages & installing unattended security upgrades..."
apt-get update -y
DEBIAN_FRONTEND=noninteractive apt-get upgrade -y
DEBIAN_FRONTEND=noninteractive apt-get install -y \
  ca-certificates curl gnupg lsb-release ufw fail2ban unattended-upgrades cron

echo "[2/7] Creating 2 GB swapfile (safety net for free-tier VPS RAM)..."
if [ ! -f /swapfile ]; then
  fallocate -l 2G /swapfile || dd if=/dev/zero of=/swapfile bs=1M count=2048
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

echo "[3/7] Installing Docker Engine & Docker Compose plugin..."
if ! command -v docker >/dev/null 2>&1; then
  curl -fsSL https://get.docker.com | sh
fi
systemctl enable --now docker
if id "ubuntu" >/dev/null 2>&1; then
  usermod -aG docker ubuntu || true
  chown -R ubuntu:ubuntu "${APP_DIR}" 2>/dev/null || true
fi

echo "[4/7] Applying Linux kernel SYN-flood & network anti-DDoS sysctl rules..."
cat >/etc/sysctl.d/99-campus-hardening.conf <<'EOF'
# SYN flood protection
net.ipv4.tcp_syncookies = 1
net.ipv4.tcp_max_syn_backlog = 4096
net.ipv4.tcp_synack_retries = 2
net.ipv4.tcp_syn_retries = 3
# Reverse path filtering & spoof protection
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1
# Ignore ICMP broadcasts & redirects
net.ipv4.icmp_echo_ignore_broadcasts = 1
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.all.send_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
EOF
sysctl --system >/dev/null

echo "[5/7] Configuring UFW Firewall (only SSH 22, HTTP 80, HTTPS 443 allowed)..."
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp comment 'SSH'
ufw allow 80/tcp comment 'HTTP Lets Encrypt'
ufw allow 443/tcp comment 'HTTPS Caddy'
ufw allow 443/udp comment 'HTTP/3 QUIC'
ufw --force enable

echo "[6/7] Configuring Fail2ban (SSH + Caddy WAF/Rate-Limit auto-ban)..."
mkdir -p /var/log/caddy
touch /var/log/caddy/access.log
if [ -d "${APP_DIR}/deploy/fail2ban" ]; then
  cp "${APP_DIR}/deploy/fail2ban/caddy-waf.conf" /etc/fail2ban/filter.d/caddy-waf.conf
  cp "${APP_DIR}/deploy/fail2ban/jail-campus.local" /etc/fail2ban/jail.d/campus.local
fi
systemctl enable --now fail2ban
systemctl restart fail2ban

echo "[7/7] Installing cron jobs for DuckDNS IP sync (5m) and daily Telegram DB backups (03:30)..."
chmod +x "${APP_DIR}/deploy/scripts/update-duckdns.sh" "${APP_DIR}/deploy/scripts/backup-to-telegram.sh" 2>/dev/null || true
cat >/etc/cron.d/campus-market <<EOF
SHELL=/bin/bash
PATH=/usr/local/sbin:/usr/local/bin:/sbin:/bin:/usr/sbin:/usr/bin
*/5 * * * * root APP_DIR=${APP_DIR} ${APP_DIR}/deploy/scripts/update-duckdns.sh >> /var/log/duckdns.log 2>&1
30 21 * * * root APP_DIR=${APP_DIR} ${APP_DIR}/deploy/scripts/backup-to-telegram.sh >> /var/log/campus-backup.log 2>&1
EOF
chmod 644 /etc/cron.d/campus-market

echo ""
echo "✅ VPS hardening complete!"
echo "Next steps:"
echo "  1. cd ${APP_DIR} && cp .env.prod.example .env && nano .env"
echo "  2. bash deploy/scripts/update-duckdns.sh"
echo "  3. docker compose -f docker-compose.prod.yml up -d --build"
echo "  4. After first boot, set SEED_ON_BOOT=false in .env"
