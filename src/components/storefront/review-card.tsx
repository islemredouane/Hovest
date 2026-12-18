"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, Expand, MapPin, Ruler, Star, Truck, X } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import { getLocalizedReview, type CustomerReview } from "@/data/reviews";
import { EASE_EDITORIAL, EASE_OUT_EXPO, MOTION_TIMING } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "@/components/motion/micro-interactions";

export function StarRating({
  rating,
  locale,
  size = "sm",
}: {
  rating: number;
  locale: Locale;
  size?: "sm" | "md";
}) {
  const iconClass = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  const label = t3(
    locale,
    `${rating} out of 5 stars`,
    `${rating} sur 5 étoiles`,
    `${rating} من 5 نجوم`
  );

  return (
    <div className="inline-flex items-center gap-0.5" aria-label={label} role="img">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            iconClass,
            star <= rating
              ? "fill-emerald-brand text-emerald-brand"
              : "fill-transparent text-muted/40"
          )}
        />
      ))}
    </div>
  );
}

/**
 * Modular, localized customer feedback card supporting fit telemetry,
 * ZR Express delivery speed, and optional clickable photo verification.
 */
export function ReviewCard({
  review,
  locale,
  index = 0,
  variant = "grid",
  onInspectPhoto,
}: {
  review: CustomerReview;
  locale: Locale;
  index?: number;
  variant?: "grid" | "drawer";
  onInspectPhoto?: (review: CustomerReview) => void;
}) {
  const reducedMotion = useReducedMotion();
  const copy = getLocalizedReview(review, locale);
  const isGrid = variant === "grid";

  const cardInner = (
    <div className="relative z-10 flex h-full flex-col justify-between gap-4">
      <div className="space-y-3">
        {/* Wilaya + ZR Express speed */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-brand">
            <MapPin className="h-3 w-3 shrink-0" />
            <span>{copy.wilaya}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-muted">
            <Truck className="h-3 w-3 shrink-0 text-emerald-brand" />
            <span>{copy.speed}</span>
          </span>
        </div>

        {/* Rating + Fit Telemetry */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <StarRating rating={review.rating} locale={locale} />
            <span className="font-mono text-[10px] text-muted">{copy.date}</span>
          </div>

          {review.fitMeta && (
            <span className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface/65 px-2.5 py-0.5 font-mono text-[10px] text-muted">
              <Ruler className="h-2.5 w-2.5 text-emerald-brand shrink-0" />
              <span dir="ltr">
                {review.fitMeta.heightCm}cm · {review.fitMeta.weightKg}kg ·{" "}
                <strong className="text-ink">{review.fitMeta.size}</strong>
              </span>
            </span>
          )}
        </div>

        {/* Quote */}
        <p className="text-xs sm:text-sm leading-relaxed text-ink">
          &ldquo;{copy.quote}&rdquo;
        </p>

        {/* Optional Customer Photo Thumbnail */}
        {review.photo && (
          <button
            type="button"
            onClick={() => onInspectPhoto?.(review)}
            className="group/photo relative block w-full overflow-hidden rounded-2xl border border-hairline bg-surface text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-brand cursor-pointer"
            aria-label={t3(
              locale,
              `Inspect customer photo from ${review.name}`,
              `Agrandir la photo client de ${review.name}`,
              `تكبير صورة العميل ${review.name}`
            )}
          >
            <div className="relative h-32 w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={review.photo}
                alt={`${review.name} - ${copy.piece}`}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/photo:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80 transition-opacity group-hover/photo:opacity-95" />
              <span className="pointer-events-none absolute bottom-2 end-2 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-xs">
                <Expand className="h-2.5 w-2.5" />
                <span>{t3(locale, "Inspect", "Agrandir", "معاينة")}</span>
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Verified Buyer & Garment Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-hairline pt-3 text-xs">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-1.5 font-semibold text-ink">
            <span className="truncate">{review.name}</span>
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-brand" />
            <span className="font-mono text-[10px] font-normal uppercase tracking-wider text-emerald-brand">
              {t3(locale, "Verified COD", "Vérifié COD", "موثّق")}
            </span>
          </p>
          <p className="mt-0.5 truncate font-mono text-[10px] text-muted">
            {copy.piece}
          </p>
        </div>
      </div>
    </div>
  );

  if (isGrid) {
    return (
      <motion.article
        layout={!reducedMotion}
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: reducedMotion ? 0 : MOTION_TIMING.reveal,
          delay: reducedMotion ? 0 : Math.min(index, 5) * 0.05,
          ease: EASE_EDITORIAL,
        }}
        className="h-full"
      >
        <SpotlightCard className="flex h-full flex-col justify-between rounded-3xl border border-hairline bg-elevated p-5 sm:p-6 transition-colors duration-200 hover:border-emerald-brand/35">
          {cardInner}
        </SpotlightCard>
      </motion.article>
    );
  }

  return (
    <motion.article
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
      transition={{ duration: reducedMotion ? 0 : 0.24, ease: EASE_OUT_EXPO }}
      className="rounded-2xl border border-hairline bg-elevated p-4 sm:p-5 transition-colors hover:border-emerald-brand/30"
    >
      {cardInner}
    </motion.article>
  );
}

/**
 * Clean full-resolution photo lightbox for inspecting customer deliveries.
 */
export function ReviewPhotoLightbox({
  review,
  locale,
  onClose,
}: {
  review: CustomerReview | null;
  locale: Locale;
  onClose: () => void;
}) {
  const isRtl = locale === "ar";
  const copy = review ? getLocalizedReview(review, locale) : null;

  return (
    <Dialog.Root open={Boolean(review)} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {review && review.photo && copy && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                dir={isRtl ? "rtl" : "ltr"}
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                className={cn(
                  "fixed left-1/2 top-1/2 z-[71] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl border border-hairline bg-canvas text-ink shadow-2xl focus:outline-none",
                  isRtl && "locale-ar"
                )}
              >
                <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
                  <div className="min-w-0">
                    <Dialog.Title className="truncate font-display text-sm font-bold">
                      {review.name} • {copy.wilaya}
                    </Dialog.Title>
                    <p className="truncate font-mono text-[10px] text-muted">
                      {copy.piece}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-surface active:scale-95 transition-all cursor-pointer"
                    aria-label={t3(locale, "Close preview", "Fermer l'aperçu", "إغلاق المعاينة")}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={review.photo}
                    alt={`${review.name} - ${copy.piece}`}
                    className="max-h-[60dvh] w-full object-contain"
                  />
                </div>

                <div className="space-y-2 px-5 py-4">
                  <div className="flex items-center justify-between gap-2">
                    <StarRating rating={review.rating} locale={locale} />
                    <span className="font-mono text-[10px] text-emerald-brand">
                      {copy.speed}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-ink">
                    &ldquo;{copy.quote}&rdquo;
                  </p>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
