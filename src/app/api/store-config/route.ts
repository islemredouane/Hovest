import { NextResponse } from "next/server";
import {
  isAuthorizedAdmin,
  isSameOriginRequest,
  parseJsonBody,
} from "@/lib/server/admin-auth";
import {
  getStoreConfigFromDb,
  saveStoreConfigToDb,
  type StoredStoreConfig,
} from "@/lib/server/hovest-db";

function isValidProductsArray(val: unknown): val is unknown[] {
  if (!Array.isArray(val) || val.length === 0 || val.length > 100) return false;
  return val.every((item) => {
    if (!item || typeof item !== "object") return false;
    const p = item as Record<string, unknown>;
    return (
      typeof p.id === "string" &&
      p.id.trim().length > 0 &&
      typeof p.slug === "string" &&
      p.slug.trim().length > 0 &&
      typeof p.title === "string" &&
      p.title.trim().length > 0 &&
      typeof p.priceDzd === "number" &&
      Number.isFinite(p.priceDzd) &&
      p.priceDzd >= 100 &&
      p.priceDzd <= 500_000 &&
      Array.isArray(p.colorways) &&
      p.colorways.length > 0
    );
  });
}

function isValidWilayasArray(val: unknown): val is unknown[] {
  if (!Array.isArray(val) || val.length === 0 || val.length > 80) return false;
  return val.every((item) => {
    if (!item || typeof item !== "object") return false;
    const w = item as Record<string, unknown>;
    const validStopdesk =
      w.stopdesk === null ||
      (typeof w.stopdesk === "number" &&
        Number.isFinite(w.stopdesk) &&
        w.stopdesk >= 0 &&
        w.stopdesk <= 20_000);
    return (
      typeof w.code === "string" &&
      w.code.trim().length > 0 &&
      w.code.trim().length <= 4 &&
      typeof w.nameFr === "string" &&
      typeof w.nameAr === "string" &&
      typeof w.domicile === "number" &&
      Number.isFinite(w.domicile) &&
      w.domicile >= 0 &&
      w.domicile <= 20_000 &&
      validStopdesk
    );
  });
}

function sanitizePromoCodes(val: unknown): unknown[] | null {
  if (!Array.isArray(val) || val.length > 50) return null;
  const sanitized: unknown[] = [];
  for (const item of val) {
    if (!item || typeof item !== "object") return null;
    const promo = item as Record<string, unknown>;
    const code =
      typeof promo.code === "string"
        ? promo.code.trim().toUpperCase().slice(0, 24)
        : "";
    const discountType =
      promo.discountType === "percent" || promo.discountType === "fixed"
        ? promo.discountType
        : null;
    const value = Number(promo.value);
    if (!/^[A-Z0-9_-]{2,24}$/.test(code) || !discountType || !Number.isFinite(value)) {
      return null;
    }
    if (discountType === "percent" && (value <= 0 || value > 90)) return null;
    if (discountType === "fixed" && (value <= 0 || value > 50_000)) return null;
    sanitized.push({
      code,
      discountType,
      value: Math.round(value),
      active: Boolean(promo.active),
      usageCount: Math.max(0, Math.floor(Number(promo.usageCount) || 0)),
    });
  }
  return sanitized;
}

export async function GET() {
  const config = await getStoreConfigFromDb();
  return NextResponse.json(
    { ok: true, config },
    {
      headers: {
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
      },
    }
  );
}

export async function PATCH(req: Request) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Origine non autorisée." }, { status: 403 });
  }
  if (!(await isAuthorizedAdmin(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await parseJsonBody<StoredStoreConfig>(req);
  if (!body) {
    return NextResponse.json({ error: "Requête JSON invalide." }, { status: 400 });
  }

  if (body.products !== undefined && !isValidProductsArray(body.products)) {
    return NextResponse.json({ error: "Catalogue produits invalide." }, { status: 400 });
  }
  if (body.wilayas !== undefined && !isValidWilayasArray(body.wilayas)) {
    return NextResponse.json({ error: "Tarifs wilayas invalides." }, { status: 400 });
  }
  let sanitizedPromos: unknown[] | undefined;
  if (body.promoCodes !== undefined) {
    const parsedPromos = sanitizePromoCodes(body.promoCodes);
    if (!parsedPromos) {
      return NextResponse.json({ error: "Codes promo invalides." }, { status: 400 });
    }
    sanitizedPromos = parsedPromos;
  }

  let ownerWhatsApp: string | undefined;
  if (body.ownerWhatsApp !== undefined) {
    if (typeof body.ownerWhatsApp !== "string") {
      return NextResponse.json({ error: "Numéro WhatsApp invalide." }, { status: 400 });
    }
    const digits = body.ownerWhatsApp.replace(/\D/g, "");
    if (digits.length < 9 || digits.length > 15) {
      return NextResponse.json({ error: "Numéro WhatsApp invalide." }, { status: 400 });
    }
    ownerWhatsApp = digits;
  }

  const saved = await saveStoreConfigToDb({
    ...(body.products !== undefined ? { products: body.products } : {}),
    ...(body.wilayas !== undefined ? { wilayas: body.wilayas } : {}),
    ...(sanitizedPromos !== undefined ? { promoCodes: sanitizedPromos } : {}),
    ...(ownerWhatsApp !== undefined ? { ownerWhatsApp } : {}),
  });
  return NextResponse.json(
    { ok: true, config: saved },
    { headers: { "Cache-Control": "no-store" } }
  );
}
