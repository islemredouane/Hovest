"use client";

import { motion } from "motion/react";
import { CheckCircle2, MapPin, ShieldCheck, Truck } from "lucide-react";
import { t3, type Locale } from "@/lib/i18n/config";
import { EASE_EDITORIAL, MOTION_TIMING } from "@/lib/motion";

interface DeliveryReview {
  name: string;
  wilayaEn: string;
  wilayaFr: string;
  wilayaAr: string;
  pieceEn: string;
  pieceFr: string;
  pieceAr: string;
  quoteEn: string;
  quoteFr: string;
  quoteAr: string;
  speedEn: string;
  speedFr: string;
  speedAr: string;
}

const REVIEWS: DeliveryReview[] = [
  {
    name: "Amine B.",
    wilayaEn: "Algiers • #16",
    wilayaFr: "Alger • #16",
    wilayaAr: "الجزائر • 16",
    pieceEn: "URBAN LEGACY — Forest Green (L)",
    pieceFr: "URBAN LEGACY — Vert Forêt (L)",
    pieceAr: "URBAN LEGACY — أخضر غابوي (L)",
    quoteEn:
      "Truly heavyweight 340 GSM fabric that holds its shape at the shoulders. Opened the frosted lilac pouch to inspect it before paying the ZR Express courier.",
    quoteFr:
      "Tissu 340 GSM vraiment lourd qui tient bien aux épaules. J'ai vérifié le sachet lilas avant de payer le livreur ZR Express.",
    quoteAr:
      "قطن 340 GSM ثقيل وممتاز في اللبس. عاينت القطعة في التغليف الليليكي قبل الدفع لموزع ZR Express.",
    speedEn: "Delivered in 48h",
    speedFr: "Reçu en 48h",
    speedAr: "وصل في 48 ساعة",
  },
  {
    name: "Yasmine K.",
    wilayaEn: "Oran • #31",
    wilayaFr: "Oran • #31",
    wilayaAr: "وهران • 31",
    pieceEn: "NEW PERSON — Lilac (M)",
    pieceFr: "NEW PERSON — Lilas (M)",
    pieceAr: "NEW PERSON — ليليكي (M)",
    quoteEn:
      "Phone confirmation came the same day and Stopdesk pickup had zero hidden fees. The boxy fit drapes effortlessly.",
    quoteFr:
      "Confirmation par appel dans la journée et retrait au bureau Stopdesk sans frais cachés. La coupe boxy tombe parfaitement.",
    quoteAr:
      "تأكيد هاتفي في نفس اليوم واستلام من مكتب Stopdesk بسعر مخفض. القصة البوكسي مضبوطة جداً.",
    speedEn: "Delivered in 24h",
    speedFr: "Reçu en 24h",
    speedAr: "وصل في 24 ساعة",
  },
  {
    name: "Sofiane M.",
    wilayaEn: "Constantine • #25",
    wilayaFr: "Constantine • #25",
    wilayaAr: "قسنطينة • 25",
    pieceEn: "2-Hoodie Bundle (XL)",
    pieceFr: "Pack 2 Sweats (XL)",
    pieceAr: "عرض قطعتين (XL)",
    quoteEn:
      "The size guide recommended XL (185 cm / 88 kg) and it fits spot-on. The 400 DZD bundle discount applied automatically.",
    quoteFr:
      "Le calculateur de taille m'a recommandé XL (1m85 / 88kg), rien à redire. La remise de 400 DA s'est appliquée automatiquement.",
    quoteAr:
      "حاسبة المقاسات نصحتني بـ XL وكان مناسباً تماماً، مع خصم 400 دج للقطعتين.",
    speedEn: "Delivered in 48h",
    speedFr: "Reçu en 48h",
    speedAr: "وصل في 48 ساعة",
  },
];

/**
 * Compact Algerian COD social proof strip addressing buyer confidence before checkout.
 */
export function CommunityProofStrip({ locale }: { locale: Locale }) {
  return (
    <section
      aria-label={t3(
        locale,
        "Customer reviews & verified deliveries",
        "Avis clients & livraisons vérifiées",
        "آراء وتوصيلات العملاء"
      )}
      className="border-t border-hairline bg-surface/35 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-brand">
              {t3(
                locale,
                "VERIFIED DELIVERIES • 58 WILAYAS",
                "LIVRAISONS VÉRIFIÉES • 58 WILAYAS",
                "ثقة وتوصيلات حقيقية • 58 ولاية"
              )}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
              {t3(
                locale,
                "Inspect before you pay, anywhere in Algeria",
                "Vérifiez avant de payer, partout en Algérie",
                "معاينة قبل الدفع في كل الولايات"
              )}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-brand/35 bg-emerald-brand/10 px-4 py-2 font-mono text-[11px] font-semibold text-emerald-brand shrink-0">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>
              {t3(
                locale,
                "Open & inspect parcel before COD payment",
                "Ouverture & vérification avant paiement à la livraison",
                "حق فتح ومعاينة الطرد قبل الدفع"
              )}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {REVIEWS.map((rev, idx) => (
            <motion.article
              key={rev.name}
              initial={{ opacity: 0.94, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: MOTION_TIMING.reveal,
                delay: idx * 0.05,
                ease: EASE_EDITORIAL,
              }}
              className="flex flex-col justify-between gap-4 rounded-3xl border border-hairline bg-elevated p-5 sm:p-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1 text-emerald-brand font-semibold">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span>{t3(locale, rev.wilayaEn, rev.wilayaFr, rev.wilayaAr)}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-muted">
                    <Truck className="h-3 w-3 text-emerald-brand shrink-0" />
                    <span>{t3(locale, rev.speedEn, rev.speedFr, rev.speedAr)}</span>
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-ink leading-relaxed">
                  &ldquo;{t3(locale, rev.quoteEn, rev.quoteFr, rev.quoteAr)}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-hairline pt-3 text-xs">
                <div>
                  <p className="font-semibold text-ink inline-flex items-center gap-1.5">
                    <span>{rev.name}</span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-brand shrink-0" />
                  </p>
                  <p className="font-mono text-[10px] text-muted mt-0.5">
                    {t3(locale, rev.pieceEn, rev.pieceFr, rev.pieceAr)}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
