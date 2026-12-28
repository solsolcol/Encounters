import sys,os
R=sys.argv[1].rstrip('/')+'/'
p=R+'src/people/himself.mjs'; s=open(p,encoding='utf-8').read()
a="const A = at(g.f), B = at(g.t), want = y + SOLE[g.s].toe; if (B.y > want - 0.003) continue; const L = A.distanceTo(B), s = (want - A.y) / L; if (s <= -0.999) continue;"
b="const A = at(g.f), B = at(g.t), S = SOLE[g.s], L = A.distanceTo(B), TIP = 0.075, u = Math.min(0.999, (A.y - y - S.toe + TIP * (S.up - S.toe) / L) / (L + TIP)), s = -u; if ((A.y - B.y) / L < u + 0.02) continue;      /* (`TIP`: the shoe goes on so far before the toe's own joint: how steeply it may point down with its tip still on the floor) */ "
assert s.count(a)==1; s=s.replace(a,b); open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('ok')
