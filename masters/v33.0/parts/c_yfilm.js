    /* ================================================================ THE FILMS' PICTURES (masters/v33.0/parts/c_yfilm.js: the
       plan's 13). Each frame of each film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock
       asks for, every place, light and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE
       CLOCKS are z_tail.js's and y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (episode 5's): every shot is HIS EYES, but for the opening's outside (the porch from across the
       drive); a shot is a track of keys (each key's eye, its aim and its lens for a phone, fp, and a desk, fd), eased between
       keys; a key marked `cut` is jumped to; a key may name what it must HOLD on this screen. His face is never in a mirror
       (the plan's 7 and 19: every mirror is seen from the side, or holds the room, never him).
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved for
       this screen and eased between keys, the tilt, the track with its flowing runs), by the pinned range below; the one
       change (assemble.py EDITS): this chapter's looks.
       THE M1 SKELETON: each film's beats in order with its lines, its places and a first camera; the direction is M7's (the
       plan's 13: every shot measured on a phone and a desktop before it ships) */
//@@COPY 9353-9512 :: const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };

    const FP = FILMPLACE;
    const key0 = (t, name, P, o = {}) => Object.assign({ t, name, eye: P.eye, at: P.at, fp: 62, fd: 52, cut: true }, o);
    const keyAt = (t, name, eye, at, o = {}) => Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);
    /* the people by a film's clock: each where the shot puts them, in their rest take at the film's moment */
    function standF(P, x, z, ry, t, take) {
      if (!P) return;
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const T = take || (P.rest && P.rest.take) || 'Idle_3';
      if (P.acts && P.acts[T]) pose(P, T, t, true);
    }
    function hideF(P) { if (P) { P.hidden = true; P.group.visible = false; } }
    /* his hands are never drawn in a film (every shot is his eyes, and no hand of his is shown: R17): the hands' own scene
       hidden on every frame of a film (the engine shows it again after one) */
    function noHands() { const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = false; }
    /* `post`, laid on the lens AFTER the track has written it (a shake, a function of the clock like everything else);
       `onEnd`, what the film gives back as it ends */
    function stubFilm(name, keys, looks, onFrame, post, onEnd) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; noHands(); },
        frame(t) {
          noHands();
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(typeof lk === 'function' ? lk(t) : lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          if (post) post(t);
          f1Levels();
        },
        end() { F1.film = ''; if (kit && kit.press) kit.press(0); for (const n of Object.keys(WORLD.ROOMS)) { WORLD.mirrorPose(n, 'hang'); WORLD.mirrorAt(n, 0); } exReset(); if (onEnd) onEnd(); }
      };
    }
    /* (M6) THE EXCHANGE'S LIVE STATE (the plan's 9.5; written by y_endings.js's exchange as he holds his breath, read by
       the ending's picture every frame): while a breath or DON'T MOVE is open the film's own clock stands still (eventWait),
       so what moves then (the mirror's shake and its rippling glass, the shape pressing out of it, Cheryl's pull on his arm)
       moves on the wall clock from here. `on` the exchange under way; `shake` and `ripple` the room speaking; `press` the
       shape (0..1) at `pc`; `crack` where it touched; `tilt` the mirror off a hook; `pose` its end (hang, in, broken);
       `jolt` a pull on his arm (its strength, easing off) */
    const EX0 = () => ({ on: false, shake: 0, ripple: 0, press: 0, pc: [0.44, 0.58], crack: 0, crackS: 2.4, tilt: 0, pose: 'hang', jolt: 0, joltAt: 0,
                         black: false, late: false, flinch: false, flinch1At: null, flinch2At: null, lastT: 0, breath: false, knocked: {}, pulled: false, nextBang: 0 });
    const EX = EX0();
    function exReset() { Object.assign(EX, EX0()); }
    /* THE NIGHT'S RECORD of the exchange (the card at the end reads it: the plan's 9.6; CP6.3): clean answers of seven, held
       past the window, early, flinches, the mirror caught (true, false or null where there was no catch), A's door, a
       black-out, the instinct pressed. Kept past the film's end; put back by the chapter's reset (storyReset) */
    const REC0 = () => ({ clean: 0, held: 0, early: 0, flinch: 0, mirror: null, door: null, black: false, changed: false, rank: null });
    const REC = REC0();
    function recReset() { Object.assign(REC, REC0()); }
    /* where the exchange's quick moments are marked: the mirror's hook on its struck side (his left as he faces it), and her
       door's handle (A, with the pipes) */
    const _hk = new THREE.Vector3();
    const hookAt = () => { const M = R6.mirror; M.g.updateMatrixWorld(true); M.g.localToWorld(_hk.set(-0.36, 0.5, 0.06)); return { x: _hk.x, y: _hk.y, z: _hk.z }; };
    const doorAt = () => ({ x: FL9.x + RIN.x0 + 0.3, y: 1.05, z: FL9.z + doorZ(B916) });
    /* where Cheryl stands in a film: her station's place, else a point given */
    const herAt = (x, z, ry, t) => standF(cast.cheryl, x, z, ry, t);

    /* ================================================================ F0 · ARRIVAL (the plan's 8; its clock OP55 is z_tail.js's):
       (M4: the taxi's back seat, the city streaming over its window; until then) the porch from across the drive as the taxi
       turns in under it; the lobby, the desk and the two key cards; the lift's numbers climbing; the ninth floor's corridor,
       the carpet; their two doors; his door opening; play begins in his room, on its light */
    function picOpen(T) {
      const dz = FL9.z + doorZ(B914), dz6 = FL9.z + doorZ(B916);
      const keys = [
        key0(0, 'porch', FP.porch, { fp: 60, fd: 48 }),
        keyAt(T.desk - 0.01, 'porch', [FP.porch.eye[0] - 3.0, FP.porch.eye[1], FP.porch.eye[2] - 2.0], FP.porch.at, { fp: 56, fd: 46 }),
        key0(T.desk, 'desk', FP.desk, { fp: 58, fd: 48 }),
        keyAt(T.lift - 0.01, 'desk', [FP.desk.eye[0] - 0.4, FP.desk.eye[1], FP.desk.eye[2] - 0.3], FP.desk.at, { fp: 56, fd: 46 }),
        key0(T.lift, 'liftUp', FP.liftUp, { fp: 70, fd: 60 }),
        keyAt(T.hall - 0.01, 'liftUp', FP.liftUp.eye, FP.liftUp.at, { fp: 70, fd: 60 }),
        key0(T.hall, 'hall', FP.hall9, { fp: 66, fd: 56 }),
        keyAt(T.doors - 0.01, 'hall', [FL9.x, EYE, dz + 3.0], [FL9.x + 0.6, 1.0, dz - 2.0], { fp: 64, fd: 54 }),
        key0(T.doors, 'doors', FP.doors, { fp: 62, fd: 52 }),
        keyAt(T.mine - 0.01, 'doors', [FL9.x + 0.2, EYE, dz + 0.4], [FL9.x + COR.x1 + 0.2, 1.3, dz], { fp: 62, fd: 52 }),
        keyAt(T.mine, 'mine', [FL9.x + 0.3, EYE, dz], [FL9.x + 4.0, 1.3, dz], { cut: true, fp: 66, fd: 56 }),
        keyAt(T.end, 'mine', [WORLD_AT.spawn.x, EYE, WORLD_AT.spawn.z], [R9.X(RIN.D), 1.2, WORLD_AT.spawn.z], { fp: 72, fd: 72 })
      ];
      return stubFilm('open', keys, [[0, 'STREET'], [T.desk, 'LOBBY'], [T.lift, 'HALL'], [T.mine, 'ROOM']], (t) => {
        /* Cheryl beside him all the way, until her door shuts */
        if (t < T.desk) hideF(cast.cheryl);
        else if (t < T.lift) herAt(DESK.x0 - 1.1, LOB.z - 2.9, -Math.PI / 2, t);
        else if (t < T.hall) hideF(cast.cheryl);
        else if (t < T.mine - 0.6) herAt(FL9.x - 0.35, Math.max(dz6, FL9.z + 1.0 - (t - T.hall) * 1.3), Math.PI, t);
        else hideF(cast.cheryl);
        WORLD.liftNum(t < T.lift + 0.8 ? '5' : t < T.lift + 1.6 ? '7' : '9', t < T.lift + 2.4 ? 1 : 0);
        WORLD.liftDoors(9, t < T.hall ? 0 : 1);
        WORLD.doorOpen(9, 914, t < T.mine ? 0 : smo(c01((t - T.mine) / 1.4)));
      });
    }

    /* ================================================================ F1 · THE KNOCK (the plan's 8; its clock KN55): his door
       opens; Cheryl in the corridor in the hotel's slippers, arms folded, half laughing; her two questions and his answer;
       through her open door a blow inside her wall; she turns to look; he follows her into her room. Play takes it just
       inside her door */
    /* (the knock is TWO films, its choice made in play between them, she waiting at his door: the night's second CHOOSE,
       the plan's 9.3. The first ends on play's own view from the door station, STATION.door; the second begins on it) */
    function picKnock(T) {
      const dz = FL9.z + doorZ(B914), D = STATION.door;
      const keys = [
        keyAt(0, 'door', [WORLD_AT.spawn.x + 1.2, EYE, dz], [FL9.x, 1.45, dz], { cut: true, fp: 60, fd: 50 }),
        keyAt(T.her - 0.01, 'door', [WORLD_AT.spawn.x + 0.4, EYE, dz], [FL9.x - 0.2, 1.45, dz], { fp: 56, fd: 46 }),
        keyAt(T.her, 'her', [D.at.x, EYE, dz], [FL9.x - 0.3, 1.5, dz - 0.2], { cut: true, fp: 52, fd: 42 }),
        keyAt(T.hold - 0.01, 'her', [D.at.x - 0.1, EYE, dz], [FL9.x - 0.3, 1.5, dz - 0.3], { fp: 52, fd: 42 }),
        /* (onto play's own look from the door station: yaw a quarter turn, the pitch a little down) */
        keyAt(T.end, 'her', [D.at.x, EYE, D.at.z], [D.at.x - 4, EYE - 0.2, D.at.z], { fp: 72, fd: 72 })
      ];
      return stubFilm('knock', keys, [[0, 'LAMPS'], [T.her, 'HALL']], (t) => {
        WORLD.doorOpen(9, 914, t < T.her ? smo(c01(t / 1.1)) : 1);
        WORLD.doorOpen(9, 916, 1);
        herAt(D.cheryl.x, D.cheryl.z, D.cheryl.ry, t);
      });
    }
    function picKnockB(T) {
      const dz = FL9.z + doorZ(B914), dz6 = FL9.z + doorZ(B916), D = STATION.door;
      const keys = [
        keyAt(0, 'her', [D.at.x, EYE, D.at.z], [D.at.x - 4, EYE - 0.2, D.at.z], { fp: 72, fd: 72 }),
        keyAt(T.turn - 0.01, 'her', [D.at.x - 0.1, EYE, dz], [FL9.x - 0.3, 1.5, dz - 0.3], { fp: 56, fd: 46 }),
        keyAt(T.turn, 'turn', [FL9.x + 0.6, EYE, dz], [FL9.x + 0.4, 1.3, dz6], { fp: 62, fd: 52 }),
        keyAt(T.follow, 'follow', [FL9.x, EYE, dz - 1.2], [FL9.x + 0.6, 1.3, dz6], { fp: 64, fd: 54 }),
        keyAt(T.end - 0.8, 'follow', [FL9.x + 0.2, EYE, dz6 + 0.3], [R6.X(2.0), 1.3, dz6], { fp: 66, fd: 56 }),
        keyAt(T.end, 'in', [STATION.hers.at.x, EYE, STATION.hers.at.z], [R6.X(RIN.D), 1.2, STATION.hers.at.z], { fp: 72, fd: 72 })
      ];
      return stubFilm('knockB', keys, [[0, 'HALL'], [T.end - 0.8, 'LAMPS']], (t) => {
        WORLD.doorOpen(9, 914, 1);
        WORLD.doorOpen(9, 916, 1);
        if (t < T.follow) herAt(D.cheryl.x, D.cheryl.z, D.cheryl.ry, t);
        else herAt(FL9.x + 0.1, Math.max(dz6 + 0.2, D.cheryl.z - (t - T.follow) * 1.25), Math.PI, t);
      });
    }

    /* ================================================================ THE GLIMPSES (the plan's 9.1 and 9.3: Until Dawn's totems
       made this night's own): three things glowing faintly in Spirit Vision; pressed, his sight goes white and a few seconds
       of what may come plays through it, bleached and cold; then his own view again as the white clears. 1: a run down the
       corridor's carpet toward the lift, low, breathing (it may come in D); 2: a woman asleep in an armchair in another
       room, every lamp on (it may come in C); 3: her mirror coming off its hooks (it warns of the catch to come). Its clock
       GL55 is z_tail.js's. M7 directs them, M8 gives them their sound; here their beats, places and first camera */
    function picGlimpse(n, T) {
      const ry = yaw.rotation.y, p = pitch.rotation.x, fx = -Math.sin(ry) * Math.cos(p), fz = -Math.cos(ry) * Math.cos(p);
      const home = [yaw.position.x, yaw.position.y, yaw.position.z], homeAt = [home[0] + fx * 4, home[1] + Math.sin(p) * 4, home[2] + fz * 4];
      const was = lookName, dz6 = FL9.z + doorZ(B916);
      const ends = [keyAt(T.back, 'home', home, homeAt, { cut: true, fp: 72, fd: 72 }), keyAt(T.end, 'home', home, homeAt, { fp: 72, fd: 72 })];
      let keys = [keyAt(0, 'home', home, homeAt, { fp: 72, fd: 72 })], look = 'HALL', onFrame = null, post = null;
      if (n === 1) {
        keys.push(keyAt(T.vis, 'run', [FL9.x + 0.25, 0.62, dz6 + 2.0], [FL9.x + 0.1, 0.55, FL9.z + COR.zl], { cut: true, fp: 64, fd: 54 }),
                  keyAt(T.out, 'run', [FL9.x - 0.1, 0.6, dz6 + 12.0], [FL9.x, 0.55, FL9.z + COR.zl], { fp: 64, fd: 54 }));
        /* (a run: the lens low and bobbing, a step every 0.21 s) */
        post = (t) => { if (t > T.vis && t < T.out) { const ph = (t - T.vis) * 15; camera.position.y += Math.abs(Math.sin(ph)) * 0.05 - 0.025; camera.position.x += Math.sin(ph * 0.5) * 0.02; } };
        onFrame = (t) => hideF(cast.cheryl);
      } else if (n === 2) {
        const R = ROOMS.r1203, C = R.chairAt;
        keys.push(keyAt(T.vis, 'asleep', [R.X(1.0), EYE, R.Z(R.W * 0.45)], [C[0], 0.8, C[2]], { cut: true, fp: 48, fd: 40 }),
                  keyAt(T.out, 'asleep', [R.X(1.25), EYE - 0.05, R.Z(R.W * 0.48)], [C[0], 0.78, C[2]], { fp: 44, fd: 36 }));
        look = 'LAMPS';
        onFrame = (t) => { if (t > T.in && t < T.back) standF(cast.cheryl, C[0], C[2], R.face > 0 ? Math.PI / 2 : -Math.PI / 2, t, 'Chair_Sit_Idle_F'); else hideF(cast.cheryl); };
      } else {
        const R = ROOMS.r916, M = R.mirror.at;
        keys.push(keyAt(T.vis, 'glass', [R.X(4.4), EYE, R.Z(1.6)], [M[0], 1.35, M[2]], { cut: true, fp: 52, fd: 44 }),
                  keyAt(T.out, 'glass', [R.X(4.6), EYE - 0.05, R.Z(1.5)], [M[0], 1.15, M[2]], { fp: 48, fd: 40 }));
        look = 'LAMPS';
        onFrame = (t) => { hideF(cast.cheryl); const k = c01((t - T.vis - 0.6) / (T.out - T.vis - 0.6)); WORLD.mirrorAt('r916', t < T.out ? 0.8 * (1 - k) : 0, t, -1, smo(k)); };
      }
      keys = keys.concat(ends);
      return stubFilm('glimpse' + n, keys, [[0, was], [T.vis, look], [T.back, was]], onFrame, post, () => { WORLD.mirrorAt('r916', 0); hideF(cast.cheryl); });
    }

    /* ================================================================ F2 · THE MIRROR (the plan's 8; its clock MR55): his look
       taken to her mirror; a blow, and its left side shakes in its frame; another; another; she takes hold of his sleeve;
       the blows settle into a rhythm; the city's sound thins; the familiar feeling (white at the edges of his sight: M7);
       her face; the question opens */
    /* (THE MIRROR is TWO films, its first quick moment between them, the plan's 9.3: as she backs away from the shaking
       glass her heel catches her open suitcase, and the first film stops on it while the ring closes on her (eventWait,
       z_tail.js); the second plays what followed (caught: she lands against his shoulder; missed: she is on the carpet,
       her wrist hurt, the ledger's X) and goes on to the feeling and the question) */
    const HER_ASK = STATION.ask.cheryl, HER_BACK = { x: HER_ASK.x - 0.15, z: HER_ASK.z + 0.55 };
    /* where she is as she trips: the ring's mark is at her head */
    const tripAt = () => ({ x: HER_BACK.x, y: 1.45, z: HER_BACK.z });
    function picMirror(T) {
      const MA = R6.mirror.at;
      const keys = [
        keyAt(0, 'look', [STATION.hers.at.x + 2.4, EYE, R6.Z(2.4)], [MA[0], 1.5, MA[2]], { cut: true, fp: 58, fd: 48 }),
        keyAt(T.back - 0.01, 'look', [MA[0] - 0.6, EYE, R6.Z(1.7)], [MA[0], 1.5, MA[2]], { fp: 54, fd: 44 }),
        keyAt(T.back, 'back', [WORLD_AT.ask.x, EYE, WORLD_AT.ask.z], [HER_ASK.x, 1.3, HER_ASK.z + 0.2], { fp: 56, fd: 46 }),
        keyAt(T.end, 'back', [WORLD_AT.ask.x + 0.05, EYE, WORLD_AT.ask.z], [HER_BACK.x, 1.25, HER_BACK.z], { fp: 54, fd: 44 })
      ];
      return stubFilm('mirror', keys, [[0, 'LAMPS']], (t) => {
        WORLD.doorOpen(9, 916, 0);
        /* she backs away from the glass (her step-back take), and her heel catches as the film stops on it */
        if (t < T.back) herAt(HER_ASK.x, HER_ASK.z, HER_ASK.ry, t);
        else { const k = smo(c01((t - T.back) / (T.trip - T.back))); standF(cast.cheryl, HER_ASK.x + (HER_BACK.x - HER_ASK.x) * k, HER_ASK.z + (HER_BACK.z - HER_ASK.z) * k, HER_ASK.ry, t - T.back, TAKES.cheryl.back); }
        const b = [T.b1, T.b2, T.b3]; let k = 0;
        for (const tb of b) if (t >= tb) k = Math.max(k, Math.exp(-(t - tb) * 3.2));
        WORLD.mirrorAt('r916', Math.max(k, t >= T.b3 ? 0.4 : 0), t, -1, 0);
      });
    }
    function picMirrorB(T, missed) {
      const MA = R6.mirror.at;
      const keys = [
        keyAt(0, 'after', [WORLD_AT.ask.x + 0.05, EYE, WORLD_AT.ask.z], [HER_BACK.x, missed ? 0.4 : 1.25, HER_BACK.z], { cut: true, fp: 54, fd: 44 }),
        keyAt(T.rhythm - 0.01, 'after', [WORLD_AT.ask.x, EYE, WORLD_AT.ask.z], [HER_BACK.x, missed ? 0.6 : 1.3, HER_BACK.z], { fp: 54, fd: 44 }),
        keyAt(T.rhythm, 'look', [MA[0] - 0.6, EYE, R6.Z(1.7)], [MA[0], 1.5, MA[2]], { cut: true, fp: 54, fd: 44 }),
        keyAt(T.close, 'close', [MA[0] - 0.3, EYE, R6.Z(1.3)], [MA[0] + 0.2, 1.5, MA[2]], { fp: 46, fd: 38 }),
        keyAt(T.face - 0.01, 'close', [MA[0] - 0.2, EYE, R6.Z(1.2)], [MA[0] + 0.2, 1.5, MA[2]], { fp: 44, fd: 36 }),
        keyAt(T.face, 'face', [WORLD_AT.ask.x, EYE, WORLD_AT.ask.z], [STATION.ask.cheryl.x, 1.5, STATION.ask.cheryl.z], { fp: 52, fd: 44 }),
        keyAt(T.end, 'ask', [WORLD_AT.ask.x, EYE, WORLD_AT.ask.z], [MA[0], 1.45, MA[2]], { fp: 60, fd: 52 })
      ];
      return stubFilm('mirrorB', keys, [[0, 'LAMPS']], (t) => {
        WORLD.doorOpen(9, 916, 0);
        /* caught: she against his shoulder (a cut, no hands: R17), then back at his side; missed: on the carpet holding
           her wrist, and up again (her own takes) before the feeling */
        if (missed && t < T.rhythm) standF(cast.cheryl, HER_BACK.x, HER_BACK.z, HER_ASK.ry, t, t < T.rhythm - 1.6 ? 'SideLying_Reach_Help' : 'Stand_Up1');
        else if (!missed && t < T.rhythm) herAt(WORLD_AT.ask.x - 0.35, WORLD_AT.ask.z + 0.2, HER_ASK.ry, t);
        else herAt(HER_ASK.x, HER_ASK.z, HER_ASK.ry, t);
        /* the rhythm: one side of the mirror shaking (as he faces it, its left) */
        let k = 0.4;
        if (t >= T.rhythm) k = Math.max(k, 0.55 + 0.35 * Math.max(0, Math.sin((t - T.rhythm) * Math.PI * 1.4)));
        WORLD.mirrorAt('r916', k, t, -1, 0);
      });
    }

    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 11; their clocks
       END55 are y_endings.js's). THE M1 SKELETON: each ending's places in order (her room, the corridor, the lobby, the
       twelfth floor or the breakfast room), its lines over them; THE EXCHANGE (the plan's 9.5) is M6's, played inside each */
    function endPic(k, T) {
      const MA = R6.mirror.at, R12 = WORLD.ROOMS.r1203, LX = LOB.x, LZ = LOB.z;
      const keys = [
        keyAt(0, 'her', [WORLD_AT.ask.x, EYE, WORLD_AT.ask.z], [STATION.ask.cheryl.x, 1.5, STATION.ask.cheryl.z], { cut: true, fp: 54, fd: 46 }),
        keyAt(T.link - 0.01, 'her', [WORLD_AT.ask.x, EYE, WORLD_AT.ask.z], [STATION.ask.cheryl.x, 1.5, STATION.ask.cheryl.z], { fp: 54, fd: 46 }),
        keyAt(T.link, 'link', [WORLD_AT.ask.x, EYE, WORLD_AT.ask.z], [MA[0], 1.5, MA[2]], { fp: 50, fd: 42 }),
        keyAt(T.quiet, 'link', [MA[0] - 0.4, EYE, R6.Z(1.3)], [MA[0], 1.5, MA[2]], { fp: 46, fd: 38 }),
        keyAt(T.lobby, 'lobby', [LX + 1.0, EYE, LZ - 1.5], [DESK.x0 - 0.45, 1.4, LZ - 3.6], { cut: true, fp: 58, fd: 48 }),
        keyAt(T.after, 'after', k === 'D' ? [BR.x0 + 1.2, EYE, BR.z0 + 1.2] : [R12.X(0.8), EYE, R12.Z(3.0)],
              k === 'D' ? [BR.x0 + 2.0, 0.8, BR.z0 + 2.6] : [R12.X(RIN.D), 1.2, R12.Z(2.0)], { cut: true, fp: 62, fd: 52 }),
        keyAt(T.end, 'after', k === 'D' ? [BR.x0 + 1.25, EYE, BR.z0 + 1.25] : [R12.X(1.0), EYE, R12.Z(3.0)],
              k === 'D' ? [BR.x0 + 2.0, 0.8, BR.z0 + 2.6] : [R12.X(RIN.D), 1.2, R12.Z(2.0)], { fp: 62, fd: 52 })
      ];
      const looks = [[0, 'LAMPS'], [T.lobby, 'LOBBY'], [T.after, k === 'D' ? 'MORNING' : 'HALL12']];
      return stubFilm('end' + k, keys, looks, (t) => {
        if (t < T.lobby) {
          herAt(STATION.ask.cheryl.x, STATION.ask.cheryl.z, STATION.ask.cheryl.ry, t);
          /* (M6) the exchange drives the mirror from its live state; before it and after it, the film's own clock */
          if (EX.on) { const now = performance.now() / 1000;
            WORLD.mirrorPose('r916', EX.pose); WORLD.mirrorAt('r916', EX.shake, now, -1, EX.tilt);
            WORLD.mirrorFx('r916', { ripple: EX.ripple, t: now, side: -1, press: EX.press, pc: EX.pc, crack: EX.crack, crackS: EX.crackS }); }
          else { WORLD.mirrorPose('r916', EX.pose); WORLD.mirrorAt('r916', t >= T.link && t < T.quiet ? 0.6 : 0, t, -1, 0); }
        }
        else hideF(cast.cheryl);
      }, () => {
        /* a pull on his arm (B's second answer): the lens knocked aside and easing back on the wall clock */
        if (!(EX.jolt > 0)) return;
        const u = performance.now() / 1000 - EX.joltAt, k0 = EX.jolt * Math.exp(-u * 3.2);
        if (k0 < 0.002) { EX.jolt = 0; return; }
        camera.rotation.z += Math.sin(u * 23) * 0.03 * k0; camera.rotation.y += Math.sin(u * 17 + 0.7) * 0.05 * k0;
      });
    }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, knock: picKnock, knockB: picKnockB, mirror: picMirror, mirrorB: picMirrorB, glimpse: picGlimpse, tripAt, hookAt, doorAt },
      end: endPic, ex: EX, exReset, rec: REC, recReset,
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit }),
      people: () => people, shot: () => F1.shot
    };
