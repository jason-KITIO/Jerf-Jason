import type { MetadataRoute } from "next";
import { GUIDES } from "@/content/guides";
import { ROUTES } from "@/lib/i18n";
import { NO_INDEX } from "@/lib/meta";
import { SITE_URL } from "@/lib/site";
import type { PageKey } from "@/content/types";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const keys = (Object.keys(ROUTES.fr) as PageKey[]).filter((k) => !NO_INDEX.includes(k));
  const pages = keys.flatMap((k) =>
    (["fr", "de"] as const).map((l) => ({
      url: `${SITE_URL}${ROUTES[l][k]}`,
      alternates: {
        languages: {
          fr: `${SITE_URL}${ROUTES.fr[k]}`,
          de: `${SITE_URL}${ROUTES.de[k]}`,
          "x-default": `${SITE_URL}${ROUTES.fr[k]}`,
        },
      },
      priority: k === "home" ? 1 : k === "odoo" ? 0.9 : 0.6,
    })),
  );
  return [...pages, ...GUIDES.map((g) => ({ url: `${SITE_URL}${g.path}`, priority: 0.8 }))];
}
