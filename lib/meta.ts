import type { Metadata } from "next";
import type { Locale, PageKey } from "@/content/types";
import { alternates, getDict, ROUTES } from "./i18n";

/** Title, description, canonical and hreflang for one page in one language. */
export function pageMeta(locale: Locale, page: PageKey): Metadata {
  const d = getDict(locale);
  const m =
    page === "home"
      ? d.home.meta
      : page === "about"
        ? d.about.meta
        : page === "contact"
          ? d.contactPage.meta
          : d[page].meta;
  return {
    title: page === "home" ? { absolute: m.title } : m.title,
    description: m.description,
    alternates: alternates(locale, page),
    openGraph: {
      type: "website",
      locale: d.ogLocale,
      siteName: d.siteName,
      title: m.title,
      description: m.description,
      url: ROUTES[locale][page],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description },
  };
}
