      const tRun = T.rs54D1 + 0.35, tFall = T.js54D2 - 0.9;
      /* (R86's pictures, 16 Dec 2026: Uncle Benny vanished on the frame he went down, in plain sight ahead of the lens, and Jason turned
         back to call to the empty road. Where he goes down is worked out once: where his run has him at tFall, in his lane; where he comes
         to rest is his fall's own travel read from its keys (out-p54benny-fall.glb: at its end the hips 0.70 m behind him and 0.49 m to his
         right, 16 cm off the ground), turned with him: he runs facing out, so behind him is up the road (+s) and his right is -d) */
      /* (R88, 16 Dec 2026, Chad: "When they start running back, there should also be some slight stagger and some variations in the speed
         of the run so not everyone is doing it at the same time which looks very unrealistic"): each one sets off on a moment of their
         own (`j` after their row's turn: the front of each column still first) at a speed of their own (`v`, m/s) picking up over a time
         of their own (`A`); in each column the one in front is never slower than the one behind, so nobody closes on anybody. And when
         Uncle Benny goes down ("everyone else should stop and turn to look at uncle benny's direction, no matter where they are, but
         not all at once"): each one sees it a moment of their own after (`r`: Jason, a step behind him, at once; Auntie Rose, out in
         front, last), slows to a stop where they are over `D` and turns to him. ("Have some try to walk back to benny": Ravi, Mei Ling
         and Desmond walk back and stand round him, AROUND54) */
      const RUN54 = { desmond: { v: 3.15, j: 0.12, A: 0.7, r: 0.55, D: 0.9 }, jason: { v: 3.3, j: 0.05, A: 0.55 }, ravi: { v: 3.45, j: 0.2, A: 0.6, r: 0.35, D: 0.8 },
                      benny: { v: 3.4, j: 0, A: 0.65 }, mala: { v: 3.5, j: 0.26, A: 0.6, r: 0.7, D: 0.9 }, meiling: { v: 3.55, j: 0.1, A: 0.5, r: 0.6, D: 0.85 },
                      rose: { v: 3.85, j: 0, A: 0.45, r: 0.95, D: 1.0 }, lily: { v: 3.75, j: 0.18, A: 0.55, r: 0.85, D: 0.95 } };
      const RUN0 = { v: 3.5, j: 0, A: 0.6, r: 0.6, D: 0.9 }, runOf = (n) => RUN54[n] || RUN0;
      const nrB = Math.ceil(others.length / 2) - 1, startOf = (n) => { const i = others.indexOf(n); return tRun + 0.15 * (nrB - Math.floor(i / 2)) + (i % 2) * 0.07 + runOf(n).j; };
      const iB = others.indexOf('benny'), qB = iB >= 0 ? spot('benny') : null, t0B = startOf('benny');
      const sB = qB ? qB.s - goneBy(tFall - t0B, runOf('benny').v, runOf('benny').A) : RS.lampA - 22, dB = !qB ? 0.5 : qB.d < -0.01 ? qB.d - 0.15 : qB.d > 0.01 ? qB.d + 0.25 : 0;
      /* (Jason kneels at his chest, a full step to his side: the first pictures had his feet among Uncle Benny's) */
      const benAt = { s: sB + 0.70, d: dB - 0.49 }, jasAt = { s: benAt.s + 0.45, d: Math.min(1.15, benAt.d + 1.05) }, chestAt = { s: benAt.s + 0.45, d: benAt.d };
      /* (the three who walk back stand where the lens, stopped behind them, sees them all: Ravi and Desmond on his side away from Jason,
         Mala beyond his head; each 1.0 m or more from him, from Jason and from each other; `w` when each sets off after turning. Not Mei
         Ling: her face smiles as it was made, and the shot held on him stood her smiling over a fallen man, the first pictures of R88) */
      const AROUND54 = { ravi: { s: benAt.s - 0.3, d: -0.75, w: 0.25 }, desmond: { s: benAt.s + 0.8, d: -0.85, w: 0.5 }, mala: { s: benAt.s - 1.5, d: -0.45, w: 0.1 } };
      /* (a runner's distance and how much run is still in his legs: from t0 at v, picking up over A, until tR, then slowing to a stop over
         D, never past Lcap; a turn from ry0 to face Uncle Benny's chest over `dur` from tTurn; where his chest is, to look at) */
      const stopRun = (t, t0, v, A, tR, D, Lcap) => { if (t <= t0) return { dist: 0, mv: 0 };
        let dist, mv; if (t < tR) { dist = goneBy(t - t0, v, A); mv = 1; }
        else { const vR = tR - t0 < A ? v * (tR - t0) / A : v, u = Math.min(D, t - tR); dist = goneBy(tR - t0, v, A) + vR * u - vR * u * u / (2 * D); mv = 1 - smo(c01((t - tR) / D)); }
        return { dist: Lcap != null ? Math.min(Lcap, dist) : dist, mv }; };
      const benXZ = roadPos(chestAt.s, chestAt.d), benLook = () => [benXZ[0], 0.45, benXZ[1]];
      const turnTo = (ry0, x, z, t, tTurn, dur) => { const ryB = Math.atan2(benXZ[0] - x, benXZ[1] - z); return ry0 + angTo(ry0, ryB) * smo(c01((t - tTurn) / dur)); };
      const FALL_END = 2.29, KNEEL_UP = 1.45, KNEEL_DOWN = 0.2, jArr = (L, v, A) => Math.max(A + 0.8, (L - v * A / 2 - v * 0.4) / v + A + 0.8);
      return stubFilm('endD', keys, rest.looks, (t) => {
        WLK.ft = t;
        if (t >= T.village) { rest.onFrame(t); beamsOff(); fallShadow(null, 0, 0); return; }
        if (t <= tFall) fallShadow(null, 0, 0);
        /* Ryan: his face up at the tree; he runs after the others when they run, faster than they do (his own run, on the
           footway's left, past his eyes on their left: R86) */
        { const P = cast.ryan, G = gaitOf('ryan', P), t0 = tRun + 0.6, sR = STATION.turn.ryan.s, sE = benAt.s - 2.6;
          if (t < t0 || !G) { if (t < t0 || !P) { standF(P, R.x, R.z, R.ry, t); if (P && P.ready) lookNow(P, crownPt(), 1, 0.95, 0); }
                              else walkF(P, [R.x, R.z], roadPos(sE, -0.5), t0, t0 + 7.2, t, faceOut(sE), R.ry); }
          /* (R88: he too stops where he is when Uncle Benny goes down, half a second after, and turns to him) */
          else { const v = 0.9 * G.r.pace, tR = tFall + 0.5, Dr = 0.9, d = lp(STATION.turn.ryan.d, -1.15, smo(c01((t - t0) / 1.4)));
            const st = stopRun(t, t0, v, 0.6, tR, Dr, sR - sE), s = sR - st.dist, [x, z] = roadPos(s, d);
            const ry0 = R.ry + angTo(R.ry, faceOut(s)) * smo(c01((t - t0) / 0.4)), ry = turnTo(ry0, x, z, t, tR + 0.6 * Dr, 0.7);
            gaitF(P, 'ryan', x, z, ry, st.dist, smo(c01((t - t0) / 0.35)) * st.mv, true, t, 0); if (P && P.ready && t > tR + 0.6 * Dr) lookNow(P, benLook(), smo(c01((t - tR - 0.6 * Dr - 0.2) / 0.6)), 0.95, 0); } }
        /* the eight: where they stood; their faces up with the beams; then they RUN (R86, 16 Dec 2026, Chad: "when they run they look
           clumsy and not like real running, and some clip into each other too": each walked a straight line on its walking take played
           up to three times over, across the others' lines). Each runs its own run, a real run for every one of them, in its own column
           of the line as it stood two by two, the front of each column off first so nobody closes on the one ahead, the two columns
           drawing apart; Uncle Benny goes down ahead, out of the light; Jason stops short of him and turns back. R88 (16 Dec 2026,
           Chad: "when uncle benny falls, everyone else should stop and turn to look at uncle benny 's direction, no matter where they
           are, but not all at once, stagger them slightly ... Have some try to walk back to benny too ... When they start running back,
           there should also be some slight stagger and some variations in the speed of the run"): each sets off a little apart from
           the one beside him (RUN54 `j`) at his own speed (3.15 to 3.85 m a second), and each sees him go down at his own moment
           (`r`, 0.35 to 0.95 s after), slows to a stop where he is (`D`), turns to him and looks at him; three walk back to him */
        others.forEach((n, i) => { const q = spot(n), P = cast[n], t0 = startOf(n);
          if (t < t0) { standF(P, q.x, q.z, q.ry, t + i * 0.41); if (P && P.ready && t > T.beams + 0.2 * i) lookNow(P, crownPt(), smo(c01((t - T.beams - 0.2 * i) / 0.7)), 0.95, 0); return; }
          /* (Uncle Benny goes down where his run has him: Meshy's own fall on his own rig (falling_down, library 366), out of his run in a
             fifth of a second, then still on the ground where it leaves him; never taken out of the picture) */
          if (n === 'benny' && t > tFall && P && P.acts && P.acts.Fall_Down) { const [x, z] = roadPos(sB, dB); P.hidden = false; put(P, x, z, faceOut(sB), 0); if (P.ready) { P.group.visible = true; fallCurve(P, 'Fall_Down'); }
            pose(P, 'Fall_Down', Math.min(FALL_END, t - tFall), false, 'Running', 1 - smo(c01((t - tFall) / 0.2)), 0.1);
            fallShadow(roadPos(benAt.s + 0.3, benAt.d), faceOut(sB), t < T.village ? 0.8 * smo(c01((t - tFall - 0.6) / 0.4)) : 0); return; }
          if (n === 'benny' && t > tFall) { hideF(P); return; }
          /* (Jason, a row behind him in his column, runs to him, comes to a stop at his side and turns to him, and as he calls to him goes
             down on one knee beside him: Meshy's own kneel on his own rig (Kneel_on_One_Knee_and_Stand, library 365), its rising played
             back from its standing to its knee over 1.25 s, then held; his hands as the take holds them, touching nobody) */
          if (n === 'jason' && P && P.acts && P.acts.Kneel_Stand) { const RJ = runOf('jason'), L = Math.max(0.5, q.s - jasAt.s), tau = t - t0, dist = goneBy(tau, RJ.v, RJ.A, L), there = dist >= L - 1e-3;
            const tArr = t0 + jArr(L, RJ.v, RJ.A), lane = q.d < -0.01 ? q.d - 0.15 : q.d > 0.01 ? q.d + 0.25 : 0, s = q.s - dist;
            const d = lp(lp(q.d, lane, smo(c01(tau / 1.4))), jasAt.d, smo(c01((dist - L + 2.5) / 2.5))), [x, z] = roadPos(s, d);
            if (!there) { gaitF(P, n, x, z, q.ry + angTo(q.ry, faceOut(s)) * smo(c01(tau / 0.4)), dist, smo(c01(tau / 0.35)) * (1 - smo(c01((dist - L + 0.6) / 0.6))), true, t + i * 0.41, (i % 3) * 0.17); return; }
            const [bx, bz] = roadPos(chestAt.s, chestAt.d), ryTo = Math.atan2(bx - x, bz - z), ry = faceOut(s) + angTo(faceOut(s), ryTo) * smo(c01((t - tArr) / 0.45));
            const tK = Math.max(tArr + 0.4, T.js54D2 + 0.35), tk = t < tK ? KNEEL_UP : Math.max(KNEEL_DOWN, KNEEL_UP - (t - tK) * (KNEEL_UP - KNEEL_DOWN) / 1.25);
            const rk = (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts[rk]; P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
            if (R && t - tArr < 0.35) pose(P, 'Kneel_Stand', tk, false, rk, 1 - smo(c01((t - tArr) / 0.35)), t % R.getClip().duration); else pose(P, 'Kneel_Stand', tk, false);
            return; }
          const G = gaitOf(n, P), RU = runOf(n), sEnd = n === 'benny' ? RS.lampA - 60 : n === 'jason' ? Math.min(q.s - 2, sB + 1.2) : RS.lampA - 30 - (i % 3) * 3;
          if (!G) { walkF(P, [q.x, q.z], roadPos(sEnd, q.d), t0, t0 + 9.5, t, faceOut(sEnd), q.ry); return; }
          const lane = q.d < -0.01 ? q.d - 0.15 : q.d > 0.01 ? q.d + 0.25 : 0, d = lp(q.d, lane, smo(c01((t - t0) / 1.4)));
          /* (Uncle Benny before he goes down, and Jason were his kneel missing: their run as it was, at their own speed) */
          if (!RU.r) { const tau = t - t0, L = q.s - sEnd, dist = goneBy(tau, RU.v, RU.A, L), s = q.s - dist, [x, z] = roadPos(s, d), there = dist >= L - 1e-3;
            const ryEnd = n === 'jason' ? faceIn(sEnd) : faceOut(sEnd), ry = there ? faceOut(s) + angTo(faceOut(s), ryEnd) * smo(c01((tau - (L / RU.v + 0.7)) / 0.6)) : q.ry + angTo(q.ry, faceOut(s)) * smo(c01(tau / 0.4));
            gaitF(P, n, x, z, ry, dist, smo(c01(tau / 0.35)) * (1 - smo(c01((dist - L + 0.6) / 0.6))), true, t + i * 0.41, (i % 3) * 0.17); return; }
          /* (R88: the rest: their run until they see him go down, a stop where they are, a turn to him, their eyes on him; Ravi, Mei Ling
             and Desmond then walk back to him at a walk and stand round him) */
          const tR = tFall + RU.r, Lc = q.s - sEnd, st = stopRun(t, t0, RU.v, RU.A, tR, RU.D, Lc), s = q.s - st.dist, [x, z] = roadPos(s, d), tTurn = tR + 0.6 * RU.D;
          const ry0 = q.ry + angTo(q.ry, faceOut(s)) * smo(c01((t - t0) / 0.4)), W = AROUND54[n], tW = W ? tR + RU.D + 0.35 + W.w : Infinity;
          if (W && t >= tW) { const sS = q.s - stopRun(tR + RU.D + 1e-3, t0, RU.v, RU.A, tR, RU.D, Lc).dist, a = roadPos(sS, lane), b = roadPos(W.s, W.d), L2 = Math.hypot(b[0] - a[0], b[1] - a[1]);
            const ryA = turnTo(faceOut(sS), a[0], a[1], tW, tTurn, 0.65), ryB = Math.atan2(benXZ[0] - b[0], benXZ[1] - b[1]);
            walkF(P, a, b, tW, tW + Math.max(1.2, L2 / 1.25), t, ryB, ryA); if (P && P.ready) lookNow(P, benLook(), 1, 0.95, 0); return; }
          gaitF(P, n, x, z, turnTo(ry0, x, z, t, tTurn, 0.65), st.dist, smo(c01((t - t0) / 0.35)) * st.mv, true, t + i * 0.41, (i % 3) * 0.17);
          if (P && P.ready && t > tTurn) lookNow(P, benLook(), smo(c01((t - tTurn - 0.2) / 0.6)), 0.95, 0); });
