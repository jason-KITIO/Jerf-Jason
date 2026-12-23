import type { MetadataRoute } from "next";
import { fr } from "@/content/fr";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: fr.siteName,
    short_name: fr.siteName,
    description: fr.brand.description,
    start_url: "/",
    display: "browser",
    background_color: "#FFFFFF",
    theme_color: "#FFFFFF",
    lang: "fr",
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
