import type { MetadataRoute } from "next";
import { INITIAL_PRODUCTS } from "@/data/catalog";
import { LOCALES } from "@/lib/i18n/config";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "", changeFrequency: "weekly" as const, priority: 1.0 },
    { path: "/drops", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/archive", changeFrequency: "monthly" as const, priority: 0.75 },
    { path: "/lookbook", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/atelier", changeFrequency: "monthly" as const, priority: 0.75 },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of staticRoutes) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}${route.path}`,
        lastModified: new Date("2026-12-11"),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages: {
            "en-DZ": `${SITE_URL}/en${route.path}`,
            "fr-DZ": `${SITE_URL}/fr${route.path}`,
            "ar-DZ": `${SITE_URL}/ar${route.path}`,
          },
        },
      });
    }
  }

  for (const product of INITIAL_PRODUCTS) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}/product/${product.slug}`,
        lastModified: new Date("2026-12-11"),
        changeFrequency: product.status === "active" ? "weekly" : "monthly",
        priority: product.status === "active" ? 0.9 : 0.65,
        images: product.gallery.map((img) => `${SITE_URL}${img}`),
        alternates: {
          languages: {
            "en-DZ": `${SITE_URL}/en/product/${product.slug}`,
            "fr-DZ": `${SITE_URL}/fr/product/${product.slug}`,
            "ar-DZ": `${SITE_URL}/ar/product/${product.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
