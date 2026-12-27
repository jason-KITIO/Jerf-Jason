// Builds favicons, app icons, logo files and the Open Graph image from the final logo
// in ../assets/logo/ (Group 6.png redrawn as vector: orange dot + J, no background).
// Run: node scripts/generate-brand-assets.mjs   (Chrome or Edge needed for the OG image)
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const p = (...parts) => join(root, ...parts);
const logoDir = p("..", "assets", "logo");
mkdirSync(p("public/brand"), { recursive: true });

for (const f of ["logo.svg", "logo-light.svg", "mark.svg", "mark-light.svg"])
  copyFileSync(join(logoDir, f), p("public/brand", f));

const markInner = readFileSync(join(logoDir, "mark.svg"), "utf8").replace(
  /^<svg[^>]*>|<\/svg>\s*$/g,
  "",
);
// Mark centred on a square; `bg` null keeps it transparent.
const square = (bg, pad = 0.16) => {
  const size = 35.5 / (1 - 2 * pad);
  const o = (size - 35.5) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">${bg ? `<rect width="${size}" height="${size}" fill="${bg}"/>` : ""}<g transform="translate(${o} ${o + 0.25})">${markInner}</g></svg>`;
};
writeFileSync(p("app/icon.svg"), square(null, 0.04));
const png = (svg, s) => sharp(Buffer.from(svg), { density: 600 }).resize(s, s).png().toBuffer();
writeFileSync(p("app/apple-icon.png"), await png(square("#FFFFFF", 0.2), 180));
writeFileSync(p("public/brand/icon-192.png"), await png(square("#FFFFFF", 0.2), 192));
writeFileSync(p("public/brand/icon-512.png"), await png(square("#FFFFFF", 0.2), 512));

const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => png(square(null, 0.04), s)));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(images[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += images[i].length;
});
writeFileSync(p("app/favicon.ico"), Buffer.concat([header, ...images]));

const browser = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find((b) => b && existsSync(b));
if (browser) {
  const shot = join(tmpdir(), "jj-og.png");
  execFileSync(
    browser,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      `--user-data-dir=${join(tmpdir(), "jj-og-profile")}`,
      "--window-size=1200,630",
      "--virtual-time-budget=3000",
      `--screenshot=${shot}`,
      pathToFileURL(p("scripts/og.html")).href,
    ],
    { stdio: "ignore" },
  );
  const og = await sharp(shot).resize(1200, 630).png({ compressionLevel: 9 }).toBuffer();
  writeFileSync(p("app/opengraph-image.png"), og);
  writeFileSync(p("app/twitter-image.png"), og);
  const alt = "jerf & jason : Odoo pour les PME. Vos ventes et votre stock, au même endroit.";
  writeFileSync(p("app/opengraph-image.alt.txt"), alt);
  writeFileSync(p("app/twitter-image.alt.txt"), alt);
} else console.warn("No Chrome/Edge found: Open Graph image not regenerated.");
console.log("Brand assets written.");
