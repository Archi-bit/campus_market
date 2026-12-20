/**
 * Lightweight zero-dependency Sentry Envelope reporter for Next.js frontend.
 * Activates automatically when NEXT_PUBLIC_SENTRY_DSN is set (100% free Sentry Developer tier).
 */

interface ParsedDsn {
  endpoint: string;
  publicKey: string;
}

function parseDsn(raw: string): ParsedDsn | null {
  try {
    const url = new URL(raw);
    const projectId = url.pathname.replace(/^\/+/, "").split("/")[0];
    if (!url.username || !projectId) return null;
    return {
      endpoint: `${url.protocol}//${url.host}/api/${projectId}/envelope/?sentry_key=${encodeURIComponent(url.username)}&sentry_version=7`,
      publicKey: url.username,
    };
  } catch {
    return null;
  }
}

let initialized = false;

export function reportFrontendError(error: unknown, context = "runtime"): void {
  if (typeof window === "undefined") return;
  const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (!dsn) return;
  const parsed = parseDsn(dsn);
  if (!parsed) return;

  const errObj = error instanceof Error ? error : new Error(String(error));
  const eventId =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().replace(/-/g, "")
      : Math.random().toString(16).slice(2).padEnd(32, "0").slice(0, 32);

  const envelopeHeader = JSON.stringify({ event_id: eventId, sent_at: new Date().toISOString() });
  const itemHeader = JSON.stringify({ type: "event" });
  const payload = JSON.stringify({
    event_id: eventId,
    level: "error",
    platform: "javascript",
    environment: process.env.NODE_ENV || "production",
    tags: { source: context },
    request: { url: window.location.href },
    exception: {
      values: [
        {
          type: errObj.name || "Error",
          value: errObj.message || "Unknown frontend error",
        },
      ],
    },
  });

  const body = `${envelopeHeader}\n${itemHeader}\n${payload}`;
  try {
    fetch(parsed.endpoint, { method: "POST", body, keepalive: true }).catch(() => {});
  } catch {
    // never throw from error reporter
  }
}

export function initFrontendMonitoring(): void {
  if (typeof window === "undefined" || initialized) return;
  if (!process.env.NEXT_PUBLIC_SENTRY_DSN) return;
  initialized = true;

  window.addEventListener("error", (e) => {
    reportFrontendError(e.error || e.message, "window.error");
  });
  window.addEventListener("unhandledrejection", (e) => {
    reportFrontendError(e.reason, "unhandledrejection");
  });
}
