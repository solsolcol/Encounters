const R = [], [X, T] = FM_('open'), D = 180 / Math.PI; const nar = isNarrow();
const v = new THREE.Vector3();
for (let t = 23.6; t < 33.5; t += 0.35) { X.frame(t); const K = openKeys1(T).find(k => k.name === 'stair'), o = f1Solve(Object.assign({}, K, { fmax: 120 }), nar), o0 = f1Solve(Object.assign({}, K, { fmax: 120, back: 0 }), nar); const cur = camera.fov;
  camera.updateMatrixWorld(true); const h = (P) => { P.head.getWorldPosition(v); v.y += 0.1; v.project(camera); return v.x.toFixed(2) + ',' + v.y.toFixed(2); };
  R.push(t.toFixed(2) + ' lens ' + cur.toFixed(1) + ' needs ' + o.f.toFixed(1) + ' (pull ' + Math.hypot(o.x, o.y, o.z).toFixed(2) + '; none: ' + o0.f.toFixed(1) + ') crowns: Marcus ' + h(cast.marcus) + ' Pho ' + h(phoStand)); }
return R.join('\n');
