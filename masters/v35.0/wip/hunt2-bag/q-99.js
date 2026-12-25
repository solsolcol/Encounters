const o = []; const [X, T] = FILM('open'); const K = F1.keysOf.open || []; o.push(K.filter(q => q.t > 90 && q.t < 106).map(q => q.t.toFixed(3) + (q.cut ? ' CUT ' : ' ') + (q.name || q.shot || '')).join(' | '));
o.push(Object.entries(T).filter(([k, v]) => v > 92 && v < 108).map(([k, v]) => k + ' ' + (+v).toFixed(2)).join(' | '));
const P = cast.cheryl, q = new THREE.Quaternion(), v = new THREE.Vector3(), e = new THREE.Vector3(), hb = slBone(P, 'Head'), sp = slBone(P, 'Spine02') || slBone(P, 'Spine2') || slBone(P, 'Spine');
for (let t = 98.4; t < 99.9; t += 1 / 60) { X.frame(t); yaw.updateMatrixWorld(true); scene.updateMatrixWorld(); if (t < 98.95 || t > 99.45) continue; camera.getWorldPosition(e);
  const f = (b) => { b.getWorldQuaternion(q); v.set(0, 0, 1).applyQuaternion(q); return (Math.atan2(v.x, v.z) * 57.3).toFixed(1); };
  o.push(t.toFixed(3) + ' head ' + f(hb) + ' chest ' + f(sp) + ' body ' + (P.group.rotation.y * 57.3).toFixed(1) + ' at ' + P.group.position.x.toFixed(2) + ' ' + P.group.position.z.toFixed(2) + ' lens ' + e.x.toFixed(3) + ' ' + e.y.toFixed(3) + ' ' + e.z.toFixed(3) + ' seg ' + F1.seg + ' shot ' + F1.shot + ' take ' + Object.entries(P.acts || {}).filter(([n, a]) => a.isRunning() && a.getEffectiveWeight() > 0.01).map(([n, a]) => n + ' ' + a.getEffectiveWeight().toFixed(2) + '@' + a.time.toFixed(2)).join('+')); }
return o.join('\n');
