import { NextResponse } from "next/server";
import {
  DEFAULT_CATEGORIES,
  INITIAL_PRODUCTS,
  isValidCategoryId,
  isValidSizingMode,
  MAX_CATEGORIES,
  type CategoryItem,
  type ProductItem,
} from "@/data/catalog";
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

const VALID_PRODUCT_SIZES = new Set(["S", "M", "L", "XL", "ONE_SIZE"]);

function cleanLabel(val: unknown, maxLen: number): string {
  if (typeof val !== "string") return "";
  return val.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, maxLen);
}

function sanitizeCategories(val: unknown): CategoryItem[] | null {
  if (!Array.isArray(val) || val.length === 0 || val.length > MAX_CATEGORIES) {
    return null;
  }
  const seen = new Set<string>();
  const sanitized: CategoryItem[] = [];
  for (let i = 0; i < val.length; i++) {
    const item = val[i];
    if (!item || typeof item !== "object" || Array.isArray(item)) return null;
    const c = item as Record<string, unknown>;
    const rawId = typeof c.id === "string" ? c.id.trim().toLowerCase() : "";
    if (!isValidCategoryId(rawId) || seen.has(rawId)) return null;
    if (!isValidSizingMode(c.sizingMode)) return null;

    const nameEn = cleanLabel(c.nameEn, 40);
    const nameFr = cleanLabel(c.nameFr, 40);
    const nameAr = cleanLabel(c.nameAr, 40);
    const fallback = nameEn || nameFr || nameAr;
    if (!fallback) return null;

    const order =
      typeof c.order === "number" && Number.isFinite(c.order) && c.order >= 0
        ? Math.floor(c.order)
        : i;

    seen.add(rawId);
    sanitized.push({
      id: rawId,
      nameEn: nameEn || fallback,
      nameFr: nameFr || fallback,
      nameAr: nameAr || fallback,
      sizingMode: c.sizingMode,
      order,
    });
  }
  return sanitized.sort((a, b) => a.order - b.order);
}

function isSafeHex(val: unknown): boolean {
  return typeof val === "string" && /^#[0-9a-fA-F]{3,8}$/.test(val.trim());
}

function isSafeImageUrl(val: unknown): boolean {
  if (typeof val !== "string") return false;
  const trimmed = val.trim();
  return (
    (trimmed.startsWith("/") && !trimmed.startsWith("//")) ||
    trimmed.startsWith("https://")
  );
}

function isValidProductsArray(val: unknown): val is ProductItem[] {
  if (!Array.isArray(val) || val.length === 0 || val.length > 100) return false;
  return val.every((item) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return false;
    const p = item as Record<string, unknown>;
    const validSizes =
      p.sizes === undefined ||
      (Array.isArray(p.sizes) &&
        p.sizes.length > 0 &&
        p.sizes.length <= 8 &&
        p.sizes.every((sz) => typeof sz === "string" && VALID_PRODUCT_SIZES.has(sz)));
    const validCategory =
      p.category === undefined || isValidCategoryId(p.category);
    const validGallery =
      p.gallery === undefined ||
      (Array.isArray(p.gallery) && p.gallery.every((g) => isSafeImageUrl(g)));
    const validColorways =
      Array.isArray(p.colorways) &&
      p.colorways.length > 0 &&
      p.colorways.length <= 30 &&
      p.colorways.every((cw) => {
        if (!cw || typeof cw !== "object" || Array.isArray(cw)) return false;
        const c = cw as Record<string, unknown>;
        return (
          typeof c.id === "string" &&
          c.id.trim().length > 0 &&
          c.id.length <= 64 &&
          (c.hex === undefined || isSafeHex(c.hex)) &&
          (c.printHex === undefined || isSafeHex(c.printHex)) &&
          (c.image === undefined || isSafeImageUrl(c.image))
        );
      });
    return (
      typeof p.id === "string" &&
      p.id.trim().length > 0 &&
      p.id.length <= 80 &&
      typeof p.slug === "string" &&
      p.slug.trim().length > 0 &&
      p.slug.length <= 80 &&
      typeof p.title === "string" &&
      p.title.trim().length > 0 &&
      p.title.length <= 120 &&
      typeof p.priceDzd === "number" &&
      Number.isFinite(p.priceDzd) &&
      p.priceDzd >= 100 &&
      p.priceDzd <= 500_000 &&
      validCategory &&
      validSizes &&
      validGallery &&
      validColorways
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

function toPublicStoreConfig(config: StoredStoreConfig | null): StoredStoreConfig | null {
  if (!config) return null;
  const publicPromos = Array.isArray(config.promoCodes)
    ? config.promoCodes
        .filter(
          (p): p is Record<string, unknown> =>
            Boolean(p && typeof p === "object" && (p as Record<string, unknown>).active === true)
        )
        .map((p) => ({
          code: p.code,
          discountType: p.discountType,
          value: p.value,
          active: true,
          usageCount: 0,
        }))
    : undefined;
  return {
    ...(config.categories !== undefined ? { categories: config.categories } : {}),
    ...(config.products !== undefined ? { products: config.products } : {}),
    ...(config.wilayas !== undefined ? { wilayas: config.wilayas } : {}),
    ...(publicPromos !== undefined ? { promoCodes: publicPromos } : {}),
    ...(config.ownerWhatsApp !== undefined ? { ownerWhatsApp: config.ownerWhatsApp } : {}),
  };
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  if (url.searchParams.get("scope") === "admin") {
    if (!(await isAuthorizedAdmin(req))) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }
    const config = await getStoreConfigFromDb();
    return NextResponse.json(
      { ok: true, config },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const config = await getStoreConfigFromDb();
  return NextResponse.json(
    { ok: true, config: toPublicStoreConfig(config) },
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

  let sanitizedCategories: CategoryItem[] | undefined;
  if (body.categories !== undefined) {
    const parsedCats = sanitizeCategories(body.categories);
    if (!parsedCats) {
      return NextResponse.json({ error: "Catégories invalides." }, { status: 400 });
    }
    sanitizedCategories = parsedCats;
  }

  if (body.products !== undefined && !isValidProductsArray(body.products)) {
    return NextResponse.json({ error: "Catalogue produits invalide." }, { status: 400 });
  }

  // Prevent prototype pollution or dangling category IDs across both category-only and product-only PATCHes
  if (sanitizedCategories || body.products !== undefined) {
    const currentDbConfig =
      sanitizedCategories && body.products !== undefined
        ? null
        : await getStoreConfigFromDb();
    const effectiveCategories = sanitizedCategories
      ? sanitizedCategories
      : Array.isArray(currentDbConfig?.categories) && currentDbConfig.categories.length > 0
        ? (currentDbConfig.categories as CategoryItem[])
        : DEFAULT_CATEGORIES;

    const validIds = new Set(effectiveCategories.map((c) => c.id));
    const referenceProducts =
      body.products !== undefined
        ? (body.products as ProductItem[])
        : Array.isArray(currentDbConfig?.products) && currentDbConfig.products.length > 0
          ? (currentDbConfig.products as ProductItem[])
          : INITIAL_PRODUCTS;
    const orphan = referenceProducts.find(
      (p) => p && typeof p.category === "string" && !validIds.has(p.category)
    );
    if (orphan) {
      return NextResponse.json(
        {
          error: sanitizedCategories
            ? `Impossible de supprimer la catégorie "${orphan.category}" car des pièces l'utilisent encore.`
            : `Catégorie "${orphan.category}" introuvable.`,
        },
        { status: 400 }
      );
    }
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
    ...(sanitizedCategories !== undefined ? { categories: sanitizedCategories } : {}),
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
