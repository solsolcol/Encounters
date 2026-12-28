/* way.js : a film's walks as they are routed, and the solids beside them. TRY = film */
const [F] = String(window.__TRY).split(' '); const seen = new Map(), w0 = navRoute; navRoute = function (pts, r) { const o = w0(pts, r); const k = JSON.stringify(pts); if (!seen.has(k)) seen.set(k, [r, o]); return o; };
await PLAY(F, () => 0); navRoute = w0; const f2 = (p) => p.map(v => v.toFixed(2)).join(','), B = navBoxes(), out = [];
for (const [k, [r, o]] of seen) { const pts = JSON.parse(k); out.push('asked ' + pts.map(f2).join(' > ') + ' | r ' + r.toFixed(2) + ' | goes ' + o.map(f2).join(' > ')); const xs = o.map(p => p[0]), zs = o.map(p => p[1]);
  out.push('   beside: ' + B.map((b, i) => [i, b]).filter(([i, b]) => b[0] < Math.max(...xs) + 0.5 && b[1] > Math.min(...xs) - 0.5 && b[2] < Math.max(...zs) + 0.5 && b[3] > Math.min(...zs) - 0.5).map(([i, b]) => i + '[' + b.slice(0, 4).map(v => v.toFixed(2)).join(' ') + ']').slice(0, 16).join(' ')); }
return F + '\n' + out.join('\n');
