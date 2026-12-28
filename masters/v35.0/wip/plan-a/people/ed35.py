import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"X.rushes = v > 4 && Math.hypot(vx - S.vx, vy - S.vy, vz - S.vz) < 0.5 * v;","X.rushes = (v > 4 && Math.hypot(vx - S.vx, vy - S.vy, vz - S.vz) < 0.5 * v) || (X.rushes && v > 0.05 && v <= Math.hypot(S.vx, S.vy, S.vz) + 0.05);      /* (to its end: one that slows is not put somewhere, it stops) */")
save('index.mjs',s); print('thirtyfive')
