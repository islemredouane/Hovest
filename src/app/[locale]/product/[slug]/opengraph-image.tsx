import { ImageResponse } from "next/og";
import { getProductCopy, INITIAL_PRODUCTS } from "@/data/catalog";
import { isValidLocale, t3, type Locale } from "@/lib/i18n/config";
import { loadPublicImageDataUri, OG_CONTENT_TYPE, OG_SIZE } from "@/lib/og-helper";

export const alt = "HOVEST™ Piece — 340 GSM Boxy Fit";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function ProductOgImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "en";
  const product = INITIAL_PRODUCTS.find((p) => p.slug === slug) ?? INITIAL_PRODUCTS[0];
  const copy = getProductCopy(product, typedLocale);

  const [badgeUri, wordmarkUri, productUri] = await Promise.all([
    loadPublicImageDataUri("/images/hovest/hovest-badge.png"),
    loadPublicImageDataUri("/images/hovest/hovest-logotype-white.png"),
    loadPublicImageDataUri(product.gallery[0]),
  ]);

  const inStock = product.status === "active" && product.colorways.some((c) => c.inStock);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(132deg, #090C0B 0%, #0A5649 78%, #10241F 100%)",
          color: "#F4F2ED",
          padding: 46,
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "sans-serif",
        }}
      >
        {/* Left Visual Card */}
        <div
          style={{
            display: "flex",
            position: "relative",
            width: 440,
            height: "100%",
            borderRadius: 28,
            overflow: "hidden",
            border: "2px solid rgba(199,184,234,0.45)",
            background: "#171918",
          }}
        >
          {productUri && (
            <img
              src={productUri}
              alt={product.title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          )}
          <div
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              display: "flex",
              background: inStock ? "#0A5649" : "rgba(17,18,17,0.86)",
              border: "1px solid rgba(244,242,237,0.28)",
              color: "#F4F2ED",
              borderRadius: 999,
              padding: "6px 14px",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            {inStock
              ? t3(typedLocale, "IN STOCK", "EN STOCK", "IN STOCK")
              : "ARCHIVE"}
          </div>
        </div>

        {/* Right Specs Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            width: 625,
            paddingLeft: 20,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {badgeUri && (
                <div
                  style={{
                    display: "flex",
                    width: 40,
                    height: 40,
                    borderRadius: 999,
                    overflow: "hidden",
                    border: "1px solid rgba(244,242,237,0.3)",
                  }}
                >
                  <img
                    src={badgeUri}
                    alt="HOVEST"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              )}
              {wordmarkUri ? (
                <img
                  src={wordmarkUri}
                  alt="HOVEST"
                  style={{ width: 210, height: 30, objectFit: "contain" }}
                />
              ) : (
                <div style={{ display: "flex", fontSize: 32, fontWeight: 800 }}>HOVEST™</div>
              )}
            </div>

            <div
              style={{
                display: "flex",
                background: product.status === "active" ? "#C7B8EA" : "rgba(244,242,237,0.16)",
                color: product.status === "active" ? "#111211" : "#F4F2ED",
                borderRadius: 999,
                padding: "8px 18px",
                fontSize: 15,
                fontWeight: 800,
              }}
            >
              {product.collection} • {product.gsm} GSM
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", fontSize: 54, fontWeight: 800, lineHeight: 1.05 }}>
              {product.title}
            </div>
            <div style={{ display: "flex", fontSize: 22, color: "rgba(244,242,237,0.84)" }}>
              {typedLocale === "ar" ? product.subtitleEn ?? product.subtitleFr : copy.subtitle}
            </div>

            {/* Swatches preview */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
              {product.colorways.slice(0, 8).map((c) => (
                <div
                  key={c.id}
                  style={{
                    display: "flex",
                    width: 30,
                    height: 30,
                    borderRadius: 999,
                    backgroundColor: c.hex,
                    border: "2px solid rgba(255,255,255,0.68)",
                  }}
                />
              ))}
              {product.colorways.length > 8 && (
                <div style={{ display: "flex", fontSize: 18, color: "#C7B8EA", marginLeft: 4 }}>
                  +{product.colorways.length - 8}
                </div>
              )}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(244,242,237,0.22)",
              paddingTop: 22,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 14, color: "rgba(244,242,237,0.68)" }}>
                {t3(typedLocale, "CASH ON DELIVERY", "PAIEMENT À LA LIVRAISON", "CASH ON DELIVERY")}
              </span>
              <span style={{ fontSize: 36, fontWeight: 800, color: "#C7B8EA" }}>
                {product.priceDzd.toLocaleString(typedLocale === "fr" ? "fr-DZ" : "en-US")}{" "}
                {typedLocale === "fr" ? "DA" : "DZD"}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                background: "#F4F2ED",
                color: "#111211",
                borderRadius: 999,
                padding: "12px 24px",
                fontSize: 17,
                fontWeight: 800,
              }}
            >
              ZR EXPRESS • 69 WILAYAS
            </div>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
