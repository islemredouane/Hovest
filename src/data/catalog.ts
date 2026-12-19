import type { Locale } from "@/lib/i18n/config";

export type CategorySizingMode = "apparel" | "one-size" | "dimensions";
export type GarmentCategory = string;
export type CollectionDrop = "FW26/27" | "SS26" | "ARCHIVE-2025";
export type GarmentSize = "S" | "M" | "L" | "XL" | "ONE_SIZE";

export interface CategoryItem {
  id: string;
  nameEn: string;
  nameFr: string;
  nameAr: string;
  sizingMode: CategorySizingMode;
  order: number;
}

export const CATEGORY_ID_REGEX = /^[a-z0-9][a-z0-9-]{0,31}$/;
export const RESERVED_CATEGORY_IDS = new Set([
  "__proto__",
  "constructor",
  "prototype",
  "all",
  "null",
  "undefined",
]);
export const MAX_CATEGORIES = 40;

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  { id: "hoodie", nameEn: "Hoodies", nameFr: "Sweats", nameAr: "هوديز", sizingMode: "apparel", order: 0 },
  { id: "tee", nameEn: "T-Shirts", nameFr: "T-Shirts", nameAr: "تيشيرتات", sizingMode: "apparel", order: 1 },
  { id: "cap", nameEn: "Caps", nameFr: "Casquettes", nameAr: "قبعات", sizingMode: "one-size", order: 2 },
  { id: "tote", nameEn: "Tote Bags", nameFr: "Sacs Cabas", nameAr: "حقائب", sizingMode: "dimensions", order: 3 },
];

export function slugifyCategoryId(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 32);
}

function cleanCategoryText(val: unknown): string {
  if (typeof val !== "string") return "";
  return val.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, 40);
}

export function isValidCategoryId(id: unknown): id is string {
  return (
    typeof id === "string" &&
    CATEGORY_ID_REGEX.test(id) &&
    !RESERVED_CATEGORY_IDS.has(id)
  );
}

export function isValidSizingMode(mode: unknown): mode is CategorySizingMode {
  return mode === "apparel" || mode === "one-size" || mode === "dimensions";
}

/** Merges persisted categories cleanly while respecting deliberate admin deletions/renames. */
export function mergeCategories(saved?: unknown): CategoryItem[] {
  if (!Array.isArray(saved) || saved.length === 0) {
    return DEFAULT_CATEGORIES.map((c) => ({ ...c }));
  }
  const seen = new Set<string>();
  const result: CategoryItem[] = [];
  for (let i = 0; i < saved.length && result.length < MAX_CATEGORIES; i++) {
    const raw = saved[i];
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    const c = raw as Record<string, unknown>;
    const id = typeof c.id === "string" ? c.id.trim().toLowerCase() : "";
    if (!isValidCategoryId(id) || seen.has(id)) continue;
    const rawEn = cleanCategoryText(c.nameEn);
    const rawFr = cleanCategoryText(c.nameFr);
    const rawAr = cleanCategoryText(c.nameAr);
    const fallback = rawEn || rawFr || rawAr;
    if (!fallback) continue;
    const sizingMode: CategorySizingMode = isValidSizingMode(c.sizingMode)
      ? c.sizingMode
      : "apparel";
    const order =
      typeof c.order === "number" && Number.isFinite(c.order) && c.order >= 0
        ? Math.floor(c.order)
        : i;
    seen.add(id);
    result.push({
      id,
      nameEn: rawEn || fallback,
      nameFr: rawFr || fallback,
      nameAr: rawAr || fallback,
      sizingMode,
      order,
    });
  }
  if (result.length === 0) {
    return DEFAULT_CATEGORIES.map((c) => ({ ...c }));
  }
  return result.sort((a, b) => a.order - b.order);
}

export function getCategoryLabel(
  categoryId: string,
  categories: CategoryItem[],
  locale: Locale
): string {
  const found = categories.find((c) => c.id === categoryId);
  if (found) {
    if (locale === "ar") return found.nameAr || found.nameEn || found.nameFr;
    if (locale === "fr") return found.nameFr || found.nameEn || found.nameAr;
    return found.nameEn || found.nameFr || found.nameAr;
  }
  return categoryId
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function getCategorySizingMode(
  categoryId: string,
  categories: CategoryItem[]
): CategorySizingMode {
  return categories.find((c) => c.id === categoryId)?.sizingMode ?? "apparel";
}

export function formatSizeLabel(size: GarmentSize | string, locale: Locale): string {
  if (size === "ONE_SIZE") {
    if (locale === "ar") return "مقاس موحد";
    if (locale === "fr") return "Taille unique";
    return "One Size";
  }
  return size;
}

export interface ColorwayOption {
  id: string;
  nameEn?: string;
  nameFr: string;
  nameAr: string;
  hex: string;
  printHex: string;
  image: string;
  inStock: boolean;
}

export interface ProductItem {
  id: string;
  slug: string;
  title: string;
  subtitleEn?: string;
  subtitleFr: string;
  subtitleAr: string;
  collection: CollectionDrop;
  category: GarmentCategory;
  status: "active" | "archive";
  /** Default 3800 DA per owner directive; editable in /admin */
  priceDzd: number;
  gsm: number;
  fabricEn?: string;
  fabricFr: string;
  fabricAr: string;
  fitEn?: string;
  fitFr: string;
  fitAr: string;
  descriptionEn?: string;
  descriptionFr: string;
  descriptionAr: string;
  sizes: GarmentSize[];
  defaultColorId: string;
  colorways: ColorwayOption[];
  gallery: string[];
  featured?: boolean;
  badgeEn?: string;
  badgeFr?: string;
  badgeAr?: string;
}

export interface SizeMeasurement {
  size: GarmentSize;
  chestCm: number;
  lengthCm: number;
  shoulderCm: number;
  heightRange: string;
  weightRangeKg: string;
}

/** Boxy Oversized Hoodie measurement guide (reference baseline, editable in /admin). */
export const BOXY_HOODIE_MEASUREMENTS: SizeMeasurement[] = [
  { size: "S", chestCm: 60, lengthCm: 66, shoulderCm: 58, heightRange: "160–171 cm", weightRangeKg: "50–64 kg" },
  { size: "M", chestCm: 63, lengthCm: 69, shoulderCm: 61, heightRange: "170–178 cm", weightRangeKg: "63–75 kg" },
  { size: "L", chestCm: 66, lengthCm: 72, shoulderCm: 64, heightRange: "177–186 cm", weightRangeKg: "74–88 kg" },
  { size: "XL", chestCm: 69, lengthCm: 75, shoulderCm: 67, heightRange: "184–196 cm", weightRangeKg: "86–105 kg" },
];

export const URBAN_LEGACY_COLORWAYS: ColorwayOption[] = [
  { id: "forest-green", nameEn: "Forest Green", nameFr: "Vert Forêt", nameAr: "أخضر غابوي", hex: "#0E4A3D", printHex: "#F4F2ED", image: "/images/hovest/urban-legacy-forest.jpg", inStock: true },
  { id: "beige", nameEn: "Sand Beige", nameFr: "Beige Sable", nameAr: "بيج رملي", hex: "#DDD2BE", printHex: "#6B1D2F", image: "/images/hovest/urban-legacy-beige.jpg", inStock: true },
  { id: "dark-brown", nameEn: "Dark Brown", nameFr: "Marron Foncé", nameAr: "بني داكن", hex: "#3B2822", printHex: "#F4F2ED", image: "/images/hovest/urban-legacy-brown.jpg", inStock: true },
  { id: "turquoise", nameEn: "Turquoise Blue", nameFr: "Bleu Turquoise", nameAr: "أزرق فيروزي", hex: "#0A647A", printHex: "#F4F2ED", image: "/images/hovest/urban-legacy-turquoise.jpg", inStock: true },
  { id: "lilac", nameEn: "Frosted Lilac", nameFr: "Lilas Givré", nameAr: "ليلكي فاتح", hex: "#C2AFE8", printHex: "#F4F2ED", image: "/images/hovest/urban-legacy-multi.jpg", inStock: true },
  { id: "burnt-orange", nameEn: "Burnt Orange", nameFr: "Orange Brûlé", nameAr: "برتقالي محروق", hex: "#D64E18", printHex: "#F4F2ED", image: "/images/hovest/rack-lineup.jpg", inStock: true },
  { id: "royal-blue", nameEn: "Royal Blue", nameFr: "Bleu Royal", nameAr: "أزرق ملكي", hex: "#12348A", printHex: "#F4F2ED", image: "/images/hovest/urban-legacy-multi.jpg", inStock: true },
  { id: "navy", nameEn: "Navy Blue", nameFr: "Bleu Marine", nameAr: "أزرق بحري", hex: "#131C30", printHex: "#F2B63D", image: "/images/hovest/urban-legacy-15colors.jpg", inStock: true },
  { id: "white", nameEn: "Pure White", nameFr: "Blanc Pur", nameAr: "أبيض نقي", hex: "#F4F3EF", printHex: "#0B4B3C", image: "/images/hovest/urban-legacy-15colors.jpg", inStock: true },
  { id: "charcoal", nameEn: "Charcoal Grey", nameFr: "Gris Anthracite", nameAr: "رمادي فحمي", hex: "#2C2E30", printHex: "#D8A8DB", image: "/images/hovest/urban-legacy-15colors.jpg", inStock: true },
  { id: "red", nameEn: "Crimson Red", nameFr: "Rouge Carmin", nameAr: "أحمر قاني", hex: "#B51829", printHex: "#F4F2ED", image: "/images/hovest/urban-legacy-15colors.jpg", inStock: true },
  { id: "sage", nameEn: "Sage Green", nameFr: "Vert Sauge", nameAr: "أخضر مريمية", hex: "#767F62", printHex: "#DCE4A2", image: "/images/hovest/urban-legacy-15colors.jpg", inStock: true },
  { id: "black", nameEn: "Obsidian Black", nameFr: "Noir Obsidienne", nameAr: "أسود داكن", hex: "#111211", printHex: "#626466", image: "/images/hovest/urban-legacy-15colors.jpg", inStock: true },
  { id: "cream", nameEn: "Raw Cream", nameFr: "Crème Écru", nameAr: "كريمي طبيعي", hex: "#EFE8D6", printHex: "#15437A", image: "/images/hovest/urban-legacy-15colors.jpg", inStock: true },
  { id: "sky-blue", nameEn: "Sky Blue", nameFr: "Bleu Ciel", nameAr: "أزرق سماوي", hex: "#7FB6D9", printHex: "#111C2D", image: "/images/hovest/urban-legacy-15colors.jpg", inStock: true },
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "hov-fw26-urban-legacy",
    slug: "urban-legacy",
    title: "URBAN LEGACY",
    subtitleEn: "Unisex Boxy Oversized Hoodie • 15 Colorways",
    subtitleFr: "Sweat à Capuche Boxy Ample Unisexe • 15 Coloris",
    subtitleAr: "هودي أوفرسايزد بوكسي للجنسين • 15 لوناً",
    collection: "FW26/27",
    category: "hoodie",
    status: "active",
    priceDzd: 3800,
    gsm: 340,
    fabricEn: "100% Premium Combed Cotton - 340 GSM Heavyweight Fleece",
    fabricFr: "100 % Coton Peigné - Molleton Lourd 340 GSM",
    fabricAr: "100% قطن فاخر - نسيج ثقيل 340 GSM",
    fitEn: "Structured Boxy Oversized Fit (Unisex)",
    fitFr: "Coupe Boxy Ample Structurée (Unisexe)",
    fitAr: "قصة بوكسي أوفرسايزد متماسكة (للجنسين)",
    descriptionEn: "340 GSM boxy fleece, woven neck label, back screen print.",
    descriptionFr: "Molleton boxy 340 GSM, étiquette tissée, sérigraphie dorsale.",
    descriptionAr: "قطن 340 GSM بقصة بوكسي وليبل منسوج وطباعة خلفية.",
    sizes: ["S", "M", "L", "XL"],
    defaultColorId: "forest-green",
    colorways: URBAN_LEGACY_COLORWAYS,
    gallery: [
      "/images/hovest/urban-legacy-forest.jpg",
      "/images/hovest/urban-legacy-beige.jpg",
      "/images/hovest/urban-legacy-brown.jpg",
      "/images/hovest/urban-legacy-turquoise.jpg",
      "/images/hovest/urban-legacy-multi.jpg",
      "/images/hovest/urban-legacy-15colors.jpg",
      "/images/hovest/rack-lineup.jpg",
    ],
    featured: true,
    badgeEn: "IN STOCK • 15 COLORWAYS",
    badgeFr: "EN STOCK • 15 COLORIS",
    badgeAr: "إصدار متوفر • 15 لوناً",
  },
  {
    id: "hov-fw26-new-person",
    slug: "new-person",
    title: "NEW PERSON",
    subtitleEn: "Unisex Boxy Oversized Hoodie • Lilac Edition",
    subtitleFr: "Sweat à Capuche Boxy Ample Unisexe • Édition Lilas",
    subtitleAr: "هودي أوفرسايزد بوكسي للجنسين • إصدار ليليكي",
    collection: "FW26/27",
    category: "hoodie",
    status: "active",
    priceDzd: 3800,
    gsm: 340,
    fabricEn: "100% Premium Cotton - 340 GSM Structured Fleece",
    fabricFr: "100 % Coton - Molleton Structuré 340 GSM",
    fabricAr: "100% قطن فاخر - نسيج متماسك 340 GSM",
    fitEn: "Unisex Boxy Oversized Fit",
    fitFr: "Coupe Boxy Ample Unisexe",
    fitAr: "قصة بوكسي أوفرسايزد للجنسين",
    descriptionEn: "Limited lilac boxy hoodie in a matching zip pouch.",
    descriptionFr: "Sweat boxy lilas limité dans sa pochette zippée.",
    descriptionAr: "هودي ليليكي محدود يصل داخل كيس التغليف الخاص.",
    sizes: ["S", "M", "L", "XL"],
    defaultColorId: "lilac",
    colorways: [
      {
        id: "lilac",
        nameEn: "Signature Lilac",
        nameFr: "Lilas Signature",
        nameAr: "ليلكي مميز",
        hex: "#C5B0EC",
        printHex: "#3C1E70",
        image: "/images/hovest/new-person-lifestyle.jpg",
        inStock: true,
      },
    ],
    gallery: [
      "/images/hovest/new-person-lifestyle.jpg",
      "/images/hovest/new-person-detail.jpg",
      "/images/hovest/packaging-lilac-mailers.jpg",
    ],
    featured: true,
    badgeEn: "LIMITED EDITION",
    badgeFr: "ÉDITION LIMITÉE",
    badgeAr: "إصدار محدود",
  },
  {
    id: "hov-arc-chase-dreams",
    slug: "chase-dreams",
    title: "CHASE DREAMS (not people)",
    subtitleEn: "Archive Winter Hoodie • Sage & Gold",
    subtitleFr: "Sweat Hiver Archive • Sauge & Or",
    subtitleAr: "هودي شتوي من الأرشيف • أخضر مريمية",
    collection: "ARCHIVE-2025",
    category: "hoodie",
    status: "archive",
    priceDzd: 3800,
    gsm: 340,
    fabricEn: "100% Cotton - 340 GSM",
    fabricFr: "100 % Coton - 340 GSM",
    fabricAr: "100% قطن - 340 GSM",
    fitEn: "Oversized Boxy",
    fitFr: "Coupe Boxy Ample",
    fitAr: "أوفرسايزد بوكسي",
    descriptionEn: "Iconic Winter 2025 archive release. Made to order upon request.",
    descriptionFr: "Pièce emblématique de la collection Hiver 2025. Réassort sur demande.",
    descriptionAr: "قطعة أيقونية من مجموعة شتاء 2025. متوفرة عند إعادة التزويد.",
    sizes: ["S", "M", "L", "XL"],
    defaultColorId: "sage",
    colorways: [
      {
        id: "sage",
        nameEn: "Sage Green",
        nameFr: "Vert Sauge",
        nameAr: "أخضر مريمية",
        hex: "#7A7E64",
        printHex: "#EBD034",
        image: "/images/hovest/archive-chase-dreams.jpg",
        inStock: false,
      },
    ],
    gallery: ["/images/hovest/archive-chase-dreams.jpg"],
    badgeEn: "ARCHIVE 2025",
    badgeFr: "ARCHIVE 2025",
    badgeAr: "أرشيف 2025",
  },
  {
    id: "hov-arc-chasing-sunsets",
    slug: "chasing-sunsets-tote",
    title: "CHASING SUNSETS",
    subtitleEn: "Heavy Canvas Tote Bag • 35 × 40 cm",
    subtitleFr: "Sac Cabas en Toile de Coton • 35 × 40 cm",
    subtitleAr: "حقيبة توت من قماش القطن • 35 × 40 سم",
    collection: "SS26",
    category: "tote",
    status: "archive",
    priceDzd: 3800,
    gsm: 280,
    fabricEn: "Heavyweight Cotton Canvas - 35 × 40 cm",
    fabricFr: "Toile de Coton Épaisse - 35 × 40 cm",
    fabricAr: "قماش قطن فاخر - 35 × 40 سم",
    fitEn: "Everyday & Beach Carry",
    fitFr: "Format Quotidien & Plage",
    fitAr: "حجم يومي عملي",
    descriptionEn: "Durable raw-ecru cotton canvas tote with Mediterranean blue screen print.",
    descriptionFr: "Sac cabas durable en toile écrue avec sérigraphie bleu Méditerranée.",
    descriptionAr: "حقيبة قماشية متينة بلون كريمي وطباعة زرقاء متوسطية.",
    sizes: ["ONE_SIZE"],
    defaultColorId: "cream",
    colorways: [
      {
        id: "cream",
        nameEn: "Ecru Canvas",
        nameFr: "Toile Écrue",
        nameAr: "قماش كريمي",
        hex: "#EBE5D8",
        printHex: "#1E3F8A",
        image: "/images/hovest/archive-chasing-sunsets-tote.jpg",
        inStock: false,
      },
    ],
    gallery: ["/images/hovest/archive-chasing-sunsets-tote.jpg"],
    badgeEn: "ARCHIVE SS26",
    badgeFr: "ARCHIVE SS26",
    badgeAr: "أرشيف SS26",
  },
  {
    id: "hov-arc-be-water",
    slug: "be-water-acid-tee",
    title: "BE WATER MY FRIEND",
    subtitleEn: "Oversized Acid-Wash Tee • 250 GSM",
    subtitleFr: "T-Shirt Coupe Ample Effet Délavé • 250 GSM",
    subtitleAr: "تيشيرت أوفرسايزد أسيد واش • 250 GSM",
    collection: "ARCHIVE-2025",
    category: "tee",
    status: "archive",
    priceDzd: 3800,
    gsm: 250,
    fabricEn: "100% Acid-Washed Cotton - 250 GSM",
    fabricFr: "100 % Coton Effet Délavé - 250 GSM",
    fabricAr: "100% قطن معالج - 250 GSM",
    fitEn: "Oversized Drop-Shoulder",
    fitFr: "Coupe Ample Épaules Tombantes",
    fitAr: "أوفرسايزد بكتف منسدل",
    descriptionEn: "Summer 2025 edition in charcoal acid-wash with glacier blue typography.",
    descriptionFr: "Édition Été 2025 au délavage charbon et typographie bleu glacier.",
    descriptionAr: "إصدار صيف 2025 بلون فحمي مغسول وطباعة زرقاء ثلجية.",
    sizes: ["S", "M", "L", "XL"],
    defaultColorId: "acid-black",
    colorways: [
      {
        id: "acid-black",
        nameEn: "Acid-Wash Black",
        nameFr: "Noir Délavé",
        nameAr: "أسود مغسول",
        hex: "#1E1F21",
        printHex: "#7FC3E8",
        image: "/images/hovest/archive-be-water-tee.jpg",
        inStock: false,
      },
    ],
    gallery: ["/images/hovest/archive-be-water-tee.jpg"],
    badgeEn: "ARCHIVE 2025",
    badgeFr: "ARCHIVE 2025",
    badgeAr: "أرشيف 2025",
  },
  {
    id: "hov-arc-keep-climbing",
    slug: "keep-climbing-cap",
    title: "KEEP CLIMBING",
    subtitleEn: "Distressed Cotton Cap • SS26 Edition",
    subtitleFr: "Casquette Effet Vieilli • Édition SS26",
    subtitleAr: "كاب بتصميم ديستريسد • إصدار محدود",
    collection: "SS26",
    category: "cap",
    status: "archive",
    priceDzd: 3800,
    gsm: 300,
    fabricEn: "Distressed Brushed Cotton",
    fabricFr: "Coton Brossé Effet Vieilli",
    fabricAr: "قطن ممشط بتأثير عتيق",
    fitEn: "One Size Adjustable",
    fitFr: "Taille Unique Réglable",
    fitAr: "مقاس واحد قابل للتعديل",
    descriptionEn: "Embroidered distressed cap from the HOVEST™ summer capsule.",
    descriptionFr: "Casquette brodée à effet vieilli issue de la capsule été HOVEST™.",
    descriptionAr: "قبعة مطرزة بتصميم عتيق من مجموعة الصيف المحدودة.",
    sizes: ["ONE_SIZE"],
    defaultColorId: "dusty-pink",
    colorways: [
      {
        id: "dusty-pink",
        nameEn: "Dusty Rose",
        nameFr: "Rose Poudré",
        nameAr: "وردي ترابي",
        hex: "#CFA69F",
        printHex: "#FFFFFF",
        image: "/images/hovest/starter-pack.jpg",
        inStock: false,
      },
    ],
    gallery: ["/images/hovest/starter-pack.jpg"],
    badgeEn: "ARCHIVE SS26",
    badgeFr: "ARCHIVE SS26",
    badgeAr: "أرشيف SS26",
  },
];

export interface PromoCode {
  code: string;
  discountType: "percent" | "fixed";
  value: number;
  active: boolean;
  usageCount: number;
}

export const INITIAL_PROMOS: PromoCode[] = [
  { code: "ORAN31", discountType: "fixed", value: 300, active: true, usageCount: 12 },
  { code: "HOVEST10", discountType: "percent", value: 10, active: true, usageCount: 8 },
];

export const COMMUNITY_POLL_OPTIONS = [
  {
    id: "A",
    labelEn: "Forest Emerald / Cream",
    labelFr: "Vert Émeraude / Crème",
    labelAr: "أخضر زمردي / كريمي",
    hex: "#0B4B3C",
    initialVotes: 37,
  },
  {
    id: "B",
    labelEn: "Burnt Terracotta / Cream",
    labelFr: "Terracotta Brûlé / Crème",
    labelAr: "تيراكوتا / كريمي",
    hex: "#D64E18",
    initialVotes: 14,
  },
  {
    id: "C",
    labelEn: "Mediterranean Cobalt / Cream",
    labelFr: "Cobalt Méditerranée / Crème",
    labelAr: "أزرق متوسطي / كريمي",
    hex: "#1D5BA6",
    initialVotes: 19,
  },
  {
    id: "D",
    labelEn: "Espresso Sand / Cream",
    labelFr: "Sable Expresso / Crème",
    labelAr: "بني إسبريسو / كريمي",
    hex: "#8E522B",
    initialVotes: 45,
  },
];

const INITIAL_COLORWAY_MAP = new Map<string, ColorwayOption>(
  INITIAL_PRODUCTS.flatMap((p) => p.colorways.map((c) => [c.id, c]))
);

/** Returns a localized colorway label with safe fallback for persisted/cached store data. */
export function getColorwayLabel(
  color: { id?: string; nameEn?: string; nameFr: string; nameAr?: string },
  locale: Locale
): string {
  if (locale === "ar") return color.nameAr || color.nameFr;
  if (locale === "fr") return INITIAL_COLORWAY_MAP.get(color.id ?? "")?.nameFr ?? color.nameFr;
  return color.nameEn ?? INITIAL_COLORWAY_MAP.get(color.id ?? "")?.nameEn ?? color.nameFr;
}

/** Returns localized product text with safe fallback for persisted/cached store data. */
export function getProductCopy(
  product: ProductItem,
  locale: Locale
): {
  subtitle: string;
  fabric: string;
  fit: string;
  description: string;
  badge?: string;
} {
  const seed = INITIAL_PRODUCTS.find((p) => p.id === product.id || p.slug === product.slug);
  if (locale === "ar") {
    return {
      subtitle: product.subtitleAr || product.subtitleFr,
      fabric: product.fabricAr || product.fabricFr,
      fit: product.fitAr || product.fitFr,
      description: product.descriptionAr || product.descriptionFr,
      badge: product.badgeAr ?? product.badgeFr,
    };
  }
  if (locale === "fr") {
    return {
      subtitle: seed?.subtitleFr ?? product.subtitleFr,
      fabric: seed?.fabricFr ?? product.fabricFr,
      fit: seed?.fitFr ?? product.fitFr,
      description: seed?.descriptionFr ?? product.descriptionFr,
      badge: seed?.badgeFr ?? product.badgeFr,
    };
  }
  return {
    subtitle: product.subtitleEn ?? seed?.subtitleEn ?? product.subtitleFr,
    fabric: product.fabricEn ?? seed?.fabricEn ?? product.fabricFr,
    fit: product.fitEn ?? seed?.fitEn ?? product.fitFr,
    description: product.descriptionEn ?? seed?.descriptionEn ?? product.descriptionFr,
    badge: product.badgeEn ?? seed?.badgeEn ?? product.badgeFr,
  };
}
