import Link from "next/link";
import type { Locale } from "@/content/types";
import { getDict, href, linkHref } from "@/lib/i18n";
import { faqPage } from "@/lib/schema";
import { booking } from "@/lib/site";
import { Page, Steps } from "../Blocks";
import { BookingButton } from "../BookingButton";
import { FaqList } from "../FaqList";
import { Head, Heading } from "../Heading";
import { ArrowRight, Check } from "../Icons";
import { JsonLd } from "../JsonLd";
import { Rich } from "../Rich";
import { SelfCheck } from "../SelfCheck";
import { BeforeAfter } from "../visuals/BeforeAfter";
import { OdooScreen } from "../visuals/OdooScreen";
import { Portrait } from "../visuals/Portrait";

export function HomeView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const h = d.home;
  const tag = d.a11y.confirmTag;
  return (
    <Page locale={locale} page="home">
      {/* Hero */}
      <section className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center py-16 lg:py-20">
        <div className="wrap grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div data-enter>
            <p className="eyebrow">
              <span>
                <b className="font-semibold text-ink">{h.hero.eyebrowStrong}</b> · {h.hero.eyebrow}
              </span>
            </p>
            <Heading as="h1" text={h.hero.title} className="mt-7 text-display font-[650]" />
            <p className="mt-7 max-w-[34ch] text-lead text-soft">{h.hero.lead}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <BookingButton locale={locale} />
              <a href="#comment" className="btn-ghost">
                {d.labels.howWeWork}
              </a>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-line pt-6 text-small">
              {h.hero.facts.map((f) => (
                <div key={f.value}>
                  <dt className="font-semibold text-ink">{f.value}</dt>
                  <dd className="text-muted">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-enter="2">
            <BeforeAfter v={d.visual} />
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="band border-t border-line">
        <div className="wrap">
          <Head head={h.problem} />
          <div className="mt-14 border-b border-line">
            {h.problem.rows.map((r) => (
              <div
                key={r.quote}
                className="grid gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-8"
              >
                <p className="text-h3 font-semibold md:col-span-6">{r.quote}</p>
                <p className="text-soft md:col-span-6 md:text-lead">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="comment" className="band band-cream">
        <div className="wrap">
          <Head head={h.process} />
          <div className="mt-14">
            <Steps steps={h.process.steps} confirmTag={tag} />
          </div>
        </div>
      </section>

      {/* Result */}
      <section className="band">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Head head={h.result} />
            <ul className="mt-10 space-y-6">
              {h.result.items.map((it) => (
                <li key={it.title} className="flex gap-4">
                  <span className="mt-1 flex-none text-orange-text">
                    <Check />
                  </span>
                  <div>
                    <h3 className="font-semibold">{it.title}</h3>
                    <p className="mt-1 text-small text-soft">
                      <Rich text={it.body} confirmTag={tag} />
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 lg:pt-24">
            <OdooScreen v={d.visual} />
          </div>
        </div>
      </section>

      {/* Self-check */}
      <section id="test" className="band band-cream">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Head head={h.check} eyebrow />
          </div>
          <div className="lg:col-span-8">
            <SelfCheck
              check={h.check}
              booking={booking(locale)}
              hrefs={{
                odoo: href(locale, "odoo"),
                web: href(locale, "web"),
                ki: href(locale, "ki"),
                none: href(locale, "about"),
              }}
            />
          </div>
        </div>
      </section>

      {/* Next offers */}
      <section className="band">
        <div className="wrap">
          <Head head={h.next} />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:grid-cols-2">
            {h.next.items.map((it) => (
              <Link
                key={it.title}
                href={linkHref(locale, it.link)}
                prefetch={false}
                className="group flex flex-col bg-paper p-8 transition-colors hover:bg-cream sm:p-10"
              >
                <h3 className="text-h3 font-semibold">{it.title}</h3>
                <p className="mt-3 max-w-[32rem] text-soft">{it.body}</p>
                <span className="link-arrow mt-8">
                  {it.link.label}
                  <ArrowRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="band band-cream">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            {d.about.founders.map((f) => (
              <Portrait
                key={f.firstName}
                name={f.firstName}
                soon={d.labels.photoSoon}
                src={f.photo}
              />
            ))}
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Head head={h.team} />
            <p className="mt-6 text-soft">{h.team.body}</p>
            <Link href={linkHref(locale, h.team.link)} prefetch={false} className="link-arrow mt-6">
              {h.team.link.label}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Head head={h.faq} />
          </div>
          <div className="lg:col-span-8">
            <FaqList items={h.faq.items} confirmTag={tag} />
          </div>
        </div>
      </section>
      <JsonLd data={faqPage(h.faq.items)} />
    </Page>
  );
}
