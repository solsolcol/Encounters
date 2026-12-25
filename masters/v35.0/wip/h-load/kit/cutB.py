# cutB.py <tree> : THE SPHERE ROUND A SKINNED BODY, number for number three's own, without a matrix multiplied for every bone of every point
from cutlib import *
s=get('src/main.js')
a="const picsCopyOf = THREE.Texture.prototype.copy;\n"; assert s.count(a)==1
new = '''/* v34.0 · THE SPHERE ROUND A SKINNED BODY, THE SAME NUMBER FOR NUMBER (24 Dec 2026, the wait before the finale's opening measured part by part). three.js sorts what it draws by each thing's sphere, and works a skinned
   body's out the first time it is drawn, point by point, multiplying each bone's place by its rest again for every point it holds: 2.3 s of the wait at a mid phone's speed, over the finale's bodies of a hundred thousand
   points and more. Here each bone's product is made once. Every sum is three's own, in its own order, so the sphere is the same to the last bit and nothing is sorted otherwise (tools/probes/skinsphere.mjs holds the two
   against each other over every body of a chapter). What is not laid out as every file of ours is (a number three reads by a rule of its own, a body without a skeleton) goes three's own way */
const skinSphere3 = THREE.SkinnedMesh.prototype.computeBoundingSphere;
const skinRow = (a, w) => { if (!a || a.itemSize < w) return null; const D = a.isInterleavedBufferAttribute ? a.data : null, A = D ? D.array : a.array, st = D ? D.stride : a.itemSize, at = D ? a.offset : 0;
  if (a.isFloat16BufferAttribute || !A) return null; if (!a.normalized || A instanceof Float32Array) return { A, st, at, m: 0 }; const m = A instanceof Int16Array ? 32767 : A instanceof Int8Array ? 127 : A instanceof Uint8Array ? 255 : A instanceof Uint16Array ? 65535 : 0; return m ? { A, st, at, m } : null; };
THREE.SkinnedMesh.prototype.computeBoundingSphere = function () {
  const g = this.geometry, pa = g && g.attributes.position, P = skinRow(pa, 3), I = g && skinRow(g.attributes.skinIndex, 4), W = g && skinRow(g.attributes.skinWeight, 4), sk = this.skeleton;
  if (!P || !I || !W || I.m || !sk || !sk.bones || sk.bones.length !== sk.boneInverses.length || this.applyBoneTransform !== THREE.SkinnedMesh.prototype.applyBoneTransform || this.getVertexPosition !== THREE.SkinnedMesh.prototype.getVertexPosition) return skinSphere3.call(this);
  const mo = g.morphAttributes.position, inf = this.morphTargetInfluences, rel = g.morphTargetsRelative, on = []; if (mo && inf) for (let i = 0; i < mo.length; i++) if (inf[i] !== 0) { const r = skinRow(mo[i], 3); if (!r) return skinSphere3.call(this); on.push([r, inf[i]]); }
  const nb = sk.bones.length, M = new Float64Array(nb * 16), T = new THREE.Matrix4(); for (let b = 0; b < nb; b++) { if (!sk.bones[b]) return skinSphere3.call(this); T.multiplyMatrices(sk.bones[b].matrixWorld, sk.boneInverses[b]); M.set(T.elements, b * 16); }
  const B = Float64Array.from(this.bindMatrix.elements), V = Float64Array.from(this.bindMatrixInverse.elements), PA = P.A, IA = I.A, WA = W.A, n = pa.count, pm = P.m, wm = W.m, rd = (A, e, m) => { const v = A[e]; if (!m) return v; const q = v / m; return q < -1 ? -1 : q; };
  let cx = 0, cy = 0, cz = 0, R = -1;
  for (let i = 0, p = P.at, q = I.at, w = W.at; i < n; i++, p += P.st, q += I.st, w += W.st) {
    let x = PA[p], y = PA[p + 1], z = PA[p + 2]; if (pm) { x /= pm; y /= pm; z /= pm; if (x < -1) x = -1; if (y < -1) y = -1; if (z < -1) z = -1; }
    if (on.length) { let u = 0, v = 0, t = 0; for (const [r, k] of on) { const e = r.at + i * r.st, a = rd(r.A, e, r.m), b = rd(r.A, e + 1, r.m), c = rd(r.A, e + 2, r.m); if (rel) { u += a * k; v += b * k; t += c * k; } else { u += (a - x) * k; v += (b - y) * k; t += (c - z) * k; } } x += u; y += v; z += t; }
    const bx = B[0] * x + B[4] * y + B[8] * z + B[12] * 1, by = B[1] * x + B[5] * y + B[9] * z + B[13] * 1, bz = B[2] * x + B[6] * y + B[10] * z + B[14] * 1, bw = B[3] * x + B[7] * y + B[11] * z + B[15] * 1; let tx = 0, ty = 0, tz = 0;
    for (let j = 0; j < 4; j++) { let k = WA[w + j]; if (k === 0) continue; if (wm) { k /= wm; if (k < -1) k = -1; } const e = IA[q + j] * 16; tx += (M[e] * bx + M[e + 4] * by + M[e + 8] * bz + M[e + 12] * bw) * k; ty += (M[e + 1] * bx + M[e + 5] * by + M[e + 9] * bz + M[e + 13] * bw) * k; tz += (M[e + 2] * bx + M[e + 6] * by + M[e + 10] * bz + M[e + 14] * bw) * k; }
    const d = 1 / (V[3] * tx + V[7] * ty + V[11] * tz + V[15]), X = (V[0] * tx + V[4] * ty + V[8] * tz + V[12]) * d, Y = (V[1] * tx + V[5] * ty + V[9] * tz + V[13]) * d, Z = (V[2] * tx + V[6] * ty + V[10] * tz + V[14]) * d;
    if (R < 0) { cx = X; cy = Y; cz = Z; R = 0; continue; }
    const dx = X - cx, dy = Y - cy, dz = Z - cz, l2 = dx * dx + dy * dy + dz * dz; if (l2 > R * R) { const l = Math.sqrt(l2), h = (l - R) * 0.5, f = h / l; cx += dx * f; cy += dy * f; cz += dz * f; R += h; }
  }
  if (this.boundingSphere === null) this.boundingSphere = new THREE.Sphere(); this.boundingSphere.center.set(cx, cy, cz); this.boundingSphere.radius = R;
};
'''
put('src/main.js', rep(s,a,new+a)); print('B laid')
