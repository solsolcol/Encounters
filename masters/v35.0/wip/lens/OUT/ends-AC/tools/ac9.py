# ac9.py: MOVE's recorded people in ending A (28 Dec 2026): what each does with his whole body, second by second
import os,shutil
A='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/'; S=A+'masters/v32.0/parts/'; B='/tmp/claude-0/s/917798009212/scratchpad/ag/move/takes/bodies/'
for n in ('jason','ryan','lily','rose','benny','desmond'):
    f=A+'assets/p54%s.glb'%n; shutil.copyfile(B+'p54%s.glb'%n,f+'.n'); os.replace(f+'.n',f)
def ed(p,L):
    s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(p[-22:],s.count(a),a[:140]); s=s.replace(a,b)
    open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print(p[-22:],len(L))
ed(S+'c_yphone.js',[
 ("function armOver(P, take, k, t) {","function armOver(P, take, k, t, only = null) {      // (`only`: of a take that is a whole body's, these bones: a back bent over a walk that is his own)"),
 ("L = T[take] || (T[take] = C.tracks.map(r => ({ b: P.bone[r.name.replace(/\\.quaternion$/, '')], f: r.createInterpolant() })).filter(q => q.b))","L = T[take] || (T[take] = C.tracks.filter(r => /\\.quaternion$/.test(r.name) && (!only || only.test(r.name))).map(r => ({ b: P.bone[r.name.replace(/\\.quaternion$/, '')], f: r.createInterpolant() })).filter(q => q.b))"),
])
ed(S+'c_yways.js',[
 ("for (const n of NINE) { const b = V[n] && V[n].stops54 != null ? V[n].stops54 : T.village + 1.6; W[n] =","for (const n of NINE) { if (k === 'A' && PLAYS_A.includes(n)) { W[n] = []; continue; } const b = V[n] && V[n].stops54 != null ? V[n].stops54 : T.village + 1.6; W[n] ="),
])
ed(S+'c_yhome.js',[
 ("NINE.forEach((n) => journeyF(cast[n], W[n], t)); waysLay('village', t, T, k);","NINE.forEach((n) => journeyF(cast[n], W[n], t)); if (k === 'A') playsA(T, t); waysLay('village', t, T, k);"),
 ("      const H = himHead(); if (k === 'C') boyAC(T, t);","      const H = himHead(); if (k === 'C') boyAC(T, t); if (k === 'A') playsA(T, t);"),
])
ed(S+'c_ymorning.js',[
 ("standF(P, S[0], S[1], S[2], t, (ROLES.ryan.use && ROLES.ryan.use.sit) || 'Chair_Sit_Idle_M');","standF(P, S[0], S[1], S[2], t, (k === 'A' && P.acts && P.acts.Seat_1 ? 'Seat_1' : null) || (ROLES.ryan.use && ROLES.ryan.use.sit) || 'Chair_Sit_Idle_M');"),
])
ed(S+'c_yfilm.js',[
 ("0, restSec(P, t)); else standF(P, x, z, out, t); boyA(T, t); return; }","0, restSec(P, t)); else standF(P, x, z, out, t); armOver(P, 'Down_Walk', 0.85 * smo(c01((t - T.hold) / 1.2)), t, /Spine|neck|Neck|Shoulder|Arm|Hand/); boyA(T, t); return; }"),
])
ed(S+'c_yzac.js',[
 ("P.group.rotation.y -= Math.PI * k; P.group.updateMatrixWorld(true);","P.group.rotation.y -= Math.PI * k; armOver(P, 'Back_Walk', k, t - T.js54A2 + 1.6, /Spine|neck|Neck|Shoulder|Arm|Hand/); P.group.updateMatrixWorld(true);"),
 ("    /* ---- A: AT THE VILLAGE. She has his hand;","""    /* ---- A: RECORDED PEOPLE (MOVE's takes, 28 Dec 2026: the CMU library, laid on these bodies): at the village she comes up to the boy and takes his hand; Jason wants to know, and is caught; Auntie Rose looks for something in her bag; Uncle Benny and Desmond listen. In his flat the boy stands ill, she waits, and tells him with her hands before her.
       [from, to, the take, the take's own second it begins at, how fast it goes, 1: round and round, how long it takes to come in and to go out] */
    const PLAYS_A = ['lily', 'jason', 'rose', 'ryan'], PLAYSA = new WeakMap();
    function playsOfA(T) { let W = PLAYSA.get(T); if (!W) PLAYSA.set(T, W = {
      lily: [[T.ly54A1 + 1.55, T.ly54A1 + 3.45, 'Take_Hand', 0, 1], [T.ly54A1 + 3.45, T.ly54A4 + 2.9, 'Take_Hand', 1.9, 3.1 / (T.ly54A4 + 2.9 - T.ly54A1 - 3.45), 0, 0.01], [T.morning - 1, T.zv54A7 + 0.85, 'Wait_W2', 0.5, 0.72, 0, 0.1], [T.ly54A5 - 1.2, T.altar + 1, 'Clasp_1', 0, 1, 1]],
      jason: [[T.js54A3 - 0.55, T.js54A3 + 3.5, 'Tell_2', 0.1, 1], [T.js54A3 + 3.5, T.js54A4 - 0.45, 'Tell_4', 2.5, 0.8], [T.js54A4 - 0.45, T.js54A4 + 2.6, 'Away_1', 0.1, 1]],
      rose: [[T.ly54A4 + 0.9, T.zv54A5 - 0.45, 'Busy_1', 0, 1, 1]],
      ryan: [[T.village + 1.2, T.zv54A17 - 0.6, 'Ill_1', 2, 1, 1], [T.morning - 1, T.zv54A7 + 1.7, 'Ill_1', 0, 1, 1, 0.1]],
      benny: [[T.ly54A4, T.zv54A5 + 4.5, 'Listen_1', 1.8, 0.4]], desmond: [[T.ly54A4 + 0.6, T.zv54A5 + 4.2, 'Listen_1', 2.6, 0.36]] }); return W; }
    function playsA(T, t) {
      const W = playsOfA(T); for (const n in W) { const P = cast[n]; if (!P || !P.ready || !P.group || !P.group.visible) continue; const on = [];
        for (const [a, b, take, from, rate, round, inn = 0.6, out = 0.6] of W[n]) { const A = P.acts[take], u = smo(c01((t - a) / inn)) * (1 - smo(c01((t - b) / out))); if (!A || !(u > 0.002) || t < a) continue; const d = A.getClip().duration, s = from + (t - a) * rate; on.push([take, u, round ? s % d : Math.min(d - 0.01, s)]); }
        if (!on.length) continue; const two = onTwo(P), rk = two ? (legAt(P.name54, t) > 0.5 ? 'Stand_R' : 'Stand_L') : (P.takes54 && P.takes54.rest) || 'Idle_3', q = on[on.length - 1], p = on.length > 1 ? on[on.length - 2] : null;
        pose(P, rk, restSec(P, t), true, q[0], q[1], q[2], p ? p[0] : null, p ? p[1] * (1 - q[1]) : 0, p ? p[2] : 0); }
      /* (she stands a fifth of a metre further off, and comes up two steps with the take, and stays there) */
      const L = cast.lily; if (L && L.group && t > T.village && t < T.morning) { const a = L.group.rotation.y, gone = smo(c01((t - T.ly54A4 - 2.9) / 0.6)), d = -0.16 + 0.39 * gone; L.group.position.x += Math.sin(a) * d; L.group.position.z += Math.cos(a) * d; L.group.updateMatrixWorld(true); }
    }
    /* ---- A: AT THE VILLAGE. She has his hand;"""),
 ("lookIn('rose', by('rose', 0.32, 0.1, 0.92), t, T.js54A3 - 0.4, T.zv54A5 - 0.3, 0.95, 0.7, 0.5); ",""),
])
