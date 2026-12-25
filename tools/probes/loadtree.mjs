/* v35.0 · WHERE A WAIT WENT, AS A TREE (25 Dec 2026, DESK B; R238, R239). loadprof's list says which function spent the time itself; it cannot say what asked for it. This reads the browser's own profile kept by loadprof (RAW=<file.gz>) and prints it as a tree by name: each line what that call took with everything under it,
   its own share, and only the branches worth reading (MIN per cent of the whole, 0.7 unless told). A run of calls that each only make the next stands on one line. Give it a build with names, not letters (tools/build.mjs without --minify's names).
     node tools/probes/loadtree.mjs <profile.gz> [MIN=0.7] [DEPTH=14] [UNDER=<a word: only the branches under functions so named, summed>] */
import fs from 'node:fs'; import zlib from 'node:zlib';
const P = JSON.parse(zlib.gunzipSync(fs.readFileSync(process.argv[2]))), MIN = +(process.env.MIN || 0.7), DEPTH = +(process.env.DEPTH || 14), UNDER = process.env.UNDER ? new RegExp(process.env.UNDER) : null;
const nodes = new Map(P.nodes.map(n => [n.id, n])), self = new Map(); let total = 0;
for (let i = 0; i < P.samples.length; i++) { const dt = (P.timeDeltas[i + 1] || 0) / 1000; self.set(P.samples[i], (self.get(P.samples[i]) || 0) + dt); total += dt; }
const name = (n) => { const c = n.callFrame, f = (c.url || '').split('/').pop().replace(/\.[0-9a-f]{8,}\.js$/, ''); return (c.functionName || '(anon)') + (f ? ' ' + f + ':' + (c.lineNumber + 1) : ''); };
const mk = () => ({ ms: 0, own: 0, n: 0, kids: new Map() }), root = mk();
const lay = (n, at) => { const k = name(n); let m = at.kids.get(k); if (!m) at.kids.set(k, m = mk()); const s = self.get(n.id) || 0; m.own += s; let t = s; for (const c of n.children || []) t += lay(nodes.get(c), m); m.ms += t; return t; };
const top = P.nodes[0]; if (!UNDER) for (const c of top.children || []) lay(nodes.get(c), root);
else { const go = (n) => { if (UNDER.test(name(n))) lay(n, root); else for (const c of n.children || []) go(nodes.get(c)); }; go(top); }
const pct = (t) => (100 * t / total).toFixed(1).padStart(5) + '%', show = (m, depth) => { for (let [k, v] of [...m.kids].sort((a, b) => b[1].ms - a[1].ms)) { if (100 * v.ms / total < MIN) continue;
  let line = k, w = v; for (let i = 0; i < 40 && w.kids.size; i++) { const [k2, v2] = [...w.kids].sort((a, b) => b[1].ms - a[1].ms)[0]; if (v2.ms < 0.94 * w.ms) break; line += ' > ' + k2; w = v2; }
  console.log(pct(v.ms) + String(Math.round(v.ms)).padStart(7) + ' ms ' + ' '.repeat(depth * 2) + line.slice(0, 210) + (w.own > 0.3 * w.ms && w.kids.size ? '  (its own ' + Math.round(w.own) + ')' : '')); if (depth < DEPTH) show(w, depth + 1); } };
console.log('the whole: ' + Math.round(total) + ' ms'); show(root, 0);
