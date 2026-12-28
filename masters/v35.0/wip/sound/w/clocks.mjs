// every line and named moment of the seven films, with its end: node clocks.mjs <tree> [film]
import { readFileSync } from 'node:fs';
const W = JSON.parse(readFileSync(new URL('./ways.json', import.meta.url)));
const src = readFileSync(process.argv[2] + '/src/chapters/e5/e5c4.js', 'utf8'), m = src.match(/const SECS = \{([\s\S]*?)\n\s*\};/), SECS = m ? (0, eval)('({' + m[1] + '})') : {};
for (const f in W) { if (process.argv[3] && process.argv[3] !== f) continue; const T = W[f].T || {}; console.log('== ' + f); for (const [k, t] of Object.entries(T).sort((a, b) => a[1] - b[1])) console.log(String(t.toFixed(2)).padStart(8), k.padEnd(9), SECS[k] ? 'to ' + (t + SECS[k]).toFixed(2) : ''); }
