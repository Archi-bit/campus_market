"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CategoryMatrix } from "@/components/CategoryMatrix";
import { Icon } from "@/components/Icons";
import { ListingCard } from "@/components/ListingCard";
import { RequestCard } from "@/components/RequestCard";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";
import type { Listing, StudentRequest } from "@/lib/types";

export default function HomePage() {
  const router = useRouter();
  const { t, meta, user, selectedCampus, setSelectedCampus } = useApp();
  const [allListings, setAllListings] = useState<Listing[]>([]);
  const [allRequests, setAllRequests] = useState<StudentRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQ, setSearchQ] = useState("");

  useEffect(() => {
    let alive = true;
    Promise.all([api.getListings({ status: "active" }), api.getRequests()])
      .then(([lRes, rRes]) => {
        if (!alive) return;
        setAllListings(lRes.results);
        setAllRequests(rRes.results);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const campusListings = useMemo(
    () =>
      selectedCampus === "all"
        ? allListings
        : allListings.filter((l) => l.university_slug === selectedCampus),
    [allListings, selectedCampus]
  );

  const campusRequests = useMemo(
    () =>
      selectedCampus === "all"
        ? allRequests
        : allRequests.filter((r) => r.university_slug === selectedCampus),
    [allRequests, selectedCampus]
  );

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: campusListings.length };
    campusListings.forEach((l) => {
      map[l.category_slug] = (map[l.category_slug] || 0) + 1;
    });
    return map;
  }, [campusListings]);

  const scopeName =
    selectedCampus === "all"
      ? t("allUniversitiesLong")
      : meta?.universities.find((u) => u.slug === selectedCampus)?.short_name || selectedCampus.toUpperCase();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const qs = new URLSearchParams();
    if (searchQ.trim()) qs.set("q", searchQ.trim());
    if (selectedCampus !== "all") qs.set("university", selectedCampus);
    router.push(`/catalog${qs.toString() ? `?${qs.toString()}` : ""}`);
  }

  return (
    <>
      {!user && (
        <div className="guest-banner">
          <span>{t("guestNotice")}</span>
          <Link href="/auth" className="btn btn--primary btn--sm">{t("signIn")}</Link>
        </div>
      )}

      <section className="home-masthead">
        <div>
          <div className="masthead-kicker">{t("homeKicker")}</div>
          <h1 className="masthead-title">{t("homeHeadline")}</h1>
          <form className="hero-search-form" onSubmit={handleSearch} role="search">
            <div className="hero-search-wrap">
              <Icon id="i-search" size={18} />
              <input
                className="hero-search-input"
                type="search"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder={t("searchPlaceholder")}
                aria-label={t("searchPlaceholder")}
              />
            </div>
            <button type="submit" className="btn btn--primary">{t("searchBtn")}</button>
          </form>
        </div>

        <div className="campus-ledger" aria-label="Marketplace overview">
          <div className="ledger-cell ledger-cell--ink">
            <span className="ledger-val">{allListings.length}</span>
            <span className="ledger-label">{t("statListings")}</span>
          </div>
          <div className="ledger-cell">
            <span className="ledger-val">{allRequests.length}</span>
            <span className="ledger-label">{t("statRequests")}</span>
          </div>
          <div className="ledger-cell">
            <span className="ledger-val">{meta?.universities.length || 5}</span>
            <span className="ledger-label">{t("statCampuses")}</span>
          </div>
          <div className="ledger-cell">
            <span className="ledger-val">0%</span>
            <span className="ledger-label">{t("statFee")}</span>
          </div>
        </div>
      </section>

      <div className="campus-rail" role="group" aria-label={t("university")}>
        <button
          type="button"
          className={`campus-pill ${selectedCampus === "all" ? "is-active" : ""}`}
          onClick={() => setSelectedCampus("all")}
        >
          <span>{t("allUniversities")}</span>
          <span className="campus-pill-count">{allListings.length}</span>
        </button>
        {(meta?.universities || []).map((u) => {
          const cnt = allListings.filter((l) => l.university_slug === u.slug).length;
          return (
            <button
              key={u.slug}
              type="button"
              className={`campus-pill ${selectedCampus === u.slug ? "is-active" : ""}`}
              onClick={() => setSelectedCampus(u.slug)}
            >
              <span>{u.short_name}</span>
              <span className="campus-pill-count">{cnt}</span>
            </button>
          );
        })}
      </div>

      <section className="section-block">
        <div className="section-head">
          <div className="section-title-group">
            <span className="section-kicker">{t("categoriesKicker")}</span>
            <h2 className="section-title">{t("categories")}</h2>
          </div>
          <Link href={`/catalog?university=${selectedCampus}`} className="link-btn">{t("seeAll")}</Link>
        </div>
        <CategoryMatrix
          categories={meta?.categories || []}
          counts={categoryCounts}
          onSelect={(slug) => router.push(`/catalog?university=${selectedCampus}&category=${slug}`)}
        />
      </section>

      <section className="section-block">
        <div className="section-head">
          <div className="section-title-group">
            <span className="section-kicker">{t("freshKicker")}</span>
            <h2 className="section-title">{t("freshAt")} {scopeName}</h2>
          </div>
          <Link href={`/catalog?university=${selectedCampus}&tab=listings`} className="link-btn">
            {t("seeAll")} ({campusListings.length})
          </Link>
        </div>
        {loading ? (
          <div className="empty-box"><p>{t("loading")}</p></div>
        ) : (
          <div className="listings-grid listings-grid--4">
            {campusListings.slice(0, 8).map((item) => (
              <ListingCard key={item.id} listing={item} />
            ))}
          </div>
        )}
      </section>

      <section className="section-block">
        <div className="section-head">
          <div className="section-title-group">
            <span className="section-kicker">{t("requestsKicker")}</span>
            <h2 className="section-title">{t("requestsAt")} {scopeName}</h2>
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Link href={user ? "/listings/new?mode=request" : "/auth"} className="btn btn--sm">
              <Icon id="i-plus" size={15} /> {t("postRequestBtn")}
            </Link>
            <Link href={`/catalog?university=${selectedCampus}&tab=requests`} className="link-btn">
              {t("seeAll")}
            </Link>
          </div>
        </div>
        <div className="requests-grid requests-grid--3">
          {campusRequests.slice(0, 3).map((req) => (
            <RequestCard key={req.id} req={req} />
          ))}
        </div>
      </section>
    </>
  );
}
