import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";
import { Page, Rows } from "../Blocks";
import { BookingButton } from "../BookingButton";
import { Head, Heading } from "../Heading";
import { Rich } from "../Rich";
import { Portrait } from "../visuals/Portrait";
import { Mark } from "../visuals/Shape";

export function AboutView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const a = d.about;
  const tag = d.a11y.confirmTag;
  return (
    <Page locale={locale} page="about">
      <section className="pt-12 pb-20 lg:pt-16 lg:pb-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7" data-enter>
            <p className="eyebrow">{a.hero.eyebrow}</p>
            <Heading as="h1" text={a.hero.title} className="mt-7 text-display font-[650]" />
            <p className="mt-7 max-w-[40rem] text-lead text-soft">{a.hero.lead}</p>
          </div>
          <div
            className="stage hidden aspect-[5/4] place-items-center lg:col-span-5 lg:grid"
            data-enter="2"
          >
            <Mark dot="#F4F0E8" className="w-[58%]" />
          </div>
        </div>
      </section>

      <section className="band border-t border-line">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Head head={a.why} />
          </div>
          <div className="space-y-5 text-lead text-soft lg:col-span-6 lg:col-start-7 lg:pt-12">
            {a.why.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-cream">
        <div className="wrap">
          <Head head={a.foundersHead} />
          <div className="mt-14 space-y-20">
            {a.founders.map((f) => (
              <article key={f.fullName} className="grid gap-10 lg:grid-cols-12 lg:gap-10">
                <div className="max-w-[22rem] lg:col-span-4">
                  <Portrait
                    name={f.firstName}
                    place={f.place}
                    timeLabel={d.visual.localTime}
                    soon={d.labels.photoSoon}
                    src={f.photo}
                  />
                </div>
                <div className="lg:col-span-7 lg:col-start-6">
                  <p className="text-small text-muted">{f.place}</p>
                  <h3 className="mt-2 text-h2 font-[620]">{f.fullName}</h3>
                  <p className="mt-2 font-semibold text-orange-text">{f.role}</p>
                  <div className="mt-6 space-y-4 text-soft">
                    {f.bio.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <dl className="mt-8 grid gap-6 border-t border-line pt-6 text-small sm:grid-cols-3">
                    <div>
                      <dt className="font-semibold">{a.focusLabel}</dt>
                      <dd className="mt-2 text-soft">{f.focus.join(", ")}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold">{a.credentialsLabel}</dt>
                      <dd className="mt-2 text-soft">
                        <ul className="space-y-1">
                          {f.credentials.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold">{a.languagesLabel}</dt>
                      <dd className="mt-2 text-soft">
                        <Rich text={f.languages} confirmTag={tag} />
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Head head={a.facts} />
          <div className="mt-14">
            <Rows rows={a.facts.rows} confirmTag={tag} />
          </div>
          <div className="mt-12">
            <BookingButton locale={locale} />
          </div>
        </div>
      </section>
    </Page>
  );
}
