"use client";

import { useEffect } from "react";
import { Download, PlusSquare, RefreshCw, Share, Wifi, WifiOff, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import {
  applyPwaUpdate,
  dismissPwaUpdate,
  initPwaClient,
  setIosGuideOpen,
  usePwaState,
} from "./pwa-state";

interface PwaCopy {
  offlineLabel: string;
  reconnectedLabel: string;
  updateReady: string;
  updateBtn: string;
  installBtn: string;
  iosEyebrow: string;
  iosTitle: string;
  iosDesc: string;
  iosStep1: string;
  iosStep2: string;
  iosStep3: string;
  close: string;
}

export const PWA_COPY: Record<Locale, PwaCopy> = {
  en: {
    offlineLabel: "Offline mode - Saved pages & bag available",
    reconnectedLabel: "Connection restored",
    updateReady: "New HOVEST update ready",
    updateBtn: "Refresh",
    installBtn: "Install App",
    iosEyebrow: "IPHONE & IPAD APP",
    iosTitle: "Add HOVEST™ to your Home Screen",
    iosDesc: "Install for instant launch, full-screen lookbook & offline bag persistence.",
    iosStep1: "Tap the Share icon in Safari's toolbar.",
    iosStep2: "Scroll down and tap \"Add to Home Screen\".",
    iosStep3: "Tap \"Add\" in the top corner to confirm.",
    close: "Close",
  },
  fr: {
    offlineLabel: "Hors ligne - Pages enregistrées et panier actifs",
    reconnectedLabel: "Connexion rétablie",
    updateReady: "Nouvelle mise à jour HOVEST prête",
    updateBtn: "Actualiser",
    installBtn: "Installer l'app",
    iosEyebrow: "APPLICATION IPHONE & IPAD",
    iosTitle: "Ajouter HOVEST™ à l'écran d'accueil",
    iosDesc: "Ouverture instantanée, affichage plein écran et panier sauvegardé.",
    iosStep1: "Touchez l'icône Partager dans la barre Safari.",
    iosStep2: "Faites défiler et touchez « Sur l'écran d'accueil ».",
    iosStep3: "Touchez « Ajouter » en haut à droite pour confirmer.",
    close: "Fermer",
  },
  ar: {
    offlineLabel: "وضع عدم الاتصال - السلة والصفحات المحفوظة متاحة",
    reconnectedLabel: "تمت استعادة الاتصال",
    updateReady: "يتوفر تحديث جديد لتطبيق HOVEST",
    updateBtn: "تحديث",
    installBtn: "تثبيت التطبيق",
    iosEyebrow: "تطبيق آيفون وآيباد",
    iosTitle: "أضف HOVEST™ إلى الشاشة الرئيسية",
    iosDesc: "تشغيل فوري، عرض بملء الشاشة، وحفظ دائم لسلة التسوق.",
    iosStep1: "اضغط على أيقونة المشاركة في متصفح Safari.",
    iosStep2: "مرر للأسفل واختر «إضافة إلى الشاشة الرئيسية».",
    iosStep3: "اضغط على «إضافة» في الأعلى للتأكيد.",
    close: "إغلاق",
  },
};

/**
 * Registers the HOVEST™ service worker, observes network connectivity,
 * surfaces non-intrusive offline/update pills, and handles the iOS Add-to-Home-Screen guide.
 */
export function PwaRuntime({ locale }: { locale: Locale }) {
  const { isOffline, reconnected, updateReady, iosGuideOpen } = usePwaState();
  const copy = PWA_COPY[locale];

  useEffect(() => initPwaClient(), []);

  return (
    <>
      {/* Offline / Reconnected & SW Update Status Pill */}
      {(isOffline || reconnected || updateReady) && (
        <div
          role="status"
          aria-live="polite"
          className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center px-4 pointer-events-none"
        >
          <div className="pointer-events-auto flex max-w-md items-center gap-2.5 rounded-full border border-hairline bg-elevated/95 px-4 py-2.5 text-xs font-medium text-ink shadow-xl backdrop-blur-md">
            {isOffline ? (
              <>
                <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                <span>{copy.offlineLabel}</span>
              </>
            ) : reconnected ? (
              <>
                <Wifi className="h-3.5 w-3.5 shrink-0 text-emerald-brand" />
                <span className="text-emerald-brand font-semibold">{copy.reconnectedLabel}</span>
              </>
            ) : (
              <>
                <RefreshCw className="h-3.5 w-3.5 shrink-0 text-emerald-brand" />
                <span>{copy.updateReady}</span>
                <button
                  type="button"
                  onClick={applyPwaUpdate}
                  className="ms-1 rounded-full bg-emerald-brand px-3 py-1 text-[11px] font-semibold text-emerald-ink hover:brightness-110 transition-all cursor-pointer"
                >
                  {copy.updateBtn}
                </button>
                <button
                  type="button"
                  onClick={dismissPwaUpdate}
                  aria-label={copy.close}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted hover:text-ink transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* iOS Safari Add-to-Home-Screen Instruction Sheet */}
      {iosGuideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hovest-ios-pwa-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setIosGuideOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-hairline bg-elevated p-6 text-ink shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-brand">
                  {copy.iosEyebrow}
                </p>
                <h3 id="hovest-ios-pwa-title" className="font-display text-lg font-bold leading-snug">
                  {copy.iosTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIosGuideOpen(false)}
                aria-label={copy.close}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface/60 hover:border-emerald-brand transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-muted leading-relaxed">{copy.iosDesc}</p>

            <ol className="space-y-2.5 text-xs sm:text-sm">
              <li className="flex items-center gap-3 rounded-2xl border border-hairline bg-surface/55 px-3.5 py-2.5">
                <Share className="h-4 w-4 shrink-0 text-emerald-brand" />
                <span>{copy.iosStep1}</span>
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-hairline bg-surface/55 px-3.5 py-2.5">
                <PlusSquare className="h-4 w-4 shrink-0 text-emerald-brand" />
                <span>{copy.iosStep2}</span>
              </li>
              <li className="flex items-center gap-3 rounded-2xl border border-hairline bg-surface/55 px-3.5 py-2.5">
                <Download className="h-4 w-4 shrink-0 text-emerald-brand" />
                <span>{copy.iosStep3}</span>
              </li>
            </ol>
          </div>
        </div>
      )}
    </>
  );
}
