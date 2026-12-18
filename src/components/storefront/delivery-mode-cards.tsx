"use client";

import { motion } from "motion/react";
import { Building2, Check, Home } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import { cn, formatDZD } from "@/lib/utils";

interface DeliveryModeCardsProps {
  locale: Locale;
  value: "domicile" | "stopdesk";
  onChange: (mode: "domicile" | "stopdesk") => void;
  domicilePrice: number;
  stopdeskPrice: number | null;
  compact?: boolean;
  className?: string;
}

/**
 * Tactile 2-card radio selector replacing cramped segmented switchers for ZR Express
 * (Domicile vs Bureau Stopdesk). Never truncates labels and surfaces stopdesk savings clearly.
 */
export function DeliveryModeCards({
  locale,
  value,
  onChange,
  domicilePrice,
  stopdeskPrice,
  compact = false,
  className,
}: DeliveryModeCardsProps) {
  const savings =
    stopdeskPrice !== null && domicilePrice > stopdeskPrice
      ? domicilePrice - stopdeskPrice
      : 0;

  const options: {
    id: "domicile" | "stopdesk";
    title: string;
    desc: string;
    price: number | null;
    icon: typeof Home;
    badge?: string;
  }[] = [
    {
      id: "domicile",
      title: t3(locale, "Home Delivery", "À Domicile", "توصيل للمنزل"),
      desc: t3(
        locale,
        "Courier delivers right to your door",
        "Livreur devant votre porte",
        "الموزع يتصل بك ويصل لباب بيتك"
      ),
      price: domicilePrice,
      icon: Home,
    },
    {
      id: "stopdesk",
      title: t3(locale, "ZR Express Office", "Bureau ZR Express", "مكتب ZR Express"),
      desc:
        stopdeskPrice !== null
          ? t3(
              locale,
              "Quick pickup at your local ZR Express branch",
              "Retrait rapide en agence ZR Express",
              "استلام سريع من مكتب ZR Express"
            )
          : t3(
              locale,
              "Unavailable in this wilaya",
              "Indisponible dans cette wilaya",
              "غير متوفر لهذه الولاية"
            ),
      price: stopdeskPrice,
      icon: Building2,
      badge:
        savings > 0
          ? t3(
              locale,
              `Save ${formatDZD(savings, locale)}`,
              `-${formatDZD(savings, locale)}`,
              `وفّر ${savings} دج`
            )
          : undefined,
    },
  ];

  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 gap-2.5", className)}>
      {options.map((opt) => {
        const disabled = opt.price === null;
        const active = value === opt.id && !disabled;
        const Icon = opt.icon;

        return (
          <motion.button
            key={opt.id}
            type="button"
            disabled={disabled}
            whileTap={!disabled ? { scale: 0.985 } : undefined}
            onClick={() => !disabled && onChange(opt.id)}
            className={cn(
              "group relative flex w-full items-start justify-between gap-3 rounded-2xl border text-start transition-all cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed",
              compact ? "p-3" : "p-3.5 sm:p-4",
              active
                ? "border-emerald-brand bg-emerald-brand/10 ring-1 ring-emerald-brand/25 shadow-xs"
                : "border-hairline bg-surface/60 hover:border-emerald-brand/50"
            )}
          >
            <div className="flex min-w-0 items-start gap-2.5">
              <span
                className={cn(
                  "mt-0.5 flex shrink-0 items-center justify-center rounded-full border transition-colors",
                  compact ? "h-8 w-8" : "h-9 w-9",
                  active
                    ? "border-emerald-brand bg-emerald-brand text-emerald-ink"
                    : "border-hairline bg-elevated text-muted group-hover:text-ink"
                )}
              >
                <Icon className="h-4 w-4" />
              </span>

              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={cn(
                      "font-sans font-bold leading-snug",
                      compact ? "text-xs sm:text-sm" : "text-sm",
                      active ? "text-ink" : "text-ink/90"
                    )}
                  >
                    {opt.title}
                  </span>
                  {opt.badge && (
                    <span className="rounded-full bg-emerald-brand/18 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-brand">
                      {opt.badge}
                    </span>
                  )}
                </div>

                {!compact && (
                  <p className="text-[11px] sm:text-xs text-muted leading-snug">{opt.desc}</p>
                )}
              </div>
            </div>

            <div className="flex shrink-0 flex-col items-end justify-between gap-1.5">
              <span
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded-full border transition-colors",
                  active
                    ? "border-emerald-brand bg-emerald-brand text-emerald-ink"
                    : "border-hairline bg-elevated"
                )}
              >
                {active && <Check className="h-3 w-3" />}
              </span>
              <span
                dir="ltr"
                className={cn(
                  "font-mono font-bold tabular-nums",
                  compact ? "text-xs" : "text-xs sm:text-sm",
                  active ? "text-emerald-brand" : "text-ink"
                )}
              >
                {opt.price !== null ? formatDZD(opt.price, locale) : "—"}
              </span>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
