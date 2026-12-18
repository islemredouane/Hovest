"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, Moon, Search, ShieldCheck, ShoppingBag, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { EASE_CURTAIN, EASE_OUT_EXPO, switchThemeSmooth } from "@/lib/motion";
import { useHovestStore } from "@/lib/store/hovest-store";
import { HovestEmblem, HovestWordmark } from "./hovest-logo";
import { LanguageSwitcher } from "./language-switcher";

/**
 * Airy responsive luxury streetwear navbar:
 * - Desktop (lg+): 3-zone grid (Brand Identity | Editorial Links | Utility Cluster)
 * - Mobile (<lg): Spacious 2-zone bar (Brand Identity | Bag Pill + 44x44 Animated Burger)
 *   while secondary controls (Search, FR/AR, Dark/Light) live cleanly inside MobileMenu outside <header>.
 */
export function HeaderDock({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  const theme = useHovestStore((s) => s.theme);
  const toggleTheme = useHovestStore((s) => s.toggleTheme);
  const cart = useHovestStore((s) => s.cart);
  const setBagOpen = useHovestStore((s) => s.setBagOpen);
  const setSearchOpen = useHovestStore((s) => s.setSearchOpen);
  const menuOpen = useHovestStore((s) => s.menuOpen);
  const setMenuOpen = useHovestStore((s) => s.setMenuOpen);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isCheckout = pathname === `/${locale}/checkout`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/drops`, label: dict.nav.drops },
    { href: `/${locale}/archive`, label: dict.nav.archive },
    { href: `/${locale}/lookbook`, label: dict.nav.lookbook },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-30 w-full pt-[env(safe-area-inset-top)] transition-all duration-300 before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-32 before:bg-canvas",
          scrolled
            ? "border-b border-hairline bg-canvas shadow-[0_1px_0_rgba(0,0,0,0.03)]"
            : "border-b border-hairline/60 bg-canvas/95 backdrop-blur-md"
        )}
      >
      <div className="mx-auto flex h-18 sm:h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-10 xl:gap-14 lg:px-10">
        {/* Zone 1: Brand Identity */}
        <Link
          href={`/${locale}`}
          aria-label="HOVEST Home"
          className="inline-flex items-center gap-2.5 sm:gap-3 hover:opacity-85 transition-opacity shrink-0 min-w-0 lg:justify-self-start"
        >
          <HovestEmblem className="h-9 w-9 sm:h-10 sm:w-10" />
          <HovestWordmark className="inline-flex shrink-0 [&_img]:h-5 [&_img]:sm:h-6.5" />
        </Link>

        {/* Zone 2: Centered Editorial Navigation (Desktop) - Hidden during Checkout (Baymard rule) */}
        {isCheckout ? (
          <div className="hidden lg:flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-brand">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>
              {t3(
                locale,
                "Secure Checkout • Cash on Delivery",
                "Commande Sécurisée • Paiement à la Livraison",
                "طلب آمن • الدفع عند الاستلام"
              )}
            </span>
          </div>
        ) : (
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center justify-center gap-8 xl:gap-10"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative py-1.5 whitespace-nowrap transition-colors",
                    locale === "ar"
                      ? "text-[15px]"
                      : "text-[12px] uppercase tracking-[0.14em]",
                    active
                      ? "text-emerald-brand font-semibold"
                      : "text-muted hover:text-ink font-medium"
                  )}
                >
                  <span>{link.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 w-4 rounded-full bg-emerald-brand"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        )}

        {/* Zone 3: Desktop Utility Cluster / Clean Mobile Action Pair */}
        <div className="flex items-center justify-end gap-2 sm:gap-3 lg:gap-3.5 shrink-0 lg:justify-self-end">
          {isCheckout ? (
            <>
              <Link
                href={`/${locale}/drops`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-hairline bg-surface/75 px-3.5 font-sans text-xs font-medium text-ink hover:border-emerald-brand hover:text-emerald-brand transition-colors whitespace-nowrap"
              >
                <ArrowLeft className={cn("h-3.5 w-3.5 shrink-0", locale === "ar" && "rotate-180")} />
                <span>{t3(locale, "Shop", "Boutique", "العودة للمتجر")}</span>
              </Link>
              <LanguageSwitcher locale={locale} variant="dropdown" />
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden lg:inline-flex h-9 items-center gap-2 rounded-full border border-hairline bg-surface/65 px-3.5 text-xs text-muted hover:text-ink hover:border-emerald-brand/50 transition-colors cursor-pointer"
                aria-label="Search catalog"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden xl:inline font-mono text-[10px]">⌘K</span>
              </button>

              <LanguageSwitcher locale={locale} variant="dropdown" className="hidden lg:block" />

              <button
                type="button"
                onClick={(e) => switchThemeSmooth(toggleTheme, e)}
                aria-label="Toggle studio mode"
                className="hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-full border border-hairline bg-surface/65 text-ink hover:border-emerald-brand transition-colors cursor-pointer overflow-hidden"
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
                    {theme === "light" ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
                  </motion.span>
                </AnimatePresence>
              </button>

              <motion.button
                type="button"
                onClick={() => setBagOpen(true)}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.14 }}
                className="inline-flex h-10 lg:h-9 items-center gap-1.5 sm:gap-2 rounded-full bg-emerald-brand px-3.5 sm:px-4 text-xs font-semibold text-emerald-ink hover:brightness-110 transition-all cursor-pointer shrink-0"
                aria-label={dict.nav.bag}
              >
                <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">{dict.nav.bag}</span>
                <span className="inline-flex items-center overflow-hidden font-mono tabular-nums">
                  (
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={totalItems}
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -8, opacity: 0 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      className="inline-block"
                    >
                      {totalItems}
                    </motion.span>
                  </AnimatePresence>
                  )
                </span>
              </motion.button>

              {/* 44x44 Animated 2-Line Editorial Burger Button (Mobile/Tablet) */}
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className={cn(
                  "relative inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border transition-colors cursor-pointer shrink-0",
                  menuOpen
                    ? "border-emerald-brand bg-emerald-brand text-emerald-ink"
                    : "border-hairline bg-surface text-ink hover:border-emerald-brand/60"
                )}
              >
                <span className="relative block h-3.5 w-4.5" aria-hidden="true">
                  <motion.span
                    animate={
                      menuOpen
                        ? { y: 6.5, rotate: 45 }
                        : { y: 3, rotate: 0 }
                    }
                    transition={{ duration: 0.42, ease: EASE_CURTAIN }}
                    className="absolute inset-x-0 top-0 h-[1.5px] rounded-full bg-current origin-center"
                  />
                  <motion.span
                    animate={
                      menuOpen
                        ? { y: 6.5, rotate: -45 }
                        : { y: 10, rotate: 0 }
                    }
                    transition={{ duration: 0.42, ease: EASE_CURTAIN }}
                    className="absolute inset-x-0 top-0 h-[1.5px] rounded-full bg-current origin-center"
                  />
                </span>
              </button>
            </>
          )}
        </div>
      </div>
      </header>
      <div
        aria-hidden="true"
        className="h-[calc(4.5rem+env(safe-area-inset-top))] sm:h-[calc(5rem+env(safe-area-inset-top))] w-full shrink-0"
      />
    </>
  );
}
