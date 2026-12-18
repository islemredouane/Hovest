import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { OG_CONTENT_TYPE, OG_SIZE, renderEditorialOgCard } from "@/lib/og-helper";

export const alt = "HOVEST™ Oran Lookbook & Community Vote";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function LookbookOgImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";

  return renderEditorialOgCard({
    badgeTop: "ORAN 31000 • LOOKBOOK",
    headline: t3(typedLocale, "ORAN LOOKBOOK", "LOOKBOOK ORAN", "ORAN LOOKBOOK"),
    subline: "VISUAL CULTURE & COLORWAY VOTE",
    description: t3(
      typedLocale,
      "Street campaigns shot in Oran and matte studio lookbooks. Vote in the community poll for the next HOVEST™ shade.",
      "Séances photo dans les rues d'Oran et en studio. Votez avec la communauté pour le prochain coloris HOVEST™.",
      "HOVEST™ Oran visual lookbook and interactive community vote for the next release shade."
    ),
    specs: ["ORAN CAMPAIGN", "STUDIO SHOOTS", "COMMUNITY VOTE"],
    photoPath: "/images/hovest/new-person-lifestyle.jpg",
    secondaryPhotoPath: "/images/hovest/rack-lineup.jpg",
    photoLabel: "NEW PERSON",
    photoTag: "ORAN SHOOT",
  });
}
