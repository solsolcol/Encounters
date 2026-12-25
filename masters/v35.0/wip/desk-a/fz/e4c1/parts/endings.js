    /* ================================================================= THE ENDINGS (§4.7) and THE CODA (§4.8) */
    const ROOM_EYE = () => [RX + CMAT.x, RMC.EYE.y, CMAT.z];
    /* (v35.0, docs/V35.0-E4C1.md 2: "IT IS PERFECTLY STILL, AND IT IS NEARER THAN IT WAS") the lens has no hand in this room, ever; but each time his eyes leave the master and come back (`backs`: when), the master is a hand's breadth and a half nearer than he was, and while he is looked at he comes a centimetre a second, which nobody sees happen. Only the pictures of HIM: Pong is where he always is.
       `from`: how near the film has already come of itself */
    const NEARER = (t, backs, from = 0) => { const e = ROOM_EYE(); let n = 0, t0 = 0; for (const b of backs) if (t >= b) { n++; t0 = b; } return n ? [e[0], e[1] - 0.012 * n, e[2] - Math.min(0.72, from + 0.14 * n + 0.011 * (t - t0))] : e; };
    const MASTER_HEAD = () => headOf(cast.master, [RX + MASTER.x, 1.22, MASTER.z]);
    const PONG_HEAD = () => headOf(cast.pongR, [RX - 0.95, 0.88, -0.2]);
    const DOOR_STEP = [RDOOR.x, 0.5 + 1.62, RDOOR.z - 0.45];
    /* the room as the storm left it, and the people in it (a scene begins from the decision) */
    /* THE STORM, WATCHED (v24.12): every picture by the film's clock (STORM), so a seek, a skip and a slow phone land on the
       same room. Each change is made in a shot that cannot see it; the lit beats are the FLASH light and the rest the
       candles' DARK; each flash's flicker fires once a run as its moment passes (onceAt). The first and the last shots are
       his own eyes on the master at play's kneeling look (a little down: −0.06), so the film begins on the frame play has
       and hands back on it. Her figure fades by where she falls on the screen (herFrame) — in the frame's outer quarter
       only — so she is at the door's edge in the first flash on a desktop, and a step closer at the edge on every screen in
       the fourth */
    function stormFrame(t) {
      const S = STORM, nw = isNarrow(), eye = ROOM_EYE();
      roomCtl.cup(t >= S.cupMv ? 1 : 0);
      roomCtl.clothShift(t >= S.clothMv); roomCtl.clock(t < S.clothMv);
      herCtl.show(true); herCtl.at(t >= S.herMv ? 'step' : 'door');
      const F = [S.f1, S.f2, S.f3, S.f4, S.f5];
      const lit = F.some((f, i) => t >= f && t < f + (i === 2 ? S.lit3 : S.lit));
      fLook(lit ? 'FLASH' : 'DARK', lit ? 0.05 : 0.25);
      F.forEach((f, i) => onceAt('storm' + i, t, f, () => { if (kit && kit.lightning) kit.lightning({ power: i === 4 ? 1.4 : 1.0, near: 0.95 }); }, 0.7));
      const pov = [RX + CMAT.x, eye[1] - 0.12, MASTER.z - 0.05];             // his kneeling look: the master, a little down
      if (t < S.s2) { fLens(72); camAt(eye, pov); }                          // flash 1: the room, as play left his eyes
      else if (t < S.s3) {                                                   // flash 2: the cup moved — the wet ring where it stood
        const k = smo(sgk(t, S.s2, S.s3));
        fLens(nw ? 56 : 40);
        camAt([RX + 0.34 - 0.03 * k, 0.80 - 0.03 * k, -0.50 - 0.04 * k], [RX + 0.16, RMC.LOWT.top + 0.04, RMC.CUP[0].z]);
      } else if (t < S.s3b) {                                                // flash 3: the cloth over the bowl, lying differently
        fLens(nw ? 52 : 38);
        camAt([RX - 0.10, 0.76, -0.52], [RX + RMC.BOWL.x, RMC.LOWT.top + 0.06, RMC.BOWL.z]);
      } else if (t < S.s4) {                                                 // and in the same flash, the clock: its pendulum still
        fLens(nw ? 52 : 40);
        camAt([RX + 0.40, 1.48, -1.42], [RX + RMC.CLOCK.x, (RMC.CLOCK.y0 + RMC.CLOCK.y1) / 2 + 0.02, RM.z0 + 0.1]);
      } else if (t < S.s5) {                                                 // flash 4: his eyes on the master, and her at their edge
        const k = smo(sgk(t, S.s4, S.s5));
        fLens(72);
        camAt([eye[0], eye[1], eye[2] - 0.12 * k], pov);
      } else if (t < S.back) {                                               // flash 5, the loudest: and nothing has changed
        const k = smo(sgk(t, S.s5, S.back));
        fLens(nw ? 50 : 40);
        camAt([RX, 1.06 - 0.02 * k, -0.92 - 0.06 * k], MASTER_HEAD());
      } else { fLens(72); camAt(eye, pov); }                                 // back to his eyes: play takes over on this frame
    }
    function roomAfter() {
      fLook('HUSH');
      roomCtl.tube(false); roomCtl.rain(0, 0.01); roomCtl.cup(1); roomCtl.clothShift(true); roomCtl.clock(false); roomCtl.smokeStraight(true);
    }
    /* a slow look round the room: the table's smoke (straight now), the cloth (still), the doorway (empty) */
    function lookRound(t, t0, eye) {
      const k = sgk(t, t0, t0 + 6.4), qs = [[RX + 0.0, 0.92, -1.22], [RX - 0.28, 0.46, -1.08], [RX + 2.06, 1.18, -2.5]];
      const q = k < 0.36 ? lp3(MASTER_HEAD(), qs[0], smo(k / 0.36)) : k < 0.66 ? lp3(qs[0], qs[1], smo((k - 0.36) / 0.3)) : lp3(qs[1], qs[2], smo((k - 0.66) / 0.34));
      camAt(eye, q);
    }
    /* the book in his hands for the ending's own line (A, D): a macro on the page, the pen writing it */
    function bookShot(t, t0, t1, at, line) {
      const B = fBook;
      B.g.visible = true; B.g.position.set(at[0], at[1], at[2]); B.g.rotation.set(0, at[3] || 0, 0);
      const ents = bookEntries();             // (v24.9: what he did, never a page written in play)
      const k = sgk(t, t0 + 0.5, t1 - 1.1);
      const pen = bookDraw(B, { mode: 'back', entries: ents, n: ents.length, last: line, lastK: k, titleL: W.ledWho || 'Who is he?', titleR: W.ledSaw || 'What I saw' });
      if (!pen) return;
      const n = bookPoint(B, pen[0], pen[1]);
      fLens(isNarrow() ? 36 : 30);
      const ry = at[3] || 0, bx = Math.sin(ry), bz = Math.cos(ry);           // the book's own "toward him" (+z when it lies square to him)
      camAt([n.x + bx * 0.17 + bz * 0.02, n.y + 0.25, n.z + bz * 0.17 - bx * 0.02], [n.x - bx * 0.02, n.y, n.z - bz * 0.02]);
      penAt(fPen, n, [0.4 * bz + 0.46 * bx, 0.8, 0.46 * bz - 0.4 * bx], t > t1 - 1.1 ? 0.012 * smo(sgk(t, t1 - 1.1, t1 - 0.6)) : 0);
    }
    function bookAway() { fBook.g.visible = false; fPen.visible = false; }

    /* (v24.32) the walk out of the yard through the gateway (v24.5's line, L5-5 and L5-12), as one smooth curve from below
       the room's steps to past the gate — ending A's eye and Pong walk it, and ending B's walk to the pickup joins it */
    const WALK_A = walkCurve([[8.3, -4.35], [7.5, -2.9], [6.4, -1.0], [5.2, 1.2], [3.9, 3.5], [2.6, 5.7], [1.5, 7.8], [0.9, 9.8], [0.7, 11.6]]);
    /* (v24.32) ending B's way out: from the step at the door, down the room's three steps on their right (Pa Noi stands
       off their left foot), then round toward the gate */
    const WALK_B = walkCurve([[7.9, -6.05], [8.15, -5.45], [8.4, -4.55], [8.1, -3.4], [7.2, -1.9], [6.4, -1.0], [5.2, 1.2]]);
    /* (v24.32) ending C's way out, from the foot of the steps through the gateway's middle to short of the pickup; and
       ending D's, from the foot of the steps (where he turned back to Pong: the eye from its second point, Pong walking it
       from the first, behind him) toward the gateway and the shelter past it */
    const WALK_C = walkCurve([[RDOOR.x, RDOOR.z + 1.3], [6.0, -1.0], [3.6, 3.2], [1.6, 6.6], [0.7, 8.6], [1.2, 10.2]]);
    const D_C0 = [RDOOR.x - 1.0, RDOOR.z + 3.4];
    const WALK_DP = walkCurve([[RDOOR.x - 0.5, RDOOR.z + 2.1], D_C0, [5.7, 0.2], [4.3, 2.8], [2.8, 5.4], [1.3, 7.6], [0.6, 9.4], [1.6, 11.0], [3.6, 12.6]]);
    const WALK_D = walkCurve([D_C0, [5.7, 0.2], [4.3, 2.8], [2.8, 5.4], [1.3, 7.6], [0.6, 9.4], [1.6, 11.0], [3.6, 12.6]]);
    /* the eye's floor down the room's steps as one slope (groundAt's three treads would drop the eye 17 cm at a time),
       from the step at the door to where his feet are past the last tread — 0.85 m, so the half metre down is three
       steps' worth (camtrack: on 0.6 m the eye dropped it in half a second) */
    function stepGround(x, z) {
      const RX0 = CMP.ROOMX;
      if (x > 7.15 && x < 8.65 && z > RX0.z1 - 0.4 && z < RX0.z1 + 1.2) return RX0.base * c01((RX0.z1 + 1.2 - z) / 0.85);
      return groundAt(x, z);
    }
    /* ---- A · STILL: he observes and decides nothing */
    function endA(t) {
      const T = END.A, it = play.item || 'takrut';
      dogScene({ up: 1, look: 1 });                       // (v24.13) the dog under the sala's eave, awake, watching him go
      waiAt(t < T.out ? smo(sgk(t, T.pao + 4.4, T.pao + 5.4)) * (1 - smo(sgk(t, T.bless + 2.6, T.bless + 3.4))) : 0);   // his wai after the pao, through the blessing
      if (t < T.out) {
        roomAfter();
        cabCtl.show(false);
        const eye = ROOM_EYE();
        if (t < T.pao) {                                                                   // his eyes down: his breath, the drips
          const k = smo(sgk(t, 0.3, 3.0)) * (1 - smo(sgk(t, 4.6, T.pao)));
          fLens(isNarrow() ? 64 : 58);
          camAt(eye, lp3(MASTER_HEAD(), [RX + 0.12, 0.08, -0.62], k));
        } else if (t < T.bless) {                                                          // the pao: three breaths onto his crown
          const k = smo(sgk(t, T.pao, T.bless));
          fLens(lp(isNarrow() ? 64 : 58, isNarrow() ? 50 : 42, k));     // (v24.24, L6-1: from the lens it inherits — it jumped 13–19 %)
          camAt(lp3(eye, [RX + 0.02, 1.0, -0.22], k), MASTER_HEAD());
          /* he bows his head over him for the three breaths (8.6, 9.4, 10.2), and returns the wai with a nod (v24.5, L3-3:
             the bow came at 11.5, after the breaths, which were heard over a man sitting upright) */
          cast.master.bow = t > T.pao + 1.4 && t < T.pao + 4.3 ? 0.42 : t > T.pao + 5.6 && t < T.bless - 0.4 ? 0.2 : 0;
        } else if (t < T.look) {                                                           // the blessing, and Pong's word for the piece
          cast.master.bow = 0;
          const onPong = t > T.bless + 3.2 && t < T.bless + 12.0;
          /* (v24.24, L6-1: eased back out of the pao's push-in over its first 1.2 s — undone in one frame, it jumped 22 %) */
          const b = smo(sgk(t, T.bless, T.bless + 1.2));
          fLens(lp(isNarrow() ? 50 : 42, isNarrow() ? 56 : 48, b));
          camAt(lp3([RX + 0.02, 1.0, -0.22], NEARER(t, [T.bless + 12.0]), b), onPong ? PONG_HEAD() : MASTER_HEAD());
          gaze(cast.pongR, onPong);
        } else if (t < T.book) {
          fLens(lp(isNarrow() ? 56 : 48, isNarrow() ? 60 : 54, smo(sgk(t, T.look, T.look + 1.2))));   // (v24.24, L6-1: eased, under "Go well")
          lookRound(t, T.look, NEARER(t, [T.bless + 12.0]));
        } else {
          bookShot(t, T.book, T.out, [RX + 0.04, 0.012, -0.34, 0], W.endAline || "I don't know what I saw.");
        }
        return;
      }
      bookAway();
      if (t < T.walk) {                                                                    // outside: the washed yard; Pa Noi and her guavas
        fLook('AFTER');
        cabCtl.show(false);
        const P = cast.noi, nx = RDOOR.x - 0.35, nz = RDOOR.z + 1.15;
        fPut(P, nx, nz, faceTo(nx, nz, DOOR_STEP[0], DOOR_STEP[2]));
        /* (v24.5, L5-6: Pong out with him, where his walk will begin — a walk stops while its world is hidden, and his walk
           to the steps came back in this shot, beside Pa Noi and facing the lens, then jumped 1.9 m at T.walk) */
        fPut(cast.pong, RDOOR.x - 0.2, RDOOR.z + 2.6, faceTo(RDOOR.x - 0.2, RDOOR.z + 2.6, DOOR_STEP[0], DOOR_STEP[2]));
        gaze(P, t > T.out + 1.2);                                                        // she looks at him to give them (CP9: her eyes were on her hands)
        const k = smo(sgk(t, T.out + 0.2, T.out + 2.4));                               // the washed yard, then her (before she speaks)
        fLens(isNarrow() ? 58 : 50);
        camAt(DOOR_STEP, lp3([2.0, 1.1, 5.0], headOf(P, [nx, 1.5, nz]), k));
        /* the bag: in her hand; held out to him; taken below the frame (a man carrying a bag at his side does not see it —
           CP9, by photograph: held up in the viewmodel it floated beside a pointing hand). (v24.32) In her LEFT hand, the
           one her gesture holds out to him — in the right it hung at her side while the left reached out empty (photographed) */
        const give = T.out + 8.8;
        handFree();
        const h = handOf(P, /LeftHand(_\d+)?$/);
        if (t < give && h) { guava.visible = true; guava.position.copy(h); guava.rotation.set(0, 0, 0); }
        else if (t < give + 0.9 && h) {
          const g = smo(sgk(t, give, give + 0.9));
          guava.visible = true; guava.rotation.set(0, 0, 0);
          guava.position.set(lp(h.x, DOOR_STEP[0] + 0.18, g), lp(h.y, DOOR_STEP[1] - 1.05, g), lp(h.z, DOOR_STEP[2] + 0.28, g));
        } else guava.visible = false;
        onceAt('A.give', t, T.out + 7.6, () => { if (!P.one) personDo(P, 'Checkout_Gesture'); });
        return;
      }
      if (t < T.cab) {                                                                     // across the yard to the gate, Pong ahead
        fLook('AFTER');
        handFree(); guava.visible = false;
        /* (v24.5: the walk goes out through the GATEWAY — ROUTE_OUT's line — where it went over the low wall beside it, 0.1 m
           over the folded leaf's top rail, with Pong's legs through the leaf in front of the lens (L5-5); it begins clear of
           Pa Noi, whose head it opened 0.45 m from (L5-11), and it looks on past its end (L5-12)) */
        /* (v24.32) the same line walked (WALK_A, a smooth curve through it): Pong sets off from where he stood at 1.4 m/s,
           and the eye follows 0.9 s later at 1.35 — he stays 2.7 to 3 m ahead, where his back was a phone's whole frame —
           the view on his walking body at his shoulders' height, never his head (CP9: on the path's own line he walked at a
           phone's left edge; on the curve he walks its middle) */
        const sP = 1.4 + walkS(t, T.walk, 1.4), vP = walkV(t, T.walk, 1.4), sC = walkS(t, T.walk + 0.9), vC = walkV(t, T.walk + 0.9);
        walkOn(cast.pong, WALK_A, sP, vP);
        if (cast.pong) cast.pong.lookAt = null;
        const pp = pathAt(WALK_A, Math.min(pathLen(WALK_A), sP)), f = pathAhead(WALK_A, sC, 3.0);
        fLens(isNarrow() ? 62 : 56);
        camAt(walkEye(WALK_A, sC, vC, groundAt), cast.pong && cast.pong.ready ? [pp[0], 1.36, pp[1]] : [f[0], 1.45, f[1]]);
        return;
      }
      handFree();
      if (t < T.wide) {                                                                    // in the pickup, up the lane: "Strong, right?" / "...Maybe."
        fLook('AFTER');
        cabCtl.show(true); cabCtl.drops(0.22);
        driveAt([[2.0, 13.4], [1.8, 16.0], [0.4, 18.6], [-2.6, 20.2], [-12, 22.4]], T.cab, T.wide + 1.4, t, { easeIn: true });
        const tk = (t > T.cab + 0.4 && t < T.cab + 4.6) ? smo(sgk(t, T.cab + 0.4, T.cab + 1.1)) * (1 - smo(sgk(t, T.cab + 3.9, T.cab + 4.6))) : 0;
        gaze(cast.pongCab, tk > 0.5, CAB_GLANCE);
        fLens(cabLens());
        camAt(cabEye(...CAB_EYE), lp3(cabEye(-0.32, 1.45, -3.0), faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)), tk));
        return;
      }
      if (t < T.coda) {                                                                    // the wide: the dyke road into the gold seam
        fLook('AFTER');
        cabCtl.show(false);
        /* from the road's edge behind it, the pickup away down the dyke road into the gold seam at the horizon (the
           panorama's −x is where the low sun is); the palms line the right of the frame (CP9: from the yard on a long
           lens its side filled a phone's frame) */
        const x = -14 - 6.0 * (t - T.wide);
        pickupAt(x, 22.4, Math.PI / 2);
        fLens(isNarrow() ? 40 : 32);
        camAt([-7.0, 2.1, 25.6], [x - 24, 2.0, 22.0]);
        return;
      }
      codaFrame(t - T.coda, 'A');
    }

    /* ---- B · THE QUESTION: he asks, and is seen */
    function endB(t) {
      const T = END.B;
      dogScene({ up: 1, look: 1 });                       // (v24.13) the dog under the sala's eave, awake, watching him go
      if (t < T.door) {
        roomAfter();
        cabCtl.show(false);
        const eye = ROOM_EYE();
        herCtl.at('door'); herCtl.show(t > T.look && t < T.pong + 2.0);
        const toMaster = (t > T.ask + 3.4 && t < T.look) || (t > T.pong + 9.0 && t < T.come + 3.8);
        const toHim = t < T.ask + 3.4 || (t >= T.pong && t <= T.pong + 9.0) || (t >= T.come + 3.8 && t < T.come + 10.0);
        if (cast.pongR) { if (toMaster) { cast.pongR.lookAt = cast.master.head || null; cast.pongR.neck = null; } else if (toHim) gaze(cast.pongR, true); else { gaze(cast.pongR, false); cast.pongR.lookAt = null; } }
        if (t < T.ask) {                                                                   // to Pong, low
          fLens(isNarrow() ? 56 : 48);
          camAt(eye, PONG_HEAD());
        } else if (t < T.look) {                                                           // Pong startled; then he asks the master in Thai
          const k = smo(sgk(t, T.ask + 3.0, T.ask + 4.2));
          fLens(isNarrow() ? 56 : 48);                               // (v24.24, L6-1: the lens it inherits, on Pong both sides)
          camAt(eye, lp3(PONG_HEAD(), MASTER_HEAD(), k));
        } else if (t < T.pong) {                                                           // the master does not turn round: a long look, then his answer
          const k = smo(sgk(t, T.look, T.look + 6.0)), fov = lp(isNarrow() ? 56 : 48, isNarrow() ? 44 : 34, k);   // (v24.24, L6-1: from the lens it inherits)
          fLens(fov);
          /* he looks at the client a long time; the client's eyes go past him to the doorway and come back. The glance
             puts the doorway three quarters of the way to the frame's edge on THIS screen — where she is seen and only
             there (her look) — so on a phone, whose frame is a third as wide, the master leaves it for the glance (CP9,
             by photograph: on a phone the doorway never came into the frame and she was never seen) */
          const mh = MASTER_HEAD(), e0 = lp3(eye, [RX + 0.0, 1.0, -0.3], k);
          const dr = [RX + RMC.HER.door.x, 1.42, RMC.HER.door.z];
          const half = Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * innerWidth / Math.max(1, innerHeight));
          const bm = Math.atan2(mh[0] - e0[0], mh[2] - e0[2]), bd = Math.atan2(dr[0] - e0[0], dr[2] - e0[2]);
          const ba = bd - Math.sign(angTo(bm, bd)) * 0.75 * half, rr = Math.hypot(dr[0] - e0[0], dr[2] - e0[2]);
          const toDoor = [e0[0] + Math.sin(ba) * rr, lp(mh[1], dr[1], 0.5), e0[2] + Math.cos(ba) * rr];
          const g = smo(sgk(t, T.look + 6.2, T.look + 7.6)) * (1 - smo(sgk(t, T.look + 9.4, T.look + 10.6)));
          camAt(e0, lp3([mh[0], mh[1] - 0.02, mh[2]], toDoor, g));
        } else if (t < T.who) {                                                            // Pong, uneasy
          fLens(isNarrow() ? 56 : 48);
          camAt(eye, PONG_HEAD());
        } else {                                                                           // who taught him? "...Nobody." Come back. "Maybe another time."
          const onPong = (t > T.who + 2.3 && t < T.who + 5.2) || (t > T.come + 3.8 && t < T.come + 10.0);   // (v24.24, L6-3: on Pong's first word — the master's words stood over his face)
          fLens(isNarrow() ? 52 : 44);
          camAt(onPong ? eye : NEARER(t, [T.who, T.who + 5.2, T.come + 10.0], 0.2), onPong ? PONG_HEAD() : MASTER_HEAD());      // (v35.0: the long look before it had come 30 cm of itself, and he was back where he sat at the start)
        }
        return;
      }
      herCtl.show(false);
      if (cast.pongR) cast.pongR.lookAt = null;
      if (t < T.cab) {                                                                     // out of the samnak: Pa Noi's goodbye; down the steps to the pickup
        fLook('AFTER');
        cabCtl.show(false);
        handFree();
        /* (v24.32) she stands BESIDE the foot of the steps, not in front of them: there, his way down passed 0.7 m from her
           and her head rose through the bottom of the frame as he went (photographed on a phone) */
        const P = cast.noi, nx = RDOOR.x - 1.15, nz = RDOOR.z + 0.75;
        fPut(P, nx, nz, faceTo(nx, nz, DOOR_STEP[0], DOOR_STEP[2]));
        /* (v24.5, L5-6: Pong has gone ahead to the pickup — his stopped walk to the steps came back here, beside Pa Noi) */
        fPut(cast.pong, 3.35, 11.8, Math.PI);
        /* (v24.32, Chad: "no need for the wife to give any business card, and no need to show the card. Just have the player
           exit the samnak normally, and the wife just say goodbye to him and he gets into the car with pong") on the step
           outside the door, his sandals on: her goodbye to him ("Get home safely... go home safe, na kha. Bye bye!", pn1bye),
           her right hand up to wave on "Bye bye" (4.1 s into her line; the take's hand is up 0.5 s in) and waving on as he
           goes; her line done, the eyes turn to the yard, where Pong waits by the pickup and watches him come, and he goes
           down the steps (on their far side from her) toward the gate; the car's door on the cut into the cab */
        const walk0 = T.door + 6.1;
        gaze(P, true);
        onceAt('B.wave', t, T.door + 4.6, () => { if (!P.one) personDo(P, 'Wave_One_Hand'); });
        if (t < walk0) {
          fLens(isNarrow() ? 56 : 48);
          camAt(DOOR_STEP, headOf(P, [nx, 1.5, nz]));
        } else {
          gaze(cast.pong, true);
          /* (down the steps: a slower start, 1.6 s to his pace) */
          const s = walkS(t, walk0 + 0.4, 1.35, 1.6), v = walkV(t, walk0 + 0.4, 1.35, 1.6), aim = smo(sgk(t, walk0, walk0 + 1.6));
          fLens(lp(isNarrow() ? 56 : 48, isNarrow() ? 60 : 54, aim));
          const eyeW = walkEye(WALK_B, s, v, stepGround);
          camAt(eyeW, aimEase(eyeW, headOf(P, [nx, 1.5, nz]), [3.35, 1.45, 11.8], aim));
        }
        return;
      }
      if (t < T.wide) {                                                                    // in the pickup: Pong thrilled
        fLook('AFTER');
        cabCtl.show(true); cabCtl.drops(0.18);
        handFree();
        driveAt([[2.0, 13.4], [1.8, 16.0], [0.6, 18.4], [3.0, 19.8], [30, 19.6]], T.cab, T.wide + 3.0, t, { easeIn: true });
        /* (v24.32: no card in his hand — the eyes on Pong through both his lines, eased on and off as A's are, then the road) */
        const tk = smo(sgk(t, T.cab + 0.4, T.cab + 1.1)) * (1 - smo(sgk(t, T.cab + 9.4, T.cab + 10.2)));
        gaze(cast.pongCab, tk > 0.5, CAB_GLANCE);
        fLens(cabLens());
        camAt(cabEye(...CAB_EYE), lp3(cabEye(-0.32, 1.45, -3.0), lp3(cabEye(0.447, 1.672, 0.015), faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)), 0.6), tk));      // (v35.0: where his face rests, and three fifths of what it does: v25.5, a picture never hangs on a living head)
        return;
      }
      handFree();
      if (t < T.coda) {                                                                    // the wide: the pickup away along the dyke
        fLook('AFTER');
        cabCtl.show(false);
        /* from the crown of the road behind it, the pickup going away east between the two rows of palms toward what is
           left of the storm (CP9, by photograph: from the verge by the shelter its posts and a palm trunk stood in the
           middle of a phone's frame and the pickup went behind them) */
        const x = 4 + 6.0 * (t - T.wide), k = sgk(t, T.wide, T.coda);
        pickupAt(x, 19.6, -Math.PI / 2);
        fLens(isNarrow() ? 40 : 28);
        camAt([lp(-4.0, -2.5, k), 1.75, 20.9], [x + 10, 1.6, 19.9]);
        return;
      }
      codaFrame(t - T.coda, 'B');
    }

    /* ---- C · CERTAIN: fear decides first */
    function endC(t) {
      const T = END.C;
      /* (v24.13) the dog: up on its feet under the sala's eave by the time he bursts out (it rose in the room's shots, unseen),
         barking after him across the yard — its mouth on the bark's own sound (w4dog at T.out + 1.0) */
      dogScene({ stand: smo(sgk(t, T.out - 2.4, T.out - 0.8)), up: 1, look: 1, bark: t - (T.out + 1.0) });
      if (kit && kit.chill) kit.chill(t < T.car ? 0.45 * (1 - sgk(t, T.calm, T.pong)) + 0.25 : t < T.coda ? 0.18 : 0, { secs: 0.01, cine: true });
      if (t < T.out) {
        roomAfter();
        cabCtl.show(false);
        const eye = ROOM_EYE(), roll = t < T.up ? 0.018 * Math.sin(t * 0.9) : 0;
        herCtl.at('door'); herCtl.show(t > 2.6 && t < 5.5);
        /* (v24.39) the jar's shot ends at 1.6, on "the shadow" (1.64 in the re-said take, which says "jar"; it was 2.2) */
        if (t < 1.6) {                                                                     // the jar
          fLens(isNarrow() ? 36 : 30);
          const k = smo(sgk(t, 0, 1.6));
          camAt(lp3(eye, [RX - 0.2, 0.86, -0.62], k), [RX - 0.28, 0.44, -1.08], roll);
        } else if (t < 3.6) {                                                              // the shadow on the wall
          fLens(isNarrow() ? 44 : 36);
          const side = isNarrow() ? 0.9 : 1.15;
          camAt(eye, [RX - side + 0.5, 1.62, RM.z0], roll);
        } else if (t < 5.3) {                                                              // and her, at the edge of the doorway
          /* she, at the doorway, half way to the frame's edge on THIS screen, where she is seen (her look) —
             on a phone the shadow and the door are never in one frame, so they are two cuts (CP9, by photograph).
             (v24.4, #352, measured and photographed on a phone: the shot was aimed at her group's spot, three quarters
             of the way out — but her body stands 0.6 m to its right (herPoint), so on a phone she was drawn outside the
             picture and the doorway read empty. Aimed at HER now, and half way out: her look still brings her in (it
             fades her from 0.3 of the way) and this ending's cold, which blurs and darkens the picture's edges (its
             sharp middle is 45 % of the way to a corner at k 0.7), leaves her face sharp) */
          const fov = isNarrow() ? 44 : 36; fLens(fov);
          const half = Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * innerWidth / Math.max(1, innerHeight));
          const hv = herPoint(_ffv), dr = hv ? [hv.x, 1.42, hv.z] : [RX + RMC.HER.door.x, 1.42, RMC.HER.door.z];
          const bd = Math.atan2(dr[0] - eye[0], dr[2] - eye[2]);
          const bm = Math.atan2(-eye[0] + RX, RM.z0 - eye[2]), ba = bd - Math.sign(angTo(bm, bd)) * 0.52 * half, rr = Math.hypot(dr[0] - eye[0], dr[2] - eye[2]);
          camAt(eye, [eye[0] + Math.sin(ba) * rr, 1.42, eye[2] + Math.cos(ba) * rr], roll);
        } else if (t < T.up) {                                                             // the master — "He's doing something to me."
          fLens(lp(isNarrow() ? 40 : 34, isNarrow() ? 34 : 28, sgk(t, 5.3, T.up)));
          camAt(eye, MASTER_HEAD(), roll);
        } else if (t < T.calm) {                                                           // up too fast; the cup goes over
          const k = smo(sgk(t, T.up, T.up + 0.9));
          fLens(isNarrow() ? 64 : 58);
          camAt([RX + 0.0, lp(1.0, 1.62, k), lp(0.0, 0.25, k)], lp3(MASTER_HEAD(), [RX + 0.06, 0.4, -1.03], smo(sgk(t, T.up + 0.6, T.up + 1.4))), 0.03 * Math.sin(k * Math.PI));
          if (room.cup) room.cup.rotation.z = -1.45 * smo(sgk(t, T.up + 0.6, T.up + 1.0));
        } else if (t < T.pong) {                                                           // the master stops, surprised, calm
          fLens(isNarrow() ? 56 : 48);
          camAt([RX + 0.0, 1.62, 0.25], MASTER_HEAD());
        } else {                                                                           // Pong, awkward; he backs to the door
          const k = smo(sgk(t, T.pong + 2.8, T.out));
          gaze(cast.pongR, k < 0.5);
          fLens(isNarrow() ? 60 : 54);
          camAt([RX + lp(0.0, R_ARRIVE.x - RX, k), 1.62, lp(0.25, R_ARRIVE.z, k)], k < 0.5 ? PONG_HEAD() : MASTER_HEAD());
        }
        return;
      }
      herCtl.show(false);
      if (room.cup) room.cup.rotation.z = 0;
      if (t < T.road) {                                                                    // across the yard in the last of the rain; Pa Noi calls after him
        fLook('YARD2');
        if (kit && kit.rain) kit.rain(0.25);
        if (t < T.car) {
          cabCtl.show(false);
          const P = cast.noi; fPut(P, RDOOR.x - 0.2, RDOOR.z + 0.6, faceTo(RDOOR.x, RDOOR.z, 3, 6));
          gaze(P, true);                                                                 // she watches him go, and calls after him
          onceAt('C.wave', t, T.out + 3.2, () => { if (!P.one) personDo(P, 'Wave_One_Hand'); });
          /* (v24.5: out through the gateway, not the fence beside it (L5-5); past Pong, who stood ON its last leg — the lens went
             through his head at his own height, 0.125 m from his spot (L5-2); ending short of the pickup, whose bumper it
             crossed 0.13 s before the cut; looking on past its end (L5-12)) */
          /* (v24.32) walked as A's walk is now (Chad, of A's: "extremely jerky and awkward"; measured here the same way, the
             look snapped to Pa Noi behind him and back in one frame each way — 5,206°/s): the line as a smooth curve, through
             the gateway's middle now (it passed 0.6 m from a post), walked at a hurried 1.75 m/s from a standstill; and as
             she calls after him he looks back over his right shoulder — she is almost straight behind him — a turn of 1.7 s
             each way (at 1.4 the ease's own pull passed 400°/s² for 19 frames), held on her 0.8 s, and walks on */
          const sC = walkS(t, T.out, 1.75), vC = walkV(t, T.out, 1.75), a = walkEye(WALK_C, sC, vC, groundAt);
          const fC = pathAhead(WALK_C, sC, 3.0), her = headOf(P, [RDOOR.x - 0.2, 1.5, RDOOR.z + 0.6]);
          const kb = smo(sgk(t, T.out + 3.4, T.out + 5.1)) * (1 - smo(sgk(t, T.out + 5.9, T.out + 7.6)));
          fLens(isNarrow() ? 64 : 58);
          camAt(a, aimTurn(a, [fC[0], 1.45, fC[1]], her, kb, -1));
          fPut(cast.pong, 2.75, 9.6, faceTo(2.75, 9.6, a[0], a[2]));               // (beside the pickup's nose, off the lens's line)
        } else {                                                                           // at the pickup: Pong catches up — "Just drive."
          cabCtl.show(true); cabCtl.drops(0.5);
          pickupAt(CMP.PICKUP.x, CMP.PICKUP.z + 0.4, Math.PI);
          fLens(cabLens());
          gaze(cast.pongCab, t < T.car + 4.4, CAB_GLANCE);
          camAt(cabEye(...CAB_EYE), t < T.car + 4.4 ? faceOf(cast.pongCab, cabEye(CAB_SEAT.x, 1.47, -0.08)) : cabEye(-0.3, 1.42, -3.0));
        }
        return;
      }
      if (t < T.coda) {                                                                    // the road home, in the rain
        fLook('YARD2');
        if (kit && kit.rain) kit.rain(0.18);
        cabCtl.show(true); cabCtl.drops(0.55);
        driveAt([[2.0, 13.6], [1.8, 16.2], [0.8, 18.5], [3.2, 19.8], [70, 19.6]], T.road, T.coda + 2.0, t, { easeIn: true });
        /* (v24.32, Chad: "when there is the brief stall lady appearance, it is way too abrupt and awkward and i dont know
           what it was trying to show or represent") the look that swung off the road to a woman at her stall — her back
           to the road, a dark shape he took for HER, turning round to be only a woman at a stall — is gone: it lasted
           three seconds on a narrowing lens, and read as nothing. She stays at her stall across the lane, facing the road,
           as the pickup passes; the eyes stay on the road (the stall is on the driver's side: from the passenger's seat she
           is seen ahead, past Pong, as a passer-by) */
        const S = cast.stall; if (S && S.ready) fPut(S, 44.5, 26.55, -2.3, { y: 0.8 });
        /* level on the road, a little long: the dash is a band at the foot of the frame, not half of it (CP9, by
           photograph: aimed down on a wide lens, a phone's frame was 45 % black dashboard) */
        fLens(cabLens());
        camAt(cabEye(...CAB_EYE), cabEye(-0.3, 1.5, -3.0));
        return;
      }
      if (kit && kit.rain) kit.rain(0);
      codaFrame(t - T.coda, 'C');
    }

    /* ---- D · ENOUGH: he knows when to go */
    function endD(t) {
      const T = END.D;
      dogScene({ up: 1, look: 1 });                       // (v24.13) the dog under the sala's eave, awake, watching him go
      const w1 = smo(sgk(t, T.ask - 0.6, T.ask + 0.3)) * (1 - smo(sgk(t, T.ask + 5.6, T.ask + 6.4)));
      const w2 = smo(sgk(t, T.nod + 2.2, T.nod + 3.0)) * (1 - smo(sgk(t, T.out - 0.5, T.out)));   // (v24.24, L6-4: held into the fade — under the subtitle, it was clear for half a second)
      waiAt(t < T.out ? Math.max(w1, w2) : 0);                                               // his wai, and his answer to the master's
      if (t < T.out) {
        roomAfter();
        cabCtl.show(false);
        const eye = ROOM_EYE();
        cast.master.look = t < T.ask ? 0 : 1;                                              // his eyes shut while he finishes the chant
        cast.master.bow = t < T.ask - 0.8 ? 0.26 : t < T.nod + 2.8 ? 0 : cast.master.bow; // (the scan's eyes cannot close: his head is bowed over it)
        if (t < T.ask) {
          fLens(lp(isNarrow() ? 50 : 42, isNarrow() ? 46 : 38, sgk(t, 0, T.ask)));
          camAt(eye, MASTER_HEAD());
        } else if (t < T.nod) {                                                            // to Pong, then Pong to the master
          const onPong = t < T.ask + 7.2;
          if (cast.pongR) { if (onPong) gaze(cast.pongR, true); else { cast.pongR.neck = null; cast.pongR.lookAt = cast.master.head || null; } }
          fLens(isNarrow() ? 56 : 48);
          camAt(onPong ? eye : NEARER(t, [T.ask + 7.2]), onPong ? PONG_HEAD() : MASTER_HEAD());
        } else {                                                                           // the master, unoffended, returns the wai
          if (cast.pongR) cast.pongR.lookAt = null;
          fLens(lp(isNarrow() ? 56 : 48, isNarrow() ? 52 : 44, smo(sgk(t, T.nod, T.nod + 1.2))));   // (v24.24, L6-1: eased — it jumped 9 % before "Of course")
          camAt(NEARER(t, [T.ask + 7.2]), MASTER_HEAD());
          cast.master.bow = t > T.nod + 2.8 && t < T.out - 0.4 ? 0.45 : 0;
        }
        return;
      }
      cast.master.bow = 0;
      if (t < T.shelter) {                                                                 // outside: "Finish already?" — "Let's sit for a bit."
        fLook('AFTER');
        cabCtl.show(false);
        const C0 = D_C0, t1 = T.out + 6.0;
        if (t < t1) {
          /* at the foot of the steps he turns back to the door: Pong comes out after him and stops on the bottom step */
          fWalk(cast.pong, [[RDOOR.x, RDOOR.z + 0.6], [RDOOR.x - 0.3, RDOOR.z + 1.5], [RDOOR.x - 0.5, RDOOR.z + 2.1]], T.out + 0.3, T.out + 2.4, t, { ry: faceTo(RDOOR.x - 0.5, RDOOR.z + 2.1, C0[0], C0[1]) });
          gaze(cast.pong, t > T.out + 2.0);
          fLens(isNarrow() ? 58 : 52);
          camAt([C0[0], groundAt(C0[0], C0[1]) + 1.62, C0[1]], headOf(cast.pong, [RDOOR.x - 0.5, 1.6, RDOOR.z + 2.1]));
          return;
        }
        gaze(cast.pong, false);
        /* (v24.5: out through the gateway and round the pickup's nose toward the shelter, where it went over the low wall and
           the folded leaf beside the gate and ended on the bank, off the lane (L5-5); looking on past its end (L5-12)) */
        /* (v24.32) walked as A's walk is now (Chad, of A's: "extremely jerky and awkward"; measured here the same way: the eye
           ran this line at up to 4.0 m/s, a run, its look turning 158°/s, and it passed 0.4 m from the gate's post, which
           filled the middle of a phone's frame — Pong ran past it the same way): he turns from Pong round to the gateway as
           he says "It's okay. Let's sit for a bit." (a turn of 2.0 s, the way the sala is), and walks on at a man's pace
           with Pong two metres behind him; his eyes go to the shelter on "sit", and the cut finds the two of them there.
           (v24.5's view on the shelter, kept: 3 m ahead along the path, the look met the sugar palm beside it as the path
           turned, and its trunk filled the middle of a phone's frame for a second) */
        const sE = walkS(t, t1 + 1.0, 1.4, 1.2), vE = walkV(t, t1 + 1.0, 1.4, 1.2), a = walkEye(WALK_D, sE, vE, groundAt);
        walkOn(cast.pong, WALK_DP, walkS(t, t1 + 1.6, 1.4), walkV(t, t1 + 1.6, 1.4));
        fLens(isNarrow() ? 62 : 56);
        const f = pathAhead(WALK_D, sE, 3.0), fwd = [f[0], 1.45, f[1]], SH = CMP.SHELTER;
        const kt = smo(sgk(t, t1, t1 + 2.0)), ks = smo(sgk(t, t1 + 3.2, t1 + 4.4));
        camAt(a, kt < 1 ? aimTurn(a, headOf(cast.pong, [RDOOR.x - 0.5, 1.6, RDOOR.z + 2.1]), fwd, kt, 1) : aimEase(a, fwd, [SH.x, 1.25, SH.z], ks));
        return;
      }
      if (t < T.dusk) {                                                                    // the roadside shelter: the compound's lights across the wet paddy
        fLook(t < T.shelter + 9.0 ? 'AFTER' : 'YARD0', 6.0);
        cabCtl.show(false);
        const S1 = CMP.SHELTER;
        /* (v24.5: sat square to the paddy, the client beside him on the bench was 94° to his side — past the 72° a gaze
           may turn, so Pong craned his head round, chin up, and still looked past him; side by side on a bench two men
           who talk sit turned to each other: 43° toward the client, a look at him is 51° and one at the sky ahead 38°) */
        fPut(cast.pong, S1.x + 0.5, S1.z + 0.3, SHELTER_RY, { y: 0.04, seated: true });
        const eye = [S1.x - 0.42, 0.48 + 0.78, S1.z + 0.36];
        if (t < T.shelter + 11.4) {
          const onPong = (t > T.shelter + 1.4 && t < T.shelter + 7.2);
          gaze(cast.pong, onPong);
          fLens(isNarrow() ? 60 : 52);
          camAt(eye, onPong ? headOf(cast.pong, [S1.x + 0.5, 1.2, S1.z + 0.3]) : [S1.x - 2.0, 1.4, -6.0]);
        } else {
          bookShot(t, T.shelter + 11.4, T.dusk, [S1.x - 0.4, 0.86, S1.z + 0.08, 0], W.endDline || "Some things I don't need to understand today.");
        }
        return;
      }
      bookAway();
      if (t < T.coda) {                                                                    // the dusk: Pong beside him watching the sky clear; the lens goes up into it
        /* from his seat, never from outside (a shot of the shelter from the road showed Pong alone under it — there is
           no body of his to put beside him — CP9): Pong first, his face up to the clearing sky while the line is said,
           then the compound and the lens rising into the gold over its roofs.
           (v24.5: the turn from his face out to the compound swept across the compound's own sugar palm, three metres in
           front of the seat — photographed at 56 s on a phone its ringed trunk filled the middle of the frame for about a
           second of the closing beat. Any turn from his face, on the right, to the compound, ahead, crosses it, so the turn
           is a CUT on his look, a beat after the line ends, to what he is looking at; and the view rises a little left of
           where it used to, so on a phone the trunk stays outside the frame's right edge) */
        fLook('YARD0', 4.0);
        cabCtl.show(false);
        const S1 = CMP.SHELTER, eye = [S1.x - 0.42, 0.48 + 0.78, S1.z + 0.36];
        fPut(cast.pong, S1.x + 0.5, S1.z + 0.3, SHELTER_RY, { y: 0.04, seated: true });
        cast.pong.lookAt = DUSK_SKY.set(S1.x - 1.5, 7.0, S1.z - 22); cast.pong.neck = null; cast.pong.lookW = 1;
        const CUT = T.dusk + 4.0;                                                          // "…it was time to go." ends at ~55.9
        if (t < CUT) {
          fLens(isNarrow() ? 54 : 46);
          camAt(eye, headOf(cast.pong, [S1.x + 0.5, 1.2, S1.z + 0.3]));
        } else {
          const k = smo(sgk(t, CUT, T.coda - 0.4));
          fLens(lp(isNarrow() ? 54 : 46, isNarrow() ? 48 : 40, k));
          camAt(eye, lp3([S1.x - 2.28, 1.7, S1.z - 8.81], [S1.x - 2.28, 4.6, S1.z - 8.81], k));
        }
        return;
      }
      codaFrame(t - T.coda, 'D');
    }

    /* ---- THE CODA: the taxi home, the shutter again, and the ending's own last image */
    function codaFrame(t, k) {
      bookAway();
      cabCtl.show(false);
      herCtl.show(false);
      if (kit && kit.chill && k === 'C') kit.chill(t < CODA.k3 ? 0.12 : 0, { secs: 0.01, cine: true });
      if (t < CODA.k2) {                                                                   // K1 · the taxi in the rain
        fLook('TAXI');
        /* (v24.33) the street driven, on the coda's clock */
        taxi.d = TST.V * t;
        /* the rain on his window and the city in it; then through the gap between the front seats to the windscreen, the
           wipers and the meter while he cannot find the unit's number; then the window again for "When I got back..."
           (CP9, by photograph: the turn ended on the back of the driver's seat and held it) */
        const T0 = TX, kk = smo(sgk(t, 1.0, 3.2)) * (1 - smo(sgk(t, 7.2, 9.0)));
        fLens(cabLens());
        /* a phone's third of the frame, turned to the front, held the back of the driver's seat and a headrest in the dark
           (CP9, by photograph): it leans a little to the middle and looks higher, over the seats onto the windscreen.
           (v24.21, with the taxi uncle at the wheel, by photograph: aimed there his head was off the frame's right edge —
           the windscreen's middle is 6° right of the lens, his head 32°, a phone holds ±24° — so it aims 19° right,
           between them: the windscreen, the meter, his head, his hand on the wheel) */
        /* (v24.23, Chad: "do as you suggested") a little lower on a phone, 5° under level where it was 2° over: a phone's
           88° is tall, and looking level the black roof took the top two fifths of its frame — now the seat backs, lit,
           take some of it and the windscreen and the uncle stand nearer the middle */
        if (isNarrow()) camAt(lp3([T0 - 0.36, 1.14, 0.5], [T0 - 0.2, 1.18, 0.42], kk), lp3([T0 - 1.2, 1.12, 0.3], [T0 + 0.78, 0.9, -2.42], kk));
        else camAt([T0 - 0.36, 1.14, 0.5], lp3([T0 - 1.2, 1.12, 0.3], [T0 + 0.22, 1.3, -2.6], kk));
        return;
      }
      /* K2 · the shutter again, in grey light; his keys in his hand while the other pats his pocket */
      const S0 = SX;
      mallPass('coda', t);                                                             // (v24.37) a man passing as he opens again
      if (t < CODA.k3) {
        fLook('GREY');
        shop.t1 = 0; shop.u = smo(sgk(t, CODA.k2 + 0.4, CODA.k2 + 4.8)); shop.l1 = 0; shop.ledK = t < CODA.k2 + 3.0 ? 0.02 : 0.7;
        shop.phoneOn = 0; shop.lapOn = 0;                                               // (v24.22: his laptop asleep — nothing has sold)
        if (sBook) bookDraw(sBook, { mode: 'front' });
        /* the bookend of O1 (v24.22: from the corridor, looking in, as O1 now does): the same shutter going up on the same
           shop, in grey light now; then a cut to him at his counter, the keys in his hand, looking down at the laptop
           asleep on the glass while the other hand pats a pocket */
        if (t < CODA.k2 + 4.2) {
          const kk = smo(sgk(t, CODA.k2, CODA.k2 + 4.2));
          fLens(isNarrow() ? 64 : 56);
          camAt(lp3([S0 + 0.25, 1.2, 6.4], [S0 + 0.18, 1.32, 5.5], kk), lp3([S0, 1.55, 3.0], [S0, 1.4, 0.4], kk));
          handFree();
        } else {
          fLens(isNarrow() ? 58 : 50);
          camAt([S0 + 0.3, 1.55, -2.25], [S0 + LAP.x + 0.08, 1.06, LAP.z + 0.12]);
          /* (v24.4, #352, photographed on a phone: held at the palm in the arm's frame the keys were never in the
             picture — the walking hand lies palm-down with its index out, and the ring sat under it. Like the card:
             the grip closes, and the keys hang from it at a point of THIS screen, their ring turned to the lens) */
          handHold(keys, { screen: gripKeys(), face: true, tilt: KEYS_N.tilt });
        }
        return;
      }
      handFree();
      fLook('GREY');
      shop.t1 = 0; shop.u = 1; shop.l1 = 0; shop.ledK = 0.7; shop.lapOn = 0;
      if (k === 'A' || k === 'D') {                                                        // the book on the counter, open at his line
        const line = k === 'A' ? (W.endAline || "I don't know what I saw.") : (W.endDline || "Some things I don't need to understand today.");
        const ents = bookEntries();             // (v24.9: what he did, never a page written in play)
        const pen = sBook ? bookDraw(sBook, { mode: 'back', entries: ents, n: ents.length, last: line, lastK: 1, titleL: W.ledWho || 'Who is he?', titleR: W.ledSaw || 'What I saw' }) : null;
        if (pen) {
          const kk = smo(sgk(t, CODA.k3, CODA.black));
          if (isNarrow()) {
            /* a phone holds the WHOLE line: aimed at its middle (the hand writes ~7.7 page pixels a letter) and drawn back
               until it fits a third of a desktop's width — CP9, by photograph: the push-in cut "I don't know what I saw."
               to "I don't know what I s" at the last image of the chapter, and D's longer line never fitted at all */
            const n = bookPoint(sBook, pen[0] - line.length * 3.9, pen[1]);
            const f = Math.max(1, 0.0262 * line.length / 0.405 * (0.462 / Math.max(0.3, camera.aspect)));
            fLens(40);
            camAt([n.x, n.y + (0.34 - 0.02 * kk) * f, n.z + (-0.22 + 0.015 * kk) * f], [n.x, n.y, n.z + 0.02]);
          } else {
            const n = bookPoint(sBook, pen[0] - 140, pen[1]);
            fLens(lp(34, 28, kk));
            camAt([n.x + 0.0, n.y + 0.34 - 0.06 * kk, n.z - 0.22 + 0.04 * kk], [n.x, n.y, n.z + 0.02]);
          }
        }
      } else if (k === 'B') {                                                              // his phone lights: the Ajahn
        shop.phoneOn = wallNow() - (t - CODA.k3 - 0.6); shop.phoneWho = 'ajahn';
        fLens(isNarrow() ? 50 : 42);
        camAt([S0 + 0.42, 1.42, -1.92], [S0 + 0.48, 1.06, -1.51]);
      } else {                                                                             // C · the glass case, quiet
        /* (v24.32, Chad: "when he is back to his shop, why does a shadow suddenly appear and the player gets shocked? No need
           for that. No need to have that shadow and no need to have a shocked effect.") his own dark shape in the glass, his
           flinch and its gasp are gone: he stands at his case and looks into it, the same frame without them (aimed, since
           v24.4's #352, so the reflection's place sat 45 % of the way to the frame's left edge on THIS screen) */
        const gx = 1.95, ez = 0.6, ex = 0.95, rx = gx + (gx - ex) + 0.02, rz = ez - 0.05;
        const fov = isNarrow() ? 54 : 46; fLens(fov);
        const half = Math.atan(Math.tan(THREE.MathUtils.degToRad(fov) / 2) * innerWidth / Math.max(1, innerHeight));
        const b = Math.atan2(rz - ez, rx - ex) + Math.atan(0.45 * Math.tan(half));
        camAt([S0 + ex, 1.6, ez], [S0 + gx, 1.45, ez + Math.tan(b) * (gx - ex)]);
      }
    }

    const films = {
      begin(key, c, api) {
        FL.key = key; FL.lit = ''; FL.api = api; FL.stings = (c && c.stings) || []; FL.once = new Set();
        /* his hands are not in the films (but for what he holds and his wai) — and nothing else gives them back after one
           (chapter 4's law), so end() does */
        if (api && api.handsRoot) { FL.hands = api.handsRoot; api.handsRoot.visible = false; }
        if (key !== 'open') { play.signsOn = false; matZone.visible = false; }
        /* the master looks at the one in front of him in the endings as he does in play (his `look`: 0 while his eyes
           are shut) — a look outside play is opt-in (CP9, by photograph: in every ending he talked over the lens to the
           ceiling, because his answering take tips his chin up and nothing held his face on the client) */
        if (cast.master) cast.master.lookFilm = key !== 'open';
        if (key === 'storm') stormDrone();             // (v24.12: the storm film's drone, stopped with the rain by stormEnd)
      },
      frame(key, t, api) {
        if (FL.key !== key) films.begin(key, null, api);
        fTalk(t);
        if (key === 'storm') stormFrame(t);
        else if (key === 'open') openFrame(t);
        else if (key === 'A') endA(t);
        else if (key === 'B') endB(t);
        else if (key === 'C') endC(t);
        else if (key === 'D') endD(t);
      },
      /* the films leave nothing behind them: the pickup home, the cabin shut, the books and props away, the people back
         to their places, the light and the lens the play's (a scene's own end, a skip, a Retry) */
      end() {
        waiAt(0);
        handFree();
        bookAway(); guava.visible = false; keys.visible = false;
        if (shop.pen) { shop.pen.position.set(PEN_AT.x, COUNTER.h + 0.046 + 0.0048, PEN_AT.z); shop.pen.rotation.set(0, -0.5, Math.PI / 2); shop.pen.visible = true; }
        if (sBook) bookDraw(sBook, { mode: 'front' });
        pickupHome(); cabCtl.show(false); cabCtl.drops(0);
        shop.phoneOn = 0; shop.lapOn = 0;
        for (const P of people) P.filmWalk = 0;
        if (cast.stall) cast.stall.group.visible = false;
        if (FL.hidPong && cast.pong && cast.pong.group) cast.pong.group.visible = true;
        FL.hidPong = false;
        if (cast.master) { cast.master.bow = 0; cast.master.look = 1; cast.master.lookFilm = false; }
        for (const P of [cast.pongR, cast.pongCab, cast.pong, cast.noi]) if (P) { P.lookAt = P.lookHome || null; P.neck = null; }
        if (room.cup) room.cup.rotation.z = 0;
        if (kit && kit.chill) kit.chill(0, { secs: 0.01, cine: false });
        camera.rotation.z = 0;
        if (FL.hands) { FL.hands.visible = true; FL.hands = null; }
        FL.key = ''; FL.lit = ''; FL.stings = []; FL.api = null;
      }
    };

