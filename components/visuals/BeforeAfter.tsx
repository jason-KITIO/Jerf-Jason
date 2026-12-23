import type { VisualLabels } from "@/content/types";

/** Hero illustration: a messy spreadsheet and a WhatsApp message, then the same stock in Odoo. Sample data. */
export function BeforeAfter({ v }: { v: VisualLabels }) {
  const [cement, steel, sheet, paint] = v.products;
  return (
    <figure className="relative pt-7" aria-label={v.sample}>
      <figcaption className="ui-tag absolute top-0 right-0">{v.sample}</figcaption>
      <div
        className="w-[88%] rounded-[14px] border border-line bg-cream p-4 sm:w-[78%]"
        aria-hidden="true"
      >
        <p className="ui-label mb-3">
          <span>{v.before}</span>
          <span className="truncate tracking-normal normal-case">{v.fileName}</span>
        </p>
        <div className="sheet">
          <div className="h">{v.article}</div>
          <div className="h">{v.stock}</div>
          <div className="h">{v.sold}</div>
          <div>{cement}</div>
          <div className="warn">12 ?</div>
          <div>48</div>
          <div>{steel}</div>
          <div>340</div>
          <div className="x">#REF!</div>
          <div>{sheet}</div>
          <div>58</div>
          <div>—</div>
          <div>{paint}</div>
          <div className="warn">4</div>
          <div>9</div>
        </div>
        <p className="mt-3 max-w-[60%]">
          <span className="bubble">
            {v.chat} <small className="ml-1 text-muted">{v.chatTime}</small>
          </span>
        </p>
      </div>
      <div className="relative z-10 mt-4 ml-auto w-[94%] sm:-mt-5 sm:w-[84%]" aria-hidden="true">
        <span className="absolute top-1/2 -left-5 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink shadow-[0_0_0_6px_#fff]">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M3 9h12M10 4l5 5-5 5"
              stroke="#F26B21"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <div className="ui-card ui-lift py-5 pr-5 pl-9 sm:pl-10">
          <p className="ui-label mb-3.5 text-ink">
            <span>{v.after}</span>
            <span className="text-orange-text">{v.alerts}</span>
          </p>
          <div className="mb-3.5 grid grid-cols-3 gap-2.5">
            <div className="kpi">
              <span>{v.salesToday}</span>
              <b>842 000 {v.money}</b>
            </div>
            <div className="kpi">
              <span>{v.orders}</span>
              <b>17</b>
            </div>
            <div className="kpi alert">
              <span>{v.lowStock}</span>
              <b>{v.lowStockValue}</b>
            </div>
          </div>
          <table className="ui-table">
            <thead>
              <tr>
                <th>{v.article}</th>
                <th>{v.source}</th>
                <th>{v.inStock}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{cement}</td>
                <td>
                  <span className="chip chip-wa">{v.whatsapp}</span>
                </td>
                <td>
                  <span className="chip chip-low">12 {v.bags}</span>
                </td>
              </tr>
              <tr>
                <td>{steel}</td>
                <td>
                  <span className="chip">{v.shop}</span>
                </td>
                <td>340</td>
              </tr>
              <tr>
                <td>{paint}</td>
                <td>
                  <span className="chip chip-wa">{v.whatsapp}</span>
                </td>
                <td>
                  <span className="chip chip-low">4 {v.buckets}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </figure>
  );
}
