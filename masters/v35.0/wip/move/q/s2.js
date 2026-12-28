/* s2.js: who walks in step with whom: each walker's place in his stride (0 to 1) and pace, a line a quarter second; and those who wait on the same take, how far apart in it they are */
const out = [], FN = window.__FN || ['endA'], V = () => new THREE.Vector3();
for (const [fn, a, b, st] of (window.__AT || [['endA', 20.5, 37, 0.5]])) { const [film] = FILM(fn); out.push('== ' + fn); let last = {};
  for (let t = Math.max(0, a - 0.5); t < a; t += 0.1) film.frame(t);
  for (let t = a; t < b; t += st) { film.frame(t); const r = [];
    for (const n in cast) { const P = cast[n]; if (!P || !P.ready || !P.group) continue; let on = true; for (let o = P.group; o; o = o.parent) if (!o.visible) on = false; if (!on) continue; const A = P.acts.Walking, w = A ? A.getEffectiveWeight() : 0, R = P.acts.Running, wr = R ? R.getEffectiveWeight() : 0, g = P.group.position, L = last[n], sp = L ? Math.hypot(g.x - L[0], g.z - L[1]) / (t - L[2]) : 0; last[n] = [g.x, g.z, t];
      if (w > 0.05 || wr > 0.05 || sp > 0.05) r.push(n.slice(0, 5) + ' ' + (w > wr ? 'w' + w.toFixed(1) + ' ' + (A.time / A.getClip().duration).toFixed(2) : 'r' + wr.toFixed(1) + ' ' + (R ? (R.time / R.getClip().duration).toFixed(2) : '')) + ' ' + sp.toFixed(2) + 'm/s'); }
    out.push(t.toFixed(1) + ' | ' + r.join(' | ')); } }
return out.join('\n');
