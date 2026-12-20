"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";

export default function SettingsPage() {
  const { lang, setLang, t, user, refreshMe, showToast } = useApp();
  const [email, setEmail] = useState(user?.email || "");
  const [otpCode, setOtpCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [pwdMsg, setPwdMsg] = useState("");
  const [pwdErr, setPwdErr] = useState("");
  const [pwdBusy, setPwdBusy] = useState(false);

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setNotice("");
    setBusy(true);
    try {
      const res = await api.verifyUniversityEmail(email.trim(), codeSent ? otpCode.trim() : undefined);
      if (res.status === "code_sent") {
        setCodeSent(true);
        const devHint = res.dev_code ? ` (dev code: ${res.dev_code})` : "";
        setNotice(`${t("codeSentHint")}${devHint}`);
      } else {
        await refreshMe();
        setCodeSent(false);
        setOtpCode("");
        setNotice(t("alreadyVerified"));
        showToast(t("verifiedStudent"));
      }
    } catch (err) {
      setNotice(err instanceof Error ? err.message : t("gmailInvalid"));
    } finally {
      setBusy(false);
    }
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwdMsg("");
    setPwdErr("");
    const requiresCurrent = user?.has_password !== false;
    if (requiresCurrent && !currentPwd) {
      setPwdErr(t("currentPasswordRequired"));
      return;
    }
    if (newPwd.length < 8) {
      setPwdErr(t("passwordTooShort"));
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdErr(t("passwordMismatch"));
      return;
    }
    setPwdBusy(true);
    try {
      await api.changePassword(requiresCurrent ? currentPwd : "", newPwd, confirmPwd);
      await refreshMe();
      setCurrentPwd("");
      setNewPwd("");
      setConfirmPwd("");
      setPwdMsg(t("passwordUpdated"));
      showToast(t("passwordUpdated"));
    } catch (err) {
      setPwdErr(err instanceof Error ? err.message : "Error");
    } finally {
      setPwdBusy(false);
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
            <form onSubmit={handleVerify} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <input
                  className="input"
                  style={{ flex: 1, minWidth: 220 }}
                  type="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setCodeSent(false); }}
                  placeholder="name@alatoo.edu.kg"
                  required
                />
                {!codeSent && (
                  <button type="submit" className="btn btn--emerald" disabled={busy}>{t("sendCodeBtn")}</button>
                )}
              </div>

              {codeSent && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <input
                    className="input"
                    style={{ flex: 1, minWidth: 160 }}
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    placeholder={t("otpCodePlaceholder")}
                    required
                  />
                  <button type="submit" className="btn btn--emerald" disabled={busy}>{t("confirmCodeBtn")}</button>
                </div>
              )}
            </form>
            {notice && <div className="field-hint" style={{ color: "var(--signal-emerald-text)", fontWeight: 600 }}>{notice}</div>}
          </>
        )}
      </div>

      {user && (
        <div className="panel-card">
          <h2 style={{ margin: 0, fontSize: "1rem", color: "var(--ink)" }}>
            {user.has_password === false ? t("setPasswordTitle") : t("changePasswordTitle")}
          </h2>
          {user.has_password === false && (
            <p className="field-hint" style={{ margin: 0 }}>{t("setPasswordHint")}</p>
          )}
          <form onSubmit={handleChangePassword} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {user.has_password !== false && (
              <div className="field">
                <label className="field-label" htmlFor="set-cur-pwd">{t("currentPasswordLabel")}</label>
                <input
                  id="set-cur-pwd"
                  className="input"
                  type="password"
                  autoComplete="current-password"
                  value={currentPwd}
                  onChange={(e) => setCurrentPwd(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="field">
              <label className="field-label" htmlFor="set-new-pwd">{t("newPasswordLabel")}</label>
              <input
                id="set-new-pwd"
                className="input"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="set-cfm-pwd">{t("newPasswordConfirmLabel")}</label>
              <input
                id="set-cfm-pwd"
                className="input"
                type="password"
                autoComplete="new-password"
                minLength={8}
                value={confirmPwd}
                onChange={(e) => setConfirmPwd(e.target.value)}
                required
              />
            </div>
            {pwdErr && <div className="field-error" role="alert">{pwdErr}</div>}
            {pwdMsg && <div className="field-hint" style={{ color: "var(--signal-emerald-text)", fontWeight: 600 }}>{pwdMsg}</div>}
            <div>
              <button type="submit" className="btn btn--primary" disabled={pwdBusy}>{t("savePasswordBtn")}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
