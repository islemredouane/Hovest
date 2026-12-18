import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import type { Locale } from "@/lib/i18n/config";

/** Merges Tailwind utility classes safely with conflict resolution. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Formats an Algerian Dinar amount cleanly with tabular readability. */
export function formatDZD(amount: number, locale: Locale = "en"): string {
  if (locale === "ar") {
    const formatted = Math.round(amount).toLocaleString("fr-DZ");
    return `${formatted} دج`;
  }
  if (locale === "fr") {
    const formatted = Math.round(amount).toLocaleString("fr-DZ");
    return `${formatted} DA`;
  }
  const formatted = Math.round(amount).toLocaleString("en-US");
  return `${formatted} DZD`;
}

/** Normalizes Algerian mobile numbers (05/06/07xxxxxxxx) for display and WhatsApp links. */
export function sanitizeAlgerianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("213") && digits.length >= 12) {
    return `0${digits.slice(3, 12)}`;
  }
  return digits.slice(0, 10);
}

/** Validates standard 10-digit Algerian mobile numbers (05, 06, 07). */
export function isValidAlgerianPhone(raw: string): boolean {
  const clean = sanitizeAlgerianPhone(raw);
  return /^0[567]\d{8}$/.test(clean);
}

/** Builds a wa.me deep link for instant phone/WhatsApp order confirmation. */
export function buildWhatsAppLink(phone: string, message: string): string {
  const clean = sanitizeAlgerianPhone(phone);
  const intl = clean.startsWith("0") ? `213${clean.slice(1)}` : clean.replace(/\D/g, "");
  return `https://wa.me/${intl}?text=${encodeURIComponent(message)}`;
}

/** Generates a deterministic HOVEST order reference code. */
export function generateOrderCode(): string {
  const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const bytes = new Uint8Array(6);
  if (typeof globalThis !== "undefined" && globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const num = 1000 + (((bytes[0] << 8) | bytes[1]) % 9000);
  const c1 = alphabet[bytes[2] % alphabet.length];
  const c2 = alphabet[bytes[3] % alphabet.length];
  return `HV-${num}${c1}${c2}`;
}
