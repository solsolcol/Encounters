await PLAY('endC', () => 0, 0, 0.1);
const out = [], b = new THREE.Box3(), a = new THREE.Vector3(), c = new THREE.Vector3(), d = new THREE.Vector3();
world.updateMatrixWorld(true);
const lookBox = new THREE.Box3(new THREE.Vector3(-1.25, 0.0, 3.5), new THREE.Vector3(-0.45, 1.6, 4.9));
world.traverse(o => { if (!o.isMesh || !o.geometry || o.isSkinnedMesh || o.isInstancedMesh) return; for (let q = o; q; q = q.parent) if (!q.visible) return;
  const g = o.geometry, P = g.attributes.position, I = g.index, T = (I ? I.count : P.count) / 3, H = []; for (let i = 0; i < T; i++) { const X = [0, 1, 2].map(j => I ? I.getX(i * 3 + j) : i * 3 + j); a.fromBufferAttribute(P, X[0]).applyMatrix4(o.matrixWorld); c.fromBufferAttribute(P, X[1]).applyMatrix4(o.matrixWorld); d.fromBufferAttribute(P, X[2]).applyMatrix4(o.matrixWorld); b.makeEmpty(); b.expandByPoint(a); b.expandByPoint(c); b.expandByPoint(d); if (b.intersectsBox(lookBox) && b.max.y > 1.5 && T < 5000) H.push([b.min.x, b.max.x, b.min.y, b.max.y, b.min.z, b.max.z].map(q => q.toFixed(2)).join(' ')); }
  if (H.length && H.length < 60) out.push(o.uuid.slice(0, 6) + ' ' + T + ' tris\n   ' + [...new Set(H)].join('\n   ')); });
out.push('CHAIR ' + JSON.stringify(CHAIR) + ' MALA_T ' + JSON.stringify(MALA_T) + ' MALA_LAMP ' + JSON.stringify(MALA_LAMP));
return out.join('\n');
