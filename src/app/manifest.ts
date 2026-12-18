import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HOVEST™ — WEAR YOUR NARRATIVE",
    short_name: "HOVEST",
    description:
      "Architectural streetwear founded in Oran (31000). 340 GSM 100% cotton & ZR Express delivery across 58 wilayas.",
    start_url: "/en",
    display: "standalone",
    background_color: "#F4F2ED",
    theme_color: "#0A5649",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
