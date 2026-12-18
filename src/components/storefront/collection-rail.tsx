"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Archive, Layers, Ruler, Sparkles } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import { EASE_EDITORIAL, MOTION_TIMING } from "@/lib/motion";
import { useHovestStore } from "@/lib/store/hovest-store";
import { cn } from "@/lib/utils";

/**
 * Slim 3-pill conversion quick bar visible on mobile/tablet (<lg) above the Hero:
 * Keeps only essential high-intent triggers (In Stock, Archive, Size) in a clean
 * single row with zero horizontal cut-off and crisp Dark/Light mode contrast.
 */
export function MobileCollectionQuickBar({ locale }: { locale: Locale }) {
  const products = useHovestStore((s) => s.products);
  const setConciergeOpen = useHovestStore((s) => s.setConciergeOpen);

  const activeCount = products.filter((p) => p.status === "active").length;
  const archiveCount = products.filter((p) => p.status === "archive").length;
  const pillTypography =
    locale === "ar"
      ? "font-display text-[11.5px] leading-none"
      : "font-sans text-xs leading-none";

  return (
    <nav
      aria-label={t3(locale, "Quick collection access", "Accès rapide aux collections", "وصول سريع للمجموعات")}
      className="lg:hidden w-full shrink-0 mx-auto max-w-7xl px-4 pt-2 pb-1.5"
    >
      <div className="flex items-center justify-between gap-1.5 sm:gap-2">
        <Link
          href={`/${locale}/drops`}
          className={cn(
            "inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-emerald-brand px-2.5 py-1.5 font-semibold text-emerald-ink shadow-xs hover:brightness-110 whitespace-nowrap transition-all",
            pillTypography
          )}
        >
          <span>
            {t3(
              locale,
              `In Stock (${activeCount})`,
              `En Stock (${activeCount})`,
              `متوفر (${activeCount})`
            )}
          </span>
        </Link>

        <Link
          href={`/${locale}/archive`}
          className={cn(
            "inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-hairline bg-elevated px-2.5 py-1.5 font-medium text-ink hover:border-emerald-brand/60 whitespace-nowrap transition-colors",
            pillTypography
          )}
        >
          <span>
            {t3(
              locale,
              `Archive (${archiveCount})`,
              `Archive (${archiveCount})`,
              `الأرشيف (${archiveCount})`
            )}
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setConciergeOpen(true)}
          className={cn(
            "inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-hairline bg-elevated px-2.5 py-1.5 font-medium text-ink hover:text-emerald-brand hover:border-emerald-brand/60 whitespace-nowrap transition-colors cursor-pointer",
            pillTypography
          )}
        >
          <Ruler className="h-3.5 w-3.5 text-emerald-brand shrink-0" />
          <span>{t3(locale, "Size Guide", "Guide Tailles", "دليل المقاس")}</span>
        </button>
      </div>
    </nav>
  );
}

/**
 * Architectural 3-door entry strip placed above ActiveDropShowcase without duplicating individual product cards:
 * 1) Active Shop (/drops)   2) Studio Archive (/archive)   3) Fit & ZR Express Concierge Drawer
 */
export function CollectionEntryRail({ locale }: { locale: Locale }) {
  const isRtl = locale === "ar";
  const products = useHovestStore((s) => s.products);
  const setConciergeOpen = useHovestStore((s) => s.setConciergeOpen);

  const activeCount = products.filter((p) => p.status === "active").length;
  const archiveCount = products.filter((p) => p.status === "archive").length;

  return (
    <section
      aria-label={t3(locale, "Browse by collection", "Explorer par collection", "استكشف حسب المجموعة")}
      className="mx-auto max-w-7xl px-4 pt-8 pb-2 sm:px-8 sm:pt-10 lg:px-10"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="h-3.5 w-3.5 text-emerald-brand shrink-0" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {t3(locale, "Quick Studio Access", "Accès Rapide Atelier", "تصفح حسب المسار")}
          </span>
        </div>

        <Link
          href={`/${locale}/drops`}
          className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-emerald-brand/35 bg-emerald-brand/12 px-4 py-2 font-sans text-xs font-semibold text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors shrink-0"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span>
            {t3(
              locale,
              `Browse In Stock (${activeCount})`,
              `Voir la Boutique (${activeCount})`,
              `عرض القطع المتوفرة (${activeCount})`
            )}
          </span>
          <ArrowUpRight
            className={cn(
              "h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5",
              isRtl ? "-scale-x-100 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"
            )}
          />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <motion.div
          initial={{ opacity: 0.94, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: MOTION_TIMING.reveal, ease: EASE_EDITORIAL }}
        >
          <Link
            href={`/${locale}/drops`}
            className="group flex h-full items-center gap-3.5 rounded-2xl border border-hairline bg-elevated p-3 pe-4 transition-all hover:border-emerald-brand/55 hover:bg-surface/80"
          >
            <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl border border-hairline bg-surface">
              <img
                src="/images/hovest/urban-legacy-forest.jpg"
                alt="Stock Actif FW26/27"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="truncate font-mono text-[10px] uppercase tracking-wider text-emerald-brand">
                {t3(
                  locale,
                  `IN STOCK • ${activeCount} PIECES`,
                  `EN STOCK • ${activeCount} PIÈCES`,
                  `متوفر الآن • ${activeCount}`
                )}
              </p>
              <p className="truncate font-display text-sm font-bold text-ink group-hover:text-emerald-brand transition-colors">
                {t3(locale, "In-Stock Collection FW26", "Boutique En Stock FW26", "التشكيلة المتوفرة FW26")}
              </p>
              <p className="truncate text-[11px] text-muted">
                {t3(
                  locale,
                  "15 colorways • 24–72h COD delivery",
                  "15 coloris • Livraison 24–72h COD",
                  "شحن فوري 24–72 ساعة"
                )}
              </p>
            </div>
            <ArrowUpRight
              className={cn(
                "h-4 w-4 shrink-0 text-muted transition-all group-hover:text-emerald-brand",
                isRtl ? "-scale-x-100 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              )}
            />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.94, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: MOTION_TIMING.reveal, delay: 0.04, ease: EASE_EDITORIAL }}
        >
          <Link
            href={`/${locale}/archive`}
            className="group flex h-full items-center gap-3.5 rounded-2xl border border-hairline bg-elevated p-3 pe-4 transition-all hover:border-emerald-brand/55 hover:bg-surface/80"
          >
            <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl border border-hairline bg-surface">
              <img
                src="/images/hovest/archive-chase-dreams.jpg"
                alt="Archive Atelier HOVEST"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="inline-flex items-center gap-1 truncate font-mono text-[10px] uppercase tracking-wider text-muted">
                <Archive className="h-3 w-3 text-emerald-brand shrink-0" />
                <span>
                  {t3(
                    locale,
                    `ARCHIVE • ${archiveCount} EDITIONS`,
                    `ARCHIVE • ${archiveCount} ÉDITIONS`,
                    `الأرشيف • ${archiveCount}`
                  )}
                </span>
              </p>
              <p className="truncate font-display text-sm font-bold text-ink group-hover:text-emerald-brand transition-colors">
                {t3(locale, "Studio Archive 2025–26", "Archive Atelier 2025–26", "أرشيف 2025 — SS26")}
              </p>
              <p className="truncate text-[11px] text-muted">
                {t3(
                  locale,
                  "Past releases & restock alerts",
                  "Anciennes éditions & réassort",
                  "تنبيه التزويد والطلب الخاص"
                )}
              </p>
            </div>
            <ArrowUpRight
              className={cn(
                "h-4 w-4 shrink-0 text-muted transition-all group-hover:text-emerald-brand",
                isRtl ? "-scale-x-100 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              )}
            />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.94, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: MOTION_TIMING.reveal, delay: 0.08, ease: EASE_EDITORIAL }}
        >
          <button
            type="button"
            onClick={() => setConciergeOpen(true)}
            className="group flex h-full w-full items-center gap-3.5 rounded-2xl border border-hairline bg-elevated p-3 pe-4 text-start transition-all hover:border-emerald-brand/55 hover:bg-surface/80 cursor-pointer"
          >
            <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-xl border border-emerald-brand/30 bg-emerald-brand/10 text-emerald-brand">
              <Ruler className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1 space-y-0.5">
              <p className="truncate font-mono text-[10px] uppercase tracking-wider text-emerald-brand">
                {t3(locale, "58 WILAYAS • FROM 300 DZD", "58 WILAYAS • DÈS 300 DA", "58 ولاية • 300+ دج")}
              </p>
              <p className="truncate font-display text-sm font-bold text-ink group-hover:text-emerald-brand transition-colors">
                {t3(locale, "Size & Shipping Calculator", "Calculateur Taille & Tarifs", "حاسبة المقاس والتوصيل")}
              </p>
              <p className="truncate text-[11px] text-muted">
                {t3(locale, "Find S–XL + exact wilaya rate", "Trouvez S–XL + tarif exact", "الطول / الوزن وتكلفة ولايتك")}
              </p>
            </div>
            <ArrowUpRight
              className={cn(
                "h-4 w-4 shrink-0 text-muted transition-all group-hover:text-emerald-brand",
                isRtl ? "-scale-x-100 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              )}
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
