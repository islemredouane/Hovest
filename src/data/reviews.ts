import { t3, type Locale } from "@/lib/i18n/config";

export type ReviewProductFilter = "all" | "photos" | "urban-legacy" | "new-person" | "bundle";

export interface CustomerReview {
  id: string;
  name: string;
  rating: 4 | 5;
  featured?: boolean;
  productCategory: "urban-legacy" | "new-person" | "bundle";
  wilayaEn: string;
  wilayaFr: string;
  wilayaAr: string;
  pieceEn: string;
  pieceFr: string;
  pieceAr: string;
  quoteEn: string;
  quoteFr: string;
  quoteAr: string;
  speedEn: string;
  speedFr: string;
  speedAr: string;
  dateEn: string;
  dateFr: string;
  dateAr: string;
  /** Optional customer fit telemetry - proven apparel CRO trust signal. */
  fitMeta?: {
    heightCm: number;
    weightKg: number;
    size: "S" | "M" | "L" | "XL";
  };
  /** Optional unboxing or fit-check photo path. */
  photo?: string;
}

export const REVIEW_AGGREGATE = {
  averageRating: 4.9,
  totalVerifiedCount: 148,
  fiveStarPercent: 93,
  fourStarPercent: 7,
} as const;

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: "rev-amine-algiers",
    name: "Amine B.",
    rating: 5,
    featured: true,
    productCategory: "urban-legacy",
    wilayaEn: "Algiers • #16",
    wilayaFr: "Alger • #16",
    wilayaAr: "الجزائر • 16",
    pieceEn: "URBAN LEGACY - Forest Green (L)",
    pieceFr: "URBAN LEGACY - Vert Forêt (L)",
    pieceAr: "URBAN LEGACY - أخضر غابوي (L)",
    quoteEn:
      "Truly heavyweight 340 GSM fabric that holds its shape at the shoulders. Opened the frosted lilac pouch to inspect it before paying the ZR Express courier.",
    quoteFr:
      "Tissu 340 GSM vraiment lourd qui tient bien aux épaules. J'ai vérifié le sachet lilas avant de payer le livreur ZR Express.",
    quoteAr:
      "قطن 340 GSM ثقيل وممتاز في اللبس. عاينت القطعة في التغليف الليليكي قبل الدفع لموزع ZR Express.",
    speedEn: "Delivered in 48h",
    speedFr: "Reçu en 48h",
    speedAr: "وصل في 48 ساعة",
    dateEn: "3 days ago",
    dateFr: "Il y a 3 jours",
    dateAr: "منذ 3 أيام",
    fitMeta: { heightCm: 180, weightKg: 79, size: "L" },
    photo: "/images/hovest/urban-legacy-forest.jpg",
  },
  {
    id: "rev-yasmine-oran",
    name: "Yasmine K.",
    rating: 5,
    featured: true,
    productCategory: "new-person",
    wilayaEn: "Oran • #31",
    wilayaFr: "Oran • #31",
    wilayaAr: "وهران • 31",
    pieceEn: "NEW PERSON - Lilac (M)",
    pieceFr: "NEW PERSON - Lilas (M)",
    pieceAr: "NEW PERSON - ليليكي (M)",
    quoteEn:
      "Phone confirmation came the same day and Stopdesk pickup had zero hidden fees. The boxy fit drapes effortlessly.",
    quoteFr:
      "Confirmation par appel dans la journée et retrait au bureau Stopdesk sans frais cachés. La coupe boxy tombe parfaitement.",
    quoteAr:
      "تأكيد هاتفي في نفس اليوم واستلام من مكتب Stopdesk بسعر مخفض. القصة البوكسي مضبوطة جداً.",
    speedEn: "Delivered in 24h",
    speedFr: "Reçu en 24h",
    speedAr: "وصل في 24 ساعة",
    dateEn: "5 days ago",
    dateFr: "Il y a 5 jours",
    dateAr: "منذ 5 أيام",
    fitMeta: { heightCm: 169, weightKg: 62, size: "M" },
    photo: "/images/hovest/new-person-lifestyle.jpg",
  },
  {
    id: "rev-sofiane-constantine",
    name: "Sofiane M.",
    rating: 5,
    featured: true,
    productCategory: "bundle",
    wilayaEn: "Constantine • #25",
    wilayaFr: "Constantine • #25",
    wilayaAr: "قسنطينة • 25",
    pieceEn: "2-Hoodie Bundle (XL)",
    pieceFr: "Pack 2 Sweats (XL)",
    pieceAr: "عرض قطعتين (XL)",
    quoteEn:
      "The size guide recommended XL (185 cm / 88 kg) and it fits spot-on. The 400 DZD bundle discount applied automatically.",
    quoteFr:
      "Le calculateur de taille m'a recommandé XL (1m85 / 88kg), rien à redire. La remise de 400 DA s'est appliquée automatiquement.",
    quoteAr:
      "حاسبة المقاسات نصحتني بـ XL وكان مناسباً تماماً، مع خصم 400 دج للقطعتين.",
    speedEn: "Delivered in 48h",
    speedFr: "Reçu en 48h",
    speedAr: "وصل في 48 ساعة",
    dateEn: "1 week ago",
    dateFr: "Il y a 1 semaine",
    dateAr: "منذ أسبوع",
    fitMeta: { heightCm: 185, weightKg: 88, size: "XL" },
    photo: "/images/hovest/packaging-lilac-mailers.jpg",
  },
  {
    id: "rev-meriem-setif",
    name: "Meriem D.",
    rating: 5,
    productCategory: "urban-legacy",
    wilayaEn: "Sétif • #19",
    wilayaFr: "Sétif • #19",
    wilayaAr: "سطيف • 19",
    pieceEn: "URBAN LEGACY - Sand Beige (S)",
    pieceFr: "URBAN LEGACY - Beige Sable (S)",
    pieceAr: "URBAN LEGACY - بيج رملي (S)",
    quoteEn:
      "The burgundy print on Sand Beige looks crisp even after washing. Zero shrinkage and super soft brushed interior.",
    quoteFr:
      "L'impression bordeaux sur le Beige Sable reste intacte après lavage. Aucun rétrécissement et intérieur molletonné très doux.",
    quoteAr:
      "الطباعة العنابية على البيج الرملي ثابتة جداً حتى بعد الغسيل، بدون انكماش ومبطنة بنعومة.",
    speedEn: "Delivered in 48h",
    speedFr: "Reçu en 48h",
    speedAr: "وصل في 48 ساعة",
    dateEn: "1 week ago",
    dateFr: "Il y a 1 semaine",
    dateAr: "منذ أسبوع",
    fitMeta: { heightCm: 164, weightKg: 55, size: "S" },
    photo: "/images/hovest/urban-legacy-beige.jpg",
  },
  {
    id: "rev-karim-bejaia",
    name: "Karim T.",
    rating: 5,
    productCategory: "urban-legacy",
    wilayaEn: "Béjaïa • #06",
    wilayaFr: "Béjaïa • #06",
    wilayaAr: "بجاية • 06",
    pieceEn: "URBAN LEGACY - Dark Brown (L)",
    pieceFr: "URBAN LEGACY - Marron Foncé (L)",
    pieceAr: "URBAN LEGACY - بني داكن (L)",
    quoteEn:
      "Double-lined hood actually stands up instead of collapsing flat. Worth every dinar compared to standard market hoodies.",
    quoteFr:
      "La capuche doublée garde sa forme au lieu de s'affaisser. Rien à voir avec les sweats classiques du marché.",
    quoteAr:
      "القبعة المبطنة تحافظ على شكلها المعماري ولا تنهار. جودة تتفوق بمراحل على الهوديز العادية.",
    speedEn: "Delivered in 48h",
    speedFr: "Reçu en 48h",
    speedAr: "وصل في 48 ساعة",
    dateEn: "2 weeks ago",
    dateFr: "Il y a 2 semaines",
    dateAr: "منذ أسبوعين",
    fitMeta: { heightCm: 179, weightKg: 77, size: "L" },
    photo: "/images/hovest/urban-legacy-brown.jpg",
  },
  {
    id: "rev-ryad-annaba",
    name: "Ryad H.",
    rating: 4,
    productCategory: "new-person",
    wilayaEn: "Annaba • #23",
    wilayaFr: "Annaba • #23",
    wilayaAr: "عنابة • 23",
    pieceEn: "NEW PERSON - Charcoal (M)",
    pieceFr: "NEW PERSON - Anthracite (M)",
    pieceAr: "NEW PERSON - رمادي فحمي (M)",
    quoteEn:
      "Took 72h to arrive at the Annaba Stopdesk because of the weekend, but WhatsApp tracking kept me updated and the puff print detail is unreal.",
    quoteFr:
      "Reçu en 72h au bureau d'Annaba à cause du week-end, mais suivi WhatsApp impeccable et finition de l'imprimé incroyable.",
    quoteAr:
      "وصل خلال 72 ساعة لمكتب عنابة بسبب عطلة نهاية الأسبوع، لكن المتابعة عبر واتساب كانت دقيقة والتفاصيل ممتازة.",
    speedEn: "Delivered in 72h",
    speedFr: "Reçu en 72h",
    speedAr: "وصل في 72 ساعة",
    dateEn: "2 weeks ago",
    dateFr: "Il y a 2 semaines",
    dateAr: "منذ أسبوعين",
    fitMeta: { heightCm: 174, weightKg: 70, size: "M" },
    photo: "/images/hovest/new-person-detail.jpg",
  },
  {
    id: "rev-ines-tlemcen",
    name: "Ines Z.",
    rating: 5,
    productCategory: "bundle",
    wilayaEn: "Tlemcen • #13",
    wilayaFr: "Tlemcen • #13",
    wilayaAr: "تلمسان • 13",
    pieceEn: "2-Hoodie Bundle - Turquoise & Lilac (M)",
    pieceFr: "Pack 2 Sweats - Turquoise & Lilas (M)",
    pieceAr: "عرض قطعتين - فيروزي وليليكي (M)",
    quoteEn:
      "Ordered one for myself and one as a gift. The lilac mailer packaging makes it look like an international studio drop right out of the bag.",
    quoteFr:
      "Pris un pour moi et un pour offrir. L'emballage lilas donne tout de suite une allure de studio international dès l'ouverture.",
    quoteAr:
      "طلبت قطعة لي وأخرى كهدية. التغليف الليليكي يعطي انطباعاً فخماً وكأنه إصدار عالمي.",
    speedEn: "Delivered in 24h",
    speedFr: "Reçu en 24h",
    speedAr: "وصل في 24 ساعة",
    dateEn: "3 weeks ago",
    dateFr: "Il y a 3 semaines",
    dateAr: "منذ 3 أسابيع",
    photo: "/images/hovest/urban-legacy-turquoise.jpg",
  },
  {
    id: "rev-mehdi-blida",
    name: "Mehdi A.",
    rating: 5,
    productCategory: "urban-legacy",
    wilayaEn: "Blida • #09",
    wilayaFr: "Blida • #09",
    wilayaAr: "البليدة • 09",
    pieceEn: "URBAN LEGACY - Obsidian Black (L)",
    pieceFr: "URBAN LEGACY - Noir Obsidienne (L)",
    pieceAr: "URBAN LEGACY - أسود داكن (L)",
    quoteEn:
      "Clean boxy crop at the waist - doesn't bunch up awkwardly when sitting. Ribbing at the cuffs is tight and thick.",
    quoteFr:
      "Coupe boxy propre à la taille, ne fait pas de plis gênants. Les bords-côtes aux poignets sont bien épais et serrés.",
    quoteAr:
      "طول متناسق عند الخصر ولا يتجمع عند الجلوس، مع أكمام بمطاط سميك وثابت.",
    speedEn: "Delivered in 48h",
    speedFr: "Reçu en 48h",
    speedAr: "وصل في 48 ساعة",
    dateEn: "3 weeks ago",
    dateFr: "Il y a 3 semaines",
    dateAr: "منذ 3 أسابيع",
    fitMeta: { heightCm: 181, weightKg: 80, size: "L" },
  },
  {
    id: "rev-wassim-ouargla",
    name: "Wassim R.",
    rating: 5,
    productCategory: "urban-legacy",
    wilayaEn: "Ouargla • #30",
    wilayaFr: "Ouargla • #30",
    wilayaAr: "ورقلة • 30",
    pieceEn: "URBAN LEGACY - Burnt Orange (XL)",
    pieceFr: "URBAN LEGACY - Orange Brûlé (XL)",
    pieceAr: "URBAN LEGACY - برتقالي محروق (XL)",
    quoteEn:
      "Rare to find a streetwear brand that ships fast down south with COD inspection. Color matches the website photos accurately.",
    quoteFr:
      "Rare de trouver une marque qui livre aussi vite dans le Sud avec inspection à la livraison. Couleur fidèle aux photos.",
    quoteAr:
      "نادراً ما نجد علامة تشحن للجنوب بهذه السرعة مع حق المعاينة. اللون مطابق تماماً للصور.",
    speedEn: "Delivered in 72h",
    speedFr: "Reçu en 72h",
    speedAr: "وصل في 72 ساعة",
    dateEn: "1 month ago",
    dateFr: "Il y a 1 mois",
    dateAr: "منذ شهر",
    fitMeta: { heightCm: 187, weightKg: 91, size: "XL" },
    photo: "/images/hovest/rack-lineup.jpg",
  },
  {
    id: "rev-salma-tizi",
    name: "Salma N.",
    rating: 5,
    productCategory: "new-person",
    wilayaEn: "Tizi Ouzou • #15",
    wilayaFr: "Tizi Ouzou • #15",
    wilayaAr: "تيزي وزو • 15",
    pieceEn: "NEW PERSON - Raw Cream (S)",
    pieceFr: "NEW PERSON - Crème Écru (S)",
    pieceAr: "NEW PERSON - كريمي طبيعي (S)",
    quoteEn:
      "Checked stitching inside the seams before paying the courier - super clean overlock and zero loose threads.",
    quoteFr:
      "J'ai vérifié les coutures intérieures avant de payer le livreur : finitions impeccables, aucun fil qui dépasse.",
    quoteAr:
      "فحصت الخياطة الداخلية قبل الدفع للموزع؛ تشطيب متقن جداً بدون أي خيوط زائدة.",
    speedEn: "Delivered in 48h",
    speedFr: "Reçu en 48h",
    speedAr: "وصل في 48 ساعة",
    dateEn: "1 month ago",
    dateFr: "Il y a 1 mois",
    dateAr: "منذ شهر",
    fitMeta: { heightCm: 162, weightKg: 53, size: "S" },
  },
  {
    id: "rev-bilal-batna",
    name: "Bilal C.",
    rating: 5,
    productCategory: "bundle",
    wilayaEn: "Batna • #05",
    wilayaFr: "Batna • #05",
    wilayaAr: "باتنة • 05",
    pieceEn: "2-Hoodie Bundle - Forest & Navy (L)",
    pieceFr: "Pack 2 Sweats - Vert Forêt & Marine (L)",
    pieceAr: "عرض قطعتين - أخضر غابوي وبحري (L)",
    quoteEn:
      "Stopdesk pickup saved on delivery fees and the 400 DA bundle deal made it an easy decision for two heavyweight hoodies.",
    quoteFr:
      "Le retrait Stopdesk réduit les frais et la remise pack de 400 DA rend les deux sweats ultra accessibles.",
    quoteAr:
      "الاستلام من Stopdesk وفر عليّ مصاريف الشحن وخصم 400 دج على القطعتين ممتاز جداً.",
    speedEn: "Delivered in 48h",
    speedFr: "Reçu en 48h",
    speedAr: "وصل في 48 ساعة",
    dateEn: "1 month ago",
    dateFr: "Il y a 1 mois",
    dateAr: "منذ شهر",
    fitMeta: { heightCm: 178, weightKg: 76, size: "L" },
  },
  {
    id: "rev-nabil-mosta",
    name: "Nabil S.",
    rating: 5,
    productCategory: "urban-legacy",
    wilayaEn: "Mostaganem • #27",
    wilayaFr: "Mostaganem • #27",
    wilayaAr: "مستغانم • 27",
    pieceEn: "URBAN LEGACY - Sage Green (M)",
    pieceFr: "URBAN LEGACY - Vert Sauge (M)",
    pieceAr: "URBAN LEGACY - أخضر مريمية (M)",
    quoteEn:
      "Ordered Thursday morning, arrived Friday afternoon in Mostaganem. The 340 GSM weight is legit for winter evenings.",
    quoteFr:
      "Commandé jeudi matin, reçu vendredi après-midi à Mostaganem. Le grammage 340 GSM est parfait pour les soirées d'hiver.",
    quoteAr:
      "طلبت صباح الخميس ووصل مساء الجمعة لمستغانم. سمك 340 GSM مثالي لأمسيات الشتاء.",
    speedEn: "Delivered in 24h",
    speedFr: "Reçu en 24h",
    speedAr: "وصل في 24 ساعة",
    dateEn: "1 month ago",
    dateFr: "Il y a 1 mois",
    dateAr: "منذ شهر",
    fitMeta: { heightCm: 173, weightKg: 68, size: "M" },
    photo: "/images/hovest/urban-legacy-multi.jpg",
  },
];

export function filterCustomerReviews(
  reviews: CustomerReview[],
  filter: ReviewProductFilter
): CustomerReview[] {
  if (filter === "all") return reviews;
  if (filter === "photos") return reviews.filter((r) => Boolean(r.photo));
  return reviews.filter((r) => r.productCategory === filter);
}

export function getReviewFilterLabel(
  filter: ReviewProductFilter,
  locale: Locale
): string {
  switch (filter) {
    case "all":
      return t3(locale, "All reviews", "Tous les avis", "كل الآراء");
    case "photos":
      return t3(locale, "With photos", "Avec photos", "مع صور");
    case "urban-legacy":
      return "URBAN LEGACY";
    case "new-person":
      return "NEW PERSON";
    case "bundle":
      return t3(locale, "2-Piece Bundles", "Packs 2 Pièces", "عروض القطعتين");
  }
}

export function getLocalizedReview(review: CustomerReview, locale: Locale) {
  return {
    wilaya: t3(locale, review.wilayaEn, review.wilayaFr, review.wilayaAr),
    piece: t3(locale, review.pieceEn, review.pieceFr, review.pieceAr),
    quote: t3(locale, review.quoteEn, review.quoteFr, review.quoteAr),
    speed: t3(locale, review.speedEn, review.speedFr, review.speedAr),
    date: t3(locale, review.dateEn, review.dateFr, review.dateAr),
  };
}
