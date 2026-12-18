import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { OG_CONTENT_TYPE, OG_SIZE, renderEditorialOgCard } from "@/lib/og-helper";

export const alt = "HOVEST™ - WEAR YOUR NARRATIVE | Oran 31000";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function LocaleOgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";

  return renderEditorialOgCard({
    badgeTop: t3(typedLocale, "ORAN 31000 • FW26/27", "ORAN 31000 • FW26/27", "ORAN 31000 • FW26/27"),
    headline: "WEAR YOUR NARRATIVE.",
    subline: t3(
      typedLocale,
      "340 GSM BOXY FLEECE • ALGERIA",
      "MOLLETON BOXY 340 GSM • ALGÉRIE",
      "340 GSM BOXY STREETWEAR • DZ"
    ),
    description: t3(
      typedLocale,
      "Architectural streetwear designed in Oran. Heavyweight combed cotton, frosted lilac packaging & ZR Express Cash on Delivery.",
      "Mode urbaine architecturale conçue à Oran. Coton peigné lourd, pochette lilas givrée & livraison ZR Express COD 69 wilayas.",
      "Architectural streetwear from Oran (31000). 340 GSM 100% cotton hoodies & ZR Express 69-wilaya Cash on Delivery."
    ),
    specs: [
      "340 GSM COTTON",
      "69 WILAYAS COD",
      typedLocale === "fr" ? "3 800 DA" : "3,800 DZD",
    ],
    photoPath: "/images/hovest/urban-legacy-forest.jpg",
    secondaryPhotoPath: "/images/hovest/new-person-lifestyle.jpg",
    photoLabel: "URBAN LEGACY",
    photoTag: typedLocale === "fr" ? "15 COLORIS" : "15 COLORWAYS",
  });
}
