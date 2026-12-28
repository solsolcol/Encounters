const out = [];
const v = new THREE.Vector3();
function skin(P) { let sk = null; P.model.traverse(o => { if (o.isSkinnedMesh && o.visible) { for (let a = o; a; a = a.parent) if (!a.visible) return; if (!sk || o.geometry.attributes.position.count > sk.geometry.attributes.position.count) sk = o; } }); return sk; }
let first = true;
const R = await PLAY('endC', (t, W) => {
  const k = Math.round(t * 30); if (k % 15) return null;
  const P = W.mala, sk = skin(P); world.updateMatrixWorld(true);
  let inW = 0, dW = 0, lo = [9, 9, 9], hi = [-9, -9, -9], c = sk.geometry.attributes.position.count, inC = 0, n = 0, zW = [9, -9], yW = [9, -9];
  for (let i = 0; i < c; i += 5) { sk.getVertexPosition(i, v); v.applyMatrix4(sk.matrixWorld); n++;
    lo[0] = Math.min(lo[0], v.x); lo[2] = Math.min(lo[2], v.z); hi[0] = Math.max(hi[0], v.x); hi[2] = Math.max(hi[2], v.z); hi[1] = Math.max(hi[1], v.y); lo[1] = Math.min(lo[1], v.y);
    if (v.x < -0.80 && v.x > -0.92 && v.z > 3.60 && v.z < 4.31) { inW++; dW = Math.max(dW, -0.80 - v.x); zW[0] = Math.min(zW[0], v.z); zW[1] = Math.max(zW[1], v.z); yW[0] = Math.min(yW[0], v.y); yW[1] = Math.max(yW[1], v.y); } }
  const f = (b) => { const h = headOf(b, [0, 1, 0]); return NDC(h[0], h[1], h[2]); };
  return t.toFixed(2) + ' at ' + P.group.position.x.toFixed(2) + ' ' + P.group.position.z.toFixed(2) + ' ' + (P.cur || '') + ' x ' + lo[0].toFixed(2) + '..' + hi[0].toFixed(2) + ' z ' + lo[2].toFixed(2) + '..' + hi[2].toFixed(2) + ' top ' + hi[1].toFixed(2) + ' | in wall ' + inW + '/' + n + ' deep ' + dW.toFixed(3) + ' z ' + zW.map(q => q.toFixed(2)) + ' y ' + yW.map(q => q.toFixed(2)) + ' | mala ' + f(W.mala) + ' amma ' + f(W.amma) + ' ravi ' + f(W.ravi) + ' pho ' + f(W.phoB);
}, 5, 39);
return R.filter(Boolean).join('\n');
