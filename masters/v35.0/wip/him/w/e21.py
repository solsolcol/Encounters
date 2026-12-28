import sys,re
R=sys.argv[1].rstrip('/')+'/'
p=R+'src/people/himself.mjs'; s=open(p,encoding='utf-8').read()
i=s.index("  const LOW = { k: 0, seg: null }; function raised(k)"); j=s.index("\n",i)
s=s[:i]+"""  const LOW = { k: 0 }; function raised(k) { const S = P.self; if (!S || !S.level) return; const d = k - LOW.k, L = P.lv && P.lv[0]; if (Math.abs(d) < 0.004 && S.level.some(q => q[0] === 'eyeWideLeft')) return; LOW.k = k; for (const n of ['eyeWideLeft', 'eyeWideRight']) { const q = S.level.find(a => a[0] === n); if (q) q[1] = k; else S.level.push([n, k]); for (const o of L || []) if (o.morphTargetDictionary && n in o.morphTargetDictionary && o.morphTargetInfluences) o.morphTargetInfluences[o.morphTargetDictionary[n]] += d; } }      /* (on the face as it lies: it is never laid a second time for it. Two pictures of one moment from two heights had it laid three times over, each with the others a step on, and his eyes ran away to one side) */"""+s[j:]
a="if (raised(k)) { const F = cast(); if (F && film) F.film('zavier', film.T, film.t, film.name); } }"; assert s.count(a)==1; s=s.replace(a,"raised(k); }")
open(p,'w',encoding='utf-8').write(s); print('ok himself')
p=R+'masters/v32.0/parts/c_zzahim.js'; s=open(p,encoding='utf-8').read()
a="[T.later + 2.3, { cut: false, go: [[T.later + 2.6, HX + 0.4, 1.7], [T.later + 4.6, HX - 0.75, -0.55]] }]"; assert s.count(a)==1
s=s.replace(a,"[T.later + 2.0, { cut: false, go: [[T.later + 2.25, HX + 0.4, 1.7], [T.later + 4.05, HX - 0.75, -0.55]] }]")
a="[[T.morning, { x: HX - 3.85, z: 0.05, ry: Math.PI,"; assert s.count(a)==1; s=s.replace(a,"[[T.morning, { x: HX - 3.78, z: 0.0, wall: 0.2, ry: Math.PI,")
open(p,'w',encoding='utf-8').write(s); print('ok zzahim')
p=R+'src/people/him.mjs'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:140]); s=s.replace(a,b)
one("function nearest(x, z, u0, v0, G, Q) { for (const f of [1, 0.6, 0.25]) { const w = N.wall * f,","function nearest(x, z, u0, v0, G, Q) { const wall = S.m && S.m.x != null && S.m.wall != null ? S.m.wall : N.wall;      /* (`wall`: how near a wall a mark stands him, metres from his middle) */ for (const f of [1, 0.6, 0.25]) { const w = wall * f,")
open(p,'w',encoding='utf-8').write(s); print('ok him')
