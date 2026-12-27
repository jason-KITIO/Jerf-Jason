"use client";

import { useEffect, useRef, useState } from "react";
import type { PageKey } from "@/content/types";

type Props = {
  links: { label: string; href: string; key: PageKey }[];
  current?: PageKey;
  lang: { code: string; href: string; label: string };
  cta: React.ReactNode;
  openLabel: string;
  closeLabel: string;
  navLabel: string;
};

/** Full-screen menu below the lg breakpoint. Escape closes it; focus stays inside while open. */
export function MobileMenu({ links, lang, cta, current, openLabel, closeLabel, navLabel }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = "mobile-menu";
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = [
        buttonRef.current,
        ...panelRef.current.querySelectorAll<HTMLElement>("a"),
      ].filter((el): el is HTMLElement => Boolean(el));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 grid size-11 place-items-center rounded-[10px] border border-line bg-paper"
      >
        <span className="relative block h-2.5 w-[18px]" aria-hidden="true">
          <span
            className={`absolute left-0 h-[1.5px] w-[18px] bg-ink transition-transform duration-200 ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 h-[1.5px] w-[18px] bg-ink transition-transform duration-200 ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"}`}
          />
        </span>
      </button>
      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        className="fixed inset-0 z-40 overflow-y-auto bg-paper"
      >
        <nav aria-label={navLabel} className="wrap flex min-h-full flex-col pt-24 pb-8">
          <ul>
            {links.map((l) => (
              <li key={l.key} className="border-b border-line">
                <a
                  href={l.href}
                  aria-current={current === l.key ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-16 items-center text-[1.75rem] font-[620] tracking-[-0.02em] aria-[current=page]:text-orange-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={lang.href}
            hrefLang={lang.code}
            lang={lang.code}
            className="mt-4 flex min-h-12 w-fit items-center text-lead font-medium text-soft underline underline-offset-4"
          >
            {lang.label}
          </a>
          <div className="mt-auto pt-10">{cta}</div>
        </nav>
      </div>
    </div>
  );
}
