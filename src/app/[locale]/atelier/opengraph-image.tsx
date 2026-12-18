import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { OG_CONTENT_TYPE, OG_SIZE, renderEditorialOgCard } from "@/lib/og-helper";

export const alt = "HOVEST™ Quality, Care & ZR Express Delivery";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function AtelierOgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";

  return renderEditorialOgCard({
    badgeTop: "QUALITY & DELIVERY",
    headline: t3(typedLocale, "STUDIO STANDARDS", "QUALITÉ D'ATELIER", "STUDIO STANDARDS"),
    subline: "340 GSM CARE • COD INSPECTION",
    description: t3(
      typedLocale,
      "Heavyweight combed cotton care guide, frosted lilac packaging, 48h size exchanges & ZR Express 58-wilaya coverage.",
      "Entretien du coton lourd 340 GSM, pochette lilas givrée, échange de taille sous 48h & réseau ZR Express 58 wilayas.",
      "340 GSM cotton care, inspect-before-paying Cash on Delivery, and 48-hour size exchanges."
    ),
    specs: ["30°C COLD WASH", "OPEN BEFORE PAY", "48H EXCHANGE"],
    photoPath: "/images/hovest/packaging-lilac-mailers.jpg",
    secondaryPhotoPath: "/images/hovest/starter-pack.jpg",
    photoLabel: "LILAC POUCH",
    photoTag: "ATELIER DZ",
  });
}
