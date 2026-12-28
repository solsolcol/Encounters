const R = [], [X, T] = FM_('keepsake'), nar = isNarrow(), f = (v) => +v.toFixed(4), e = new THREE.Vector3(), d = new THREE.Vector3();
for (const t of [0.02, 1.5, 3.0]) { X.frame(t); camera.updateMatrixWorld(true); camera.getWorldPosition(e); camera.getWorldDirection(d); const K = keepKeys1(T), a = f1Solve(K[0], nar), b = f1Solve(K[1], nar);
  R.push(t + ' eye ' + [e.x, e.y, e.z].map(f) + ' dir ' + [d.x, d.y, d.z].map(f) + ' fov ' + f(camera.fov) + ' | key0 off ' + [a.x, a.y, a.z].map(f) + ' f ' + f(a.f) + ' | key1 off ' + [b.x, b.y, b.z].map(f) + ' f ' + f(b.f) + ' | eye0 ' + f1v(K[0].eye).map(f) + ' at0 ' + f1v(K[0].at).map(f)); }
return R.join('\n');
