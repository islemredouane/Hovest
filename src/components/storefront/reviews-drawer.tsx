"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import {
  CUSTOMER_REVIEWS,
  REVIEW_AGGREGATE,
  filterCustomerReviews,
  getReviewFilterLabel,
  type CustomerReview,
  type ReviewProductFilter,
} from "@/data/reviews";
import { EASE_SHEET, SPRING_TACTILE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ReviewCard, StarRating } from "@/components/storefront/review-card";

const FILTER_OPTIONS: ReviewProductFilter[] = [
  "all",
  "photos",
  "urban-legacy",
  "new-person",
  "bundle",
];

/**
 * Slide-over filterable customer feedback drawer matching HOVEST™ Vaul/iOS sheet physics.
 */
export function ReviewsDrawer({
  open,
  onOpenChange,
  locale,
  activeFilter,
  onFilterChange,
  onInspectPhoto,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locale: Locale;
  activeFilter: ReviewProductFilter;
  onFilterChange: (filter: ReviewProductFilter) => void;
  onInspectPhoto: (review: CustomerReview) => void;
}) {
  const isRtl = locale === "ar";
  const reducedMotion = useReducedMotion();
  const filteredReviews = filterCustomerReviews(CUSTOMER_REVIEWS, activeFilter);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.24, ease: "easeOut" }}
                className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                dir={isRtl ? "rtl" : "ltr"}
                initial={reducedMotion ? { opacity: 0 } : { x: isRtl ? "-100%" : "100%" }}
                animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { x: isRtl ? "-100%" : "100%" }}
                transition={{ duration: reducedMotion ? 0.15 : 0.42, ease: EASE_SHEET }}
                drag={reducedMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={isRtl ? { left: 0.35, right: 0 } : { left: 0, right: 0.35 }}
                onDragEnd={(_, info) => {
                  const swipedOut = isRtl ? info.offset.x < -85 : info.offset.x > 85;
                  if (swipedOut) onOpenChange(false);
                }}
                className={cn(
                  "fixed inset-y-0 end-0 z-50 flex w-full max-w-xl flex-col border-s border-hairline bg-canvas text-ink shadow-2xl focus:outline-none",
                  isRtl && "locale-ar"
                )}
              >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-hairline px-5 py-4 shrink-0">
                  <div className="flex items-center gap-2.5">
                    <SlidersHorizontal className="h-4 w-4 text-emerald-brand" />
                    <Dialog.Title className="font-display text-base font-bold uppercase tracking-wider">
                      {t3(
                        locale,
                        "Verified Client Feedback",
                        "Avis Clients Vérifiés",
                        "آراء العملاء الموثّقة"
                      )}
                    </Dialog.Title>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenChange(false)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-surface active:scale-95 transition-all cursor-pointer"
                    aria-label={t3(locale, "Close reviews", "Fermer les avis", "إغلاق الآراء")}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Aggregate Rating Summary & Filter Chips */}
                <div className="border-b border-hairline bg-surface/40 px-5 py-4 space-y-4 shrink-0">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span
                        dir="ltr"
                        className="font-display text-3xl font-bold tracking-tight text-ink tabular-nums"
                      >
                        {REVIEW_AGGREGATE.averageRating.toFixed(1)}
                      </span>
                      <div className="space-y-1">
                        <StarRating rating={5} locale={locale} size="sm" />
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                          {t3(
                            locale,
                            `${REVIEW_AGGREGATE.totalVerifiedCount}+ Verified COD Deliveries`,
                            `${REVIEW_AGGREGATE.totalVerifiedCount}+ Livraisons COD Vérifiées`,
                            `+${REVIEW_AGGREGATE.totalVerifiedCount} توصيلة موثّقة`
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-brand/30 bg-emerald-brand/10 px-3 py-1.5 font-mono text-[10px] font-semibold text-emerald-brand">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {t3(
                          locale,
                          "Inspect before COD pay",
                          "Vérifié avant paiement",
                          "معاينة قبل الدفع"
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Filter Pills with layoutId spring indicator */}
                  <LayoutGroup id="reviews-drawer-filters">
                    <div
                      className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
                      role="tablist"
                      aria-label={t3(
                        locale,
                        "Filter customer reviews",
                        "Filtrer les avis clients",
                        "تصفية آراء العملاء"
                      )}
                    >
                      {FILTER_OPTIONS.map((filter) => {
                        const isActive = activeFilter === filter;
                        const count = filterCustomerReviews(CUSTOMER_REVIEWS, filter).length;
                        return (
                          <button
                            key={filter}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => onFilterChange(filter)}
                            className={cn(
                              "relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors cursor-pointer",
                              isActive
                                ? "text-emerald-ink font-semibold"
                                : "border border-hairline bg-elevated text-muted hover:text-ink"
                            )}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="review-filter-pill"
                                transition={SPRING_TACTILE}
                                className="absolute inset-0 rounded-full bg-emerald-brand"
                              />
                            )}
                            <span className="relative z-10">
                              {getReviewFilterLabel(filter, locale)}
                            </span>
                            <span
                              dir="ltr"
                              className={cn(
                                "relative z-10 text-[10px] tabular-nums",
                                isActive ? "text-emerald-ink/85" : "text-muted"
                              )}
                            >
                              ({count})
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </LayoutGroup>
                </div>

                {/* Scrollable Feed */}
                <div
                  data-lenis-prevent="true"
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4"
                >
                  <LayoutGroup id="reviews-drawer-list">
                    <div className="space-y-3">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {filteredReviews.map((review, idx) => (
                          <ReviewCard
                            key={review.id}
                            review={review}
                            locale={locale}
                            index={idx}
                            variant="drawer"
                            onInspectPhoto={onInspectPhoto}
                          />
                        ))}
                      </AnimatePresence>
                    </div>
                  </LayoutGroup>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
