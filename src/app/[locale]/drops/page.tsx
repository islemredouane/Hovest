"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Archive, ArrowUpRight, Ruler } from "lucide-react";
import type { GarmentCategory } from "@/data/catalog";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { SPRING_TACTILE } from "@/lib/motion";
import { useHovestStore } from "@/lib/store/hovest-store";
import { cn } from "@/lib/utils";
import { CatalogPieceCard } from "@/components/storefront/availability-badge";

type CategoryFilter = "all" | GarmentCategory;

export default function DropsPage() {
  const params = useParams<{ locale: string }>();
  const router = useRouter();
  const locale: Locale = isValidLocale(params.locale) ? params.locale : "en";
  const isRtl = locale === "ar";
  const dict = DICTIONARIES[locale];

  const products = useHovestStore((s) => s.products);
  const setConciergeOpen = useHovestStore((s) => s.setConciergeOpen);

  useEffect(() => {
    const tab = new URLSearchParams(window.location.search).get("tab");
    if (tab === "archive") {
      router.replace(`/${locale}/archive`);
    }
  }, [locale, router]);

  const activeProducts = products.filter((p) => p.status === "active");
  const archiveCount = products.filter((p) => p.status === "archive").length;

  const categories = Array.from(new Set(activeProducts.map((p) => p.category)));
  const [catFilter, setCatFilter] = useState<CategoryFilter>("all");
  const activeFilter: CategoryFilter =
    catFilter === "all" || categories.includes(catFilter) ? catFilter : "all";

  const filtered = activeProducts.filter((p) =>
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
      <div className="flex flex-col gap-5 border-b border-hairline pb-7 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-emerald-brand">
            <span className="h-2 w-2 rounded-full bg-emerald-brand" aria-hidden="true" />
            <span>
              {t3(
                locale,
                `IN STOCK • ${activeProducts.length} PIECES`,
                `EN STOCK • ${activeProducts.length} PIÈCES`,
                `متوفر • ${activeProducts.length} قطع`
              )}
            </span>
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            {t3(locale, "In Stock FW26/27", "En Stock FW26/27", "المتوفر FW26/27")}
          </h1>
          <p className="max-w-2xl text-sm text-muted leading-relaxed">
            {t3(
              locale,
              "Ships in 24–72h via ZR Express. Pay cash on delivery",
              "Expédié sous 24–72h via ZR Express. Paiement à la livraison",
              "شحن خلال 24–72 ساعة عبر ZR Express. الدفع عند الاستلام"
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setConciergeOpen(true)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-4 py-2 font-sans text-xs font-semibold text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors cursor-pointer"
          >
            <Ruler className="h-3.5 w-3.5 shrink-0" />
            <span>{dict.nav.fitAi}</span>
          </button>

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
                      layoutId="drops-cat-pill"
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
                          layoutId="drops-cat-pill"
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
      </div>

      <LayoutGroup id="active-drops-grid">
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

      {/* Clean Cross-Link to Dedicated Archive Page */}
      <div className="flex flex-col gap-4 rounded-3xl border border-hairline bg-elevated p-6 sm:p-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <Archive className="h-3.5 w-3.5 text-emerald-brand shrink-0" />
            <span>
              {t3(locale, "HOVEST™ ARCHIVE 2025 - SS26", "ARCHIVE HOVEST™ 2025 - SS26", "الإصدارات السابقة")}
            </span>
          </p>
          <h2 className="font-display text-lg sm:text-xl font-bold text-ink">
            {t3(
              locale,
              `Past drops (${archiveCount})`,
              `Éditions passées (${archiveCount})`,
              `إصدارات سابقة (${archiveCount})`
            )}
          </h2>
          <p className="text-xs sm:text-sm text-muted">
            {t3(
              locale,
              "Sold-out pieces with restock alerts",
              "Pièces épuisées avec alerte réassort",
              "قطع منتهية مع تنبيه عند التوفر"
            )}
          </p>
        </div>

        <Link
          href={`/${locale}/archive`}
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-emerald-brand/35 bg-emerald-brand/12 px-5 py-2.5 font-sans text-xs sm:text-sm font-semibold text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors"
        >
          <span>{t3(locale, "Browse Archive", "Explorer l'Archive", "زيارة صفحة الأرشيف")}</span>
          <ArrowUpRight className={cn("h-4 w-4", isRtl && "-scale-x-100")} />
        </Link>
      </div>
    </div>
  );
}
