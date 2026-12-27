// Checks the built pages in out/ for search and sharing. Usage: node scripts/seo-test.mjs
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
const files = readdirSync("out", { recursive: true })
  .map(String)
  .map((f) => f.replaceAll("\\", "/"))
  .filter((f) => f.endsWith("index.html") && !/404|_not-found/.test(f));
const HOST = "www.jerfjason.io";
const bad = [];
const pages = new Map();
const decode = (s) =>
  s.replaceAll("&amp;", "&").replaceAll("&#x27;", "'").replaceAll("&quot;", '"');
for (const f of files) {
  const path = "/" + f.replace("index.html", "");
  const s = readFileSync(join("out", f), "utf8");
  const one = (re) => decode(s.match(re)?.[1] ?? "");
  const pg = {
    title: one(/<title>([^<]*)/),
    desc: one(/name="description" content="([^"]*)/),
    canonical: one(/rel="canonical" href="([^"]*)/),
    image: one(/property="og:image" content="([^"]*)/),
    noindex: /name="robots" content="noindex/.test(s),
    alt: [...s.matchAll(/hrefLang="([^"]*)" href="([^"]*)"/g)].filter((m) =>
      m[2].startsWith("http"),
    ),
    links: [...s.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]),
  };
  pages.set(path, pg);
  const say = (m) => bad.push(`${path}: ${m}`);
  if (!pg.noindex && (pg.title.length < 25 || pg.title.length > 65))
    say(`title ${pg.title.length} chars`);
  if (!pg.noindex && (pg.desc.length < 80 || pg.desc.length > 165))
    say(`description ${pg.desc.length} chars`);
  if ((s.match(/<h1/g) ?? []).length !== 1) say("needs exactly one h1");
  if (!pg.canonical || new URL(pg.canonical).pathname !== path) say(`canonical ${pg.canonical}`);
  if (new URL(pg.canonical || "http://x").host !== HOST) say(`canonical not on ${HOST}`);
  if (!pg.image || !existsSync(join("out", new URL(pg.image).pathname)))
    say(`share image ${pg.image || "missing"}`);
  for (const m of s.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g))
    JSON.parse(m[1]);
  for (const m of s.matchAll(/<img(?![^>]*alt=)[^>]*>/g))
    say(`image without alt ${m[0].slice(0, 60)}`);
}
for (const key of ["title", "desc"]) {
  const seen = new Map();
  for (const [p, g] of pages) {
    if (seen.has(g[key])) bad.push(`${p}: same ${key} as ${seen.get(g[key])}`);
    seen.set(g[key], p);
  }
}
// hreflang must point both ways, internal links must land, sitemap = indexable pages
for (const [p, g] of pages) {
  for (const [, , u] of g.alt)
    if (!pages.get(new URL(u).pathname)?.alt.some((m) => new URL(m[2]).pathname === p))
      bad.push(`${p}: hreflang not returned by ${u}`);
  for (const l of g.links) if (!existsSync(join("out", l))) bad.push(`${p}: dead link ${l}`);
}
const llms = readFileSync("out/llms.txt", "utf8");
if (/\[(confirm|adresse|délai)|undefined/i.test(llms)) bad.push("llms.txt holds a placeholder");
for (const m of llms.matchAll(/\]\((https?:[^)]*)/g))
  if (new URL(m[1]).host !== HOST || !pages.has(new URL(m[1]).pathname))
    bad.push(`llms.txt: bad link ${m[1]}`);
for (const m of readFileSync("out/sitemap.xml", "utf8").matchAll(/https:[^<"]*/g))
  if (new URL(m[0]).host !== HOST) bad.push(`sitemap on another domain: ${m[0]}`);
const map = [...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>([^<]*)/g)].map(
  (m) => new URL(m[1]).pathname,
);
const want = [...pages].filter(([, g]) => !g.noindex).map(([p]) => p);
for (const p of want) if (!map.includes(p)) bad.push(`sitemap misses ${p}`);
for (const p of map) if (!want.includes(p)) bad.push(`sitemap lists ${p}`);
for (const [p, g] of pages)
  console.log(g.noindex ? "-" : "+", p, "|", g.title, `(${g.title.length})`, "|", g.desc.length);
console.log(
  bad.length ? bad.join("\n") : `seo: OK on ${pages.size} pages, ${map.length} in the sitemap`,
);
process.exitCode = bad.length ? 1 : 0;
