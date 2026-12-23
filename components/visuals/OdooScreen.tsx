import type { VisualLabels } from "@/content/types";

/** A sales screen in the style of Odoo, with sample data. No Odoo logo. */
export function OdooScreen({ v }: { v: VisualLabels }) {
  const rows = [
    {
      id: "CMD-0412",
      who: v.customers[0],
      src: v.whatsapp,
      wa: true,
      st: v.statuses.deliver,
      hot: true,
    },
    {
      id: "CMD-0411",
      who: v.customers[1],
      src: v.shop,
      wa: false,
      st: v.statuses.paid,
      hot: false,
    },
    {
      id: "CMD-0410",
      who: v.customers[2],
      src: v.whatsapp,
      wa: true,
      st: v.statuses.invoiced,
      hot: false,
    },
    {
      id: "CMD-0409",
      who: v.customers[1],
      src: v.shop,
      wa: false,
      st: v.statuses.paid,
      hot: false,
    },
  ];
  return (
    <figure className="relative" aria-label={v.sample}>
      <div
        className="ui-card ui-lift grid overflow-hidden md:grid-cols-[13rem_1fr]"
        aria-hidden="true"
      >
        <aside className="hidden border-r border-line bg-cream/60 p-4 text-[0.8125rem] md:block">
          <p className="mb-5 flex items-center gap-2.5 font-semibold">
            <span className="grid size-6 place-items-center rounded-md bg-line text-[0.6875rem] text-muted">
              Q
            </span>
            <span className="truncate">{v.company}</span>
          </p>
          {v.menu.map((m, i) => (
            <p
              key={m}
              className={`mb-0.5 flex items-center gap-2.5 rounded-md px-2 py-1.5 ${i === 0 ? "bg-white font-medium text-ink shadow-[0_0_0_1px_var(--color-line)]" : "text-muted"}`}
            >
              <span className="size-3 rounded-[3px] border-[1.5px] border-current opacity-70" />
              {m}
            </p>
          ))}
          <p className="mt-5 mb-2 px-2 text-[0.6875rem] tracking-[0.06em] text-muted uppercase">
            {v.shortcuts}
          </p>
          {v.shortcutItems.map((m) => (
            <p key={m} className="mb-0.5 flex items-center gap-2.5 px-2 py-1.5 text-muted">
              <span className="size-3 rounded-[3px] border-[1.5px] border-current opacity-70" />
              {m}
            </p>
          ))}
        </aside>
        <div className="min-w-0 p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="text-[0.8125rem] text-muted">
              {v.breadcrumb[0]} › <b className="font-semibold text-ink">{v.breadcrumb[1]}</b>
            </p>
            <figcaption className="ui-tag">{v.sample}</figcaption>
          </div>
          <div className="mb-5 grid grid-cols-2 gap-2.5 xl:grid-cols-4">
            <div className="kpi">
              <span>{v.salesToday}</span>
              <b>842 000 {v.money}</b>
            </div>
            <div className="kpi">
              <span>{v.orders}</span>
              <b>17</b>
            </div>
            <div className="kpi">
              <span>{v.toDeliver}</span>
              <b>5</b>
            </div>
            <div className="kpi alert">
              <span>{v.lowStock}</span>
              <b>2</b>
            </div>
          </div>
          <table className="ui-table">
            <thead>
              <tr>
                <th>{v.order}</th>
                <th>{v.customer}</th>
                <th className="hidden sm:table-cell">{v.source}</th>
                <th>{v.status}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td className="max-w-[9rem] truncate sm:max-w-none">{r.who}</td>
                  <td className="hidden sm:table-cell">
                    <span className={`chip ${r.wa ? "chip-wa" : ""}`}>{r.src}</span>
                  </td>
                  <td>
                    <span className={`chip ${r.hot ? "chip-low" : ""}`}>{r.st}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </figure>
  );
}
