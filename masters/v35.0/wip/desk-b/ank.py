# ank.py <tree>/ : how high an ankle stands over the floor: each person's own number, as they stand, not the lowest seen so far
import sys,os
R=sys.argv[1]; p=R+'masters/v33.0/parts/b_worldz_people.js'; s=open(p,encoding='utf-8').read()
def one(a,b):
    global s; assert s.count(a)==1,(a[:90],s.count(a)); s=s.replace(a,b)
one("const PLWHO = { p55cheryl: { cloth: [0.42, 1.5, 1.9, 0.135] }, p55zav: { fringe: [0.55, 0.026, 0.050, 0.052, 0.070] } };",
    "const PLWHO = { p55cheryl: { cloth: [0.42, 1.5, 1.9, 0.135], ank: 0.129 }, p55zav: { fringe: [0.55, 0.026, 0.050, 0.052, 0.070], ank: 0.178 }, p55clerk: { ank: 0.120 }, p55drv: { ank: 0.147 } };")
one("How high a person's ankle stands over the sole is read as they stand (the lower of the two, never under 7 cm); a shoe is a capsule",
    "How high a person's ankle stands over the floor as they stand is their own number, the lower of the two (PLWHO `ank`, measured by tools/gpu/q/feet.js. It was read here, the lowest seen in the sitting so far: one deep step in an earlier film, and his white shoes had no shade under them for the rest of the night, 24 Dec 2026); a shoe is a capsule")
one("      const low = Math.min(V[0].y, V[2].y) - y; if (low > 0.07 && low < 0.26) F.ank = F.seen ? Math.min(F.ank, low) : low; F.seen = true;\n","")
one("F = P.plF = { J, q, u: m.uniforms, toe, ank: 0.09 }; }\n",
    "const W = PLWHO[P.key.replace(/h$/, '')]; F = P.plF = { J, q, u: m.uniforms, toe, ank: (W && W.ank) || 0.13 }; if (!W || !W.ank) console.warn('[shade] nobody has measured how high the ankle of ' + P.key + ' stands over the floor (PLWHO)'); }\n")
open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print('the ankle: their own number')
