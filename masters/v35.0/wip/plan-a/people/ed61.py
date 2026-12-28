# ed61.py: in a chapter's cross-fade the greater take changes hands half way: that is no change of take for the easing (it held the pose a frame and let go: a hitch in the middle of every fade whose arms go quicker than nine degrees a picture). Only a take put on at once is
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("const S = X.qk || (X.qk = { n: null, W: {} }), W = X.w; if (cut) S.n = null; else if (d > 1e-4) {","const S = X.qk || (X.qk = { n: null, W: {}, put: false }), W = X.w, n0 = S.n; S.put = false; if (cut) S.n = null; else if (d > 1e-4) { for (const n in W) if (Math.abs(W[n] - (S.W[n] ?? W[n])) > 0.6) S.put = true;")
rep("&& kindOf(n) === 'stand') S.n = n; } }","&& kindOf(n) === 'stand') S.n = n; } if (S.n && S.n !== n0) S.put = true; }")
rep("LIST.length = 0; LIST.push(X); L.easePeople(","LIST.length = 0; LIST.push(X); if (!X.first && X.eb && !(X.qk && X.qk.put)) X.eb.cur = X.cur; /* (in a cross-fade the greater take changes hands half way: no change of take for the easing) */ L.easePeople(")
open(p,'w',encoding='utf-8').write(s); print('ed61')
