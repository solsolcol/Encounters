# n1.py : e4c3: the petals thrown by a man and not a cheer, his hands off the bowl after the cut, the looks given their time, the shoulders' middle
R='/root/e5n/tree/masters/v26.0/parts/'; F={}
def rep(f,a,b,n=1):
    s=F.get(f) or open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:110]); F[f]=s.replace(a,b)
C='c_cast.js'; Y='y_stage.js'; D='d_play.js'
rep(C,"    function shouldersLay(P) {\n      const H = P.shd; if (!H) return;\n","    const _sdm = new THREE.Quaternion();\n    function shouldersLay(P) {\n      const H = P.shd; if (!H) return;\n")
rep(C,"        _sdq.copy(R.M[best]).invert().premultiply(R.cl.quaternion);","        /* (v35.0: between two takes the middle is between theirs, by their weights: the heavier one's was taken, and as Ton began and ended a line\n           his hands leapt 7 to 9 cm in the picture where the two weights crossed) */\n        _sdm.copy(R.M[best]); let sw = bw; for (const n in H.take) { const w = P.w[n] || 0; if (n === best || !(w > 0) || !R.M[n]) continue; sw += w; _sdm.slerp(R.M[n], w / sw); }\n        _sdq.copy(_sdm).invert().premultiply(R.cl.quaternion);")
rep(C,"hold: o.hold != null ? o.hold : 0, holdSecs: o.holdSecs > 0 ? o.holdSecs : 0, then: o.then || null, n: ++P.actN };","hold: o.hold != null ? o.hold : 0, holdSecs: o.holdSecs > 0 ? o.holdSecs : 0, then: o.then || null, curve: o.curve || null, n: ++P.actN };")
rep(C,"A.time = Math.max(0, Math.min(d - 1e-3, Sp.t0 + (Sp.t1 - Sp.t0) * smo(Sp.u))); A.timeScale = 0;","A.time = Math.max(0, Math.min(d - 1e-3, Sp.curve ? Sp.curve(Sp.u * Sp.secs) : Sp.t0 + (Sp.t1 - Sp.t0) * smo(Sp.u))); A.timeScale = 0;      // (v35.0, `curve`: the take's moment by the seconds since it began)")
# the throw
rep(Y,"    const bump = (t, a, b, up = 0.8, down = up) => smo(sgk(t, a, a + up)) * (1 - smo(sgk(t, b - down, b)));\n","""    const bump = (t, a, b, up = 0.8, down = up) => smo(sgk(t, a, a + up)) * (1 - smo(sgk(t, b - down, b)));
    /* (v35.0) HIS TEACHER'S HANDFUL OF PETALS, `u` seconds after he begins it: his hand comes up from before him over a second, is over them for a
       moment, and comes forward and down over the next; the petals leave it at 1.3 s, as it starts to come. (The end of the cheering take, there and
       back. Its beginning was used, a cheer: his hand flung up at six and a half metres a second, and shaken twice over his head) */
    const petalTake = (u) => (u < 1.15 ? lp(2.2, 1.43, smo(sgk(u, 0.05, 1.15))) : lp(1.43, 2.2, smo(sgk(u, 1.15, 2.2)))), PETAL_OFF = petalTake(1.3);
""")
rep(Y,"const v = handsAt(Ph, 'Sit_Cheer_with_Left_Hand', 1.32, new THREE.Vector3(), 'R');","const v = handsAt(Ph, 'Sit_Cheer_with_Left_Hand', PETAL_OFF, new THREE.Vector3(), 'R');",2)
rep(Y,"'Sit_Cheer_with_Left_Hand', kc, 0.15 + Math.max(0, t - T.cheer) * 0.9);","'Sit_Cheer_with_Left_Hand', kc, petalTake(t - T.cheer));")
rep(Y,"      const kOn = bump(tc, T.hands, T.petals + 0.45, 1.3, 0.5), kTake = bump(tc, T.give + 0.2, T.give + 2.25, 0.9, 0.2);\n      const kc = bump(tc, T.petals + 0.3, T.petals + 3.2, 0.45, 0.7), kh = Math.max(kOn, kTake);\n      if (kh > 0.001) pose(Ph, 'Sit_to_Stand_Transition_M', 0.16, false, PHO_ON.take, kh, PHO_ON.from + 0.6 + 0.2 * Math.sin(tc * 0.8));\n      else if (kc > 0.001) pose(Ph, 'Sit_to_Stand_Transition_M', 0.16, false, 'Sit_Cheer_with_Left_Hand', kc, 0.15 + Math.max(0, tc - T.petals - 0.3) * 0.9);\n","""      /* (v35.0: his hands go from the bowl straight to the handful: the one ended before the other had begun, and his right hand went from his lap to
         over his head in three pictures. And once the bowl is taken from them they come down slowly, behind his look at the altar) */
      const kOn = bump(tc, T.hands, T.petals + 0.55, 1.3, 0.6), kTake = bump(tc, T.give + 0.2, T.give + 3.3, 0.9, 0.95);
      const kc = bump(tc, T.petals - 0.05, T.petals + 3.2, 0.6, 0.7), kh = Math.max(kOn, kTake);
      if (kh > 0.001 || kc > 0.001) pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(tc * 0.7), false, PHO_ON.take, kh, PHO_ON.from + 0.6 + 0.2 * Math.sin(tc * 0.8), 'Sit_Cheer_with_Left_Hand', kc, petalTake(tc - T.petals - 0.3));
""")
rep(D,"span(cast.pho, 'Sit_Cheer_with_Left_Hand', 0.15, 2.5, 2.7, { fade: 0.5, then: (P) => rest(P, 0.8) });","span(cast.pho, 'Sit_Cheer_with_Left_Hand', 2.2, 2.2, 2.4, { fade: 0.5, curve: petalTake, then: (P) => rest(P, 0.8) });      // (v35.0: y_stage.js petalTake)")
# the looks
rep(Y,"bump(t, T.ph3n1 + W8.n1diff - 0.15, T.ph3n1 + W8.n1and + 0.25, 0.9, 1.0)","bump(t, T.ph3n1 + W8.n1diff - 0.3, T.ph3n1 + W8.n1and + 0.5, 1.25, 1.3)      /* (v35.0: 67 degrees down and to the side, and back: in a second each it was a jerk of the head) */")
rep(Y,"bump(t, T.ph3n2 + W8.n2born - 0.2, T.ph3n2 + W8.n2and + 0.3, 0.8, 0.8)","bump(t, T.ph3n2 + W8.n2born - 0.35, T.ph3n2 + W8.n2and + 0.5, 1.05, 1.05)")
rep(Y,"""          else if (t < T.ton) bowEyes(EK, yF, pT, (t - T.bow) / (T.ton - T.bow), 46, 34);
          else { handsFilm(0); const kT = smo(sgk(t, T.ton, T.ton + 1.5)), [yN, pN] = aimOf(EK, [Tn.group.position.x, Tn.group.position.y + 1.02, Tn.group.position.z]);
            eyes(EK, yawMix(yF, yN, kT), lp(pT, pN, kT), lp(46, 50, kT), lp(34, 36, kT)); }
""","""          else {
            /* (v35.0: the turn to Ton is half a circle, and was a second and a half: it begins as his head comes up from the bow, and ends as Ton speaks) */
            const kT = smo(sgk(t, T.ton - 0.5, T.ton + 1.6)), [yN, pN] = aimOf(EK, [Tn.group.position.x, Tn.group.position.y + 1.02, Tn.group.position.z]);
            if (t < T.ton) bowEyes(EK, yawMix(yF, yN, kT), lp(pT, pN, kT), (t - T.bow) / (T.ton - T.bow), lp(46, 50, kT), lp(34, 36, kT));
            else { handsFilm(0); eyes(EK, yawMix(yF, yN, kT), lp(pT, pN, kT), lp(46, 50, kT), lp(34, 36, kT)); } }
""")
rep(Y,"k2 = smo(sgk(ts, 0.1, 1.0)) * (1 - smo(sgk(ts, 1.5, 2.3)));","k2 = smo(sgk(ts, 0.1, 1.15)) * (1 - smo(sgk(ts, 1.45, 2.95)));")
rep(Y,"pS, k1 * smo(sgk(ts, 1.5, 2.4))), pT, k2);","pS, k1 * smo(sgk(ts, 1.45, 2.95))), pT, k2);")
rep(Y,"[T.shut + SHUTV.fold[1] - 0.05, 25, 18]","[T.shut + SHUTV.fold[1] - 0.001, 25, 18]")
rep(Y,"const kb = smo(sgk(t, T.o2, T.o2 + 1.8)), kp","const kb = smo(sgk(t, T.o2 - 0.65, T.o2 + 1.85)), kp")
for f,s in F.items(): open(R+f,'w',encoding='utf-8').write(s)
print('n1 laid')
