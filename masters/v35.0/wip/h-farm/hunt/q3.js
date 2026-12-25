(() => { const out = [], yp = (l) => [Math.atan2(-l[3], -l[5]) * 57.2958, Math.asin(l[4]) * 57.2958];
  for (const [n, a, b] of [['endC', 98, 108], ['endA', 124, 134], ['knockH', 32, 38]]) { const A = []; H.run(n, { dt: 1 / 30, to: b, each: (t) => { if (t >= a - 0.5) A.push([t, ...yp(H.lens()), F1.shot]); } });
    for (const d of [0.2, 0.25, 0.3]) { const L = []; H.run(n, { dt: d, to: b, each: (t) => { if (t < a) return; let q = A[0]; for (const x of A) if (Math.abs(x[0] - t) < Math.abs(q[0] - t)) q = x; const l = yp(H.lens()); L.push((l[0] - q[1]).toFixed(1) + '/' + (l[1] - q[2]).toFixed(1)); } }); out.push(n + ' from ' + a + ' s, a picture every ' + d + ' s, turn/tilt off the smooth film\'s, degrees: ' + L.join(' ')); } }
  return out.join('\n'); })()
