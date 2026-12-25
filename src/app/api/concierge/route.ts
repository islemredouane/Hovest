import { NextResponse } from "next/server";
import { BOXY_HOODIE_MEASUREMENTS, type GarmentSize } from "@/data/catalog";
import { getWilayaLabel, WILAYA_RATES } from "@/data/wilayas";
import { isValidLocale, type Locale } from "@/lib/i18n/config";
import { isSameOriginRequest, parseJsonBody } from "@/lib/server/admin-auth";
import { checkRateLimit, getClientIp } from "@/lib/server/rate-limit";

const CONCIERGE_MAX_REQUESTS = 40;
const CONCIERGE_WINDOW_MS = 5 * 60 * 1000;

interface ConciergeRequest {
  heightCm?: number;
  weightKg?: number;
  fitPref?: "boxy" | "extra";
  wilayaCode?: string;
  locale?: Locale;
}

function computeSize(height: number, weight: number, extra: boolean): GarmentSize {
  let score = 0;
  if (height >= 184 || weight >= 86) score = 3;
  else if (height >= 177 || weight >= 74) score = 2;
  else if (height >= 170 || weight >= 63) score = 1;
  else score = 0;

  if (extra && score < 3) score += 1;
  const order: GarmentSize[] = ["S", "M", "L", "XL"];
  return order[score] ?? "L";
}

export async function POST(req: Request) {
  if (!isSameOriginRequest(req)) {
    return NextResponse.json({ error: "Forbidden origin." }, { status: 403 });
  }
  const rate = checkRateLimit(
    `concierge:${getClientIp(req)}`,
    CONCIERGE_MAX_REQUESTS,
    CONCIERGE_WINDOW_MS
  );
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }
  const body = await parseJsonBody<ConciergeRequest>(req);
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON request." }, { status: 400 });
  }
  const rawHeight = Number(body.heightCm);
  const rawWeight = Number(body.weightKg);
  const height = Math.round(
    Math.min(215, Math.max(145, Number.isFinite(rawHeight) ? rawHeight : 176))
  );
  const weight = Math.round(
    Math.min(145, Math.max(40, Number.isFinite(rawWeight) ? rawWeight : 72))
  );
  const extra = body.fitPref === "extra";
  const wilaya = WILAYA_RATES.find((w) => w.code === body.wilayaCode) ?? WILAYA_RATES[30];

  const recommendedSize = computeSize(height, weight, extra);
  const spec =
    BOXY_HOODIE_MEASUREMENTS.find((m) => m.size === recommendedSize) ??
    BOXY_HOODIE_MEASUREMENTS[2];

  const locale: Locale =
    typeof body.locale === "string" && isValidLocale(body.locale) ? body.locale : "en";
  const wilayaName = getWilayaLabel(wilaya, locale);
  const etaEn = wilaya.etaDays.endsWith("h") ? wilaya.etaDays : `${wilaya.etaDays}d`;

  const steps =
    locale === "ar"
      ? [
          `تحليل القصة البوكسي 340 GSM للطول ${height} سم و ${weight} كغ`,
          `مطابقة المقاس ${recommendedSize} (${spec.chestCm}×${spec.lengthCm} سم)`,
          `حساب تعريفة ZR Express لولاية ${wilaya.nameAr} (${wilaya.etaDays} أيام)`,
        ]
      : locale === "fr"
        ? [
            `Analyse coupe boxy 340 GSM pour ${height} cm / ${weight} kg`,
            `Correspondance taille ${recommendedSize} (${spec.chestCm}×${spec.lengthCm} cm)`,
            `Tarification ZR Express ${wilaya.nameFr} (${wilaya.etaDays}j)`,
          ]
        : [
            `Analyzed 340 GSM boxy fit for ${height} cm / ${weight} kg`,
            `Matched size ${recommendedSize} (${spec.chestCm}×${spec.lengthCm} cm)`,
            `ZR Express rate for ${wilayaName} (${etaEn})`,
          ];

  return NextResponse.json({
    recommendedSize,
    chestCm: spec.chestCm,
    lengthCm: spec.lengthCm,
    domicileDzd: wilaya.domicile,
    stopdeskDzd: wilaya.stopdesk,
    wilayaName,
    etaDays: wilaya.etaDays,
    steps,
  });
}
