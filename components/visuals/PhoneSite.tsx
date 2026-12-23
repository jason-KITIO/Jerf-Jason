import type { VisualLabels } from "@/content/types";

/** A sample shop website on a phone: name, address line, hours and the three actions. */
export function PhoneSite({ v }: { v: VisualLabels }) {
  const s = v.site;
  return (
    <figure className="relative mx-auto w-full max-w-[22rem]" aria-label={v.sample}>
      <figcaption className="ui-tag mb-3 text-right">{v.sample}</figcaption>
      <div className="ui-lift rounded-[2.25rem] border border-line bg-ink p-2.5" aria-hidden="true">
        <div className="overflow-hidden rounded-[1.75rem] bg-paper">
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
            <span className="text-[0.8125rem] font-semibold">{s.title}</span>
            <span className="flex flex-col gap-1">
              <span className="block h-[1.5px] w-4 bg-ink" />
              <span className="block h-[1.5px] w-4 bg-ink" />
            </span>
          </div>
          <div className="px-5 pt-7 pb-6">
            <p className="text-[0.6875rem] text-muted">{s.hours}</p>
            <p className="mt-2 text-[1.5rem] leading-[1.1] font-[650] tracking-[-0.03em]">
              {s.line}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              <span className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#1e6b3a] text-[0.8125rem] font-semibold text-white">
                {s.whatsapp}
              </span>
              <div className="grid grid-cols-2 gap-2">
                <span className="flex h-11 items-center justify-center rounded-lg border border-line text-[0.8125rem] font-semibold">
                  {s.call}
                </span>
                <span className="flex h-11 items-center justify-center rounded-lg border border-line text-[0.8125rem] font-semibold">
                  {s.map}
                </span>
              </div>
            </div>
          </div>
          <ul className="border-t border-line bg-cream px-5 py-3">
            {v.products.map((p) => (
              <li
                key={p}
                className="flex items-center justify-between border-b border-line py-2.5 text-[0.75rem] last:border-b-0"
              >
                <span className="font-medium">{p}</span>
                <span className="chip chip-wa">{v.inStock}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </figure>
  );
}
