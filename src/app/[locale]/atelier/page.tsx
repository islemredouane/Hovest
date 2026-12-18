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
            title: "العناية بقطن 340 GSM",
            desc: "غسيل بارد أو 30 درجة مئوية بعد قلب القطعة للداخل. تجنب المجفف الحراري والكي المباشر على الطباعة للحفاظ على ثقل القماش والقصّة البوكسي.",
          },
          {
            icon: ShieldCheck,
            title: "المعاينة قبل الدفع (COD)",
            desc: "حق فحص القماش والمقاس واللون عند الاستلام مع موزع ZR Express أو في المكتب (Stopdesk) قبل دفع أي دينار.",
          },
          {
            icon: RefreshCw,
            title: "تبديل المقاس خلال 48 ساعة",
            desc: "في حال رغبت بمقاس مختلف (S–XL) والقطعة بحالتها الأصلية مع التغليف الليليكي، ينسق فريق وهران التبديل مباشرة عبر واتساب.",
          },
          {
            icon: Truck,
            title: "تغطية 58/69 ولاية عبر ZR Express",
            desc: "توصيل للمنزل أو استلام من أقرب مكتب Stopdesk بأسعار مخفضة تبدأ من 300 دج لوهران و400 دج للعاصمة.",
          },
        ]
      : typedLocale === "fr"
        ? [
            {
              icon: Droplets,
              title: "Entretien Molleton 340 GSM",
              desc: "Lavage à froid ou 30 °C sur l'envers. Évitez le sèche-linge et le repassage direct sur la sérigraphie afin de préserver la tenue boxy et le toucher coton peigné.",
            },
            {
              icon: ShieldCheck,
              title: "Contrôle avant Paiement (COD)",
              desc: "Zéro paiement en ligne. Vérifiez le colis, le coloris et la coupe au moment de la remise par ZR Express ou à l'agence Stopdesk avant de régler.",
            },
            {
              icon: RefreshCw,
              title: "Échange de Taille sous 48h",
              desc: "Besoin d'ajuster entre S et XL ? Tant que la pièce est intacte dans son sachet lilas HOVEST™, notre atelier organise l'échange via WhatsApp.",
            },
            {
              icon: Truck,
              title: "Réseau ZR Express 58/69 Wilayas",
              desc: "Expédition quotidienne depuis Oran (31000) vers domicile ou bureau Stopdesk dès 300 DA (Oran) et 400 DA (Alger).",
            },
          ]
        : [
            {
              icon: Droplets,
              title: "340 GSM Fleece Care",
              desc: "Machine wash cold or at 30°C inside-out. Avoid tumble drying or ironing directly over screen prints to preserve the boxy structure and combed cotton handfeel.",
            },
            {
              icon: ShieldCheck,
              title: "Inspect Before You Pay (COD)",
              desc: "Zero online card required. Inspect your garment, color, and size upon handover by ZR Express or at the Stopdesk branch before paying cash.",
            },
            {
              icon: RefreshCw,
              title: "48-Hour Size Exchange",
              desc: "Need to swap between S and XL? As long as your piece remains unworn in its frosted lilac HOVEST™ pouch, our Oran studio arranges an exchange via WhatsApp.",
            },
            {
              icon: Truck,
              title: "ZR Express Across 58/69 Wilayas",
              desc: "Daily dispatch from Oran (31000) to your door or nearest Stopdesk pickup branch starting at 300 DZD (Oran) and 400 DZD (Algiers).",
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
