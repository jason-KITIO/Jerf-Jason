/**
 * Renders content text and marks every [placeholder] so it cannot go live unnoticed.
 * [confirm] becomes a small tag: the statement still needs the founders' confirmation.
 */
export function Rich({ text, confirmTag }: { text: string; confirmTag?: string }) {
  const parts = text.split(/(\s?\[[^\]]+\])/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) => {
        const match = part.match(/^(\s?)\[([^\]]+)\]$/);
        if (!match) return part;
        const [, space, inner] = match;
        const confirm = inner === "confirm";
        return (
          <span key={index}>
            {space}
            <mark
              className={confirm ? "ph ph-confirm" : "ph"}
              title={confirm ? confirmTag : undefined}
            >{`[${inner}]`}</mark>
          </span>
        );
      })}
    </>
  );
}
