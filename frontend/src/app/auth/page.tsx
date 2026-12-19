"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { SupportStrip } from "@/components/SupportStrip";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";

export default function AuthPage() {
  const router = useRouter();
  const { lang, setLang, t, meta, loginWithTokens, logout } = useApp();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const detectedUni = useMemo(() => {
    const clean = email.trim().toLowerCase();
    const parts = clean.split("@");
    if (parts.length !== 2 || !parts[0] || !parts[1].includes(".")) return null;
    return meta?.universities.find((u) => u.email_domains.includes(parts[1])) || null;
  }, [email, meta]);

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const showPersonalHint = isValidEmail && !detectedUni;

  async function handleGmailSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidEmail) {
      setError(t("gmailInvalid"));
      return;
    }
    setError("");
    setBusy(true);
    try {
      const res = await api.authGmail(email.trim());
      loginWithTokens(res.access, res.refresh, res.user);
      router.push(res.needs_onboarding ? "/onboarding" : "/");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("gmailInvalid"));
    } finally {
      setBusy(false);
    }
  }

  async function handleTelegram() {
    setError("");
    setBusy(true);
    try {
      const res = await api.authTelegram({
        id: 996709001,
        first_name: "Campus",
        last_name: "Student",
        username: "campus_student_kg",
      });
      loginWithTokens(res.access, res.refresh, res.user);
      router.push(res.needs_onboarding ? "/onboarding" : "/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Telegram login error");
    } finally {
      setBusy(false);
    }
  }

  function handleGuest() {
    logout();
    router.push("/");
  }

  return (
    <div className="auth-page">
      <div className="auth-topbar">
        <div className="brand-btn" style={{ cursor: "default" }}>
          <svg className="brand-mark" aria-hidden="true"><use href="#i-campus-mark" /></svg>
          <span className="brand-copy">
            <span className="brand-name">Campus Market</span>
            <span className="brand-meta">{t("brandTag")}</span>
          </span>
        </div>
        <div className="lang-switch" role="group" aria-label="Language">
          <button type="button" className={`lang-btn ${lang === "en" ? "is-active" : ""}`} onClick={() => setLang("en")}>EN</button>
          <button type="button" className={`lang-btn ${lang === "ru" ? "is-active" : ""}`} onClick={() => setLang("ru")}>RU</button>
        </div>
      </div>

      <main id="main-content" className="auth-shell">
        <section className="auth-editorial" aria-label="Campus Market overview">
          <div>
            <div className="auth-kicker">
              <span className="auth-kicker-dot" /> {t("brandTag")}
            </div>
            <h1 className="auth-ed-title">{t("authEdTitle")}</h1>
            <p className="auth-ed-sub">{t("authEdSub")}</p>
            <ul className="auth-promises">
              <li><Icon id="i-check" size={16} /> <span>{t("promise1")}</span></li>
              <li><Icon id="i-shield" size={16} /> <span>{t("promise2")}</span></li>
              <li><Icon id="i-chat" size={16} /> <span>{t("promise3")}</span></li>
            </ul>
          </div>
          <div className="auth-campus-strip">
            {(meta?.universities || [
              { short_name: "AIU" },
              { short_name: "AUCA" },
              { short_name: "KRSU" },
              { short_name: "KSTU" },
              { short_name: "BSU" },
            ]).map((u) => (
              <span key={u.short_name} className="auth-campus-chip">{u.short_name}</span>
            ))}
          </div>
        </section>

        <section className="auth-form-pane">
          <div className="auth-mobile-head">
            <h2 className="auth-form-title">{t("authFormTitle")}</h2>
            <p className="auth-form-sub">{t("authFormSub")}</p>
          </div>

          <form onSubmit={handleGmailSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="field">
              <label className="field-label" htmlFor="auth-gmail">{t("gmailLabel")}</label>
              <input
                id="auth-gmail"
                className="input"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(""); }}
                placeholder={t("gmailPlaceholder")}
              />
              {error ? (
                <div className="field-error" role="alert">{error}</div>
              ) : (
                <div className="field-hint">{t("gmailHint")}</div>
              )}
            </div>

            {detectedUni && (
              <div className="domain-feedback domain-feedback--edu">
                <Icon id="i-shield" size={16} />
                <span>{t("gmailEduDetected")} <strong>{detectedUni.short_name}</strong></span>
              </div>
            )}

            {showPersonalHint && (
              <div className="domain-feedback domain-feedback--personal">
                <Icon id="i-pin" size={16} />
                <span>{t("gmailPersonalDetected")}</span>
              </div>
            )}

            <button type="submit" className="btn btn--primary btn--full" disabled={busy}>
              <Icon id="i-mail" size={18} /> <span>{t("confirmGmail")}</span>
            </button>

            <div className="quick-fill-row">
              <span>{t("quickTest")}</span>
              <button type="button" className="quick-pill" onClick={() => { setEmail("alina.e@alatoo.edu.kg"); setError(""); }}>
                alina.e@alatoo.edu.kg
              </button>
              <button type="button" className="quick-pill" onClick={() => { setEmail("student@gmail.com"); setError(""); }}>
                student@gmail.com
              </button>
            </div>
          </form>

          <div className="auth-divider">{t("or")}</div>

          <button type="button" className="btn btn--telegram btn--full" onClick={handleTelegram} disabled={busy}>
            <Icon id="i-telegram" size={18} /> <span>{t("continueTelegram")}</span>
          </button>

          <div className="auth-foot">
            <button type="button" className="link-btn" onClick={handleGuest}>{t("browseGuest")}</button>
            <span className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>{t("freeStudents")}</span>
          </div>

          <SupportStrip />
        </section>
      </main>
    </div>
  );
}
