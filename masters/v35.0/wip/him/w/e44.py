import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("  const restNow = (t) => restAt(t,", """  /* HIS FEET ON THE GROUND, WHATEVER HE SITS ON (28 Dec 2026, two strangers of the opening: "under the table the young man has no feet, only empty cuffs. In a ghost story, that is a clue": he was set down eight centimetres too low and his shoes stood in the floor). A seat's height says where his hips are; from there each leg is laid to the ground by its own two bones, the knee kept on the side his take has it, the sole flat as when he stands. What it turned is given back before anything else is laid (as the chest's is) */
  const SOLE = {}; function legs(w, y) {
    const G = P.hmL || (P.hmL = ['Left', 'Right'].map(s => { const b = (n) => P.bone[Object.keys(P.bone).find(k => new RegExp('^(mixamorig:?)?' + s + n + '$').test(k))], o = { u: b('UpLeg'), k: b('Leg'), f: b('Foot'), t: b('ToeBase') }; return o.u && o.k && o.f && o.t ? Object.assign(o, { s, q: [o.u, o.k, o.f].map(() => new THREE.Quaternion()) }) : null; }).filter(Boolean));
    if (P.hmLon) { for (const g of G) [g.u, g.k, g.f].forEach((b, i) => b.quaternion.copy(g.q[i])); P.hmLon = false; } if (!(w > 0) || !SOLE.Left) return; P.hmLon = true;
    const at = (b) => b.getWorldPosition(new THREE.Vector3()), by = (b, q) => { b.parent.getWorldQuaternion(_r); b.quaternion.premultiply(_r).premultiply(q).premultiply(_r.invert()); b.updateWorldMatrix(false, true); }, g0 = new THREE.Quaternion().setFromAxisAngle(UP, P.group.rotation.y);
    for (const g of G) { [g.u, g.k, g.f].forEach((b, i) => g.q[i].copy(b.quaternion)); const S = SOLE[g.s], U = at(g.u), N = at(g.k), A = at(g.f), T = A.clone(); T.y = lp(A.y, y + S.up, w);
      const flat = S.q.clone(), toe = g.t.position.clone().normalize(), now = toe.clone().applyQuaternion(g.f.getWorldQuaternion(new THREE.Quaternion())).applyQuaternion(g0.clone().invert()), was = toe.clone().applyQuaternion(S.q); flat.premultiply(_q.setFromAxisAngle(UP, Math.atan2(now.x, now.z) - Math.atan2(was.x, was.z))).premultiply(g0);
      const a = U.distanceTo(N), b = N.distanceTo(A), D = T.clone().sub(U), d = Math.min(D.length(), (a + b) * 0.999), e = D.normalize(), side = N.clone().sub(U); side.addScaledVector(e, -side.dot(e)).normalize(); const c = Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))), K1 = U.clone().addScaledVector(e, a * c).addScaledVector(side, a * Math.sqrt(1 - c * c));
      by(g.u, new THREE.Quaternion().setFromUnitVectors(N.sub(U).normalize(), K1.clone().sub(U).normalize())); const N1 = at(g.k), A1 = at(g.f); by(g.k, new THREE.Quaternion().setFromUnitVectors(A1.sub(N1).normalize(), T.clone().sub(N1).normalize()));
      const f0 = g.f.getWorldQuaternion(new THREE.Quaternion()), f1 = f0.clone().slerp(flat, w); by(g.f, f1.multiply(f0.invert())); } }
  const soles = () => { if (SOLE.Left) return; K.pose(P, 'Rest', 1, true, null, 0, 0); P.group.updateWorldMatrix(true, true); const g0 = new THREE.Quaternion().setFromAxisAngle(UP, -P.group.rotation.y); for (const s of ['Left', 'Right']) { const f = P.bone[Object.keys(P.bone).find(k => new RegExp('^(mixamorig:?)?' + s + 'Foot$').test(k))]; if (f) SOLE[s] = { up: f.getWorldPosition(new THREE.Vector3()).y - P.group.position.y, q: f.getWorldQuaternion(new THREE.Quaternion()).premultiply(g0) }; } };
  const restNow = (t) => restAt(t,"""),
 ("    if (M.sit > 0.004) seats(); const kn", "    if (M.sit > 0.004) { seats(); soles(); } const kn"),
 ("K.back(P); chest(null); K.put(P, M.x, M.z, M.ry, M.y);", "K.back(P); legs(0); chest(null); K.put(P, M.x, M.z, M.ry, M.y);"),
 ("M.y + M.seat + 0.095 - h.hip : M.eye - 0.075 - h.y);", "M.y + M.seat + 0.17 - h.hip : M.eye - 0.075 - h.y);"),
 (": go ? tw : restNow(M.t)); P.group.updateWorldMatrix(true, true); chest(M.chest);", ": go ? tw : restNow(M.t)); P.group.updateWorldMatrix(true, true); if (sat && M.sit > 0.5) legs(smo((M.sit - 0.5) / 0.5), M.y); chest(M.chest);"),
])
