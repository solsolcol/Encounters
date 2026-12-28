import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('arms.mjs')
if "0.5 * c01(X.how.walk)" not in s: s=ed(s,"(1 - smo(c01((bend - 0.75) / 0.55)))","(1 - smo(c01((bend - 0.75 - 0.5 * c01(X.how.walk)) / 0.55)))")
s=ed(s,"const s = Z.s || (Z.s = [0, 0, 0, 0, 0, 0, 0, 0]), go = (j, to) => { if (cut || Z.s.fresh !== false) { s[j] = to; s[j + 1] = 0; } else { lead(s[j], s[j + 1], to, 16, d); s[j] = O[0]; s[j + 1] = O[1]; } return s[j]; };",
"const s = Z.s || (Z.s = [0, 0, 0, 0, 0, 0, 0, 0]), at1 = k > 0.5 && (cut || s.on !== true), go = (j, to, w1) => { if (at1) { s[j] = to; s[j + 1] = 0; } else if (k > 0.25) { lead(s[j], s[j + 1], to, w1, d); s[j] = O[0]; s[j + 1] = O[1]; } return s[j] * k; };      // (kept as it was while the arm does something else, its angles then being no hanging arm's)")
s=ed(s,"const a1 = out + go(0, (o1 - out) * k), b1 = fw + go(2, (f1 - fw) * k);","const a1 = out + go(0, o1 - out, 14), b1 = fw + go(2, f1 - fw, 14);")
s=ed(s,"const t1 = go(4, turn * k), t2 = go(6, fore * k); s.fresh = false;","const t1 = go(4, turn, 4), t2 = go(6, fore, 4); if (at1 || cut) s.on = at1;")
s=ed(s,"a1, lat(t.copy(E).addScaledVector(w, Lf).sub(mid), sg)];","a1, lat(t.copy(E).addScaledVector(w, Lf).sub(mid), sg), t1, t2, Z.ribs * one, Z.thigh * one, Z.at * one, Z.re * one, Z.rh * one];")
save('arms.mjs',s)
s=load('index.mjs')
if "a.slice()" not in s: s=ed(s,"arms: X.hang0 ? X.hang0.told || null : null,","arms: X.hang0 && X.hang0.told ? X.hang0.told.map((a) => a.slice()) : null,")
save('index.mjs',s); print('twentynine')
