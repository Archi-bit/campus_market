"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/Icons";
import { SUPPORT_PHONE, SUPPORT_TEL, SUPPORT_WA } from "@/components/SupportStrip";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";

export default function SupportPage() {
  const { t, showToast } = useApp();
  const [reason, setReason] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!reason.trim()) return;
    setBusy(true);
    try {
      await api.submitReport(reason.trim());
      setReason("");
      setSent(true);
      showToast(t("reportSent"));
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="create-wrap">
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Link href="/profile" className="btn btn--sm"><Icon id="i-back" size={16} /> {t("back")}</Link>
        <h1 className="page-h1">{t("helpTitle")}</h1>
      </div>

      <div className="panel-card">
        <h2 style={{ margin: 0, fontSize: "1rem", color: "var(--ink)" }}>{t("supportContactTitle")}</h2>
        <p className="field-hint" style={{ margin: 0 }}>{t("supportContactSub")}</p>
        <div className="support-links">
          <a className="btn btn--primary btn--sm" href={SUPPORT_TEL}>
            <Icon id="i-phone" size={16} /> <span>{SUPPORT_PHONE}</span>
          </a>
          <a className="btn btn--emerald btn--sm" href={SUPPORT_WA} target="_blank" rel="noopener noreferrer">
            <Icon id="i-whatsapp" size={17} /> <span>{t("supportWhatsApp")}</span>
          </a>
        </div>
      </div>

      <div className="panel-card">
        <h2 style={{ margin: 0, fontSize: "1rem", color: "var(--ink)" }}>{t("safetyTitle")}</h2>
        <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 8, color: "var(--ink-2)" }}>
          <li>{t("safety1")}</li>
          <li>{t("safety2")}</li>
          <li>{t("safety3")}</li>
        </ul>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <label className="field-label" htmlFor="help-msg">{t("reportTitle")}</label>
        <textarea
          id="help-msg"
          className="textarea"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder={t("reportPlaceholder")}
          required
        />
        <button type="submit" className="btn btn--primary" style={{ alignSelf: "flex-start" }} disabled={busy}>
          {t("reportSubmit")}
        </button>
        {sent && <div className="domain-feedback domain-feedback--edu">{t("reportSent")}</div>}
      </form>
    </div>
  );
}
