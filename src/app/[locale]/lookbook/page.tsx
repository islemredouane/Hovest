import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { LookbookAndPoll } from "@/components/storefront/lookbook-strip";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";
  return buildPageMetadata({
    locale: typedLocale,
    path: "/lookbook",
    title: t3(
      typedLocale,
      "Oran Lookbook & Community Poll",
      "Lookbook Oran & Vote Communauté",
      "معرض الإطلالات وتصويت الألوان — وهران"
    ),
    description: t3(
      typedLocale,
      "Oran (31000) street campaigns, 340 GSM archive gallery, and community poll for the next HOVEST™ colorway.",
      "Séances photo urbaines à Oran (31000), archives 340 GSM et vote communautaire pour le prochain coloris HOVEST™.",
      "شاهد إطلالات أتيليه HOVEST™ في شوارع وهران وصوّت على لون الإصدار القادم."
    ),
  });
}

const STUDIO_ARCHIVES = [
  {
    src: "/images/hovest/urban-legacy-beige.jpg",
    titleEn: "URBAN LEGACY — Sand Beige",
    titleFr: "URBAN LEGACY — Beige Sable",
    titleAr: "URBAN LEGACY — بيج رملي",
    spec: "340 GSM • FW26/27",
  },
  {
    src: "/images/hovest/urban-legacy-brown.jpg",
    titleEn: "URBAN LEGACY — Dark Brown",
    titleFr: "URBAN LEGACY — Marron Foncé",
    titleAr: "URBAN LEGACY — بني داكن",
    spec: "340 GSM • FW26/27",
  },
  {
    src: "/images/hovest/urban-legacy-turquoise.jpg",
    titleEn: "URBAN LEGACY — Turquoise",
    titleFr: "URBAN LEGACY — Bleu Turquoise",
    titleAr: "URBAN LEGACY — أزرق فيروزي",
    spec: "340 GSM • FW26/27",
  },
  {
    src: "/images/hovest/archive-chase-dreams.jpg",
    titleEn: "CHASE DREAMS — Sage",
    titleFr: "CHASE DREAMS — Sauge",
    titleAr: "CHASE DREAMS — أخضر مريمية",
    spec: "340 GSM • 2025",
  },
  {
    src: "/images/hovest/archive-be-water-tee.jpg",
    titleEn: "BE WATER MY FRIEND",
    titleFr: "BE WATER MY FRIEND",
    titleAr: "BE WATER MY FRIEND",
    spec: "250 GSM • 2025",
  },
  {
    src: "/images/hovest/archive-chasing-sunsets-tote.jpg",
    titleEn: "CHASING SUNSETS — Canvas Tote",
    titleFr: "CHASING SUNSETS — Sac Cabas",
    titleAr: "CHASING SUNSETS — حقيبة قطن",
    spec: "35 × 40 cm",
  },
];

export default async function LookbookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const typedLocale: Locale = locale;
  const dict = DICTIONARIES[typedLocale];

  return (
    <div className="space-y-8 overflow-x-clip">
      <LookbookAndPoll locale={typedLocale} dict={dict} />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-8 sm:pb-20 lg:px-10">
        <div className="mb-8 border-b border-hairline pb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-2xl font-bold">
            {t3(typedLocale, "Archives & Studio", "Archives & Atelier", "الأرشيف والاستوديو")}
          </h3>
          <span className="font-mono text-xs text-muted">@hovesst • Oran</span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STUDIO_ARCHIVES.map((item) => {
            const title = t3(typedLocale, item.titleEn, item.titleFr, item.titleAr);
            return (
              <figure
                key={item.src}
                className="min-w-0 overflow-hidden rounded-3xl border border-hairline bg-elevated"
              >
                <div className="aspect-[4/4.6] overflow-hidden bg-surface">
                  <img
                    src={item.src}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between px-5 py-4">
                  <span className="text-xs font-semibold">{title}</span>
                  <span className="font-mono text-[10px] text-emerald-brand">{item.spec}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>
    </div>
  );
}
