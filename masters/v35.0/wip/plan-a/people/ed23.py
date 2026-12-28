import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"stop = rv <= 0.08; S.top = Math.max(rv, (S.top || 0) * Math.exp(-d / 3));","stop = rv <= 0.08;")
s=ed(s,"    const walking = X.how.walk > 0.02 || X.o.soft === 2; S.n++;","    const walking = X.how.walk > 0.02 || X.o.soft === 2; S.n++; S.top = Math.max(rv, (S.top || 0) * Math.exp(-d / 3));")
s=ed(s,"meant = going && ww > 0.9 && vr < 0.05 && v < 0.05 && Math.abs(w) < 0.2,","meant = ((S.there = going && ww > 0.9 && S.r > 0.2 && vr < 0.05 && v < 0.05 && Math.abs(w) < 0.2 ? (S.there || 0) + d : 0) > 0.35 || (cut && S.there > 0)),")
save('index.mjs',s); print('twentythree')
