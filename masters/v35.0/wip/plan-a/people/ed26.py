import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
f=load('feet.mjs')
f=ed(f,"if (r > most) { const kx = (h.x - w.x) * (1 - most / r), kz = (h.z - w.z) * (1 - most / r); f.x += kx; f.z += kz; w.x += kx; w.z += kz; } }",
"if (r > most) { const m = r - most, v1 = X.con ? m / d : Math.min(m / d, (f.pull || 0) + 8 * d), k1 = v1 * d / r, kx = (h.x - w.x) * k1, kz = (h.z - w.z) * k1; f.pull = v1; f.x += kx; f.z += kz; w.x += kx; w.z += kz; } else f.pull = 0; }      /* (somebody standing whose hips a chapter lifts by a centimetre is a whole straight leg away from their foot: it is drawn in as quickly as a foot is drawn, never put there) */")
save('feet.mjs',f); print('twentysix')
