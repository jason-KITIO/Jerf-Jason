// Next 16 static export writes segment data as out/<route>/__next.<segment>/__PAGE__.txt,
// but the client router requests out/<route>/__next.<segment>.__PAGE__.txt. Static hosts then
// answer 404 on every prefetch. This copies each nested file to the flat name the router asks for.
import { copyFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "out");
let copied = 0;

function flatten(dir, prefix) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const flat = `${prefix}.${name}`;
    if (statSync(path).isDirectory()) flatten(path, flat);
    else if (!existsSync(flat)) {
      copyFileSync(path, flat);
      copied++;
    }
  }
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(path, path);
    else walk(path);
  }
}

if (existsSync(out)) walk(out);
console.log(`postbuild: ${copied} segment files copied to their flat names`);
