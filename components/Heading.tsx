import type { Heading as HeadingText, SectionHead } from "@/content/types";
import { Rich } from "./Rich";

/** Two-tone heading: the strong sentence in ink, its continuation in grey. */
export function Heading({
  as: Tag = "h2",
  text,
  className = "text-h2 font-[620]",
}: {
  as?: "h1" | "h2" | "h3";
  text: HeadingText;
  className?: string;
}) {
  return (
    <Tag className={className}>
      <Rich text={text.strong} />
      {text.muted ? (
        <>
          {" "}
          <span className="h-muted">
            <Rich text={text.muted} />
          </span>
        </>
      ) : null}
    </Tag>
  );
}

/**
 * Heading and intro of a section. The small orange eyebrow is shown only where it helps
 * (`eyebrow`), not over every section: a label on every block reads as a template.
 */
export function Head({
  head,
  className = "",
  eyebrow = false,
}: {
  head: SectionHead;
  className?: string;
  eyebrow?: boolean;
}) {
  return (
    <div className={`max-w-[46rem] ${className}`}>
      {eyebrow ? <p className="eyebrow mb-5">{head.eyebrow}</p> : null}
      <Heading text={head.title} className="text-h2 font-[620]" />
      {head.intro ? <p className="mt-5 text-lead text-soft">{head.intro}</p> : null}
    </div>
  );
}
