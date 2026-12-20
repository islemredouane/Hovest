"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { HeaderDock } from "./header-dock";
import { Footer } from "./footer";
import { StorefrontOverlays } from "./storefront-overlays";
import { ScrollProgressRail } from "@/components/motion/scroll-progress";

/**
 * Isolates /admin as a dedicated app shell (no marketing navbar, VIP newsletter footer,
 * shopping bag drawer, Fit Finder, or scroll rail) while keeping the full storefront
 * chrome intact on all public routes.
 */
export function StorefrontChrome({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname === `/${locale}/admin` || pathname.startsWith(`/${locale}/admin/`);

  if (isAdmin) {
    return <main className="flex-1 min-w-0 overflow-x-clip">{children}</main>;
  }

  return (
    <>
      <HeaderDock locale={locale} dict={dict} />
      <ScrollProgressRail />
      <main className="flex-1 overflow-x-clip">{children}</main>
      <Footer locale={locale} dict={dict} />
      <StorefrontOverlays locale={locale} dict={dict} />
    </>
  );
}
