// why.mjs <chapter> <roots> <skip> <names>: through whom each name is reached
import { read } from './deps.mjs'; const N = read(process.argv[2]), from = new Map(), q = process.argv[3].split(','), SK = new Set(process.argv[4].split(',')); q.forEach(r => from.set(r, null));
while (q.length) { const n = q.shift(), t = N.top.get(n); if (!t) continue; for (const u of t.uses) if (!from.has(u) && !SK.has(u)) { from.set(u, n); q.push(u); } }
for (const n of process.argv[5].split(',')) { let c = [n], k = n; while (from.get(k)) { k = from.get(k); c.push(k); } console.log(from.has(n) ? c.join(' <- ') : n + ' not reached'); }
