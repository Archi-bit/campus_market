"use client";

import { useApp } from "@/context/AppContext";
import type { Category } from "@/lib/types";
import { Icon } from "./Icons";

const CAT_BG_CLASS: Record<string, string> = {
  all: "cat-card--all",
  textbooks: "cat-card--textbooks",
  dorm: "cat-card--dorm",
  electronics: "cat-card--electronics",
  clothing: "cat-card--clothing",
  accessories: "cat-card--accessories",
  other: "cat-card--other",
};

interface CategoryMatrixProps {
  categories: Category[];
  counts: Record<string, number>;
  includeAll?: boolean;
  activeSlug?: string | null;
  onSelect: (slug: string) => void;
}

export function CategoryMatrix({
  categories,
  counts,
  includeAll = false,
  activeSlug = null,
  onSelect,
}: CategoryMatrixProps) {
  const { lang, t } = useApp();
  const items = includeAll
    ? [{ slug: "all", name_en: t("all"), name_ru: t("all"), icon_key: "i-grid" }, ...categories]
    : categories;

  return (
    <div className={`cat-matrix ${includeAll ? "cat-matrix--7" : ""}`} role="group" aria-label={t("categories")}>
      {items.map((c) => {
        const isActive = activeSlug === c.slug;
        const label = c.slug === "all" ? t("all") : lang === "ru" ? c.name_ru : c.name_en;
        const cnt = counts[c.slug] ?? 0;
        return (
          <button
            key={c.slug}
            type="button"
            className={`cat-card ${CAT_BG_CLASS[c.slug] || "cat-card--other"} ${isActive ? "is-active" : ""}`}
            onClick={() => onSelect(c.slug)}
            aria-pressed={isActive}
          >
            <span className="cat-ico-box">
              <Icon id={c.icon_key || "i-grid"} size={18} />
            </span>
            <span className="cat-text">
              <span className="cat-name">{label}</span>
              <span className="cat-count">{cnt} {t("itemsCount")}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
