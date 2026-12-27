import { Clock } from "./Clock";
import { Mark } from "./Shape";

/**
 * Founder photo slot. Until the photo arrives it is a brand card: the mark cropped large,
 * the first name, the city and its local time.
 * To add the photo: put it in public/team/<name>.jpg and set `photo` in the content files.
 */
export function Portrait({
  name,
  place,
  soon,
  timeLabel,
  src,
}: {
  name: string;
  place: string;
  soon: string;
  timeLabel: string;
  src?: string;
}) {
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
  const douala = place.startsWith("Douala");
  return (
    <div
      className={`portrait flex flex-col justify-between p-4 sm:p-6 ${douala ? "bg-orange text-ink" : "bg-ink text-cream"}`}
    >
      <p className="relative flex justify-between gap-2 text-small font-medium">
        <span>{place.split(",")[0]}</span>
        <Clock zone={douala ? "Africa/Douala" : "Europe/Berlin"} label={timeLabel} />
      </p>
      <Mark
        j={douala ? "#0F0F0F" : "#F4F0E8"}
        dot={douala ? "#F4F0E8" : "#F26B21"}
        className="mx-auto w-[62%]"
      />
      <div className="relative">
        <p
          className={`w-fit text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] leading-none font-[650] tracking-[-0.04em] ${douala ? "text-ink" : "text-cream"}`}
        >
          {name.toLowerCase()}
        </p>
        <p className="mt-2 w-fit text-tiny">{soon}</p>
      </div>
    </div>
  );
}
