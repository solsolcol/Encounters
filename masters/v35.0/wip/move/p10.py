# p10.py: ending D: he begins to get up as the lens steps back, so all of it is inside the picture
R='/tmp/claude-0/s/917798009212/scratchpad/ag/move/tree/masters/v27.0/parts/'; f='c_ufilm.js'; s=open(R+f,encoding='utf-8').read()
def rep(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
rep("          if (t > E.rise + UP_AT) { const up = t - E.rise - UP_AT; put(P, KR.x + CLEAR_R * smo(c01((up - 0.95) / 1.3)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));      // (v35.0: once he is up: over his rise it took him out at the picture's edge, near enough to the lens to hide his teacher)\n            const it = 2 + (t - E.rise - 3.6) * 0.35;",
    "          if (t > E.rise + UP_AT + 0.3) { const up = t - E.rise - UP_AT - 0.3; put(P, KR.x + CLEAR_R * smo(c01((up - 0.8) / 1.3)), KR.z, faceTo(KR.x, KR.z, CHAIR.x, CHAIR.z + 0.2));      // (v35.0: up as the lens steps back from them, on his feet for his own word; and clear of the wheel once he is up: over his rise that took him out at the picture's edge, near enough to the lens to hide his teacher)\n            const it = 2 + (t - E.rise - 3.6) * 0.35;")
i=s.index("if (!malaCall(P, t, E.Rv, SECS.rv4R1 || 4.6, 'Stand_and_Chat', 'Idle_3', it))\n              pose(P, 'Idle_3', it, true, 'kneelhold', 1 - smo(c01((t - E.rise - UP_AT) / 1.2))", s.index("const KR = KNEEL_R; stoolTo(t < 5.4 ? 1 : 4);"))
a="1 - smo(c01((t - E.rise - UP_AT) / 1.2))"; j=s.index(a,i); s=s[:j]+"1 - smo(c01(up / 1.1))"+s[j+len(a):]
open(R+f,'w',encoding='utf-8').write(s); print('laid')
