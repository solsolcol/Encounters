const out = [], S = [[5.57, -4.15], [3.33, -4.15]];
for (const name of ['opening', 'glimpse2', 'endA', 'endB', 'endC', 'endD']) { let F, T; try { [F, T] = FILM(name); } catch (e) { out.push(name + ' ' + (e && e.message)); continue; }
  const end = (T && (T.end || T.out)) || 200, R = []; let a = null; const v = new THREE.Vector3();
  for (let t = 0; t <= end + 0.01; t += 0.5) { try { F.frame(t); } catch (e) { break; } camera.updateWorldMatrix(true, false); v.setFromMatrixPosition(camera.matrixWorld); let big = 0;
    if (Math.abs(v.x - LOB.x) < 6.3 && v.z > LB.z0 - 0.5 && v.z < LB.z1 + 14) for (const [sx, sz] of S) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9, ok = 0; for (const dx of [-0.4, 0.4]) for (const dz of [-0.95, 0, 0.95]) for (const y of [0.1, 0.95]) { const q = NDC(LOB.x + sx + dx, y, LOB.z + sz + dz); if (!q[2]) continue; ok++; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } if (ok < 8) continue; const c = (u) => Math.max(-1, Math.min(1, u)); big = Math.max(big, (c(x1) - c(x0)) * (c(y1 / 0.786) - c(y0 / 0.786)) / 4); }
    const on = big > 0.012; if (on && !a) a = [t, big]; else if (on) a[1] = Math.max(a[1], big); else if (a) { R.push(a[0] + '-' + t + ' ' + (a[1] * 100).toFixed(0) + '%'); a = null; } }
  if (a) R.push(a[0] + '-' + end + ' ' + (a[1] * 100).toFixed(0) + '%'); out.push(name + ': ' + R.join(' | ')); }
return out.join('\n');
