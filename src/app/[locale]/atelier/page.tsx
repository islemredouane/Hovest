import type { Metadata } from "next";
import Link from "next/link";
import { Droplets, MapPin, PhoneCall, RefreshCw, ShieldCheck, Truck } from "lucide-react";
import { notFound } from "next/navigation";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { StoreFaqJsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";
  return buildPageMetadata({
    locale: typedLocale,
    path: "/atelier",
    title: t3(
      typedLocale,
      "Studio Craft, 340 GSM Care & ZR Express Delivery",
      "Atelier Oran, Entretien 340 GSM & Livraison COD",
      "الأتيليه، العناية بالقطن والتوصيل ZR Express"
    ),
    description: t3(
      typedLocale,
      "340 GSM fleece care tips, inspect-before-paying Cash on Delivery via ZR Express, and 48h size exchanges across Algeria.",
      "Conseils d'entretien molleton 340 GSM, contrôle avant paiement à la livraison ZR Express et échange de taille sous 48h en Algérie.",
      "تعرف على جودة قطن 340 GSM، نصائح الغسيل، المعاينة قبل الدفع وتبديل المقاسات خلال 48 ساعة في الجزائر."
    ),
  });
}

export default async function AtelierPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const dict = DICTIONARIES[typedLocale];

  const pillars =
    typedLocale === "ar"
      ? [
          {
            icon: Droplets,
            title: "الغسيل والعناية",
            desc: "غسيل بارد 30° للداخل. بدون مجفف أو كي على الطباعة",
          },
          {
            icon: ShieldCheck,
            title: "المعاينة قبل الدفع",
            desc: "افحص القماش والمقاس واللون قبل دفع أي مبلغ",
          },
          {
            icon: RefreshCw,
            title: "تبديل المقاس (48 ساعة)",
            desc: "تبديل S–XL عبر واتساب بشرط بقاء القطعة جديدة مع الكيس",
          },
          {
            icon: Truck,
            title: "توصيل 69 ولاية",
            desc: "للمنزل أو مكتب ZR Express ابتداءً من 300 دج وهران و400 دج العاصمة",
          },
        ]
      : typedLocale === "fr"
        ? [
            {
              icon: Droplets,
              title: "Entretien 340 GSM",
              desc: "Lavage à froid 30 °C sur l'envers. Sans sèche-linge ni fer sur l'impression",
            },
            {
              icon: ShieldCheck,
              title: "Vérification avant paiement",
              desc: "Contrôlez tissu, taille et couleur avant de payer en espèces",
            },
            {
              icon: RefreshCw,
              title: "Échange sous 48h",
              desc: "Échange S–XL via WhatsApp si la pièce est neuve dans sa pochette",
            },
            {
              icon: Truck,
              title: "Livraison 69 wilayas",
              desc: "Domicile ou bureau ZR Express dès 300 DA (Oran) et 400 DA (Alger)",
            },
          ]
        : [
            {
              icon: Droplets,
              title: "340 GSM Care",
              desc: "Wash cold at 30°C inside-out. No tumble dry or iron on prints",
            },
            {
              icon: ShieldCheck,
              title: "Open Before Paying",
              desc: "Check fabric, size, and color before paying cash",
            },
            {
              icon: RefreshCw,
              title: "48h Size Exchange",
              desc: "Swap S–XL on WhatsApp if unworn inside the zip pouch",
            },
            {
              icon: Truck,
              title: "69 Wilayas Delivery",
              desc: "Home or ZR office from 300 DZD (Oran) and 400 DZD (Algiers)",
            },
          ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-12 lg:py-16 space-y-10 sm:space-y-12 overflow-x-clip">
      <StoreFaqJsonLd locale={typedLocale} />
      <div className="space-y-3 border-b border-hairline pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-brand">
          {dict.atelier.eyebrow}
        </p>
        <h1 className="font-display text-2xl sm:text-5xl font-bold tracking-tight">
          {dict.atelier.title}
        </h1>
        <p className="max-w-2xl text-sm sm:text-base text-muted leading-relaxed">
          {dict.atelier.subtitle}
        </p>
      </div>

      <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="min-w-0 rounded-3xl border border-hairline bg-elevated p-5 sm:p-7 space-y-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lilac/40 text-emerald-brand">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold">{item.title}</h2>
              <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-3xl border border-hairline bg-emerald-brand p-7 sm:p-10 text-emerald-ink flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <Badge variant="lilac">ORAN 31000</Badge>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-emerald-ink/80">
              <MapPin className="h-3.5 w-3.5" />
              {t3(typedLocale, "Algeria", "Algérie", "الجزائر")}
            </span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold">
            {t3(
              typedLocale,
              "Need help picking a size or checking an order?",
              "Besoin d'aide pour votre taille ou votre commande ?",
              "تحتاج مساعدة في اختيار المقاس أو تتبع طلبك؟"
            )}
          </h3>
          <p className="text-xs sm:text-sm text-emerald-ink/80 flex items-center gap-2">
            <PhoneCall className="h-4 w-4 shrink-0" />
            <span>
              {t3(
                typedLocale,
                "Our HOVEST™ studio team confirms every order by phone or WhatsApp before shipping.",
                "L'équipe HOVEST™ confirme chaque commande par appel ou WhatsApp avant expédition.",
                "فريق وهران يؤكد كل الطلبات عبر الهاتف أو واتساب قبل الشحن."
              )}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href={`/${typedLocale}/track`}>
            <Button variant="lilac">{dict.nav.track}</Button>
          </Link>
          <Link href={`/${typedLocale}/drops`}>
            <Button
              variant="outline"
              className="border-[#F4F2ED]/45 bg-[#F4F2ED]/15 text-[#F4F2ED] hover:bg-[#F4F2ED] hover:text-[#111211]"
            >
              {dict.hero.ctaPrimary}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
