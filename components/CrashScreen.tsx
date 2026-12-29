"use client";

import { useEffect } from "react";
import type { Locale } from "@/content/types";
import { ErrorScreen } from "./ErrorScreen";
import { Logo } from "./Logo";

const KEY = "jj-reloaded-at";

/**
 * After a new version goes online, a page still open asks for files that no longer exist. A reload
 * fixes that, so it happens by itself, once per minute at most to rule out a loop.
 */
function reloadOnce(error: Error) {
  const stale = /ChunkLoadError|Loading (CSS )?chunk|Failed to load chunk|dynamically imported/i;
  if (!stale.test(`${error.name} ${error.message}`)) return;
  try {
    if (Date.now() - Number(sessionStorage.getItem(KEY) ?? 0) < 60_000) return;
    sessionStorage.setItem(KEY, String(Date.now()));
    window.location.reload();
  } catch {
    // Storage blocked: the visitor still has the button.
  }
}

export function CrashScreen({ locale, error }: { locale: Locale; error: Error }) {
  useEffect(() => reloadOnce(error), [error]);
  return (
    <>
      <header className="border-b border-line">
        <div className="wrap flex h-[4.5rem] items-center">
          <a href={locale === "de" ? "/de/" : "/"} aria-label="jerf & jason">
            <Logo className="h-9 w-auto sm:h-11" />
          </a>
        </div>
      </header>
      <ErrorScreen locale={locale} kind="crash" onReload={() => window.location.reload()} />
    </>
  );
}
