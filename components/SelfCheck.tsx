"use client";

import { useId, useRef, useState } from "react";
import type { CheckResult, SelfCheckContent, ServiceId } from "@/content/types";
import { ArrowRight } from "./Icons";

type Answer = 1 | 0.5 | 0;
type Pick = CheckResult & { href: string };
const SERVICES: ServiceId[] = ["odoo", "web", "ki"];

/**
 * Rule-based self-check. Everything stays in this component's state: nothing is stored or sent.
 * "Oui" adds the question's weight to its service, "En partie" half of it; a service is suggested
 * from 1 point. When none reaches 1, the honest answer is "you don't need us yet".
 */
export function SelfCheck({
  check,
  hrefs,
  booking,
}: {
  check: SelfCheckContent;
  hrefs: Record<ServiceId | "none", string>;
  booking: { href: string; live: boolean };
}) {
  const formId = useId();
  const resultRef = useRef<HTMLDivElement>(null);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [result, setResult] = useState<{ picks: Pick[]; notReady: boolean } | null>(null);
  const [missing, setMissing] = useState(false);

  const rows = [...check.questions.map((q) => ({ id: q.id, text: q.text })), check.readiness];
  const options: { label: string; value: Answer }[] = [
    { label: check.answers.yes, value: 1 },
    { label: check.answers.partly, value: 0.5 },
    { label: check.answers.no, value: 0 },
  ];

  const evaluate = (event: React.FormEvent) => {
    event.preventDefault();
    if (rows.some((r) => answers[r.id] === undefined)) {
      setMissing(true);
      setResult(null);
      return;
    }
    setMissing(false);
    const score: Record<ServiceId, number> = { odoo: 0, web: 0, ki: 0 };
    for (const q of check.questions)
      for (const s of SERVICES) score[s] += (q.weights[s] ?? 0) * (answers[q.id] ?? 0);
    const ranked = SERVICES.filter((s) => score[s] >= 1).sort((a, b) => score[b] - score[a]);
    const keys: (ServiceId | "none")[] = ranked.length ? ranked : ["none"];
    setResult({
      picks: keys.map((k) => ({ ...check.results[k], href: hrefs[k] })),
      notReady: answers[check.readiness.id] === 0,
    });
    requestAnimationFrame(() => resultRef.current?.focus());
  };

  const reset = () => {
    setAnswers({});
    setResult(null);
    setMissing(false);
  };

  const [first, ...others] = result?.picks ?? [];

  return (
    <div>
      <form id={formId} onSubmit={evaluate} onReset={reset} noValidate>
        <ol className="border-b border-line">
          {rows.map((row, index) => (
            <li key={row.id} className="border-t border-line py-6">
              <fieldset>
                <legend className="flex gap-4 text-lead">
                  <span className="w-5 flex-none font-semibold text-orange-text tabular-nums">
                    {index + 1}
                  </span>
                  <span>{row.text}</span>
                </legend>
                <div className="mt-4 flex flex-wrap gap-2 pl-9">
                  {options.map((o) => (
                    <label key={o.label} className="choice">
                      <input
                        type="radio"
                        name={row.id}
                        value={o.value}
                        checked={answers[row.id] === o.value}
                        onChange={() => setAnswers((p) => ({ ...p, [row.id]: o.value }))}
                      />
                      <span>{o.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button type="submit" className="btn">
            {check.submit}
            <ArrowRight />
          </button>
          <button type="reset" className="link min-h-11 font-medium text-soft">
            {check.restart}
          </button>
          <p className="text-small text-muted md:ml-auto">{check.privacy}</p>
        </div>
      </form>

      <div aria-live="polite">
        {missing ? <p className="mt-6 font-medium">{check.unanswered}</p> : null}
        {first ? (
          <div
            ref={resultRef}
            tabIndex={-1}
            className="on-night mt-10 rounded-[14px] p-[clamp(1.5rem,3vw,2.5rem)] outline-none"
          >
            <p className="eyebrow">{check.resultHeading}</p>
            <p className="mt-4 text-h3 font-semibold">{first.title}</p>
            <p className="mt-3 max-w-[38rem] text-night-muted">{first.body}</p>
            {others.length ? (
              <p className="mt-4 text-small text-night-muted">
                {check.alsoLabel}{" "}
                {others.map((p, i) => (
                  <span key={p.title}>
                    {i > 0 ? ", " : ""}
                    <a href={p.href} className="link text-cream">
                      {p.link.label}
                    </a>
                  </span>
                ))}
              </p>
            ) : null}
            {result?.notReady ? (
              <p className="mt-5 border-l-2 border-orange pl-4 text-small text-cream">
                {check.readiness.note}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <a
                href={booking.href}
                className="btn"
                {...(booking.live ? { target: "_blank", rel: "noopener" } : {})}
              >
                {check.booking}
              </a>
              <a href={first.href} className="link-arrow text-cream">
                {first.link.label}
                <ArrowRight />
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
