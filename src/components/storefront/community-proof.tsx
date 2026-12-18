"use client";

import { useState } from "react";
import { LayoutGroup } from "motion/react";
import { Camera, ChevronDown, ChevronUp, ShieldCheck, SlidersHorizontal, Star } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import {
  CUSTOMER_REVIEWS,
  REVIEW_AGGREGATE,
  filterCustomerReviews,
  type CustomerReview,
  type ReviewProductFilter,
} from "@/data/reviews";
import { Button } from "@/components/ui/button";
import { ReviewCard, ReviewPhotoLightbox } from "@/components/storefront/review-card";
import { ReviewsDrawer } from "@/components/storefront/reviews-drawer";

const INITIAL_VISIBLE_COUNT = 3;
const INLINE_MAX_COUNT = 6;

/**
 * Curated Algerian COD social proof strip:
 * - Displays 3 high-impact verified reviews initially (fast LCP, zero banner blindness).
 * - Offers controlled "+3 Load More" inline expansion (max 6) and a filterable Slide-Over Drawer for all reviews.
 */
export function CommunityProofStrip({ locale }: { locale: Locale }) {
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerFilter, setDrawerFilter] = useState<ReviewProductFilter>("all");
  const [activePhotoReview, setActivePhotoReview] = useState<CustomerReview | null>(null);

  const visibleReviews = CUSTOMER_REVIEWS.slice(0, visibleCount);
  const canExpandInline = visibleCount < Math.min(INLINE_MAX_COUNT, CUSTOMER_REVIEWS.length);
  const isExpandedInline = visibleCount > INITIAL_VISIBLE_COUNT;
  const photoCount = filterCustomerReviews(CUSTOMER_REVIEWS, "photos").length;

  const openDrawerWithFilter = (filter: ReviewProductFilter) => {
    setDrawerFilter(filter);
    setDrawerOpen(true);
  };

  return (
    <section
      aria-label={t3(
        locale,
        "Customer reviews & verified deliveries",
        "Avis clients & livraisons vérifiées",
        "آراء وتوصيلات العملاء"
      )}
      className="border-t border-hairline bg-surface/35 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-8">
        {/* Section Header + Aggregate Trust Badges */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-brand">
              {t3(
                locale,
                "VERIFIED DELIVERIES • 69 WILAYAS",
                "LIVRAISONS VÉRIFIÉES • 69 WILAYAS",
                "ثقة وتوصيلات حقيقية • 69 ولاية"
              )}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
              {t3(
                locale,
                "Inspect before you pay, anywhere in Algeria",
                "Vérifiez avant de payer, partout en Algérie",
                "معاينة قبل الدفع في كل الولايات"
              )}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openDrawerWithFilter("all")}
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-elevated px-4 py-2 font-mono text-[11px] font-semibold text-ink transition-colors hover:border-emerald-brand/45 cursor-pointer"
            >
              <Star className="h-3.5 w-3.5 fill-emerald-brand text-emerald-brand shrink-0" />
              <span dir="ltr" className="tabular-nums">
                {REVIEW_AGGREGATE.averageRating.toFixed(1)} / 5
              </span>
              <span className="text-muted">•</span>
              <span className="text-muted">
                {t3(
                  locale,
                  `${REVIEW_AGGREGATE.totalVerifiedCount}+ Verified`,
                  `${REVIEW_AGGREGATE.totalVerifiedCount}+ Vérifiés`,
                  `+${REVIEW_AGGREGATE.totalVerifiedCount} موثّق`
                )}
              </span>
            </button>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-4 py-2 font-mono text-[11px] font-semibold text-emerald-brand">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>
                {t3(
                  locale,
                  "Open & inspect parcel before COD payment",
                  "Ouverture & vérification avant paiement à la livraison",
                  "حق فتح ومعاينة الطرد قبل الدفع"
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Curated Grid (3 initially, expandable up to 6 inline) */}
        <LayoutGroup id="community-proof-grid">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {visibleReviews.map((rev, idx) => (
              <ReviewCard
                key={rev.id}
                review={rev}
                locale={locale}
                index={idx}
                variant="grid"
                onInspectPhoto={setActivePhotoReview}
              />
            ))}
          </div>
        </LayoutGroup>

        {/* Action Bar: Controlled Inline Load More + Filterable Drawer Trigger */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 sm:flex-row">
          <p className="font-mono text-[11px] text-muted">
            {t3(
              locale,
              `Showing ${visibleReviews.length} of ${CUSTOMER_REVIEWS.length} featured client reports`,
              `Affichage de ${visibleReviews.length} sur ${CUSTOMER_REVIEWS.length} retours vérifiés`,
              `عرض ${visibleReviews.length} من أصل ${CUSTOMER_REVIEWS.length} تقييمات مختارة`
            )}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {canExpandInline && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setVisibleCount((prev) => Math.min(prev + 3, INLINE_MAX_COUNT))
                }
              >
                <ChevronDown className="h-4 w-4" />
                <span>
                  {t3(
                    locale,
                    "Load 3 more reviews",
                    "Afficher 3 avis de plus",
                    "عرض 3 آراء إضافية"
                  )}
                </span>
              </Button>
            )}

            {isExpandedInline && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setVisibleCount(INITIAL_VISIBLE_COUNT)}
              >
                <ChevronUp className="h-4 w-4" />
                <span>
                  {t3(locale, "Show fewer", "Réduire", "عرض أقل")}
                </span>
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => openDrawerWithFilter("photos")}
            >
              <Camera className="h-3.5 w-3.5 text-emerald-brand" />
              <span>
                {t3(
                  locale,
                  `With photos (${photoCount})`,
                  `Avec photos (${photoCount})`,
                  `مع صور (${photoCount})`
                )}
              </span>
            </Button>

            <Button
              type="button"
              variant="tinted"
              size="sm"
              onClick={() => openDrawerWithFilter("all")}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>
                {t3(
                  locale,
                  `Browse all ${CUSTOMER_REVIEWS.length} reviews`,
                  `Voir les ${CUSTOMER_REVIEWS.length} avis`,
                  `تصفح كل الآراء (${CUSTOMER_REVIEWS.length})`
                )}
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Filterable Slide-Over Drawer */}
      <ReviewsDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        locale={locale}
        activeFilter={drawerFilter}
        onFilterChange={setDrawerFilter}
        onInspectPhoto={setActivePhotoReview}
      />

      {/* Photo Verification Lightbox */}
      <ReviewPhotoLightbox
        review={activePhotoReview}
        locale={locale}
        onClose={() => setActivePhotoReview(null)}
      />
    </section>
  );
}
