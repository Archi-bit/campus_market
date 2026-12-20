"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { SupportStrip } from "@/components/SupportStrip";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";

type AuthMode = "login" | "register";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (cfg: { client_id: string; callback: (resp: { credential?: string }) => void }) => void;
          renderButton: (el: HTMLElement, opts: Record<string, unknown>) => void;
        };
      };
    };
    onCampusTelegramAuth?: (tgUser: Record<string, unknown>) => void;
  }
}

export default function AuthPage() {
  const router = useRouter();
  const { lang, setLang, t, meta, loginWithTokens, logout, refreshMe, showToast } = useApp();
  const [mode, setMode] = useState<AuthMode>("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Post-registration 6-digit Gmail OTP confirmation state
  const [otpEmail, setOtpEmail] = useState<string | null>(null);
  const [otpCode, setOtpCode] = useState("");
  const [otpDevHint, setOtpDevHint] = useState("");

  const googleBtnRef = useRef<HTMLDivElement | null>(null);
  const tgContainerRef = useRef<HTMLDivElement | null>(null);

  const googleClientId =
    meta?.auth?.google_client_id || process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
  const telegramBotUsername = meta?.auth?.telegram_bot_username || "";

  const detectedUni = useMemo(() => {
    const clean = email.trim().toLowerCase();
    const parts = clean.split("@");
    if (parts.length !== 2 || !parts[0] || !parts[1].includes(".")) return null;
    return meta?.universities.find((u) => u.email_domains.includes(parts[1])) || null;
  }, [email, meta]);

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const showPersonalHint = mode === "register" && isValidEmail && !detectedUni;

  // Mount official Google Sign-In button automatically when GOOGLE_CLIENT_ID is configured
  useEffect(() => {
    if (!googleClientId || !googleBtnRef.current || otpEmail) return;
    let cancelled = false;

    const renderGoogle = () => {
      if (cancelled || !window.google?.accounts?.id || !googleBtnRef.current) return;
      googleBtnRef.current.innerHTML = "";
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (resp) => {
          if (!resp.credential) return;
          setError("");
          setBusy(true);
          try {
            const authRes = await api.authGoogle(resp.credential);
            loginWithTokens(authRes.access, authRes.refresh, authRes.user);
            router.push(authRes.needs_onboarding ? "/onboarding" : "/");
          } catch (err) {
            setError(err instanceof Error ? err.message : "Google Sign-In error");
          } finally {
            setBusy(false);
          }
        },
      });
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: "outline",
        size: "large",
        shape: "pill",
        width: 340,
        locale: lang,
        text: mode === "register" ? "signup_with" : "signin_with",
      });
    };

    if (window.google?.accounts?.id) {
      renderGoogle();
    } else {
      const existing = document.querySelector<HTMLScriptElement>('script[data-gsi="1"]');
      if (!existing) {
        const s = document.createElement("script");
        s.src = "https://accounts.google.com/gsi/client";
        s.async = true;
        s.defer = true;
        s.dataset.gsi = "1";
        s.onload = renderGoogle;
        document.head.appendChild(s);
      } else {
        existing.addEventListener("load", renderGoogle, { once: true });
      }
    }
    return () => {
      cancelled = true;
    };
  }, [googleClientId, lang, mode, otpEmail, loginWithTokens, router]);

  // Mount official Telegram Login Widget automatically when TELEGRAM_BOT_USERNAME is configured
  useEffect(() => {
    if (!telegramBotUsername || !tgContainerRef.current || otpEmail) return;
    const container = tgContainerRef.current;
    container.innerHTML = "";

    window.onCampusTelegramAuth = async (tgUser) => {
      setError("");
      setBusy(true);
      try {
        const res = await api.authTelegram(tgUser);
        loginWithTokens(res.access, res.refresh, res.user);
        router.push(res.needs_onboarding ? "/onboarding" : "/");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Telegram login error");
      } finally {
        setBusy(false);
      }
    };

    const script = document.createElement("script");
    script.src = "https://telegram.org/js/telegram-widget.js?22";
    script.async = true;
    script.setAttribute("data-telegram-login", telegramBotUsername);
    script.setAttribute("data-size", "large");
    script.setAttribute("data-radius", "12");
    script.setAttribute("data-onauth", "onCampusTelegramAuth(user)");
    script.setAttribute("data-request-access", "write");
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, [telegramBotUsername, otpEmail, loginWithTokens, router]);

  function switchMode(next: AuthMode) {
    setMode(next);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidEmail) {
      setError(t("gmailInvalid"));
      return;
    }
    if (password.length < 8) {
      setError(t("passwordTooShort"));
      return;
    }
    if (mode === "register" && password !== passwordConfirm) {
      setError(t("passwordMismatch"));
      return;
    }

    setError("");
    setBusy(true);
    try {
      const res =
        mode === "login"
          ? await api.authLogin(email.trim(), password)
          : await api.authRegister({
              email: email.trim(),
              password,
              password_confirm: passwordConfirm,
              full_name: fullName.trim() || undefined,
            });

      loginWithTokens(res.access, res.refresh, res.user);
      if (mode === "register" && res.verification_sent) {
        setOtpEmail(email.trim().toLowerCase());
        setOtpDevHint(res.dev_verification_code || "");
        showToast(t("codeSentHint"));
        return;
      }
      router.push(res.needs_onboarding ? "/onboarding" : "/");
    } catch (err) {
      setError(err instanceof Error ? err.message : t("gmailInvalid"));
    } finally {
      setBusy(false);
    }
  }

  async function handleConfirmOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!otpEmail || otpCode.trim().length < 6) return;
    setError("");
    setBusy(true);
    try {
      await api.verifyUniversityEmail(otpEmail, otpCode.trim());
      await refreshMe();
      showToast(t("verifiedStudent"));
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid code");
    } finally {
      setBusy(false);
    }
  }

  async function handleResendOtp() {
    if (!otpEmail) return;
    setError("");
    setBusy(true);
    try {
      const res = await api.verifyUniversityEmail(otpEmail);
      if (res.dev_code) setOtpDevHint(res.dev_code);
      showToast(t("codeSentHint"));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not resend code");
    } finally {
      setBusy(false);
    }
  }

  async function handleTelegramFallback() {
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
          {otpEmail ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="auth-mobile-head">
                <h2 className="auth-form-title">
                  {lang === "ru" ? "Подтвердите почту вуза" : "Verify your campus email"}
                </h2>
                <p className="auth-form-sub">
                  {t("codeSentHint")} <strong>{otpEmail}</strong>
                  {otpDevHint ? ` (dev: ${otpDevHint})` : ""}
                </p>
              </div>

              <form onSubmit={handleConfirmOtp} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div className="field">
                  <label className="field-label" htmlFor="auth-otp">{t("otpCodeLabel")}</label>
                  <input
                    id="auth-otp"
                    className="input mono"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => { setOtpCode(e.target.value.replace(/\D/g, "")); setError(""); }}
                    placeholder={t("otpCodePlaceholder")}
                    required
                  />
                </div>
                {error && <div className="field-error" role="alert">{error}</div>}
                <button type="submit" className="btn btn--emerald btn--full" disabled={busy || otpCode.length < 6}>
                  <Icon id="i-shield" size={18} /> <span>{t("confirmCodeBtn")}</span>
                </button>
              </form>

              <div className="auth-foot">
                <button type="button" className="link-btn" onClick={handleResendOtp} disabled={busy}>
                  {lang === "ru" ? "Отправить код ещё раз" : "Resend code"}
                </button>
                <button type="button" className="link-btn" onClick={() => router.push("/")}>
                  {lang === "ru" ? "Подтвердить позже →" : "Verify later →"}
                </button>
              </div>
              <SupportStrip />
            </div>
          ) : (
            <>
              <div className="segmented segmented--full" role="tablist" aria-label="Authentication mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "login"}
                  className={`seg-btn ${mode === "login" ? "is-active" : ""}`}
                  onClick={() => switchMode("login")}
                >
                  {t("tabLogin")}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === "register"}
                  className={`seg-btn ${mode === "register" ? "is-active" : ""}`}
                  onClick={() => switchMode("register")}
                >
                  {t("tabRegister")}
                </button>
              </div>

              <div className="auth-mobile-head">
                <h2 className="auth-form-title">{mode === "login" ? t("authFormTitle") : t("registerFormTitle")}</h2>
                <p className="auth-form-sub">{mode === "login" ? t("authFormSub") : t("registerFormSub")}</p>
              </div>

              <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {mode === "register" && (
                  <div className="field">
                    <label className="field-label" htmlFor="auth-fullname">{t("fullNameLabel")}</label>
                    <input
                      id="auth-fullname"
                      className="input"
                      type="text"
                      autoComplete="name"
                      maxLength={120}
                      value={fullName}
                      onChange={(e) => { setFullName(e.target.value); setError(""); }}
                      placeholder={t("fullNamePlaceholder")}
                    />
                  </div>
                )}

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
                    required
                  />
                  {mode === "register" && !error && <div className="field-hint">{t("gmailHint")}</div>}
                </div>

                {mode === "register" && detectedUni && (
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

                <div className="field">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <label className="field-label" htmlFor="auth-password">{t("passwordLabel")}</label>
                    <button
                      type="button"
                      className="link-btn"
                      style={{ fontSize: "0.78rem" }}
                      onClick={() => setShowPassword((v) => !v)}
                    >
                      {showPassword ? (lang === "ru" ? "Скрыть" : "Hide") : (lang === "ru" ? "Показать" : "Show")}
                    </button>
                  </div>
                  <input
                    id="auth-password"
                    className="input"
                    type={showPassword ? "text" : "password"}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    minLength={8}
                    maxLength={128}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(""); }}
                    placeholder={t("passwordPlaceholder")}
                    required
                  />
                </div>

                {mode === "register" && (
                  <div className="field">
                    <label className="field-label" htmlFor="auth-password-confirm">{t("passwordConfirmLabel")}</label>
                    <input
                      id="auth-password-confirm"
                      className="input"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      minLength={8}
                      maxLength={128}
                      value={passwordConfirm}
                      onChange={(e) => { setPasswordConfirm(e.target.value); setError(""); }}
                      placeholder={t("passwordConfirmPlaceholder")}
                      required
                    />
                  </div>
                )}

                {error && <div className="field-error" role="alert">{error}</div>}

                <button type="submit" className="btn btn--primary btn--full" disabled={busy}>
                  <Icon id="i-mail" size={18} /> <span>{mode === "login" ? t("signInBtn") : t("signUpBtn")}</span>
                </button>
              </form>

              <div className="auth-divider">{t("or")}</div>

              {googleClientId && (
                <div ref={googleBtnRef} style={{ display: "flex", justifyContent: "center", minHeight: 44 }} />
              )}

              {telegramBotUsername ? (
                <div ref={tgContainerRef} style={{ display: "flex", justifyContent: "center", minHeight: 40 }} />
              ) : (
                <button type="button" className="btn btn--telegram btn--full" onClick={handleTelegramFallback} disabled={busy}>
                  <Icon id="i-telegram" size={18} /> <span>{t("continueTelegram")}</span>
                </button>
              )}

              <div className="auth-foot">
                <button type="button" className="link-btn" onClick={handleGuest}>{t("browseGuest")}</button>
                <span className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>{t("freeStudents")}</span>
              </div>

              <SupportStrip />
            </>
          )}
        </section>
      </main>
    </div>
  );
}
