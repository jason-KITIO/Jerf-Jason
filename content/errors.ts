import type { Heading, Locale } from "./types";

/*
 * Texts of the error pages. Kept apart from fr.ts and de.ts: the crash page runs in the browser
 * and must stay tiny, so links are written out here (scripts/error-test.mjs checks them).
 */
export type ErrorText = {
  page: string;
  state: string;
  available: string;
  home: string;
  reload: string;
  notFound: { title: Heading; body: string; item: string; status: string };
  crash: { title: Heading; body: string; item: string; status: string };
  links: { href: string; name: string; note: string }[];
};

export const ERRORS: Record<Locale, ErrorText> = {
  fr: {
    page: "Page",
    state: "Stock",
    available: "Disponible",
    home: "Retour à l'accueil",
    reload: "Recharger la page",
    notFound: {
      title: { strong: "Cette page est en rupture de stock.", muted: "Le reste est disponible." },
      body: "Le lien est ancien ou l'adresse contient une faute de frappe. Voici ce que nous avons en rayon.",
      item: "La page demandée",
      status: "0 · Rupture",
    },
    crash: {
      title: { strong: "Cette page est tombée du rayon.", muted: "Rechargez-la." },
      body: "Elle ne s'est pas affichée. Recharger suffit le plus souvent. Si le problème continue, écrivez-nous.",
      item: "La page demandée",
      status: "Erreur",
    },
    links: [
      { href: "/", name: "Accueil", note: "Ce que nous faisons, en une page" },
      { href: "/odoo/", name: "Odoo : ventes et stock", note: "L'offre, les modules, le déroulé" },
      { href: "/sites-web/", name: "Sites web", note: "Un site clair, rapide sur téléphone" },
      { href: "/ia-locale/", name: "IA locale", note: "Une IA qui reste chez vous" },
      { href: "/contact/", name: "Contact", note: "WhatsApp et appel gratuit de 30 minutes" },
    ],
  },
  de: {
    page: "Seite",
    state: "Bestand",
    available: "Verfügbar",
    home: "Zur Startseite",
    reload: "Seite neu laden",
    notFound: {
      title: { strong: "Diese Seite ist nicht auf Lager.", muted: "Alles andere ist verfügbar." },
      body: "Der Link ist veraltet, oder die Adresse enthält einen Tippfehler. Das haben wir im Regal.",
      item: "Die gesuchte Seite",
      status: "0 · Fehlt",
    },
    crash: {
      title: { strong: "Diese Seite ist aus dem Regal gefallen.", muted: "Bitte neu laden." },
      body: "Sie wurde nicht angezeigt. Neu laden genügt meist. Bleibt das Problem, schreiben Sie uns.",
      item: "Die gesuchte Seite",
      status: "Fehler",
    },
    links: [
      { href: "/de/", name: "Startseite", note: "Was wir tun, auf einer Seite" },
      { href: "/de/odoo/", name: "Odoo: Verkauf und Lager", note: "Angebot, Module und Ablauf" },
      { href: "/de/websites/", name: "Websites", note: "Klar und schnell auf dem Handy" },
      { href: "/de/lokale-ki/", name: "Lokale KI", note: "Eine KI, die bei Ihnen bleibt" },
      { href: "/de/kontakt/", name: "Kontakt", note: "WhatsApp und kostenloses Gespräch" },
    ],
  },
};
