import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "HOVEST™ - WEAR YOUR NARRATIVE",
    short_name: "HOVEST",
    description:
      "Architectural streetwear founded in Oran (31000). 340 GSM 100% cotton & ZR Express delivery across 69 wilayas.",
    start_url: "/en?source=pwa",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "portrait-primary",
    lang: "en",
    dir: "auto",
    categories: ["shopping", "fashion", "lifestyle"],
    background_color: "#F4F2ED",
    theme_color: "#0A5649",
    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "In-Stock Shop",
        short_name: "Shop",
        description: "Browse FW26/27 in-stock hoodies ready for 69-wilaya delivery",
        url: "/en/drops?source=pwa-shortcut",
        icons: [{ src: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Track My Order",
        short_name: "Track",
        description: "Look up your HOVEST order status and receipt",
        url: "/en/track?source=pwa-shortcut",
        icons: [{ src: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Checkout Bag",
        short_name: "Checkout",
        description: "Complete your Cash on Delivery order across 69 wilayas",
        url: "/en/checkout?source=pwa-shortcut",
        icons: [{ src: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
