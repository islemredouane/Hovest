"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Ruler, ShoppingBag } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import {
  BOXY_HOODIE_MEASUREMENTS,
  formatSizeLabel,
  getCategorySizingMode,
  getColorwayLabel,
  getProductCopy,
  type GarmentSize,
  type ProductItem,
} from "@/data/catalog";
import { EASE_EDITORIAL, EASE_OUT_EXPO, MOTION_TIMING, SPRING_TACTILE } from "@/lib/motion";
import { cn, formatDZD } from "@/lib/utils";
import { useHovestStore } from "@/lib/store/hovest-store";
import { Button } from "@/components/ui/button";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { AnimatedPrice, SpotlightCard } from "@/components/motion/micro-interactions";
import {
  AvailabilityBadge,
  getProductAvailability,
} from "@/components/storefront/availability-badge";

function ActiveProductCard({
  product,
  locale,
  dict,
}: {
  product: ProductItem;
  locale: Locale;
  dict: Dictionary;
}) {
  const [selectedColorId, setSelectedColorId] = useState(product.defaultColorId);
  const [selectedSize, setSelectedSize] = useState<GarmentSize>(
    product.sizes.includes("M") ? "M" : product.sizes[0] ?? "ONE_SIZE"
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFlash, setAddedFlash] = useState(false);

  const router = useRouter();
  const categories = useHovestStore((s) => s.categories);
  const addToCart = useHovestStore((s) => s.addToCart);
  const setConciergeOpen = useHovestStore((s) => s.setConciergeOpen);

  const sizingMode = getCategorySizingMode(product.category, categories);
  const isOneSize =
    sizingMode !== "apparel" ||
    (product.sizes.length === 1 && product.sizes[0] === "ONE_SIZE");
  const effectiveSize: GarmentSize = isOneSize
    ? product.sizes[0] ?? "ONE_SIZE"
    : product.sizes.includes(selectedSize)
      ? selectedSize
      : product.sizes[1] ?? product.sizes[0] ?? "M";

  const activeColor =
    product.colorways.find((c) => c.id === selectedColorId) ?? product.colorways[0];
  const colorLabel = getColorwayLabel(activeColor, locale);
  const copy = getProductCopy(product, locale);
  const availability = getProductAvailability(product, activeColor);
  const canBuyNow = availability === "available";
  const activeMeasurement =
    BOXY_HOODIE_MEASUREMENTS.find((m) => m.size === effectiveSize) ?? BOXY_HOODIE_MEASUREMENTS[1];

  const qtySubtotal = product.priceDzd * quantity;
  const qtyBundleDiscount = quantity >= 2 ? 400 : 0;
  const qtyNetPrice = Math.max(0, qtySubtotal - qtyBundleDiscount);

  const handleAdd = (goCheckout = false) => {
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        title: product.title,
        colorId: activeColor.id,
        colorNameEn: activeColor.nameEn,
        colorNameFr: activeColor.nameFr,
        colorNameAr: activeColor.nameAr,
        colorHex: activeColor.hex,
        size: effectiveSize,
        image: activeColor.image,
      },
      quantity,
      !goCheckout
    );
    if (goCheckout) {
      router.push(`/${locale}/checkout`);
      return;
    }
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1200);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: MOTION_TIMING.reveal, ease: EASE_EDITORIAL }}
      className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-hairline bg-elevated transition-colors duration-200 hover:border-ink/30"
    >
      <Link
        href={`/${locale}/product/${product.slug}?color=${activeColor.id}`}
        className="relative block w-full shrink-0 aspect-[4/4.5] overflow-hidden bg-surface"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeColor.image}
            src={activeColor.image}
            alt={`${product.title} - ${colorLabel}`}
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>

        {/* Clean Dual-Corner Signals: Availability + GSM */}
        <AvailabilityBadge
          state={availability}
          locale={locale}
          className="absolute top-3.5 start-3.5 shadow-xs"
        />

        <span className="absolute top-3.5 end-3.5 rounded-full bg-canvas/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink border border-hairline">
          {product.gsm} GSM
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-brand">
                {copy.badge}
              </span>
            </div>
            <Link
              href={`/${locale}/product/${product.slug}?color=${activeColor.id}`}
              className="font-display text-xl sm:text-2xl font-bold tracking-tight hover:text-emerald-brand transition-colors"
            >
              {product.title}
            </Link>
            <p className="mt-1 text-xs sm:text-sm text-muted">
              {copy.subtitle}
            </p>
          </div>
          <span className="font-mono text-lg font-bold text-emerald-brand tabular-nums shrink-0">
            {formatDZD(product.priceDzd, locale)}
          </span>
        </div>

        {/* Colorway Swatches */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
            <span className="font-sans font-medium text-muted">
              {dict.drop.selectColor} :{" "}
              <strong className="font-sans text-ink font-semibold">
                {colorLabel}
              </strong>
            </span>
            <Link
              href={`/${locale}/product/${product.slug}?color=${activeColor.id}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-emerald-brand/35 bg-emerald-brand/12 px-4 py-2 font-sans text-xs font-semibold text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors shrink-0"
            >
              <span>{dict.drop.viewPiece}</span>
              <ArrowUpRight className={cn("h-3.5 w-3.5", locale === "ar" && "-scale-x-100")} />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2.5 sm:gap-2">
            {product.colorways.map((color) => {
              const active = color.id === activeColor.id;
              const swatchName = getColorwayLabel(color, locale);
              return (
                <button
                  key={color.id}
                  type="button"
                  onClick={() => setSelectedColorId(color.id)}
                  title={`${swatchName}${!color.inStock ? t3(locale, " (Sold out)", " (Épuisé)", " (غير متوفر)") : ""}`}
                  aria-label={swatchName}
                  className={cn(
                    "relative h-8 w-8 sm:h-7 sm:w-7 rounded-full border cursor-pointer transition-transform",
                    active
                      ? "border-emerald-brand ring-2 ring-emerald-brand ring-offset-2 ring-offset-elevated scale-110"
                      : "border-black/20 hover:scale-105",
                    !color.inStock && "opacity-45"
                  )}
                  style={{ backgroundColor: color.hex }}
                >
                  {!color.inStock && (
                    <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <span className="h-[1.5px] w-5 rotate-45 bg-ink/85" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Size Pills + Quantity + Actions pinned cleanly to card bottom */}
        <div className="mt-auto space-y-5 pt-1">
          {isOneSize ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-hairline bg-surface/55 px-3.5 py-2.5 text-xs">
              <span className="font-sans font-semibold text-muted">
                {t3(locale, "Format", "Format", "المقاس")}
              </span>
              <span className="inline-flex items-center rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-brand">
                {formatSizeLabel(effectiveSize, locale)}
              </span>
            </div>
          ) : (
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="font-sans font-semibold text-muted">
                {dict.drop.selectSize}
              </span>
              <button
                type="button"
                onClick={() => setConciergeOpen(true)}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-3 py-1 font-sans text-xs font-semibold text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors cursor-pointer"
              >
                <Ruler className="h-3.5 w-3.5 shrink-0" />
                <span>{dict.drop.sizeGuideBtn}</span>
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((size) => {
                const active = size === effectiveSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "relative z-10 min-h-11 rounded-full border py-2.5 font-mono text-sm font-semibold transition-colors cursor-pointer",
                      active
                        ? "border-emerald-brand text-emerald-ink"
                        : "border-hairline bg-surface/50 text-ink hover:border-emerald-brand/60"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId={`size-pill-${product.id}`}
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 -z-10 rounded-full bg-emerald-brand"
                      />
                    )}
                    <span>{formatSizeLabel(size, locale)}</span>
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-[11px] text-muted flex flex-wrap items-center justify-between gap-2 px-1">
              <span>
                <strong className="text-emerald-brand">{activeMeasurement.size}</strong> :{" "}
                <span dir="ltr">
                  {activeMeasurement.chestCm}×{activeMeasurement.lengthCm} cm
                </span>
              </span>
              <span dir="ltr">{activeMeasurement.heightRange} • {activeMeasurement.weightRangeKg}</span>
            </p>
          </div>
          )}

          {/* Quantity Selector + Live Subtotal */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-hairline bg-surface/55 px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="font-sans text-xs font-semibold text-muted">
                {t3(locale, "Quantity", "Quantité", "الكمية")}
              </span>
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                size="sm"
                ariaLabelDecrease={t3(locale, "Decrease quantity", "Diminuer la quantité", "تقليل الكمية")}
                ariaLabelIncrease={t3(locale, "Increase quantity", "Augmenter la quantité", "زيادة الكمية")}
              />
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              {qtyBundleDiscount > 0 && (
                <span className="rounded-full bg-emerald-brand/15 px-2 py-0.5 text-[10px] font-bold text-emerald-brand">
                  -{formatDZD(qtyBundleDiscount, locale)}
                </span>
              )}
              <span className="font-bold text-emerald-brand">
                <AnimatedPrice amountDzd={qtyNetPrice} locale={locale} />
              </span>
            </div>
          </div>

          {canBuyNow ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Button variant="emerald" size="lg" onClick={() => handleAdd(true)} className="w-full">
                <span>{dict.drop.quickOrder}</span>
              </Button>
              <Button variant="tinted" size="lg" onClick={() => handleAdd(false)} className="w-full">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={addedFlash ? "ok" : "bag"}
                    initial={{ scale: 0.65, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.65, opacity: 0 }}
                    transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                    className="inline-flex items-center"
                  >
                    {addedFlash ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                  </motion.span>
                </AnimatePresence>
                <span>
                  {addedFlash
                    ? t3(locale, "Added!", "Ajouté !", "أُضيفت ✓")
                    : dict.drop.addToBag}
                </span>
              </Button>
            </div>
          ) : (
            <Link href={`/${locale}/product/${product.slug}?color=${activeColor.id}`}>
              <Button variant="outline" size="lg" className="w-full border-signal/45 text-signal hover:bg-signal/10">
                <span>
                  {t3(
                    locale,
                    "Colorway sold out • View alternatives or restock alert",
                    "Coloris épuisé • Voir les alternatives ou être prévenu",
                    "هذا اللون غير متوفر • تصفح البدائل أو اطلب التنبيه"
                  )}
                </span>
                <ArrowUpRight className={cn("h-4 w-4", locale === "ar" && "-scale-x-100")} />
              </Button>
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ActiveDropShowcase({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const products = useHovestStore((s) => s.products);
  const activeProducts = products.filter((p) => p.status === "active");

  return (
    <section id="active-drop" className="scroll-mt-24 sm:scroll-mt-28 mx-auto max-w-7xl px-5 pt-10 pb-16 sm:px-8 lg:px-10 lg:pt-12 lg:pb-24">
      <div className="mb-12 flex flex-col gap-4 border-b border-hairline pb-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2.5 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-brand">
            {dict.drop.sectionEyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            {dict.drop.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            {dict.drop.sectionDesc}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link href={`/${locale}/drops`}>
            <Button variant="tinted" size="md">
              <span>
                {t3(
                  locale,
                  `View All In Stock (${activeProducts.length})`,
                  `Voir tout le stock (${activeProducts.length})`,
                  `عرض كل القطع المتوفرة (${activeProducts.length})`
                )}
              </span>
              <ArrowUpRight className={cn("h-4 w-4", locale === "ar" && "-scale-x-100")} />
            </Button>
          </Link>
          <Link href={`/${locale}/archive`}>
            <Button variant="outline" size="md">
              <span>{dict.nav.archive}</span>
              <ArrowUpRight className={cn("h-4 w-4", locale === "ar" && "-scale-x-100")} />
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {activeProducts.map((product) => (
          <SpotlightCard key={product.id} className="rounded-3xl flex h-full w-full min-w-0">
            <ActiveProductCard
              product={product}
              locale={locale}
              dict={dict}
            />
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
