# mend27.py <folder>/ : a crowd's driver, of which nobody reads a bone before it is drawn, has only the arm being laid worked out on the way; who is hidden, and a driver not posed again, is not walked
import sys
R=sys.argv[1]
def edit(p,pairs):
    s=open(R+p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,a[:110],s.count(a)); s=s.replace(a,b)
    open(R+p,'w',encoding='utf-8').write(s); print('edited',p,len(pairs))
edit('masters/v26.0/parts/c_cast.js',[
# --- who is not walked
("P.group.visible = false; (o.parent || world).add(P.group);\n      people.push(P);\n",
 "P.group.visible = false; (o.parent || world).add(P.group);\n      people.push(P); restsUnseen(P);\n"),
("    function mkPerson(key, x, z, ry, o = {}) {\n",
 """    /* (v34.0, 24 Dec 2026, H-SPEED) WHO IS PUT AWAY IS NOT WALKED. The place of every bone in the scene is gone through on every drawing, shown or not: of this chapter's 4,650 things 2,300 are bones of people who are put away, and 1,700 a crowd's drivers'. In a film and in play a hidden person's are left alone until he is
       shown again or somebody asks for one (the engine knows by itself which places have grown old), and a driver's until it has been posed again */
    function restsUnseen(P) { const g = P.group, go = g.updateMatrixWorld; P.posed = true;
      g.updateMatrixWorld = function (all) { if (!all && (P.driver ? P.lazy && !P.posed : !this.visible)) { const st = getState(); if (st === 'play' || st === 'cine') return; } P.posed = false; go.call(this, all); }; }
    function mkPerson(key, x, z, ry, o = {}) {
"""),
("    function poseNow(P, wdt) {\n        armsBack(P);\n","    function poseNow(P, wdt) {\n        P.posed = true; armsBack(P);\n"),
("P.cur = name; P.filmT = t; armsBack(P); personSettle(P); P.mixer.update(0);\n","P.cur = name; P.filmT = t; P.posed = true; armsBack(P); personSettle(P); P.mixer.update(0);\n"),
# --- a driver's arms, and nothing else of it, worked out as they are laid
("b.quaternion.copy(M[j]).slerp(_hdQ, kk); });\n      H.bones[0].updateWorldMatrix(false, true);\n","b.quaternion.copy(M[j]).slerp(_hdQ, kk); });\n      if (!P.driver) H.bones[0].updateWorldMatrix(false, true);\n"),
("        R.up.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(R.sup);\n        R.cl.updateWorldMatrix(false, true);\n",
 "        R.up.quaternion.copy(R.cl.quaternion).invert().multiply(R.scl).multiply(R.sup);\n        if (!P.driver) R.cl.updateWorldMatrix(false, true);\n"),
("    const armBad = new Set();\n    function armHinge(a, target, pdir) {\n",
 """    const armBad = new Set();
    /* (v34.0, H-SPEED: NOBODY READS A BONE OF A CROWD'S DRIVER BEFORE IT IS DRAWN. So while its arms are laid (`lean`) only the bones from its body to the hand are worked out, once each: 25 places an arm where the whole body, the arm and its fifteen finger bones were gone through ten times over, 250. The numbers are the same to the last bit) */
    let lean = false; const _wqV = new THREE.Vector3(), _wqS = new THREE.Vector3(), worldQuat = (b, q) => { if (lean) { b.matrixWorld.decompose(_wqV, q, _wqS); return q; } return b.getWorldQuaternion(q); };
    function armDown(a, from) { if (!a.path) { a.path = []; for (let b = a.hand; b; b = b.parent) { a.path.unshift(b); if (b === a.up) break; } } let on = false; for (const b of a.path) { on = on || b === from; if (on) b.updateWorldMatrix(b === a.up && from === a.up && !a.upSet, false); } }
    function armHinge(a, target, pdir) {
"""),
("      a.up.updateWorldMatrix(true, true);\n      a.up.getWorldPosition(_ahS); a.fore.getWorldPosition(_ahE); a.hand.getWorldPosition(_ahW);\n      const la = _ahS.distanceTo(_ahE), lb = _ahE.distanceTo(_ahW);\n",
 "      if (lean) { a.upSet = false; armDown(a, a.up); _ahS.setFromMatrixPosition(a.up.matrixWorld); _ahE.setFromMatrixPosition(a.fore.matrixWorld); _ahW.setFromMatrixPosition(a.hand.matrixWorld); }\n      else { a.up.updateWorldMatrix(true, true); a.up.getWorldPosition(_ahS); a.fore.getWorldPosition(_ahE); a.hand.getWorldPosition(_ahW); }\n      const la = _ahS.distanceTo(_ahE), lb = _ahE.distanceTo(_ahW);\n"),
("_ahQ.setFromRotationMatrix(_ahM); a.up.parent.getWorldQuaternion(_ahQp); a.up.quaternion.copy(_ahQ.premultiply(_ahQp.invert()));\n      a.up.updateWorldMatrix(false, true);\n",
 "_ahQ.setFromRotationMatrix(_ahM); worldQuat(a.up.parent, _ahQp); a.up.quaternion.copy(_ahQ.premultiply(_ahQp.invert()));\n      if (!lean) a.up.updateWorldMatrix(false, true);\n"),
(".multiply(G.rest);\n      a.fore.updateWorldMatrix(false, true);\n    }\n",".multiply(G.rest);\n      if (lean) { a.upSet = true; armDown(a, a.up); } else a.fore.updateWorldMatrix(false, true);\n    }\n"),
("      if (!(share > 0.001)) return;\n      P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_rhQ);\n      for (const sd in RH.R) { const a = A[sd], r = RH.R[sd];\n",
 "      if (!(share > 0.001)) return;\n      lean = P.driver; if (lean) for (const sd in RH.R) if (!A[sd].hinge) lean = false;\n      if (!lean) P.group.updateWorldMatrix(true, true); P.group.getWorldQuaternion(_rhQ);\n      for (const sd in RH.R) { const a = A[sd], r = RH.R[sd];\n"),
("_hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);\n        a.hand.parent.getWorldQuaternion(_hq2); a.hand.quaternion.copy(_hq2.invert().multiply(_hq)); a.hand.updateWorldMatrix(false, true);\n        if (r.fing.length) {",
 "_hm.multiply(_hm2); _hq.setFromRotationMatrix(_hm);\n        worldQuat(a.hand.parent, _hq2); a.hand.quaternion.copy(_hq2.invert().multiply(_hq)); if (!lean) a.hand.updateWorldMatrix(false, true);\n        if (r.fing.length) {"),
("F.b.quaternion.copy(F.q).slerp(_rhT, share); }\n          a.up.updateWorldMatrix(false, true); }\n","F.b.quaternion.copy(F.q).slerp(_rhT, share); }\n          if (!lean) a.up.updateWorldMatrix(false, true); }\n"),
("          for (const F of r.fol) { if (!F.on) { F.q.copy(F.b.quaternion); F.on = true; } F.b.quaternion.copy(F.q).premultiply(_rhT); } } }\n    }\n",
 "          for (const F of r.fol) { if (!F.on) { F.q.copy(F.b.quaternion); F.on = true; } F.b.quaternion.copy(F.q).premultiply(_rhT); } } }\n      lean = false;\n    }\n"),
])
