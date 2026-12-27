"use client";

import { useRef, useState } from "react";
import type { CheckResult, SelfCheckContent, ServiceId } from "@/content/types";
import { ArrowRight } from "./Icons";

type Answer = 1 | 0.5 | 0;
const SERVICES: ServiceId[] = ["odoo", "web", "ki"];

/**
 * Rule-based self-check, one question at a time. Nothing is stored or sent.
 * "Oui" adds the question's weight to its service, "En partie" half of it; a service counts from 1 point.
 *  - nobody has time for the project: "not now", whatever the needs are
 *  - nothing counts: "you don't need us yet"
 *  - Odoo below 3 points out of 4: the cautious Odoo text, not "exactly your case"
 *  - web or local AI at half weight: the text plus a cautious note
 */
function assess(check: SelfCheckContent, answers: Answer[]) {
  const score: Record<ServiceId, number> = { odoo: 0, web: 0, ki: 0 };
  check.questions.forEach((q, i) => {
    for (const s of SERVICES) score[s] += (q.weights[s] ?? 0) * (answers[i] ?? 0);
  });
  const ranked = SERVICES.filter((s) => score[s] >= 1).sort((a, b) => score[b] - score[a]);
  const time = answers[check.questions.length] ?? 0;
  const [top, ...others] = ranked;
  if (!top) return { main: check.results.none, key: "none" as const, others: [], notes: [] };
  if (time === 0) return { main: check.results.later, key: top, others: ranked, notes: [] };
  const main: CheckResult =
    top === "odoo" && score.odoo < 3 ? check.results.odooLight : check.results[top];
  const notes = [
    ...(top !== "odoo" && score[top] < 2 ? [check.partialNote] : []),
    ...(time < 1 ? [check.readiness.note] : []),
  ];
  return { main, key: top, others, notes };
}

export function SelfCheck({
  check,
  hrefs,
  booking,
}: {
  check: SelfCheckContent;
  hrefs: Record<ServiceId | "none", string>;
  booking: { href: string; live: boolean };
}) {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const headRef = useRef<HTMLParagraphElement>(null);
  const rows = [...check.questions.map((q) => q.text), check.readiness.text];
  const step = answers.length;
  const done = step >= rows.length;
  const options: { label: string; value: Answer }[] = [
    { label: check.answers.yes, value: 1 },
    { label: check.answers.partly, value: 0.5 },
    { label: check.answers.no, value: 0 },
  ];
  const go = (next: Answer[]) => {
    setAnswers(next);
    requestAnimationFrame(() => headRef.current?.focus({ preventScroll: true }));
  };
  const r = done ? assess(check, answers) : null;
  const wait = r && (r.main === check.results.none || r.main === check.results.later);

  return (
    <div
      className={`flex min-h-[27rem] flex-col rounded-[20px] p-6 sm:min-h-[25rem] sm:p-10 ${done ? "on-night" : "bg-cream"}`}
    >
      <div className="flex gap-1.5" aria-hidden="true">
        {rows.map((q, i) => (
          <span
            key={q}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i < step ? "bg-orange" : "bg-[#dcd8cf]"}`}
          />
        ))}
      </div>

      {r ? (
        <div key="result" className="swap mt-8 flex flex-1 flex-col">
          <p className="text-small text-muted">{check.resultHeading}</p>
          <p ref={headRef} tabIndex={-1} className="mt-3 text-h2 font-[620] outline-none">
            {r.main.title}
          </p>
          <p className="mt-4 max-w-[38rem] text-lead text-soft">{r.main.body}</p>
          {r.notes.map((n) => (
            <p key={n} className="mt-4 max-w-[38rem] border-l-2 border-orange pl-4 text-small">
              {n}
            </p>
          ))}
          {r.others.length ? (
            <p className="mt-5 text-small text-muted">
              {wait ? check.laterLabel : check.alsoLabel}{" "}
              {r.others.map((s, i) => (
                <span key={s}>
                  {i > 0 ? ", " : ""}
                  <a
                    href={hrefs[s]}
                    className="font-medium text-cream underline underline-offset-4"
                  >
                    {check.results[s].link.label}
                  </a>
                </span>
              ))}
            </p>
          ) : null}
          <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-3 pt-8">
            {wait ? null : (
              <a
                href={booking.href}
                className="btn"
                {...(booking.live ? { target: "_blank", rel: "noopener" } : {})}
              >
                {check.booking}
              </a>
            )}
            <a href={wait ? hrefs.none : hrefs[r.key]} className="link-arrow">
              {r.main.link.label}
              <ArrowRight />
            </a>
            <button type="button" onClick={() => go([])} className="link min-h-11 text-small">
              {check.restart}
            </button>
          </div>
        </div>
      ) : (
        <div key={step} className="swap mt-8 flex flex-1 flex-col">
          <p className="text-small font-semibold text-orange-text tabular-nums">
            {step + 1} / {rows.length}
          </p>
          <p
            ref={headRef}
            id="check-question"
            tabIndex={-1}
            className="mt-3 max-w-[40rem] text-[clamp(1.375rem,1.1rem+1.1vw,2rem)] leading-[1.2] font-[620] tracking-[-0.02em] outline-none"
          >
            {rows[step]}
          </p>
          <div
            role="group"
            aria-labelledby="check-question"
            className="mt-auto grid gap-2.5 pt-8 sm:grid-cols-3"
          >
            {options.map((o) => (
              <button
                key={o.label}
                type="button"
                onClick={() => go([...answers, o.value])}
                className="btn-ghost min-h-14 text-lead"
              >
                {o.label}
              </button>
            ))}
          </div>
          <div className="mt-5 flex min-h-11 flex-wrap items-center justify-between gap-x-8 text-small text-muted">
            <span>{check.privacy}</span>
            {step ? (
              <button
                type="button"
                onClick={() => go(answers.slice(0, -1))}
                className="link min-h-11 font-medium text-ink"
              >
                {check.back}
              </button>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
