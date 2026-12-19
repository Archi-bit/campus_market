"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";
import type { PendingReview } from "@/lib/types";

export default function ProfilePage() {
  const router = useRouter();
  const { lang, t, user, logout, refreshMe, showToast } = useApp();
  const [pendingReviews, setPendingReviews] = useState<PendingReview[]>([]);
  const [reviewTarget, setReviewTarget] = useState<PendingReview | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    refreshMe();
    api.getPendingReviews().then(setPendingReviews).catch(() => {});
  }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function handleSubmitReview() {
    if (!reviewTarget) return;
    setBusy(true);
    try {
      await api.submitReview(reviewTarget.listing_id, rating, comment.trim());
      setPendingReviews((prev) => prev.filter((r) => r.listing_id !== reviewTarget.listing_id));
      setReviewTarget(null);
      setComment("");
      showToast(t("reviewSubmitted"));
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    } finally {
      setBusy(false);
    }
  }

  const uniShort = user?.university_detail?.short_name || "AIU";
  const uniFull = user?.university_detail
    ? lang === "ru"
      ? user.university_detail.name_ru
      : user.university_detail.name_en
    : "Bishkek";

  return (
    <>
      <div className="profile-grid">
        <section className="panel-card">
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span className="seller-avatar" style={{ width: 58, height: 58, fontSize: "1.05rem" }}>
              {user ? user.initials : "GS"}
            </span>
            <div>
              <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "1.12rem", color: "var(--ink)" }}>
                {user ? user.name : "Guest Student"}
              </h1>
              <div className="mono" style={{ fontSize: "0.78rem", color: "var(--ink-muted)", marginTop: 3 }}>
                {uniShort} · {uniFull}
              </div>
              {user?.is_verified_student && (
                <div style={{ marginTop: 6 }}>
                  <span className="tag tag--verified"><Icon id="i-shield" size={12} /> {t("verifiedStudent")}</span>
                </div>
              )}
            </div>
          </div>

          <div className="profile-stats">
            <div className="stat-box">
              <div className="stat-num">{user?.stats.active_listings ?? 0}</div>
              <div className="stat-lbl">{t("listingsStat")}</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">{user?.stats.favorites ?? 0}</div>
              <div className="stat-lbl">{t("favoritesStat")}</div>
            </div>
            <div className="stat-box">
              <div className="stat-num">{user?.stats.sold_listings ?? 0}</div>
              <div className="stat-lbl">{t("soldStat")}</div>
            </div>
          </div>

          {user ? (
            <button type="button" className="btn btn--danger btn--full" onClick={() => { logout(); router.push("/auth"); }}>
              {t("signOut")}
            </button>
          ) : (
            <Link href="/auth" className="btn btn--primary btn--full">{t("signIn")}</Link>
          )}
        </section>

        <section className="panel-card">
          <div className="menu-list">
            <Link href={user ? "/profile/listings" : "/auth"} className="menu-row">
              <span className="menu-row-left"><Icon id="i-box" size={18} /> <span>{t("myListings")}</span></span>
              <Icon id="i-chev-r" size={18} />
            </Link>
            <Link href={user ? "/favorites" : "/auth"} className="menu-row">
              <span className="menu-row-left"><Icon id="i-heart" size={18} /> <span>{t("myFavorites")} ({user?.stats.favorites ?? 0})</span></span>
              <Icon id="i-chev-r" size={18} />
            </Link>
            <Link href={user ? "/profile/settings" : "/auth"} className="menu-row">
              <span className="menu-row-left"><Icon id="i-settings" size={18} /> <span>{t("settings")}</span></span>
              <Icon id="i-chev-r" size={18} />
            </Link>
            <Link href="/support" className="menu-row">
              <span className="menu-row-left"><Icon id="i-help" size={18} /> <span>{t("helpSupport")}</span></span>
              <Icon id="i-chev-r" size={18} />
            </Link>
          </div>

          {pendingReviews.map((pr) => (
            <div
              key={pr.listing_id}
              style={{
                padding: 14,
                borderRadius: 12,
                border: "1px solid var(--signal-emerald)",
                background: "var(--signal-emerald-soft)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <div>
                <div style={{ fontWeight: 600, color: "var(--signal-emerald-soft-ink)" }}>{t("reviewTitle")}</div>
                <div style={{ fontSize: "0.84rem", color: "var(--signal-emerald-soft-ink)" }}>
                  {pr.listing_title} · {pr.seller_name}
                </div>
              </div>
              <button type="button" className="btn btn--emerald btn--sm" onClick={() => { setReviewTarget(pr); setRating(5); }}>
                <Icon id="i-star" size={15} /> {t("submitReview")}
              </button>
            </div>
          ))}
        </section>
      </div>

      {reviewTarget && (
        <div className="modal-backdrop" onClick={() => setReviewTarget(null)} role="dialog" aria-modal="true" aria-label={t("reviewTitle")}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2 className="modal-title">{t("reviewTitle")}</h2>
              <button type="button" className="icon-btn" onClick={() => setReviewTarget(null)} aria-label={t("cancel")}>
                <Icon id="i-x" size={18} />
              </button>
            </div>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--ink-2)" }}>
              {t("reviewAsk")} <strong>{reviewTarget.seller_name}</strong>?
            </p>
            <div className="star-row" role="radiogroup" aria-label="Rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" className={`star-btn ${n <= rating ? "is-lit" : ""}`} onClick={() => setRating(n)} aria-label={`${n} stars`}>
                  <Icon id="i-star" size={22} />
                </button>
              ))}
            </div>
            <textarea className="textarea" value={comment} onChange={(e) => setComment(e.target.value)} placeholder={t("reviewCommentPlaceholder")} />
            <button type="button" className="btn btn--emerald btn--full" onClick={handleSubmitReview} disabled={busy}>
              {t("submitReview")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
