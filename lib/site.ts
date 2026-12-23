import type { Dict, Locale } from "@/content/types";
import { getDict, href } from "./i18n";

/** [Domain]: set NEXT_PUBLIC_SITE_URL in Cloudflare Pages, e.g. https://jerf-jason.com */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://jerf-jason.example").replace(
  /\/$/,
  "",
);

/** True while a value is still a [placeholder]. */
export const isPlaceholder = (value: string) => /\[[^\]]+\]/.test(value);

/** Booking links open the external calendar once it exists; until then they lead to the contact page. */
export function booking(locale: Locale) {
  const url = getDict(locale).contact.bookingUrl;
  const live = !isPlaceholder(url);
  return { live, href: live ? url : href(locale, "contact", "rendez-vous") };
}

/** E-mail and WhatsApp become links only once they are real. */
export function channels(dict: Dict) {
  const email = dict.contact.email;
  const phone = dict.contact.whatsapp;
  return {
    email: !isPlaceholder(email) && email.includes("@") ? email : null,
    whatsapp: !isPlaceholder(phone) ? phone.replace(/[^\d]/g, "") : null,
  };
}
