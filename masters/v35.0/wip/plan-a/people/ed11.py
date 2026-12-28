import os,sys
D=sys.argv[1]+'/'
f='rock.mjs'; s=open(D+f,encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(a[:110],s.count(a)); s=s.replace(a,b)
ed("({ ...e, ax: V(), up: V(), rv: V(), trunk:","({ ...e, ax: V(), up: V(), rv: V(), was: V(), e: V(), trunk:")
ed(".map(b => ({ b, rv: V() })) : [];",".map(b => ({ b, rv: V(), was: V(), e: V() })) : [];")
ed("    /* the hips aside, then the trunk over them:",
"""    /* (a chapter that changes a take, or its place in it, in one picture leaps in what is to be taken down as well: gone over to in a fifth of a second, as the easing goes over to the pose itself) */
    { const A = [...S.B, ...S.arms]; let m = Math.abs(off - S.off0) * sc / 0.004; for (const e of A) if (e.rv && (e.trunk !== false)) m += v3.subVectors(e.rv, e.was).length() / 0.012; const leapt = !cut && S.on && m > 3 * Math.max(0.5, d * 30), f = cut || !S.on ? 0 : Math.exp(-d / 0.13); S.eo = (leapt ? S.eo + S.off0 - off : S.eo || 0) * f; S.off0 = off; off += S.eo; for (const e of A) { if (e.trunk === false) continue; if (leapt) e.e.add(e.was).sub(e.rv); e.e.multiplyScalar(f); e.was.copy(e.rv); e.rv.add(e.e); } S.on = true; }
    /* the hips aside, then the trunk over them:""")
ed("S.q = cut ? still : c01(S.q + (still ? d / 1.2 : -d / 0.4)); const K = smo(c01((X.how.stand - 0.05) / 0.95)) * smo(S.q); if (!(K > 1e-3)) return false;","S.q = cut ? still : c01(S.q + (still ? d / 1.2 : -d / 0.4)); const K = smo(c01((X.how.stand - 0.05) / 0.95)) * smo(S.q); if (!(K > 1e-3)) { S.on = false; return false; } if (cut) S.on = false;")
ed("(X.rk = { q: 0, B: null })","(X.rk = { q: 0, B: null, off0: 0, eo: 0, on: false })")
open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f); print('eleven')
