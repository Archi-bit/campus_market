"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ListingCard } from "@/components/ListingCard";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";
import type { Listing } from "@/lib/types";

export default function FavoritesPage() {
  const router = useRouter();
  const { t, user, authLoading } = useApp();
  const [items, setItems] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/auth");
      return;
    }
    if (!user) return;
    api
      .getFavorites()
      .then((res) => setItems(res.results))
      .finally(() => setLoading(false));
  }, [user, authLoading, router]);

  return (
    <>
      <div className="catalog-head">
        <div>
          <h1 className="page-h1">{t("favorites")}</h1>
          <div className="mono" style={{ fontSize: "0.78rem", color: "var(--ink-muted)", marginTop: 4 }}>
            {items.length} {t("savedCount")}
          </div>
        </div>
        <Link href="/catalog" className="btn btn--sm">{t("goCatalog")}</Link>
      </div>

      {loading ? (
        <div className="empty-box"><p>{t("loading")}</p></div>
      ) : items.length > 0 ? (
        <div className="listings-grid">
          {items.map((item) => (
            <ListingCard
              key={item.id}
              listing={item}
              onFavoriteChanged={(id, isFav) => {
                if (!isFav) setItems((prev) => prev.filter((x) => x.id !== id));
              }}
            />
          ))}
        </div>
      ) : (
        <div className="empty-box">
          <h3>{t("emptyFavTitle")}</h3>
          <p>{t("emptyFavSub")}</p>
          <Link href="/catalog" className="btn btn--primary">{t("goCatalog")}</Link>
        </div>
      )}
    </>
  );
}
