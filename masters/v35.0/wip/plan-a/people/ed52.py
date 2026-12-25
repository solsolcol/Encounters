import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"    if (walks) V.t = V.s = 9;\n","")
s=ed(s,"V.t = 0; const shut = put && !leapt; if (shut) V.s = 0; else if (leapt) V.s = 9;","V.t = 0; const shut = put && !leapt; V.s = leapt ? 9 : 0;")
s=ed(s,"if (shut) V.o[i].set(0, 0, 0); if (!E.main[i]) return;","V.o[i].set(0, 0, 0); if (!E.main[i]) return;")
s=ed(s,"if (shut) { turnFrom(b.quaternion, V.q1[i], V.o[i]); if (V.o[i].length() > 0.6) V.o[i].set(0, 0, 0); } });","if (!leapt) { turnFrom(shut ? b.quaternion : V.p1[i], V.q1[i], V.o[i]); if (V.o[i].length() > 0.6) V.o[i].set(0, 0, 0); } });")
s=ed(s,"if (shut) V.ho.subVectors(V.h1, E.hips.position); if (V.ho.length()","V.ho.set(0, 0, 0); if (!leapt) V.ho.subVectors(V.h1, shut ? E.hips.position : V.g1); if (V.ho.length()")
s=ed(s,"(1 - 0.65 * S.rd)","(1 - 0.15 * S.rd)")
save('index.mjs',s); print('fifty-two')
