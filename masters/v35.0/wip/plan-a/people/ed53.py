import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
r=load('rock.mjs')
r=ed(r,"    /* (a chapter that changes a take, or its place in it, in one picture leaps in what is to be taken down as well","""    /* (`knee`: who talks on bent knees stands up as they talk: the hips are carried up by what both legs still have to give, four and a half centimetres at the most, slowly) */
    if (X.o.knee) { let up = 0.045; for (const l of X.leg) { v3.setFromMatrixPosition(l.up.matrixWorld); a3.setFromMatrixPosition(l.fore.matrixWorld); b3.setFromMatrixPosition(l.foot.matrixWorld); const len = (v3.distanceTo(a3) + a3.distanceTo(b3)) * 0.985, x = b3.x - v3.x, z = b3.z - v3.z; up = Math.min(up, Math.sqrt(Math.max(0, len * len - x * x - z * z)) - (v3.y - b3.y)); } up = Math.max(0, up); S.tall = cut || !S.on || S.tall == null ? up : S.tall + (up - S.tall) * (1 - Math.exp(-d / 0.25)); } else S.tall = 0;
    /* (a chapter that changes a take, or its place in it, in one picture leaps in what is to be taken down as well""")
r=ed(r,".addScaledVector(upv, K * rise);",".addScaledVector(upv, K * (rise + S.tall / sc));")
r=ed(r,"upv = V(), fwd = V(),","upv = V(), a3 = V(), b3 = V(), fwd = V(),")
save('rock.mjs',r)
s=load('index.mjs')
s=ed(s,"by as much as that leg is short of straight, moment by moment of the step (gait.mjs tallOf); the feet stay where they are","by as much as that leg is short of straight, moment by moment of the step (gait.mjs tallOf); and who stands and talks on bent knees stands up (with `rock`); the feet stay where they are")
save('index.mjs',s); print('fifty-three')
