import type { Metadata } from "next";
import { getColorwayLabel, getProductCopy, INITIAL_PRODUCTS } from "@/data/catalog";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo";
import { ProductJsonLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";
  const product = INITIAL_PRODUCTS.find((p) => p.slug === slug) ?? INITIAL_PRODUCTS[0];
  const copy = getProductCopy(product, typedLocale);

  return buildPageMetadata({
    locale: typedLocale,
    path: `/product/${product.slug}`,
    title: `${product.title} — ${copy.subtitle} (${product.priceDzd} ${t3(typedLocale, "DZD", "DA", "دج")})`,
    description: copy.description,
    keywords: [
      product.title,
      `${product.gsm} GSM`,
      ...product.colorways.slice(0, 6).map((c) => getColorwayLabel(c, typedLocale)),
      t3(typedLocale, "Oran Hoodie", "Sweat Oran", "هودي وهران"),
      "ZR Express COD",
    ],
  });
}

export default async function ProductLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";
  const product = INITIAL_PRODUCTS.find((p) => p.slug === slug) ?? INITIAL_PRODUCTS[0];

  return (
    <>
      <ProductJsonLd product={product} locale={typedLocale} />
      {children}
    </>
  );
}
