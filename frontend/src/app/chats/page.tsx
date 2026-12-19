"use client";

import React, { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Icon } from "@/components/Icons";
import { useApp } from "@/context/AppContext";
import { api, getAccessToken, getWsBaseUrl } from "@/lib/api";
import { fmtNum, fmtPrice, fmtTime, QUICK_REPLIES } from "@/lib/i18n";
import type { ChatMessage, Conversation } from "@/lib/types";

function ChatsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang, t, user, authLoading, refreshUnread, showToast } = useApp();

  const [roleFilter, setRoleFilter] = useState<"all" | "buying" | "selling">("all");
  const [threads, setThreads] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(searchParams.get("open"));
  const [mobileOpen, setMobileOpen] = useState(Boolean(searchParams.get("open")));
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  const loadThreads = useCallback(async () => {
    if (!user) return;
    const data = await api.getChats(roleFilter);
    setThreads(data);
    if (!activeId && data.length > 0) setActiveId(data[0].id);
  }, [user, roleFilter, activeId]);

  useEffect(() => {
    if (!authLoading && !user) router.replace("/auth");
  }, [authLoading, user, router]);

  useEffect(() => {
    loadThreads();
  }, [loadThreads]);

  useEffect(() => {
    if (!activeId || !user) return;
    let alive = true;
    api.getChatMessages(activeId).then((msgs) => {
      if (alive) setMessages(msgs);
    });
    api.markChatRead(activeId).then(() => {
      if (alive) {
        refreshUnread();
        setThreads((prev) => prev.map((c) => (c.id === activeId ? { ...c, unread_count: 0 } : c)));
      }
    });

    // Real-time WebSocket subscription (Channels + JWT)
    const token = getAccessToken();
    if (token) {
      const ws = new WebSocket(`${getWsBaseUrl()}/ws/chats/${activeId}/?token=${encodeURIComponent(token)}`);
      wsRef.current = ws;
      ws.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload.type === "message" && payload.message) {
            setMessages((prev) =>
              prev.some((m) => m.id === payload.message.id) ? prev : [...prev, payload.message]
            );
          }
        } catch {
          // ignore malformed event
        }
      };
      return () => {
        alive = false;
        ws.close();
        wsRef.current = null;
      };
    }
    return () => {
      alive = false;
    };
  }, [activeId, user, refreshUnread]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  async function sendBody(text: string) {
    const clean = text.trim();
    if (!clean || !activeId) return;
    setDraft("");
    try {
      const sent = await api.sendChatMessage(activeId, clean);
      setMessages((prev) => (prev.some((m) => m.id === sent.id) ? prev : [...prev, sent]));
      setThreads((prev) =>
        prev.map((c) => (c.id === activeId ? { ...c, last_message_preview: clean, last_message_at: sent.created_at } : c))
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error sending message");
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key !== "Enter" || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    // UI UX Pro Max IME-safe Enter guard
    if (e.nativeEvent.isComposing || e.keyCode === 229 || e.repeat) return;
    sendBody(draft);
  }

  const active = threads.find((c) => c.id === activeId) || null;

  return (
    <>
      <div className="catalog-head">
        <h1 className="page-h1">{t("chats")}</h1>
      </div>

      <div className={`chats-shell ${mobileOpen ? "mobile-thread-open" : ""}`}>
        <aside className="chats-sidebar">
          <div className="chats-sidebar-head">
            <div className="segmented segmented--full">
              {(["all", "buying", "selling"] as const).map((k) => (
                <button key={k} type="button" className={`seg-btn ${roleFilter === k ? "is-active" : ""}`} onClick={() => setRoleFilter(k)}>
                  {k === "all" ? t("allThreads") : k === "buying" ? t("buying") : t("selling")}
                </button>
              ))}
            </div>
          </div>

          <div className="thread-list">
            {threads.length > 0 ? (
              threads.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`thread-item ${active?.id === c.id ? "is-active" : ""}`}
                  onClick={() => { setActiveId(c.id); setMobileOpen(true); }}
                >
                  {c.listing_summary?.cover_image ? (
                    <img className="thread-thumb" src={c.listing_summary.cover_image} alt="" />
                  ) : (
                    <span className="thread-thumb"><Icon id="i-megaphone" size={20} /></span>
                  )}
                  <span className="thread-main">
                    <div className="thread-top">
                      <span className="thread-peer">{c.peer.name}</span>
                      <span className="mono" style={{ fontSize: "0.7rem", color: "var(--ink-muted)" }}>{fmtTime(c.last_message_at)}</span>
                    </div>
                    <div className="thread-preview">{c.last_message_preview}</div>
                  </span>
                  {c.unread_count > 0 && <span className="nav-badge">{c.unread_count}</span>}
                </button>
              ))
            ) : (
              <div style={{ padding: 24, color: "var(--ink-muted)", fontSize: "0.9rem" }}>{t("noChats")}</div>
            )}
          </div>
        </aside>

        <section className="chat-pane" aria-label="Conversation">
          {active ? (
            <>
              <div className="chat-header">
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <button type="button" className="icon-btn mobile-only" onClick={() => setMobileOpen(false)} aria-label={t("back")}>
                    <Icon id="i-back" size={18} />
                  </button>
                  <span className="seller-avatar" style={{ width: 38, height: 38, fontSize: "0.78rem" }}>{active.peer.initials}</span>
                  <div>
                    <div style={{ fontWeight: 600, color: "var(--ink)" }}>{active.peer.name}</div>
                    <div className="mono" style={{ fontSize: "0.72rem", color: "var(--signal-emerald-text)" }}>
                      ● {t("online")} · {active.peer.university_short || "Bishkek"}
                    </div>
                  </div>
                </div>
                {active.listing_summary && user && active.listing_summary.seller_id === user.id && active.listing_summary.status === "active" && (
                  <Link href="/profile/listings" className="btn btn--sm">
                    <Icon id="i-check" size={15} /> {t("markSold")}
                  </Link>
                )}
              </div>

              {active.listing_summary ? (
                <div className="chat-pinned">
                  <div className="chat-pinned-left">
                    {active.listing_summary.cover_image && (
                      <img src={active.listing_summary.cover_image} alt="" style={{ width: 42, height: 42, borderRadius: 8, objectFit: "cover", border: "1px solid var(--rule)" }} />
                    )}
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.88rem", color: "var(--ink)" }}>{active.listing_summary.title}</div>
                      <div className="mono" style={{ fontSize: "0.76rem", color: "var(--signal-emerald-text)" }}>
                        {fmtPrice(active.listing_summary.deal_type, active.listing_summary.price_kgs, lang)} · {active.listing_summary.university_short}
                      </div>
                    </div>
                  </div>
                  <Link href={`/listings/${active.listing_summary.id}`} className="btn btn--sm">
                    {t("viewItem")} <Icon id="i-arrow-up-right" size={14} />
                  </Link>
                </div>
              ) : active.request_summary ? (
                <div className="chat-pinned">
                  <div className="chat-pinned-left">
                    <span className="tag tag--wanted">{t("lookingFor")}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.88rem", color: "var(--ink)" }}>{active.request_summary.title}</div>
                      <div className="mono" style={{ fontSize: "0.76rem", color: "var(--ink-muted)" }}>
                        {active.request_summary.budget_kgs ? `${t("budgetUpTo")} ${fmtNum(active.request_summary.budget_kgs)} KGS` : t("swapOpen")}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="chat-messages" ref={scrollRef}>
                {messages.map((m) => (
                  <div key={m.id} className={`msg ${m.sender_id === user?.id ? "msg--me" : "msg--peer"}`}>
                    <div>{m.body}</div>
                    <span className="msg-time">{fmtTime(m.created_at)}</span>
                  </div>
                ))}
              </div>

              <div className="chat-quick-replies">
                {QUICK_REPLIES[lang].map((qr) => (
                  <button key={qr} type="button" className="quick-reply-btn" onClick={() => sendBody(qr)}>{qr}</button>
                ))}
              </div>

              <form className="chat-composer" onSubmit={(e) => { e.preventDefault(); sendBody(draft); }}>
                <textarea
                  rows={1}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={t("typeMessage")}
                  aria-label={t("typeMessage")}
                />
                <button type="submit" className="btn btn--primary" aria-label={t("send")}>
                  <Icon id="i-send" size={16} /> <span className="desktop-only">{t("send")}</span>
                </button>
              </form>
            </>
          ) : (
            <div className="empty-box" style={{ margin: 24 }}><p>{t("noChats")}</p></div>
          )}
        </section>
      </div>
    </>
  );
}

export default function ChatsPage() {
  return (
    <Suspense fallback={<div className="empty-box"><p>Loading…</p></div>}>
      <ChatsContent />
    </Suspense>
  );
}
