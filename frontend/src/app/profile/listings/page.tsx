"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { ListingCard } from "@/components/ListingCard";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";
import type { Listing, PublicUser } from "@/lib/types";

export default function MyListingsPage() {
  const router = useRouter();
  const { t, user, authLoading, showToast } = useApp();
  const [statusTab, setStatusTab] = useState<"active" | "sold" | "archived">("active");
  const [items, setItems] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  const [soldTarget, setSoldTarget] = useState<Listing | null>(null);
  const [buyers, setBuyers] = useState<PublicUser[]>([]);
  const [pickedBuyer, setPickedBuyer] = useState<string>("outside");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/auth");
      return;
    }
    if (!user) return;
    setLoading(true);
    api
      .getMyListings(statusTab)
      .then((res) => setItems(res.results))
      .finally(() => setLoading(false));
  }, [user, authLoading, statusTab, router]);

  async function openSoldModal(item: Listing) {
    setSoldTarget(item);
    setPickedBuyer("outside");
    try {
      const b = await api.getListingBuyers(item.id);
      setBuyers(b);
      if (b.length > 0) setPickedBuyer(b[0].id);
    } catch {
      setBuyers([]);
    }
  }

  async function confirmSold() {
    if (!soldTarget) return;
    setBusy(true);
    try {
      await api.updateListingStatus(soldTarget.id, "sold", pickedBuyer === "outside" ? null : pickedBuyer);
      setItems((prev) => prev.filter((x) => x.id !== soldTarget.id));
      setSoldTarget(null);
      showToast(t("sold"));
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="catalog-head">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Link href="/profile" className="btn btn--sm"><Icon id="i-back" size={16} /> {t("back")}</Link>
          <h1 className="page-h1">{t("myListings")}</h1>
        </div>
        <Link href="/listings/new" className="btn btn--emerald btn--sm">
          <Icon id="i-plus" size={16} /> {t("newItem")}
        </Link>
      </div>

      <div className="segmented" style={{ marginBottom: 20 }}>
        {(["active", "sold", "archived"] as const).map((st) => (
          <button key={st} type="button" className={`seg-btn ${statusTab === st ? "is-active" : ""}`} onClick={() => setStatusTab(st)}>
            {t(st)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="empty-box"><p>{t("loading")}</p></div>
      ) : items.length > 0 ? (
        <div className="listings-grid">
          {items.map((item) => (
            <div key={item.id} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <ListingCard listing={item} />
              <div style={{ display: "flex", gap: 8 }}>
                <Link href={`/listings/${item.id}/edit`} className="btn btn--sm btn--full">{t("edit")}</Link>
                {item.status === "active" && (
                  <button type="button" className="btn btn--primary btn--sm btn--full" onClick={() => openSoldModal(item)}>
                    {t("markSold")}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-box"><p>{t("noResults")}</p></div>
      )}

      {soldTarget && (
        <div className="modal-backdrop" onClick={() => setSoldTarget(null)} role="dialog" aria-modal="true" aria-label={t("markSoldTitle")}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h2 className="modal-title">{t("markSoldTitle")}</h2>
              <button type="button" className="icon-btn" onClick={() => setSoldTarget(null)} aria-label={t("cancel")}>
                <Icon id="i-x" size={18} />
              </button>
            </div>
            <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--ink-muted)" }}>{t("selectBuyer")}</p>
            <div className="uni-list">
              {buyers.map((b) => (
                <button key={b.id} type="button" className={`uni-row ${pickedBuyer === b.id ? "is-selected" : ""}`} onClick={() => setPickedBuyer(b.id)}>
                  <span>{b.name} ({b.university_short || "Bishkek"})</span>
                  {pickedBuyer === b.id && <Icon id="i-check" size={16} />}
                </button>
              ))}
              <button type="button" className={`uni-row ${pickedBuyer === "outside" ? "is-selected" : ""}`} onClick={() => setPickedBuyer("outside")}>
                <span>{t("soldOutside")}</span>
                {pickedBuyer === "outside" && <Icon id="i-check" size={16} />}
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <button type="button" className="btn" onClick={() => setSoldTarget(null)}>{t("cancel")}</button>
              <button type="button" className="btn btn--emerald" onClick={confirmSold} disabled={busy}>{t("confirmSold")}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
