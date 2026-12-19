"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CategoryMatrix } from "@/components/CategoryMatrix";
import { Icon } from "@/components/Icons";
import { ListingCard } from "@/components/ListingCard";
import { RequestCard } from "@/components/RequestCard";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";
import type { Listing, StudentRequest } from "@/lib/types";

function CatalogContent() {
  const searchParams = useSearchParams();
  const { lang, t, meta, user, selectedCampus, setSelectedCampus } = useApp();

  const [tab, setTab] = useState<"listings" | "requests">(
    searchParams.get("tab") === "requests" ? "requests" : "listings"
  );
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [university, setUniversity] = useState(searchParams.get("university") || selectedCampus || "aiu");
  const [dealType, setDealType] = useState("all");
  const [condition, setCondition] = useState("all");
  const [language, setLanguage] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [allCampusListings, setAllCampusListings] = useState<Listing[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [requests, setRequests] = useState<StudentRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileFiltersOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    api.getListings({ university, status: "active" }).then((r) => setAllCampusListings(r.results)).catch(() => {});
  }, [university]);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    Promise.all([
      api.getListings({
        q,
        category,
        university,
        deal_type: dealType,
        condition,
        language,
        min_price: minPrice,
        max_price: maxPrice,
        sort,
      }),
      api.getRequests({ q, category, university, deal_type: dealType === "free" ? "all" : dealType }),
    ])
      .then(([lRes, rRes]) => {
        if (!alive) return;
        setListings(lRes.results);
        setRequests(rRes.results);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [q, category, university, dealType, condition, language, minPrice, maxPrice, sort]);

  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: allCampusListings.length };
    allCampusListings.forEach((l) => {
      map[l.category_slug] = (map[l.category_slug] || 0) + 1;
    });
    return map;
  }, [allCampusListings]);

  function resetFilters() {
    setQ("");
    setCategory("all");
    setDealType("all");
    setCondition("all");
    setLanguage("all");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
  }

  function changeUniversity(slug: string) {
    setUniversity(slug);
    setSelectedCampus(slug);
  }

  const activeChips: { key: string; label: string; clear: () => void }[] = [];
  if (q.trim()) activeChips.push({ key: "q", label: `"${q.trim()}"`, clear: () => setQ("") });
  if (category !== "all") {
    const c = meta?.categories.find((x) => x.slug === category);
    activeChips.push({ key: "cat", label: c ? (lang === "ru" ? c.name_ru : c.name_en) : category, clear: () => setCategory("all") });
  }
  if (dealType !== "all") {
    activeChips.push({
      key: "deal",
      label: dealType === "sell" ? t("dealSell") : dealType === "swap" ? t("dealSwap") : t("dealFree"),
      clear: () => setDealType("all"),
    });
  }
  if (condition !== "all") {
    const cond = meta?.conditions.find((c) => c.id === condition);
    activeChips.push({ key: "cond", label: cond ? (lang === "ru" ? cond.ru : cond.en) : condition, clear: () => setCondition("all") });
  }
  if (language !== "all") {
    const bl = meta?.book_languages.find((b) => b.id === language);
    activeChips.push({ key: "lang", label: bl ? (lang === "ru" ? bl.ru : bl.en) : language, clear: () => setLanguage("all") });
  }
  if (minPrice || maxPrice) {
    activeChips.push({
      key: "price",
      label: `${minPrice || "0"}–${maxPrice || "∞"} KGS`,
      clear: () => { setMinPrice(""); setMaxPrice(""); },
    });
  }

  const filterFormContent = (
    <>
      <div className="field">
        <label className="field-label">{t("searchFilters")}</label>
        <input className="input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("searchPlaceholder")} />
      </div>

      <div className="field">
        <span className="field-label">{t("dealType")}</span>
        <div className="segmented segmented--2x2" role="group" aria-label={t("dealType")}>
          {(["all", "sell", "swap", "free"] as const).map((dt) => (
            <button
              key={dt}
              type="button"
              className={`seg-btn ${dealType === dt ? "is-active" : ""}`}
              onClick={() => setDealType(dt)}
            >
              {dt === "all" ? t("all") : dt === "sell" ? t("dealSell") : dt === "swap" ? t("dealSwap") : t("dealFree")}
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label className="field-label">{t("university")}</label>
        <select className="select" value={university} onChange={(e) => changeUniversity(e.target.value)}>
          <option value="all">{t("allUniversitiesLong")}</option>
          {(meta?.universities || []).map((u) => (
            <option key={u.slug} value={u.slug}>
              {u.short_name} — {lang === "ru" ? u.name_ru : u.name_en}
            </option>
          ))}
        </select>
      </div>

      {tab === "listings" && (
        <>
          <div className="field">
            <span className="field-label">{t("priceRange")}</span>
            <div className="price-pair">
              <input className="input" type="number" inputMode="numeric" min="0" placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
              <input className="input" type="number" inputMode="numeric" min="0" placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
            </div>
          </div>

          <div className="field">
            <label className="field-label">{t("condition")}</label>
            <select className="select" value={condition} onChange={(e) => setCondition(e.target.value)}>
              <option value="all">{t("anyCondition")}</option>
              {(meta?.conditions || []).map((c) => (
                <option key={c.id} value={c.id}>{lang === "ru" ? c.ru : c.en}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="field-label">{t("bookLanguage")}</label>
            <select className="select" value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="all">{t("anyLanguage")}</option>
              {(meta?.book_languages || []).map((b) => (
                <option key={b.id} value={b.id}>{lang === "ru" ? b.ru : b.en}</option>
              ))}
            </select>
          </div>
        </>
      )}
    </>
  );

  return (
    <>
      <div className="catalog-head">
        <h1 className="page-h1">{t("browseListings")}</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <div className="segmented" role="tablist">
            <button type="button" className={`seg-btn ${tab === "listings" ? "is-active" : ""}`} onClick={() => setTab("listings")} role="tab" aria-selected={tab === "listings"}>
              {t("tabListings")} ({listings.length})
            </button>
            <button type="button" className={`seg-btn ${tab === "requests" ? "is-active" : ""}`} onClick={() => setTab("requests")} role="tab" aria-selected={tab === "requests"}>
              {t("tabRequests")} ({requests.length})
            </button>
          </div>

          {tab === "listings" ? (
            <select className="select" style={{ width: "auto", minHeight: 42 }} value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
              <option value="newest">{t("sortNewest")}</option>
              <option value="price_asc">{t("sortLow")}</option>
              <option value="price_desc">{t("sortHigh")}</option>
            </select>
          ) : (
            <Link href={user ? "/listings/new?mode=request" : "/auth"} className="btn btn--emerald btn--sm">
              <Icon id="i-plus" size={16} /> {t("postRequestBtn")}
            </Link>
          )}
        </div>
      </div>

      <CategoryMatrix
        categories={meta?.categories || []}
        counts={catCounts}
        includeAll
        activeSlug={category}
        onSelect={setCategory}
      />

      <div className="campus-rail" role="group" aria-label={t("university")}>
        <button type="button" className={`campus-pill ${university === "all" ? "is-active" : ""}`} onClick={() => changeUniversity("all")}>
          {t("allUniversities")}
        </button>
        {(meta?.universities || []).map((u) => (
          <button key={u.slug} type="button" className={`campus-pill ${university === u.slug ? "is-active" : ""}`} onClick={() => changeUniversity(u.slug)}>
            {u.short_name}
          </button>
        ))}
      </div>

      <div className="catalog-worktop">
        <aside className="filter-panel" aria-label={t("filters")}>
          <div className="filter-panel-head">
            <h2 className="filter-panel-title">{t("filters")}</h2>
            <button type="button" className="link-btn" onClick={resetFilters}>{t("reset")}</button>
          </div>
          {filterFormContent}
        </aside>

        <div>
          <div className="mobile-filter-bar">
            <button type="button" className="btn btn--sm" onClick={() => setMobileFiltersOpen(true)}>
              <Icon id="i-sliders" size={16} />
              <span>{t("filters")}{activeChips.length ? ` (${activeChips.length})` : ""}</span>
            </button>
            <span className="mono" style={{ fontSize: "0.78rem", color: "var(--ink-muted)" }}>
              {tab === "listings" ? listings.length : requests.length} {t("itemsCount")}
            </span>
          </div>

          {activeChips.length > 0 && (
            <div className="active-chips">
              {activeChips.map((chip) => (
                <button key={chip.key} type="button" className="filter-chip" onClick={chip.clear}>
                  {chip.label} <Icon id="i-x" size={13} />
                </button>
              ))}
              <button type="button" className="link-btn" onClick={resetFilters}>{t("reset")}</button>
            </div>
          )}

          {loading ? (
            <div className="empty-box"><p>{t("loading")}</p></div>
          ) : tab === "listings" ? (
            listings.length > 0 ? (
              <div className="listings-grid">
                {listings.map((item) => (
                  <ListingCard key={item.id} listing={item} />
                ))}
              </div>
            ) : (
              <div className="empty-box">
                <h3>{t("noResults")}</h3>
                <button type="button" className="btn btn--primary" onClick={resetFilters}>{t("clearAndShowAll")}</button>
              </div>
            )
          ) : requests.length > 0 ? (
            <div className="requests-grid">
              {requests.map((req) => (
                <RequestCard key={req.id} req={req} />
              ))}
            </div>
          ) : (
            <div className="empty-box">
              <h3>{t("noResults")}</h3>
              <button type="button" className="btn btn--primary" onClick={resetFilters}>{t("clearAndShowAll")}</button>
            </div>
          )}
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="modal-backdrop" onClick={() => setMobileFiltersOpen(false)} role="dialog" aria-modal="true" aria-label={t("filters")}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2 className="modal-title">{t("filters")}</h2>
              <button type="button" className="icon-btn" onClick={() => setMobileFiltersOpen(false)} aria-label={t("cancel")}>
                <Icon id="i-x" size={18} />
              </button>
            </div>
            {filterFormContent}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, paddingTop: 8 }}>
              <button type="button" className="btn" onClick={resetFilters}>{t("reset")}</button>
              <button type="button" className="btn btn--primary" onClick={() => setMobileFiltersOpen(false)}>{t("applyFilters")}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="empty-box"><p>Loading…</p></div>}>
      <CatalogContent />
    </Suspense>
  );
}
