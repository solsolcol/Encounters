import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('arms.mjs')
s=ed(s,"map(z => z[0] * sg), 0.96)","map(z => z[0] * sg), 0.86)")      # (a fold of the shirt is no rib)
# the upper arm: until the elbow lies at the ribs, cloth against cloth, or less where the hand is still off the thigh then
s=ed(s,"ribs = clamp((Z.ribs + Z.re - Z.at) * one / Lu, -0.05, 0.32), oT = Math.asin(ribs),","oE = Math.asin(clamp((Z.ribs + Z.re * 0.75 - Z.at) * one / Lu, -0.05, 0.3)), oH = ((Z.thigh + Z.rh - Z.at) * one + (o.gap ?? 0.015)) / (Lu + Lf), oT = Math.min(oE, Math.max(oE - 0.055, oH)),")
# what an arm asked for when it last hung quietly is there again as it comes down
s=ed(s,"const s = Z.s || (Z.s = [0, 0, 0, 0, 0, 0, 0, 0]), at1 = k > 0.5 && (cut || s.on !== true), go = (j, to, w1) => { if (at1) { s[j] = to; s[j + 1] = 0; } else if (k > 0.25) { lead(s[j], s[j + 1], to, w1, d); s[j] = O[0]; s[j + 1] = O[1]; } return s[j] * k; };",
"const s = Z.s || (Z.s = [0, 0, 0, 0, 0, 0, 0, 0]), at1 = k > 0.5 && cut, slow = 4 + 6 * c01(X.how.stand), go = (j, to, w1) => { if (at1) { s[j] = to; s[j + 1] = 0; } else if (k > 0.1) { lead(s[j], s[j + 1], to, w1, d); s[j] = O[0]; s[j + 1] = O[1]; } else if (Z.mem) { s[j] = Z.mem[j >> 1]; s[j + 1] = 0; } return s[j] * k; };")
s=ed(s,"const t1 = go(4, turn, 4), t2 = go(6, fore, 4); if (at1 || cut) s.on = at1;","const t1 = go(4, turn, slow), t2 = go(6, fore, slow); if (k > 0.98 && X.how.stand > 0.95) { const e = Z.mem || (Z.mem = [s[0], s[2], s[4], s[6]]), z = 1 - Math.exp(-d / 0.3); for (let j = 0; j < 4; j++) e[j] += (s[j * 2] - e[j]) * z; }")
save('arms.mjs',s); print('thirtytwo')
