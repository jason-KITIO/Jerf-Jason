import type { Faq } from "@/content/types";
import { Rich } from "./Rich";

/** Native disclosure list: works without JavaScript and with the keyboard. */
export function FaqList({ items, confirmTag }: { items: Faq[]; confirmTag: string }) {
  return (
    <div className="border-b border-line">
      {items.map((item) => (
        <details key={item.question} className="faq group border-t border-line">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 text-h3 font-semibold transition-colors hover:text-orange-text">
            <span>{item.question}</span>
            <span className="faq-mark" aria-hidden="true" />
          </summary>
          <p className="max-w-[44rem] pb-7 text-soft">
            <Rich text={item.answer} confirmTag={confirmTag} />
          </p>
        </details>
      ))}
    </div>
  );
}
