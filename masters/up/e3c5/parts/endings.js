    /* ====================================================== THE FOUR ENDINGS (CP8, §4.8) AND THE EPILOGUE (§4.9)
       One controller, chapter 4's shape (v22.0 CP9): each scene holds its cues and one track, and every picture is this
       controller's frame at the scene's clock — so a skip, a seek and a slow phone land on the picture the clock says.
       Each ending begins where the decision found him (on the floor against the bed's frame, 02:47) and is told in a
       world of its own: A in his BODY (the nights, the dawns, a giggle that is not his, an altar nobody is looking after
       any more), B on the SCREENS (the forum, the replies, a stranger's message), C on the ALTAR (piling higher every
       night), D at DAWN (the room, chapter 4's temple, the room in the first sun, the years). Then the EPILOGUE, the same
       in every ending: the owner's counter as first seen, and the case file's last words over the black. The card lies
       over the counter, the black clearing under it as the engine's cineEnd clears every scene's (keep.view, endFade):
       the three as first set down, under the last card of the episode. Every prop an ending touches is put back by endReset (the
       reset law: a value a scene set is cleared by whatever ends that scene). No hand holds anything small in close-up:
       a thing an ending needs in his hands stands in front of the lens with the hand below the frame (the bottle's
       lesson, Chad: "if you know its impossible for you to get the fingers right, then dont do that animation"). */
    const endLive = { on: '', shot: '', looked: '', props: null, epiU: 0 };
    /* (BYBED is CP7's, beside BYDESK: { x, z, eye }) */
    /* a bloom from the edges of sight (V2), on the lens: the colour of the child it belongs to, 0..1 */
    function bloomSet(k, hex) {
      const m = lens.bloom; if (!(k > 0.003)) { m.visible = false; return; }
      const { d, h, w } = lensWH(); lens.g.visible = true; lens.g.position.set(0, 0, -d);
      if (hex !== undefined) m.material.color.setHex(hex);
      lensPut(m, 0, 0, 2.3 * w, 2.3 * h, k);
    }
    /* the props the endings add to the room (built once, hidden; each ending shows what it uses) */
    function endProps() {
      if (endLive.props) return endLive.props;
      const R = worldR, P = {};
      // A · his own note on the top carton's printed face; the dust that settles on the stack and the altar
      P.sticky = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.07), M({ map: tex(makeStickyT(THREE, cnv)), roughness: 0.9 }));
      P.sticky.visible = false;
      if (roomLive.cartonTop) { P.sticky.position.set(0.03, 0.006, 0.0805); P.sticky.rotation.z = -0.06; roomLive.cartonTop.add(P.sticky); }
      const mDust = B({ map: tex(makeDustT(THREE, cnv)), transparent: true, opacity: 0.85, depthWrite: false, toneMapped: true });
      P.dust = [];
      const dustAt = (w, d, x, y, z, parent = R) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mDust); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.visible = false; m.renderOrder = 3; parent.add(m); P.dust.push(m); return m; };
      if (roomLive.cartonTop) dustAt(0.19, 0.15, 0, 0.0652, 0, roomLive.cartonTop);
      dustAt(0.2, 0.9, ROW.front + 0.065, ALTAR.top + 0.0055, (ALTAR_Z[0] + ALTAR_Z[2]) / 2);   // (over the runner, whose top is A.top + 0.004, and inside the altar's front edge)
      dustAt(0.12, 0.5, RISER.x, ALTAR.top + 0.006 + ALTAR.riser + 0.0035, (ALTAR_Z[0] + ALTAR_Z[2]) / 2);   // (v24.2, L5-12: on the gilt — it hung 9.75 cm over the altar's top through the shy one's bottle)
      // A · the grey that settles in the little one's hair (a few motes, flat on the crown)
      P.hairDust = new THREE.Mesh(new THREE.CircleGeometry(0.018, 16), mDust); P.hairDust.rotation.x = -Math.PI / 2;
      P.hairDust.position.set(RISER.x, KID_BASE + KIDS[2].h + 0.001, ALTAR_Z[2]); P.hairDust.visible = false; R.add(P.hairDust);   // (v24.2, L5-12: ON the crown — 1 cm under it, inside the hair)
      // A · the dust over the card where it fell (beyond the runner's end, on the bare top)
      P.cardDust = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.12), mDust); P.cardDust.rotation.x = -Math.PI / 2;
      P.cardDust.position.set(1.185, ALTAR.top + 0.0024, 1.03); P.cardDust.renderOrder = 3; P.cardDust.visible = false; R.add(P.cardDust);
      // A · the drinks gone flat (never changed): a dull brown where the red was; the straws bleached
      P.mFlat = M({ color: 0x5a3a2a, roughness: 0.6, transparent: true, opacity: 0.85 });
      P.strawCol = mStraw.color.getHex();
      return (endLive.props = P);
    }
    /* A's dashboard (nothing shipped, every order late) and C's calendar page (the month crossed through, its last Buddha
       Day unticked): each the room's own plane with its map swapped, put back by endReset */
    function dashLate(on) {
      const mon = roomLive.monitor, P = endProps(); if (!mon) return;
      if (!mon.userData.map0) mon.userData.map0 = mon.material.map;
      if (on && !P.dashL) P.dashL = tex(makeDashboardT(THREE, cnv, true));
      const want = on ? P.dashL : mon.userData.map0;
      if (mon.material.map !== want) { mon.material.map = want; mon.material.needsUpdate = true; }
    }
    function calSwap(page) {                                   // null: his own page; 'A': November, not a day crossed, its two Buddha Days gone by unticked (§4.8 A); 'C': October crossed through, the 29th unticked
      const cal = roomLive.calendar, P = endProps(); if (!cal) return;
      if (!cal.userData.map0) cal.userData.map0 = cal.material.map;
      if (page === 'A' && !P.calA) P.calA = tex(makeCalendarT(THREE, cnv, 0, 'NOVEMBER', [5, 12, 20, 28], [], 6, 30));
      if (page === 'C' && !P.calC) P.calC = tex(makeCalendarT(THREE, cnv, 31, 'OCTOBER', [7, 14, 21, 29], [7, 14, 21]));
      const want = page === 'A' ? P.calA : page === 'C' ? P.calC : cal.userData.map0;
      if (cal.material.map !== want) { cal.material.map = want; cal.material.needsUpdate = true; }
    }
    /* the desk chair turns with him while he sits in it (CP8: a swivel chair; turned to the altar, its own back filled the
       lower right of a phone's frame — the pick probe named it, 0.3 m from the lens) */
    function chairHome() { const ch = roomLive.chair; if (ch) { ch.position.x = -0.32; ch.rotation.y = 0.25; } }   // (where build() stands it)
    function chairShoved() { const ch = roomLive.chair; if (ch) { ch.position.x = -0.77; ch.rotation.y = 0.75; } }   // (v24.2, L5-6: where the shy one's film leaves it)
    function chairTurn() {
      const ch = roomLive.chair; if (!ch) return;
      const on = Math.hypot(yaw.position.x - CHAIR.x, yaw.position.z - CHAIR.z) < 0.16 && yaw.position.y > 0.85;
      ch.rotation.y = on ? 0.25 + yaw.rotation.y : 0.25;
    }
    /* the ending's light at once (a look a shot asks for, set once per shot change) */
    function endLook(name) { if (endLive.looked !== name) { endLive.looked = name; fLive.lit = null; look(name, 0); } }   // (CP13: the room's look replaces a film light, so fLight's memory of it goes)
    function endBegin(k, api) {
      const P = endProps();
      endLive.on = k; endLive.shot = ''; endLive.looked = '';
      peekSet(0); lensOff(); roomLive.smokeLean = 0; roomLive.smokeStill = 0; careLive.drumRate = 1;
      if (kit && kit.objective) kit.objective(null);
      if (api && api.handPose) api.handPose(null, 0);
      void P;
    }
    function endFrame(k, t, api) {
      if (endLive.on !== k) endBegin(k, api);
      const T = END[k];
      if (t >= T.epi) { epiFrame(t - T.epi, api); return; }
      if (k === 'A') endA(t, api); else if (k === 'B') endB(t, api); else if (k === 'C') endC(t, api); else endD(t, api);
      chairTurn();
    }
    /* everything an ending touched, as build() left it */
    function endReset() {
      const P = endLive.props;
      if (P) {
        P.sticky.visible = false; for (const d of P.dust) d.visible = false; P.hairDust.visible = false;
        mStraw.color.setHex(P.strawCol);
      }
      careLive.bottles.forEach(B2 => { if (B2 && B2.liq) { if (B2.liqMat0) B2.liq.material = B2.liqMat0; B2.liq.scale.y = 1; } });   // (v24.2, L2-4: and ending A's levels)
      if (roomLive.card && roomLive.card.userData.r0) { roomLive.card.position.copy(roomLive.card.userData.p0); roomLive.card.rotation.copy(roomLive.card.userData.r0); }
      if (roomLive.boxKey) roomLive.boxKey.rotation.x = 0;
      if (camera.fov !== 72) { camera.fov = 72; camera.updateProjectionMatrix(); }
      lensOff(); bloomSet(0);
      if (worldM) worldM.visible = false;
      roomLive.smokeLean = 0; roomLive.smokeStill = 0; careLive.drumRate = 1; careLive.catchK = 0;
      // B's: the laptop's own picture back, the phone off his eyes
      if (P && P.page) laptopPage(false);
      if (phone.g.parent === camera) phoneBeforeEyes(false);
      // C's: the night's extra things away, every carton back on the stack, the glints out
      if (P && P.c) { const C = P.c; [...C.bottles, ...C.wishes, ...C.toys, ...C.slips].forEach(o => { o.visible = false; }); C.pinCrushed.visible = false; }
      (roomLive.cartons || []).forEach(b2 => { b2.visible = true; });
      for (const G of careLive.glints) { G.t = 0; G.sp.visible = false; }
      // D's: the years' receipts and boards, the calendar's page, the envelope, the pen; the desk's packet put away; the temple's
      if (P && P.d) { const D = P.d; D.more.forEach(m => { m.visible = false; }); if (D.board2) D.board2.visible = false; if (D.calPage) D.calPage.visible = false;
                      D.env.visible = false; D.envUnder.visible = false; D.pen.visible = false; }
      if (careLive.incDesk) deskIncense(false);
      if (endLive.dTray) endLive.dTray.visible = false;
      if (endLive.dLights) endLive.dLights.forEach(L => { L.m.visible = L.h.visible = false; });
      if (endLive.dSparks) endLive.dSparks.forEach(q => { q.s.visible = false; });
      if (P && P.d && P.d.orbs) P.d.orbs.forEach(O => { O.core.visible = O.halo.visible = O.bloom.visible = false; });   // (v24.7: the window's lights)
      gardenSet(false);                                       // (v24.7: the monk back on his dais, the bowl in the hall, the hall's sky)
      dMonkRest();                                            // (the temple monk's head back at his rest: film M sees him too)
      dashLate(false); calSwap(null);
      if (P && P.cardDust) P.cardDust.visible = false;
      chairHome();
      if (roomLive.tapeDisp) roomLive.tapeDisp.position.y = 0.29;
      Object.assign(endLive, { on: '', shot: '', looked: '', epiU: 0 });
    }

    /* ---------------------------------------------------------------- A · STAY WITH THEM (worst, §4.8 A)
       Pity without a boundary: the little one asked him to stay, and he says yes. Told in his BODY: the nights, the dawns,
       the work and his mother let go, a giggle out of his own mouth that is not his, and an altar nobody is looking after
       any more — and the promise he made at the counter stopping with him (§2.5 4). Never a scare: the children are as
       they always were; what has changed is him. */
    const A_SHOTS = ['a0', 'a1', 'a2', 'a2b', 'a3', 'a4', 'a5', 'a6', 'a6b', 'a6c', 'a6d', 'a7'];
    function aShot(t) {
      const T = END.A;
      return t < T.a1 ? 'a0' : t < T.a2 ? 'a1' : t < T.a2b ? 'a2' : t < T.a3 ? 'a2b' : t < T.a4 ? 'a3' : t < T.a5 ? 'a4'
           : t < T.a6 ? 'a5' : t < T.a6b ? 'a6' : t < T.a6c ? 'a6b' : t < T.a6d ? 'a6c' : t < T.a7 ? 'a6d' : 'a7';
    }
    /* the room as each shot needs it — SET, every field, so a skip or a slow phone lands on the state its clock says */
    function aState(sh) {
      const P = endProps(), n = A_SHOTS.indexOf(sh);
      const later = n >= A_SHOTS.indexOf('a3'), days = n >= A_SHOTS.indexOf('a5');
      // the sticks: grey stubs from the night (a0), a fresh one lit in the little one's sand on night two (a1), and
      // after that nobody lights them (the stubs stay where they burnt out)
      for (let i = 0; i < 3; i++) stubShow(i, true);
      if (sh === 'a1') stickFresh(2);
      // the drinks: the red one's half drunk on night one, empty by the dawn; by the days, never changed, gone flat
      careLive.bottles.forEach((B2, i) => {
        if (!B2 || !B2.liq) return;
        if (!B2.liqMat0) B2.liqMat0 = B2.liq.material;
        B2.liq.scale.y = i === 0 ? (n <= 1 ? 0.5 : 0.04) : (days ? 0.6 : 1);
        B2.liq.material = days ? P.mFlat : B2.liqMat0;
      });
      mStraw.color.setHex(days ? 0xc8bcb4 : P.strawCol);
      cartonDown(n <= 1);                                         // (the carton the red one swiped, back on the stack by the morning)
      P.sticky.visible = later;
      P.dust.forEach(d => { d.visible = later; }); P.hairDust.visible = days;
      phone.g.visible = sh === 'a0' || sh === 'a4';                // (where it slid, and where it lies on night four)
      careLive.boxOpen = careLive.boxOpenTo = 0; careLive.drumRate = sh === 'a7' ? 0 : 1;   // (a7's frame lifts the lid and turns the drum itself)
      if (P.cardDust) P.cardDust.visible = days;
      dashLate(days);                                             // (the dashboard: nothing shipped since)
      calSwap(days ? 'A' : null);                                 // (and the calendar: not a day crossed, the Buddha Days gone by)
      const cd = roomLive.card;
      if (cd) {
        if (!cd.userData.r0) { cd.userData.p0 = cd.position.clone(); cd.userData.r0 = cd.rotation.clone(); }
        /* fallen flat before the box, FACE UP under the dust (CP8: laid face down it showed only its back, which a one-sided
           plane does not draw — by photograph the shot had no card in it); its top away from the lens, so it reads */
        if (days) { cd.position.set(1.185, ALTAR.top + 0.0012, 1.03); cd.rotation.set(-Math.PI / 2, -2.0, 0, 'YXZ'); }
        else { cd.position.copy(cd.userData.p0); cd.rotation.copy(cd.userData.r0); }
      }
      roomClock(n <= 1 ? '02:47' : n <= 3 ? '05:58' : sh === 'a4' ? '04:31' : '15:20');
      endLook(n <= 1 ? (sh === 'a1' ? 'BLUE' : 'DEEP') : n <= 4 ? 'DAWN' : sh === 'a4' ? 'DEEP' : 'DRAINED');
      if (sh === 'a4') endLook('DEEP');
      cityOut(n <= 1 || sh === 'a4' ? 0 : -1);                   // (the city's windows dark at the hours he keeps)
    }
    function endA(t, api) {
      const T = END.A, sh = aShot(t), ss = smooth, P = endProps();
      if (sh !== endLive.shot) { endLive.shot = sh; aState(sh); }
      /* no hands in A: the box's key turns under the lens with the hand below the frame (the bottle's lesson) */
      if (api && api.handsRoot) api.handsRoot.visible = false;
      if (api && api.handPose) api.handPose(null, 0);
      lensTo(72);
      bloomSet(0);
      if (sh === 'a0') {                                     // on the floor by the bed, his look on the little one
        camAt(BYBED.x, 0.58, BYBED.z, RISER.x, ALTAR.top + ALTAR.riser + 0.12, ALTAR_Z[2]);
      } else if (sh === 'a1') {                              // NIGHT TWO: a fresh stick in the little one's sand, and the blue
        const k = ss(cl01((t - T.a1) / 2.5));
        lensTo(48);
        camAt(ROW.mid - 0.42 + 0.06 * k, 0.94, ALTAR_Z[2] - 0.10, ROW.mid, ALTAR.top + 0.10, ALTAR_Z[2]);
        bloomSet(0.9 * ss(cl01((t - (T.a1 + 0.9)) / 0.5)) * (1 - ss(cl01((t - (T.a2 - 0.6)) / 0.6))), 0x8cbcff);
      } else if (sh === 'a2') {                              // DAWN: the clock on the bedside table, 05:58
        lensTo(44);
        camAt(-1.02, 0.70, -0.66, CLOCK_AT.x, CLOCK_AT.y, CLOCK_AT.z);
      } else if (sh === 'a2b') {                             // from the floor: the window grey-pink, the red one's bottle empty
        const k = ss(cl01((t - T.a2b) / (T.a3 - T.a2b)));
        camAt(BYBED.x, 0.58, BYBED.z, ROW.back, ALTAR.top + 0.10 + 0.22 * (1 - k), ALTAR_Z[0] + 0.1);
      } else if (sh === 'a3') {                              // the DRIVORA stack, untouched: dust, his note
        lensTo(46);
        const k = ss(cl01((t - T.a3) / 4)), C = roomLive.cartonTop;
        const cx = C ? C.position.x : 0.705, cy = C ? C.position.y : 0.195, cz = C ? C.position.z : -1.49;
        camAt(cx - 0.12 + 0.05 * k, cy + 0.26, cz + 0.55 - 0.06 * k, cx + 0.02, cy + 0.01, cz + 0.06);
      } else if (sh === 'a4') {                              // NIGHT FOUR: the amber, then 04:31 and his phone face-up, buzzing
        bloomSet(0.8 * ss(cl01((t - T.a4) / 0.4)) * (1 - ss(cl01((t - (T.a4 + 1.2)) / 0.9))), 0xffb060);
        /* (v24.7, Chad, of ending B's phone: "there is no need to shake the phone" — nor here: the buzz is heard, k5buzz) */
        phone.g.position.set(PHONE_FLOOR.x, 0.001, PHONE_FLOOR.z); phone.g.rotation.set(0, PHONE_FLOOR.ry, 0);
        phone.S.draw(t < T.vm ? 'missed' : t < T.dark ? 'vm' : 'dark', 0, '04:31');
        /* he leans over it to read it (CP8: from where he sits it was a smudge on a phone's screen, Ma's name unreadable):
           the lens comes over its foot and down, the screen the right way up, and narrows */
        const lean = ss(cl01((t - (T.a4 + 1.1)) / 1.6)), ux = -Math.sin(PHONE_FLOOR.ry), uz = -Math.cos(PHONE_FLOOR.ry);
        const sx = BYBED.x + 0.04, sz = BYBED.z - 0.04, ex = PHONE_FLOOR.x - ux * 0.10, ez = PHONE_FLOOR.z - uz * 0.10;
        lensTo(72 - 34 * lean);
        camAt(sx + (ex - sx) * lean, 0.60 - 0.25 * lean, sz + (ez - sz) * lean, PHONE_FLOOR.x + ux * 0.01, 0.0, PHONE_FLOOR.z + uz * 0.01);
      } else if (sh === 'a5') {                              // DAY: at the desk, drained; a giggle out of his own mouth; the shy one
        const turn = ss(cl01((t - T.turn) / 3.0)), fl = t > T.gig + 0.1 ? 0.03 * Math.exp(-(t - T.gig - 0.1) * 4) * Math.sin((t - T.gig) * 30) : 0;
        const M2 = roomLive.monitor ? roomLive.monitor.getWorldPosition(_ev5) : _ev5.set(0.1, 1.15, -1.66);
        const ty = lerp3([M2.x - 0.1, M2.y - 0.12, M2.z], [RISER.x, ALTAR.top + ALTAR.riser + 0.10, ALTAR_Z[1]], turn);
        camAt(CHAIR.x, 1.18 + fl, CHAIR.z, ty[0], ty[1], ty[2]);
      } else if (sh === 'a6') {                              // the drinks: old, flat, never changed; the straws bleached
        lensTo(44);
        /* (v24.2, L5-4: on a phone the three drinks were −2.66 and 2.32 of the frame's half-width — one drink — so there
           the lens slides along them, each in its turn; zAlong) */
        if (camera.aspect < 1) { const z = zAlong((t - T.a6 - 0.2) / 2.0); camAt(ROW.back - 0.55, 0.98, z - 0.10, ROW.back, ALTAR.top + 0.08, z + 0.06); }
        else camAt(ROW.back - 0.55, 0.98, ALTAR_Z[1] - 0.30, ROW.back, ALTAR.top + 0.08, ALTAR_Z[1]);
      } else if (sh === 'a6b') {                             // the sand cold; dust in the little one's hair
        lensTo(40);
        const k = ss(cl01((t - T.a6b) / 2.5));
        camAt(ROW.mid - 0.48, 1.02 + 0.05 * k, ALTAR_Z[2] - 0.06, RISER.x, ALTAR.top + ALTAR.riser * (0.2 + 0.8 * k) + 0.08 * k, ALTAR_Z[2]);
      } else if (sh === 'a6c') {                             // the box shut; the owner's card fallen flat in the dust before it
        lensTo(42);
        const bz = (RISER.z1 + ALTAR.z1) / 2;
        camAt(1.30 - 0.48, 0.98, bz - 0.26, 1.23, ALTAR.top + 0.02, bz);
      } else if (sh === 'a6d') {                             // the cork board's last receipt, weeks old; the calendar
        const k = ss(cl01((t - T.a6d) / 2.3));
        lensTo(56 - 18 * k);
        camAt(0.05, 1.40, -0.95, -0.42 + 1.27 * k, 1.36 + 0.12 * k, -1.79);
      } else {                                               // the key turned once; the tune running down
        /* the lid up and the key in view (CP8: by photograph the shot looked at a shut box from the side the key is not on):
           from the box's front corner, the lid lifting, the key turned once, then the drum turning slower and slower as the
           key unwinds, stopping before its phrase can end. careFrame does not turn the drum here: this shot does */
        lensTo(44);
        const bz = (RISER.z1 + ALTAR.z1) / 2, u = t - T.a7;
        camAt(1.30 - 0.44, 0.97, bz + 0.21, 1.30, ALTAR.top + 0.05, bz + 0.01);
        careLive.boxOpen = careLive.boxOpenTo = ss(cl01((u - 0.2) / 0.6));
        /* (CP13, the sound lens: the run's 12.5 s take sounds past 63 s while the drum stopped at 56.4 — the drum now turns
           slower and slower until the black at 57.9, and the take is faded with the black.
           v24.3, L3-2: the take is re-made 5.0 s long (masters/v24.2/fates2.py) and starts as the key has turned, so its
           stop is HEARD before the black: the drum follows its rate exactly — 1.0 -> 0.27, eased — and stops with it) */
        const w = ss(cl01((u - 0.8) / 1.0)), kd = cl01((u - 1.85) / 5.0);
        const run = 1.65 * 5.0 * (kd - 0.73 * (kd * kd * kd - kd * kd * kd * kd / 2));   // (5.24 rad in all)
        if (roomLive.boxKey) roomLive.boxKey.rotation.x = -Math.PI * 2 * w + Math.PI * 2 * (run / 5.24);
        if (roomLive.boxDrum) roomLive.boxDrum.rotation.x = run;
      }
    }
    const _ev5 = new THREE.Vector3();
    /* a fresh stick in a sand bowl: the whole stick, its ember lit (A's night two, D's morning) */
    function stickFresh(i) {
      const sk = careLive.sticksSet[i]; if (!sk) return;
      sk.visible = true;
      const inc = sk.children[0]; if (inc) { inc.scale.y = 1; inc.position.y = 0.09; inc.material = mStickLit; }
      if (roomLive.embers[i]) { roomLive.embers[i].visible = true; roomLive.embers[i].position.y = ALTAR.top + 0.02 + 0.01 + 0.16; }
    }

    /* ---------------------------------------------------------------- THE EPILOGUE (§4.9, every ending, 30 s)
       The man looking back. It opens on THEM as the owner first set them down — World S's counter, the red cloth opened,
       the music box beside them — warm, and the lens coming slowly down onto the three; then (v24.7) the lens drawn back
       across his shop, out through its glass and down the closed mall under the case file's own last words, his light the
       last one lit; and the black. The counter is put back as first seen (and by reset, counterReset). */
    function epiSet() {
      setShow(cntLive.bundleSet, false, true); setShow(cntLive.clothSet, true, true);
      for (const S2 of cntLive.kidSet) setShow(S2, true, true);
      setShow(cntLive.boxSet, true, true);
      setShow(cntLive.cardSet, false, true); setShow(cntLive.penSet, false, true); setShow(cntLive.bagSet, false, true);
      if (cntLive.box) { cntLive.boxOpen = cntLive.boxOpenTo = 1; }
    }
    function epiFrame(u, api) {
      if (endLive.shot !== 'epi') {
        endLive.shot = 'epi'; endLive.looked = ''; epiSet(); fLight(SHOP_EVE); lensOff();
        /* (CP13, the films lens: a skip from B's phone shots jumps straight here, and the phone stayed on the lens under
           the card — B's own last shots put it down, a skip never runs them) */
        if (phone.g.parent === camera) phoneBeforeEyes(false);
      }
      endLive.epiU = u;                                    // (v24.3: mixBeds takes World S's beds down with the epilogue's black)
      if (api && api.handsRoot) api.handsRoot.visible = false;
      if (api && api.handPose) api.handPose(null, 0);
      const ss = smooth;
      if (u < EPI.e2) {
        /* E1 · all three in the frame on THIS screen (film M's rule): the lens as far back as the screen's width needs, 0.29 m
           either side of the middle one, coming down onto them over the shot */
        const k = ss(cl01(u / EPI.down)), zoom = camera.aspect >= 1 ? 12 : 0;
        lensTo(72 - zoom);
        const hw = Math.tan((72 - zoom) * Math.PI / 360) * camera.aspect, D = Math.max(0.62, 0.31 / hw) * (1.12 - 0.12 * k);
        /* (CP8: aimed at the three from the first frame, the owner's head stood at the frame's top edge and was cut by it; the
           lens begins on him, his face whole, and comes down onto them) */
        camAt(SX + CNT.x - 0.86 * D, CNT.y + 0.14 + 0.46 * D, CNT.z - 0.02, SX + CNT.x, CNT.y + 0.11 + 0.24 * (1 - k), CNT.z);
      } else if (u < EPI.e3) {
        /* E2 · "Looking back today…": the lens drawn back from the counter across his shop to its door, the owner and the
           three on his red cloth growing small in it (v24.7) */
        const k = ss(cl01((u - EPI.e2) / (EPI.e3 - EPI.e2)));
        lensTo(56);
        const p = lerp3([SX + 2.15, 1.50, -2.30], [SX + 0.35, 1.60, -0.55], k);
        camAt(p[0], p[1], p[2], SX + CNT.x + 0.2, 1.22 + 0.06 * k, CNT.z + 0.05);
      } else if (u < EPI.e4) {
        /* E3 · "Some lessons are only learned by living them": outside his glass, the opening film's O2 run backwards — his
           light in the dark mall, him at his counter */
        const k = ss(cl01((u - EPI.e3) / (EPI.e4 - EPI.e3)));
        lensTo(60);
        const p = lerp3([SX + 2.95, 1.6, 1.45], [SX + 3.15, 1.62, 2.05], k);
        camAt(p[0], p[1], p[2], SX + OWN.x - 0.4, 1.32, OWN.z + 0.1);
      } else {
        /* E4 · "This is the one experiment…": back down the closed corridor, his shop the one light left — and only then
           the black (fade0) */
        const k = ss(cl01((u - EPI.e4) / (EPI.fade1 - EPI.e4)));
        lensTo(66);
        const p = lerp3([SX + 1.6, 1.62, 2.3], [SX - 5.5, 1.62, 2.45], k);
        camAt(p[0], p[1], p[2], SX + 1.4, 1.3, -0.6);
      }
    }

    /* ---------------------------------------------------------------- B · TELL THE WORLD (bad, §4.8 B)
       He wants to be believed, so he makes them a story. Told on the SCREENS: chapter 4's AMULET TALK on his laptop, his
       thread typed and posted; the replies on his phone by morning; the repost that turns them into the very horror the
       chapter clears; the old member's kind warning; a stranger who tried it; the thread deleted, and the reposts staying
       where they are. Nobody in it is cruel (v21.30). Every screen is drawn for a phone first: a narrow centre column on
       the laptop (the lens stands as far back as a phone's width needs to hold it), the phone upright before his eyes
       with his hand below the frame (no fingers on a phone — the bottle's lesson). */
    const B_SHOTS = ['b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9', 'b10', 'b11', 'b12'];
    function bShot(t) {
      const T = END.B;
      return t < T.b1 ? 'b0' : t < T.b2 ? 'b1' : t < T.b3 ? 'b2' : t < T.b4 ? 'b3' : t < T.b5 ? 'b4' : t < T.b6 ? 'b5'
           : t < T.b7 ? 'b6' : t < T.b8 ? 'b7' : t < T.b9 ? 'b8' : t < T.b10 ? 'b9' : t < T.b11 ? 'b10' : t < T.b12 ? 'b11' : 'b12';
    }
    /* where the laptop's screen is and which way it faces (its hinge tips it back 0.3 rad) */
    const _bs = new THREE.Vector3(), _bn = new THREE.Vector3(), _bq = new THREE.Quaternion();
    function laptopScreen() {
      const S2 = roomLive.screen; if (!S2) return null;
      S2.updateWorldMatrix(true, false); S2.getWorldPosition(_bs); S2.getWorldQuaternion(_bq);
      _bn.set(0, 0, 1).applyQuaternion(_bq);
      return { p: _bs, n: _bn };
    }
    /* the phone before his eyes: a child of the camera, upright, its screen to the lens, its foot below the frame's edge
       (the hand that holds it is under the frame) */
    function phoneBeforeEyes(on, tilt = 0) {
      const g = phone.g;
      if (on) {
        if (g.parent !== camera) { if (g.parent) g.parent.remove(g); camera.add(g); }
        g.visible = true;
        g.position.set(0.0, -0.004, -0.152); g.rotation.set(Math.PI / 2 - 0.12 + tilt, 0, 0);   // (the screen faces the lens: its +y up the frame)
        /* (CP8: at 0.235 m its words were 9 px high on a phone, the old member's reply unreadable; at 0.152 it fills 70 % of the
           frame's height, inside the letterbox, and three quarters of a phone's width) */
      } else if (g.parent === camera) {
        camera.remove(g); worldR.add(g);
        g.position.set(PHONE_FLOOR.x, 0.001, PHONE_FLOOR.z); g.rotation.set(0, PHONE_FLOOR.ry, 0);
      }
    }
    function bState(sh) {
      const P = endProps(), n = B_SHOTS.indexOf(sh);
      // the room at 3 a.m. until the dawn; the night's evidence stays (the stubs, the bottle, the carton) until he relights
      for (let i = 0; i < 3; i++) { if (sh === 'b12') { /* the frame lights them */ } else stubShow(i, true); }
      cartonDown(n < B_SHOTS.indexOf('b5'));
      roomClock(n <= 4 ? '03:04' : '06:58');
      cityOut(n <= 4 ? 0 : -1);                                  // (the block's windows: the late few, then the morning's none)
      endLook(n <= 4 ? 'DEEP' : 'DAWN');
      // the laptop: its page while he writes (the page's own texture on the screen's plane), asleep by the dawn
      laptopPage(n >= 1 && n <= 4);
      // the phone: on the desk by the dawn, buzzing; then before his eyes
      if (n === 5) { phoneBeforeEyes(false); phone.g.visible = true; phone.g.position.set(0.04, DESK.top + 0.018, -1.27); phone.g.rotation.set(0, -0.3, 0); }   // (on the slab's surface: DESK.top is its middle)
      else if (n >= 6 && n <= 10) phoneBeforeEyes(true);
      else { phoneBeforeEyes(false); phone.g.visible = n === 0; }
      void P;
    }
    /* the laptop's own page, drawn on its screen's plane while B needs it (the map put back by endReset) */
    function laptopPage(on) {
      const S2 = roomLive.screen, P = endProps(); if (!S2) return;
      if (!P.page) { P.page = makeLaptopPage(THREE, cnv); tex(P.page.t); }
      if (!S2.userData.map0) S2.userData.map0 = S2.material.map;
      const want = on ? P.page.t : S2.userData.map0;
      if (S2.material.map !== want) { S2.material.map = want; S2.material.needsUpdate = true; }
    }
    function endB(t, api) {
      const T = END.B, sh = bShot(t), ss = smooth, P = endProps();
      if (sh !== endLive.shot) { endLive.shot = sh; bState(sh); }
      if (api && api.handsRoot) api.handsRoot.visible = false;
      if (api && api.handPose) api.handPose(null, 0);
      lensTo(72); bloomSet(0);
      if (sh === 'b0') {                                      // by the bed, his look on the three, then across to the desk
        const k = ss(cl01((t - 1.6) / 2.0));
        const L = lerp3([RISER.x, ALTAR.top + ALTAR.riser + 0.12, ALTAR_Z[1]], [-0.2, 0.86, -1.57], k);
        camAt(BYBED.x, 0.58, BYBED.z, L[0], L[1], L[2]);
      } else if (sh === 'b1' || sh === 'b2' || sh === 'b3') { // at the desk: the page, typed in, and POST
        const s2 = laptopScreen(); if (!s2) return;
        const typed = sh === 'b1' ? 0 : sh === 'b2' ? Math.floor(P.page.LEN * ss(cl01((t - T.b2) / (T.b3 - T.b2 - 1.0)))) : P.page.LEN;
        P.page.draw(sh === 'b3' ? 'posted' : 'new', typed);
        const f = sh === 'b1' ? 56 : 44;
        lensTo(f);
        /* as far back as THIS screen's width needs to hold the page's centre column (0.20 m across) */
        const hw = Math.tan(f * Math.PI / 360) * camera.aspect, d = Math.max(0.27, 0.105 / hw) * (sh === 'b1' ? 1.6 : 1.0);
        const k = sh === 'b2' ? ss(cl01((t - T.b2) / 6)) : 1;
        const D = d * (1.06 - 0.06 * k);
        camAt(s2.p.x + s2.n.x * D, s2.p.y + s2.n.y * D + 0.01, s2.p.z + s2.n.z * D, s2.p.x, s2.p.y + 0.004, s2.p.z);
      } else if (sh === 'b4') {                               // over his shoulder: the three, lit cold blue by the screen
        const k = ss(cl01((t - T.b4) / 1.4));
        const L = lerp3([-0.2, 0.86, -1.57], [RISER.x, ALTAR.top + ALTAR.riser + 0.12, ALTAR_Z[1]], k);
        camAt(CHAIR.x, 1.18, CHAIR.z, L[0], L[1], L[2]);
        bloomSet(0.35 * k, 0x6a8ad8);
      } else if (sh === 'b5') {                               // DAWN: asleep at the desk, his head coming up; the phone buzzing
        const k = ss(cl01((t - T.b5) / 2.2));
        /* (v24.7, Chad: "why is the phone shaking so much like that, there is no need to shake the phone" — it lies still on
           the desk; its buzz is heard) */
        phone.g.position.x = 0.04;
        /* (CP13: its count steps 12 times a second — every new number is a repaint and an upload of a 576×1248 canvas — and
           its bar reads the lock screen's hour, not the night's 02:47) */
        P.ph = P.ph || 0; phone.S.draw('buzz', Math.min(207, Math.floor(12 + Math.floor((t - T.b5) * 12) / 12 * 40)), '06:58');
        camAt(CHAIR.x, 0.92 + 0.26 * k, CHAIR.z - 0.05 * (1 - k), 0.04, DESK.top + 0.03, -1.27);
      } else if (sh === 'b11') {                              // up from the phone at the three in the grey morning
        const k = ss(cl01((t - T.b11) / 1.6));
        camAt(CHAIR.x, 1.18, CHAIR.z, RISER.x, ALTAR.top + ALTAR.riser + 0.10 + 0.4 * (1 - k), ALTAR_Z[1]);
      } else if (sh === 'b12') {                              // kneeling, the three sticks lit again; the smoke rising
        const k = ss(cl01((t - T.b12) / 1.2));
        lensTo(50);
        for (let i = 0; i < 3; i++) if (t > T.b12 + 1.0 + i * 0.6) stickFresh(i);
        /* (v24.2, L5-4: a desktop stands 16 cm further back — the red one's tip was off its left edge, −1.07 — and a phone
           slides along the three as each is lit, which its frame cannot hold together: the tips were ±3.3–3.8) */
        if (camera.aspect < 1) { const z = zAlong((t - T.b12 - 0.9) / 1.5); camAt(ROW.mid - 0.46, 0.96, z - 0.04, ROW.mid, ALTAR.top + 0.10 + 0.08 * k, z); }
        else camAt(ROW.mid - 0.62, 0.99, ALTAR_Z[1] - 0.04, ROW.mid, ALTAR.top + 0.10 + 0.08 * k, ALTAR_Z[1]);
      } else {                                                // b6 … b10: the phone before his eyes
        const scroll = sh === 'b6' ? Math.floor((t - T.b6) * 1.4) : 0;
        /* (CP13: the share count climbs in twelfths of a second and stops at the 1,206 the delete dialog then reports — it
           ran on to 1,289 and went DOWN; the morning's hour in the bar) */
        phone.S.draw(sh === 'b6' ? 'thread' : sh === 'b7' ? 'repost' : sh === 'b8' ? 'member' : sh === 'b9' ? 'dm' : (t < T.b10 + 1.5 ? 'delete' : 'deleted'),
                     sh === 'b6' ? scroll : sh === 'b7' ? Math.min(1206, Math.floor(380 + Math.floor((t - T.b7) * 12) / 12 * 260)) : 0, '07:02');
        /* (v24.7, Chad: "there is no need to shake the phone" — the stranger's message trembled it 4 mm at 31 Hz, 15 cm from
           the lens: it is held still before his eyes now; the message and its sting carry the fright) */
        phone.g.position.x = 0; phone.g.position.y = -0.004;
        camAt(CHAIR.x, 1.18, CHAIR.z, CHAIR.x, 1.05, CHAIR.z - 1.0);
      }
    }

    /* ---------------------------------------------------------------- C · WISH FOR IT ALL (bad, §4.8 C — Chad's option)
       The owner's "you are giving them something they never had", turned inside out: he stops giving and starts asking,
       and the asking takes over his mind. Told on the ALTAR, piling higher every night. The three never ask him for
       anything and never punish him; the harm is his own wanting (§2.4). And when his wanting reaches its peak — the
       lottery's numbers, the very thing the owner said never to keep them for — nothing answers (v24.7: it was a wish
       against a rival, "make him lose everything", and Chad: "that makes the kuman seem malicious"). */
    const C_SHOTS = ['c0', 'c1', 'c2a', 'c2b', 'c2c', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c10', 'c11'];
    function cShot(t) {
      const T = END.C;
      return t < T.c1 ? 'c0' : t < T.c2 ? 'c1' : t < T.c2b ? 'c2a' : t < T.c2c ? 'c2b' : t < T.c3 ? 'c2c' : t < T.c4 ? 'c3'
           : t < T.c5 ? 'c4' : t < T.c6 ? 'c5' : t < T.c7 ? 'c6' : t < T.c8 ? 'c7' : t < T.c9 ? 'c8' : t < T.c10 ? 'c9' : t < T.c11 ? 'c10' : 'c11';
    }
    /* C's things: more drinks for them every night, toys still in their packets, a wish slip under every bottle in his own
       hand, the order slips pinned over the merit receipts — built once, hidden (endReset hides them) */
    function cProps() {
      const P = endProps(); if (P.c) return P.c;
      const R = worldR, A = ALTAR, C = { bottles: [], toys: [], wishes: [], slips: [] };
      const WORDS = ['ORDERS', 'MONEY', 'LUCK'], tW = WORDS.map(w => tex(makeWishT(THREE, cnv, w)));
      // the extra drinks, night by night: (child, offset along the runner, night it appears)
      /* (CP13, the geometry lens: at ±0.09 six of the seven stood 1.6–2.4 cm into a water cup or a first bottle; at ±0.13
         each clears its own child's cup and bottle and the next child's extra) */
      [[0, -0.13, 1], [0, 0.13, 2], [1, -0.13, 1], [1, 0.13, 3], [2, -0.13, 2], [0, -0.20, 3], [2, 0.13, 3]].forEach(([i, dz, night], k) => {
        const b = makeBottle(); b.cap.visible = false;
        const st = makeStraw(); st.g.position.y = 0.012; st.top.rotation.z = -1.15; b.g.add(st.g);
        b.g.position.set(ROW.back + (k % 2 ? -0.03 : 0.02), A.top, ALTAR_Z[i] + dz); b.g.rotation.y = (k * 1.7) % 1 - 0.5;
        b.g.visible = false; b.g.userData.night = night; R.add(b.g); C.bottles.push(b.g);
        // and under it, folded, his wish
        const w = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.03), M({ map: tW[k % 3], roughness: 0.9 }));
        w.rotation.set(-Math.PI / 2, 0, (k * 0.7) % 1 - 0.5); w.position.set(ROW.back - 0.035, A.top + 0.0055, ALTAR_Z[i] + dz + 0.02);   // (on the runner)
        w.visible = false; w.userData.night = night; R.add(w); C.wishes.push(w);
      });
      // the toys, still in their packets (a printed card back, a clear blister), their fronts to the mat (CP8: turned along
      // the row they stood edge-on to him, coloured planks by photograph)
      const tCols = [0xd83a3a, 0x3a7ad8, 0xe8b83a, 0x5ab06a], TOYS = ['car', 'robot', 'duck', 'plane', 'car'];
      for (let k = 0; k < 5; k++) {
        const g = new THREE.Group(); g.position.set(ROW.front - 0.02 + (k % 2) * 0.03, A.top + 0.004, (ALTAR_Z[0] + ALTAR_Z[2]) / 2 + (k - 2) * 0.17); g.rotation.y = -Math.PI / 2 + (((k * 0.9) % 1.2) - 0.6) * 0.5;
        const mP = M({ color: tCols[k % 4], roughness: 0.6 }), mF = M({ map: tex(makeToyT(THREE, cnv, TOYS[k], tCols[k % 4])), roughness: 0.6 });
        const pc = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.10, 0.012), [mP, mP, mP, mP, mF, mP]); pc.position.y = 0.05; g.add(pc);
        box(0.05, 0.06, 0.018, 0, 0.055, 0.012, M({ color: 0xeef4f8, roughness: 0.15, transparent: true, opacity: 0.55 }), g, false);
        g.visible = false; g.userData.night = 1 + (k % 3); R.add(g); C.toys.push(g);
      }
      // the order slips, pinned over the merit receipts on the cork board
      for (let k = 0; k < 5; k++) {
        const r0 = roomLive.receipts[k % roomLive.receipts.length]; if (!r0) break;
        const s2 = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.1), M({ map: tex(makeOrderSlipT(THREE, cnv)), roughness: 0.9 }));
        r0.updateWorldMatrix(true, false); r0.getWorldPosition(_cv); r0.getWorldQuaternion(_cq);
        s2.position.copy(_cv).add(_cv2.set(0.02 * (k - 2), 0.012 * (k % 2), 0.004).applyQuaternion(_cq)); s2.quaternion.copy(_cq); s2.rotateZ(0.08 * (k - 2));
        s2.visible = false; s2.userData.day = 1 + Math.floor(k / 2); R.add(s2); C.slips.push(s2);
      }
      // the little one's pinwheel, crushed (a copy: his own stays on the altar), and the owner's card beside it
      const pw = roomLive.pinwheel ? roomLive.pinwheel.clone(true) : new THREE.Group();
      pw.scale.set(1, 0.35, 0.6); pw.children.forEach((b2, j) => { b2.rotation.x = 0.6 * (j % 2 ? 1 : -1); });
      pw.visible = false; C.pinCrushed = pw; R.add(pw);
      return (P.c = C);
    }
    const _cv = new THREE.Vector3(), _cv2 = new THREE.Vector3(), _cq = new THREE.Quaternion();
    function cState(sh) {
      const C = cProps(), n = C_SHOTS.indexOf(sh);
      const night = n < C_SHOTS.indexOf('c3') ? 0 : sh === 'c3' ? 1 : 3;      // (c3 counts the nights up on its own clock)
      C.bottles.forEach(b2 => { b2.visible = night >= b2.userData.night; });
      C.wishes.forEach(w => { w.visible = night >= w.userData.night; });
      C.toys.forEach(g => { g.visible = night >= g.userData.night; });
      C.slips.forEach(s2 => { s2.visible = n >= C_SHOTS.indexOf('c2b'); });
      for (let i = 0; i < 3; i++) stubShow(i, n < C_SHOTS.indexOf('c2a'));
      if (n >= C_SHOTS.indexOf('c3')) for (let i = 0; i < 3; i++) stickFresh(i);
      cartonDown(n < C_SHOTS.indexOf('c2a'));
      roomClock(n <= 1 ? '02:50' : n <= 5 ? '22:40' : n === 7 || n >= 8 ? '03:33' : '23:58');
      endLook(n <= 1 ? 'DEEP' : n <= 4 ? 'AFTERNOON' : n <= 6 ? 'NIGHT' : 'HARSH');
      cityOut(n <= 1 ? 0 : n <= 4 ? -1 : n <= 6 ? 1 : 0);         // (the block's windows: late, none by day, the evening's, late)
      calSwap(n >= C_SHOTS.indexOf('c2c') ? 'C' : null);         // (the month crossed through; its last Buddha Day with no tick)
      laptopPage(false);
      C.pinCrushed.visible = n >= C_SHOTS.indexOf('c10');
    }
    function endC(t, api) {
      const T = END.C, sh = cShot(t), ss = smooth, C = cProps();
      if (sh !== endLive.shot) { endLive.shot = sh; cState(sh); }
      const raised = sh === 'c1' ? ss(cl01((t - T.c1 - 0.3) / 0.6)) : 0;
      if (api && api.handsRoot) api.handsRoot.visible = raised > 0.002;
      /* the clasp low, the joined fingers in the frame's lower quarter under the red one (CP8: at −0.17 the hands filled a
         phone's frame and hid him; at −0.35 only their tips touched its edge), coming up from under the edge */
      if (api && api.handPose) api.handPose(raised > 0.002 ? 'pray' : null, 1, { y: -0.28 - 0.4 * (1 - raised) });   // (the clasp whole, rising: a blend from rest passed a pointing hand through the frame)
      lensTo(72); bloomSet(0);
      if (sh === 'c3') {                                         // the altar growing, a cut each night (night 1, 2, 3)
        const nn = 1 + Math.min(2, Math.floor((t - T.c3) / ((T.c4 - T.c3) / 3)));
        C.bottles.forEach(b2 => { b2.visible = nn >= b2.userData.night; }); C.wishes.forEach(w => { w.visible = nn >= w.userData.night; });
        C.toys.forEach(g => { g.visible = nn >= g.userData.night; });
      }
      if (sh === 'c0') {                                         // his look from one face to the next, slowly, as if counting
        const k = (t - 0.3) / 3.4, i = Math.max(0, Math.min(2, Math.floor(k * 3))), u = ss(cl01(k * 3 - i));
        const z = ALTAR_Z[Math.max(0, i - 1)] + (ALTAR_Z[i] - ALTAR_Z[Math.max(0, i - 1)]) * u;
        camAt(BYBED.x, 0.58, BYBED.z, RISER.x, ALTAR.top + ALTAR.riser + 0.12, z);
      } else if (sh === 'c1') {                                  // close to the red one, his joined hands at his lips
        lensTo(50);
        camAt(ROW.mid - 0.30, 0.98, ALTAR_Z[0] - 0.02, RISER.x, ALTAR.top + ALTAR.riser + KIDS[0].h * 0.62, ALTAR_Z[0]);
      } else if (sh === 'c2a') {                                 // the next days: the DRIVORA stack going out, carton by carton
        lensTo(56);
        const out = Math.floor(ss(cl01((t - T.c2) / (T.c2b - T.c2 - 0.3))) * 9);
        (roomLive.cartons || []).forEach((b2, k) => { b2.visible = k < 12 - out; });
        if (roomLive.tapeDisp) roomLive.tapeDisp.position.y = out >= 9 ? 0.16 : 0.29;   // (down onto the last row when the second has gone)
        camAt(0.40, 0.72, -0.78, 0.71, 0.18, -1.55);
      } else if (sh === 'c2b') {                                 // the order slips pinned over the merit receipts
        lensTo(50);
        camAt(-0.36, 1.38, -1.05, -0.55, 1.38, -1.79);       // (level on the board: CP8, half the frame was bare wall)
      } else if (sh === 'c2c') {                                 // the calendar: a Buddha Day gone by, no receipt
        lensTo(46);
        camAt(0.70, 1.48, -1.25, 0.85, 1.50, -1.79);
      } else if (sh === 'c3') {
        const k = ss(cl01((t - T.c3) / (T.c4 - T.c3)));
        /* (v24.2, L5-4: a phone stands 0.6 m back, as c11 does — from the mat its faces were −1.31 and 1.18) */
        camAt(MAT.x - (camera.aspect < 1 ? 0.6 : 0) + 0.05 * k, MAT_EYE + 0.05, MAT.z - 0.1, RISER.x, ALTAR.top + 0.10, (ALTAR_Z[0] + ALTAR_Z[2]) / 2);
      } else if (sh === 'c4') {                                  // close on the three; the wishes running together
        lensTo(56);
        const k = ss(cl01((t - T.c4) / (T.c5 - T.c4)));
        /* (v24.2, L5-4: close on the three is one of them on a phone — faces ±2.05 → ±2.48 — so there it slides along them) */
        if (camera.aspect < 1) { const z = zAlong((t - T.c4 - 0.4) / 6.0); camAt(MAT.x + 0.15 + 0.12 * k, MAT_EYE + 0.06, z, RISER.x, ALTAR.top + ALTAR.riser + 0.12, z); }
        else camAt(MAT.x + 0.15 + 0.12 * k, MAT_EYE + 0.06, MAT.z, RISER.x, ALTAR.top + ALTAR.riser + 0.12, (ALTAR_Z[0] + ALTAR_Z[2]) / 2);
        /* the lamp caught in their eyes, STILL (CP13: pulsing while he wished, they read as answering his greed — and the
           lesson is that nothing answers) */
        for (let i = 0; i < 3; i++) { const G = careLive.glints[i]; if (G) { G.sp.visible = true; G.sp.material.opacity = 0.6; } }
      } else if (sh === 'c5') {                                  // 03:33, every light on; the box wound too far, playing too fast
        lensTo(50);
        for (const G of careLive.glints) G.sp.visible = false;
        const bz = (RISER.z1 + ALTAR.z1) / 2;
        camAt(1.30 - 0.50, 0.98, bz - 0.24, 1.30, ALTAR.top + 0.05, bz);
        careLive.boxOpen = careLive.boxOpenTo = 1;
        if (roomLive.boxKey) roomLive.boxKey.rotation.x = -(t - T.c5) * 9;
        if (roomLive.boxDrum) roomLive.boxDrum.rotation.x = (t - T.c5) * 11;
      } else if (sh === 'c6') {                                  // the laptop: the lottery's next draw; he turns to the three and asks
        /* (v24.7, Chad: "why is there a voiceline saying make him lose everything? that makes the kuman seem malicious" —
           his wish was against a rival's shop; it is the lottery now, the very thing the owner said never to keep them for) */
        const s2 = laptopScreen(); laptopPage(true); endProps().page.draw('lotto', 0);
        const turn = ss(cl01((t - (T.c6 + 1.4)) / 1.0));
        if (s2) { const D = 0.62; const L = lerp3([s2.p.x, s2.p.y, s2.p.z], [RISER.x, ALTAR.top + ALTAR.riser + 0.12, ALTAR_Z[1]], turn);
          camAt(s2.p.x + s2.n.x * D * (1 - 0.3 * turn), s2.p.y + s2.n.y * D + 0.05, s2.p.z + s2.n.z * D, L[0], L[1], L[2]); }
      } else if (sh === 'c7') {                                  // nothing answers: the embers as always, the box slips and stops
        laptopPage(false);
        /* (v24.2, L5-4: the box it names stood off the frame on a desktop too, at 1.08; a desktop holds the embers, the three
           and the box from 15 cm back with the look a little toward it; a phone stands back on the three and turns to the
           box as it slows) */
        if (camera.aspect < 1) { const k = ss(cl01((t - T.c7 - 0.6) / 1.8));
          camAt(MAT.x - 0.40, MAT_EYE + 0.05, MAT.z, RISER.x + (1.30 - RISER.x) * k, ALTAR.top + ALTAR.riser + 0.1 - 0.15 * k, MAT.z + (1.02 - MAT.z) * k); }
        else camAt(MAT.x + 0.05, MAT_EYE + 0.05, MAT.z, RISER.x, ALTAR.top + ALTAR.riser + 0.07, 0.50);
        if (roomLive.boxDrum) roomLive.boxDrum.rotation.x += 0;   // (stopped)
      } else if (sh === 'c8') {                                  // his laugh, alone; the picture smearing as he looks round the room
        const a = Math.sin((t - T.c8) * 0.9) * 0.9;
        camAt(MAT.x, MAT_EYE + 0.1, MAT.z, MAT.x + Math.cos(a) * 2, 1.0, MAT.z + Math.sin(a) * 2);
      } else if (sh === 'c9') {                                  // back to them, close, afraid
        lensTo(52);
        /* (v24.2, L5-4: on a phone the middle one alone, ±2.85 — there the lens slides along the three) */
        if (camera.aspect < 1) { const z = zAlong((t - T.c9 - 0.3) / 3.8); camAt(MAT.x + 0.30, MAT_EYE + 0.05, z, RISER.x, ALTAR.top + ALTAR.riser + 0.12, z); }
        else camAt(MAT.x + 0.30, MAT_EYE + 0.05, MAT.z, RISER.x, ALTAR.top + ALTAR.riser + 0.12, ALTAR_Z[1]);
      } else if (sh === 'c10') {                                 // under the slips: the owner's card and the crushed pinwheel
        lensTo(44);
        const cd = roomLive.card;
        if (cd) { if (!cd.userData.r0) { cd.userData.p0 = cd.position.clone(); cd.userData.r0 = cd.rotation.clone(); }
                  cd.position.set(ROW.front, ALTAR.top + 0.0055, ALTAR_Z[2] + 0.18); cd.rotation.set(-Math.PI / 2, -Math.PI / 2, 0, 'YXZ'); }   // (over the runner's end, inside the edge)
        C.pinCrushed.position.set(ROW.front + 0.02, ALTAR.top + 0.006, ALTAR_Z[2] + 0.24); C.pinCrushed.rotation.set(Math.PI / 2 - 0.2, 0.3, 0);
        camAt(ROW.front - 0.32, 0.98, ALTAR_Z[2] + 0.10, ROW.front, ALTAR.top + 0.01, ALTAR_Z[2] + 0.20);
      } else {                                                   // the three in the harsh light, unchanged
        /* (a narrow screen stands 0.42 m further back — CP13, the endings' photographs: from the mat a phone held the
           middle one alone, the other two cut by its edges, under "They were only children...") */
        const k = ss(cl01((t - T.c11) / (T.epi - T.c11))), back = camera.aspect < 1 ? 0.42 : 0;
        camAt(MAT.x - back - 0.1 * k, MAT_EYE + 0.05, MAT.z, RISER.x, ALTAR.top + ALTAR.riser + 0.12, (ALTAR_Z[0] + ALTAR_Z[2]) / 2);
      }
      /* (CP13, the films lens: the smear this shot asked for is painted in play only — PULSE_LIVE — so it never showed in
         a scene; the call is gone rather than given a cine flag, which would change pictures already photographed) */
    }

    /* ---------------------------------------------------------------- D · CARE FOR THEM (best, §4.8 D)
       Loving kindness with a boundary: he will not open the door again, but he is not going anywhere. Told at DAWN: the
       room put right in the night (the stubs cleared, three fresh sticks lit at the desk as in play — the packet and the
       lighter on the wood, no hand near them — one in each bowl, the cups topped up, the red one's drink new, the box
       wound), his hands joined, the three threads of smoke rising STRAIGHT at last (V13's payoff); the temple at first
       light, the merit made in their names and the water given to the earth, three lights rising (temple.js); home in the
       morning sun; THE YEARS; and the envelope for whoever looks after them next. No hand holds anything small in
       close-up (the bottle's lesson): what he does is shown by the thing itself, the hand below the frame. */
    const D_SHOTS = ['d0', 'd1', 'd1b', 'd2', 'd2b', 'd2c', 'd3', 'd4', 'd5', 'temple', 'win', 'd11', 'y1', 'y2', 'y3', 'y4', 'y5', 'y6', 'd13', 'd13b', 'd14'];   // (v24.7: 'win', the lights at his window)
    function dShot(t) {
      const T = END.D;
      if (t < T.d1) return 'd0'; if (t < T.d1b) return 'd1'; if (t < T.d2) return 'd1b'; if (t < T.d2b) return 'd2';
      if (t < T.d2c) return 'd2b'; if (t < T.d3) return 'd2c'; if (t < T.d4) return 'd3'; if (t < T.d5) return 'd4';
      if (t < T.court) return 'd5'; if (t < T.home) return 'temple'; if (t < T.morn) return 'win'; if (t < T.years) return 'd11';
      if (t < T.y2) return 'y1'; if (t < T.y3) return 'y2'; if (t < T.y4) return 'y3'; if (t < T.y5) return 'y4';
      if (t < T.y6) return 'y5'; if (t < T.env) return 'y6'; if (t < T.envBox) return 'd13'; if (t < T.last) return 'd13b';
      return 'd14';
    }
    /* (v24.11, the v24.10 audit: his printed Sak Yant — on the board from his first frame in the room, for every player who
       came through chapter 1 — hangs where THE YEARS pins its two rows, and they covered it, its red pin through one of them;
       every probe opened the chapter with an empty bag, so the print was never there. A receipt that would cover it is left
       off; the board still fills, and the second board after it) */
    function overPrint(m) {
      const p = roomLive.yantPrint; if (!p || m.parent !== p.parent) return false;
      const pg = p.geometry.parameters, mg = m.geometry.parameters;
      return Math.abs(m.position.x - p.position.x) < (pg.width + mg.width) / 2 + 0.005
          && Math.abs(m.position.y - p.position.y) < (pg.height + mg.height) / 2 + 0.005;
    }
    /* D's things, built once and hidden (endReset hides them): the receipts THE YEARS pins — two more rows on his board and
       a second board beside it — the calendar's later months, and the envelope */
    function dProps() {
      const P = endProps(); if (P.d) return P.d;
      const R = worldR, D = { more: [], board2: null, cals: [], env: null, envUnder: null, pen: null };
      const cb = roomLive.yantBoard;
      if (cb) {
        for (let k = 0; k < 14; k++) {                          // two more rows on his own board
          const row = Math.floor(k / 7), i = k % 7, x = -0.13 + i * 0.065 + (row ? 0.03 : 0), y = 0.05 + row * 0.12 + (i % 2) * 0.01;
          const m = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.09), M({ map: tex(makeReceiptT(THREE, cnv, 7 + k)), roughness: 0.9 }));
          m.position.set(x, y > 0.17 ? 0.17 : y, 0.004 + i * 0.0006); m.rotation.z = ((k * 0.37) % 0.12) - 0.06; m.visible = false; cb.add(m); D.more.push(m);
        }
        // and a second board beside it, filling as the first one did
        const b2 = new THREE.Group(); b2.position.set(-1.26, 1.42, cb.position.z); b2.visible = false; R.add(b2); D.board2 = b2;
        b2.add(new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.44), M({ map: tex(makeCorkT(THREE, cnv)), roughness: 0.95 })));
        for (let k = 0; k < 10; k++) {
          const i = k % 5, row = Math.floor(k / 5);
          const m = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.09), M({ map: tex(makeReceiptT(THREE, cnv, 21 + k)), roughness: 0.9 }));
          m.position.set(-0.16 + i * 0.08, 0.1 - row * 0.15, 0.004 + i * 0.0006); m.rotation.z = ((k * 0.53) % 0.1) - 0.05; m.visible = false; b2.add(m); D.more.push(m);
        }
      }
      // the calendar's later months, every day crossed off (a plane over his calendar, its texture swapped page by page)
      if (roomLive.calendar) {
        const c0 = roomLive.calendar, cm = new THREE.Mesh(c0.geometry, M({ map: null, roughness: 0.85 }));
        cm.position.copy(c0.position); cm.position.z += 0.001; cm.visible = false; R.add(cm); D.calPage = cm;
        // (each a real month after 2025's October, its own Buddha Days, every one ticked: CP8)
        for (const [mo, holy, start, len] of [['NOVEMBER', [5, 12, 20, 28], 6, 30], ['DECEMBER', [4, 12, 19, 27], 1, 31], ['JANUARY', [3, 11, 18, 26], 4, 31],
                                              ['APRIL', [2, 10, 17, 25], 3, 30], ['JULY', [1, 8, 15, 23, 30], 3, 31], ['OCTOBER', [3, 11, 18, 26], 4, 31]])
          D.cals.push(tex(makeCalendarT(THREE, cnv, 99, mo, holy, null, start, len)));
      }
      // the envelope, on the desk where he writes it; and under the music box, its corner out
      const E = makeHeirEnvelopeT(THREE, cnv); tex(E.t);
      D.envTex = E;
      D.env = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.1375), M({ map: E.t, roughness: 0.85 }));
      D.env.rotation.x = -Math.PI / 2; D.env.position.set(WORK.x, DESK.top + 0.0195, WORK.z + 0.02); D.env.visible = false; R.add(D.env);   // (on the slab's surface)
      D.envUnder = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.1375), M({ map: E.t, roughness: 0.85 }));
      D.envUnder.rotation.set(-Math.PI / 2, 0, -Math.PI / 2 + 0.18);
      const bz = (RISER.z1 + ALTAR.z1) / 2;
      D.envUnder.position.set(1.27, ALTAR.top + 0.0055, bz - 0.05); D.envUnder.visible = false; R.add(D.envUnder);   // (over the runner's end)
      // his pen: its tip riding the end of the ink (the hand that holds it is below the frame)
      D.pen = new THREE.Group(); D.pen.visible = false; R.add(D.pen);
      const barrel = cyl(0.0045, 0.0045, 0.13, 0, 0.065, 0, M({ color: 0x1a1c24, roughness: 0.35, metalness: 0.2 }), 10, D.pen);
      cyl(0.0012, 0.0045, 0.012, 0, -0.006, 0, M({ color: 0xc8c8cc, roughness: 0.3, metalness: 0.8 }), 10, D.pen);
      void barrel;
      /* (v24.7) the three lights again, at his window the morning after (Chad: "those glowing orbs enter from the window,
         and enters each kumanthong"): each a core and a halo coming in out of the morning, and a bloom on its own child as
         it goes in — additive and unlit (no light: v15.1), drawn by dWinFrame, hidden by dState and endReset */
      D.orbs = [0xffa060, 0xffc070, 0x9cc8ff].map((col) => {
        const sp = (o) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlow, color: col, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
          mats.push(m.material); m.visible = false; m.renderOrder = o; R.add(m); return m; };
        return { core: sp(8), halo: sp(7), bloom: sp(7) };
      });
      return (P.d = D);
    }
    /* the room as each of D's shots needs it — SET, every field (a skip lands right) */
    function dState(sh) {
      const P = endProps(), D = dProps(), n = D_SHOTS.indexOf(sh), at = (s) => n >= D_SHOTS.indexOf(s);
      // the stubs cleared in d1 (one by one, by the frame), fresh sticks from d2 on (one by one), lit
      if (!at('d1')) for (let i = 0; i < 3; i++) stubShow(i, true);
      if (at('d1b') && !at('d2')) for (let i = 0; i < 3; i++) stickShow(i, false);
      if (at('d2b')) for (let i = 0; i < 3; i++) stickFresh(i);
      // the desk's packet and lighter (d1b), then put away
      if (sh === 'd1b') { careLive.catchK = 0; deskIncense('stage'); careLive.lighter.flame.visible = false; careLive.sticks.tips.forEach(T => { T.em.visible = false; T.fl.visible = false; }); }
      else if (careLive.incDesk || (careLive.lighter && careLive.lighter.g.parent === worldR)) deskIncense(false);
      // the cups (topped in d2b), the red one's drink (new in d2c)
      careLive.pour = at('d2b') ? (sh === 'd2b' ? 0.82 : 1) : 1;
      { const B0 = careLive.bottles[0]; if (B0 && B0.liq) B0.liq.scale.y = at('d2c') ? (sh === 'd2c' ? 0.5 : 1) : 0.5; }
      // the box: wound in d3, played out by the morning
      careLive.boxOpen = careLive.boxOpenTo = at('d3') && !at('d11') ? (sh === 'd3' ? 0 : 1) : (at('d11') ? 1 : 0);
      careLive.drumRate = 1;
      // the light: the night until the temple, the morning after it
      if (!at('temple')) { endLook('NIGHT'); roomClock(sh === 'd0' ? '02:50' : '03:04'); cityOut(0); }
      else if (at('win')) { endLook('MORNING'); roomClock('07:20'); cityOut(-1); }   // (v24.7: from the lights at his window)
      roomLive.smokeStill = at('d5') ? 1 : 0;
      // the years' things
      D.more.forEach(m => { m.visible = false; }); if (D.board2) D.board2.visible = false;
      if (D.calPage) D.calPage.visible = false;
      D.env.visible = sh === 'd13'; D.envUnder.visible = at('d13b'); D.pen.visible = sh === 'd13';
      if (at('win')) { for (let i = 0; i < 3; i++) stickFresh(i); careLive.pour = 1; }
      cartonDown(false);                                          // (the carton the red one swiped, back on the stack in the night)
      if (roomLive.coin) roomLive.coin.visible = false;           // (and the coin put back in the little one's toy box)
      phone.g.visible = false;
      worldM.visible = sh === 'temple' || sh === 'y2' || sh === 'y4' || sh === 'y6';
      gardenSet(worldM.visible);                                 // (v24.7: D's temple is the garden under the oak)
      D.orbs.forEach(O => { O.core.visible = O.halo.visible = O.bloom.visible = false; });   // (the window's lights: drawn by its frame only)
      if (sh !== 'temple') { if (endLive.dLights) endLive.dLights.forEach(L => { L.m.visible = L.h.visible = false; });   // (and the oak's, by the temple's)
                             if (endLive.dSparks) endLive.dSparks.forEach(q => { q.s.visible = false; }); }
      void P;
    }
    function endD(t, api) {
      const T = END.D, sh = dShot(t), ss = smooth, D = dProps();
      if (sh !== endLive.shot) { endLive.shot = sh; dState(sh); }
      /* his hands: joined in d4 (the clasp at its own height — the añjali every chapter of this episode has used), and at the
         temple's kneel; never at a thing in close-up */
      /* (CP13, the films lens: the temple's kneel had no joined hands — the plan's §4.8 D at 40.0 — so they join there too,
         for the shot from his eyes; the teaching's shot is from the side and cuts them away) */
      const kneel = sh === 'temple' && t >= DT.kneel && t < DT.teach;
      const prayK = sh === 'd4' ? ss(cl01((t - (T.d4 + 0.2)) / 0.8)) : kneel ? ss(cl01((t - (DT.kneel + 0.3)) / 0.8)) : 0;
      if (api && api.handsRoot) api.handsRoot.visible = prayK > 0.002;
      /* the clasp low, the three above the joined fingers (CP8: at the clasp's own height the hands covered the middle one on a
         phone, and on their way up from rest one hand passed through the frame pointing at the sweets): drawn whole, and
         risen into the frame from under its edge */
      /* (v24.7, by photograph: before the monk under the oak the clasp at −0.28 stood over his lap on a phone — there it is held at
         e3c1's blessing height, −0.36, its fingertips at the frame's foot, the monk whole above them) */
      const clY = sh === 'temple' ? -0.36 : -0.28;
      if (api && api.handPose) api.handPose(prayK > 0.002 ? 'pray' : null, 1, { y: clY - 0.4 * (1 - prayK) });     // (the clasp whole, rising from below the frame)
      lensTo(72); bloomSet(0);
      const bz = (RISER.z1 + ALTAR.z1) / 2;
      if (sh === 'd0') {                                     // on the floor by the bed: the three, the lamp low
        camAt(BYBED.x, BYBED.eye, BYBED.z, RISER.x, ALTAR.top + ALTAR.riser + 0.12, ALTAR_Z[1]);
      } else if (sh === 'd1') {                              // the three grey stubs lifted out of the sand, one by one
        lensTo(48);
        for (let i = 0; i < 3; i++) { const g = t > T.d1 + 0.6 + i * 0.6; const sk = careLive.sticksSet[i]; if (sk) sk.visible = !g; }
        /* (v24.2, L5-4: a phone follows each stub as it is lifted — the outer bowls were −3.15 and 2.82) */
        if (camera.aspect < 1) { const z = zAlong((t - T.d1 - 0.35) / 1.5); camAt(ROW.mid - 0.46, ALTAR.top + 0.36, z - 0.05, ROW.mid, ALTAR.top + 0.04, z); }
        else camAt(ROW.mid - 0.46, ALTAR.top + 0.36, ALTAR_Z[1] - 0.05, ROW.mid, ALTAR.top + 0.04, ALTAR_Z[1]);
      } else if (sh === 'd1b') {                             // at the desk: the lighter struck, the sticks lean into its flame
        const Lg = careLive.lighter, St = careLive.sticks, u = t - T.d1b;
        Lg.flame.visible = u > 0.5 && u < 3.1;
        careLive.catchK = ss(cl01((u - 1.1) / 1.6)) * (1 - ss(cl01((u - 3.1) / 0.6)));
        St.tips.forEach((Tp, j) => { Tp.em.visible = u > 1.8 + j * 0.2; Tp.fl.visible = u > 2.2 + j * 0.15 && u < 4.1; });
        const tx = PKT_O.x + 0.07, ty = DESK.top + 0.09, tz = PKT_O.z;
        camAt(CHAIR.x, DESK_EYE, CHAIR.z, tx, ty, tz);
      } else if (sh === 'd2') {                              // one stick in each bowl
        lensTo(48);
        for (let i = 0; i < 3; i++) { if (t > T.d2 + 0.5 + i * 0.7) stickFresh(i); else stickShow(i, false); }
        if (camera.aspect < 1) { const z = zAlong((t - T.d2 - 0.3) / 1.6); camAt(ROW.mid - 0.46, ALTAR.top + 0.36, z - 0.05, ROW.mid, ALTAR.top + 0.04, z); }   // (v24.2, L5-4: each stick as it goes in)
        else camAt(ROW.mid - 0.46, ALTAR.top + 0.36, ALTAR_Z[1] - 0.05, ROW.mid, ALTAR.top + 0.04, ALTAR_Z[1]);
      } else if (sh === 'd2b') {                             // the cups topped up from the jug
        lensTo(46);
        careLive.pour = 0.82 + 0.18 * ss(cl01((t - (T.d2b + 0.2)) / 1.1));
        camAt(ROW.back - 0.44, ALTAR.top + 0.30, ALTAR_Z[2] - 0.12, ROW.back, ALTAR.top + 0.03, ALTAR_Z[2] - 0.06);
      } else if (sh === 'd2c') {                             // the red one's drink, new
        lensTo(46);
        { const B0 = careLive.bottles[0]; if (B0 && B0.liq) B0.liq.scale.y = t > T.d2c + 0.6 ? 1 : 0.5; }
        camAt(ROW.back - 0.42, ALTAR.top + 0.26, ALTAR_Z[0] + 0.14, ROW.back, ALTAR.top + 0.09, ALTAR_Z[0] + 0.06);
      } else if (sh === 'd3') {                              // the box wound, gently; the lid lifts and it plays
        lensTo(44);
        if (roomLive.boxKey) roomLive.boxKey.rotation.x = -Math.PI * 4 * ss(cl01((t - (T.d3 + 0.3)) / 1.6));
        careLive.boxOpenTo = t > T.d3 + 2.0 ? 1 : 0;
        camAt(1.30 - 0.50, ALTAR.top + 0.28, bz - 0.24, 1.30, ALTAR.top + 0.05, bz);
      } else if (sh === 'd4') {                              // the three in the lamplight; his hands join; his look on the little one
        const k = ss(cl01((t - T.d4) / 3.5));
        camAt(MAT.x - (camera.aspect < 1 ? 0.45 : 0), MAT_EYE, MAT.z, RISER.x, ALTAR.top + ALTAR.riser + KIDS[2].h * 0.6, ALTAR_Z[1] + (ALTAR_Z[2] - ALTAR_Z[1]) * k);   // (v24.2, L5-4: a phone 0.45 back, the three in at the start)
      } else if (sh === 'd5') {                              // the three threads of smoke rise STRAIGHT; the bells still
        lensTo(50);
        roomLive.smokeStill = ss(cl01((t - T.d5) / 1.6));
        const k = ss(cl01((t - T.d5) / (T.court - T.d5)));
        /* (v24.2, L5-1: it dollied IN, and held one thread on either screen — the outer tips ±1.09 → ±1.49 on a desktop,
           ±3.7 → ±5 on a phone; the plan's own rule is that a shot that must hold all three pulls back. It dollies OUT now,
           a phone from 1.16 m behind the mat over the bed's edge, and a desktop looks a little higher so the threads climb
           in frame) */
        const nw = camera.aspect < 1;
        camAt(MAT.x - (nw ? 1.16 : 0.12) - 0.1 * k, MAT_EYE + 0.02, MAT.z - 0.05, RISER.x, ALTAR.top + (nw ? 0.30 : 0.40) + 0.06 * k, (ALTAR_Z[0] + ALTAR_Z[2]) / 2);
      } else if (sh === 'temple') {
        dTempleFrame(t, api);
      } else if (sh === 'win') {                             // (v24.7) HOME: the three lights come in at his window, one into each
        dWinFrame(t);
      } else if (sh === 'd11') {                             // HOME, the morning: the window open, the three in the sun
        const k = ss(cl01((t - T.morn) / (T.years - T.morn)));
        camAt(MAT.x - 0.2 - (camera.aspect < 1 ? 0.3 : 0), MAT_EYE + 0.18, MAT.z + 0.05, RISER.x, ALTAR.top + ALTAR.riser + 0.12 + 0.05 * k, (ALTAR_Z[0] + ALTAR_Z[2]) / 2);   // (v24.2, L5-4: the little one's face was just off a phone's edge)
        if (roomLive.pinwheel) roomLive.pinwheel.rotation.z += 0.05;   // (the morning air)
        if (t > T.morn + 2.5 && D.more[0]) D.more[0].visible = true;   // the morning's receipt pinned
      } else if (sh === 'y1' || sh === 'y3' || sh === 'y5') {   // THE YEARS: locked off; the days and nights go by
        const u = t - (sh === 'y1' ? T.years : sh === 'y3' ? T.y3 : T.y5), days = ['DAWN', 'MORNING', 'AFTERNOON', 'DUSK', 'DEEP'];
        { const dd = days[Math.floor(u / 0.42) % days.length]; endLook(dd); cityOut(dd === 'DEEP' ? 0 : dd === 'DUSK' ? 1 : -1); }
        stickFresh(0); stickFresh(1); stickFresh(2);
        if (sh === 'y1') camAt(MAT.x - 0.5, 1.2, MAT.z + 0.2, RISER.x, ALTAR.top + 0.25, (ALTAR_Z[0] + ALTAR_Z[2]) / 2);
        else if (sh === 'y3') {                               // the receipts filling his board, then a second board
          const shown = Math.floor(cl01(u / (T.y4 - T.y3)) * (D.more.length + 1));
          D.more.forEach((m, k) => { m.visible = k < shown && !overPrint(m); });
          if (D.board2) D.board2.visible = shown > 14;
          /* close and level on the board that is filling (CP8: from 1.2 m the desk lamp's arm stood in front and the board was a
             small thing at the top); a phone's narrow frame pans to the second board as it begins, a wide one starts on the
             first board whole and draws back across to hold both (CP8, by photograph on a desktop: parked between them, the
             first stood cut by the frame's edge beside an empty wall until the second came) */
          lensTo(56);
          const pk = ss(cl01((u / (T.y4 - T.y3) - 0.52) / 0.3)), wide = camera.aspect >= 1;
          const bx = -0.52 + ((wide ? -0.83 : -1.26) + 0.52) * pk;
          const bz = wide ? -1.06 + (Math.max(0.73, 0.70 / (Math.tan(28 * Math.PI / 180) * camera.aspect)) - 0.73) * pk : -1.06;
          camAt(bx, 1.44, bz, bx, 1.43, -1.79);
        } else {                                              // the calendar's pages turning, every day crossed off
          const page = Math.min(D.cals.length - 1, Math.floor(u / 0.38));
          if (D.calPage) { D.calPage.visible = true; if (D.calPage.material.map !== D.cals[page]) { D.calPage.material.map = D.cals[page]; D.calPage.material.needsUpdate = true; } }
          lensTo(52);
          camAt(0.85, 1.48, -1.0, 0.85, 1.5, -1.79);
        }
      } else if (sh === 'y2' || sh === 'y4' || sh === 'y6') {   // under the oak in the morning, again and again, in a different season's light
        fLight(sh === 'y2' ? TEMPLE_DAWN_HOT : sh === 'y4' ? TEMPLE_DAWN_RAIN : TEMPLE_MORN);
        endLive.looked = '';                                  // (CP13: so the room's next day is lit again, not left in the temple's light)
        const u = t - (sh === 'y2' ? T.y2 : sh === 'y4' ? T.y4 : T.y6);
        dTempleProps(); gardenFrame(t);                        // (v24.7: his mat before the monk under the oak, not chapter 4's dais)
        endLive.dTray.visible = true;
        mCam(KN2.x + 0.35 - 0.04 * u, 1.02, KN2.z + 0.42, PLAT.x - 0.1, PLAT.top + 0.8, PLAT.z);
      } else if (sh === 'd13') {                             // THE ENVELOPE: in his own capitals, the pen's tip riding the ink
        const u = t - T.env, n = Math.floor(cl01((u - 0.5) / 3.6) * D.envTex.LEN);
        D.envTex.draw(n);
        const tip = D.envTex.tipAt(n);                     // (the pen's tip, in the envelope's own 0–1 frame)
        D.pen.position.set(WORK.x - 0.11 + 0.22 * tip.u, DESK.top + 0.028, WORK.z + 0.02 - 0.06875 + 0.1375 * tip.v);
        D.pen.rotation.set(0.55, 0.4, -0.25);
        /* (CP8: on a phone the envelope was twice the frame's width, "OR WHOEVER L" cut by its edge — a narrow screen stands
           back and widens until the whole line is in it, the letters still 30 px high) */
        const narrow = camera.aspect < 1, sc = narrow ? 1.27 : 1;
        lensTo(narrow ? 56 : 40);
        camAt(WORK.x - 0.05 * sc, DESK.top + 0.022 + 0.298 * sc, WORK.z + 0.02 + 0.24 * sc, WORK.x, DESK.top + 0.022, WORK.z + 0.02);
      } else if (sh === 'd13b') {                            // slipped under the music box, its corner out
        lensTo(44);
        camAt(1.30 - 0.46, ALTAR.top + 0.26, bz - 0.30, 1.28, ALTAR.top + 0.02, bz - 0.03);
      } else {                                               // the three in the sun; hold
        lensTo(64);
        /* (v24.2, L5-2: the image the best ending leaves on held the shy one alone on a phone, the others ±1.28 — c11's way,
           0.6 m back there) */
        camAt(MAT.x - 0.1 - (camera.aspect < 1 ? 0.6 : 0), MAT_EYE + 0.14, MAT.z, RISER.x, ALTAR.top + ALTAR.riser + 0.12, (ALTAR_Z[0] + ALTAR_Z[2]) / 2);
      }
      if (sh !== 'temple' && sh !== 'y2' && sh !== 'y4' && sh !== 'y6' && endLive.dTray) endLive.dTray.visible = false;
    }
    /* D at the temple: the tray before his knees (rice, sweets, the children's three small red sodas) and the THREE lights,
       each child's own colour (red-gold, amber, pale blue) — chapter 4's one pale light, three times (V27). Built when D
       first reaches the temple, in World M; hidden by endReset */
    function dTempleProps() {
      if (endLive.dTray) return;
      const G = new THREE.Group(); G.position.set(KN2.x - 0.36, 0.008, KN2.z - 0.02); G.visible = false; worldM.add(G);   // (v24.7: on his mat under the oak)
      box(0.34, 0.016, 0.24, 0, 0.008, 0, M({ color: 0xc8a050, roughness: 0.35, metalness: 0.7 }), G, false);       // the tray
      const bowl = cyl(0.045, 0.035, 0.035, -0.09, 0.034, -0.05, M({ color: 0xf2eee4, roughness: 0.3 }), 16, G);      // rice
      const rice = new THREE.Mesh(new THREE.SphereGeometry(0.042, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M({ color: 0xfbf8f0, roughness: 0.9 }));
      rice.position.set(-0.09, 0.05, -0.05); rice.scale.y = 0.55; G.add(rice); void bowl;
      for (let k = 0; k < 5; k++) { const sw = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), M({ color: [0xd83a3a, 0xf2c23a, 0x3ab06a, 0xe87ab0, 0xd83a3a][k], roughness: 0.4 }));
        sw.position.set(-0.07 + (k % 3) * 0.026, 0.027, 0.06 + Math.floor(k / 3) * 0.024); G.add(sw); }               // sweets
      for (let k = 0; k < 3; k++) { const b = makeBottle(); b.cap.visible = true; b.g.scale.setScalar(0.62); b.g.position.set(0.05 + k * 0.045, 0.016, -0.02 + (k % 2) * 0.03); G.add(b.g); }
      endLive.dTray = G;
      endLive.dLights = [0xffa060, 0xffc070, 0x9cc8ff].map((col) => {
        /* (v24.2, L5-8: the core through the leaves too — depth-tested, the bodhi's crown hid all three cores for the last
           two and a half seconds of their climb, the halos left; chapter 4's merit film was ruled the same way, v23.1) */
        const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlow, color: col, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
        m.renderOrder = 20;
        const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlow, color: col, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
        mats.push(m.material, h.material); m.visible = h.visible = false; worldM.add(m); worldM.add(h);   // (CP8: the glow seen through the leaves, as light is)
        return { m, h };
      });
      /* (v24.7) what the lights leave in the oak's leaves as they wind up through its crown: twelve glints each, each one
         where its light was a moment before, twinkling and going out (Chad: "Show the glowing orbs fly up into the tree") */
      endLive.dSparks = [];
      [0xffa060, 0xffc070, 0x9cc8ff].forEach((col, i) => { for (let j = 0; j < 12; j++) {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlow, color: col, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
        mats.push(s.material); s.renderOrder = 20; s.visible = false; worldM.add(s);
        endLive.dSparks.push({ s, i, j, born: 2.0 + j * 0.28 + hash(i * 12 + j, 41) * 0.12,
                               off: [(hash(i * 12 + j, 43) - 0.5) * 1.3, (hash(i * 12 + j, 45) - 0.5) * 0.9, (hash(i * 12 + j, 47) - 0.5) * 1.3] });
      } });
    }
    /* (v24.7) the Karaṇīya Mettā Sutta's verse, as the water is poured (Chad: "Is there a different prayer or chant that can
       be used?") — its four lines captioned, the Pali over what it means, each on the take's own breath (masters/v24.7:
       0–3.44, 4.72–8.30, 9.70–12.82, 14.00–17.40 s) */
    function endMetta() {
      if (kit && kit.captions) kit.captions([
        { at: 0.0, end: 3.7, text: W.metta1, sub: W.metta1en },
        { at: 4.6, end: 8.6, text: W.metta2, sub: W.metta2en },
        { at: 9.6, end: 13.1, text: W.metta3, sub: W.metta3en },
        { at: 13.9, end: 17.7, text: W.metta4, sub: W.metta4en }
      ]);
    }

    /* ENDING D AT THE TEMPLE (§4.8 D), REBUILT AT v24.7. Chad: "why did you completely copy the merit making scene again? If
       you want to have the merit making scene, at least make it look different from the ep 3 chp 4 one. Is there a
       different prayer or chant that can be used? Maybe a different tree? some sound effects when pouring the water? Like
       the kumanthongs laughing in joy in the background? Show the glowing orbs fly up into the tree, and then in the next
       scene, those glowing orbs enter from the window, and enters each kumanthong." It was chapter 4's merit film's own
       shots — the bell pavilion, the walk to the hall's door, the kneel at the dais, the bodhi on its plinth — on D's
       clock. It is its own morning now: the grounds outside the west wall at first light, mist on the grass, the great oak
       (the kit's, never planted in chapter 4) with the monk already on his platform in its shade; across the grass to his
       mat; on his knees before him, the tray of offerings; the monk's teaching from his left, the trunk behind him; the
       kruat nam into the silver bowl on the mat under the Mettā verse (captioned), with its own trickle; the verse's last
       lines low round the roots; the water given to the earth there, and the three laughing for joy; then the three
       lights off the wet earth, round the trunk and up INTO the crown, glinting among its leaves, and out of the top into
       the morning — and at home (dWinFrame) in at his window, one into each of them. Every picture a function of the
       scene's clock (a skip lands right); World M is at x MX, so mCam takes its own local coordinates */
    /* (DT, the temple's clock, is at file scope with END: the scene reads it too) */
    function mCam(px, py, pz, tx, ty, tz) { camAt(MX + px, py, pz, MX + tx, ty, tz); }
    const _dp = new THREE.Vector3(), _dm = new THREE.Vector3(), _dw = new THREE.Vector3(), _dt = new THREE.Vector3();
    /* the three lights' climb: their height on four keys (seconds since their light, height, speed — Hermite between): off
       the wet earth, up the trunk, SLOW through the crown, among its leaves, then away up out of the top; their distance
       from the trunk on its own keys, wound round it, each a third of the way round from the others until they leave it */
    const LKEY = [[0, 0.06, 0], [2.0, 4.6, 3.2], [5.4, 13.6, 2.0], [8.4, 30.0, 8.5]];
    const LRAD = [[0, Math.hypot(ROOT.x - OAK.x, ROOT.z - OAK.z)], [1.6, 1.9], [2.2, 1.9], [4.0, 2.7], [5.4, 1.6], [8.4, 1.4]];   // (by photograph: met at the top, three were one glare)
    const L_A0 = Math.atan2(ROOT.z - OAK.z, ROOT.x - OAK.x);
    function lHeight(u) {
      u = Math.max(0, Math.min(8.4, u));
      for (let k = 0; k < LKEY.length - 1; k++) {
        const [u0, y0, v0] = LKEY[k], [u1, y1, v1] = LKEY[k + 1];
        if (u <= u1) { const h = u1 - u0, s = (u - u0) / h, s2 = s * s, s3 = s2 * s;
          return (2 * s3 - 3 * s2 + 1) * y0 + (s3 - 2 * s2 + s) * h * v0 + (3 * s2 - 2 * s3) * y1 + (s3 - s2) * h * v1; }
      }
      return LKEY[LKEY.length - 1][1];
    }
    function lRadius(u) {
      if (u <= LRAD[0][0]) return LRAD[0][1];
      for (let k = 0; k < LRAD.length - 1; k++) if (u <= LRAD[k + 1][0]) return LRAD[k][1] + (LRAD[k + 1][1] - LRAD[k][1]) * smooth((u - LRAD[k][0]) / (LRAD[k + 1][0] - LRAD[k][0]));
      return LRAD[LRAD.length - 1][1];
    }
    function dLightAt(t, i) {
      const u = Math.max(0, t - DT.lights - i * 0.3);
      const a = L_A0 + i * 2.09 * smooth(cl01(u / 1.6)) * (1 - 0.6 * smooth(cl01((u - 5.4) / 2.0))) + 0.8 * u, r = lRadius(u);
      _dp.set(OAK.x + Math.cos(a) * r, lHeight(u), OAK.z + Math.sin(a) * r);
      return _dp;
    }
    /* the lens up with them: from the roots, back and up, outside the crown, to under the morning (one curve, one ease) */
    const LCAM = new THREE.CatmullRomCurve3([[ROOT.x + 1.1, 0.62, ROOT.z + 0.9], [OAK.x + 5.0, 1.6, OAK.z + 6.2], [OAK.x + 8.2, 4.6, OAK.z + 9.6], [OAK.x + 10.4, 5.4, OAK.z + 12.0]]
      .map(([x, y, z]) => new THREE.Vector3(x, y, z)));
    const _lc = new THREE.Vector3();
    function dTempleFrame(t, api) {
      dTempleProps();
      worldM.visible = true; gardenSet(true);
      const ss = smooth, nw = camera.aspect < 1;
      fLight(TEMPLE_MORN);
      gardenFrame(t);
      /* the shots */
      if (t < DT.walk) {                                      // the grounds at first light: mist on the grass, the oak, the monk already under it
        lensTo(nw ? 64 : 58);
        const k = ss(cl01((t - DT.court) / (DT.walk - DT.court)));
        const p = lerp3([OAK.x + 6.0, 0.6, OAK.z + 16.5], [OAK.x + 5.2, 0.8, OAK.z + 13.8], k);
        mCam(p[0], p[1], p[2], OAK.x + 2.2, 4.0 + 0.5 * k, OAK.z + 0.6);
      } else if (t < DT.kneel) {                              // across the wet grass to his mat, the monk ahead under the crown
        lensTo(68);
        const k = ss(cl01((t - DT.walk) / (DT.kneel - DT.walk)));
        const p = lerp3([OAK.x + 10.6, 1.62, OAK.z + 4.8], [KN2.x + 0.12, 1.62, KN2.z + 0.12], k);
        p[1] = 1.62 - (1.62 - 0.95) * ss(cl01((k - 0.8) / 0.2));     // and down onto his knees as he arrives
        mCam(p[0], p[1] + Math.sin(k * Math.PI * 7) * 0.012 * (1 - k), p[2], PLAT.x - 0.1, PLAT.top + 0.8 + 0.5 * (1 - k), PLAT.z);
      } else if (t < DT.teach) {                              // on his knees before the monk, the tray before him, his hands joined
        lensTo(60);
        const k = ss(cl01((t - DT.kneel) / (DT.teach - DT.kneel)));
        mCam(KN2.x + 0.04 * k, 0.95, KN2.z + 0.02 * k, PLAT.x - 0.1, PLAT.top + 0.86 - 0.02 * k, PLAT.z);
      } else if (t < DT.pour0 - 0.8) {                        // the monk from his left: the trunk behind him, the light through the crown
        lensTo(nw ? 50 : 44);
        const k = ss(cl01((t - DT.teach) / (DT.pour0 - 0.8 - DT.teach)));
        mCam(PLAT.x + 1.25 - 0.15 * k, 1.12, PLAT.z - 1.85 + 0.2 * k, PLAT.x - 0.08, PLAT.top + 0.86, PLAT.z);
      } else if (t < DT.wide) {                               // the kruat nam: the vessel from above the frame, the bowl filling on his mat
        /* (from his right and from above, never from the monk's side toward him: he has no body in this game — v21.16) */
        const early = t < (DT.pour0 + DT.pour1) / 2, k = ss(cl01((t - (early ? DT.pour0 - 0.8 : (DT.pour0 + DT.pour1) / 2)) / 5.0));
        lensTo(early ? (nw ? 40 : 36) : 34);                  // (by photograph: on a phone the bowl overflowed the frame at 0.44 m)
        if (early) mCam(GB.x - 0.03, GB.y + 0.16 - 0.015 * k + (nw ? 0.05 : 0), GB.z - (nw ? 0.62 : 0.44) + 0.05 * k, GB.x + 0.02, GB.y + 0.065, GB.z);
        else mCam(GB.x - 0.05 + 0.02 * k, GB.y + 0.33 - 0.03 * k, GB.z - 0.12, GB.x, GB.y + 0.06, GB.z);
      } else if (t < DT.earth) {                              // the verse's last lines: low round the trunk, past the monk, to where the water will go
        lensTo(52);
        const k = ss(cl01((t - DT.wide) / (DT.earth - DT.wide)));
        const a = 0.42 + 0.63 * k, R = 4.9;                  // (ending where the trunk and the spot share a phone's frame)
        const tgt = lerp3([PLAT.x - 0.1, PLAT.top + 0.7, PLAT.z], [ROOT.x, 0.1, ROOT.z], ss(cl01((k - 0.35) / 0.65)));
        mCam(OAK.x + Math.cos(a) * R, 0.58 + 0.2 * k, OAK.z + Math.sin(a) * R, tgt[0], tgt[1], tgt[2]);
      } else if (t < DT.lights) {                             // the water given to the earth among the roots
        lensTo(46);
        const k = ss(cl01((t - DT.earth) / (DT.lights - DT.earth)));
        mCam(ROOT.x + 0.95 + 0.15 * k, 0.56 + 0.06 * k, ROOT.z + 0.78 + 0.12 * k, ROOT.x, 0.05, ROOT.z);
      } else {                                                // and the three lights, up round the trunk into the crown and out of it
        lensTo(46 + 16 * ss(cl01((t - DT.lights - 1.0) / 4.0)));
        LCAM.getPoint(ss(cl01((t - DT.lights) / (DT.home - DT.lights))), _lc);
        const L = dLightAt(t, 1), w = ss(cl01((t - DT.lights - 0.4) / 1.4));
        mCam(_lc.x, _lc.y, _lc.z, ROOT.x + (L.x - ROOT.x) * w, 0.05 + (L.y - 0.05) * w, ROOT.z + (L.z - ROOT.z) * w);
        if (pitch.rotation.x > 1.2) pitch.rotation.x = 1.2;
      }
      dTempleFx(t);
    }
    /* THE MONK'S HEAD (CP13, the films lens: chapter 4's nod was lost in the copy, and his teaching was said by a
       statue). It lifts a little from the tray to him as he speaks, and dips on each phrase of his teaching (measured on
       the shipped take: 0, 2.80, 5.12, 8.06 s) and of the Mettā verse (v24.7, its breaths: 0, 4.72, 9.70, 14.00 s) —
       absolute from his rest, never stacked (v11.5). A turn about up × his facing bows him forward (v24.7: he faces east
       under the oak, −x on the hall's dais, so the axis is read off his group where he now sits) */
    const _dq = new THREE.Quaternion();
    function dMonkHead(t) {
      const mk = merit.monk;
      if (!mk.ready || !mk.head || !mk.rest) return;
      if (!mk.restW) {
        mk.head.quaternion.copy(mk.rest); mk.head.updateWorldMatrix(true, false);
        mk.restW = mk.head.getWorldQuaternion(new THREE.Quaternion());
        mk.parW = mk.head.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
        const ry = mk.group ? mk.group.rotation.y : -Math.PI / 2;
        mk.bowAx = new THREE.Vector3(Math.cos(ry), 0, -Math.sin(ry));
      }
      let nod = -0.1 * smooth(cl01((t - (DT.teach + 0.1)) / 1.0)) * (1 - smooth(cl01((t - (DT.pour0 - 1.6)) / 1.0)));
      const dip = (t0, ps, a) => { let m = 0; for (const p of ps) { const d = t - t0 - p; if (d > 0 && d < 2.4) m = Math.max(m, Math.sin(Math.PI * d / 2.4) * a); } return m; };
      nod += dip(DT.teach + 0.3, [0, 2.80, 5.12, 8.06], 0.08) + dip(DT.pour0 - 0.6, [0, 4.72, 9.70, 14.00], 0.11);
      _dq.setFromAxisAngle(mk.bowAx, nod);
      mk.head.quaternion.copy(mk.parW).multiply(_dq.multiply(mk.restW));
    }
    function dMonkRest() { const mk = merit.monk; if (mk.ready && mk.head && mk.rest) mk.head.quaternion.copy(mk.rest); }
    /* (v24.7) WHERE THE MONK, THE BOWL AND THE WET EARTH ARE: in the hall (film M, at night, sees the monk on his dais) or in
       the garden under the oak (ending D) — set, never toggled blind, so a skip, a replay or film M after D lands right; and
       World M's two skies with them. The monk's head rest is read again wherever he now sits (dMonkHead's restW) */
    function gardenSet(on) {
      on = !!on;
      if (mLive.gardenOn === on) return;
      mLive.gardenOn = on;
      if (mLive.garden) mLive.garden.visible = on;
      if (mLive.sky) mLive.sky.visible = !on;
      if (mLive.estate) mLive.estate.visible = !on;           // (v24.8: the garden stands in the temple's grounds, never the estate)
      const mk = merit.monk, g0 = mk.group;
      if (g0) {
        if (on) { g0.position.set(PLAT.x - 0.12, PLAT.top + 0.008, PLAT.z); g0.rotation.y = Math.PI / 2; }
        else { g0.position.set(MDAIS.x + 0.12, MHALL.F + MDAIS.h, MDAIS.z); g0.rotation.y = -Math.PI / 2; }
        mk.restW = mk.parW = null;
        if (mk.head && mk.rest) mk.head.quaternion.copy(mk.rest);
      }
      if (mLive.bowl) { if (on) mLive.bowl.position.set(GB.x, GB.y, GB.z); else mLive.bowl.position.set(MBOWL.x, MHALL.F, MBOWL.z); }
      const wx = on ? ROOT.x : MTREE.x - 0.62, wz = on ? ROOT.z : MTREE.z + 0.42;
      if (mLive.wet) mLive.wet.position.set(wx, on ? -0.009 : MTREE.h - 0.012, wz);
      if (mLive.groundGlow) mLive.groundGlow.position.set(wx, on ? -0.006 : MTREE.h - 0.004, wz);
    }
    /* the garden's air, every frame it is seen: the mist drifting on the scene's clock, the veils turned to the lens, the
       sun's shafts turned on their own length to it and breathing a little */
    const _gn = new THREE.Vector3(), _gy = new THREE.Vector3(), _gc = new THREE.Vector3(), _gm = new THREE.Matrix4();
    function gardenFrame(t) {
      const cx = yaw.position.x - MX, cy = yaw.position.y, cz = yaw.position.z, u = t - DT.court;
      for (const m of mLive.mist || []) { const b = m.userData.base; m.position.set(b[0] + 0.12 * u, b[1], b[2] + 0.04 * u); m.material.opacity = m.userData.op; }
      for (const v of mLive.veils || []) v.rotation.y = Math.atan2(cx - v.position.x, cz - v.position.z);
      for (const R of mLive.rays || []) {
        _gc.copy(R.dir).multiplyScalar(R.len / 2).add(R.top);
        _gn.set(cx - _gc.x, cy - _gc.y, cz - _gc.z); _gn.addScaledVector(R.dir, -_gn.dot(R.dir));
        if (_gn.lengthSq() < 1e-6) _gn.set(0, 0, 1); _gn.normalize();
        _gy.crossVectors(_gn, R.dir);
        _gm.makeBasis(R.dir, _gy, _gn); R.r.quaternion.setFromRotationMatrix(_gm);
        R.r.position.copy(_gc); R.r.scale.set(R.len, R.w, 1);
        R.r.material.opacity = R.op * (0.8 + 0.2 * Math.sin(t * 0.7 + R.ph));
      }
    }
    /* (v24.7) HOME, THE MORNING AFTER: the three lights come in at his window and each goes into its own child (Chad: "and
       then in the next scene, those glowing orbs enter from the window, and enters each kumanthong"). From across his
       room, the altar under the window and the morning beyond it (a phone stands further back, so all three and the window
       are in its narrow frame); each light out of the morning, in through the panes, and down into its child's chest, the
       child lit from within for a breath as it goes in. A function of the scene's clock */
    function dWinFrame(t) {
      const T = END.D, D = dProps(), u = t - T.home, nw = camera.aspect < 1;
      lensTo(nw ? 64 : 56);
      const k = smooth(cl01(u / (T.morn - T.home)));
      camAt((nw ? -0.62 : 0.40) + 0.06 * k, nw ? 1.30 : 1.25, 0.40, RISER.x, (nw ? 1.32 : 1.26) - 0.04 * k, 0.40);   // (by photograph: from 0.02 a desktop held the whole wall and the lights were specks)
      if (roomLive.pinwheel) roomLive.pinwheel.rotation.z += 0.05;   // (the morning air)
      D.orbs.forEach((O, i) => {
        const a0 = 0.7 + 0.55 * i, a1 = a0 + 1.45, v = cl01((u - a0) / (a1 - a0)), e = smooth(v);
        const P0 = [ROOM.x1 + 3.4, 2.55 - 0.12 * i, ALTAR_Z[i] + (i - 1) * 0.55], P1 = [ROOM.x1 + 0.04, 1.55 + 0.06 * i, ALTAR_Z[i]];
        const P2 = [RISER.x - 0.01, KID_BASE + KIDS[i].h * 0.56, ALTAR_Z[i]];
        const q = (j) => (1 - e) * (1 - e) * P0[j] + 2 * (1 - e) * e * P1[j] + e * e * P2[j];   // out of the morning, in at the window, down into the child
        const born = smooth(cl01((u - (a0 - 0.4)) / 0.5)), sink = 1 - smooth(cl01((v - 0.86) / 0.14));
        const show = u > a0 - 0.4 && v < 1 && born * sink > 0.01;
        O.core.visible = O.halo.visible = show;
        if (show) {
          O.core.position.set(q(0), q(1), q(2)); O.halo.position.copy(O.core.position);
          const sc = 0.15 * (0.55 + 0.45 * sink); O.core.scale.set(sc, sc, 1); O.halo.scale.set(sc * 5, sc * 5, 1);   // (by photograph: at 0.055, then 0.075, a phone barely saw them)
          O.core.material.opacity = born * sink; O.halo.material.opacity = 0.6 * born * sink;
        }
        const bu = u - a1, bk = bu < 0 ? 0 : Math.sin(Math.PI * cl01(bu / 1.6)) * Math.min(1, bu / 0.3);   // the child, lit from within for a breath
        O.bloom.visible = bk > 0.01;
        if (O.bloom.visible) { O.bloom.position.set(P2[0], P2[1], P2[2]); O.bloom.material.opacity = 0.95 * bk; const bs = 0.42 + 0.22 * bk; O.bloom.scale.set(bs, bs, 1); }
      });
    }
    function dTempleFx(t) {
      dMonkHead(t);
      /* (v24.7: no bell is seen here — the hall's is heard from across the wall) */
      /* the tray of offerings before his knees: rice, sweets, the three small red sodas (from the kneel on) */
      if (endLive.dTray) endLive.dTray.visible = t >= DT.kneel - 0.1 && t < DT.earth;
      /* the kruat nam into the silver bowl on his mat: the brass vessel from above the frame on his side (+x), its spout
         to the bowl (−x); the bowl stays full until he takes it to the roots */
      const inside = t >= DT.pour0 - 0.8 && t < DT.wide;
      const fillK = cl01((t - DT.pour0) / (DT.pour1 - DT.pour0));
      const flow = t < DT.pour0 ? 0 : t < DT.pour1 - 0.6 ? 1 : t < DT.pour1 ? 1 - (t - (DT.pour1 - 0.6)) / 0.6 : 0;
      { const v = mLive.vessel, tip = smooth(cl01((t - (DT.pour0 - 0.5)) / 0.7)) * (1 - smooth(cl01((t - DT.pour1) / 0.8)));
        v.visible = inside;
        v.position.set(GB.x + 0.15, GB.y + 0.155 + 0.03 * (1 - tip), GB.z - 0.004);
        v.rotation.set(0, Math.PI, -0.35 - 0.62 * tip);
        mLive.water.visible = t >= DT.pour0 - 0.8 && t < DT.earth && fillK > 0.01;
        const lvl = 0.02 + 0.042 * fillK;
        mLive.water.position.y = lvl;
        { const y = lvl, ir = y <= 0.016 ? 0 : y < 0.026 ? 0.06 * (y - 0.016) / 0.01 : y < 0.05 ? 0.06 + 0.02 * (y - 0.026) / 0.024
                       : y < 0.074 ? 0.08 + 0.008 * (y - 0.05) / 0.024 : 0.088 + 0.006 * Math.min(1, (y - 0.074) / 0.008);
          mLive.water.scale.setScalar(Math.max(0.01, ir * 0.996 - 0.0015) / 0.08); }
        const st = mLive.stream;
        if (inside && flow > 0.02) {
          v.updateMatrix();
          _dm.copy(v.userData.spout).applyMatrix4(v.matrix);
          _dw.set(1, 0, 0).applyQuaternion(v.quaternion).normalize();      // (the spout's way: its own +x, turned with the vessel)
          const end = mStreamTo(_dm, _dw, 0.32 + 0.1 * flow, GB.y + lvl, 0.0028 * (0.45 + 0.55 * flow));
          st.visible = true; mLive.streamMat.opacity = 0.62 * Math.min(1, flow * 1.5);
          mLive.streamMat.map.offset.y = -t * 2.6;
          mLive.hit = end;
        } else if (t < DT.earth) st.visible = false;
        mLive.ripples.forEach((rp, i) => {
          const live = inside && flow > 0.05 && mLive.hit, ph = ((t * 1.25 + i / mLive.ripples.length) % 1);
          rp.r.visible = !!live; if (!live) return;
          rp.r.position.set(mLive.hit.x - GB.x, lvl + 0.0008, mLive.hit.z - GB.z);
          const sc = 0.4 + ph * 2.2; rp.r.scale.set(sc, sc, sc); rp.r.material.opacity = (1 - ph) * 0.55 * flow;
        });
        if (t < DT.earth) mLive.drops.forEach((d, i) => {
          const live = inside && flow > 0.05 && mLive.hit; d.s.visible = !!live; if (!live) return;
          const ph = ((t * 1.7 + i * 0.137) % 1), a = i * 2.4;
          d.s.position.set(mLive.hit.x + Math.cos(a) * 0.012 * ph, mLive.hit.y + 0.018 * Math.sin(Math.PI * ph), mLive.hit.z + Math.sin(a) * 0.012 * ph);
          d.s.material.opacity = 0.85 * Math.sin(Math.PI * ph) * flow; const s = 0.006 + 0.006 * Math.sin(Math.PI * ph); d.s.scale.set(s, s, 1);
        });
      }
      /* the roots: the bowl tipped toward the lens over the earth, the wet patch spreading, the glow, and THREE lights */
      { const out = t >= DT.earth && t < DT.home, b2 = mLive.bowl2, spot = { x: ROOT.x, y: 0.0, z: ROOT.z };
        const tilt = smooth(cl01((t - (DT.earth0 - 0.2)) / 1.0)) * (1 - smooth(cl01((t - DT.earth1) / 0.6)));
        const lift = smooth(cl01((t - (DT.earth1 + 0.4)) / 0.8));
        b2.visible = out && lift < 0.98;
        b2.position.set(spot.x - 0.10, spot.y + 0.46 + 0.6 * lift, spot.z - 0.10);
        b2.rotation.set(0, Math.PI * 1.25, 0); b2.rotateOnAxis(_dt.set(1, 0, 0), -1.25 * tilt);
        const eflow = out && t > DT.earth0 && t < DT.earth1 ? Math.min(1, (t - DT.earth0) * 3) * Math.min(1, (DT.earth1 - t) * 2) : 0;
        if (out && eflow > 0.02) {
          b2.updateMatrix();
          let lo = null;
          for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; _dt.set(Math.cos(a) * 0.098, 0.082, Math.sin(a) * 0.098).applyMatrix4(b2.matrix); if (!lo || _dt.y < lo.y) lo = _dt.clone(); }
          _dw.set(spot.x - lo.x, -0.3, spot.z - lo.z).normalize();
          const end = mStreamTo(lo, _dw, 0.5, spot.y + 0.004, 0.0035 * eflow + 0.0015);
          mLive.stream.visible = true; mLive.streamMat.opacity = 0.5 * eflow; mLive.streamMat.map.offset.y = -t * 3.2;
          mLive.drops.forEach((d, i) => { const ph = ((t * 1.9 + i * 0.137) % 1), a = i * 2.4;
            d.s.visible = true; d.s.position.set(end.x + Math.cos(a) * 0.05 * ph, end.y + 0.06 * Math.sin(Math.PI * ph), end.z + Math.sin(a) * 0.05 * ph);
            d.s.material.opacity = 0.9 * Math.sin(Math.PI * ph) * eflow; const s = 0.01 + 0.01 * Math.sin(Math.PI * ph); d.s.scale.set(s, s, 1); });
        } else if (out) { mLive.stream.visible = false; mLive.drops.forEach(d => { d.s.visible = false; }); }
        const wet = smooth(cl01((t - DT.earth0) / (DT.earth1 - DT.earth0)));
        mLive.wet.visible = out; mLive.wet.material.opacity = 0.7 * wet; mLive.wet.scale.setScalar(0.35 + 0.75 * wet);
        { const gk = smooth(cl01((t - (DT.lights - 0.5)) / 0.8)) * (1 - smooth(cl01((t - (DT.lights + 1.5)) / 1.6)));
          mLive.groundGlow.visible = out && gk > 0.01; mLive.groundGlow.material.opacity = 0.55 * gk; }
        /* the three lights, each child's own colour, born on the wet earth and wound up round the trunk into the crown —
           their glow wider among the leaves, lighting them — and out of the top into the morning */
        endLive.dLights.forEach((L, i) => {
          const mu = t - DT.lights - i * 0.3;
          L.m.visible = L.h.visible = out && mu > 0;
          if (!L.m.visible) return;
          const p = dLightAt(t, i);
          L.m.position.set(p.x, p.y, p.z); L.h.position.copy(L.m.position);
          const born = cl01(mu / 1.0), fadeTop = 1 - cl01((t - (DT.home - 0.9)) / 0.9), pulse = 0.85 + 0.15 * Math.sin(mu * 5.2 + i);
          const crown = smooth(cl01((p.y - 4.0) / 2.0)) * (1 - smooth(cl01((p.y - 13.5) / 2.0)));
          const dcam = Math.hypot(yaw.position.x - (MX + p.x), yaw.position.y - p.y, yaw.position.z - p.z);
          const above = smooth(cl01((p.y - 14.0) / 4.0));    // (by photograph: ×9 and ×1.7 in the crown made the three one glare the size of the frame)
          /* (v24.7, by photograph on a phone: at 0.026 of their distance they were specks on the trunk and among the leaves —
             Chad asked for glowing orbs going up into the tree; the halo is a smaller multiple so the three never merge) */
          const sc = Math.max(0.07, dcam * 0.058) * (0.55 + 0.45 * born) * pulse, hs = sc * 2.4 * (1 + 0.25 * crown) * (1 - 0.3 * above);
          L.m.scale.set(sc, sc, 1); L.h.scale.set(hs, hs, 1);
          L.m.material.opacity = born * fadeTop; L.h.material.opacity = 0.6 * born * fadeTop * pulse * (1 + 0.15 * crown);   // (CP8: by photograph, dots among the leaves; v24.7: two merged into one glare at the top at ×1.3)
        });
        // and the glints they leave in the leaves as they wind up through them, each twinkling out
        (endLive.dSparks || []).forEach((q) => {
          const age = t - DT.lights - q.i * 0.3 - q.born, life = 2.6;
          q.s.visible = out && age > 0 && age < life;
          if (!q.s.visible) return;
          const p = dLightAt(DT.lights + q.i * 0.3 + q.born, q.i);
          q.s.position.set(p.x + q.off[0], p.y + q.off[1], p.z + q.off[2]);
          const dcam = Math.hypot(yaw.position.x - (MX + q.s.position.x), yaw.position.y - q.s.position.y, yaw.position.z - q.s.position.z);
          const sc = Math.max(0.06, dcam * 0.017); q.s.scale.set(sc, sc, 1);
          q.s.material.opacity = Math.sin(Math.PI * age / life) * (0.55 + 0.45 * Math.sin(age * 9 + q.j * 1.7)) * (1 - cl01((t - (DT.home - 0.9)) / 0.9));
        });
      }
    }

    /* (v22.3, L8-4: the stream was a new TubeGeometry every frame of both pours — new buffers on the GPU sixty times a
       second; it is ONE tube now, made once, its rings re-laid along the fall in place) */
    const ST_K = 28, ST_R = 6;
    const _qsP = new THREE.Vector3(), _qsT = new THREE.Vector3(), _qsN = new THREE.Vector3(), _qsB = new THREE.Vector3(), _qsZ = new THREE.Vector3(0, 0, 1), _qsX = new THREE.Vector3(1, 0, 0);
    function mStreamGeo() {
      if (mLive.streamGeo) return mLive.streamGeo;
      const n = ST_K * (ST_R + 1), g = new THREE.BufferGeometry(), uv = new Float32Array(n * 2), idx = [];
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage));
      for (let i = 0; i < ST_K; i++) for (let j = 0; j <= ST_R; j++) { const k = i * (ST_R + 1) + j; uv[k * 2] = i / (ST_K - 1); uv[k * 2 + 1] = j / ST_R; }   // TubeGeometry's layout
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      for (let i = 0; i < ST_K - 1; i++) for (let j = 0; j < ST_R; j++) {
        const a = i * (ST_R + 1) + j, b = (i + 1) * (ST_R + 1) + j, c = (i + 1) * (ST_R + 1) + j + 1, d = i * (ST_R + 1) + j + 1;
        idx.push(a, b, d, b, c, d);
      }
      g.setIndex(idx);
      mLive.streamGeo = g; mLive.stream.geometry = g;
      return g;
    }
    function mStreamTo(p0, dir, speed, yEnd, radius) {           // a falling stream's tube, from p0 to the level yEnd (the pocket's own coordinates: the tube is its child)
      const pts = []; let x = p0.x, y = p0.y, z = p0.z, vx = dir.x * speed, vy = dir.y * speed, vz = dir.z * speed;
      for (let i = 0; i < 40 && y > yEnd; i++) { pts.push(new THREE.Vector3(x, y, z)); const h = 0.012; x += vx * h; y += vy * h; z += vz * h; vy -= 9.8 * h; }
      pts.push(new THREE.Vector3(x, Math.max(yEnd, y), z));
      if (pts.length < 2) pts.push(new THREE.Vector3(x, yEnd, z));
      // the fall's polyline, cut into ST_K rings evenly by length, each ring round the tangent there
      const g = mStreamGeo(), pos = g.attributes.position.array, nor = g.attributes.normal.array, L = [0];
      for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + pts[i].distanceTo(pts[i - 1]));
      const total = Math.max(1e-6, L[L.length - 1]);
      let seg = 0;
      for (let i = 0; i < ST_K; i++) {
        const sl = total * i / (ST_K - 1);
        while (seg < pts.length - 2 && L[seg + 1] < sl) seg++;
        const a = pts[seg], b = pts[Math.min(seg + 1, pts.length - 1)], f = cl01((sl - L[seg]) / Math.max(1e-6, L[seg + 1] - L[seg]));
        _qsP.lerpVectors(a, b, f); _qsT.subVectors(b, a); if (_qsT.lengthSq() < 1e-12) _qsT.set(0, -1, 0); _qsT.normalize();
        _qsN.crossVectors(_qsT, _qsZ); if (_qsN.lengthSq() < 1e-6) _qsN.crossVectors(_qsT, _qsX);
        _qsN.normalize(); _qsB.crossVectors(_qsT, _qsN);
        for (let j = 0; j <= ST_R; j++) {
          const th = j / ST_R * Math.PI * 2, c = Math.cos(th), sn = Math.sin(th), k = (i * (ST_R + 1) + j) * 3;
          const nx = c * _qsN.x + sn * _qsB.x, ny = c * _qsN.y + sn * _qsB.y, nz = c * _qsN.z + sn * _qsB.z;
          nor[k] = nx; nor[k + 1] = ny; nor[k + 2] = nz;
          pos[k] = _qsP.x + radius * nx; pos[k + 1] = _qsP.y + radius * ny; pos[k + 2] = _qsP.z + radius * nz;
        }
      }
      g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
      return pts[pts.length - 1];
    }

