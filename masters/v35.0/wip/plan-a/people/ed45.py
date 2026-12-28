import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"\n     knee  [none]    true:","\n     ends  [none]    true: a take that has run out, and is held on its last picture by a film that says no more, goes over into how they stand (their own standing take, going on): nobody stands as still as a photograph, a hand in the air\n     knee  [none]    true:")
s=ed(s,"  /* the spine, the neck and the head, one under the other from the hips up,","""  /* ---- a take that has run out (25 Dec, the sergeant's judge, of both versions: "from 3 to 7 he is as still as a photograph", "the left arm bent and the hand held in the air by the hip, on nothing"): a tenth of a second after its last picture they begin to go over into how they stand, in eight tenths; and out of it in four as the next one begins. Only at a take's own end: one stopped in the middle
     of itself is stopped on purpose; and only somebody who stands */
  function ended(X, d, cut) {
    if (!X.o.ends) return; const S = X.en || (X.en = { n: null, at: 0, held: 0, k: 0, t: 0, r: null }); let n = null, w = 0; for (const k in X.w) if (X.w[k] > w) { w = X.w[k]; n = k; }
    const act = n && X.acts[n], C = act && w > 0.9 && kindOf(n) === 'stand' && !X.carried ? clipOf(THREE, X, n) : null, rn = restOf(X, null), out = !!C && !!rn && rn !== n && act.time >= C.t1 - 0.04 && S.n === n && act.time === S.at; S.n = n; S.at = act ? act.time : 0; S.held = out ? S.held + d : 0;
    const on = S.held > 0.1; if (cut) S.k = on ? 1 : 0; else S.k = c01(S.k + (on ? d / 0.8 : -d / 0.4)); if (!(S.k > 0)) { S.r = null; return; } const T = clipOf(THREE, X, S.r || rn); if (!T) return; if (!S.r) { S.r = rn; S.t = Math.max(0, (X.acts[rn].time || 0) - T.t0); } S.t = (S.t + d) % T.len; const k = smo(S.k); X.did = true;
    for (const q of T.Q) q.b.quaternion.slerp(T.turn(q, S.t, _r), k); if (T.H) { const h = X.hips.position; T.hipsAt(S.t, _e); h.x += (_e.x - h.x) * k; h.y += (_e.y - h.y) * k; h.z += (_e.z - h.z) * k; }
  }
  /* the spine, the neck and the head, one under the other from the hips up,""")
s=ed(s,"paced(X, d, c); if (X.o.ease !== false)","paced(X, d, c); ended(X, d, c); if (X.o.ease !== false)")
save('index.mjs',s); print('forty-five')
