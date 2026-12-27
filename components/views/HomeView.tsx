import Link from "next/link";
import type { Locale } from "@/content/types";
import { getDict, href, linkHref } from "@/lib/i18n";
import { faqPage } from "@/lib/schema";
import { booking } from "@/lib/site";
import { Features, Page, Steps } from "../Blocks";
import { BookingButton } from "../BookingButton";
import { FaqList } from "../FaqList";
import { Head, Heading } from "../Heading";
import { ArrowRight } from "../Icons";
import { JsonLd } from "../JsonLd";
import { SelfCheck } from "../SelfCheck";
import { AskDoc } from "../visuals/AskDoc";
import { LiveDemo } from "../visuals/LiveDemo";
import { OdooScreen } from "../visuals/OdooScreen";
import { PainCard } from "../visuals/PainCard";
import { PhoneSite } from "../visuals/PhoneSite";
import { Portrait } from "../visuals/Portrait";
import { ResultTabs } from "../visuals/ResultTabs";
import { Mark } from "../visuals/Shape";

export function HomeView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const h = d.home;
  const tag = d.a11y.confirmTag;
  return (
    <Page locale={locale} page="home">
      {/* Hero */}
      <section className="pt-12 pb-20 lg:pb-28">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10" data-enter>
            <div className="lg:col-span-8">
              <p className="eyebrow">
                <span>
                  <b className="font-semibold text-ink">{h.hero.eyebrowStrong}</b> ·{" "}
                  {h.hero.eyebrow}
                </span>
              </p>
              <Heading as="h1" text={h.hero.title} className="mt-5 text-display font-[650]" />
            </div>
            <div className="lg:col-span-4">
              <p className="text-lead text-soft">{h.hero.lead}</p>
              <div className="mt-6 flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:items-center">
                <BookingButton locale={locale} />
                <a
                  href="#comment"
                  className="link-arrow justify-center whitespace-nowrap lg:hidden"
                >
                  {d.labels.howWeWork}
                </a>
              </div>
            </div>
          </div>
          <div className="stage mt-10 p-3 sm:p-8" data-enter="2">
            <Mark j="#D9540F" dot="#F88A4B" className="stage-mark" />
            <LiveDemo v={d.visual} />
          </div>
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 text-small">
            {h.hero.facts.map((f) => (
              <div key={f.value} className="flex flex-wrap gap-x-2">
                <dt className="font-semibold text-ink">{f.value}</dt>
                <dd className="text-muted">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Problem */}
      <section className="band border-t border-line">
        <div className="wrap">
          <Head head={h.problem} />
          <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-3">
            {h.problem.rows.map((r, i) => (
              <div key={r.quote}>
                <div className="flex h-60 items-center rounded-[14px] bg-cream p-6 md:max-lg:p-4">
                  <PainCard v={d.visual} i={i} />
                </div>
                <p className="mt-6 text-h3 font-semibold">{r.quote}</p>
                <p className="mt-3 text-soft">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Result */}
      <section className="band band-cream">
        <div className="wrap">
          <Head head={h.result} />
          <div className="mt-14">
            <ResultTabs
              items={h.result.items}
              v={d.visual}
              label={h.result.eyebrow}
              orders={<OdooScreen v={d.visual} />}
            />
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="comment" className="band on-night">
        <div className="wrap">
          <Head head={h.process} />
          <div className="mt-14">
            <Steps steps={h.process.steps} confirmTag={tag} />
          </div>
          <div className="mt-14 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center">
            <BookingButton locale={locale} />
            <p className="text-small text-muted">
              {h.hero.facts[0]?.value}, {h.hero.facts[0]?.label}
            </p>
          </div>
        </div>
      </section>

      {/* Self-check */}
      <section id="test" className="band">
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
      <section className="band band-cream">
        <div className="wrap">
          <Head head={h.next} />
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {h.next.items.map((it, i) => (
              <Link
                key={it.title}
                href={linkHref(locale, it.link)}
                prefetch={false}
                className={`offer group ${i ? "on-night" : "bg-paper"}`}
              >
                <div className="p-7 sm:p-10">
                  <h3 className="text-h2 font-[620]">{it.title}</h3>
                  <p className="mt-4 max-w-[32rem] text-soft">{it.body}</p>
                  <span className="link-arrow mt-5">
                    {it.link.label}
                    <ArrowRight />
                  </span>
                </div>
                <div className="offer-visual">
                  {i ? <AskDoc v={d.visual} /> : <PhoneSite v={d.visual} />}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="band">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-7">
            {d.about.founders.map((f) => (
              <Portrait
                key={f.firstName}
                name={f.firstName}
                place={f.place}
                timeLabel={d.visual.localTime}
                soon={d.labels.photoSoon}
                src={f.photo}
              />
            ))}
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <Head head={h.team} />
            <p className="mt-6 text-soft">{h.team.body}</p>
            <Link href={linkHref(locale, h.team.link)} prefetch={false} className="link-arrow mt-6">
              {h.team.link.label}
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* What protects a first client */}
      <section className="band band-cream">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Head head={h.protect} />
          </div>
          <div className="lg:col-span-8">
            <Features items={h.protect.items} confirmTag={tag} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band border-t border-line">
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
