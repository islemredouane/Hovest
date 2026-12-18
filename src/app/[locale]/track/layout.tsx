import type { Metadata } from "next";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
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
    path: "/track",
    title: t3(
      typedLocale,
      "My Order - HOVEST™ Oran",
      "Ma Commande - HOVEST™ Oran",
      "طلبي - HOVEST™ وهران"
    ),
    description: t3(
      typedLocale,
      "Retrieve your HOVEST™ order receipt, ordered pieces, and confirmation status by phone number.",
      "Retrouvez le reçu de votre commande HOVEST™, les articles choisis et la confirmation atelier.",
      "استرجع تفاصيل طلبك والقطع وحالة التأكيد برقم الهاتف."
    ),
    noIndex: true,
  });
}

export default function TrackLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
