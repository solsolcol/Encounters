/* nodraw.mjs · A HARNESS RUN WITH NOTHING DRAWN (R232, R233, 24 Dec 2026), for one that never looks at a picture: NODE_OPTIONS=--import=<this file> node runtests.mjs walk
   Every page its browser opens has its graphics answered in the page itself (tools/filmcheck/glstub.js, the motion check's own): no shader compiled, no triangle and no texture anywhere, every line of the game's own code run as ever. The harness is not touched and does not know it.
   What it cannot see is what only a drawing shows (a shader that does not compile, a pixel): so only harnesses that ask neither, proved line by line against the drawn run (tools/farm/farm.py, NODRAW). */
import fs from 'node:fs'; import { createRequire } from 'node:module'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
/* (the project is the folder it is run in: on GitHub's machines this file is the farm's own, the project another commit) */
const HERE = path.dirname(fileURLToPath(import.meta.url)), CWD = process.cwd(), STUB = [path.join(CWD, 'tools/filmcheck/glstub.js'), path.join(HERE, '../filmcheck/glstub.js')].filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8'))[0];
let chromium; try { ({ chromium } = createRequire(path.join(CWD, 'testlib.mjs'))('playwright')); } catch { /* (a child that has no browser: runtests.mjs itself, npm) */ }
if (chromium && STUB && !chromium.nodraw) { chromium.nodraw = true; const launch = chromium.launch.bind(chromium);
  chromium.launch = async (o = {}) => { const b = await launch({ ...o, args: ['--no-sandbox', '--disable-gpu', '--disable-gpu-compositing', '--disable-accelerated-2d-canvas', '--disable-software-rasterizer', ...(o.args || []).filter(a => !/^--(use-gl|use-angle|enable-unsafe-swiftshader|enable-gpu|ignore-gpu-blocklist|no-sandbox)/.test(a))] });
    for (const k of ['newContext', 'newPage']) { const f = b[k].bind(b); b[k] = async (...a) => { const x = await f(...a); await x.addInitScript(STUB); return x; }; } return b; }; }
