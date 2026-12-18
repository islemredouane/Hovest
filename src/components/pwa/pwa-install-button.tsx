"use client";

import { Smartphone } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { PWA_COPY } from "./pwa-runtime";
import { triggerPwaInstall, usePwaState } from "./pwa-state";

/**
 * Architectural footer pill to install the HOVEST™ PWA on supported browsers or open the iOS guide.
 * Automatically stays hidden once installed or on unsupported desktop contexts.
 */
export function PwaInstallButton({ locale }: { locale: Locale }) {
  const { isStandalone, canNativePrompt, isIos } = usePwaState();

  if (isStandalone || (!canNativePrompt && !isIos)) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => void triggerPwaInstall()}
      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-4 py-2 font-sans text-xs font-medium text-emerald-brand hover:bg-emerald-brand hover:text-emerald-ink transition-colors cursor-pointer"
    >
      <Smartphone className="h-3.5 w-3.5" />
      <span>{PWA_COPY[locale].installBtn}</span>
    </button>
  );
}
