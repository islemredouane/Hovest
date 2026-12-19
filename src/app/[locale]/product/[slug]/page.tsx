"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import * as Tabs from "@radix-ui/react-tabs";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Bell, Check, Ruler, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { EASE_OUT_EXPO, SPRING_TACTILE } from "@/lib/motion";
import {
  BOXY_HOODIE_MEASUREMENTS,
  formatSizeLabel,
  getCategoryLabel,
  getCategorySizingMode,
  getColorwayLabel,
  getProductCopy,
  type GarmentSize,
} from "@/data/catalog";
import { getWilayaLabel } from "@/data/wilayas";
import { useHovestStore } from "@/lib/store/hovest-store";
import { cn, formatDZD, isValidAlgerianPhone, sanitizeAlgerianPhone } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HovestSelect } from "@/components/ui/hovest-select";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { DeliveryModeCards } from "@/components/storefront/delivery-mode-cards";
import { AnimatedPrice } from "@/components/motion/micro-interactions";
import {
  AvailabilityBadge,
  getProductAvailability,
} from "@/components/storefront/availability-badge";

function ProductDetailContent() {
  const params = useParams<{ locale: string; slug: string }>();
  const search = useSearchParams();
  const router = useRouter();

  const locale: Locale = isValidLocale(params.locale) ? params.locale : "en";
  const dict = DICTIONARIES[locale];

  const products = useHovestStore((s) => s.products);
  const categories = useHovestStore((s) => s.categories);
  const wilayas = useHovestStore((s) => s.wilayas);
  const addToCart = useHovestStore((s) => s.addToCart);
  const addVipLead = useHovestStore((s) => s.addVipLead);
  const setConciergeOpen = useHovestStore((s) => s.setConciergeOpen);
  const [activeTab, setActiveTab] = useState<"specs" | "sizing" | "delivery">("specs");

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#sizing") setActiveTab("sizing");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const product = products.find((p) => p.slug === params.slug) ?? products[0];
  const colorQuery = search.get("color");
  const sizeQuery = search.get("size") as GarmentSize | null;

  const initialColor =
    product.colorways.find((c) => c.id === colorQuery) ??
    product.colorways.find((c) => c.id === product.defaultColorId) ??
    product.colorways[0];

  const [colorId, setColorId] = useState(initialColor.id);
  const [size, setSize] = useState<GarmentSize>(
    sizeQuery && product.sizes.includes(sizeQuery) ? sizeQuery : product.sizes[1] ?? product.sizes[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<string>(initialColor.image ?? product.gallery[0]);
  const [wilayaCode, setWilayaCode] = useState("31");
  const [deliveryMode, setDeliveryMode] = useState<"domicile" | "stopdesk">("domicile");
  const [added, setAdded] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [restockContact, setRestockContact] = useState("");
  const [restockSent, setRestockSent] = useState(false);
  const [restockError, setRestockError] = useState<string | null>(null);
  const [restockSubmitting, setRestockSubmitting] = useState(false);

  const resolvedColor =
    product.colorways.find((c) => c.id === colorId) ??
    product.colorways.find((c) => c.id === product.defaultColorId) ??
    product.colorways[0];
  const activeColor = resolvedColor;
  const displayImage = product.gallery.includes(activeImage)
    ? activeImage
    : activeColor.image ?? product.gallery[0];
  const copy = getProductCopy(product, locale);
  const activeColorLabel = getColorwayLabel(activeColor, locale);
  const sizingMode = getCategorySizingMode(product.category, categories);
  const isOneSize =
    sizingMode !== "apparel" ||
    (product.sizes.length === 1 && product.sizes[0] === "ONE_SIZE");
  const effectiveSize: GarmentSize = isOneSize
    ? product.sizes[0] ?? "ONE_SIZE"
    : product.sizes.includes(size)
      ? size
      : product.sizes[1] ?? product.sizes[0] ?? "M";
  const categoryLabel = getCategoryLabel(product.category, categories, locale);
  const activeMeasurement =
    BOXY_HOODIE_MEASUREMENTS.find((m) => m.size === effectiveSize) ?? BOXY_HOODIE_MEASUREMENTS[1];
  const availability = getProductAvailability(product, activeColor);
  const isAvailable = availability === "available";
  const isArchive = product.status === "archive";
  const firstInStockColor = product.colorways.find((c) => c.inStock);

  const handleSelectColor = (c: (typeof product.colorways)[number]) => {
    setColorId(c.id);
    setActiveImage(c.image);
    setRestockSent(false);
  };

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectedWilaya = wilayas.find((w) => w.code === wilayaCode) ?? wilayas[30];
  const effectiveMode =
    deliveryMode === "stopdesk" && selectedWilaya.stopdesk === null ? "domicile" : deliveryMode;
  const shippingFee =
    effectiveMode === "stopdesk" && selectedWilaya.stopdesk !== null
      ? selectedWilaya.stopdesk
      : selectedWilaya.domicile;

  const qtySubtotal = product.priceDzd * quantity;
  const qtyBundleDiscount = quantity >= 2 ? 400 : 0;
  const qtyNetPrice = Math.max(0, qtySubtotal - qtyBundleDiscount);

  const handleAdd = (goCheckout = false) => {
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        title: isAvailable
          ? product.title
          : `${product.title} (${t3(locale, "Made to order", "Sur demande", "عند الطلب")})`,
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
      router.push(`/${locale}/checkout?wilaya=${wilayaCode}&mode=${effectiveMode}`);
      return;
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleRestock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (restockSubmitting) return;
    const raw = restockContact.trim();
    const isPhone = isValidAlgerianPhone(raw);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
    if (!isPhone && !isEmail) {
      setRestockError(
        t3(
          locale,
          "Enter a valid Algerian mobile number (05/06/07) or email.",
          "Entrez un numéro algérien (05/06/07) ou un e-mail valide.",
          "أدخل رقم هاتف جزائري (05/06/07) أو بريد إلكتروني صحيح."
        )
      );
      return;
    }

    const contact = isPhone ? sanitizeAlgerianPhone(raw) : raw.toLowerCase();
    setRestockError(null);
    setRestockSubmitting(true);

    try {
      const res = await fetch("/api/vip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact,
          type: "restock",
          productTitle: product.title,
          colorName: activeColorLabel,
          size: effectiveSize,
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setRestockError(
          data?.error ??
            t3(
              locale,
              "Unable to register right now.",
              "Inscription impossible pour le moment.",
              "تعذر التسجيل حالياً."
            )
        );
        return;
      }

      addVipLead({
        id: data?.lead?.id ?? `RST-${Date.now().toString(36).toUpperCase()}`,
        contact,
        type: "restock",
        productTitle: product.title,
        colorName: activeColorLabel,
        size,
        createdAt: new Date().toISOString(),
      });

      setRestockSent(true);
      setRestockContact("");
    } catch {
      setRestockError(
        t3(
          locale,
          "Network error - please try again.",
          "Erreur réseau - réessayez.",
          "خطأ في الشبكة."
        )
      );
    } finally {
      setRestockSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-14 pb-24 lg:pb-14 overflow-x-clip">
      <Link
        href={product.status === "archive" ? `/${locale}/archive` : `/${locale}/drops`}
        className="mb-6 sm:mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted hover:text-emerald-brand"
      >
        {locale === "ar" ? <ArrowRight className="h-3.5 w-3.5" /> : <ArrowLeft className="h-3.5 w-3.5" />}
        <span>
          {product.status === "archive"
            ? t3(locale, "Back to Archive", "Retour à l'Archive", "العودة للأرشيف")
            : dict.pdp.backToDrops}
        </span>
      </Link>

      <div className="grid gap-8 sm:gap-10 lg:grid-cols-12">
        {/* Left Gallery */}
        <div className="min-w-0 lg:col-span-6 space-y-3">
          <div className="overflow-hidden rounded-3xl border border-hairline bg-surface aspect-[4/4.6]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={displayImage}
                src={displayImage}
                alt={`${product.title} ${activeColor.nameFr}`}
                fetchPriority="high"
                decoding="sync"
                initial={{ opacity: 0.35, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
          <div className="flex w-full gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {product.gallery.map((img) => (
              <button
                key={img}
                type="button"
                onClick={() => setActiveImage(img)}
                className={cn(
                  "h-20 w-16 shrink-0 overflow-hidden rounded-xl border transition-all cursor-pointer",
                  activeImage === img || (!product.gallery.includes(activeImage) && displayImage === img)
                    ? "border-emerald-brand ring-2 ring-emerald-brand/30"
                    : "border-hairline opacity-75 hover:opacity-100"
                )}
              >
                <img
                  src={img}
                  alt={product.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right Sticky Specs & Commerce */}
        <div className="min-w-0 lg:col-span-6 space-y-6 sm:space-y-7 lg:sticky lg:top-24 lg:self-start">
          <div className="space-y-3 border-b border-hairline pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <AvailabilityBadge state={availability} locale={locale} />
              <Badge variant="lilac">{product.collection}</Badge>
              <Badge variant="outline">{product.gsm} GSM</Badge>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4">
              <h1 className="font-display text-2xl min-[400px]:text-3xl sm:text-5xl font-extrabold tracking-tight break-words">
                {product.title}
              </h1>
              <span className="font-mono text-xl sm:text-2xl font-bold text-emerald-brand tabular-nums shrink-0">
                {formatDZD(product.priceDzd, locale)}
              </span>
            </div>

            <p className="text-sm text-muted leading-relaxed">
              {copy.description}
            </p>
          </div>

          {/* Colorway Picker */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
              <span className="font-sans font-medium text-muted">
                {dict.drop.selectColor} :{" "}
                <strong className="font-sans font-semibold text-ink">
                  {activeColorLabel}
                </strong>
              </span>
              <span className="font-sans text-xs text-muted">
                {product.colorways.length}{" "}
                {locale === "fr"
                  ? product.colorways.length === 1
                    ? "coloris disponible"
                    : "coloris disponibles"
                  : locale === "en"
                    ? product.colorways.length === 1
                      ? "colorway available"
                      : "colorways available"
                    : dict.drop.colorsAvailable}
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {product.colorways.map((c) => {
                const cLabel = getColorwayLabel(c, locale);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectColor(c)}
                    title={`${cLabel}${!c.inStock ? t3(locale, " (Sold out)", " (Épuisé)", " (غير متوفر)") : ""}`}
                    className={cn(
                      "relative h-8 w-8 rounded-full border transition-transform cursor-pointer",
                      c.id === colorId
                        ? "scale-110 border-emerald-brand ring-2 ring-emerald-brand ring-offset-2 ring-offset-canvas"
                        : "border-black/20 hover:scale-105",
                      !c.inStock && "opacity-45"
                    )}
                    style={{ backgroundColor: c.hex }}
                  >
                    {!c.inStock && (
                      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="h-[1.5px] w-6 rotate-45 bg-ink/80" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector + Prominent Guide Trigger & Live Fit Readout */}
          {isOneSize ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-hairline bg-elevated px-4 py-3 text-xs sm:text-sm">
              <div className="space-y-0.5">
                <span className="font-sans text-xs font-semibold text-muted block">
                  {t3(locale, "Size & Format", "Taille & Format", "المقاس والحجم")}
                </span>
                <span className="text-xs text-ink">
                  {categoryLabel} • {copy.fit}
                </span>
              </div>
              <span className="inline-flex items-center rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-brand">
                {formatSizeLabel(effectiveSize, locale)}
              </span>
            </div>
          ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-sans text-xs sm:text-sm font-semibold text-muted">
                {dict.drop.selectSize}
              </span>
              <button
                type="button"
                onClick={() => setConciergeOpen(true)}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-3.5 py-1.5 font-sans text-xs font-semibold text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors cursor-pointer"
              >
                <Ruler className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {t3(
                    locale,
                    "Size Guide & Fit Finder (cm/kg)",
                    "Guide & Calculateur (cm/kg)",
                    "دليل المقاس (سم/كغ)"
                  )}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={cn(
                    "min-h-11 rounded-full border py-2.5 font-mono text-sm font-semibold transition-all cursor-pointer",
                    effectiveSize === s
                      ? "border-emerald-brand bg-emerald-brand text-emerald-ink shadow-xs"
                      : "border-hairline bg-elevated hover:border-emerald-brand"
                  )}
                >
                  {formatSizeLabel(s, locale)}
                </button>
              ))}
            </div>

            {/* Dynamic Selected-Size Measurements Readout (Zero-scroll confidence) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-hairline bg-surface/65 px-4 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span className="font-mono font-bold text-emerald-brand">
                  {activeMeasurement.size}
                </span>
                <span dir="ltr" className="font-mono text-ink font-medium">
                  {activeMeasurement.chestCm} × {activeMeasurement.lengthCm} cm
                </span>
                <span className="text-muted">•</span>
                <span dir="ltr" className="text-muted">
                  {activeMeasurement.heightRange} / {activeMeasurement.weightRangeKg}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("sizing");
                  document.getElementById("sizing")?.scrollIntoView({ behavior: "smooth", block: "center" });
                }}
                className="font-sans text-[11px] font-semibold text-emerald-brand underline-offset-4 hover:underline cursor-pointer"
              >
                {t3(locale, "Full size chart", "Tableau complet", "كل المقاسات")}
              </button>
            </div>
          </div>
          )}

          {/* Quantity Selector + Live Bundle Pricing */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-hairline bg-elevated px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="font-sans text-xs sm:text-sm font-semibold text-muted">
                {t3(locale, "Quantity", "Quantité", "الكمية")}
              </span>
              <QuantityStepper
                value={quantity}
                onChange={setQuantity}
                min={1}
                max={20}
                ariaLabelDecrease={t3(locale, "Decrease quantity", "Diminuer la quantité", "تقليل الكمية")}
                ariaLabelIncrease={t3(locale, "Increase quantity", "Augmenter la quantité", "زيادة الكمية")}
              />
            </div>

            <div className="flex items-center gap-2.5 text-end">
              {qtyBundleDiscount > 0 && (
                <span className="rounded-full bg-emerald-brand/14 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-brand">
                  -{formatDZD(qtyBundleDiscount, locale)}{" "}
                  {t3(locale, "BUNDLE", "PACK", "باك")}
                </span>
              )}
              <div className="font-mono">
                {qtyBundleDiscount > 0 && (
                  <span className="me-1.5 text-xs text-muted line-through tabular-nums">
                    {formatDZD(qtySubtotal, locale)}
                  </span>
                )}
                <span className="text-sm sm:text-base font-bold text-emerald-brand">
                  <AnimatedPrice amountDzd={qtyNetPrice} locale={locale} />
                </span>
              </div>
            </div>
          </div>

          {/* Compact Shipping Summary Strip (Full 69-Wilaya Simulator stays in bottom Tarifs ZR tab) */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-hairline bg-surface/55 px-4 py-3 text-xs">
            <span className="inline-flex items-center gap-2 text-ink font-medium">
              <Truck className="h-4 w-4 text-emerald-brand shrink-0" />
              <span>
                {t3(
                  locale,
                  `ZR Express 69 wilayas from 300 DZD (${selectedWilaya.code}: ${formatDZD(shippingFee, locale)})`,
                  `ZR Express 69 wilayas dès 300 DA (${selectedWilaya.code} : ${formatDZD(shippingFee, locale)})`,
                  "توصيل ZR Express لـ 69 ولاية ابتداءً من 300 دج"
                )}
              </span>
            </span>
            <button
              type="button"
              onClick={() => {
                setActiveTab("delivery");
                document.getElementById("sizing")?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="font-mono text-[11px] font-semibold text-emerald-brand hover:underline underline-offset-4 cursor-pointer"
            >
              {t3(locale, "Check your wilaya ↓", "Simuler ma wilaya ↓", "حاسبة ولايتك ↓")}
            </button>
          </div>

          {/* Clean, Non-Contradictory Purchase Actions */}
          <div className="space-y-3.5">
            {isAvailable ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button variant="emerald" size="lg" onClick={() => handleAdd(true)}>
                  <ShoppingBag className="h-4 w-4 shrink-0" />
                  <span>{dict.drop.quickOrder}</span>
                </Button>

                <Button variant="tinted" size="lg" onClick={() => handleAdd(false)}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={added ? "ok" : "bag"}
                      initial={{ scale: 0.65, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.65, opacity: 0 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                      className="inline-flex items-center"
                    >
                      {added ? <Check className="h-4 w-4 shrink-0" /> : <ShoppingBag className="h-4 w-4 shrink-0" />}
                    </motion.span>
                  </AnimatePresence>
                  <span>
                    {added
                      ? t3(locale, "Added!", "Ajouté !", "أُضيفت ✓")
                      : dict.drop.addToBag}
                  </span>
                </Button>
              </div>
            ) : isArchive ? (
              <div className="space-y-3">
                <div className="rounded-2xl border border-lilac/60 bg-lilac/18 px-4 py-3 text-xs text-ink flex items-start gap-2.5">
                  <Bell className="h-4 w-4 text-emerald-brand shrink-0 mt-0.5" />
                  <span>
                    {t3(
                      locale,
                      "Archive piece made to order. Place your order directly and our Oran team will call to confirm production and timing.",
                      "Pièce d'archive produite sur demande. Commandez directement : notre équipe vous appelle pour confirmer la disponibilité.",
                      "قطعة أرشيف متاحة للطلب الخاص. قدّم طلبك وسيتصل بك فريق وهران لتأكيد التصنيع والتوفر."
                    )}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Button variant="emerald" size="lg" onClick={() => handleAdd(true)}>
                    <ShoppingBag className="h-4 w-4 shrink-0" />
                    <span>{t3(locale, "Order Now", "Commander", "طلب خاص")}</span>
                  </Button>
                  <Link href={`/${locale}/drops`} className="block">
                    <Button variant="tinted" size="lg" className="w-full">
                      <span>{t3(locale, "View In-Stock Pieces", "Voir le Stock Actif", "تصفح المتوفر فوراً")}</span>
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-signal/35 bg-surface/65 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-signal">
                    {t3(
                      locale,
                      `${activeColorLabel} is temporarily sold out.`,
                      `Coloris ${activeColorLabel} temporairement épuisé.`,
                      `اللون (${activeColorLabel}) غير متوفر حالياً.`
                    )}
                  </p>
                  {firstInStockColor && (
                    <button
                      type="button"
                      onClick={() => handleSelectColor(firstInStockColor)}
                      className="font-mono text-[11px] font-semibold text-emerald-brand hover:underline cursor-pointer"
                    >
                      {t3(
                        locale,
                        `Switch to ${getColorwayLabel(firstInStockColor, locale)}`,
                        `Passer à ${getColorwayLabel(firstInStockColor, locale)}`,
                        `تبديل إلى ${getColorwayLabel(firstInStockColor, locale)}`
                      )}
                    </button>
                  )}
                </div>
                {restockSent ? (
                  <p className="font-mono text-xs text-emerald-brand">
                    ✓{" "}
                    {t3(
                      locale,
                      "Saved - we will notify you as soon as this color restocks.",
                      "Numéro enregistré - prévenu en priorité au réassort.",
                      "تم تسجيل رقمك، سنتواصل معك فور توفرها."
                    )}
                  </p>
                ) : (
                  <form onSubmit={handleRestock} className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={restockContact}
                      onChange={(e) => setRestockContact(e.target.value)}
                      placeholder={t3(
                        locale,
                        "Your WhatsApp (05/06/07) for restock alert...",
                        "Votre WhatsApp (05/06/07) pour alerte...",
                        "رقم واتساب (05/06/07) للتنبيه..."
                      )}
                      className="h-11 min-h-11 w-full sm:w-auto sm:flex-1 sm:min-w-0 rounded-full border border-hairline bg-canvas px-4 text-xs sm:text-sm focus:border-emerald-brand focus:outline-none"
                    />
                    <Button
                      type="submit"
                      variant="emerald"
                      size="md"
                      className="w-full sm:w-auto"
                      disabled={restockSubmitting}
                    >
                      {t3(locale, "Notify Me on Restock", "Prévenir au réassort", "نبهني عند التوفر")}
                    </Button>
                  </form>
                )}
                {restockError && !restockSent && (
                  <p className="text-xs text-signal">{restockError}</p>
                )}
              </div>
            )}

            {/* Crystal-Clear Non-Technical Buyer Reassurance */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 rounded-2xl border border-hairline bg-surface/55 px-4 py-2.5 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5 text-ink font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-brand shrink-0" />
                {t3(locale, "Inspect before paying", "Vérification avant paiement", "المعاينة قبل الدفع")}
              </span>
              <span>•</span>
              <span>
                {t3(locale, "No bank card needed", "Sans carte bancaire", "بدون بطاقة بنكية")}
              </span>
              <span>•</span>
              <span>
                {t3(
                  locale,
                  `-${formatDZD(400, locale)} for 2+ pieces`,
                  `-${formatDZD(400, locale)} dès 2 pièces`,
                  "خصم 400 دج لقطعتين+"
                )}
              </span>
            </div>
          </div>

          {/* Animated Tabs: Specs / Interactive Sizing Matrix / ZR Express Estimator */}
          <Tabs.Root
            value={isOneSize && activeTab === "sizing" ? "specs" : activeTab}
            onValueChange={(v) => setActiveTab(v as typeof activeTab)}
            id="sizing"
            className="min-w-0 rounded-3xl border border-hairline bg-elevated p-4 sm:p-5"
          >
            <Tabs.List className={cn("grid gap-1 rounded-full bg-surface p-1.5 mb-5", isOneSize ? "grid-cols-2" : "grid-cols-3")}>
              {[
                {
                  id: "specs" as const,
                  label: t3(locale, "Specs", "Matière", "المواصفات"),
                },
                ...(!isOneSize
                  ? [
                      {
                        id: "sizing" as const,
                        label: t3(locale, "Sizing", "Tailles", "المقاسات"),
                      },
                    ]
                  : []),
                {
                  id: "delivery" as const,
                  label: t3(locale, "ZR Delivery", "Tarifs ZR", "التوصيل ZR"),
                },
              ].map((t) => {
                const currentTab = isOneSize && activeTab === "sizing" ? "specs" : activeTab;
                const isActive = currentTab === t.id;
                return (
                  <Tabs.Trigger
                    key={t.id}
                    value={t.id}
                    className={cn(
                      "relative z-10 rounded-full px-2.5 py-2.5 font-sans text-xs font-medium whitespace-nowrap text-center transition-colors cursor-pointer",
                      isActive ? "text-emerald-ink font-semibold" : "text-muted hover:text-ink"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pdp-info-tab"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 -z-10 rounded-full bg-emerald-brand shadow-xs"
                      />
                    )}
                    <span>{t.label}</span>
                  </Tabs.Trigger>
                );
              })}
            </Tabs.List>

            <Tabs.Content value="specs" className="hovest-tab-content space-y-2.5 text-xs sm:text-sm">
              <div className="rounded-2xl border border-hairline/70 bg-surface/45 px-4 py-3 space-y-1">
                <p className="font-sans text-xs font-semibold text-emerald-brand">
                  {t3(locale, "Fabric & Weight", "Tissu & Grammage", "النسيج والوزن")}
                </p>
                <p className="text-ink leading-relaxed">
                  {copy.fabric}
                </p>
              </div>
              <div className="rounded-2xl border border-hairline/70 bg-surface/45 px-4 py-3 space-y-1">
                <p className="font-sans text-xs font-semibold text-emerald-brand">
                  {t3(locale, "Silhouette & Fit", "Coupe", "القصّة")}
                </p>
                <p className="text-ink leading-relaxed">
                  {copy.fit}
                </p>
              </div>
              <div className="rounded-2xl border border-lilac/50 bg-lilac/15 px-4 py-3 text-xs text-ink">
                {dict.bag.packagingNote}
              </div>
            </Tabs.Content>

            {!isOneSize && (
            <Tabs.Content value="sizing" className="hovest-tab-content min-w-0 space-y-2.5">
              <div className="grid grid-cols-1 gap-2">
                {BOXY_HOODIE_MEASUREMENTS.map((row) => {
                  const selected = row.size === effectiveSize;
                  return (
                    <button
                      key={row.size}
                      type="button"
                      onClick={() => setSize(row.size)}
                      className={cn(
                        "w-full rounded-2xl border p-3.5 text-start transition-colors cursor-pointer",
                        selected
                          ? "border-emerald-brand bg-emerald-brand/10"
                          : "border-hairline/80 bg-surface/40 hover:border-emerald-brand/50"
                      )}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-hairline/60">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold",
                              selected
                                ? "bg-emerald-brand text-emerald-ink"
                                : "bg-surface text-ink border border-hairline"
                            )}
                          >
                            {row.size}
                          </span>
                          <span dir="ltr" className="font-mono text-[11px] text-muted">
                            {row.heightRange} • {row.weightRangeKg}
                          </span>
                        </div>

                        {selected && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-emerald-brand">
                            <Check className="h-3.5 w-3.5" />
                            <span>{t3(locale, "Selected", "Choisi", "محدد")}</span>
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-2.5 text-center">
                        <div className="rounded-xl bg-canvas/70 px-2 py-1.5">
                          <p className="font-sans text-[11px] font-medium text-muted">{dict.pdp.chestCol}</p>
                          <p dir="ltr" className="font-mono text-xs font-bold text-ink mt-0.5">
                            {row.chestCm} cm
                          </p>
                        </div>
                        <div className="rounded-xl bg-canvas/70 px-2 py-1.5">
                          <p className="font-sans text-[11px] font-medium text-muted">{dict.pdp.lengthCol}</p>
                          <p dir="ltr" className="font-mono text-xs font-bold text-ink mt-0.5">
                            {row.lengthCm} cm
                          </p>
                        </div>
                        <div className="rounded-xl bg-canvas/70 px-2 py-1.5">
                          <p className="font-sans text-[11px] font-medium text-muted">{dict.pdp.shoulderCol}</p>
                          <p dir="ltr" className="font-mono text-xs font-bold text-ink mt-0.5">
                            {row.shoulderCm} cm
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setConciergeOpen(true)}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-emerald-brand/35 bg-emerald-brand/12 px-5 py-3 text-xs sm:text-sm font-semibold text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors cursor-pointer"
              >
                <Ruler className="h-4 w-4 shrink-0" />
                <span>{dict.hero.fitHelperLink}</span>
              </button>
            </Tabs.Content>
            )}

            <Tabs.Content value="delivery" className="hovest-tab-content space-y-4">
              <div className="flex items-center justify-between text-xs text-muted">
                <span className="flex items-center gap-1.5 font-sans font-medium">
                  <Truck className="h-3.5 w-3.5 text-emerald-brand" />
                  {dict.pdp.estimatorTitle}
                </span>
                <span className="font-mono">
                  {selectedWilaya.etaDays.endsWith("h")
                    ? selectedWilaya.etaDays
                    : `${selectedWilaya.etaDays} ${t3(locale, "d", "j", "أيام")}`}
                </span>
              </div>

              <HovestSelect
                id="pdp-wilaya"
                value={wilayaCode}
                onChange={setWilayaCode}
                isRtl={locale === "ar"}
                searchPlaceholder={t3(locale, "Search wilaya...", "Rechercher wilaya...", "ابحث عن الولاية...")}
                ariaLabel={dict.pdp.estimatorTitle}
                options={wilayas.map((w) => ({
                  value: w.code,
                  badge: w.code,
                  label: getWilayaLabel(w, locale),
                  meta: w.stopdesk !== null ? formatDZD(w.stopdesk, locale) : formatDZD(w.domicile, locale),
                  keywords: `${w.nameFr} ${w.nameAr} ${getWilayaLabel(w, "en")}`,
                }))}
              />

              <DeliveryModeCards
                locale={locale}
                value={effectiveMode}
                onChange={setDeliveryMode}
                domicilePrice={selectedWilaya.domicile}
                stopdeskPrice={selectedWilaya.stopdesk}
              />

              <div className="flex items-center justify-between border-t border-hairline pt-3 text-sm font-semibold">
                <span>{dict.pdp.estTotal}</span>
                <span className="font-mono text-emerald-brand">
                  {formatDZD(qtyNetPrice + shippingFee, locale)}
                </span>
              </div>
            </Tabs.Content>
          </Tabs.Root>
        </div>
      </div>

      {/* Mobile Sticky Quick Buy Bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-canvas/95 backdrop-blur-xl px-4 py-3 shadow-2xl lg:hidden"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="h-4 w-4 shrink-0 rounded-full border border-hairline"
                style={{ backgroundColor: activeColor.hex }}
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-bold">
                  {product.title} • {formatSizeLabel(effectiveSize, locale)} {quantity > 1 ? `×${quantity}` : ""}
                </p>
                <p className="font-mono text-[11px] font-semibold text-emerald-brand">
                  {formatDZD(qtyNetPrice, locale)}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Button variant="emerald" size="sm" onClick={() => handleAdd(true)}>
                {isAvailable
                  ? dict.drop.quickOrder
                  : t3(locale, "Order Now", "Commander", "اطلب الآن")}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 font-mono text-xs text-muted">LOADING...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
