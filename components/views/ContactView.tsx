import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";
import { booking, channels } from "@/lib/site";
import { Page, Steps, TickList } from "../Blocks";
import { BookingButton } from "../BookingButton";
import { Head, Heading } from "../Heading";
import { Rich } from "../Rich";

export function ContactView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const c = d.contactPage;
  const tag = d.a11y.confirmTag;
  const b = booking(locale);
  const { email, whatsapp } = channels(d);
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
          <div className="ui-card p-7 sm:p-10 lg:col-span-7">
            <p className="eyebrow">{c.booking.eyebrow}</p>
            <Heading text={c.booking.title} className="mt-5 text-h2 font-[620]" />
            <p className="mt-5 text-soft">{c.booking.body}</p>
            {b.live ? (
              <div className="mt-8">
                <BookingButton locale={locale} />
              </div>
            ) : (
              <p className="mt-8 border-l-2 border-orange pl-4 text-soft">
                {c.booking.pending} <Rich text={d.contact.bookingUrl} />
              </p>
            )}
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="eyebrow">{c.channels.eyebrow}</p>
            <Heading text={c.channels.title} className="mt-5 text-h3 font-semibold" />
            <dl className="mt-6 space-y-5">
              <div className="border-t border-line pt-4">
                <dt className="text-small text-muted">{c.channels.emailLabel}</dt>
                <dd className="mt-1 font-semibold">
                  {email ? (
                    <a href={`mailto:${email}`} className="link">
                      {email}
                    </a>
                  ) : (
                    <Rich text={d.contact.email} />
                  )}
                </dd>
              </div>
              <div className="border-t border-line pt-4">
                <dt className="text-small text-muted">{c.channels.whatsappLabel}</dt>
                <dd className="mt-1 font-semibold">
                  {whatsapp ? (
                    <a href={`https://wa.me/${whatsapp}`} className="link">
                      {d.contact.whatsapp}
                    </a>
                  ) : (
                    <Rich text={d.contact.whatsapp} />
                  )}
                </dd>
              </div>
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
