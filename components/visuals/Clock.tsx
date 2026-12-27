"use client";

import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const t = setInterval(cb, 10000);
  return () => clearInterval(t);
};

/** Local time in a founder's city. Empty in the static HTML, filled in the browser. */
export function Clock({ zone, label }: { zone: string; label: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: zone,
      }),
    () => "",
  );
  return time ? (
    <span className="tabular-nums">
      {time} <span className="sr-only">{label}</span>
    </span>
  ) : null;
}
