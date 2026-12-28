import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
g=load('gait.mjs')
g=ed(g,"people walk over a leg some ten to fifteen degrees short of straight","people walk over a leg some ten degrees short of straight")
g=ed(g,"room(X.leg[d[0] ? 0 : 1], 0.986)","room(X.leg[d[0] ? 0 : 1], 0.9945)")
save('gait.mjs',g)
f=load('feet.mjs')
f=ed(f,"const len = (h.distanceTo(k) + k.distanceTo(a)) * 0.975,","const len = (h.distanceTo(k) + k.distanceTo(a)) * (X.o.knee ? 0.99 : 0.975),")
f=ed(f,"    else if (!X.con && !walks) {","    /* (a walk on straight legs, `knee`: a first step, a short one, one held where it came down reaches less far than the take's own, and the hips need not go down for it: up by what the legs that are down leave, slowly) */\n    else if (X.con && X.o.knee && X.pc) { let up = 9; for (const i of T2) { if (!F.f[i].down) continue; const l = X.leg[i]; at(l.up, h); at(l.fore, k); at(l.foot, a); const len = (h.distanceTo(k) + k.distanceTo(a)) * 0.99, x = W[i].bx + W[i].ox - h.x, z = W[i].bz + W[i].oz - h.z; up = Math.min(up, W[i].by + W[i].oy + Math.sqrt(Math.max(0, len * len - x * x - z * z)) - h.y - (X.pc.up || 0)); } ty = up < 9 ? Math.max(0, Math.min(0.035, up)) : F.H[1] - (F.tall || 0); }\n    else if (!X.con && !walks) {")
save('feet.mjs',f); print('forty-three')
