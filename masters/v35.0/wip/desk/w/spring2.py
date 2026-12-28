p='src/people/index.mjs'; s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("if (!X.first) { if (Math.abs(r) / d > HEADQ) S.h = (S.h || 0) + r; if (S.h) {",
    "if (!X.first) { const r0 = S.r0 || 0, leapt = Math.abs(r / d - r0) > HEADQ; if (leapt) S.h = (S.h || 0) + r; if (!leapt || S.lp) S.r0 = r / d; S.lp = leapt; if (S.h) {")
rep("S.was = y; S.e = S.w = 0; S.h = S.hv = 0; return; } if (d < 1e-4)","S.was = y; S.e = S.w = 0; S.h = S.hv = S.r0 = 0; S.lp = false; return; } if (d < 1e-4)")
rep("{ S.e = S.w = 0; S.h = S.hv = 0; return; }      // (a jump","{ S.e = S.w = 0; S.h = S.hv = S.r0 = 0; S.lp = false; return; }      // (a jump")
i=s.index("What a turn\n     quicker than a head goes (HEADQ"); j=s.index("the head there at once) */",i)
s=s[:i]+"""What such a
     leap (its pace changed by more than HEADQ, 240 degrees a second, in one picture) leaves the head behind by is `h`, spent on a spring that never goes past its mark (HEADW: 33 degrees in a third of a second, six a picture at the most). A turn that gathers its pace, however quick, is as it was: """+s[j:]
open(p,'w',encoding='utf8').write(s); print('laid')
