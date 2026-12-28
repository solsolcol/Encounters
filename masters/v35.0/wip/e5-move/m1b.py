# ---- the stairs: a stop and a start take time; the landing's last step
rep(Y, """    function climbAt(t, t0, cad, s0, p0, p1, top) {
      let tw = Math.max(0, t - t0); if (p1 > p0 && t > p0) tw -= Math.min(t, p1) - Math.max(p0, t0) > 0 ? Math.min(t, p1) - Math.max(p0, t0) : 0;
""", """    /* (v35.0, docs/V35.0-MOTION-FIRST.md: he slows into his stop and gathers way out of it, each over 0.45 s; the whole body stood still, and set off again, inside one picture. The treads he has climbed by then and the moments are the same) */
    const climbStood = (t, p, r = 0.45) => { const x = t - p + r / 2; return x <= 0 ? 0 : x >= r ? t - p : x * x / (2 * r); };   // how long he has stood by t, of a stand that begins at p
    function climbAt(t, t0, cad, s0, p0, p1, top) {
      let tw = Math.max(0, t - t0); if (p1 > p0) tw -= climbStood(t, p0) - climbStood(t, p1);
""")
rep(Y, """      const xb = s <= 0 ? CLIMB1.x1 + 0.12 : Math.min(CLIMB1.x1 + 0.12, treadX(ss - 0.15 * (1 - cl)));
      const yb = GY + Math.max(0, Math.min(CLIMB1.n, ss - 0.35 * (1 - cl))) * CLIMB1.rise;
""", """      /* (v35.0: over the last tread and the closing step the body comes to its rest on the landing, `d` behind its count of treads before it and level with it at the end; it lost four fifths of its way in one picture as the count reached the landing) */
      const lastTreads = (d) => { const a = CLIMB1.n - 1; if (s <= a) return ss - d; const u = Math.min(1, (s - a) / 2), u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * (a - d) + (u3 - 2 * u2 + u) * 2 + (3 * u2 - 2 * u3) * CLIMB1.n; };
      const xb = s <= 0 ? CLIMB1.x1 + 0.12 : Math.min(CLIMB1.x1 + 0.12, treadX(lastTreads(0.15)));
      const yb = GY + Math.max(0, Math.min(CLIMB1.n, lastTreads(0.35))) * CLIMB1.rise;
""")
# ---- Marcus in the opening
rep(Y, "    const MKTURN1 = { lead: 0.45, walk: 0.55, look: 0.8 };\n", """    /* (v35.0: he begins it 0.25 s sooner, as "Show us the way." ends: 168 degrees in a second went by at 253 degrees a second; and he steps as he goes round, one step of each foot, where he turned on the spot with both feet down) */
    const MKTURN1 = { lead: 0.7, walk: 0.55, look: 0.8 };
""")
rep(Y, """          const walked = f1Walk(P, t, T.mk1 - 1.4, [[st.x, st.z], [OPEN1.meet.x, OPEN1.meet.z]], 0.9, MK_REST1, mRy, { y: GY, ry0: P.group.rotation.y });
""", """          const toMeet = [[st.x, st.z], [OPEN1.meet.x, OPEN1.meet.z]], met = T.mk1 - 1.4 + f1WalkSecs(toMeet, 0.9), away = f1PathHead(OPEN1.stairIn, 0);
          const walked = f1Walk(P, t, T.mk1 - 1.4, toMeet, 0.9, MK_REST1, mRy, { y: GY, ry0: faceTo(st.x, st.z, 4.4, 2.0) });
""")
rep(Y, """          if (!walked && t > T.mk1 - 0.3) { put(P, OPEN1.meet.x, OPEN1.meet.z, f1Turn(t, T.turn - MKTURN1.lead, T.turn + MKTURN1.walk, mRy, f1PathHead(OPEN1.stairIn, 0)), GY);
            f1Speak(P, t, MK_REST1, [[T.mk1, SECS.mk51o1, 'Stand_and_Chat', 0.55]]); }
""", """          /* (v35.0: at the end of his walk he goes on round to them over 0.75 s; he was set facing them in one picture, 35 degrees) */
          if (!walked && t > T.mk1 - 0.3) { const g0 = T.turn - MKTURN1.lead, g1 = T.turn + MKTURN1.walk;
            put(P, OPEN1.meet.x, OPEN1.meet.z, t < g0 ? f1Turn(t, met, met + 0.75, f1PathHead(toMeet, 9), mRy) : f1Turn(t, g0, g1, mRy, away), GY);
            if (t < g0) f1Speak(P, t, MK_REST1, [[T.mk1, SECS.mk51o1, 'Stand_and_Chat', 0.55]]);
            else pose(P, MK_REST1[0], restTime1(MK_REST1, t), true, 'Walking', 0.6 * f1Env(t, g0, g1, 0.3, 0.3), P.acts.Walking.getClip().duration * 0.999 * c01((t - g0) / (g1 - g0))); }
""")
rep(Y, "          f1Speak(P, t, MK_REST1, [[T.mk2, SECS.mk51o2, 'Stand_and_Chat', 0.55]]);\n", "          f1Speak(P, t, MK_REST1, [[T.mk2, SECS.mk51o2, 'Stand_and_Chat', 0.3]]);   // (v35.0: his hand moves half as far as he calls through her door: it went 13 cm into it)\n")
rep(Y, "      if (t < T.inn + 2.6) { f1Walk(P, t, T.inn - 0.6, OPEN1.marcusIn, 0.9, MK_REST1, HER.rattan.ry, {}); return; }\n",
 "      /* (v35.0: in his chair from the cut: his way to it, OPEN1.marcusIn, went through the chair and he was set down in it in one picture, behind the lens and with the glass still down: no picture ever held it) */\n")
# ---- his teacher in the opening
rep(Y, "          f1Walk(P, t, T.out - 1.6, OPEN1.phoOut, 0.95, phoRest1(t), faceTo(pa.x, pa.z, OPEN1.meet.x, OPEN1.meet.z), { y: (x) => streetY1(x) });\n          const g = P.group.position;\n",
 "          const walks = f1Walk(P, t, T.out - 1.6, OPEN1.phoOut, 0.95, phoRest1(t), faceTo(pa.x, pa.z, OPEN1.meet.x, OPEN1.meet.z), { y: (x) => streetY1(x) });\n")
rep(Y, "          const pa = OPEN1.phoAt, pEnd = OPEN1.phoOut[OPEN1.phoOut.length - 1];\n", "          const pa = OPEN1.phoAt;\n")
rep(Y, """          if (Math.hypot(g.x - pEnd[0], g.z - pEnd[1]) < 0.02) f1Speak(P, t, phoRest1(t), [[T.ph1, SECS.ph51o1]]);
          f1Gaze(P, t, [[T.out - 1.6, [2.4, GY + 1.6, -1.9]], [T.mk1 - 0.6, () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.6, OPEN1.meet.z], 1.58), 0.8], [T.turn, [1.15, GY + 1.4, -3.72], 0.8]], 0.7, 0.6, 0.02);
        } else f1Walk(P, t, T.ph1 + SECS.ph51o1 + 0.2, OPEN1.phoIn, 0.9, phoRest1(t), -Math.PI / 2, { y: GY, ry0: P.group.rotation.y });
""", """          /* (v35.0: he rests once his walk is over: 2 cm before its end he was put into his rest at once, his legs still apart, 20 cm in one picture; and his hands are down again as he sets off, where his talk was cut off by his first step, 14 cm) */
          if (!walks) f1Speak(P, t, phoRest1(t), [[T.ph1, SECS.ph51o1 - 0.2]]);
        } else f1Walk(P, t, T.ph1 + SECS.ph51o1 + 0.2, OPEN1.phoIn, 0.9, phoRest1(t), -Math.PI / 2, { y: GY, ry0: faceTo(OPEN1.phoAt.x, OPEN1.phoAt.z, OPEN1.meet.x, OPEN1.meet.z) });
        /* (v35.0: his look stays on the stair door as he sets off: it was let go with his first step and his head jumped) */
        f1Gaze(P, t, [[T.out - 1.6, [2.4, GY + 1.6, -1.9]], [T.mk1 - 0.6, () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.6, OPEN1.meet.z], 1.58), 0.8], [T.turn, [1.15, GY + 1.4, -3.72], 0.8]], 0.7, 0.6, 0.02);
""")
rep(Y, "      const k = f1Env(t, T.inn - 0.4, T.cloth + 1.5, 0.3, 0.6);\n", "      const k = f1Env(t, T.inn - 0.4, T.cloth + 1.8, 0.3, 1.2);   // (v35.0: his hands leave the cloth over 1.2 s: over 0.6 the left one jumped)\n")
# ---- the opening's lens
rep(Y, """        if (t > T.out && t < T.mk1 - 0.2) yaw.position.y += -0.016 * Math.abs(Math.sin((t - T.out) * Math.PI / 0.55)) * smo(c01((t - T.out - 0.6) / 0.4));
        if (t > T.inn && t < T.kneel) yaw.position.y += -0.014 * Math.abs(Math.sin((t - T.inn) * Math.PI / 0.55));
""", """        /* (v35.0: f1Bob: the bottom of a step is round, and the bob goes as his walk ends; it was cut off between two pictures) */
        if (t > T.out && t < T.mk1) yaw.position.y += -0.016 * f1Bob((t - T.out) / 0.55) * f1Env(t, T.out + 0.6, T.mk1 - 0.05, 0.4, 0.55);
        if (t > T.inn && t < T.kneel) yaw.position.y += -0.014 * f1Bob((t - T.inn) / 0.55) * (1 - smo(c01((t - T.kneel + 0.7) / 0.7)));
""")
rep(Y, "    const f1Env = (t, t0, t1, a = 0.4, b = 0.4) => smo(c01((t - t0) / Math.max(1e-3, a))) * (1 - smo(c01((t - t1 + b) / Math.max(1e-3, b))));\n",
 "    const f1Env = (t, t0, t1, a = 0.4, b = 0.4) => smo(c01((t - t0) / Math.max(1e-3, a))) * (1 - smo(c01((t - t1 + b) / Math.max(1e-3, b))));\n    /* (v35.0) how far down a walker's eye is at a step's moment (`s` in steps, 0 to 1): the bottom of a step is round. It had an edge there, a knock of 0.17 m a second in one picture at every footfall */\n    const F1BOB = 0.3, f1Bob = (s) => (Math.hypot(Math.sin(s * Math.PI), F1BOB) - F1BOB) / (Math.hypot(1, F1BOB) - F1BOB);\n")
rep(Y, """        { t: T.out, name: 'out', eye: [OPEN1.eyeOut[0][0], GY - 0.15 + 1.2, OPEN1.eyeOut[0][1]], at: [2.5, GY + 1.5, -1.38], fp: 60, fd: 52, cut: true },
        { t: T.out + 0.75, name: 'out', eye: [OPEN1.eyeOut[1][0], GY - 0.03 + EYE - 0.02, OPEN1.eyeOut[1][1]], at: [2.2, GY + 1.52, -1.62], fp: 60, fd: 52 },
        { t: T.mk1 - 0.1, name: 'meet', eye: [OPEN1.eyeAt[0], GY + EYE, OPEN1.eyeAt[1]], at: () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5), fp: 60, fd: 52 },
""", """        /* (v35.0: one movement, out of the taxi, onto the five-foot way and round to Marcus: it stood still between its two halves, and the second turned 44 degrees in 0.65 s) */
        { t: T.out, name: 'out', eye: [OPEN1.eyeOut[0][0], GY - 0.15 + 1.2, OPEN1.eyeOut[0][1]], at: [2.5, GY + 1.5, -1.38], fp: 60, fd: 52, cut: true, flow: true, turn: true },
        { t: T.out + 0.7, name: 'out', eye: [OPEN1.eyeOut[1][0], GY - 0.03 + EYE - 0.02, OPEN1.eyeOut[1][1]], at: [2.2, GY + 1.5, -1.8], fp: 60, fd: 52, flow: true, turn: true },
        { t: T.mk1 + 0.15, name: 'meet', eye: [OPEN1.eyeAt[0], GY + EYE, OPEN1.eyeAt[1]], at: () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5), fp: 60, fd: 52, flow: true, turn: true, stop: true },
""")
# ---- the lens's run of keys by its angle
rep(Y, """        const val = (X) => { const e = f1v(X.eye), a = f1v(X.at); return [e[0], e[1], e[2], a[0], a[1], a[2], nar ? X.fp : X.fd, X.roll || 0]; };
""", """        /* (v35.0: `turn`: the run goes by where he looks, its yaw and pitch, and not along the line of the points he looks at: where that line passes close to his eye the whole turn went by in two or three pictures) */
        const byAngle = !!(A.turn && B.turn), yw0 = byAngle ? f1KeyYP(A)[0] : 0;
        const val = (X) => { const e = f1v(X.eye); if (byAngle) { const [yw, pt] = f1KeyYP(X); return [e[0], e[1], e[2], yw0 + angTo(yw0, yw), pt, 0, nar ? X.fp : X.fd, X.roll || 0]; } const a = f1v(X.at); return [e[0], e[1], e[2], a[0], a[1], a[2], nar ? X.fp : X.fd, X.roll || 0]; };
""")
rep(Y, "        f1Lens(v[6]); f1Aim([v[0], v[1], v[2]], [v[3], v[4], v[5]], v[7]);\n",
 "        f1Lens(v[6]); if (byAngle) { yaw.position.set(v[0], v[1], v[2]); yaw.rotation.y = v[3]; pitch.rotation.x = v[4]; camera.rotation.z = v[7]; camera.updateMatrixWorld(true); } else f1Aim([v[0], v[1], v[2]], [v[3], v[4], v[5]], v[7]);\n")
# ---- the keepsake, the cord
rep(Y, "      const M = KEEP1.mkStand; put(P, M.x + 0.02, -0.93, M.ry, 0); pose(P, 'Idle', restTime1(MK_REST1, t), true);", "      const M = KEEP1.mkStand; put(P, M.x + 0.02, -0.97, M.ry, 0); pose(P, 'Idle', restTime1(MK_REST1, t), true);   // (v35.0: 4 cm back: his thighs were 2.5 cm in the sofa's back)\n     ")
rep(Y, "f1Speak(P, tau, MK_REST1, [[T.m1, SECS.mk51c1, 'Stand_and_Chat', 0.55]]); }\n", "f1Speak(P, tau, MK_REST1, [[T.m1, SECS.mk51c1, 'Stand_and_Chat', 0.26]]); }   // (v35.0: his hand moves half as far: it went into the sofa's back)\n")
# ---- his way home
rep(Y, """        const walking = (t > 0.3 && t < 5.2) || (t > T.walkIn + 0.1 && t < T.altar - 0.25) || (t > T.table0 && t < T.phone - 0.1);
        if (walking) yaw.position.y += -0.015 * Math.abs(Math.sin(t * Math.PI / 0.55));
""", """        /* (v35.0: it comes and goes with each walk; it was switched on and off between two pictures, 5 to 15 mm) */
        const walking = f1Env(t, 0, 5.4, 0.8, 0.9) + f1Env(t, T.walkIn, T.altar - 0.1, 0.8, 0.9) + (t >= T.table0 ? 1 - smo(c01((t - T.phone + 0.5) / 0.5)) : 0);
        if (walking > 0) yaw.position.y += -0.015 * f1Bob(t / 0.55) * walking;
""")
rep(Y, """        { t: 1.6, name: 'corr', eye: [HX + 0.05, EYE, -3.42], at: [CORR.x0, 1.45, -3.32], fp: 60, fd: 52, flow: true },
        { t: 3.2, name: 'corr', eye: [HX - 1.6, EYE, -3.36], at: [CORR.x0, 1.43, -3.26], fp: 60, fd: 52, flow: true },
        { t: 4.6, name: 'corr', eye: [HX - 3.0, EYE, -3.3], at: [HIS.door.x, 1.45, LIV.z0], fp: 60, fd: 52, flow: true },
        { t: 5.6, name: 'door', eye: [HIS.door.x + 0.22, EYE, -3.25], at: reader, fp: 60, fd: 52, flow: true, stop: true },
        { t: T.card + 0.3, name: 'door', eye: [HIS.door.x + 0.22, EYE, -3.25], at: reader, fp: 60, fd: 52 },
""", """        /* (v35.0: he looks round to his door as he comes up to it, over the last two metres: he looked at his window until he stood there and went round 100 degrees in 0.8 s) */
        { t: 1.6, name: 'corr', eye: [HX + 0.05, EYE, -3.42], at: [CORR.x0, 1.45, -3.32], fp: 60, fd: 52, flow: true, turn: true },
        { t: 3.2, name: 'corr', eye: [HX - 1.6, EYE, -3.36], at: [CORR.x0, 1.43, -3.26], fp: 60, fd: 52, flow: true, turn: true },
        { t: 4.6, name: 'corr', eye: [HX - 3.0, EYE, -3.3], at: [HX - 3.52, 1.4, LIV.z0], fp: 60, fd: 52, flow: true, turn: true },
        { t: 5.7, name: 'door', eye: [HIS.door.x + 0.22, EYE, -3.25], at: reader, fp: 60, fd: 52, flow: true, turn: true, stop: true },
        { t: T.card + 0.3, name: 'door', eye: [HIS.door.x + 0.22, EYE, -3.25], at: reader, fp: 60, fd: 52, flow: true, turn: true, stop: true },
""")
rep(Y, "        { t: T.door + 0.6, name: 'door', eye: [HIS.door.x + 0.15, EYE, -3.2], at: [HIS.door.x + 0.6, 1.3, LIV.z1], fp: 60, fd: 52 },\n",
 "        { t: T.door + 0.6, name: 'door', eye: [HIS.door.x + 0.15, EYE, -3.2], at: [HIS.door.x + 0.6, 1.3, LIV.z1], fp: 60, fd: 52, flow: true, turn: true, stop: true },\n")
rep(Y, """        { t: T.bed + 1.9, name: 'shower', eye: shA2, at: shUp2, fp: 66, fd: 58 },
        { t: T.bed + 3.3, name: 'shower', eye: shB, at: shDn, fp: 64, fd: 56, flow: true },
""", """        /* (v35.0: his head bows by its angle, over 1.6 s: along the line from the rain head to the floor, close past his eye, most of it went by at 155 degrees a second) */
        { t: T.bed + 1.8, name: 'shower', eye: shA2, at: shUp2, fp: 66, fd: 58, flow: true, turn: true, stop: true },
        { t: T.bed + 3.4, name: 'shower', eye: shB, at: shDn, fp: 64, fd: 56, flow: true, turn: true, stop: true },
""")
rep(Y, "        { t: T.open + 0.6, name: 'lie', eye: lieEye, at: ceil, fp: 66, fd: 58 },\n", "        { t: T.open + 0.6, name: 'lie', eye: lieEye, at: ceil, fp: 66, fd: 58, flow: true, turn: true, stop: true },\n")
rep(Y, "        { t: T.open + 2.6, name: 'wake', eye: lieEye, at: clkAt, fp: 66, fd: 58 },\n", "        { t: T.open + 2.6, name: 'wake', eye: lieEye, at: clkAt, fp: 66, fd: 58, flow: true, turn: true, stop: true },\n")
rep(Y, "        { t: T.walkIn, name: 'in', eye: [HIS.door.x + 0.15, EYE, -3.2], at: [HIS.door.x + 0.6, 1.3, LIV.z1], fp: 60, fd: 52, flow: true },\n", "        { t: T.walkIn, name: 'in', eye: [HIS.door.x + 0.15, EYE, -3.2], at: [HIS.door.x + 0.6, 1.3, LIV.z1], fp: 60, fd: 52, flow: true, stop: true },\n")
rep(Y, "        { t: T.open + 3.7, name: 'wake', eye: lieEye, at: clkAt, fp: 66, fd: 58, flow: true },\n", "        { t: T.open + 3.7, name: 'wake', eye: lieEye, at: clkAt, fp: 66, fd: 58, flow: true, stop: true },\n")
rep(Y, "        { t: 0, name: 'corr', eye: [c0[0], EYE, c0[1]], at: [CORR.x0, 1.45, c0[1] + 0.1], fp: 60, fd: 52, flow: true },\n", "        { t: 0, name: 'corr', eye: [c0[0], EYE, c0[1]], at: [CORR.x0, 1.45, c0[1] + 0.1], fp: 60, fd: 52, flow: true, turn: true },\n")
# ================================ the endings (c_yfilm2.js)
Z='c_yfilm2.js'
rep(Z, """      const vA = f2Val(A, nar), vB = f2Val(B, nar), dt = Math.max(1e-3, B.t - A.t), n = vA.length;
      const P0 = (!A.cut && !A.stop && K[i - 1]) ? K[i - 1] : null, P3 = (!B.stop && K[i + 2] && !K[i + 2].cut) ? K[i + 2] : null;
      const m0 = new Array(n).fill(0), m1 = new Array(n).fill(0);
      if (P0) { const v0 = f2Val(P0, nar), d = Math.max(1e-3, B.t - P0.t); for (let j = 0; j < n; j++) m0[j] = (vB[j] - v0[j]) / d; }
      if (P3) { const v3 = f2Val(P3, nar), d = Math.max(1e-3, P3.t - A.t); for (let j = 0; j < n; j++) m1[j] = (v3[j] - vA[j]) / d; }
""", """      /* (v35.0, docs/V35.0-MOTION-FIRST.md) THE LOOK GOES BY ITS ANGLE. The curve ran through the points he looks at: wherever that line passed close to his eye (round to his front door, down to the bag at his feet, from his glass to the floor)
         the whole turn went by in two or three pictures, 130 to 350 degrees a second. The same keys at the same moments, the same curve, laid on where he looks and not on what: at every key he looks exactly where he did */
      const vA = f2ByAngle(f2Val(A, nar)), vB = f2ByAngle(f2Val(B, nar), vA[3]), dt = Math.max(1e-3, B.t - A.t), n = vA.length;
      const P0 = (!A.cut && !A.stop && K[i - 1]) ? K[i - 1] : null, P3 = (!B.stop && K[i + 2] && !K[i + 2].cut) ? K[i + 2] : null;
      const m0 = new Array(n).fill(0), m1 = new Array(n).fill(0);
      if (P0) { const v0 = f2ByAngle(f2Val(P0, nar), vA[3]), d = Math.max(1e-3, B.t - P0.t); for (let j = 0; j < n; j++) m0[j] = (vB[j] - v0[j]) / d; }
      if (P3) { const v3 = f2ByAngle(f2Val(P3, nar), vB[3]), d = Math.max(1e-3, P3.t - A.t); for (let j = 0; j < n; j++) m1[j] = (v3[j] - vA[j]) / d; }
""")
rep(Z, """      return vA.map((a, j) => h00 * a + h10 * dt * m0[j] + h01 * vB[j] + h11 * dt * m1[j]);
    }
""", """      return f2ByPoint(vA.map((a, j) => h00 * a + h10 * dt * m0[j] + h01 * vB[j] + h11 * dt * m1[j]));
    }
    /* a view [eye, aim, lens, roll] as [eye, yaw, pitch, how far the aim is, lens, roll], its yaw the turn nearest to `near`; and back */
    function f2ByAngle(v, near) { const dx = v[3] - v[0], dy = v[4] - v[1], dz = v[5] - v[2], y0 = Math.atan2(-dx, -dz), yw = near == null ? y0 : near + angTo(near, y0); return [v[0], v[1], v[2], yw, Math.atan2(dy, Math.hypot(dx, dz)), Math.hypot(dx, dy, dz), v[6], v[7]]; }
    function f2ByPoint(q) { const d = Math.max(0.4, q[5]), c = Math.cos(q[4]); return [q[0], q[1], q[2], q[0] - Math.sin(q[3]) * c * d, q[1] + Math.sin(q[4]) * d, q[2] - Math.cos(q[3]) * c * d, q[6], q[7]]; }
    const f2Between = (a, b, k) => { const A = f2ByAngle(a), B = f2ByAngle(b, A[3]); return f2ByPoint(A.map((q, j) => lp(q, B[j], k))); };
""")
rep(Z, "if (a && b) speed = Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.1; camAt(t); }\n",
 "/* (v35.0: read on each side of the moment, the slower of the two: read across a cut it was a hundred metres a second, and his head bobbed for a tenth of a second at the oven's clock and at the foot of his door) */\n          if (a && b) speed = Math.min(Math.hypot(b[0] - v[0], b[2] - v[2]), Math.hypot(v[0] - a[0], v[2] - a[2])) / 0.05; camAt(t); }\n")
# the seat in the circle: his look goes down as he sits, and comes up slowly
rep(Z, """        K.push({ t: Bm.circle, e: eyeSit, a: [C.x, 0.02, C.z + 1.5], fp: 70, fd: 62, n: 'bar:down', stop: true });
""", """        K.push({ t: Bm.circle, e: eyeSit, a: [C.x, 0.02, C.z + 1.5], fp: 70, fd: 62, n: 'bar:down', stop: true });
        /* (v35.0: his look goes down to the floor before his knees AS he sits, one movement: it was held level and dropped 25 degrees in the last seventh of a second) */
        const ring = K[K.length - 1].a; for (const k of K) { const w = k.n === 'bar:sit' ? 0.58 : k.n === 'bar:seated' ? 1 : 0; if (w) k.a = k.a.map((v, j) => lp(v, ring[j], w)); }
""")

# ---- each turn given the time a head takes
rep(Z, "        if (o.a && s > L - 1.0) { const w = f2smo((s - (L - 1.0)) / 1.0); a = [lp(a[0], o.a[0], w), lp(a[1], o.a[1], w), lp(a[2], o.a[2], w)]; }\n",
 "        /* (v35.0: over his last metre, or the last `o.aLast` of them) */\n        const nearIn = Math.min(L, o.aLast || 1.0); if (o.a && s > L - nearIn) { const w = f2smo((s - (L - nearIn)) / nearIn); a = [lp(a[0], o.a[0], w), lp(a[1], o.a[1], w), lp(a[2], o.a[2], w)]; }\n")
rep(Z, "        K.push({ t: Bm.walk0, e: from.e.slice(), a: [lp(from.a[0], F2P.bagAt.x, 0.25), lp(from.a[1], 1.2, 0.3), lp(from.a[2], F2P.bagAt.z, 0.25)], fp: from.fp, fd: from.fd, n: 'bar:turn' });\n",
 "        /* (v35.0: a second before his first step, as his teacher's words end: he went round 115 degrees in the step itself) */\n        K.push({ t: Bm.walk0 - 1.0, e: from.e.slice(), a: [lp(from.a[0], F2P.bagAt.x, 0.25), lp(from.a[1], 1.2, 0.3), lp(from.a[2], F2P.bagAt.z, 0.25)], fp: from.fp, fd: from.fd, n: 'bar:turn' });\n")
rep(Z, "{ a: [F2P.bag.x, 0.2, F2P.bag.z], look: () => doorAim, fp: 64, fd: 56, n: 'bar:tobag' }", "{ a: [F2P.bag.x, 0.2, F2P.bag.z], aLast: 1.5, look: () => doorAim, fp: 64, fd: 56, n: 'bar:tobag' }")
rep(Z, "        K.push({ t: Bm.spool + 0.9, e: [F2P.bagAt.x - 0.05, F2EYE.stand, F2P.bagAt.z + 0.02]", "        /* (v35.0: up and round in 1.25 s, 0.9 before: 107 degrees) */\n        K.push({ t: Bm.spool + 1.25, e: [F2P.bagAt.x - 0.05, F2EYE.stand, F2P.bagAt.z + 0.02]")
rep(Z, "        f2WalkKeys(path2, Bm.spool + 0.9, Bm.sit0, F2EYE.stand,", "        f2WalkKeys(path2, Bm.spool + 1.25, Bm.sit0, F2EYE.stand,")
rep(Z, """      if (t < Bm.after) {
        const u = F2.cirShow,""", """      /* (v35.0: his look comes up from the closed circle over 1.2 s and into the chant's own first view, wherever that is by then: it came up 25 degrees in 0.55 s and stepped a degree as the chant took over) */
      const up0 = Bm.circle + 0.05, LIFT = 1.2; let floor = null;
      if (t < up0 + LIFT) {
        const u = F2.cirShow,""")
rep(Z, """        const lift = f2smo(f2win(t, Bm.circle + 0.05, Bm.after));
        const v = [eyeSit[0], eyeSit[1], eyeSit[2], a[0], a[1], a[2], nar ? lp(70, 66, lift) : lp(62, 58, lift), 0];
        return v.map((q, j) => (j === 4 ? lp(q, 0.75, lift) : q));
      }
""", """        floor = [eyeSit[0], eyeSit[1], eyeSit[2], a[0], a[1], a[2], nar ? 70 : 62, 0];
        if (t < up0) return floor;
      }
""")
rep(Z, "      return f2Keys(F2.chantKeys, t);\n", "      const v = f2Keys(F2.chantKeys, t); return floor ? f2Between(floor, v, f2smo(f2win(t, up0, up0 + LIFT))) : v;\n")
# B: to his sofa, to his glass
rep(Z, "{ a: [seat[0], 1.05, 2.5], look: () => [HIS.altar.x, 1.12, HIS.altar.z], lookIn: 0.5, fp: 62, fd: 54, n: 'B:tosofa' }", "{ a: [seat[0], 1.05, 2.5], aLast: 1.8, look: () => [HIS.altar.x, 1.12, HIS.altar.z], lookIn: 0.5, fp: 62, fd: 54, n: 'B:tosofa' }")
rep(Z, "        K.push({ t: E.reach + 0.2, e: knee, a: [ph.x, 0.7, ph.z], fp: 56, fd: 50, n: 'B:table', stop: true });\n", "        K.push({ t: E.reach + 0.35, e: knee, a: [ph.x, 0.7, ph.z], fp: 56, fd: 50, n: 'B:table', stop: true });\n")
rep(Z, "        K.push({ t: E.connect + 2.0, e: [knee[0] - 0.03, knee[1] - 0.04, knee[2] + 0.05], a: [knee[0] - 0.7, 0.9, LIV.z1 + 2.8], fp: 60, fd: 52, n: 'B:glass', stop: true });\n", "        K.push({ t: E.connect + 2.35, e: [knee[0] - 0.03, knee[1] - 0.04, knee[2] + 0.05], a: [knee[0] - 0.7, 0.9, LIV.z1 + 2.8], fp: 60, fd: 52, n: 'B:glass', stop: true });\n")
# C: to his drawer, to his sofa, down on it
rep(Z, "{ a: [kn.x, 0.92, LIV.z0 + 0.4], fp: 62, fd: 54, n: 'C:tokitchen' }", "{ a: [kn.x + 0.33, 1.05, LIV.z0], aLast: 1.7, ease: 0.27, fp: 62, fd: 54, n: 'C:tokitchen' }")
rep(Z, "        K.push({ t: E.sofa0, e: [dr[0] + 0.05, dr[1] - 0.01, dr[2] - 0.02], a: [kn.x - 0.1, 0.94, LIV.z0 + 0.3], fp: 58, fd: 50, n: 'C:pills2', stop: true });\n", "        /* (v35.0: he turns from his counter 0.7 s sooner: 107 degrees in a second) */\n        K.push({ t: E.sofa0 - 0.7, e: [dr[0] + 0.05, dr[1] - 0.01, dr[2] - 0.02], a: [kn.x - 0.1, 0.94, LIV.z0 + 0.3], fp: 58, fd: 50, n: 'C:pills2', stop: true });\n")
rep(Z, "E.sofa0 + 0.4, E.lie - 0.4, EYE, { a: [lie[0] - 0.6, 0.6, sf.z], fp: 62, fd: 54, n: 'C:tosofa' }", "E.sofa0 + 0.5, E.lie - 0.55, EYE, { a: [lie[0] - 0.6, 0.6, sf.z], aLast: 1.6, look: (s) => (s < 1.5 ? [HIS.altar.x, 1.25, HIS.altar.z - 0.6 + 0.45 * s] : null), lookIn: 0.5, fp: 62, fd: 54, n: 'C:tosofa' }")

rep(Z, "        K.push({ t: E.drawer + 0.5, e: dr, a: [kn.x, 0.92, LIV.z0 + 0.4], fp: 60, fd: 52, n: 'C:drawer', stop: true });\n", "        /* (v35.0: he walks up to it looking at the wall over the counter's top, and his look goes down to it once he stands there) */\n        K.push({ t: E.drawer + 0.8, e: dr, a: [kn.x, 0.92, LIV.z0 + 0.4], fp: 60, fd: 52, n: 'C:drawer', stop: true });\n")
# handheld: its size changes with the night, eased (it was changed in one picture)
rep(Z, "amp = night ? (t < Bm.circle ? 0.9 + 0.5 * c01(F2.p0) : t < Bm.brk ? 0.55 : 0.25 * (1 - f2smo(f2win(t, Bm.calm, Bm.end)))) : 0;",
 "still = lp(0.9 + 0.5 * c01(F2.p0), 0.55, f2smo(f2win(t, Bm.circle, Bm.circle + 1.5))), amp = night ? lp(still, 0.25 * (1 - f2smo(f2win(t, Bm.calm, Bm.end))), f2smo(f2win(t, Bm.brk, Bm.brk + 1.5))) : 0;   // (v35.0: each change of it eased over a second and a half)")
# the stair: one lens and one distance for the whole climb
rep(Y, """        { t: T.stair, name: 'stair', eye: () => highEye(F1.t), at: () => { const a = highAt(F1.t); return [a[0], a[1] + 0.45, a[2]]; }, atP: () => f1Tilt(highEye(F1.t), highAt(F1.t), 5), fp: 64, fd: 56, cut: true,
          hold: () => { const m = f1Head(cast.marcus, null, 1.62), q = f1Head(phoStand, null, 1.58); return [m && [m[0], m[1], m[2], 0.16], q && [q[0], q[1], q[2], 0.16]]; }, back: 0.3, fmax: 74 },
        { t: T.land - 0.05, name: 'stair', eye: () => highEye(F1.t), at: () => { const a = highAt(F1.t); return [a[0], a[1] + 0.45, a[2]]; }, atP: () => f1Tilt(highEye(F1.t), highAt(F1.t), 5), fp: 64, fd: 56, ease: 'lin',
          hold: () => { const m = f1Head(cast.marcus, null, 1.62), q = f1Head(phoStand, null, 1.58); return [m && [m[0], m[1], m[2], 0.16], q && [q[0], q[1], q[2], 0.16]]; }, back: 0.3, fmax: 74 },
""", """        /* (v35.0: ONE LENS AND ONE DISTANCE FOR THE WHOLE CLIMB. Solved again every frame for two men who climb, the hold drew back and came in, widened and closed, as they went (a phone's eye 0.3 m and back four times, 0.8 m a second changed in one picture), and in its first tenth of a second it
           asked for 75.6 degrees, past its 74, gave up and then took the whole of it at once: 56 to 74 in one picture. What it settled on for nearly all of the shot is what it is given now: 0.3 m further back and 62.5 degrees on a desk, the plain place and 64 to 69 on a phone; both heads inside the bars from the first half second to the landing) */
        ...[T.stair, T.land - 0.05].map((t0, i) => ({ t: t0, name: 'stair', eye: () => stairEye(F1.t), at: () => { const a = highAt(F1.t); return [a[0], a[1] + 0.45, a[2]]; }, atP: () => f1Tilt(highEye(F1.t), highAt(F1.t), 5), fp: 64, fd: 62.5, cut: !i, ease: 'lin' })),
""")
rep(Y, "      const highAt = (t) => { const s = phoClimbS(t); return [treadX(s) - 1.0, treadY(s) + 1.25, -3.68]; };\n",
 "      const highAt = (t) => { const s = phoClimbS(t); return [treadX(s) - 1.0, treadY(s) + 1.25, -3.68]; };\n      const stairEye = (t) => { const e = highEye(t); if (isNarrow()) return e; const a = highAt(t), d = [a[0] - e[0], a[1] + 0.45 - e[1], a[2] - e[2]], k = 0.3 / Math.hypot(d[0], d[1], d[2]); return e.map((q, j) => q - d[j] * k); };\n")

rep(Y, "    function f1Walk(P, t, t0, pts, v, rest, ryEnd, o = {}) {\n", """    /* (v35.0) and his way rounds them too: the mean of the path over 0.2 m either side of him, so he walks round a corner; his feet changed direction there in one picture (Grace at the sofa's end, 74 degrees). On a straight stretch, and at both ends, it is the path itself */
    function f1PathRound(pts, s, r0 = 0.2) {
      const L = f1PathLen(pts), r = Math.min(r0, s, L - s); if (!(r > 1e-3)) return f1PathAt(pts, s);
      let x = 0, z = 0, at = 0; const a = s - r, b = s + r;
      for (let i = 1; i < pts.length; i++) { const p = pts[i - 1], q = pts[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]), u0 = Math.max(a, at), u1 = Math.min(b, at + l);
        if (l > 1e-6 && u1 > u0) { const k = ((u0 + u1) / 2 - at) / l, w = (u1 - u0) / (b - a); x += w * lp(p[0], q[0], k); z += w * lp(p[1], q[1], k); } at += l; }
      return [x, z];
    }
    function f1Walk(P, t, t0, pts, v, rest, ryEnd, o = {}) {
""")
rep(Y, "at = f1PathAt(pts, sc), hd = f1PathHead(pts, sc), r0 = ", "at = f1PathRound(pts, sc), hd = f1PathHead(pts, sc), r0 = ")
rep(Y, "      graceSofa: [[-2.05, -2.3], [-0.75, -1.3], [-0.5, 0.3], [0.38, 0.42]],\n", "      graceSofa: [[-2.05, -2.3], [-0.75, -1.3], [-0.56, 0.36], [0.38, 0.42]],   // (v35.0: its corner 8 cm out, as she rounds it)\n")

rep(Y, """        { t: 0, name: 'ask', eye, at: () => { const g = graceFace(); return [g[0] + 0.05, g[1] - 0.18, g[2] + 0.12]; }, fp: 48, fd: 46, hold: () => { const g = graceFace(); return [[phoFace()[0], phoFace()[1] + 0.08, phoFace()[2], 0.12], [g[0], g[1] + 0.04, g[2], 0.13]]; }, back: 0.45, fmax: 60,
          holdP: () => { const g = graceFace(); return [[g[0], g[1] + 0.04, g[2], 0.16]]; } },
        { t: T.bag - 0.6, name: 'ask', eye: [eye[0] - 0.08, eye[1], eye[2] - 0.05], at: () => { const g = graceFace(); return [g[0] + 0.05, g[1] - 0.2, g[2] + 0.12]; }, fp: 46, fd: 44, hold: () => { const g = graceFace(); return [[phoFace()[0], phoFace()[1] + 0.08, phoFace()[2], 0.12], [g[0], g[1] + 0.04, g[2], 0.13]]; }, back: 0.45, fmax: 60,
          holdP: () => { const g = graceFace(); return [[g[0], g[1] + 0.04, g[2], 0.16]]; } },
""", """        /* (v35.0: the same picture, asked for as it is drawn: on a desk his eye 0.45 m back from where he kneels, which is as far as the hold ever took it; it is not asked any more for what no lens there can give) */
        { t: 0, name: 'ask', eye: isNarrow() ? eye : [eye[0] + 0.194, eye[1] + 0.056, eye[2] + 0.402], at: () => { const g = graceFace(); return [g[0] + 0.05, g[1] - 0.18, g[2] + 0.12]; }, fp: 48, fd: 46 },
        { t: T.bag - 0.6, name: 'ask', eye: isNarrow() ? [eye[0] - 0.08, eye[1], eye[2] - 0.05] : [eye[0] + 0.105, eye[1] + 0.062, eye[2] + 0.356], at: () => { const g = graceFace(); return [g[0] + 0.05, g[1] - 0.2, g[2] + 0.12]; }, fp: 46, fd: 44 },
""")

rep(Z, "        const ease = Math.min(0.3, 0.5 * 1.0 / Math.max(1, L));\n", "        const ease = o.ease || Math.min(0.3, 0.5 * 1.0 / Math.max(1, L));\n")

# ---- a look that is held stays where it is until he turns
rep(Z, """      const s = c01((t - A.t) / dt), s2 = s * s, s3 = s2 * s, h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + s, h01 = 3 * s2 - 2 * s3, h11 = s3 - s2;
      F2.shot = (A.n || '') + '>' + (B.n || '');
""", """      /* (a look HELD, his teacher on the telephone, stays where it is until he turns: carried on by its angle, the turn that comes after a hold of nine seconds swung it 5 to 15 degrees aside all through it) */
      const held = (m, a, b, h) => { if (h < 2.5) return m; const q = (b - a) / h; return m * q <= 0 ? 0 : Math.sign(m) * Math.min(Math.abs(m), 3 * Math.abs(q)); };
      for (const j of [3, 4]) { if (P0) m0[j] = held(held(m0[j], v0[j], vA[j], A.t - P0.t), vA[j], vB[j], dt); if (P3) m1[j] = held(held(m1[j], vA[j], vB[j], dt), vB[j], v3[j], P3.t - B.t); }
      const s = c01((t - A.t) / dt), s2 = s * s, s3 = s2 * s, h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + s, h01 = 3 * s2 - 2 * s3, h11 = s3 - s2;
      F2.shot = (A.n || '') + '>' + (B.n || '');
""")
rep(Z, "      const m0 = new Array(n).fill(0), m1 = new Array(n).fill(0);\n      if (P0) { const v0 = f2ByAngle(f2Val(P0, nar), vA[3]), d", "      const m0 = new Array(n).fill(0), m1 = new Array(n).fill(0); let v0, v3;\n      if (P0) { v0 = f2ByAngle(f2Val(P0, nar), vA[3]); const d")
rep(Z, "      if (P3) { const v3 = f2ByAngle(f2Val(P3, nar), vB[3]), d", "      if (P3) { v3 = f2ByAngle(f2Val(P3, nar), vB[3]); const d")
rep(Z, "        K.push({ t: Bm.walk0 - 1.0, e: from.e.slice()", "        K.push({ t: Bm.walk0 - 1.6, e: from.e.slice()")
rep(Z, "(v35.0: a second before his first step, as his teacher's words end: he went round 115 degrees in the step itself)", "(v35.0: a second and a half before his first step, as his teacher's words end: he went round 115 degrees in the step itself)")

# ---- on a phone he is as much in the picture at her door as he was
rep(Y, "        { t: T.land, name: 'land', eye: OPEN1.land.eye, at: [-2.95, 1.38, -2.12], fp: 52, fd: 44, cut: true },\n",
       "        /* (v35.0: he calls through her door standing straighter, 9 cm further from it: a phone's picture goes the two degrees with him) */\n        { t: T.land, name: 'land', eye: OPEN1.land.eye, at: [-2.95, 1.38, -2.12], atP: [-2.994, 1.38, -2.097], fp: 52, fd: 44, cut: true },\n")

# ---- on a phone both heads stay in the picture up the last steps: the lens opens once, slowly, and stays open
rep(Y, "        ...[T.stair, T.land - 0.05].map((t0, i) => ({ t: t0, name: 'stair', eye: () => stairEye(F1.t), at: () => { const a = highAt(F1.t); return [a[0], a[1] + 0.45, a[2]]; }, atP: () => f1Tilt(highEye(F1.t), highAt(F1.t), 5), fp: 64, fd: 62.5, cut: !i, ease: 'lin' })),\n",
       """        /* (a phone's picture is as high as it is narrow: it begins wider and lower, his teacher whole at the foot of the stair, draws in, and from 27 to 30.6 s opens again by five degrees, evenly, and looks two degrees higher: Marcus's head keeps its room over the last steps) */
        ...[[T.stair, 68.5], [T.stair + 1.6, 64], [T.stair + 3.4, 64], [T.stair + 7.0, 69], [T.land - 0.05, 69]].map(([t0, fp], i) => ({ t: t0, name: 'stair', eye: () => stairEye(F1.t), at: () => { const a = highAt(F1.t); return [a[0], a[1] + 0.45, a[2]]; },
          atP: () => f1Tilt(highEye(F1.t), highAt(F1.t), 3 + 2 * smo(c01((F1.t - T.stair) / 1.4)) + 2 * smo(c01((F1.t - T.stair - 3.4) / 3.2)) * (1 - smo(c01((F1.t - T.land + 2.2) / 1.6)))), fp, fd: 62.5, cut: !i, flow: true })),
""")
