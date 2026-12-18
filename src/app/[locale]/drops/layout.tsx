import type { Metadata } from "next";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo";
import { CollectionListJsonLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";

  return buildPageMetadata({
    locale: typedLocale,
    path: "/drops",
    title: t3(
      typedLocale,
      "In-Stock Shop FW26/27 - 340 GSM Hoodies in 15 Colorways",
      "Boutique En Stock FW26/27 - Sweats 340 GSM 15 Coloris",
      "التشكيلة المتوفرة FW26/27 - 15 لوناً بقطن 340 GSM"
    ),
    description: t3(
      typedLocale,
      "Shop immediately available HOVEST™ pieces: Urban Legacy (15 colorways) & New Person 340 GSM, 24–72h COD delivery across Algeria.",
      "Découvrez uniquement les pièces disponibles immédiatement : Urban Legacy (15 coloris) et New Person 340 GSM, livraison 24–72h COD.",
      "تصفح القطع المتوفرة حالياً من Urban Legacy بـ 15 لوناً و New Person بقطن 340 GSM مع التوصيل عبر ZR Express."
    ),
  });
}

export default async function DropsLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";

  return (
    <>
      <CollectionListJsonLd locale={typedLocale} mode="active" />
      {children}
    </>
  );
}
