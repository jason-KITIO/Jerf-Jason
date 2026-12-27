"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { VisualLabels } from "@/content/types";
import { Check } from "../Icons";

/** Four benefits; the screen beside them shows the one selected. Tabs pattern with arrow keys. */
export function ResultTabs({
  items,
  v,
  label,
  orders,
}: {
  items: { title: string; body: string }[];
  v: VisualLabels;
  label: string;
  orders: React.ReactNode;
}) {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  // On a phone the screen moves under the open tab: keep the tapped tab where the finger is.
  const pick = (i: number) => {
    const el = refs.current[i];
    const before = el?.getBoundingClientRect().top ?? 0;
    flushSync(() => setOn(i));
    if (el) window.scrollBy(0, el.getBoundingClientRect().top - before);
  };
  const move = (e: React.KeyboardEvent) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const n = (on + dir + items.length) % items.length;
    pick(n);
    refs.current[n]?.focus();
  };
  const screens = [
    <StockView key="s" v={v} />,
    orders,
    <InvoiceView key="i" v={v} />,
    <ExportView key="e" v={v} />,
  ];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-12 lg:gap-10">
      <div
        role="tablist"
        aria-label={label}
        aria-orientation="vertical"
        className="contents lg:col-span-4 lg:block"
      >
        {items.map((it, i) => (
          <button
            key={it.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`res-tab-${i}`}
            aria-selected={on === i}
            aria-controls="res-panel"
            tabIndex={on === i ? 0 : -1}
            onClick={() => pick(i)}
            style={{ order: 2 * i }}
            onKeyDown={move}
            className="tab"
          >
            <span className="tab-title">{it.title}</span>
            <span className="tab-body">
              <span>{it.body}</span>
            </span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="res-panel"
        aria-labelledby={`res-tab-${on}`}
        style={{ order: 2 * on + 1 }}
        className="pb-6 lg:col-span-8 lg:pb-0"
      >
        <div key={on} className="swap grid min-h-[27rem] grid-cols-[minmax(0,1fr)]">
          {screens[on]}
        </div>
      </div>
    </div>
  );
}

function Frame({
  v,
  title,
  children,
}: {
  v: VisualLabels;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ui-card ui-lift flex flex-col p-5 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="font-semibold">{title}</p>
        <span className="ui-tag">{v.sample}</span>
      </div>
      {children}
    </div>
  );
}

function StockView({ v }: { v: VisualLabels }) {
  const rows = [
    { q: 12, min: 15, max: 60 },
    { q: 340, min: 100, max: 400 },
    { q: 58, min: 20, max: 80 },
    { q: 4, min: 10, max: 40 },
  ];
  return (
    <Frame v={v} title={v.menu[1]}>
      <ul className="flex flex-1 flex-col justify-between">
        {rows.map(({ q, min, max }, i) => {
          const low = q < min;
          return (
            <li key={v.products[i]} className="border-t border-line py-4">
              <p className="flex items-baseline justify-between gap-4">
                <span className="font-medium">{v.products[i]}</span>
                <span className={`font-semibold tabular-nums ${low ? "text-orange-text" : ""}`}>
                  {q} {v.demo.unit[i]}
                </span>
              </p>
              <span className="gauge mt-3">
                <i
                  style={{ transform: `scaleX(${q / max})` }}
                  className={low ? "bg-orange" : "bg-ink"}
                />
                <em style={{ left: `${(min / max) * 100}%` }} />
              </span>
              <p className="mt-2 text-tiny text-muted">
                {v.demo.threshold} : {min}
              </p>
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

function InvoiceView({ v }: { v: VisualLabels }) {
  const w = v.views;
  const cell = "border-t border-line py-4";
  return (
    <Frame v={v} title={`${w.invoice} FAC-0211`}>
      <p className="flex items-start gap-2 text-small text-muted">
        <span className="mt-0.5 flex-none text-orange-text">
          <Check />
        </span>
        <span>
          {w.from} CMD-0412 · {v.customers[0]}
        </span>
      </p>
      <div className="mt-8 grid flex-1 grid-cols-[1fr_auto_auto] content-start text-small">
        <span className="pb-3 text-muted">{v.article}</span>
        <span className="pb-3 pl-6 text-right text-muted sm:pl-12">{w.qty}</span>
        <span className="pb-3 pl-6 text-right text-muted sm:pl-12">{w.total}</span>
        <span className={cell}>{v.products[0]}</span>
        <span className={`${cell} pl-6 text-right tabular-nums sm:pl-12`}>20</span>
        <span className={`${cell} pl-6 text-right tabular-nums sm:pl-12`}>104 000 {v.money}</span>
        <span className={cell}>{v.products[2]}</span>
        <span className={`${cell} pl-6 text-right tabular-nums sm:pl-12`}>6</span>
        <span className={`${cell} pl-6 text-right tabular-nums sm:pl-12`}>54 000 {v.money}</span>
      </div>
      <p className="mt-6 flex items-end justify-between gap-4 border-t-2 border-ink pt-5">
        <span className="chip chip-low !text-small">{w.due}</span>
        <span className="text-h2 font-[650] tabular-nums">158 000 {v.money}</span>
      </p>
    </Frame>
  );
}

function ExportView({ v }: { v: VisualLabels }) {
  return (
    <Frame v={v} title={v.views.exportTitle}>
      <ul className="flex flex-1 flex-col justify-around">
        {v.views.exportFiles.map((f) => (
          <li key={f} className="flex items-center gap-4 border-t border-line py-5">
            <span className="rounded bg-cream px-2 py-1 text-tiny font-semibold">CSV</span>
            <span className="font-medium">{f}</span>
            <span className="ml-auto text-small text-muted">{v.views.exportAction}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
