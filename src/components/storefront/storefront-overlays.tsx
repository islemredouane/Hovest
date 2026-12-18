"use client";

import dynamic from "next/dynamic";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

const BagDrawer = dynamic(
  () => import("./bag-drawer").then((m) => m.BagDrawer),
  { ssr: false }
);
const MobileMenu = dynamic(
  () => import("./mobile-menu").then((m) => m.MobileMenu),
  { ssr: false }
);
const CommandSearch = dynamic(
  () => import("./command-search").then((m) => m.CommandSearch),
  { ssr: false }
);
const FitConciergeDrawer = dynamic(
  () => import("./fit-concierge").then((m) => m.FitConciergeDrawer),
  { ssr: false }
);

/**
 * Code-splits heavy Radix dialogs/drawers & 58-wilaya search data out of critical initial hydration.
 */
export function StorefrontOverlays({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <>
      <BagDrawer locale={locale} dict={dict} />
      <MobileMenu locale={locale} dict={dict} />
      <CommandSearch locale={locale} dict={dict} />
      <FitConciergeDrawer locale={locale} dict={dict} />
    </>
  );
}
