/*
 * Shape of every text on the site. content/fr.ts and content/de.ts both implement `Dict`,
 * so TypeScript refuses a build where one language misses a text.
 *
 * Writing rules (see CLAIMS.md): no invented clients, figures, certifications or Odoo
 * partnership. [square brackets] mark a value still to fill in; [confirm] marks a statement
 * the founders still have to confirm. Both are highlighted on the page and block a release.
 */

export type Locale = "fr" | "de";

/** One key per page; the URL of each page in each language lives in lib/i18n.ts. */
export type PageKey = "home" | "odoo" | "web" | "ki" | "about" | "contact" | "legal" | "privacy";

/** A link inside the site, resolved per language. `hash` adds #anchor. */
export type PageLink = { label: string; page: PageKey; hash?: string };

export type Meta = { title: string; description: string };

export type Faq = { question: string; answer: string };

/** A heading in two tones: `strong` in ink, `muted` in grey, read as one sentence. */
export type Heading = { strong: string; muted?: string };

export type Step = { title: string; body: string };

export type Row = { title: string; body: string };

export type SectionHead = { eyebrow: string; title: Heading; intro?: string };

export type ServiceId = "odoo" | "web" | "ki";

export type CheckQuestion = {
  id: string;
  text: string;
  weights: Partial<Record<ServiceId, number>>;
};

export type CheckResult = { title: string; body: string; link: PageLink };

export type SelfCheckContent = SectionHead & {
  privacy: string;
  answers: { yes: string; partly: string; no: string };
  questions: CheckQuestion[];
  readiness: { id: string; text: string; note: string };
  restart: string;
  back: string;
  partialNote: string;
  laterLabel: string;
  resultHeading: string;
  alsoLabel: string;
  booking: string;
  results: Record<ServiceId | "odooLight" | "later" | "none", CheckResult>;
};

/** Labels inside the illustrations. Every illustration says it shows sample data. */
export type VisualLabels = {
  demo: {
    title: string;
    chatTitle: string;
    systemTitle: string;
    turns: { from: string; text: string; action: string; reply: string; result: string }[];
    hint: string;
    again: string;
    done: string;
    unit: string[];
    threshold: string;
    lastOrder: string;
  };
  pains: {
    sheet: string;
    shelf: string;
    group: string;
    unread: string;
    lost: string;
    files: string[];
  };
  views: {
    invoice: string;
    qty: string;
    total: string;
    from: string;
    due: string;
    exportTitle: string;
    exportFiles: string[];
    exportAction: string;
  };
  ask: { file: string; question: string; answer: string; source: string; offline: string };
  localTime: string;
  sample: string;
  before: string;
  after: string;
  fileName: string;
  chat: string;
  chatTime: string;
  alerts: string;
  salesToday: string;
  orders: string;
  toDeliver: string;
  lowStock: string;
  lowStockValue: string;
  article: string;
  stock: string;
  sold: string;
  source: string;
  inStock: string;
  status: string;
  order: string;
  customer: string;
  company: string;
  shop: string;
  whatsapp: string;
  bags: string;
  buckets: string;
  products: [string, string, string, string];
  menu: [string, string, string, string];
  shortcuts: string;
  shortcutItems: [string, string];
  breadcrumb: [string, string];
  statuses: { deliver: string; paid: string; invoiced: string };
  customers: [string, string, string];
  money: string;
  site: {
    title: string;
    line: string;
    call: string;
    whatsapp: string;
    map: string;
    hours: string;
  };
  flow: {
    docs: string;
    docsSub: string;
    server: string;
    serverSub: string;
    team: string;
    teamSub: string;
    cloud: string;
    cloudSub: string;
    title: string;
  };
};

export type ServicePage = {
  meta: Meta;
  serviceType: string;
  hero: SectionHead & { lead: string };
  problem: SectionHead & { rows: Row[] };
  work: SectionHead & { items: Row[] };
  process: SectionHead & { steps: Step[] };
  extra?: SectionHead & { rows: Row[]; note?: string };
  price: SectionHead & { body: string; includes: string[]; note: string };
  notFit: SectionHead & { items: string[] };
  faq: SectionHead & { items: Faq[] };
  cta: { title: Heading; body: string };
};

export type Founder = {
  firstName: string;
  fullName: string;
  place: string;
  role: string;
  focus: string[];
  bio: string[];
  credentials: string[];
  languages: string;
  /** Photo path, e.g. "/team/jason.jpg" (file in public/team/). Empty: the typographic card is shown. */
  photo?: string;
};

export type LegalPage = {
  meta: Meta;
  title: string;
  notice: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
};

export type Dict = {
  locale: Locale;
  htmlLang: string;
  ogLocale: string;
  siteName: string;
  brand: { tagline: string; description: string; odooNote: string };
  contact: {
    bookingUrl: string;
    /** False until the page behind bookingUrl exists: buttons then lead to the contact page. */
    bookingLive: boolean;
    places: string;
  };
  a11y: {
    skip: string;
    nav: string;
    menuOpen: string;
    menuClose: string;
    home: string;
    newTab: string;
    confirmTag: string;
    language: string;
    footerNav: string;
  };
  nav: { links: PageLink[]; cta: string };
  footer: {
    ctaTitle: Heading;
    ctaBody: string;
    services: string;
    company: string;
    legal: string;
    contact: string;
    languageLabel: string;
    copyright: string;
  };
  labels: {
    bookCall: string;
    bookCallShort: string;
    bookCallTiny: string;
    howWeWork: string;
    learnMore: string;
    priceOnQuote: string;
    writeEmail: string;
    writeWhatsapp: string;
    photoSoon: string;
    backHome: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
  visual: VisualLabels;
  home: {
    meta: Meta;
    hero: {
      eyebrowStrong: string;
      eyebrow: string;
      title: Heading;
      lead: string;
      facts: { value: string; label: string }[];
    };
    problem: SectionHead & { rows: { quote: string; body: string }[] };
    process: SectionHead & { steps: Step[] };
    result: SectionHead & { items: Row[] };
    check: SelfCheckContent;
    next: SectionHead & { items: (Row & { link: PageLink })[] };
    team: SectionHead & { body: string; link: PageLink };
    protect: SectionHead & { items: Row[] };
    faq: SectionHead & { items: Faq[] };
  };
  odoo: ServicePage;
  web: ServicePage;
  ki: ServicePage;
  about: {
    meta: Meta;
    hero: SectionHead & { lead: string };
    why: SectionHead & { body: string[] };
    founders: Founder[];
    foundersHead: SectionHead;
    credentialsLabel: string;
    focusLabel: string;
    languagesLabel: string;
    facts: SectionHead & { rows: Row[] };
  };
  contactPage: {
    meta: Meta;
    hero: SectionHead & { lead: string };
    booking: SectionHead & { body: string; pending: string };
    channels: SectionHead & { whatsappLabel: string };
    prepare: SectionHead & { items: string[] };
    after: SectionHead & { steps: Step[] };
  };
  legal: LegalPage;
  privacy: LegalPage;
};
