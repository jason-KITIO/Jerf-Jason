#!/usr/bin/env node
/**
 * Lists every [placeholder] and TODO in content/ (string literals only) and in the built out/
 * folder (visible text only), grouped by file.
 *
 *   npm run check:placeholders            list them, exit 0 (local work goes on)
 *   npm run check:placeholders -- --strict  list them, exit 1 if any remain (used by predeploy)
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const strict = process.argv.includes("--strict");
const PLACEHOLDER = /\[[0-9A-Za-zÄÖÜäöüß][^\]\n"`]*\]/g;
const TODO = /\bTODO\b/g;

function walk(dir, exts) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path, exts);
    return exts.some((ext) => name.endsWith(ext)) ? [path] : [];
  });
}

function hits(text) {
  return [...new Set([...(text.match(PLACEHOLDER) ?? []), ...(text.match(TODO) ?? [])])];
}

/** Content files: only string literals, so code and comments do not count. */
function fromSource(file) {
  const src = readFileSync(file, "utf8");
  const strings = src.match(/"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g) ?? [];
  return hits(strings.join("\n"));
}

/** Built pages: only the text a visitor sees. */
function fromHtml(file) {
  const visible = readFileSync(file, "utf8")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
  return hits(visible);
}

const report = [];
for (const file of walk(join(root, "content"), [".ts"])) report.push([file, fromSource(file)]);
const out = join(root, "out");
if (existsSync(out)) {
  for (const file of walk(out, [".html"])) report.push([file, fromHtml(file)]);
} else {
  console.log(
    "out/ absent : lancez d'abord `npm run build` pour vérifier les pages construites.\n",
  );
}

let total = 0;
for (const [file, found] of report) {
  if (!found.length) continue;
  total += found.length;
  console.log(relative(root, file).replaceAll("\\", "/"));
  for (const item of found) console.log(`  ${item}`);
}

if (total === 0) {
  console.log("Aucun placeholder ni TODO trouvé.");
  process.exit(0);
}
console.log(`\n${total} éléments à compléter (comptés par fichier).`);
if (strict) {
  console.error("Arrêt : tous les placeholders doivent être remplacés avant le déploiement.");
  process.exit(1);
}
