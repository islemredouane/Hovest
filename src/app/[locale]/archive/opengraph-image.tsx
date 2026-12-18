import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { OG_CONTENT_TYPE, OG_SIZE, renderEditorialOgCard } from "@/lib/og-helper";

export const alt = "HOVEST™ Studio Archive - 2025 to SS26";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function ArchiveOgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";

  return renderEditorialOgCard({
    badgeTop: "ARCHIVE • 2025 - SS26",
    headline: t3(typedLocale, "STUDIO ARCHIVE", "ARCHIVE ATELIER", "STUDIO ARCHIVE"),
    subline: "PAST CAPSULES & RESTOCK ALERTS",
    description: t3(
      typedLocale,
      "Explore previous limited capsules - Chase Dreams, Be Water, Chasing Sunsets & Keep Climbing - and request a restock.",
      "Redécouvrez nos éditions passées - Chase Dreams, Be Water, Chasing Sunsets & Keep Climbing - et activez les alertes réassort.",
      "Explore HOVEST™ heritage releases from 2025 & SS26 and join priority restock alerts."
    ),
    specs: ["CHASE DREAMS", "BE WATER", "SS26 CAPSULE"],
    photoPath: "/images/hovest/archive-chase-dreams.jpg",
    secondaryPhotoPath: "/images/hovest/archive-be-water-tee.jpg",
    photoLabel: "ARCHIVE 2025",
    photoTag: "RESTOCK ALERTS",
  });
}
