import Link from "next/link";
import { QUINCAILLERIE } from "@/content/guides";
import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";
import { breadcrumb, faqPage, service } from "@/lib/schema";
import { Features, Page, Rows, Steps, TickList } from "../Blocks";
import { BookingButton } from "../BookingButton";
import { FaqList } from "../FaqList";
import { Head, Heading } from "../Heading";
import { ArrowRight } from "../Icons";
import { JsonLd } from "../JsonLd";
import { Rich } from "../Rich";
import { AskDoc } from "../visuals/AskDoc";
import { DataFlow } from "../visuals/DataFlow";
import { OdooScreen } from "../visuals/OdooScreen";
import { PhoneSite } from "../visuals/PhoneSite";
import { Mark } from "../visuals/Shape";

type Key = "odoo" | "web" | "ki";

/** Same order on every service page: hero, problem, what we do, process, extra, price, not-a-fit, FAQ. */
export function ServiceView({ locale, page }: { locale: Locale; page: Key }) {
  const d = getDict(locale);
  const s = d[page];
  const tag = d.a11y.confirmTag;
  const side = page === "web";

  const visual =
    page === "odoo" ? (
      <OdooScreen v={d.visual} />
    ) : page === "web" ? (
      <PhoneSite v={d.visual} />
    ) : (
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_24rem]">
        <div className="ui-card p-5 sm:p-7">
          <DataFlow v={d.visual} />
        </div>
        <AskDoc v={d.visual} />
      </div>
    );

  return (
    <Page locale={locale} page={page} cta={s.cta}>
      {/* Hero */}
      <section className="pt-12 pb-20 lg:pt-16 lg:pb-28">
        <div className={`wrap grid gap-14 ${side ? "items-center lg:grid-cols-12 lg:gap-10" : ""}`}>
          <div className={side ? "lg:col-span-7" : "max-w-[52rem]"} data-enter>
            <p className="eyebrow">{s.hero.eyebrow}</p>
            <Heading as="h1" text={s.hero.title} className="mt-7 text-display font-[650]" />
            <p className="mt-7 max-w-[40rem] text-lead text-soft">{s.hero.lead}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BookingButton locale={locale} />
              <span className="text-small text-muted">
                <b className="font-semibold text-ink">{d.labels.priceOnQuote}</b> · {s.cta.body}
              </span>
            </div>
          </div>
          <div
            className={`stage ${side ? "px-6 pt-8 lg:col-span-5" : "p-3 sm:p-8 lg:p-12"} ${page === "ki" ? "stage-night" : ""}`}
            data-enter="2"
          >
            <Mark
              j={page === "ki" ? "#1C1C1B" : "#D9540F"}
              dot={page === "ki" ? "#F26B21" : "#F88A4B"}
              className="stage-mark"
            />
            {visual}
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="band border-t border-line">
        <div className="wrap">
          <Head head={s.problem} />
          <div className="mt-14">
            <Rows rows={s.problem.rows} confirmTag={tag} />
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="band band-cream">
        <div className="wrap">
          <Head head={s.work} />
          <div className="mt-14">
            <Features items={s.work.items} confirmTag={tag} />
          </div>
          {locale === "fr" && page === "odoo" ? (
            <p className="mt-10">
              <Link href={QUINCAILLERIE.path} prefetch={false} className="link-arrow">
                {QUINCAILLERIE.meta.title}
                <ArrowRight />
              </Link>
            </p>
          ) : null}
        </div>
      </section>

      {/* Process */}
      <section className="band on-night">
        <div className="wrap">
          <Head head={s.process} />
          <div className="mt-14">
            <Steps steps={s.process.steps} confirmTag={tag} />
          </div>
        </div>
      </section>

      {/* Extra: Community vs Enterprise, or the limits of local AI */}
      {s.extra ? (
        <section className="band band-cream">
          <div className="wrap">
            <Head head={s.extra} />
            <div className="mt-14">
              <Rows rows={s.extra.rows} confirmTag={tag} />
            </div>
            {s.extra.note ? <p className="mt-6 text-small text-muted">{s.extra.note}</p> : null}
          </div>
        </section>
      ) : null}

      {/* Price and not-a-fit */}
      <section className="band">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="ui-card p-5 min-[22rem]:p-7 sm:p-10 lg:col-span-7">
            <p className="eyebrow">{s.price.eyebrow}</p>
            <Heading text={s.price.title} className="mt-5 text-h2 font-[620]" />
            <p className="mt-5 text-soft">{s.price.body}</p>
            <div className="mt-8">
              <TickList items={s.price.includes} confirmTag={tag} />
            </div>
            <p className="mt-8 border-t border-line pt-5 text-small text-muted">
              <Rich text={s.price.note} confirmTag={tag} />
            </p>
            <div className="mt-8">
              <BookingButton locale={locale} />
            </div>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-10">
            <p className="eyebrow">{s.notFit.eyebrow}</p>
            <Heading text={s.notFit.title} className="mt-5 text-h3 font-semibold" />
            <div className="mt-6 text-soft">
              <TickList items={s.notFit.items} confirmTag={tag} negative />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band band-cream">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Head head={s.faq} />
          </div>
          <div className="lg:col-span-8">
            <FaqList items={s.faq.items} confirmTag={tag} />
          </div>
        </div>
      </section>

      <JsonLd data={service(locale, s, page)} />
      <JsonLd data={faqPage(s.faq.items)} />
      <JsonLd data={breadcrumb(locale, page)} />
    </Page>
  );
}
