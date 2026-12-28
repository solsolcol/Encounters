/* out of the taxi on a phone: where he looks, and where the teacher's and the young man's heads stand in the picture (x, y in halves of it), and how far round the teacher's face is */
F1.s = Object.assign({}, F1.s, { yawPos: null }); const R = [], D = 180 / Math.PI, d = new THREE.Vector3(), e = new THREE.Vector3(), v = new THREE.Vector3(); const [X, T] = FM_('open'); let y0 = null;
const hb = (P) => { let h = null; P.group.traverse(o => { if (o.isBone && !h && /head$/i.test(o.name)) h = o; }); return h; }, hm = hb(cast.marcus), hp = hb(phoStand);
for (let t = 15.5; t <= 17.7; t += 0.1) { X.frame(t); camera.updateMatrixWorld(true); camera.getWorldDirection(d); camera.getWorldPosition(e); let y = Math.atan2(-d.x, -d.z) * D; if (y0 != null) { while (y - y0 > 180) y -= 360; while (y - y0 < -180) y += 360; } y0 = y;
  const at = (h) => { h.updateWorldMatrix(true, false); v.setFromMatrixPosition(h.matrixWorld); const w = v.clone(); v.project(camera); return v.x.toFixed(2) + ',' + v.y.toFixed(2) + ' (' + w.x.toFixed(2) + ',' + w.y.toFixed(2) + ',' + w.z.toFixed(2) + ')'; };
  R.push(t.toFixed(1) + ' look ' + y.toFixed(1) + '/' + (Math.asin(d.y) * D).toFixed(1) + ' eye ' + e.x.toFixed(2) + ',' + e.y.toFixed(2) + ',' + e.z.toFixed(2) + ' | pho ' + at(hp) + ' | marcus ' + at(hm) + ' ' + F1.shot); }
return R.join('\n');
