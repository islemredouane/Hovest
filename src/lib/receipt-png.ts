import { getColorwayLabel } from "@/data/catalog";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type { CustomerOrder } from "@/lib/store/hovest-store";
import { formatDZD } from "@/lib/utils";

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawDashedTearLine(
  ctx: CanvasRenderingContext2D,
  cardX: number,
  cardW: number,
  y: number,
  bgColor: string
) {
  ctx.save();
  ctx.strokeStyle = "rgba(17, 18, 17, 0.16)";
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(cardX + 24, y);
  ctx.lineTo(cardX + cardW - 24, y);
  ctx.stroke();
  ctx.restore();

  // Notched paper cutouts
  ctx.save();
  ctx.fillStyle = bgColor;
  ctx.strokeStyle = "rgba(17, 18, 17, 0.14)";
  ctx.lineWidth = 2;

  for (const cx of [cardX, cardX + cardW]) {
    ctx.beginPath();
    ctx.arc(cx, y, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Renders a crisp high-resolution HOVEST™ Atelier thermal ticket PNG Blob on Canvas 2D.
 */
async function renderOrderReceiptBlob({
  order,
  locale,
  dict,
}: {
  order: Partial<CustomerOrder>;
  locale: Locale;
  dict: Dictionary;
}): Promise<{ blob: Blob; filename: string } | null> {
  if (typeof document === "undefined") return null;

  const isRtl = locale === "ar";
  const moneyLocale: Locale = isRtl ? "fr" : locale;
  const labels = {
    refOrder: locale === "fr" ? "REF COMMANDE" : "ORDER REF",
    waybill: locale === "fr" ? "N° BORDEREAU ZR EXPRESS" : "ZR EXPRESS WAYBILL #",
    itemsHeader: locale === "fr" ? "ARTICLES COMMANDÉS" : "ORDERED ITEMS",
    qtyHeader: locale === "fr" ? "QTÉ" : "QTY",
    subtotal: locale === "fr" ? "Sous-total" : "Subtotal",
    discount: locale === "fr" ? "Réduction" : "Discount",
    shipping: locale === "fr" ? "Livraison ZR Express" : "ZR Express Shipping",
    totalCod: locale === "fr" ? "TOTAL À PAYER (COD)" : "TOTAL DUE ON DELIVERY",
    footerCod:
      locale === "fr"
        ? "PAIEMENT À LA LIVRAISON APRÈS VÉRIFICATION • HOVEST™"
        : "CASH ON DELIVERY AFTER INSPECTION • HOVEST™",
    filePrefix: locale === "fr" ? "hovest-recu" : "hovest-receipt",
  };
  const items = Array.isArray(order.items) ? order.items : [];
  const lineH = 58;
  const W = 900;
  const cardX = 54;
  const cardW = W - cardX * 2;
  const cardY = 64;
  const itemsBlockH = Math.max(1, items.length) * lineH + 54;
  const trackingExtra = order.trackingCode ? 74 : 0;
  const discountExtra = order.discountDzd ? 34 : 0;
  const cardH = 540 + itemsBlockH + trackingExtra + discountExtra + 230;
  const H = cardY * 2 + cardH;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const outerBg = "#E4E2DD";
  const cardBg = "#FFFFFF";
  const ink = "#111211";
  const muted = "#666864";
  const emerald = "#0A5649";
  const lilac = "#C7B8EA";

  // Wait briefly for fonts + badge image cleanly (fallback safe)
  const [badgeImg] = await Promise.all([
    loadImage("/images/hovest/hovest-badge.png"),
    document.fonts?.ready?.catch(() => undefined),
  ]);

  // Outer backdrop
  ctx.fillStyle = outerBg;
  ctx.fillRect(0, 0, W, H);

  // Subtle shadow + ticket card
  ctx.save();
  ctx.shadowColor = "rgba(17, 18, 17, 0.12)";
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 14;
  ctx.fillStyle = cardBg;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = "rgba(17, 18, 17, 0.12)";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.stroke();
  ctx.restore();

  const innerX = cardX + 46;
  const innerRight = cardX + cardW - 46;
  let y = cardY + 52;

  // Header Badge + Brand Stamp
  if (badgeImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(innerX + 26, y + 18, 26, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(badgeImg, innerX, y - 8, 52, 52);
    ctx.restore();
  } else {
    ctx.fillStyle = emerald;
    ctx.beginPath();
    ctx.arc(innerX + 26, y + 18, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = ink;
  ctx.font = "800 28px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillText("HOVEST™", innerX + 68, y + 14);

  ctx.fillStyle = emerald;
  ctx.font = "600 14px 'IBM Plex Mono', monospace";
  ctx.fillText("ORAN 31000 • DZ  |  35.6971° N • 0.6308° W", innerX + 68, y + 38);

  // Top-right Mode & Wilaya pill
  const modePill = `${(order.deliveryMode ?? "domicile").toUpperCase()} • ${order.wilayaCode ?? "31"} ${order.wilayaName ?? ""}`;
  ctx.font = "700 14px 'IBM Plex Mono', monospace";
  const pillW = Math.min(310, ctx.measureText(modePill).width + 36);
  ctx.fillStyle = emerald;
  drawRoundedRect(ctx, innerRight - pillW, y - 4, pillW, 36, 18);
  ctx.fill();
  ctx.fillStyle = "#F4F2ED";
  ctx.textAlign = "center";
  ctx.fillText(modePill, innerRight - pillW / 2, y + 19, pillW - 20);
  ctx.textAlign = "left";

  y += 88;
  drawDashedTearLine(ctx, cardX, cardW, y, outerBg);
  y += 48;

  // Order Reference + Date
  ctx.fillStyle = muted;
  ctx.font = "600 14px 'IBM Plex Mono', monospace";
  ctx.fillText(labels.refOrder, innerX, y);

  if (order.createdAt) {
    const dt = new Intl.DateTimeFormat(locale === "fr" ? "fr-DZ" : "en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(order.createdAt));
    ctx.textAlign = "right";
    ctx.fillText(dt, innerRight, y);
    ctx.textAlign = "left";
  }

  y += 42;
  ctx.fillStyle = emerald;
  ctx.font = "800 42px 'IBM Plex Mono', monospace";
  ctx.fillText(order.id ?? "HV-31000", innerX, y);

  if (order.phone || order.customerName) {
    ctx.textAlign = "right";
    ctx.fillStyle = ink;
    ctx.font = "600 17px 'IBM Plex Mono', monospace";
    ctx.fillText(
      [order.customerName, order.phone].filter(Boolean).join(" • "),
      innerRight,
      y - 4
    );
    ctx.textAlign = "left";
  }

  y += 34;

  // Status Box
  const isCancelled = order.status === "cancelled";
  const isConfirmed =
    order.status && ["confirmed", "packed", "dispatched", "delivered"].includes(order.status);

  ctx.fillStyle = isCancelled
    ? "rgba(217, 66, 27, 0.1)"
    : isConfirmed
      ? "rgba(10, 86, 73, 0.1)"
      : "#F4F2ED";
  drawRoundedRect(ctx, innerX, y, cardW - 92, 68, 18);
  ctx.fill();

  ctx.fillStyle = isCancelled ? "#D9421B" : isConfirmed ? emerald : ink;
  ctx.font = "700 19px 'IBM Plex Sans Arabic', 'Plus Jakarta Sans', system-ui, sans-serif";
  const statusLabel = isCancelled
    ? dict.track.statusTitles.cancelled
    : isConfirmed
      ? dict.track.statusTitles[order.status ?? "confirmed"]
      : dict.track.statusTitles.pending_confirmation;

  if (isRtl) {
    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.fillText(statusLabel, innerRight - 22, y + 41, cardW - 136);
    ctx.direction = "ltr";
    ctx.textAlign = "left";
  } else {
    ctx.fillText(statusLabel, innerX + 22, y + 41, cardW - 136);
  }
  y += 94;

  if (order.trackingCode) {
    ctx.fillStyle = "rgba(199, 184, 234, 0.35)";
    drawRoundedRect(ctx, innerX, y, cardW - 92, 56, 16);
    ctx.fill();
    ctx.fillStyle = emerald;
    ctx.font = "600 13px 'IBM Plex Mono', monospace";
    ctx.fillText(labels.waybill, innerX + 20, y + 23);
    ctx.fillStyle = ink;
    ctx.font = "700 18px 'IBM Plex Mono', monospace";
    ctx.fillText(order.trackingCode, innerX + 20, y + 45);
    y += 76;
  }

  drawDashedTearLine(ctx, cardX, cardW, y, outerBg);
  y += 42;

  // Items Header
  ctx.fillStyle = muted;
  ctx.font = "600 13px 'IBM Plex Mono', monospace";
  ctx.fillText(labels.itemsHeader, innerX, y);
  ctx.textAlign = "right";
  ctx.fillText(labels.qtyHeader, innerRight, y);
  ctx.textAlign = "left";
  y += 30;

  for (const item of items) {
    ctx.fillStyle = ink;
    ctx.font = "700 20px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(item.title, innerX, y);

    ctx.textAlign = "right";
    ctx.fillStyle = emerald;
    ctx.font = "700 22px 'IBM Plex Mono', monospace";
    ctx.fillText(`×${item.quantity}`, innerRight, y + 4);
    ctx.textAlign = "left";

    ctx.fillStyle = muted;
    ctx.font = "500 15px 'Plus Jakarta Sans', system-ui, sans-serif";
    const colorDisplay = getColorwayLabel(
      { id: item.colorId, nameEn: item.colorNameEn, nameFr: item.colorNameFr },
      isRtl ? "fr" : locale
    );
    ctx.fillText(`${colorDisplay} • ${item.size}`, innerX, y + 24);
    y += lineH;
  }

  y += 14;
  ctx.strokeStyle = "rgba(17, 18, 17, 0.14)";
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(innerX, y);
  ctx.lineTo(innerRight, y);
  ctx.stroke();
  ctx.setLineDash([]);
  y += 36;

  // Financial Breakdown
  const drawCostRow = (label: string, amount: string, color = muted, bold = false) => {
    ctx.fillStyle = color;
    ctx.font = bold
      ? "800 22px 'Plus Jakarta Sans', system-ui, sans-serif"
      : "500 16px 'IBM Plex Mono', monospace";
    ctx.fillText(label, innerX, y);

    ctx.textAlign = "right";
    ctx.fillStyle = bold ? emerald : color;
    ctx.font = bold
      ? "800 30px 'IBM Plex Mono', monospace"
      : "600 16px 'IBM Plex Mono', monospace";
    ctx.fillText(amount, innerRight, y);
    ctx.textAlign = "left";
    y += bold ? 46 : 32;
  };

  if (order.subtotalDzd !== undefined) {
    drawCostRow(labels.subtotal, formatDZD(order.subtotalDzd, moneyLocale));
  }
  if (order.discountDzd) {
    drawCostRow(
      `${labels.discount}${order.promoCode ? ` (${order.promoCode})` : ""}`,
      `-${formatDZD(order.discountDzd, moneyLocale)}`,
      emerald
    );
  }
  if (order.shippingDzd !== undefined) {
    drawCostRow(labels.shipping, formatDZD(order.shippingDzd, moneyLocale));
  }

  y += 8;
  ctx.strokeStyle = "rgba(17, 18, 17, 0.18)";
  ctx.beginPath();
  ctx.moveTo(innerX, y);
  ctx.lineTo(innerRight, y);
  ctx.stroke();
  y += 42;

  drawCostRow(labels.totalCod, formatDZD(order.totalDzd ?? 0, moneyLocale), ink, true);

  y += 10;
  drawDashedTearLine(ctx, cardX, cardW, y, outerBg);
  y += 42;

  // Bottom Barcode + Footer Guarantee
  const seed = order.id ?? "HV-31000";
  const barWidths: number[] = [];
  const barGaps: number[] = [];
  let totalBarcodeW = 0;
  for (let i = 0; i < 42; i++) {
    const ch = seed.charCodeAt(i % seed.length);
    const bw = ((ch + i * 7) % 4) + 2;
    const bg = ((ch + i * 3) % 3) + 2;
    barWidths.push(bw);
    barGaps.push(bg);
    totalBarcodeW += bw + bg;
  }

  let bx = (W - totalBarcodeW) / 2;
  ctx.fillStyle = ink;
  for (let i = 0; i < barWidths.length; i++) {
    ctx.fillRect(bx, y, barWidths[i], 46);
    bx += barWidths[i] + barGaps[i];
  }

  y += 74;
  ctx.textAlign = "center";
  ctx.fillStyle = muted;
  ctx.font = "600 14px 'IBM Plex Mono', monospace";
  ctx.fillText(`${seed} • WEAR YOUR NARRATIVE`, W / 2, y);

  y += 30;
  ctx.fillStyle = emerald;
  ctx.font = "700 15px 'IBM Plex Mono', monospace";
  ctx.fillText(labels.footerCod, W / 2, y);

  // subtle lilac accent pill at very bottom
  ctx.fillStyle = lilac;
  drawRoundedRect(ctx, W / 2 - 44, y + 20, 88, 6, 3);
  ctx.fill();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/png")
  );
  if (!blob) return null;

  return {
    blob,
    filename: `${labels.filePrefix}-${(order.id ?? "order").toLowerCase()}.png`,
  };
}

/**
 * Triggers instant client-side download of the PNG Atelier ticket.
 */
export async function downloadOrderReceiptPng(params: {
  order: Partial<CustomerOrder>;
  locale: Locale;
  dict: Dictionary;
}): Promise<void> {
  const rendered = await renderOrderReceiptBlob(params);
  if (!rendered) return;

  const url = URL.createObjectURL(rendered.blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = rendered.filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Option 3 Self-Save WhatsApp / Share Sheet Export:
 * - Mobile browsers supporting Web Share files: attaches the PNG ticket directly so user saves in their own WhatsApp/Photos.
 * - Desktop / fallback: opens https://wa.me/?text=... WITHOUT shop phone number so user saves it to their own Saved chat (zero admin spam).
 */
export async function shareOrderReceiptWhatsApp({
  order,
  locale,
  dict,
  receiptUrl,
}: {
  order: Partial<CustomerOrder>;
  locale: Locale;
  dict: Dictionary;
  receiptUrl?: string;
}): Promise<void> {
  const itemsText = (Array.isArray(order.items) ? order.items : [])
    .map((it) => {
      const color = getColorwayLabel(
        { id: it.colorId, nameEn: it.colorNameEn, nameFr: it.colorNameFr, nameAr: it.colorNameAr },
        locale
      );
      return `• ${it.quantity}× ${it.title} (${color} / ${it.size})`;
    })
    .join("\n");

  const summaryText = t3(
    locale,
    [
      `🧾 *HOVEST™ ORAN RECEIPT* — ${order.id ?? ""}`,
      itemsText,
      `📍 ${order.wilayaCode ?? ""} ${order.wilayaName ?? ""} (${(order.deliveryMode ?? "domicile").toUpperCase()})`,
      `💰 *Total due on delivery:* ${formatDZD(order.totalDzd ?? 0, locale)}`,
      receiptUrl ? `🔗 ${receiptUrl}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    [
      `🧾 *REÇU HOVEST™ ORAN* — ${order.id ?? ""}`,
      itemsText,
      `📍 ${order.wilayaCode ?? ""} ${order.wilayaName ?? ""} (${(order.deliveryMode ?? "domicile").toUpperCase()})`,
      `💰 *Total à payer à la livraison :* ${formatDZD(order.totalDzd ?? 0, locale)}`,
      receiptUrl ? `🔗 ${receiptUrl}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
    [
      `🧾 *إيصال طلب HOVEST™* — ${order.id ?? ""}`,
      itemsText,
      `📍 ${order.wilayaCode ?? ""} ${order.wilayaName ?? ""} (${(order.deliveryMode ?? "domicile").toUpperCase()})`,
      `💰 *الإجمالي عند الاستلام:* ${formatDZD(order.totalDzd ?? 0, locale)}`,
      receiptUrl ? `🔗 ${receiptUrl}` : "",
    ]
      .filter(Boolean)
      .join("\n")
  );

  const rendered = await renderOrderReceiptBlob({ order, locale, dict });
  if (rendered && typeof navigator !== "undefined" && typeof File !== "undefined") {
    const file = new File([rendered.blob], rendered.filename, { type: "image/png" });
    const navShare = navigator as Navigator & {
      canShare?: (data: ShareData) => boolean;
      share?: (data: ShareData) => Promise<void>;
    };
    if (navShare.canShare?.({ files: [file] }) && typeof navShare.share === "function") {
      try {
        await navShare.share({
          files: [file],
          title: `HOVEST™ ${order.id ?? ""}`,
          text: summaryText,
        });
        return;
      } catch (err) {
        if ((err as { name?: string })?.name === "AbortError") return;
      }
    }
  }

  // Fallback without recipient phone number -> customer chooses their own WhatsApp chat
  const waSelfUrl = `https://wa.me/?text=${encodeURIComponent(summaryText)}`;
  window.open(waSelfUrl, "_blank", "noopener,noreferrer");
}
