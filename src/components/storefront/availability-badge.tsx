"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import { getProductCopy, type ColorwayOption, type ProductItem } from "@/data/catalog";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn, formatDZD } from "@/lib/utils";

export type ProductAvailability = "available" | "out_of_stock" | "archive";

/**
 * Determines real-time product or colorway availability from store catalog state.
 */
export function getProductAvailability(
  product: ProductItem,
  selectedColor?: ColorwayOption
): ProductAvailability {
  if (product.status === "archive") return "archive";
  if (selectedColor) {
    return selectedColor.inStock ? "available" : "out_of_stock";
  }
  const anyColorAvailable = product.colorways.some((c) => c.inStock);
  return anyColorAvailable ? "available" : "out_of_stock";
}

/**
 * Restrained Baymard-compliant availability pill for product cards and search rows.
 */
export function AvailabilityBadge({
  state,
  locale,
  compact = false,
  className,
}: {
  state: ProductAvailability;
  locale: Locale;
  compact?: boolean;
  className?: string;
}) {
  const label =
    state === "available"
      ? t3(locale, "In Stock", "Disponible", "متوفر")
      : state === "out_of_stock"
        ? t3(locale, "Sold Out", "Épuisé", "غير متوفر")
        : t3(locale, "On Request", "Sur demande", "أرشيف • عند الطلب");

  const dotClass =
    state === "available"
      ? "bg-emerald-brand"
      : state === "out_of_stock"
        ? "bg-signal"
        : "bg-lilac";

  const toneClass =
    state === "available"
      ? "border-emerald-brand/35 bg-canvas/92 text-ink"
      : state === "out_of_stock"
        ? "border-signal/40 bg-canvas/92 text-signal"
        : "border-hairline bg-canvas/92 text-muted";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-mono uppercase tracking-wider backdrop-blur-sm shrink-0",
        compact ? "px-2.5 py-0.5 text-[9px]" : "px-3 py-1 text-[10px] font-semibold",
        toneClass,
        className
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotClass)} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

/**
 * Shared responsive product card used by both /drops (Active Shop) and /archive pages.
 */
export function CatalogPieceCard({
  product,
  locale,
  viewPieceLabel,
}: {
  product: ProductItem;
  locale: Locale;
  viewPieceLabel: string;
}) {
  const availability = getProductAvailability(product);
  const copy = getProductCopy(product, locale);
  const isArchive = availability === "archive";
  const isUnavailable = availability === "out_of_stock";

  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
      className="h-full w-full min-w-0"
    >
      <Link
        href={`/${locale}/product/${product.slug}`}
        className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-hairline bg-elevated transition-colors duration-200 hover:border-ink/30"
      >
        <div className="relative w-full shrink-0 aspect-[4/4.6] overflow-hidden bg-surface">
          <img
            src={product.gallery[0]}
            alt={product.title}
            loading="lazy"
            decoding="async"
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
              (isArchive || isUnavailable) && "opacity-90 saturate-[0.9] group-hover:opacity-100 group-hover:saturate-100"
            )}
          />

          <AvailabilityBadge
            state={availability}
            locale={locale}
            className="absolute top-3.5 start-3.5 shadow-xs"
          />

          <span className="absolute top-3.5 end-3.5 rounded-full border border-hairline bg-canvas/90 px-3 py-1 font-mono text-[10px] uppercase text-ink">
            {product.gsm} GSM
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
          <div>
            <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-emerald-brand">
              {isArchive
                ? `${copy.badge ?? product.collection} • ${t3(locale, "Studio", "Atelier", "عند الطلب")}`
                : isUnavailable
                  ? t3(locale, "Temporarily sold out", "Rupture temporaire", "نفذت الكمية مؤقتاً")
                  : `${product.collection} • 24–72h COD`}
            </p>
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display text-xl font-bold">{product.title}</h2>
              <span className="font-mono text-sm font-bold text-emerald-brand tabular-nums shrink-0">
                {formatDZD(product.priceDzd, locale)}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">
              {copy.subtitle}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-hairline pt-3.5">
            <div className="flex -space-x-1">
              {product.colorways.slice(0, 6).map((c) => (
                <span
                  key={c.id}
                  className={cn(
                    "h-4 w-4 rounded-full border border-canvas",
                    !c.inStock && "opacity-45"
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              {product.colorways.length > 6 && (
                <span className="ps-2 font-mono text-[10px] text-muted">
                  +{product.colorways.length - 6}
                </span>
              )}
            </div>

            <span className="inline-flex h-11 items-center gap-1.5 rounded-full border border-emerald-brand/35 bg-emerald-brand/12 px-5 font-sans text-xs sm:text-sm font-semibold text-emerald-brand group-hover:bg-emerald-brand group-hover:text-emerald-ink transition-colors">
              <span>{viewPieceLabel}</span>
              <ArrowUpRight className={cn("h-4 w-4", locale === "ar" && "-scale-x-100")} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
