import {
  getColorwayLabel,
  getProductCopy,
  INITIAL_PRODUCTS,
  type ProductItem,
} from "@/data/catalog";
import { t3, type Locale } from "@/lib/i18n/config";
import { BRAND_LEGAL, SITE_NAME, SITE_URL } from "@/lib/seo";

function JsonLdScript({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Root Organization + ClothingStore + WebSite schema present across all storefront routes. */
export function StoreOrganizationJsonLd({ locale }: { locale: Locale }) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ClothingStore"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: BRAND_LEGAL,
        alternateName: ["HOVEST", "Hovesst", "@hovesst", "هوفست"],
        url: `${SITE_URL}/${locale}`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE_URL}/${locale}/opengraph-image`,
        slogan: "WEAR YOUR NARRATIVE",
        description: t3(
          locale,
          "Architectural streetwear studio founded in Oran (31000). Heavyweight 340 GSM boxy hoodies with Cash on Delivery via ZR Express across 69 wilayas in Algeria.",
          "Marque streetwear architecturale fondée à Oran (31000). Sweats à capuche en molleton lourd 340 GSM coupe boxy et paiement à la livraison ZR Express vers 69 wilayas.",
          "علامة ستريت وير معمارية تأسست في وهران (31000). هوديز قطن ثقيل 340 GSM بقصة بوكسي وتوصيل مع الدفع عند الاستلام لـ 69 ولاية عبر ZR Express."
        ),
        foundingLocation: {
          "@type": "Place",
          name: "Oran, Algeria",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Oran",
          postalCode: "31000",
          addressCountry: "DZ",
        },
        areaServed: {
          "@type": "Country",
          name: "Algeria",
        },
        priceRange: "DZD 2,500 - 4,500",
        currenciesAccepted: "DZD",
        paymentAccepted: "Cash on Delivery",
        sameAs: [
          "https://www.instagram.com/hovesst/",
          "https://www.tiktok.com/@hovestt",
          "https://www.facebook.com/hoveestt/",
          "https://linktr.ee/hovest",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/${locale}`,
        name: `${SITE_NAME} — WEAR YOUR NARRATIVE`,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: [t3(locale, "en-DZ", "fr-DZ", "ar-DZ")],
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/${locale}/drops?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return <JsonLdScript data={graph} />;
}

/** AEO FAQPage JSON-LD schema for Home & Atelier FAQ rich answers. */
export function StoreFaqJsonLd({ locale }: { locale: Locale }) {
  const qas =
    locale === "ar"
      ? [
          {
            q: "لماذا قطن 340 GSM وقصة البوكسي في هوديز HOVEST™؟",
            a: "القطن الثقيل 340 GSM يمنح الهودي بنية ثابتة ومظهراً متوازناً مع قصة بوكسي واسعة الأكتاف ومتناسقة الطول.",
          },
          {
            q: "ما الفرق بين Stopdesk والتوصيل للمنزل عبر ZR Express؟",
            a: "في خدمة Stopdesk تستلم طردك من مكتب ZR Express في ولايتك بسعر مخفض (300 دج لوهران و400 دج للعاصمة)، أو يصلك الموزع حتى باب المنزل.",
          },
          {
            q: "كيف يتم تأكيد الطلب والدفع عند الاستلام؟",
            a: "بدون دفع إلكتروني. بعد تسجيل طلبك يتصل بك فريق HOVEST™ وهران عبر الهاتف أو واتساب لتأكيد المقاس واللون والعنوان قبل الشحن، وتدفع نقداً بعد المعاينة.",
          },
          {
            q: "هل يمكن استبدال المقاس إذا لم يناسبني؟",
            a: "نعم، يمكن استبدال المقاس بين S و XL خلال 48 ساعة عبر واتساب بشرط احتفاظ القطعة بحالتها الأصلية والتغليف الليليكي.",
          },
        ]
      : locale === "fr"
        ? [
            {
              q: "Pourquoi du molleton 340 GSM et une coupe Boxy chez HOVEST™ ?",
              a: "Le coton peigné 340 GSM offre un tombé structuré sans rigidité. La coupe boxy élargit naturellement les épaules avec une longueur équilibrée.",
            },
            {
              q: "Bureau Stopdesk ou livraison à domicile ZR Express en Algérie ?",
              a: "Le bureau Stopdesk vous permet de retirer votre colis en agence ZR Express à tarif réduit (ex : 300 DA Oran, 400 DA Alger). À domicile, le livreur vous appelle directement.",
            },
            {
              q: "Comment fonctionne la confirmation et le paiement à la livraison ?",
              a: "Aucun paiement en ligne requis. Après votre commande, l'équipe HOVEST™ Oran vous appelle ou écrit sur WhatsApp pour valider la taille, le coloris et l'adresse avant envoi.",
            },
            {
              q: "Puis-je échanger ma taille après livraison ?",
              a: "Oui, tout échange de taille (S à XL) est coordonné sous 48h via WhatsApp si la pièce reste intacte dans sa pochette lilas d'origine.",
            },
          ]
        : [
            {
              q: "Why does HOVEST™ use 340 GSM fleece and a boxy fit?",
              a: "Our 340 GSM combed cotton delivers structured drape without stiffness, while the boxy fit widens the shoulders slightly with a balanced length.",
            },
            {
              q: "What is the difference between ZR Express Stopdesk and Home Delivery?",
              a: "Stopdesk lets you pick up your parcel at your wilaya's ZR Express office at a lower fee (e.g. 300 DZD Oran, 400 DZD Algiers). Home delivery brings the courier directly to your door.",
            },
            {
              q: "How do order confirmation and Cash on Delivery (COD) work?",
              a: "No bank card or online payment is required. After ordering, our Oran team calls or messages you on WhatsApp to confirm your size, color, and address before shipping.",
            },
            {
              q: "Can I exchange my size after delivery?",
              a: "Yes, size exchanges (S to XL) are handled within 48 hours via WhatsApp as long as the garment remains unworn in its frosted lilac pouch.",
            },
          ];

  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qas.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return <JsonLdScript data={data} />;
}

/** Rich Product + BreadcrumbList schema for every /product/[slug] page. */
export function ProductJsonLd({
  product,
  locale,
}: {
  product: ProductItem;
  locale: Locale;
}) {
  const productUrl = `${SITE_URL}/${locale}/product/${product.slug}`;
  const inStockAny = product.status === "active" && product.colorways.some((c) => c.inStock);
  const copy = getProductCopy(product, locale);

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t3(locale, "Home", "Accueil", "المتجر"),
            item: `${SITE_URL}/${locale}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t3(locale, "In Stock", "Boutique", "المجموعات"),
            item: `${SITE_URL}/${locale}/drops`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.title,
            item: productUrl,
          },
        ],
      },
      {
        "@type": "Product",
        "@id": `${productUrl}#product`,
        name: product.title,
        description: copy.description,
        sku: product.id.toUpperCase(),
        category: product.category,
        material: `${product.gsm} GSM 100% Cotton`,
        brand: {
          "@type": "Brand",
          name: SITE_NAME,
        },
        color: product.colorways.map((c) => getColorwayLabel(c, locale)),
        size: product.sizes,
        image: product.gallery.map((g) => `${SITE_URL}${g}`),
        url: productUrl,
        offers: {
          "@type": "Offer",
          url: productUrl,
          priceCurrency: "DZD",
          price: product.priceDzd,
          availability: inStockAny
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@id": `${SITE_URL}/#organization` },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "DZ",
            },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              handlingTime: {
                "@type": "QuantitativeValue",
                minValue: 0,
                maxValue: 1,
                unitCode: "DAY",
              },
              transitTime: {
                "@type": "QuantitativeValue",
                minValue: 1,
                maxValue: 4,
                unitCode: "DAY",
              },
            },
          },
        },
      },
    ],
  };

  return <JsonLdScript data={data} />;
}

/** Collection ItemList JSON-LD schema for /drops or /archive visibility. */
export function CollectionListJsonLd({
  locale,
  mode = "active",
}: {
  locale: Locale;
  mode?: "active" | "archive";
}) {
  const list = INITIAL_PRODUCTS.filter((p) => p.status === mode);
  const path = mode === "archive" ? "archive" : "drops";
  const data = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name:
      mode === "archive"
        ? t3(locale, "HOVEST™ Studio Archive", "Archive Atelier HOVEST™", "أرشيف استوديو HOVEST™")
        : t3(locale, "HOVEST™ In-Stock Collection", "Boutique En Stock HOVEST™", "التشكيلة المتوفرة HOVEST™"),
    url: `${SITE_URL}/${locale}/${path}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: list.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/${locale}/product/${p.slug}`,
        name: p.title,
      })),
    },
  };

  return <JsonLdScript data={data} />;
}
