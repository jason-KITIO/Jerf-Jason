import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";
import { booking } from "@/lib/site";

/** The one main action: book the free 30-minute call. */
export function BookingButton({
  locale,
  short = false,
  className = "btn",
}: {
  locale: Locale;
  short?: boolean;
  className?: string;
}) {
  const dict = getDict(locale);
  const b = booking(locale);
  return (
    <a
      href={b.href}
      className={className}
      {...(b.live ? { target: "_blank", rel: "noopener" } : {})}
    >
      {className.includes("btn") && !short ? <span className="dot" aria-hidden="true" /> : null}
      {short ? dict.labels.bookCallShort : dict.labels.bookCall}
      {b.live ? <span className="sr-only"> {dict.a11y.newTab}</span> : null}
    </a>
  );
}
