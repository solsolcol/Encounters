# A POINT OF A POSED BODY READ WHERE ITS NUMBERS LIE, for every chapter (25 Dec 2026, DESK B). python3 -I skinengine.py <tree/>
import sys
R = sys.argv[1]; p = R + 'src/main.js'; s = open(p, encoding='utf-8').read()
a = "const picsCopyOf = THREE.Texture.prototype.copy;\n"; assert s.count(a) == 1
s = s.replace(a, r"""/* v35.0 · A POINT OF A POSED BODY, READ WHERE ITS NUMBERS LIE (25 Dec 2026; the wait before an older chapter). A chapter seats a person, lays a hand on him and finds the ground under him by asking three for the points of his skin as he is posed, one after another, a hundred thousand of them; a ray cast at a
   body asks for three a triangle. For each three fetched twelve numbers through four calls apiece and wrote them into vectors to read them out again, and made each of its bones' products whole where three of their four rows are used. Here the same numbers are read from the file's own lists by three's own rule for each kind of
   number, and every sum is three's own, in its own order: the point is the same to the last bit (the engine's own test holds the two against each other over every kind of list; tools/probes/skinsame.mjs over every body of a chapter). A list of another kind, and a point asked for in four numbers, go three's own way */
const skinBone3 = THREE.SkinnedMesh.prototype.applyBoneTransform, skinWeigh3 = THREE.SkinnedMesh.prototype.normalizeSkinWeights;
let sbI = null, sbW = null, sbA = null, sbB = null;      // (the last lists read, and where their numbers lie: a body is read point after point)
THREE.SkinnedMesh.prototype.applyBoneTransform = function (i, target) {
  const t = this.geometry.attributes, ai = t.skinIndex, aw = t.skinWeight;
  if (sbI !== ai || !sbA || sbA.A !== ai.array) { sbI = ai; sbA = skinRow(ai, 4); } if (sbW !== aw || !sbB || sbB.A !== aw.array) { sbW = aw; sbB = skinRow(aw, 4); }
  const I = sbA, W = sbB; if (!I || !W || I.m || W.m === 32767 || W.m === 127 || target.isVector4) return skinBone3.call(this, i, target);
  const S = this.skeleton, B = this.bindMatrix.elements, V = this.bindMatrixInverse.elements, x = target.x, y = target.y, z = target.z, q = W.at + i * W.st, p = I.at + i * I.st, WA = W.A, IA = I.A;
  const bx = B[0] * x + B[4] * y + B[8] * z + B[12], by = B[1] * x + B[5] * y + B[9] * z + B[13], bz = B[2] * x + B[6] * y + B[10] * z + B[14], bw = B[3] * x + B[7] * y + B[11] * z + B[15]; let tx = 0, ty = 0, tz = 0;
  for (let j = 0; j < 4; j++) { let k = WA[q + j]; if (k === 0) continue; if (W.m) k /= W.m; const b = IA[p + j], a = S.bones[b].matrixWorld.elements, c = S.boneInverses[b].elements;
    const c0 = c[0], c1 = c[1], c2 = c[2], c3 = c[3], c4 = c[4], c5 = c[5], c6 = c[6], c7 = c[7], c8 = c[8], c9 = c[9], c10 = c[10], c11 = c[11], c12 = c[12], c13 = c[13], c14 = c[14], c15 = c[15];
    let u = a[0], v = a[4], w = a[8], o = a[12];
    tx += ((u * c0 + v * c1 + w * c2 + o * c3) * bx + (u * c4 + v * c5 + w * c6 + o * c7) * by + (u * c8 + v * c9 + w * c10 + o * c11) * bz + (u * c12 + v * c13 + w * c14 + o * c15) * bw) * k; u = a[1]; v = a[5]; w = a[9]; o = a[13];
    ty += ((u * c0 + v * c1 + w * c2 + o * c3) * bx + (u * c4 + v * c5 + w * c6 + o * c7) * by + (u * c8 + v * c9 + w * c10 + o * c11) * bz + (u * c12 + v * c13 + w * c14 + o * c15) * bw) * k; u = a[2]; v = a[6]; w = a[10]; o = a[14];
    tz += ((u * c0 + v * c1 + w * c2 + o * c3) * bx + (u * c4 + v * c5 + w * c6 + o * c7) * by + (u * c8 + v * c9 + w * c10 + o * c11) * bz + (u * c12 + v * c13 + w * c14 + o * c15) * bw) * k; }
  const d = 1 / (V[3] * tx + V[7] * ty + V[11] * tz + V[15]); target.x = (V[0] * tx + V[4] * ty + V[8] * tz + V[12]) * d; target.y = (V[1] * tx + V[5] * ty + V[9] * tz + V[13]) * d; target.z = (V[2] * tx + V[6] * ty + V[10] * tz + V[14]) * d;
  return target;
};
/* (and each point's four weights made to add up to one as a body lands, by the same sums on the same lists) */
THREE.SkinnedMesh.prototype.normalizeSkinWeights = function () {
  const a = this.geometry.attributes.skinWeight, W = skinRow(a, 4); if (!W || a.itemSize !== 4 || W.m === 32767 || W.m === 127 || !W.m && !(W.A instanceof Float32Array)) return skinWeigh3.call(this);
  const A = W.A, m = W.m; for (let i = 0, p = W.at, n = a.count; i < n; i++, p += W.st) { let x = A[p], y = A[p + 1], z = A[p + 2], w = A[p + 3]; if (m) { x /= m; y /= m; z /= m; w /= m; } const s = 1.0 / (Math.abs(x) + Math.abs(y) + Math.abs(z) + Math.abs(w));
    if (s !== Infinity) { x *= s; y *= s; z *= s; w *= s; } else { x = 1; y = z = w = 0; } if (m) { A[p] = Math.round(x * m); A[p + 1] = Math.round(y * m); A[p + 2] = Math.round(z * m); A[p + 3] = Math.round(w * m); } else { A[p] = x; A[p + 1] = y; A[p + 2] = z; A[p + 3] = w; } }
};
""" + a)
b = "window.__enc = { "; assert s.count(b) == 1
s = s.replace(b, "window.__enc = { skin3: { applyBoneTransform: skinBone3, normalizeSkinWeights: skinWeigh3 }, ")
open(p, 'w', encoding='utf-8').write(s); print('src/main.js')
