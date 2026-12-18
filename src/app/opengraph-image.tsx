import { OG_CONTENT_TYPE, OG_SIZE, renderEditorialOgCard } from "@/lib/og-helper";

export const alt = "HOVEST™ — WEAR YOUR NARRATIVE | Oran 31000 Streetwear";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return renderEditorialOgCard({
    badgeTop: "ORAN 31000 • FW26/27",
    headline: "WEAR YOUR NARRATIVE.",
    subline: "ARCHITECTURAL STREETWEAR",
    description:
      "340 GSM heavyweight 100% combed cotton boxy hoodies. 15 Urban Legacy colorways & ZR Express 69-wilaya Cash on Delivery.",
    specs: ["340 GSM COTTON", "69 WILAYAS COD", "3,800 DZD"],
    photoPath: "/images/hovest/urban-legacy-forest.jpg",
    secondaryPhotoPath: "/images/hovest/new-person-lifestyle.jpg",
    photoLabel: "URBAN LEGACY",
    photoTag: "15 COLORWAYS",
  });
}
