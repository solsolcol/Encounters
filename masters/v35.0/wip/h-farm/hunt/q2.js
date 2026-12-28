(() => { const out = [], ang = (a, b) => Math.acos(Math.max(-1, Math.min(1, a[3] * b[3] + a[4] * b[4] + a[5] * b[5]))) * 57.2958;
  for (const n of H.names) { const A = new Map(); H.run(n, { dt: 0.05, each: (t, T, k) => { if (k % 1 === 0) A.set(k, H.lens()); } });
    for (const m of [3, 5]) { let w = 0, wt = 0, big = 0, prev = null, flips = 0, last = 0; H.run(n, { dt: 0.05 * m, each: (t, T, k) => { const a = A.get(k * m), b = H.lens(); if (!a) return; const d = ang(a, b); if (d > w) { w = d; wt = t; } if (d > 1.5) big++; } }); out.push(n.padEnd(11) + ' step ' + (0.05 * m).toFixed(2) + ' s: the look at most ' + w.toFixed(2) + ' deg off (' + wt.toFixed(2) + ' s), over 1.5 deg on ' + big + ' pictures'); } }
  return out.join('\n'); })()
