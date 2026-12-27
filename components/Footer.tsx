import Link from "next/link";
import { GUIDES } from "@/content/guides";
import type { Heading as HeadingText, Locale, PageKey } from "@/content/types";
import { getDict, href, LOCALES } from "@/lib/i18n";
import { PEOPLE, waLink } from "@/lib/contact";
import { BookingButton } from "./BookingButton";
import { Heading } from "./Heading";
import { Logo } from "./Logo";
import { Mark } from "./visuals/Shape";

/** Closing call to action, site map, contact, trademark note and the FR/DE switch. */
export function Footer({
  locale,
  page,
  cta,
}: {
  locale: Locale;
  page: PageKey;
  cta?: { title: HeadingText; body: string };
}) {
  const dict = getDict(locale);
  const f = dict.footer;
  const col = (title: string, keys: PageKey[], guides: typeof GUIDES = []) => (
    <div>
      <p className="text-small text-night-muted">{title}</p>
      <ul className="mt-4 space-y-1">
        {keys.map((k) => (
          <li key={k}>
            <Link
              href={href(locale, k)}
              prefetch={false}
              className="link inline-flex min-h-9 items-center text-cream"
            >
              {pageLabel(dict, k)}
            </Link>
          </li>
        ))}
        {guides.map((g) => (
          <li key={g.path}>
            <Link
              href={g.path}
              prefetch={false}
              className="link inline-flex min-h-9 items-center text-cream"
            >
              {g.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer>
      <section className="cta">
        <Mark dot="#F4F0E8" className="cta-mark" />
        <div className="wrap relative py-[clamp(4.5rem,3rem+6vw,8.5rem)]">
          <div className="max-w-[44rem] lg:max-w-[46rem]">
            <Heading text={cta?.title ?? f.ctaTitle} className="text-display font-[650]" />
            <p className="mt-6 max-w-[34rem] text-lead">{cta?.body ?? f.ctaBody}</p>
            <div className="mt-9">
              <BookingButton locale={locale} className="btn w-full sm:w-auto" />
            </div>
          </div>
        </div>
      </section>
      <div className="on-night">
        <div className="wrap grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light className="h-11 w-auto" />
            <p className="mt-5 max-w-[22rem] text-small text-night-muted">{dict.brand.tagline}</p>
            <p className="mt-2 text-small text-night-muted">{dict.contact.places}</p>
          </div>
          <nav
            aria-label={dict.a11y.footerNav}
            className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8"
          >
            {col(f.services, ["odoo", "web", "ki"], locale === "fr" ? GUIDES : [])}
            {col(f.company, ["about", "contact"])}
            {col(f.legal, ["legal", "privacy"])}
          </nav>
        </div>
        <div className="wrap flex flex-col gap-6 border-t border-night-line py-8 text-small text-night-muted lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2">
            <p>
              © {new Date().getFullYear()} {f.copyright}
            </p>
            <ul className="flex flex-wrap gap-x-8">
              {PEOPLE.map((p) => (
                <li key={p.name} className="flex flex-wrap items-center gap-x-3">
                  <span>{p.name}</span>
                  <a
                    href={waLink(p.whatsapp)}
                    aria-label={`WhatsApp ${p.name}`}
                    className="link inline-flex min-h-11 items-center text-cream"
                  >
                    WhatsApp
                  </a>
                  {p.email ? (
                    <a
                      href={`mailto:${p.email}`}
                      className="link inline-flex min-h-11 items-center text-cream"
                    >
                      {p.email}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
            <p className="max-w-[44rem]">{dict.brand.odooNote}</p>
          </div>
          <div className="flex items-center gap-3" role="group" aria-label={f.languageLabel}>
            {LOCALES.map((l) => (
              <a
                key={l}
                href={href(l, page)}
                hrefLang={l}
                lang={l}
                aria-current={l === locale ? "true" : undefined}
                className="grid min-h-11 min-w-11 place-items-center rounded-full border border-night-line px-3 font-semibold text-cream uppercase transition-colors hover:border-cream aria-[current=true]:border-cream aria-[current=true]:bg-cream aria-[current=true]:text-ink"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function pageLabel(dict: ReturnType<typeof getDict>, key: PageKey): string {
  const nav = dict.nav.links.find((l) => l.page === key);
  if (nav) return nav.label;
  if (key === "contact") return dict.contactPage.hero.eyebrow;
  if (key === "legal") return dict.legal.title;
  if (key === "privacy") return dict.privacy.title;
  return dict.siteName;
}
