/* where he looks, by angle, through the moments that are being mended: yaw / pitch / eye, every 0.1 s */
F1.s = Object.assign({}, F1.s, { yawPos: null }); const R = [], D = 180 / Math.PI, d = new THREE.Vector3(), e = new THREE.Vector3();
for (const [film, a, b, st] of (window.YAWS || [['endC', 1.8, 7.6, 0.1], ['endB', 25.4, 31.4, 0.1], ['endA', 33.0, 40.0, 0.1], ['open', 14.6, 19.0, 0.1]])) { const [X, T] = FM_(film); let y0 = null; const L = [];
  const nm = Object.entries(T).filter(([k, v]) => typeof v === 'number' && v > a - 0.6 && v < b + 0.6).sort((p, q) => p[1] - q[1]).map(([k, v]) => k + ' ' + v.toFixed(2)).join(', ');
  for (let t = a; t <= b + 1e-6; t += st) { X.frame(t); camera.updateMatrixWorld(true); camera.getWorldDirection(d); camera.getWorldPosition(e); let y = Math.atan2(-d.x, -d.z) * D; if (y0 != null) { while (y - y0 > 180) y -= 360; while (y - y0 < -180) y += 360; } y0 = y;
    L.push(t.toFixed(1) + ' ' + y.toFixed(0) + '/' + (Math.asin(d.y) * D).toFixed(0) + ' f' + camera.fov.toFixed(0) + ' @' + e.x.toFixed(2) + ',' + e.y.toFixed(2) + ',' + e.z.toFixed(2) + ' ' + (/^end/.test(film) ? F2.shot : F1.shot)); }
  R.push('== ' + film + '  [' + nm + ']\n' + L.join('\n')); }
return R.join('\n');
