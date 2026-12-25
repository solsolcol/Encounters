import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"the feet, the head and the breath are what is left to lay (e5c4's nine).\n","the feet, the head and the breath are what is left to lay. WHO ASKS SO, AND FOR NONE OF THE LATER WORDS (rock, knee, arms), IS LAID TO THE LAST BIT AS THE LIBRARY'S FIRST FOUR PIECES LAID THEM (`X.first`): e5c4's nine were judged and went live with those (build 237).\n")
s=ed(s,"stepping: 0, low: { a: 0.08, t: 0.02 }, sway: o.sway, gait: null };","stepping: 0, low: { a: 0.08, t: 0.02 }, sway: o.sway, gait: null, first: o.pace === false && !o.rock && !o.knee && !o.arms };")
s=ed(s,"X.did = false; rushes(X, d, c); held(X, d, c); softly(X, d, c);","X.did = false; if (!X.first) { rushes(X, d, c); held(X, d, c); } softly(X, d, c);")
s=ed(s,"if (Math.abs(g) > Math.abs(S.e) && g * S.e > 0) { g = S.e; S.w = g / d; }","if (X.first ? Math.abs(g) > Math.abs(S.e) : Math.abs(g) > Math.abs(S.e) && g * S.e > 0) { g = S.e; if (!X.first) S.w = g / d; }")
save('index.mjs',s)
f=load('feet.mjs')
f=ed(f,"let UPX = UP; const longOf = () => { const s = h.distanceTo(k) + k.distanceTo(a); return Math.min(","let UPX = UP, FIRST = false; const longOf = () => { const s = h.distanceTo(k) + k.distanceTo(a); return FIRST ? s * UP : Math.min(")
f=ed(f,"UPX = X.o.knee ? 0.9945 : UP;","UPX = X.o.knee ? 0.9945 : UP; FIRST = !!X.first;")
f=ed(f,"v1 = X.con ? m / d :","v1 = X.con || FIRST ? m / d :")
save('feet.mjs',f); print('forty-eight')
