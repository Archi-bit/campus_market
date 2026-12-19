"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Icon } from "@/components/Icons";
import { useApp } from "@/context/AppContext";
import { api } from "@/lib/api";

interface SelectedUpload {
  file: File;
  preview: string;
}

export default function EditListingPage() {
  const params = useParams();
  const router = useRouter();
  const { lang, t, meta, showToast } = useApp();
  const id = String(params.id || "");

  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [dealType, setDealType] = useState<"sell" | "swap" | "free">("sell");
  const [category, setCategory] = useState("textbooks");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("good");
  const [university, setUniversity] = useState("aiu");
  const [pickupSpot, setPickupSpot] = useState("");
  const [description, setDescription] = useState("");
  const [existingPhotos, setExistingPhotos] = useState<string[]>([]);
  const [uploads, setUploads] = useState<SelectedUpload[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api
      .getListing(id)
      .then((item) => {
        setTitle(item.title);
        setDealType(item.deal_type);
        setCategory(item.category_slug);
        setPrice(item.price_kgs ? String(item.price_kgs) : "");
        setCondition(item.condition);
        setUniversity(item.university_slug);
        setPickupSpot(item.pickup_spot);
        setDescription(item.description);
        setExistingPhotos(item.images.map((i) => i.url));
      })
      .finally(() => setLoading(false));
  }, [id]);

  function addFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    const incoming = Array.from(fileList)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, Math.max(0, 6 - uploads.length))
      .map((file) => ({ file, preview: URL.createObjectURL(file) }));
    if (incoming.length > 0) {
      setUploads((prev) => [...prev, ...incoming].slice(0, 6));
    }
  }

  function removeUpload(idx: number) {
    setUploads((prev) => {
      const target = prev[idx];
      if (target) URL.revokeObjectURL(target.preview);
      return prev.filter((_, i) => i !== idx);
    });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("title", title.trim());
      fd.append("deal_type", dealType);
      fd.append("category_slug", category);
      if (dealType === "sell") fd.append("price_kgs", String(Number(price)));
      fd.append("condition", condition);
      fd.append("university_slug", university);
      fd.append("pickup_spot", pickupSpot.trim());
      fd.append("description", description.trim());
      uploads.forEach((u) => fd.append("uploaded_images", u.file));
      await api.updateListing(id, fd);
      showToast(t("saveChanges"));
      router.push(`/listings/${id}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <div className="empty-box"><p>{t("loading")}</p></div>;

  return (
    <div className="create-wrap">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <h1 className="page-h1">{t("editListingTitle")}</h1>
        <button type="button" className="btn btn--sm" onClick={() => router.back()}>
          <Icon id="i-x" size={16} /> {t("cancel")}
        </button>
      </div>

      <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="field">
          <span className="field-label">{t("photos")}</span>
          <label className="upload-dropzone">
            <Icon id="i-camera" size={24} />
            <span className="upload-dropzone-title">
              {lang === "ru" ? "Загрузить новые фото товара (заменят текущие)" : "Upload new product photos (replaces current)"}
            </span>
            <span className="upload-dropzone-sub">
              {lang === "ru" ? "До 6 фотографий с устройства" : "Up to 6 photos from device"}
            </span>
            <input type="file" accept="image/*" multiple style={{ display: "none" }} onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
          </label>
          {uploads.length > 0 ? (
            <div className="uploaded-previews">
              {uploads.map((u, idx) => (
                <div key={u.preview} className="uploaded-thumb">
                  <img src={u.preview} alt="" />
                  <button type="button" className="uploaded-remove" onClick={() => removeUpload(idx)} aria-label="Remove">
                    <Icon id="i-x" size={13} />
                  </button>
                </div>
              ))}
            </div>
          ) : existingPhotos.length > 0 ? (
            <div className="uploaded-previews">
              {existingPhotos.map((url) => (
                <div key={url} className="uploaded-thumb"><img src={url} alt="" /></div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="field">
          <span className="field-label">{t("dealType")}</span>
          <div className="segmented segmented--full">
            {(["sell", "swap", "free"] as const).map((dt) => (
              <button key={dt} type="button" className={`seg-btn ${dealType === dt ? "is-active" : ""}`} onClick={() => setDealType(dt)}>
                {dt === "sell" ? t("dealSell") : dt === "swap" ? t("dealSwap") : t("dealFree")}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label className="field-label">{t("title")} *</label>
          <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label className="field-label">{t("category")}</label>
            <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {(meta?.categories || []).map((c) => (
                <option key={c.slug} value={c.slug}>{lang === "ru" ? c.name_ru : c.name_en}</option>
              ))}
            </select>
          </div>
          {dealType === "sell" && (
            <div className="field">
              <label className="field-label">{t("priceKgs")} *</label>
              <input className="input" type="number" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </div>
          )}
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label className="field-label">{t("condition")}</label>
            <select className="select" value={condition} onChange={(e) => setCondition(e.target.value)}>
              {(meta?.conditions || []).map((c) => (
                <option key={c.id} value={c.id}>{lang === "ru" ? c.ru : c.en}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label className="field-label">{t("university")}</label>
            <select className="select" value={university} onChange={(e) => setUniversity(e.target.value)}>
              {(meta?.universities || []).map((u) => (
                <option key={u.slug} value={u.slug}>{u.short_name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label className="field-label">{t("pickupSpot")}</label>
          <input className="input" value={pickupSpot} onChange={(e) => setPickupSpot(e.target.value)} />
        </div>

        <div className="field">
          <label className="field-label">{t("description")}</label>
          <textarea className="textarea" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>

        <button type="submit" className="btn btn--emerald btn--full" disabled={busy}>
          <Icon id="i-check" size={18} /> {t("saveChanges")}
        </button>
      </form>
    </div>
  );
}
