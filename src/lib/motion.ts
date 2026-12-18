import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import type { Transition } from "motion/react";

/** Weighted Apple / luxury editorial deceleration curve. */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

/** Signature sheet/curtain bezier used for full-screen mobile navigation & 2-line burger morph. */
export const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;

/** Native iOS / Vaul drawer physics for cart, concierge, and slide-over panels. */
export const EASE_SHEET = [0.32, 0.72, 0, 1] as const;

/** Snappy out-expo curve for <300ms micro-interactions, spotlights, and accordions. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/** Snappy tactile spring for pills, color swatches, and layoutId indicators. */
export const SPRING_TACTILE: Transition = {
  type: "spring",
  stiffness: 420,
  damping: 32,
  mass: 0.75,
};

/** Weighted spring for expandable lookbook panels, cards, and drawers. */
export const SPRING_FLOATING: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

/** Standard luxury timing chart across all hover, tap, and reveal states. */
export const MOTION_TIMING = {
  tap: 0.12,
  hover: 0.28,
  reveal: 0.62,
  mediaZoom: 0.7,
} as const;

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition?: () => void;
}

let activeThemeTransition: ViewTransitionLike | null = null;

function resolveOrigin(event?: MouseEvent): { x: number; y: number } {
  const target = event?.currentTarget;
  if (target instanceof HTMLElement) {
    const rect = target.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
  }
  if (event && (event.clientX !== 0 || event.clientY !== 0)) {
    return { x: event.clientX, y: event.clientY };
  }
  return {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  };
}

/**
 * Unigram / Telegram-style circular View Transition expanding smoothly from the clicked theme button.
 * Synchronously commits both DOM `.dark` class and React tree inside `startViewTransition`
 * and suppresses conflicting CSS color transitions so both snapshots are 100% crisp.
 */
export function switchThemeSmooth(toggleFn: () => void, event?: MouseEvent) {
  if (typeof document === "undefined") {
    toggleFn();
    return;
  }

  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => ViewTransitionLike;
  };

  if (reduced || typeof doc.startViewTransition !== "function") {
    toggleFn();
    return;
  }

  if (activeThemeTransition) {
    try {
      activeThemeTransition.skipTransition?.();
    } catch {
      // Ignore already-finished transitions
    }
    activeThemeTransition = null;
  }

  const { x, y } = resolveOrigin(event);
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  root.style.setProperty("--vt-x", `${x}px`);
  root.style.setProperty("--vt-y", `${y}px`);
  root.style.setProperty("--vt-r", `${endRadius}px`);
  root.classList.add("theme-vt-active");

  const transition = doc.startViewTransition(() => {
    const nextIsDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextIsDark);
    flushSync(() => {
      toggleFn();
    });
  });

  activeThemeTransition = transition;

  const duration = Math.round(Math.min(880, Math.max(640, endRadius * 0.5)));

  transition.ready
    .then(() => {
      if (activeThemeTransition !== transition) return;
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    })
    .catch(() => undefined);

  transition.finished
    .catch(() => undefined)
    .finally(() => {
      if (activeThemeTransition === transition) {
        activeThemeTransition = null;
      }
      root.classList.remove("theme-vt-active");
    });
}
