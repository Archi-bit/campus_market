"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";

export default function SettingsPage() {
  const { lang, setLang, t, user, refreshMe, showToast } = useApp();
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setNotice("");
    setBusy(true);
    try {
      await api.verifyUniversityEmail(email.trim());
      await refreshMe();
      setNotice(t("alreadyVerified"));
      showToast(t("verifiedStudent"));
    } catch (err) {
      setNotice(err instanceof Error ? err.message : t("gmailInvalid"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="create-wrap">
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Link href="/profile" className="btn btn--sm"><Icon id="i-back" size={16} /> {t("back")}</Link>
        <h1 className="page-h1">{t("settingsTitle")}</h1>
      </div>

      <div className="field">
        <span className="field-label">{t("interfaceLang")}</span>
        <div className="segmented" style={{ maxWidth: 260 }}>
          <button type="button" className={`seg-btn ${lang === "en" ? "is-active" : ""}`} onClick={() => setLang("en")}>English</button>
          <button type="button" className={`seg-btn ${lang === "ru" ? "is-active" : ""}`} onClick={() => setLang("ru")}>Русский</button>
        </div>
      </div>

      <div className="panel-card">
        <h2 style={{ margin: 0, fontSize: "1rem", color: "var(--ink)" }}>{t("verifyEmailTitle")}</h2>
        {user?.is_verified_student ? (
          <div className="domain-feedback domain-feedback--edu">
            <Icon id="i-shield" size={16} /> {t("alreadyVerified")} ({user.verified_email})
          </div>
        ) : (
          <>
            <p className="field-hint" style={{ margin: 0 }}>{t("verifyEmailSub")}</p>
            <form onSubmit={handleVerify} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <input
                className="input"
                style={{ flex: 1, minWidth: 220 }}
                type="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@alatoo.edu.kg"
                required
              />
              <button type="submit" className="btn btn--emerald" disabled={busy}>{t("verifyBtn")}</button>
            </form>
            {notice && <div className="field-hint" style={{ color: "var(--signal-emerald-text)", fontWeight: 600 }}>{notice}</div>}
          </>
        )}
      </div>
    </div>
  );
}
