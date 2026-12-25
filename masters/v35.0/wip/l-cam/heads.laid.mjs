/* heads.mjs · EVERYBODY'S EYES, FOUND IN THE BODIES THEMSELVES. A film's lens is set by where somebody's eyes stand (docs/research/V34.0-LENS.md); the finale's three people have theirs read off their own files by hand (EYEHB). An older chapter's thirty have not, and need not: a body says it itself. Its bones say which way is up (hips to head)
   and which way it faces (from one shoulder to the other); the points of its skin that its head's bone carries say how far the crown is above that bone and the nose before it; and the eyes stand a little under half way up from the one and a little behind the other (read against the finale's own: within a centimetre). Read once a body, the first time a film looks at it */
const HEAD = /head/i, NOT_HEAD = /end|top|front|gear|phone|light|band|lamp|scarf|hair/i, HIPS = /hips|pelvis/i, CHEST = /chest|spine[_ .]?0?[23]\b|spine2/i, ARM = { l: /left[_ .]?(arm|shoulder|upper_?arm|clavicle)|(arm|shoulder|clavicle)[_.]l(?![a-z])|(^|[_ .:])l[_ .]?(arm|shoulder|upper_?arm|clavicle)/i, r: /right[_ .]?(arm|shoulder|upper_?arm|clavicle)|(arm|shoulder|clavicle)[_.]r(?![a-z])|(^|[_ .:])r[_ .]?(arm|shoulder|upper_?arm|clavicle)/i };
export const EYE = { UP: 0.47, IN: 0.030, TOP: [0.17, 0.25], FULL: 0.252 };      // (a share of the crown's height over the bone; metres behind the nose's tip; how high a crown is believed: hair and helmets stand higher; how high a grown person's stands, their hair on it: Cheryl's, between Zavier's 0.274 and the clerk's 0.238)
export function headsOf(THREE, scene) {
  const known = new WeakMap(), M = new THREE.Matrix4(), v = new THREE.Vector3(), w = new THREE.Vector3();
  const at = (inv) => new THREE.Vector3().setFromMatrixPosition(M.copy(inv).invert()), snap = (q) => { q.normalize(); const a = [Math.abs(q.x), Math.abs(q.y), Math.abs(q.z)], i = a.indexOf(Math.max(...a)); if (a[i] > 0.9) q.set(i === 0 ? Math.sign(q.x) : 0, i === 1 ? Math.sign(q.y) : 0, i === 2 ? Math.sign(q.z) : 0); return q; };
  /* what a skin says at a glance: whose head it has, and where that head's bone stood as it was bound */
  const glance = (mesh, i) => ({ bone: mesh.skeleton.bones[i], inv: mesh.skeleton.boneInverses[i], i, mesh, eye: null, tall: 1, pieces: null });
  /* and what has to be measured, the first time somebody is looked at (or under the curtain: `warm`): a few thousand of its points */
  function measure(H) {
    const sk = H.mesh.skeleton, B = sk.bones, I = sk.boneInverses, find = (re) => B.findIndex(b => re.test(b.name)), hip = find(HIPS), l = find(ARM.l), r = find(ARM.r), ch = find(CHEST); H.hb = at(H.inv);
    H.u = snap(hip >= 0 ? H.hb.clone().sub(at(I[hip])) : new THREE.Vector3(0, 1, 0)); H.f = l >= 0 && r >= 0 ? snap(at(I[l]).sub(at(I[r])).cross(H.u)) : new THREE.Vector3(0, 0, 1); H.chest = ch >= 0 ? { bone: B[ch], inv: I[ch] } : null; H.top = H.nose = H.n = 0;
    const g = H.mesh.geometry, P = g.attributes.position, S = g.attributes.skinIndex, W = g.attributes.skinWeight, Q = []; if (P && S && W) { const step = Math.max(1, Math.floor(P.count / 4000)); for (let k = 0; k < P.count; k += step) { let q = 0; for (let c = 0; c < 4; c++) if (S.getComponent(k, c) === H.i) q += W.getComponent(k, c); if (q < 0.5) continue;
      v.fromBufferAttribute(P, k).applyMatrix4(H.mesh.bindMatrix).sub(H.hb); const a = v.dot(H.u), b = v.dot(H.f); Q.push([a, b, Math.sqrt(Math.max(0, v.lengthSq() - a * a - b * b))]); if (a > H.top) H.top = a; H.n++; } }
    for (const [a, b, c] of Q) if (a > 0.05 * H.top && a < 0.62 * H.top && c < 0.2 * H.top && b > H.nose) H.nose = b;
    M.multiplyMatrices(H.bone.matrixWorld, H.inv); H.scale = w.copy(H.u).applyMatrix4(M).sub(v.set(0, 0, 0).applyMatrix4(M)).length() || 1;
  }
  /* everybody with a head in the scene now. A body in several pieces, or drawn from several skins by its distance, is one person: whichever was measured first speaks for it */
  function list() { const by = new Map(); scene.traverse(o => { if (!o.isSkinnedMesh || !o.skeleton) return; let H = known.get(o); if (H === undefined) { const i = o.skeleton.bones.findIndex(b => HEAD.test(b.name) && !NOT_HEAD.test(b.name)); H = i < 0 ? null : glance(o, i); known.set(o, H); } if (!H) return; const L = by.get(H.bone); if (L) L.push(H); else by.set(H.bone, [H]); });
    const out = []; for (const L of by.values()) { const H = L.find(q => q.eye) || L[0]; H.pieces = L; out.push(H); } return out; }
  const up = (m) => { for (let q = m; q; q = q.parent) if (!q.visible) return false; return true; }, seen = (H) => up(H.bone) && (H.pieces || [H]).some(p => up(p.mesh));
  /* where somebody's eyes are now (between them), and which way the face looks */
  function eyes(H, out) {
    const F = out.f || (out.f = new THREE.Vector3()), p = out.p || (out.p = new THREE.Vector3());
    if (!H.eye) { let top = 0, nose = 0; H.bone.updateWorldMatrix(true, false); for (const q of [H, ...(H.pieces || []).filter(x => x !== H)].slice(0, 6)) { measure(q); top = Math.max(top, q.top * q.scale); nose = Math.max(nose, q.nose * q.scale); if (nose > 0.05 && top > 0.15 && q.n > 40) break; } if (!H.hb) measure(H);
      const s = H.scale, crown = Math.max(EYE.TOP[0], Math.min(EYE.TOP[1], top || 0.21)); H.tall = Math.max(0.6, Math.min(1.15, (top || EYE.FULL) / EYE.FULL)); H.eye = new THREE.Vector3().copy(H.hb).addScaledVector(H.u, EYE.UP * crown / s).addScaledVector(H.f, Math.max(0.03, (nose > 0.05 && nose < 0.22 ? nose : 0.125) - EYE.IN) / s); }
    H.bone.updateWorldMatrix(true, false); M.multiplyMatrices(H.bone.matrixWorld, H.inv); p.copy(H.eye).applyMatrix4(M); F.copy(H.f).applyMatrix4(M).sub(v.set(0, 0, 0).applyMatrix4(M)).normalize(); return out;
  }
  /* which way the body stands under it (radians, as a group's own turn): half its head's, half its chest's */
  function heading(H) { eyes(H, (H._o = H._o || {})); let x = H._o.f.x, z = H._o.f.z; if (H.chest) { H.chest.bone.updateWorldMatrix(true, false); M.multiplyMatrices(H.chest.bone.matrixWorld, H.chest.inv); w.copy(H.f).applyMatrix4(M).sub(v.set(0, 0, 0).applyMatrix4(M)).normalize(); x += w.x; z += w.z; } return Math.atan2(x, z); }
  /* under the curtain: everybody measured, so that no film measures anybody on screen */
  function warm() { const L = list(), o = {}; for (const H of L) eyes(H, o); return L.length; }
  return { list, seen, eyes, heading, warm };
}
