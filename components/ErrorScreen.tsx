import { ERRORS } from "@/content/errors";
import type { Locale } from "@/content/types";
import { Heading } from "./Heading";
import { ArrowRight } from "./Icons";
import { Mark } from "./visuals/Shape";

/**
 * The missing page as an item out of stock, the other pages as items on the shelf. One look for
 * "not found" and "crashed". Plain <a> links on purpose: they load the next page from scratch,
 * which also works when the running page is broken.
 */
export function ErrorScreen({
  locale,
  kind,
  onReload,
}: {
  locale: Locale;
  kind: "notFound" | "crash";
  onReload?: () => void;
}) {
  const t = ERRORS[locale];
  const m = t[kind];
  return (
    <main lang={locale} className="frame">
      <div className="wrap grid items-center gap-12 py-14 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-12 lg:gap-14 lg:py-16">
        <div className="lg:col-span-5">
          {kind === "notFound" ? <p className="eyebrow mb-5">404</p> : null}
          <Heading as="h1" text={m.title} className="text-h2 font-[650] xl:text-[3.5rem]" />
          <p className="mt-6 max-w-[30rem] text-lead text-soft">{m.body}</p>
          {onReload ? (
            <button type="button" onClick={onReload} className="btn mt-9 cursor-pointer">
              {t.reload}
            </button>
          ) : (
            <a href={locale === "de" ? "/de/" : "/"} className="btn mt-9">
              {t.home}
            </a>
          )}
        </div>
        <div className="stage p-3 sm:p-8 lg:col-span-7">
          <Mark j="#D9540F" dot="#F88A4B" className="stage-mark" />
          <div className="ui-card ui-lift overflow-hidden">
            <div
              className="flex justify-between gap-4 px-5 py-3 text-tiny text-muted sm:px-6"
              aria-hidden="true"
            >
              <span>{t.page}</span>
              <span>{t.state}</span>
            </div>
            <div
              className="flex items-center justify-between gap-4 border-t border-line bg-[#fff6f0] px-5 py-4 sm:px-6"
              aria-hidden="true"
            >
              <span className="font-semibold line-through decoration-orange decoration-2">
                {m.item}
              </span>
              <span className="chip chip-low whitespace-nowrap">{m.status}</span>
            </div>
            <ul>
              {t.links.map((l) => (
                <li key={l.href} className="border-t border-line">
                  <a
                    href={l.href}
                    className="group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-cream sm:px-6"
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold">{l.name}</span>
                      <span className="block text-small text-muted">{l.note}</span>
                    </span>
                    <span className="flex flex-none items-center gap-3">
                      <span className="chip chip-wa max-sm:hidden" aria-hidden="true">
                        {t.available}
                      </span>
                      <ArrowRight className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
