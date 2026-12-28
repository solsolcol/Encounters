# ed57.py: a fade quicker than a fifth of a second is a change in one picture: gone over to as one (his first step of a turn, put on in an eighth of a second, threw his foot a hand's length in three pictures); and a take left in the middle of its own step puts that foot down
import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
rep("  function goesOn(X, d, cut, was) {","""  /* (a take put on in less than a fifth of a second is on them from its first picture: what is left between it and them is then let go of below, as with any change in one picture. Never a walk, which is let in by how fast they go) */
  function quicken(X, d, cut) {
    const S = X.qk || (X.qk = { n: null, W: {} }), W = X.w; if (cut) S.n = null; else if (d > 1e-4) { if (S.n && (!(W[S.n] > (S.W[S.n] || 0) + 1e-4) || W[S.n] > 0.985)) S.n = null; if (!S.n) for (const n in W) { const w0 = S.W[n]; if (w0 != null && w0 < 0.05 && W[n] < 0.985 && (W[n] - w0) / d > 5 && kindOf(n) === 'stand') S.n = n; } }
    for (const n in W) S.W[n] = W[n]; const n = S.n, C = n && clipOf(THREE, X, n); if (!C) return; const t = X.acts[n].time; for (const q of C.Q) q.b.quaternion.fromArray(q.at.evaluate(t)); if (C.H) X.hips.position.fromArray(C.H.evaluate(t)); for (const k in W) W[k] = k === n ? 1 : 0; const h = X.how; h.sit = h.walk = h.down = 0; h.stand = X.steps && X.steps(n) ? 0 : 1; X.cur = n; X.did = true;
  }
  function goesOn(X, d, cut, was) {""")
rep("swung(X, d, c); } softly(X, d, c);","swung(X, d, c); quicken(X, d, c); } const c0 = X.cur0; X.cur0 = X.cur; softly(X, d, c);")
rep("L.easePeople(d, false, null, c); if (!X.first) goesOn(X, d, c, u0);","L.easePeople(d, false, null, c); if (!X.first) { const E = X.eb; if (E && E.u < 1 && E.u <= u0 && c0 && c0 !== X.cur && X.steps && X.acts[c0] && X.steps(c0)) E.T = Math.min(E.T, 0.5); goesOn(X, d, c, u0); }")
open(p,'w',encoding='utf-8').write(s); print('ed57')
