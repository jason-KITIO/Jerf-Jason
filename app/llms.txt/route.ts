import { GUIDES } from "@/content/guides";
import { EMAILS, PEOPLE } from "@/lib/contact";
import { getDict, ROUTES } from "@/lib/i18n";
import { isPlaceholder, SITE_URL } from "@/lib/site";
import type { Locale } from "@/content/types";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants, built from the same copy as the pages so it cannot drift. */
export function GET() {
  const fr = getDict("fr");
  const de = getDict("de");
  const link = (l: Locale, k: "odoo" | "web" | "ki" | "about" | "contact") => {
    const m = k === "contact" ? getDict(l).contactPage.meta : getDict(l)[k].meta;
    return `- [${m.title}](${SITE_URL}${ROUTES[l][k]}): ${m.description}`;
  };
  const keys = ["odoo", "web", "ki", "about", "contact"] as const;
  const faq = [...fr.home.faq.items, ...fr.odoo.faq.items].filter((q) => !isPlaceholder(q.answer));
  const text = `# ${fr.siteName}

> ${fr.brand.description}

## En bref

- Activité : ${fr.brand.tagline}
- Lieux : ${fr.contact.places}
- Langues : français, allemand
- Clients visés : PME de Douala et d'Allemagne
- Prix : sur devis écrit, fixé avant de commencer. Premier appel de 30 minutes gratuit.
- Statut : agence nouvelle, deux cofondateurs, pas encore de références clients publiées.
- Odoo : ${fr.brand.odooNote}

## Fondateurs

${fr.about.founders.map((f) => `- ${f.fullName}, ${f.place}. ${f.role}. Langues : ${f.languages}.`).join("\n")}

## Contact

- Rendez-vous : ${fr.contact.bookingUrl}
${PEOPLE.map((p) => `- WhatsApp ${p.name} : ${p.whatsapp}`).join("\n")}
${EMAILS.map((e) => `- E-mail : ${e}\n`).join("")}
## Pages en français

- [${fr.home.meta.title}](${SITE_URL}/): ${fr.home.meta.description}
${keys.map((k) => link("fr", k)).join("\n")}
${GUIDES.map((g) => `- [${g.meta.title}](${SITE_URL}${g.path}): ${g.meta.description}`).join("\n")}

## Seiten auf Deutsch

- [${de.home.meta.title}](${SITE_URL}/de/): ${de.home.meta.description}
${keys.map((k) => link("de", k)).join("\n")}

## Questions fréquentes

${faq.map((q) => `### ${q.question}\n\n${q.answer}`).join("\n\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
