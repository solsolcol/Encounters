import os,sys
D=sys.argv[1]+'/'
f='index.mjs'; s=open(D+f,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:110],s.count(a)); s=s.replace(a,b)
ed("px: 0, pz: 0, on: false, by: new THREE.Vector3() })","px: 0, pz: 0, on: false })")
ed("if (cut || !S.on || X.carried || X.o.seat) { S.px = S.pz = 0; S.on = true; }","if (cut || !S.on || X.carried || X.o.seat) { const far = !X.carried && !X.o.seat && Math.hypot(_p.x - x, _p.z - z) > 0.2; S.px = far ? _p.x - x : 0; S.pz = far ? _p.z - z : 0; S.on = true; }")
ed("S.hz = _p.z; S.by.set(0, 0, 0); if (!S.px && !S.pz) return;","S.hz = _p.z; if (!S.px && !S.pz) return;")
ed("_p.applyMatrix4(_m4.invert()); S.by.subVectors(_p, X.hips.position); X.hips.position.copy(_p);","X.hips.position.copy(_p.applyMatrix4(_m4.invert()));")
ed("if (more > 1e-3) { const B = X.hl.by; h.x += (x + B.x - h.x) * more; h.y += (y + B.y - h.y) * more; h.z += (z + B.z - h.z) * more; }","if (more > 1e-3) { h.x += (x - h.x) * more; h.y += (y - h.y) * more; h.z += (z - h.z) * more; }")
ed("Their place is then taken where the body is: the way between is given to the hips, the body where it was to the\n     last hair,","Their place is then taken under the body (from the cut on, for one whose take stands a hand's length off its mark or more): the way between is given to the hips, the body where it was to the\n     last hair,")
open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f); print('fourteen')
