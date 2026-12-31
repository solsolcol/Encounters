    /* ================================================================ THE FILMS' PICTURES (masters/v30.0/parts/c_yfilm.js:
       FILMS', M7; begun by WORDS as the skeleton's held shots, directed since build 3). Each frame of each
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

    /* ---------------------------------------------------------------- THE FILMS (begun as the skeleton's held shots at the
       film's places; each now the film the plan's 5, 8 and 10 describe, directed shot by shot: build 3 on). A film here is { begin(api, s), frame(t), end() }; its clock is z_tail.js's or y_endings.js's */
    /* (R49: THE PEOPLE OUTSIDE by each film's own clock (b_world.js extrasAt): each film its own start on their clock, so a seek,
       a skip and a slow phone land on one picture, and its walkers are where its shots look) */
    /* (open 24.8: Jun, coming along the five-foot way, crosses before the café's door as the opening's first picture comes up
       (in a phone's narrow frame from 4.9 to 6.5 s; at 26.5 he had passed it before the picture was up, measured; R52: his way
       now starts 2 m further down block B, so he reaches the door at the same moment) and is gone left of the door's frame by
       the door's shot (8.6 s), never through its talk; endA 1: at first light two walk to the station's first train (their own
       dawn roles); endD 47: Jun already down the row at the coffee shop as the door opens and he steps out (at 300 Jun was at
       the door the moment it swung out: worked through his clock), gone before the glass shot; R52: Mr Koh on Sims Avenue's
       pavement ahead of the bus stop's look back toward the junction; Ravi waiting behind its eye) */
    const XFILM = { stub: 0, open: 24.8, turn: 40, call: 80, teach: 140, endA: 1, endB: 240, endC: 260, endD: 47 };
    function xtraFilm(name, t) { if (WORLD.extrasAt) WORLD.extrasAt((XFILM[name] || 0) + t); }
    const FP = FILMPLACE;
    const key0 = (t, name, P, o = {}) => Object.assign({ t, name, eye: P.eye, at: P.at, fp: 60, fd: 50, cut: true }, o);
    function stubFilm(name, keys, looks, onFrame) {
      return {
        begin(api, s) { F1.s = s; F1.film = name; F1.lit = ''; },
        frame(t) {
          xtraFilm('stub', t);
          let lk = looks[0][1]; for (const [t0, n] of looks) if (t >= t0) lk = n;
          f1Look(lk);
          if (onFrame) onFrame(t);
          f1Track(t, keys);
          f1Levels();
        },
        end() { F1.film = ''; }
      };
    }
    /* ================================================================ THE OPENING, "AFTER CLOSING" (the plan's 5, beat 1;
       its clock OP52 is z_tail.js's). BUILD 13 (R43) ends it at the door, Darren holding it open and his friend following him
       in; the café is closed up in play; the table, the talk, the cup and the taking-over are the film of THE TURN below (its
       clock TN52). As it was before build 13: black, his voice ("This was my third year under Grandmaster Pho."); then from across the
       road the café's last lights, the CLOSED sign on the door's glass still swinging where Darren has just turned it, Darren
       behind it; the door close: he turns and goes back in (his walk, Meshy's own); INSIDE, his eyes from his chair across
       the table: Darren on the bench, his three lines (his seated talk, Meshy's own, in its quieter stretch), a slow push in;
       the cup on its saucer rattling (his arm out of the picture: R17, no hand drawn); back on Darren: the take of the
       taking-over (stills, shakes, his head tipping back), his eyes rolling up to the whites as it does, the lens closing on
       his face; then his own eyes (play's place and look), his line, the black. Every frame a function of the clock (v6.4) */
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
    /* Darren, by the film's clock (build 13: the opening ends at the door, R43): in his door, which he holds open for his
       friend, his Idle; then going in ahead of him, past the tables and round the end of his counter (his rig's own walk, eased
       out of his Idle over 0.4 s as he turns: R28's checks), the eyes following him in through the door */
    /* (photographed: his hand brushed the middle table's chair as he passed it at x 0.6; his way now keeps 0.3 m and more off it) */
    /* (R63, 7 Dec 2026: "when darren says help me close and walks back into the cafe, he clips through a chair": his way to the
       counter ran straight through his friend's chair at the table (HIS_CHAIR, 0.88, -1.45: the path at x 0.73 there), reached
       as the picture faded. The lane between that chair and t6's (0.38 m) is narrower than a man; he goes in by the left aisle
       instead: past t3 (0.38 m off its corner), across in front of t6 (0.34 m off its corner), down between t4, t5 and t6 (0.6
       to 0.7 m clear each side), round the counter's open end to behind it, as before. Each clearance measured to the things'
       own boxes, his body 0.25 m round his middle) */
    const OPWALK = [[1.55, 2.75], [0.95, 1.55], [0.1, 0.9], [-0.75, 0.3], [-0.85, -0.6], [-0.8, -2.9], [0.35, -3.9], [0.3, -5.25], [-1.0, -5.3]];
    function walkAt(path, d) {
      let acc = 0;
      for (let i = 0; i < path.length - 1; i++) { const A = path[i], B = path[i + 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
        if (d <= acc + L || i === path.length - 2) { const u = c01((d - acc) / Math.max(1e-6, L)); return { x: lp(A[0], B[0], u), z: lp(A[1], B[1], u), ry: Math.atan2(B[0] - A[0], B[1] - A[1]) }; }
        acc += L; }
      return { x: path[0][0], z: path[0][1], ry: 0 };
    }
    /* ROUND A CORNER AS A MAN GOES ROUND IT (v35.0, docs/V35.0-MOTION-FIRST.md). His way in is straight lines, and at each corner his whole body was turned to the next one in one picture (48 degrees by t3: 1,450 a second, his hands thrown 30 cm). His middle is now the mean of the way over
       16 cm either side of him (a corner is cut by 3 cm at the most: the clearances measured above stand), and he turns into the next stretch over 45 cm of the way, as eyes and shoulders go before the feet */
    function walkRound(path, d) {
      const r = Math.min(0.16, d), R = 0.45, h = d + 0.12, S = (s) => { const q = Math.max(-R, Math.min(R, s)); return q - q * q * q / (3 * R * R); };      // (both read off the way exactly, stretch by stretch: a mean of so many points went round in little steps)
      let a = 0, x = 0, z = 0, sx = 0, sz = 0;
      for (let i = 0; i < path.length - 1; i++) { const A = path[i], B = path[i + 1], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1e-6, dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L, last = i === path.length - 2;
        const p = Math.max(a, d - r), q = last ? d + r : Math.min(a + L, d + r); if (q > p) { const m = Math.min(L, (p + q) / 2 - a); x += (A[0] + dx * m) * (q - p); z += (A[1] + dz * m) * (q - p); }
        const k = S(last ? R : a + L - h) - S(i ? a - h : -R); if (k > 0) { sx += dx * k; sz += dz * k; }
        a += L; }
      const at = r > 1e-4 ? null : walkAt(path, d); return { x: at ? at.x : x / (2 * r), z: at ? at.z : z / (2 * r), ry: Math.atan2(sx, sz) };
    }
    function opDarren(t) {
      const P = cast.darren; if (!P || !P.ready) return;
      const T = OP52, D = OPWALK[0];
      if (t < T.walk) { put(P, D[0], D[1], 0, 0); f1Show(P, true); lieTilt(P, false); darrenEyes(false); pose(P, 'Idle', t, true); return; }
      /* (R48's debug: the walk eased in over half a second, as a man sets off; begun at full pace in one frame, his hips went
         from standing to 1.15 m a second between two rows of the film's measure, a slide before his legs took it up. The take's
         clock follows the ground covered, so his feet keep their hold as he gathers pace: v7.1) */
      const w = t - T.walk, wu = Math.max(0, w - 0.3), RAMP = 0.5, wd = wu < RAMP ? wu * wu / (2 * RAMP) : wu - RAMP / 2;
      const at = walkRound(OPWALK, wd * 1.15), turn = smo(c01(w / 1.05));       // (v35.0: round the corners; and he turns about in a second, not in 0.6)
      put(P, at.x, at.z, angTo(0, at.ry) * turn, 0); f1Show(P, true); lieTilt(P, false); darrenEyes(false);
      const kIdle = 1 - smo(c01(w / 0.4)), dI = P.acts.Idle ? P.acts.Idle.getClip().duration : 1;
      pose(P, 'Walking', w < 0.3 ? w : 0.3 + wd, true, 'Idle', kIdle, ((t % dI) + dI) % dI);
    }
    const TAKEN_EYES = 2.2;
    const picOpen = {
      begin(api, s) { F1.s = s; F1.film = 'open'; F1.lit = ''; F1.api = api; noHands(); if (WORLD.frontDoor) WORLD.frontDoor(0); if (WORLD.tableAt) WORLD.tableAt(0); if (WORLD.clock) WORLD.clock('10:12');
        /* (the café as closing up finds it: the two chairs still down, his two coffees on the counter, Darren made them) */
        if (WORLD.chairUp) { WORLD.chairUp('t6chair', 0); WORLD.chairUp('windowChair', 0); } if (WORLD.cupsAt) WORLD.cupsAt('counter'); },
      frame(t) {
        xtraFilm('open', t);
        /* (build 4: his first-person hand was drawn all through the opening, from the street shot on; R17: none in a film) */
        noHands();
        const T = OP52;
        f1Look(t < T.in ? 'STREET' : 'CAFE');
        opSign(t, t >= 0 ? t + 1.2 : 0);
        /* (the door: opened by Darren as the shot comes to it, held open while they talk, swung to behind them as they go in) */
        if (WORLD.frontDoor) WORLD.frontDoor(t < T.door ? 0 : t < T.in ? smo(c01((t - T.door - 0.1) / 0.6)) : 0);
        opDarren(t);
        f1Show(cast.pho, false);
        f1Track(t, OP_KEYS());
        f1Levels();
      },
      end() { F1.film = ''; opSign(0, 0); darrenEyes(false); if (WORLD.frontDoor) WORLD.frontDoor(0);
        /* (and given back for play, which always shows them: the engine does so after a film from play, not after the opening) */
        const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = true; }
    };
    /* the opening's camera (a function, so the keys read OP52 and the people where the film has put them) */
    let opKeysMemo = null;
    function OP_KEYS() {
      if (opKeysMemo) return opKeysMemo;
      const T = OP52, DH = [OPWALK[0][0], 1.58, OPWALK[0][1]], D0 = WORLD_AT.door;
      opKeysMemo = [
        /* across the road, the café's front, a slow drift in (black until T.up) */
        { t: 0, name: 'road', eye: [0.25, GY_ROAD + 1.6, 9.4], at: [1.25, 1.35, 3.0], fp: 58, fd: 46, cut: true },
        { t: T.door, name: 'road2', eye: [0.55, GY_ROAD + 1.6, 8.0], at: [1.4, 1.35, 3.0], fp: 54, fd: 43 },
        /* at the door on the five-foot way: Darren in it, holding it open; his three lines, his friend's one */
        { t: T.door, name: 'door', eye: [1.42, GY_WAY + 1.6, 5.0], at: [DH[0], DH[1] - 0.12, DH[2]], fp: 50, fd: 40, cut: true },
        { t: T.walk, name: 'door2', eye: [1.45, GY_WAY + 1.6, 4.45], at: [DH[0], DH[1] - 0.06, DH[2]], fp: 46, fd: 37 },
        /* he turns and goes in */
        { t: T.walk + 1.4, name: 'door3', eye: [1.48, GY_WAY + 1.6, 4.1], at: [1.2, 1.4, 1.4], fp: 48, fd: 38 },
        /* inside the door, his own eyes as play will have them: Darren going on ahead toward his counter */
        /* (R63: his eyes follow Darren as he goes, now by the left aisle round the tables: from the door his friend is 0.6 to 0.9
           rad left of play's look until he is past t6, out of a phone's frame (half 0.33) the whole shot. The look starts 0.45 to
           the left and comes back 0.2 as he turns down the aisle toward his counter, holding him within 0.2 of the middle; play
           begins after the card at its own look) */
        { t: T.in, name: 'in', eye: [D0.x, EYE, D0.z], yaw: D0.ry + 0.45, pitch: -0.08, fp: PLAYFOV1, fd: PLAYFOV1, cut: true },
        { t: T.end, name: 'in2', eye: [D0.x, EYE, D0.z], yaw: D0.ry + 0.25, pitch: -0.08, fp: PLAYFOV1, fd: PLAYFOV1 }
      ];
      return opKeysMemo;
    }
    /* ================================================================ THE TURN (build 13, R43 and R44; its clock TN52 is z_tail.js's):
       from play, the coffees set down, in the black after "Thanks. Sit, sit.". INSIDE, his eyes from his chair across the
       table: Darren on the bench, his question (his seated talk, Meshy's own), the second voice faint under his; his friend's
       question, "Few months. Since..." and he stops; a slow push in; the cup on its saucer rattling (his arm out of the
       picture: R17, no hand drawn); back on Darren: Meshy's Taken2 (his arms dropping limp beside the bench, rigid, shaking:
       R30, nothing through his legs), his eyes rolling up to the whites as it does, the lens closing on his face; IT speaks
       through him (its words where captions go); "Darren? Darren!"; his own eyes (play's place and look), his line, the black.
       Every frame a function of the clock (v6.4) */
    function opDarrenTurn(t) {
      const P = cast.darren; if (!P || !P.ready) return;
      const T = TN52;
      if (t < T.turn) { darrenSits(t, [[T.dr52o3, SECS.dr52o3], [T.dr52o8, SECS.dr52o8]]); return; }
      /* THE TAKING-OVER: Meshy's own take from its start, until the stretch play holds (TAKEN2_WIN), then there and back in it;
         a fine tremble laid on his place (millimetres, a function of the clock), his eyes rolling up as his head goes back; he
         slides forward on the seat as his arms drop (TAKEN2_DX, eased over the drop: where play holds him, his hands clear of
         the bench) */
      const tk = t - T.turn, k2 = P.acts.Taken2 ? 'Taken2' : 'Taken', W = k2 === 'Taken2' ? TAKEN2_WIN : TAKEN_WIN;
      put(P, DARREN_SIT.x + (k2 === 'Taken2' ? TAKEN2_DX * smo(c01(tk / 2.6)) : 0), DARREN_SIT.z, DARREN_SIT.ry, 0); f1Show(P, true); lieTilt(P, false);
      pose(P, k2, tk < W[0] ? tk : winT(W, tk - W[0]), false);
      /* (R48's debug, R34: a shiver the eye can see, as play's) */
      const a = 0.0045 * smo(c01(tk / 0.8));
      P.group.position.x += a * (Math.sin(t * 83) + 0.6 * Math.sin(t * 131 + 1.3)); P.group.position.z += a * Math.sin(t * 97 + 0.7);
      /* (v34.0: his eyes GO up, under lids coming down; the whites are laid behind his shut lids, and his lids open on them, half way and trembling: c_zface.js) */
      darrenEyes(tk > TAKEN_EYES); faceTaken(smo(c01((tk - TAKEN_EYES + 1.1) / 1.0)), tk < TAKEN_EYES + 1 ? lidsShut(tk, TAKEN_EYES - 0.06, TAKEN_EYES + 0.12, 0.16, 0.55) : 0);
    }
    const picTurn = {
      begin(api, s) { F1.s = s; F1.film = 'turn'; F1.lit = ''; F1.api = api; noHands(); if (WORLD.frontDoor) WORLD.frontDoor(0); if (WORLD.tableAt) WORLD.tableAt(0); if (WORLD.clock) WORLD.clock('10:13');
        if (WORLD.chairUp) { WORLD.chairUp('t6chair', 1); WORLD.chairUp('windowChair', 1); } if (WORLD.cupsAt) WORLD.cupsAt('table'); opOrig.cup = null; auraOf(1, 0); },
      frame(t) {
        xtraFilm('turn', t);
        noHands();
        const T = TN52;
        f1Look('CAFE');
        opRattle(t, t >= T.cup && t < T.turn + 1.2 ? smo(c01((t - T.cup) / 0.3)) * (1 - smo(c01((t - T.turn - 0.6) / 0.6))) : 0);
        opDarrenTurn(t);
        f1Show(cast.pho, false);
        f1Track(t, TURN_KEYS());
        f1Levels();
      },
      end() { F1.film = ''; opRattle(0, 0); }
    };
    let turnKeysMemo = null;
    function TURN_KEYS() {
      if (turnKeysMemo) return turnKeysMemo;
      const T = TN52, sitHead = [DARREN_SIT.x, 1.22, DARREN_SIT.z - 0.025], chair = [HIS_CHAIR.x - 0.05, 1.18, HIS_CHAIR.z + 0.02];
      turnKeysMemo = [
        /* his eyes from his chair, Darren across the table on the bench */
        { t: 0, name: 'table', eye: chair, at: [DARREN_SIT.x, 1.0, DARREN_SIT.z], fp: 54, fd: 44, cut: true },
        { t: T.dr52o3, name: 'table2', eye: chair, at: [DARREN_SIT.x, 1.10, DARREN_SIT.z], fp: 50, fd: 40 },   // (R28's checks: his crown clear of a desktop's top bar)
        { t: T.zv52o7, name: 'table3', eye: chair, at: [DARREN_SIT.x, 1.10, DARREN_SIT.z], fp: 50, fd: 40 },
        { t: T.reach, name: 'face', eye: [chair[0] + 0.1, 1.2, chair[2]], at: sitHead, fp: 48, fd: 33 },     // (R28's checks: a phone's lens that holds his whole head through his talk: HOLDHEAD)
        /* the cup on its saucer */
        { t: T.cup, name: 'cup', eye: FILMPLACE.cups.eye, at: FILMPLACE.cups.at, fp: 40, fd: 32, cut: true },
        { t: T.turn, name: 'cup2', eye: [TABLE.x - 0.52, 1.02, TABLE.z + 0.34], at: FILMPLACE.cups.at, fp: 36, fd: 29 },
        /* back on him: the taking-over, the lens closing on his face; it speaks through him */
        { t: T.turn, name: 'taken', eye: [chair[0] + 0.05, 1.2, chair[2]], at: [DARREN_SIT.x, 1.12, DARREN_SIT.z], fp: 46, fd: 36, cut: true },
        { t: T.phi, name: 'taken2', eye: [chair[0] + 0.2, 1.22, chair[2]], at: [DARREN_SIT.x - 0.05, 1.28, DARREN_SIT.z], fp: 34, fd: 27 },
        { t: T.eyes, name: 'taken3', eye: [chair[0] + 0.22, 1.22, chair[2]], at: [DARREN_SIT.x - 0.05, 1.3, DARREN_SIT.z], fp: 30, fd: 24 },
        /* his own eyes: where KEEP HIM SAFE begins (STATION.safe), looking at Darren on the bench */
        { t: T.eyes, name: 'his', eye: [WORLD_AT.stand.x, EYE, WORLD_AT.stand.z], yaw: WORLD_AT.stand.ry, pitch: -0.12, fp: PLAYFOV1, fd: PLAYFOV1, cut: true },
        { t: T.end, name: 'his2', eye: [WORLD_AT.stand.x, EYE, WORLD_AT.stand.z], yaw: WORLD_AT.stand.ry, pitch: -0.12, fp: PLAYFOV1, fd: PLAYFOV1 }
      ];
      return turnKeysMemo;
    }
    /* ================================================================ A PERSON TALKING OVER HIS LINES IN A FILM (episode 5 chapter
       1's f1Speak and its rest's clock, copied: c_yfilm.js of masters/v29.0): `lines` [[t0, secs, take, weight], ...] each from
       the line's own start, eased in over 0.35 s and out over the half second after it; `rest` [take, from, rate, loop, win] */
    function restTime2(rest, t) {
      const W = rest[4];
      if (W) return W[0] + W[1] * (0.5 - 0.5 * Math.cos(2 * Math.PI * t / W[2]));
      return (rest[1] != null ? rest[1] : 0) + (rest[2] ? t * rest[2] : 0);
    }
    function f2Speak(P, t, rest, lines) {
      if (!P || !P.ready) return;
      const rT = restTime2(rest, t), S = [];
      for (const [t0, secs, take0, wmax] of lines.slice().sort((a, b) => a[0] - b[0])) { const tk = take0 || P.talkTake; if (!tk || !P.acts[tk]) continue;
        const last = S[S.length - 1];
        if (last && t0 - last.t1 < 1.0) { last.t1 = Math.max(last.t1, t0 + secs); if (last.seg[last.seg.length - 1].tk !== tk) last.seg.push({ tk, t0 }); }
        else S.push({ t0, t1: t0 + secs, seg: [{ tk, t0 }], wmax: wmax || 1 }); }
      const sg = S.find(q => t >= q.t0 && t < q.t1 + 0.45);
      if (!sg || !P.acts[rest[0]]) { if (P.acts[rest[0]]) pose(P, rest[0], rT, !!rest[3]); return; }
      const W = (sg.wmax || 1) * smo(c01((t - sg.t0) / 0.35)) * (1 - smo(c01((t - sg.t1 + 0.1) / 0.5)));
      let i = 0; while (i < sg.seg.length - 1 && t >= sg.seg[i + 1].t0) i++;
      const A = sg.seg[i], d = P.acts[A.tk].getClip().duration, tt = (((t - sg.t0) % d) + d) % d;
      if (A.tk === rest[0]) { pose(P, rest[0], rT, !!rest[3]); return; }
      pose(P, A.tk, tt, true, rest[0], 1 - W, rT);
    }
    const PHO_REST = ['Sit_to_Stand_Transition_M', 0.02, 0, false, [0.02, 0.3, PHO_BREATH]];

    /* ================================================================ HIS PHONE IN A FILM (R17: no hand of his is drawn; it floats
       where a hand would hold it, in front of the film's own lens). Made in code (CLAUDE.md v29.0, R13: a thing simple enough):
       a black glass slab with rounded corners and a satin edge, its camera on the back, its screen lit (drawn on a canvas:
       words drawn into the world are art: v14.5). phone2At(dx, dy, dz, away, tilt): its place in the lens's frame (x right, y
       up, -z ahead), turned to face him or away from him (away: its back to the lens, its screen to what it is held to) */
    /* (two of them: his, and Darren's on the table in ending B: each its own body, canvas and glow) */
    const PHONES = {};
    function phoneObj(who = 'his') {
      if (PHONES[who]) return PHONES[who];
      const o = { g: null, cv: null, ctx2: null, tx: null, key: '', aura: null };
      const g = new THREE.Group(); g.name = who === 'his' ? 'his phone (the films)' : "Darren's phone";
      const W = 0.0715, H = 0.152, R = 0.0095, sh = new THREE.Shape();
      sh.moveTo(-W / 2 + R, -H / 2); sh.lineTo(W / 2 - R, -H / 2); sh.quadraticCurveTo(W / 2, -H / 2, W / 2, -H / 2 + R); sh.lineTo(W / 2, H / 2 - R);
      sh.quadraticCurveTo(W / 2, H / 2, W / 2 - R, H / 2); sh.lineTo(-W / 2 + R, H / 2); sh.quadraticCurveTo(-W / 2, H / 2, -W / 2, H / 2 - R);
      sh.lineTo(-W / 2, -H / 2 + R); sh.quadraticCurveTo(-W / 2, -H / 2, -W / 2 + R, -H / 2);
      const bg = new THREE.ExtrudeGeometry(sh, { depth: 0.0058, bevelEnabled: true, bevelThickness: 0.0011, bevelSize: 0.0011, bevelSegments: 3, curveSegments: 8 });
      bg.translate(0, 0, -0.0029); owned.push(bg);
      const body = new THREE.Mesh(bg, M({ color: who === 'his' ? 0x15171b : 0x2a2f3a, metalness: 0.55, roughness: 0.32 })); g.add(body);
      /* the camera on its back: a raised square with two dark lenses */
      const cb = new THREE.BoxGeometry(0.024, 0.024, 0.0016); owned.push(cb);
      const bump = new THREE.Mesh(cb, M({ color: 0x1d2026, metalness: 0.6, roughness: 0.3 })); bump.position.set(-0.0185, 0.054, -0.0045); g.add(bump);
      const lg = new THREE.CircleGeometry(0.0045, 20); owned.push(lg);
      for (const [x, y] of [[-0.0235, 0.0585], [-0.0235, 0.0495]]) { const l = new THREE.Mesh(lg, M({ color: 0x050608, metalness: 0.2, roughness: 0.05 })); l.position.set(x, y, -0.00535); l.rotation.y = Math.PI; g.add(l); }
      /* its screen */
      o.cv = document.createElement('canvas'); o.cv.width = 288; o.cv.height = 612; o.ctx2 = o.cv.getContext('2d');
      o.tx = new THREE.CanvasTexture(o.cv); o.tx.colorSpace = THREE.SRGBColorSpace; madeTex.push(o.tx);
      const sm = new THREE.MeshBasicMaterial({ map: o.tx, toneMapped: false }); mats.push(sm);
      const sg = new THREE.PlaneGeometry(W - 0.004, H - 0.004); owned.push(sg);
      const scr = new THREE.Mesh(sg, sm); scr.position.z = 0.0043; g.add(scr);   // (in front of the body's bevel, 0.0040)
      o.scr = scr; o.sm = sm;
      /* (R21: his phone's screen on the video call: Grandmaster Pho live, drawn by phvDraw into the call's own picture the
         frame this screen is drawn showing it, the call's words laid over it from a canvas of their own) */
      if (who === 'his') {
        phvInit();
        o.cv2 = document.createElement('canvas'); o.cv2.width = 288; o.cv2.height = 612; o.ctx3 = o.cv2.getContext('2d'); o.key2 = '';
        o.tx2 = new THREE.CanvasTexture(o.cv2); o.tx2.colorSpace = THREE.SRGBColorSpace; madeTex.push(o.tx2);
        o.vm = phvMaterial(o.tx2); mats.push(o.vm);
        scr.onBeforeRender = (r, sc, cam) => { if (scr.material === o.vm && PHV.want) { PHV.want = false; phvDraw(r, PHV.rt, cam, false); } };
      }
      g.visible = false; world.add(g); o.g = g;
      if (who === 'his' && ctx.spiritAura) { o.aura = ctx.spiritAura(body, { color: PHO_GOLD, fill: 0.5, rim: 1.6, power: 1.6, flicker: 0.1, xray: 0.6 }); if (o.aura) o.aura.set('uAlpha', 0); }
      PHONES[who] = o; return o;
    }
    const PH2 = { get g() { return phoneObj('his').g; }, get aura() { return phoneObj('his').aura; } };
    function phone2() { return phoneObj('his').g; }
    /* the screen, drawn again only when what it shows changes (state, the words, the pulse's step) */
    function phone2Screen(state, o = {}, who = 'his') {
      const P = phoneObj(who);
      /* (R21: the video call: the picture of Grandmaster Pho, asked for this frame, his name and the minutes over it) */
      const vid = state === 'video' && !!P.vm;
      /* (31 Dec 2026, Chad's R385: "Theres also a part where it is all black and he is totally missing in the video call": whenever his teacher's name stands on this phone, his teacher is on it: while it rings, his picture in the circle and the same behind it, soft and dim, as a phone shows whoever calls; and as the call ends, its last
         picture. ONE picture of him, drawn as it begins to ring, and kept) */
      const his = !vid && !!P.vm && /Grandmaster Pho/.test(o.name || 'Grandmaster Pho') && (state === 'calling' || state === 'incoming' || state === 'ended');
      if (P.scr) P.scr.material = vid || his ? P.vm : P.sm;
      if (vid) { PHV.want = true; PHV.kept = false; P.vm.uniforms.uStill.value = 0; phvWords(P, o, 'video'); return; }
      if (his) { if (state !== 'ended' && !PHV.kept) PHV.want = PHV.kept = true; P.vm.uniforms.uStill.value = state === 'ended' ? 2 : 1; phvWords(P, o, state); return; }
      const key = state + '|' + (o.name || '') + '|' + (o.sub || '') + '|' + (o.text || '') + '|' + (o.step || 0) + '|' + (o.clock || '');
      if (key === P.key) return; P.key = key;
      const x = P.ctx2, w = P.cv.width, h = P.cv.height;
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#16202c'); gr.addColorStop(1, '#06090e'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      x.textAlign = 'center'; x.fillStyle = '#9fb0c6'; x.font = '500 20px sans-serif'; x.fillText(o.clock || '10:57', w / 2, 34);
      if (state === 'dark') { x.fillStyle = '#020305'; x.fillRect(0, 0, w, h); }
      else if (state === 'calling' || state === 'incoming') {
        const pulse = (o.step || 0) / 8;
        x.strokeStyle = 'rgba(120,200,140,' + (0.55 - 0.5 * pulse).toFixed(3) + ')'; x.lineWidth = 6; x.beginPath(); x.arc(w / 2, 210, 62 + 34 * pulse, 0, Math.PI * 2); x.stroke();
        x.fillStyle = '#2b3a4c'; x.beginPath(); x.arc(w / 2, 210, 58, 0, Math.PI * 2); x.fill();
        x.fillStyle = '#dfe8f4'; x.font = '600 44px sans-serif'; x.fillText((o.initials || 'GP'), w / 2, 226);
        x.font = '600 30px sans-serif'; x.fillText(o.name || 'Grandmaster Pho', w / 2, 340);
        x.fillStyle = '#9fb0c6'; x.font = '22px sans-serif'; x.fillText(o.sub || (state === 'calling' ? 'Video calling…' : 'Incoming call…'), w / 2, 380);
        if (state === 'incoming') { x.fillStyle = '#2f9e5a'; x.beginPath(); x.arc(w / 2 + 70, 520, 34, 0, Math.PI * 2); x.fill(); }
        x.fillStyle = '#c8423e'; x.beginPath(); x.arc(state === 'incoming' ? w / 2 - 70 : w / 2, 520, 34, 0, Math.PI * 2); x.fill();
      } else if (state === 'message') {
        x.fillStyle = '#dfe8f4'; x.font = '600 26px sans-serif'; x.fillText(o.name || 'Grandmaster Pho', w / 2, 80);
        const bx = 40, by = 130, bw = w - 60, lines = wrap2(x, o.text || ' ', bw - 28, '22px sans-serif');
        x.fillStyle = '#2f6f52'; const bh = 26 + lines.length * 30; roundRect2(x, bx, by, bw, bh, 16); x.fill();
        x.fillStyle = '#eef6f1'; x.font = '22px sans-serif'; x.textAlign = 'left'; lines.forEach((ln, i) => x.fillText(ln, bx + 14, by + 34 + i * 30));
        if (o.sub) { x.textAlign = 'left'; x.font = '20px sans-serif'; x.fillStyle = '#2b3a4c'; roundRect2(x, 20, by + bh + 26, Math.min(w - 40, Math.max(w - 90, x.measureText(o.sub).width + 28)), 58, 16); x.fill(); x.fillStyle = '#dfe8f4'; x.fillText(o.sub, 34, by + bh + 62); }      // (v35.0: as wide as what it says: "0:10" ran out of its end)
      } else {
        x.fillStyle = '#dfe8f4'; x.font = '600 28px sans-serif'; x.fillText(o.name || 'Grandmaster Pho', w / 2, 300); x.fillStyle = '#9fb0c6'; x.font = '22px sans-serif'; x.fillText(o.sub || '', w / 2, 340);
      }
      P.tx.needsUpdate = true;
    }
    function wrap2(x, text, maxW, font) { x.font = font; const out = []; let cur = ''; for (const wd of text.split(' ')) { const t = cur ? cur + ' ' + wd : wd; if (x.measureText(t).width > maxW && cur) { out.push(cur); cur = wd; } else cur = t; } if (cur) out.push(cur); return out; }
    function roundRect2(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.lineTo(a + w - r, b); x.quadraticCurveTo(a + w, b, a + w, b + r); x.lineTo(a + w, b + h - r); x.quadraticCurveTo(a + w, b + h, a + w - r, b + h); x.lineTo(a + r, b + h); x.quadraticCurveTo(a, b + h, a, b + h - r); x.lineTo(a, b + r); x.quadraticCurveTo(a, b, a + r, b); x.closePath(); }
    const _p2v = new THREE.Vector3(), _p2q = new THREE.Quaternion(), _p2e = new THREE.Euler(), _p2r = new THREE.Quaternion();
    /* (R17: no hand of his drawn in these films: a film from play keeps the hands' pass as play left it unless it hides it,
       and play's last pose was the tug's reach; hidden on every frame, so a seek and a skip land on the same picture) */
    function noHands() { const A = F1.api; if (A && A.handsRoot) A.handsRoot.visible = false; }
    function phone2At(on, dx = 0.07, dy = -0.07, dz = -0.36, away = false, tilt = 0.12) {
      const g = phone2(); g.visible = !!on; if (!on) return;
      camera.updateMatrixWorld(true); camera.getWorldPosition(_p2v); camera.getWorldQuaternion(_p2q);
      g.position.set(dx, dy, dz).applyQuaternion(_p2q).add(_p2v);
      g.quaternion.copy(_p2q).multiply(_p2r.setFromEuler(_p2e.set(away ? -tilt : tilt, away ? Math.PI : 0, 0)));
    }
    function phone2Off() { if (PH2.g) PH2.g.visible = false; if (PH2.aura) PH2.aura.set('uAlpha', 0); }

    /* ================================================================ R21 (Chad, 4 Dec 2026: "Shouldn't video call show pho's
       face"): HIS PHONE'S SCREEN ON THE VIDEO CALL SHOWS GRANDMASTER PHO LIVE, as Pho's own phone sees him in his room in
       Thailand (where the film's own Thailand shots stand: those ARE that phone's camera, so the screen and the cut to his
       room show one picture): a camera there draws his room into a picture of its own, the screen's shape (a render target,
       sRGB so the night's darks keep their steps, four samples for its edges), in HIS ROOM'S OWN LIGHT (the THAI preset's
       background, fog and three lights, his room's painted lamps, which the world's tick lays on by the background, Pho's
       own level and his full body at that distance), every frame the screen is drawn showing the call and only then (the
       screen's own onBeforeRender, once a frame: the film asks for it), everything it changes put back before it returns
       (three's nested render, as its mirrors do). The call's words (his name, the minutes) on a canvas laid over it. Under
       the curtain a mesh never shown (the engine's warm passes alone draw it) draws his room once into the picture and once
       to the canvas, so every program either needs is built before the black lifts (v14.15) */
    const PHV = { rt: null, cam: null, want: false, kept: false, face: new THREE.Vector3(0.4, 0.57, 0.3), busy: false, warmed: false, lit: null, sc: null };
    const PHV_W = 320, PHV_H = 700, PHV_FOV = 54;
    const PHV_EYE = [HX, 0.98, 0.18], PHV_AT = [HX, 0.76, -0.8];        // (the film's 'thai' shot, [HX, 0.99, 0.22] to [HX, 0.9, -0.8], tipped down so his face stands in the screen's upper third, clear of the film's bar where the phone runs under it)
    function phvInit() {
      if (PHV.rt) return;
      /* (v35.0: drawn at twice its size each way and drawn into the screen at half: his teacher's beads, robe and shoulders had stood in it in steps on a phone, like a picture cut out with scissors; 7 MB while the chapter is on, a phone's four samples would take as much and leave his robe's painted edges as they are) */
      const rt = new THREE.WebGLRenderTarget(PHV_W * 2, PHV_H * 2, { samples: LOW ? 0 : 4, colorSpace: THREE.SRGBColorSpace, depthBuffer: true, stencilBuffer: false,
        generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
      madeTex.push(rt); PHV.rt = rt;
      const C = new THREE.PerspectiveCamera(PHV_FOV, PHV_W / PHV_H, 0.05, 30);
      C.position.set(PHV_EYE[0], PHV_EYE[1], PHV_EYE[2]); C.lookAt(PHV_AT[0], PHV_AT[1], PHV_AT[2]); C.updateMatrixWorld(true); PHV.cam = C;
    }
    /* the screen's material on the call: the picture, tone-mapped as the world is (so his room on the screen is his room in
       the cut), and the call's words over it as drawn (not tone-mapped: the screen's own white, as every other screen state) */
    function phvMaterial(ui) {
      return new THREE.ShaderMaterial({
        uniforms: { uVid: { value: PHV.rt.texture }, uUI: { value: ui }, uStill: { value: 0 }, uFace: { value: PHV.face } },      // (uStill: 0 the call itself, 1 while it rings, 2 as it ends; uFace: where his face stands in the picture, and how wide)
        vertexShader: 'varying vec2 vUv;\nvoid main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: ['uniform sampler2D uVid; uniform sampler2D uUI; uniform float uStill; uniform vec3 uFace; varying vec2 vUv;',
          'void main() {',
          '  vec3 v = texture2D(uVid, vUv).rgb;',
          '  if (uStill > 0.5) { vec2 o = vec2(0.045, 0.02);',
          '    v = (textureLod(uVid, vUv, 4.0).rgb * 2.0 + textureLod(uVid, vUv + o, 4.0).rgb + textureLod(uVid, vUv - o, 4.0).rgb + textureLod(uVid, vUv + vec2(o.x, -o.y), 4.0).rgb + textureLod(uVid, vUv + vec2(-o.x, o.y), 4.0).rgb) * 0.055;',
          '    vec2 d = (vUv - vec2(0.5, 0.6569)) * vec2(1.0, 2.125) / 0.2014; vec3 f = texture2D(uVid, uFace.xy + d * uFace.z * vec2(1.0, ' + (PHV_W / PHV_H).toFixed(4) + ')).rgb;',
          '    if (uStill < 1.5) v = mix(f, v, smoothstep(0.965, 1.0, length(d))); }',
          '#ifdef TONE_MAPPING',
          '  v = toneMapping(v);',
          '#endif',
          '  vec4 ui = texture2D(uUI, vUv);',
          '  gl_FragColor = vec4(mix(v, ui.rgb, ui.a), 1.0);',
          '  #include <colorspace_fragment>',
          '}'].join('\n'),
        toneMapped: true, fog: false });
    }
    /* the engine's three lights (its hemisphere, its key: the one that casts, its fill), found once among the scene's own
       children, so his room's light can be laid on them for the picture and taken off again */
    function phvLights() {
      if (PHV.lit) return PHV.lit;
      let hemi = null, key = null, fill = null;
      for (const q of scene.children) {
        if (q.isHemisphereLight) { if (!hemi) hemi = q; }
        else if (q.isDirectionalLight) { if (q.castShadow) { if (!key) key = q; } else if (!fill) fill = q; }
      }
      return (PHV.lit = { hemi, key, fill });
    }
    const PHVK = { bg: 0, fc: 0, fd: 0, hc: 0, hg: 0, hi: 0, kc: 0, ki: 0, kp: new THREE.Vector3(), lc: 0, li: 0, lv: null };
    function phvDraw(r, target, outerCam, warm) {
      if (PHV.busy || !PHV.cam) return;
      PHV.busy = true;
      const L = phvLights(), D = PRESETS.THAI, K = PHVK, fog = scene.fog;
      const bgc = scene.background && scene.background.isColor ? scene.background : null;
      const prevT = r.getRenderTarget(), ar = r.info.autoReset, su = r.shadowMap.autoUpdate, sn = r.shadowMap.needsUpdate, mwa = scene.matrixWorldAutoUpdate;
      const PL = (typeof phoLook === 'object' && phoLook && phoLook.level) ? phoLook.level : null;
      if (bgc) K.bg = bgc.getHex();
      if (fog) { K.fc = fog.color.getHex(); K.fd = fog.density; }
      if (L.hemi) { K.hc = L.hemi.color.getHex(); K.hg = L.hemi.groundColor.getHex(); K.hi = L.hemi.intensity; }
      if (L.key) { K.kc = L.key.color.getHex(); K.ki = L.key.intensity; K.kp.copy(L.key.position); }
      if (L.fill) { K.lc = L.fill.color.getHex(); K.li = L.fill.intensity; }
      K.lv = PL ? PL.value : null;
      try {
        if (bgc) bgc.setHex(D.bg);
        if (fog) { fog.color.setHex(D.fog[0]); fog.density = D.fog[1]; }
        if (L.hemi) { L.hemi.color.setHex(D.hemi[0]); L.hemi.groundColor.setHex(D.hemi[1]); L.hemi.intensity = D.hemi[2]; }
        if (L.key) { L.key.color.setHex(D.key[0]); L.key.intensity = D.key[1]; L.key.position.set(D.key[2], D.key[3], D.key[4]); L.key.updateMatrixWorld(); }
        if (L.fill) { L.fill.color.setHex(D.fill[0]); L.fill.intensity = D.fill[1]; }
        f1PhoLevel('THAI');
        /* (and whoever has a moving face is put together for this lens too: from 28 to 31 December 2026 his level alone was chosen for it, which is his face, and the rest of him, cut out for the face to stand in, was put round it only for the main lens: a face hung in the phone with no head and no body) */
        if (!warm) { peopleLevels(PHV.cam); if (FACES52) FACES52.mid(PHV.cam); }
        /* (Pho's body taken off the main lens by the engine's sphere culling (v15: his meshes' layers emptied while his
           sphere is outside that lens, 300 m away in the café) is put on this lens's for the picture, and off again after) */
        { const u = cast.pho && cast.pho.group && cast.pho.group.userData.__sc;
          if (u && u.out && u.meshes && u.masks) { PHV.sc = u; u.meshes.forEach((m, i) => { m.layers.mask = u.masks[i]; }); } }
        r.info.autoReset = false; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false;
        if (!warm) scene.matrixWorldAutoUpdate = false;           // (every matrix is this frame's already: the outer drawing made them)
        r.setRenderTarget(target);
        r.render(scene, PHV.cam);
        if (!warm) phvFace();
      } catch (e) { console.warn('e5c2: the phone\'s picture of the call', e); }
      finally {
        r.setRenderTarget(prevT);
        if (PHV.sc) { const u = PHV.sc; PHV.sc = null; if (u.out) u.meshes.forEach((m) => { m.layers.mask = 0; }); }
        scene.matrixWorldAutoUpdate = mwa; r.info.autoReset = ar; r.shadowMap.autoUpdate = su; r.shadowMap.needsUpdate = sn;
        if (bgc) bgc.setHex(K.bg);
        if (fog) { fog.color.setHex(K.fc); fog.density = K.fd; }
        if (L.hemi) { L.hemi.color.setHex(K.hc); L.hemi.groundColor.setHex(K.hg); L.hemi.intensity = K.hi; }
        if (L.key) { L.key.color.setHex(K.kc); L.key.intensity = K.ki; L.key.position.copy(K.kp); L.key.updateMatrixWorld(); }
        if (L.fill) { L.fill.color.setHex(K.lc); L.fill.intensity = K.li; }
        if (PL && K.lv != null) PL.value = K.lv;
        if (!warm) { peopleLevels(camera); if (FACES52) FACES52.mid(); }
        try { worldTick(outerCam || camera); } catch (e) { /* (the places shown and the look follow the frame's own lens again) */ }
        PHV.busy = false;
      }
    }
    /* (where his face stands in that picture and how wide it is, for the round picture of him while it rings) */
    const _phf = new THREE.Vector3(), _phu = new THREE.Vector3();
    function phvFace() {
      const P = cast.pho; if (!P || !P.model) return;
      if (PHV.of !== P.model) { PHV.of = P.model; PHV.head = null; P.model.traverse((q) => { if (q.isBone && /head$/i.test(q.name) && !PHV.head) PHV.head = q; }); }
      if (!PHV.head) return;
      const e = PHV.head.matrixWorld.elements; _phu.set(e[4], e[5], e[6]).normalize(); _phf.set(e[12], e[13], e[14]).addScaledVector(_phu, 0.09);
      const d = _phf.distanceTo(PHV.cam.position); _phf.project(PHV.cam);
      if (Math.abs(_phf.x) < 0.95 && Math.abs(_phf.y) < 0.95) PHV.face.set(_phf.x * 0.5 + 0.5, _phf.y * 0.5 + 0.5, 0.165 / (2 * d * Math.tan(PHV_FOV * Math.PI / 360) * PHV_W / PHV_H));
    }
    /* the warm: a mesh that is never shown, so only the engine's warm passes (which show everything for one drawing, under
       the curtain) ever draw it; the first such pass with the world ready draws his room into the picture and to the canvas */
    {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 0], 3)); owned.push(g);
      const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }); mats.push(m);
      const q = new THREE.Mesh(g, m); q.name = 'the phone call\'s warm (drawn only by the engine\'s warm passes)';
      q.visible = false; q.frustumCulled = false; world.add(q);
      q.onBeforeRender = (r, sc, cam) => {
        if (PHV.warmed || PHV.busy || !worldReady() || !(cast.pho && cast.pho.ready)) return;
        PHV.warmed = true; phvInit(); phoneObj('his');
        phvDraw(r, PHV.rt, cam, true); phvDraw(r, null, cam, true);
      };
    }
    /* the call's words over the picture: his name and the call's minutes at the top on a soft dark band, the call's three
       buttons at the foot (the microphone, the camera, the red one that ends it); drawn again only when the minutes change */
    function phvWords(P, o, state = 'video') {
      const ring = state === 'calling' || state === 'incoming', key = state + '|' + (o.name || '') + '|' + (o.clock || '') + (state === 'video' ? '' : '|' + (o.sub || '') + '|' + (ring ? o.step || 0 : ''));
      if (key === P.key2) return; P.key2 = key;
      const x = P.ctx3, w = P.cv2.width, h = P.cv2.height;
      x.clearRect(0, 0, w, h);
      /* (while it rings, and as it ends: the same words as ever, over him) */
      if (state !== 'video') {
        const pulse = (o.step || 0) / 8, y = ring ? 340 : 300;
        x.textAlign = 'center'; x.fillStyle = '#d6dde6'; x.font = '500 20px sans-serif'; x.fillText(o.clock || '10:57', w / 2, 34);
        if (ring) { x.strokeStyle = 'rgba(255,255,255,0.5)'; x.lineWidth = 2; x.beginPath(); x.arc(w / 2, 210, 59, 0, Math.PI * 2); x.stroke();
          x.strokeStyle = 'rgba(140,215,160,' + (0.6 - 0.55 * pulse).toFixed(3) + ')'; x.lineWidth = 6; x.beginPath(); x.arc(w / 2, 210, 62 + 34 * pulse, 0, Math.PI * 2); x.stroke(); }
        x.shadowColor = 'rgba(0,0,0,0.55)'; x.shadowBlur = 6;
        x.fillStyle = '#f2f5f8'; x.font = '600 ' + (ring ? 30 : 28) + 'px sans-serif'; x.fillText(o.name || 'Grandmaster Pho', w / 2, y);
        x.fillStyle = '#d6dde6'; x.font = '22px sans-serif'; x.fillText(o.sub || (state === 'calling' ? 'Video calling…' : 'Incoming video call…'), w / 2, y + 40); x.shadowBlur = 0; x.shadowColor = 'rgba(0,0,0,0)';
        if (state === 'incoming') { x.fillStyle = '#2f9e5a'; x.beginPath(); x.arc(w / 2 + 70, 520, 34, 0, Math.PI * 2); x.fill(); }
        if (ring) { x.fillStyle = '#c8423e'; x.beginPath(); x.arc(state === 'incoming' ? w / 2 - 70 : w / 2, 520, 34, 0, Math.PI * 2); x.fill(); }
        P.tx2.needsUpdate = true; return;
      }
      let gr = x.createLinearGradient(0, 0, 0, 130); gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, 130);
      gr = x.createLinearGradient(0, h - 140, 0, h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.5)'); x.fillStyle = gr; x.fillRect(0, h - 140, w, 140);
      x.textAlign = 'center'; x.fillStyle = '#f2f5f8'; x.font = '600 24px sans-serif'; x.fillText(o.name || 'Grandmaster Pho', w / 2, 54);
      x.fillStyle = '#d6dde6'; x.font = '19px sans-serif'; x.fillText(o.clock || '0:00', w / 2, 82);
      const by = h - 62, round = (cx, col) => { x.fillStyle = col; x.beginPath(); x.arc(cx, by, 27, 0, Math.PI * 2); x.fill(); };
      round(w / 2 - 82, 'rgba(255,255,255,0.22)'); round(w / 2, 'rgba(255,255,255,0.22)'); round(w / 2 + 82, '#d9413b');
      x.strokeStyle = '#ffffff'; x.fillStyle = '#ffffff'; x.lineWidth = 3; x.lineCap = 'round';
      /* the microphone */
      const mx = w / 2 - 82; roundRect2(x, mx - 6, by - 15, 12, 20, 6); x.fill();
      x.beginPath(); x.arc(mx, by + 1, 10, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke(); x.beginPath(); x.moveTo(mx, by + 11); x.lineTo(mx, by + 16); x.stroke();
      /* the camera */
      const cx = w / 2; roundRect2(x, cx - 14, by - 8, 19, 16, 3); x.fill();
      x.beginPath(); x.moveTo(cx + 6, by - 2); x.lineTo(cx + 14, by - 7); x.lineTo(cx + 14, by + 7); x.lineTo(cx + 6, by + 2); x.closePath(); x.fill();
      /* the handset, laid down: the call's end */
      const ex = w / 2 + 82; x.lineWidth = 7; x.beginPath(); x.arc(ex, by + 9, 13, 1.2 * Math.PI, 1.8 * Math.PI); x.stroke();
      P.tx2.needsUpdate = true;
    }
    const callClock = (s) => { const k = Math.max(0, Math.floor(s)); return Math.floor(k / 60) + ':' + String(k % 60).padStart(2, '0'); };

    /* ================================================================ THE CALL (the plan's 5, beat 4; its clock CL52, z_tail.js).
       On the floor against the counter, spent, his breath; the clock over the bench at 10:57; his phone up before him, the
       video call ringing out to Thailand; Grandmaster Pho's room at night, Pho answering, as the phone's own camera sees
       him; the phone turned to Darren on the floor (its back to us, its screen to him); Pho's murmur through it, and Spirit
       Vision forced open: the dark over Darren and Pho's gold coming out of the phone and laid over him as the dark thins
       away; once more Pho in his room, murmuring; Darren's eyes come back. Every frame a function of the clock (v6.4) */
    const CALLSPOT = { eye: [-0.3, 0.9, -3.9], head: () => [SPOT.head.x, SPOT.head.y + 0.02, SPOT.head.z] };
    function callVision(t) {
      const T = CL52;
      if (callThai(t)) return 0;
      const open = smo(c01((t - T.murmur - 0.2) / 2.2)), shut = 1 - smo(c01((t - T.lift - 0.8) / 1.6));
      return 70 * open * shut;
    }
    /* (build 13, R44 to R46: the conversation in its language, cut between them: Darren on the floor while IT speaks, Pho in his
       room as the phone sees him while he whispers back) */
    const callThai = (t) => { const T = CL52; return (t >= T.thai && t < T.turn) || (t >= T.phoA && t < T.phiB) || (t >= T.phoB && t < T.phiC) || (t >= T.phoC && t < T.lift); };
    /* (the dark over Darren swelling while IT speaks: each of its three phrases, eased in and out) */
    const callPhi = (t) => { const T = CL52; let k = 0;
      for (const [a, n] of [[T.phiA, 'u52phi1'], [T.phiB, 'u52phi2'], [T.phiC, 'u52phi6']]) k = Math.max(k, smo(c01((t - a) / 0.4)) * (1 - smo(c01((t - a - PHI_SECS[n]) / 0.6))));
      return k; };
    const picCall = {
      begin(api, s) { F1.s = s; F1.film = 'call'; F1.lit = ''; F1.api = api; noHands();
        if (WORLD.tableAt) WORLD.tableAt(1); if (WORLD.clock) WORLD.clock('10:57');
        standAt(cast.darren, STATION.tug.darren); darrenEyes(true); auraOf(1, 0); phone2(); PHV.filmWarm = false; },
      frame(t) {
        xtraFilm('call', t);
        noHands(); const T = CL52, thai = callThai(t);
        f1Look(thai ? 'THAI' : 'CAFE');
        /* Darren on the floor: his lying's still stretch; his eyes back at the lift, his look on Zavier */
        const P = cast.darren;
        /* (v34.0: he comes back as a sleeper does: his lids shut, his own eyes come down behind them, and they open slowly on the room) */
        if (P && P.ready) { f1Show(P, true); pose(P, LIE_TAKE, winT(LIE_WIN, t), false); darrenEyes(t < T.lift + 0.95); faceTaken(1 - smo(c01((t - T.lift - 0.75) / 0.35)), lidsShut(t, T.lift + 0.75, T.lift + 1.25, 0.45, 0.9)); }
        /* Grandmaster Pho in his room: his lines, his whispers (a little of his talking take), his rest between */
        f2Speak(cast.pho, t, PHO_REST, [[T.ph52c1, SECS.ph52c1, 'Sitting_Answering_Questions', 0.6], [T.phoA, PHI_SECS.u52pho1, 'Sitting_Answering_Questions', 0.22],
                                        [T.phoB, PHI_SECS.u52pho2, 'Sitting_Answering_Questions', 0.22], [T.phoC, PHI_SECS.u52pho3, 'Sitting_Answering_Questions', 0.22],
                                        [T.ph52c2, SECS.ph52c2, 'Sitting_Answering_Questions', 0.6]]);
        f1Show(cast.pho, true);
        /* the dark swelling as it speaks and thinning as Pho answers, Pho's gold laid over him (seen in Spirit Vision only) */
        const gold = smo(c01((t - T.phoA) / Math.max(1, T.lift - T.phoA))) * (1 - 0.85 * smo(c01((t - T.lift - 0.5) / 2.5)));
        const dark = (1 - smo(c01((t - T.phoB) / Math.max(1, T.lift + 0.5 - T.phoB)))) * (1 + 0.45 * callPhi(t));
        auraOf(dark, gold);
        if (kit && kit.vision) kit.vision({ r: callVision(t) });
        /* (R57: the black smoke round his head as thick as the dark, on the call's own clock) */
        smokeAt(t, dark);
        f1Track(t, CALL_KEYS());
        /* his phone: up before him, the call ringing out; turned to Darren; lowered after "Okay. It's gone." */
        const up = smo(c01((t - T.zv52c2 - 0.9) / 0.7)), down = smo(c01((t - T.ph52c2 - 2.0) / 0.8)), turned = t >= T.turn;
        if (thai || up <= 0.001 || down >= 0.999) phone2At(false);
        else if (!turned) { phone2At(true, 0.02, -0.115 - 0.16 * (1 - up), -0.45, false, 0.18);
          phone2Screen('calling', { step: Math.floor(((t * 1.3) % 1) * 8), clock: '10:57' }); }
        else { const reach = smo(c01((t - T.turn) / 1.2));
          /* (R59, 7 Dec 2026: "after pho is done and the video call phone is held up to the screen again, it came up in a very
             abrupt way": at the cut back from his room to Darren's face as it lets go, the phone stood there at once, large
             before the lens. Now that shot opens on Darren alone and the phone rises in from under the frame as a hand brings
             it up, eased over 1.2 s from half a second in, well before Pho speaks again) */
          const rise = t >= T.lift ? smo(c01((t - T.lift - 0.5) / 1.2)) : 1;
          /* (and in that close shot it settles 5.5 cm lower than before the lift, its top under his eye, not over it: photographed
             on a phone, 7 Dec, it stood over a third of his face; the step is made at the cut, where it is out of the frame) */
          const settle = t >= T.lift ? 0.055 : 0;
          phone2At(true, 0.025 + 0.02 * reach, -0.1 - 0.02 * reach - 0.18 * down - 0.26 * (1 - rise) - settle, -0.46 - 0.04 * reach, true, 0.25);
          phone2Screen('live', { name: 'Grandmaster Pho', sub: 'On a video call' }); }
        /* (R21: under the film's opening black, its first frame, the call's own screen drawn once in front of the lens: its
           program and Pho's picture are made where nothing is seen, before the teaching shows them) */
        if (!PHV.filmWarm && t < 0.05) { PHV.filmWarm = true; phone2At(true, 0.02, -0.115, -0.45, false, 0.18); phone2Screen('video', { name: 'Grandmaster Pho', clock: '0:00' }); }
        if (PH2.aura) PH2.aura.set('uAlpha', thai ? 0 : smo(c01((t - T.phoA) / 1.5)) * (1 - smo(c01((t - T.lift) / 2.0))));
        f1Levels();
      },
      end() { F1.film = ''; phone2Off(); if (kit && kit.vision) kit.vision(null); }
    };
    let callKeysMemo = null;
    function CALL_KEYS() {
      if (callKeysMemo) return callKeysMemo;
      const T = CL52, E = CALLSPOT.eye, H = CALLSPOT.head();
      const ph = [HX, 0.99, 0.22], phAt = [HX, 0.9, -0.8], pa = [phAt[0], phAt[1] + 0.01, phAt[2]];
      callKeysMemo = [
        /* spent on the floor against the counter: Darren on the floor before the bench, the clock over it */
        { t: 0, name: 'floor', eye: E, at: [H[0] + 0.15, 0.35, H[2] + 0.25], fp: 54, fd: 44, cut: true },
        { t: T.zv52c1 + 1.0, name: 'floor1', eye: [E[0] + 0.03, E[1] - 0.01, E[2] + 0.04], at: [H[0] + 0.15, 0.35, H[2] + 0.25], fp: 50, fd: 41 },
        /* "Forty-five minutes later": the clock over the bench at 10:57 */
        { t: T.zv52c1 + 1.0, name: 'wallclock', eye: [1.72, 1.6, -2.05], at: [CLOCK.x - 0.02, CLOCK.y + 0.15, CLOCK.z], fp: 28, fd: 22, cut: true },
        { t: T.zv52c1 + 3.6, name: 'wallclock2', eye: [1.75, 1.6, -2.08], at: [CLOCK.x - 0.02, CLOCK.y + 0.15, CLOCK.z], fp: 25, fd: 20 },
        /* back on the floor; his phone comes up */
        { t: T.zv52c1 + 3.6, name: 'floor2', eye: [E[0] + 0.03, E[1] - 0.01, E[2] + 0.04], at: [H[0] + 0.1, 0.4, H[2] + 0.2], fp: 50, fd: 41, cut: true },
        { t: T.thai, name: 'floor3', eye: [E[0] + 0.05, E[1] - 0.01, E[2] + 0.06], at: [H[0] + 0.05, 0.42, H[2] + 0.15], fp: 48, fd: 40 },
        /* THAILAND: as his phone's camera sees Grandmaster Pho, close, a little wide; he hears what has happened */
        { t: T.thai, name: 'thai', eye: ph, at: phAt, fp: 56, fd: 46, cut: true },
        { t: T.turn, name: 'thai2', eye: [ph[0], ph[1] - 0.005, ph[2] - 0.02], at: phAt, fp: 55, fd: 45 },
        /* the phone turned to Darren; IT speaks through him; the push in toward him */
        { t: T.turn, name: 'turn', eye: [E[0] + 0.1, E[1], E[2] + 0.1], at: [H[0], 0.3, H[2] + 0.2], fp: 48, fd: 40, cut: true },
        { t: T.phoA, name: 'turn2', eye: [E[0] + 0.32, E[1] - 0.02, E[2] + 0.42], at: [H[0], 0.25, H[2] + 0.15], fp: 44, fd: 37 },
        /* Pho whispering back in its language */
        { t: T.phoA, name: 'thai3', eye: [ph[0] + 0.02, ph[1] - 0.01, ph[2] - 0.12], at: pa, fp: 52, fd: 43, cut: true },
        { t: T.phiB, name: 'thai3b', eye: [ph[0] + 0.02, ph[1] - 0.01, ph[2] - 0.15], at: pa, fp: 51, fd: 42 },
        /* IT again, through him: closer */
        { t: T.phiB, name: 'dar', eye: [H[0] + 0.02, 1.0, H[2] + 0.62], at: [H[0], H[1] - 0.04, H[2] + 0.1], fp: 46, fd: 38, cut: true },
        { t: T.phoB, name: 'dar2', eye: [H[0] + 0.02, 0.96, H[2] + 0.54], at: [H[0], H[1] - 0.035, H[2] + 0.07], fp: 44, fd: 37 },
        /* Pho */
        { t: T.phoB, name: 'thai4', eye: [ph[0] + 0.02, ph[1] - 0.01, ph[2] - 0.15], at: pa, fp: 51, fd: 42, cut: true },
        { t: T.phiC, name: 'thai4b', eye: [ph[0] + 0.02, ph[1] - 0.012, ph[2] - 0.19], at: pa, fp: 50, fd: 41 },
        /* IT, quieter now; the gold over him */
        { t: T.phiC, name: 'gold', eye: [H[0] + 0.02, 1.0, H[2] + 0.62], at: [H[0], H[1] - 0.04, H[2] + 0.1], fp: 46, fd: 38, cut: true },
        { t: T.phoC, name: 'gold1', eye: [H[0] + 0.02, 0.95, H[2] + 0.5], at: [H[0], H[1] - 0.03, H[2] + 0.06], fp: 43, fd: 36 },
        /* Pho: "Ruunga. Ruunga, nureh." */
        { t: T.phoC, name: 'thai5', eye: [ph[0] + 0.01, ph[1] - 0.01, ph[2] - 0.2], at: pa, fp: 50, fd: 41, cut: true },
        { t: T.lift, name: 'thai5b', eye: [ph[0] + 0.01, ph[1] - 0.012, ph[2] - 0.23], at: pa, fp: 49, fd: 40 },
        /* it lets go: closer, his face; his eyes come back; "What... what happened?" */
        { t: T.lift, name: 'gold2', eye: [H[0] + 0.02, 0.88, H[2] + 0.34], at: [H[0], H[1] - 0.02, H[2] - 0.02], fp: 40, fd: 33, cut: true },
        { t: T.dr52c1, name: 'face', eye: [H[0] + 0.02, 0.84, H[2] + 0.28], at: [H[0], H[1] - 0.01, H[2] - 0.03], fp: 37, fd: 31 },
        /* "Okay. It's gone.": back on the floor, the phone lowered; his thanks */
        { t: T.ph52c2 + 3.2, name: 'after', eye: [E[0] + 0.32, E[1] - 0.02, E[2] + 0.42], at: [H[0], 0.3, H[2] + 0.25], fp: 48, fd: 40, cut: true },
        { t: T.end, name: 'after2', eye: [E[0] + 0.34, E[1] - 0.02, E[2] + 0.44], at: [H[0], 0.3, H[2] + 0.25], fp: 47, fd: 39 }
      ];
      return callKeysMemo;
    }

    /* ================================================================ THE TEACHING (the plan's 5, beat 5; its clock TC52): Pho
       still on the call, Darren on the floor breathing, his eyes his own. His question from the floor; Pho's answers in his
       room as the phone sees him; Darren once between; "Stay with him tonight." and the call ends, into the black */
    /* (build 13, R44 and R46: his two new questions and Pho's two new answers; the phrase it kept saying heard once more over
       the two of them on the floor, and its meaning under its words as Pho says it) */
    const teachThai = (t) => { const T = TC52; return (t >= T.ph52t1 - 0.2 && t < T.ph52t2 + 3.6) || (t >= T.ph52t5 - 0.2 && t < T.zv52t3) || (t >= T.ph52t6 - 0.2 && t < T.zv52t4); };
    const picTeach = {
      begin(api, s) { F1.s = s; F1.film = 'teach'; F1.lit = ''; F1.api = api; noHands();
        if (WORLD.tableAt) WORLD.tableAt(1); if (WORLD.clock) WORLD.clock('10:58');
        standAt(cast.darren, STATION.tug.darren); darrenEyes(false); auraOf(0, 0.12); phone2(); },
      frame(t) {
        xtraFilm('teach', t);
        noHands(); const T = TC52, thai = teachThai(t);
        f1Look(thai ? 'THAI' : 'CAFE');
        const P = cast.darren;
        if (P && P.ready) { f1Show(P, true); pose(P, LIE_TAKE, winT(LIE_WIN, t + 3), false); darrenEyes(false); }
        f2Speak(cast.pho, t, PHO_REST, [[T.ph52t1, SECS.ph52t1, 'Sitting_Answering_Questions', 0.6], [T.ph52t2, SECS.ph52t2, 'Sitting_Answering_Questions', 0.6],
                                        [T.ph52t5, SECS.ph52t5, 'Sitting_Answering_Questions', 0.6], [T.ph52t6, SECS.ph52t6, 'Sitting_Answering_Questions', 0.6],
                                        [T.ph52t3, SECS.ph52t3, 'Sitting_Answering_Questions', 0.6], [T.ph52t4, SECS.ph52t4, 'Sitting_Answering_Questions', 0.5]]);
        f1Show(cast.pho, true);
        auraOf(0, 0.12 * (1 - smo(c01((t - T.ph52t2) / 3))));
        f1Track(t, TEACH_KEYS());
        if (thai) phone2At(false);
        else {
          /* (R65, 7 Dec 2026: "after pho is done, and player asks 'what was that', the phone just suddenly popped into view
             abruptly, it should be smoother": the call film ends with it lowered out of the frame, so the teaching's first frame
             had it up at once; it rises in from under the frame as he asks, eased over 1.1 s from a quarter of a second in) */
          const rise = smo(c01((t - 0.25) / 1.1));
          phone2At(true, 0.02, -0.12 - 0.28 * (1 - rise), -0.45, false, 0.2);
          /* (R21: Grandmaster Pho live on the screen, the call a minute and five seconds in as the teaching begins; then ended) */
          if (t >= T.ph52t4 + SECS.ph52t4) phone2Screen('ended', { name: 'Grandmaster Pho', sub: 'Call ended', clock: '10:58' });
          else phone2Screen('video', { name: 'Grandmaster Pho', clock: callClock(65 + t) }); }
        f1Levels();
      },
      end() { F1.film = ''; phone2Off(); auraOf(0, 0); }
    };
    let teachKeysMemo = null;
    function TEACH_KEYS() {
      if (teachKeysMemo) return teachKeysMemo;
      const T = TC52, E = CALLSPOT.eye, H = CALLSPOT.head();
      const ph = [HX, 0.99, 0.22], phAt = [HX, 0.9, -0.8];
      const floorA = (dx, dz, fp, fd) => ({ eye: [E[0] + dx, E[1] - 0.02, E[2] + dz], at: [H[0], 0.35, H[2] + 0.25], fp, fd });
      teachKeysMemo = [
        /* his question, from the floor, Darren breathing before the bench, the phone before him */
        Object.assign({ t: 0, name: 'ask', cut: true }, floorA(0.32, 0.42, 48, 40)),
        Object.assign({ t: T.ph52t1 - 0.2, name: 'ask2' }, floorA(0.34, 0.44, 47, 39)),
        /* Pho in his room, as the phone sees him; slowly closer over his answer */
        { t: T.ph52t1 - 0.2, name: 'pho1', eye: ph, at: phAt, fp: 56, fd: 46, cut: true },
        { t: T.ph52t2 + 3.6, name: 'pho2', eye: [ph[0], ph[1] - 0.005, ph[2] - 0.1], at: phAt, fp: 53, fd: 44 },
        /* Darren on the floor while Pho tells him what he has */
        { t: T.ph52t2 + 3.6, name: 'dar', eye: [H[0] + 0.02, 0.9, H[2] + 0.38], at: [H[0], H[1] - 0.02, H[2] - 0.02], fp: 42, fd: 35, cut: true },
        { t: T.zv52t2, name: 'dar2', eye: [H[0] + 0.02, 0.88, H[2] + 0.35], at: [H[0], H[1] - 0.02, H[2] - 0.02], fp: 40, fd: 33 },
        /* "I kept pulling, and it kept pulling back.": the two of them on the floor, the phone before him */
        Object.assign({ t: T.zv52t2, name: 'ask3', cut: true }, floorA(0.34, 0.44, 47, 39)),
        Object.assign({ t: T.ph52t5 - 0.2, name: 'ask4' }, floorA(0.35, 0.45, 46, 38)),
        /* Pho: "It's not fighting you. It wants something." */
        { t: T.ph52t5 - 0.2, name: 'pho3', eye: [ph[0] + 0.01, ph[1] - 0.01, ph[2] - 0.12], at: phAt, fp: 52, fd: 43, cut: true },
        { t: T.zv52t3, name: 'pho3b', eye: [ph[0] + 0.01, ph[1] - 0.01, ph[2] - 0.15], at: phAt, fp: 51, fd: 42 },
        /* "What does it want?"; the phrase it kept saying, once more, over the two of them */
        Object.assign({ t: T.zv52t3, name: 'ask5', cut: true }, floorA(0.35, 0.45, 46, 38)),
        Object.assign({ t: T.ph52t6 - 0.2, name: 'ask6' }, floorA(0.38, 0.5, 43, 36)),
        /* Pho says what it means; "Next time, don't keep fighting it by yourself." */
        { t: T.ph52t6 - 0.2, name: 'pho4', eye: [ph[0] + 0.01, ph[1] - 0.01, ph[2] - 0.16], at: phAt, fp: 51, fd: 42, cut: true },
        { t: T.zv52t4, name: 'pho4b', eye: [ph[0] + 0.01, ph[1] - 0.01, ph[2] - 0.2], at: phAt, fp: 50, fd: 41 },
        /* "Yes, Master." "Stay with him tonight.": his eyes on Darren; the call ends */
        { t: T.zv52t4, name: 'stay', eye: [E[0] + 0.34, E[1] - 0.02, E[2] + 0.44], at: [H[0], 0.32, H[2] + 0.2], fp: 47, fd: 39, cut: true },
        { t: T.end, name: 'stay2', eye: [E[0] + 0.36, E[1] - 0.02, E[2] + 0.46], at: [H[0], 0.32, H[2] + 0.2], fp: 46, fd: 38 }
      ];
      return teachKeysMemo;
    }
    /* ================================================================ THE FOUR ENDINGS' PICTURES (the plan's 8; their clocks END52,
       y_endings.js). Each a whole story (v21.30), every person posed by the clock, every thing where the story has put it */
    const TABLE_EYE = [HIS_CHAIR.x - 0.02, 1.18, HIS_CHAIR.z];                    // his eyes in his chair, across the table
    /* A FACE STOOD WHERE A FILM STANDS IT (v35.0, R240; docs/research/V34.0-LENS.md, 306 pictures of Until Dawn's: the eyes a third of the way down, off the middle, room on the other side). The aim that puts `eyes` (a place in the room) `u` of the half-width across and `v` of the half-height up, for the
       lens the shot has on a phone and on a desktop ([phone, desktop] each), whatever the page's shape. The good ending's shots across this table were aimed at his phone and the table's edge: a desktop's top bar cut Darren's head off for up to fourteen seconds, a phone's took his eyes. Nothing else of
       them is changed: the same place in his chair, the same lens, the same phone held up at the frame's foot */
    const faceStand = (eye, eyes, f, u, v) => () => { const n = isNarrow() ? 0 : 1, th = Math.tan(f[n] * Math.PI / 360), dx = eyes[0] - eye[0], dz = eyes[2] - eye[2], ya = Math.atan2(-dx, -dz) + Math.atan(u[n] * th * camera.aspect), pt = Math.atan2(eyes[1] - eye[1], Math.hypot(dx, dz)) - Math.atan(v[n] * th);
      return [eye[0] - Math.sin(ya) * Math.cos(pt), eye[1] + Math.sin(pt), eye[2] - Math.cos(ya) * Math.cos(pt)]; };
    const DEYES = [DARREN_SIT.x + 0.02, 1.265, DARREN_SIT.z + 0.065];               // Darren's eyes as he sits and listens (read from his head, second by second, through both endings: it moves 1 cm)
    const DHEAD = [DARREN_SIT.x - 0.06, 1.18, DARREN_SIT.z - 0.04];                // Darren's head where he sits (R28's checks: 4 cm toward where his talk leans it, -z, the middle of its travel, and 5 cm up, 1.13 before, his crown clear of a desktop's top bar: HOLDHEAD)
    /* (R28: his talk on ONE clock through each stretch of his speaking, so a new line inside it never jumps the take back:
       each line's window from its start - 0.15 s to its end + 0.5 s, the blend's own, and windows that overlap one stretch;
       each stretch from DTALK_FROM (c_cast.js), where the take faces his front, as a fresh talk in play begins. Between two
       stretches his talk's weight is nothing, so beginning it again there is never seen. It played a slice there and back
       before: 0.4 to 3.6 s and back again in 6.4 s) */
    /* HOLDHEAD (R28's checks, 5 Dec 2026): the close shots on Darren while he talks, on a PHONE, take the lens that holds his
       whole head through his talk's travel (a fit holds where a man sits, his take's travel beside it): read from his head's
       own bones on the screen every 0.05 s (tools/probes/e5c2films.mjs HEADX=1), his head had reached past a phone's edge in
       every one of them, in build 10 as well (its slice: ending A to 1.17, B 1.08, the opening 1.02) and with his whole take
       (A 1.13, B 1.20, D 1.15, the opening 1.08). His talk leans his head to the frame's left (the head damp holds it toward
       the take's own middle, which is turned to his right) and leaves the right side empty: so these shots aim 4 cm toward
       -z (the opening's 2.5), the middle of his head's travel as the phone's pictures show it, and their phone lenses open
       to 48 to 50 so the whole travel fits; checked by full-size phone pictures at each shot's worst moment (the bones' read
       on the screen came out about 0.15 of the half-width to the right of the drawn head, so the pictures decide). On a
       desktop, whose frame is wide, the lean took his crown into the top bar (ending A at 22.45 s): its lenses 3 degrees
       wider (the 4 cm moves him 8 % of its half-width) */
    function talkClock(t, lines) {
      const W = lines.map(([t0, secs]) => [t0 - 0.15, t0 + secs + 0.5]).sort((a, b) => a[0] - b[0]);
      let g = null, e = -Infinity;
      for (const [a, b] of W) { if (a > t) break; if (a > e) g = a; e = Math.max(e, b); }
      return DTALK_FROM + (g == null ? 0 : Math.max(0, t - g));
    }
    /* Darren on the bench: his rest, or talking over his lines (eased in and out of his talk), or asleep sitting up */
    /* (R74, 7 Dec 2026, Chad: "darren hands clips through the table when calling the other master on the phone". His rest,
       Meshy's Chair_Sit_Idle_M, holds his hands on his thighs UNDER the table's top; his talk holds them ON it; every blend of
       the two carried them up through it, 3 to 5 cm (endings A, B and D and his talk before the turn: tools/probes/
       e5c2films.mjs HANDX=1; neither take alone goes in more than 2 mm, tools/probes/e5c2talk.mjs). At the table his rest is
       now his talk's own quiet start (TalkRest, c_cast.js: Meshy's talk from DTALK_FROM, there and back over a quarter second,
       his hands on the table's top as the take has them), so a line begun or ended never moves his hands through it. Asleep,
       the doze is taken on a cut (each caller's step), never eased in front of the lens: it holds them on his thighs) */
    const TALK_REST_WIN = [DTALK_FROM, 0.25, 7.0];
    /* (v35.0) his sleep runs on from the moment the film finds him asleep (`from`): it was read off the film's own clock every twelve seconds, and at the thirty-sixth and the forty-eighth his head was thrown back 7 cm in one picture */
    const DOZE_AT = (t, from) => 2.0 + (from % 12) + (t - from);
    function darrenSits(t, lines = [], asleep = 0, from = 0) {
      const P = cast.darren; if (!P || !P.ready) return;
      put(P, DARREN_SIT.x, DARREN_SIT.z, DARREN_SIT.ry, 0); lieTilt(P, false); f1Show(P, true); darrenEyes(false); if (asleep > 0.5) P.faceDoze = true;
      const rT = winT(REST_WIN, t), tab = !!P.acts.TalkRest, restN = tab ? 'TalkRest' : DARREN_REST, restT = tab ? winT(TALK_REST_WIN, t) : rT;
      if (asleep > 0.001) { pose(P, 'Sit_and_Doze_Off', DOZE_AT(t, from), true, DARREN_REST, 1 - asleep, rT); return; }
      let W = 0;
      for (const [t0, secs] of lines) { const w = smo(c01((t - t0 + 0.15) / 0.35)) * (1 - smo(c01((t - t0 - secs) / 0.5))); if (w > W) W = w; }
      if (W > 0.001) pose(P, 'Sitting_Answering_Questions', talkClock(t, lines), true, restN, 1 - W, restT);
      else pose(P, restN, restT, false);
    }
    /* Darren standing (his Idle) at a place, turned to face a point */
    function darrenStands(t, x, z, tx, tz) {
      const P = cast.darren; if (!P || !P.ready) return;
      put(P, x, z, faceTo(x, z, tx, tz), 0); lieTilt(P, false); f1Show(P, true); darrenEyes(false); pose(P, 'Idle', t, true);
    }
    /* Darren lying on the floor (his lying take as play lays him), his head toward `ry`'s quarter: a turn from play's */
    function darrenLies(t, x, z, turn = 0, eyes = true) {
      const P = cast.darren; if (!P || !P.ready) return;
      put(P, x, z, (P.lieTurn != null ? P.lieTurn : 0) + turn, 0); pose(P, LIE_TAKE, winT(LIE_WIN, t), false); lieTilt(P, true); f1Show(P, true); darrenEyes(eyes); faceTaken(eyes ? 1 : 0);
    }
    /* the café as the decision left it: the table in place with the glass and the amulet, Darren at the bench */
    function endBase(look) { if (WORLD.tableAt) WORLD.tableAt(0); WORLD.glassOn(true); WORLD.amuletAt('table'); WORLD.parcelAt('none'); if (WORLD.frontDoor) WORLD.frontDoor(0); if (WORLD.backDoor) WORLD.backDoor(0); auraOf(0, 0); }

    /* A · "Keep it safe. When Grandmaster Pho is back, go settle it with him." */
    function endA(T) {
      const keys = [
        { t: 0, name: 'table', eye: TABLE_EYE, at: [TABLE.x + 0.35, 0.95, TABLE.z], fp: 50, fd: 42, cut: true },
        /* the amulet on the table, and then in its napkin */
        { t: T.wrap, name: 'amulet', eye: [TABLE.x - 0.32, 1.05, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 34, fd: 28, cut: true },
        { t: T.wrap + 1.3, name: 'amulet2', eye: [TABLE.x - 0.31, 1.04, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 33, fd: 27.5 },
        /* (a cut: the amulet in its napkin, from his other side) */
        { t: T.wrap + 1.3, name: 'parcel', eye: [TABLE.x - 0.3, 1.02, TABLE.z + 0.22], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.03], fp: 32, fd: 27, cut: true },
        { t: T.shelf, name: 'parcel2', eye: [TABLE.x - 0.29, 1.01, TABLE.z + 0.2], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.03], fp: 31, fd: 26 },
        /* up on the top shelf, away from everything else */
        { t: T.shelf, name: 'shelf', eye: [-1.35, 1.55, -3.95], at: [SHELF.x + 0.02, 1.83, -4.81], fp: 30, fd: 25, cut: true },
        { t: T.msg, name: 'shelf2', eye: [-1.4, 1.57, -4.02], at: [SHELF.x + 0.02, 1.83, -4.81], fp: 27, fd: 23 },
        /* his message, his phone before him at the table; Pho's voice note */
        { t: T.msg, name: 'msg', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [50, 42], [-0.10, -0.15], [0.26, 0.26]), fp: 50, fd: 42, cut: true },
        { t: T.ph52ea1 + 1.2, name: 'msg2', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [49, 41], [-0.10, -0.15], [0.26, 0.26]), fp: 49, fd: 41 },
        /* Pho's voice note playing; Darren listening across the table */
        /* (his eyes lift from the phone to Darren, the phone lowered out of the frame as they do: build 9's film measure found
           the cut here moved a desktop's lens 16 cm and 8 degrees with Darren where he was, a jolt) */
        { t: T.ph52ea1 + 2.2, name: 'listen', eye: [TABLE_EYE[0] + 0.05, 1.17, TABLE_EYE[2] - 0.15], at: faceStand([TABLE_EYE[0] + 0.05, 1.17, TABLE_EYE[2] - 0.15], DEYES, [46, 38], [-0.08, -0.13], [0.25, 0.26]), fp: 46, fd: 38 },
        { t: T.dr52ea1, name: 'listen2', eye: [TABLE_EYE[0] + 0.12, 1.17, TABLE_EYE[2] - 0.15], at: faceStand([TABLE_EYE[0] + 0.12, 1.17, TABLE_EYE[2] - 0.15], DEYES, [43, 34], [-0.06, -0.12], [0.24, 0.25]), fp: 43, fd: 34 },
        /* Darren: "Three years I just pretended it wasn't there." ... his own: "Don't be sorry. Go and sleep." */
        { t: T.dr52ea1, name: 'darren', eye: [TABLE_EYE[0] + 0.1, 1.17, TABLE_EYE[2] + 0.05], at: DHEAD, fp: 50, fd: 35, cut: true },   // (R28's checks: fp 38 and 35 before, fd 32 and 30; HOLDHEAD)
        { t: T.zv52ea1, name: 'darren2', eye: [TABLE_EYE[0] + 0.14, 1.17, TABLE_EYE[2] + 0.05], at: DHEAD, fp: 48, fd: 33 },
        { t: T.zv52ea1, name: 'table2', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [50, 42], [0.08, 0.14], [0.25, 0.26]), fp: 50, fd: 42, cut: true },
        /* asleep on the bench */
        { t: T.sleep, name: 'sleep', eye: [0.45, 1.5, -0.6], at: [DARREN_SIT.x - 0.1, 0.85, DARREN_SIT.z], fp: 46, fd: 38, cut: true },
        { t: T.window, name: 'sleep2', eye: [0.5, 1.5, -0.65], at: [DARREN_SIT.x - 0.1, 0.85, DARREN_SIT.z], fp: 44, fd: 37 },
        /* at the window until the street begins to get light: across Lorong 25A, the parked cars and the field */
        { t: T.window, name: 'window', eye: [WINDOW_SEAT.x, 1.2, WINDOW_SEAT.z], at: [-3.0, 1.9, 20.0], fp: 54, fd: 44, cut: true },
        /* (R52: his eyes lift slowly from the street and turn to Aljunied station on his right across the field (the real one's
           long ribbed roof, 37 m off where he looks), where the morning's first train slides in along its platform and stops as
           he sits there: 22 degrees right and 15 up by the black, the station's foot and the people walking to it at the frame's
           foot) */
        { t: T.end, name: 'window2', eye: [WINDOW_SEAT.x + 0.04, 1.2, WINDOW_SEAT.z + 0.18], at: [-9.0, 6.4, 20.0], fp: 50, fd: 41 }
      ];
      return {
        begin(api, s) { F1.s = s; F1.film = 'endA'; F1.lit = ''; F1.api = api; noHands(); endBase(); if (WORLD.clock) WORLD.clock('11:20'); },
        frame(t) {
          xtraFilm('endA', t);
          noHands();
          const dawn = t >= T.window;
          f1Look(dawn ? 'FIRST' : 'CAFE');
          if (WORLD.clock) WORLD.clock(dawn ? '6:42' : t >= T.sleep ? '11:40' : '11:20');
          /* (build 13: the window table's chair, put up as the café closed, taken down again to sit by the glass at first light:
             changed on the cut to the window, never in view: v24.12) */
          if (WORLD.chairUp) WORLD.chairUp('windowChair', dawn ? 0 : 1);
          /* (build 13, R41; R52: the morning's trains running again: one slides into Aljunied station along its platform on the
             café's side as he sits at the window, its stop 7 s into the shot; the timetable's own train, laid by the film's clock) */
          { const tt = dawn ? 26 + (t - T.window - 7) : null; if (WORLD.trainFilm) { WORLD.trainFilm(tt); WORLD.trainsAt(tt); } }
          /* the amulet, then the parcel on the table, then the parcel up on the top shelf */
          if (t < T.wrap + 1.3) { WORLD.parcelAt('none'); WORLD.amuletAt('table'); } else WORLD.parcelAt(t < T.shelf ? 'table' : 'top');
          darrenSits(t, [[T.dr52ea1, SECS.dr52ea1], [T.dr52ea2, SECS.dr52ea2]], t >= T.sleep ? 1 : 0, T.sleep);   // (R74: asleep on the cut to him asleep)
          f1Track(t, keys);
          /* his phone: the message typed and sent, Pho's voice note under it */
          /* (R62, 7 Dec 2026: typed over 2.45 s, the keyboard's taps under it (y_endings.js u52ptype): the last letter lands on
             the last tap, sent at 2.6) */
          if (t >= T.msg - 0.3 && t < T.ph52ea1 + 2.2) {
            const n = Math.floor(MSG_A.length * c01((t - T.msg) / 2.45)), sent = t >= T.msg + 2.6, down = smo(c01((t - T.ph52ea1 - 1.2) / 0.9));
            phone2At(true, 0.02, -0.11 - 0.22 * (1 - smo(c01((t - T.msg + 0.3) / 0.6))) - 0.36 * down, -0.42, false, 0.2);
            phone2Screen('message', { name: 'Grandmaster Pho', text: MSG_A.slice(0, Math.max(1, n)), sub: t >= T.ph52ea1 - 0.5 ? '▶  Voice message  0:10' : sent ? '' : '', clock: '11:22' });
          } else phone2At(false);
          f1Levels();
        },
        end() { F1.film = ''; phone2Off(); WORLD.parcelAt('none'); }
      };
    }

    /* B · "Go back to the one who made it and settle it yourself." */
    function endB(T) {
      const keys = [
        { t: 0, name: 'table', eye: TABLE_EYE, at: [TABLE.x + 0.35, 0.92, TABLE.z], fp: 50, fd: 42, cut: true },
        /* Darren's phone on the table, on speaker */
        { t: T.dial, name: 'speaker', eye: [TABLE.x - 0.35, 1.08, TABLE.z + 0.12], at: [TABLE.x + 0.1, 0.76, TABLE.z - 0.12], fp: 36, fd: 30, cut: true },
        { t: T.pho, name: 'speaker2', eye: [TABLE.x - 0.33, 1.06, TABLE.z + 0.1], at: [TABLE.x + 0.1, 0.76, TABLE.z - 0.12], fp: 34, fd: 28 },
        /* his own phone: Pho */
        { t: T.pho, name: 'pho', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [50, 42], [-0.10, -0.15], [0.26, 0.26]), fp: 50, fd: 42, cut: true },
        { t: T.back, name: 'pho2', eye: TABLE_EYE, at: faceStand(TABLE_EYE, DEYES, [48, 39], [-0.09, -0.14], [0.26, 0.26]), fp: 48, fd: 39 },
        /* Darren calls the maker back */
        { t: T.back, name: 'darren', eye: [TABLE_EYE[0] + 0.1, 1.17, TABLE_EYE[2] + 0.05], at: DHEAD, fp: 50, fd: 36, cut: true },   // (R28's checks: fp 40 and 37 before, fd 33 and 31; HOLDHEAD)
        { t: T.after, name: 'darren2', eye: [TABLE_EYE[0] + 0.14, 1.17, TABLE_EYE[2] + 0.05], at: DHEAD, fp: 48, fd: 34 },
        /* the table: the phone dark, the amulet still on it */
        { t: T.after, name: 'after', eye: TABLE_EYE, at: [TABLE.x + 0.45, 0.99, TABLE.z], fp: 54, fd: 45, cut: true },
        { t: T.end, name: 'after2', eye: [TABLE_EYE[0] + 0.05, 1.17, TABLE_EYE[2]], at: [TABLE.x + 0.45, 0.99, TABLE.z], fp: 51, fd: 43 }
      ];
      const DP = () => phoneObj('darren');
      return {
        begin(api, s) { F1.s = s; F1.film = 'endB'; F1.lit = ''; F1.api = api; noHands(); endBase(); if (WORLD.clock) WORLD.clock('11:20');
          const g = DP().g; g.position.set(TABLE.x + 0.14, WORLD.SET.table + 0.0045, TABLE.z - 0.16); g.rotation.set(-Math.PI / 2, 0, 1.9 + Math.PI); g.visible = true; },
        frame(t) {
          xtraFilm('endB', t);
          noHands();
          f1Look('CAFE');
          darrenSits(t, [[T.dr52eb1, SECS.dr52eb1], [T.dial, 1.2]]);
          /* Darren's phone on the table: ringing out to the maker, then on the call, then again, then dark */
          const st = t < T.dial ? 'dark' : t < T.am52eb1 ? 'calling' : t < T.am52eb1 + SECS.am52eb1 + 0.3 ? 'live' : t < T.back ? 'dark' : t < T.am52eb2 + SECS.am52eb2 + 0.3 ? (t < T.dr52eb1 - 0.2 ? 'calling' : 'live') : 'dark';
          phone2Screen(st, { name: 'Master', initials: 'M', sub: st === 'live' ? 'On speaker' : 'Calling…', step: Math.floor(((t * 1.3) % 1) * 8), clock: '11:21' }, 'darren');
          f1Track(t, keys);
          /* his phone: Pho calling, answered */
          /* (R48's debug: it rose from inside the frame's foot and vanished 0.3 s before the cut; now it comes up from under
             the frame and is lowered out of it as the call ends, as a hand does) */
          if (t >= T.pho - 0.2 && t < T.back - 0.3) {
            phone2At(true, 0.02, -0.11 - 0.22 * (1 - smo(c01((t - T.pho + 0.2) / 0.5))) - 0.36 * smo(c01((t - T.back + 0.8) / 0.5)), -0.43, false, 0.2);
            /* (31 Dec 2026, Chad's R385: he spoke here for nine seconds out of a black screen with only his name on it: a video call as every other of that night, he in his room as his own phone sees him) */
            f2Speak(cast.pho, t, PHO_REST, [[T.ph52eb1, SECS.ph52eb1, 'Sitting_Answering_Questions', 0.6]]); f1Show(cast.pho, true);
            if (t < T.ph52eb1 - 0.3) phone2Screen('incoming', { name: 'Grandmaster Pho', sub: 'Incoming video call…', step: Math.floor(((t * 1.3) % 1) * 8), clock: '11:22' });
            else phone2Screen('video', { name: 'Grandmaster Pho', clock: callClock(t - T.ph52eb1 + 0.3) });
          } else phone2At(false);
          f1Levels();
        },
        end() { F1.film = ''; phone2Off(); const D = PHONES.darren; if (D && D.g) D.g.visible = false; }
      };
    }

    /* C · "Just throw it away." */
    /* (R115) u52lidrat's own bursts (the strongest 20 ms frames' onsets in its file, in seconds from its cue at T.drop + 0.6):
       each lifts the shut lid a few degrees and lets it drop, as something pushing from inside would */
    const LIDRAT = [0.06, 0.28, 1.84, 2.26, 2.58];
    function lidRat(s) { let k = 0; for (const b of LIDRAT) { const u = s - b; if (u >= 0 && u < 0.16) k = Math.max(k, 0.05 * Math.sin(Math.PI * u / 0.16)); } return k; }
    /* (R115) the lane lamp catching from the cold gust on: in steps of a fourteenth of a second, a hash of the step deciding
       whether it is dipped (often in the first 2.6 s of the pressure, now and then after it) */
    const flickH = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    let cLane = 1;                                                                  // (the lane lamp's level the film last set)
    function laneFlick(t) { if (t < T52C.press - 0.1 || t >= T52C.fetch) return 1; const n = Math.floor((t - T52C.press + 0.1) * 14), w = t < T52C.press + 2.6 ? 0.45 : 0.12;
      return flickH(n) < w ? Math.round((0.2 + 0.35 * flickH(n + 97)) * 20) / 20 : 1; }
    let T52C = null;
    function endC(T) {
      T52C = T;
      const BIN = { x: 0.35, z: LANE.z1 - 0.5 }, DLANE = { x: 1.0, z: LANE.z1 - 1.05 };
      const LANEEYE = [-0.1, GY_LANE + 1.55, LANE.z1 - 2.7];
      const keys = [
        /* the back lane under its one lamp: Darren at the bin */
        { t: 0, name: 'lane', eye: LANEEYE, at: [0.82, GY_LANE + 1.1, BIN.z - 0.4], fp: 56, fd: 45, cut: true },
        { t: T.drop - 0.75, name: 'lane2', eye: [LANEEYE[0] + 0.05, LANEEYE[1], LANEEYE[2] + 0.2], at: [0.78, GY_LANE + 1.05, BIN.z - 0.35], fp: 52, fd: 42 },
        /* (build 4) the drop, close: into the open bin from above its front, the amulet falling in from over the frame and the
           lid coming down on it (R17: his hand out of the picture) */
        { t: T.drop - 0.75, name: 'drop', eye: [BIN.x - 0.55, GY_LANE + 2.05, BIN.z - 1.05], at: [BIN.x, GY_LANE + 1.0, BIN.z], fp: 46, fd: 38, cut: true },
        { t: T.press, name: 'drop2', eye: [BIN.x - 0.5, GY_LANE + 1.98, BIN.z - 0.97], at: [BIN.x, GY_LANE + 1.0, BIN.z], fp: 44, fd: 36 },
        /* the pressure: the lens trembling, closing in on him */
        { t: T.press, name: 'press', eye: [LANEEYE[0] + 0.15, LANEEYE[1], LANEEYE[2] + 0.45], at: [DLANE.x - 0.05, GY_LANE + 1.5, DLANE.z], fp: 42, fd: 35, cut: true },
        { t: T.dr52ec2 - 0.4, name: 'press2', eye: [LANEEYE[0] + 0.24, LANEEYE[1] - 0.015, LANEEYE[2] + 0.62], at: [DLANE.x - 0.05, GY_LANE + 1.51, DLANE.z], fp: 39, fd: 33 },
        /* (R115) Darren close as he is sick, three-quarters before him (his face toward the bin) */
        { t: T.dr52ec2 - 0.4, name: 'sick', eye: [DLANE.x - 1.25, GY_LANE + 1.62, DLANE.z + 0.13], at: [DLANE.x, GY_LANE + 1.58, DLANE.z], fp: 40, fd: 32, cut: true },
        { t: T.fetch, name: 'sick2', eye: [DLANE.x - 1.15, GY_LANE + 1.62, DLANE.z + 0.12], at: [DLANE.x, GY_LANE + 1.58, DLANE.z], fp: 38, fd: 31 },
        /* it comes back up out of the bin */
        { t: T.fetch, name: 'bin', eye: [BIN.x + 0.85, GY_LANE + 1.55, BIN.z - 0.35], at: [BIN.x, GY_LANE + 1.15, BIN.z], fp: 42, fd: 35, cut: true },
        { t: T.call, name: 'bin2', eye: [BIN.x + 0.8, GY_LANE + 1.55, BIN.z - 0.32], at: [BIN.x + 0.2, GY_LANE + 1.35, BIN.z - 0.1], fp: 44, fd: 36 },
        /* Pho on the phone, the lane behind it */
        { t: T.call, name: 'call', eye: [DLANE.x - 0.35, GY_LANE + 1.6, DLANE.z - 1.25], at: [DLANE.x, GY_LANE + 1.4, DLANE.z], fp: 50, fd: 42, cut: true },
        { t: T.shelf, name: 'call2', eye: [DLANE.x - 0.33, GY_LANE + 1.6, DLANE.z - 1.15], at: [DLANE.x, GY_LANE + 1.42, DLANE.z], fp: 47, fd: 39 },
        /* inside: on the top shelf, away from everything */
        { t: T.shelf, name: 'shelf', eye: [-1.35, 1.55, -3.95], at: [SHELF.x + 0.02, 1.83, -4.81], fp: 30, fd: 25, cut: true },
        { t: T.bench, name: 'shelf2', eye: [-1.4, 1.57, -4.02], at: [SHELF.x + 0.02, 1.83, -4.81], fp: 27, fd: 23 },
        /* (R115) Darren on the bench, awake and still shaking: from where the sleep's shot sees him, a little nearer (across the
           table from his chair was too near: his head cut, his talking hands big on the table) */
        { t: T.bench, name: 'bench', eye: [0.7, 1.42, -0.82], at: [DARREN_SIT.x - 0.05, 1.0, DARREN_SIT.z], fp: 44, fd: 36, cut: true },
        { t: T.sleep, name: 'bench2', eye: [0.78, 1.41, -0.86], at: [DARREN_SIT.x - 0.05, 1.0, DARREN_SIT.z], fp: 42, fd: 35 },
        /* Darren on the bench, asleep at last (cut in the dip to black: a later hour) */
        { t: T.sleep, name: 'sleep', eye: [0.45, 1.5, -0.6], at: [DARREN_SIT.x - 0.1, 0.85, DARREN_SIT.z], fp: 46, fd: 38, cut: true },
        { t: T.end, name: 'sleep2', eye: [0.5, 1.5, -0.66], at: [DARREN_SIT.x - 0.1, 0.85, DARREN_SIT.z], fp: 43, fd: 36 }
      ];
      return {
        begin(api, s) { F1.s = s; F1.film = 'endC'; F1.lit = ''; F1.api = api; noHands(); endBase(); WORLD.amuletAt('none'); if (WORLD.clock) WORLD.clock('11:25'); cLane = 1; WORLD.light('lane', null); },
        frame(t) {
          xtraFilm('endC', t);
          noHands();
          const lane = t < T.shelf;
          f1Look(lane ? 'LANE' : 'CAFE');
          if (WORLD.clock) WORLD.clock(t >= T.sleep ? '1:40' : '11:30');
          WORLD.amuletAt(lane ? 'none' : 'top');
          /* (R126, 10 Dec 2026: "there is a door that swings out that clips into darren. No need to have that swing": the back
             door they came out by stands shut from the first frame; its swing (R115) and the sound that went with it are gone) */
          if (WORLD.backDoor) WORLD.backDoor(0);
          /* (R115) the lane's one lamp catching as the cold comes (its painted light and pools dipped by WORLD.light, a pure
             function of the film's clock; set only when it changes, and given back) */
          { const k = lane ? laneFlick(t) : 1; if (k !== cLane) { WORLD.light('lane', k === 1 ? null : k); cLane = k; } }
          if (lane) { if (t < T.call) darrenStands(t, DLANE.x, DLANE.z, BIN.x, BIN.z); else darrenStands(t, DLANE.x, DLANE.z, DLANE.x - 0.3, DLANE.z - 2); }
          else {
            /* (R115) awake on the bench and still shaking, saying so (a tremor of millimetres on his whole body, never a bone
               bent: the hands' rule), then asleep from the dip to black on */
            darrenSits(t, [], t >= T.sleep ? 1 : 0, T.sleep);                    // (his rest as he says it, weak: no talking take's hands; v35.0: asleep ON the cut: two pictures before it his hands were thrown 30 cm in front of the lens)
            const P = cast.darren;
            if (P && P.ready && t >= T.bench - 0.3 && t < T.sleep) { P.group.position.x += 0.0028 * Math.sin(t * 43.0); P.group.position.z += 0.0022 * Math.sin(t * 37.0 + 1.3); }
          }
          /* the pressure: the picture pressed in from the edges, the lens trembling with it */
          const pr = f1Env(t, T.press, T.fetch + 0.8, 0.8, 1.2);
          if (kit && kit.press) kit.press(0.55 * pr, { cine: true });
          f1Track(t, keys);
          if (pr > 0.001) { yaw.position.x += 0.004 * pr * Math.sin(t * 37.0); yaw.position.y += 0.003 * pr * Math.sin(t * 29.0 + 1.0); }
          /* the amulet: dropped into the bin and coming back up out of it (it floats: R17). Build 4: the bin's lid (its own
             mesh on a hinge, b_world's binLidSplit) stands open in the lane; in the close shot into the bin the amulet falls in from
             above the frame, the lid comes down on it (u52bin at T.drop + 0.35, as the sound was written), and at the cut to the
             bin again (T.fetch) the lid is open and it rises out through the open top. It went through the shut lid before */
          const lidU = c01((t - T.drop - 0.05) / 0.3);                     // (the lid falling shut: faster as it goes)
          /* (R115) shut, it knocks by itself on u52lidrat's own bursts (LIDRAT); at the fetch it is flipped open again on
             u52binopen's knock (its sound at T.fetch + 0.1, the knock 0.3 s in) */
          if (WORLD.binLid) WORLD.binLid(!lane ? 0 : t < T.drop + 0.05 ? 1 : t < T.fetch + 0.1 ? (1 - lidU * lidU) + lidRat(t - T.drop - 0.6) : smo(c01((t - T.fetch - 0.1) / 0.3)));
          const a = things.amulet;
          if (a && lane) {
            /* (R48's debug: after the drop it was taken away, and came back 0.4 s into the fetch's shot in the air over the bin;
               now it lies where it fell, in the bin, and rises out of it from there) */
            if (t >= T.drop - 0.55 && t < T.fetch + 0.3) { const u = c01((t - T.drop + 0.55) / 0.5); a.visible = true; a.position.set(BIN.x + 0.03, GY_LANE + 1.75 - 1.4 * u * u, BIN.z - 0.02); a.rotation.set(0.5 * u, 1.2, 0.3 * u); }
            else if (t >= T.fetch + 0.3 && t < T.call) { const u = smo(c01((t - T.fetch - 2.0) / 1.4)); a.visible = true; a.position.set(BIN.x + 0.03 + 0.37 * u, GY_LANE + 0.35 + 1.07 * u, BIN.z - 0.02 - 0.18 * u); a.rotation.set(0.5 * (1 - u), 1.2 + 0.4 * u, 0.3 * (1 - u)); }
            else a.visible = false;
          }
          /* (R115) on the top board: set down there, its click as it comes to rest (u52case at T.shelf + 1.26, the click 0.34 s in) */
          if (a && !lane) { const u = smo(c01((t - T.shelf - 0.6) / 1.0)); a.position.y += 0.12 * (1 - u); }
          /* his phone to Pho: (R115) a VIDEO call as the night's call was, ringing out to Thailand, then Pho live in his room as
             his own phone sees him (phvDraw), the lane behind it; lowered as he answers */
          if (t >= T.call - 0.2 && t < T.shelf - 0.2) { phone2At(true, 0.02, -0.115 - 0.22 * (1 - smo(c01((t - T.call + 0.2) / 0.5))) - 0.36 * smo(c01((t - T.shelf + 0.7) / 0.5)), -0.45, false, 0.18);
            if (t < T.call + 1.4) phone2Screen('calling', { name: 'Grandmaster Pho', initials: 'GP', sub: 'Video calling…', step: Math.floor(((t * 1.3) % 1) * 8), clock: '11:31' });
            else phone2Screen('video', { name: 'Grandmaster Pho', clock: callClock(t - T.call - 1.4) }); }
          else phone2At(false);
          if (t < T.shelf) f1Show(cast.pho, true);      // (whatever was on before this film: he is there when the phone shows him)
          if (t < T.shelf) f2Speak(cast.pho, t, PHO_REST, [[T.ph52ec1, SECS.ph52ec1, 'Sitting_Answering_Questions', 0.6]]);
          f1Levels();
        },
        end() { F1.film = ''; phone2Off(); if (kit && kit.press) kit.press(0); if (WORLD.binLid) WORLD.binLid(0); if (WORLD.backDoor) WORLD.backDoor(0); WORLD.light('lane', null); cLane = 1; }
      };
    }

    /* (R116, 9 Dec 2026: "Option d , when player runs back to the shop, it should have a more natural camera shake and bob that looks
       like running"): HIS HEAD AS A RUNNER'S, in time with the running feet heard. RUN_STEPS are u52run's own footfalls, read off
       its file (the strongest strikes of its 20 ms envelope, every 0.30 to 0.32 s: a sprint's 3.2 steps a second), in seconds
       from the sound's start, which is the run shot's (cued at T.run). At each footfall the head drops to its lowest just after it
       (the knee taking the weight), with a jolt as the foot lands; the push-off lifts it to its highest in the flight between;
       it sways toward the foot it stands on, a step to the left and a step to the right, rolling with the sway; a small nod at
       each landing; the hands' small unsteadiness on top. Laid on the shot's own track as offsets in the lens's own frame, eased
       in over its first quarter second and out before the cut: a smooth function of the film's clock (v6.4), and nothing kept
       between frames (f1Track writes the lens whole every frame). Then at the glass, out of breath: the chest heaving, slower,
       dying away */
    const RUN_STEPS = [0.045, 0.339, 0.659, 0.978, 1.292, 1.581, 1.901, 2.200, 2.509, 2.819, 3.123, 3.432, 3.737, 4.026];
    const _rbF = new THREE.Vector3(), _rbR = new THREE.Vector3();
    function runHead(s, dur) {
      const S = RUN_STEPS; let i = 0; while (i < S.length - 1 && s >= S[i + 1]) i++;
      const pre = s < S[0], a = pre ? S[0] - 0.31 : S[i], b = pre ? S[0] : (i < S.length - 1 ? S[i + 1] : S[i] + 0.31);
      const u = c01((s - a) / Math.max(0.05, b - a)), side = ((pre ? i + 1 : i) & 1) ? 1 : -1, since = s - a;
      const env = smo(c01(s / 0.25)) * (1 - smo(c01((s - dur + 0.12) / 0.12)));
      const up = -0.030 * Math.cos(2 * Math.PI * (u - 0.12)) - 0.012 * Math.exp(-since / 0.035) * (1 - Math.exp(-since / 0.008));
      const lat = 0.022 * side * Math.sin(Math.PI * u), fwd = 0.010 * Math.sin(2 * Math.PI * (u - 0.2));
      const roll = 0.021 * side * Math.sin(Math.PI * u + 0.3), nod = -0.013 * Math.exp(-since / 0.06) + 0.004 * Math.cos(2 * Math.PI * (u - 0.12));
      const sway = 0.007 * side * Math.sin(Math.PI * u), shake = 0.0022 * Math.sin(s * 45.9) + 0.0016 * Math.sin(s * 69.7 + 1.3);
      const yw = yaw.rotation.y;
      _rbF.set(-Math.sin(yw), 0, -Math.cos(yw)); _rbR.set(Math.cos(yw), 0, -Math.sin(yw));
      yaw.position.addScaledVector(_rbR, lat * env).addScaledVector(_rbF, fwd * env); yaw.position.y += up * env;
      yaw.rotation.y += (sway + 0.6 * shake) * env; pitch.rotation.x += (nod + shake) * env; camera.rotation.z += roll * env;
    }
    function breathHead(s) {
      const env = smo(c01(s / 0.2)) * Math.exp(-s / 3.0), w = 2 * Math.PI * s / 1.05;
      yaw.position.y += -0.012 * Math.cos(w) * env; pitch.rotation.x += 0.008 * Math.sin(w) * env;
    }

    /* D · "Leave it to me. I'll challenge it myself, right now." (R75, 7 Dec 2026: "option 4 should not be to keep it, but to
       challenge the amulet directly yourself as the player, thats why it caused darren to faint after player leaves the
       shop": it opens on his challenge to the amulet on the table, and the rest is what that brought on Darren) */
    function endD(T) {
      /* (R52: the real stop, 81011 on Sims Avenue round the corner, 51 m east of the junction with Lorong 25A: he waits on its
         pavement past the shelter's west end, clear of its posts, looking back along Sims Avenue to the junction, where a bus would
         come from and where he will run back round the corner) */
      const tB = simsAlong(BUS.x, BUS.z), STP = simsAt(tB - 3.4, SIMS.half + 1.3), JN = simsAt(-4, 1.5);
      const STOP = [STP[0], GY_KERB + 1.62, STP[1]];
      const DFLOOR = { x: -1.35, z: -3.45 };
      let dLit = false;                                                              // (R75: the counter's lamp is the film's while it catches)
      const keys = [
        /* (R75) HIS CHALLENGE: the amulet on the table between them, close, from his chair, as he says it ("Whatever you are,
           leave him alone."); the push, closer in, the picture pressing in from its edges and the lamp over the counter
           catching; the snap, and the café still again over it a moment before Darren speaks */
        { t: 0, name: 'chal', eye: [TABLE.x - 0.32, 1.05, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 36, fd: 30, cut: true },
        { t: T.push, name: 'chal2', eye: [TABLE.x - 0.31, 1.04, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 33, fd: 27.5 },
        { t: T.hit, name: 'chal3', eye: [TABLE.x - 0.3, 1.03, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 29, fd: 24 },
        { t: T.hit + 0.8, name: 'chal4', eye: [TABLE.x - 0.3, 1.03, TABLE.z - 0.05], at: [TABLE.x + 0.06, 0.76, TABLE.z + 0.05], fp: 28.5, fd: 23.6 },
        /* "Eh... is it gone? Feels lighter already.": Darren at the table */
        { t: T.hit + 0.8, name: 'table', eye: [TABLE_EYE[0] + 0.1, 1.17, TABLE_EYE[2] + 0.05], at: DHEAD, fp: 48, fd: 36, cut: true },   // (R28's checks: fp 40 and fd 33 before; HOLDHEAD)
        /* kept by the till: back on its shelf */
        { t: T.hang, name: 'shelf', eye: [-1.2, 1.45, -3.5], at: [SHELF.x + 0.02, 1.45, -4.6], fp: 36, fd: 30, cut: true },
        { t: T.leave, name: 'shelf2', eye: [-1.25, 1.46, -3.58], at: [SHELF.x + 0.02, 1.45, -4.6], fp: 33, fd: 28 },
        /* out of the door onto the empty street: down Lorong 25A's five-foot way toward Sims Avenue (R52: the lens in the way's middle,
           clear of its piers, which stand at its kerb side from z 4.56) */
        { t: T.leave, name: 'out', eye: [2.2, GY_WAY + 1.58, 3.85], at: [40.0, 1.6, 4.1], fp: 60, fd: 50, cut: true },
        { t: T.stop, name: 'out2', eye: [4.2, GY_WAY + 1.6, 3.85], at: [42.0, 1.6, 4.1], fp: 58, fd: 48 },
        /* the bus stop round the corner on Sims Avenue, the cold */
        { t: T.stop, name: 'stop', eye: STOP, at: [JN[0], 1.4, JN[1]], fp: 56, fd: 46, cut: true },
        { t: T.ring, name: 'stop2', eye: [STOP[0] + 0.06, STOP[1] - 0.02, STOP[2] + 0.08], at: [JN[0], 1.4, JN[1]], fp: 50, fd: 42 },
        { t: T.run, name: 'stop3', eye: [STOP[0] + 0.07, STOP[1] - 0.02, STOP[2] + 0.1], at: [JN[0], 1.4, JN[1]], fp: 49, fd: 41 },
        /* running back round the corner and up Lorong 25A's five-foot way, the station's long lit roof at the street's end */
        { t: T.run, name: 'run', eye: [32.0, GY_WAY + 1.6, 3.9], at: [-12, 2.4, 4.1], fp: 60, fd: 50, cut: true, ease: 'lin' },
        { t: T.glass, name: 'run2', eye: [6.0, GY_WAY + 1.6, 3.9], at: [-12, 2.4, 4.1], fp: 60, fd: 50, ease: 'lin' },
        /* through the glass: Darren on the floor by the till */
        { t: T.glass, name: 'glass', eye: [-1.15, GY_WAY + 1.6, 4.3], at: [DFLOOR.x - 0.1, 0.35, DFLOOR.z], fp: 40, fd: 33, cut: true },
        { t: T.inside, name: 'glass2', eye: [-1.17, GY_WAY + 1.58, 4.0], at: [DFLOOR.x - 0.1, 0.3, DFLOOR.z], fp: 36, fd: 30 },
        /* inside, at his side: his phone held to him, Pho's murmur */
        { t: T.inside, name: 'inside', eye: [DFLOOR.x - 0.1, 1.0, DFLOOR.z + 0.62], at: [DFLOOR.x - 0.5, 0.16, DFLOOR.z - 0.02], fp: 48, fd: 40, cut: true },
        { t: T.zv52ed1, name: 'inside2', eye: [DFLOOR.x - 0.14, 0.95, DFLOOR.z + 0.55], at: [DFLOOR.x - 0.52, 0.16, DFLOOR.z - 0.02], fp: 44, fd: 37 },
        { t: T.end, name: 'inside3', eye: [DFLOOR.x - 0.16, 0.93, DFLOOR.z + 0.52], at: [DFLOOR.x - 0.52, 0.16, DFLOOR.z - 0.02], fp: 42, fd: 35 }
      ];
      return {
        begin(api, s) { F1.s = s; F1.film = 'endD'; F1.lit = ''; F1.api = api; noHands(); endBase(); if (WORLD.clock) WORLD.clock('11:20'); dLit = true; },
        frame(t) {
          xtraFilm('endD', t);
          noHands();
          const out = t >= T.leave && t < T.glass;
          f1Look(out || t >= T.glass && t < T.inside ? 'STREET' : 'CAFE');
          WORLD.amuletAt(t < T.hang ? 'table' : 'shelf');
          /* (R75) THE PUSH, a function of the film's clock: the picture pressed in from its edges as he pushes (to 0.55 over
             the push, let go in 0.4 s at the snap), and the lamp over the counter catching for two seconds of it (the play's
             own flicker, its pools dipped by WORLD.light, given back after) */
          { const pr = smo(c01((t - T.push) / 3.2)) * (1 - smo(c01((t - T.hit) / 0.4)));
            if (kit && kit.press) kit.press(0.55 * pr, { cine: true });
            const ft = t - T.push - 0.9, on = ft >= 0 && ft < 2.0;
            if (on) { const k = 0.25 + 0.75 * (Math.sin(ft * 37) > 0.2 ? 1 : 0.15) * (0.6 + 0.4 * Math.sin(ft * 11.3)); WORLD.light('counter', Math.max(0.12, Math.min(1, k))); dLit = true; }
            else if (dLit) { WORLD.light('counter', null); dLit = false; } }
          if (WORLD.frontDoor) WORLD.frontDoor(f1Env(t, T.leave - 0.3, T.leave + 1.2, 0.3, 0.5) + f1Env(t, T.inside - 0.4, T.inside + 1.0, 0.3, 0.5));
          if (t < T.hang) darrenSits(t, [[T.dr52ed1, SECS.dr52ed1]]);
          else if (t < T.glass) { const P = cast.darren; if (P) f1Show(P, false); }
          else { darrenLies(t, DFLOOR.x, DFLOOR.z, Math.PI / 2, t < T.free + 0.45); faceTaken(1 - smo(c01((t - T.free - 0.25) / 0.35)), lidsShut(t, T.free + 0.25, T.free + 0.75, 0.45, 0.9)); }   // (R58: his eyes his own at T.free, with no whisper now; v34.0: behind his shut lids, as in the call)
          /* the cold at the stop */
          const cold = f1Env(t, T.cold, T.run, 0.8, 0.4);
          if (kit && kit.chill) kit.chill(0.6 * cold, { cine: true });
          f1Track(t, keys);
          /* (R116) the run back: his head as a runner's; at the glass, out of breath */
          if (t >= T.run && t < T.glass) runHead(t - T.run, T.glass - T.run);
          else if (t >= T.glass && t < T.inside) breathHead(t - T.glass);
          /* (R116) Grandmaster Pho in his room, alive on the video call (his own phone's camera draws him there: phvDraw) */
          if (t >= T.inside) f1Show(cast.pho, true);
          if (t >= T.inside) f2Speak(cast.pho, t, PHO_REST, [[T.ph52ed1, SECS.ph52ed1, 'Sitting_Answering_Questions', 0.6], [T.ph52ed2, SECS.ph52ed2, 'Sitting_Answering_Questions', 0.6]]);
          /* his phone: Darren calling at the stop; held to Darren on the floor while Pho murmurs */
          /* (R48's debug: the phone came up from 7 cm inside the frame's foot, and went 0.2 s before the cut to the run, then came
             and went at his side in the middle of a shot: each now rises in from under the frame and goes on the cut or down out
             of it, as a hand brings a phone up and lowers it: v24.12) */
          if (t >= T.ring - 0.2 && t < T.run) { phone2At(true, 0.02, -0.11 - 0.2 * (1 - smo(c01((t - T.ring + 0.2) / 0.5))), -0.43, false, 0.2);
            /* (R117: and once the line drops, the call's end on its screen) */
            phone2Screen(t < T.dr52ed2 - 0.3 ? 'incoming' : 'live', { name: 'Darren', initials: 'D', sub: t < T.dr52ed2 - 0.3 ? 'Incoming call…' : t < T.drop ? 'On a call' : 'Call ended', step: Math.floor(((t * 1.3) % 1) * 8), clock: '11:41' }); }
          /* (R116, 9 Dec 2026: "when the phone call to pho shows up, the screen is black, it should have something on the screen": it
             was held out to Darren, its back to the lens. Now a VIDEO call, the phone up before him, its screen to him: ringing out
             to Thailand, then Pho live in his room as his own phone sees him, Darren on the floor beyond it) */
          else if (t >= T.inside + 0.3 && t < T.zv52ed1) { const up = smo(c01((t - T.inside - 0.3) / 0.5)) * (1 - smo(c01((t - T.zv52ed1 + 0.6) / 0.6)));
            phone2At(true, 0.02, -0.115 - 0.22 * (1 - up), -0.45, false, 0.18);
            if (t < T.murmur) phone2Screen('calling', { name: 'Grandmaster Pho', initials: 'GP', sub: 'Video calling…', step: Math.floor(((t * 1.3) % 1) * 8), clock: '11:46' });
            else phone2Screen('video', { name: 'Grandmaster Pho', clock: callClock(t - T.murmur) }); }
          else phone2At(false);
          f1Levels();
        },
        end() { F1.film = ''; phone2Off(); if (kit && kit.chill) kit.chill(0); if (kit && kit.press) kit.press(0); WORLD.light('counter', null); dLit = false; if (WORLD.frontDoor) WORLD.frontDoor(0); }
      };
    }
    const END_PICS = { A: endA, B: endB, C: endC, D: endD };
    function picEnd(k, T) { return END_PICS[k](T); }

    /* ================================================================ WHAT THE OTHER PIECES TAKE FROM HERE */
    const FILMSAPI = {
      films: { open: picOpen, turn: picTurn, call: picCall, teach: picTeach },
      end: picEnd,
      helpers: { track: f1Track, look: f1Look, lens: f1Lens, aim: f1Aim, levels: f1Levels, head: f1Head, show: f1Show, bone: f1Bone, run: f1Run, env: f1Env, tilt: f1Tilt, floatAt: FLOAT52 },
      state: () => ({ film: F1.film, shot: F1.shot, look: F1.lit }),
      /* (the films' probe handle: tools/probes/e5c2films.mjs reads every person and the shot) */
      people: () => people, shot: () => F1.shot
    };
