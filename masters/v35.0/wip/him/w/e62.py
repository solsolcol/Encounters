import sys,os
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('ok',f)
ed('src/people/himself.mjs',[
 ("  const soles = () => { if (SOLE.Left) return;","  /* A TOE THAT WOULD GO INTO THE FLOOR AS HE STOPS OR SETS OFF: between his walk and his stand a foot still in the air came down toe first, five centimetres into the tile for a third of a second. That foot alone is laid flatter, by its ankle, until its toe is where it is as he stands; given back as the legs are */\n  function tips(y) { legs(0); soles(); const G = P.hmL; if (!G || !SOLE.Left) return; const at = (b) => b.getWorldPosition(new THREE.Vector3()); for (const g of G) { const A = at(g.f), B = at(g.t), want = y + SOLE[g.s].toe; if (B.y > want - 0.003) continue; const L = A.distanceTo(B), s = (want - A.y) / L; if (s <= -0.999) continue; const h = new THREE.Vector3(B.x - A.x, 0, B.z - A.z); if (h.lengthSq() < 1e-5) h.set(Math.sin(P.group.rotation.y), 0, Math.cos(P.group.rotation.y)); h.normalize().multiplyScalar(Math.sqrt(1 - s * s)); h.y = s;\n    if (!P.hmLon) { for (const q of G) [q.u, q.k, q.f].forEach((b, i) => q.q[i].copy(b.quaternion)); P.hmLon = true; } const t = new THREE.Quaternion().setFromUnitVectors(B.sub(A).normalize(), h); g.f.parent.getWorldQuaternion(_r); g.f.quaternion.premultiply(_r).premultiply(t).premultiply(_r.invert()); g.f.updateWorldMatrix(false, true); } }\n  const soles = () => { if (SOLE.Left) return;"),
 ("+ s + 'Foot$').test(k))]; if (f) SOLE[s] = { up:","+ s + 'Foot$').test(k))], te = P.bone[Object.keys(P.bone).find(k => new RegExp('^(mixamorig:?)?' + s + 'ToeBase$').test(k))]; if (f) SOLE[s] = { toe: te ? te.getWorldPosition(new THREE.Vector3()).y - P.group.position.y : -9, up:"),
 ("if (sat && M.sit > 0.5) legs(smo((M.sit - 0.5) / 0.5), M.y);","if (sat && M.sit > 0.5) legs(smo((M.sit - 0.5) / 0.5), M.y); else if (go && !sat && !fl && !kn && !bk && M.walk < 0.996) tips(M.y);"),
 ("    if (M.sit > 0.004) { seats(); soles(); }","    if (M.sit > 0.004) { seats(); soles(); } else if (M.walk > 0.004) soles();"),
])
