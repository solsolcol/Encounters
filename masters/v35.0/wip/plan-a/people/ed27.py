import os,sys,re
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
i=s.index("  function rootOf(X, d) {"); j=s.index("\n",i)
s=s[:i]+"""  /* the model's own root, under its group (each take stands a little elsewhere on it): one that goes as it went, carrying them or going over from take to take, is no leap for the easing; one that is somewhere else in a picture is, whether the take has changed or not */
  function rootOf(X, d) { const E = X.eb, r = E && E.root; if (!r || !E.seen || !(d > 1e-4)) { X.rtv = 0; return; } _p.subVectors(r.position, E.rS); const m = _p.length(), was = X.rtv || 0; if (Math.abs(m - was) <= 0.006 + 0.5 * was) { E.rD.add(_p); E.rS.copy(r.position); } else if (E.cur === X.cur && m > 0.006 && !X.fast.test(X.cur)) E.cur = null; X.rtv = m; }"""+s[j:]
save('index.mjs',s)
f=load('feet.mjs')
# somebody whose feet are taken up while they are already going: a foot goes as they go, and is braked, not caught
f=ed(f,"if (!f.down) { f.u = 0.3; f.sp = 9; } }","if (!f.down) { f.u = 0.3; f.sp = 9; } if (!cut && X.rs) { f.vx = X.rs.vx; f.vz = X.rs.vz; } }")
save('feet.mjs',f); print('twentyseven')
