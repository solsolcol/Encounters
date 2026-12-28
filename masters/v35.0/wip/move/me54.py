"""me54.py <a c_zzface.js>: WHERE THE EYES GO WHEN THEY GO TO HIM: to Master Zavier's own face, or to where he stands; never to `camera`, which is the picture's lens now (28 Dec 2026: Aunty Mala looked into the lens at 31.2 s); and in the opening the eyes go to whom the head has been given (ringAims)"""
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,w):
    global s
    if s.count(a)!=1: sys.exit(f'{w}: found {s.count(a)} times')
    s=s.replace(a,b)
if 'const me54' in s:      # (laid already: only what came later)
    if "e.to === 'plate'" not in s: rep("e.to === 'road' || e.to === 'us' ? 'ahead'","e.to === 'road' || e.to === 'us' || e.to === 'plate' ? 'ahead'",'plate')
    open(p,'w',encoding='utf-8').write(s); print('laid (already there, with the plate)'); sys.exit(0)
rep("    const at54 = (n, at) => (at !== 'ahead' && ((at !== 'me' && headPt54(cast[at])) || lens54())) || ahead54(cast[n]);",
"""    /* (28 Dec 2026: "him" was the lens: right while every picture was his own eyes'. A film is a list of shots now, taken from anywhere, and whoever looked at him looked at the viewer. His own face where he has a body in the picture; else where he stands: at the supper heAt (c_yfilm.js), in the others the film's own eye, which goes on under the shots) */
    const me54 = () => { const H = headPt54(cast.zavier); if (H) return H; if (!film54) return lens54(); if (film54.name === 'open') { const h = heAt(film54.t, film54.T); return [h[0], 1.62, h[1]]; } const p = yaw.position; return [p.x, p.y, p.z]; };
    const at54 = (n, at) => (at !== 'ahead' && ((at !== 'me' && headPt54(cast[at])) || me54())) || ahead54(cast[n]);""",'at54')
rep("      for (const n of NINE) { const weak = (t) =>","""      /* (at the supper each has somebody to look at in every second, and the head has been given it: c_yfilm.js ringAims. The eyes go there too, a moment before it) */
      const HEAD = name === 'open' ? ringAims(T) : null;
      for (const n of NINE) { if (HEAD && HEAD[n] && HEAD[n].length) { const L = [[-1e4, 'ahead']]; for (const e of HEAD[n]) { const at = e.to == null || e.to === 'road' || e.to === 'us' || e.to === 'plate' ? 'ahead' : e.to; if (L[L.length - 1][1] !== at) L.push([Math.max(e.t, L[L.length - 1][0] + 0.05), at]); } M[n] = { seq: L }; continue; }
        const weak = (t) =>""",'seq')
# (ending D: from the second each has come round to Uncle Benny on the road their eyes are on him, till the village; they had looked "ahead", which swings with a head that is ahead of its body: four glances there and back. Only where MOVE's c_yfilm.js beside this file says when: SEES54)
import os
yf=os.path.join(os.path.dirname(os.path.abspath(p)),'c_yfilm.js')
if os.path.exists(yf) and 'RUNS54' in open(yf,encoding='utf-8').read():
    rep("        M[n] = { seq: L }; }\n","        if (name === 'D' && SEES54[n] != null) { const s = SEES54[n], r = Math.min(s - 0.1, RUNS54(n)), e = T.village, was = L.filter(q => q[0] <= e).pop(); L.splice(0, L.length, ...L.filter(q => q[0] < r), [r, 'ahead'], [s, 'benny'], [e, was ? was[1] : 'ahead'], ...L.filter(q => q[0] > e)); }      // (who runs looks where he runs, not at who shouts; and once they have seen him go down: him, till the village)\n        M[n] = { seq: L }; }\n",'D')
open(p,'w',encoding='utf-8').write(s); print('laid')
