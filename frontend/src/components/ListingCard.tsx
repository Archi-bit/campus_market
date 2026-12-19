"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";
import { fmtPrice } from "@/lib/i18n";
import type { Listing } from "@/lib/types";
import { Icon } from "./Icons";

export function ListingCard({
  listing,
  onFavoriteChanged,
}: {
  listing: Listing;
  onFavoriteChanged?: (id: string, isFav: boolean) => void;
}) {
  const router = useRouter();
  const { lang, t, meta, user, showToast } = useApp();
  const [saved, setSaved] = useState(listing.is_favorited);
  const [busy, setBusy] = useState(false);

  const condObj = meta?.conditions.find((c) => c.id === listing.condition);
  const condText = condObj ? (lang === "ru" ? condObj.ru : condObj.en) : listing.condition;
  const dealTagClass = listing.deal_type === "swap" ? "tag--swap" : listing.deal_type === "free" ? "tag--free" : "tag--sell";
  const dealLabel = listing.deal_type === "swap" ? t("dealSwap") : listing.deal_type === "free" ? t("dealFree") : t("dealSell");
  const priceClass = listing.deal_type === "swap" ? "item-price--swap" : listing.deal_type === "free" ? "item-price--free" : "";

  async function toggleFav() {
    if (!user) {
      showToast(t("guestNotice"));
      router.push("/auth");
      return;
    }
    if (busy) return;
    setBusy(true);
    const next = !saved;
    setSaved(next);
    try {
      if (next) {
        await api.addFavorite(listing.id);
        showToast(t("savedToast"));
      } else {
        await api.removeFavorite(listing.id);
        showToast(t("unsaveUndo"));
      }
      onFavoriteChanged?.(listing.id, next);
    } catch {
      setSaved(!next);
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="item-card">
      <div className="item-media">
        <Link href={`/listings/${listing.id}`} className="item-media-btn" aria-label={listing.title}>
          {listing.cover_image ? (
            <img src={listing.cover_image} alt={listing.title} loading="lazy" />
          ) : (
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon id="i-camera" size={28} />
            </div>
          )}
        </Link>
        <div className="item-deal-badge">
          <span className={`tag ${dealTagClass}`}>{dealLabel}</span>
        </div>
        <button
          type="button"
          className={`fav-fab ${saved ? "is-saved" : ""}`}
          onClick={toggleFav}
          aria-label={saved ? t("savedFav") : t("saveFav")}
          aria-pressed={saved}
        >
          <Icon id={saved ? "i-heart-fill" : "i-heart"} size={18} />
        </button>
      </div>

      <div className="item-body">
        <div className="item-kicker">
          <span className="item-uni-chip">{listing.university_short}</span>
          <span>{condText}</span>
        </div>
        <Link href={`/listings/${listing.id}`} className="item-title-btn">
          {listing.title}
        </Link>
        <div className="item-foot">
          <span className={`item-price ${priceClass}`}>{fmtPrice(listing.deal_type, listing.price_kgs, lang)}</span>
          <span className="item-seller">
            {listing.seller.is_verified_student && <Icon id="i-shield" size={14} className="verified-dot" />}
            <span className="item-seller-name">{listing.seller.name}</span>
          </span>
        </div>
      </div>
    </article>
  );
}
