"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { motion } from "motion/react";
import { ChevronDown, Layers, PhoneCall } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { EASE_EDITORIAL, MOTION_TIMING } from "@/lib/motion";

const FAQ_ITEMS = {
  en: [
    {
      id: "gsm",
      q: "Why 340 GSM boxy fit?",
      a: "Thick combed cotton that holds its shape. Wide shoulders, balanced length.",
    },
    {
      id: "delivery",
      q: "ZR Office vs Home Delivery?",
      a: "Pick up at your wilaya's ZR office for less (300 DZD Oran, 400 DZD Algiers), or get home delivery.",
    },
    {
      id: "confirm",
      q: "How do I confirm my order?",
      a: "No online payment. We call or WhatsApp you to confirm size, color, and address before shipping.",
    },
  ],
  fr: [
    {
      id: "gsm",
      q: "Pourquoi du coton 340 GSM boxy ?",
      a: "Coton peigné épais qui garde sa forme. Épaules larges et longueur équilibrée.",
    },
    {
      id: "delivery",
      q: "Bureau ZR ou domicile ?",
      a: "Retrait en bureau ZR moins cher (300 DA Oran, 400 DA Alger), ou livraison à domicile.",
    },
    {
      id: "confirm",
      q: "Comment confirmer ma commande ?",
      a: "Aucun paiement en ligne. On vous appelle ou écrit sur WhatsApp avant d'expédier.",
    },
  ],
  ar: [
    {
      id: "gsm",
      q: "لماذا قطن 340 GSM وقصة بوكسي؟",
      a: "قطن ثقيل يحافظ على شكله مع أكتاف عريضة وطول متوازن.",
    },
    {
      id: "delivery",
      q: "مكتب ZR أم التوصيل للمنزل؟",
      a: "استلام من مكتب ZR بسعر أقل (300 دج وهران، 400 دج العاصمة)، أو توصيل للمنزل.",
    },
    {
      id: "confirm",
      q: "كيف يتم تأكيد الطلب؟",
      a: "بدون دفع مسبق. نتصل بك أو نراسلك على واتساب قبل الشحن.",
    },
  ],
};

/**
 * Unslopped Craftsmanship Bento: clean studio photos, restrained labels, and interactive FAQ Accordion.
 */
export function BentoCraftsmanship({
  locale = "en",
  dict,
}: {
  locale?: Locale;
  dict: Dictionary;
}) {
  const faqs = FAQ_ITEMS[locale];

  return (
    <section className="border-y border-hairline bg-surface/45 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-12 space-y-2.5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-emerald-brand">
            {dict.craft.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            {dict.craft.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          {/* Card 1: Frosted Lilac Unboxing Photo */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: MOTION_TIMING.reveal, ease: EASE_EDITORIAL }}
            className="relative overflow-hidden rounded-3xl border border-hairline bg-elevated md:col-span-3 min-h-76 flex flex-col justify-end"
          >
            <img
              src="/images/hovest/packaging-lilac-mailers.jpg"
              alt="HOVEST Frosted Lilac Zip Packaging"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="relative z-10 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6 sm:p-7 text-white">
              <h3 className="font-display text-xl font-bold">{dict.craft.card3Title}</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-white/80">{dict.craft.card3Desc}</p>
            </div>
          </motion.div>

          {/* Card 2: 340 GSM Spec Card */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: MOTION_TIMING.reveal, delay: 0.06, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between rounded-3xl border border-hairline bg-emerald-brand p-6 sm:p-7 text-emerald-ink md:col-span-3"
          >
            <div className="flex items-center justify-between">
              <Layers className="h-5 w-5 text-lilac" />
              <span className="font-mono text-xs uppercase text-emerald-ink/75">
                {t3(locale, "100% Cotton", "100 % Coton", "100% قطن")}
              </span>
            </div>
            <div className="my-6 flex flex-wrap items-baseline gap-6">
              <div>
                <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                  340 GSM
                </div>
                <p className="mt-1 font-mono text-[11px] uppercase text-lilac">
                  {t3(locale, "Heavyweight Fleece", "Molleton Lourd", "قطن ثقيل")}
                </p>
              </div>
              <div className="border-s border-emerald-ink/20 ps-6">
                <div className="font-display text-3xl sm:text-4xl font-bold">15</div>
                <p className="mt-1 font-mono text-[10px] uppercase text-emerald-ink/75">
                  {t3(locale, "Colorways", "Coloris", "لوناً")}
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold">{dict.craft.card1Title}</h3>
              <p className="mt-1 text-xs sm:text-sm text-emerald-ink/80">{dict.craft.card1Desc}</p>
            </div>
          </motion.div>

          {/* Card 3: Starter Pack & Interactive FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: MOTION_TIMING.reveal, delay: 0.1, ease: EASE_EDITORIAL }}
            className="rounded-3xl border border-hairline bg-elevated md:col-span-4 p-6 sm:p-7"
          >
            <div className="grid gap-6 sm:grid-cols-2 items-center">
              <div className="space-y-4">
                <h3 className="font-display text-xl font-bold">{dict.craft.card2Title}</h3>

                <Accordion.Root type="single" collapsible defaultValue="gsm" className="space-y-2.5">
                  {faqs.map((item) => (
                    <Accordion.Item
                      key={item.id}
                      value={item.id}
                      className="overflow-hidden rounded-2xl border border-hairline bg-surface/50 transition-colors data-[state=open]:border-emerald-brand/45 data-[state=open]:bg-surface/80"
                    >
                      <Accordion.Header>
                        <Accordion.Trigger className="group flex w-full items-center justify-between gap-2 px-3.5 py-3 text-start text-xs font-semibold text-ink cursor-pointer">
                          <span>{item.q}</span>
                          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[state=open]:rotate-180 group-data-[state=open]:text-emerald-brand" />
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content className="hovest-accordion-content">
                        <div className="px-3.5 pb-3 pt-0.5 text-xs text-muted leading-relaxed">
                          {item.a}
                        </div>
                      </Accordion.Content>
                    </Accordion.Item>
                  ))}
                </Accordion.Root>
              </div>

              <div className="overflow-hidden rounded-2xl border border-hairline bg-surface aspect-[4/4.2]">
                <img
                  src="/images/hovest/starter-pack.jpg"
                  alt="HOVEST Brand Starter Pack and Details"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Card 4: Human Confirmation COD */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: MOTION_TIMING.reveal, delay: 0.14, ease: EASE_EDITORIAL }}
            className="flex flex-col justify-between rounded-3xl border border-hairline bg-elevated p-6 sm:p-7 md:col-span-2"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lilac/45 text-emerald-brand">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div className="mt-6 space-y-2">
              <h3 className="font-display text-xl font-bold">{dict.craft.card4Title}</h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {dict.craft.card4Desc}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
