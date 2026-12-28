const out = {}; const v = new THREE.Vector3(), q = new THREE.Quaternion(), f = new THREE.Vector3(), top = new THREE.Vector3();
for (const name of ['open', 'fence', 'turn', 'endA', 'endB', 'endC', 'endD']) {
  const [film, T] = FILM(name); const end = Number.isFinite(T.end) ? T.end : Math.max(...Object.values(T).filter(Number.isFinite)); const R = [];
  for (let t = 0.05; t < end - 0.1; t += 0.25) { film.frame(t); camera.updateMatrixWorld(true); const E = camera.matrixWorld.elements, o = { say: typeof saying54 === 'function' ? saying54() : null };
    for (const n of NINE) { const P = cast[n]; if (!P || !P.ready || P.hidden || !P.group.visible) continue; P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(v); P.head.getWorldQuaternion(q); f.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(q);
      const dx = E[12] - v.x, dy = E[13] - v.y, dz = E[14] - v.z, d = Math.hypot(dx, dy, dz), a = Math.acos(Math.max(-1, Math.min(1, (f.x * dx + f.y * dy + f.z * dz) / (d * f.length() || 1)))) * 57.3; top.copy(v); top.y += 0.25; v.y -= 0.02; v.project(camera); top.project(camera); if (v.z > 1 || v.z < -1) continue; const x = (v.x + 1) / 2, y = (1 - (v.y + top.y) / 2) / 2, h = Math.abs(top.y - v.y) / 2; if (x < 0.02 || x > 0.98 || y < 0.1 || y > 0.9) continue; o[n] = [+x.toFixed(3), +y.toFixed(3), +h.toFixed(4), Math.round(a), +d.toFixed(2), P.lvShown, typeof mid54 !== 'undefined' && mid54[n] ? 1 : 0]; }
    R.push([+t.toFixed(2), o]); }
  out[name] = { end, T: Object.fromEntries(Object.entries(T).filter(([k, x]) => Number.isFinite(x))), R }; }
return out;
