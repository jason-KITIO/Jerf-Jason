import type { Locale } from "@/content/types";
import { getDict, href } from "./i18n";

/**
 * Public address, for canonical links, sitemap and share images. Must be the one Vercel serves:
 * jerfjason.io redirects to www. NEXT_PUBLIC_SITE_URL overrides it.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.jerfjason.io").replace(
  /\/$/,
  "",
);

/** True while a value is still a [placeholder]. */
export const isPlaceholder = (value: string) => /\[[^\]]+\]/.test(value);

/** Booking links open the external calendar once it is live; until then they lead to the contact page. */
export function booking(locale: Locale) {
  const { bookingUrl, bookingLive } = getDict(locale).contact;
  return {
    live: bookingLive,
    href: bookingLive ? bookingUrl : href(locale, "contact", "rendez-vous"),
  };
}
