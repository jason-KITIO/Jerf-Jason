import type { Heading as HeadingText, Locale, PageKey, Row, Step } from "@/content/types";
import { getDict } from "@/lib/i18n";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Check, Minus } from "./Icons";
import { Rich } from "./Rich";
import { Mark } from "./visuals/Shape";

/** Skip link, header, framed main and footer: the shell of every page. */
export function Page({
  locale,
  page,
  children,
  cta,
}: {
  locale: Locale;
  page: PageKey;
  children: React.ReactNode;
  cta?: { title: HeadingText; body: string };
}) {
  const dict = getDict(locale);
  return (
    <>
      <a href="#contenu" className="skip">
        {dict.a11y.skip}
      </a>
      <Header locale={locale} current={page} />
      <main id="contenu" tabIndex={-1} className="frame outline-none">
        {children}
      </main>
      <Footer locale={locale} page={page} cta={cta} />
    </>
  );
}

/** Editorial rows: title on the left, text on the right, a hairline between rows. */
export function Rows({ rows, confirmTag }: { rows: Row[]; confirmTag: string }) {
  return (
    <div className="border-b border-line">
      {rows.map((r) => (
        <div
          key={r.title}
          className="grid gap-3 border-t border-line py-7 md:grid-cols-12 md:gap-8 md:py-9"
        >
          <h3 className="text-h3 font-semibold md:col-span-5">
            <Rich text={r.title} confirmTag={confirmTag} />
          </h3>
          <p className="text-soft md:col-span-7 md:text-lead">
            <Rich text={r.body} confirmTag={confirmTag} />
          </p>
        </div>
      ))}
    </div>
  );
}

/** Numbered steps on a line, like a timeline. Stacks on small screens. */
export function Steps({ steps, confirmTag }: { steps: Step[]; confirmTag: string }) {
  const cols = steps.length >= 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
  return (
    <ol className={`grid gap-x-8 gap-y-10 sm:grid-cols-2 ${cols}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="step">
          <span className="text-small font-semibold text-orange-text tabular-nums">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-lead font-semibold">{s.title}</h3>
          <p className="mt-2 text-small text-soft">
            <Rich text={s.body} confirmTag={confirmTag} />
          </p>
        </li>
      ))}
    </ol>
  );
}

/** Short items with a tick, or a minus for "not for you". */
export function TickList({
  items,
  confirmTag,
  negative = false,
}: {
  items: string[];
  confirmTag: string;
  negative?: boolean;
}) {
  return (
    <ul className="space-y-3.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <span className={`mt-1 flex-none ${negative ? "text-muted" : "text-orange-text"}`}>
            {negative ? <Minus /> : <Check />}
          </span>
          <span>
            <Rich text={t} confirmTag={confirmTag} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Feature cells in one ruled grid. When the last row is short, the brand shape closes it. */
export function Features({ items, confirmTag }: { items: Row[]; confirmTag: string }) {
  const cols = items.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  const short = items.length === 5;
  return (
    <div
      className={`grid gap-px overflow-hidden rounded-[14px] border border-line bg-line ${cols}`}
    >
      {items.map((it) => (
        <div key={it.title} className="bg-paper p-7 sm:p-8 lg:min-h-52">
          <h3 className="text-h3 font-semibold">{it.title}</h3>
          <p className="mt-3 text-soft">
            <Rich text={it.body} confirmTag={confirmTag} />
          </p>
        </div>
      ))}
      {short ? (
        <div className="relative hidden min-h-52 overflow-hidden bg-orange sm:block">
          <Mark dot="#F4F0E8" className="absolute top-8 left-8 w-[70%]" />
        </div>
      ) : null}
    </div>
  );
}
