FROM caddy:2-alpine

ARG TARGETOS=linux
ARG TARGETARCH=amd64

# Download official precompiled Caddy binary with Coraza OWASP WAF + caddy-ratelimit (builds in ~10s, zero Go compile overhead on micro VPS)
RUN apk add --no-cache curl \
    && curl -fsSL "https://caddyserver.com/api/download?os=${TARGETOS}&arch=${TARGETARCH}&p=github.com/corazawaf/coraza-caddy/v2&p=github.com/mholt/caddy-ratelimit" -o /usr/bin/caddy \
    && chmod +x /usr/bin/caddy \
    && caddy version \
    && caddy list-modules | grep -E "coraza_waf|rate_limit" \
    && mkdir -p /var/log/caddy /srv/media /srv/static
