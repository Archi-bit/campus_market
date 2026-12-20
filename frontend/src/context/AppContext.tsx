"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { api, clearTokens, getAccessToken, getWsBaseUrl, setTokens } from "@/lib/api";
import { COPY, type CopyKey } from "@/lib/i18n";
import { initFrontendMonitoring } from "@/lib/sentry";
import type { ChatMessage, Locale, MeUser, MetaPayload } from "@/lib/types";

export interface IncomingWsNotification {
  seq: number;
  conversation_id: string;
  message: ChatMessage;
}

interface AppContextValue {
  lang: Locale;
  setLang: (l: Locale) => void;
  t: (k: CopyKey) => string;
  meta: MetaPayload | null;
  user: MeUser | null;
  authLoading: boolean;
  selectedCampus: string;
  setSelectedCampus: (slug: string) => void;
  unreadChats: number;
  refreshUnread: () => Promise<void>;
  refreshMe: () => Promise<MeUser | null>;
  loginWithTokens: (access: string, refresh: string, user: MeUser) => void;
  logout: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
  lastNotification: IncomingWsNotification | null;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Locale>("ru");
  const [meta, setMeta] = useState<MetaPayload | null>(null);
  const [user, setUser] = useState<MeUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [selectedCampus, setSelectedCampusState] = useState<string>("aiu");
  const [unreadChats, setUnreadChats] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [lastNotification, setLastNotification] = useState<IncomingWsNotification | null>(null);
  const notifSeq = useRef(0);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const setLang = useCallback((l: Locale) => {
    setLangState(l);
    if (typeof window !== "undefined") {
      localStorage.setItem("cm_lang", l);
      document.documentElement.lang = l;
    }
    if (getAccessToken()) {
      api.patchMe({ preferred_locale: l }).catch(() => {});
    }
  }, []);

  const setSelectedCampus = useCallback((slug: string) => {
    setSelectedCampusState(slug);
    if (typeof window !== "undefined") {
      localStorage.setItem("cm_campus", slug);
    }
  }, []);

  const refreshUnread = useCallback(async () => {
    if (!getAccessToken()) {
      setUnreadChats(0);
      return;
    }
    try {
      const chats = await api.getChats("all");
      setUnreadChats(chats.reduce((acc, c) => acc + (c.unread_count || 0), 0));
    } catch {
      // ignore
    }
  }, []);

  const refreshMe = useCallback(async () => {
    if (!getAccessToken()) {
      setUser(null);
      setAuthLoading(false);
      return null;
    }
    try {
      const me = await api.getMe();
      setUser(me);
      if (me.university_slug) setSelectedCampusState(me.university_slug);
      setAuthLoading(false);
      return me;
    } catch {
      clearTokens();
      setUser(null);
      setAuthLoading(false);
      return null;
    }
  }, []);

  const loginWithTokens = useCallback(
    (access: string, refresh: string, me: MeUser) => {
      setTokens(access, refresh);
      setUser(me);
      if (me.university_slug) setSelectedCampus(me.university_slug);
      refreshUnread();
    },
    [refreshUnread, setSelectedCampus]
  );

  const logout = useCallback(() => {
    api.authLogout().catch(() => clearTokens());
    setUser(null);
    setUnreadChats(0);
  }, []);

  useEffect(() => {
    initFrontendMonitoring();
    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("cm_lang");
      if (savedLang === "en" || savedLang === "ru") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }
      const savedCampus = localStorage.getItem("cm_campus");
      if (savedCampus) setSelectedCampusState(savedCampus);
    }
    api.getMeta().then(setMeta).catch(() => {});
    refreshMe().then(() => refreshUnread());
  }, [refreshMe, refreshUnread]);

  // Global per-user WebSocket authenticated via single-use short-lived ticket (no JWT in URL!)
  useEffect(() => {
    if (!user) return;
    let alive = true;
    let ws: WebSocket | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;

    const connect = async () => {
      if (!alive || !getAccessToken()) return;
      try {
        const { ticket } = await api.getWsTicket();
        if (!alive) return;
        ws = new WebSocket(`${getWsBaseUrl()}/ws/notifications/?ticket=${encodeURIComponent(ticket)}`);
        ws.onmessage = (event) => {
          try {
            const payload = JSON.parse(event.data);
            if (payload.type === "new_message" && payload.message) {
              notifSeq.current += 1;
              setLastNotification({
                seq: notifSeq.current,
                conversation_id: payload.conversation_id,
                message: payload.message,
              });
              refreshUnread();
            }
          } catch {
            // ignore
          }
        };
        ws.onclose = () => {
          if (alive) {
            retryTimer = setTimeout(connect, 2500);
          }
        };
      } catch {
        if (alive) {
          retryTimer = setTimeout(connect, 3500);
        }
      }
    };

    connect();
    return () => {
      alive = false;
      if (retryTimer) clearTimeout(retryTimer);
      ws?.close();
    };
  }, [user?.id, refreshUnread]); // eslint-disable-line react-hooks/exhaustive-deps

  const t = useCallback((k: CopyKey) => COPY[lang][k] ?? COPY.en[k], [lang]);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        t,
        meta,
        user,
        authLoading,
        selectedCampus,
        setSelectedCampus,
        unreadChats,
        refreshUnread,
        refreshMe,
        loginWithTokens,
        logout,
        toast,
        showToast,
        lastNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
