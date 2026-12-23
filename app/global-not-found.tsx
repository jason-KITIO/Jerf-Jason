import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { fr } from "@/content/fr";
import { de } from "@/content/de";
import { interTight } from "@/lib/root-layout";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "404 · jerf & jason",
  robots: { index: false },
};

/** One 404 for both languages: French first, German below. */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={interTight.variable}>
      <body>
        <main className="wrap flex min-h-svh flex-col justify-center py-20">
          <Logo className="h-11 w-auto self-start" />
          <h1 className="mt-14 text-display font-[650]">{fr.labels.notFoundTitle}</h1>
          <p className="mt-5 max-w-[34rem] text-lead text-soft">{fr.labels.notFoundBody}</p>
          <Link href="/" className="btn mt-8 self-start">
            {fr.labels.backHome}
          </Link>
          <div lang="de" className="mt-16 border-t border-line pt-8">
            <p className="text-h3 font-semibold">{de.labels.notFoundTitle}</p>
            <Link href="/de/" className="link-arrow mt-2">
              {de.labels.backHome} →
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
