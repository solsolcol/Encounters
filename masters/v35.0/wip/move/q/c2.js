await PLAY('endC', () => 0, 0, 0.1);
const out = [], b = new THREE.Box3(), s = new THREE.Vector3(), v = new THREE.Vector3(), a = new THREE.Vector3(), c = new THREE.Vector3(), d = new THREE.Vector3(), m = new THREE.Matrix4();
world.updateMatrixWorld(true);
const lookBox = new THREE.Box3(new THREE.Vector3(-1.25, 0.0, 3.5), new THREE.Vector3(-0.45, 1.6, 4.9));
world.traverse(o => { if (!o.isMesh || !o.geometry || o.isSkinnedMesh) return; for (let q = o; q; q = q.parent) if (!q.visible) return;
  const g = o.geometry, P = g.attributes.position, I = g.index, n = o.isInstancedMesh ? o.count : 1; const hit = []; 
  for (let k = 0; k < n; k++) { const M = o.matrixWorld.clone(); if (o.isInstancedMesh) { o.getMatrixAt(k, m); M.multiply(m); }
    const T = (I ? I.count : P.count) / 3; let cnt = 0; const bb = new THREE.Box3(); for (let i = 0; i < T; i++) { const X = [0, 1, 2].map(j => I ? I.getX(i * 3 + j) : i * 3 + j); a.fromBufferAttribute(P, X[0]).applyMatrix4(M); c.fromBufferAttribute(P, X[1]).applyMatrix4(M); d.fromBufferAttribute(P, X[2]).applyMatrix4(M); b.makeEmpty(); b.expandByPoint(a); b.expandByPoint(c); b.expandByPoint(d); if (b.intersectsBox(lookBox)) { cnt++; bb.union(b); } }
    if (cnt) hit.push(cnt + ' tris ' + [bb.min.x, bb.max.x, bb.min.y, bb.max.y, bb.min.z, bb.max.z].map(q => q.toFixed(2)).join(' ')); }
  if (hit.length) { let nm = o.name; for (let q = o.parent, i = 0; q && i < 3; q = q.parent, i++) nm += '<' + (q.name || q.type); out.push(nm.slice(0, 90) + ' | ' + ((o.material && (o.material.name || (o.material[0] && o.material[0].name))) || '') + ' | ' + hit.slice(0, 4).join(' ; ')); } });
return out.join('\n');
