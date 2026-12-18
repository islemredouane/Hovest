"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  MessageCircle,
  PackageCheck,
  RefreshCw,
  Search,
  Share2,
} from "lucide-react";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useHovestStore, type CustomerOrder } from "@/lib/store/hovest-store";
import { buildWhatsAppLink, cn, formatDZD, sanitizeAlgerianPhone } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AtelierTicket } from "@/components/storefront/atelier-ticket";
import { ReceiptSkeleton } from "@/components/motion/micro-interactions";

function TrackContent() {
  const params = useParams<{ locale: string }>();
  const search = useSearchParams();
  const locale: Locale = isValidLocale(params.locale) ? params.locale : "en";
  const dict = DICTIONARIES[locale];
  const isRtl = locale === "ar";

  const localOrders = useHovestStore((s) => s.orders);
  const updateOrderDetails = useHovestStore((s) => s.updateOrderDetails);
  const ownerWhatsApp = useHovestStore((s) => s.ownerWhatsApp);

  const qCode = search.get("code") ?? "";
  const qPhone = search.get("phone") ?? "";
  const initialLocalOrder = !qPhone && localOrders.length > 0 ? localOrders[0] : null;

  const [phone, setPhone] = useState(qPhone || initialLocalOrder?.phone || "");
  const [code, setCode] = useState(qCode || initialLocalOrder?.id || "");
  const [showCodeField, setShowCodeField] = useState(Boolean(qCode));
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [foundOrder, setFoundOrder] = useState<Partial<CustomerOrder> | null>(initialLocalOrder);
  const [matchedOrders, setMatchedOrders] = useState<Partial<CustomerOrder>[]>(
    initialLocalOrder ? [initialLocalOrder] : []
  );
  const [copiedLink, setCopiedLink] = useState(false);
  const autoHydratedRef = useRef(Boolean(qPhone));

  const lookupOrder = useCallback(
    async (targetPhone: string, targetCode = "") => {
      const cleanPhone = sanitizeAlgerianPhone(targetPhone);
      const cleanCode = targetCode.trim().toUpperCase();
      if (cleanPhone.length < 9) {
        setErrorMsg(dict.checkout.phoneError);
        return;
      }

      setLoading(true);
      setErrorMsg(null);

      try {
        const qs = cleanCode
          ? `code=${encodeURIComponent(cleanCode)}&phone=${encodeURIComponent(cleanPhone)}`
          : `phone=${encodeURIComponent(cleanPhone)}`;
        const res = await fetch(`/api/orders?${qs}`);
        if (res.ok) {
          const data = await res.json();
          const list = Array.isArray(data.orders)
            ? (data.orders as Partial<CustomerOrder>[])
            : data.order
              ? [data.order as Partial<CustomerOrder>]
              : [];
          const primary = (data.order as Partial<CustomerOrder> | undefined) ?? list[0] ?? null;

          if (primary) {
            setFoundOrder(primary);
            setMatchedOrders(list);
            for (const o of list) {
              if (o.id) {
                updateOrderDetails(o.id, {
                  status: o.status,
                  trackingCode: o.trackingCode,
                  updatedAt: o.updatedAt,
                });
              }
            }
            setLoading(false);
            return;
          }
        }
      } catch {
        // Fallback cleanly to local persisted order history
      }

      const localMatches = localOrders.filter((o) => {
        const samePhone = sanitizeAlgerianPhone(o.phone) === cleanPhone;
        if (!samePhone) return false;
        return cleanCode ? o.id.toUpperCase() === cleanCode : true;
      });

      if (localMatches.length > 0) {
        setFoundOrder(localMatches[0]);
        setMatchedOrders(localMatches);
      } else {
        setFoundOrder(null);
        setMatchedOrders([]);
        setErrorMsg(dict.track.notFound);
      }
      setLoading(false);
    },
    [dict.checkout.phoneError, dict.track.notFound, localOrders, updateOrderDetails]
  );

  useEffect(() => {
    const targetPhone = qPhone || initialLocalOrder?.phone || "";
    const targetCode = qCode || initialLocalOrder?.id || "";
    const cleanPhone = sanitizeAlgerianPhone(targetPhone);
    if (cleanPhone.length < 9) return;

    let cancelled = false;
    const qs = targetCode
      ? `code=${encodeURIComponent(targetCode.toUpperCase())}&phone=${encodeURIComponent(cleanPhone)}`
      : `phone=${encodeURIComponent(cleanPhone)}`;

    fetch(`/api/orders?${qs}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const list = Array.isArray(data.orders)
          ? (data.orders as Partial<CustomerOrder>[])
          : data.order
            ? [data.order as Partial<CustomerOrder>]
            : [];
        const primary = (data.order as Partial<CustomerOrder> | undefined) ?? list[0] ?? null;
        if (primary) {
          setFoundOrder(primary);
          setMatchedOrders(list);
          for (const o of list) {
            if (o.id) {
              updateOrderDetails(o.id, {
                status: o.status,
                trackingCode: o.trackingCode,
                updatedAt: o.updatedAt,
              });
            }
          }
        } else if (qPhone) {
          setErrorMsg(dict.track.notFound);
        }
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (autoHydratedRef.current || qPhone || localOrders.length === 0) return;
    autoHydratedRef.current = true;
    const latest = localOrders[0];
    setPhone(latest.phone);
    setCode(latest.id);
    setFoundOrder(latest);
    setMatchedOrders(localOrders.filter((o) => sanitizeAlgerianPhone(o.phone) === sanitizeAlgerianPhone(latest.phone)));

    const cleanPhone = sanitizeAlgerianPhone(latest.phone);
    if (cleanPhone.length >= 9) {
      void fetch(
        `/api/orders?code=${encodeURIComponent(latest.id.toUpperCase())}&phone=${encodeURIComponent(cleanPhone)}`
      )
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!data) return;
          const list = Array.isArray(data.orders)
            ? (data.orders as Partial<CustomerOrder>[])
            : data.order
              ? [data.order as Partial<CustomerOrder>]
              : [];
          const primary = (data.order as Partial<CustomerOrder> | undefined) ?? list[0] ?? null;
          if (primary) {
            setFoundOrder(primary);
            setMatchedOrders(list);
          }
        })
        .catch(() => undefined);
    }
  }, [localOrders, qPhone]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    autoHydratedRef.current = true;
    void lookupOrder(phone, showCodeField ? code : "");
  };

  const copyShareUrl = () => {
    if (!foundOrder?.id) return;
    const sharePhone = sanitizeAlgerianPhone(phone) || (foundOrder as CustomerOrder).phone || "";
    const url = `${window.location.origin}/${locale}/track?code=${encodeURIComponent(foundOrder.id)}${sharePhone ? `&phone=${encodeURIComponent(sharePhone)}` : ""}`;
    void navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-12 lg:py-16 space-y-7 sm:space-y-9 overflow-x-clip">
      <div className="space-y-2.5 border-b border-hairline pb-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-brand">
          {dict.track.eyebrow}
        </p>
        <h1 className="font-display text-2xl sm:text-5xl font-bold tracking-tight">
          {dict.track.title}
        </h1>
        <p className="max-w-xl text-sm text-muted">{dict.track.subtitle}</p>
      </div>

      {/* Phone-First Lookup Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-hairline bg-elevated p-4 sm:p-6 space-y-4"
      >
        <div className="grid gap-3.5 sm:grid-cols-12 items-end">
          <label className={cn("min-w-0 space-y-1.5", showCodeField ? "sm:col-span-4" : "sm:col-span-8")}>
            <span className="font-sans text-xs font-semibold text-muted">
              {dict.track.phoneLabel} *
            </span>
            <input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={dict.track.phonePlaceholder}
              className="w-full rounded-xl border border-hairline bg-surface/60 px-4 py-3 font-mono text-sm focus:border-emerald-brand focus:outline-none"
            />
          </label>

          {showCodeField && (
            <label className="min-w-0 sm:col-span-4 space-y-1.5">
              <span className="font-sans text-xs font-semibold text-muted">
                {dict.track.codeLabel}
              </span>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={dict.track.codePlaceholder}
                className="w-full rounded-xl border border-hairline bg-surface/60 px-4 py-3 font-mono text-sm uppercase focus:border-emerald-brand focus:outline-none"
              />
            </label>
          )}

          <div className="min-w-0 sm:col-span-4">
            <Button type="submit" variant="emerald" size="md" className="w-full min-h-12 px-5" disabled={loading}>
              {loading ? <RefreshCw className="h-4 w-4 animate-spin shrink-0" /> : <Search className="h-4 w-4 shrink-0" />}
              <span>{dict.track.submitBtn}</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <button
            type="button"
            onClick={() => setShowCodeField((v) => !v)}
            className="font-mono text-[11px] text-emerald-brand hover:underline cursor-pointer"
          >
            {showCodeField
              ? t3(
                  locale,
                  "− Search by phone number only",
                  "− Chercher uniquement par téléphone",
                  "− البحث برقم الهاتف فقط"
                )
              : t3(
                  locale,
                  "+ Filter by order reference (HV-...)",
                  "+ Filtrer avec une référence (HV-...)",
                  "+ لدي رمز الطلب (HV-...)"
                )}
          </button>
          <span className="text-[11px]">
            {t3(
              locale,
              "Official HOVEST™ Oran receipt",
              "Reçu officiel HOVEST™ Oran",
              "ايصال الطلب وتأكيد أتيليه وهران"
            )}
          </span>
        </div>
      </form>

      {/* Switcher Pills if Multiple Orders Match */}
      {(matchedOrders.length > 1 || (!foundOrder && localOrders.length > 0)) && (
        <div className="rounded-3xl border border-hairline bg-surface/50 p-4 sm:p-5 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted flex items-center gap-2">
            <PackageCheck className="h-3.5 w-3.5 text-emerald-brand" />
            <span>
              {t3(
                locale,
                "Orders found for this device / phone (tap to view)",
                "Vos commandes trouvées (touchez pour afficher)",
                "طلباتك المرتبطة بهذا الرقم / الجهاز"
              )}
            </span>
          </p>
          <div className="flex flex-wrap gap-2">
            {(matchedOrders.length > 1 ? matchedOrders : localOrders.slice(0, 4)).map((o) => {
              const active = foundOrder?.id === o.id;
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => {
                    setFoundOrder(o);
                    if (o.id) setCode(o.id);
                    const p = (o as CustomerOrder).phone || phone;
                    if (p) setPhone(p);
                    setErrorMsg(null);
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-2xl border px-3.5 py-2 font-mono text-xs transition-colors cursor-pointer",
                    active
                      ? "border-emerald-brand bg-emerald-brand/12 text-emerald-brand font-bold"
                      : "border-hairline bg-elevated hover:border-emerald-brand/60"
                  )}
                >
                  <span>{o.id}</span>
                  {o.totalDzd && <span className="text-muted">• {formatDZD(o.totalDzd, locale)}</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="track-skeleton"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <ReceiptSkeleton />
          </motion.div>
        )}

        {!loading && errorMsg && (
          <motion.div
            key="track-err"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            className="rounded-2xl border border-signal/35 bg-signal/10 px-5 py-4 text-xs sm:text-sm font-medium text-signal"
          >
            {errorMsg}
          </motion.div>
        )}

        {!loading && foundOrder && (
          <motion.div
            key={foundOrder.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          >
            <AtelierTicket
              order={foundOrder}
              locale={locale}
              dict={dict}
              animatePrint={false}
              headerActions={
                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={copyShareUrl}
                    className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface px-2.5 py-1 text-[10px] text-muted hover:text-ink hover:border-emerald-brand/50 transition-colors cursor-pointer"
                  >
                    {copiedLink ? <Check className="h-3 w-3 text-emerald-brand" /> : <Share2 className="h-3 w-3" />}
                    <span>
                      {copiedLink
                        ? t3(locale, "Link copied", "Lien copié", "تم نسخ الرابط")
                        : t3(locale, "Share", "Partager", "نسخ الرابط")}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void lookupOrder(phone || (foundOrder as CustomerOrder).phone || "", foundOrder.id ?? "")}
                    disabled={loading}
                    className="inline-flex items-center gap-1 rounded-full border border-hairline bg-surface px-2.5 py-1 text-[10px] text-muted hover:text-ink hover:border-emerald-brand/50 transition-colors cursor-pointer"
                  >
                    <RefreshCw className={cn("h-3 w-3", loading && "animate-spin")} />
                    <span>{t3(locale, "Refresh", "Actualiser", "تحديث")}</span>
                  </button>
                </div>
              }
              footerSlot={
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <span className="text-[11px] text-muted text-start">
                    {dict.checkout.confirmNotice}
                  </span>
                  <a
                    href={buildWhatsAppLink(
                      ownerWhatsApp,
                      `Salam HOVEST™, question concernant ma commande ${foundOrder.id} (${phone || (foundOrder as CustomerOrder).phone || ""}).`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto shrink-0"
                  >
                    <Button variant="emerald" size="sm" className="w-full sm:w-auto">
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>
                        {t3(
                          locale,
                          "Questions? Message us on WhatsApp",
                          "Une question ? Écrivez sur WhatsApp",
                          "استفسار عبر واتساب"
                        )}
                      </span>
                    </Button>
                  </a>
                </div>
              }
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-2">
        <Link
          href={`/${locale}/drops`}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-emerald-brand/35 bg-emerald-brand/12 px-5 py-2.5 font-sans text-xs sm:text-sm font-semibold text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors"
        >
          {isRtl ? "→" : "←"} {dict.nav.drops}
        </Link>
      </div>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-5 py-16 font-mono text-xs text-muted">LOADING...</div>}>
      <TrackContent />
    </Suspense>
  );
}
