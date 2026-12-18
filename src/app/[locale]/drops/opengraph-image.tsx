import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { OG_CONTENT_TYPE, OG_SIZE, renderEditorialOgCard } from "@/lib/og-helper";

export const alt = "HOVEST™ In-Stock Shop — FW26/27";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function DropsOgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";

  return renderEditorialOgCard({
    badgeTop: t3(typedLocale, "IN STOCK • FW26/27", "EN STOCK • FW26/27", "IN STOCK • FW26/27"),
    headline: t3(typedLocale, "IN-STOCK SHOP", "BOUTIQUE EN STOCK", "FW26/27 SHOP"),
    subline: "URBAN LEGACY & NEW PERSON",
    description: t3(
      typedLocale,
      "Immediate 24–72h ZR Express dispatch across 58 wilayas. Pick from 15 colorways and inspect before paying cash.",
      "Pièces prêtes à expédier sous 24–72h via ZR Express vers 58 wilayas. 15 coloris au choix & paiement après vérification.",
      "Ready-to-ship 340 GSM boxy hoodies in 15 colorways with 24–72h Cash on Delivery across Algeria."
    ),
    specs: ["URBAN LEGACY", "NEW PERSON", typedLocale === "fr" ? "3 800 DA" : "3,800 DZD"],
    photoPath: "/images/hovest/urban-legacy-multi.jpg",
    secondaryPhotoPath: "/images/hovest/urban-legacy-beige.jpg",
    photoLabel: "FW26/27 DROP",
    photoTag: "READY TO SHIP",
  });
}
