const out = []; const a = new THREE.Vector3(), b = new THREE.Vector3(), d0 = new THREE.Vector3(), d1 = new THREE.Vector3();
for (const k of ['endA', 'endD']) { const [X, T] = FILM(k); out.push(k + ' ' + ['door', 'link', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'quiet', 'zv55q1', 'zv55q2', 'change', 'out'].map(n => n + ' ' + (Number.isFinite(T[n]) ? T[n].toFixed(2) : '-')).join(', ')); const L = []; let first = true;
  for (let t = 15; t < 150; t += 0.1) { X.frame(t); camera.updateMatrixWorld(true); b.setFromMatrixPosition(camera.matrixWorld); camera.getWorldDirection(d1); if (!first && (a.distanceTo(b) > 0.35 || d0.angleTo(d1) > 0.25)) L.push(t.toFixed(1)); first = false; a.copy(b); d0.copy(d1); } out.push('cuts ' + L.join(' ')); }
return out.join('\n');
