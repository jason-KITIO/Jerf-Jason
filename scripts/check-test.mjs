// Self-test verdicts, phone behaviour of demo and tabs, language switch. Usage: node scripts/check-test.mjs [url]
import puppeteer from "puppeteer-core";
const url = process.argv[2] ?? "http://localhost:4173";
// One browser per task: a second tab in the same browser is put to sleep and never answers.
const launch = () =>
  puppeteer.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
    protocolTimeout: 15000,
  });
const errors = [];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// answers: y = yes, p = partly, n = no; last one is "someone has time"
const cases = {
  yyyyn: ["Pas maintenant", "Jetzt noch nicht"],
  yynny: ["Odoo vous fera gagner", "Odoo spart"],
  pnnny: ["Odoo peut vous aider", "Odoo kann helfen"],
  ynnnp: ["Odoo peut vous aider", "Odoo kann helfen"],
  nnyny: ["Commencez par un site", "Beginnen Sie mit einer klaren"],
  nnnpy: ["Une IA locale peut", "Eine lokale KI kann"],
  nnnnn: ["Pour l'instant", "Im Moment"],
  nnnny: ["Pour l'instant", "Im Moment"],
};
const run = async (path, i) => {
  const b = await launch();
  const p = await b.newPage();
  p.on("pageerror", (e) => errors.push(`${path}: ${e.message}`));
  await p.setViewport({ width: 360, height: 740 });
  await p.goto(url + path, { waitUntil: "networkidle0" });
  for (const [k, want] of Object.entries(cases)) {
    for (const c of k) {
      await p.evaluate(
        (n) => document.querySelectorAll('#test [role="group"] button')[n].click(),
        "ypn".indexOf(c),
      );
      await wait(40);
    }
    const got = await p.$eval("#test .on-night", (e) => ({
      t: e.innerText,
      book: !!e.querySelector(".btn"),
    }));
    if (!got.t.includes(want[i]))
      errors.push(`${path} ${k}: expected "${want[i]}", got: ${got.t.slice(0, 90)}`);
    if (got.book === /^(Pas|Pour|Jetzt|Im)/.test(want[i]))
      errors.push(`${path} ${k}: wrong booking button`);
    if (["yyyyn", "pnnny"].includes(k) && !i)
      await (await p.$("#test")).screenshot({ path: `shots/test-${k}.png` });
    await p.evaluate(() => [...document.querySelectorAll("#test button")].at(-1).click());
    await wait(40);
  }
  // demo on a phone: after a tap the outcome is on screen, nothing is cut
  await p.$eval(".stage button", (e) => e.scrollIntoView({ block: "center" }));
  for (let s = 1; s <= 3; s++) {
    await p.click(".stage button");
    await wait(450);
    const bad = await p.evaluate(() => {
      const out = [];
      const o = [...document.querySelectorAll('.stage p[aria-hidden="true"]')].find(
        (e) => e.offsetHeight,
      );
      if (o.getBoundingClientRect().bottom > innerHeight) out.push("outcome off screen");
      for (const m of document.querySelectorAll(".stage .msg"))
        if (
          m.offsetHeight &&
          m.getBoundingClientRect().top < m.parentElement.parentElement.getBoundingClientRect().top
        )
          out.push("message cut");
      for (const k of document.querySelectorAll(".stage .kpi span, .stage .kpi b"))
        if (k.scrollWidth > k.clientWidth) out.push("kpi: " + k.textContent);
      return out;
    });
    if (bad.length) errors.push(`${path} demo ${s}: ${bad.join(", ")}`);
    if (s === 1 && !i) await p.screenshot({ path: "shots/demo-phone.png" });
  }
  // tabs: the screen follows the tapped tab
  await p.$eval("#res-tab-0", (e) => e.scrollIntoView({ block: "center" }));
  for (const n of [1, 2, 3, 0]) {
    await p.click(`#res-tab-${n}`);
    await wait(400);
    const m = await p.evaluate((x) => {
      const t = document.getElementById(`res-tab-${x}`).getBoundingClientRect();
      const s = document.getElementById("res-panel").getBoundingClientRect();
      return {
        tab: Math.round(t.top),
        gap: Math.round(s.top - t.bottom),
        seen: Math.round(innerHeight - s.top),
      };
    }, n);
    if (m.tab < 60 || m.gap < 0 || m.gap > 30 || m.seen < 150)
      errors.push(`${path} tab ${n}: ${JSON.stringify(m)}`);
    if (n === 2 && !i) await p.screenshot({ path: "shots/tab-phone.png" });
  }
  await b.close();
};
const lang = async () => {
  const b = await launch();
  const p = await b.newPage();
  for (const [from, to] of [
    ["/odoo/", "/de/odoo/"],
    ["/de/ueber-uns/", "/a-propos/"],
  ])
    for (const w of [360, 1280]) {
      await p.setViewport({ width: w, height: 800 });
      await p.goto(url + from, { waitUntil: "networkidle0" });
      if (w === 360) await p.click("header button[aria-expanded]");
      const sel = w === 360 ? "#mobile-menu a[hreflang]" : "header .lg\\:flex a[hreflang]";
      await Promise.all([p.waitForNavigation(), p.click(sel)]);
      if (new URL(p.url()).pathname !== to) errors.push(`language ${from} ${w}: ${p.url()}`);
    }
  await b.close();
};
await Promise.all([run("/", 0), run("/de/", 1), lang()]);
console.log(errors.length ? errors.join("\n") : "verdicts, demo, tabs, language: OK");
process.exitCode = errors.length ? 1 : 0;
