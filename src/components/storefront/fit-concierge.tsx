"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "motion/react";
import { Check, Ruler, SlidersHorizontal, Truck, X } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { BOXY_HOODIE_MEASUREMENTS, type GarmentSize } from "@/data/catalog";
import { getWilayaLabel } from "@/data/wilayas";
import { EASE_OUT_EXPO, EASE_SHEET } from "@/lib/motion";
import { useHovestStore } from "@/lib/store/hovest-store";
import { formatDZD } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { HovestSelect } from "@/components/ui/hovest-select";

interface ConciergeResult {
  recommendedSize: GarmentSize;
  chestCm: number;
  lengthCm: number;
  domicileDzd: number;
  stopdeskDzd: number | null;
  wilayaName: string;
  etaDays: string;
  steps: string[];
}

/**
 * Zamili + AffectUI inspired AI Fit & ZR Express Concierge with transparent step traces.
 */
export function FitConciergeDrawer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const open = useHovestStore((s) => s.conciergeOpen);
  const setOpen = useHovestStore((s) => s.setConciergeOpen);
  const wilayas = useHovestStore((s) => s.wilayas);
  const products = useHovestStore((s) => s.products);
  const addToCart = useHovestStore((s) => s.addToCart);

  const [heightCm, setHeightCm] = useState(176);
  const [weightKg, setWeightKg] = useState(72);
  const [fitPref, setFitPref] = useState<"boxy" | "extra">("boxy");
  const [wilayaCode, setWilayaCode] = useState("31");
  const [loading, setLoading] = useState(false);
  const [conciergeError, setConciergeError] = useState<string | null>(null);
  const [result, setResult] = useState<ConciergeResult | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setConciergeError(null);
    setResult(null);
    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ heightCm, weightKg, fitPref, wilayaCode, locale }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.recommendedSize && Array.isArray(data?.steps)) {
        setResult(data as ConciergeResult);
      } else {
        setConciergeError(
          data?.error ??
            t3(
              locale,
              "Unable to calculate size right now. Please try again.",
              "Impossible de calculer la recommandation pour le moment.",
              "تعذر حساب المقاس حالياً. حاول مجدداً."
            )
        );
      }
    } catch {
      setConciergeError(
        t3(
          locale,
          "Network error — please try again.",
          "Erreur réseau — veuillez réessayer.",
          "تعذر الاتصال بالخادم. حاول مجدداً."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAdd = () => {
    if (!result) return;
    const flagship = products.find((p) => p.slug === "urban-legacy") ?? products[0];
    const defaultColor = flagship.colorways[0];
    addToCart({
      productId: flagship.id,
      slug: flagship.slug,
      title: flagship.title,
      colorId: defaultColor.id,
      colorNameEn: defaultColor.nameEn,
      colorNameFr: defaultColor.nameFr,
      colorNameAr: defaultColor.nameAr,
      colorHex: defaultColor.hex,
      size: result.recommendedSize,
      image: defaultColor.image,
    });
    setOpen(false);
  };

  const isRtl = locale === "ar";
  const specRow = result
    ? BOXY_HOODIE_MEASUREMENTS.find((m) => m.size === result.recommendedSize)
    : null;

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
                transition={{ duration: 0.24, ease: "easeOut" }}
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                dir={isRtl ? "rtl" : "ltr"}
                initial={{ x: isRtl ? "-100%" : "100%" }}
                animate={{ x: 0 }}
                exit={{ x: isRtl ? "-100%" : "100%" }}
                transition={{ duration: 0.42, ease: EASE_SHEET }}
                className={`fixed inset-y-0 end-0 z-50 flex w-full max-w-md flex-col border-s border-hairline bg-canvas text-ink shadow-2xl focus:outline-none ${
                  isRtl ? "locale-ar" : ""
                }`}
              >
          <div className="flex items-center justify-between gap-3 border-b border-hairline px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-4 shrink-0">
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lilac text-[#111211]">
                <Ruler className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <Dialog.Title className="truncate whitespace-nowrap font-display text-sm sm:text-base font-bold">
                  {dict.concierge.title}
                </Dialog.Title>
                <p className="truncate text-[11px] text-muted">{dict.concierge.subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-surface active:scale-95 transition-all cursor-pointer"
              aria-label="Close concierge"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            data-lenis-prevent="true"
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 space-y-5"
          >
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1.5">
                <span className="font-sans text-xs font-semibold text-muted">
                  {dict.concierge.heightLabel}
                </span>
                <input
                  type="number"
                  min={145}
                  max={210}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value) || 175)}
                  className="w-full rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 font-mono text-sm focus:border-emerald-brand focus:outline-none"
                />
              </label>

              <label className="space-y-1.5">
                <span className="font-sans text-xs font-semibold text-muted">
                  {dict.concierge.weightLabel}
                </span>
                <input
                  type="number"
                  min={40}
                  max={140}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value) || 70)}
                  className="w-full rounded-xl border border-hairline bg-elevated px-3.5 py-2.5 font-mono text-sm focus:border-emerald-brand focus:outline-none"
                />
              </label>
            </div>

            <div className="space-y-1.5">
              <span className="font-sans text-xs font-semibold text-muted">
                {dict.concierge.fitPreference}
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFitPref("boxy")}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                    fitPref === "boxy"
                      ? "border-emerald-brand bg-emerald-brand text-emerald-ink"
                      : "border-hairline bg-elevated text-ink"
                  }`}
                >
                  {dict.concierge.fitBoxy}
                </button>
                <button
                  type="button"
                  onClick={() => setFitPref("extra")}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                    fitPref === "extra"
                      ? "border-emerald-brand bg-emerald-brand text-emerald-ink"
                      : "border-hairline bg-elevated text-ink"
                  }`}
                >
                  {dict.concierge.fitExtra}
                </button>
              </div>
            </div>

            <div className="block space-y-1.5">
              <span className="font-sans text-xs font-semibold text-muted">
                {dict.concierge.wilayaLabel}
              </span>
              <HovestSelect
                id="concierge-wilaya"
                value={wilayaCode}
                onChange={setWilayaCode}
                isRtl={isRtl}
                searchPlaceholder={t3(locale, "Search wilaya...", "Rechercher wilaya...", "ابحث عن الولاية...")}
                ariaLabel={dict.concierge.wilayaLabel}
                options={wilayas.map((w) => ({
                  value: w.code,
                  badge: w.code,
                  label: getWilayaLabel(w, locale),
                  meta: formatDZD(w.domicile, locale),
                  keywords: `${w.nameFr} ${w.nameAr} ${getWilayaLabel(w, "en")}`,
                }))}
              />
            </div>

            <Button
              variant="emerald"
              size="lg"
              className="w-full"
              onClick={handleAnalyze}
              disabled={loading}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>{dict.concierge.runBtn}</span>
            </Button>

            {conciergeError && (
              <p className="rounded-xl border border-signal/35 bg-signal/10 px-3.5 py-2.5 text-xs text-signal">
                {conciergeError}
              </p>
            )}

            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-hairline bg-surface p-4 space-y-2 font-mono text-xs text-muted"
                >
                  <div className="text-emerald-brand font-semibold">
                    <span>
                      {t3(
                        locale,
                        "340 GSM BOXY FIT — CALCULATING...",
                        "COUPE BOXY 340 GSM — CALCUL...",
                        "تحليل المقاس 340 GSM..."
                      )}
                    </span>
                  </div>
                  <p>→ ZR Express {wilayaCode}</p>
                </motion.div>
              )}

              {result && !loading && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="rounded-2xl border border-emerald-brand/40 bg-elevated p-5 space-y-4 shadow-sm"
                >
                  <div className="space-y-1 border-b border-hairline pb-3">
                    {result.steps.map((step, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 font-mono text-[11px] text-muted"
                      >
                        <Check className="h-3 w-3 text-emerald-brand shrink-0" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                        {dict.concierge.resultFit}
                      </p>
                      <p className="font-display text-4xl font-extrabold text-emerald-brand">
                        {result.recommendedSize}
                      </p>
                      {specRow && (
                        <p className="font-mono text-[11px] text-muted">
                          {specRow.chestCm}×{specRow.lengthCm} cm
                        </p>
                      )}
                    </div>

                    <div className="text-end">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted flex items-center justify-end gap-1">
                        <Truck className="h-3 w-3" />
                        <span>{dict.concierge.resultDelivery}</span>
                      </p>
                      <p className="mt-1 font-mono text-xs font-semibold">
                        {t3(locale, "Home:", "Domicile :", "للمنزل:")} {formatDZD(result.domicileDzd, locale)}
                      </p>
                      <p className="font-mono text-xs text-emerald-brand font-semibold">
                        {t3(locale, "Stopdesk:", "Bureau ZR :", "مكتب ZR:")}{" "}
                        {result.stopdeskDzd !== null
                          ? formatDZD(result.stopdeskDzd, locale)
                          : "—"}
                      </p>
                    </div>
                  </div>

                  <Button variant="lilac" className="w-full" onClick={handleQuickAdd}>
                    <span>
                      {dict.concierge.addRecommended} ({result.recommendedSize})
                    </span>
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Boxy Hoodie Measurements Chart (S - XL) */}
            <div className="rounded-2xl border border-hairline bg-surface/55 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-brand font-bold">
                  {t3(locale, "Boxy 340 GSM Size Chart (cm)", "Tableau Boxy 340 GSM (cm)", "جدول المقاسات (هودي بوكسي)")}
                </p>
                <span className="font-mono text-[10px] text-muted">
                  {t3(locale, "Chest × Length", "Largeur × Longueur", "العرض × الطول")}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                {BOXY_HOODIE_MEASUREMENTS.map((row) => {
                  const isRecommended = result?.recommendedSize === row.size;
                  return (
                    <div
                      key={row.size}
                      className={`rounded-xl border p-2 transition-colors ${
                        isRecommended
                          ? "border-emerald-brand bg-emerald-brand/12"
                          : "border-hairline/70 bg-elevated/75"
                      }`}
                    >
                      <p className="font-mono text-xs font-bold text-ink">{row.size}</p>
                      <p dir="ltr" className="font-mono text-[11px] font-semibold text-emerald-brand mt-0.5">
                        {row.chestCm}×{row.lengthCm}
                      </p>
                      <p dir="ltr" className="font-mono text-[9px] text-muted mt-0.5">
                        {row.heightRange.replace(" cm", "")}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
