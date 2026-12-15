import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Scamoo — Spot Scams Before You Pay",
    short_name: "Scamoo",
    description:
      "AI-powered scam detection for links, Instagram pages, UPI IDs, screenshots, and local stores.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFBF7",
    theme_color: "#002B70",
    orientation: "portrait",
    share_target: {
      action: "/",
      method: "GET",
      params: {
        title: "title",
        text: "text",
        url: "url",
      },
    },
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
