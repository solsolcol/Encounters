import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5c4-move'); from lib import rep, D
F='c_yfilm.js'
def src(): return open(D+'tree/parts/'+F,encoding='utf-8').read()
def cut(a,b,new):      # what stands from the text a up to the text b (each once) goes for `new`; b stays
    s=src(); i=s.index(a); assert s.count(a)==1,(s.count(a),a[:80]); j=s.index(b,i); old=s[i:j]; open(D+'tree/parts/'+F,'w',encoding='utf-8').write(s[:i]+new+s[j:]); return old
# ---- the way on foot: which way round, how quick, how far gone
rep(F, "         o: { at: [x, z], ry, from, to, off (the standing take's own clock ahead of the film's), acts:", "         o: { at: [x, z], ry, from, to, off (the standing take's own clock ahead of the film's), beat (where in the step they set off), side (1 or -1: which way round a half turn goes), quick (degrees a second at the most), acts:")
rep(F, "    const JH = 60, JD = Math.PI / 180, JC = 7;\n", "    const JH = 60, JD = Math.PI / 180, JC = 8;\n")
rep(F, "        const most = (v > 2 ? 200 : 165) * JD, want = to == null ? 0 : Math.max(-most, Math.min(most, angTo(ry, to) / 0.2)); w = near(w, want, (v > 2 ? 15 : 12) / JH); ry += w / JH;\n",
"""        const most = (o.quick || (v > 2 ? 200 : 165)) * JD; let e = to == null ? 0 : angTo(ry, to); if (o.side && Math.abs(e) > 2.4 && e * o.side < 0) e += o.side * 2 * Math.PI;
        w = near(w, Math.max(-most, Math.min(most, e / 0.2)), (v > 2 ? 16 : 12) / JH); ry += w / JH;
""")
rep(F, "        A.set([x, z, ry, ph, mv, b, v], i * JC); }\n", "        A.set([x, z, ry, ph, mv, b, v, s], i * JC); }\n")
rep(F, "    /* where they are at the film's moment t: [x, z, ry, the cycle, how much of the legs, the run's share, metres a second] */\n", "    /* where they are at the film's moment t: [x, z, ry, the cycle, how much of the legs, the run's share, metres a second, metres along the way they are on] */\n")
rep(F, "    /* SEVERAL PEOPLE'S WAYS, NOBODY THROUGH ANYBODY:", """    /* the road's own line from s0 to s1 (road metres), at d0 and over to d1 in its first `over` metres: points for a way */
    const roadWay = (s0, s1, d0, d1 = d0, over = 4) => { const L = [], n = Math.max(2, Math.ceil(Math.abs(s1 - s0) / 1.5)); for (let i = 1; i <= n; i++) { const s = lp(s0, s1, i / n); L.push(roadPos(s, lp(d0, d1, smo(c01(Math.abs(s - s0) / over))))); } return L; };
    /* SEVERAL PEOPLE'S WAYS, NOBODY THROUGH ANYBODY:""")
# ---- Ryan beside him on the held walk: his standing take's own clock
rep(F, "pose(P, tk, WLK.rDist / pace, true, rest, 1 - WLK.rMove, t % 4);\n", "pose(P, tk, WLK.rDist / pace, true, rest, 1 - WLK.rMove, t % P.acts[rest].getClip().duration);\n")
rep(F, "    function wkRyanAt() { const e = smo(c01((WLK.at - 0.02) / 0.16)); return", "    function wkRyanAt() { const e = smo(c01((WLK.at - 0.02) / 0.25)); return")
# ---- ending B's eight: the legs at the pace they go
rep(F, "    function gaitF(P, n, x, z, ry, dist, mv, run, restT, off = 0) {\n", "    function gaitF(P, n, x, z, ry, dist, mv, v, restT, off = 0) {\n")
rep(F, """      const g = run ? G.r : G.w, ph = (dist / (g.pace * g.cyc) + off) % 1, tg = (g.str + ph * g.cyc) % g.dur, nm = run ? 'Running' : 'Walking';
      const rk = (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts[rk];
      if (mv >= 0.999 || !R) pose(P, nm, tg, true); else pose(P, nm, tg, true, rk, 1 - mv, restT % R.getClip().duration);
""", """      const [b, ground] = legsAt(G, v), ph = (dist / ground + off) % 1, tw = (G.w.str + ph * G.w.cyc) % G.w.dur, tr = (G.r.str + ph * G.r.cyc) % G.r.dur;
      const rk = (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts[rk], still = mv < 0.999 && !!R;
      pose(P, 'Walking', tw, true, b > 0.001 ? 'Running' : null, b * mv, tr, still ? rk : null, 1 - mv, still ? restT % R.getClip().duration : 0);
""")
rep(F, """       walk (run false) or its own run (run true: the run that came with its rig) at the phase that distance gives, each from its
       left heel's strike (c_play.js GAIT54); its rest under it while it sets off (`mv`, 0 standing to 1 moving). A body with no
       run of its own stands as it was */
""", """       walk, with as much of its own run let into it as the speed `v` it goes at needs (v35.0: legsAt; Auntie Lily walked at 1.3 m/s on a walk made for 0.98, its steps played a third too fast), at the phase that distance
       gives, each from its left heel's strike (c_play.js GAIT54); its rest under it while it sets off (`mv`, 0 standing to 1 moving). A body with no run of its own stands as it was */
""")
rep(F, "      gaitF(P, n, x, z, ry, d, mv, false, t, w.i * 0.29);\n", "      gaitF(P, n, x, z, ry, d, mv, w.v, t + w.i * 0.37, w.i * 0.29);\n")
# ---- ending A: "Walk first."
cut("    function lineWalkF(order, s0, dir, t, t0, v) {\n", "    function picEndA(T) {\n", """    /* (v35.0, the motion check, 8 spins and 71 snaps: at "Walk first." the eight turned round in 0.4 s on one spot, all of them at 449 degrees a second, and walked off at one pace on takes played up to 1.42 times
       their beat. Their ways are journeys: from the words themselves each comes round in a second and more, those two by two toward each other, the ones nearest the village first, and goes at a walk of
       their own, the front a little quicker, so nobody closes on anybody) */
    const LWAYS = new WeakMap(), LATE54 = { desmond: 0.1, jason: 0, ravi: 0.12, benny: 0.05, mala: 0, meiling: 0.14, rose: 0.02, lily: 0.1 };
    function lineWays(order, s0, dir, T, t0) {
      if (LWAYS.has(T)) return LWAYS.get(T);
      const nr = Math.ceil(order.length / 2) - 1, J = {};
      order.forEach((n, i) => { const row = Math.floor(i / 2), q = lineSpot(i, order.length, s0, dir), v = 1.36 + 0.03 * row;
        J[n] = journey(n, { at: roadPos(q.s, q.d), ry: q.ry, from: t0 - 0.05, to: T.village + 0.1, off: i * 0.37, beat: 0.15 + i * 0.29, side: i % 2 ? 1 : -1,
          acts: [{ t: t0 + (nr - row) * 0.14 + (LATE54[n] || 0), go: roadWay(q.s, q.s - v * (T.village - t0) - 2, q.d), v, up: 0.7 }] }); });
      LWAYS.set(T, J); return J;
    }
""")
rep(F, "      const tGo = T.zv54A3 + 0.6, TL = STATION.turn.line;\n", "      const tGo = T.zv54A3 + 0.35, TL = STATION.turn.line, LW = lineWays(others, TL.s, TL.dir, T, tGo);\n")
rep(F, "{ if (t >= tGo) lineWalkF(others, TL.s, TL.dir, t, tGo, 1.35); else lineF(others, TL.s, TL.dir, t); wkRyan(t, T); }\n", "{ if (t >= tGo) { for (const n of others) journeyF(cast[n], LW[n], t); } else lineF(others, TL.s, TL.dir, t); wkRyan(t, T); }\n")
rep(F, "        else if (t < T.village) { lineWalkF(others, TL.s, TL.dir, t, tGo, 1.35); hideF(cast.ryan); morningOff(); }\n", "        else if (t < T.village) { for (const n of others) journeyF(cast[n], LW[n], t); hideF(cast.ryan); morningOff(); }\n")
rep(F, "        const s0 = RS.lampA - 2, v = 1.4,", "        const s0 = RS.lampA - (k === 'A' ? 0.9 : 2), v = 1.4,")
# ---- ending C: Jason comes forward (and walkF, whose last two users these were)
cut("    /* A PERSON WALKED BY A FILM'S CLOCK from `a` to `b` (world [x, z]) between t0 and t1, eased at both ends, the walk take's\n", "    /* ================================================================ ENDING B (15 Dec 2026, the tracker's CP7.6; the plan's\n", "")
rep(F, "      return stubFilm('endC', keys, rest.looks, (t) => {\n", """      const jaI = others.indexOf('jason'), jJ = journey('jason', { at: [jA.x, jA.z], ry: jA.ry, from: T.js54C1 - 0.7, to: T.walk + 0.1, off: jaI * 0.41, beat: 0.15, acts: [{ t: T.js54C1 - 0.6, go: [jB], v: 1.2, up: 0.6, down: 0.8 }] });
      return stubFilm('endC', keys, rest.looks, (t) => {
""")
rep(F, "          if (n === 'jason') walkF(cast.jason, [q.x, q.z], jB, T.js54C1 - 0.4, T.js54C1 + 2.4, t, q.ry, q.ry);\n", "          if (n === 'jason') journeyF(cast.jason, jJ, t);\n")
# ---- ending D: the run, the fall, the stop, the way back to him
cut("      const iB = others.indexOf('benny'), qB = iB >= 0 ? spot('benny') : null, t0B = startOf('benny');\n", "      }, (t) => {\n        /* the beams: up from their hands toward the tree, swinging as they look; the dropped phone's beam spinning on the road */\n", """      /* (v35.0, the motion check, 167 faults in this film's ten seconds of running: everybody spun round in 0.4 s (672 degrees a second, Auntie Rose 2,707), ran on a run played at three quarters of its
         beat or snapped from one pose into the next, and stopped, turned and set off again each with a jolt. Every way here is a journey now (c_yfilm.js, "A WAY GONE ON FOOT"): the half turn at the
         scream takes a second, as quick as a frightened body turns; the legs run as fast as the ground asks; and Uncle Benny, going down, slides on a little as a running man does, his legs still
         running into the fall) */
      const laneOf = (q) => q.d < -0.01 ? q.d - 0.15 : q.d > 0.01 ? q.d + 0.25 : 0, RJ = {}, SLIDE = 0.75;
      const runWay = (n, i, q, acts) => journey(n, { at: [q.x, q.z], ry: q.ry, from: tRun - 0.1, to: T.village + 0.1, off: i * 0.41, beat: 0.1 + (i % 3) * 0.3, side: i % 2 ? 1 : -1, quick: 222, acts });
      const iB = others.indexOf('benny'), qB = spot('benny');
      RJ.benny = runWay('benny', iB, qB, [{ t: startOf('benny'), go: roadWay(qB.s, qB.s - 45, qB.d, laneOf(qB)), v: runOf('benny').v, up: runOf('benny').A }, { t: tFall, stop: SLIDE }]);
      const sB = qB.s - journeyAt(RJ.benny, T.village)[7], dB = laneOf(qB);
      /* (Jason kneels at his chest, a full step to his side: the first pictures had his feet among Uncle Benny's) */
      const benAt = { s: sB + 0.70, d: dB - 0.49 }, jasAt = { s: benAt.s + 0.45, d: Math.min(1.15, benAt.d + 1.05) }, chestAt = { s: benAt.s + 0.45, d: benAt.d };
      /* (the three who walk back stand where the lens, stopped behind them, sees them all: Ravi and Desmond on his side away from Jason,
         Mala beyond his head; each 1.0 m or more from him, from Jason and from each other; `w` when each sets off after turning. Not Mei
         Ling: her face smiles as it was made, and the shot held on him stood her smiling over a fallen man, the first pictures of R88) */
      const AROUND54 = { ravi: { s: benAt.s - 0.3, d: -0.75, w: 0.25 }, desmond: { s: benAt.s + 0.8, d: -0.85, w: 0.5 }, mala: { s: benAt.s - 1.5, d: -0.45, w: 0.1 } };
      const benXZ = roadPos(chestAt.s, chestAt.d), benLook = () => [benXZ[0], 0.45, benXZ[1]];
      const FALL_END = 2.29, KNEEL_UP = 1.45, KNEEL_DOWN = 0.2, seesAt = {};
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
      others.forEach((n, i) => { if (n === 'benny') return; const q = spot(n), RU = runOf(n), t0 = startOf(n), lane = laneOf(q);
        if (n === 'jason') { RJ[n] = runWay(n, i, q, [{ t: t0, go: roadWay(q.s, Math.min(q.s - 1, jasAt.s + 2.5), q.d, lane).concat([roadPos(jasAt.s, jasAt.d)]), v: RU.v, up: RU.A, down: 1.0, then: benXZ }]); return; }
        const tR = tFall + RU.r, tT = tR + 0.6 * RU.D, W = AROUND54[n]; seesAt[n] = tT;
        const run = [{ t: t0, go: roadWay(q.s, q.s - 45, q.d, lane), v: RU.v, up: RU.A }, { t: tR, stop: RU.D }, { t: tT, face: benXZ }]; RJ[n] = runWay(n, i, q, run);
        /* (who has stopped beside him already has nowhere to walk back to) */
        if (W) { const [x, z] = journeyAt(RJ[n], T.village), at = roadPos(W.s, W.d); if (Math.hypot(at[0] - x, at[1] - z) > 0.7) RJ[n] = runWay(n, i, q, run.slice(0, 2).concat([{ t: tT, face: at }, { t: tT + 0.6 + W.w, go: [at], v: 1.45, up: 0.6, down: 0.9, then: benXZ }])); } });
      /* Ryan: his face up at the tree; he runs after the others when they run, faster than they do (his own run, on the footway's left, past his eyes on their left: R86); and he too stops where he is
         when Uncle Benny goes down, half a second after, and turns to him (R88) */
      const tRy = tRun;                 // (the lens left him for Auntie Rose half a second before: he comes round out of its sight, and is past it as Uncle Benny goes down)
      { const tR = tFall + 0.5, sR = STATION.turn.ryan.s; seesAt.ryan = tR + 0.54;
        RJ.ryan = journey('ryan', { at: [R.x, R.z], ry: R.ry, from: tRun - 0.4, to: T.village + 0.1, off: 0, beat: 0.1, quick: 222,
          acts: [{ t: tRy, go: roadWay(sR, benAt.s - 2.6, STATION.turn.ryan.d, -1.15, 6), v: 3.9, up: 0.6 }, { t: tR, stop: 0.9 }, { t: seesAt.ryan, face: benXZ }] }); }
      const ways = others.concat(['ryan']);
      return stubFilm('endD', keys, rest.looks, (t) => {
        WLK.ft = t;
        if (t >= T.village) { rest.onFrame(t); beamsOff(); fallShadow(null, 0, 0); return; }
        if (t <= tFall) fallShadow(null, 0, 0);
        ways.forEach((n, i) => { const P = cast[n], J = RJ[n], t0 = n === 'ryan' ? tRy : startOf(n); if (!P) return;
          /* (Uncle Benny goes down where his run has him: Meshy's own fall on his own rig (falling_down, library 366), out of his run in a
             third of a second, then still on the ground where it leaves him; never taken out of the picture) */
          if (n === 'benny' && t > tFall && P.acts && P.acts.Fall_Down) { const [x, z, ry, ph, mv, b] = journeyAt(J, t), G = GAIT54.benny, c = ph - Math.floor(ph), k = 1 - smo(c01((t - tFall) / 0.4));
            P.hidden = false; put(P, x, z, ry, 0); if (P.ready) { P.group.visible = true; fallCurve(P, 'Fall_Down'); }
            pose(P, 'Fall_Down', Math.min(FALL_END, t - tFall), false, k > 0.001 ? 'Running' : null, k * b, (G.r.str + c * G.r.cyc) % G.r.dur, k > 0.001 ? 'Walking' : null, k * (1 - b), (G.w.str + c * G.w.cyc) % G.w.dur);
            fallShadow(roadPos(benAt.s + 0.3, benAt.d), faceOut(sB), 0.8 * smo(c01((t - tFall - 0.6) / 0.4))); return; }
          /* (Jason, a row behind him in his column, runs to him, comes to a stop at his side and turns to him, and as he calls to him goes
             down on one knee beside him: Meshy's own kneel on his own rig (Kneel_on_One_Knee_and_Stand, library 365), its rising played
             back from its standing to its knee over 1.25 s, then held; his hands as the take holds them, touching nobody) */
          const tS = n === 'jason' && P.acts && P.acts.Kneel_Stand && J.still != null ? J.still : Infinity;
          if (t > tS) { const [x, z, ry] = journeyAt(J, t), tK = Math.max(tS + 0.35, T.js54D2 + 0.35), x0 = c01((t - tK) / 1.25), tk = KNEEL_UP - (KNEEL_UP - KNEEL_DOWN) * x0, k = smo(c01((t - tS) / 0.5)), rk = P.takes54.rest, Rk = P.acts[rk];
            P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
            if (Rk && k < 0.999) pose(P, 'Kneel_Stand', tk, false, rk, 1 - k, (t + J.off) % Rk.getClip().duration); else pose(P, 'Kneel_Stand', tk, false); return; }
          journeyF(P, J, t); if (!P.ready) return;
          /* (their faces up, Ryan's from the first, theirs with the beams, and down again as they go; then to Uncle Benny as they come round to him) */
          const up = (n === 'ryan' ? 1 : smo(c01((t - T.beams - 0.2 * i) / 0.7))) * (1 - smo(c01((t - t0 + 0.1) / 0.4))), to = seesAt[n] != null ? smo(c01((t - seesAt[n] - 0.2) / 0.8)) : 0;
          if (up > 0.002) lookNow(P, crownPt(), up, 0.95, 0); else if (to > 0.002) lookNow(P, benLook(), to, 0.95, 0); });
""")
# ---- the run itself (c_cast.js): the pelvis without its jerk
rep('c_cast.js', "      if (E) P.then.push(() => standEasy(P, R.rest, E));\n", """      if (E) P.then.push(() => standEasy(P, R.rest, E));
      /* THE RUN WITHOUT ITS JERK (R86, 16 Dec 2026, Chad: "when they run they look clumsy and not like real running"; v35.0, the motion check): at every footfall Meshy's Running throws the pelvis 33 mm
         back in a thirtieth of a second and forward again, the head with it: 39 mm out of its way where a runner's goes some 16 to 20. Its place is read over its neighbours round the stride (along
         the ground over a tenth of a second, up and down over half of that: the bounce stays), the feet left where they come down; the spine, which made up for the jerk, evened with it */
      P.then.push(() => takeAgain(P, 'Running', (H, S, N) => { const at = (i, c, w) => { let s = 0, n = 0; for (let k = -6; k <= 6; k++) { const g = Math.exp(-k * k / (2 * w * w)); s += g * H[(((i + k) % N) + N) % N].p[c]; n += g; } return s / n; };
        return H.map((h, i) => new THREE.Vector3(at(i, 'x', 2.6) - h.p.x, at(i, 'y', 1.1) - h.p.y, at(i, 'z', 2.6) - h.p.z)); }, 1.3));
""")
# ---- how hard they push off, and how they come to stand
rep(F, """      const RUN54 = { desmond: { v: 3.15, j: 0.12, A: 0.7, r: 0.55, D: 0.9 }, jason: { v: 3.3, j: 0.05, A: 0.55 }, ravi: { v: 3.45, j: 0.2, A: 0.6, r: 0.35, D: 0.8 },
                      benny: { v: 3.4, j: 0, A: 0.65 }, mala: { v: 3.5, j: 0.26, A: 0.6, r: 0.7, D: 0.9 }, meiling: { v: 3.55, j: 0.1, A: 0.5, r: 0.6, D: 0.85 },
                      rose: { v: 3.85, j: 0, A: 0.45, r: 0.95, D: 1.0 }, lily: { v: 3.75, j: 0.18, A: 0.55, r: 0.85, D: 0.95 } };
""", """      /* (v35.0: each `A` a quarter of a second longer: a body gets up to a run over most of a second; at 0.45 Auntie Rose's hips were thrown forward as from a sling. Desmond's `r` a little later: he is past Uncle
         Benny again before he stops, and walks back to him, as he did) */
      const RUN54 = { desmond: { v: 3.15, j: 0.12, A: 0.95, r: 0.78, D: 0.95 }, jason: { v: 3.3, j: 0.05, A: 0.8 }, ravi: { v: 3.45, j: 0.2, A: 0.85, r: 0.35, D: 0.95 },
                      benny: { v: 3.4, j: 0, A: 0.9 }, mala: { v: 3.5, j: 0.26, A: 0.85, r: 0.7, D: 1.0 }, meiling: { v: 3.55, j: 0.1, A: 0.75, r: 0.6, D: 1.05 },
                      rose: { v: 3.85, j: 0, A: 0.75, r: 0.95, D: 1.25 }, lily: { v: 3.75, j: 0.18, A: 0.8, r: 0.85, D: 1.05 } };
""")

# ---- Uncle Benny lies ON the footway
rep(F, "    function picEndD(T) {\n      WLK.ft = 0; beamsMake();\n", r"""    /* HE LIES ON IT (v35.0). Set down by his lowest point, that is all of him that touched: the soles of his slippers. Meshy's falling_down has bare feet under it: his seat stayed 6 cm and the hands and
       forearms he props himself on 14 to 17 cm over the footway, held so in a close shot for ten seconds, over his own shadow. From the moment he is down (t0 to t1 of the take) his hips come down
       until his seat is on the ground, the legs reaching to their own feet again (takeAgain), and his back gives at the waist, both ways it has to, until his arms are on it, his back never through
       it. Every arm, hand and look is the take's own. Once a body, as the film is made */
    function laidDown(P, name, t0, t1) {
      const waist = P && P.hips && P.hips.children.find(b => /Spine/.test(b.name)); if (!P || !P.ready || !P.acts || !P.acts[name] || !waist || P.laid54) return; P.laid54 = name;
      /* (some seven hundred points of his skin, the body a close shot draws: his feet and legs, his seat, his back, each arm) */
      let o = null; P.model.traverse(q => { if (q.isSkinnedMesh && (!o || q.geometry.attributes.position.count > o.geometry.attributes.position.count)) o = q; }); if (!o) return;
      const v = new THREE.Vector3(), V = () => new THREE.Vector3(), PART = [['foot', /(Foot|ToeBase|Leg)$/, 160], ['seat', /Hips$|UpLeg$/, 160], ['trunk', /Spine\d*$/, 110], ['armL', /Left(Fore)?(Arm|Hand)$/, 130], ['armR', /Right(Fore)?(Arm|Hand)$/, 130]];
      const LIST = (() => { const g = o.geometry.attributes, n = g.position.count, step = Math.max(1, Math.floor(n / 16000)), B = o.skeleton.bones.map(b => (PART.slice().reverse().find(x => x[1].test(b.name)) || [null])[0]), L = {}, out = [];
        for (let j = 0; j < n; j += step) { let b = 0, m = -1; for (let k = 0; k < 4; k++) { const w = g.skinWeight.getComponent(j, k); if (w > m) { m = w; b = g.skinIndex.getComponent(j, k); } } if (B[b]) (L[B[b]] = L[B[b]] || []).push(j); }
        for (const [p, , most] of PART) { const l = L[p] || [], by = Math.max(1, l.length / most); for (let i = 0; i < l.length; i += by) out.push([l[Math.floor(i)], p]); } return out; })();
      const read = (A, t, skin) => { A.time = t; P.mixer.update(0); P.group.updateWorldMatrix(true, false); P.group.updateMatrixWorld(true); const g = P.group.getWorldPosition(V()).y, R = { all: Infinity, seat: Infinity, trunk: [], armL: [], armR: [], c: waist.getWorldPosition(V()), q: P.hips.getWorldQuaternion(new THREE.Quaternion()) };
        if (skin) for (const [j, key] of LIST) { o.getVertexPosition(j, v); v.applyMatrix4(o.matrixWorld); v.y -= g; if (v.y < R.all) R.all = v.y; if (key === 'seat') { if (v.y < R.seat) R.seat = v.y; } else if (key !== 'foot' && v.y < 0.45) R[key].push(v.clone()); } R.c.y -= g; return R; };
      const A0 = P.acts[name], d = A0.getClip().duration, N = Math.round(d * 30), at = (i) => Math.min(d - 1e-3, d * i / N), k = (i) => smo(c01((d * i / N - t0) / (t1 - t0))), I0 = Math.floor(t0 * 30), on = (i) => i >= I0 && ((i - I0) % 2 === 0 || i === N), was = Object.keys(P.acts).map(n => [n, P.acts[n].getEffectiveWeight(), P.acts[n].time]);
      const soft = (L) => L.map((_, i) => { let s = 0, n = 0; for (let m = -3; m <= 3; m++) { const g = Math.exp(-m * m / 3), x = L[Math.max(0, Math.min(L.length - 1, i + m))]; s += g * x; n += g; } return s / n; });
      const only = () => { for (const n in P.acts) P.acts[n].setEffectiveWeight(n === name ? 1 : 0); };
      /* (read at every second key; the ones between, from their neighbours) */
      const fill = (L) => L.map((x, i) => x != null ? x : (L[i - 1] + (L[i + 1] != null ? L[i + 1] : L[i - 1])) / 2);
      only(); const low = []; for (let i = 0; i <= N; i++) { if (i >= I0 && !on(i)) { low.push(null); continue; } const R = i < I0 ? null : read(A0, at(i), true); low.push(R ? Math.max(0, R.seat - R.all - 0.004) * k(i) : 0); }
      const drop = soft(fill(low)); takeAgain(P, name, (H) => H.map((_, i) => new THREE.Vector3(0, -drop[i], 0)));
      only(); const A = P.acts[name], clip = A.getClip(), T = clip.tracks.findIndex(t => t.name === waist.name + '.quaternion'), rx = [], rz = [], Q = [];
      /* (the turn about the waist that brings each arm's lowest point to the ground, both arms at once; the points turned and read again, as another of them may be the lowest then) */
      const w = new THREE.Quaternion(), turn = (x, z) => { const a = Math.hypot(x, z); return w.setFromAxisAngle(a > 1e-6 ? v.set(x / a, 0, z / a) : v.set(1, 0, 0), a); }, lowOf = (L, c, x, z) => { turn(x, z); let m = null; for (const p of L) { v.copy(p).sub(c).applyQuaternion(w); if (!m || v.y < m.y) m = v.clone(); } return m; };
      for (let i = 0; i <= N; i++) { const R = read(A, at(i), on(i)); Q.push(R.q, waist.quaternion.clone()); if (i >= I0 && !on(i)) { rx.push(null); rz.push(null); continue; } let x = 0, z = 0; const g = R.all - R.c.y;
        if (i >= I0 && R.armL.length && R.armR.length) { for (let n = 0; n < 5; n++) { const a = lowOf(R.armL, R.c, x, z), b = lowOf(R.armR, R.c, x, z), dA = g + 0.004 - a.y, dB = g + 0.004 - b.y, D = a.x * b.z - a.z * b.x; if (Math.abs(D) < 0.03) break;
            x += (dA * b.x - dB * a.x) / D; z += (dA * b.z - dB * a.z) / D; const most = Math.hypot(x, z); if (most > 0.4) { x *= 0.4 / most; z *= 0.4 / most; } }
          for (let n = 0; n < 12 && R.trunk.length && lowOf(R.trunk, R.c, x, z).y < g - 0.008; n++) { x *= 0.9; z *= 0.9; } x *= k(i); z *= k(i); }       // (his back stops at the ground)
        rx.push(x); rz.push(z); }
      if (T >= 0) { const X = soft(fill(rx)), Z = soft(fill(rz)), q = new THREE.Quaternion(), out = []; for (let i = 0; i <= N; i++) { turn(X[i], Z[i]); q.copy(Q[2 * i]).invert().multiply(w).multiply(Q[2 * i]).multiply(Q[2 * i + 1]); const n = out.length, m = n && out[n - 4] * q.x + out[n - 3] * q.y + out[n - 2] * q.z + out[n - 1] * q.w < 0 ? -1 : 1; out.push(m * q.x, m * q.y, m * q.z, m * q.w); }
        const tr = clip.tracks.slice(); tr[T] = new tr[T].constructor(tr[T].name, Float32Array.from({ length: N + 1 }, (_, i) => d * i / N), Float32Array.from(out)); A.stop(); P.mixer.uncacheAction(clip); const B = P.mixer.clipAction(new THREE.AnimationClip(name, d, tr)); B.enabled = true; B.play(); P.acts[name] = B; }
      fallCurve(P, name); for (const [n, w, t] of was) { P.acts[n].setEffectiveWeight(w); P.acts[n].time = t; } P.mixer.update(0);
    }
    function picEndD(T) {
      WLK.ft = 0; beamsMake(); laidDown(cast.benny, 'Fall_Down', 1.0, 1.5);
""")

rep(F, "for (let j = 0; j < pos.count; j += 40) { q.getVertexPosition(j, v); v.applyMatrix4(M); if (v.y < m) m = v.y; } }", "for (let j = 0, by = Math.max(40, Math.floor(pos.count / 2400)); j < pos.count; j += by) { q.getVertexPosition(j, v); v.applyMatrix4(M); if (v.y < m) m = v.y; } }")

# ---- his own steps after them: he comes up to Uncle Benny at the second he did, so that an upright phone still sees the three walk back
rep(F, "      const runL = () => Math.max(0.01, STATION.turn.at.s - (benAt.s + 3.4)), runP = (t) => walkProf(t, T.zv54D2, T.zv54D2 + runL() / 1.75 + 0.65);\n",
       "      /* (v35.0: Uncle Benny goes down 1.8 m sooner, having turned before he ran: at 1.75 m a second the lens stood over him a second early, and an upright phone, which holds only the two of them there, never saw\n         Desmond and Ravi walk back to him (R88): 1.5 m a second brings it there when it came) */\n      const runL = () => Math.max(0.01, STATION.turn.at.s - (benAt.s + 3.4)), runP = (t) => walkProf(t, T.zv54D2, T.zv54D2 + runL() / 1.5 + 0.65);\n")
