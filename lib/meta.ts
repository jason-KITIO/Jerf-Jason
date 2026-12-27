import type { Metadata } from "next";
import type { Guide } from "@/content/guides";
import type { Dict, Locale, Meta, PageKey } from "@/content/types";
import { alternates, getDict, ROUTES } from "./i18n";

/** Legal pages stay reachable but out of search results. */
export const NO_INDEX: PageKey[] = ["legal", "privacy"];

/** Title, description and the picture shown when the link is shared (WhatsApp, Facebook, LinkedIn). */
function share(d: Dict, m: Meta, url: string): Metadata {
  const images = [
    { url: `/brand/og-${d.locale}.png`, width: 1200, height: 630, alt: d.home.meta.title },
  ];
  return {
    title: m.title.includes(d.siteName) ? { absolute: m.title } : m.title,
    description: m.description,
    openGraph: {
      type: "website",
      locale: d.ogLocale,
      siteName: d.siteName,
      title: m.title,
      description: m.description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images },
  };
}

/** Everything search engines read for one page in one language, canonical and hreflang included. */
export function pageMeta(locale: Locale, page: PageKey): Metadata {
  const d = getDict(locale);
  const m = page === "contact" ? d.contactPage.meta : d[page].meta;
  return {
    ...share(d, m, ROUTES[locale][page]),
    alternates: alternates(locale, page),
    ...(NO_INDEX.includes(page)
      ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } }
      : {}),
  };
}

export const guideMeta = (g: Guide): Metadata => ({
  ...share(getDict("fr"), g.meta, g.path),
  alternates: { canonical: g.path },
});
