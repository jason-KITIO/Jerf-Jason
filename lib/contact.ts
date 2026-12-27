/**
 * How to reach each founder, shared by both languages.
 * E-mails come from the build settings (Vercel > Settings > Environment Variables);
 * while one is missing, the site simply leaves it out.
 */
export const PEOPLE = [
  { name: "Jason", email: process.env.NEXT_PUBLIC_JASON_EMAIL, whatsapp: "+237 656 125 711" },
  { name: "Jerf", email: process.env.NEXT_PUBLIC_JERF_EMAIL, whatsapp: "+49 163 9837353" },
];

export const EMAILS = PEOPLE.flatMap((p) => (p.email ? [p.email] : []));
export const PHONES = PEOPLE.map((p) => p.whatsapp).join(" / ");
/** For the legal texts: e-mails when set, phone numbers otherwise. */
export const REACH = EMAILS.length ? EMAILS.join(" / ") : `WhatsApp ${PHONES}`;

/** wa.me wants the number with digits only. */
export const waLink = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;
