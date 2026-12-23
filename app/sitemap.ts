import type { MetadataRoute } from "next";
import { ROUTES } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import type { PageKey } from "@/content/types";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const keys = Object.keys(ROUTES.fr) as PageKey[];
  return keys.flatMap((k) =>
    (["fr", "de"] as const).map((l) => ({
      url: `${SITE_URL}${ROUTES[l][k]}`,
      alternates: {
        languages: { fr: `${SITE_URL}${ROUTES.fr[k]}`, de: `${SITE_URL}${ROUTES.de[k]}` },
      },
      priority: k === "home" ? 1 : k === "odoo" ? 0.9 : 0.6,
    })),
  );
}
