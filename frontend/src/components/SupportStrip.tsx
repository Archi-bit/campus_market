"use client";

import { useApp } from "@/context/AppContext";
import { Icon } from "./Icons";

export const SUPPORT_PHONE = "+996 709 92 82 35";
export const SUPPORT_TEL = "tel:+996709928235";
export const SUPPORT_WA = "https://wa.me/996709928235";

export function SupportStrip() {
  const { t } = useApp();
  return (
    <div className="support-strip">
      <div className="support-strip-title">{t("supportHelpPrompt")}</div>
      <div className="support-links">
        <a className="support-pill" href={SUPPORT_TEL} aria-label={SUPPORT_PHONE}>
          <Icon id="i-phone" size={15} />
          <span>{SUPPORT_PHONE}</span>
        </a>
        <a className="support-pill support-pill--wa" href={SUPPORT_WA} target="_blank" rel="noopener noreferrer">
          <Icon id="i-whatsapp" size={16} />
          <span>{t("supportWhatsApp")}</span>
        </a>
      </div>
    </div>
  );
}
