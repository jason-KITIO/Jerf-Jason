import { EMAILS } from "./contact";
import type { Dict, Faq, Locale, ServicePage } from "@/content/types";
import { ROUTES } from "./i18n";
import { isPlaceholder, SITE_URL } from "./site";

/*
 * JSON-LD. Only facts that are true today: no address, phone, founding date or staff count.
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
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/icon-512.png`,
    description: dict.brand.description,
    areaServed: AREAS,
    knowsAbout: ["Odoo", "ERP", "Open-source AI", "Web development"],
    founder: dict.about.founders.map((f) => ({ "@type": "Person", name: f.fullName })),
    ...(EMAILS.length ? { email: EMAILS } : {}),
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
