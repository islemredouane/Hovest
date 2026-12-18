"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Moon,
  PackageSearch,
  Ruler,
  Search,
  ShoppingBag,
  Sun,
  X,
} from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { EASE_CURTAIN, EASE_EDITORIAL, EASE_OUT_EXPO, switchThemeSmooth } from "@/lib/motion";
import { useHovestStore } from "@/lib/store/hovest-store";
import { cn } from "@/lib/utils";
import { HovestEmblem, HovestWordmark } from "./hovest-logo";
import { LanguageSwitcher } from "./language-switcher";

/**
 * Full-screen architectural mobile menu drawer rendered outside <header> via Portal:
 * - Avoids sticky header backdrop-blur traps on fixed overlays.
 * - Houses utility controls (Search, FR/AR, Dark/Light) cleanly so the mobile top bar stays spacious.
 * - Numbered editorial links (01-04) + 2-col utility tiles + sticky COD primary CTA.
 */
export function MobileMenu({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const isRtl = locale === "ar";

  const menuOpen = useHovestStore((s) => s.menuOpen);
  const setMenuOpen = useHovestStore((s) => s.setMenuOpen);
  const theme = useHovestStore((s) => s.theme);
  const toggleTheme = useHovestStore((s) => s.toggleTheme);
  const cart = useHovestStore((s) => s.cart);
  const setBagOpen = useHovestStore((s) => s.setBagOpen);
  const setSearchOpen = useHovestStore((s) => s.setSearchOpen);
  const setConciergeOpen = useHovestStore((s) => s.setConciergeOpen);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const primaryLinks = [
    { num: "01", href: `/${locale}`, label: dict.nav.home },
    { num: "02", href: `/${locale}/drops`, label: dict.nav.drops },
    { num: "03", href: `/${locale}/archive`, label: dict.nav.archive },
    { num: "04", href: `/${locale}/lookbook`, label: dict.nav.lookbook },
    { num: "05", href: `/${locale}/atelier`, label: dict.nav.atelier },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
      <AnimatePresence>
        {menuOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-50 bg-black/50 lg:hidden"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                dir={isRtl ? "rtl" : "ltr"}
                data-lenis-prevent="true"
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{ clipPath: "inset(0 0 0% 0)" }}
                exit={{ clipPath: "inset(0 0 100% 0)" }}
                transition={{ duration: 0.45, ease: EASE_CURTAIN }}
                className={`fixed inset-0 z-50 flex w-full max-w-full flex-col bg-canvas text-ink overflow-y-auto overflow-x-hidden overscroll-contain lg:hidden focus:outline-none ${
                  isRtl ? "locale-ar" : ""
                }`}
              >
                <Dialog.Title className="sr-only">Navigation HOVEST</Dialog.Title>

                {/* Menu Top Bar (aligned cleanly with mobile header proportions + iOS safe-area) */}
                <div className="flex h-[calc(4.5rem+env(safe-area-inset-top))] w-full shrink-0 items-center justify-between gap-2 border-b border-hairline px-4 pt-[env(safe-area-inset-top)] sm:px-6">
                  <Link
                    href={`/${locale}`}
                    onClick={closeMenu}
                    className="inline-flex min-w-0 items-center gap-2.5"
                  >
                    <HovestEmblem className="h-9 w-9 shrink-0" />
                    <div className="flex min-w-0 flex-col">
                      <HovestWordmark className="[&_img]:h-4.5" />
                      <span dir="ltr" className="truncate font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                        ORAN 31000 • DZ
                      </span>
                    </div>
                  </Link>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu();
                        setBagOpen(true);
                      }}
                      className="inline-flex h-11 items-center gap-1.5 rounded-full border border-hairline bg-surface px-3.5 text-xs font-semibold text-ink cursor-pointer"
                      aria-label={dict.nav.bag}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span className="font-mono tabular-nums">({totalItems})</span>
                    </button>

                    <Dialog.Close asChild>
                      <button
                        type="button"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-ink hover:border-emerald-brand transition-colors cursor-pointer"
                        aria-label="Close navigation menu"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </Dialog.Close>
                  </div>
                </div>

                {/* Utility Dock: Search, FR/AR, Studio Light/Dark */}
                <div className="w-full px-4 sm:px-5 pt-5 shrink-0">
                  <div className="grid w-full grid-cols-[minmax(0,1fr)_auto_auto] gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu();
                        setSearchOpen(true);
                      }}
                      className="inline-flex h-11 w-full min-w-0 items-center gap-2 rounded-2xl border border-hairline bg-surface/75 px-3 text-xs text-muted hover:text-ink hover:border-emerald-brand/50 transition-colors cursor-pointer text-start overflow-hidden"
                    >
                      <Search className="h-4 w-4 shrink-0 text-emerald-brand" />
                      <span className="truncate">{dict.nav.searchPlaceholder}</span>
                    </button>

                    <LanguageSwitcher
                      locale={locale}
                      variant="pills"
                      onSelect={closeMenu}
                      className="h-11 bg-surface/75"
                    />

                    <button
                      type="button"
                      onClick={(e) => switchThemeSmooth(toggleTheme, e)}
                      aria-label="Toggle studio light/dark mode"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-hairline bg-surface/75 text-ink hover:border-emerald-brand transition-colors cursor-pointer overflow-hidden"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.span
                          key={theme}
                          initial={{ rotate: -45, scale: 0.7, opacity: 0 }}
                          animate={{ rotate: 0, scale: 1, opacity: 1 }}
                          exit={{ rotate: 45, scale: 0.7, opacity: 0 }}
                          transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                          className="inline-flex"
                        >
                          {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                        </motion.span>
                      </AnimatePresence>
                    </button>
                  </div>
                </div>

                {/* Editorial Numbered Navigation */}
                <nav aria-label="Mobile Primary Navigation" className="w-full px-4 sm:px-5 pt-4 flex-1">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                    {t3(locale, "Menu", "Navigation", "القائمة الرئيسية")}
                  </p>

                  <div className="flex flex-col">
                    {primaryLinks.map((item, idx) => {
                      const active = pathname === item.href;
                      return (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.08 + idx * 0.045,
                            ease: EASE_EDITORIAL,
                          }}
                        >
                          <Link
                            href={item.href}
                            onClick={closeMenu}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "group flex w-full min-w-0 items-center gap-3 border-b border-hairline py-4 transition-colors",
                              active ? "text-emerald-brand" : "text-ink hover:text-emerald-brand"
                            )}
                          >
                            <span
                              className={cn(
                                "inline-flex w-7 items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider shrink-0",
                                active ? "text-emerald-brand" : "text-muted"
                              )}
                            >
                              {active && (
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-brand shrink-0" />
                              )}
                              <span>{item.num}</span>
                            </span>

                            <span className="min-w-0 truncate font-display text-xl min-[380px]:text-2xl sm:text-3xl font-bold tracking-tight">
                              {item.label}
                            </span>

                            <ArrowUpRight
                              className={cn(
                                "ms-auto h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5",
                                isRtl ? "-scale-x-100 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5",
                                active ? "text-emerald-brand opacity-100" : "text-muted opacity-70"
                              )}
                            />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Secondary 2-Column Utility Cards */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.28, ease: EASE_EDITORIAL }}
                    className="mt-5 grid grid-cols-2 gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu();
                        setConciergeOpen(true);
                      }}
                      className="flex min-w-0 flex-col justify-between rounded-2xl border border-hairline bg-surface/70 p-3.5 text-start hover:border-emerald-brand/60 transition-colors cursor-pointer min-h-[76px]"
                    >
                      <Ruler className="h-4 w-4 shrink-0 text-emerald-brand" />
                      <div className="mt-2 min-w-0">
                        <p className="truncate text-xs font-semibold text-ink leading-snug">
                          {dict.nav.fitAi}
                        </p>
                        <p dir="ltr" className="truncate font-mono text-[10px] text-muted mt-0.5">
                          340 GSM • S–XL
                        </p>
                      </div>
                    </button>

                    <Link
                      href={`/${locale}/track`}
                      onClick={closeMenu}
                      className="flex min-w-0 flex-col justify-between rounded-2xl border border-hairline bg-surface/70 p-3.5 text-start hover:border-emerald-brand/60 transition-colors min-h-[76px]"
                    >
                      <PackageSearch className="h-4 w-4 shrink-0 text-emerald-brand" />
                      <div className="mt-2 min-w-0">
                        <p className="truncate text-xs font-semibold text-ink leading-snug">
                          {dict.nav.track}
                        </p>
                        <p dir="ltr" className="truncate font-mono text-[10px] text-muted mt-0.5">
                          {t3(locale, "Receipt • HV-ID", "Reçu • HV-ID", "إيصال • HV-ID")}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                </nav>

                {/* Sticky Bottom Primary CTA + Brand Meta */}
                <div className="mt-6 w-full shrink-0 border-t border-hairline bg-surface/45 px-4 sm:px-5 pt-4 pb-6 space-y-4">
                  <Link
                    href={totalItems > 0 ? `/${locale}/checkout` : `/${locale}/drops`}
                    onClick={closeMenu}
                    className="flex h-12 w-full min-w-0 items-center justify-between gap-2 rounded-full bg-emerald-brand px-5 text-sm font-semibold text-emerald-ink hover:brightness-110 transition-all shadow-sm"
                  >
                    <span className="truncate">
                      {totalItems > 0
                        ? `${dict.bag.proceedCheckout} (${totalItems})`
                        : dict.hero.ctaPrimary}
                    </span>
                    <ArrowUpRight className={cn("h-4 w-4 shrink-0", isRtl && "-scale-x-100")} />
                  </Link>

                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                    <div className="flex items-center gap-4">
                      <a
                        href="https://www.instagram.com/hovesst/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-emerald-brand transition-colors"
                      >
                        Instagram @hovesst
                      </a>
                      <a
                        href="https://www.tiktok.com/@hovestt"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-emerald-brand transition-colors"
                      >
                        TikTok
                      </a>
                    </div>
                    <span dir="ltr">69 WILAYAS • COD DZ</span>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
