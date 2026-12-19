import type { Locale } from "@/lib/i18n/config";

export interface WilayaRate {
  code: string;
  nameFr: string;
  nameAr: string;
  domicile: number;
  stopdesk: number | null;
  etaDays: string;
  /** True when rate comes directly from HOVEST's @hovesst DELIVERY highlight. */
  fromHighlight?: boolean;
}

/**
 * Algerian Wilayas with ZR Express delivery rates.
 * Wilayas 01-20 are seeded from HOVEST's @hovesst DELIVERY highlight;
 * Stop Desk availability is synced with zrexpress.net/en/offices (80 hubs,
 * 54 wilayas; no offices in 33 Illizi, 37 Tindouf, 50 BBM, 56 Djanet).
 * All rates are editable live in /admin (zrexpress.net/api/tarifs returns 404 publicly).
 */
export const WILAYA_RATES: WilayaRate[] = [
  { code: "01", nameFr: "Adrar", nameAr: "أدرار", domicile: 1400, stopdesk: 900, etaDays: "3-5", fromHighlight: true },
  { code: "02", nameFr: "Chlef", nameAr: "الشلف", domicile: 750, stopdesk: 450, etaDays: "1-2", fromHighlight: true },
  { code: "03", nameFr: "Laghouat", nameAr: "الأغواط", domicile: 950, stopdesk: 600, etaDays: "2-3", fromHighlight: true },
  { code: "04", nameFr: "Oum El Bouaghi", nameAr: "أم البواقي", domicile: 800, stopdesk: 450, etaDays: "2-3", fromHighlight: true },
  { code: "05", nameFr: "Batna", nameAr: "باتنة", domicile: 800, stopdesk: 450, etaDays: "2-3", fromHighlight: true },
  { code: "06", nameFr: "Béjaïa", nameAr: "بجاية", domicile: 800, stopdesk: 450, etaDays: "2-3", fromHighlight: true },
  { code: "07", nameFr: "Biskra", nameAr: "بسكرة", domicile: 950, stopdesk: 600, etaDays: "2-3", fromHighlight: true },
  { code: "08", nameFr: "Béchar", nameAr: "بشار", domicile: 1050, stopdesk: 650, etaDays: "2-4", fromHighlight: true },
  { code: "09", nameFr: "Blida", nameAr: "البليدة", domicile: 750, stopdesk: 450, etaDays: "1-2", fromHighlight: true },
  { code: "10", nameFr: "Bouira", nameAr: "البويرة", domicile: 800, stopdesk: 450, etaDays: "2-3", fromHighlight: true },
  { code: "11", nameFr: "Tamanrasset", nameAr: "تمنراست", domicile: 1600, stopdesk: 1050, etaDays: "4-6", fromHighlight: true },
  { code: "12", nameFr: "Tébessa", nameAr: "تبسة", domicile: 850, stopdesk: 450, etaDays: "2-3", fromHighlight: true },
  { code: "13", nameFr: "Tlemcen", nameAr: "تلمسان", domicile: 700, stopdesk: 450, etaDays: "1-2", fromHighlight: true },
  { code: "14", nameFr: "Tiaret", nameAr: "تيارت", domicile: 750, stopdesk: 450, etaDays: "1-2", fromHighlight: true },
  { code: "15", nameFr: "Tizi Ouzou", nameAr: "تيزي وزو", domicile: 800, stopdesk: 450, etaDays: "2-3", fromHighlight: true },
  { code: "16", nameFr: "Alger", nameAr: "الجزائر", domicile: 650, stopdesk: 400, etaDays: "1-2", fromHighlight: true },
  { code: "17", nameFr: "Djelfa", nameAr: "الجلفة", domicile: 950, stopdesk: 600, etaDays: "2-3", fromHighlight: true },
  { code: "18", nameFr: "Jijel", nameAr: "جيجل", domicile: 800, stopdesk: 450, etaDays: "2-3", fromHighlight: true },
  { code: "19", nameFr: "Sétif", nameAr: "سطيف", domicile: 800, stopdesk: 450, etaDays: "2-3", fromHighlight: true },
  { code: "20", nameFr: "Saïda", nameAr: "سعيدة", domicile: 750, stopdesk: 450, etaDays: "1-2", fromHighlight: true },
  { code: "21", nameFr: "Skikda", nameAr: "سكيكدة", domicile: 800, stopdesk: 450, etaDays: "2-3" },
  { code: "22", nameFr: "Sidi Bel Abbès", nameAr: "سيدي بلعباس", domicile: 650, stopdesk: 400, etaDays: "1-2" },
  { code: "23", nameFr: "Annaba", nameAr: "عنابة", domicile: 800, stopdesk: 450, etaDays: "2-3" },
  { code: "24", nameFr: "Guelma", nameAr: "قالمة", domicile: 850, stopdesk: 450, etaDays: "2-3" },
  { code: "25", nameFr: "Constantine", nameAr: "قسنطينة", domicile: 800, stopdesk: 450, etaDays: "2-3" },
  { code: "26", nameFr: "Médéa", nameAr: "المدية", domicile: 800, stopdesk: 450, etaDays: "2-3" },
  { code: "27", nameFr: "Mostaganem", nameAr: "مستغانم", domicile: 650, stopdesk: 400, etaDays: "1-2" },
  { code: "28", nameFr: "M'Sila", nameAr: "المسيلة", domicile: 850, stopdesk: 500, etaDays: "2-3" },
  { code: "29", nameFr: "Mascara", nameAr: "معسكر", domicile: 650, stopdesk: 400, etaDays: "1-2" },
  { code: "30", nameFr: "Ouargla", nameAr: "ورقلة", domicile: 950, stopdesk: 600, etaDays: "2-4" },
  { code: "31", nameFr: "Oran (Atelier)", nameAr: "وهران (المقر)", domicile: 500, stopdesk: 300, etaDays: "24h" },
  { code: "32", nameFr: "El Bayadh", nameAr: "البيض", domicile: 1000, stopdesk: 600, etaDays: "2-4" },
  { code: "33", nameFr: "Illizi", nameAr: "إليزي", domicile: 1600, stopdesk: null, etaDays: "4-6" },
  { code: "34", nameFr: "Bordj Bou Arréridj", nameAr: "برج بوعريريج", domicile: 800, stopdesk: 450, etaDays: "2-3" },
  { code: "35", nameFr: "Boumerdès", nameAr: "بومرداس", domicile: 750, stopdesk: 450, etaDays: "1-2" },
  { code: "36", nameFr: "El Tarf", nameAr: "الطارف", domicile: 850, stopdesk: 500, etaDays: "2-3" },
  { code: "37", nameFr: "Tindouf", nameAr: "تندوف", domicile: 1600, stopdesk: null, etaDays: "4-6" },
  { code: "38", nameFr: "Tissemsilt", nameAr: "تيسمسيلت", domicile: 800, stopdesk: 450, etaDays: "2-3" },
  { code: "39", nameFr: "El Oued", nameAr: "الوادي", domicile: 950, stopdesk: 600, etaDays: "2-4" },
  { code: "40", nameFr: "Khenchela", nameAr: "خنشلة", domicile: 850, stopdesk: 500, etaDays: "2-3" },
  { code: "41", nameFr: "Souk Ahras", nameAr: "سوق أهراس", domicile: 850, stopdesk: 500, etaDays: "2-3" },
  { code: "42", nameFr: "Tipaza", nameAr: "تيبازة", domicile: 750, stopdesk: 450, etaDays: "1-2" },
  { code: "43", nameFr: "Mila", nameAr: "ميلة", domicile: 800, stopdesk: 450, etaDays: "2-3" },
  { code: "44", nameFr: "Aïn Defla", nameAr: "عين الدفلى", domicile: 750, stopdesk: 450, etaDays: "1-2" },
  { code: "45", nameFr: "Naâma", nameAr: "النعامة", domicile: 1000, stopdesk: 600, etaDays: "2-4" },
  { code: "46", nameFr: "Aïn Témouchent", nameAr: "عين تموشنت", domicile: 650, stopdesk: 400, etaDays: "1-2" },
  { code: "47", nameFr: "Ghardaïa", nameAr: "غرداية", domicile: 950, stopdesk: 600, etaDays: "2-4" },
  { code: "48", nameFr: "Relizane", nameAr: "غليزان", domicile: 700, stopdesk: 450, etaDays: "1-2" },
  { code: "49", nameFr: "Timimoun", nameAr: "تيميمون", domicile: 1400, stopdesk: 900, etaDays: "3-5" },
  { code: "50", nameFr: "Bordj Badji Mokhtar", nameAr: "برج باجي مختار", domicile: 1600, stopdesk: null, etaDays: "4-6" },
  { code: "51", nameFr: "Ouled Djellal", nameAr: "أولاد جلال", domicile: 950, stopdesk: 600, etaDays: "2-3" },
  { code: "52", nameFr: "Béni Abbès", nameAr: "بني عباس", domicile: 1100, stopdesk: 700, etaDays: "3-5" },
  { code: "53", nameFr: "In Salah", nameAr: "عين صالح", domicile: 1500, stopdesk: 950, etaDays: "4-6" },
  { code: "54", nameFr: "In Guezzam", nameAr: "عين قزام", domicile: 1600, stopdesk: null, etaDays: "4-6" },
  { code: "55", nameFr: "Touggourt", nameAr: "تقرت", domicile: 950, stopdesk: 600, etaDays: "2-4" },
  { code: "56", nameFr: "Djanet", nameAr: "جانت", domicile: 1600, stopdesk: null, etaDays: "4-6" },
  { code: "57", nameFr: "El M'Ghair", nameAr: "المغير", domicile: 950, stopdesk: 600, etaDays: "2-3" },
  { code: "58", nameFr: "El Meniaa", nameAr: "المنيعة", domicile: 1100, stopdesk: 700, etaDays: "3-5" },
  { code: "59", nameFr: "Aflou", nameAr: "أفلو", domicile: 950, stopdesk: 600, etaDays: "2-3" },
  { code: "60", nameFr: "Barika", nameAr: "بريكة", domicile: 800, stopdesk: 450, etaDays: "2-3" },
  { code: "61", nameFr: "El Kantara", nameAr: "القنطرة", domicile: 950, stopdesk: 600, etaDays: "2-3" },
  { code: "62", nameFr: "Bir El Ater", nameAr: "بئر العاتر", domicile: 850, stopdesk: 450, etaDays: "2-3" },
  { code: "63", nameFr: "El Aricha", nameAr: "العريشة", domicile: 700, stopdesk: 450, etaDays: "1-2" },
  { code: "64", nameFr: "Ksar Chellala", nameAr: "قصر الشلالة", domicile: 750, stopdesk: 450, etaDays: "1-2" },
  { code: "65", nameFr: "Aïn Oussera", nameAr: "عين وسارة", domicile: 950, stopdesk: 600, etaDays: "2-3" },
  { code: "66", nameFr: "Messaad", nameAr: "مسعد", domicile: 950, stopdesk: 600, etaDays: "2-3" },
  { code: "67", nameFr: "Ksar El Boukhari", nameAr: "قصر البخاري", domicile: 800, stopdesk: 450, etaDays: "2-3" },
  { code: "68", nameFr: "Bou Saâda", nameAr: "بوسعادة", domicile: 850, stopdesk: 500, etaDays: "2-3" },
  { code: "69", nameFr: "El Abiodh Sidi Cheikh", nameAr: "الأبيض سيدي الشيخ", domicile: 1000, stopdesk: 600, etaDays: "2-4" },
];

/**
 * Merges persisted wilaya tariffs with canonical 69-wilaya defaults so older
 * 58-wilaya snapshots automatically gain wilayas 59–69 without losing admin edits.
 */
export function mergeWilayaRates(saved?: WilayaRate[] | null): WilayaRate[] {
  if (!Array.isArray(saved) || saved.length === 0) return WILAYA_RATES;
  const byCode = new Map(saved.map((w) => [w.code, w]));
  const merged = WILAYA_RATES.map((def) => byCode.get(def.code) ?? def);
  for (const w of saved) {
    if (!WILAYA_RATES.some((def) => def.code === w.code)) merged.push(w);
  }
  return merged;
}

export function getWilayaLabel(
  wilaya: Pick<WilayaRate, "code" | "nameFr" | "nameAr">,
  locale: Locale
): string {
  if (locale === "ar") return wilaya.nameAr;
  if (locale === "en") {
    if (wilaya.code === "16") return "Algiers";
    if (wilaya.code === "31") return "Oran (Studio)";
  }
  return wilaya.nameFr;
}
