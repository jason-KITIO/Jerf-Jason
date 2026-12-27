// Clicks through the hero demo and the result tabs in FR and DE. Usage: node scripts/smoke.mjs <url>
import puppeteer from "puppeteer-core";
const url = process.argv[2] ?? "http://localhost:4173";
const errors = [];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// One browser per case, side by side. Lines are kept together per case.
const run = async (path, w) => {
  const out = [];
  const log = (...x) => out.push(x.join(" "));
  const b = await puppeteer.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
    protocolTimeout: 20000,
  });
  const p = await b.newPage();
  p.on("pageerror", (e) => errors.push(`${path} ${w}: ${e.message}`));
  p.on("console", (m) => m.type() === "error" && errors.push(`${path} ${w}: ${m.text()}`));
  await p.setViewport({ width: w, height: 800 });
  await p.goto(url + path, { waitUntil: "networkidle0" });
  const h0 = await p.$eval(".stage", (e) => e.offsetHeight);
  const live = () => p.$eval(".stage [aria-live]", (e) => e.textContent.trim());
  const kpi = () => p.$$eval(".stage .kpi b", (e) => e.map((x) => x.textContent).join(" | "));
  log(path, w, "0:", await kpi(), "·", await live());
  for (let i = 1; i <= 4; i++) {
    await p.click(".stage button");
    await wait(500);
    const clipped = await p.$$eval(".stage .msg", (els) =>
      els.some(
        (e) =>
          e.offsetHeight > 0 &&
          e.getBoundingClientRect().top < e.closest(".flex-col").getBoundingClientRect().top - 1,
      ),
    );
    log(`  ${i}:`, await kpi(), "·", await live(), clipped ? "CLIPPED" : "");
    if (clipped) errors.push(`${path} ${w} step ${i}: message cut`);
    if (i === 2 && path === "/")
      await (await p.$(".stage")).screenshot({ path: `shots/demo-${w}.png` });
  }
  const cut = await p.$$eval(
    ".stage [role=group] > div, #res-panel > div > *",
    (els) => els.filter((e) => e.getBoundingClientRect().right > innerWidth - 8).length,
  );
  if (cut) errors.push(`${path} ${w}: ${cut} panel(s) cut off on the right`);
  const h1 = await p.$eval(".stage", (e) => e.offsetHeight);
  await p.focus("#res-tab-0");
  for (let i = 1; i < 4; i++) {
    await p.keyboard.press("ArrowDown");
    await wait(450);
    if (w === 1280 && path === "/")
      await (await p.$("#res-panel")).screenshot({ path: `shots/tab-${i}.png` });
  }
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  log(
    "  tab:",
    await p.$eval('[role=tab][aria-selected="true"]', (e) => e.id),
    "overflow:",
    over,
    "height shift:",
    h1 - h0,
  );
  await b.close();
  console.log(out.join("\n"));
};
await Promise.all(["/", "/de/"].flatMap((path) => [1280, 360].map((w) => run(path, w))));
console.log("errors:", errors.length ? errors : "none");
process.exitCode = errors.length ? 1 : 0;
