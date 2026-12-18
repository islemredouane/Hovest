import type { Metadata, Viewport } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import {
  Alexandria,
  IBM_Plex_Mono,
  IBM_Plex_Sans_Arabic,
  Michroma,
  Plus_Jakarta_Sans,
  Syncopate,
} from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  adjustFontFallback: false,
});

const syncopate = Syncopate({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-syncopate",
  display: "swap",
  adjustFontFallback: false,
});

const michroma = Michroma({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-michroma",
  display: "swap",
  adjustFontFallback: false,
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
  adjustFontFallback: false,
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
  adjustFontFallback: false,
});

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-alexandria",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "HOVEST™ — WEAR YOUR NARRATIVE | Oran 31000",
    template: "%s | HOVEST™ Oran",
  },
  description:
    "Architectural streetwear studio founded in Oran (31000). Heavyweight 340 GSM 100% combed cotton boxy hoodies with ZR Express Cash on Delivery across 69 wilayas in Algeria.",
  applicationName: SITE_NAME,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "HOVEST™",
  },
  formatDetection: {
    telephone: false,
  },
  authors: [{ name: "HOVEST™ Atelier Oran", url: "https://www.instagram.com/hovesst/" }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Streetwear & Fashion",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "HOVEST™ — WEAR YOUR NARRATIVE | Oran 31000",
    description:
      "FW26/27 Urban Legacy (15 Colorways) & New Person — 340 GSM heavyweight fleece, ZR Express 69-wilaya Cash on Delivery.",
    url: `${SITE_URL}/en`,
  },
  twitter: {
    card: "summary_large_image",
    title: "HOVEST™ — WEAR YOUR NARRATIVE",
    description: "340 GSM Streetwear Oran 31000 • FW26/27 Collection • COD 69 Wilayas.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F2ED" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0F0E" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${syncopate.variable} ${michroma.variable} ${plexMono.variable} ${ibmArabic.variable} ${alexandria.variable}`}
    >
      <body
        suppressHydrationWarning
        className="concrete-grain min-h-dvh antialiased selection:bg-emerald-brand selection:text-emerald-ink"
      >
        {children}
      </body>
    </html>
  );
}
