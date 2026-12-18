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
    path: "/checkout",
    title: t3(
      typedLocale,
      "Complete Order (Cash on Delivery ZR Express)",
      "Finaliser la Commande (Paiement à la Livraison)",
      "تأكيد الطلب (الدفع عند الاستلام)"
    ),
    description: t3(
      typedLocale,
      "Fast checkout with zero bank card required - confirmed by phone or WhatsApp and shipped via ZR Express.",
      "Commande rapide sans carte bancaire - confirmation par téléphone ou WhatsApp et livraison ZR Express.",
      "أتمم طلبك بدون بطاقة بنكية - تأكيد عبر الهاتف أو واتساب وتوصيل ZR Express."
    ),
    noIndex: true,
  });
}

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
