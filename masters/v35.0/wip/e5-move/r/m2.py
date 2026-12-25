# m2.py : film by film. c_nav.js the settle's glide; c_yfilm.js walks, talks, turns, throws, the lens's quick moves; z_tail.js the collector's last breath
R='/root/e5n/tree/masters/v28.0/parts/'; F={}
def rep(f,a,b,n=1):
    s=F.get(f) or open(R+f,encoding='utf-8').read(); assert s.count(a)==n,(f,s.count(a),a[:110]); F[f]=s.replace(a,b)
Y='c_yfilm.js'; N='c_nav.js'; Z='z_tail.js'
# ---- the settle, gone over to
rep(N,"""        list.push({ P, x: b[0], z: b[1], f: footOf(P), ry: P.group.rotation.y, may, walking, e, rank: may ? (walking ? 2 : 1) : 0 });
""","""        list.push({ P, x: b[0], z: b[1], f: footOf(P), ry: P.group.rotation.y, may, walking, e, rank: may ? (walking ? 2 : 1) : 0, g0: film && may ? [P.group.position.x, P.group.position.z] : null });
""")
rep(N,"""        if (easeOn) navLimbEase(list, want);
      }
    }
""","""        if (easeOn) navLimbEase(list, want);
      }
      if (film && navFrame.t != null && navFrame.f !== FILMS5.together) navGlide(list);
    }
    /* (v35.0) GONE OVER TO, NEVER SET. What the settle asks of each of a film's people in this picture (off the solids, off each other,
       off an arm) is followed as a weight on a spring, on the film's own clock: asked whole in one picture, his teacher stood 12 cm
       further in the lift from one picture to the next, and Ton 43 cm further at the gate. A cut (the film's own place for him half a
       metre off), a seek, another film: where its picture asks, at once. The Naga's film is as it was */
    const navGl = new Map();
    function navGlide(list) {
      const T = navFrame.t, Fm = navFrame.f, W = 8.5;
      for (const it of list) { if (!it.g0) continue; const g = it.P.group.position, wx = g.x - it.g0[0], wz = g.z - it.g0[1], s = navGl.get(it.P);
        if (!s || s.f !== Fm || T < s.t || T - s.t > 0.25 || Math.hypot(it.g0[0] - s.px, it.g0[1] - s.pz) > 0.5) { navGl.set(it.P, { x: wx, z: wz, vx: 0, vz: 0, t: T, f: Fm, px: it.g0[0], pz: it.g0[1] }); continue; }
        const dt = T - s.t, e = Math.exp(-W * dt), qx = (s.vx + W * (s.x - wx)) * dt, qz = (s.vz + W * (s.z - wz)) * dt;
        const nx = wx + (s.x - wx + qx) * e, nz = wz + (s.z - wz + qz) * e; s.vx = (s.vx - W * qx) * e; s.vz = (s.vz - W * qz) * e; s.x = nx; s.z = nz; s.t = T; s.px = it.g0[0]; s.pz = it.g0[1];
        const mx = it.g0[0] + nx - g.x, mz = it.g0[1] + nz - g.z; if (Math.abs(mx) + Math.abs(mz) < 1e-6) continue;
        g.x += mx; g.z += mz; const cs = navCarry.get(it.P); if (cs) for (const c of cs) if (c.parent === world) { c.position.x += mx; c.position.z += mz; } }
    }
""")
# ---- a walk that turns before it sets off, and says when it ends
rep(Y,"""      if (tw <= 0) { const a = pts[0]; put(P, a[0], a[1], o.ry0 != null ? o.ry0 : fmPathHead(pts, 0)); pose(P, rest[0], restT, loop); return false; }
""","""      /* (v35.0) `lead`: so many seconds before he goes he begins to turn the way he will go (asked for from then on); where the walk ends is told (P.walkTo5) */
      const h0 = fmPathHead(pts, 0), lead = o.lead || 0, tS = o.ry0 != null ? fmTurnSecs(o.ry0, h0, 0.35) : 0.35, uT = smo(c01((tw + lead) / tS)); P.walkTo5 = t0 + T;
      if (tw <= 0) { const a = pts[0]; put(P, a[0], a[1], o.ry0 != null ? o.ry0 + angTo(o.ry0, h0) * uT : h0); pose(P, rest[0], restT, loop); return false; }
""")
rep(Y,"""      put(P, at[0], at[1], r0 + angTo(r0, hd) * smo(c01(tw / (o.ry0 != null ? fmTurnSecs(o.ry0, fmPathHead(pts, 0), 0.35) : 0.35))));
""","""      put(P, at[0], at[1], r0 + angTo(r0, hd) * uT);
""")
# ---- a talk: a take that is the rest itself; a gesture that may come in later than the voice
rep(Y,"""    function fmTalk(P, who, t, t0, secs, take) {
      if (!P || !P.ready) return;
      const tk = take || (P.talkTake || null), into = smo(c01((t - t0) / 0.35)),""","""    /* (v35.0: where the talk's take IS his rest, his rest: mixed with itself it had no weight left and he sank toward his bind pose for a third
       of a second at both ends of Ton's line in the lift. `from`: the gesture comes in from then, if the voice begins before he stands) */
    function fmTalk(P, who, t, t0, secs, take, from = t0) {
      if (!P || !P.ready) return;
      const tk = take || (P.talkTake || null), into = smo(c01((t - Math.max(t0, from)) / 0.35)),""")
rep(Y,"""      if (!tk || !P.acts[tk] || t < t0 || outOf >= 1) { pose(P, r[0], r[1], r[2]); return; }
""","""      if (!tk || tk === r[0] || !P.acts[tk] || t < t0 || outOf >= 1) { pose(P, r[0], r[1], r[2]); return; }
""")
# ---- the lens: a move between two keys may go by its angle
rep(Y,"""      if (A.yaw != null || B.yaw != null || !A.at || !B.at) { const [ya, pa] = fmKeyYP(A),""","""      /* (v35.0: `turn`: the look goes from the one to the other by its angle: run along the line between the two things looked at, it went the faster the nearer that line passed) */
      if (A.yaw != null || B.yaw != null || B.turn || !A.at || !B.at) { const [ya, pa] = fmKeyYP(A),""")
# ---- his own steps: the eye goes down and comes up as a walk does, without a corner at each step, and ends on one
rep(Y,"""        if (t > T.step && t < T.step + 2.2) yaw.position.y += -0.018 * Math.abs(Math.sin((t - T.step) * Math.PI / 0.6));
""","""        if (t > T.step && t < T.step + 2.4) yaw.position.y += -0.018 * Math.sin((t - T.step) * Math.PI / 0.6) ** 2;      // (v35.0: rounded at each step and ended on the fourth: cut off 0.2 s before it, his eye rose 1.6 cm in one picture)
""")
rep(Y,"""        if (t > T.in && t < T.slip) yaw.position.y += -0.016 * Math.abs(Math.sin((t - T.in) * Math.PI / 0.55));
""","""        if (t > T.in && t < T.slip) yaw.position.y += -0.016 * Math.sin((t - T.in) * Math.PI / 0.55) ** 2;
""")
# ================ the opening
rep(Y,"""          { t: T.ju5o1 - 1.4, name: 'number', eye: [0.04, EYE, 2.52], at: [0, 2.15, LIFT.z0], fp: 36, fd: 30 },
""","""          { t: T.ju5o1 - 1.55, name: 'number', eye: [0.04, EYE, 2.52], at: [0, 2.15, LIFT.z0], fp: 36, fd: 30 },
""")
rep(Y,"""          { t: T.ju5o1 - 0.6, name: 'car', eye: CAR5.eye, at: [0.08, 1.42, 1.5], fp: 68, fd: 52 },
          { t: T.ju5o1 + 0.5, name: 'jun',""","""          { t: T.ju5o1 - 0.6, name: 'car', eye: CAR5.eye, at: [0.08, 1.42, 1.5], fp: 68, fd: 52, turn: true },
          { t: T.ju5o1 + 0.5, turn: true, name: 'jun',""")
rep(Y,"""          { t: T.tn5o1 + SECS.tn5o1 - 0.2, name: 'ton', eye: CAR5.eye, at: () => fmHead(cast.ton, [-0.5, 1.5, 1.85]), fp: 68, fd: 52 },
          { t: T.chime, name: 'doors', eye: CAR5.eye, at: [0.03, 1.45, 0.6], fp: 70, fd: 60 },
""","""          /* (v35.0: from Ton's last word round to the doors as the chime sounds, there as they begin to open: 59 degrees in over a second; it was half of one) */
          { t: T.tn5o1 + SECS.tn5o1 - 0.15, name: 'ton', eye: CAR5.eye, at: () => fmHead(cast.ton, [-0.5, 1.5, 1.85]), fp: 68, fd: 52 },
          { t: T.chime + 0.65, name: 'doors', eye: CAR5.eye, at: [0.03, 1.45, 0.6], fp: 70, fd: 60, turn: true },
""")
# ================ the devotee
rep(Y,"kohDoor: [-8.35, -4.9], kohGate: [-7.82, GZ5 + 0.68]","kohDoor: [-8.05, -4.88], kohGate: [-7.82, GZ5 + 0.8]")
rep(Y,"[A.kohDoor, [-8.5, -6.0], [-8.4, -9.5], A.kohGate], 1.3, restOf5('koh', t), Math.PI + 0.2, { ry0: Math.PI });","[A.kohDoor, [-8.48, -5.35], [-8.5, -6.0], [-8.4, -9.5], A.kohGate], 1.3, restOf5('koh', t), Math.PI + 0.2, { ry0: Math.PI });      // (v35.0: he stands clear of the leaf as it comes in, at its handle's side: it swung through him)")
rep(Y,"const ry = t < T.ph5d2 - 0.2 ? toKoh : fmTurn(t, T.ph5d2 - 0.2, T.ph5d2 + 0.6, toKoh, toMe);","const t2 = T.ph5d2 - 0.4, ry = fmTurn(t, t2, t2 + fmTurnSecs(toKoh, toMe, 0.8), toKoh, toMe);")
rep(Y,"if (t >= T.turn) { fmWalk(P, t, T.turn, [A.phoIn,","if (t >= T.turn + 0.1) { fmWalk(P, t, T.turn + 0.1, [A.phoIn,")
rep(Y,"lookNow(P, 'lens', 0.85 * (1 - smo(c01((t - T.turn) / 0.6))), 0.7); return; }","lookNow(P, 'lens', 0.85 * (1 - smo(c01((t - T.turn - 0.1) / 0.6))), 0.7); return; }")
rep(Y,"[STATION.hunt.ton.x, STATION.hunt.ton.z]], 1.0, restOf5('ton', t), STATION.hunt.ton.ry);","[STATION.hunt.ton.x, STATION.hunt.ton.z]], 1.0, restOf5('ton', t), STATION.hunt.ton.ry, { ry0: 0 });")
rep(Y,"""        whenReady(cast.jun, (P) => { if (t < T.in + 0.9) { put(P, A.junW[0], A.junW[1], 0.1); fmRest(P, 'jun', t); }
          else fmWalk(P, t, T.in + 0.9, [A.junW,""","""        /* (v35.0: Jun a second later: the two of them met in the gateway and went round each other there) */
        whenReady(cast.jun, (P) => { if (t < T.in + 2.1) { put(P, A.junW[0], A.junW[1], 0.1); fmRest(P, 'jun', t); }
          else fmWalk(P, t, T.in + 2.1, [A.junW,""")
rep(Y,"[STATION.hunt.jun.x, STATION.hunt.jun.z]], 1.05, restOf5('jun', t), STATION.hunt.jun.ry);","[STATION.hunt.jun.x, STATION.hunt.jun.z]], 1.05, restOf5('jun', t), STATION.hunt.jun.ry, { ry0: 0.1 });")
rep(Y,"          { t: T.turn, name: 'pho', eye: A.eyeIn, at: PHO, fp: 36, fd: 32 },\n","          { t: T.turn - 0.2, name: 'pho', eye: A.eyeIn, at: PHO, fp: 36, fd: 32 },\n")
# ================ the preparation
rep(Y,"""          { t: T.ko5p1 + SECS.ko5p1, name: 'doorway', eye: [-8.15, EYE, -8.6],""","""          { t: T.ko5p1 + SECS.ko5p1 - 0.1, name: 'doorway', eye: [-8.15, EYE, -8.6],""")
rep(Y,"""          { t: T.noans + 0.6, name: 'nonanswer',""","""          { t: T.noans + 0.6, turn: true, name: 'nonanswer',""")
rep(Y,"fmTalk(P, 'pho', t, T.ph5p2, SECS.ph5p2, 'Talk_with_Hands_Open'); lookNow(P, 'lens', 0.85, 0.7); }","fmTalk(P, 'pho', t, T.ph5p2, SECS.ph5p2, 'Talk_with_Hands_Open', (P.walkTo5 || 0) + 0.15); else fmRest(P, 'pho', t); lookNow(P, 'lens', 0.85, 0.7); }")
# ================ the bag
for a,b in (("'mage_soell_cast_3', fmRun(t, T.room1 + 0.4, T.room1 + 3.2, 0.2, 2.9))","'mage_soell_cast_3', fmCast5(t - T.room1 - 0.35))"),("'mage_soell_cast_3', fmRun(t, T.room2 + 0.3, T.room2 + 3.0, 0.2, 2.9))","'mage_soell_cast_3', fmCast5(t - T.room2 - 0.25))"),("'mage_soell_cast_3', fmRun(t, T.room3 + 0.3, T.room3 + 3.0, 0.2, 2.9))","'mage_soell_cast_3', fmCast5(t - T.room3 - 0.25))")): rep(Y,a,b)
rep(Y,"""    const fmPing = (t, from, len, secs) =>""","""    /* (v35.0) HIS TEACHER'S DRAWING-IN, at four fifths of the take's own pace from the first to the last: run through on a curve it went half as fast
       again as the take in its middle, a blow and not a gathering */
    const fmCast5 = (d) => Math.min(2.9, 0.2 + 0.8 * (d <= 0 ? 0 : d < 0.5 ? d * d : d - 0.25));
    const fmPing = (t, from, len, secs) =>""")
rep(Y,"""          { t: T.ph5b6 + 0.05, name: 'pho', eye: A.liftEye,""","""          { t: T.ph5b6 + 0.35, turn: true, name: 'pho', eye: A.liftEye,""")
rep(Y,"""          { t: T.in, name: 'doors', eye: A.liftEye, at: [0.0, 1.45, 1.6], fp: 62, fd: 54 },
""","""          { t: T.in + 0.4, turn: true, name: 'doors', eye: A.liftEye, at: [0.0, 1.45, 1.6], fp: 62, fd: 54 },
""")
rep(Y,"""          else if (t > T.in + 0.9) fmWalk(P, t, T.in + 0.9, [A.liftPho, [0.1, 1.05], A.inPho], 0.8, restOf5('pho', t), Math.PI,
                                          { ry0: faceTo(A.liftPho[0], A.liftPho[1], A.liftEye[0], A.liftEye[2]) });""","""          else if (t > T.in + 0.25) { fmWalk(P, t, T.in + 0.9, [A.liftPho, [0.03, 0.95], [0.03, 1.5], A.inPho], 0.8, restOf5('pho', t), Math.PI,
                                          { ry0: faceTo(A.liftPho[0], A.liftPho[1], A.liftEye[0], A.liftEye[2]), lead: 0.65 });
            const kl = 0.8 * (1 - smo(c01((t - T.in - 0.25) / 0.6))); if (kl > 0.002) lookNow(P, 'lens', kl, 0.7); }""")
rep(Y,"""            const walking = t > T.in + 0.45 && fmWalk(P, t, T.in + 0.45, [A.liftTon, [-0.02, 1.0], A.inTon], 0.9, ['give', 2.6, 0, false], Math.PI, { ry0 });
""","""            const walking = t > T.in && fmWalk(P, t, T.in + 0.45, [A.liftTon, [-0.02, 1.0], [-0.02, 1.5], A.inTon], 0.9, ['give', 2.6, 0, false], Math.PI, { ry0, lead: 0.45 });
""")
rep(Y,"""            if (t > T.in) fmWalk(P, t, T.in, [A.liftJun, A.inJun], 0.9, restOf5('jun', t), Math.PI); }""","""            if (t > T.in - 0.7) fmWalk(P, t, T.in, [A.liftJun, [0.02, 1.2], [0.04, 1.5], A.inJun], 0.9, restOf5('jun', t), Math.PI, { ry0: faceTo(A.liftJun[0], A.liftJun[1], A.liftPho[0], A.liftPho[1]), lead: 0.7 }); }""")
# ================ the endings: the five throws; the quick looks
rep(Y,"""          const wf = tr > RT.dip && tr < RT.bag ? smo(c01((tr - RT.dip) / 0.4)) : 0;
          if (wf > 0) { const cyc = ((tr - RT.dip) % 2.2 + 2.2) % 2.2, wc = smo(c01(cyc / 0.25)) * (1 - smo(c01((cyc - 1.95) / 0.25))), r = restOf5('phoS', t);
            pose(P, 'Sit_Cheer_with_Left_Hand', 0.25 + cyc * 0.85, false, r[0], 1 - wf * wc, r[1]); }
""","""          /* (v35.0: each throw is the take's own from its first moment, his hand down at the bowl, to its last: begun a quarter of a second into it and
             gone into in a quarter of a second, his hand went from his lap to over his head at eleven metres a second, five times. It rises a little slower
             than the take's, and is where it was as the water leaves it, 1.7 s into each) */
          const uf = tr - RT.dip + 0.15, wf = uf > 0 && tr < RT.bag;
          if (wf) { const cyc = uf % 2.2, wc = smo(c01(cyc / 0.3)) * (1 - smo(c01((cyc - 1.9) / 0.3))), r = restOf5('phoS', t);
            pose(P, 'Sit_Cheer_with_Left_Hand', throw5(cyc), false, r[0], 1 - wc, r[1]); }
""")
rep(Y,"""    const fmCast5 = (d) =>""","""    const THROW5 = [[0, 0, 0.35], [0.75, 0.45, 0.95], [1.85, 1.70, 1.25], [2.2, 2.2, 1.2]];
    const throw5 = (u) => { let i = 0; while (i < 2 && u > THROW5[i + 1][0]) i++; const a = THROW5[i], b = THROW5[i + 1], h = b[0] - a[0], x = c01((u - a[0]) / h), y = 1 - x; return a[1] * y * y * (1 + 2 * x) + b[1] * x * x * (3 - 2 * x) + h * (a[2] * x * y * y - b[2] * x * x * y); };
    const fmCast5 = (d) =>""")
rep(Y,"""             { t: E.lid - 0.2, name: 'col', eye: me, at: COL, fp: 42, fd: 36 },
             { t: E.lid + 0.4, name: 'lid',""","""             { t: E.lid - 0.5, name: 'col', eye: me, at: COL, fp: 42, fd: 36 },
             { t: E.lid + 0.65, turn: true, name: 'lid',""")
rep(Y,"""             { t: E.co5C1 + SECS.co5C1 - 0.1, name: 'col', eye: me, at: COL, fp: 44, fd: 38 },
             { t: E.three + 0.5, name: 'three',""","""             { t: E.co5C1 + SECS.co5C1 - 0.2, name: 'col', eye: me, at: COL, fp: 44, fd: 38 },
             { t: E.three + 0.8, turn: true, name: 'three',""")
rep(Y,"""             { t: E.across, name: 'across',""","""             { t: E.across + 0.3, turn: true, name: 'across',""")
rep(Y,"""             { t: E.down, name: 'col', eye: me,""","""             { t: E.down + 0.55, turn: true, name: 'col', eye: me,""")
rep(Z,"['co5t2', 0.4], ['@end']]);","['co5t2', 0.85], ['@end']]);")
for f,s in F.items(): open(R+f,'w',encoding='utf-8').write(s)
print('m2 laid')
