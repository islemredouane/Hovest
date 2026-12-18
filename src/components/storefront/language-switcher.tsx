"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  buildSwitchedLocalePath,
  LOCALE_META,
  LOCALES,
  type Locale,
} from "@/lib/i18n/config";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Custom HOVEST™ EN / FR / AR language switcher:
 * - "dropdown": compact pill trigger + glass popover for desktop navbar spacing.
 * - "pills": tactile 3-option segmented pills for mobile menu & footer.
 */
export function LanguageSwitcher({
  locale,
  variant = "dropdown",
  onSelect,
  className,
}: {
  locale: Locale;
  variant?: "dropdown" | "pills";
  onSelect?: () => void;
  className?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || variant !== "dropdown") return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onEscape);
    };
  }, [open, variant]);

  if (variant === "pills") {
    return (
      <div
        role="group"
        aria-label="Language"
        className={cn(
          "inline-flex items-center rounded-full border border-hairline bg-surface/75 p-1 gap-0.5",
          className
        )}
      >
        {LOCALES.map((loc) => {
          const active = loc === locale;
          return (
            <Link
              key={loc}
              href={buildSwitchedLocalePath(pathname, loc)}
              onClick={onSelect}
              className={cn(
                "inline-flex min-h-9 items-center justify-center rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors",
                active
                  ? "bg-emerald-brand text-emerald-ink"
                  : "text-muted hover:text-ink"
              )}
            >
              {LOCALE_META[loc].short}
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Switch language (EN / FR / AR)"
        className={cn(
          "inline-flex h-9 items-center gap-1.5 rounded-full border bg-surface/65 px-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink transition-colors cursor-pointer",
          open ? "border-emerald-brand text-emerald-brand" : "border-hairline hover:border-emerald-brand"
        )}
      >
        <Globe className="h-3.5 w-3.5 text-emerald-brand shrink-0" />
        <span>{LOCALE_META[locale].short}</span>
        <ChevronDown
          className={cn(
            "h-3 w-3 text-muted transition-transform duration-200",
            open && "rotate-180 text-emerald-brand"
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, scale: 0.96, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
            className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-hairline bg-canvas/98 p-1.5 shadow-2xl backdrop-blur-xl"
          >
            {LOCALES.map((loc) => {
              const active = loc === locale;
              return (
                <Link
                  key={loc}
                  role="menuitem"
                  href={buildSwitchedLocalePath(pathname, loc)}
                  onClick={() => {
                    setOpen(false);
                    onSelect?.();
                  }}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors",
                    active
                      ? "bg-emerald-brand text-emerald-ink font-semibold"
                      : "text-ink hover:bg-surface"
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "font-mono text-[10px] font-bold uppercase",
                        active ? "text-emerald-ink/90" : "text-emerald-brand"
                      )}
                    >
                      {LOCALE_META[loc].short}
                    </span>
                    <span>{LOCALE_META[loc].label}</span>
                  </span>
                  {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
