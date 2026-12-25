const out = [];
for (const name of ['opening', 'glimpse2', 'endA', 'endB', 'endC', 'endD']) { let F, T; try { [F, T] = FILM(name); } catch (e) { out.push(name + ' ' + (e && e.message)); continue; }
  const end = (T && (T.end || T.out)) || 200, R = []; let a = null, last = null; const v = new THREE.Vector3(), d = new THREE.Vector3();
  for (let t = 0; t <= end + 0.01; t += 0.25) { try { F.frame(t); } catch (e) { break; } camera.updateWorldMatrix(true, false); v.setFromMatrixPosition(camera.matrixWorld); camera.getWorldDirection(d);
    const inL = Math.abs(v.x - LOB.x) < 6.1 && v.z > LB.z0 - 0.5 && v.z < LB.z1, porch = Math.abs(v.x - LOB.x) < 14 && v.z >= LB.z1 && v.z < LB.z1 + 22;
    const k = inL ? (d.z > 0.25 ? 'IN, to the front' : 'in, away') : porch ? (d.z < -0.2 ? 'OUTSIDE, at the front' : '') : ''; if (k !== last) { if (a) R.push(a[1] + ' ' + a[0].toFixed(1) + '-' + t.toFixed(1)); a = k ? [t, k] : null; last = k; } }
  if (a) R.push(a[1] + ' ' + a[0].toFixed(1) + '-' + end.toFixed(1)); out.push(name + ': ' + R.join(' | ')); }
return out.join('\n');
