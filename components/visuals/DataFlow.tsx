import type { VisualLabels } from "@/content/types";

/** Where the data goes with a local AI: documents → server on site → team. The online AI stays crossed out. */
export function DataFlow({ v }: { v: VisualLabels }) {
  const f = v.flow;
  const box = "rounded-xl border border-line bg-paper px-4 py-4";
  return (
    <figure className="border-t-2 border-ink pt-6" aria-labelledby="flow-title">
      <p id="flow-title" className="ui-label">
        {f.title}
      </p>
      <div className="mt-6 grid items-center gap-3 md:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
        <div className={box}>
          <p className="font-semibold">{f.docs}</p>
          <p className="mt-1 text-small text-muted">{f.docsSub}</p>
        </div>
        <Arrow />
        <div className="rounded-xl bg-ink px-4 py-5 text-cream">
          <p className="flex items-center gap-2 font-semibold">
            <span className="size-2 rounded-full bg-orange" aria-hidden="true" />
            {f.server}
          </p>
          <p className="mt-1 text-small text-night-muted">{f.serverSub}</p>
        </div>
        <Arrow />
        <div className={box}>
          <p className="font-semibold">{f.team}</p>
          <p className="mt-1 text-small text-muted">{f.teamSub}</p>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-4 rounded-xl border border-dashed border-[#d6d2c9] px-4 py-3.5">
        <svg
          width="40"
          height="28"
          viewBox="0 0 40 28"
          fill="none"
          aria-hidden="true"
          className="flex-none"
        >
          <path
            d="M11 24h19a7 7 0 0 0 .6-14A10 10 0 0 0 11.3 8.2 7.9 7.9 0 0 0 11 24Z"
            stroke="#8a8a84"
            strokeWidth="1.6"
          />
          <path d="M6 3l28 22" stroke="#b4470e" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <p className="text-small">
          <span className="font-semibold text-muted line-through decoration-orange-text">
            {f.cloud}
          </span>
          <span className="text-muted"> · {f.cloudSub}</span>
        </p>
      </div>
    </figure>
  );
}

function Arrow() {
  return (
    <svg
      className="mx-auto rotate-90 text-orange md:rotate-0"
      width="28"
      height="16"
      viewBox="0 0 28 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 8h24M19 2l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
