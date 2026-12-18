import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { StoreOrganizationJsonLd } from "@/components/seo/json-ld";
import { RuntimeProviders } from "@/components/motion/smooth-scroll";
import { ScrollProgressRail } from "@/components/motion/scroll-progress";
import { HeaderDock } from "@/components/storefront/header-dock";
import { Footer } from "@/components/storefront/footer";
import { StorefrontOverlays } from "@/components/storefront/storefront-overlays";
import { PwaRuntime } from "@/components/pwa/pwa-runtime";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";

  return buildPageMetadata({
    locale: typedLocale,
    title: t3(
      typedLocale,
      "HOVEST™ - WEAR YOUR NARRATIVE | Oran 31000 Streetwear",
      "HOVEST™ - WEAR YOUR NARRATIVE | Streetwear Architectural Oran",
      "HOVEST™ - ستريت وير معماري من وهران | 340 GSM"
    ),
    description: t3(
      typedLocale,
      "Architectural streetwear founded in Oran (31000). Heavyweight 340 GSM 100% combed cotton boxy hoodies, 15 Urban Legacy colorways & New Person, ZR Express COD across 69 wilayas.",
      "Mode urbaine architecturale fondée à Oran (31000). Sweats à capuche boxy 340 GSM 100 % coton peigné, 15 coloris Urban Legacy & New Person, paiement à la livraison ZR Express 69 wilayas.",
      "هوديز HOVEST™ قطن ثقيل 340 GSM بقصة بوكسي أوفرسايزد من وهران 31000. إصدار Urban Legacy بـ 15 لوناً مع التوصيل والدفع عند الاستلام عبر ZR Express لـ 69 ولاية."
    ),
    keywords:
      typedLocale === "ar"
        ? [
            "HOVEST",
            "هوفست",
            "هودي بوكسي الجزائر",
            "ستريت وير وهران",
            "قطن 340 GSM",
            "توصيل ZR Express",
            "الدفع عند الاستلام",
          ]
        : typedLocale === "fr"
          ? [
              "HOVEST",
              "Hovesst",
              "Streetwear Oran",
              "Sweat à capuche boxy Algérie",
              "340 GSM coton",
              "Urban Legacy",
              "New Person",
              "ZR Express 69 wilayas",
              "Paiement à la livraison Algérie",
            ]
          : [
              "HOVEST",
              "Hovesst",
              "Oran streetwear",
              "Algeria boxy hoodie",
              "340 GSM heavyweight cotton",
              "Urban Legacy",
              "New Person",
              "ZR Express 69 wilayas",
              "Cash on delivery Algeria",
            ],
  });
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const dict = DICTIONARIES[typedLocale];

  return (
    <RuntimeProviders locale={typedLocale}>
      <StoreOrganizationJsonLd locale={typedLocale} />
      <div
        lang={typedLocale}
        dir={typedLocale === "ar" ? "rtl" : "ltr"}
        className={`flex min-h-dvh flex-col bg-canvas text-ink ${typedLocale === "ar" ? "locale-ar" : ""}`}
      >
        <HeaderDock locale={typedLocale} dict={dict} />
        <ScrollProgressRail />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer locale={typedLocale} dict={dict} />
        <StorefrontOverlays locale={typedLocale} dict={dict} />
        <PwaRuntime locale={typedLocale} />
      </div>
    </RuntimeProviders>
  );
}
