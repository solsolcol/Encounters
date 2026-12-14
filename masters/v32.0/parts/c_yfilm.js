    /* ================================================================ THE FILMS' PICTURES (masters/v32.0/parts/c_yfilm.js: the
       plan's 13). Each frame of each film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock
       asks for, every place, light and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE
       CLOCKS are z_tail.js's and y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (the plan's 4.6): EVERY SHOT IS HIS EYES, but one: the three seconds from above, through the
       leaves, down at Ryan's upturned face (THE TURN). A shot is a track of keys (each key's eye, its aim and its lens for a
       phone, fp, and a desk, fd), eased between keys; a key marked `cut` is jumped to. LAW 1: no frame of any film looks
       into the tree's branches, and its top edge stays under them (measured before it ships: the plan's 13 and 17).
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved for
       this screen and eased between keys, the tilt, the track with its flowing runs), by the pinned range below; the one
       change (assemble.py EDITS): this chapter's looks.
       THIS IS THE TRACKER'S M1 SKELETON: every film runs its whole clock with every line in its place, on plain held shots.
       Their direction (the long takes, the torch up the stair, the walk out at a walker's pace, the water) is M7's */
//@@COPY 9353-9512 :: const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };

    const keyAt = (t, name, eye, at, o = {}) => Object.assign({ t, name, eye, at, fp: 62, fd: 52, cut: false }, o);
    const P3 = (s, d, y) => { const [x, z] = roadPos(s, d); return [x, y, z]; };
    /* the people by a film's clock: each where the shot puts them, in their rest take at the film's moment */
    function standF(P, x, z, ry, t, tk) {
      if (!P) return;
      P.hidden = false; put(P, x, z, ry, 0); if (P.ready) P.group.visible = true;
      const T = tk || (P.rest && P.rest.take) || 'Idle_3';
      if (P.acts && P.acts[T]) pose(P, T, t, true);
    }
    function hideF(P) { if (P) { P.hidden = true; P.group.visible = false; } }
    function lineF(order, s, dir, t, skip) {
      order.forEach((n, i) => { if (skip && skip.includes(n)) { return; } const q = lineSpot(i, order.length, s, dir), [x, z] = roadPos(q.s, q.d); standF(cast[n], x, z, q.ry, t + i * 0.37); });
    }
    /* his hands are never drawn in a film (every shot is his eyes, and no hand of his is shown: R17): the hands' own scene
       hidden on every frame of a film (the engine shows it again after one) */
    function noHands() { const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = false; }
    /* (`post`, laid on the lens AFTER the track has written it; `onEnd`, what the film gives back as it ends; a look may be
       a function of the film's clock) */
    function stubFilm(name, keys, looks, onFrame, post, onEnd) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; F1.api = api; noHands(); folOff(); },
        frame(t) {
          noHands();
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(typeof lk === 'function' ? lk(t) : lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          if (post) post(t);
          f1Levels();
        },
        end() { F1.film = ''; if (kit && kit.press) kit.press(0); if (onEnd) onEnd(); }
      };
    }
    const headOf = (st, y = 1.5) => [st.x, y, st.z];

    /* ================================================================ F0 · AFTER DINNER (the plan's 8; its clock OP54 is
       z_tail.js's): black, the hawker centre's noise; the picture comes up on his eyes: nine people in a loose ring on the
       pavement under the tube lights, the stalls behind them. ONE LONG TAKE: his eyes go from speaker to speaker as a
       person's would. Ryan half a step outside the ring, looking past the car park at the dark line of trees. At its end
       his eyes turn from the light to the road */
    const RING = (() => {
      const c = roadPos(RS.ring, 0), me = roadPos(RS.ring + 2.9, 0.3), a0 = Math.atan2(c[0] - me[0], c[1] - me[1]);
      const order = ['benny', 'rose', 'lily', 'ryan', 'jason', 'meiling', 'desmond', 'ravi', 'mala'], at = {};
      order.forEach((n, i) => { const a = a0 - 1.75 + 3.5 * i / (order.length - 1), r = n === 'ryan' ? 2.95 : 2.15 + (i % 2) * 0.3;
        const x = c[0] + Math.sin(a) * r, z = c[1] + Math.cos(a) * r;
        at[n] = { x, z, ry: n === 'ryan' ? faceIn(RS.ring) - 0.5 : Math.atan2(c[0] - x, c[1] - z) }; });
      return { c, me, at, order };
    })();
    const WHO_KEY = { ry: 'ryan', js: 'jason', ly: 'lily', ds: 'desmond', bn: 'benny', rs: 'rose', ml: 'meiling' };
    function ringF(t) { for (const n of RING.order) { const q = RING.at[n]; standF(cast[n], q.x, q.z, q.ry, t + RING.order.indexOf(n) * 0.41); } }
    function picOpen(T) {
      const eye = [RING.me[0], EYE, RING.me[1]], mid = [RING.c[0], 1.45, RING.c[1]];
      const keys = [keyAt(0, 'ring', eye, mid, { cut: true, fp: 66, fd: 56 })];
      /* his eyes to whoever speaks, a third of a second into their line; back to the ring's middle for his own */
      for (const n of SAID.open) { if (T[n] == null) continue; const w = WHO_KEY[LINES[n][0]];
        keys.push(keyAt(T[n] + 0.35, 'to ' + (w || 'ring'), eye, w ? headOf(RING.at[w]) : mid, { fp: 64, fd: 54 })); }
      keys.push(keyAt(T.turn, 'ring', eye, headOf(RING.at.ryan), { fp: 64, fd: 54 }));
      keys.push(keyAt(T.road, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 68, fd: 58 }));
      keys.push(keyAt(T.end, 'road', eye, P3(RS.ring + 30, 0.6, 1.2), { fp: 70, fd: 60 }));
      keys.sort((a, b) => a.t - b.t);
      return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t); });
    }

    /* ================================================================ F1 · THE FENCE (the plan's 8; its clock FN54 is
       z_tail.js's): his eyes: the foot of a long stair; his torch goes up it, step by step, along its one rusted rail, to a
       fence across the top of the slope, a blue board that answers the light, and above it a white wall with the words
       CHANGI HOSPITAL and a window with no glass. Then round to the group at the stair's foot, lit by their own phones.
       One slow take. Play takes it at the stair's foot, turned back toward the village */
    const FENCE = (() => {
      const order = ['jason', 'rose', 'benny', 'meiling', 'lily', 'desmond', 'ryan', 'ravi', 'mala'], at = {};
      const spots = [[-3.2, 1.3], [-4.6, 0.2], [-4.0, 2.0], [-2.4, -0.2], [-5.6, 1.2], [-6.6, 0.3], [-6.2, 2.1], [-7.6, 1.1], [-8.2, 0.0]];
      order.forEach((n, i) => { const [x, z] = roadPos(RS.stair + spots[i][0], spots[i][1]), top = roadPos(RS.stair, XS.left - 6);
        at[n] = { x, z, ry: Math.atan2(top[0] - x, top[1] - z) }; });
      return { at, order };
    })();
    function fenceF(t) { for (const n of FENCE.order) { const q = FENCE.at[n]; standF(cast[n], q.x, q.z, q.ry, t + FENCE.order.indexOf(n) * 0.43); } }
    function picFence(T) {
      const eye = P3(RS.stair - 1.4, -0.5, EYE), dA = XS.left - 0.6, dB = XS.left - 0.4 - HILLTOP.run;
      const foot = P3(RS.stair, dA, 0.5), top = P3(RS.stair, dB + 0.4, HILLTOP.rise + 1.2), wall = P3(RS.stair - 2, dB - 7, HILLTOP.rise + 5.5);
      const grp = P3(RS.stair - 4.6, 1.0, 1.4), A = stationAt(STATION.fence.at);
      const keys = [
        keyAt(0, 'stair', eye, foot, { cut: true, fp: 62, fd: 52 }),
        keyAt(T.top, 'stair', eye, top, { fp: 56, fd: 46 }),
        keyAt(T.wall, 'wall', eye, wall, { fp: 56, fd: 46 }),
        keyAt(T.group, 'group', eye, grp, { fp: 64, fd: 54 })
      ];
      for (const n of SAID.fence) { if (T[n] == null || T[n] < T.group) continue; const w = WHO_KEY[LINES[n][0]];
        keys.push(keyAt(T[n] + 0.35, 'to ' + (w || 'group'), eye, w ? headOf(FENCE.at[w]) : grp, { fp: 62, fd: 52 })); }
      keys.push(keyAt(T.end, 'hand', [A.x, EYE, A.z], [A.x - Math.sin(A.ry) * 4, 1.4, A.z - Math.cos(A.ry) * 4], { fp: 72, fd: 72 }));
      keys.sort((a, b) => a.t - b.t);
      return stubFilm('fence', keys, [[0, 'HILL']], (t) => { fenceF(t); });
    }

    /* ================================================================ F2 · THE TURN (the plan's 8; its clock TN54 is
       z_tail.js's): his eyes turn back down the path. Ryan stands alone at the lamp's edge, his face lifted, lit orange down
       one side. Ahead, the torch pools on the road stop moving, one by one. The chant stops. THE ONLY CUT OF THE SCENE: from
       above, through leaves, straight down at Ryan's upturned face, small, looking into the lens. Three seconds. Back to his
       eyes. Play takes it there, the question open */
    const TURNAT = (() => { const A = stationAt(STATION.turn.at), [rx, rz] = roadPos(STATION.turn.ryan.s, STATION.turn.ryan.d), [tx, tz] = roadPos(RS.tree, RS.treeD);
      return { A, ryan: { x: rx, z: rz, ry: Math.atan2(tx - rx, tz - rz) } }; })();
    function turnF(t) {
      lineF(LINE.back.filter(n => n !== 'ryan'), STATION.turn.line.s, STATION.turn.line.dir, t);
      standF(cast.ryan, TURNAT.ryan.x, TURNAT.ryan.z, TURNAT.ryan.ry, t);
    }
    function picTurn(T) {
      const A = TURNAT.A, R = TURNAT.ryan, eye = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z];
      const ahead = P3(STATION.turn.line.s - 3, 0.2, 1.3);
      const keys = [
        keyAt(0, 'ahead', eye, ahead, { cut: true, fp: 66, fd: 56 }),
        keyAt(T.look, 'ryan', eye, rface, { fp: 56, fd: 46 }),
        keyAt(T.above - 0.01, 'ryan', eye, rface, { fp: 52, fd: 42 }),
        /* the one cut: from above, through the leaves, straight down at his face (the limb's height, a little off the
           plumb line so his face is seen and not the top of his head) */
        keyAt(T.above, 'above', [R.x + 0.5, 6.4, R.z + 0.9], rface, { cut: true, fp: 38, fd: 30 }),
        keyAt(T.back - 0.01, 'above', [R.x + 0.45, 6.2, R.z + 0.85], rface, { fp: 36, fd: 28 }),
        keyAt(T.back, 'ryan', eye, rface, { cut: true, fp: 54, fd: 44 }),
        keyAt(T.end, 'hand', eye, rface, { fp: 72, fd: 72 })
      ];
      return stubFilm('turn', keys, [[0, 'TREE']], (t) => { turnF(t); });
    }

    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 11; their clocks
       are y_endings.js's): each a run of held places by its clock's marks, the people where the story has them:
       under the tree (his eyes on Ryan), the walk out, the village's lights, the next morning at his door, the altar, the
       balcony, the door again. In every ending his eyes stay off the tree and the frame's top edge stays under its
       branches. THE M1 SKELETON: one picture-maker for the four; M7 gives each its own (CP7.5 to CP7.8) */
    const FLAT = WORLD_AT.flat;
    const FLATAT = { eye: [FLAT.x, EYE, FLAT.z - 1.2], door: [FLAT.x, 1.5, FLAT.z + 5], altar: [FLAT.x - 3.6, 1.2, FLAT.z + 1.0], balcony: [FLAT.x + 0.4, 1.0, FLAT.z - 4.6],
                     lily: { x: FLAT.x - 0.5, z: FLAT.z + 3.6, ry: Math.PI }, ryan: { x: FLAT.x + 0.5, z: FLAT.z + 3.8, ry: Math.PI },
                     rose: { x: FLAT.x + 1.4, z: FLAT.z + 4.1, ry: Math.PI }, meiling: { x: FLAT.x - 1.5, z: FLAT.z + 4.2, ry: Math.PI }, benny: { x: FLAT.x + 2.2, z: FLAT.z + 3.9, ry: Math.PI },
                     stool: { x: FLAT.x + 0.4, z: FLAT.z - 4.0, ry: 0 } };
    const END_AT_DOOR = { A: ['lily', 'ryan'], B: ['lily', 'ryan', 'rose'], C: ['lily', 'ryan'], D: ['lily', 'ryan', 'meiling', 'rose', 'benny'] };
    function picEnd(k, T) {
      const A = TURNAT.A, R = TURNAT.ryan, eye = [A.x, EYE, A.z], rface = [R.x, 1.55, R.z];
      const vEye = P3(RS.spawn + 4, 0.1, EYE), vAt = P3(RS.spawn - 1, 0, 1.4);
      const keys = [keyAt(0, 'ryan', eye, rface, { cut: true, fp: 56, fd: 46 })];
      if (T.walk != null) { keys.push(keyAt(T.walk - 0.01, 'ryan', eye, rface, { fp: 56, fd: 46 }));
        /* the walk out: his eyes along the footway toward the village, at a walker's pace (1.4 m a second), a cut at each end */
        const s0 = RS.lampA - 2, v = 1.4, s1 = Math.max(RS.spawn + 10, s0 - v * (T.village - T.walk));
        keys.push(keyAt(T.walk, 'walk out', P3(s0, 0.1, EYE), P3(s0 - 12, 0.2, 1.2), { cut: true, fp: 66, fd: 56 }));
        keys.push(keyAt(T.village - 0.01, 'walk out', P3(s1, 0.1, EYE), P3(s1 - 12, 0.2, 1.2), { fp: 66, fd: 56 })); }
      if (T.village != null) { keys.push(keyAt(T.village, 'village', vEye, vAt, { cut: true, fp: 64, fd: 54 }));
        keys.push(keyAt(T.morning - 0.01, 'village', vEye, vAt, { fp: 62, fd: 52 })); }
      keys.push(keyAt(T.morning, 'door', FLATAT.eye, FLATAT.door, { cut: true, fp: 64, fd: 54 }));
      if (T.altar != null) keys.push(keyAt(T.altar, 'altar', FLATAT.eye, FLATAT.altar, { cut: true, fp: 56, fd: 46 }));
      if (T.balcony != null) keys.push(keyAt(T.balcony, 'balcony', [FLAT.x - 0.6, EYE, FLAT.z - 2.2], FLATAT.balcony, { cut: true, fp: 60, fd: 50 }));
      if (T.later != null) keys.push(keyAt(T.later, 'door', FLATAT.eye, FLATAT.door, { cut: true, fp: 64, fd: 54 }));
      keys.push(keyAt(T.end, 'last', keys[keys.length - 1].eye, keys[keys.length - 1].at, { fp: keys[keys.length - 1].fp, fd: keys[keys.length - 1].fd }));
      keys.sort((a, b) => a.t - b.t);
      const looks = [[0, 'TREE']]; if (T.walk != null) looks.push([T.walk, 'ROAD']); if (T.village != null) looks.push([T.village, 'VILLAGE']); looks.push([T.morning, 'MORNING']);
      return stubFilm('end' + k, keys, looks, (t) => {
        if (t < (T.walk != null ? T.walk : T.morning)) turnF(t);
        else if (t < (T.village != null ? T.village : T.morning)) { for (const n of NINE) hideF(cast[n]); }
        else if (t < T.morning) lineF(LINE.in, RS.spawn - 0.5, -1, t);
        else { for (const n of NINE) if (!END_AT_DOOR[k].includes(n)) hideF(cast[n]);
          const onBalcony = T.balcony != null && t >= T.balcony && (T.later == null || t < T.later);
          for (const n of END_AT_DOOR[k]) { const q = (n === 'ryan' && onBalcony) ? FLATAT.stool : FLATAT[n]; standF(cast[n], q.x, q.z, q.ry, t); } }
      });
    }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, fence: picFence, turn: picTurn },
      end: picEnd,
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit }),
      people: () => people, shot: () => F1.shot
    };
