F1.s = Object.assign({}, F1.s, { yawPos: null }); const R = [], D = 180 / Math.PI, d = new THREE.Vector3(), e = new THREE.Vector3(); const [X, T] = FM_('endC'); let y0 = null;
for (let t = 0.6; t <= 5.0; t += 0.1) { X.frame(t); camera.updateMatrixWorld(true); camera.getWorldDirection(d); camera.getWorldPosition(e); let y = Math.atan2(-d.x, -d.z) * D; if (y0 != null) { while (y - y0 > 180) y -= 360; while (y - y0 < -180) y += 360; } y0 = y; R.push(t.toFixed(1) + ' ' + y.toFixed(0) + '/' + (Math.asin(d.y) * D).toFixed(0) + ' @' + e.x.toFixed(2) + ',' + e.z.toFixed(2)); }
return R.join('\n');
