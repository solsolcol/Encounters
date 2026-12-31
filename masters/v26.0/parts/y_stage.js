    /* ================================================================ THE FILMS' PICTURES (M6: each film's shots are
       written here; the cues are below the build) */
    /* Every film is HIS EYES (the grown Master Zavier is never seen: CLAUDE.md, v24.56): the lens stands where he
       kneels or stands, narrows and pans, and never moves through the people (the plan's §7). Every picture is a pure
       function of the film's clock (v6.4): people are POSED at the moment the clock asks for (pose), a look is laid on
       at once (lookNow), a throw of petals is where its age puts it (burstAt), so a seek, a skip and a slow phone land
       on the same picture. Whatever a film changes in the world is put back by the play that follows it (lineBegin,
       dawnBegin, toldBegin stage everything again), so a film skipped leaves what a film played leaves (v24.12). */
    const FL = { key: '', api: null, once: new Set(), must: null, lit: '', bursts: {}, vf: null, throwAt: null, throwPho: null, throwHall: null, shot: '', sky: null, bai: false, wai: false, waiPos: null, waiQ: null, faces: {}, openK: 0, openOut: 0, litE: -1, litA: -1, goldMin: 0, tabled: false, rest0: null };
    const PLAY_FOV = camera.fov;                                              // the lens play is seen through (a film that ends in the clear ends on it)
    const _ffv = new THREE.Vector3();
    function fLook(name, secs = 0) { if (FL.lit !== name) { FL.lit = name; look(name, secs); } }
//@@COPY 3546-3559 :: function onceAt(id, t, at, fn, span = 1.5)
//@@COPY 3874-3874 :: function shot(eye, at, fPhone, fDesk, roll = 0)
//@@COPY 3883-3940 :: const FIT = { x: 0.84, y: 0.8, max: 74 };
    const E0 = [PLACE.x, KNEEL.y, PLACE.z];                                   // his eye, kneeling at his place
    /* (v26.16, the last round's sweep: as he turns to Ton his eye leans 18 cm to his right. From E0 itself the red banner
       beyond Ton stood straight up out of the top of his head, on a phone and a desktop alike: Ton 1.1 m off and the banner
       some fifteen, the lean moves one against the other by nine degrees) */
    const E0T = [PLACE.x, KNEEL.y, PLACE.z - 0.18];
    const E2 = [-5.0, EYE, -1.55];                                            // his eye, standing among the people before the west tent
    /* the festival's second half: those who go up (the woman before the hermit in brown, the man before the hermit in
       the yellow shawl), her bai sri raised and then set down at her left knee, and where he is to see each: at the
       north end of the masters' row, kneeling among those who wait, the two of them side on (PN: from standing height
       the lens looked down on the tops of two heads); beside the yellow hermit's sofa, standing, onto the man's face
       (PM) */
    /* (v26.8, Chad, 13 Nov 2026: "the arms of the female, and the arms of the brown lersi dont look very natural and abit
       awkward while holding the bai sri". Measured: the bowl's grip stood at 0.81 m, 0.5 m before her shoulders (0.76 m),
       so her arms went out dead straight; the hermit folded so far forward to reach it that his head (0.92 m) stood under
       his own hands. Photograph 5, the real one: the bowl raised above the kneeling man's bowed head, about 0.3 m before
       his face, his elbows bent near a right angle and his forearms rising steeply to it, his palms under it and his
       fingers spread up its sides; the seated master upright, his arms reaching forward to it at his chest. That kneeler
       kneels upright, his hips over his knees; she sits back on her heels, her head 0.25 m lower, and the master's chest
       is where it was: lifted to the top of her head (tried first), the bowl put the hermit's hands over his own
       shoulders and his face behind his arms (photographed). So it stands between the two, 0.31 m before her face with
       its foot at her chin: her elbows bend about 100 degrees, her forearms rising to it, and his hands meet it at his
       chin with a lean of about ten degrees) */
    const GO_A = [-9.16, -2.2], GO_B = [-9.15, 5.0], BAI_UP = [-9.53, 0.80, -2.2], BAI_DOWN = [-9.5, 0.012, -1.76];
    const PN = [-9.9, 1.08, -4.5], PM = [-10.4, EYE, 3.6];
    /* and where he stands for the man in white: 7.5 m before the bench, on the line that passes between Ton and those
       who wait their turn (measured in the bench's own frame against every seat of the `bless` formation) */
    const E3 = (() => { const [x, z] = benchAt(-0.22, 7.5); return [x, EYE, z]; })();
    const FILMS = {};

    /* ---------------------------------------------------------------- THE FESTIVAL (§4.1 P3; its clock: FEST)
       The dance, watched from where he kneels; a cut; those who go up at the west tent, watched from where he stands
       with Ton's group; the lens along the masters, and its stop on the man in white. */
    /* a film's own throw of petals: made once when the film's clock reaches it, run by that clock (so a seek lands on
       the same petals), and gone with the film */
    function filmBurst(id, t, t0, from, to, o) {
      if (t >= t0 && !FL.bursts[id] && from) { const Bu = petalBurst(from, to, t0, o); Bu.film = true; FL.bursts[id] = Bu; }
      if (FL.bursts[id]) burstAt(FL.bursts[id], t);
    }
    function filmBurstsEnd() { for (const id in FL.bursts) { const Bu = FL.bursts[id]; Bu.film = false; Bu.on = false; Bu.im.visible = false; } FL.bursts = {}; }
    FILMS.festival = {
      begin(api) {
        if (api.handsRoot) api.handsRoot.visible = false;
        FL.bursts = {}; FL.throwPho = null;
        fullOn(cast.goA); fullOn(cast.goB);                                     // (their full bodies, for this film's close shots only)
        /* those who go up: the woman before the hermit in brown, the man before the hermit in the yellow shawl */
        whenReady(cast.goA, (A) => put(A, GO_A[0], GO_A[1], -Math.PI / 2));
        whenReady(cast.goB, (Bm) => put(Bm, GO_B[0], GO_B[1], -Math.PI / 2));
        FL.throwAt = null;
        dancersDance();                                                          // (in play they stand at the masters' side: the dance is danced on its places)
      },
      frame(t, api) {
        const T = FEST, second = t >= T.cut + 0.62;                            // (the formation changes inside the cut's black)
        if ((formNow === 'bless') !== second) {
          setFormation(second ? 'bless' : 'arrive');
          if (second) { put(cast.ton, TON_LINE.x, TON_LINE.z, faceTo(TON_LINE.x, TON_LINE.z, PHO_AT[0], PHO_AT[1])); cast.ton.rest.take = 'Idle_3'; cast.ton.rest.win = null; rest(cast.ton, 0);
            put(cast.aunt, AUNT_LINE.x, AUNT_LINE.z, AUNT_LINE.ry); myBai.visible = false; }
          else { put(cast.ton, TON_PLACE.x, TON_PLACE.z, faceTo(TON_PLACE.x, TON_PLACE.z, 0, -11.2)); put(cast.aunt, cast.aunt.home.x, cast.aunt.home.z, cast.aunt.home.ry); }
          castSolid();
        }
        danceG.visible = !second;
        for (const P of [cast.goA, cast.goB]) if (P.ready) P.group.visible = second;
        if (!second && dancersDir.ph !== 'dance') dancersDance();              // (a seek back over the cut: the formation has stood them by)
        if (!second) {
          /* THE DANCE: the two drivers posed from the film's clock, their dance in place danced as a loop (v26.8: the
             second take, given them from 9 s, walked each dancer 1.2 m to one side and the mirrored ones the other, into
             their neighbours) */
          for (const D of [dancers.A, dancers.B]) pose(D, 'dance1', t, true);
          /* Ton, beside him, turns his head to say it */
          pose(cast.ton, 'seiza', 1.2 + 0.3 * Math.sin(t * 0.7), false);
          lookNow(cast.ton, 'lens', sgk(t, T.tn3d1 - 0.5, T.tn3d1 + 0.3) * (1 - sgk(t, T.q3m0 - 0.9, T.q3m0 - 0.2)), 1.2);
          const dc = [DANCE.c[0], 1.3, DANCE.c[1]], lead = [dancers.at[1][0], 1.36, dancers.at[1][1]];
          if (t < T.tn3d1 - 0.45) fitShot(E0, lp3([0.4, 1.3, -9.5], dc, smo(sgk(t, 0.1, 1.9))), 66, 56, dancers.at.map(p => [p[0], 1.65, p[1]]));
          else if (t < T.q3m0 - 0.75) shot(E0T, [TON_PLACE.x, 0.98, TON_PLACE.z], 52, 42);
          else { const k = smo(sgk(t, T.q3m0 - 0.75, T.cut)); shot(E0, lead, lp(34, 25, k), lp(27, 20, k)); }
          auraAt(0, t);
        } else {
          const A = cast.goA, Bm = cast.goB, H = cast.hermitA, R = cast.red, HB = cast.hermitB, Ph = cast.pho, tm = t - T.masters;
          /* (where a hand lets its petals go: the take's own hand at its throw, measured once before the body is
             posed, so a seek and a play throw from one place) */
          if (!FL.throwAt && H.ready) { const v = handsAt(H, 'petals', 2.3, new THREE.Vector3(), 'R'); if (v) { H.group.localToWorld(v); FL.throwAt = [v.x, v.y + 0.05, v.z]; } }
          if (!FL.throwPho && Ph.ready) { const v = handsAt(Ph, 'Sit_Cheer_with_Left_Hand', PETAL_OFF, new THREE.Vector3(), 'R'); if (v) { Ph.group.localToWorld(v); FL.throwPho = [v.x, v.y + 0.08, v.z]; } }
          /* HER BAI SRI IS THE TRUTH, and the four hands go to it (handsTo): raised before her bowed head, riding her
             breath; then set down at her left knee (behind the cut to the man) */
          const kd = smo(sgk(t, T.low, T.low + 1.25)), bc = lp3(BAI_UP, BAI_DOWN, kd);
          bc[1] = lp(BAI_UP[1], BAI_DOWN[1], kd * kd) + 0.006 * Math.sin(tm * 1.3) * (1 - kd);
          baiPut(ymBai, bc[0], bc[1], bc[2], 0.4);
          /* the hermit in brown: from his rest both hands come onto it and lie there (photograph 5: the empowerment);
             then a handful of petals (his take from a little way in: the hand is already lifting); at rest again */
          const hs = 1.6 + 0.4 * Math.sin(tm * 0.9), idle = 9.6 + 0.3 * Math.sin(t * 0.5), kOn = smo(sgk(t, T.masters + 0.35, T.masters + 1.5)), tp = 0.6 + Math.max(0, t - T.pet);
          /* (v26.8: he sits up to it as photograph 5's master does, 0.42 of his take's lean forward (its 25 degrees: about
             ten) where it was all of it, and looks at the bai sri, not into his own arm) */
          if (t < T.pet) pose(H, 'Chair_Sit_Idle_M', idle, false, 'handson', 0.42 * kOn, hs);
          /* (v26.8: into the petals from the very blend he sat in, by pose's third take: the whole of his laying-on take
             here, as it was, made his lean jump fifteen degrees at the petals' first frame) */
          else if (tp < 3.9) { const kp = smo(sgk(t, T.pet, T.pet + 0.5));
            pose(H, 'Chair_Sit_Idle_M', idle, false, 'handson', 0.42 * (1 - kp), hs, 'petals', kp, tp); }
          else pose(H, 'petals', 3.9, false, 'Chair_Sit_Idle_M', smo(sgk(tp, 3.9, 4.6)), idle);
          const kHon = kOn * (1 - smo(sgk(t, T.pet - 0.1, T.pet + 0.45)));
          handsTo(H, baiGrip(bc, BAI.s, [H.group.position.x, H.group.position.z], 'on'), kHon);
          lookNow(H, [bc[0], bc[1] + 0.3, bc[2]], kHon, 0.6, 0);
          /* the woman: on her heels, her head bowed, the bowl raised in both hands above it, her fingers open round it; it
             is set down; she goes quite still */
          pose(A, 'seiza', 1.4 + 0.3 * Math.sin(tm * 0.7), false, 'sway', smo(sgk(t, T.low + 1.5, T.low + 2.8)), 0.3 + Math.max(0, t - T.low - 1.5) * 0.9);
          const kAh = 1 - smo(sgk(t, T.low + 1.2, T.low + 1.8));
          handsTo(A, baiGrip(bc, BAI.s, [A.group.position.x, A.group.position.z], 'under'), kAh);
          fingersOpen(A, 'L', kAh); fingersOpen(A, 'R', kAh);
          lookNow(A, [bc[0] - 0.25, 0.2, bc[2]], 0.75, 0.6, 0);
          if (A.ready) filmBurst('hermit', t, T.throw, FL.throwAt, [A.group.position.x - 0.12, A.group.position.z], { r: 0.5, up: 1.25, seed: 4471, s: 0.03 });
          /* the master in red speaks with those who kneel to him */
          pose(R, 'Sitting_Answering_Questions', 0.8 + tm, true);
          /* the hermit in the yellow shawl: his hand held out over the man; the man, heaped with petals, whose arms
             rise wide and whose face lifts (photograph 12) */
          pose(HB, 'palmover', 1.7 + 0.8 * (0.5 - 0.5 * Math.cos(tm * 0.5)), false);
          pose(Bm, 'armsup', 1.3 + (5.4 - 1.3) * smo(sgk(t, T.man + 0.3, T.man + 5.2)) + (t > T.man + 5.2 ? 0.1 * Math.sin((t - T.man - 5.2) * 1.1) : 0), false);
          lookNow(Bm, [GO_B[0] - 1.4, 2.5, GO_B[1]], 0.6 * smo(sgk(t, T.man + 0.6, T.man + 4.8)), 0.42, 0);
          if (t < T.man) {
            /* HANDS ON THE BAI SRI: from the row's end, kneeling among those who wait, the two of them side on with
               the bowl between them; a slow push as the hands are laid and the petals come */
            const k = smo(sgk(t, T.masters, T.man));
            fitShot(PN, [BAI_UP[0] + 0.02, lp(0.95, 0.92, k), BAI_UP[2]], lp(45, 40, k), lp(31, 26, k), [[-10.12, 1.24, -2.2], [GO_A[0] - 0.08, 1.0, GO_A[1]], [BAI_UP[0], BAI_UP[1] + 0.45, BAI_UP[2]], [BAI_UP[0], BAI_UP[1] - 0.05, BAI_UP[2]]]);
            auraAt(0, t);
          } else if (t < T.sweep) {
            /* THE TRANCE: from beside the hermit's sofa, the man's face and his arms as they rise */
            const k = smo(sgk(t, T.man, T.sweep));
            fitShot(PM, [GO_B[0], lp(0.92, 1.0, k), GO_B[1]], lp(50, 44, k), lp(34, 29, k), [[GO_B[0], 1.7, GO_B[1] - 0.72], [GO_B[0], 1.7, GO_B[1] + 0.72], [GO_B[0], 0.3, GO_B[1]]]);
            auraAt(0, t);
          } else if (t < T.pho) {
            /* THE LENS ALONG THE MASTERS: from the west tent (she kneels there still, her bai sri beside her) round by
               the north (the tables, the hall) and the east (the monks) to the gold canopy across the turf, where it
               slows, stops and begins to narrow. One move, eased at both ends; its lens a smooth function of the clock */
            const y0 = yawTo(E2[0], E2[2], -9.9, -1.6), y1 = yawTo(E2[0], E2[2], PHO_AT[0], PHO_AT[1]), ks = smo(sgk(t, T.sweep, T.sweep + 5.6));
            const ya = y0 + (y1 - y0) * ks, dPho = Math.hypot(PHO_AT[0] - E2[0], PHO_AT[1] - E2[2]), kz = smo(sgk(t, T.sweep + 4.4, T.pho));
            const ay = lp(lp(0.15, 1.45, smo(sgk(ks, 0, 0.3))), EYE + (1.45 - EYE) * 10 / dPho, smo(sgk(ks, 0.62, 1)));
            shot(E2, [E2[0] - Math.sin(ya) * 10, ay, E2[2] - Math.cos(ya) * 10], lp(58, 31, kz), lp(46, 24, kz));
            auraAt(0, t);
          } else {
            /* THE MAN IN WHITE: nearer, down the lane the line comes up, nothing between; the lens narrows on him. He
               is at his work: a handful of petals over those who kneel to him (photograph 1), then quite still, his
               eyes on them and never on the lens (that look is kept for the play: §4.1 P4). The gold comes up on him */
            const kc = smo(sgk(t, T.cheer, T.cheer + 0.45)) * (1 - smo(sgk(t, T.cheer + 2.25, T.cheer + 2.95)));
            pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(t * 0.8), false, 'Sit_Cheer_with_Left_Hand', kc, petalTake(t - T.cheer));
            { const [lx, lz] = benchAt(-1.2, 2.2); lookNow(Ph, [lx, 0.85, lz], 1, 0.45, 0.02); }
            { const [tx, tz] = benchAt(0.15, 1.7); filmBurst('pho', t, T.throw2, FL.throwPho, [tx, tz], { r: 0.95, up: 1.5, seed: 9127, s: 0.034 }); }
            const k = smo(sgk(t, T.pho, T.black)), [ax, az] = benchAt(0.52, 0.04);
            shot(E3, [ax, lp(1.0, 1.1, k), az], lp(27, 15, k), lp(19, 9.5, k));
            auraAt(0.4 * smo(sgk(t, T.q3w2 + 4.5, T.q3w3 + 3)), t);
          }
        }
      },
      /* (the dancers are the ground's again: where the formation has them, at rest; play's own frame shows them) */
      end() { danceG.visible = false; dancersForm(); for (const P of [cast.goA, cast.goB]) { P.group.visible = false; fullOff(P); } filmBurstsEnd(); auraAt(0, 0); }
    };

    /* ---------------------------------------------------------------- THE OPENING FILM (§4.0; its clock: OPENT)
       His counter at night: the forum's thread, and his answer typed; his notebook; what he takes; then the turf. */
    const OPEN_IN = [DATA.spawn.x, EYE, 12.98];                                  // where his eyes open: on the earth at the turf's edge, his sandals just off
    FILMS.open = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.shot = ''; },
      stage(n) {
        FL.shot = n;
        if (n === 'desk') { lit('COUNTER', ''); deskG.visible = true; desk.bag.visible = true; desk.shirt.visible = false; if (desk.book) desk.book.visible = true; }
        else if (n === 'pack1') { desk.shirt.visible = true; deskLap(0); }
        else if (n === 'pack2') { desk.shirt.visible = false; if (desk.book) desk.book.visible = false; }
        else if (n === 'turf') { deskG.visible = false; lit('DAY1', 'one'); mistK = 1; setFormation('arrive'); dayCast(true); tonHome(); castSolid(); }
      },
      frame(t, api) {
        const T = OPENT, X = DESK.x, Z = DESK.z, top = DESK.top;
        const n = t >= T.o4 - 0.5 ? 'turf' : t >= T.o3 + 2.4 ? 'pack2' : t >= T.o3 ? 'pack1' : 'desk';
        if (n !== FL.shot) { if (n !== 'desk' && !FL.shot) FILMS.open.stage('desk'); FILMS.open.stage(n); }
        /* where he sits to pack: before the shirt and the bag */
        const eyeP = [X + 0.74, 1.42, Z - 0.74], bx = X + DESK.bag[0], bz = Z + DESK.bag[1], sx = X + DESK.shirt[0], sz = Z + DESK.shirt[1];
        if (n === 'desk') {
          /* THE SCREEN: the thread; his answer typed a letter at a time as he says the first line; sent */
          const typ = String(W.forumReply || ''), t0 = T.q3o1 + 1.0, tSend = T.q3o1 + SECS['q3o1'] + 0.9;
          const nCh = Math.max(0, Math.min(typ.length, Math.floor((t - t0) / 0.13))), kOff = smo(sgk(t, T.o2 + 0.5, T.o2 + 1.3));
          deskLap(kOff < 0.999, nCh, Math.floor(t * 2.2) % 2 === 0, t >= tSend);
          if (kOff > 0 && kOff < 0.999) desk.lapM.color.setScalar(1 - kOff);                // (his laptop shut: the screen goes down to dark as his eyes leave it)
          /* THE PAGE: each question underlined as he asks it; the leaf turned on the last sentence */
          const u = (a, d) => sgk(t, a + 0.35, a + 0.35 + d), tTurn = T.q3o5 + SECS['q3o5'] - 1.9;
          deskLeaf(u(T.q3o2, 1.3), u(T.q3o3, 2.2), u(T.q3o4, 3.4), smo(sgk(t, tTurn, tTurn + 1.5)));
          /* HIS EYES. On the screen, square to it (a phone's frame holds the thread's column whole); a slow push onto
             the answers and the box he types in; then he LEANS to his notebook (the eye itself goes over it, so its page
             is read square and not from the side: photographed) and down the page with his questions */
          const Q = (L, f) => L.map(([a, b]) => f(a, b)), mid = (P4) => [(P4[0][0] + P4[2][0]) / 2, (P4[0][1] + P4[2][1]) / 2, (P4[0][2] + P4[2][2]) / 2];
          const col = Q([[FX0, 118], [FX1, 118], [FX1, 708], [FX0, 708]], deskScreen), low = Q([[FX0, 470], [FX1, 470], [FX1, 708], [FX0, 708]], deskScreen);
          const leaf = Q([[540, 60], [1000, 60], [1000, 470], [540, 470]], deskPage);
          if (!col[0] || !leaf[0]) { shot([X, 1.36, Z - 0.66], [X, top + 0.1, Z], 50, 40); return; }
          const kb = smo(sgk(t, T.o2, T.o2 + 1.8)), kp = smo(sgk(t, T.q3o1 + 0.3, tSend - 0.4)), kq = smo(sgk(t, T.q3o2, T.q3o5 + 6));
          const cS = mid(col), cL = mid(leaf), eye = lp3([cS[0], 1.36, Z - 0.68], [cL[0], 1.46, cL[2] - 0.4], kb), nar = isNarrow();
          /* (v26.16, the last round's sweep: DOWN THE PAGE, QUESTION BY QUESTION, AND BACK. The page was held whole, and the
             leaf's width binds a phone held upright, so the push asked for was never given: 25 s on his four lines and not
             a degree of movement, measured, against Chad's word of 13 Nov, "When grandmaster pho or the player talks for
             very long stretches, you should rotate between different camera panning, angles, etc". Now his eyes go down
             the page with his questions: the leaf held as before, the look TILTED from its first question to its last as
             he asks them (a share of the lens's half-height, so a phone and a desktop move alike and no line leaves the
             frame), never turned (looking down on a page, a turn reads as the page rolling: built so first, photographed
             and refused, as was a frame closed on each question, which cut the next one's lines at a phone's edge); then,
             through "I had met many practitioners... Nobody could really explain the truth of it to me", he sits back from
             it: the eye drawn slowly up and back along its own line, the desk round the book coming into the frame, and
             the leaf turns over blank in the wider look) */
          const k1 = smo(sgk(t, T.q3o2 - 0.6, T.q3o2 + 0.9)), k2 = smo(sgk(t, T.q3o3 - 0.4, T.q3o3 + 1.2)), k3 = smo(sgk(t, T.q3o4 - 0.4, T.q3o4 + 1.8)), k4 = smo(sgk(t, T.q3o5 + 0.6, tTurn - 0.4));
          const F1 = fit(eye, cS, nar ? 46 : 34, col), F2 = fit(eye, mid(low), nar ? 30 : 22, low), F3 = fit(eye, cL, nar ? lp(40, 36, kq) : lp(30, 27, kq), leaf);
          const bx = eye[0] - F3.at[0], by = eye[1] - F3.at[1], bz = eye[2] - F3.at[2], bl = Math.hypot(bx, by, bz) || 1;
          const eyeQ = [eye[0] + bx / bl * 0.24 * k4, eye[1] + by / bl * 0.24 * k4 + 0.05 * k4, eye[2] + bz / bl * 0.24 * k4];
          const tk = lp(lp(lp(lp(0, 0.12, k1), -0.04, k2), -0.2, k3), -0.03, k4), qx = F3.at[0] - eyeQ[0], qy = F3.at[1] - eyeQ[1], qz = F3.at[2] - eyeQ[2];
          const qpsi = Math.atan2(-qx, -qz), qth = Math.atan2(qy, Math.hypot(qx, qz)) + tk * F3.fl / 2 * Math.PI / 180;
          const qAt = [eyeQ[0] - Math.cos(qth) * Math.sin(qpsi), eyeQ[1] + Math.sin(qth), eyeQ[2] - Math.cos(qth) * Math.cos(qpsi)];
          fLens(lp(lp(F1.fl, F2.fl, kp), F3.fl, kb)); camAt(lp3(eye, eyeQ, kb), lp3(lp3(F1.at, F2.at, kp), qAt, kb));
        } else if (n === 'pack1') {
          /* WHAT HE TAKES: a folded white shirt, before his open bag */
          const k = smo(sgk(t, T.o3, T.o3 + 2.4));
          fitShot(eyeP, [lp(sx, bx, 0.5), top + lp(0.07, 0.09, k), lp(sz, bz, 0.45)], lp(52, 48, k), lp(38, 35, k), [[sx - 0.19, top, sz - 0.25], [sx + 0.19, top, sz - 0.25], [bx - 0.2, top + 0.3, bz + 0.14], [bx + 0.2, top + 0.3, bz + 0.14]]);     // (named a hand's width past the shirt's hem and the bag's top: the fit's own margin reaches under the film's bars)
        } else if (n === 'pack2') {
          /* PACKED: the bag alone on the glass */
          const k = smo(sgk(t, T.o3 + 2.4, T.o4 - 0.5));
          fitShot(eyeP, [bx, top + lp(0.12, 0.14, k), bz], lp(40, 36, k), lp(30, 27, k), [[bx - 0.2, top, bz - 0.14], [bx + 0.2, top, bz - 0.14], [bx - 0.2, top + 0.26, bz + 0.14], [bx + 0.2, top + 0.26, bz + 0.14]]);
        } else {
          /* THE TURF: his eyes open on the earth, his own sandals, the rows of others' and the grass with its petals; he
             steps out of his own and onto it; and up, to all of it. It ends on the very spot, heading and lens play
             begins in */
          const k = smo(sgk(t, T.o4 + 1.3, T.q3o6 + 3.4)), kUp = smo(sgk(t, T.o4 + 2.3, T.q3o6 + 4.6));
          const ez = lp(OPEN_IN[2], DATA.spawn.z, k), step = Math.sin(Math.PI * c01(k * 2.2)) * (k < 0.46 ? 1 : 0);
          const e2 = [DATA.spawn.x, EYE - 0.035 * step + 0.012 * Math.sin((OPEN_IN[2] - ez) * 2 * Math.PI / 0.7) * (1 - kUp), ez];
          eyes(e2, 0, lp(-1.02, 0, kUp), PLAY_FOV, PLAY_FOV);
        }
      },
      end() { if (FL.shot !== 'turf') FILMS.open.stage('turf'); deskG.visible = false; FL.shot = ''; }
    };

    /* ---------------------------------------------------------------- THE NIGHT BETWEEN (§4.2; its clock: BETW)
       Five pictures, each staged in the black before it. */
    /* a film's light: a look by name, and which day's dressing stands under it said apart (the afternoon of DAY ONE is
       a film's own: play's AFTERNOON is day two's). Called in the black (v16.1). */
    function lit(name, day) {
      if (kit) kit.daylight(PRESETS[name] || null, 0);
      lookName = name; FL.lit = name;
      /* (v26.18: a look inside the hall wears its hour's dressing outside, and sets the hall's glass and pictures to the hour) */
      const hh = HALL_HOUR[name], out = hh ? hh[0] : name;
      dayOne.visible = /one/.test(day); dayTwo.visible = /two/.test(day); nightG.visible = /night/.test(day); duskG.visible = out === 'DUSK';
      crowdSolid(dayOne.visible);
      paintShade(out);
      phoLook.level.value = PHO_LEVEL[name] != null ? PHO_LEVEL[name] : 1;
      hallGlass(hh ? hh[1] : out === 'DUSK' || out === 'NIGHT' ? 'DUSK' : out === 'AFTERNOON' ? 'NOON' : 'MORNING');
      mistK = 0;
    }
    /* HIS BAI SRI IN HIS HANDS, IN A FILM: exactly as play carries it (the hands' own pass, his hands under the frame's
       foot, play's own place for it: baiPlace), so it is the size on the screen it has been all day whatever the
       film's lens is. (Stood in the world before the lens instead, a narrow lens showed four incense sticks.) */
    function filmBai(on, p = 0) {
      const A = FL.api; if (!A || !A.armR) return;
      const rh = A.rightHand && A.rightHand();
      if (!on) { if (FL.bai) { FL.bai = false; handBaiHolder.add(handBai); if (rh) rh.visible = true; if (A.handsRoot) A.handsRoot.visible = false; } return; }
      if (!FL.bai) { FL.bai = true; A.armR.add(handBai); }
      if (A.handsRoot) A.handsRoot.visible = true;
      A.armR.visible = true; if (rh) rh.visible = false;
      const keep = play.baiP, pull = play.pull; play.baiP = p; play.pull = null; baiPlace(); play.baiP = keep; play.pull = pull;
    }
    /* where he is for each: at the side of the photograph; before the tables, looking up; before the tables at night,
       a little lower (he has sat down on the turf); in the room, a pace back from its window */
    const BW = { eye1: [-5.0, EYE, -1.7], eye2: [-2.4, EYE, -6.3], eye3: [0.95, 1.5, -7.6], eye4: [ROOM.x + 0.03, 1.2, ROOM.wall + 1.8] };
    /* (v26.8, Chad, 13 Nov 2026: "make the masters stand more straightly in a row, they currently dont look like they are
       in a proper row, and there is alot of uneven spacing between each master, make them stand closer to each other so
       it actually looks like real photo taking") THE ROW AS A GROUP PHOTOGRAPH STANDS IT (photograph 8: the masters
       shoulder to shoulder directly behind the kneelers, square to the row, everyone looking at the one who takes it):
       five marks 0.66 m apart on one line 0.92 m behind the kneelers, centred on them, each master STOOD ON HIS MARK BY
       HIS HIPS (a standing take holds a body off its own origin: Grandmaster Pho's stand ends 31 cm behind his; the old
       row put origins 1.25 m apart and fanned them), and still: each held at a moment of his own stand where his
       shoulders are level within half a centimetre and his head straight (dbgupright: the four in Idle_3 at 9.0, 9.0,
       4.0 and 7.0 s). The woman who counts it in stands where a photographer would, in front of the row's middle, out
       of his frame on both screens (she is heard, not seen) */
    const PHOTO_ROW = { x0: -1.32, dx: 0.66, z: PHOTO.z - 0.92, hold: [9.0, 9.0, null, 4.0, 7.0] }, PHOTO_CAM = { x: 0, z: PHOTO.z + 5.5 };
    function hipsTo(P, x, z) { if (!P || !P.ready || !P.hips) return; P.group.updateWorldMatrix(true, true); P.hips.getWorldPosition(_ffv); P.group.position.x += x - _ffv.x; P.group.position.z += z - _ffv.z; }
    /* (v26.12, Chad, 14 Nov 2026, asked whether a devotee standing 2.5 m behind the five, who on a desktop read as a sixth
       man in the row, should be moved: "Move him (Recommended)") WHOEVER WOULD STAND IN THE ROW STEPS ASIDE: anyone the
       afternoon's seats put behind the row and inside the five's span as the photograph's lens (BW.eye1) sees it, the
       span widened by a master's half-width each side, stands for this one shot behind the woman who takes it, out of the
       frame on both screens, turned to the row; any other shot puts him back exactly where his seat had him. (Measured on
       v26.11: one man, the standing e4devd 9.42 m from the lens, between the hermit in the yellow shawl and the red master) */
    const ASIDE = { dx: 1.0, dz: 1.2, gap: 0.7, edge: 0.04, behind: 0.3 }, asideOf = [];
    function stepAside(on) {
      while (asideOf.length) { const [g, x, z, ry] = asideOf.pop(); g.position.x = x; g.position.z = z; g.rotation.y = ry; }
      if (!on) return;
      const E = BW.eye1, ang = (x, z) => Math.atan2(z - E[2], x - E[0]);
      const a0 = ang(PHOTO_ROW.x0, PHOTO_ROW.z), a1 = ang(PHOTO_ROW.x0 + 4 * PHOTO_ROW.dx, PHOTO_ROW.z);
      const lo = Math.min(a0, a1) - ASIDE.edge, hi = Math.max(a0, a1) + ASIDE.edge;
      for (const st of crowdSeats) {
        const g = st.member && st.member.group; if (!g) continue;
        if (g.position.z > PHOTO_ROW.z - ASIDE.behind) continue;                 // (in front of the row: the kneelers)
        const a = ang(g.position.x, g.position.z); if (a < lo || a > hi) continue;
        const x = PHOTO_CAM.x + ASIDE.dx + asideOf.length * ASIDE.gap, z = PHOTO_CAM.z + ASIDE.dz;
        asideOf.push([g, g.position.x, g.position.z, g.rotation.y]);
        g.position.x = x; g.position.z = z; g.rotation.y = faceTo(x, z, 0, PHOTO_ROW.z);
      }
    }
    FILMS.between = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.shot = ''; FL.bai = false; },
      stage(n) {
        FL.shot = n; filmBai(n === 'n1');
        if (n !== 'n5') hallDay(false);                                          // (v26.18: the hall stands shut, and the bench's own man is on it, until first light)
        const row = [cast.hermitB, cast.red, cast.pho, cast.white, cast.hermitA];
        FL.sky = n === 'n4' ? { x: ROOM.x, z: ROOM.z } : null;
        if (n === 'n1') {
          /* THE PHOTOGRAPH (photograph 8), late in the afternoon of day one: twelve kneel in a row before the tables,
             hands joined, and the masters stand behind them, Grandmaster Pho in their middle */
          lit('AFTERNOON', 'one'); setFormation('photo'); dayCast(true);
          row.forEach((P, i) => put(P, PHOTO_ROW.x0 + i * PHOTO_ROW.dx, PHOTO_ROW.z, 0));
          put(cast.ton, PHOTO.x0 + 12 * PHOTO.dx + 0.06, PHOTO.z + 0.04, -0.1); put(cast.aunt, PHOTO_CAM.x, PHOTO_CAM.z, faceTo(PHOTO_CAM.x, PHOTO_CAM.z, 0, PHOTO.z));
          for (const P of [cast.ym, cast.goA, cast.goB]) if (P.ready) P.group.visible = false;
          ymBai.visible = false; myBai.visible = false; stepAside(true); castSolid();
          return;
        }
        /* (everyone the photograph stood up or moved is back where the days keep him, and at rest) */
        stepAside(false);
        for (const P of row) { if (P.home) put(P, P.home.x, P.home.z, P.home.ry); if (P.ready) rest(P, 0); }
        for (const P of [cast.ton, cast.aunt]) { put(P, P.home.x, P.home.z, P.home.ry); if (P.ready) rest(P, 0); }
        myBai.visible = false;
        if (n === 'n2') { lit('DUSK', 'two'); setFormation('bless'); dayCast(false); }
        else if (n === 'n3') { lit('NIGHT', 'two night'); dayCast(false); }
        else if (n === 'n4') { lit('ROOM0', ''); if (room.sync) room.sync(); }
        else if (n === 'n5') dawnStage();
        castSolid();
      },
      frame(t, api) {
        const T = BETW, n = t >= T.n5 ? 'n5' : t >= T.n4 ? 'n4' : t >= T.n3 ? 'n3' : t >= T.n2 ? 'n2' : t >= T.n1 ? 'n1' : '';
        if (!n) return;                                                         // (play's own picture, going to black)
        if (n !== FL.shot) FILMS.between.stage(n);
        if (n === 'n1') {
          const u = t - T.n1, k = smo(sgk(t, T.n1, T.n2));
          /* every kneeler's hands are joined; the five behind them stand for the photograph, still, on their marks, and
             look at the one who takes it */
          const row = [cast.hermitB, cast.red, cast.pho, cast.white, cast.hermitA];
          DEVOTEES.forEach((key, i) => { const D = crowdDrivers[key]; pose(D.A, 'prostrate', 0.5 + 0.12 * Math.sin(u * 0.7 + i), false); pose(D.B, 'prostrate', 0.45 + 0.12 * Math.sin(u * 0.6 + i * 1.7), false); });
          row.forEach((P, i) => {
            if (P === cast.pho) pose(P, 'Sit_to_Stand_Transition_M', 4.3 + 0.04 * Math.sin(u * 0.9), false);
            else pose(P, 'Idle_3', PHOTO_ROW.hold[i] + 0.06 * Math.sin(u * 1.1 + i), false);
            hipsTo(P, PHOTO_ROW.x0 + i * PHOTO_ROW.dx, PHOTO_ROW.z);
            lookNow(P, [PHOTO_CAM.x, 1.45, PHOTO_CAM.z], 1, 0.5); });
          pose(cast.ton, 'seiza', 1.3 + 0.3 * Math.sin(u * 0.7), false); pose(cast.aunt, 'Idle_3', 2 + u, true);
          fitShot(BW.eye1, [lp(-0.2, 0.1, k), 1.12, PHOTO.z - 0.5], lp(58, 54, k), lp(40, 37, k),
            [[PHOTO.x0 - 0.45, 1.0, PHOTO.z], [PHOTO.x0 - 0.45, 0.1, PHOTO.z], [PHOTO.x0 + 12 * PHOTO.dx + 0.4, 1.0, PHOTO.z],
             [PHOTO_ROW.x0 - 0.4, 1.9, PHOTO_ROW.z], [PHOTO_ROW.x0 + 4 * PHOTO_ROW.dx + 0.4, 1.9, PHOTO_ROW.z]]);
          /* his own bai sri, still in his hands */
          filmBai(true, 0);
        } else if (n === 'n2') {
          /* THE BANNERS AGAINST A RED EVENING: he looks up, past the long banners to the pole in its tiers of satin
             and its strings of flags (looking west instead, the sky was behind a tree: photographed) */
          const k = smo(sgk(t, T.n2, T.n3)); shot(BW.eye2, [lp(0.2, 0.5, k), lp(4.6, 5.9, k), -13.9], 62, 50);
        } else if (n === 'n3') {
          /* THE OFFERING TABLES BY THEIR OWN CANDLES */
          const k = smo(sgk(t, T.n3, T.n4)); shot(BW.eye3, [lp(0.15, 0, k), lp(1.22, 1.36, k), -11.5], lp(48, 42, k), lp(36, 31, k));
        } else if (n === 'n4') {
          /* HIS BAI SRI ON THE SILL, BESIDE HIS BAG: the window pales behind it */
          const k = smo(sgk(t, T.n4 + 0.4, T.n5 - 0.3)), d = dayBlend(ROOM0, ROOM1, k);
          d.stars = lp(ROOM0.stars, ROOM1.stars, k); if (kit) kit.daylight(d, 0);
          if (room.ringMat) room.ringMat.color.setRGB(lp(0.01, 0.06, k), lp(0.014, 0.075, k), lp(0.012, 0.065, k));
          if (room.ground) room.ground.color.setRGB(lp(0.004, 0.022, k), lp(0.006, 0.03, k), lp(0.005, 0.022, k));
          for (const m of room.tree) m.color.setScalar(lp(0.04, 0.3, k));
          { const X = ROOM.x, Zw = ROOM.wall, sl = ROOM.sill, hw = ROOM.w / 2 + 0.06;
            fitShot(BW.eye4, [X, sl + lp(0.5, 0.46, k), Zw], lp(60, 54, k), lp(46, 41, k), [[X - hw, sl - 0.1, Zw], [X + hw, sl - 0.1, Zw], [X - hw, sl + 1.1, Zw], [X + hw, sl + 1.1, Zw]]); }
        } else {
          /* FIRST LIGHT ON THE TURF: his eyes come up from yesterday's petals to the hall beyond the offering tables, its
             west door standing open (v26.18: his teacher sits inside it that morning; the bench is empty); and Ton,
             beside him. It ends on the very picture play begins the morning in */
          const k = smo(sgk(t, T.n5 + 0.3, T.tn3n1 + 0.2)), ya = doorYawFrom(DAWN_AT), pi = lp(-0.6, DAWN_PITCH, k), eye = [DAWN_AT.x, EYE, DAWN_AT.z];
          shot(eye, [eye[0] - Math.sin(ya) * Math.cos(pi) * 10, EYE + Math.sin(pi) * 10, eye[2] - Math.cos(ya) * Math.cos(pi) * 10], PLAY_FOV, PLAY_FOV);
          mistK = 1;
          /* Ton says it, and is at rest again before play has him */
          const tt = t - T.tn3n1, kt = smo(sgk(tt, -0.15, 0.25)) * (1 - smo(sgk(tt, SECS['tn3n1'] - 0.1, SECS['tn3n1'] + 0.55)));
          pose(cast.ton, 'Idle_3', 3 + (t - T.n5), true, 'Stand_and_Chat', kt, Math.max(0, tt));
          lookNow(cast.ton, 'lens', 1, 0.6);
        }
      },
      end() { if (FL.shot !== 'n5') FILMS.between.stage('n5'); filmBai(false); FL.shot = ''; FL.sky = null; myBai.visible = false; }
    };

    /* ---------------------------------------------------------------- THE TELLING AND THE ANSWERS (§4.3 P7, P8)
       He kneels before Grandmaster Pho and does not move: both films are ONE HELD LOOK from where he kneels, and every
       change in it is a move of his eyes (a push of the lens, a look away and back), never a cut on the man he is
       looking at (a lens that changes in one frame while the eye and its subject stay is a jolt: v25.5). The one place
       the lens changes unseen is behind his own eyelids, once, before the teaching. */
    /* (his eye, kneeling; and FOOT, the carpet at Grandmaster Pho's foot, deep in petals, where his eyes drop on "kumanthong".
       v26.8: a golden bowl of petals stood there and the drops looked into it; taken out at Chad's word, "Remove it") */
    /* (v26.18: inside the hall. His eye over its floor; FOOT, the white tile and the hem of the dais's skirt at his
       teacher's foot: the same drop of his eyes, onto the new ground) */
    const EK = [KNEEL2.x, KNEELH.y, KNEEL2.z], FOOT = seatAt(0.1, 0.72);
    /* (where his eyes DROP to, photographed: at the tile before the skirt through a phone's 56 degrees, two thirds of the
       picture was blank white tile. They drop to the front of his teacher's seat instead, the hem of the white cloth on
       the cushion: the old man's still hands over it, the cushion's edge, the skirt and a strip of the tile under it;
       narrower, so nothing of the face is in it) */
    const DROP = [HALLSEAT.x + 0.16, HF + HIN.dais.h + 0.07, HIN.zN + HIN.dais.v1 - 0.16];
    /* the woman who serves him, seated at his right hand: quite still */
    const auntRest = (t) => pose(cast.aunt, 'seiza', 1.5 + 0.3 * Math.sin(t * 0.5), false);
    /* his eyes from a place: a heading and a tilt (up is positive), at a lens */
    function eyes(eye, ya, pi, fPhone, fDesk, roll = 0) { const c = Math.cos(pi); shot(eye, [eye[0] - Math.sin(ya) * c * 10, eye[1] + Math.sin(pi) * 10, eye[2] - Math.cos(ya) * c * 10], fPhone, fDesk, roll); }
    const aimOf = (eye, p) => [yawTo(eye[0], eye[2], p[0], p[2]), Math.atan2(p[1] - eye[1], Math.hypot(p[0] - eye[0], p[2] - eye[2]))];
    /* THE TILT THAT HOLDS A FACE WELL at a lens: a face at the middle of the picture leaves its top half to whatever is
       over the man's head (the canopy's dark cloth: photographed, nearly half the frame). So the look rests below the
       face by a fifth of what the lens sees there (the film's band is 0.776 of the screen's height on a phone and a
       desktop alike), and never by so much that his crown leaves the picture. A smooth function of the lens */
    function faceTilt(eye, F, fPhone, fDesk) {
      const d = Math.hypot(F[0] - eye[0], F[2] - eye[2]), vis = 2 * d * Math.tan(THREE.MathUtils.degToRad(isNarrow() ? fPhone : fDesk) / 2) * 0.776;
      const off = Math.max(0, Math.min(0.2 * vis, 0.5 * vis - 0.2));
      return Math.atan2(F[1] - off - eye[1], d);
    }
    /* 0 before a; up to 1 over `up` seconds; held; down to 0 over the `down` seconds before b */
    const bump = (t, a, b, up = 0.8, down = up) => smo(sgk(t, a, a + up)) * (1 - smo(sgk(t, b - down, b)));
    /* (v35.0) HIS TEACHER'S HANDFUL OF PETALS, `u` seconds after he begins it: his hand comes up from before him over a second, is over them for a
       moment, and comes forward and down over the next; the petals leave it at 1.3 s, as it starts to come. (The end of the cheering take, there and
       back. Its beginning was used, a cheer: his hand flung up at six and a half metres a second, and shaken twice over his head) */
    const petalTake = (u) => (u < 1.15 ? lp(2.2, 1.43, smo(sgk(u, 0.05, 1.15))) : lp(1.43, 2.2, smo(sgk(u, 1.15, 2.2)))), PETAL_OFF = petalTake(1.3);
    /* WHERE A FACE IS, measured once on the body at its rest and then held: a film's look rests on that place and never
       rides the living head (v25.5: a look locked to a talking head sways the whole picture behind it) */
    function faceAt(id, P, restTake, restT) {
      if (!FL.faces[id] && P && P.ready) { pose(P, restTake, restT, false); const h = headOf(P, null); if (h) FL.faces[id] = [h[0], h[1] + 0.06, h[2]]; }
      return FL.faces[id] || [P.group.position.x, P === cast.phoH ? HALLSEAT.y + 0.72 : 1.3, P.group.position.z];
    }
    /* A SEATED MASTER SPEAKS, in a film: his talking take under each of his lines (eased in at the line's start and out
       at its end; each line begins the take somewhere else, so no two begin with one gesture), his rest between */
    function speaks(P, t, T, lines) {
      let k = 0, tt = 0;
      lines.forEach((ln, i) => { if (T[ln] == null) return; const a = T[ln], d = SECS[ln] || 2.5, kk = smo(sgk(t, a - 0.12, a + 0.4)) * (1 - smo(sgk(t, a + d - 0.3, a + d + 0.5)));
        if (kk > k) { k = kk; tt = i * 2.9 + (t - a); } });
      const A = P.ready && P.acts[P.talkTake], d = A ? A.getClip().duration : 1;
      pose(P, P.rest.take, 0.16 + 0.13 * Math.sin(t * 0.7), false, P.talkTake, k, ((tt % d) + d) % d);
      return k;
    }
    /* HIS HANDS IN A FILM: the clasp risen from under the frame to play's own height (kUp), and out of it into the slow
       gesture his hands make by themselves, by g (the engine's own: handsPose, the twenty-fourth seam). The arm's own
       pose is kept and given back when they go down (chapter 2's waiAt) */
    function handsFilm(kUp, g = 0, tFlow = 0) {
      const A = FL.api; if (!A || !A.handsPose || !A.armR) return;
      if (kUp <= 0.001) {
        if (FL.wai) { FL.wai = false; A.armR.position.copy(FL.waiPos); A.armR.quaternion.copy(FL.waiQ); const L = A.prayerArm && A.prayerArm(); if (L) L.visible = false; if (A.handsRoot) A.handsRoot.visible = false; }
        return;
      }
      if (!FL.wai) { FL.wai = true; FL.waiPos = A.armR.position.clone(); FL.waiQ = A.armR.quaternion.clone(); }
      if (A.handsRoot) A.handsRoot.visible = true;
      A.handsPose(c01(g), tFlow, { y: lp(-0.72, -0.3, smo(c01(kUp))) });
    }
    /* HIS HAND AT REST, LIFTED INTO HIS SIGHT by k: the walking hand exactly as play draws it (its own turn, its own
       fingers), raised by half the frame's half-height at its own depth, so it stands over the foot of the picture
       where a caption is. The arm's own place is kept and given back */
    function handStill(k) {
      const A = FL.api; if (!A || !A.armR || !A.vmCam) return;
      if (k <= 0.001) { if (FL.rest0) { A.armR.position.copy(FL.rest0); FL.rest0 = null; if (A.handsRoot) A.handsRoot.visible = false; } return; }
      if (!FL.rest0) FL.rest0 = A.armR.position.clone();
      const halfH = Math.tan(THREE.MathUtils.degToRad(A.vmCam.fov / 2)) * Math.abs(FL.rest0.z);
      if (A.handsRoot) A.handsRoot.visible = true; A.armR.visible = true;
      A.armR.position.set(FL.rest0.x, FL.rest0.y + halfH * 0.5 * smo(c01(k)), FL.rest0.z);
    }
    const filmChill = (k, tint) => { if (kit && kit.chill) kit.chill(k, { secs: 0, cine: k > 0, tint: tint || null }); };
    FILMS.tell = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; },
      frame(t, api) {
        const T = TELL, Ph = cast.phoH, F = phoFace(), [yF, pF] = aimOf(EK, F);
        /* he listens: quite still, his eyes on the one who speaks */
        pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(t * 0.7), false);
        lookNow(Ph, 'lens', 1, 0.5, 0);
        auntRest(t);
        /* A LOOK OF ITS OWN FOR EACH SENTENCE (v26.8, Chad: "When grandmaster pho or the player talks for very long
           stretches, you should rotate between different camera panning, angles, etc, to make it less static and boring,
           so there is sustained visual interest"). Every change is still a move of his eyes or his lens, never a cut on
           the man he looks at (v25.5): his sensitivity, a slow push on the old man's face; the chanting, down at his own
           hands as they begin to move by themselves, the picture swaying with them; the amulets, to the beads on his
           teacher's chest, the edge of his sight gone cold for "I can feel its energy"; the kumanthong, he cannot hold
           the old man's eyes, and his own drop to the petals on the carpet at his teacher's foot; "He listened.", the face
           again, nearer. (The plan had him look up at the cloth overhead: photographed twice, it is the dark underside
           of a roof and an eave seen from below) */
        const kH = bump(t, T.q3t2 + 0.4, T.q3t2 + SECS['q3t2'] + 0.4, 0.9, 1.0), kN = bump(t, T.q3t3 + 0.3, T.q3t3 + SECS['q3t3'] + 0.3, 1.0, 1.1);
        const kC = bump(t, T.q3t4 + 0.5, T.q3t4 + SECS['q3t4'] + 0.9, 1.1, 1.2);
        /* (v26.17, the last round's desktop pictures: the beads at 0.34 m under his face through a desktop's 24 degrees put
           the frame's top edge through his nose for the six seconds of the line. On a desktop the look goes to 0.40 m
           under it through 18 degrees: an insert of the beads and the pendant from his neck down. A phone's tall frame
           holds his face and the beads together, as before) */
        const [yC, pC] = aimOf(EK, DROP), [yN, pN] = aimOf(EK, [F[0], F[1] - (isNarrow() ? 0.34 : 0.40), F[2]]);
        /* and the slow push on the old man's face through the whole telling */
        const kp = smo(sgk(t, 0, T.q3t8)), fP = lp(46, 25, kp), fD = lp(34, 18.5, kp), pT = faceTilt(EK, F, fP, fD);
        /* "my body moves by itself": for that sentence his body remembers it, and the picture sways a little */
        const kS = bump(t, T.q3t2 + 1.0, T.q3t2 + SECS['q3t2'] + 0.2, 1.3, 1.4), sway = kS * 0.03 * Math.sin((t - T.q3t2) * 1.7);
        /* (v26.8: the drop WIDE, his eyes on the ground at his teacher's foot: at 38 degrees the bowl that stood there filled
           the frame and its heap read as dough; the bowl is gone now, at his word, and his eyes drop to the carpet's petals) */
        eyes(EK, yF + (yN - yF) * kN + (yC - yF) * kC + sway * 0.5, pT + (-0.6 - pT) * kH + (pN - pT) * kN + (pC - pT) * kC,
          lp(lp(lp(fP, 60, kH), 33, kN), 56, kC), lp(lp(lp(fD, 46, kH), 18, kN), 42, kC), sway);
        handsFilm(kH, 0.36 * bump(t, T.q3t2 + 1.1, T.q3t2 + SECS['q3t2'] - 0.2, 1.2, 1.2), t - T.q3t2);
        /* what the amulets' sentence remembers, laid over his sight for as long as it is said: the cold of a piece in
           the shop, its energy in his hand */
        filmChill(0.3 * bump(t, T.q3t3 + 1.7, T.q3t3 + SECS['q3t3'] + 0.5, 0.9, 1.1), null);
      },
      end() { handsFilm(0); filmChill(0); }
    };
    FILMS.answers = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; },
      frame(t, api) {
        const T = ANSW, Ph = cast.phoH, Au = cast.aunt, W8 = ANSW_WORDS;
        phoFace(); phoTalkFace();                                                // (both his places measured before he is posed)
        const kTalk = speaks(Ph, t, T, ['ph3n1', 'ph3n2', 'ph3n3', 'ph3n4']);
        const F = phoF(kTalk), [yF, pF] = aimOf(EK, F);
        lookNow(Ph, 'lens', 1, 0.5, 0);
        auntRest(t);
        /* A LOOK OF ITS OWN FOR EACH THING HE SAYS (v26.8, Chad: "When grandmaster pho or the player talks for very long
           stretches, you should rotate between different camera panning, angles, etc"), each on the word it is about,
           measured on the takes (ANSW_WORDS): "Different people bring different things", his eyes go down to what he
           brought, his bai sri on the carpet beside his knee, and come back up for "and different baramee"; "You were
           born with a gift", down to his own hands, risen into the picture, and up for "and with a mission"; "Without
           control, it will overwhelm you, and it will hurt you", a push on the old man's face and a greyness at the edge
           of his sight; "You opened your body to the kumanthong", he cannot hold the old man's eyes: down to the petals
           on the carpet at his teacher's foot; his eyes close a moment; "To open when you choose, and to close when you choose", he draws
           back and the gold rises on his teacher. Every change is a move of his eyes or his lens, never a cut (v25.5) */
        const kB = bump(t, T.ph3n1 + W8.n1diff - 0.15, T.ph3n1 + W8.n1and + 0.25, 0.9, 1.0), [yB, pB] = aimOf(EK, [BESIDE.x, HF + 0.27, BESIDE.z]);
        const kH = bump(t, T.ph3n2 + W8.n2born - 0.2, T.ph3n2 + W8.n2and + 0.3, 0.8, 0.8);
        const kC = bump(t, T.ph3n3 + W8.n3you - 0.15, T.ph3n3 + SECS['ph3n3'] + 0.3, 1.0, 1.1), [yC, pC] = aimOf(EK, DROP);
        /* THE LENS, one smooth line through the whole film (its knots: [second, phone, desktop]); a second line after
           his eyes have closed and opened */
        const first = t < T.blink + 0.33;
        const L = first ? [[0, 54, 40], [T.q3a1 + SECS['q3a1'], 41, 30], [T.ph3n1 + W8.n1diff - 0.2, 30, 22], [T.ph3n1 + SECS['ph3n1'] + 0.3, 27, 20],
                           [T.ph3n2 + W8.n2born - 0.3, 22, 16], [T.ph3n2 + SECS['ph3n2'] + 0.3, 31, 23], [T.ph3n3 + W8.n3wo, 30, 22],
                           [T.ph3n3 + W8.n3you - 0.2, 21, 15], [T.blink, 24, 17]]
                        : [[T.blink, 20, 14], [T.ph3n4 + W8.n4to, 26, 18.5], [T.ph3n4 + SECS['ph3n4'] + 0.2, 44, 33], [T.end - 0.4, PLAY_FOV, PLAY_FOV]];
        let fP = L[0][1], fD = L[0][2];
        for (let i = 0; i < L.length - 1; i++) if (t >= L[i][0]) { const k = smo(sgk(t, L[i][0], L[i + 1][0])); fP = lp(L[i][1], L[i + 1][1], k); fD = lp(L[i][2], L[i + 1][2], k); }
        /* it ends on play's own picture: play's heading, tilt and lens from where he kneels */
        const kEnd = smo(sgk(t, T.ph3n4 + SECS['ph3n4'] + 0.3, T.end - 0.4)), yaP = pho2YawFrom(KNEEL2), piP = 0.16;
        const pT = faceTilt(EK, F, fP, fD);
        /* (v26.8: the drop wide, to the carpet's petals, as in the telling) */
        eyes(EK, lp(yF + (yB - yF) * kB + (yC - yF) * kC, yaP, kEnd), lp(pT + (pB - pT) * kB + (-0.6 - pT) * kH + (pC - pT) * kC, piP, kEnd),
          lp(lp(lp(fP, 52, kB), 56, kH), 56, kC), lp(lp(lp(fD, 40, kB), 42, kH), 42, kC));
        /* "born with a gift": his own hands, risen into the picture, held still */
        handsFilm(kH, 0, 0);
        /* "it will overwhelm you, and it will hurt you": for those words, a greyness at the edge of his sight */
        filmChill(0.24 * bump(t, T.ph3n3 + W8.n3wo + 0.2, T.ph3n3 + W8.n3you + 0.1, 1.0, 1.0), 'grey');
        /* "to open when you choose, and to close when you choose": the gold rises on him, and settles */
        auraAt(0.36 * bump(t, T.ph3n4 + W8.n4to, T.ph3n4 + SECS['ph3n4'] + 1.2, 1.6, 2.0), t);
      },
      end() { filmChill(0); auraAt(0, 0); handsFilm(0); }
    };

    /* ---------------------------------------------------------------- THE FOUR ENDINGS, AND THE CLOSE (§4.5, §4.6)
       Each ending is his eyes from where he kneels before his teacher, with one stretch of its own somewhere else on
       the ground (the mats; the edge of the turf until dusk; the people who wait; the middle of an emptied ground), and
       each comes back to that carpet for the close all four share. Pictures only: the cues are below the build. */
    const lensAt = (t, L) => { let fP = L[0][1], fD = L[0][2]; for (let i = 0; i < L.length - 1; i++) if (t >= L[i][0]) { const k = smo(sgk(t, L[i][0], L[i + 1][0])); fP = lp(L[i][1], L[i + 1][1], k); fD = lp(L[i][2], L[i + 1][2], k); } return [fP, fD]; };
    const yawMix = (a, b, k) => a + angTo(a, b) * k;                          // from heading a to heading b the short way, by k (angTo: the signed short turn)
    const phoFace = () => faceAt('phoH', cast.phoH, 'Sit_to_Stand_Transition_M', 0.16);   // (v26.18: the morning's man, cross-legged on the hall's dais)
    /* WHERE HIS FACE IS WHILE HE TALKS: his talking take leans him forward and sets his head a hand lower than his rest
       does (from 1.3 m, in a narrow lens, his face fell out of the foot of the picture: photographed on "Tomorrow we
       begin."). A look still never rides a living head (v25.5), so the take's own MEAN place is measured once, and the
       look glides between the two places by how much he is talking (`speaks` answers it: a smooth function of the
       film's clock) */
    function phoTalkFace() {
      const P = cast.phoH;
      if (!FL.faces.phoHTalk && P.ready && P.acts[P.talkTake]) { const d = P.acts[P.talkTake].getClip().duration, s = [0, 0, 0]; let n = 0;
        for (let i = 0; i < 12; i++) { pose(P, P.talkTake, (i + 0.5) / 12 * d, false); const h = headOf(P, null); if (h) { s[0] += h[0]; s[1] += h[1] + 0.06; s[2] += h[2]; n++; } }
        if (n) FL.faces.phoHTalk = [s[0] / n, s[1] / n, s[2] / n]; }
      return FL.faces.phoHTalk || phoFace();
    }
    const phoF = (k = 0) => (k > 0.001 ? lp3(phoFace(), phoTalkFace(), c01(k)) : phoFace());
    /* his eyes on Grandmaster Pho from an eye: the heading, and the tilt that holds the face well at this lens (k: how
       much he is talking) */
    function toPho(eye, fP, fD, k = 0) { const F = phoF(k); return [aimOf(eye, F)[0], faceTilt(eye, F, fP, fD)]; }
    /* HE BOWS (his eyes): forward and down over his knees with his hands joined, and up again; u from 0 to 1 */
    function bowEyes(eye, ya, p0, u, fP, fD) {
      const k = Math.sin(Math.PI * smo(c01(u))), fx = -Math.sin(ya), fz = -Math.cos(ya);
      eyes([eye[0] + fx * 0.24 * k, eye[1] - 0.3 * k, eye[2] + fz * 0.24 * k], ya, lp(p0, -1.2, k), fP, fD);
      handsFilm(c01(Math.min(u / 0.14, (1 - u) / 0.16)), 0);
    }
    /* A THING CARRIED IN A FILM, in the hands' own pass, his hands under the frame's foot (filmBai's way, for anything):
       `at` is its place in that pass's frame, `rot` its turn there */
    const _fhq = new THREE.Quaternion(), _fhe = new THREE.Euler(), _fhv = new THREE.Vector3();
    function filmCarry(obj, holder, on, at, rot) {
      const A = FL.api; if (!A || !A.armR) return;
      const rh = A.rightHand && A.rightHand();
      if (!on) { if (obj.parent === A.armR) { holder.add(obj); if (rh) rh.visible = true; if (A.handsRoot) A.handsRoot.visible = false; } return; }
      if (obj.parent !== A.armR) A.armR.add(obj);
      if (A.handsRoot) A.handsRoot.visible = true;
      A.armR.visible = true; if (rh) rh.visible = false;
      _fhq.copy(A.armR.quaternion).invert();
      obj.position.copy(_fhv.set(at[0], at[1], at[2]).sub(A.armR.position).applyQuaternion(_fhq));
      obj.quaternion.copy(_fhq).multiply(_bqe.setFromEuler(_fhe.set(rot[0], rot[1], rot[2], 'YXZ')));
    }
    const _bqe = new THREE.Quaternion();
    /* where his hand lets a handful of petals go: his own take's hand at its throw, measured once each ending */
    /* (v26.18, Chad, 17 Nov 2026: "no matter which first option i choose, the petals dont appear on first try. They only
       appear if i refresh the browser again, continue game, and select other options". The point was kept in FL.throwPho,
       which the festival's film had already filled from Grandmaster Pho at his bench outside on day one, so in a play
       that had seen the festival the close threw its handful from the bench, 44 m from the hall (measured: from
       6.24, 1.73, 8.89 to his eye at 2.01, -34.79), and none came from his hand; after a reload and a Continue the
       festival had not been seen and the point was measured here. The hall's point is its own (FL.throwHall), measured
       from the old man on the dais, and forgotten at every ending's start) */
    function phoThrow() { const Ph = cast.phoH; if (!FL.throwHall && Ph.ready) { const v = handsAt(Ph, 'Sit_Cheer_with_Left_Hand', PETAL_OFF, new THREE.Vector3(), 'R'); if (v) { Ph.group.localToWorld(v); FL.throwHall = [v.x, v.y + 0.08, v.z]; } } return FL.throwHall; }

    const EKN = (() => { const [x, z] = seatAt(0.46, 1.3); return [x, KNEELH.y, z]; })();              // his eye, knelt nearer: where two pairs of hands meet on one bowl
    /* (v26.2 debug: the low table is smaller and a little to the right, clear of his foot, of the young man's knee and of
       the lime pole (b_world2.js TB); the bai sri is set on its front left, where nothing else stands, and the woman
       stands at its right) */
    /* (v26.18: inside the hall there is no low table at his hand, and the dais beside him is full (his photograph 3). His
       bai sri is set among the offerings on the altar at his right, at its front by its east end, by the woman who serves
       him: she rises from where she sits and stands before it, and is seen as her hands leave it, as she was at the
       bench) */
    const TABLE_BAI = hallAt(0.5, 2.1, 0.65 + 0.012);
    /* (v26.18, Chad, 17 Nov 2026: "At the ending cutscene when the old lady help to place the bai sri on the hall platform,
       her body clips into the platform". Measured through the close: her 'give' from 3.7 s carries her hips 0.72 m
       forward of where she stands (the take steps in to the table and back), and stood 0.4 m before the altar's front
       her legs went 0.49 m into it while her hands left the bai sri. She stands 0.55 m further back: her body then clears
       the altar's front by about 6 cm at that moment, her hands come to the bai sri's middle, and she steps back from it) */
    /* (v35.0: she STANDS at it. The giving take was used from where it steps back: on a phone, where she is half of the picture, she went out of it backwards with both knees bent and her hips behind her heels. Now she is on her feet before the altar in her own standing take, her two hands on the bowl where they have set it down
       (baiGrip, as every pair of hands in this film lies on it), and they leave it and come down beside her as his eyes go back to his teacher; nobody walks. Her skin clear of the platform: measured) */
    const AUNT_TABLE = (() => { const x = 0.46, z = HIN.zN + 2.2 + 0.24; return { x, z, ry: faceTo(x, z, TABLE_BAI[0], TABLE_BAI[2]) }; })();
    /* each ending's light at the close: the look it arrives in; what OPEN widens it to; the look it is left in */
    const END_LOOK = { A: ['HALLDAY', 'HALLOPEN', 'HALLDAY'], B: ['HALLDUSK', 'HALLDUSKOPEN', 'HALLDUSK'], C: ['HALLDAY', 'HALLOPEN', 'HALLDAY'], D: ['HALLSHUT', 'HALLOPEN', 'HALLDAY'] };   // (v26.18: the hall's own)
    const shadeOf = (name) => { const o = HALL_HOUR[name] ? HALL_HOUR[name][0] : name; return o === 'OPENED' || o === 'SHUT' ? 'DAWN' : o === 'DUSKOPEN' ? 'DUSK' : o; };
    /* THOSE WHO WAIT CARRY WHAT THEY BROUGHT: a small bai sri on its tray, in both hands at the waist (a hand's width
       under the elbow's height, measured from that body's own shoulder), the hands solved onto the tray's foot. Called
       after the body's take is posed, every frame it is seen */
    const _wc = new THREE.Vector3();
    function waitCarry(i) {
      const P = cast.wait[i], b = waitBai[i], A = P.ready && P.group.visible ? armsOf(P) : null;
      if (!A || !A.L || !A.R) { b.visible = false; return; }
      const g = P.group, ry = g.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry);
      g.updateWorldMatrix(true, true); A.L.up.getWorldPosition(_wc);
      const c = [g.position.x + fx * 0.29, _wc.y - 0.345, g.position.z + fz * 0.29];
      b.position.set(c[0], c[1], c[2]); b.rotation.y = ry + i * 1.3; b.visible = true;
      handsTo(P, trayGrip(c, WAIT_TRAY.r, [g.position.x, g.position.z]), 1);
    }
    /* (v26.18) INSIDE THE HALL THEY SIT: nobody stands over a master who sits on the floor (his photographs 5 and 10: every
       devotee in the hall is on the tile). Each waits on his heels, and what he brought stands on the tile before his
       knees, as offerings wait in a hall; his hands lie in his lap, the take's own. Called after the body is posed */
    function waitSet(i, t) {
      const P = cast.wait[i], b = waitBai[i]; if (!P.ready || !P.group.visible) { b.visible = false; return; }
      pose(P, 'seiza', 1.3 + 0.9 * i + 0.3 * Math.sin(t * (0.45 + 0.04 * i) + i * 1.7), false);
      const g = P.group, ry = g.rotation.y;
      b.position.set(g.position.x + Math.sin(ry) * 0.5, g.position.y + 0.004, g.position.z + Math.cos(ry) * 0.5); b.rotation.y = ry + i * 1.3; b.visible = true;
    }
    /* the world as play left it at the decision: the morning of day two, Grandmaster Pho on the hall's dais, the woman who
       serves him seated at his right hand, Ton on his mat at the back, his bai sri on the tile beside him; and everything
       an ending may stand, put away */
    function endStage() {
      lit('HALLDAY', 'two'); mistK = 0.6; dayCast(false); hallDay(true); hallMats(5); hallTablet(false);
      auntIn(); tonSit();
      for (const P of cast.wait) { if (P.ready) P.group.visible = false; put(P, P.home.x, P.home.z, P.home.ry); }
      for (const b of waitBai) b.visible = false;
      for (const P of [cast.ym, cast.goA, cast.goB]) if (P.ready) P.group.visible = false;
      matsG.visible = false; rolled.own.visible = false; ymBai.visible = false;
      for (const g of rolled.ton.concat(rolled.rolls, [rolled.carry])) g.visible = false;
      baiPut(myBai, BESIDE.x, BESIDE_Y, BESIDE.z, 0.6); myBai.visible = true;
      auraAt(0, 0); FL.litE = -1; FL.litA = -1; FL.goldMin = 0; FL.shot = ''; FL.throwHall = null;
      if (kit && kit.hush) kit.hush(0, { secs: 0 });
      castSolid();
    }
    function endTidy() {
      handsFilm(0); handStill(0); filmChill(0); filmBai(false); filmCarry(handMat, handMatHolder, false); youGlowAt(0, 0, null, null); shutVisionAt(-1);
      myArmsAt(null, null, 0, null, 0, 0, 0); myOpenHand(null, null, 0, 0);
      for (const P of cast.wait) if (P.ready) P.group.visible = false;
      for (const b of waitBai) b.visible = false;
      matsG.visible = false; hallMats(5); hallTablet(false); auraAt(0, 0); filmBurstsEnd();
      if (kit && kit.hush) kit.hush(0, { secs: 0 });
      if (kit && kit.captions) kit.captions(null);
    }

    /* THE CLOSE'S LIGHT: the ending's own look; widened by e (the breath's level while it is played, eased shut after);
       and for the one ending that arrives closed, let up into the morning afterwards (a) */
    function closeLight(k, e, a, t) {
      const [base, opn, aft] = END_LOOK[k];
      if (Math.abs(e - FL.litE) > 0.004 || Math.abs(a - FL.litA) > 0.004) { FL.litE = e; FL.litA = a;
        let d = e > 0.004 ? dayBlend(PRESETS[base], PRESETS[opn], e) : PRESETS[base];
        if (a > 0.004) d = dayBlend(d, PRESETS[aft], a);
        if (kit) kit.daylight(d, 0);
        { const g0 = HALL_HOUR[base][1]; if (a > 0.004) hallGlassMix(g0, HALL_HOUR[aft][1], a); else hallGlassMix(g0, g0 === 'DUSK' ? 'DUSK' : 'OPEN', e); }
        phoLook.level.value = lp(lp(PHO_LEVEL[base], PHO_LEVEL.HALLOPEN, e), PHO_LEVEL[aft], a); mistK = 0; }
      auraAt(Math.max(e * 0.95, FL.goldMin || 0), t);
    }
    function closeStage(k) {
      const [base] = END_LOOK[k];
      endTidy();
      lit(base, 'two'); mistK = 0; dayCast(false); hallDay(true); hallMats(5);
      auntIn();
      { const T0 = cast.ton, was = T0.ready ? T0.group.visible : true; tonSit(); if (T0.ready) T0.group.visible = was; }     // (an ending that put him away keeps him away)
      baiPut(myBai, BESIDE.x, BESIDE_Y, BESIDE.z, 0.6); myBai.visible = true;
      FL.litE = -1; FL.litA = -1; FL.goldMin = 0; FL.tabled = false;
      castSolid();
    }
    /* (the bai sri raised before his eyes: how far before his eye, its foot how far below it, and where the look rests on
       it, over its foot. Raised as his photograph 7 holds one: the bowl at his eyes' height, seen from a little below, so
       his hands are seen on its sides under the ring of marigolds; held at his chest, looked down on, the marigolds hid
       both hands: photographed, v26.10's third build) */
    const HOLD = { d: 0.48, y: 0.12, mid: 0.24 };
    const LEANC = { by: 0.17, off: 0.08 };      // (how far he leans to see past the flowers, metres; how far his teacher's face then stands to the other side, radians)
    function closeFrame(tc, k, api) {
      const T = CLOSE, Ph = cast.phoH, Au = cast.aunt;
      if (FL.shot !== 'close') { FL.shot = 'close'; closeStage(k); }
      /* THE EYE: from where he knelt, forward on his knees to where four hands can meet on one bowl */
      const kf = smo(sgk(tc, T.take + 1.3, T.take + 3.3)), eye = lp3(EK, EKN, kf);
      eye[1] += 0.016 * Math.abs(Math.sin(kf * Math.PI * 3));
      const F = phoFace(), yF = aimOf(eye, F)[0], fx = -Math.sin(yF), fz = -Math.cos(yF);
      /* HIS TEACHER'S FACE BESIDE THE FLOWERS, NEVER BEHIND THEM (v35.0, R240). From the moment he holds the bai sri out until he draws it in again, twenty seconds in every ending, its joss sticks and its candle stood across the old man's chin and mouth while he said "It is not the flowers you give a
         teacher. It is your trust." He leans a hand's breadth to one side to see him, as anybody would: the lens alone (his arms, the bowl and his teacher's hands on it are where they were), eased over a second and a half and back, and the face a little to the side the flowers are not on */
      const kL = bump(tc, T.take + 2.0, T.glow - 0.2, 1.6, 1.5), eL = [eye[0] - fz * LEANC.by * kL, eye[1], eye[2] + fx * LEANC.by * kL];
      /* THE LENS */
      /* (what this stretch must hold is TALL, not wide: his face over his two hands on the bowl, from 1.3 m. So a desktop is
         given nearly a phone's lens: at 50 it cut his brow at the top and his hands at the foot: photographed. And at 33
         and 30 his face from 1.3 m was brow to lip) */
      const [fP, fD] = lensAt(tc, [[0, 58, 46], [T.take + 3.3, 66, 64], [T.glow, 66, 64], [T.q3z1 + SECS['q3z1'], 60, 58], [T.give + 3.2, 60, 58], [T.ph3z2, 44, 40],
                                   [T.ph3z2 + SECS['ph3z2'] + 0.9, 40, 36], [T.q3K1 + 3.5, 48, 44], [T.palm + 0.999, 48, 44], [T.palm + 1.0, 60, 50], [T.black + 1.8, 54, 45]]);
      /* (v26.12: no longer widened to the whole of it at the last: held on his open hand, and drawn in on it a little as the
         line ends and the black comes. Wide enough that a phone holds the whole hand: at 46 its fingers ran out of the
         frame's side, photographed. Its lens is the new shot's, from the cut: T.palm + 1.0) */
      /* THE LIGHT */
      /* (v26.8: the close's breath is no longer played, but shown (docs/V26.8-E4C3-NOTES.md M): his own light comes up on
         him and his bai sri while his hands shake, the world opening a little round him, and lets go as he says he shut
         the door himself; the after-light comes as it goes) */
      const kG = bump(tc, T.glow + 0.2, T.q3z1 + 2.0, 1.4, 1.6), e = 0.3 * kG;
      FL.goldMin = 0.24 * smo(sgk(tc, T.ph3z2, T.q3K1 + 2.5));
      closeLight(k, smo(c01(e / 0.9)), END_LOOK[k][0] !== END_LOOK[k][2] ? smo(sgk(tc, T.q3z1 + 0.3, T.q3z1 + 2.6)) : 0, tc);
      /* HIS BAI SRI: on the carpet beside him; taken up and raised before him in both hands; shaking as it rises in
         him; given into his teacher's hands; and, behind a bow of his head, on the table */
      /* (v26.8 row M: raised before his teacher at arm's length for the old man's hands to meet it (0.6 m out); drawn in
         and raised before his eyes, while his light rises and his hands hold it shaking (HOLD: where his arms hold a thing with their
         elbows bent, his arms being the engine's, 0.27 m to the elbow and 0.25 on to the wrist: at 0.6 they stood straight
         and short of it, measured), and held out again to be taken. Taken up from the carpet after his eyes have left it
         for his teacher's face, so the lift is never seen without the hands that make it) */
      /* (drawn in at his chest's height first, below the frame, then raised; lowered straight down before him again, his
         hands on it all the way (at no point out of his arms' reach: the joint scan read the wrists 57 degrees over as one
         move carried it out and down at once), let go below the frame, and only then held out for his teacher) */
      const kNear = bump(tc, T.glow - 1.6, T.give + 0.6, 1.0, 0.7), kUp = bump(tc, T.glow - 0.5, T.give - 0.2, 1.5, 0.9);
      const hd = lp(0.6, HOLD.d, kNear), hy = lp(0.42, HOLD.y, kUp);
      const H = [eye[0] + fx * hd, eye[1] - hy + 0.004 * Math.sin(tc * 1.3), eye[2] + fz * hd];
      const kl = smo(sgk(tc, T.take + 0.9, T.take + 2.7)), kg = smo(sgk(tc, T.give + 0.9, T.give + 2.0));
      const G1 = [PHO2_AT[0] + Math.sin(HALLSEAT.ry) * 0.5, HALLSEAT.y + 0.28, PHO2_AT[1] + Math.cos(HALLSEAT.ry) * 0.5];   // (v26.18: half a metre before him, as far over his seat as it was over the bench's)
      const tabled = tc >= T.give + 2.3;
      let bc = tabled ? TABLE_BAI.slice() : lp3(lp3([BESIDE.x, BESIDE_Y, BESIDE.z], H, kl), G1, kg);
      if (!tabled) { bc[1] += 0.1 * Math.sin(Math.PI * kl) * (1 - kl);                                 // (lifted in an arc, not dragged)
        const ks = smo(sgk(tc, T.petals + 2.2, T.glow + 0.4)) * (1 - smo(sgk(tc, T.q3z1, T.q3z1 + 1.6)));
        bc[0] += ks * 0.0045 * Math.sin(tc * 61); bc[1] += ks * 0.004 * Math.sin(tc * 53 + 1); bc[2] += ks * 0.0045 * Math.sin(tc * 47 + 2); }
      baiPut(myBai, bc[0], bc[1], bc[2], 0.6);
      youGlowAt(kG, tc, tabled ? null : bc, FL.api);
      /* HIS OWN HANDS ON IT (v26.8 row M: c_zfx.js myArmsAt): on it below the frame's foot before he draws it in, held
         while it shakes in his own light, and let go below the frame once it is held out to his teacher. Under the
         close's first black they are drawn once behind his eyes (`held`), so their shading is built where nothing is seen */
      const kMy = bump(tc, T.glow - 0.9, T.give + 0.1, 0.5, 0.5);
      myArmsAt(api || FL.api, eye, yF, tabled ? null : bc, kMy, kG, tc, tc < 0.8, kUp);
      /* ONE PETAL LEFT ON HIS OPEN HAND (v26.12, his answer of 14 Nov, "Petal on his hand": c_zfx.js myOpenHand): his right
         hand comes up open before him with one of his teacher's petals on it as he says the teacher could guide him; the
         black comes down on it */
      const kOpen = smo(sgk(tc, T.palm - 0.6, T.palm + 0.8));
      myOpenHand(api || FL.api, eye, yF, kOpen);
      /* GRANDMASTER PHO: he speaks; both his hands on the bowl; a handful of petals; his hands on it again to take it */
      phoFace(); phoTalkFace();
      let kTalk = 0;
      /* (v35.0: his hands go from the bowl straight to the handful: the one ended before the other had begun, and his right hand went from his lap to
         over his head in three pictures. And once the bowl is taken from them they come down slowly, behind his look at the altar) */
      const kOn = bump(tc, T.hands, T.petals + 0.55, 1.3, 0.6), kTake = bump(tc, T.give + 0.2, T.give + 3.3, 0.9, 0.95);
      const kc = bump(tc, T.petals - 0.05, T.petals + 3.2, 0.6, 0.7), kh = Math.max(kOn, kTake);
      if (kh > 0.001 || kc > 0.001) pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(tc * 0.7), false, PHO_ON.take, kh, PHO_ON.from + 0.6 + 0.2 * Math.sin(tc * 0.8), 'Sit_Cheer_with_Left_Hand', kc, petalTake(tc - T.petals - 0.3));
      else kTalk = speaks(Ph, tc, T, ['ph3z0', 'ph3z1']);                       // ("Tomorrow we begin." is said quite still: his rest, and his eyes)
      if (kh > 0.001 && !tabled) handsTo(Ph, baiGrip(bc, BAI.s, [Ph.group.position.x, Ph.group.position.z], 'on'), kh);
      /* (his eyes: on the one who kneels; on the bowl while his hands are on it) */
      const kpb = bump(tc, T.hands + 0.2, T.hands + 2.4, 0.7, 0.8);
      lookNow(Ph, 'lens', 1 - kpb, 0.5, 0); if (kpb > 0) lookNow(Ph, [bc[0], bc[1] + 0.3, bc[2]], kpb, 0.5, 0);
      const pt = phoThrow();
      filmBurst('close', tc, T.petals + 1.6, pt, [eye[0] + fx * 0.42, eye[2] + fz * 0.42], { r: 0.42, up: 1.15, seed: 5521, s: 0.03, ground: HF + 0.014 });   // (they land on the hall's tile)
      /* the woman who serves him: she takes it from him and sets it on the altar (seen as her hands leave it) */
      if (tabled && !FL.tabled) { FL.tabled = true; put(Au, AUNT_TABLE.x, AUNT_TABLE.z, AUNT_TABLE.ry); castSolid(); }
      if (tabled) { pose(Au, 'Idle_3', 4.8 + (tc - T.give - 2.3) * 0.3, true); lookNow(Au, [TABLE_BAI[0], TABLE_BAI[1] + 0.16, TABLE_BAI[2]], 1, 0.42, 0);
        handsTo(Au, baiGrip(TABLE_BAI, BAI.s, [AUNT_TABLE.x, AUNT_TABLE.z], 'on'), 1 - smo(sgk(tc, T.give + 2.75, T.give + 3.95))); }
      else auntRest(tc);
      hallTablet(tabled);
      /* HIS EYES: on his bai sri beside him; up to his teacher as he raises it; bowed a little while the old man's
         hands lie on it; to the table when it is set there; on the old man's face for "Tomorrow we begin."; and the
         whole of it at the last */
      const [yB, pB] = aimOf(eye, [BESIDE.x, HF + 0.3, BESIDE.z]), kB = 1 - smo(sgk(tc, T.take + 0.4, T.take + 2.0));
      const pWide = Math.atan2(0.05, 1.2), pFace = faceTilt(eye, phoF(kTalk), fP, fD), kFace = smo(sgk(tc, T.give + 3.4, T.ph3z2)) * (1 - smo(sgk(tc, T.q3K1 + 3.5, T.black - 1)));
      const kBow = bump(tc, T.hands + 0.9, T.hands + 2.8, 0.8, 0.9) * 0.05, [yTb, pTb] = aimOf(eye, [TABLE_BAI[0], TABLE_BAI[1] + 0.34, TABLE_BAI[2]]);
      const kTb = tc >= T.give + 2.3 ? 1 - smo(sgk(tc, T.give + 3.5, T.ph3z2 - 0.1)) : 0;
      /* (v26.8 row M: while his own light rises in him and his hands shake, his eyes go with the bai sri he raises before
         them, his two hands on its bowl; and back to his teacher as he lowers it and the old man reaches to take it. The
         look rests on the bai sri where it is held (HOLD), never on the bowl as it shakes) */
      const kHold = bump(tc, T.glow - 0.4, T.give + 0.9, 1.6, 1.2);
      const pHold = aimOf(eye, [eye[0] + fx * HOLD.d, eye[1] - HOLD.y + HOLD.mid, eye[2] + fz * HOLD.d])[1];
      const ya = yawMix(yawMix(yF, yB, kB), yTb, kTb), pi = lp(lp(lp(lp(pWide, pFace, kFace) - kBow, pHold, kHold), pB, kB), pTb, kTb);
      /* (v26.12: and his open hand, where it is held, for the line's last words and the black: A CUT, on the line's comma,
         from his teacher's face ("...the teacher who could guide me to the real answers,") to his hand ("and I will always
         be grateful for it."). A look carried down from the face passed over the old man's lap and his left wrist close
         and large, his model's ragged robe at the waist and the band round his wrist (photographed on a phone and a
         desktop, at 1.8 s and at 1.3 s): the cut shows neither. The hand has come up below the frame before it) */
      const kPalm = tc >= T.palm + 1.0 ? 1 : 0, [yPm, pPm] = aimOf(eye, openHandAt(eye, yF));
      eyes(eL, yawMix(ya, yPm, kPalm) + (kL > 0 ? kL * (angTo(yF, aimOf(eL, F)[0]) + LEANC.off) : 0), lp(pi, pPm, kPalm), fP, fD);
    }

    FILMS.A = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; FL.bai = false; endStage(); },
      frame(t, api) {
        const T = ENDT.A, Ph = cast.phoH, Tn = cast.ton;
        if (t >= T.close) { closeFrame(t - T.close, 'A', api); return; }
        const [o60, w60, w40, yng] = cast.wait;
        if (t < T.mats) {
          if (FL.shot !== 'a1') { FL.shot = 'a1';
            /* Ton, behind him, with a rolled mat on his arms, by the mats stacked at the hall's east wall; at the back of
               the hall the floor is being cleared (v26.18: inside the hall) */
            put(Tn, TON_A1.x, TON_A1.z, faceTo(TON_A1.x, TON_A1.z, KNEEL2.x, KNEEL2.z)); if (Tn.ready) Tn.group.visible = true; matsG.visible = true; castSolid(); }      // (3.5 m off: at 1.9 m a kneeling eye saw two mats and no face)
          phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3A1', 'ph3A2']); lookNow(Ph, 'lens', 1, 0.5, 0);
          auntRest(t);
          pose(Tn, 'give', 2.6 + 0.12 * Math.sin(t * 0.8), false); lookNow(Tn, 'lens', 1, 0.7);
          /* (v26.2 debug: ONE mat on his arms. Two, lying on his forearms as they now do and not through them, stood 0.44 m
             tall at his chest and hid his face from the kneeling eye: photographed. The second is not drawn) */
          matOnArms(rolled.ton[0], Tn, 0); rolled.ton[1].visible = false;
          /* the yes; the long moment he is looked at; what he says yes to; the bow; and the turn to Ton behind him */
          const [fP, fD] = lensAt(t, [[0, 44, 33], [T.q3A0 + SECS['q3A0'], 40, 30], [T.ph3A1, 24, 17.5], [T.q3A1, 27, 20], [T.q3A1 + SECS['q3A1'], 23, 17], [T.ph3A2 + SECS['ph3A2'], 34, 25], [T.bow, 46, 34]]);
          const [yF, pT] = toPho(EK, fP, fD, kTalk);
          if (t < T.bow) eyes(EK, yF, pT, fP, fD);
          else if (t < T.ton) bowEyes(EK, yF, pT, (t - T.bow) / (T.ton - T.bow), 46, 34);
          else { handsFilm(0); const kT = smo(sgk(t, T.ton, T.ton + 1.5)), [yN, pN] = aimOf(EK, [Tn.group.position.x, Tn.group.position.y + 1.02, Tn.group.position.z]);
            eyes(EK, yawMix(yF, yN, kT), lp(pT, pN, kT), lp(46, 50, kT), lp(34, 36, kT)); }
        } else {
          if (FL.shot !== 'a2') { FL.shot = 'a2'; handsFilm(0);
            /* THE MATS: Ton has set his down and stands by the stack; two kneel and roll, one carries; he walks up with
               one in his arms */
            /* (v26.18: the same picture, carried whole to the back of the hall: MATD, c_zfx.js. The hall's own white mats
               of its two back rows are already taken up) */
            { const sx = MATS_AT.x + MATD.x, sz = MATS_AT.z + MATD.z, dx = MATD.x, dz = MATD.z;
              put(Tn, sx - 1.35, sz + 0.55, faceTo(sx - 1.35, sz + 0.55, A_W1[0], A_W1[1]));
              for (const g of rolled.ton) g.visible = false;
              put(w60, -7.55 + dx, -0.35 + dz, -1.9); put(w40, -8.15 + dx, 1.25 + dz, -1.35); put(yng, -5.5 + dx, 0.15 + dz, faceTo(-5.5 + dx, 0.15 + dz, sx, sz)); put(o60, -8.9 + dx, 3.3 + dz, 1.2); }
            hallMats(3);
            for (const P of cast.wait) if (P.ready) P.group.visible = true;
            castSolid(); }
          /* those who work: two on their knees with their hands on a mat, rolling it; one walking it to the stack; the
             old man watching, his hands behind him */
          [w60, w40].forEach((P, i) => { pose(P, 'prostrate', 2.35 + 0.22 * Math.sin(t * 1.5 + i * 2), false);
            const ry = P.group.rotation.y, g = rolled.rolls[i]; g.position.set(P.group.position.x + Math.sin(ry) * 0.62 - MATD.x, 0, P.group.position.z + Math.cos(ry) * 0.62 - MATD.z); g.rotation.set(0, ry, 0); g.visible = true; });
          /* (the young man carries one before him in both hands: his body has no take that holds a thing out, so the
             mat is the truth and his hands are solved under its two ends. Posed by a take he does not have, he stood with
             his arms down and the mat hung in the air beside him: photographed on a desktop) */
          pose(yng, 'Idle_3', 1 + t, true);
          { const g = yng.group, ry = g.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry), c = [g.position.x + fx * 0.3, g.position.y + 1.0, g.position.z + fz * 0.3], m = rolled.carry;
            /* (v26.2 debug: the mat's foot at his hands' bones had his palms and fingers inside its lower half, measured in the
               film by tools/probes/clipscan.mjs: it rests ON his palms now, a palm's thickness above his wrists' bones) */
            m.position.set(c[0] - MATD.x, c[1] - 0.064 + 0.045 - MATD.y, c[2] - MATD.z); m.rotation.set(0, ry, 0); m.visible = true;
            for (const [sd, sg] of [['L', 1], ['R', -1]]) handTo(yng, sd, [c[0] + fz * sg * 0.3, c[1] - 0.064, c[2] - fx * sg * 0.3], [fx, 0.1, fz], [0, 1, 0], 1, { out: 0.2, down: 0.4 }); }
          pose(o60, 'Idle_3', 1 + t, true);
          pose(Tn, 'Idle_3', 3 + t, true); lookNow(Tn, 'lens', 1, 0.7);
          pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(t * 0.7), false); auntRest(t);
          /* HE WALKS, a mat in his arms: across the back of the hall to the stack, his eyes on those who roll and then on
             the stack */
          const kw = smo(sgk(t, T.mats + 0.5, T.q3A3 + 0.5)), ex = lp(A_W0[0], A_W1[0], kw), ez = lp(A_W0[1], A_W1[1], kw), dist = 3.62 * kw;
          const eye = [ex, HF + EYE + 0.02 * Math.sin(dist * 2 * Math.PI / 0.72) * Math.min(1, 6 * kw * (1 - kw)), ez], ts = t - T.q3A3;
          const [yR, pR] = aimOf(eye, [-7.7 + MATD.x, HF + 0.5, 0.3 + MATD.z]), [yS, pS] = aimOf(eye, [MATS_AT.x + MATD.x, HF + 0.25, MATS_AT.z + MATD.z]), [yT, pT] = aimOf(eye, [Tn.group.position.x, Tn.group.position.y + 1.5, Tn.group.position.z]);
          const [yP, pP] = aimOf(eye, phoFace());
          const k1 = smo(sgk(t, T.q3A2 + 2.6, T.q3A3 - 0.2)), k2 = smo(sgk(ts, 0.1, 1.0)) * (1 - smo(sgk(ts, 1.5, 2.3)));
          const ya0 = yawMix(yawMix(yR, yS, k1), yT, k2), pi0 = lp(lp(lp(pR, -0.12, 0.6), pS, k1 * smo(sgk(ts, 1.5, 2.4))), pT, k2);
          /* (his eyes come UP off the stack first, and then go round to the dais across the hall: turned and lifted on one
             ease, the middle of the move was a frame of floor) */
          const kUp = smo(sgk(ts, 3.3, 4.5)), kRound = smo(sgk(ts, 3.9, 6.3)), kz = smo(sgk(ts, 5.6, 8.8));
          eyes(eye, yawMix(ya0, yP, kRound), lp(lp(pi0, 0.02, kUp), pP, kRound), lp(60, 13, kz), lp(46, 9.5, kz));
          /* his own mat: under his arm as he walks; lowered onto the stack while his eyes are on Ton; and there, on the
             top of it, when they drop */
          const kdn = smo(sgk(ts, 0.3, 1.2));
          /* (a roll under his arm, its end pointing ahead of him: held across his body, a phone's frame saw a quarter of
             its length, a flat band of stripes) */
          if (ts < 1.25) filmCarry(handMat, handMatHolder, true, [0.07, lp(-0.3, -0.72, kdn), -0.62], [0.1, 1.45, 0]);
          else { filmCarry(handMat, handMatHolder, false); rolled.own.visible = true; }
        }
      },
      end() { endTidy(); }
    };
    const A_W0 = [-1.7 + MATD.x, 2.95 + MATD.z], A_W1 = [-5.3 + MATD.x, 2.55 + MATD.z];
    const TON_A1 = { x: 3.55, z: -30.3 };                                       // (v26.18) by the stack of mats at the hall's east wall, 3.5 m behind the one who kneels and to his right

    /* B · CHALLENGE THE PATH: he is asked to tell again how he came there; he sits apart until the light goes; he comes back */
    /* (v26.18: inside the hall. The hall's width is to the west of the dais, so he sits apart on that side: the bench's own
       place for it, turned over the line from his teacher to the one who kneels) */
    const B_EDGE = (() => { const [x, z] = seatAt(5.52, 7.2); return [x, HF + 0.86, z]; })();          // where he sits apart: on a mat at the back of the hall and well to its west, the old man seen across the room
    FILMS.B = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; FL.bai = false; endStage(); },
      frame(t, api) {
        const T = ENDT.B, Ph = cast.phoH;
        if (t >= T.close) { closeFrame(t - T.close, 'B', api); return; }
        const [o60, w60, w40] = cast.wait;
        if (t < T.edge) {
          phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3B1', 'ph3B2', 'ph3B3']); lookNow(Ph, 'lens', 1, 0.5, 0); auntRest(t);
          const [fP, fD] = lensAt(t, [[0, 44, 33], [T.q3B0 + SECS['q3B0'], 38, 28], [T.ph3B1, 29, 21], [T.ph3B2 + SECS['ph3B2'], 33, 24], [T.q3B1 + 1, 50, 38], [T.q3B1 + 13, 50, 38],
                                      [T.q3B1 + SECS['q3B1'], 31, 23], [T.ph3B3 + 1.2, 22, 16], [T.q3B2, 23, 17], [T.edge, 28, 20]]);
          const [yF, pT] = toPho(EK, fP, fD, kTalk);
          /* "Tell me again how you came to this mat. Slowly.": his eyes go down to it, and come up one step with each
             thing he names, to the old man's face at the last */
          const ts = t - T.q3B1, at = [0, 2.2, 3.5, 6.2, 10.2, 12.8, 15.6], p0 = -0.96, kd = smo(sgk(ts, -1.0, 0.2));
          let pi = lp(pT, p0, kd);
          for (let i = 1; i < at.length; i++) pi += (pT - p0) / (at.length - 1) * smo(sgk(ts, at[i] - 0.2, at[i] + 0.9));
          eyes(EK, yF, pi, fP, fD);
        } else if (t < T.dusk) {
          if (FL.shot !== 'b2') { FL.shot = 'b2';
            /* the afternoon, from where he sits apart: one kneels to him, two wait */
            lit('HALLNOON', 'two'); mistK = 0; myBai.visible = true;
            if (cast.ton.ready) cast.ton.group.visible = false;                 // (Ton has gone to help clear the ground: where the morning stood him he filled this picture, his back to it: photographed)
            put(o60, KNEEL2.x, KNEEL2.z, faceTo(KNEEL2.x, KNEEL2.z, PHO2_AT[0], PHO2_AT[1]));
            /* (the two who wait, on the tile beyond the one who kneels: from where he sits apart they are clear of the old man) */
            for (const [P, x, z] of [[w60, 2.9, -31.5], [w40, 3.4, -30.5]]) put(P, x, z, faceTo(x, z, PHO2_AT[0], PHO2_AT[1]));
            for (const P of [o60, w60, w40]) if (P.ready) P.group.visible = true;
            castSolid(); }
          const u = t - T.edge;
          pose(o60, 'seiza', 1.2 + 0.3 * Math.sin(u * 0.6), false); auntRest(t);
          waitSet(1, u); waitSet(2, u);
          /* he talks with the one who kneels, and never once looks this way */
          { const A2 = Ph.ready && Ph.acts[Ph.talkTake], d = A2 ? A2.getClip().duration : 1; pose(Ph, Ph.talkTake, (1.3 + u) % d, false); }
          lookNow(Ph, [KNEEL2.x, HF + 0.95, KNEEL2.z], 1, 0.5, 0);
          const k = smo(sgk(t, T.edge, T.dusk)), F = phoFace();
          /* (both of them WHOLE: the old man's far shoulder and the kneeler's back are named, not only their middles: a
             fit is given the extent of what it must hold, v25.5. Named by their middles, each was cut by an edge:
             photographed) */
          const [s0x, s0z] = seatAt(-0.1, 0.1), [s1x, s1z] = seatAt(1.02, 0.1), [k0x, k0z] = seatAt(0.46, 2.85);
          fitShot(B_EDGE, [lp(F[0], KNEEL2.x, 0.45), HF + 0.9, lp(F[2], KNEEL2.z, 0.45)], lp(31, 28, k), lp(22, 19.5, k), [[F[0], F[1] + 0.18, F[2]], [s0x, HALLSEAT.y + 0.45, s0z], [s1x, HALLSEAT.y + 0.45, s1z], [k0x, HF + 0.7, k0z], [KNEEL2.x, HF + 0.08, KNEEL2.z]]);
        } else if (t < T.back) {
          if (FL.shot !== 'b3') { FL.shot = 'b3';
            /* dusk: they have gone; the bulbs along the eaves are on; he sits there still */
            lit('HALLDUSK', 'two'); for (const P of cast.wait) if (P.ready) P.group.visible = false; for (const b of waitBai) b.visible = false; castSolid(); }
          pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(t * 0.7), false); auntRest(t);
          const k = smo(sgk(t, T.dusk, T.back)), F = phoFace();
          shot(B_EDGE, [F[0] - 0.3, F[1] + lp(0.45, 0.2, k), F[2]], lp(46, 40, k), lp(34, 29, k));
        } else {
          if (FL.shot !== 'b4') { FL.shot = 'b4'; }
          phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3B4']); lookNow(Ph, 'lens', 1, 0.5, 0); auntRest(t);
          const [fP, fD] = lensAt(t, [[T.back, 46, 34], [T.q3B4 + SECS['q3B4'], 36, 27], [T.ph3B4 + SECS['ph3B4'], 28, 20], [T.close, 32, 24]]);
          const [yF, pT] = toPho(EK, fP, fD, kTalk); eyes(EK, yF, pT, fP, fD);
        }
      },
      end() { endTidy(); }
    };

    /* C · ASK WHY: he is given a better question, and shown who is waiting */
    /* WHERE THEY WAIT, for this ending: at the far edge of the second carpet, 4 m to his right as he kneels and a little
       ahead of him (he turns his head, and does not look behind him), in a loose row ACROSS his line of sight, so a
       phone's frame holds all four. (Stood where the morning's line stood, the first of them was two metres off and
       filled the picture, and hid the other three: photographed) */
    /* (and clear of the canopy's front left pole, which stood between the second of them and the third when they waited
       at the carpet's side: photographed. From where he kneels the pole is five degrees outside this row's end) */
    /* (v26.18: inside the hall the open floor is to his LEFT as he kneels, the dais running on to the east wall at his
       right: the bench's own place for them, turned over his own line to his teacher. They sit on their heels there, on
       the mats and the tile: waitSet) */
    const WAIT_C = (() => { const [cx, cz] = seatAt(4.32, 3.0), d = Math.hypot(cx - KNEEL2.x, cz - KNEEL2.z), ux = (cx - KNEEL2.x) / d, uz = (cz - KNEEL2.z) / d, dep = [0.14, -0.1, 0.18, -0.05];
      return [-0.84, -0.28, 0.28, 0.84].map((s, i) => [cx - uz * s + ux * dep[i], cz + ux * s + uz * dep[i]]); })();     // (0.56 m apart: at 0.67 a phone's widest lens cut the first of them down his middle: photographed)
    FILMS.C = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; FL.bai = false; endStage(); },
      frame(t, api) {
        const T = ENDT.C, Ph = cast.phoH, Wt = cast.wait;
        if (t >= T.close) { closeFrame(t - T.close, 'C', api); return; }
        if (FL.shot !== 'c1') { FL.shot = 'c1';
          Wt.forEach((P, i) => { put(P, WAIT_C[i][0], WAIT_C[i][1], faceTo(WAIT_C[i][0], WAIT_C[i][1], PHO2_AT[0], PHO2_AT[1]) + [0.1, -0.12, 0.06, -0.08][i]); if (P.ready) P.group.visible = true; });
          if (cast.ton.ready) cast.ton.group.visible = false; castSolid(); }
        const mid = [(WAIT_C[1][0] + WAIT_C[2][0]) / 2, HF + 0.62, (WAIT_C[1][1] + WAIT_C[2][1]) / 2];
        phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3C1', 'ph3C2', 'ph3C3']); auntRest(t);
        /* "For whom?": his own eyes go to them first */
        const kq = bump(t, T.ph3C2 + 1.6, T.backto + 0.6, 0.9, 1.0);
        lookNow(Ph, 'lens', 1 - kq, 0.5, 0); if (kq > 0) lookNow(Ph, mid, kq, 0.6, 0);
        /* those who wait: they sit on their heels, and look to the old man on his dais; the first of them meets his eye,
           and nods */
        Wt.forEach((P, i) => waitSet(i, t));
        const kn = bump(t, T.q3C1 + 2.2, T.q3C1 + 6.4, 0.9, 1.0);
        lookNow(Wt[0], 'lens', kn, 0.7, 0.02 + 0.06 * kn * Math.max(0, Math.sin((t - T.q3C1 - 3.2) * 2.4)));
        const kW = smo(sgk(t, T.turn, T.turn + 2.4)) * (1 - smo(sgk(t, T.backto, T.backto + 1.5)));
        const [fP, fD] = lensAt(t, [[0, 44, 33], [T.q3C0 + SECS['q3C0'], 38, 28], [T.ph3C1 + SECS['ph3C1'], 27, 20], [T.turn, 29, 21],
                                    [T.backto + 1.5, 32, 24], [T.ph3C3 + SECS['ph3C3'], 25, 18], [T.bow, 46, 34]]);
        const [yF, pT] = toPho(EK, fP, fD, kTalk);
        /* his head is turned: the four of them, whole, in one picture (a fit, for this screen); a slow drift along them
           as he says what he was shown */
        const pan = smo(sgk(t, T.turn + 2.0, T.q3C1 + SECS['q3C1'])), must = [];
        for (const [wx, wz] of WAIT_C) { must.push([wx, HF + 1.08, wz]); must.push([wx, HF + 0.02, wz]);
          const a = faceTo(wx, wz, PHO2_AT[0], PHO2_AT[1]); must.push([wx + Math.sin(a) * 0.6, HF + 0.3, wz + Math.cos(a) * 0.6]); }     // (and what each brought, on the tile before him)
        /* (and the row's two ends by their far SHOULDERS, not their middles: a fit is given the extent of what it holds, v25.5) */
        { const ex = WAIT_C[3][0] - WAIT_C[0][0], ez = WAIT_C[3][1] - WAIT_C[0][1], el = Math.hypot(ex, ez) || 1;
          must.push([WAIT_C[0][0] - ex / el * 0.32, HF + 0.8, WAIT_C[0][1] - ez / el * 0.32]); must.push([WAIT_C[3][0] + ex / el * 0.32, HF + 0.8, WAIT_C[3][1] + ez / el * 0.32]); }
        const Fw = fit(EK, [mid[0], HF + 0.58, mid[2]], isNarrow() ? 50 : 34, must), [yW0, pW] = aimOf(EK, Fw.at), yW = yW0 + 0.03 * (pan - 0.5);
        if (t >= T.bow && t < T.q3C3) bowEyes(EK, yF, pT, (t - T.bow) / (T.q3C3 - T.bow), 46, 34);
        else { handsFilm(0); eyes(EK, yawMix(yF, yW, kW), lp(pT, pW, kW), lp(fP, Fw.fl, kW), lp(fD, Fw.fl, kW)); }
      },
      end() { endTidy(); }
    };

    /* D · ASK TO MAKE IT STOP: he is taught to close and stay closed; he sits in the quiet; the chanting comes, and
       nothing takes him */
    /* (v26.18, his answer of 16 Nov: everything inside. He sits at the back of the emptied hall, on a mat of its last row,
       east of the hall's one free post, so the long look to his teacher across the room runs clear of it) */
    /* (on the row's EAST mat: from its third, the look to the second altar's banner ran through the free post, which stood
       in the middle of a phone's picture and cut the banner's face in two (photographed, v26.18); from here the post is
       twelve degrees west of the banner's middle, at the frame's side, and the look to his teacher is straight ahead) */
    const D_SIT = [2.55, HF + KNEEL.y, HIN.zN + 12.3];
    const STILLHAND = { fwd: 0.31, down: 0.21, right: 0.035, bare: true };      // (where his open hand is held for him to look at, higher than the last picture's: the chant's words stand under it)
    FILMS.D = {
      begin(api) { if (api.handsRoot) api.handsRoot.visible = false; FL.wai = false; FL.bai = false; endStage(); },
      frame(t, api) {
        const T = ENDT.D, Ph = cast.phoH;
        if (t < 0.7) myArmsAt(api, EK, 0, t < 0.6 ? [EK[0], EK[1] - 0.6, EK[2]] : null, 0, 0, t, t < 0.6);                // (v35.0: his own arms' shading built under the ending's first black, for his still hand)
        shutVisionAt(t - T.shut);                                                  // (v26.12: his opening closed, seen: SHUTV)
        if (t >= T.close) { closeFrame(t - T.close, 'D', api); return; }
        auntRest(t);
        if (t < T.sit) {
          /* (his eyes close on "stay", and open on a plain world: the look changes behind them) */
          if (t >= T.shut + SHUTV.fold[1] && FL.shot !== 'd2') { FL.shot = 'd2'; lit('HALLSHUT', 'two'); mistK = 0; if (kit && kit.hush) kit.hush(0.85, { secs: 0.8 }); }
          phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3D1', 'ph3D2', 'ph3D3']); lookNow(Ph, 'lens', 1, 0.5, 0);
          const [fP, fD] = lensAt(t, [[0, 44, 33], [T.q3D0 + SECS['q3D0'], 36, 27], [T.ph3D2 + SECS['ph3D2'], 28, 20], [T.shut, 25, 18], [T.shut + SHUTV.fold[1] - 0.05, 25, 18], [T.shut + SHUTV.fold[1], 48, 36], [T.sit, 44, 33]]);
          const [yF, pT] = toPho(EK, fP, fD, kTalk); eyes(EK, yF, pT, fP, fD);
        } else if (t < T.back) {
          if (FL.shot !== 'd3') { FL.shot = 'd3'; myBai.visible = false; if (cast.ton.ready) cast.ton.group.visible = false; castSolid(); }   // (Ton is clearing the ground: where the morning stood him, his back filled the far look at the bench: photographed)
          pose(Ph, 'Sit_to_Stand_Transition_M', 0.16 + 0.13 * Math.sin(t * 0.7), false);
          /* THE EMPTIED HALL, from a mat at its back: the rows of mats nobody sits on, the altar and its banner under the
             lamps; then the chanting from across the fields, through the walls, and his own hand, which is only his hand;
             then, across the room, the old man */
          const ts = t - T.chant, [yN, pN] = aimOf(D_SIT, [-2.2, HF + 1.75, HIN.zN + 0.1]), [yP, pP] = aimOf(D_SIT, phoFace());
          const kH = smo(sgk(ts, 0.9, 2.4)) * (1 - smo(sgk(t, T.q3D3 + 0.3, T.q3D3 + 2.2))), kP = smo(sgk(t, T.q3D3 + 0.6, T.q3D3 + 3.4)), kz = smo(sgk(t, T.q3D3 + 2.6, T.back - 0.6));
          const drift = 0.05 * Math.sin((t - T.sit) * 0.25);
          eyes(D_SIT, yawMix(yN + drift, yP, kP), lp(lp(pN, -0.52, kH), pP, kP), lp(62, 12.5, kz), lp(48, 9.5, kz));
          /* HIS OWN HAND, the one the player has had all game, at its own rest, lifted a little into his sight as his eyes
             go down to it: and it does not move. (Two other ways were photographed and refused: at its walking place the
             hand lay at the frame's foot under the chant's words; the engine's `reach` pose lifted clear of them was a
             limp hand hanging from a bent wrist, seen from the side it was never made to be seen from) */
          /* (v35.0, R240: that hand was a claw at the frame's foot, its wrist bent, seen from the one side it was never made to be seen from. He looks at his hand as a man does who wants to see whether it is his: open before him, palm up, as it lies in the last picture of the chapter with a petal on it; and it does
             not move) */
          { const yS = yawMix(yN + drift, yP, kP); myArmsAt(api, D_SIT, yS, null, 0, 0, t, false); myOpenHand(api, D_SIT, yS, kH, STILLHAND); }
          if (ts >= 0.3 && !FL.once.has('chant')) { FL.once.add('chant');
            if (kit && kit.captions) kit.captions([1, 2, 3].map((n) => ({ at: CHANT.far[n - 1][0], end: CHANT.far[n - 1][1], text: W['cap' + n], sub: W['cap' + n + 'Sub'] }))); }
        } else {
          if (FL.shot !== 'd4') { FL.shot = 'd4'; myOpenHand(api, D_SIT, 0, 0); myArmsAt(api, D_SIT, 0, null, 0, 0, t, false); handStill(0); if (api.handsRoot) api.handsRoot.visible = false; myBai.visible = true; if (kit && kit.captions) kit.captions(null); }
          phoFace(); phoTalkFace(); const kTalk = speaks(Ph, t, T, ['ph3D4']); lookNow(Ph, 'lens', 1, 0.5, 0);
          const [fP, fD] = lensAt(t, [[T.back, 46, 34], [T.q3D4 + SECS['q3D4'], 34, 25], [T.ph3D4 + SECS['ph3D4'], 27, 20], [T.close, 31, 23]]);
          const [yF, pT] = toPho(EK, fP, fD, kTalk); eyes(EK, yF, pT, fP, fD);
        }
      },
      end() { endTidy(); }
    };

    /* THE FILMS' OWN BEDS (M7): the ground's loops under each film, a pure function of the film's clock (the rest of a
       film's sound is its cues: z_tail.js). Each is a share of play's own level (BED), so a film that begins or ends on
       play's picture begins and ends on play's sound */
    function filmBeds(key, t) {
      let fest = 0, mus = 0, birds = 0, crick = 0, open = 0, shop = 0, hall = 0;
      if (key === 'open') { const T = OPENT, k4 = smo(sgk(t, T.o4 + 0.2, T.o4 + 1.8)), kf = smo(sgk(t, T.o4 + 1.8, T.o4 + 3.6));
        birds = 0.8 * k4 * (1 - 0.7 * kf); fest = kf; mus = 0.3 * kf;                      // his eyes open on the turf: birds, then the ground's noise comes up over them (its loudspeakers only a hint: the film's own music is still playing, and two musics at once are a clash; play begins on the ground's own)
        shop = smo(sgk(t, T.o1 + 0.3, T.o1 + 1.6)) * (1 - smo(sgk(t, T.o4 - 1.4, T.o4 - 0.3))); }   // and before it, his shop at night: its fridge, the street far off
      else if (key === 'festival') { const T = FEST, kc = smo(sgk(t, T.cut + 0.3, T.cut + 1.5)), kp = smo(sgk(t, T.sweep + 3.6, T.pho + 0.5));
        fest = lp(0.75, 1, kc) * (1 - 0.8 * kp); mus = kc * (1 - kp); }                    // the dance has its own piece (a cue); the ground's music comes back at the cut, and all of it falls away for the man in white
      else if (key === 'between') { const T = BETW;
        fest = 0.6 * (1 - smo(sgk(t, T.n1 + 0.5, T.n1 + 3.6)));                           // the day's noise falls away under the night's music
        crick = smo(sgk(t, T.n3 - 0.2, T.n3 + 0.8)) * (1 - smo(sgk(t, T.n5 - 0.5, T.n5 + 0.6)));
        birds = smo(sgk(t, T.n5, T.n5 + 1.5)); }                                          // first light: play's own morning
      /* (v26.18: every film after the morning's walk is inside the hall, and has the room's own tone under it, its birds
         through the door at the share play gives them inside: BIRDS_IN) */
      else if (key === 'tell' || key === 'answers') { birds = 0.45; hall = 1; }
      else if (key === 'A' || key === 'B' || key === 'C' || key === 'D') {
        const T = ENDT[key]; birds = 0.5; hall = 1;
        if (key === 'B') { birds = (0.5 + 0.6 * bump(t, T.silence, T.edge - 0.4, 0.6, 0.5)) * (1 - smo(sgk(t, T.edge - 0.5, T.edge + 0.1)));   // the long silence is held by the birds; the afternoon has its own bed (a cue)
          crick = smo(sgk(t, T.dusk, T.dusk + 1.0)); }                                    // dusk, and on through the close
        if (key === 'D') { birds = 0.5 * (1 - smo(sgk(t, T.shut + SHUTV.show[0], T.shut + SHUTV.fold[1]))) + 0.25 * smo(sgk(t, T.back, T.back + 1.5));   // the world closes; he comes back to a quieter morning
          hall = (1 - smo(sgk(t, T.shut + SHUTV.show[0], T.shut + SHUTV.fold[1]))) + 0.5 * smo(sgk(t, T.back, T.back + 1.5));
          open = 0.7 * bump(t, T.shut + SHUTV.show[0], T.shut + SHUTV.fold[1] - 0.3, 0.5, 1.4); }                      // (v26.12: the world heard open, as the lotus was in his first teaching, while it stands open in the dark)
        if (t >= T.close) { const tc = t - T.close; open = 0.6 * bump(tc, CLOSE.glow + 0.2, CLOSE.q3z1 + 2.0, 1.4, 1.6); }   // his own light in the close: the world heard a little open while it is on him
      }
      filmBed.on = true; filmBed.fest = BED.fest * fest; filmBed.mus = BED.mus * mus; filmBed.birds = BED.birds * birds; filmBed.crick = BED.crick * crick;
      filmBed.open = BED.open * open; filmBed.pull = 0; filmBed.shop = BED.shop * shop; filmBed.hall = BED.hall * hall; filmBed.hallmus = 0;
    }
    const films = {
      key: '',
      /* (the dancers: play has them on the ground all of day one; every film but the festival's was directed without
         them, so each begins with them put away, and play's frame shows them again) */
      begin(key, c, api) { FL.key = films.key = key; FL.api = api; FL.once.clear(); FL.lit = lookName; danceG.visible = false; burstsLand(); if (FILMS[key] && FILMS[key].begin) FILMS[key].begin(api); },
      /* (a film's own frame: play's frame does not run under it, so the levels are chosen here, from the film's lens: v24.22) */
      frame(key, t, api) { if (FILMS[key]) FILMS[key].frame(t, api);
        filmBeds(key, t);
        /* (a probe's viewfinder: tools/probes/e4c3beats.mjs tries a lens here before a shot is written; never set in play) */
        if (FL.vf) { fLens(FL.vf[6]); camAt([FL.vf[0], FL.vf[1], FL.vf[2]], [FL.vf[3], FL.vf[4], FL.vf[5]]); }
        /* (the cards before the lens, sized from the lens this frame ends on: c_zfx.js cardsToLens) */
        cardsToLens();
        peopleLevels(); lodTick(); },
      /* (HIS HANDS COME BACK when a film ends. Every film here hides them at its start, and the engine shows them again
         only after a film from play (v21.1): the opening film is not one, so play began with them hidden and the bai sri
         Ton hands him was never drawn until the festival's film had ended. Found at M8 by a photograph of it held) */
      end() { const F = FILMS[FL.key]; if (F && F.end) F.end(); if (FL.api && FL.api.handsRoot) FL.api.handsRoot.visible = true; FL.key = films.key = ''; FL.api = null; camera.rotation.z = 0; filmBed.on = false; },
    };

    /* ---------------------------------------------------------------- the stage's life */
    function snap() { return { phase }; }
    function restore() {}
    function reset() {
      films.end();
      dropTodo(); speakReset(); lineQ.length = 0; heard.clear(); turns.length = 0; ambReset();
      booted = false; preplaced = ''; dayClock.t = 0; lastWall = 0; lastWall0 = 0; pausedAt = 0;
      decOpen = false;
      for (const h of hotspots) { h.done = false; h.dwellT = 0; }
      /* everything a run changes is put back (v8.1: a same-chapter replay never runs build() again) */
      play.run++;
      Object.assign(play, { busy: false, turning: null, bow: null, bai: false, baiP: 0, baiTo: 0, baiSecs: 1, knelt: false, homage: false, pull: null, looked: false,
                            checked: false, bowed: false, breath: null, lookEase: null, tonGive: null, ymCarry: false, ymSet: null, pull3: 0, ymHands: null, away: false, chanting: false,
                            walk: null, said2: false, inK: -1 });
      play.asked = new Set(); open.k = 0; open.shown = -1; open.over = 0; open.i = -1; open.st = '';
      if (kit) {
        if (kit.abortEvent) kit.abortEvent();
        kit.objective(null, { complete: false });
        kit.root(false); kit.pose('standing', { secs: 0.05 });
        if (kit.hold) kit.hold(null);
        if (kit.pray) kit.pray(false, { secs: 0 });
        if (kit.tremble) kit.tremble(0, { secs: 0 });
        if (kit.pulse) kit.pulse(null);
        if (kit.chill) kit.chill(0, { secs: 0 });
        if (kit.smear) kit.smear(0, { secs: 0 });
        if (kit.hush) kit.hush(0, { secs: 0 });
        if (kit.lens) kit.lens(null, { secs: 0 });
        kit.presence(0);
        kit.daylight(null, 0);
        kit.setPhase('arrive');
        if (kit.captions) kit.captions(null);
        kit.waypoint(null);
      }
      handBaiHolder.add(handBai);
      phase = 'arrive';
      for (const P of people) { if (P.driver || !P.ready) continue; P.span = null; P.gaze = null; P.gazeK = 0; P.lay = null; P.layK = 0; armsBack(P); }
      whenReady(cast.pho, (P) => { P.rest.take = 'Sit_to_Stand_Transition_M'; });
      whenReady(cast.ym, (P) => { P.rest.take = 'seiza'; });
      /* (v8.1: "takes a scene set". Whoever a film or a beat left in a take of its own is back in the one he was built
         in: the man whose arms rose in the festival, the old man who knelt in an ending, both put away and both still
         in those takes when the run was read after a Retry (tools/probes/e4c3replay.mjs, 12 Nov). One who is still in
         his own is left alone, so his clock runs on and nobody on the bench falls into step with his neighbour. And
         every body's level is chosen afresh, as a first run chooses it: Grandmaster Pho has no middle body, and on a
         second run he was drawn in his full one from the spawn, held there by the band that stops a level flickering) */
      for (const P of people) { if (P.driver || !P.ready) continue; P.lvNow = -1; if (P.cur !== P.rest.take) rest(P, 0); }
      for (const M0 of crowd) M0.lvNow = -1;
      dayOneStage(); setFormation('arrive'); tonHome();
      baiPut(myBai, TON_BAI.x, TON_BAI.y, TON_BAI.z, TON_BAI.ry);
    }
    function blockers() {
      const out = [];
      const solid = (o, pad = 0.14) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); };
      for (const s of solids) solid(s);
      for (const b of crowdBlock) out.push(b);                                   // the crowd, a column a person (lifted out of his way when they are gone: crowdSolid)
      for (const b of dawnBlock) out.push(b);                                    // the two who clear up on day two
      for (const b of danceBlock) out.push(b);                                   // the six dancers, wherever they stand or walk (c_crowd.js)
      for (const k in castBlock) out.push(castBlock[k]);                         // and those of the cast who stand on the turf (each follows its person: castSolid)
      for (const g of hin.gates) out.push(g.box);                                // (v26.18) the turf's north gate and the hall's west door, shut until the morning's walk (hallShow)
      return out;
    }
    function dispose() {
      alive = false;
      myArmsDrop();                                                                 // (the engine's own hand is not this chapter's to dispose: c_zfx.js)
      const geos = new Set(), ms = new Set(), skels = new Set();
      world.traverse(o => {
        if (o.isSkinnedMesh && o.skeleton) skels.add(o.skeleton);                  // each skin's bone sheet is a texture of its own
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) ms.add(m);
      });
      for (const p of parsedGlb.values()) p.then(({ scene: sc }) => sc.traverse(o => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
          m.dispose();
        }
      })).catch(() => {});
      scene.remove(world);
      for (const o of owned) { if (o.parent) o.parent.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const k of skels) k.dispose();
      for (const m of ms) {
        for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const m of mats) m.dispose();
      for (const t of madeTex) t?.dispose?.();
      world.clear();
      S = null;
    }

    onePassCheck();                                      // (b_world1.js: every card given one pass is one flat plain card)
    const SNAP = [];                                     // (the proof's snapshot: stage.proofSnap)
    /* the ground he is kept on (stage.keepIn): the day's, and the morning's three boxes (HLANE, HALL and HIN are the
       hall's own numbers; the landing is the lane's foot east to the steps' solid, b_world1h.js buildHallWay) */
    const KEEP_DAY = { what: 'the ground of the Wai Kru', minX: DATA.bounds.minX, maxX: DATA.bounds.maxX, minZ: -9.8, maxZ: DATA.bounds.maxZ };
    const KEEP_MORNING_BOXES = [KEEP_DAY,
      { minX: HLANE.x0, maxX: HLANE.x1, minZ: HLANE.z0, maxZ: KEEP_DAY.minZ },
      { minX: -5.3, maxX: -1.3, minZ: HALL.z1 - 0.1, maxZ: HLANE.z0 },
      { minX: HIN.x0, maxX: HIN.x1, minZ: HIN.zN, maxZ: HALL.z1 }];
    const KEEP_MORNING = { what: 'the ground of the Wai Kru, the lane to the hall and the hall', boxes: KEEP_MORNING_BOXES,
      minX: Math.min(...KEEP_MORNING_BOXES.map(q => q.minX)), maxX: Math.max(...KEEP_MORNING_BOXES.map(q => q.maxX)),
      minZ: Math.min(...KEEP_MORNING_BOXES.map(q => q.minZ)), maxZ: Math.max(...KEEP_MORNING_BOXES.map(q => q.maxZ)) };
    const KEEP_MORNING_PH = new Set(['dawn', 'hall', 'knelt', 'told', 'breath', 'taught', 'decide']);
    /* WHOSE FACE MOVES (31 Dec 2026; Chad's R170, R307 "facial animations", inside his own shots, R377): of somebody drawn by several bodies, near and far, the one the face is made for, by itself; and while it is played that body stands (src/faces/plain.mjs `person`, `stands`) */
    const faceBodies = new Map(), faceBody = (P, i) => { if (!P || !P.ready || !P.lv || !P.lv[i] || !P.lv[i].length) return null; let q = faceBodies.get(P); if (!q) faceBodies.set(P, q = { get ready() { return P.ready; }, group: P.group, head: P.head, model: { traverse: (f) => { for (const m of P.lv[i]) f(m); for (const b in P.bone) f(P.bone[b]); }, add: (m) => P.model.add(m) } }); return q; },
      faceStands = (P, i) => (on) => { if (!P) return; if (on) { if (!P.fzOn) { P.fzOn = true; P.fz0 = P.force; } P.force = i; } else if (P.fzOn) { P.fzOn = false; P.force = P.fz0 == null ? null : P.fz0; } };
    return (S = {
      world, noteTex, blockers: blockers(),
      ready: () => true,
      /* (what each feels on a line: masters/v34.0/faces/notes/e4c3.txt; Grandmaster Pho unlit but for his robe, as he is) */
      faced: { load: 'e4c3faces', secs: SECS, unlit: { pho: phoLook }, people: {
        pho: { person: () => faceBody(cast.phoH && cast.phoH.group && cast.phoH.group.visible ? cast.phoH : cast.pho, 1), stands: (on) => faceStands(cast.phoH && cast.phoH.group && cast.phoH.group.visible ? cast.phoH : cast.pho, 1)(on), file: 'phohf', code: 'ph3', body: /\(face and hands\)$/, self: { seed: 3, lead: 'left', shows: 0.6, hold: 0.5, smile: 0.35, frown: 0.25, knit: 0.2, lift: 0.4, blink: 5.6, apart: 2.3, bed: 0.15, low: 0.28, side: 0.7, head: 0.4 }, mood: ['calm', 0.3] } } },
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      skyAt: () => FL.sky,                                                      // (the sky stands over the turf; a film's pocket set asks for it over itself)
      stepSound: stepNext,                                                      // his own feet on the grass: he left his sandals at the turf's edge (d_play.js STEPS_GRASS, v26.1)
      /* walktest: where play puts him besides the spawn, and the ground he must STAY on (v25.5): the turf, the gravel
         before the tables and the tents' fronts. He cannot leave it */
      /* (walktest reads the collision of the FIRST frame: the gathering, its people kneeling where the next morning
         finds him. So the morning's own arrival is not named here, where it would be tried against yesterday's crowd
         (it failed so the day the chapter was first put on walktest's list, 12 Nov): tools/probes/e4c3walk.mjs walks
         each of the chapter's three grounds in its own collision, from where each phase puts him) */
      arrivals: [{ what: 'in the line at his bench', x: LINE_AT.x, z: LINE_AT.z },
                 { what: 'kneeling at his place', x: PLACE.x, z: PLACE.z }],           // (v26.18: where he kneels before Grandmaster Pho is inside the hall now, behind a gate that is shut on the day walktest floods: tools/probes/e4c3walk.mjs walks the morning's own ground)
      /* (v26.18: the chapter's box reaches the hall's north wall now; on day one, which walktest floods, he is still held on
         the ground of the Wai Kru, by the gate across the lane's mouth and the columns either side of it. From the morning
         on, the gate open, his ground is three boxes: the turf, the lane with the landing before the west door, and the
         hall's inside (`boxes`, which tools/probes/e4c3walk.mjs reads; the four numbers are the three's sum, for a reader
         of one box) */
      get keepIn() { return KEEP_MORNING_PH.has(phase) ? KEEP_MORNING : KEEP_DAY; },
      /* (v26.18: the later ground walktest walks too: the next morning, the gate across the lane and the hall's west door
         open and yesterday's crowd gone, put in place the way a Continue lands (the stage reset, the phase set, its next
         live frame applying it) and flooded from where its phase puts him; the hall's three places name it, `ground`) */
      grounds: [{ what: 'the next morning', enter() { S.reset(); kit.setPhase('dawn:'); },
                  ready() { const i = S.info(); return i.phase === 'dawn' && i.applied && dayClock.t > 1.2 && !i.busy && !i.pending && !i.queued; } }],
      groundAt: hallGround,                                                     // the hall's steps and its floor, 0.48 m up (b_world1h.js)
      get phase() { return phase; },
      setPhase, applyPhase, after, dayClock, sayLine, queueLine, queueFn, queueGap,
      look, presets: PRESETS, films, crowdStats, setFormation,
      /* for the probes (tools/probes/e4c3drive.mjs): the play's own state and its beats by name */
      dbg: { hallShow, hallGlass, hin, hallIn, hallAtV, myGrip: GRIP, hold: HOLD, myArms: MYARMS, viewfinder(v) { FL.vf = v || null; }, clocks: { A: ENDT.A, B: ENDT.B, C: ENDT.C, D: ENDT.D, CLOSE, FEST, BETW, TELL, ANSW, OPEN: OPENT }, armsOf, handTo, handsTo, restHands, baiGrip, baiPut, play, open, cast, bursts, BAI, handBai, myBai, ymBai, petalBurst, auraAt, baiHands, baiRaise, lineBegin, dawnBegin, breathBegin, places: { PLACE, LINE_AT, KNEEL2, DAWN_AT, TABLES_AT }, dancers, dancersDir, danceBlock, dancerSpot, kids, kidsDir, kidPath, taper, extrasHeard, people, crowd, headDampLay,
        /* (v26.16: the stage's own black over the picture, 0 to 1: ending D's shut lays a black of its own before the lens,
           which the film's fade layer does not show; tools/probes/e4c3beats.mjs's lens step counts it as the black it is) */
        black: () => (shutVision.blk.visible && shutVision.blk.parent === camera ? shutVision.blk.material.opacity : 0) },
      who: () => people.filter(P => !P.driver).map(P => ({ key: P.key, ready: P.ready, take: P.cur, skin: P.lvShown, skins: P.lv.map(v => (v ? 1 : 0)).join('') })),
      /* (v26.11) THE SPEED-UPS' PROOF IN ONE PAGE: garb(on) turns NOGARB over. proofSnap() takes every ready body's laid
         poses off (armsBack) and keeps its bones' turns, places and sizes and its mixer's own buffers (three's mixer writes
         a bone only when its value changed since its last write, so what a run lays on depends on those buffers too);
         proofUnsnap() takes the poses off again and puts all of it back, so the two ways start from the same bits.
         relay() runs each body's take where it stands and lays every pose after it (what peopleTick lays); wind(t) the
         banners at t, their matrices returned; lazyProof (b_world1.js) the angles' own proof */
      garb(on) { NOGARB = !!on; return NOGARB; },
      lazyProof,
      proofSnap() { SNAP.length = 0; for (const P of people) { if (!P.ready) continue; armsBack(P);
          const B = []; for (const n in P.bone) { const b = P.bone[n]; B.push([b, b.quaternion.clone(), b.position.clone(), b.scale.clone()]); }
          const M = P.mixer, bufs = M ? M._bindings.map(x => [x, x.buffer.slice(), x.cumulativeWeight, x.cumulativeWeightAdditive]) : [];
          SNAP.push([P, B, M ? M._accuIndex : 0, bufs]); } return SNAP.length; },
      proofUnsnap() { for (const [P, B, ai, bufs] of SNAP) { armsBack(P);
          for (const [b, q, p0, s0] of B) { b.quaternion.copy(q); b.position.copy(p0); b.scale.copy(s0); }
          if (P.mixer) { P.mixer._accuIndex = ai; for (const [x, buf, cw, ca] of bufs) { x.buffer.set(buf); x.cumulativeWeight = cw; x.cumulativeWeightAdditive = ca; } } }
        return SNAP.length; },
      relay() { let n = 0; for (const P of people) { if (!P.ready) continue; n++; armsBack(P); P.mixer.update(0);
          if (P.hd) headDampLay(P); if (P.shd) shouldersLay(P); if (P.restLegs) seatLegsLay(P);
          if (P.restHands && !(P.layK > 0)) restHandsLay(P); if (!P.htLate) handsTrue(P); } return n; },
      wind(t) { windTick(t); return banners.im ? Array.from(banners.im.instanceMatrix.array) : null; },
      /* (a probe's timing: every ready body's take run and its poses laid n times, ms each time; lazy(on) puts every
         body's bones' angles the lazy way or three's own, so the two are timed on the same bodies in one page) */
      animBench(n = 20, dt = 1 / 60) { const t0 = performance.now(); for (let k = 0; k < n; k++) for (const P of people) { if (!P.ready) continue;
          armsBack(P); P.mixer.update(dt); if (P.hd) headDampLay(P); if (P.shd) shouldersLay(P); if (P.restLegs) seatLegsLay(P);
          if (P.restHands && !(P.layK > 0)) restHandsLay(P); if (!P.htLate) handsTrue(P); }
        return +((performance.now() - t0) / n).toFixed(3); },
      lazy(on) { let n = 0; for (const P of people) for (const k in P.bone) { (on ? lazyInstall : lazyUninstall)(P.bone[k]); n++; } return n; },
      /* (the load's proofs: every skinned mesh of every parsed file, its weights' bytes hashed after the seams' mends, with
         the mends' counts, to be compared with a load where fastTwins is off; and every vertex of every skinned mesh in the
         world read by three's getVertexPosition and by skinVertex in its pose as it stands, compared bit for bit) */
      async twinHash() { const out = {}; for (const [key, pr] of parsedGlb) { const r = await Promise.resolve(pr).catch(() => null); if (!r || !r.scene) continue; const hs = [];
          r.scene.traverse(o => { if (!o.isSkinnedMesh) return; for (const nm of ['skinIndex', 'skinWeight']) { const a = o.geometry.attributes[nm]; if (!a) continue;
            const ar = a.isInterleavedBufferAttribute ? a.data.array : a.array, u = new Uint8Array(ar.buffer, ar.byteOffset, ar.byteLength); let h = 2166136261;
            for (let i = 0; i < u.length; i++) { h ^= u[i]; h = Math.imul(h, 16777619); } hs.push((h >>> 0).toString(16)); } });
          out[key] = hs.join(' '); }
        return { mends: Object.assign({}, twinMends), files: Object.keys(out).length, hash: out }; },
      skinProof() { let meshes = 0, verts = 0, bad = 0; const A = new THREE.Vector3(), B = new THREE.Vector3();
        world.updateMatrixWorld(true);
        world.traverse(q => { if (!q.isSkinnedMesh || !q.skeleton || !q.geometry.attributes.skinIndex) return; meshes++; const L = skinMats(q), n = q.geometry.attributes.position.count;
          for (let i = 0; i < n; i++) { q.getVertexPosition(i, A); skinVertex(q, i, B, L); verts++; if (!Object.is(A.x, B.x) || !Object.is(A.y, B.y) || !Object.is(A.z, B.z)) bad++; } });
        return { meshes, verts, differing: bad }; },
      plan: { TURF, TABLES, HALL, TENT_W1, TENT_W2, TENT_E, CHIEF, BENCH, POLE, TON_TABLE, WEST_TABLE },
      /* the ground's own noises (ambTick): how many have sounded, and the last (a probe counts them over a stretch of play) */
      amb: () => ({ n: ambN, last: ambLast, next: +ambAt.toFixed(2), beds: Object.assign({}, bedMix), pan: +musPan.toFixed(3) }),
      /* Grandmaster Pho's look, for a probe that brackets it (tools/probes/e4c3beats.mjs: eval E.stage.phoLook.lift.value = 0.4) */
      phoLook,
      info: () => ({ phase, t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], until: +speak.until.toFixed(2),
                     pending: speak.pending ? speak.pending.name : null, decOpen, look: lookName, busy: play.busy, applied: booted,
                     waiting: [...waiting].sort(), mends: twinMends }),
      /* how much the world draws, by counting the thing itself (v25.5): meshes, triangles, and the pictures' memory */
      census: () => {
        let meshes = 0, tris = 0; const texs = new Set();
        world.traverse(o => { if (!o.isMesh && !o.isLine && !o.isLineSegments) return; let v = true; for (let q = o; q; q = q.parent) if (!q.visible) { v = false; break; }
          if (!v) return; meshes++;
          const g = o.geometry, n = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0);
          tris += n * (o.isInstancedMesh ? o.count : 1);
          for (const m of [].concat(o.material)) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) if (m && m[k] && m[k].image) texs.add(m[k].source || m[k]); });
        let mb = 0; for (const s of texs) { const im = s.data || s.image; if (im && im.width) mb += im.width * im.height * 4 * 1.33 / 1048576; }
        return { meshes, tris: Math.round(tris), textures: texs.size, texMB: +mb.toFixed(1) };
      },
      hotspots,
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }

