import type { Locale } from "@/content/types";
import { getDict, href } from "./i18n";

/**
 * Public address, for canonical links, sitemap and share images. On Vercel it follows the project's
 * production domain (jerfjason.io once connected, after a redeploy). NEXT_PUBLIC_SITE_URL overrides it.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "jerf-jason.vercel.app";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://${vercelHost}`).replace(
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
