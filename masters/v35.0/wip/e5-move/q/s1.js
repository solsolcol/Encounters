const B = new THREE.Box3(), R = [], f = (v) => +v.toFixed(3);
const near = (x, z, r, what) => { for (const s of solids) { s.updateWorldMatrix(true, false); B.setFromObject(s); if (B.isEmpty() || B.min.y > 1.8 || B.max.y < 0.1) continue; if (x > B.min.x - r && x < B.max.x + r && z > B.min.z - r && z < B.max.z + r) R.push([what, s.name || '', 'x', f(B.min.x), f(B.max.x), 'y', f(B.min.y), f(B.max.y), 'z', f(B.min.z), f(B.max.z), s.visible].join(' ')); } };
near(FL5.x + 0.42, FL5.z + CAR.z0 + 0.65, 0.6, 'car, his mark 0.42 ' + (FL5.z + CAR.z0 + 0.65).toFixed(2));
near(LOB.x - 3.12, LOB.z - 4.32, 0.8, 'lobby, his mark ' + (LOB.x - 3.12) + ' ' + (LOB.z - 4.32));
const D = [R214.x + 4.22, R214.z - 4.6]; near(D[0], D[1], 0.8, '214, his mark ' + D);
const P = cast.desmond; standF(P, 0, 0, 0, 2); P.group.updateMatrixWorld(true); const v = new THREE.Vector3(); let lo = [9, 9, 9], hi = [-9, -9, -9];
P.group.traverse(o => { if (!o.isSkinnedMesh || !o.visible) return; const n = o.geometry.attributes.position.count; for (let i = 0; i < n; i += 5) { o.getVertexPosition(i, v); v.applyMatrix4(o.matrixWorld); for (const [k, q] of [[0, v.x], [1, v.y], [2, v.z]]) { lo[k] = Math.min(lo[k], q); hi[k] = Math.max(hi[k], q); } } });
R.push('his body at 2 s, facing +z: x ' + f(lo[0]) + ' to ' + f(hi[0]) + ', z ' + f(lo[2]) + ' to ' + f(hi[2]) + ', y ' + f(lo[1]) + ' to ' + f(hi[1]));
return R.join('\n');
