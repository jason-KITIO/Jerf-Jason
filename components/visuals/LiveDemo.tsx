"use client";

import { useState } from "react";
import type { VisualLabels } from "@/content/types";
import { ArrowRight, Check } from "../Icons";

/** Sample stock. What each turn does: article index, quantity sold, amount in FCFA. */
const ITEMS = [
  { start: 32, min: 15 },
  { start: 340, min: 100 },
  { start: 58, min: 20 },
  { start: 24, min: 10 },
];
const EFFECT = [
  { item: 0, sold: 20, amount: 104000 },
  { item: 1, sold: 40, amount: 140000 },
  { item: 0, sold: 0, amount: 0 },
];
const SALES = 598000;
const ORDERS = 15;
const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, "\u202f");

/**
 * Hero: a customer writes, the visitor records the order, the stock follows.
 * Three turns; the last one shows stock that is not enough. Sample data, labelled as such.
 */
export function LiveDemo({ v }: { v: VisualLabels }) {
  const d = v.demo;
  const [step, setStep] = useState(0);
  const done = step >= d.turns.length;
  const past = EFFECT.slice(0, step);
  const sales = SALES + past.reduce((s, e) => s + e.amount, 0);
  const orders = ORDERS + past.filter((e) => e.sold).length;
  const rows = ITEMS.map(({ start, min }, i) => {
    const left = start - past.reduce((n, e) => n + (e.item === i ? e.sold : 0), 0);
    return { name: v.products[i], unit: d.unit[i], left, share: left / start, isLow: left < min };
  });
  const low = rows.filter((r) => r.isLow).length;
  const touched = past.at(-1)?.item;
  const last = d.turns[step - 1];
  const next = d.turns[step];
  const outcome = [last ? last.result : d.hint, done ? d.done : ""].join(" ").trim();

  return (
    <div
      role="group"
      aria-label={d.title}
      className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-4"
    >
      {/* Messages */}
      <div className="flex flex-col rounded-[14px] bg-paper">
        <p className="flex items-center justify-between border-b border-line px-5 py-3.5 text-small font-semibold">
          {d.chatTitle}
          <span className="chip chip-wa">{v.whatsapp}</span>
        </p>
        <ul className="hidden border-b border-line px-2 py-2 lg:block" aria-hidden="true">
          {d.turns.map((t, i) => (
            <li
              key={t.text}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[0.8125rem] ${i === step ? "bg-cream" : ""}`}
            >
              <span
                className={`size-2 flex-none rounded-full ${i < step ? "bg-line" : "bg-orange"}`}
              />
              <span className={`flex-none ${i < step ? "text-muted" : "font-semibold"}`}>
                {t.from}
              </span>
              <span className="min-w-0 truncate text-muted">{i < step ? t.reply : t.text}</span>
            </li>
          ))}
        </ul>
        <div className="flex h-[12rem] flex-col justify-end gap-2.5 overflow-hidden px-4 pb-4 lg:h-auto lg:min-h-[12.5rem] lg:flex-1">
          {d.turns.slice(Math.max(0, step - 1), step + 1).map((t, k) => {
            const i = Math.max(0, step - 1) + k;
            return (
              <div key={t.text} className="contents">
                <p className={`msg msg-in ${i < step && !done ? "max-lg:hidden" : ""}`}>
                  <b>{t.from}</b>
                  {t.text}
                </p>
                {i < step ? <p className="msg msg-out">{t.reply}</p> : null}
              </div>
            );
          })}
        </div>
        <div className="border-t border-line p-4">
          <button type="button" className="btn w-full" onClick={() => setStep(done ? 0 : step + 1)}>
            {next ? next.action : d.again}
            {done ? null : <ArrowRight />}
          </button>
          <Outcome className="mt-3 min-h-[4.25rem] lg:hidden" ok={step > 0} text={outcome} />
          <p aria-live="polite" className="sr-only">
            {outcome}
          </p>
        </div>
      </div>

      {/* System */}
      <div className="flex flex-col rounded-[14px] bg-paper p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-small font-semibold">{d.systemTitle}</p>
          <span className="ui-tag">{v.sample}</span>
        </div>
        <div className="grid grid-cols-[1.2fr_1.15fr_0.9fr] gap-2 sm:grid-cols-3 sm:gap-3">
          <Kpi label={v.salesToday} value={`${fmt(sales)} ${v.money}`} />
          <Kpi label={v.orders} value={String(orders)} />
          <Kpi label={v.lowStock} value={String(low)} alert={low > 0} />
        </div>
        <ul className="mt-4 flex-1">
          {rows.map((r, i) => (
            <li
              key={r.name}
              className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-t border-line py-3 sm:grid-cols-[11rem_1fr_7rem]"
            >
              <span className="text-small font-medium">{r.name}</span>
              <span className="gauge order-last col-span-2 sm:order-none sm:col-span-1">
                <i
                  style={{ transform: `scaleX(${r.share})` }}
                  className={r.isLow ? "bg-orange" : "bg-ink"}
                />
              </span>
              <span
                key={r.left}
                className={`text-right text-small font-semibold tabular-nums ${r.isLow ? "text-orange-text" : ""} ${touched === i ? "bump" : ""}`}
              >
                {r.left} {r.unit}
              </span>
            </li>
          ))}
        </ul>
        <Outcome className="mt-2 hidden min-h-[3.25rem] lg:flex" ok={step > 0} text={outcome} />
      </div>
    </div>
  );
}

function Kpi({ label, value, alert = false }: { label: string; value: string; alert?: boolean }) {
  return (
    <div className={`kpi ${alert ? "alert" : ""}`}>
      <span>{label}</span>
      <b key={value} className="bump">
        {value}
      </b>
    </div>
  );
}

/** What just happened. Beside the stock on a computer, right under the button on a phone. */
function Outcome({ text, ok, className }: { text: string; ok: boolean; className: string }) {
  return (
    <p
      aria-hidden="true"
      className={`flex items-center gap-3 rounded-[10px] bg-cream px-4 py-3 text-small ${className}`}
    >
      <span className="flex-none text-orange-text">
        {ok ? <Check /> : <span className="block size-2 rounded-full bg-orange" />}
      </span>
      <span>{text}</span>
    </p>
  );
}
