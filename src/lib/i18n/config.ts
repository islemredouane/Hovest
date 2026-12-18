export const LOCALES = ["en", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_META: Record<Locale, { code: string; short: string; label: string }> = {
  en: { code: "EN", short: "EN", label: "English" },
  fr: { code: "FR", short: "FR", label: "Français" },
  ar: { code: "AR", short: "AR", label: "العربية" },
};

export function isValidLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function isRtl(locale: Locale): boolean {
  return locale === "ar";
}

/** Picks localized copy cleanly across English, French, and Arabic. */
export function t3<T>(locale: Locale, en: T, fr: T, ar: T): T {
  if (locale === "ar") return ar;
  if (locale === "fr") return fr;
  return en;
}

/** Replaces the leading locale segment in a pathname cleanly. */
export function buildSwitchedLocalePath(pathname: string, targetLocale: Locale): string {
  const replaced = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, `/${targetLocale}`);
  return replaced.startsWith(`/${targetLocale}`) ? replaced : `/${targetLocale}`;
}
