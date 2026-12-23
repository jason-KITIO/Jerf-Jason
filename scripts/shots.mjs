// Full-page screenshots of every route at 360, 768, 1280 and 1920 px, served from out/.
// Usage: node scripts/shots.mjs [route ...]   (needs Chrome or Edge installed)
import { createServer } from "node:http";
import { readFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import puppeteer from "puppeteer-core";

const OUT = join(process.cwd(), "out");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".txt": "text/plain",
  ".xml": "application/xml",
  ".webmanifest": "application/manifest+json",
};
const server = createServer((req, res) => {
  let path = join(OUT, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (existsSync(path) && statSync(path).isDirectory()) path = join(path, "index.html");
  if (!existsSync(path)) {
    res.writeHead(404);
    return res.end();
  }
  res.writeHead(200, { "content-type": types[extname(path)] ?? "application/octet-stream" });
  res.end(readFileSync(path));
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

const candidates = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
];
const executablePath = candidates.find(existsSync);
const routes = process.argv.slice(2).length
  ? process.argv.slice(2)
  : [
      "/",
      "/odoo/",
      "/sites-web/",
      "/ia-locale/",
      "/a-propos/",
      "/contact/",
      "/mentions-legales/",
      "/de/",
      "/de/odoo/",
      "/de/ueber-uns/",
    ];
const widths = (process.env.WIDTHS ?? "360,768,1280,1920").split(",").map(Number);
mkdirSync("shots", { recursive: true });

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
for (const route of routes) {
  for (const width of widths) {
    await page.setViewport({ width, height: width < 800 ? 800 : 900 });
    await page.goto(`http://127.0.0.1:${port}${route}`, { waitUntil: "networkidle0" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    const name =
      (route === "/" ? "home" : route.replace(/^\/|\/$/g, "").replaceAll("/", "-")) +
      `-${width}.png`;
    await page.screenshot({ path: `shots/${name}`, fullPage: true });
    console.log(`${name}${overflow > 0 ? `  OVERFLOW ${overflow}px` : ""}`);
  }
}
await browser.close();
server.close();
