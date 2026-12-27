import type { Guide } from "@/content/guides";
import { EMAILS, PEOPLE } from "./contact";
import type { Dict, Faq, Locale, PageKey, ServicePage } from "@/content/types";
import { getDict, ROUTES } from "./i18n";
import { isPlaceholder, SITE_URL } from "./site";

/*
 * JSON-LD. Only facts that are true today: no street address, founding date or staff count.
 * A value still holding a [placeholder] or [confirm] is left out and joins once it is filled in.
 */

const ORG_ID = `${SITE_URL}/#organization`;
const AREAS = [
  { "@type": "Country", name: "Cameroon" },
  { "@type": "Country", name: "Germany" },
];

export function organization(dict: Dict) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: dict.siteName,
    alternateName: ["Jerf & Jason", "jerfjason"],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/icon-512.png`,
    description: dict.brand.description,
    areaServed: AREAS,
    knowsAbout: ["Odoo", "ERP", "Open-source AI", "Web development"],
    slogan: dict.brand.tagline,
    location: dict.about.founders.map((f) => ({ "@type": "Place", name: f.place })),
    founder: dict.about.founders.map((f) => ({
      "@type": "Person",
      name: f.fullName,
      jobTitle: f.role,
      knowsAbout: f.focus,
      workLocation: { "@type": "Place", name: f.place },
      url: `${SITE_URL}${ROUTES[dict.locale].about}`,
    })),
    ...(EMAILS.length ? { email: EMAILS } : {}),
    contactPoint: PEOPLE.map((p) => ({
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: p.whatsapp,
      availableLanguage: ["fr", "de"],
    })),
  };
}

export function service(locale: Locale, page: ServicePage, key: "odoo" | "web" | "ki") {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.meta.title,
    serviceType: page.serviceType,
    description: page.meta.description,
    url: `${SITE_URL}${ROUTES[locale][key]}`,
    provider: { "@id": ORG_ID },
    areaServed: AREAS,
  };
}

export function faqPage(items: Faq[]) {
  const ok = items.filter((i) => !isPlaceholder(i.question) && !isPlaceholder(i.answer));
  if (!ok.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ok.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}

export function website(dict: Dict) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: dict.siteName,
    url: `${SITE_URL}/`,
    inLanguage: ["fr", "de"],
    publisher: { "@id": ORG_ID },
  };
}

export const guideService = (g: Guide) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: g.meta.title,
  serviceType: g.serviceType,
  description: g.meta.description,
  url: `${SITE_URL}${g.path}`,
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "City", name: "Douala" },
});

/** Home > page, or Home > page > guide. */
export function breadcrumb(
  locale: Locale,
  page: Exclude<PageKey, "home">,
  child?: { name: string; path: string },
) {
  const d = getDict(locale);
  const name = d.nav.links.find((l) => l.page === page)?.label ?? page;
  const trail = [
    { name: d.siteName, path: ROUTES[locale].home },
    { name, path: ROUTES[locale][page] },
    ...(child ? [child] : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  };
}
