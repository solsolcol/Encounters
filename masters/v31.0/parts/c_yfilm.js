    /* ================================================================ THE FILMS' PICTURES (masters/v31.0/parts/c_yfilm.js: the
       plan's 10). Each frame of each film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock
       asks for, every place, light and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE
       CLOCKS are z_tail.js's and y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (episode 5's): every shot is HIS EYES, but for the opening's outside (the street, the spirit house,
       the lobby through its glass); a shot is a track of keys (each key's eye, its aim and its lens for a phone, fp, and a
       desk, fd), eased between keys; a key marked `cut` is jumped to; a key may name what it must HOLD on this screen.
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved for
       this screen and eased between keys, the tilt, the track with its flowing runs), by the pinned range below; the one
       change (assemble.py EDITS): this chapter's looks */
//@@COPY 9353-9512 :: const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };

    const FP = FILMPLACE;
    const key0 = (t, name, P, o = {}) => Object.assign({ t, name, eye: P.eye, at: P.at, fp: 62, fd: 52, cut: true }, o);
    const keyAt = (t, name, eye, at, o = {}) => Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);
    /* the people by a film's clock: each where the shot puts them, in their rest take at the film's moment (their talk while
       their line plays) */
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
    function stubFilm(name, keys, looks, onFrame) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; noHands(); },
        frame(t) {
          noHands();
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          f1Levels();
        },
        /* (what a film pressed or lifted is given back as it ends: the pressure, the curtains) */
        end() { F1.film = ''; if (kit && kit.press) kit.press(0); for (const n of Object.keys(WORLD.ROOMS)) WORLD.curtainsAt(n, 0); }
      };
    }

    /* ================================================================ THE OPENING, "TWO STARS" (the plan's 5, beat 1; its clock
       OP53 is z_tail.js's): black, his voice; the street at night from the minimart's door across the road, a slow push toward
       the hotel; the spirit house at its own height; through the glass, the lobby, Pim over her ledger; the lift's numbers
       counting up to 3; his room, 304, his bag open on the bed; the window, the town and the far chedi; play begins in his
       room, in its light */
    function picOpen(T) {
      const X = LOB.x, Z = LOB.z;
      const keys = [
        key0(0, 'street', FP.street, { fp: 64, fd: 50 }),
        keyAt(T.spirit - 0.01, 'street', [FP.street.eye[0] - 0.6, FP.street.eye[1], FP.street.eye[2] - 3.2], FP.street.at, { fp: 60, fd: 48 }),
        key0(T.spirit, 'spirit', FP.spirit, { fp: 48, fd: 40 }),
        keyAt(T.glass - 0.01, 'spirit', [FP.spirit.eye[0] - 0.2, FP.spirit.eye[1] + 0.05, FP.spirit.eye[2] - 0.5], FP.spirit.at, { fp: 46, fd: 38 }),
        key0(T.glass, 'glass', FP.glass, { fp: 56, fd: 46 }),
        keyAt(T.lift - 0.01, 'glass', [FP.glass.eye[0], FP.glass.eye[1], FP.glass.eye[2] - 1.2], FP.glass.at, { fp: 54, fd: 44 }),
        key0(T.lift, 'liftUp', FP.liftUp, { fp: 70, fd: 60 }),
        key0(T.room, 'room', FP.room, { fp: 70, fd: 58 }),
        keyAt(T.window - 0.01, 'room', [FP.room.eye[0] - 0.4, FP.room.eye[1], FP.room.eye[2] - 0.3], FP.room.at, { fp: 68, fd: 56 }),
        key0(T.window, 'window', FP.window, { fp: 60, fd: 50 }),
        keyAt(T.end, 'window', [WORLD_AT.spawn.x + 0.3, EYE, WORLD_AT.spawn.z], [FL3.x + 12, 2.2, WORLD_AT.spawn.z], { fp: 72, fd: 72 })
      ];
      return stubFilm('open', keys, [[0, 'STREET'], [T.glass, 'LOBBY'], [T.lift, 'HALL'], [T.room, 'ROOM']], (t) => {
        /* the people: Pim at her counter (the lobby); nobody else yet */
        if (t < T.lift) standF(cast.pim, STATION.lobby.pim.x, STATION.lobby.pim.z, STATION.lobby.pim.ry, t); else hideF(cast.pim);
        hideF(cast.desmond); hideF(cast.lily);
        /* the lift's numbers counting up to 3 as the car climbs; his room's door shut; the fan turning */
        const u = c01((t - T.lift) / Math.max(0.5, T.room - T.lift));
        WORLD.liftNum(t < T.lift ? '1' : u < 0.33 ? '1' : u < 0.66 ? '2' : '3', t < T.room ? 1 : 0);
        WORLD.liftDoors(3, t < T.room - 0.3 ? 0 : 1); WORLD.doorOpen(3, 304, 0);
        WORLD.fanAt(t); WORLD.clock('11:32');
      });
    }

    /* ================================================================ THE DOOR (the plan's 5, beat 5; its clock DR53 is
       z_tail.js's): the key turns; the door swings in on a dark room; the curtains lift though the window is shut; then it
       comes out at him: the tubes going out one after another down the corridor toward the lens, the picture shoved back a step
       and pressed in from its edges; his line; the chant through him (its sound: wordless, never captioned); the first blow
       (a sharp breath out, the tubes flickering back); his line; Desmond behind him; the darkness gathering again in the
       doorway; play takes it facing the door */
    function picDoor(T) {
      const D = { x: FL5.x + COR.x1, z: FL5.z + doorZ(3) }, A = STATION.retreat.at;
      const eye0 = [FL5.x - 0.15, EYE, D.z + 1.1], at0 = [D.x + 0.2, 1.25, D.z];
      const eyeBack = [FL5.x - 0.05, EYE - 0.02, D.z + 2.6];
      const keys = [
        keyAt(0, 'door508', eye0, at0, { cut: true, fp: 62, fd: 52 }),
        keyAt(T.open, 'door508', eye0, [D.x + 1.0, 1.2, D.z - 0.1], { fp: 62, fd: 52 }),
        keyAt(T.force, 'door508', [eye0[0], eye0[1], eye0[2] + 0.15], [D.x + 1.2, 1.25, D.z - 0.3], { fp: 64, fd: 54 }),
        keyAt(T.force + 0.6, 'shoved', eyeBack, [D.x + 0.6, 1.4, D.z], { fp: 70, fd: 60 }),
        keyAt(T.chant, 'chanting', [eyeBack[0], eyeBack[1], eyeBack[2] - 0.3], [D.x + 0.5, 1.3, D.z], { fp: 58, fd: 48 }),
        keyAt(T.blow, 'blow', [eyeBack[0], eyeBack[1], eyeBack[2] - 0.6], [D.x + 0.6, 1.25, D.z], { fp: 56, fd: 46 }),
        keyAt(T.end, 'hand', [A.x, EYE, A.z], [A.x - Math.sin(A.ry) * 3, 1.3, A.z - Math.cos(A.ry) * 3], { fp: 72, fd: 72 })
      ];
      return stubFilm('door', keys, [[0, 'HALL']], (t) => {
        standF(cast.desmond, FL5.x - 0.5, D.z + 3.4, Math.PI - 0.2, t); hideF(cast.pim); hideF(cast.lily);
        WORLD.doorOpen(5, 508, smo(c01((t - T.open) / 1.4)));
        /* the curtains lifting, then blown out with the force; still again after the blow, lifting once more at the end */
        const cur = c01((t - T.open - 0.6) / 2.0) * 0.4 + c01((t - T.force) / 0.6) * 0.6 - c01((t - T.blow) / 0.8) * 0.6 + c01((t - T.gather) / 1.5) * 0.4;
        WORLD.curtainsAt('r508', Math.max(0, cur), t);
        /* the tubes going out toward the lens in a wave from the door, back on (flickering) after the blow */
        const F = WORLD.FLOORS[5];
        if (F) for (let i = 0; i < F.tubes.length; i++) { const tz = F.tubes[i].z, reach = D.z + (t - T.force) * 7;
          let k = 1; if (t >= T.force && tz < reach + 0.5) k = 0.06;
          if (t >= T.blow) { const u = (t - T.blow) * 3 - Math.abs(tz - D.z) * 0.12; k = u < 0 ? 0.06 : u < 1 ? (Math.sin(u * 40) > 0 ? 1 : 0.2) : 1; }
          if (t >= T.gather) k = Math.min(k, 0.4 + 0.6 * (1 - c01((t - T.gather) / 1.2)) * (tz < D.z + 3 ? 0.3 : 1));
          WORLD.tubeK(5, i, k); }
        /* the pressure in from the picture's edges (the eighty-first seam, asked by the film), easing after the blow */
        if (kit && kit.press) kit.press(c01((t - T.force) / 0.4) * (1 - 0.7 * c01((t - T.blow) / 0.6)) * (t < T.end - 0.4 ? 0.7 : 0.3), { cine: true });
        WORLD.liftDoors(5, 0); WORLD.liftNum('G');
      });
    }

    /* ================================================================ THE LIFT (the plan's 5, beat 7; its clock LF53 is
       z_tail.js's): the doors close; the roar cut dead; his line; Desmond's question and his answer; the numbers counting
       down 4, 3, 2, 1, G; the doors open on the lobby (the same car, a world away: cut while they are shut); Pim at her
       counter looking up */
    function picLift(T) {
      const keys = [
        key0(0, 'car5', FP.car5, { fp: 66, fd: 56 }),
        keyAt(T.down - 0.01, 'car5', [FP.car5.eye[0] + 0.1, FP.car5.eye[1], FP.car5.eye[2] + 0.05], [FP.car5.at[0] + 0.3, 1.6, FP.car5.at[2]], { fp: 64, fd: 54 }),
        keyAt(T.down, 'carDown', [FP.car5.eye[0], FP.car5.eye[1], FP.car5.eye[2]], [FL5.x + 0.45, 1.5, FL5.z + CAR.z0 + 0.6], { cut: true, fp: 60, fd: 50 }),
        keyAt(T.lobby - 0.01, 'carDown', [FP.car5.eye[0] + 0.05, FP.car5.eye[1], FP.car5.eye[2]], [FL5.x + 0.45, 1.5, FL5.z + CAR.z0 + 0.6], { fp: 60, fd: 50 }),
        key0(T.lobby, 'carL', FP.carL, { fp: 66, fd: 56 }),
        keyAt(T.end, 'carL', [STATION.lift.at.x, EYE, STATION.lift.at.z], [LOB.x - 1.2, 1.35, LOB.z - 4.0], { fp: 72, fd: 72 })
      ];
      return stubFilm('lift', keys, [[0, 'HALL'], [T.lobby, 'LOBBY']], (t) => {
        if (t < T.lobby) { standF(cast.desmond, FL5.x + 0.42, FL5.z + CAR.z0 + 0.65, Math.PI, t); hideF(cast.pim); WORLD.liftDoors(5, 1 - smo(c01(t / 1.2))); }
        else { standF(cast.desmond, STATION.lift.desmond.x, STATION.lift.desmond.z, STATION.lift.desmond.ry, t);
               standF(cast.pim, STATION.lift.pim.x, STATION.lift.pim.z, STATION.lift.pim.ry, t);
               WORLD.liftDoors('L', smo(c01((t - T.lobby - 0.6) / 1.2))); }
        hideF(cast.lily);
        const u = c01((t - T.down) / Math.max(0.5, T.lobby - T.down));
        WORLD.liftNum(t < T.down ? '5' : u < 0.2 ? '4' : u < 0.4 ? '3' : u < 0.6 ? '2' : u < 0.8 ? '1' : 'G', t < T.lobby ? -1 : 0);
        WORLD.tubesAll(5, 1); WORLD.fanAt(t); WORLD.clock('11:58');
      });
    }

    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 8; their clocks
       are y_endings.js's): each a run of held places, the people where the story has them */
    function endA(T) {
      const keys = [
        key0(0, 'counter', FP.counter), key0(T.r214, 'r214', FP.r214), key0(T.window, 'window', FP.window, { fp: 60, fd: 50 }),
        key0(T.dawn, 'spirit', FP.spirit, { fp: 50, fd: 42 }), keyAt(T.walk, 'street', FP.street.eye, [LOB.x + 2.0, 1.4, LOB.z + 4.0], { fp: 60, fd: 50 })
      ];
      return stubFilm('endA', keys, [[0, 'LOBBY'], [T.r214, 'ROOM'], [T.window, 'ROOM'], [T.dawn, 'DAWN']], (t) => {
        if (t < T.r214) { standF(cast.pim, STATION.lift.pim.x, STATION.lift.pim.z, STATION.lift.pim.ry, t); standF(cast.desmond, LOB.x - 2.9, LOB.z - 3.4, -Math.PI / 2, t); }
        else if (t < T.window) { hideF(cast.pim); standF(cast.desmond, R214.x + 3.0, R214.z - 4.0, Math.PI, t); }
        else if (t < T.dawn) { hideF(cast.pim); hideF(cast.desmond); }
        else { standF(cast.pim, LOB.x + 3.4, LOB.z + 4.5, Math.PI, t); standF(cast.desmond, LOB.x + 1.6, LOB.z + 5.6, Math.PI / 2, t); }
        hideF(cast.lily); WORLD.fanAt(t);
      });
    }
    function endB(T) {
      const keys = [ key0(0, 'counter', FP.counter), key0(T.phone, 'room', FP.room), key0(T.lobby, 'sofas', FP.sofas), key0(T.dawn, 'street', FP.street) ];
      return stubFilm('endB', keys, [[0, 'LOBBY'], [T.phone, 'ROOM'], [T.lobby, 'LOBBY'], [T.dawn, 'DAWN']], (t) => {
        if (t < T.phone) { standF(cast.pim, STATION.lift.pim.x, STATION.lift.pim.z, STATION.lift.pim.ry, t); standF(cast.desmond, LOB.x - 2.9, LOB.z - 3.4, -Math.PI / 2, t); hideF(cast.lily); }
        else if (t < T.lobby) { hideF(cast.pim); hideF(cast.desmond); hideF(cast.lily); }
        else if (t < T.dawn) { standF(cast.pim, STATION.lift.pim.x, STATION.lift.pim.z, STATION.lift.pim.ry, t); standF(cast.lily, LOB.x + 1.1, LOB.z - 4.4, Math.PI / 2, t); standF(cast.desmond, LOB.x + 1.1, LOB.z - 3.2, Math.PI / 2, t); }
        else { hideF(cast.pim); standF(cast.lily, LOB.x + 0.8, LOB.z + 4.2, Math.PI, t); standF(cast.desmond, LOB.x + 1.6, LOB.z + 4.0, Math.PI, t); }
        WORLD.fanAt(t);
      });
    }
    function endC(T) {
      const keys = [ key0(0, 'carL', FP.carL), key0(T.up, 'hall5', FP.hall5), key0(T.door, 'door508', FP.door508), keyAt(T.back, 'shoved', [FL5.x, EYE, FL5.z + 2.0], [FL5.x, 1.4, FL5.z - 10], { cut: true }), key0(T.lobby, 'counter', FP.counter) ];
      return stubFilm('endC', keys, [[0, 'LOBBY'], [T.up, 'HALL'], [T.lobby, 'LOBBY']], (t) => {
        if (t < T.up) { standF(cast.desmond, STATION.lift.desmond.x, STATION.lift.desmond.z, STATION.lift.desmond.ry, t); standF(cast.pim, STATION.lift.pim.x, STATION.lift.pim.z, STATION.lift.pim.ry, t); }
        else if (t < T.lobby) { hideF(cast.desmond); hideF(cast.pim); }
        else { standF(cast.pim, STATION.lift.pim.x, STATION.lift.pim.z, STATION.lift.pim.ry, t); hideF(cast.desmond); }
        hideF(cast.lily);
        WORLD.doorOpen(5, 508, t >= T.up ? 1 : 0);
        WORLD.curtainsAt('r508', t >= T.door ? 0.3 + 0.5 * c01((t - T.hit) / 0.4) : 0, t);
        const F = WORLD.FLOORS[5]; if (F) for (let i = 0; i < F.tubes.length; i++) WORLD.tubeK(5, i, t >= T.hit && t < T.lobby ? (Math.sin(t * 30 + i) > 0.3 ? 1 : 0.1) : 1);
        if (kit && kit.press) kit.press(t >= T.hit && t < T.lobby ? 0.6 : 0, { cine: true });
        WORLD.fanAt(t);
      });
    }
    function endD(T) {
      const keys = [ key0(0, 'carL', FP.carL), key0(T.up, 'hall5', FP.hall5), key0(T.room, 'r508', FP.r508), key0(T.lit, 'r508', FP.r508), key0(T.lobby, 'counter', FP.counter), key0(T.morning, 'corner', FP.corner) ];
      return stubFilm('endD', keys, [[0, 'LOBBY'], [T.up, 'HALL'], [T.lobby, 'LOBBY'], [T.morning, 'DAWN']], (t) => {
        if (t < T.up || (t >= T.lobby && t < T.morning)) { standF(cast.desmond, STATION.lift.desmond.x, STATION.lift.desmond.z, STATION.lift.desmond.ry, t); standF(cast.pim, STATION.lift.pim.x, STATION.lift.pim.z, STATION.lift.pim.ry, t); }
        else if (t < T.lobby) { hideF(cast.desmond); hideF(cast.pim); }
        else { hideF(cast.pim); standF(cast.desmond, LOB.x + 3.9, LOB.z - 4.6, Math.PI, t); }
        if (t >= T.morning) standF(cast.lily, LOB.x + 2.6, LOB.z - 5.4, 0.4, t); else hideF(cast.lily);
        WORLD.doorOpen(5, 508, t >= T.up ? 1 : 0);
        WORLD.curtainsAt('r508', t >= T.room && t < T.still ? 0.8 * (0.5 + 0.5 * Math.sin(t * 3)) : 0, t);
        WORLD.light('r508Light', t >= T.lit && t < T.lobby ? 1 : null);
        if (kit && kit.press) kit.press(t >= T.room && t < T.still ? 0.55 : 0, { cine: true });
        WORLD.fanAt(t);
      });
    }
    const END_PICS = { A: endA, B: endB, C: endC, D: endD };
    function picEnd(k, T) { return END_PICS[k](T); }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, door: picDoor, lift: picLift },
      end: picEnd,
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit }),
      people: () => people, shot: () => F1.shot
    };
