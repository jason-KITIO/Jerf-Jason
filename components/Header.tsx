import Link from "next/link";
import type { Locale, PageKey } from "@/content/types";
import { getDict, href, LOCALES, linkHref } from "@/lib/i18n";
import { BookingButton } from "./BookingButton";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

/** Header with four links and the call button. `current` sets aria-current without client JS. */
// No filter or backdrop-filter on <header>: it would trap the full-screen menu (position: fixed) inside the bar.
export function Header({ locale, current }: { locale: Locale; current?: PageKey }) {
  const dict = getDict(locale);
  const links = dict.nav.links.map((l) => ({
    label: l.label,
    href: linkHref(locale, l),
    key: l.page,
  }));
  const other = LOCALES.find((l) => l !== locale) ?? locale;
  const lang = {
    code: other,
    href: href(other, current ?? "home"),
    label: other === "de" ? "Deutsch" : "Français",
  };
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-2.5 lg:gap-6">
        <Link
          href={href(locale, "home")}
          prefetch={false}
          aria-label={dict.a11y.home}
          className="relative z-50 mr-auto -ml-1 rounded-md p-1 lg:mr-0"
        >
          <Logo className="h-9 w-auto sm:h-11" />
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
        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={lang.href}
            hrefLang={lang.code}
            lang={lang.code}
            className="link text-[0.9375rem] text-soft hover:text-ink"
          >
            {lang.label}
          </a>
          <BookingButton locale={locale} short className="btn min-h-10 text-sm" />
        </div>
        <BookingButton
          locale={locale}
          short
          label={dict.labels.bookCallTiny}
          className="btn !px-4 lg:hidden"
        />
        <MobileMenu
          links={links}
          current={current}
          lang={lang}
          openLabel={dict.a11y.menuOpen}
          closeLabel={dict.a11y.menuClose}
          navLabel={dict.a11y.nav}
          cta={<BookingButton locale={locale} className="btn w-full" />}
        />
      </div>
    </header>
  );
}
