import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
i=s.index("  /* the model's own root, under its group"); j=s.index("\n",s.index("  function rootOf(X, d) {",i))
s=s[:i]+"""  /* the model's own root, under its group (each take stands a little elsewhere on it): one that goes on as it went, carrying them, or going over with two takes that cross while the hips go back by as much, is no leap for the easing */
  function rootOf(X, d) { const E = X.eb, r = E && E.root; if (!r || !E.seen || !(d > 1e-4)) { X.rtv = 0; return; } _p.subVectors(r.position, E.rS); const m = _p.length(), was = X.rtv || 0; X.rtv = m; if (Math.abs(m - was) > 0.006 + 0.5 * was) return; if (m > 0.02 && E.hips && E.hk != null && E.hS.distanceTo(E.hips.position) * E.hk < 0.3 * m) E.rD.add(_p); E.rS.copy(r.position); }"""+s[j:]
s=ed(s,"if (!(k > 0) || !X.leg) { FEET.forget(X); return; }","if (!(k > 0) || !X.leg || (X.rs && X.how.walk < 0.5 && Math.hypot(X.rs.vx, X.rs.vz) > 2)) { FEET.forget(X); return; }")
save('index.mjs',s)
f=load('feet.mjs')
f=ed(f," if (!cut && X.rs) { f.vx = X.rs.vx; f.vz = X.rs.vz; } }"," }")
save('feet.mjs',f); print('thirtyone')
