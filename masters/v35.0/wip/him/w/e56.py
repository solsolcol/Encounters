import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; assert s.count(a)==n,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("float back = smoothstep(-0.035, -0.105, p.z) * smoothstep(-0.36, -0.12, p.y) * smoothstep(0.30, 0.20, p.y) * smoothstep(0.27, 0.12, abs(p.x)), side = smoothstep(-0.105, -0.175, p.x) * smoothstep(-0.13, 0.03, p.y) * smoothstep(0.32, 0.20, p.y), m",
  "float back = (1.0 - smoothstep(-0.105, -0.035, p.z)) * smoothstep(-0.36, -0.12, p.y) * (1.0 - smoothstep(0.20, 0.30, p.y)) * (1.0 - smoothstep(0.12, 0.27, abs(p.x))), side = (1.0 - smoothstep(-0.175, -0.105, p.x)) * smoothstep(-0.13, 0.03, p.y) * (1.0 - smoothstep(0.20, 0.32, p.y)), m"),
 ("  function dust(k) { DUST.k.value = k; if (!(k > 0)) return; if (DUST.b === undefined) { DUST.b = P.bone[Object.keys(P.bone).find(n => /Spine2$/.test(n))] || P.bone[Object.keys(P.bone).find(n => /Spine1$/.test(n))] || null; if (DUST.b) { const now = P.group.rotation.y; DUST.q.copy(DUST.b.getWorldQuaternion(new THREE.Quaternion()).invert()).multiply(new THREE.Quaternion().setFromAxisAngle(UP, now)); } }\n    if (!DUST.b) { DUST.k.value = 0; return; }",
  "  /* (how his chest lies in its bone is read once, on his stand) */\n  function chestRoom() { if (DUST.b !== undefined) return; DUST.b = P.bone[Object.keys(P.bone).find(n => /Spine2$/.test(n))] || P.bone[Object.keys(P.bone).find(n => /Spine1$/.test(n))] || null; if (!DUST.b) return; K.pose(P, 'Rest', 1, true, null, 0, 0); P.group.updateWorldMatrix(true, true); DUST.q.copy(DUST.b.getWorldQuaternion(new THREE.Quaternion()).invert()).multiply(new THREE.Quaternion().setFromAxisAngle(UP, P.group.rotation.y)); }\n  function dust(k) { DUST.k.value = DUST.b ? k : 0; if (!(DUST.k.value > 0)) return;"),
 ("if (M.sit > 0.004) { seats(); soles(); }", "if (M.sit > 0.004) { seats(); soles(); } if (OWN && M.dust > 0) chestRoom();"),
])
