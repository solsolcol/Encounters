import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('arms.mjs')
i=s.index("      const s = Z.s || (Z.s = [0, 0, 0, 0, 0, 0])"); j=s.index("      const a1 = out +",i)
s=s[:i]+"""      /* (what is laid is let in and let go in a third of a second, however quickly an arm is thrown up; what it is stays as it last was while the arm does something else, its angles then being no hanging arm's; and is there again as it comes down) */
      const s = Z.s || (Z.s = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, k, 0]); if (cut) { s[10] = k; s[11] = 0; } else { lead(s[10], s[11], k, 9, d); s[10] = O[0]; s[11] = O[1]; } const K = c01(s[10]), slow = 4 + 6 * c01(X.how.stand), live = k > 0.1, quick = 20 + 70 * c01(X.how.walk), go = (j, to, w1) => { if (cut && k > 0.5) { s[j] = to; s[j + 1] = 0; } else if (live) { lead(s[j], s[j + 1], to, w1, d); s[j] = O[0]; s[j + 1] = O[1]; } else if (Z.mem && K < 0.03) { s[j] = Z.mem[j >> 1]; s[j + 1] = 0; } else s[j + 1] = 0; return s[j] * K; };
"""+s[j:]
s=ed(s,"const a1 = out + (o1 - out) * k, b1 = fw + (f1 - fw) * k,","const a1 = out + go(6, o1 - out, quick), b1 = fw + go(8, f1 - fw, quick),")
s=ed(s,"Z.mem = [s[0], s[2], s[4]]","Z.mem = [s[0], s[2], s[4], s[6], s[8]]"); s=ed(s,"for (let j = 0; j < 3; j++) e[j]","for (let j = 0; j < 5; j++) e[j]")
save('arms.mjs',s); print('thirtyfour')
