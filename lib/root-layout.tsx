import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JsonLd } from "@/components/JsonLd";
import type { Locale } from "@/content/types";
import { getDict } from "./i18n";
import { organization, website } from "./schema";
import { SITE_URL } from "./site";

export const interTight = localFont({
  src: "../app/fonts/inter-tight.woff2",
  variable: "--font-inter-tight",
  weight: "400 700",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
});

export function rootMetadata(locale: Locale): Metadata {
  const d = getDict(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: d.home.meta.title, template: `%s · ${d.siteName}` },
    description: d.home.meta.description,
    applicationName: d.siteName,
    robots: {
      index: true,
      follow: true,
      // Let search engines and their AI answers quote freely and show the large picture.
      googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
    },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

/** <html> and <body> for one language. French and German each have their own root layout. */
export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const d = getDict(locale);
  return (
    <html lang={d.htmlLang} className={interTight.variable}>
      {/* App Router root layout: a plain <head> is correct here; the rule targets the Pages Router. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Hero entrance: set before first paint so it plays once on load. */}
        <script
          dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("m-enter")' }}
        />
      </head>
      <body>
        {children}
        <JsonLd data={organization(d)} />
        <JsonLd data={website(d)} />
      </body>
    </html>
  );
}
