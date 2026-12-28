# r2.py : e4c1's films: looks by their angle with the time they want, nobody seen facing the wrong way for one picture, a seated take's end eased onto its start
import sys, os; W=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,W); from people2 import PAIRS2, FRAME
R='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/t3/masters/up/e4c1/parts/'; F={}
def rep(f,a,b,n=1):
    s=F.get(f) or open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:110]); F[f]=s.replace(a,b)
C='cast.js'; M='films.js'; E='endings.js'
for a,b in PAIRS2: rep(C,a,b)
rep(E,*FRAME)
rep(M,"if (on) { P.lookAt = camera; P.neck = neck; P.lookW = 1; }","if (on) { P.lookAt = camera; P.neck = neck; P.lookHold = true; }")
rep(E,"cast.pong.neck = null; cast.pong.lookW = 1;","cast.pong.neck = null; cast.pong.lookHold = true;")
# ---- a take that goes round: its last half second goes over to its first picture
rep(C,"    const TWIST_FIX = {","""    /* (v35.0) A RESTING TAKE GOES ROUND WITHOUT A LEAP: its last picture is not its first (Pong's seat and the taxi uncle's: the head 2 cm aside in one
       picture, every 5.3 seconds, the lens on it with it), or somewhere in its middle two pieces of it were set together (Pong's seat at 2.67 s, and the taxi uncle's,
       which is the same take). The last half second of such a take goes over to its first picture, and over a join the way from four pictures before it to four after
       is gone in even steps; the file is never touched */
    const SEAMED = new WeakSet(), _smA = new THREE.Quaternion(), _smB = new THREE.Quaternion();
    function softSeam(clip, secs = 0.5) {
      if (!clip || SEAMED.has(clip) || !(clip.duration > secs * 3)) return; SEAMED.add(clip);
      const d = clip.duration, from = d - secs;
      const J = new Map(); let most = [];      // (where a join is: a picture that lies far off the middle of the two beside it, in any joint)
      for (const tr of clip.tracks) { const T = tr.times, v = tr.values; if (!/\\.quaternion$/.test(tr.name) || T.length < 40) continue; for (let i = 1; i < T.length - 1; i++) { _smA.set(v[i * 4 - 4], v[i * 4 - 3], v[i * 4 - 2], v[i * 4 - 1]); _smB.set(v[i * 4 + 4], v[i * 4 + 5], v[i * 4 + 6], v[i * 4 + 7]); _smA.slerp(_smB, 0.5); _smB.set(v[i * 4], v[i * 4 + 1], v[i * 4 + 2], v[i * 4 + 3]); const e = _smA.angleTo(_smB); if (e > (J.get(i) || 0)) J.set(i, e); } }
      const E = [...J.values()].sort((a, b) => a - b), mid = E[E.length >> 1] || 0; for (const [i, e] of J) if (e > 0.012 && e > 6 * mid) most.push(i);
      for (const i of most) for (const tr of clip.tracks) { const q = /\\.quaternion$/.test(tr.name), n = q ? 4 : /\\.position$/.test(tr.name) ? 3 : 0, T = tr.times, v = tr.values, a = i - 4, b = i + 4; if (!n || T.length < 40 || a < 0 || b >= T.length) continue;
        for (let j = a + 1; j < b; j++) { const k = (j - a) / (b - a), o = j * n; if (q) { _smA.set(v[a * 4], v[a * 4 + 1], v[a * 4 + 2], v[a * 4 + 3]); _smB.set(v[b * 4], v[b * 4 + 1], v[b * 4 + 2], v[b * 4 + 3]); _smA.slerp(_smB, k); v[o] = _smA.x; v[o + 1] = _smA.y; v[o + 2] = _smA.z; v[o + 3] = _smA.w; } else for (let c = 0; c < 3; c++) v[o + c] = v[a * 3 + c] + (v[b * 3 + c] - v[a * 3 + c]) * k; } }
      for (const tr of clip.tracks) { const q = /\\.quaternion$/.test(tr.name), n = q ? 4 : /\\.position$/.test(tr.name) ? 3 : 0, T = tr.times, v = tr.values; if (!n || T.length < 4) continue;
        const kOf = (t) => { const u = Math.min(1, Math.max(0, (t - from) / secs)); return u * u * (3 - 2 * u); };
        for (let i = 0; i < T.length; i++) { if (T[i] <= from) continue; const k = kOf(T[i]), o = i * n;
          if (q) { _smA.set(v[o], v[o + 1], v[o + 2], v[o + 3]); _smB.set(v[0], v[1], v[2], v[3]); _smA.slerp(_smB, k); v[o] = _smA.x; v[o + 1] = _smA.y; v[o + 2] = _smA.z; v[o + 3] = _smA.w; }
          else for (let j = 0; j < 3; j++) v[o + j] += (v[j] - v[o + j]) * k; } }
    }
    const TWIST_FIX = {""")
rep(C,"if (c) softenTwist(c, gltf.scene, bn, keep); }\n","if (c) softenTwist(c, gltf.scene, bn, keep); }\n        if (o.sit) softSeam(clips.find(x => x.name === o.sit));\n")
# ---- somebody the lens finds at a cut faces the way he goes from the first picture on
rep(M,"      if (v > 0.02) { const dx = f[0] - b[0], dz = f[1] - b[1];","      if (v > 0.02 || s > 0.001) { const dx = f[0] - b[0], dz = f[1] - b[1];      // (v35.0: `s`: on the cut's own picture he stood facing the way he had come)\n       ")
rep(E,"T.out + 0.3, T.out + 2.4, t, { ry:","T.out + 0.3, T.out + 2.4, t, { ry0: faceTo(RDOOR.x, RDOOR.z + 0.6, RDOOR.x - 0.3, RDOOR.z + 1.5), ry:")
# ---- the opening: down to his phone; to Pong at the wheel and back to the road
rep(M,"kd = smo(sgk(t, O.buzz + 0.15, O.o4b));\n          fLens(lp(isNarrow() ? 40 : 32, isNarrow() ? 62 : 54, k));","kd = smo(sgk(t, O.buzz + 0.05, O.o4b));\n          fLens(lp(lp(isNarrow() ? 40 : 32, isNarrow() ? 62 : 54, k), isNarrow() ? 50 : 42, kd));      // (v35.0: it closes to the message's own lens as the look goes down: it had sprung there on the next cut, 12 degrees from the same eye)")
rep(M,"          camAt(lp3(lp3(p0, p1, k), shopAt(0.4, 1.5, -2.04), kd), lp3(lp3(q0, q1, k), q2, kd));","          { const eL = lp3(lp3(p0, p1, k), shopAt(0.4, 1.5, -2.04), kd); camAt(eL, aimEase(eL, lp3(q0, q1, k), q2, kd)); }")
rep(M,"const tk = (t >= O.o6 + 3.4 && t < O.o6 + 7.4) ? smo(sgk(t, O.o6 + 3.4, O.o6 + 4.4)) * (1 - smo(sgk(t, O.o6 + 6.4, O.o6 + 7.4))) : 0;","const tk = smo(sgk(t, O.o6 + 3.1, O.o6 + 4.75)) * (1 - smo(sgk(t, O.o6 + 6.3, O.o6 + 7.95)));      // (v35.0: a turn of ninety degrees by its angle, over the time a head takes; slid from point to point it went round at 220 degrees a second)")
rep(M,"        camAt(cabEye(...CAB_EYE), lp3(road, face, tk));","        { const eC = cabEye(...CAB_EYE); camAt(eC, aimEase(eC, road, face, tk)); }")
# ---- the endings: the same turn in the pickup
rep(E,"const tk = (t > T.cab + 0.4 && t < T.cab + 4.6) ? smo(sgk(t, T.cab + 0.4, T.cab + 1.1)) * (1 - smo(sgk(t, T.cab + 3.9, T.cab + 4.6))) : 0;","const tk = smo(sgk(t, T.cab + 0.1, T.cab + 1.75)) * (1 - smo(sgk(t, T.cab + 3.45, T.cab + 5.1)));")
rep(E,"const tk = smo(sgk(t, T.cab + 0.4, T.cab + 1.1)) * (1 - smo(sgk(t, T.cab + 9.4, T.cab + 10.2)));","const tk = smo(sgk(t, T.cab + 0.1, T.cab + 1.75)) * (1 - smo(sgk(t, T.cab + 9.2, T.cab + 10.85)));")
rep(E,"        camAt(cabEye(...CAB_EYE), lp3(cabEye(-0.32, 1.45, -3.0), faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)), tk));","        { const eC = cabEye(...CAB_EYE); camAt(eC, aimEase(eC, cabEye(-0.32, 1.45, -3.0), faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)), tk)); }      // (v35.0: by its angle, over the time a head takes)")
rep(E,"        camAt(cabEye(...CAB_EYE), lp3(cabEye(-0.32, 1.45, -3.0), lp3(cabEye(0.447, 1.672, 0.015), faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)), 0.6), tk));","        { const eC = cabEye(...CAB_EYE); camAt(eC, aimEase(eC, cabEye(-0.32, 1.45, -3.0), lp3(cabEye(0.447, 1.672, 0.015), faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)), 0.6), tk)); }")
# ---- B: from Pong round to the master, and on
rep(E,"const k = smo(sgk(t, T.ask + 3.0, T.ask + 4.2));","const k = smo(sgk(t, T.ask + 2.9, T.ask + 4.6));")
rep(E,"camAt(eye, lp3(PONG_HEAD(), MASTER_HEAD(), k));","camAt(eye, aimEase(eye, PONG_HEAD(), MASTER_HEAD(), k));")
rep(E,"lp3([mh[0], mh[1] - 0.02, mh[2]], toDoor, g)","lp3([mh[0], mh[1] - 0.02 * k, mh[2]], toDoor, g)")
rep(E,"return RX0.base * c01((RX0.z1 + 1.2 - z) / 0.85);","return RX0.base * smo(c01((RX0.z1 + 1.2 - z) / 0.85));")
# ---- C: up too fast (the lens opens with him), down to the cup, the look back over his shoulder
rep(E,"          fLens(isNarrow() ? 64 : 58);\n          camAt([RX + 0.0, lp(1.0, 1.62, k), lp(0.0, 0.25, k)], lp3(MASTER_HEAD(), [RX + 0.06, 0.4, -1.03], smo(sgk(t, T.up + 0.6, T.up + 1.4))),","          fLens(lp(isNarrow() ? 34 : 28, isNarrow() ? 64 : 58, smo(sgk(t, T.up, T.up + 0.95))));      // (v35.0: it opens as he springs up; it had sprung thirty degrees wider in one picture, from the same eye)\n          camAt([RX + 0.0, lp(1.0, 1.62, k), lp(0.0, 0.25, k)], lp3(MASTER_HEAD(), [RX + 0.06, 0.4, -1.03], smo(sgk(t, T.up + 0.6, T.up + 1.7))),")
rep(E,"const sC = walkS(t, T.out, 1.75), vC = walkV(t, T.out, 1.75), a =","const sC = walkS(t, T.out, 1.7), vC = walkV(t, T.out, 1.7), a =")
rep(E,"smo(sgk(t, T.out + 3.4, T.out + 5.1)) * (1 - smo(sgk(t, T.out + 5.9, T.out + 7.6)))","smo(sgk(t, T.out + 2.95, T.out + 5.2)) * (1 - smo(sgk(t, T.out + 5.9, T.out + 8.25)))")
rep(E,"driveAt([[2.0, 13.6], [1.8, 16.2], [0.8, 18.5], [3.2, 19.8], [70, 19.6]], T.road,","driveAt([[CMP.PICKUP.x, CMP.PICKUP.z + 0.4], [CMP.PICKUP.x, CMP.PICKUP.z + 1.9], [1.75, 16.6], [0.8, 18.5], [3.2, 19.8], [70, 19.6]], T.road,")
rep(E,"camAt(cabEye(...CAB_EYE), cabEye(-0.3, 1.5, -3.0));","camAt(cabEye(...CAB_EYE), cabEye(-0.3, lp(1.42, 1.5, smo(sgk(t, T.road, T.road + 1.2))), -3.0));")
# ---- D: the turn to walk on
rep(E,"        fLens(isNarrow() ? 62 : 56);\n        const f = pathAhead(WALK_D, sE, 3.0)","        fLens(lp(isNarrow() ? 58 : 52, isNarrow() ? 62 : 56, smo(sgk(t, t1, t1 + 1.6))));\n        const f = pathAhead(WALK_D, sE, 3.0)")
rep(E,"const kt = smo(sgk(t, t1, t1 + 2.0)),","const kt = smo(sgk(t, t1, t1 + 2.25)),")
# ---- the coda's taxi: from the window to the windscreen and back
rep(E,"kk = smo(sgk(t, 1.0, 3.2)) * (1 - smo(sgk(t, 7.2, 9.0)));","kk = smo(sgk(t, 0.9, 3.2)) * (1 - smo(sgk(t, 6.9, 9.1)));")
rep(E,"if (isNarrow()) camAt(lp3([T0 - 0.36, 1.14, 0.5], [T0 - 0.2, 1.18, 0.42], kk), lp3([T0 - 1.2, 1.12, 0.3], [T0 + 0.78, 0.9, -2.42], kk));","if (isNarrow()) { const eT = lp3([T0 - 0.36, 1.14, 0.5], [T0 - 0.2, 1.18, 0.42], kk); camAt(eT, aimEase(eT, [T0 - 1.2, 1.12, 0.3], [T0 + 0.78, 0.9, -2.42], kk)); }")
rep(E,"else camAt([T0 - 0.36, 1.14, 0.5], lp3([T0 - 1.2, 1.12, 0.3], [T0 + 0.22, 1.3, -2.6], kk));","else camAt([T0 - 0.36, 1.14, 0.5], aimEase([T0 - 0.36, 1.14, 0.5], [T0 - 1.2, 1.12, 0.3], [T0 + 0.22, 1.3, -2.6], kk));")
for f,s in F.items(): open(R+f,'w',encoding='utf-8').write(s)
print('r2 laid')
