"use client";

import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { formatSizeLabel, getColorwayLabel } from "@/data/catalog";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { EASE_OUT_EXPO } from "@/lib/motion";
import type { CustomerOrder } from "@/lib/store/hovest-store";
import { cn, formatDZD } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

function formatTicketDate(iso: string | undefined, locale: Locale): string {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat(
      locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    ).format(new Date(iso));
  } catch {
    return "";
  }
}

/**
 * Generates deterministic thermal-style vertical barcode widths from the order ID string.
 */
function OrderBarcode({ code }: { code: string }) {
  const seed = code || "HV-31000";
  const bars: { x: number; w: number; opacity: number }[] = [];
  let cursor = 0;

  for (let i = 0; i < 38; i++) {
    const ch = seed.charCodeAt(i % seed.length);
    const width = ((ch + i * 7) % 3) + 1; // 1, 2, or 3 px
    const gap = ((ch + i * 3) % 2) + 1.5; // 1.5 or 2.5 px
    bars.push({
      x: cursor,
      w: width,
      opacity: i % 5 === 0 ? 0.95 : 0.72,
    });
    cursor += width + gap;
  }

  return (
    <svg
      viewBox={`0 0 ${Math.ceil(cursor)} 28`}
      className="h-7 w-full max-w-[220px] text-ink"
      aria-hidden="true"
    >
      {bars.map((b, idx) => (
        <rect
          key={idx}
          x={b.x}
          y={0}
          width={b.w}
          height={28}
          rx={0.5}
          fill="currentColor"
          opacity={b.opacity}
        />
      ))}
    </svg>
  );
}

interface AtelierTicketProps {
  order: Partial<CustomerOrder>;
  locale: Locale;
  dict: Dictionary;
  animatePrint?: boolean;
  headerActions?: ReactNode;
  footerSlot?: ReactNode;
  className?: string;
}

/**
 * Architectural HOVEST™ Thermal Receipt Ticket:
 * - Features a recessed printer slot + crisp 0.58s EASE_OUT_EXPO slide-out reveal on new checkouts.
 * - Renders zero-lag instantly on /track receipt lookups.
 * - Includes notched dashed perforations, deterministic barcode, COD breakdown, and 1-tap copy.
 */
export function AtelierTicket({
  order,
  locale,
  dict,
  animatePrint = false,
  headerActions,
  footerSlot,
  className,
}: AtelierTicketProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedTracking, setCopiedTracking] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [sharingWa, setSharingWa] = useState(false);

  const handleDownloadPng = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const { downloadOrderReceiptPng } = await import("@/lib/receipt-png");
      await downloadOrderReceiptPng({ order, locale, dict });
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2000);
    } finally {
      setDownloading(false);
    }
  };

  const handleShareWhatsApp = async () => {
    if (sharingWa) return;
    setSharingWa(true);
    try {
      const { shareOrderReceiptWhatsApp } = await import("@/lib/receipt-png");
      const receiptUrl =
        typeof window !== "undefined" && order.id
          ? `${window.location.origin}/${locale}/track?code=${encodeURIComponent(order.id)}${order.phone ? `&phone=${encodeURIComponent(order.phone)}` : ""}`
          : undefined;
      await shareOrderReceiptWhatsApp({ order, locale, dict, receiptUrl });
    } finally {
      setSharingWa(false);
    }
  };

  const isCancelled = order.status === "cancelled";
  const isConfirmedOrBeyond = Boolean(
    order.status && ["confirmed", "packed", "dispatched", "delivered"].includes(order.status)
  );

  const ticketBody = (
    <div className="relative overflow-hidden rounded-3xl border border-hairline bg-elevated text-ink shadow-xl">
      {/* Top Band: Brand Stamp & Metadata */}
      <div className="px-5 sm:px-7 pt-6 pb-5 space-y-3 border-b border-dashed border-hairline relative">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5 text-start">
            <p dir="ltr" className="font-display text-lg font-bold tracking-tight">
              HOVEST™ <span className="font-mono text-[10px] font-normal text-emerald-brand">ORAN 31000</span>
            </p>
            <p dir="ltr" className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              35.6971° N • 0.6308° W • ATELIER DZ
            </p>
          </div>
          <Badge variant={isCancelled ? "outline" : "emerald"}>
            {order.deliveryMode?.toUpperCase()} • {order.wilayaCode} {order.wilayaName}
          </Badge>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-3 pt-1">
          <div className="text-start space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted block">
              {dict.checkout.orderRef}
            </span>
            <div className="flex items-center gap-2">
              <span dir="ltr" className="font-mono text-2xl sm:text-3xl font-bold text-emerald-brand tracking-tight tabular-nums">
                {order.id}
              </span>
              {order.id && (
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(order.id ?? "");
                    setCopiedCode(true);
                    setTimeout(() => setCopiedCode(false), 1600);
                  }}
                  className="inline-flex min-h-8 items-center gap-1 rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors cursor-pointer"
                >
                  {copiedCode ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>
                    {copiedCode
                      ? t3(locale, "Copied", "Copié", "تم النسخ")
                      : t3(locale, "Copy", "Copier", "نسخ")}
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="text-end font-mono space-y-1">
            {order.createdAt && (
              <p className="text-[11px] text-muted">{formatTicketDate(order.createdAt, locale)}</p>
            )}
            {headerActions}
          </div>
        </div>
      </div>

      {/* Tear-line Side Notches 1 */}
      <div className="relative h-0" aria-hidden="true">
        <span className="absolute -top-2.5 -start-2.5 h-5 w-5 rounded-full border border-hairline bg-canvas" />
        <span className="absolute -top-2.5 -end-2.5 h-5 w-5 rounded-full border border-hairline bg-canvas" />
      </div>

      {/* Honest Status Verification Box */}
      <div className="px-5 sm:px-7 py-4 border-b border-dashed border-hairline">
        {isCancelled ? (
          <div className="flex items-start gap-3 rounded-2xl border border-signal/35 bg-signal/10 p-3.5 text-signal text-start">
            <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="text-xs sm:text-sm font-bold">{dict.track.statusTitles.cancelled}</p>
              <p className="text-[11px] opacity-90">
                {t3(
                  locale,
                  "This order was cancelled. Message the studio on WhatsApp if this was a mistake.",
                  "Cette commande a été annulée. Contactez l'Atelier sur WhatsApp en cas d'erreur.",
                  "تم إلغاء هذا الطلب. تواصل معنا عبر واتساب إذا كان هناك أي خطأ."
                )}
              </p>
            </div>
          </div>
        ) : isConfirmedOrBeyond ? (
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-brand/40 bg-emerald-brand/10 p-3.5 text-ink text-start">
            <CheckCircle2 className="h-5 w-5 text-emerald-brand shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="text-xs sm:text-sm font-bold text-emerald-brand">
                {dict.track.statusTitles[order.status ?? "confirmed"]}
              </p>
              <p className="text-[11px] text-muted leading-relaxed">
                {t3(
                  locale,
                  "Confirmed by Oran Studio. The ZR Express courier will call on arrival (24–72h depending on wilaya).",
                  "Commande validée par l'Atelier Oran. Le livreur ZR Express vous appellera à l'arrivée (24–72h selon wilaya).",
                  "طلبك مؤكد وجاهز للشحن. سيتصل بك موزع ZR Express هاتفياً عند وصول الطرد (24 إلى 72 ساعة حسب الولاية)."
                )}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-3 rounded-2xl border border-hairline bg-surface/65 p-3.5 text-ink text-start">
            <PhoneCall className="h-5 w-5 text-emerald-brand shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="text-xs sm:text-sm font-bold">
                {dict.track.statusTitles.pending_confirmation}
              </p>
              <p className="text-[11px] text-muted leading-relaxed">
                {t3(
                  locale,
                  "Receipt saved. Our HOVEST™ team will call or message you shortly to confirm dispatch.",
                  "Reçu enregistré. Notre équipe HOVEST™ vous appelle ou écrit très rapidement pour confirmer votre envoi.",
                  "تم تسجيل طلبك بنجاح. سيتصل بك فريق HOVEST™ أو يراسلك على هذا الرقم لتأكيد الشحن."
                )}
              </p>
            </div>
          </div>
        )}

        {order.trackingCode && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-emerald-brand/35 bg-emerald-brand/10 px-3.5 py-2.5 text-start">
            <div>
              <p className="font-mono text-[10px] uppercase text-emerald-brand">
                {dict.track.trackingCodeLabel}
              </p>
              <p dir="ltr" className="font-mono text-sm font-bold text-ink">
                {order.trackingCode}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard.writeText(order.trackingCode ?? "");
                setCopiedTracking(true);
                setTimeout(() => setCopiedTracking(false), 1600);
              }}
              className="inline-flex min-h-8 items-center gap-1 rounded-full border border-emerald-brand/40 bg-canvas px-3 py-1 font-mono text-[11px] text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors cursor-pointer"
            >
              {copiedTracking ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              <span>
                {copiedTracking
                  ? t3(locale, "Copied", "Copié", "تم النسخ")
                  : t3(locale, "Copy #", "Copier N°", "نسخ الرقم")}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Line Items + Financial Receipt */}
      <div className="px-5 sm:px-7 py-5 space-y-4 border-b border-dashed border-hairline">
        {(order.customerName || order.phone) && (
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted border-b border-hairline/60 pb-3">
            {order.customerName && <span className="font-semibold text-ink">{order.customerName}</span>}
            {order.phone && <span dir="ltr">{order.phone}</span>}
          </div>
        )}

        {Array.isArray(order.items) && order.items.length > 0 && (
          <div className="space-y-2.5 text-start">
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
              <span>{t3(locale, "Item • Color • Size", "Article • Coloris • Taille", "القطعة / المقاس")}</span>
              <span>{t3(locale, "Qty", "Qté", "الكمية")}</span>
            </div>
            {order.items.map((item, idx) => (
              <div
                key={`${item.slug ?? idx}-${item.size}`}
                className="flex items-start justify-between gap-3 text-xs sm:text-sm"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{item.title}</p>
                  <p className="text-[11px] text-muted">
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
                </div>
                <span dir="ltr" className="font-mono font-bold text-emerald-brand shrink-0">
                  ×{item.quantity}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="space-y-1.5 border-t border-dashed border-hairline pt-3.5 font-mono text-xs">
          {order.subtotalDzd !== undefined && (
            <div className="flex justify-between text-muted">
              <span>{dict.checkout.subtotal}</span>
              <span className="tabular-nums">{formatDZD(order.subtotalDzd, locale)}</span>
            </div>
          )}
          {order.discountDzd ? (
            <div className="flex justify-between text-emerald-brand font-semibold">
              <span>
                {dict.checkout.discountLine}
                {order.promoCode ? ` (${order.promoCode})` : ""}
              </span>
              <span className="tabular-nums">-{formatDZD(order.discountDzd, locale)}</span>
            </div>
          ) : null}
          {order.shippingDzd !== undefined && (
            <div className="flex justify-between text-muted">
              <span>{dict.checkout.shipping}</span>
              <span className="tabular-nums">{formatDZD(order.shippingDzd, locale)}</span>
            </div>
          )}
          <div className="flex items-baseline justify-between border-t border-hairline pt-2.5 text-sm sm:text-base font-bold text-ink">
            <span>{dict.checkout.totalCod}</span>
            <span dir="ltr" className="font-mono text-xl sm:text-2xl text-emerald-brand tabular-nums">
              {formatDZD(order.totalDzd ?? 0, locale)}
            </span>
          </div>
        </div>
      </div>

      {/* Tear-line Side Notches 2 */}
      <div className="relative h-0" aria-hidden="true">
        <span className="absolute -top-2.5 -start-2.5 h-5 w-5 rounded-full border border-hairline bg-canvas" />
        <span className="absolute -top-2.5 -end-2.5 h-5 w-5 rounded-full border border-hairline bg-canvas" />
      </div>

      {/* Bottom Barcode & COD Guarantee Stamp */}
      <div className="px-5 sm:px-7 py-5 bg-surface/40 flex flex-col items-center text-center space-y-2.5">
        <OrderBarcode code={order.id ?? "HV-31000"} />
        <p dir="ltr" className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
          {order.id} • WEAR YOUR NARRATIVE
        </p>
        <p className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-brand font-semibold">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          <span>
            {t3(
              locale,
              "Cash on delivery after inspection • No card needed",
              "Paiement à la livraison après vérification • Zéro carte",
              "الدفع عند الاستلام بعد المعاينة • بدون بطاقة بنكية"
            )}
          </span>
        </p>

        <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => void handleDownloadPng()}
            disabled={downloading}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-4 py-2 font-sans text-xs font-semibold text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors cursor-pointer disabled:opacity-50"
          >
            {downloading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
            ) : downloaded ? (
              <Check className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Download className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>
              {downloaded
                ? t3(locale, "Receipt saved (PNG)", "Reçu enregistré (PNG)", "تم تحميل الإيصال")
                : t3(locale, "Download Receipt (PNG)", "Télécharger (PNG)", "تحميل الإيصال (صورة)")}
            </span>
          </button>

          <button
            type="button"
            onClick={() => void handleShareWhatsApp()}
            disabled={sharingWa}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-hairline bg-elevated px-4 py-2 font-sans text-xs font-semibold text-ink hover:border-emerald-brand hover:text-emerald-brand transition-colors cursor-pointer disabled:opacity-50"
          >
            {sharingWa ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
            ) : (
              <MessageCircle className="h-3.5 w-3.5 shrink-0 text-emerald-brand" />
            )}
            <span>{t3(locale, "Save on WhatsApp", "Garder sur WhatsApp", "حفظ في واتساب")}</span>
          </button>
        </div>

        {footerSlot && <div className="w-full pt-3 border-t border-hairline/70">{footerSlot}</div>}
      </div>
    </div>
  );

  if (!animatePrint) {
    return <div className={className}>{ticketBody}</div>;
  }

  return (
    <div className={cn("relative", className)}>
      {/* Sleek Thermal Printer Bezel Slot */}
      <div
        aria-hidden="true"
        className="mx-auto mb-1 flex h-3.5 w-[92%] items-center justify-between rounded-full border border-hairline bg-surface px-3 shadow-inner"
      >
        <span className="h-1 w-full rounded-full bg-ink/15 me-2" />
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-brand shrink-0 animate-pulse" />
      </div>

      {/* Ticket Ejection Clip Wrapper */}
      <div className="-mt-2 overflow-hidden rounded-b-3xl pt-2">
        <motion.div
          initial={{ y: -44, opacity: 0, clipPath: "inset(0 0 85% 0)" }}
          animate={{ y: 0, opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
        >
          {ticketBody}
        </motion.div>
      </div>
    </div>
  );
}
