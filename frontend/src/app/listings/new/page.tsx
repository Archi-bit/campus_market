"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Icon } from "@/components/Icons";
import { useApp } from "@/context/AppContext";
import { api, getApiOrigin } from "@/lib/api";

const SAMPLE_PHOTOS = [
  { id: "calculus-textbook.jpg", labelEn: "Textbook", labelRu: "Учебник" },
  { id: "dorm-desk-lamp.jpg", labelEn: "Desk lamp", labelRu: "Лампа" },
  { id: "campus-hoodie.jpg", labelEn: "Hoodie", labelRu: "Худи" },
  { id: "student-laptop.jpg", labelEn: "Laptop", labelRu: "Ноутбук" },
  { id: "physics-notes.jpg", labelEn: "Notes", labelRu: "Конспекты" },
  { id: "wireless-earbuds.jpg", labelEn: "Earbuds", labelRu: "Наушники" },
];

interface SelectedUpload {
  file: File;
  preview: string;
}

function CreateContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { lang, t, meta, user, authLoading, selectedCampus, showToast } = useApp();

  const [mode, setMode] = useState<"listing" | "request">(
    searchParams.get("mode") === "request" ? "request" : "listing"
  );
  const [dealType, setDealType] = useState<"sell" | "swap" | "free">("sell");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("textbooks");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("good");
  const [bookLang, setBookLang] = useState("en");
  const [university, setUniversity] = useState(
    selectedCampus !== "all" ? selectedCampus : user?.university_slug || "aiu"
  );
  const [pickupSpot, setPickupSpot] = useState("AIU Main Building Lobby");
  const [description, setDescription] = useState("");
  const [samplePhoto, setSamplePhoto] = useState("calculus-textbook.jpg");
  const [uploads, setUploads] = useState<SelectedUpload[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/auth");
    }
  }, [authLoading, user, router]);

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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!title.trim()) errs.title = t("titleRequired");
    if (mode === "listing" && dealType === "sell" && (!price || Number(price) <= 0)) {
      errs.price = t("priceRequired");
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setBusy(true);
    try {
      if (mode === "request") {
        await api.createRequest({
          title: title.trim(),
          category_slug: category,
          university_slug: university,
          deal_type: dealType === "swap" ? "swap" : "sell",
          budget_kgs: price ? Number(price) : null,
          pickup_spot: pickupSpot.trim(),
          description: description.trim() || title.trim(),
        });
        showToast(t("publishRequest"));
        router.push(`/catalog?university=${university}&tab=requests`);
      } else {
        const fd = new FormData();
        fd.append("title", title.trim());
        fd.append("category_slug", category);
        fd.append("university_slug", university);
        fd.append("deal_type", dealType);
        if (dealType === "sell") fd.append("price_kgs", String(Number(price)));
        fd.append("condition", condition);
        if (category === "textbooks") fd.append("language", bookLang);
        fd.append("pickup_spot", pickupSpot.trim());
        fd.append("description", description.trim() || title.trim());
        if (uploads.length > 0) {
          uploads.forEach((u) => fd.append("uploaded_images", u.file));
        } else {
          fd.append("sample_photo", samplePhoto);
        }
        const created = await api.createListing(fd);
        showToast(t("postListing"));
        router.push(`/listings/${created.id}`);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    } finally {
      setBusy(false);
    }
  }

  const isReq = mode === "request";

  return (
    <div className="create-wrap">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <h1 className="page-h1">{t("createListing")}</h1>
        <button type="button" className="btn btn--sm" onClick={() => router.back()}>
          <Icon id="i-x" size={16} /> {t("cancel")}
        </button>
      </div>

      <div className="segmented segmented--full" role="tablist">
        <button type="button" className={`seg-btn ${mode === "listing" ? "is-active" : ""}`} onClick={() => setMode("listing")} role="tab" aria-selected={mode === "listing"}>
          {t("postModeListing")}
        </button>
        <button type="button" className={`seg-btn ${mode === "request" ? "is-active" : ""}`} onClick={() => { setMode("request"); if (dealType === "free") setDealType("sell"); }} role="tab" aria-selected={mode === "request"}>
          {t("postModeRequest")}
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {!isReq && (
          <div className="field">
            <span className="field-label">{t("photos")} ({uploads.length}/6)</span>

            <label
              className="upload-dropzone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                addFiles(e.dataTransfer.files);
              }}
            >
              <Icon id="i-camera" size={26} />
              <span className="upload-dropzone-title">
                {lang === "ru" ? "Нажмите или перетащите фото товара" : "Tap or drop product photos here"}
              </span>
              <span className="upload-dropzone-sub">
                {lang === "ru" ? "JPG, PNG, WebP — до 6 фотографий с телефона или компьютера" : "JPG, PNG, WebP — up to 6 photos from phone or computer"}
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                style={{ display: "none" }}
                onChange={(e) => {
                  addFiles(e.target.files);
                  e.target.value = "";
                }}
              />
            </label>

            {uploads.length > 0 ? (
              <div className="uploaded-previews">
                {uploads.map((u, idx) => (
                  <div key={u.preview} className="uploaded-thumb">
                    <img src={u.preview} alt="" />
                    {idx === 0 && (
                      <span className="uploaded-cover-tag">{lang === "ru" ? "Главное" : "Cover"}</span>
                    )}
                    <button
                      type="button"
                      className="uploaded-remove"
                      onClick={() => removeUpload(idx)}
                      aria-label={lang === "ru" ? "Удалить фото" : "Remove photo"}
                    >
                      <Icon id="i-x" size={13} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div className="field-hint" style={{ marginBottom: 6 }}>
                  {lang === "ru" ? "Или выберите шаблонное фото (если не загружаете своё):" : "Or pick a sample photo if not uploading your own:"}
                </div>
                <div className="photo-picker-grid" style={{ gridTemplateColumns: "repeat(6, minmax(0, 1fr))" }}>
                  {SAMPLE_PHOTOS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      className={`photo-pick-tile ${samplePhoto === p.id ? "is-selected" : ""}`}
                      onClick={() => setSamplePhoto(p.id)}
                      aria-label={lang === "ru" ? p.labelRu : p.labelEn}
                    >
                      <img src={`${getApiOrigin()}/media/listings/${p.id}`} alt="" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="field">
          <span className="field-label">{t("dealType")}</span>
          <div className="segmented segmented--full">
            {(isReq ? (["sell", "swap"] as const) : (["sell", "swap", "free"] as const)).map((dt) => (
              <button key={dt} type="button" className={`seg-btn ${dealType === dt ? "is-active" : ""}`} onClick={() => setDealType(dt)}>
                {dt === "sell" ? t("dealSell") : dt === "swap" ? t("dealSwap") : t("dealFree")}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="f-title">{t("title")} *</label>
          <input
            id="f-title"
            className="input"
            type="text"
            value={title}
            onChange={(e) => { setTitle(e.target.value); setErrors((prev) => ({ ...prev, title: "" })); }}
            placeholder={isReq ? t("requestTitlePlaceholder") : t("titlePlaceholder")}
          />
          {errors.title && <div className="field-error" role="alert">{errors.title}</div>}
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label className="field-label" htmlFor="f-cat">{t("category")}</label>
            <select id="f-cat" className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {(meta?.categories || []).map((c) => (
                <option key={c.slug} value={c.slug}>{lang === "ru" ? c.name_ru : c.name_en}</option>
              ))}
            </select>
          </div>

          {(dealType === "sell" || isReq) && (
            <div className="field">
              <label className="field-label" htmlFor="f-price">{isReq ? t("budgetLabel") : `${t("priceKgs")} *`}</label>
              <input
                id="f-price"
                className="input"
                type="number"
                inputMode="numeric"
                min="0"
                value={price}
                onChange={(e) => { setPrice(e.target.value); setErrors((prev) => ({ ...prev, price: "" })); }}
                placeholder={isReq ? t("budgetPlaceholder") : t("pricePlaceholder")}
              />
              {errors.price && <div className="field-error" role="alert">{errors.price}</div>}
            </div>
          )}
        </div>

        <div className="form-grid-2">
          {!isReq && (
            <div className="field">
              <label className="field-label" htmlFor="f-cond">{t("condition")}</label>
              <select id="f-cond" className="select" value={condition} onChange={(e) => setCondition(e.target.value)}>
                {(meta?.conditions || []).map((c) => (
                  <option key={c.id} value={c.id}>{lang === "ru" ? c.ru : c.en}</option>
                ))}
              </select>
            </div>
          )}

          <div className="field">
            <label className="field-label" htmlFor="f-uni">{t("university")}</label>
            <select id="f-uni" className="select" value={university} onChange={(e) => setUniversity(e.target.value)}>
              {(meta?.universities || []).map((u) => (
                <option key={u.slug} value={u.slug}>{u.short_name} — {lang === "ru" ? u.name_ru : u.name_en}</option>
              ))}
            </select>
          </div>
        </div>

        {!isReq && category === "textbooks" && (
          <div className="field">
            <label className="field-label" htmlFor="f-blang">{t("bookLanguage")}</label>
            <select id="f-blang" className="select" value={bookLang} onChange={(e) => setBookLang(e.target.value)}>
              {(meta?.book_languages || []).map((b) => (
                <option key={b.id} value={b.id}>{lang === "ru" ? b.ru : b.en}</option>
              ))}
            </select>
          </div>
        )}

        <div className="field">
          <label className="field-label" htmlFor="f-pickup">{t("pickupSpot")}</label>
          <input id="f-pickup" className="input" type="text" value={pickupSpot} onChange={(e) => setPickupSpot(e.target.value)} placeholder={t("pickupPlaceholder")} />
        </div>

        <div className="field">
          <label className="field-label" htmlFor="f-desc">{t("description")}</label>
          <textarea id="f-desc" className="textarea" value={description} onChange={(e) => setDescription(e.target.value)} placeholder={isReq ? t("requestDescPlaceholder") : t("descPlaceholder")} />
        </div>

        <button type="submit" className="btn btn--emerald btn--full" disabled={busy}>
          <Icon id="i-check" size={18} />
          <span>{isReq ? t("publishRequest") : t("postListing")}</span>
        </button>
      </form>
    </div>
  );
}

export default function CreateListingPage() {
  return (
    <Suspense fallback={<div className="empty-box"><p>Loading…</p></div>}>
      <CreateContent />
    </Suspense>
  );
}
