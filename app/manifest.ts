import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.brand.name} — Kuravankonam, Thiruvananthapuram`,
    short_name: "Resilience",
    description:
      "24/7 AC reading room & self-study library in Kuravankonam, Kowdiar, Thiruvananthapuram. 130 private wooden cabins with live BookMyCabin booking.",
    start_url: "/",
    display: "standalone",
    background_color: "#161513",
    theme_color: "#161513",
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
