F1.s = Object.assign({}, F1.s, { yawPos: null }); const R = [], D = 180 / Math.PI, d = new THREE.Vector3(), e = new THREE.Vector3();
for (const [film, a, b, st] of [['endC', 2.6, 5.0, 0.1], ['endA', 34.6, 37.4, 0.1], ['home', 3.4, 6.2, 0.1], ['open', 15.5, 17.7, 0.1]]) { const [X, T] = FM_(film); let y0 = null; const L = [];
  for (let t = a; t <= b + 1e-6; t += st) { X.frame(t); camera.updateMatrixWorld(true); camera.getWorldDirection(d); camera.getWorldPosition(e); let y = Math.atan2(-d.x, -d.z) * D; if (y0 != null) { while (y - y0 > 180) y -= 360; while (y - y0 < -180) y += 360; } y0 = y;
    L.push(t.toFixed(1) + ' ' + y.toFixed(0) + '/' + (Math.asin(d.y) * D).toFixed(0) + ' @' + e.x.toFixed(2) + ',' + e.y.toFixed(2) + ',' + e.z.toFixed(2)); }
  R.push('== ' + film + '\n' + L.join('\n')); }
return R.join('\n');
