import type { Locale } from "@/content/types";
import { getDict } from "@/lib/i18n";
import { Page } from "../Blocks";
import { Rich } from "../Rich";

/** Legal template. The notice stays visible until a professional has reviewed the text. */
export function LegalView({ locale, page }: { locale: Locale; page: "legal" | "privacy" }) {
  const d = getDict(locale);
  const l = d[page];
  return (
    <Page locale={locale} page={page}>
      <article className="wrap pt-16 pb-24 lg:pt-24">
        <div className="max-w-[46rem]">
          <h1 className="text-display font-[650]">{l.title}</h1>
          <p className="mt-6 text-small text-muted">
            <Rich text={l.updated} />
          </p>
          <p
            role="note"
            className="mt-8 rounded-[10px] border border-[#f3c9ae] bg-[#fdf1e9] p-5 text-small text-soft"
          >
            {l.notice}
          </p>
          <div className="mt-14 space-y-12">
            {l.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="text-h3 font-semibold">{s.heading}</h2>
                <div className="mt-4 space-y-2 text-soft">
                  {s.body.map((p) => (
                    <p key={p}>
                      <Rich text={p} />
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>
    </Page>
  );
}
