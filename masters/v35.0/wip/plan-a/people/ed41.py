import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
# (a) a rush is the BODY going, not its group alone (a take held by the hips has its group flung about under a man who stands)
s=ed(s,"X.rushes = (v > 4 && Math.hypot(vx - S.vx, vy - S.vy, vz - S.vz) < 0.5 * v) ||","X.rushes = (v > 4 && Math.hypot(vx - S.vx, vy - S.vy, vz - S.vz) < 0.5 * v && goesToo(X, d, v)) ||")
s=ed(s,"  function held(X, d, cut) {\n","  /* (and it is they who go, not only what they are hung on: a take held by the hips has its group flung about under somebody who stands) */\n  function placeOf(X) { _p.copy(X.hips.position); for (let i = X.over.length - 1; i >= 0; i--) { const o = X.over[i]; if (o.matrixAutoUpdate) o.updateMatrix(); _p.applyMatrix4(o.matrix); } return _p.applyMatrix4(X.group.matrix); }\n  const goesToo = (X, d, v) => { const H = X.hl; if (!H || !H.on) return true; placeOf(X); return Math.hypot(_p.x - H.hx, _p.z - H.hz) > 0.5 * v * d; };\n  /* (what was given to the hips is given back all at once as they begin to be carried: the same body in the same place, so what the easing remembers of the two is moved with them, and no leap is seen) */\n  function rebase(X, px, pz) { const E = X.eb; if (!E || !E.seen || (!px && !pz)) return; _m4.copy(X.group.matrix); for (const o of X.over) _m4.multiply(o.matrix); _m4.invert(); _g.set(0, 0, 0).applyMatrix4(_m4); _h.set(px, 0, pz).applyMatrix4(_m4).sub(_g); E.hS.add(_h); E.hD.add(_h); for (const v of [E.gS, E.gD]) { v.x -= px; v.z -= pz; } }\n  function held(X, d, cut) {\n")
s=ed(s,"x = G.position.x, z = G.position.z; _p.copy(X.hips.position); for (let i = X.over.length - 1; i >= 0; i--) { const o = X.over[i]; if (o.matrixAutoUpdate) o.updateMatrix(); _p.applyMatrix4(o.matrix); } _p.applyMatrix4(G.matrix);","x = G.position.x, z = G.position.z; placeOf(X);")
s=ed(s,"far = !X.carried && !X.o.seat && r > 0.2 && r < 1.5; S.not = false; S.px = far ? _p.x - x : 0; S.pz = far ? _p.z - z : 0; S.on = true; }","far = !X.carried && !X.o.seat && r > 0.2 && r < 1.5; S.not = false; if (!cut && S.on && !far) rebase(X, S.px, S.pz); S.px = far ? _p.x - x : 0; S.pz = far ? _p.z - z : 0; S.on = true; }")
save('index.mjs',s); print('forty-one')
