// the shots of every film of the chapter as each screen shows them: node shots.mjs <tree> [phone|desktop]
import { readFileSync } from 'node:fs';
const tree = process.argv[2], only = process.argv[3];
globalThis.window = { __CHAPTERS__: undefined };
(0, eval)(readFileSync(tree + '/src/chapters/e5/e5c4.js', 'utf8'));
const ch = window.__CHAPTERS__.e5c4, { windowsOf, kindOf } = await import(tree + '/src/films/shots.mjs');
const DUR = { intro: 86.72, fence: 65.89, turn: 17.11, endA: 142.39, endB: 108.62, endC: 120.85, endD: 96.27 };
for (const f of Object.keys(DUR)) { const D = ch.filmLife[f]; if (!D || !D.shots) { console.log(f, 'no shots'); continue; }
  for (const scr of only ? [only] : ['phone', 'desktop']) { console.log('\n== ' + f + ' ' + scr);
    for (const [a, b, C] of windowsOf(D.shots, scr === 'phone', DUR[f])) { const k = kindOf(C); console.log(a.toFixed(2).padStart(7), b.toFixed(2).padStart(7), k, JSON.stringify(C[k]) + (C.on ? ' on ' + C.on : ''), '|', C.why); } } }
