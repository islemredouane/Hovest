import { NextResponse } from "next/server";
import {
  INITIAL_PRODUCTS,
  INITIAL_PROMOS,
  type ProductItem,
  type PromoCode,
} from "@/data/catalog";
import { mergeWilayaRates, WILAYA_RATES, type WilayaRate } from "@/data/wilayas";
import {
  isAuthorizedAdmin,
  isSameOriginRequest,
  parseJsonBody,
} from "@/lib/server/admin-auth";
import {
  getStoreConfigFromDb,
  listOrdersFromDb,
  saveOrderToDb,
  updateOrderInDb,
  type StoredOrder,
} from "@/lib/server/hovest-db";
import { checkRateLimit, getClientIp } from "@/lib/server/rate-limit";
import {
  buildWhatsAppLink,
  generateOrderCode,
  isValidAlgerianPhone,
  sanitizeAlgerianPhone,
} from "@/lib/utils";

const VALID_ORDER_STATUSES = new Set<StoredOrder["status"]>([
  "pending_confirmation",
  "confirmed",
  "packed",
  "dispatched",
  "delivered",
  "cancelled",
]);

const VALID_SIZES = new Set(["S", "M", "L", "XL", "ONE_SIZE"]);
const LOOKUP_MAX_REQUESTS = 25;
const CREATE_MAX_REQUESTS = 8;
const WINDOW_MS = 10 * 60 * 1000;

interface OrderPayload {
  customerName: string;
  phone: string;
  wilayaCode: string;
  wilayaName?: string;
  commune: string;
  deliveryMode: "domicile" | "stopdesk";
  shippingDzd?: number;
  subtotalDzd?: number;
  discountDzd?: number;
  promoCode?: string;
  totalDzd?: number;
  notes?: string;
  items: StoredOrder["items"];
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

function escapeTelegramMarkdown(text: string): string {
  return text.replace(/([\\_*`\[\]])/g, "\\$1");
}

async function notifyTelegram(order: StoredOrder) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const totalUnits = order.items.reduce((sum, i) => sum + i.quantity, 0);
  const lines = order.items
    .map(
      (i) =>
        `• ${i.quantity}x ${escapeTelegramMarkdown(i.title)} (${escapeTelegramMarkdown(i.colorNameFr)} / ${escapeTelegramMarkdown(i.size)})`
    )
    .join("\n");

  const waUrl = buildWhatsAppLink(
    order.phone,
    `Salam ${order.customerName}, HOVEST™ ici pour confirmer votre commande ${order.id} (${order.totalDzd} DA).`
  ).replace(/[()]/g, "");

  const text = [
    `🟢 *NOUVELLE COMMANDE HOVEST™* - \`${order.id}\``,
    `👤 *Client:* ${escapeTelegramMarkdown(order.customerName)}`,
    `📞 *Tél:* ${escapeTelegramMarkdown(order.phone)}`,
    `📍 *Wilaya:* ${escapeTelegramMarkdown(order.wilayaCode)} ${escapeTelegramMarkdown(order.wilayaName)} - ${escapeTelegramMarkdown(order.commune)}`,
    `🚚 *Mode:* ${order.deliveryMode.toUpperCase()} (${order.shippingDzd} DA)`,
    `📦 *Articles (${totalUnits} pièce${totalUnits > 1 ? "s" : ""}):*\n${lines}`,
    order.discountDzd
      ? `🏷️ *Réduction (${escapeTelegramMarkdown(order.promoCode ?? "PACK")}):* -${order.discountDzd} DA`
      : "",
    `💰 *TOTAL COD:* *${order.totalDzd} DA*`,
    order.notes ? `📝 *Note:* ${escapeTelegramMarkdown(order.notes)}` : "",
    `💬 [Confirmer via WhatsApp](${waUrl})`,
  ]
    .filter(Boolean)
    .join("\n");

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "Markdown",
      disable_web_page_preview: true,
    }),
  }).catch(() => undefined);
}

async function persistToSupabase(order: StoredOrder) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;

  await fetch(`${url}/rest/v1/hovest_orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      order_code: order.id,
      customer_name: order.customerName,
      phone: order.phone,
      wilaya_code: order.wilayaCode,
      wilaya_name: order.wilayaName,
      commune: order.commune,
      delivery_mode: order.deliveryMode,
      shipping_dzd: order.shippingDzd,
      subtotal_dzd: order.subtotalDzd,
      discount_dzd: order.discountDzd ?? 0,
      promo_code: order.promoCode ?? null,
      total_dzd: order.totalDzd,
      notes: order.notes ?? null,
      items: order.items,
      status: order.status,
    }),
  }).catch(() => undefined);
}

function toPublicOrderSummary(match: StoredOrder) {
  return {
    id: match.id,
    createdAt: match.createdAt,
    updatedAt: match.updatedAt,
    wilayaCode: match.wilayaCode,
    wilayaName: match.wilayaName,
    deliveryMode: match.deliveryMode,
    shippingDzd: match.shippingDzd,
    subtotalDzd: match.subtotalDzd,
    discountDzd: match.discountDzd,
    totalDzd: match.totalDzd,
    status: match.status,
    trackingCode: match.trackingCode,
    items: match.items,
  };
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code")?.trim().toUpperCase();
  const phone = url.searchParams.get("phone")?.trim();

  // Public customer order lookup (supports code+phone OR phone-only with zero PII exposed)
  if (phone) {
    const rate = checkRateLimit(
      `orders-lookup:${getClientIp(req)}`,
      LOOKUP_MAX_REQUESTS,
      WINDOW_MS
    );
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Trop de recherches. Réessayez plus tard." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const cleanPhone = sanitizeAlgerianPhone(phone);
    if (cleanPhone.length < 9 || cleanPhone.length > 15) {
      return NextResponse.json({ error: "Numéro invalide." }, { status: 400 });
    }
    const orders = await listOrdersFromDb();
    const phoneMatches = orders
      .filter((o) => sanitizeAlgerianPhone(o.phone) === cleanPhone)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    if (code) {
      const exact = phoneMatches.find((o) => o.id.toUpperCase() === code);
      if (!exact) {
        return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
      }
      return NextResponse.json(
        {
          ok: true,
          order: toPublicOrderSummary(exact),
          orders: phoneMatches.map(toPublicOrderSummary),
        },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    if (phoneMatches.length === 0) {
      return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
    }

    return NextResponse.json(
      {
        ok: true,
        order: toPublicOrderSummary(phoneMatches[0]),
        orders: phoneMatches.map(toPublicOrderSummary),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  // Admin full order list
  if (!(await isAuthorizedAdmin(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const orders = await listOrdersFromDb();
  return NextResponse.json(
    { ok: true, orders },
    { headers: { "Cache-Control": "no-store" } }
  );
}

function sanitizeOrderItems(rawItems: StoredOrder["items"] | undefined): StoredOrder["items"] {
  if (!Array.isArray(rawItems)) return [];
  return rawItems
    .slice(0, 15)
    .filter((it) => it && typeof it.title === "string" && cleanText(it.title, 120).length > 0)
    .map((it) => {
      const rawSize = cleanText(it.size, 12).toUpperCase();
      return {
        productId: cleanText(it.productId, 64) || undefined,
        slug: cleanText(it.slug, 80) || undefined,
        title: cleanText(it.title, 120),
        colorId: cleanText(it.colorId, 64) || undefined,
        colorNameEn: cleanText(it.colorNameEn, 60) || undefined,
        colorNameFr: cleanText(it.colorNameFr, 60) || "Standard",
        colorNameAr: cleanText(it.colorNameAr, 60) || undefined,
        colorHex: cleanText(it.colorHex, 20) || undefined,
        size: VALID_SIZES.has(rawSize) ? rawSize : "M",
        quantity: Math.min(20, Math.max(1, Math.floor(Number(it.quantity) || 1))),
        image: typeof it.image === "string" && it.image.startsWith("/") ? it.image.slice(0, 240) : undefined,
      };
    });
}

export async function POST(req: Request) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }

  const rate = checkRateLimit(
    `orders-create:${getClientIp(req)}`,
    CREATE_MAX_REQUESTS,
    WINDOW_MS
  );
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Trop de commandes envoyées. Patientez quelques minutes." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  const payload = await parseJsonBody<OrderPayload>(req);
  if (!payload) {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400 });
  }

  const customerName = cleanText(payload.customerName, 80);
  const commune = cleanText(payload.commune, 80);
  if (customerName.length < 2 || !isValidAlgerianPhone(payload.phone || "")) {
    return NextResponse.json(
      { error: "Nom ou numéro algérien invalide." },
      { status: 400 }
    );
  }
  if (commune.length < 2) {
    return NextResponse.json(
      { error: "Commune ou adresse requise." },
      { status: 400 }
    );
  }

  const cleanItems = sanitizeOrderItems(payload.items);
  if (cleanItems.length === 0) {
    return NextResponse.json({ error: "Panier vide." }, { status: 400 });
  }

  // Canonical server-side pricing, shipping & promo verification (zero trust in client totals)
  const storeConfig = await getStoreConfigFromDb();
  const activeProducts = (
    Array.isArray(storeConfig?.products) && storeConfig.products.length > 0
      ? storeConfig.products
      : INITIAL_PRODUCTS
  ) as ProductItem[];
  const activeWilayas = mergeWilayaRates(
    Array.isArray(storeConfig?.wilayas) && storeConfig.wilayas.length > 0
      ? (storeConfig.wilayas as WilayaRate[])
      : WILAYA_RATES
  );
  const activePromos = (
    Array.isArray(storeConfig?.promoCodes)
      ? storeConfig.promoCodes
      : INITIAL_PROMOS
  ) as PromoCode[];

  let subtotalDzd = 0;
  const canonicalItems: StoredOrder["items"] = [];
  for (const item of cleanItems) {
    const matched = activeProducts.find(
      (p) =>
        (item.productId && p.id === item.productId) ||
        (item.slug && p.slug === item.slug) ||
        p.title.toLowerCase() === item.title.toLowerCase()
    );
    if (!matched || !Number.isFinite(matched.priceDzd) || matched.priceDzd <= 0) {
      return NextResponse.json(
        { error: "Un article du panier n'existe plus dans le catalogue." },
        { status: 400 }
      );
    }
    subtotalDzd += Math.round(matched.priceDzd) * item.quantity;
    const resolvedSize =
      Array.isArray(matched.sizes) && matched.sizes.includes(item.size as ProductItem["sizes"][number])
        ? item.size
        : Array.isArray(matched.sizes) && matched.sizes.length > 0
          ? matched.sizes[0]
          : item.size === "ONE_SIZE"
            ? "M"
            : item.size;
    canonicalItems.push({
      ...item,
      productId: matched.id,
      slug: matched.slug,
      title: matched.title,
      size: resolvedSize,
    });
  }

  const wilayaCode = cleanText(payload.wilayaCode, 4);
  const matchedWilaya = activeWilayas.find((w) => w.code === wilayaCode);
  if (!matchedWilaya) {
    return NextResponse.json({ error: "Wilaya invalide." }, { status: 400 });
  }

  const effectiveMode: "domicile" | "stopdesk" =
    payload.deliveryMode === "stopdesk" && matchedWilaya.stopdesk !== null
      ? "stopdesk"
      : "domicile";
  const shippingDzd =
    effectiveMode === "stopdesk" && matchedWilaya.stopdesk !== null
      ? Math.round(matchedWilaya.stopdesk)
      : Math.round(matchedWilaya.domicile);

  const totalQty = canonicalItems.reduce((sum, it) => sum + it.quantity, 0);
  const bundleDiscount = totalQty >= 2 ? 400 : 0;

  const requestedPromo = cleanText(payload.promoCode, 24).toUpperCase();
  const matchedPromo =
    requestedPromo && requestedPromo !== "PACK2"
      ? activePromos.find((p) => p.code.toUpperCase() === requestedPromo && p.active)
      : undefined;
  const promoDiscount = matchedPromo
    ? matchedPromo.discountType === "percent"
      ? Math.round((subtotalDzd * matchedPromo.value) / 100)
      : Math.round(matchedPromo.value)
    : 0;

  const totalDiscount = Math.min(subtotalDzd, bundleDiscount + promoDiscount);
  const discountDzd = totalDiscount > 0 ? totalDiscount : undefined;
  const resolvedPromoCode = matchedPromo
    ? matchedPromo.code
    : bundleDiscount > 0
      ? "PACK2"
      : undefined;
  const totalDzd = Math.max(0, subtotalDzd - totalDiscount) + shippingDzd;

  const cleanPhone = sanitizeAlgerianPhone(payload.phone);
  const notes = cleanText(payload.notes, 300) || undefined;

  const order: StoredOrder = {
    id: generateOrderCode(),
    createdAt: new Date().toISOString(),
    customerName,
    phone: cleanPhone,
    wilayaCode: matchedWilaya.code,
    wilayaName: matchedWilaya.nameFr,
    commune,
    deliveryMode: effectiveMode,
    shippingDzd,
    subtotalDzd,
    discountDzd,
    promoCode: resolvedPromoCode,
    totalDzd,
    notes,
    status: "pending_confirmation",
    items: canonicalItems,
  };

  await Promise.all([
    saveOrderToDb(order),
    persistToSupabase(order),
    notifyTelegram(order),
  ]);

  return NextResponse.json(
    {
      ok: true,
      orderId: order.id,
      phone: cleanPhone,
      status: order.status,
      order,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PATCH(req: Request) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }
  if (!(await isAuthorizedAdmin(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await parseJsonBody<{
    orderId?: string;
    status?: StoredOrder["status"];
    trackingCode?: string;
    adminNote?: string;
    commune?: string;
    deliveryMode?: "domicile" | "stopdesk";
    items?: StoredOrder["items"];
    subtotalDzd?: number;
    discountDzd?: number;
    totalDzd?: number;
  }>(req);
  if (!body) {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400 });
  }

  const orderId = cleanText(body.orderId, 32);
  if (!orderId) {
    return NextResponse.json({ error: "orderId requis." }, { status: 400 });
  }
  if (body.status !== undefined && !VALID_ORDER_STATUSES.has(body.status)) {
    return NextResponse.json({ error: "Statut de commande invalide." }, { status: 400 });
  }
  if (
    body.deliveryMode !== undefined &&
    body.deliveryMode !== "domicile" &&
    body.deliveryMode !== "stopdesk"
  ) {
    return NextResponse.json({ error: "Mode de livraison invalide." }, { status: 400 });
  }

  const cleanItems = body.items ? sanitizeOrderItems(body.items) : undefined;
  const subtotalNum = Number(body.subtotalDzd);
  const discountNum = Number(body.discountDzd);
  const totalNum = Number(body.totalDzd);

  const updated = await updateOrderInDb(orderId, {
    ...(body.status ? { status: body.status } : {}),
    ...(body.trackingCode !== undefined
      ? { trackingCode: cleanText(body.trackingCode, 40) }
      : {}),
    ...(body.adminNote !== undefined
      ? { adminNote: cleanText(body.adminNote, 300) }
      : {}),
    ...(body.commune !== undefined ? { commune: cleanText(body.commune, 80) } : {}),
    ...(body.deliveryMode ? { deliveryMode: body.deliveryMode } : {}),
    ...(cleanItems && cleanItems.length > 0 ? { items: cleanItems } : {}),
    ...(body.subtotalDzd !== undefined && Number.isFinite(subtotalNum)
      ? { subtotalDzd: Math.min(5_000_000, Math.max(0, Math.round(subtotalNum))) }
      : {}),
    ...(body.discountDzd !== undefined && Number.isFinite(discountNum)
      ? { discountDzd: Math.min(5_000_000, Math.max(0, Math.round(discountNum))) }
      : {}),
    ...(body.totalDzd !== undefined && Number.isFinite(totalNum)
      ? { totalDzd: Math.min(5_000_000, Math.max(0, Math.round(totalNum))) }
      : {}),
  });

  if (!updated) {
    return NextResponse.json({ error: "Commande introuvable." }, { status: 404 });
  }

  return NextResponse.json(
    { ok: true, order: updated },
    { headers: { "Cache-Control": "no-store" } }
  );
}
