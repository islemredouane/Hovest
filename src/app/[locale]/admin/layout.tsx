import type { Metadata } from "next";
import { isValidLocale, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";
  return buildPageMetadata({
    locale: typedLocale,
    path: "/admin",
    title: "HOVEST™ Atelier Ops",
    description: "HOVEST™ Oran Operations Console.",
    noIndex: true,
  });
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
