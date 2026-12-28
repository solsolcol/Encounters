/* what stands on the hall's floor by the altar's west end */
const out = [], bb = new THREE.Box3(), M = new THREE.Matrix4(), b2 = new THREE.Box3();
await PLAY('endA', () => 0, 88.9, 89.0);
const vis = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
hallIn.updateMatrixWorld(true);
hallIn.traverse(o => { if (!o.isMesh || !vis(o) || o.isSprite) return; const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox(); const n = o.isInstancedMesh ? o.count : 1;
  for (let i = 0; i < n; i++) { if (o.isInstancedMesh) { o.getMatrixAt(i, M); M.premultiply(o.matrixWorld); } else M.copy(o.matrixWorld); bb.copy(g.boundingBox).applyMatrix4(M);
    if (bb.max.x > -4.6 && bb.min.x < 1.7 && bb.max.z > -37.4 && bb.min.z < -34.6 && bb.max.y > 0.52 && (bb.max.x - bb.min.x) < 6) out.push([bb.min.x, bb.max.x].map(x => x.toFixed(2)) + ' | z ' + [bb.min.z, bb.max.z].map(x => x.toFixed(2)) + ' | y ' + [bb.min.y, bb.max.y].map(x => x.toFixed(2)) + ' | ' + (o.name || o.parent.name || '') + ' ' + (o.isInstancedMesh ? i : '')); } });
return [...new Set(out)].sort().join('\n');
