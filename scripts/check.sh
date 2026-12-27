#!/bin/sh
# Types, lint, then the static build. Direct node calls: npx breaks on the "&" of this folder's path on Windows.
N=node_modules
node $N/prettier/bin/prettier.cjs --write components content app/globals.css >/dev/null
(node $N/typescript/bin/tsc --noEmit & node $N/eslint/bin/eslint.js . & wait)
node $N/next/dist/bin/next build | grep -iE "error|fail|Compiled|Generating static pages using" ; node scripts/postbuild.mjs
