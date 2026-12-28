/* his hand at her door: the furthest skin of each hand and forearm toward the door (x), its height, his head; every 0.1 s from the landing to the opening */
F1.s = Object.assign({}, F1.s, { yawPos: null }); const R = [], v = new THREE.Vector3(); const [X, T] = FM_('open');
const P = cast.marcus; let hd = null; P.group.traverse(o => { if (o.isBone && !hd && /head$/i.test(o.name)) hd = o; });
X.frame(T.land + 0.05); const M = []; P.group.traverse(o => { if (o.isSkinnedMesh) { const si = o.geometry.attributes.skinIndex, sw = o.geometry.attributes.skinWeight, B = o.skeleton.bones, L = [], RR = [], bn = B.map(b => b.name);
  if (!M.length) R.push('bones ' + bn.filter(n => /hand|arm/i.test(n)).join(' ')); 
  for (let i = 0; i < si.count; i += 2) { let b = 0, w = -1; for (let k = 0; k < 4; k++) { const q = sw.getComponent(i, k); if (q > w) { w = q; b = si.getComponent(i, k); } } const n = bn[b] || ''; if (/hand|fore/i.test(n)) (/left/i.test(n) || /_?L$/.test(n) ? L : RR).push(i); } M.push([o, L, RR]); R.push('mesh ' + o.name + ' ' + si.count + ' vis ' + o.visible + ' L ' + L.length + ' R ' + RR.length); } });
R.push('land ' + T.land.toFixed(2) + ' mk2 ' + T.mk2.toFixed(2) + ' knock ' + (T.knock || 0).toFixed(2) + ' gr1 ' + T.gr1.toFixed(2) + ' ph2 ' + (T.ph2 || 0).toFixed(2) + ' inn ' + T.inn.toFixed(2));
for (let t = T.land + 0.05; t < T.gr1 + 0.4; t += 0.1) { X.frame(t); camera.updateMatrixWorld(true); P.group.updateWorldMatrix(true, true);
  let o = ''; for (const s of [1, 2]) { let mx = -99, my = 0, mz = 0; for (const m of M) { let vis = true, q = m[0]; while (q) { if (!q.visible) vis = false; q = q.parent; } if (!vis) continue; m[0].updateMatrixWorld(true); for (const i of m[s]) { m[0].getVertexPosition(i, v); v.applyMatrix4(m[0].matrixWorld); if (v.x > mx) { mx = v.x; my = v.y; mz = v.z; } } } o += (s === 1 ? ' L ' : ' R ') + mx.toFixed(3) + ' h' + my.toFixed(2) + ' z' + mz.toFixed(2); }
  v.setFromMatrixPosition(hd.matrixWorld); const w = v.clone(); v.project(camera); R.push(t.toFixed(2) + o + ' | head ' + w.x.toFixed(2) + ',' + w.y.toFixed(2) + ',' + w.z.toFixed(2) + ' ndc ' + v.x.toFixed(2) + ',' + v.y.toFixed(2)); }
return R.join('\n');
