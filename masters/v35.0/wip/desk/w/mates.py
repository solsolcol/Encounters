import sys
p=sys.argv[1]; s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("let mate = null, wm = 0; if (more > 1e-3 || moreA > 1e-3) { for (const k in X.w) if (k !== n && X.w[k] > Math.max(0.01, wm)) { wm = X.w[k]; mate = k; } } const CM = mate && clipOf(THREE, X, mate), BM = CM && byBone(CM), tm = CM ? X.acts[mate].time : 0, km = CM ? wm / (wm + ww) : 0;",
    "const mates = []; if (more > 1e-3 || moreA > 1e-3) { let all = ww; for (const k in X.w) if (k !== n && X.w[k] > 0.01) { const K = clipOf(THREE, X, k); if (K) { all += X.w[k]; mates.push([byBone(K), X.acts[k].time, X.w[k] / all]); } } }      // (every take that is on them, crossed as the mixer crosses them. With the greater one alone, what they have more than it changed sides half way through a cross-fade of two standing takes, and somebody coming round on the spot hopped back by fourteen degrees: episode 3 chapter 3's staff man, 28 Dec 2026)\n   ")
rep("if (CM) { const o = BM.get(q.b); _m1.fromArray(q.at.evaluate(t)); if (o) _m1.slerp(_m2.fromArray(o.at.evaluate(tm)), km); _m1.invert().multiply(q.b.quaternion); }",
    "if (mates.length) { _m1.fromArray(q.at.evaluate(t)); for (const [by, tm, km] of mates) { const o = by.get(q.b); if (o) _m1.slerp(_m2.fromArray(o.at.evaluate(tm)), km); } _m1.invert().multiply(q.b.quaternion); }")
rep("q.b.quaternion.slerp(CM ? _m2.copy(_r).multiply(_m1) : _r, mq);","q.b.quaternion.slerp(mates.length ? _m2.copy(_r).multiply(_m1) : _r, mq);")
open(p,'w',encoding='utf8').write(s); print('laid')
