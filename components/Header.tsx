import Link from "next/link";
import type { Locale, PageKey } from "@/content/types";
import { getDict, href, linkHref } from "@/lib/i18n";
import { BookingButton } from "./BookingButton";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/** Header with four links and the call button. `current` sets aria-current without client JS. */
export function Header({ locale, current }: { locale: Locale; current?: PageKey }) {
  const dict = getDict(locale);
  const links = dict.nav.links.map((l) => ({
    label: l.label,
    href: linkHref(locale, l),
    key: l.page,
  }));
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href={href(locale, "home")}
          prefetch={false}
          aria-label={dict.a11y.home}
          className="-ml-1 rounded-md p-1"
        >
          <Logo className="h-10 w-auto sm:h-11" />
        </Link>
        <nav aria-label={dict.a11y.nav} className="hidden lg:block">
          <ul className="flex gap-9 text-[0.9375rem]">
            {links.map((l) => (
              <li key={l.key}>
                <Link
                  href={l.href}
                  prefetch={false}
                  aria-current={current === l.key ? "page" : undefined}
                  className="link text-soft hover:text-ink aria-[current=page]:[background-size:100%_1px] aria-[current=page]:text-ink"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden lg:block">
          <BookingButton locale={locale} short className="btn min-h-10 text-sm" />
        </div>
        <MobileMenu
          links={links}
          current={current}
          openLabel={dict.a11y.menuOpen}
          closeLabel={dict.a11y.menuClose}
          navLabel={dict.a11y.nav}
          cta={<BookingButton locale={locale} className="btn w-full" />}
        />
      </div>
    </header>
  );
}
