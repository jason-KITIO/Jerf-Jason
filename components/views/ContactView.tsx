import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";
import { PEOPLE, waLink } from "@/lib/contact";
import { booking } from "@/lib/site";
import { Page, Steps, TickList } from "../Blocks";
import { BookingButton } from "../BookingButton";
import { Head, Heading } from "../Heading";

export function ContactView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const c = d.contactPage;
  const tag = d.a11y.confirmTag;
  const b = booking(locale);
  return (
    <Page locale={locale} page="contact">
      <section className="pt-16 pb-20 lg:pt-24 lg:pb-24">
        <div className="wrap">
          <div className="max-w-[52rem]" data-enter>
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <Heading as="h1" text={c.hero.title} className="mt-7 text-display font-[650]" />
            <p className="mt-7 max-w-[40rem] text-lead text-soft">{c.hero.lead}</p>
          </div>
        </div>
      </section>

      <section id="rendez-vous" className="band border-t border-line">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="ui-card p-5 min-[22rem]:p-7 sm:p-10 lg:col-span-7">
            <p className="eyebrow">{c.booking.eyebrow}</p>
            <Heading text={c.booking.title} className="mt-5 text-h2 font-[620]" />
            <p className="mt-5 text-soft">{c.booking.body}</p>
            {b.live ? (
              <div className="mt-8">
                <BookingButton locale={locale} />
              </div>
            ) : (
              <p className="mt-8 border-l-2 border-orange pl-4 text-soft">{c.booking.pending}</p>
            )}
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow">{c.channels.eyebrow}</p>
            <Heading text={c.channels.title} className="mt-5 text-h3 font-semibold" />
            <p className="mt-3 text-soft">{c.channels.intro}</p>
            <dl className="mt-6 space-y-5">
              {PEOPLE.map((p) => (
                <div key={p.name} className="border-t border-line pt-4">
                  <dt className="font-semibold">{p.name}</dt>
                  <dd>
                    <a href={waLink(p.whatsapp)} className="link inline-flex min-h-11 items-center">
                      {c.channels.whatsappLabel} {p.whatsapp}
                    </a>
                  </dd>
                  {p.email ? (
                    <dd>
                      <a
                        href={`mailto:${p.email}`}
                        className="link inline-flex min-h-11 items-center"
                      >
                        {p.email}
                      </a>
                    </dd>
                  ) : null}
                </div>
              ))}
              <div className="border-t border-line pt-4">
                <dd className="text-small text-muted">{d.contact.places}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="band band-cream">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Head head={c.prepare} />
          </div>
          <div className="text-lead lg:col-span-6 lg:col-start-7 lg:pt-12">
            <TickList items={c.prepare.items} confirmTag={tag} />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Head head={c.after} />
          <div className="mt-14">
            <Steps steps={c.after.steps} confirmTag={tag} />
          </div>
        </div>
      </section>
    </Page>
  );
}
