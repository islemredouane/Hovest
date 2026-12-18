"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Archive, ArrowUpRight } from "lucide-react";
import type { GarmentCategory } from "@/data/catalog";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { SPRING_TACTILE } from "@/lib/motion";
import { useHovestStore } from "@/lib/store/hovest-store";
import { cn } from "@/lib/utils";
import { CatalogPieceCard } from "@/components/storefront/availability-badge";

type CategoryFilter = "all" | GarmentCategory;

export default function ArchivePage() {
  const params = useParams<{ locale: string }>();
  const locale: Locale = isValidLocale(params.locale) ? params.locale : "en";
  const isRtl = locale === "ar";
  const dict = DICTIONARIES[locale];

  const products = useHovestStore((s) => s.products);
  const archiveProducts = products.filter((p) => p.status === "archive");
  const activeCount = products.filter((p) => p.status === "active").length;

  const categories = Array.from(new Set(archiveProducts.map((p) => p.category)));
  const [catFilter, setCatFilter] = useState<CategoryFilter>("all");
  const activeFilter: CategoryFilter =
    catFilter === "all" || categories.includes(catFilter) ? catFilter : "all";

  const filtered = archiveProducts.filter((p) =>
    activeFilter === "all" ? true : p.category === activeFilter
  );

  const catLabels: Record<GarmentCategory, { en: string; fr: string; ar: string }> = {
    hoodie: { en: "Hoodies", fr: "Sweats", ar: "هوديز" },
    tee: { en: "T-Shirts", fr: "T-Shirts", ar: "تيشيرتات" },
    cap: { en: "Caps", fr: "Casquettes", ar: "قبعات" },
    tote: { en: "Tote Bags", fr: "Sacs Cabas", ar: "حقائب" },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12 lg:px-10 lg:py-16 space-y-9 sm:space-y-12 overflow-x-clip">
      {/* Archival Header */}
      <div className="flex flex-col gap-5 border-b border-hairline pb-7 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
            <Archive className="h-3.5 w-3.5 text-emerald-brand shrink-0" />
            <span>
              {t3(
                locale,
                `STUDIO ARCHIVE • 2025 — SS26 (${archiveProducts.length} PIECES)`,
                `ARCHIVE ATELIER • 2025 — SS26 (${archiveProducts.length} PIÈCES)`,
                `الأرشيف الرسمي • ${archiveProducts.length} إصدارات`
              )}
            </span>
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            {t3(locale, "Archive & Past Capsules", "Archive & Éditions Passées", "أرشيف الاستوديو")}
          </h1>
          <p className="max-w-2xl text-sm text-muted leading-relaxed">
            {t3(
              locale,
              "Previous capsules sold out from direct stock. Open any piece to join a restock alert or submit a made-to-order request.",
              "Anciennes capsules épuisées en stock direct. Consultez leurs fiches pour activer une alerte réassort ou soumettre une demande atelier.",
              "إصدارات سابقة انتهت كمياتها من المخزون المباشر. يمكنك فتح أي قطعة لتفعيل تنبيه إعادة التزويد أو طلب تصنيع خاص حسب الإمكانية."
            )}
          </p>
        </div>

        {categories.length > 1 && (
          <Tabs.Root value={activeFilter} onValueChange={(v) => setCatFilter(v as CategoryFilter)}>
            <Tabs.List className="relative inline-flex max-w-full overflow-x-auto rounded-full border border-hairline bg-surface p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <Tabs.Trigger
                value="all"
                className={cn(
                  "relative z-10 min-h-10 rounded-full px-4 py-2 font-sans text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer",
                  activeFilter === "all" ? "text-emerald-ink font-semibold" : "text-muted hover:text-ink"
                )}
              >
                {activeFilter === "all" && (
                  <motion.span
                    layoutId="archive-cat-pill"
                    transition={SPRING_TACTILE}
                    className="absolute inset-0 -z-10 rounded-full bg-emerald-brand"
                  />
                )}
                <span>{t3(locale, "All", "Tout", "الكل")}</span>
              </Tabs.Trigger>
              {categories.map((cat) => {
                const selected = activeFilter === cat;
                return (
                  <Tabs.Trigger
                    key={cat}
                    value={cat}
                    className={cn(
                      "relative z-10 min-h-10 rounded-full px-4 py-2 font-sans text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer",
                      selected ? "text-emerald-ink font-semibold" : "text-muted hover:text-ink"
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="archive-cat-pill"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 -z-10 rounded-full bg-emerald-brand"
                      />
                    )}
                    <span>{t3(locale, catLabels[cat].en, catLabels[cat].fr, catLabels[cat].ar)}</span>
                  </Tabs.Trigger>
                );
              })}
            </Tabs.List>
          </Tabs.Root>
        )}
      </div>

      <LayoutGroup id="archive-drops-grid">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((product) => (
              <CatalogPieceCard
                key={product.id}
                product={product}
                locale={locale}
                viewPieceLabel={dict.drop.viewPiece}
              />
            ))}
          </AnimatePresence>
        </div>
      </LayoutGroup>

      {/* Anti-Dead-End Conversion Bridge back to In-Stock Shop */}
      <div className="flex flex-col gap-4 rounded-3xl border border-emerald-brand/35 bg-emerald-brand/8 p-6 sm:p-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-brand font-semibold">
            <span className="h-2 w-2 rounded-full bg-emerald-brand" aria-hidden="true" />
            <span>
              {t3(
                locale,
                "READY FOR IMMEDIATE DISPATCH 24–72H",
                "EXPÉDITION IMMÉDIATE 24–72H",
                "جاهز للشحن الفوري"
              )}
            </span>
          </p>
          <h2 className="font-display text-lg sm:text-xl font-bold text-ink">
            {t3(
              locale,
              `Ready to order right away? (${activeCount} pieces in stock)`,
              `Envie de commander sans attendre ? (${activeCount} pièces en stock)`,
              `تريد الطلب الآن؟ اكتشف القطع المتوفرة (${activeCount})`
            )}
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            {t3(
              locale,
              "340 GSM hoodies in stock across 15 colorways, delivered Cash on Delivery via ZR Express.",
              "Sweats 340 GSM disponibles immédiatement en 15 coloris, paiement à la livraison ZR Express.",
              "هوديز 340 GSM متوفرة بـ 15 لوناً مع التوصيل عبر ZR Express لـ 69 ولاية."
            )}
          </p>
        </div>

        <Link
          href={`/${locale}/drops`}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-emerald-brand px-6 py-2.5 font-sans text-xs sm:text-sm font-semibold text-emerald-ink hover:brightness-110 transition-all"
        >
          <span>{t3(locale, "Shop In-Stock Pieces", "Voir le Stock Actif", "تصفح المتوفر الآن")}</span>
          <ArrowUpRight className={cn("h-4 w-4", isRtl && "-scale-x-100")} />
        </Link>
      </div>
    </div>
  );
}
