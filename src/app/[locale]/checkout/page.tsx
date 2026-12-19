"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Check, CheckCircle2, Loader2, PhoneCall, RotateCcw, ShieldCheck, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { formatSizeLabel, getColorwayLabel } from "@/data/catalog";
import { getWilayaLabel } from "@/data/wilayas";
import { EASE_OUT_EXPO, SPRING_FLOATING, SPRING_TACTILE } from "@/lib/motion";
import { useHovestStore, type CustomerOrder } from "@/lib/store/hovest-store";
import {
  formatDZD,
  isValidAlgerianPhone,
  sanitizeAlgerianPhone,
} from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HovestSelect } from "@/components/ui/hovest-select";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { DeliveryModeCards } from "@/components/storefront/delivery-mode-cards";
import { AtelierTicket } from "@/components/storefront/atelier-ticket";
import { AnimatedPrice } from "@/components/motion/micro-interactions";

function CheckoutContent() {
  const params = useParams<{ locale: string }>();
  const search = useSearchParams();
  const locale: Locale = isValidLocale(params.locale) ? params.locale : "en";
  const dict = DICTIONARIES[locale];
  const isRtl = locale === "ar";

  const cart = useHovestStore((s) => s.cart);
  const products = useHovestStore((s) => s.products);
  const wilayas = useHovestStore((s) => s.wilayas);
  const addOrder = useHovestStore((s) => s.addOrder);
  const clearCart = useHovestStore((s) => s.clearCart);
  const addToCart = useHovestStore((s) => s.addToCart);
  const updateQty = useHovestStore((s) => s.updateQty);
  const removeFromCart = useHovestStore((s) => s.removeFromCart);
  const lastRemovedItem = useHovestStore((s) => s.lastRemovedItem);
  const restoreLastRemoved = useHovestStore((s) => s.restoreLastRemoved);
  const dismissUndo = useHovestStore((s) => s.dismissUndo);
  const promoCodes = useHovestStore((s) => s.promoCodes);
  const incrementPromoUsage = useHovestStore((s) => s.incrementPromoUsage);
  const savedCustomer = useHovestStore((s) => s.savedCustomer);
  const setSavedCustomer = useHovestStore((s) => s.setSavedCustomer);

  const initialWilaya = search.get("wilaya");
  const initialMode = search.get("mode") === "stopdesk" ? "stopdesk" : "domicile";
  const [customerName, setCustomerName] = useState(() => savedCustomer?.customerName ?? "");
  const [phone, setPhone] = useState(() => savedCustomer?.phone ?? "");
  const [wilayaCode, setWilayaCode] = useState(() => {
    if (initialWilaya && wilayas.some((w) => w.code === initialWilaya)) return initialWilaya;
    if (savedCustomer?.wilayaCode && wilayas.some((w) => w.code === savedCustomer.wilayaCode)) {
      return savedCustomer.wilayaCode;
    }
    return "31";
  });
  const [commune, setCommune] = useState(() => savedCustomer?.commune ?? "");
  const [deliveryMode, setDeliveryMode] = useState<"domicile" | "stopdesk">(() =>
    search.get("mode")
      ? initialMode
      : savedCustomer?.deliveryMode ?? initialMode
  );
  const [notes, setNotes] = useState("");
  const [showNotes, setShowNotes] = useState(false);
  const [promoInput, setPromoInput] = useState("");
  const [showPromo, setShowPromo] = useState(false);

  useEffect(() => {
    return useHovestStore.persist.onFinishHydration((state) => {
      const sc = state.savedCustomer;
      if (!sc) return;
      setCustomerName((prev) => prev || sc.customerName || "");
      setPhone((prev) => prev || sc.phone || "");
      setCommune((prev) => prev || sc.commune || "");
      if (!initialWilaya && sc.wilayaCode) setWilayaCode(sc.wilayaCode);
      if (!search.get("mode") && sc.deliveryMode) setDeliveryMode(sc.deliveryMode);
    });
  }, [initialWilaya, search]);
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorShake, setErrorShake] = useState(0);
  const [confirmedOrder, setConfirmedOrder] = useState<CustomerOrder | null>(null);

  const getPrice = (productId: string) =>
    products.find((p) => p.id === productId)?.priceDzd ?? 3800;

  const subtotal = cart.reduce((s, item) => s + getPrice(item.productId) * item.quantity, 0);
  const totalQty = cart.reduce((s, item) => s + item.quantity, 0);
  const bundleDiscount = totalQty >= 2 ? 400 : 0;

  const activePromo = promoCodes.find((p) => p.code === appliedPromoCode && p.active);
  const promoDiscount = activePromo
    ? activePromo.discountType === "percent"
      ? Math.round((subtotal * activePromo.value) / 100)
      : activePromo.value
    : 0;

  const totalDiscount = Math.min(subtotal, bundleDiscount + promoDiscount);

  const selectedWilaya = wilayas.find((w) => w.code === wilayaCode) ?? wilayas[30];
  const effectiveMode =
    deliveryMode === "stopdesk" && selectedWilaya.stopdesk === null ? "domicile" : deliveryMode;
  const shippingFee =
    effectiveMode === "stopdesk" && selectedWilaya.stopdesk !== null
      ? selectedWilaya.stopdesk
      : selectedWilaya.domicile;
  const totalCod = Math.max(0, subtotal - totalDiscount) + shippingFee;

  const handleApplyPromo = () => {
    const clean = promoInput.trim().toUpperCase();
    const found = promoCodes.find((p) => p.code === clean && p.active);
    if (!found) {
      setPromoError(dict.checkout.promoInvalid);
      return;
    }
    setPromoError(null);
    setAppliedPromoCode(found.code);
  };

  const nameValid = customerName.trim().length >= 2;
  const phoneValid = isValidAlgerianPhone(phone);
  const communeValid = commune.trim().length >= 2;
  const completedSteps = Number(nameValid) + Number(phoneValid) + Number(communeValid);
  const formReady = Boolean(nameValid && phoneValid && communeValid && cart.length > 0);

  const triggerError = (msg: string, focusId?: string) => {
    setErrorMsg(msg);
    setErrorShake((k) => k + 1);
    if (focusId) document.getElementById(focusId)?.focus();
  };

  const handleSubmitOrder = async () => {
    if (submitting) return;
    if (cart.length === 0) {
      triggerError(dict.bag.emptyTitle);
      return;
    }
    if (!nameValid) {
      triggerError(
        t3(
          locale,
          "Please enter your full name (e.g. Amine Benali).",
          "Veuillez entrer votre nom complet (ex : Amine Benali).",
          "يرجى كتابة اسمك الكامل للمتابعة."
        ),
        "checkout-name"
      );
      return;
    }
    if (!phoneValid) {
      triggerError(dict.checkout.phoneError, "checkout-phone");
      return;
    }
    if (!communeValid) {
      triggerError(
        t3(
          locale,
          "Please enter your city or street address.",
          "Veuillez indiquer votre commune ou adresse.",
          "يرجى إدخال البلدية أو العنوان."
        ),
        "checkout-commune"
      );
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);

    try {
      const payload = {
        customerName: customerName.trim(),
        phone: sanitizeAlgerianPhone(phone),
        wilayaCode: selectedWilaya.code,
        wilayaName: getWilayaLabel(selectedWilaya, locale),
        commune: commune.trim(),
        deliveryMode: effectiveMode,
        shippingDzd: shippingFee,
        subtotalDzd: subtotal,
        discountDzd: totalDiscount > 0 ? totalDiscount : undefined,
        promoCode: activePromo?.code ?? (bundleDiscount > 0 ? "PACK2" : undefined),
        totalDzd: totalCod,
        notes: notes.trim() || undefined,
        items: cart,
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(
          data.error ??
            t3(
              locale,
              "Unable to submit order.",
              "Erreur lors de l'envoi.",
              "تعذر إرسال الطلب."
            )
        );
        setSubmitting(false);
        return;
      }

      if (activePromo) incrementPromoUsage(activePromo.code);

      const serverOrder = data.order as CustomerOrder | undefined;
      const saved: CustomerOrder = serverOrder ?? {
        id: data.orderId,
        createdAt: new Date().toISOString(),
        ...payload,
        status: "pending_confirmation",
      };

      addOrder(saved);
      setSavedCustomer({
        customerName: payload.customerName,
        phone: payload.phone,
        wilayaCode: payload.wilayaCode,
        commune: payload.commune,
        deliveryMode: effectiveMode,
      });
      clearCart();
      setConfirmedOrder(saved);
    } catch {
      setErrorMsg(
        t3(
          locale,
          "Network error - please try again.",
          "Erreur réseau - veuillez réessayer.",
          "خطأ في الشبكة - حاول مجدداً."
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-xl px-4 py-10 sm:px-6 sm:py-14 space-y-6 overflow-x-clip">
        <div className="text-center space-y-2.5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-lilac text-[#111211]">
            <CheckCircle2 className="h-6 w-6 text-emerald-brand" />
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
            {dict.checkout.successTitle}
          </h1>
          <p className="text-xs sm:text-sm text-muted max-w-md mx-auto leading-relaxed">
            {dict.checkout.successDesc}
          </p>
        </div>

        {/* HOVEST™ Atelier Thermal Receipt Ticket gliding out of slot */}
        <AtelierTicket
          order={confirmedOrder}
          locale={locale}
          dict={dict}
          animatePrint
          footerSlot={
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
              <Link
                href={`/${locale}/track?code=${encodeURIComponent(confirmedOrder.id)}&phone=${encodeURIComponent(confirmedOrder.phone)}`}
                className="w-full sm:w-auto"
              >
                <Button variant="emerald" size="md" className="w-full sm:w-auto">
                  {dict.checkout.trackOrderBtn}
                </Button>
              </Link>
              <Link href={`/${locale}`} className="w-full sm:w-auto">
                <Button variant="outline" size="md" className="w-full sm:w-auto">
                  {dict.checkout.continueShopping}
                </Button>
              </Link>
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-16 overflow-x-clip">
      <div className="mb-7 sm:mb-9 space-y-2 border-b border-hairline pb-5">
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight">
          {dict.checkout.title}
        </h1>
        <p className="max-w-2xl text-xs sm:text-sm text-muted">{dict.checkout.subtitle}</p>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl border border-hairline bg-elevated p-10 text-center space-y-4">
          <p className="font-display text-xl font-bold">{dict.bag.emptyTitle}</p>
          <p className="text-sm text-muted">{dict.bag.emptyDesc}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Button
              variant="emerald"
              onClick={() => {
                const flagship = products[0];
                const c = flagship.colorways[0];
                addToCart({
                  productId: flagship.id,
                  slug: flagship.slug,
                  title: flagship.title,
                  colorId: c.id,
                  colorNameEn: c.nameEn,
                  colorNameFr: c.nameFr,
                  colorNameAr: c.nameAr,
                  colorHex: c.hex,
                  size: "L",
                  image: c.image,
                });
              }}
            >
              + URBAN LEGACY (L) • {formatDZD(products[0].priceDzd, locale)}
            </Button>
            <Link href={`/${locale}/drops`}>
              <Button variant="outline">{dict.nav.drops}</Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:gap-10 lg:grid-cols-12">
          {/* Mobile Quick Order Recap Strip (visible above form so phone shoppers see items & total immediately) */}
          <div className="lg:hidden rounded-2xl border border-emerald-brand/30 bg-elevated px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-brand/12 text-emerald-brand">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-ink truncate">
                  {totalQty}{" "}
                  {t3(
                    locale,
                    totalQty > 1 ? "items" : "item",
                    totalQty > 1 ? "articles" : "article",
                    totalQty > 1 ? "قطع" : "قطعة"
                  )}
                  {" • "}
                  <span className="text-emerald-brand font-mono">{formatDZD(totalCod, locale)}</span>
                </p>
                <p className="text-[11px] text-muted truncate">
                  {cart.map((c) => `${c.quantity}× ${c.title} (${formatSizeLabel(c.size, locale)})`).join(", ")}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                document.getElementById("checkout-summary-card")?.scrollIntoView({ behavior: "smooth" })
              }
              className="shrink-0 rounded-full border border-hairline bg-surface px-3 py-1.5 font-mono text-[10px] font-semibold text-emerald-brand cursor-pointer"
            >
              {t3(locale, "Details ↓", "Détails ↓", "التفاصيل ↓")}
            </button>
          </div>

          {/* Left Form */}
          <div className="min-w-0 lg:col-span-7 space-y-6 rounded-3xl border border-hairline bg-elevated p-4 sm:p-8">
            {/* Subtle Form Completion Progress Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
                <span>
                  {t3(locale, "Order progress", "Progression commande", "تقدم المعلومات")}
                </span>
                <span className="text-emerald-brand font-bold">{completedSteps}/3</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                <motion.div
                  initial={false}
                  animate={{ width: `${(completedSteps / 3) * 100}%` }}
                  transition={SPRING_FLOATING}
                  className="h-full rounded-full bg-emerald-brand"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="min-w-0 space-y-1.5">
                <span className="flex items-center justify-between font-sans text-xs font-semibold text-muted">
                  <span>{dict.checkout.fullName} *</span>
                  {nameValid && (
                    <motion.span
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={SPRING_TACTILE}
                    >
                      <Check className="h-3.5 w-3.5 text-emerald-brand" />
                    </motion.span>
                  )}
                </span>
                <input
                  id="checkout-name"
                  name="customerName"
                  type="text"
                  autoComplete="name"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={dict.checkout.fullNamePlaceholder}
                  className="w-full rounded-xl border border-hairline bg-surface/60 px-4 py-3 text-sm focus:border-emerald-brand focus:outline-none"
                />
              </label>

              <label className="min-w-0 space-y-1.5">
                <span className="flex items-center justify-between font-sans text-xs font-semibold text-muted">
                  <span>{dict.checkout.phone} *</span>
                  {phoneValid && <Check className="h-3.5 w-3.5 text-emerald-brand" />}
                </span>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => {
                    setPhone(sanitizeAlgerianPhone(e.target.value));
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="05 / 06 / 07 XX XX XX XX"
                  className="w-full rounded-xl border border-hairline bg-surface/60 px-4 py-3 font-mono text-sm focus:border-emerald-brand focus:outline-none"
                />
                <p className="text-[11px] text-muted">{dict.checkout.phoneHint}</p>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <span className="font-sans text-xs font-semibold text-muted">
                  {dict.checkout.wilaya} *
                </span>
                <HovestSelect
                  id="checkout-wilaya"
                  value={wilayaCode}
                  onChange={setWilayaCode}
                  isRtl={isRtl}
                  searchPlaceholder={t3(
                    locale,
                    "Search wilaya code or name...",
                    "Rechercher code ou wilaya...",
                    "ابحث برقم أو اسم الولاية..."
                  )}
                  ariaLabel={dict.checkout.wilaya}
                  options={wilayas.map((w) => ({
                    value: w.code,
                    badge: w.code,
                    label: getWilayaLabel(w, locale),
                    meta: formatDZD(w.domicile, locale),
                    keywords: `${w.nameFr} ${w.nameAr} ${getWilayaLabel(w, "en")}`,
                  }))}
                />
              </div>

              <label className="min-w-0 space-y-1.5">
                <span className="flex items-center justify-between font-sans text-xs font-semibold text-muted">
                  <span>{dict.checkout.commune} *</span>
                  {communeValid && <Check className="h-3.5 w-3.5 text-emerald-brand" />}
                </span>
                <input
                  id="checkout-commune"
                  name="commune"
                  type="text"
                  autoComplete="address-level2"
                  value={commune}
                  onChange={(e) => {
                    setCommune(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={dict.checkout.communePlaceholder}
                  className="w-full rounded-xl border border-hairline bg-surface/60 px-4 py-3 text-sm focus:border-emerald-brand focus:outline-none"
                />
              </label>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-sans font-semibold text-muted flex items-center gap-1.5">
                  <Truck className="h-3.5 w-3.5 text-emerald-brand" />
                  {dict.checkout.deliveryMode}
                </span>
                <span className="font-mono text-muted">
                  ZR Express (
                  {selectedWilaya.etaDays.endsWith("h")
                    ? selectedWilaya.etaDays
                    : `${selectedWilaya.etaDays}${t3(locale, "d", "j", " أيام")}`}
                  )
                </span>
              </div>

              <DeliveryModeCards
                locale={locale}
                value={effectiveMode}
                onChange={setDeliveryMode}
                domicilePrice={selectedWilaya.domicile}
                stopdeskPrice={selectedWilaya.stopdesk}
              />

              {selectedWilaya.stopdesk === null && (
                <p className="text-[11px] text-muted">{dict.checkout.stopdeskUnavailable}</p>
              )}
            </div>

            {showNotes || notes ? (
              <label className="block space-y-1.5">
                <span className="font-sans text-xs font-semibold text-muted">
                  {dict.checkout.notes}
                </span>
                <input
                  id="checkout-notes"
                  name="notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={dict.checkout.notesPlaceholder}
                  className="w-full rounded-xl border border-hairline bg-surface/60 px-4 py-3 text-sm focus:border-emerald-brand focus:outline-none"
                />
              </label>
            ) : (
              <button
                type="button"
                onClick={() => setShowNotes(true)}
                className="font-mono text-[11px] text-muted hover:text-emerald-brand transition-colors cursor-pointer"
              >
                {t3(
                  locale,
                  "+ Add delivery note for courier (optional)",
                  "+ Ajouter une remarque pour le livreur (optionnel)",
                  "+ إضافة ملاحظة للموزع (اختياري)"
                )}
              </button>
            )}

            {errorMsg && (
              <motion.p
                key={`err-${errorShake}`}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
                transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                className="rounded-xl border border-signal/30 bg-signal/10 px-4 py-2.5 text-xs font-medium text-signal"
              >
                {errorMsg}
              </motion.p>
            )}

            <div className="pt-2 space-y-3">
              {/* Inline Total Readout above 1-line CTA */}
              <div className="flex items-center justify-between rounded-2xl border border-hairline bg-surface/65 px-4 py-2.5 text-xs sm:text-sm">
                <span className="font-medium text-muted">{dict.checkout.totalCod}</span>
                <span className="font-mono text-base sm:text-lg font-bold text-emerald-brand">
                  <AnimatedPrice amountDzd={totalCod} locale={locale} />
                </span>
              </div>

              <Button
                type="button"
                variant="emerald"
                size="lg"
                onClick={handleSubmitOrder}
                disabled={submitting}
                className="min-h-14 h-auto w-full px-6 py-3.5 text-sm sm:text-base font-bold shadow-md"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>{dict.checkout.submitting}</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="h-5 w-5 shrink-0" />
                    <span className="whitespace-nowrap">
                      {t3(locale, "Confirm Order Now", "Confirmer ma Commande", "تأكيد الطلب الآن")}
                    </span>
                  </>
                )}
              </Button>

              <p className="text-center font-mono text-[11px] text-muted">
                <span className={formReady ? "text-emerald-brand font-semibold" : ""}>
                  {t3(
                    locale,
                    "Open and inspect your parcel before paying cash • Zero card needed",
                    "Ouverture & vérification du colis autorisée avant paiement • Zéro carte",
                    "يحق لك فتح ومعاينة القطعة قبل الدفع نقداً للموزع"
                  )}
                </span>
              </p>
            </div>
          </div>

          {/* Right Order Summary */}
          <aside id="checkout-summary-card" className="min-w-0 lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-hairline bg-elevated p-4 sm:p-6 space-y-5 lg:sticky lg:top-24">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <h2 className="font-display text-xl font-bold">{dict.checkout.orderSummary}</h2>
                <Badge variant="lilac">ZR EXPRESS</Badge>
              </div>

              <div className="space-y-3 max-h-64 overflow-y-auto pe-1">
                <AnimatePresence mode="popLayout" initial={false}>
                  {cart.map((item) => (
                    <motion.div
                      key={item.key}
                      layout="position"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, x: isRtl ? -16 : 16 }}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-hairline/70 bg-surface/40 p-2.5 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-12 w-10 rounded-lg object-cover border border-hairline shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-xs truncate">{item.title}</p>
                          <p className="text-[11px] text-muted truncate">
                            {getColorwayLabel(
                              {
                                id: item.colorId,
                                nameEn: item.colorNameEn,
                                nameFr: item.colorNameFr,
                                nameAr: item.colorNameAr,
                              },
                              locale
                            )}{" "}
                            • {formatSizeLabel(item.size, locale)}
                          </p>
                          <div className="mt-1.5">
                            <QuantityStepper
                              size="sm"
                              value={item.quantity}
                              onChange={(q) => updateQty(item.key, q)}
                              ariaLabelDecrease={t3(locale, "Decrease quantity", "Diminuer la quantité", "تقليل الكمية")}
                              ariaLabelIncrease={t3(locale, "Increase quantity", "Augmenter la quantité", "زيادة الكمية")}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="text-muted hover:text-signal transition-colors cursor-pointer"
                          aria-label={dict.bag.remove}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono text-xs font-semibold tabular-nums">
                          {formatDZD(getPrice(item.productId) * item.quantity, locale)}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="space-y-3 border-t border-hairline pt-4">
                {bundleDiscount > 0 && (
                  <div className="rounded-xl border border-emerald-brand/35 bg-emerald-brand/10 px-3 py-2 font-mono text-[11px] text-emerald-brand">
                    ✓ {dict.checkout.bundleBadge}
                  </div>
                )}

                {showPromo || activePromo ? (
                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      {dict.checkout.promoLabel}
                    </span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleApplyPromo();
                          }
                        }}
                        placeholder={dict.checkout.promoPlaceholder}
                        className="h-10 min-h-10 min-w-0 flex-1 rounded-xl border border-hairline bg-surface/60 px-3 font-mono text-xs uppercase focus:border-emerald-brand focus:outline-none"
                      />
                      {activePromo ? (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setAppliedPromoCode(null);
                            setPromoInput("");
                          }}
                        >
                          × {activePromo.code}
                        </Button>
                      ) : (
                        <Button type="button" variant="outline" size="sm" onClick={handleApplyPromo}>
                          {dict.checkout.promoApply}
                        </Button>
                      )}
                    </div>
                    {promoError && <p className="text-[11px] text-signal">{promoError}</p>}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowPromo(true)}
                    className="font-mono text-[11px] text-emerald-brand hover:underline cursor-pointer"
                  >
                    {t3(locale, "+ Have a promo code?", "+ Vous avez un code promo ?", "+ هل لديك كود خصم؟")}
                  </button>
                )}
              </div>

              <div className="space-y-2 border-t border-hairline pt-4 text-sm">
                <div className="flex justify-between text-muted">
                  <span>{dict.checkout.subtotal}</span>
                  <span className="font-mono tabular-nums">{formatDZD(subtotal, locale)}</span>
                </div>
                {totalDiscount > 0 && (
                  <div className="flex justify-between text-emerald-brand font-medium">
                    <span>
                      {dict.checkout.discountLine} ({activePromo?.code ?? "PACK2"})
                    </span>
                    <span className="font-mono tabular-nums">-{formatDZD(totalDiscount, locale)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <span>
                    {dict.checkout.shipping} ({selectedWilaya.code})
                  </span>
                  <span className="font-mono tabular-nums">{formatDZD(shippingFee, locale)}</span>
                </div>
                <AnimatePresence>
                  {lastRemovedItem && (
                    <motion.div
                      key={`co-undo-${lastRemovedItem.key}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="flex items-center justify-between gap-2 rounded-xl border border-emerald-brand/35 bg-surface px-3 py-2 text-xs"
                    >
                      <span className="truncate text-muted">
                        {lastRemovedItem.title} {t3(locale, "removed", "retiré", "حُذفت")}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={restoreLastRemoved}
                          className="inline-flex items-center gap-1 rounded-full bg-emerald-brand px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-ink cursor-pointer"
                        >
                          <RotateCcw className="h-2.5 w-2.5" />
                          <span>{t3(locale, "Undo", "Annuler", "تراجع")}</span>
                        </button>
                        <button
                          type="button"
                          onClick={dismissUndo}
                          className="p-0.5 text-muted hover:text-ink cursor-pointer"
                          aria-label="Dismiss undo"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex justify-between border-t border-hairline pt-3 text-base font-bold">
                  <span>{dict.checkout.totalCod}</span>
                  <span className="font-mono text-xl text-emerald-brand">
                    <AnimatedPrice amountDzd={totalCod} locale={locale} />
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-hairline bg-surface/65 p-4 space-y-2 text-xs text-muted">
                <div className="flex items-center gap-2 font-semibold text-ink">
                  <ShieldCheck className="h-4 w-4 text-emerald-brand" />
                  <span>{dict.checkout.codBadge}</span>
                </div>
                <div className="flex items-center gap-2">
                  <PhoneCall className="h-3.5 w-3.5 text-emerald-brand shrink-0" />
                  <span>{dict.checkout.confirmNotice}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-16 font-mono text-xs text-muted">LOADING...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
