// today.mjs: what the game's face code does now, read against real faces: its own functions, taken from c_zface.js as text (nothing of the game is changed)
import fs from 'fs';
const R = '/home/user/Encounters/', src = fs.readFileSync(R + 'masters/v33.0/parts/c_zface.js', 'utf8'), ch = fs.readFileSync(R + 'src/chapters/e5/e5c5.js', 'utf8');
const pull = (re) => { const m = src.match(re); if (!m) throw new Error('not found ' + re); return m[0]; };
const c01 = (x) => Math.max(0, Math.min(1, x)), smo = (x) => { x = c01(x); return x * x * (3 - 2 * x); };
const code = [pull(/const hash1 = .*?;\n/s), pull(/const lidK = .*?;\n/), pull(/function blinkAt\(.*?\n/)].join('\n');
const G = new Function('smo', 'c01', code + '; return { blinkAt, lidK };')(smo, c01);
// blinks over 40 minutes, for the seeds the three people have
for (const seed of [17, 18, 22, 25, 30]) { let n = 0, on = false, t0 = 0; const at = []; for (let t = 0; t < 2400; t += 1 / 60) { const k = G.blinkAt(t, seed); if (k > 0.5 && !on) { on = true; at.push(t); n++; } if (k < 0.3) on = false; } const g = at.slice(1).map((x, i) => x - at[i]).sort((a, b) => a - b); console.log('seed', seed, 'blinks a minute', (n / 40).toFixed(1), 'gaps 10/50/90 %', [0.1, 0.5, 0.9].map(p => g[Math.floor(g.length * p)].toFixed(2)).join(' '), 'under 0.7 s', (g.filter(x => x < 0.7).length / g.length * 100).toFixed(0) + '%'); }
// the shape of its blink, at 30 frames a second, beside the real mean
console.log('game, share open:', Array.from({ length: 16 }, (_, i) => (1 - G.lidK((i - 1) / 30)).toFixed(2)).join(' '));
