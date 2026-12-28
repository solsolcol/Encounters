const [X, T] = FILM('endD'), out = []; const p0 = E6(0, 0, 0), p1 = E6(1, 0, 0), p2 = E6(0, 0, 1), P = (q) => Array.isArray(q) ? q : [q.x, q.y, q.z], a = P(p0), b = P(p1), c = P(p2);
const inv = (x, z) => { const ux = b[0] - a[0], uz = b[2] - a[2], vx = c[0] - a[0], vz = c[2] - a[2], d = ux * vz - uz * vx, dx = x - a[0], dz = z - a[2]; return [(dx * vz - dz * vx) / d, (ux * dz - uz * dx) / d]; };
const v = new THREE.Vector3(); const H = (k) => { const h = cast[k].head || cast[k].H; h.updateWorldMatrix(true, false); v.setFromMatrixPosition(h.matrixWorld); const q = inv(v.x, v.z); return k + ' e ' + q[0].toFixed(2) + ' n ' + q[1].toFixed(2) + ' y ' + v.y.toFixed(2) + ' ndc ' + NDC(v.x, v.y, v.z).slice(0, 2).join(','); };
const eye = () => { camera.updateMatrixWorld(true); v.setFromMatrixPosition(camera.matrixWorld); const q = inv(v.x, v.z); return 'lens e ' + q[0].toFixed(2) + ' n ' + q[1].toFixed(2) + ' y ' + v.y.toFixed(2) + ' fov ' + camera.fov.toFixed(1); };
out.push('E6 origin ' + a.map(x => x.toFixed(2)) + ' e-axis ' + [b[0] - a[0], b[2] - a[2]].map(x => x.toFixed(2)) + ' n-axis ' + [c[0] - a[0], c[2] - a[2]].map(x => x.toFixed(2)) + ' aspect ' + camera.aspect.toFixed(3));
out.push('zv55d0 ' + T.zv55d0 + ' ch55d1 ' + T.ch55d1 + ' zv55d1 ' + T.zv55d1 + ' a2 ' + T.a2);
for (const t of [0.1, 1.2, 2.4, 3.2, 6, 9.5, 13, 18]) { X.frame(t); out.push(t + ' | ' + H('zavier') + ' | ' + H('cheryl') + ' | ' + eye()); }
return out.join('\n');
