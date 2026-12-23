import { de } from "@/content/de";
import { fr } from "@/content/fr";
import type { Dict, Locale, PageKey, PageLink } from "@/content/types";

export const LOCALES: Locale[] = ["fr", "de"];
export const DEFAULT_LOCALE: Locale = "fr";

const dicts: Record<Locale, Dict> = { fr, de };
export const getDict = (locale: Locale): Dict => dicts[locale];

/** URL of every page in every language. French lives at the root, German under /de/. */
export const ROUTES: Record<Locale, Record<PageKey, string>> = {
  fr: {
    home: "/",
    odoo: "/odoo/",
    web: "/sites-web/",
    ki: "/ia-locale/",
    about: "/a-propos/",
    contact: "/contact/",
    legal: "/mentions-legales/",
    privacy: "/confidentialite/",
  },
  de: {
    home: "/de/",
    odoo: "/de/odoo/",
    web: "/de/websites/",
    ki: "/de/lokale-ki/",
    about: "/de/ueber-uns/",
    contact: "/de/kontakt/",
    legal: "/de/impressum/",
    privacy: "/de/datenschutz/",
  },
};

export const href = (locale: Locale, page: PageKey, hash?: string) =>
  `${ROUTES[locale][page]}${hash ? `#${hash}` : ""}`;

export const linkHref = (locale: Locale, link: PageLink) => href(locale, link.page, link.hash);

/** hreflang alternates for the Metadata API. */
export const alternates = (locale: Locale, page: PageKey) => ({
  canonical: ROUTES[locale][page],
  languages: {
    fr: ROUTES.fr[page],
    de: ROUTES.de[page],
    "x-default": ROUTES.fr[page],
  },
});
