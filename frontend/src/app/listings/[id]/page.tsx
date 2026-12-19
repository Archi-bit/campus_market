"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";
import { fmtPrice } from "@/lib/i18n";
import type { Listing } from "@/lib/types";

export default function ListingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { lang, t, meta, user, showToast, refreshUnread } = useApp();
  const id = String(params.id || "");

  const [item, setItem] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!id) return;
    api
      .getListing(id)
      .then((data) => {
        setItem(data);
        setSaved(data.is_favorited);
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="empty-box"><p>{t("loading")}</p></div>;
  if (!item) return <div className="empty-box"><h3>Not found</h3><Link href="/catalog" className="btn btn--primary">{t("goCatalog")}</Link></div>;

  const isMine = user && item.seller.id === user.id;
  const gallery = item.images.length > 0 ? item.images.map((i) => i.url) : item.cover_image ? [item.cover_image] : [];
  const activePhoto = gallery[photoIdx % Math.max(gallery.length, 1)] || "";

  const catObj = meta?.categories.find((c) => c.slug === item.category_slug);
  const condObj = meta?.conditions.find((c) => c.id === item.condition);
  const langObj = meta?.book_languages.find((b) => b.id === item.language);
  const dealTagClass = item.deal_type === "swap" ? "tag--swap" : item.deal_type === "free" ? "tag--free" : "tag--sell";
  const dealLabel = item.deal_type === "swap" ? t("dealSwap") : item.deal_type === "free" ? t("dealFree") : t("dealSell");

  async function toggleFav() {
    if (!user) {
      showToast(t("guestNotice"));
      router.push("/auth");
      return;
    }
    const next = !saved;
    setSaved(next);
    try {
      if (next) {
        await api.addFavorite(item!.id);
        showToast(t("savedToast"));
      } else {
        await api.removeFavorite(item!.id);
        showToast(t("unsaveUndo"));
      }
    } catch {
      setSaved(!next);
    }
  }

  async function messageSeller() {
    if (!user) {
      showToast(t("guestNotice"));
      router.push("/auth");
      return;
    }
    try {
      const chat = await api.startChat({ listing_id: item!.id });
      await refreshUnread();
      router.push(`/chats?open=${chat.id}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    }
  }

  return (
    <>
      <div className="detail-topbar">
        <button type="button" className="btn btn--sm" onClick={() => router.back()}>
          <Icon id="i-back" size={16} /> <span>{t("back")}</span>
        </button>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className="mono" style={{ fontSize: "0.76rem", color: "var(--ink-muted)" }}>
            {item.university_short} · #{item.id.slice(0, 6).toUpperCase()}
          </span>
          <button type="button" className={`btn btn--sm ${saved ? "btn--danger" : ""}`} onClick={toggleFav} aria-pressed={saved}>
            <Icon id={saved ? "i-heart-fill" : "i-heart"} size={16} /> <span>{saved ? t("savedFav") : t("saveFav")}</span>
          </button>
        </div>
      </div>

      <div className="detail-grid">
        <div>
          <div className="gallery-stage">
            {activePhoto && <img src={activePhoto} alt={item.title} />}
            {gallery.length > 1 && (
              <>
                <button type="button" className="gallery-nav gallery-nav--prev" onClick={() => setPhotoIdx((p) => (p - 1 + gallery.length) % gallery.length)} aria-label="Previous photo">
                  <Icon id="i-back" size={18} />
                </button>
                <button type="button" className="gallery-nav gallery-nav--next" onClick={() => setPhotoIdx((p) => (p + 1) % gallery.length)} aria-label="Next photo">
                  <Icon id="i-chev-r" size={18} />
                </button>
              </>
            )}
          </div>

          {gallery.length > 1 && (
            <div className="gallery-thumbs">
              {gallery.map((src, idx) => (
                <button key={src} type="button" className={`thumb-btn ${idx === photoIdx ? "is-active" : ""}`} onClick={() => setPhotoIdx(idx)}>
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}

          <section className="section-block">
            <div className="section-head">
              <h2 className="section-title">{t("description")}</h2>
            </div>
            <p style={{ margin: 0, fontSize: "0.98rem", lineHeight: 1.65, color: "var(--ink-2)", maxWidth: "68ch" }}>
              {item.description}
            </p>
          </section>
        </div>

        <aside className="decision-card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
            <span className={`tag ${dealTagClass}`}>{dealLabel}</span>
            {item.status === "sold" ? (
              <span className="tag tag--sold">{t("sold")}</span>
            ) : (
              <span className="mono" style={{ fontSize: "0.74rem", color: "var(--signal-emerald-text)" }}>● {t("active")}</span>
            )}
          </div>

          <div className="detail-price">{fmtPrice(item.deal_type, item.price_kgs, lang)}</div>
          <h1 className="detail-title">{item.title}</h1>

          <div className="spec-table">
            <div className="spec-row">
              <span className="spec-key">{t("university")}</span>
              <span className="spec-val">{item.university_short} · {lang === "ru" ? item.university_name_ru : item.university_name_en}</span>
            </div>
            <div className="spec-row">
              <span className="spec-key">{t("category")}</span>
              <span className="spec-val">{catObj ? (lang === "ru" ? catObj.name_ru : catObj.name_en) : item.category_slug}</span>
            </div>
            <div className="spec-row">
              <span className="spec-key">{t("condition")}</span>
              <span className="spec-val">{condObj ? (lang === "ru" ? condObj.ru : condObj.en) : item.condition}</span>
            </div>
            {item.language && (
              <div className="spec-row">
                <span className="spec-key">{t("bookLanguage")}</span>
                <span className="spec-val">{langObj ? (lang === "ru" ? langObj.ru : langObj.en) : item.language}</span>
              </div>
            )}
            <div className="spec-row">
              <span className="spec-key">{t("pickupSpot")}</span>
              <span className="spec-val">{item.pickup_spot}</span>
            </div>
          </div>

          <div className="seller-card">
            <div className="seller-left">
              <span className="seller-avatar">{item.seller.initials}</span>
              <div>
                <div style={{ fontWeight: 600, color: "var(--ink)" }}>{item.seller.name}</div>
                <div style={{ marginTop: 2 }}>
                  {item.seller.is_verified_student ? (
                    <span className="tag tag--verified"><Icon id="i-shield" size={12} /> {t("verifiedStudent")}</span>
                  ) : (
                    <span className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-muted)" }}>{item.seller.university_short}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="seller-rating">
              <Icon id="i-star" size={15} />
              <span>{Number(item.seller.rating).toFixed(1)}</span>
              <span style={{ color: "var(--ink-muted)", fontWeight: 400 }}>({item.seller.reviews_count})</span>
            </div>
          </div>

          {isMine ? (
            <div style={{ display: "grid", gap: 8 }}>
              <Link href={`/listings/${item.id}/edit`} className="btn btn--primary btn--full">
                <Icon id="i-edit" size={16} /> {t("editListing")}
              </Link>
              <Link href="/profile/listings" className="btn btn--full">{t("myListings")}</Link>
            </div>
          ) : (
            <button type="button" className="btn btn--emerald btn--full" onClick={messageSeller}>
              <Icon id="i-chat" size={18} /> <span>{t("messageSeller")}</span>
            </button>
          )}
        </aside>
      </div>
    </>
  );
}
