// Phone navigation: the open menu fills the screen, every link is really clickable, and a booking button is never far.
// Usage: node scripts/menu-test.mjs [url]
import puppeteer from "puppeteer-core";
const url = process.argv[2] ?? "http://localhost:4173";
const b = await puppeteer.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const p = await b.newPage();
const errors = [];
const visible = (els) =>
  els.map((e) => {
    e.scrollIntoView({ block: "nearest" });
    const r = e.getBoundingClientRect();
    const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return { t: e.textContent.trim(), ok: r.height > 0 && !!hit && e.contains(hit) };
  });
for (const path of ["/", "/de/", "/odoo/", "/de/kontakt/"])
  for (const [w, h] of [
    [360, 740],
    [768, 1024],
    [740, 360],
  ]) {
    await p.setViewport({ width: w, height: h });
    await p.goto(url + path, { waitUntil: "networkidle0" });
    await p.evaluate(() => scrollTo(0, 900));
    const bar = await p.$$eval("header .btn", visible);
    if (!bar.some((x) => x.ok)) errors.push(`${path} ${w}: no booking button in the header`);
    await p.click("header button[aria-expanded]");
    await new Promise((r) => setTimeout(r, 400));
    if (w === 360 && path === "/") await p.screenshot({ path: "shots/menu-360.png" });
    const box = await p.$eval("#mobile-menu", (e) => Math.round(e.getBoundingClientRect().height));
    const links = await p.$$eval("#mobile-menu a", visible);
    const bad = links.filter((l) => !l.ok).map((l) => l.t);
    if (box < h * 0.75) errors.push(`${path} ${w}: menu is ${box}px high of ${h}`);
    if (bad.length) errors.push(`${path} ${w}: not reachable: ${bad.join(", ")}`);
    await p.keyboard.press("Escape");
    await new Promise((r) => setTimeout(r, 300));
    const y0 = await p.evaluate(() => scrollY);
    await p.mouse.wheel({ deltaY: 300 });
    await new Promise((r) => setTimeout(r, 300));
    if ((await p.evaluate(() => scrollY)) === y0)
      errors.push(`${path} ${w}: page stuck after closing`);
  }
console.log(errors.length ? errors.join("\n") : "menu: OK on 4 pages x 3 screens");
await b.close();
process.exitCode = errors.length ? 1 : 0;
