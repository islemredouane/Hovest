"use client";

import { useSyncExternalStore } from "react";

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export interface PwaSnapshot {
  isStandalone: boolean;
  isIos: boolean;
  canNativePrompt: boolean;
  isOffline: boolean;
  reconnected: boolean;
  updateReady: boolean;
  iosGuideOpen: boolean;
}

const SERVER_SNAPSHOT: PwaSnapshot = {
  isStandalone: false,
  isIos: false,
  canNativePrompt: false,
  isOffline: false,
  reconnected: false,
  updateReady: false,
  iosGuideOpen: false,
};

let currentSnapshot: PwaSnapshot = SERVER_SNAPSHOT;
let deferredPrompt: BeforeInstallPromptEvent | null = null;
let waitingWorker: ServiceWorker | null = null;
let reconnectTimer: number | null = null;
let initialized = false;
const listeners = new Set<() => void>();

function updateSnapshot(patch: Partial<PwaSnapshot>) {
  currentSnapshot = { ...currentSnapshot, ...patch };
  for (const listener of listeners) listener();
}

function detectIos(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const isClassicIos = /iPad|iPhone|iPod/.test(ua);
  const isIpadOsDesktop = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return isClassicIos || isIpadOsDesktop;
}

function detectStandalone(): boolean {
  if (typeof window === "undefined") return false;
  const mq = window.matchMedia?.("(display-mode: standalone)")?.matches ?? false;
  const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return mq || iosStandalone;
}

export function initPwaClient(): () => void {
  if (typeof window === "undefined") return () => undefined;

  updateSnapshot({
    isStandalone: detectStandalone(),
    isIos: detectIos(),
    isOffline: typeof navigator !== "undefined" ? !navigator.onLine : false,
  });

  if (initialized) return () => undefined;
  initialized = true;

  const onOnline = () => {
    if (reconnectTimer !== null) window.clearTimeout(reconnectTimer);
    updateSnapshot({ isOffline: false, reconnected: true });
    reconnectTimer = window.setTimeout(() => {
      updateSnapshot({ reconnected: false });
      reconnectTimer = null;
    }, 3200);
  };

  const onOffline = () => {
    if (reconnectTimer !== null) {
      window.clearTimeout(reconnectTimer);
      reconnectTimer = null;
    }
    updateSnapshot({ isOffline: true, reconnected: false });
  };

  const onBeforeInstall = (e: Event) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    updateSnapshot({ canNativePrompt: true });
  };

  const onAppInstalled = () => {
    deferredPrompt = null;
    updateSnapshot({ canNativePrompt: false, isStandalone: true, iosGuideOpen: false });
  };

  const displayMq = window.matchMedia?.("(display-mode: standalone)");
  const onDisplayChange = () => {
    updateSnapshot({ isStandalone: detectStandalone() });
  };

  window.addEventListener("online", onOnline);
  window.addEventListener("offline", onOffline);
  window.addEventListener("beforeinstallprompt", onBeforeInstall);
  window.addEventListener("appinstalled", onAppInstalled);
  displayMq?.addEventListener?.("change", onDisplayChange);

  let onVisibilityChange: (() => void) | undefined;

  if ("serviceWorker" in navigator) {
    if (process.env.NODE_ENV === "production") {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .then((registration) => {
          registration.update().catch(() => undefined);

          if (registration.waiting) {
            waitingWorker = registration.waiting;
            updateSnapshot({ updateReady: true });
          }
          registration.addEventListener("updatefound", () => {
            const installing = registration.installing;
            if (!installing) return;
            installing.addEventListener("statechange", () => {
              if (installing.state === "installed" && navigator.serviceWorker.controller) {
                waitingWorker = installing;
                updateSnapshot({ updateReady: true });
              }
            });
          });

          onVisibilityChange = () => {
            if (document.visibilityState === "visible") {
              registration.update().catch(() => undefined);
            }
          };
          document.addEventListener("visibilitychange", onVisibilityChange);
        })
        .catch(() => undefined);
    } else {
      // Prevent stale cached assets while running local Next.js dev server
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => Promise.all(regs.map((r) => r.unregister())))
        .catch(() => undefined);
    }
  }

  return () => {
    window.removeEventListener("online", onOnline);
    window.removeEventListener("offline", onOffline);
    window.removeEventListener("beforeinstallprompt", onBeforeInstall);
    window.removeEventListener("appinstalled", onAppInstalled);
    displayMq?.removeEventListener?.("change", onDisplayChange);
    if (onVisibilityChange) {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    }
  };
}

export async function triggerPwaInstall(): Promise<void> {
  if (deferredPrompt) {
    const promptEvent = deferredPrompt;
    deferredPrompt = null;
    updateSnapshot({ canNativePrompt: false });
    await promptEvent.prompt();
    await promptEvent.userChoice.catch(() => undefined);
    return;
  }
  if (currentSnapshot.isIos && !currentSnapshot.isStandalone) {
    updateSnapshot({ iosGuideOpen: true });
  }
}

export function setIosGuideOpen(open: boolean): void {
  updateSnapshot({ iosGuideOpen: open });
}

export function dismissPwaUpdate(): void {
  updateSnapshot({ updateReady: false });
}

export function applyPwaUpdate(): void {
  if (waitingWorker) {
    waitingWorker.postMessage({ type: "SKIP_WAITING" });
  }
  updateSnapshot({ updateReady: false });
}

export function usePwaState(): PwaSnapshot {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => currentSnapshot,
    () => SERVER_SNAPSHOT
  );
}
