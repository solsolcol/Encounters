import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"     ends  [none]    true: a take that has run out, and is held on its last picture by a film that says no more, goes over into how they stand (their own standing take, going on): nobody stands as still as a photograph, a hand in the air\n","     ends  [none]    true: a take that has run out (held on its last picture, or its own last second standing still) goes over into how they stand, their own standing take going on: nobody stands as still as a photograph, a hand in the air\n")
i=s.index("  /* ---- a take that has run out (25 Dec,"); j=s.index("  /* the spine, the neck and the head, one under the other from the hips up,"); assert 0<i<j
s=s[:i]+"""  /* ---- a take that has run out (25 Dec, the sergeant's judge, of both versions: "from 3 to 7 he is as still as a photograph", "leans back ... a hand flat in the air, resting on nothing"): held on its last picture, or its keys standing still for the whole of its last second (Meshy's talking takes do). When not a joint of theirs has moved for a fifth of a second they begin to go
     over into how they stand, in eight tenths, their own standing take going on under them; and out of it in four as the next thing begins. Only somebody who stands */
  function ended(X, d, cut) {
    if (!X.o.ends) return; const S = X.en || (X.en = { Q: null, h: new THREE.Vector3(), held: 0, k: 0, t: 0, r: null }), B = S.B || (S.B = X.bones.filter(b => /(spine|neck|head|arm|leg|hips)/i.test(b.name))), H = X.hips.position; let far = cut || !S.Q ? 9 : S.h.distanceTo(H) * (S.hk || (S.hk = X.hips.parent.matrixWorld.getMaxScaleOnAxis() || 1)) * 8;
    if (!S.Q) S.Q = B.map(b => b.quaternion.clone()); else for (let i = 0; i < B.length; i++) { const q = B[i].quaternion, p = S.Q[i]; far = Math.max(far, 1 - Math.abs(q._x * p._x + q._y * p._y + q._z * p._z + q._w * p._w) > 6e-8 * Math.max(1, d * d * 900) ? 9 : 0); p.copy(q); } S.h.copy(H);
    if (d > 1e-4) S.held = far < 0.03 * Math.max(d, 1 / 60) && X.how.stand > 0.9 && !X.carried ? S.held + d : 0; const rn = S.held > 0.2 || S.k > 0 ? restOf(X, null) : null, on = S.held > 0.2 && !!rn && (X.w[rn] || 0) < 0.5; if (cut) S.k = 0; else S.k = c01(S.k + (on ? d / 0.8 : -d / 0.4)); if (!(S.k > 0) || !(S.r || rn)) { S.r = null; return; }
    if (!S.r) { S.r = rn; S.t = -1; } const T = clipOf(THREE, X, S.r); if (!T) return; S.t = S.t < 0 ? Math.max(0, (X.acts[S.r].time || 0) - T.t0) % T.len : (S.t + d) % T.len; const k = smo(S.k); X.did = true;
    for (const q of T.Q) q.b.quaternion.slerp(T.turn(q, S.t, _r), k); if (T.H) { T.hipsAt(S.t, _e); H.x += (_e.x - H.x) * k; H.y += (_e.y - H.y) * k; H.z += (_e.z - H.z) * k; }
  }
"""+s[j:]
save('index.mjs',s); print('forty-six')
