"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { SupportStrip } from "@/components/SupportStrip";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";

export default function OnboardingPage() {
  const router = useRouter();
  const { lang, t, meta, refreshMe, setSelectedCampus, showToast } = useApp();
  const [search, setSearch] = useState("");
  const [picked, setPicked] = useState("aiu");
  const [busy, setBusy] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (meta?.universities || []).filter(
      (u) => !q || `${u.short_name} ${u.name_en} ${u.name_ru}`.toLowerCase().includes(q)
    );
  }, [meta, search]);

  async function handleFinish() {
    setBusy(true);
    try {
      await api.completeOnboarding(picked);
      setSelectedCampus(picked);
      await refreshMe();
      router.push("/");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-topbar" style={{ maxWidth: 640 }}>
        <Link href="/auth" className="btn btn--ghost btn--sm">
          <Icon id="i-back" size={16} /> {t("back")}
        </Link>
        <span className="tag tag--wanted">{t("requiredStep")}</span>
      </div>

      <main id="main-content" className="onboard-card">
        <div>
          <h1 className="page-h1">{t("selectUniTitle")}</h1>
          <p className="auth-form-sub" style={{ marginTop: 6 }}>{t("selectUniSub")}</p>
        </div>

        <input
          className="input"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("searchUni")}
          aria-label={t("searchUni")}
        />

        <div className="uni-list" role="radiogroup" aria-label={t("university")}>
          {filtered.map((u) => {
            const sel = picked === u.slug;
            return (
              <button
                key={u.slug}
                type="button"
                className={`uni-row ${sel ? "is-selected" : ""}`}
                onClick={() => setPicked(u.slug)}
                role="radio"
                aria-checked={sel}
              >
                <span className="uni-row-left">
                  <span className="uni-code">{u.short_name}</span>
                  <span>
                    <div className="uni-row-name">{lang === "ru" ? u.name_ru : u.name_en}</div>
                    <div className="uni-row-sub">{lang === "ru" ? u.city_ru : u.city_en}</div>
                  </span>
                </span>
                {sel && <Icon id="i-check" size={18} />}
              </button>
            );
          })}
        </div>

        <button type="button" className="btn btn--emerald btn--full" onClick={handleFinish} disabled={busy}>
          <span>{t("continueToMarket")}</span> <Icon id="i-chev-r" size={18} />
        </button>

        <SupportStrip />
      </main>
    </div>
  );
}
