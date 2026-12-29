// Error pages: 404 in both languages, a crash, and a page left open while a new version goes online.
// Usage: node scripts/error-test.mjs [url]
import { existsSync } from "node:fs";
import puppeteer from "puppeteer-core";
const url = process.argv[2] ?? "http://localhost:4173";
const executablePath = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find(existsSync);
const shots = process.env.SHOTS;
const bad = [];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const OLD = /couldn.t load/i;
const b = await puppeteer.launch({ executablePath, headless: true, protocolTimeout: 20000 });
const h1 = (p) =>
  p.$$eval("h1", (e) =>
    e
      .filter((x) => x.offsetHeight)
      .map((x) => x.textContent)
      .join("|"),
  );
const tab = async (width = 1280) => {
  const p = await (await b.createBrowserContext()).newPage();
  await p.setViewport({ width, height: 800 });
  return p;
};
const expect = async (name, p, re) => {
  const t = await h1(p);
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const old = OLD.test(await p.evaluate(() => document.body.innerText));
  const ok = re.test(t) && over <= 0 && !old;
  console.log(ok ? "ok  " : "BAD ", name, "·", t, over > 0 ? `overflow ${over}` : "");
  if (!ok) bad.push(name);
  if (shots) await p.screenshot({ path: `${shots}/err-${name.replace(/\W+/g, "-")}.png` });
};
const notFound = async (path, re, width) => {
  const p = await tab(width);
  const r = await p.goto(url + path, { waitUntil: "load" });
  if (r.status() !== 404) bad.push(`${path} answers ${r.status()}`);
  await wait(400);
  const links = await p.$$eval("main li a", (a) =>
    a.filter((x) => x.offsetHeight).map((x) => x.href),
  );
  const codes = await Promise.all(links.map(async (l) => (await fetch(l)).status));
  if (links.length !== 5 || codes.some((c) => c !== 200)) bad.push(`${path} links ${codes}`);
  await expect(`404 ${path} ${width}`, p, re);
};
/** Follows a link while some of its files are missing. `times`: failures before they come back. */
const stale = async (path, link, name, times, re) => {
  const p = await tab();
  await p.setRequestInterception(true);
  let armed = false;
  let failed = 0;
  p.on("request", (q) => {
    if (armed && /_next\/static\/.*\.js/.test(q.url()) && failed < times) {
      failed++;
      return q.respond({ status: 404, body: "" });
    }
    return q.continue();
  });
  await p.goto(url + path, { waitUntil: "load" });
  await wait(300);
  armed = true;
  await p.$eval(link, (a) => a.click());
  await wait(3500);
  console.log("    missing files:", failed);
  await expect(name, p, re);
};
/** A browser translation tool that rewrites the page under React, then a click. */
const crash = async (path, name, re) => {
  const p = await tab(360);
  await p.goto(url + path, { waitUntil: "load" });
  await wait(300);
  await p.evaluate(() => {
    document.querySelectorAll(".stage *").forEach((e) => {
      Object.defineProperty(e, "removeChild", {
        value: () => {
          throw new Error("test crash");
        },
      });
      Object.defineProperty(e, "insertBefore", {
        value: () => {
          throw new Error("test crash");
        },
      });
      Object.defineProperty(e, "appendChild", {
        value: () => {
          throw new Error("test crash");
        },
      });
    });
    document.querySelector(".stage button").click();
  });
  await wait(800);
  await expect(name, p, re);
};
try {
  await Promise.all([
    notFound("/nexiste-pas/", /rupture de stock/, 1280),
    notFound("/nexiste-pas/", /rupture de stock/, 320),
    notFound("/de/gibt-es-nicht/", /nicht auf Lager/, 1280),
    notFound("/de/gibt-es-nicht/", /nicht auf Lager/, 320),
    crash("/", "crash fr", /tombée du rayon/),
    crash("/de/", "crash de", /aus dem Regal/),
    stale("/", 'header nav a[href="/contact/"], a[href="/odoo/"]', "new version online", 1, /Odoo/),
  ]);
} finally {
  await b.close();
}
console.log(bad.length ? `errors: ${bad.join(", ")}` : "error pages: OK");
process.exit(bad.length ? 1 : 0);
