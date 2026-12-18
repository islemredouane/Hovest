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
    path: "/archive",
    title: t3(
      typedLocale,
      "Studio Archive (2025 — SS26) — HOVEST™ Oran",
      "Archive Atelier (2025 — SS26) — Éditions Passées HOVEST™",
      "أرشيف الاستوديو (2025 — SS26) — HOVEST™ وهران"
    ),
    description: t3(
      typedLocale,
      "Explore previous HOVEST™ Oran capsules (Chase Dreams, Be Water, Chasing Sunsets, Keep Climbing) and request a restock.",
      "Explorez les anciennes éditions HOVEST™ Oran (Chase Dreams, Be Water, Chasing Sunsets, Keep Climbing) et demandez un réassort.",
      "استعرض إصدارات HOVEST™ السابقة وأنشئ تنبيهاً فورياً عند إعادة التزويد أو اطلبها عند الطلب."
    ),
  });
}

export default async function ArchiveLayout({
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
      <CollectionListJsonLd locale={typedLocale} mode="archive" />
      {children}
    </>
  );
}
