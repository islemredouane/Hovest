import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png" as const;

/** Reads a public image asset as a base64 Data URI for next/og ImageResponse rendering. */
export async function loadPublicImageDataUri(publicPath: string): Promise<string | null> {
  try {
    const clean = publicPath.replace(/^\/+/, "");
    const buffer = await readFile(join(process.cwd(), "public", clean));
    const ext = clean.toLowerCase().endsWith(".png") ? "png" : "jpeg";
    return `data:image/${ext};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export interface EditorialOgConfig {
  badgeTop: string;
  handle?: string;
  headline: string;
  subline: string;
  description: string;
  specs: string[];
  photoPath: string;
  photoLabel: string;
  photoTag: string;
  secondaryPhotoPath?: string;
}

/**
 * Renders an architectural 1200x630 HOVEST™ Open Graph / Twitter social card.
 */
export async function renderEditorialOgCard(config: EditorialOgConfig): Promise<ImageResponse> {
  const [badgeUri, wordmarkUri, mainPhotoUri, secondaryPhotoUri] = await Promise.all([
    loadPublicImageDataUri("/images/hovest/hovest-badge.png"),
    loadPublicImageDataUri("/images/hovest/hovest-logotype-white.png"),
    loadPublicImageDataUri(config.photoPath),
    config.secondaryPhotoPath
      ? loadPublicImageDataUri(config.secondaryPhotoPath)
      : Promise.resolve(null),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(132deg, #090C0B 0%, #0A5649 68%, #10241F 100%)",
          color: "#F4F2ED",
          padding: 46,
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "sans-serif",
        }}
      >
        {/* Subtle decorative lilac radial glow */}
        <div
          style={{
            position: "absolute",
            top: -120,
            left: -80,
            width: 420,
            height: 420,
            borderRadius: 999,
            background: "radial-gradient(circle, rgba(199,184,234,0.22) 0%, rgba(199,184,234,0) 70%)",
            display: "flex",
          }}
        />

        {/* Left Editorial Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            width: 655,
            paddingRight: 28,
            zIndex: 2,
          }}
        >
          {/* Top Brand Bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {badgeUri && (
                <div
                  style={{
                    display: "flex",
                    width: 46,
                    height: 46,
                    borderRadius: 999,
                    overflow: "hidden",
                    border: "2px solid rgba(244,242,237,0.3)",
                  }}
                >
                  <img
                    src={badgeUri}
                    alt="HOVEST"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  background: "#C7B8EA",
                  color: "#111211",
                  borderRadius: 999,
                  padding: "8px 18px",
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                }}
              >
                {config.badgeTop}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                border: "1px solid rgba(244,242,237,0.28)",
                background: "rgba(244,242,237,0.08)",
                borderRadius: 999,
                padding: "7px 15px",
                fontSize: 14,
                fontWeight: 700,
                color: "rgba(244,242,237,0.9)",
              }}
            >
              {config.handle ?? "@HOVESST"}
            </div>
          </div>

          {/* Center Title Block */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {wordmarkUri ? (
              <img
                src={wordmarkUri}
                alt="HOVEST"
                style={{ width: 320, height: 46, objectFit: "contain" }}
              />
            ) : (
              <div style={{ display: "flex", fontSize: 42, fontWeight: 800 }}>HOVEST™</div>
            )}

            <div
              style={{
                display: "flex",
                fontSize: 44,
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: 0.5,
                color: "#F4F2ED",
              }}
            >
              {config.headline}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: 2,
                color: "#C7B8EA",
              }}
            >
              {config.subline}
            </div>

            <div
              style={{
                display: "flex",
                fontSize: 20,
                color: "rgba(244,242,237,0.84)",
                lineHeight: 1.4,
              }}
            >
              {config.description}
            </div>
          </div>

          {/* Bottom Spec Pills */}
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {config.specs.map((spec) => (
              <div
                key={spec}
                style={{
                  display: "flex",
                  background: "rgba(244,242,237,0.11)",
                  border: "1px solid rgba(244,242,237,0.22)",
                  borderRadius: 999,
                  padding: "10px 18px",
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {spec}
              </div>
            ))}
          </div>
        </div>

        {/* Right Visual Showcase Frame */}
        <div
          style={{
            display: "flex",
            width: 430,
            height: "100%",
            borderRadius: 28,
            overflow: "hidden",
            border: "2px solid rgba(199,184,234,0.5)",
            position: "relative",
            background: "#111211",
            zIndex: 2,
          }}
        >
          {mainPhotoUri && (
            <img
              src={mainPhotoUri}
              alt={config.photoLabel}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          )}

          {secondaryPhotoUri && (
            <div
              style={{
                position: "absolute",
                top: 18,
                right: 18,
                width: 112,
                height: 136,
                borderRadius: 18,
                overflow: "hidden",
                border: "2px solid #F4F2ED",
                display: "flex",
                background: "#111211",
              }}
            >
              <img
                src={secondaryPhotoUri}
                alt="HOVEST Edition"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          )}

          <div
            style={{
              position: "absolute",
              bottom: 16,
              left: 16,
              right: 16,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "rgba(9,12,11,0.86)",
              border: "1px solid rgba(244,242,237,0.18)",
              borderRadius: 16,
              padding: "12px 16px",
              fontSize: 15,
              fontWeight: 800,
            }}
          >
            <span>{config.photoLabel}</span>
            <span style={{ color: "#C7B8EA" }}>{config.photoTag}</span>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE }
  );
}
