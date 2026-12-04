    /* ================================================================ THE FILMS' PICTURES (masters/v30.0/parts/c_yfilm.js:
       FILMS', M7; begun by WORDS as the skeleton's: every film a few held shots at its places, TODO-FILM). Each frame of each
       film is a PURE FUNCTION of the film's clock (v6.4): people posed at the moment the clock asks for, every place, light
       and effect a function of it, so a seek, a skip and a slow phone land on one picture. THE CLOCKS are z_tail.js's and
       y_endings.js's (built by tl() from SECS, so a measured take moves everything after it: v5.15).
       THE CAMERA'S GRAMMAR (episode 5 chapter 1's, the plan's 10): every shot is HIS EYES, but for the opening's outside
       and Thailand's (the phone's eye on Grandmaster Pho, framed as a video call frames a face); a shot is a track of keys
       (each key's eye, its aim and its lens for a phone, fp, and a desk, fd), eased between keys; a key marked `cut` is
       jumped to; a key may name what it must HOLD on this screen (chapter 5's solve, R25).
       THE MACHINERY, COPIED from episode 5 chapter 1's films (its F1: the looks by name, the lens, the aim, the hold solved
       for this screen and eased between keys, the tilt, the track with its flowing runs, the head of a person where the
       film stands him, never his living head), by the pinned range below; the one change (assemble.py EDITS): this
       chapter's looks for Grandmaster Pho's look D */
//@@COPY 9353-9512 :: const F1 = { s: null, lit: '', vis: false, shot: '', beds: null, film: '', once: new Set(), hands: false, press: false };

    /* ---------------------------------------------------------------- THE SKELETON'S FILMS (TODO-FILM: every one of these is
       a stand-in, a few held shots at the film's places with the people at their stations; FILMS builds each film the plan's
       5, 8 and 10 describe). A film here is { begin(api, s), frame(t), end() }; its clock is z_tail.js's or y_endings.js's */
    const FP = FILMPLACE;
    const key0 = (t, name, P, o = {}) => Object.assign({ t, name, eye: P.eye, at: P.at, fp: 60, fd: 50, cut: true }, o);
    function stubFilm(name, keys, looks, onFrame) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; },
        frame(t) {
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          f1Levels();
        },
        end() { F1.film = ''; }
      };
    }
    /* ================================================================ DARREN'S EYES ROLLED UP (the plan's 5, beat 1: "his
       eyes roll up (the whites)"): each of his two bodies' sheets swapped for its own copy with the irises painted out to
       his whites (people/eyes.py: p52darreneyes for the near body, p52darrenheyes for the full one, each in its own layout);
       loaded once, the first time it is asked for; given back at once (the original sheets are kept, never disposed) */
    const EYES = { tex: {}, orig: new Map(), want: false };
    function darrenEyes(on) {
      EYES.want = !!on;
      const P = cast.darren; if (!P || !P.ready) return;
      for (const [lv, key] of [[1, 'p52darreneyes'], [0, 'p52darrenheyes']]) {
        const skins = P.lv[lv]; if (!skins || !skins.length) continue;
        if (on && !EYES.tex[key] && have(key)) { EYES.tex[key] = 'loading';
          loadImageTexture(key, 'image/webp').then(tx => { if (!alive || !tx) return; tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace; tx.needsUpdate = true;
            madeTex.push(tx); EYES.tex[key] = tx; if (EYES.want) darrenEyes(true); }).catch(() => { EYES.tex[key] = null; }); }
        const tx = EYES.tex[key];
        for (const q of skins) for (const m of [].concat(q.material)) { if (!m) continue;
          if (!EYES.orig.has(m)) EYES.orig.set(m, m.map);
          const want = on && tx && tx !== 'loading' ? tx : EYES.orig.get(m);
          if (want && m.map !== want) { m.map = want; m.needsUpdate = true; } }
      }
    }

    /* ================================================================ THE OPENING, "AFTER CLOSING" (the plan's 5, beat 1;
       its clock OP52 is z_tail.js's). Black, his voice ("This was my third year under Grandmaster Pho."); then from across the
       road the café's last lights, the CLOSED sign on the door's glass still swinging where Darren has just turned it, Darren
       behind it; the door close: he turns and goes back in (his walk, Meshy's own); INSIDE, his eyes from his chair across
       the table: Darren on the bench, his three lines (his seated talk, Meshy's own, in its quieter stretch), a slow push in;
       the cup on its saucer rattling (his arm out of the picture: R17, no hand drawn); back on Darren: the take of the
       taking-over (stills, shakes, his head tipping back), his eyes rolling up to the whites as it does, the lens closing on
       his face; then his own eyes (play's place and look), his line, the black. Every frame a function of the clock (v6.4) */
    const OPW = { from: [1.15, 2.35], door: [1.6, 2.45], walk: [[1.6, 2.45], [1.95, 1.1], [2.05, -0.45]] };
    const opOrig = { cup: null, sign: null };
    function opRattle(t, on) {
      const c = things.cupDarren; if (!c) return;
      if (!opOrig.cup) opOrig.cup = { x: c.position.x, y: c.position.y, z: c.position.z, ry: c.rotation.y };
      const O = opOrig.cup;
      if (!on) { c.position.set(O.x, O.y, O.z); c.rotation.y = O.ry; return; }
      /* (a hand's tremor through the cup: a few millimetres, several frequencies, the saucer's chatter; a function of t) */
      const a = 0.0016 * on;
      c.position.set(O.x + a * (Math.sin(t * 71.0) + 0.6 * Math.sin(t * 43.7)), O.y + 0.0006 * on * Math.abs(Math.sin(t * 59.3)), O.z + a * (Math.sin(t * 63.1 + 1.3) + 0.5 * Math.sin(t * 37.9)));
      c.rotation.y = O.ry + 0.02 * on * Math.sin(t * 29.7);
    }
    function opSign(t, swing) {
      const g = things.sign; if (!g) return;
      if (!opOrig.sign) opOrig.sign = { rz: g.rotation.z };
      g.rotation.z = opOrig.sign.rz + (swing > 0 ? 0.16 * Math.exp(-swing / 1.6) * Math.sin(swing * 5.2) : 0);
    }
    /* Darren, by the film's clock: at the door, walking in, seated (rest and talk), taken over */
    function opDarren(t) {
      const P = cast.darren; if (!P || !P.ready) return;
      const T = OP52;
      if (t < T.door + 0.35) {                                   // behind the door's glass, the sign just turned, looking out
        put(P, OPW.door[0], OPW.door[1], 0, 0); f1Show(P, true); pose(P, 'Idle', t, true); return; }
      if (t < T.in - 0.25) {                                     // he turns and goes back in toward the bench
        const u = c01((t - T.door - 0.35) / Math.max(0.5, T.in - 0.25 - T.door - 0.35));
        const W = OPW.walk, seg = u < 0.5 ? 0 : 1, v = seg ? (u - 0.5) * 2 : u * 2;
        const x = lp(W[seg][0], W[seg + 1][0], v), z = lp(W[seg][1], W[seg + 1][1], v);
        const ry = Math.atan2(W[seg + 1][0] - W[seg][0], W[seg + 1][1] - W[seg][1]);
        const turn = c01((t - T.door - 0.35) / 0.5), ry0 = 0;
        put(P, x, z, ry0 + angTo(ry0, ry) * smo(turn), 0); f1Show(P, true);
        pose(P, 'Walking', (t - T.door) * 1.0, true); return; }
      /* seated on the bench across the table from him */
      put(P, DARREN_SIT.x, DARREN_SIT.z, DARREN_SIT.ry, 0); f1Show(P, true);
      if (t < T.turn) {
        const spk = [['dr52o1', T.dr52o1], ['dr52o2', T.dr52o2], ['dr52o3', T.dr52o3]].find(([k, s0]) => t >= s0 - 0.2 && t < s0 + SECS[k] + 0.3);
        if (spk) pose(P, 'Sitting_Answering_Questions', DTALK.from + ((t - spk[1] + 0.2) % DTALK.len), false);
        else pose(P, DARREN_REST, t, true);
        darrenEyes(false); return; }
      /* THE TAKING-OVER: Meshy's own take from its start; his eyes roll up as his head tips back */
      pose(P, 'Taken', t - T.turn, false);
      darrenEyes(t - T.turn > TAKEN_EYES);
    }
    /* (Darren's seated talk is played in its quieter stretch: its head turns to 53 degrees at its widest, past what Chad has
       called too much (56, e4c3); DTALK the window measured on his body, TODO: people/bodyfk.mjs) */
    const DTALK = { from: 0.4, len: 3.2 };
    const TAKEN_EYES = 2.2;
    const picOpen = {
      begin(api, s) { F1.s = s; F1.film = 'open'; F1.lit = ''; if (WORLD.frontDoor) WORLD.frontDoor(0); if (WORLD.tableAt) WORLD.tableAt(0); if (WORLD.clock) WORLD.clock('10:12'); },
      frame(t) {
        const T = OP52;
        f1Look(t < T.in ? 'STREET' : 'CAFE');
        opSign(t, t >= 0 ? t + 1.2 : 0);
        opRattle(t, t >= T.cup && t < T.turn + 1.2 ? smo(c01((t - T.cup) / 0.3)) * (1 - smo(c01((t - T.turn - 0.6) / 0.6))) : 0);
        opDarren(t);
        f1Show(cast.pho, false);
        f1Track(t, OP_KEYS());
        f1Levels();
      },
      end() { F1.film = ''; opRattle(0, 0); opSign(0, 0); darrenEyes(false); }
    };
    /* the opening's camera (a function, so the keys read OP52 and the people where the film has put them) */
    let opKeysMemo = null;
    function OP_KEYS() {
      if (opKeysMemo) return opKeysMemo;
      const T = OP52, sitHead = [DARREN_SIT.x, 1.22, DARREN_SIT.z], chair = [HIS_CHAIR.x - 0.05, 1.18, HIS_CHAIR.z + 0.02];
      opKeysMemo = [
        /* across the road, the café's front, a slow drift in (black until T.up) */
        { t: 0, name: 'road', eye: [0.25, GY_ROAD + 1.6, 9.4], at: [1.25, 1.35, 3.0], fp: 58, fd: 46, cut: true },
        { t: T.door, name: 'road2', eye: [0.55, GY_ROAD + 1.6, 8.0], at: [1.4, 1.35, 3.0], fp: 54, fd: 43 },
        /* the door: the sign on its glass, Darren behind it turning away */
        { t: T.door, name: 'door', eye: [1.45, GY_WAY + 1.55, 5.6], at: [1.6, 1.4, 3.0], fp: 52, fd: 40, cut: true },
        { t: T.in, name: 'door2', eye: [1.5, GY_WAY + 1.52, 4.7], at: [1.7, 1.3, 2.0], fp: 50, fd: 38 },
        /* inside: his eyes from his chair, Darren across the table on the bench */
        { t: T.in, name: 'table', eye: chair, at: [DARREN_SIT.x, 1.0, DARREN_SIT.z], fp: 54, fd: 44, cut: true },
        { t: T.dr52o3, name: 'table2', eye: chair, at: [DARREN_SIT.x, 1.05, DARREN_SIT.z], fp: 50, fd: 40 },
        { t: T.reach, name: 'face', eye: [chair[0] + 0.1, 1.2, chair[2]], at: sitHead, fp: 38, fd: 30 },
        /* the cup on its saucer */
        { t: T.cup, name: 'cup', eye: FILMPLACE.cups.eye, at: FILMPLACE.cups.at, fp: 40, fd: 32, cut: true },
        { t: T.turn, name: 'cup2', eye: [1.1, 1.02, -1.25], at: FILMPLACE.cups.at, fp: 36, fd: 29 },
        /* back on him: the taking-over, the lens closing on his face */
        { t: T.turn, name: 'taken', eye: [chair[0] + 0.05, 1.2, chair[2]], at: [DARREN_SIT.x, 1.12, DARREN_SIT.z], fp: 46, fd: 36, cut: true },
        { t: T.eyes, name: 'taken2', eye: [chair[0] + 0.2, 1.22, chair[2]], at: [DARREN_SIT.x - 0.05, 1.3, DARREN_SIT.z], fp: 30, fd: 24 },
        /* his own eyes: where play begins (b_world's spawn), looking at Darren on the bench */
        { t: T.eyes, name: 'his', eye: [WORLD_AT.stand.x, EYE, WORLD_AT.stand.z], yaw: WORLD_AT.stand.ry, pitch: -0.12, fp: PLAYFOV1, fd: PLAYFOV1, cut: true },
        { t: T.end, name: 'his2', eye: [WORLD_AT.stand.x, EYE, WORLD_AT.stand.z], yaw: WORLD_AT.stand.ry, pitch: -0.12, fp: PLAYFOV1, fd: PLAYFOV1 }
      ];
      return opKeysMemo;
    }
    /* THE CALL (beat 4): his eye on the floor by the counter, Darren on the bench; the phone's eye on Grandmaster Pho */
    /* (its marks are its clock's, z_tail.js CL52: the cut to Thailand as Grandmaster Pho answers) */
    const picCall = stubFilm('call', [key0(0, 'floor', FP.floor), key0(CL52.thai, 'thailand', FP.phone, { fp: 46, fd: 40 })], [[0, 'CAFE'], [CL52.thai, 'THAI']],
      () => { f1Show(cast.darren, false); });
    /* THE TEACHING (beat 5): Grandmaster Pho on the call */
    const picTeach = stubFilm('teach', [key0(0, 'thailand', FP.phone, { fp: 46, fd: 40 })], [[0, 'THAI']], () => { f1Show(cast.darren, false); });
    /* THE ENDINGS' PICTURES (the plan's 8): A at the window toward first light, B on the two phones, C the back lane under
       one lamp, D the bus stop then back through the glass */
    const ENDPLACE = { A: [[0, FP.inside, 'CAFE'], [0.6, FP.window, 'FIRST']], B: [[0, FP.inside, 'CAFE']], C: [[0, FP.lane, 'LANE']],
                       D: [[0, FP.bus, 'STREET'], [0.75, FP.glass, 'STREET']] };
    function picEnd(k, len) {
      const E = ENDPLACE[k];
      return stubFilm('end' + k, E.map(([u, P], i) => key0(u * len, k + i, P)), E.map(([u, , lk]) => [u * len, lk]), () => { f1Show(cast.darren, false); });
    }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, call: picCall, teach: picTeach },
      end: picEnd,
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels, head: f1Head, show: f1Show, bone: f1Bone, run: f1Run, env: f1Env, tilt: f1Tilt, floatAt: FLOAT52 },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit })
    };
