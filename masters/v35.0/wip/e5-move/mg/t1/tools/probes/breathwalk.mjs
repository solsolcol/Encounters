/* breathwalk.mjs · EVERY BREATH OF THE FINALE IN EVERY VARIANT OF ITS FILMS (R198, 24 Dec 2026), by the chapter's own clocks, no browser, a second: is one over a line or a thought, before its film
   or past its end (a film's end takes its sounds away in 0.3 s), do two meet. Run it whenever a film of episode 5 chapter 5 is retimed: the breaths hang on the films' marks (masters/v33.0/script/breaths.json).
     node tools/probes/breathwalk.mjs [LIST=1: each film's own list]        CHFILE=<an assembled chapter> reads another; exit 1 on any fault */
import fs from 'node:fs'; import path from 'node:path'; import { DIR } from '../../testlib.mjs';
const J = (f) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')), win = { __CHAPTERS__: undefined }; globalThis.window = win;
let s = fs.readFileSync(process.env.CHFILE || path.join(DIR, 'src/chapters/e5/e5c5.js'), 'utf8'); const at = '  function endClock(k, L) {'; if (s.split(at).length !== 2) { console.error('the chapter has no endClock to read beside'); process.exit(2); } s = s.replace(at, '  window.__outer = (src) => eval(src);\n' + at); (0, eval)(s);
const E = win.__outer, SECS = E('SECS'), P = J('masters/v33.0/script/breaths.json').places, MADE = J('masters/v33.0/sound/breath/MADE.json'), S = (a) => `new Set(${JSON.stringify(a)})`, clk = {};
const add = (n, x) => { try { clk[n] = E(x); } catch (e) { console.log('NO CLOCK', n, e.message); process.exitCode = 1; } };
for (const [n, f, v] of [['knock', 'knockClock', ''], ['knock H', 'knockClock', 'H'], ['knockB', 'knockClockB', ''], ['knockB P', 'knockClockB', 'P'], ['mirrorB', 'mirrorClockB', ''], ['mirrorB X', 'mirrorClockB', 'X']]) add(n, `${f}(${S([...v])})`);
add('mirror', 'MR55'); add('glimpse', 'GL55'); for (const k of 'ABCD') for (const v of ['', '1', 'X', 'P', 'H', '1X', '1P', 'HP', '1HPX']) add('end' + k + (v ? ' ' + v : ''), `endClock('${k}', ${S([...v])})`);
const done = new Set(); let n = 0, bad = 0; const fault = (...a) => { bad++; console.log(...a); };
for (const [name, c] of Object.entries(clk)) {
  const film = name.split(' ')[0], sig = film + JSON.stringify(Object.entries(c).filter(([, v]) => typeof v === 'number').map(([k, v]) => k + (Number.isFinite(v) ? v.toFixed(2) : v))); if (done.has(sig)) continue; done.add(sig);
  const V = Object.entries(c).filter(([k, v]) => SECS[k] && Number.isFinite(v)).map(([k, v]) => [v, v + SECS[k], k]), mine = [];
  for (const b of P.filter((b) => b.film === film)) { if (!Number.isFinite(c[b.at])) continue; const t = c[b.at] + (b.end ? SECS[b.at] : 0) + b.dt, u = t + MADE[b.snd].secs, over = V.filter((v) => v[0] < u && v[1] > t); n++; mine.push([t, u, b]);
    if (over.length) fault('OVER A VOICE', name, b.snd, t.toFixed(2), over.map((v) => v[2]).join(', ')); if (t < 0) fault('BEFORE THE FILM', name, b.snd, t.toFixed(2)); if (Number.isFinite(c.end) && u > c.end) fault('PAST THE END', name, b.snd, u.toFixed(2), 'of', c.end.toFixed(2)); }
  mine.sort((x, y) => x[0] - y[0]); for (let i = 1; i < mine.length; i++) if (mine[i][0] - mine[i - 1][1] < 0.35) fault('TWO BREATHS MEET', name, mine[i - 1][2].snd, mine[i][2].snd, (mine[i][0] - mine[i - 1][1]).toFixed(2) + ' s apart');
  if (process.env.LIST) console.log(name.padEnd(12) + mine.map(([t, u, b]) => b.snd.slice(3) + ' ' + t.toFixed(1) + ' to ' + u.toFixed(1)).join(', '));
}
console.log(n + ' breaths in ' + done.size + ' variants of ' + new Set([...Object.keys(clk)].map((k) => k.split(' ')[0])).size + ' films: ' + bad + ' faults'); process.exit(bad ? 1 : process.exitCode || 0);
