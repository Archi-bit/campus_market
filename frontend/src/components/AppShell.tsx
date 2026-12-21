"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { Icon } from "./Icons";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang, t, meta, user, selectedCampus, unreadChats, toast } = useApp();
  const [searchQ, setSearchQ] = useState("");

  const isAuthPage = pathname === "/auth" || pathname === "/onboarding";

  if (isAuthPage) {
    return (
      <div className="app-shell">
        {children}
        {toast && (
          <div className="toast-root" role="status" aria-live="polite">
            <div className="toast"><span className="toast-dot" aria-hidden="true" /><span>{toast}</span></div>
          </div>
        )}
      </div>
    );
  }

  const activeUniShort =
    selectedCampus === "all"
      ? t("allUniversities")
      : meta?.universities.find((u) => u.slug === selectedCampus)?.short_name || selectedCampus.toUpperCase();

  const isNav = (target: string) => {
    if (target === "/") return pathname === "/";
    if (target === "/profile") return pathname.startsWith("/profile") || pathname === "/support";
    if (target === "/catalog") return pathname.startsWith("/catalog") || (pathname.startsWith("/listings/") && pathname !== "/listings/new");
    return pathname.startsWith(target);
  };

  function handleGlobalSearch(e: React.FormEvent) {
    e.preventDefault();
    const qs = new URLSearchParams();
    if (searchQ.trim()) qs.set("q", searchQ.trim());
    if (selectedCampus && selectedCampus !== "all") qs.set("university", selectedCampus);
    router.push(`/catalog${qs.toString() ? `?${qs.toString()}` : ""}`);
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <header className="topbar">
        <div className="container topbar-inner">
          <Link href="/" className="brand-btn" aria-label="Campus Market Home">
            <svg className="brand-mark" aria-hidden="true"><use href="#i-campus-mark" /></svg>
            <span className="brand-copy">
              <span className="brand-name">Campus Market</span>
              <span className="brand-meta">{activeUniShort} · BISHKEK</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link href="/" className={`nav-link ${isNav("/") ? "is-active" : ""}`}>
              <Icon id="i-home" size={16} /> <span>{t("home")}</span>
            </Link>
            <Link href="/catalog" className={`nav-link ${isNav("/catalog") ? "is-active" : ""}`}>
              <Icon id="i-grid" size={16} /> <span>{t("catalog")}</span>
            </Link>
            <Link href="/chats" className={`nav-link ${isNav("/chats") ? "is-active" : ""}`}>
              <Icon id="i-chat" size={16} /> <span>{t("chats")}</span>
              {unreadChats > 0 && <span className="nav-badge">{unreadChats}</span>}
            </Link>
            <Link href="/favorites" className={`nav-link ${isNav("/favorites") ? "is-active" : ""}`}>
              <Icon id="i-heart" size={16} /> <span>{t("favorites")}</span>
            </Link>
            <Link href="/profile" className={`nav-link ${isNav("/profile") ? "is-active" : ""}`}>
              <Icon id="i-user" size={16} /> <span>{t("profile")}</span>
            </Link>
          </nav>

          <form className="topbar-search" onSubmit={handleGlobalSearch} role="search">
            <Icon id="i-search" size={16} className="search-ico" />
            <input
              type="search"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchPlaceholder")}
            />
          </form>

          <div className="topbar-actions">
            <Link href={user ? "/listings/new" : "/auth"} className="btn btn--emerald btn--sm desktop-only">
              <Icon id="i-plus" size={16} /> <span>{t("newItem")}</span>
            </Link>
            <div className="lang-switch" role="group" aria-label="Language">
              <button type="button" className={`lang-btn ${lang === "en" ? "is-active" : ""}`} onClick={() => setLang("en")}>EN</button>
              <button type="button" className={`lang-btn ${lang === "ru" ? "is-active" : ""}`} onClick={() => setLang("ru")}>RU</button>
            </div>
            {user ? (
              <Link href="/profile" className="avatar-pill desktop-only" aria-label={t("profile")}>
                {user.initials}
              </Link>
            ) : (
              <Link href="/auth" className="btn btn--primary btn--sm desktop-only">{t("signIn")}</Link>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="main-content">
        <div className="container">{children}</div>
      </main>

      <nav className="bottombar" aria-label="Mobile navigation">
        <div className="bottombar-grid">
          <Link href="/" className={`btab ${isNav("/") ? "is-active" : ""}`}>
            <Icon id="i-home" size={20} />
            <span className="btab-label">{t("home")}</span>
          </Link>
          <Link href="/catalog" className={`btab ${isNav("/catalog") ? "is-active" : ""}`}>
            <Icon id="i-grid" size={20} />
            <span className="btab-label">{t("catalog")}</span>
          </Link>
          <Link href={user ? "/listings/new" : "/auth"} className={`btab btab--post ${pathname === "/listings/new" ? "is-active" : ""}`}>
            <Icon id="i-plus" size={22} />
            <span className="btab-label">{t("sell")}</span>
          </Link>
          <Link href="/chats" className={`btab ${isNav("/chats") ? "is-active" : ""}`}>
            <Icon id="i-chat" size={20} />
            {unreadChats > 0 && <span className="btab-badge">{unreadChats}</span>}
            <span className="btab-label">{t("chats")}</span>
          </Link>
          <Link href="/profile" className={`btab ${isNav("/profile") || pathname === "/favorites" ? "is-active" : ""}`}>
            <Icon id="i-user" size={20} />
            <span className="btab-label">{t("profile")}</span>
          </Link>
        </div>
      </nav>

      {toast && (
        <div className="toast-root" role="status" aria-live="polite" aria-atomic="true">
          <div className="toast"><span className="toast-dot" aria-hidden="true" /><span>{toast}</span></div>
        </div>
      )}
    </div>
  );
}
