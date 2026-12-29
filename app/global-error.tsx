"use client";

import { CrashScreen } from "@/components/CrashScreen";
import "./globals.css";

/** Last resort, when even the layout fails. Replaces the English screen built into Next.js. */
export default function GlobalError({ error }: { error: Error }) {
  const de = typeof window !== "undefined" && window.location.pathname.startsWith("/de/");
  return (
    <html lang={de ? "de" : "fr"}>
      <body>
        <title>jerf &amp; jason</title>
        <CrashScreen locale={de ? "de" : "fr"} error={error} />
      </body>
    </html>
  );
}
