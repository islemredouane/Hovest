"use client";

import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import type { Locale } from "@/lib/i18n/config";
import { useHovestStore } from "@/lib/store/hovest-store";

interface NavigatorConnection {
  saveData?: boolean;
  effectiveType?: string;
}

/**
 * Coordinates Lenis smooth scroll lazily on desktop fine-pointer devices,
 * syncs theme/locale/admin config with slow-network abort timeouts, and respects Data Saver & reduced motion.
 */
export function RuntimeProviders({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const theme = useHovestStore((s) => s.theme);
  const hydrateConfig = useHovestStore((s) => s.hydrateConfig);
  const setPollVotes = useHovestStore((s) => s.setPollVotes);

  useEffect(() => {
    void useHovestStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "ar" ? "rtl" : "ltr";
    const isDark = theme === "dark";
    root.classList.toggle("dark", isDark);
    const barColor = isDark ? "#0E0F0E" : "#F4F2ED";
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", barColor);
  }, [locale, theme]);

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);

    Promise.all([
      fetch("/api/store-config", { signal: controller.signal })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.config) hydrateConfig(d.config);
        }),
      fetch("/api/poll", { signal: controller.signal })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.votes && typeof d.votes === "object") setPollVotes(d.votes);
        }),
    ])
      .catch(() => undefined)
      .finally(() => window.clearTimeout(timer));

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [hydrateConfig, setPollVotes]);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: NavigatorConnection };
    const isSaveData = Boolean(nav.connection?.saveData);
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    // Preserve native GPU touch momentum on phones & slow/Data Saver networks
    if (isSaveData || isReduced || !isFinePointer) return;

    let disposed = false;
    let destroyScroll: (() => void) | undefined;

    const initDesktopScroll = async () => {
      try {
        const [{ default: Lenis }, { getGsap }] = await Promise.all([
          import("lenis"),
          import("@/lib/gsap"),
        ]);
        if (disposed) return;

        const { gsap, ScrollTrigger } = getGsap();
        const lenis = new Lenis({
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        lenis.on("scroll", ScrollTrigger.update);
        const tick = (time: number) => {
          lenis.raf(time * 1000);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        destroyScroll = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      } catch {
        // Safe fallback to native scroll
      }
    };

    const idleTimer = window.setTimeout(() => {
      void initDesktopScroll();
    }, 150);

    return () => {
      disposed = true;
      window.clearTimeout(idleTimer);
      destroyScroll?.();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
