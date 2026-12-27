import type { VisualLabels } from "@/content/types";

/** One small scene per everyday problem: wrong count, buried order, three versions of a file. */
export function PainCard({ v, i }: { v: VisualLabels; i: number }) {
  const p = v.pains;
  if (i === 0)
    return (
      <div className="grid w-full grid-cols-2 items-end gap-3" aria-hidden="true">
        {[
          [p.sheet, 12],
          [p.shelf, 4],
        ].map(([label, n], k) => (
          <div key={label}>
            <p
              className={`text-[4.5rem] leading-none font-[650] tracking-[-0.05em] tabular-nums ${k ? "text-orange-text" : "text-quiet line-through decoration-2"}`}
            >
              {n}
            </p>
            <p className="mt-3 text-tiny text-muted">{label}</p>
          </div>
        ))}
      </div>
    );
  if (i === 1)
    return (
      <div className="w-full" aria-hidden="true">
        <p className="mb-3 flex justify-between gap-3 text-tiny text-muted">
          <span className="font-semibold text-ink">{p.group}</span>
          {p.unread}
        </p>
        <span className="mb-1.5 block h-7 w-[62%] rounded-lg bg-line/70" />
        <p className="msg msg-in !max-w-full border border-orange !bg-paper">{p.lost}</p>
        <span className="mt-1.5 block h-7 w-[78%] rounded-lg bg-line/70" />
        <span className="mt-1.5 block h-7 w-[48%] rounded-lg bg-line/70" />
      </div>
    );
  return (
    <ul className="w-full space-y-2" aria-hidden="true">
      {p.files.map((f) => (
        <li
          key={f}
          className="flex items-center gap-3 rounded-lg border border-line bg-paper px-3.5 py-3 text-small font-medium"
        >
          <span className="grid size-6 flex-none place-items-center rounded bg-[#1e6b3a] text-[0.625rem] font-bold text-white">
            X
          </span>
          <span className="truncate">{f}</span>
          <span className="ml-auto text-lead leading-none font-semibold text-orange-text">?</span>
        </li>
      ))}
    </ul>
  );
}
