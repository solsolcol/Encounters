/* Cheryl's lids and eyes through the line she is thought of in (ending C, zv55c3), ten times a second: what they are asked for, and where her head points */
const [X, T] = FILM('endC'), P = cast.cheryl, out = [], t0 = T.zv55c3 - 2, h = new THREE.Vector3(), q = new THREE.Quaternion(); out.push('change at ' + T.change.toFixed(2) + ', her line at ' + T.zv55c3.toFixed(2));
for (let t = t0 - 1.5, i = 0; t <= T.zv55c3 + 9.5; t += 1 / 30, i++) { X.frame(t); if (t < t0 || i % 3) continue; const v = P.face && P.face.v, G = P.eyeG || {}; if (!v) { out.push(t.toFixed(2) + ' no face'); continue; }
  out.push([t.toFixed(2), 'lids', v[0].toFixed(2), v[1].toFixed(2), 'eyes', (v[8] * 18).toFixed(1), (v[9] * 18).toFixed(1), 'asked', ((G.ax || 0) * 18).toFixed(1), ((G.ay || 0) * 18).toFixed(1), P.cur, F1.seg, 'body', P.lvNow].join(' ')); }
return out.join('\n');
