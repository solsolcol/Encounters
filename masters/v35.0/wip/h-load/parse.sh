#!/bin/bash
# parse.sh <file ...> : does it parse, as the build reads it
node --input-type=module -e "import { parse } from '/home/user/Encounters/node_modules/acorn/dist/acorn.mjs'; import fs from 'node:fs'; let bad = 0; for (const f of process.argv.slice(1)) { try { parse(fs.readFileSync(f, 'utf8'), { ecmaVersion: 'latest', sourceType: 'module' }); console.log('parses', f); } catch (e) { bad = 1; console.log('DOES NOT PARSE', f, e.message); } } process.exit(bad);" "$@"
