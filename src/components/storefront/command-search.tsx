"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MapPin, Palette, Ruler, Search, X } from "lucide-react";
import { getCategoryLabel, getColorwayLabel, getProductCopy } from "@/data/catalog";
import { getWilayaLabel } from "@/data/wilayas";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { EASE_OUT_EXPO, SPRING_TACTILE } from "@/lib/motion";
import { cn, formatDZD } from "@/lib/utils";
import { useHovestStore } from "@/lib/store/hovest-store";
import {
  AvailabilityBadge,
  getProductAvailability,
} from "@/components/storefront/availability-badge";

type SearchScope = "all" | "pieces" | "colors" | "wilayas";

/**
 * Expansive Spotlight Search Modal:
 * - Spacious desktop frame (max-w-2xl, 78dvh) & comfortable mobile sheet (inset-x-3 top-3 bottom-3).
 * - Lenis-safe scrollable body (`data-lenis-prevent` + `overscroll-contain`) so mouse wheel, trackpad,
 *   and touch scrolling glide effortlessly across all 58 wilayas and 15+ colorways.
 */
export function CommandSearch({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const isRtl = locale === "ar";
  const open = useHovestStore((s) => s.searchOpen);
  const setOpen = useHovestStore((s) => s.setSearchOpen);
  const setConciergeOpen = useHovestStore((s) => s.setConciergeOpen);
  const products = useHovestStore((s) => s.products);
  const categories = useHovestStore((s) => s.categories);
  const wilayas = useHovestStore((s) => s.wilayas);

  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<SearchScope>("all");
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allColorways = useMemo(
    () =>
      products.flatMap((p) =>
        p.colorways.map((c) => ({
          ...c,
          productId: p.id,
          productTitle: p.title,
          productSlug: p.slug,
          priceDzd: p.priceDzd,
        }))
      ),
    [products]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matchedProducts = !q
      ? products
      : products.filter((p) => {
          const catEn = getCategoryLabel(p.category, categories, "en").toLowerCase();
          const catFr = getCategoryLabel(p.category, categories, "fr").toLowerCase();
          const catAr = getCategoryLabel(p.category, categories, "ar");
          return (
            p.title.toLowerCase().includes(q) ||
            (p.subtitleEn?.toLowerCase().includes(q) ?? false) ||
            p.subtitleFr.toLowerCase().includes(q) ||
            p.subtitleAr.includes(q) ||
            p.category.toLowerCase().includes(q) ||
            catEn.includes(q) ||
            catFr.includes(q) ||
            catAr.includes(q) ||
            String(p.gsm).includes(q)
          );
        });

    const matchedColors = !q
      ? scope === "colors"
        ? allColorways
        : allColorways.slice(0, 6)
      : allColorways.filter(
          (c) =>
            (c.nameEn?.toLowerCase().includes(q) ?? false) ||
            c.nameFr.toLowerCase().includes(q) ||
            c.nameAr.includes(q) ||
            c.id.toLowerCase().includes(q) ||
            c.productTitle.toLowerCase().includes(q)
        );

    const matchedWilayas = !q
      ? scope === "wilayas"
        ? wilayas
        : wilayas.filter((w) => ["31", "16", "25", "09", "19", "13"].includes(w.code))
      : wilayas.filter(
          (w) =>
            w.code.includes(q) ||
            w.nameFr.toLowerCase().includes(q) ||
            getWilayaLabel(w, "en").toLowerCase().includes(q) ||
            w.nameAr.includes(q)
        );

    return {
      products: matchedProducts,
      colors: matchedColors,
      wilayas: matchedWilayas,
    };
  }, [query, scope, products, categories, allColorways, wilayas]);

  const showPieces = (scope === "all" || scope === "pieces") && results.products.length > 0;
  const showColors = (scope === "all" || scope === "colors") && results.colors.length > 0;
  const showWilayas = (scope === "all" || scope === "wilayas") && results.wilayas.length > 0;
  const nothingFound = !showPieces && !showColors && !showWilayas;

  const handleScopeChange = (next: SearchScope) => {
    setScope(next);
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scopeTabs: { id: SearchScope; label: string; count?: number }[] = [
    { id: "all", label: t3(locale, "All", "Tout", "الكل") },
    { id: "pieces", label: t3(locale, "Pieces", "Pièces", "القطع"), count: products.length },
    { id: "colors", label: t3(locale, "Colors", "Coloris", "الألوان"), count: allColorways.length },
    { id: "wilayas", label: t3(locale, "Wilayas", "Wilayas", "الولايات"), count: wilayas.length },
  ];

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                dir={isRtl ? "rtl" : "ltr"}
                data-lenis-prevent="true"
                initial={{ opacity: 0, scale: 0.96, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                className={`fixed inset-x-3 top-3 bottom-3 sm:inset-auto sm:left-1/2 sm:top-[8vh] sm:-translate-x-1/2 z-50 flex sm:w-[92vw] sm:max-w-2xl sm:h-[78dvh] max-h-[820px] flex-col overflow-hidden rounded-3xl border border-hairline bg-canvas text-ink shadow-2xl focus:outline-none ${
                  isRtl ? "locale-ar" : ""
                }`}
              >
                <Dialog.Title className="sr-only">{dict.nav.searchPlaceholder}</Dialog.Title>

                {/* Sticky Header: Input + Filter Scope Chips */}
                <div className="shrink-0 border-b border-hairline bg-elevated/90 px-4 sm:px-6 pt-4 pb-3 space-y-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      onClick={() => inputRef.current?.focus()}
                      className="flex min-w-0 flex-1 items-center gap-2.5 rounded-full border border-emerald-brand/35 bg-surface px-4 py-2.5 shadow-inner transition-all focus-within:border-emerald-brand focus-within:ring-2 focus-within:ring-emerald-brand/25 cursor-text"
                    >
                      <Search className="h-4 w-4 text-emerald-brand shrink-0" />
                      <input
                        ref={inputRef}
                        autoFocus
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={dict.nav.searchPlaceholder}
                        className="w-full min-w-0 bg-transparent text-sm sm:text-base text-ink placeholder:text-muted/85 focus:outline-none"
                      />
                      {query.trim().length > 0 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setQuery("");
                            inputRef.current?.focus();
                          }}
                          className="rounded-full border border-hairline bg-elevated px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted hover:text-ink transition-colors cursor-pointer shrink-0"
                        >
                          {t3(locale, "Clear", "Effacer", "مسح")}
                        </button>
                      )}
                      <span className="hidden sm:inline-flex rounded-lg border border-hairline bg-elevated px-2 py-0.5 font-mono text-[10px] text-muted shrink-0">
                        ESC
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-ink hover:border-emerald-brand transition-colors cursor-pointer shrink-0"
                      aria-label="Close search"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Scope Tabs */}
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {scopeTabs.map((item) => {
                      const active = scope === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleScopeChange(item.id)}
                          className={cn(
                            "relative z-10 inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer",
                            active
                              ? "text-emerald-ink font-semibold"
                              : "border border-hairline bg-surface/65 text-muted hover:text-ink"
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId="search-scope-pill"
                              transition={SPRING_TACTILE}
                              className="absolute inset-0 -z-10 rounded-full bg-emerald-brand"
                            />
                          )}
                          <span>{item.label}</span>
                          {item.count !== undefined && (
                            <span className={cn("text-[10px]", active ? "opacity-80" : "opacity-60")}>
                              {item.count}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Scrollable Body (Lenis-prevented for smooth wheel, trackpad & touch scroll) */}
                <div
                  ref={scrollRef}
                  data-lenis-prevent="true"
                  className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 space-y-6 touch-pan-y"
                >
                  {nothingFound && (
                    <div className="flex flex-col items-center justify-center py-14 text-center space-y-3">
                      <p className="font-display text-lg font-bold">
                        {t3(locale, "No matching results", "Aucun résultat trouvé", "لا توجد نتائج مطابقة")}
                      </p>
                      <p className="max-w-xs text-xs text-muted">
                        {t3(
                          locale,
                          "Try a piece name, colorway (Forest, Lilac…), or wilaya code (31, 16…).",
                          "Essayez un nom de pièce, un coloris (Vert Forêt, Lilas…) ou un numéro de wilaya (31, 16…).",
                          "جرّب البحث باسم القطعة أو اللون أو رقم الولاية (مثل 31 أو 16)."
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setQuery("");
                          setScope("all");
                        }}
                        className="rounded-full bg-emerald-brand px-4 py-2 text-xs font-semibold text-emerald-ink cursor-pointer"
                      >
                        {t3(locale, "Reset search", "Réinitialiser la recherche", "عرض الكل")}
                      </button>
                    </div>
                  )}

                  {/* Section 1: Garments */}
                  {showPieces && (
                    <section className="space-y-2.5">
                      <div className="flex items-center justify-between px-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                          HOVEST™ {dict.nav.drops}
                        </p>
                        <span className="font-mono text-[10px] text-muted">
                          {results.products.length}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {results.products.map((p) => (
                          <Link
                            key={p.id}
                            href={`/${locale}/product/${p.slug}`}
                            onClick={() => setOpen(false)}
                            className="group flex items-center justify-between gap-3 rounded-2xl border border-hairline/70 bg-elevated p-3 hover:border-emerald-brand/60 transition-colors"
                          >
                            <div className="flex items-center gap-3.5 min-w-0">
                              <img
                                src={p.gallery[0]}
                                alt={p.title}
                                className="h-14 w-12 rounded-xl object-cover border border-hairline shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-display text-sm sm:text-base font-bold truncate group-hover:text-emerald-brand transition-colors">
                                    {p.title}
                                  </span>
                                  <AvailabilityBadge
                                    state={getProductAvailability(p)}
                                    locale={locale}
                                    compact
                                  />
                                  <span className="rounded-full bg-surface px-2 py-0.5 font-mono text-[9px] uppercase text-muted border border-hairline shrink-0">
                                    {getCategoryLabel(p.category, categories, locale)}
                                  </span>
                                  <span className="rounded-full bg-surface px-2 py-0.5 font-mono text-[9px] uppercase text-muted border border-hairline shrink-0">
                                    {p.gsm} GSM
                                  </span>
                                </div>
                                <p className="text-xs text-muted truncate mt-0.5">
                                  {getProductCopy(p, locale).subtitle}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-emerald-brand shrink-0">
                              <span>{formatDZD(p.priceDzd, locale)}</span>
                              <ArrowUpRight className={cn("h-4 w-4", isRtl && "-scale-x-100")} />
                            </div>
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Section 2: Colorways */}
                  {showColors && (
                    <section className="space-y-2.5">
                      <div className="flex items-center justify-between px-1">
                        <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                          <Palette className="h-3 w-3 text-emerald-brand" />
                          <span>{t3(locale, "Studio Colorways", "Coloris Atelier", "الألوان المتوفرة")}</span>
                        </p>
                        {scope === "all" && !query && allColorways.length > 6 && (
                          <button
                            type="button"
                            onClick={() => handleScopeChange("colors")}
                            className="font-mono text-[10px] text-emerald-brand hover:underline cursor-pointer"
                          >
                            {t3(
                              locale,
                              `All (${allColorways.length}) →`,
                              `Tous (${allColorways.length}) →`,
                              `عرض الكل (${allColorways.length})`
                            )}
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {results.colors.map((c) => {
                          const colorName = getColorwayLabel(c, locale);
                          return (
                            <Link
                              key={`${c.productId}-${c.id}`}
                              href={`/${locale}/product/${c.productSlug}?color=${c.id}`}
                              onClick={() => setOpen(false)}
                              className="group flex items-center justify-between gap-3 rounded-2xl border border-hairline/70 bg-elevated p-2.5 hover:border-emerald-brand/60 transition-colors"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-hairline">
                                  <img src={c.image} alt={colorName} className="h-full w-full object-cover" />
                                  <span
                                    className="absolute bottom-1 end-1 h-3 w-3 rounded-full border border-white shadow-xs"
                                    style={{ backgroundColor: c.hex }}
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold truncate group-hover:text-emerald-brand transition-colors">
                                    {colorName}
                                  </p>
                                  <p className="font-mono text-[10px] text-muted truncate">
                                    {c.productTitle}
                                  </p>
                                </div>
                              </div>
                              <ArrowUpRight className={cn("h-3.5 w-3.5 text-muted shrink-0", isRtl && "-scale-x-100")} />
                            </Link>
                          );
                        })}
                      </div>
                    </section>
                  )}

                  {/* Section 3: ZR Express Wilayas */}
                  {showWilayas && (
                    <section className="space-y-2.5">
                      <div className="flex items-center justify-between px-1">
                        <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                          <MapPin className="h-3 w-3 text-emerald-brand" />
                          <span>ZR EXPRESS • {wilayas.length} WILAYAS</span>
                        </p>
                        {scope === "all" && !query && (
                          <button
                            type="button"
                            onClick={() => handleScopeChange("wilayas")}
                            className="font-mono text-[10px] text-emerald-brand hover:underline cursor-pointer"
                          >
                            {t3(locale, "View all 69 wilayas →", "Voir les 69 wilayas →", "عرض 69 ولاية ←")}
                          </button>
                        )}
                      </div>
                      <div className="space-y-1.5">
                        {results.wilayas.map((w) => (
                          <Link
                            key={w.code}
                            href={`/${locale}/checkout?wilaya=${w.code}`}
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-between gap-3 rounded-2xl border border-hairline/60 bg-elevated/70 px-3.5 py-2.5 text-xs hover:border-emerald-brand/60 hover:bg-elevated transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="inline-flex h-7 w-8 items-center justify-center rounded-lg bg-surface font-mono text-[11px] font-bold text-emerald-brand border border-hairline shrink-0">
                                {w.code}
                              </span>
                              <div className="min-w-0">
                                <p className="font-semibold truncate">
                                  {getWilayaLabel(w, locale)}
                                </p>
                                <p className="font-mono text-[10px] text-muted">
                                  {w.etaDays.endsWith("h")
                                    ? w.etaDays
                                    : `${w.etaDays} ${t3(locale, "d", "j", "أيام")}`}
                                </p>
                              </div>
                            </div>
                            <div className="text-end font-mono text-[11px] shrink-0">
                              <p className="text-ink font-semibold">
                                {t3(locale, "Home", "Dom.", "للمنزل")}: {formatDZD(w.domicile, locale)}
                              </p>
                              <p className="text-emerald-brand text-[10px]">
                                {w.stopdesk
                                  ? `Stopdesk: ${formatDZD(w.stopdesk, locale)}`
                                  : t3(locale, "Home only", "Domicile", "للمنزل")}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}
                </div>

                {/* Sticky Footer Actions */}
                <div className="shrink-0 flex items-center justify-between gap-3 border-t border-hairline bg-surface/75 px-4 sm:px-6 py-3 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setConciergeOpen(true);
                    }}
                    className={cn(
                      "inline-flex min-h-9 items-center gap-2 rounded-full bg-emerald-brand px-4 py-1.5 font-semibold text-emerald-ink shadow-xs hover:brightness-110 transition-all cursor-pointer",
                      isRtl ? "font-sans text-xs" : "font-mono text-[11px] uppercase tracking-wider"
                    )}
                  >
                    <Ruler className="h-3.5 w-3.5 shrink-0" />
                    <span>{dict.nav.fitAi}</span>
                  </button>

                  <span dir="ltr" className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    COD • ORAN 31000
                  </span>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
