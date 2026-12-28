(() => { const out = [], V3 = new THREE.Vector3();
  const snap = () => { const o = { lens: H.lens() }; for (const P of people) { if (!P.ready || !P.group || !P.group.visible || P.hidden) continue; P.group.updateWorldMatrix(true, true); const a = []; for (const b of ['head', 'hips', 'lefthand', 'righthand', 'leftfoot', 'rightfoot']) for (const n in P.bone) if (new RegExp(b + '$', 'i').test(n)) { P.bone[n].getWorldPosition(V3); a.push(V3.x, V3.y, V3.z); break; } o[P.key] = a; }
    let L = 0; o.lights = []; world.traverse(q => { if (q.isLight) o.lights.push(+(q.visible ? q.intensity : 0).toFixed(3)); }); o.look = F1.lit; return o; };
  const film = (n) => { const R = []; H.run(n, { dt: 0.1, each: (t, T, k) => { if (k % 3 === 0) R.push([t, snap()]); } }); return R; };
  const cmp = (n, a, b, why) => { const W = {}; for (let i = 0; i < Math.min(a.length, b.length); i++) { const [t, A] = a[i], B = b[i][1]; for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) { let d = 0; if (k === 'look') d = A[k] === B[k] ? 0 : 99; else if (!A[k] || !B[k]) d = 9; else for (let j = 0; j < Math.max(A[k].length, B[k].length); j++) d = Math.max(d, Math.abs((A[k][j] || 0) - (B[k][j] || 0))); if (d > 0.004) { const q = W[k] || (W[k] = { n: 0, w: 0, t0: t, t1: t }); q.n++; q.t1 = t; if (d > q.w) { q.w = d; q.wt = t; } } } } const L = Object.entries(W).map(([k, q]) => k + ' ' + q.w.toFixed(3) + ' at ' + q.wt.toFixed(1) + ' s (' + q.t0.toFixed(1) + ' to ' + q.t1.toFixed(1) + ', ' + q.n + ')'); if (L.length) out.push(n + ' ' + why + ': ' + L.join(' | ')); };
  const N = H.names.filter(n => n !== 'open'), FIRST = {};
  for (const n of N) FIRST[n] = film(n);
  for (const n of N) cmp(n, FIRST[n], film(n), 'the second time through the night');
  for (const n of N.slice().reverse()) cmp(n, FIRST[n], film(n), 'the third time, the night backwards');
  return out.join('\n') || 'every film the same, whatever came before it'; })()
