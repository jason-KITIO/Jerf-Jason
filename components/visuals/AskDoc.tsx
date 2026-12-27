import type { VisualLabels } from "@/content/types";

/** A question asked to a local AI about one document, with the page it comes from. */
export function AskDoc({ v }: { v: VisualLabels }) {
  const a = v.ask;
  return (
    <div className="ui-card w-full max-w-[25rem] p-5" aria-hidden="true">
      <p className="flex items-center gap-2.5 border-b border-line pb-3.5 text-small font-medium">
        <span className="rounded bg-ink px-1.5 py-0.5 text-[0.625rem] font-bold text-cream">
          PDF
        </span>
        <span className="truncate">{a.file}</span>
        <span className="chip ml-auto flex-none">{a.offline}</span>
      </p>
      <p className="msg msg-out mt-4 ml-auto">{a.question}</p>
      <p className="msg msg-in mt-2.5">
        {a.answer}
        <small className="mt-1.5 block text-orange-text">{a.source}</small>
      </p>
    </div>
  );
}
