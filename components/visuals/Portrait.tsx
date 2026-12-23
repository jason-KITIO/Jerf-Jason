/**
 * Founder photo slot. Until the photo arrives it reads as a typographic card:
 * the first name set large on cream, the brand mark, and a quiet "photo to come" line.
 * To add the photo: put it in public/team/<name>.jpg and pass `src`.
 */
export function Portrait({ name, soon, src }: { name: string; soon: string; src?: string }) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        width={800}
        height={1000}
        className="portrait object-cover"
        loading="lazy"
      />
    );
  }
  return (
    <div
      className="portrait flex flex-col justify-between p-6"
      role="img"
      aria-label={`${name} · ${soon}`}
    >
      <svg width="34" height="33" viewBox="0 0 43 42" aria-hidden="true">
        <circle cx="7.3" cy="7.3" r="7.3" fill="#F26B21" />
        <path
          d="M42.5 16.1a25.8 25.8 0 0 1-25.8 25.8H9.5a2 2 0 0 1-2-2v-9.2a2 2 0 0 1 2-2h7.2a12.6 12.6 0 0 0 12.6-12.6V8.9a2 2 0 0 1 2-2h9.2a2 2 0 0 1 2 2Z"
          fill="#0F0F0F"
        />
      </svg>
      <div aria-hidden="true">
        <p className="text-[clamp(3rem,2rem+4vw,4.5rem)] leading-none font-[650] tracking-[-0.045em] text-[#8f8b83]">
          {name.toLowerCase()}
        </p>
        <p className="mt-3 text-tiny text-muted">{soon}</p>
      </div>
    </div>
  );
}
