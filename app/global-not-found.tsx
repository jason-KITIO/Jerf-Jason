import type { Metadata } from "next";
import { ErrorScreen } from "@/components/ErrorScreen";
import { Header } from "@/components/Header";
import { LOCALES } from "@/lib/i18n";
import { interTight } from "@/lib/root-layout";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "404 · jerf & jason",
  robots: { index: false },
};

/**
 * Hosts serve a single 404.html for the whole site, so it holds both languages. The script picks
 * German for addresses under /de/ before the first paint; without JavaScript, French shows.
 */
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={interTight.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: 'if(/^\\/de(\\/|$)/.test(location.pathname))document.documentElement.lang="de"',
          }}
        />
      </head>
      <body>
        {LOCALES.map((l) => (
          <div key={l} className={`only-${l}`}>
            <Header locale={l} />
            <ErrorScreen locale={l} kind="notFound" />
          </div>
        ))}
      </body>
    </html>
  );
}
