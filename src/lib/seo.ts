import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";

export const SITE_NAME = "HOVEST™";
export const BRAND_LEGAL = "HOVEST Streetwear Studio — Oran 31000";

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
    "https://hovest.vercel.app";
  return raw.replace(/\/+$/, "");
}

export const SITE_URL = getSiteUrl();

export function localizedUrl(locale: Locale, path = ""): string {
  const clean = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  return `${SITE_URL}/${locale}${clean}`;
}

export function buildLocaleAlternates(path = ""): Metadata["alternates"] {
  const clean = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  return {
    canonical: `${SITE_URL}/en${clean}`,
    languages: {
      en: `${SITE_URL}/en${clean}`,
      "en-DZ": `${SITE_URL}/en${clean}`,
      fr: `${SITE_URL}/fr${clean}`,
      "fr-DZ": `${SITE_URL}/fr${clean}`,
      ar: `${SITE_URL}/ar${clean}`,
      "ar-DZ": `${SITE_URL}/ar${clean}`,
      "x-default": `${SITE_URL}/en${clean}`,
    },
  };
}

export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  keywords,
  noIndex = false,
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const clean = path ? (path.startsWith("/") ? path : `/${path}`) : "";
  const canonicalUrl = `${SITE_URL}/${locale}${clean}`;
  const ogLocale =
    locale === "ar" ? "ar_DZ" : locale === "fr" ? "fr_DZ" : "en_DZ";
  const alternateLocale = (["en_DZ", "fr_DZ", "ar_DZ"] as const).filter(
    (l) => l !== ogLocale
  );

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}/en${clean}`,
        "en-DZ": `${SITE_URL}/en${clean}`,
        fr: `${SITE_URL}/fr${clean}`,
        "fr-DZ": `${SITE_URL}/fr${clean}`,
        ar: `${SITE_URL}/ar${clean}`,
        "ar-DZ": `${SITE_URL}/ar${clean}`,
        "x-default": `${SITE_URL}/en${clean}`,
      },
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: ogLocale,
      alternateLocale: [...alternateLocale],
      url: canonicalUrl,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
