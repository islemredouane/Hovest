"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Check, Moon, Sun } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { useHovestStore } from "@/lib/store/hovest-store";
import { switchThemeSmooth } from "@/lib/motion";
import { isValidAlgerianPhone, sanitizeAlgerianPhone } from "@/lib/utils";
import { HovestEmblem, HovestWordmark } from "./hovest-logo";
import { LanguageSwitcher } from "./language-switcher";
import { PwaInstallButton } from "@/components/pwa/pwa-install-button";

/**
 * Modern architectural luxury streetwear footer:
 * - Tier 1: Brand Statement + Priority Drop Access registration
 * - Tier 2: Balanced 4-column navigation (Collections, Client Care, Socials, Studio & System)
 * - Tier 3: Sculptural wordmark bar & Oran trust metadata
 */
export function Footer({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const pathname = usePathname();
  const theme = useHovestStore((s) => s.theme);
  const toggleTheme = useHovestStore((s) => s.toggleTheme);
  const setConciergeOpen = useHovestStore((s) => s.setConciergeOpen);
  const addVipLead = useHovestStore((s) => s.addVipLead);

  const [contactInput, setContactInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [vipError, setVipError] = useState<string | null>(null);
  const [vipSubmitting, setVipSubmitting] = useState(false);

  const isCheckout = pathname === `/${locale}/checkout`;

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (vipSubmitting) return;
    const raw = contactInput.trim();
    const isPhone = isValidAlgerianPhone(raw);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
    if (!isPhone && !isEmail) {
      setVipError(
        t3(
          locale,
          "Enter a valid Algerian phone number (05/06/07) or email address.",
          "Entrez un numéro algérien (05/06/07) ou un e-mail valide.",
          "أدخل رقم هاتف جزائري (05/06/07) أو بريد إلكتروني صحيح."
        )
      );
      return;
    }

    const contact = isPhone ? sanitizeAlgerianPhone(raw) : raw.toLowerCase();
    setVipError(null);
    setVipSubmitting(true);

    try {
      const res = await fetch("/api/vip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contact, type: "vip_drop" }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setVipError(
          data?.error ??
            t3(
              locale,
              "Unable to register right now.",
              "Inscription impossible pour le moment.",
              "تعذر التسجيل حالياً."
            )
        );
        return;
      }

      addVipLead({
        id: data?.lead?.id ?? `VIP-${Date.now().toString(36).toUpperCase()}`,
        contact,
        type: "vip_drop",
        createdAt: new Date().toISOString(),
      });
      setSubscribed(true);
      setContactInput("");
    } catch {
      setVipError(t3(locale, "Network error - please try again.", "Erreur réseau - réessayez.", "خطأ في الشبكة."));
    } finally {
      setVipSubmitting(false);
    }
  };

  if (isCheckout) {
    return (
      <footer className="border-t border-hairline bg-surface/40 text-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 font-mono text-[11px] text-muted">
          <span>{dict.footer.rights}</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href={`/${locale}/track`} className="hover:text-emerald-brand transition-colors">
              {dict.nav.track}
            </Link>
            <Link href={`/${locale}/atelier`} className="hover:text-emerald-brand transition-colors">
              {dict.nav.atelier}
            </Link>
            <span dir="ltr">ZR EXPRESS • 69 WILAYAS COD</span>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-surface/40 text-ink">
      {/* Giant Subtle Background Brandmark Watermark (exact HOVEST logotype font) */}
      <div
        dir="ltr"
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-3 sm:bottom-4 flex justify-center select-none overflow-hidden px-4"
      >
        <img
          src={
            theme === "dark"
              ? "/images/hovest/hovest-logotype-white.png"
              : "/images/hovest/hovest-logotype-dark.png"
          }
          alt=""
          loading="lazy"
          decoding="async"
          className={`w-[92vw] max-w-6xl h-auto object-contain ${
            theme === "dark" ? "opacity-[0.055]" : "opacity-[0.045]"
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Tier 1: Brand Manifesto + Drop Access Bar */}
        <div className="grid gap-10 border-b border-hairline py-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3.5">
              <HovestEmblem className="h-12 w-12" />
              <HovestWordmark showTagline />
            </div>
            <p className="max-w-md text-sm text-muted leading-relaxed">
              {dict.footer.manifesto}
            </p>
            <p dir="ltr" className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-brand">
              35.6971° N • 0.6308° W - ORAN 31000, DZ
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-hairline bg-elevated p-6 sm:p-7 space-y-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-brand">
                {dict.footer.dropAlertEyebrow}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">
                {dict.footer.dropAlertTitle}
              </h3>

              {subscribed ? (
                <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-brand/30 bg-emerald-brand/10 px-4 py-3 text-xs font-medium text-emerald-brand">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>{dict.footer.dropAlertDone}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="footer-drop-alert"
                    name="dropAlertContact"
                    type="text"
                    value={contactInput}
                    onChange={(e) => setContactInput(e.target.value)}
                    placeholder={dict.footer.dropAlertPlaceholder}
                    className="h-11 min-h-11 w-full sm:w-auto sm:flex-1 sm:min-w-0 rounded-full border border-hairline bg-surface/65 px-4 text-xs sm:text-sm focus:border-emerald-brand focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={vipSubmitting}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-emerald-brand px-6 text-xs sm:text-sm font-semibold text-emerald-ink hover:brightness-110 transition-all cursor-pointer shrink-0 disabled:opacity-60"
                  >
                    <span>{dict.footer.dropAlertBtn}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
              {vipError && !subscribed && (
                <p className="text-xs text-signal">{vipError}</p>
              )}
            </div>
          </div>
        </div>

        {/* Tier 2: Structured 4-Column Sitemap */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-10 sm:py-14 md:grid-cols-4">
          <div className="space-y-4">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {dict.footer.collectionsTitle}
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={`/${locale}/product/urban-legacy`} className="hover:text-emerald-brand transition-colors">
                  {t3(locale, "URBAN LEGACY (15 Colors)", "URBAN LEGACY (15 Coloris)", "URBAN LEGACY (15 لوناً)")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/product/new-person`} className="hover:text-emerald-brand transition-colors">
                  {t3(locale, "NEW PERSON (Lilac)", "NEW PERSON (Lilas)", "NEW PERSON (ليليكي)")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/drops`} className="hover:text-emerald-brand transition-colors">
                  {dict.nav.drops}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/archive`} className="hover:text-emerald-brand transition-colors">
                  {dict.nav.archive}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/lookbook`} className="hover:text-emerald-brand transition-colors">
                  {dict.nav.lookbook}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {dict.footer.supportTitle}
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={`/${locale}/checkout`} className="hover:text-emerald-brand transition-colors">
                  {dict.nav.checkout}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/track`} className="hover:text-emerald-brand transition-colors">
                  {dict.nav.track}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/atelier`} className="hover:text-emerald-brand transition-colors">
                  {dict.nav.atelier}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setConciergeOpen(true)}
                  className="hover:text-emerald-brand transition-colors text-start cursor-pointer"
                >
                  {dict.nav.fitAi}
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {dict.footer.socialTitle}
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://www.instagram.com/hovesst/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-emerald-brand transition-colors"
                >
                  <span>Instagram (@hovesst)</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@hovestt"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-emerald-brand transition-colors"
                >
                  <span>TikTok (@hovestt)</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/hoveestt/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-emerald-brand transition-colors"
                >
                  <span>Facebook (Hovest)</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://linktr.ee/hovest"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-emerald-brand transition-colors"
                >
                  <span>Linktree Official</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {dict.footer.opsTitle}
            </p>
            <div className="space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <LanguageSwitcher locale={locale} variant="pills" />
                <button
                  type="button"
                  onClick={(e) => switchThemeSmooth(toggleTheme, e)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-hairline bg-elevated px-4 py-2 font-sans text-xs font-medium hover:border-emerald-brand transition-colors cursor-pointer"
                >
                  {theme === "light" ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
                  <span>
                    {theme === "light"
                      ? t3(locale, "Dark", "Sombre", "داكن")
                      : t3(locale, "Light", "Clair", "فاتح")}
                  </span>
                </button>
                <PwaInstallButton locale={locale} />
              </div>
              <div className="pt-1 font-mono text-[11px] text-muted">
                <span>ZR Express • 69 Wilayas COD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tier 3: Bottom Trust & Copyright Bar */}
        <div className="flex flex-col gap-3 border-t border-hairline py-6 sm:flex-row sm:items-center sm:justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
          <span>{dict.footer.rights}</span>
          <span dir="ltr">340 GSM • BOXY FIT • ZR EXPRESS DZ</span>
        </div>
      </div>
    </footer>
  );
}
