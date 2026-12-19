"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";
import { fmtNum } from "@/lib/i18n";
import type { StudentRequest } from "@/lib/types";
import { Icon } from "./Icons";

export function RequestCard({ req }: { req: StudentRequest }) {
  const router = useRouter();
  const { lang, t, meta, user, showToast, refreshUnread } = useApp();
  const [busy, setBusy] = useState(false);

  const cat = meta?.categories.find((c) => c.slug === req.category_slug);
  const catText = cat ? (lang === "ru" ? cat.name_ru : cat.name_en) : req.category_slug;
  const budgetText = req.budget_kgs ? `${t("budgetUpTo")} ${fmtNum(req.budget_kgs)} KGS` : t("swapOpen");

  async function handleRespond() {
    if (!user) {
      showToast(t("guestNotice"));
      router.push("/auth");
      return;
    }
    if (busy) return;
    setBusy(true);
    try {
      const chat = await api.startChat({ request_id: req.id });
      await refreshUnread();
      router.push(`/chats?open=${chat.id}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="req-card">
      <div className="req-top">
        <span className="tag tag--wanted">
          <Icon id="i-megaphone" size={13} /> {t("lookingFor")}
        </span>
        <span className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>
          {req.university_short} · {catText}
        </span>
      </div>
      <h3 className="req-title">{req.title}</h3>
      <p className="req-desc">{req.description}</p>
      <div className="req-meta">
        <div>
          <div className="req-budget">{budgetText}</div>
          <div className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-muted)" }}>
            {req.author.name} · {req.pickup_spot}
          </div>
        </div>
        <button type="button" className="btn btn--primary btn--sm" onClick={handleRespond} disabled={busy}>
          <Icon id="i-chat" size={15} /> <span>{t("respondRequest")}</span>
        </button>
      </div>
    </article>
  );
}
