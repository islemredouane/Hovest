import { notFound } from "next/navigation";
import { isValidLocale, type Locale } from "@/lib/i18n/config";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { HeroFlagship } from "@/components/storefront/hero-flagship";
import {
  CollectionEntryRail,
  MobileCollectionQuickBar,
} from "@/components/storefront/collection-rail";
import { MarqueeTicker } from "@/components/motion/marquee-ticker";
import { ActiveDropShowcase } from "@/components/storefront/active-drop-showcase";
import { BentoCraftsmanship } from "@/components/storefront/bento-craftsmanship";
import { CommunityProofStrip } from "@/components/storefront/community-proof";
import { LookbookAndPoll } from "@/components/storefront/lookbook-strip";
import { StoreFaqJsonLd } from "@/components/seo/json-ld";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const dict = DICTIONARIES[typedLocale];

  return (
    <>
      <StoreFaqJsonLd locale={typedLocale} />
      <div className="flex min-h-[calc(100dvh-4.5rem)] sm:min-h-[calc(100dvh-5rem)] flex-col">
        <MobileCollectionQuickBar locale={typedLocale} />
        <HeroFlagship locale={typedLocale} dict={dict} />
        <MarqueeTicker items={dict.brand.tickerItems} className="shrink-0" />
      </div>
      <CollectionEntryRail locale={typedLocale} />
      <ActiveDropShowcase locale={typedLocale} dict={dict} />
      <BentoCraftsmanship locale={typedLocale} dict={dict} />
      <CommunityProofStrip locale={typedLocale} />
      <LookbookAndPoll locale={typedLocale} dict={dict} />
    </>
  );
}
