    /* ======================================================== PLAY II · THE QUESTION, AND THE OPENINGS (CP7, §4.3)
       After the dedication: the music box's last phrase, his look on each face, and his question — then three orders, one
       child at a time, each answered by a press on that child and a YIELD (S38: press and hold, the ring fills; let go
       and it waits — never graded, never failed). Filled, the possession plays (a film from play, its own clock), and
       hands him back where it left him, the next order open. The third fills by itself once pressed: each time the door
       opens more easily, because he has already opened it twice (the case file's "one after another"). What a Continue
       must not lose: the phase — open1 (asked), open2 (the red one done, on the mat), open3 (the shy one done, by the
       desk), after (the little one done, on the floor by the bed), decide. */
    const openLive = { busy: false, briefed: false, k: 0, kid: -1, smearW: 0, held: false, loosenS: null, loosenUsed: false, sink: 1, fasc: false };
    const OPEN_I = { open1: 0, open2: 1, open3: 2 };
    function openOk() { return OPEN_I[phase] !== undefined && !openLive.busy && quiet(); }
    function openObjective() {
      if (openLive.busy) return null;
      const i = OPEN_I[phase];
      if (i === 2 && !seated) return W.objSitAgain;               // by the desk, after the shy one: back to the mat first
      return [W.objOpenRed, W.objOpenShy, W.objOpenLittle][i];
    }
    /* the question (§4.3): the box's tune ends; his look rests on the red one, the shy one, the little one; he wonders what
       they feel, and then he asks it */
    function askBeat() {
      /* (CP13, the save lens: open1 is written when the question has been asked — written first, a Continue in its ten
         seconds landed on the first opening with "What would happen..." never said; until then a Continue sits him down
         again, the dedication and the question with it) */
      openLive.busy = true; if (kit) kit.objective(null);
      careLive.boxOpenTo = 1;                                      // (the lid stays up: the tune ends on its own)
      let t = 0.6;
      for (let i = 0; i < 3; i++) { const j = i; after(t, () => viewTo(kidYaw(j), kidPitch(j), 1.1)); t += 1.6; }
      after(t, () => {
        queueLine('z5wonder');                                     // "Every night they just sit here... I wonder what they feel."
        queueGap(1.0);
        queueLine('z5ask');                                        // "What would happen... if I deliberately opened myself to my own Kumanthong?"
        queueGap(0.6);
        /* his look back to the red one, the first order's, before it opens (by photograph: it stayed on the little one,
           the last face, with the red one off a phone's frame) */
        queueFn(() => { viewTo(kidYaw(0), kidPitch(0), 0.9); after(0.95, () => { openLive.busy = false; setPhase('open1'); }); });
      });
    }
    /* where his look goes to see one of them from the mat */
    function kidYaw(i) { const dx = RISER.x - yaw.position.x, dz = ALTAR_Z[i] - yaw.position.z; return Math.atan2(-dx, -dz); }
    function kidPitch(i) {
      const d = Math.hypot(RISER.x - yaw.position.x, ALTAR_Z[i] - yaw.position.z);
      return Math.atan2(ALTAR.top + ALTAR.riser + KIDS[i].h * 0.6 - yaw.position.y, d);
    }
    /* THE YIELD: on the child, the ring filling while held; the room loosening with it — its sound sinking, the edges of
       sight softening, the three threads of smoke leaning toward him, the child's eyes catching the lamp and holding it */
    function openPress(i) {
      if (OPEN_I[phase] !== i || !seated || !openOk() || !kit || !kit.event) return false;
      const K = KIDS[i];
      /* (CP13: the order goes WITHOUT the jade OBJECTIVE COMPLETE — opening himself to them is the act the epilogue
         tells everybody never to repeat, and a HUD that congratulates it says the opposite: v8.7's `complete: false`) */
      openLive.busy = true; openLive.kid = i; kit.objective(null, { complete: false });
      openLive.loosenUsed = false;
      if (i === 0) queueLine('z5loose');                           // "Just... let my mind loosen." (the first time)
      const first = !openLive.briefed; openLive.briefed = true;
      kit.event({ kind: 'yield', label: [W.objOpenRed, W.objOpenShy, W.objOpenLittle][i], brief: first ? (TOUCHY ? W.briefYield : W.briefYieldKey) : undefined,
        demo: 'press', fill: K.yieldSecs, back: 0.45, auto: !!K.auto, autoAfter: 9999,
        at: () => ({ x: RISER.x, y: ALTAR.top + ALTAR.riser + K.h * 0.62, z: ALTAR_Z[i] }),
        onHold: (k, held) => { openLive.k = k; openLive.held = !!held; loosenSound(); },
      }).then((r) => {
        if (!alive || (r && r.aborted)) return;
        openLive.k = 0; openLive.held = false;                   // (the loosening lets go as the film takes over: its own light and lens)
        loosenStop(0.6);
        possess(i);
      });
      return true;
    }
    /* THE YIELD'S SOUND (CP13, the sound lens: §5's design had none of it). The riser — a breath turning into a hum, his
       breathing slowing in it — starts the first time he holds, is heard only while he holds (let go, and it eases
       away with everything else), once per yield; and the room's own beds sink under it by k (mixBeds) */
    const LOOSEN_VOL = 0.5;
    function loosenSound() {
      if (!openLive.held || openLive.loosenS || openLive.loosenUsed || openLive.kid < 0) return;
      openLive.loosenUsed = true;
      const S = openLive.loosenS = sfxAt('k5loosen', LOOSEN_VOL, RISER.x, ALTAR_Z[openLive.kid]);
      if (S) S.addEventListener('ended', () => { if (openLive.loosenS === S) openLive.loosenS = null; });
    }
    function loosenStop(secs) { const S = openLive.loosenS; openLive.loosenS = null; sfxDown(S, secs); }
    function loosenGain() {
      const S = openLive.loosenS, g = S && S.__g && S.__g.gain; if (!g) return;
      try { g.setTargetAtTime(openLive.held ? LOOSEN_VOL : 0.0001, S.context.currentTime, 0.12); } catch { /* over */ }
    }
    /* the room loosening by k (every frame while a yield runs, and back to nothing after) */
    function openFrame(wdt) {
      loosenGain();
      const k = openLive.busy && openLive.kid >= 0 && phase !== 'after' ? openLive.k : 0;
      openLive.sink += ((1 - 0.6 * cl01(k)) - openLive.sink) * (1 - Math.exp(-(wdt || 0) / 0.5));
      if (kit && kit.smear) {
        const want = 0.22 * k;
        if (Math.abs(want - (openLive.smearW || 0)) > 0.02) { openLive.smearW = want; kit.smear(want, { secs: 0.3 }); }
      }
      roomLive.smokeLean = k;                                      // (the room's smoke frame leans the threads toward the mat)
      /* (v24.5, R1 P2: the eyes glint again every 0.9 s while he holds past 0.6 — its sound once a yield, not every time) */
      if (!(openLive.busy && openLive.kid >= 0)) openLive.glintKid = -1;
      for (let i = 0; i < 3; i++) { const G = careLive.glints[i];
        if (G && openLive.kid === i && k > 0.6 && G.t === 0) { glint(i, openLive.glintKid === i); openLive.glintKid = i; } }
    }
    /* the possessions: a film from play (§4.4), its first time unskippable (S41), handing him back where it leaves him */
    function possess(i) {
      const key = ['red', 'shy', 'little'][i];
      const firstTime = !(ctx.sealedBefore && ctx.sealedBefore('e3c5'));
      const done = () => {
        if (!alive) return;
        openLive.busy = false; openLive.k = 0; openLive.kid = -1; peekSet(0);
        if (kit && kit.smear) { kit.smear(0, { secs: 0.4 }); openLive.smearW = 0; }
        /* (v24.2, L1-7: the order and its marks wait for the picture — the film ends on black and the kit's fade lifts
           it; posted at once, "Sit with them" and the mat's "!" stood on the black. wDark holds both, as an arrival's) */
        if (i < 2) wDark = true;
        if (i < 2 && worldSfx && !(soundOff && soundOff())) worldSfx('k5return', 0.75, 1, 0);   // (v24.3: coming back to himself as the picture comes back)
        if (i === 0) { landOn('mat'); lookToOrder(1); roomClock('23:21'); setPhase('open2'); }      // (§10.1: the clock as each one left it)
        else if (i === 1) { landOn('desk'); lookToOrder(2); roomClock('23:49'); setPhase('open3'); }   // (CP13: 23:33 made z5time's "almost three hours" to 02:47 three and a quarter)
        else { landOn('bed'); setPhase('after'); afterBeat(false); return; }
        if (kit) kit.fade(0, 0.8);
        after(0.7, () => { wDark = false; objectiveFor(phase); });
      };
      if (!kit || !kit.film || !kit.film(key, { noSkip: firstTime, onDone: done })) done();
    }
    /* where a possession leaves him: on the mat (the red one's flop), sitting on the floor by the desk (the shy one's), or
       on the floor against the bed's frame (the little one's) — the pose and the look the film's last frame had */
    function landOn(where) {
      if (!kit) return;
      if (where === 'mat') { sitDown(true); return; }
      seated = false;
      if (where === 'desk') { yaw.position.x = -0.05; yaw.position.z = -0.85; kit.root(true); kit.pose('lying', { y: 0.62, yaw: -Math.PI * 0.62, span: 1.2, pitchLo: -0.8, pitchHi: 0.5, secs: 0.05 }); }
      /* (by the bed his neck's range is centred between the altar and the clock behind him on the left — 2.1 rad apart — so
         the aftermath can turn him to both: centred on the altar, the clamp held the look 0.9 rad short of the clock) */
      else { yaw.position.x = BYBED.x; yaw.position.z = BYBED.z; kit.root(true); kit.pose('lying', { y: BYBED.eye, yaw: -0.55, span: 1.3, pitchLo: -0.8, pitchHi: 0.5, secs: 0.05 }); }
    }
    /* back to the mat after the shy one (open3): the mat's own order, then the little one's */
    function sitAgain() {
      if (phase !== 'open3' || seated || !quiet() || openLive.busy) return false;
      if (kit) kit.objective(null);                                    // (v24.2, L1-7: he has sat — the little one's order follows the turn)
      chairHome();                                                     // (v24.2, L5-6: behind him from the mat)
      if (kit) kit.pose('standing', { secs: 0.3 });
      sitDown(false);
      if (kit) kit.setPhase('open3:mat');                            // (v24.2, L2-2: back on the mat — a receipt; openResume reads it)
      /* and his look onto the little one, whose order is next (by photograph: sat down, a phone looked at the box and the
         pinwheel, the order's child off its edge) */
      { const dx = RISER.x - MAT.x, dz = ALTAR_Z[2] - MAT.z;
        viewTo(Math.atan2(-dx, -dz), Math.atan2(ALTAR.top + ALTAR.riser + KIDS[2].h * 0.6 - MAT_EYE, Math.hypot(dx, dz)), 0.9); }
      after(1.0, () => objectiveFor('open3'));
      return true;
    }
    /* THE AFTERMATH (§4.6, play): on the floor by the bed; his look drawn to the clock (02:47 — it read 23:12); the room's
       evidence; his look on the three; and the decision opens by itself (the altar is the pile) */
    function afterBeat(resumed) {
      openLive.busy = true; if (kit) kit.objective(null);
      if (worldSfx && !(soundOff && soundOff())) worldSfx('k5after', 0.45);   // one held note of the lullaby, unresolved (CP11)
      roomClock('02:47');
      afterEvidence();
      if (kit) kit.fade(0, resumed ? 0.8 : 1.6);
      /* the phone on the floor beside him wakes, and his look goes down to it: 02:47 (the screen sleeps again after) */
      after(resumed ? 0.4 : 2.0, () => { phone.S.draw('time', 0, '02:47'); sfxAt('k5phone', 1.0); phoneLook(1.2); after(7.5, () => phone.S.draw('dark')); });   // (v24.3: its buzz on the tiles)
      queueGap(resumed ? 0.8 : 3.6);
      queueLine('z5time');                                         // "Almost three hours... gone."
      queueGap(1.4);
      queueFn(() => { for (let i = 0; i < 3; i++) { const j = i; after(j * 1.4, () => viewTo(kidYaw(j), kidPitch(j), 1.0)); } });
      queueGap(4.4);
      queueLine('z5felt');                                         // "To be wanted... to be found... to not be left alone. That's all they ever wanted."
      queueGap(0.8);
      queueLine('z5fasc', () => { openLive.fasc = true; });        // "And at that moment... I was fascinated by it." (v24.3: the decision's music from here)
      queueFn(() => { const v = decLook(); viewTo(v.ry, v.px, 1.0); });   // the three, where the decision's panel leaves them
      queueGap(1.1);
      queueFn(() => { openLive.busy = false; setPhase('decide'); openDecision(); });
    }
    /* what the night left (each also stood up by a Continue past it): the sticks burnt to grey stubs, the red one's bottle
       half empty, the top carton on the floor, the coin by the desk */
    function afterEvidence() {
      phone.g.visible = true;
      for (let i = 0; i < 3; i++) stubShow(i, true);
      const B = careLive.bottles[0]; if (B && B.liq) B.liq.scale.y = 0.5;
      if (roomLive.cartonTop) cartonDown(true);
      if (roomLive.coin) roomLive.coin.visible = true;
    }
    /* where his look goes to read the clock on the bedside table (its face at (−1.29, 0.53, −1.07), turned to the room) */
    const CLOCK_AT = { x: -1.285, y: 0.534, z: -1.073 };
    function clockYaw() { return Math.atan2(-(CLOCK_AT.x - yaw.position.x), -(CLOCK_AT.z - yaw.position.z)); }
    function clockPitch() { return Math.atan2(CLOCK_AT.y - yaw.position.y, Math.hypot(CLOCK_AT.x - yaw.position.x, CLOCK_AT.z - yaw.position.z)); }
    /* a Continue into PLAY II (§10.1): the offerings all given (their drinks on the runner, a stick lit before each), the box
       played out, the clock at 23:12 — and what each possession left behind it: after the red one, his bottle half drunk
       and the top carton on the floor (open2 on); after the shy one, the coin by the desk (open3 on); after the little one,
       the sticks burnt to stubs and the clock at 02:47 (after, decide). He is put where the last one left him, and the order
       still open is offered (the question is not asked twice) */
    function openResume(p, tag) {
      const n = { open1: 0, open2: 1, open3: 2, after: 3, decide: 3 }[p] || 0;
      careLive.boxOpen = careLive.boxOpenTo = 1;
      careLive.drumRate = 0; careLive.lullW = 0;   // (v24.3, L3-3: its tune long played out — the drum still)
      roomClock(['23:12', '23:21', '23:49', '02:47'][Math.min(3, n)]);
      if (n >= 1) { const B = careLive.bottles[0]; if (B && B.liq) B.liq.scale.y = 0.5; cartonDown(true); }
      if (n >= 2 && roomLive.coin) { roomLive.coin.visible = true; roomLive.coin.position.set(BYDESK.x + 0.18, 0.004, BYDESK.z + 0.1); roomLive.coin.rotation.set(0, 0.4, 0); }
      if (n >= 3) { for (let i = 0; i < 3; i++) stubShow(i, true); look('NIGHT', 0); phone.g.visible = true; phone.S.draw('dark'); }
      /* (v24.2, L2-2: back on the mat after the shy one is a receipt of its own — `open3:mat`, written by sitAgain — so
         a Continue from the little one's film, which saves as it starts, sits him where he sat, not by the desk again) */
      if (n === 0 || n === 1 || (n === 2 && tag === 'mat')) landOn('mat');
      else if (n === 2) { landOn('desk'); chairShoved(); }             // (v24.2, L5-6: as the film left it)
      else landOn('bed');
      lookToOrder(n);
      openLive.busy = false;
    }
    /* his look where the order still open is: on that child from the mat, at the seated eye; on the mat from beside the
       desk. A Continue lands on it (by photograph: one into open1 left a phone looking past the red one, off the frame's
       left edge), and so does the end of a possession — a film hands play back the look it was STARTED from, so after
       the red one his eyes were back on the red one with the order asking for the shy one (by photograph) */
    function lookToOrder(n) {
      if (n <= 1 || (n === 2 && seated)) {                       // (on the mat: onto that child — v24.2, L2-2: the little one too)
        const dx = RISER.x - MAT.x, dz = ALTAR_Z[n] - MAT.z;
        yaw.rotation.y = Math.atan2(-dx, -dz);
        pitch.rotation.x = Math.atan2(ALTAR.top + ALTAR.riser + KIDS[n].h * 0.6 - MAT_EYE, Math.hypot(dx, dz));
      } else if (n === 2) {
        const dx = MAT.x - BYDESK.x, dz = MAT.z - BYDESK.z;
        yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = -0.3;
      } else { const v = decLook(); yaw.rotation.y = v.ry; pitch.rotation.x = v.px; }   // (after, decide: the decision's framing)
    }
    /* THE THREE ABOVE A PHONE'S DECISION PANEL (by photograph: on the little one's level look they stood in the middle of
       a phone's screen, under the panel, which covers its lower two thirds, while the stat bars cover its top fifth) —
       the shy one in the middle of the three, and his eye lowered until they stand in the band between the two; on a
       wide screen the panel sits low (e3c4's tDec) and they stand a little above the middle */
    function decLook() {                                       // (from where landOn('bed') puts him: his eye may still be easing there)
      const dx = RISER.x - BYBED.x, dz = ALTAR_Z[1] - BYBED.z, d = Math.hypot(dx, dz);
      const mid = Math.atan2(ALTAR.top + ALTAR.riser + 0.12 - BYBED.eye, d);   // (the three stand 0.20–0.26 on the riser)
      const ndc = camera.aspect < 1 ? 0.47 : 0.25;
      return { ry: Math.atan2(-dx, -dz), px: mid - Math.atan(ndc * Math.tan(camera.fov * Math.PI / 360)) };
    }
    /* PLAY II as build() leaves it (the reset law): no double, nothing a possession moved still moved */
    function openReset() {
      openLive.busy = false; openLive.briefed = false; openLive.k = 0; openLive.kid = -1; openLive.smearW = 0;
      openLive.held = false; openLive.loosenUsed = false; openLive.sink = 1; openLive.fasc = false; loosenStop(0.12);
      doublesOff();
      cartonDown(false);
      if (roomLive.curtain) roomLive.curtain.rotation.y = 0;
      if (roomLive.coin) { roomLive.coin.visible = false; roomLive.coin.position.copy(roomLive.coin.userData.home); roomLive.coin.rotation.set(0, 0, 0); }
      const B = careLive.bottles[0]; if (B) { if (B.liq) B.liq.scale.y = 1; if (B.home) B.g.position.copy(B.home); }
      for (let i = 0; i < 3; i++) stubShow(i, false);
      cityOut(-1);
      for (const R of RATTLE) R.o.position.y = R.y0;
      redLive.stamps.length = 0; redLive.taps = 0; redLive.auto = false;
      shyLive.gap = 0; peekSet(0); lensOff();
      phone.g.visible = false; phone.S.draw('dark');
      littleLive.cameBack = false; littleLive.slipN = 0; littleLive.briefed = false; littleLive.climbOn = false;
      fLive.shot = '';
    }
    /* POSSESSION 1 · THE RED ONE (§4.4, ~36 s): every picture a function of the film's own clock (a seek, a skip and a slow
       frame land on the same picture). From his eyes on the mat: the red double rises off its base and comes to him the
       way a child runs up to be picked up; CONTACT, a warm bloom, the room RED-GOLD, the lens wider; he STANDS, hands on
       his hips, chin up — and the player's STAMP (three taps; untapped, he stamps by himself); he marches the room like a
       king (the curtain swept aside, the city below; the top carton swiped off the stack); his own bottle to his mouth,
       slurped half empty and slammed down; the tantrum burns out, he flops onto the mat, arms crossed, and the bossy voice
       goes small; the double settles back into its figure like a sigh; himself again, breathing hard. Nothing in the room
       moves by itself: only what his own hand did. */
    const redLive = { stamps: [], taps: 0, lastTap: -9, nowT: 0, auto: false };
    const MAT_EYE = 0.90, STAND_EYE = 1.62;
    /* his path through the room (x, eye, z, and where he looks), and the times he reaches each place */
    const RED_PATH = [
      { t: RFT.stand, p: [MAT.x, STAND_EYE, MAT.z], look: [RISER.x, 1.0, ALTAR_Z[0]] },
      { t: RFT.march, p: [MAT.x, STAND_EYE, MAT.z], look: [RISER.x, 1.0, ALTAR_Z[0]] },
      { t: RFT.win, p: [1.0, STAND_EYE, 1.32], look: [1.75, 1.05, 0.55] },          // the window: the curtain aside, the city below
      { t: RFT.desk, p: [0.72, STAND_EYE, -0.92], look: [0.62, 0.22, -1.58] },      // the DRIVORA stack, its top carton
      { t: RFT.back, p: [0.92, STAND_EYE, 0.12], look: [RISER.x, 0.95, ALTAR_Z[0]] },// back at the altar, his own place
      { t: RFT.flop, p: [0.92, STAND_EYE, 0.12], look: [RISER.x, 0.95, ALTAR_Z[0]] },
      { t: RFT.flop + 0.6, p: [MAT.x, MAT_EYE, MAT.z], look: [RISER.x, 0.92, ALTAR_Z[0]] },
      /* and at the end a long look at the shy one, whose turn it is next (§4.4: "a long look at the shy one; the order
         returns" — by photograph, the film ended on the red one's face with the next order on a child out of the frame) */
      { t: RFT.end - 3.4, p: [MAT.x, MAT_EYE, MAT.z], look: [RISER.x, 0.92, ALTAR_Z[0]] },
      { t: RFT.end - 1.8, p: [MAT.x, MAT_EYE, MAT.z], look: [RISER.x, 0.90, ALTAR_Z[1]] }
    ];
    function pathAt(P, t) {
      if (t <= P[0].t) return P[0];
      for (let j = 1; j < P.length; j++) if (t < P[j].t) {
        const a = P[j - 1], b = P[j], k = smooth(cl01((t - a.t) / (b.t - a.t)));
        return { p: lerp3(a.p, b.p, k), look: lerp3(a.look, b.look, k), k };
      }
      return P[P.length - 1];
    }
    const redF = {
      T: RFT,
      begin() { fLive.shot = 'red'; fLive.lit = null; redLive.taps = 0; redLive.lastTap = -9; redLive.stamps.length = 0; redLive.auto = false; },
      end() {
        fLive.shot = ''; lensTo(72); doublesOff();
        look('NIGHT', 0.01);
      },
      /* a tap of the STAMP (the event's progress), or one he makes himself: the lens bobs, the bottles and the bowls jump
         on the runner (a damped spring each), ash drops from the sticks */
      frame(t, api) {
        if (fLive.shot !== 'red') redF.begin();
        redLive.nowT = t;                                       // (a tap lands at the film's own time)
        const D0 = doubleOf(0), K = KIDS[0], baseY = KID_BASE;
        /* the double: up off its base, toward him, into him */
        if (t < RFT.contact + 0.3) {
          const kr = smooth(cl01(t / RFT.come)), kc = smooth(cl01((t - RFT.come) / (RFT.contact - RFT.come)));
          const from = [RISER.x, baseY + 0.04 * kr, ALTAR_Z[0]], to = [MAT.x + 0.30, MAT_EYE - 0.12, MAT.z - 0.02];
          const q = lerp3(from, to, kc);
          doubleSet(0, (0.35 + 0.65 * kr) * (1 - smooth(cl01((t - RFT.contact) / 0.3))), q[0], q[1], q[2], -Math.PI / 2, 1 + 0.15 * kr);
        } else if (t < RFT.leave) doubleSet(0, 0);
        else {                                                  // settling back into its figure like a sigh
          const kl = smooth(cl01((t - RFT.leave) / 2.2));
          const q = lerp3([yaw.position.x + 0.25, yaw.position.y - 0.1, yaw.position.z], [RISER.x, baseY, ALTAR_Z[0]], kl);
          doubleSet(0, 0.8 * Math.sin(Math.PI * cl01(kl * 1.0 + 0.0001)), q[0], q[1], q[2], -Math.PI / 2, 1.15 - 0.15 * kl);
        }
        /* the light and the lens: RED-GOLD from contact to the settling, 72 → 84 → 72 */
        if (t >= RFT.contact && t < RFT.leave) { if (fLive.lit !== 'RED') { look('RED', 0.6); fLive.lit = 'RED'; } }
        else if (t >= RFT.leave && fLive.lit !== 'NIGHT') { look('NIGHT', 2.0); fLive.lit = 'NIGHT'; }
        const kw = smooth(cl01((t - RFT.contact) / 0.8)) * (1 - smooth(cl01((t - RFT.leave) / 2.2)));
        lensTo(72 + (K.lens - 72) * kw);
        /* where he is and where he looks */
        let P, L;
        if (t < RFT.stand) { P = [MAT.x, MAT_EYE, MAT.z]; L = [RISER.x, baseY + 0.12 + 0.2 * smooth(cl01((t - RFT.come) / 1.0)) * 0, ALTAR_Z[0]]; }
        else {
          const A = pathAt(RED_PATH, t); P = A.p; L = A.look;
          const ks = smooth(cl01((t - RFT.stand) / 0.6)); if (t < RFT.stand + 0.6) P = [P[0], MAT_EYE + (STAND_EYE - MAT_EYE) * ks, P[2]];
        }
        /* a child's bouncing walk while he marches, the stamps' bob, his chin up (8 degrees) while he is the red one */
        let bob = 0;
        if (t >= RFT.march && t < RFT.flop) bob += 0.025 * Math.abs(Math.sin((t - RFT.march) * Math.PI * 2.2));
        for (const s of redLive.stamps) { const u = t - s; if (u >= 0 && u < 0.5) bob -= 0.05 * Math.sin(Math.PI * u / 0.5); }
        camAt(P[0], P[1] + bob, P[2], L[0], L[1], L[2]);
        if (t >= RFT.stand && t < RFT.flop) pitch.rotation.x += 0.14 * smooth(cl01((t - RFT.stand) / 0.5)) * (1 - smooth(cl01((t - RFT.flop + 0.6) / 0.6)));
        /* his hands: on his hips from the stand, reaching for his bottle at the grab, crossed after the flop, down at the end */
        if (api && api.handPose) {
          /* (hips and the crossed arms raised clear of the letterbox's bottom bar, `sy`: drawn for play, both sat behind it) */
          /* (CP13, the films lens: the hands JUMPED twice — hips straight to the rest at the grab, then reaching up out of
             it, and the reach snapped to the rest after the slam. The reach now blends FROM the hips, and lets go over
             half a second) */
          if (t >= RFT.stand && t < RFT.grab) api.handPose('hips', smooth(cl01((t - RFT.stand) / 0.5)));
          else if (t >= RFT.grab && t < RFT.slam + 0.4) api.handPose('reach', smooth(cl01((t - RFT.grab) / 0.5)), { from: 'hips' });
          else if (t >= RFT.slam + 0.4 && t < RFT.slam + 0.9) api.handPose('reach', 1 - smooth(cl01((t - RFT.slam - 0.4) / 0.5)));
          else if (t >= RFT.flop + 0.6 && t < RFT.leave + 1.5) api.handPose('cross', smooth(cl01((t - RFT.flop - 0.6) / 0.5)) * (1 - smooth(cl01((t - RFT.leave - 0.8) / 0.7))));
          else api.handPose(null, 0);
        }
        /* the runner's things jump at each stamp and at the slam (a damped spring), and the window's curtain is swept aside */
        redRattle(t);
        if (roomLive.curtain) roomLive.curtain.rotation.y = -0.9 * smooth(cl01((t - RFT.win + 0.4) / 0.5)) * (1 - smooth(cl01((t - 26) / 2)));
        /* the top carton: swiped off the stack at the desk, on the floor from then on */
        if (roomLive.cartonTop) cartonFall(cl01((t - RFT.desk - 0.2) / 0.7));
        /* his bottle: up to his mouth at the grab, slurped half empty, slammed down */
        redBottle(t);
      }
    };
    /* the runner's things jump: each stamp and the slam set a damped spring under every bottle, cup and bowl (a function of
       the film's clock and the list of stamp times, so a seek lands on the same picture) */
    const RATTLE = [];                                           // filled at build: { o, y0 } for each bottle, cup and bowl
    function redRattle(t) {
      let a = 0;
      for (const s of redLive.stamps) { const u = t - s; if (u >= 0 && u < 0.9) a += 0.006 * Math.exp(-u * 5) * Math.abs(Math.sin(u * 38)); }
      { const u = t - RFT.slam; if (u >= 0 && u < 1.2) a += 0.012 * Math.exp(-u * 4) * Math.abs(Math.sin(u * 30)); }
      for (const R of RATTLE) R.o.position.y = R.y0 + a * (0.6 + 0.4 * Math.sin(R.y0 * 977));
    }
    /* the top carton swiped off the stack: off its place, over, and onto the floor beside the stack (k 0 → 1); it stays down */
    function cartonFall(k) {
      const C = roomLive.cartonTop; if (!C) return;
      const H = C.userData.home, kk = k * k;
      C.position.set(H.x + 0.22 * k, H.y + (0.08 - H.y) * kk + 0.08 * Math.sin(Math.PI * k), H.z + 0.28 * k);   // (on its side: 0.16 deep)
      C.rotation.set(Math.PI / 2 * k, H.ry + 0.4 * k, 0);
    }
    function cartonDown(on) { if (roomLive.cartonTop) cartonFall(on ? 1 : 0); }
    /* his own bottle: lifted from its place to his mouth (the straw's bend to his lips) at the grab, its level falling by half
       through the slurp, slammed back down at the slam — written in the world, in front of the lens */
    const _rb = new THREE.Vector3(), _rf = new THREE.Vector3();
    function redBottle(t) {
      const B = careLive.bottles[0]; if (!B) return;
      const home = B.home || (B.home = B.g.position.clone());
      const up = smooth(cl01((t - RFT.grab) / 0.8)) * (1 - smooth(cl01((t - RFT.slam) / 0.25)));
      if (up > 0.001) {
        camera.getWorldPosition(_rb); camera.getWorldDirection(_rf);
        const p = _rb.clone().addScaledVector(_rf, 0.2); p.y -= 0.16;
        B.g.position.lerpVectors(home, p, up);
      } else B.g.position.copy(home);
      if (B.liq) B.liq.scale.y = 1 - 0.5 * smooth(cl01((t - RFT.grab - 1.0) / 1.8));
    }
    /* POSSESSION 2 · THE SHY ONE (§4.4, ~36 s): a game of hide-and-seek, never a scare. The amber double crouches out of
       its round base and SCURRIES low across the floor to hide behind him (the lens turns to follow, and it has hidden);
       contact from behind — the world warm amber and soft, the lens wider, and he drops to a crouch with his hands over
       his eyes (PEEK-A-BOO: the fingers part, close and part again wider — since v24.7 by themselves); he scuttles under his own
       desk, finds a coin and holds it up to the lamp, and curls up there to wait to be found, and nobody comes; the double
       drifts back to its base like dust; BONK — his head on the desk's underside; he crawls out and sits by the desk, the
       coin in his hand, and his look goes to the shy one, and then to the little one, whose bells ring softly. */
    const shyLive = { gap: 0, gapT: 0 };   // (v24.7: the gap is the film's own now — shyGapAt; these stay for the room's reset)
    const CROUCH_EYE = 0.55, UNDER_EYE = 0.35;
    const UNDER = { x: -0.42, z: -1.42 };                    // under his desk, by the drawer side, looking out at the room
    const BYDESK = { x: -0.05, z: -0.85 };                   // sitting on the floor by the desk after (landOn('desk'))
    const BYBED = { x: -0.42, z: 0.55, eye: 0.58 };          // on the floor against the bed's frame (landOn('bed'): the aftermath, the decision)
    const shyF = {
      T: SFT,
      begin() { fLive.shot = 'shy'; fLive.lit = null; shyLive.gap = 0; },
      /* (v24.2, L5-6: the chair stays where the film pushed it — put back on end(), it stood round him where he sits by the
         desk, the back filling his look down at the coin; sitAgain and the resets put it home) */
      end() { fLive.shot = ''; lensTo(72); doublesOff(); look('NIGHT', 0.01); if (kit && kit.smear) kit.smear(0, { secs: 0.3 }); chairShoved(); },
      frame(t, api) {
        if (fLive.shot !== 'shy') shyF.begin();
        /* he shoves the desk chair aside as he scuttles under the desk (CP13, the geometry lens: the scuttle ran 2–8 cm
           under its seat and the crawl out went THROUGH it, a dark slab across the lens); end() and the resets put it
           back. It goes as he reaches it, so it reads as pushed — from the mat its slide would be in view */
        if (roomLive.chair) { const kp = smooth(cl01((t - 10.2) / 0.6));
          roomLive.chair.position.x = -0.32 - 0.45 * kp; roomLive.chair.rotation.y = 0.25 + 0.5 * kp; }
        const K = KIDS[1], baseY = KID_BASE;
        /* the double: crouched out of its base, scurrying low across the floor round to behind him (a game), into him */
        if (t < SFT.contact + 0.3) {
          const k1 = smooth(cl01(t / 0.5)), k2 = smooth(cl01((t - 0.5) / 1.4)), q = shyAt(t);
          doubleSet(1, 0.85 * k1 * (1 - smooth(cl01((t - SFT.contact) / 0.3))), q[0], q[1], q[2], -Math.PI / 2 + k2 * 2.6, 1);
        } else if (t < SFT.leave) doubleSet(1, 0);
        else {                                                  // back to its base as dust (a fading drift)
          const kl = smooth(cl01((t - SFT.leave) / 2.0));
          const q = lerp3([UNDER.x + 0.3, 0.15, UNDER.z + 0.4], [RISER.x, baseY, ALTAR_Z[1]], kl);
          doubleSet(1, 0.5 * Math.sin(Math.PI * kl), q[0], q[1], q[2], -Math.PI / 2, 1);
        }
        /* the light, the softness and the lens: AMBER and smeared from contact to the double's leaving, 72 → 90 → 72 */
        /* (CP13: no kit.smear here — it is painted in play only, so in a film it was never drawn; ending C's likewise) */
        if (t >= SFT.contact && t < SFT.leave) { if (fLive.lit !== 'AMBER') { look('AMBER', 0.6); fLive.lit = 'AMBER'; } }
        else if (t >= SFT.leave && fLive.lit !== 'NIGHT') { look('NIGHT', 2.0); fLive.lit = 'NIGHT'; }
        const kw = smooth(cl01((t - SFT.contact) / 0.8)) * (1 - smooth(cl01((t - SFT.leave) / 2.0)));
        lensTo(72 + (K.lens - 72) * kw);
        /* where he is and where he looks */
        let P, L;
        if (t < SFT.contact) {                                  // on the mat, his look following it round behind him (it runs to his right)
          P = [MAT.x, MAT_EYE, MAT.z];
          L = lerp3([RISER.x, 0.85, ALTAR_Z[1]], shyAt(t), smooth(cl01((t - 0.3) / 0.6)));
        } else if (t < SFT.scuttle) {                           // dropped to a crouch on the mat, his look back to the altar
          const kc = smooth(cl01((t - SFT.contact) / 0.5));
          P = [MAT.x, MAT_EYE + (CROUCH_EYE - MAT_EYE) * kc, MAT.z];
          L = lerp3(shyAt(SFT.contact), [RISER.x, 0.7, ALTAR_Z[1]], smooth(cl01((t - SFT.contact) / 0.7)));
        } else if (t < SFT.under + 0.6) {                       // scuttling, low and quick, under the desk
          const ks = smooth(cl01((t - SFT.scuttle) / (SFT.under + 0.6 - SFT.scuttle)));
          P = lerp3([MAT.x, CROUCH_EYE, MAT.z], [UNDER.x, UNDER_EYE, UNDER.z], ks);
          P[1] += 0.02 * Math.abs(Math.sin((t - SFT.scuttle) * 9));
          L = lerp3([0.0, 0.2, -1.4], [RISER.x, 0.55, 0.35], smooth(cl01((t - SFT.under) / 0.6)));
        } else if (t < SFT.bonk) {                              // under the desk: out at the room — the altar huge across the floor
          P = [UNDER.x, UNDER_EYE, UNDER.z];
          const kcoin = smooth(cl01((t - SFT.coin) / 0.6)) * (1 - smooth(cl01((t - SFT.wait) / 0.6)));
          L = lerp3([RISER.x, 0.55, 0.35], [-0.2, 0.62, -1.1], kcoin);   // up at the coin against the lamp, then back out
        } else if (t < SFT.out + 1.0) {                         // BONK, and crawling out
          const kb = cl01((t - SFT.bonk) / 0.25), ko = smooth(cl01((t - SFT.out) / 1.0));
          P = lerp3([UNDER.x, UNDER_EYE + 0.06 * Math.sin(Math.PI * kb), UNDER.z], [BYDESK.x, 0.62, BYDESK.z], ko);
          L = [RISER.x, 0.8, ALTAR_Z[1]];
        } else {                                                // by the desk: to the shy one, then to the little one
          const kl = smooth(cl01((t - SFT.little) / 1.2));
          P = [BYDESK.x, 0.62, BYDESK.z]; L = lerp3([RISER.x, 0.82, ALTAR_Z[1]], [RISER.x, 0.85, ALTAR_Z[2]], kl);
        }
        camAt(P[0], P[1], P[2], L[0], L[1], L[2]);
        /* the bonk's shake */
        { const u = t - SFT.bonk; if (u >= 0 && u < 0.6) { const s = 0.05 * Math.exp(-u * 6); yaw.rotation.y += s * Math.sin(u * 70); pitch.rotation.x += s * Math.cos(u * 61); } }
        /* his hands over his eyes, from the crouch (the PEEK's drag parts them) and again as he waits — drawn from INSIDE
           (peekSet): the rig's hands at his face were two cut wrists and a wall of fingers, and at his mouth by the desk a
           shape nobody should see (by photograph, on a phone), so this film draws no rig hands at all (Chad, on the
           bottle: "if you know its impossible for you to get the fingers right, then dont do that animation") */
        if (api && api.handPose) api.handPose(null, 0);
        if (api && api.handsRoot) api.handsRoot.visible = false;
        if (t >= SFT.peek0 && t < SFT.scuttle) peekSet(smooth(cl01((t - SFT.peek0) / 0.5)) * (1 - smooth(cl01((t - SFT.scuttle + 0.5) / 0.5))), shyGapAt(t), t);
        else if (t >= SFT.wait && t < SFT.leave) peekSet(smooth(cl01((t - SFT.wait) / 0.6)) * (1 - smooth(cl01((t - SFT.leave + 0.3) / 0.5))), 0.35, t);
        else peekSet(0);
        /* the coin: on the floor under the desk until he finds it, then up to the lamp, then in his hand by the desk */
        shyCoin(t);
      }
    };
    /* where the shy double is on its scurry (a function of the film's clock): off its base, low across the floor to his
       front-right, round his right side, and behind him */
    function shyAt(t) {
      const baseY = KID_BASE, k2 = smooth(cl01((t - 0.5) / 1.4));
      const pts = [[RISER.x, baseY, ALTAR_Z[1]], [1.0, 0.02, 0.9], [0.35, 0.02, 0.85], [0.22, 0.02, 0.42]];
      const seg = Math.min(2, Math.floor(k2 * 3)), u = k2 * 3 - seg;
      return lerp3(pts[seg], pts[seg + 1], u);
    }
    const _cs1 = new THREE.Vector3(), _cf1 = new THREE.Vector3();
    function shyCoin(t) {
      const C = roomLive.coin; if (!C) return;
      const home = C.userData.home;
      const up = smooth(cl01((t - SFT.coin) / 0.7)) * (1 - smooth(cl01((t - SFT.wait) / 0.6)));
      C.visible = t >= SFT.look;
      if (up > 0.001) {
        camera.getWorldPosition(_cs1); camera.getWorldDirection(_cf1);
        const p = _cs1.clone().addScaledVector(_cf1, 0.15); p.y += 0.012;   // (0.22 m off, by photograph, it was a speck on a phone)
        C.position.lerpVectors(home, p, up); C.rotation.set(Math.PI / 2 * up, 0, 0);
      } else if (t >= SFT.wait) { C.position.set(BYDESK.x + 0.18, 0.004, BYDESK.z + 0.1); C.rotation.set(0, 0.4, 0); }
      else { C.position.copy(home); C.rotation.set(0, 0, 0); }
    }
    /* POSSESSION 3 · THE LITTLE ONE (§4.4, ~45 s, COME BACK inside it): the yield filled by itself; the bells; the lamp
       low and the room deep BLUE; the blue double rises, small and pale, its two long locks drifting as if under water —
       and does NOT come to him: it waits, hands joined, the way a child waits to be noticed. HE goes to IT, kneeling
       close until its face fills the view; a slow fade into the blue; the city's
       lit windows going out one by one, hours passing; the three sticks burning down fast; tears on the lens and a sob;
       the little one's stick burns to its end and its ember dies; his own voice, far off; then COME BACK (inside the film,
       played by itself since v24.7): the screen sunk in deep blue water, the lamp a blurred light above, he a small pale light below with
       the little one's smaller blue light beside him, holding on — and SURFACING: sound and white-gold light, colour, the
       lamp blooming, and he falls back against the bed's frame, gasping. */
    /* (LFT is at the top level since CP12) */
    const littleLive = { cameBack: false, slipN: 0, lv: 0, climbOn: false };
    const KNEEL = { x: 1.05, z: ALTAR_Z[2] };                  // kneeling close before the little one, his face filling the view
    const littleF = {
      T: LFT,
      begin() { fLive.shot = 'little'; fLive.lit = null; littleLive.lv = 0; },
      end() { fLive.shot = ''; lensTo(72); doublesOff(); look('NIGHT', 0.01); cityOut(-1); lensOff(); },
      frame(t, api) {
        if (fLive.shot !== 'little') littleF.begin();
        const K = KIDS[2], baseY = KID_BASE;
        if (t >= 0 && fLive.lit !== 'BLUE' && t < LFT.come) { look('BLUE', 1.4); fLive.lit = 'BLUE'; }
        /* the double: rises small and pale, waits with its hands joined; its locks drift (its own slow sway) */
        const kr = smooth(cl01((t - LFT.rise) / 1.6)), kf = 1 - smooth(cl01((t - LFT.into) / 2.5));
        doubleSet(2, 0.9 * kr * kf, RISER.x - 0.05 * kr, baseY + 0.05 * kr + 0.006 * Math.sin(t * 1.3), ALTAR_Z[2], -Math.PI / 2 + 0.05 * Math.sin(t * 0.7), 1);
        /* the lens: from the mat, he goes to it and kneels close; the lens narrows to 62 as he goes into the blue */
        const kg = smooth(cl01((t - LFT.go) / 2.5));
        const L = [RISER.x, baseY + K.h * (0.62 + 0.1 * kg), ALTAR_Z[2]];
        /* (and from the fade into the blue, nearer still and never quite still — under water nothing stands still; by
           photograph the close-up held one picture for twenty seconds) */
        const kd = smooth(cl01((t - LFT.into) / (LFT.come - LFT.into))), fl = 0.004 * Math.sin(t * 0.8) * smooth(cl01((t - LFT.into) / 2));
        const P = lerp3(lerp3([MAT.x, MAT_EYE, MAT.z], [KNEEL.x, baseY + K.h * 0.72, KNEEL.z], kg), L, 0.18 * kd);
        camAt(P[0], P[1] + fl, P[2], L[0], L[1], L[2]);
        lensTo(72 + (K.lens - 72) * smooth(cl01((t - LFT.into) / 2.0)));
        /* his hands are not in this film (the shy one's law): a small añjali at the frame's foot read as a lump on the
           little one's base, and the rig's resting hand rose out of the water at COME BACK (by photograph, on a phone) */
        if (api && api.handPose) api.handPose(null, 0);
        if (api && api.handsRoot) api.handsRoot.visible = false;
        /* the city's lit windows going out one by one (V12), the three sticks burning down fast */
        if (t < LFT.come) cityOut(1 - smooth(cl01((t - LFT.city) / 7)));   // (the 'late' painting under it; at 1 it reads as the night's)
        stubBurn(cl01((t - LFT.city) / (LFT.tick - LFT.city)));
        if (t >= LFT.tick && careLive.sticksSet[2]) { if (roomLive.embers[2]) roomLive.embers[2].visible = false; }
        littleLens(t);                                            // the blue, his hair, the tears (on the lens)
      }
    };
    /* the sticks burning down (k 0 → 1: their incense shrinks to a grey stub; the little one's ember goes last) */
    function stubBurn(k) {
      careLive.sticksSet.forEach((sk, i) => {
        const inc = sk.children[0], h = 1 - 0.85 * k; if (inc) { inc.scale.y = h; inc.position.y = 0.01 + 0.08 * h; }
        if (roomLive.embers[i]) roomLive.embers[i].position.y = ALTAR.top + 0.02 + 0.01 + 0.16 * h;   // the ember rides the burning tip down
      });
    }
    function stubShow(i, on) {                                   // a burnt-out stick: a grey stub, no ember (the aftermath and after)
      const sk = careLive.sticksSet[i]; if (!sk) return; sk.visible = on;
      const inc = sk.children[0]; if (inc) { inc.scale.y = on ? 0.15 : 1; inc.position.y = on ? 0.01 + 0.08 * 0.15 : 0.09; inc.material = on ? mStub : mStickLit; }
      if (roomLive.embers[i]) { roomLive.embers[i].visible = false; roomLive.embers[i].position.y = ALTAR.top + 0.19; }
    }
    /* the films' handles on play-side state (each film keeps only cues and steps; these hold what an event moves) */
    function redStampTo(n) {                                 // a tap of the STAMP: one stamp at the film's current time
      while (redLive.taps < Math.min(3, n)) { redLive.taps++; redLive.stamps.push(redLive.nowT); sfxAt('k5stamp', 0.55, yaw.position.x, yaw.position.z); }
      redLive.lastTap = redLive.nowT;
    }
    /* untapped for 2.5 s, he stamps by himself — three, 0.45 s apart, at times fixed on the film's clock (so a seek and
       a slow frame land on the same picture); a player who has tapped at all keeps his own */
    function redStampAuto(j) {
      if (j === 0) {
        redLive.auto = redLive.taps === 0;
        if (redLive.auto && kit && kit.eventActive && kit.eventActive()) kit.abortEvent();
      }
      if (!redLive.auto) return;
      redLive.stamps.push(RFT.stamp + 2.5 + 0.45 * j); redLive.taps = j + 1;
      sfxAt('k5stamp', 0.55, yaw.position.x, yaw.position.z);
    }
    function redStampEnd() { if (kit && kit.eventActive && kit.eventActive()) kit.abortEvent(); }   // the march: what was stamped stands
    /* the peek drawn from inside (makePeekT): two planes on the CAMERA, a hand's breadth past the near plane, drawn over
       everything and unlit (no light state of the room makes a new program for them). `k` brings the hands in from the
       sides to his face, `gap` parts them (since v24.7 the film's own, shyGapAt); a breath of sway. Off (k 0) is not drawn */
    const peek = (() => {
      const T = tex(makePeekT(THREE, cnv)), g = new THREE.Group(), gL = new THREE.PlaneGeometry(1, 1), gR = new THREE.PlaneGeometry(1, 1);
      { const uv = gR.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i)); }
      const mat = B({ map: T, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false });
      const L = new THREE.Mesh(gL, mat), R = new THREE.Mesh(gR, mat);
      for (const m of [L, R]) { m.renderOrder = 9990; m.frustumCulled = false; g.add(m); }
      g.visible = false; camera.add(g);
      g.dispose = () => { gL.dispose(); gR.dispose(); };
      owned.push(g);                                                // (dispose takes it off the camera, which outlives the chapter)
      return { g, L, R };
    })();
    function peekSet(k, gap, t) {
      if (!(k > 0.002)) { if (peek.g.visible) peek.g.visible = false; return; }
      peek.g.visible = true;
      const d = 0.1, h = d * Math.tan(camera.fov * Math.PI / 360), w = h * camera.aspect;
      const e = w * (0.035 + 1.15 * cl01(gap) + 1.3 * (1 - k)), sway = 0.012 * w * Math.sin(t * 1.7);
      peek.g.position.set(0, 0.015 * h * Math.sin(t * 1.3), -d);
      peek.L.scale.set(2.3 * w, 2.6 * h, 1); peek.L.position.set(-e - 1.15 * w + sway, 0, 0);
      peek.R.scale.set(2.3 * w, 2.6 * h, 1); peek.R.position.set(e + 1.15 * w + sway, 0, 0);
    }
    /* THE LITTLE ONE'S FILM ON THE LENS (V10, V11, V15): planes on the camera like the peek's, unlit, drawn over everything.
       The blue the picture sinks into (from the fade into the blue to COME BACK); the TEARS — drops running down the lens on
       the film's clock, each with its wet line above it; two LOCKS of his hair drifting at the frame's edges; and COME
       BACK's WATER — deep blue lit from above, the caustics, bubbles rising, the lamp a warm blur above, his small pale light
       at the level the climb has reached and the little one's smaller blue light beside it, a ring when the bells ring and
       he holds on, and letting go as he rises. Every picture a function of a clock (the film's; the water's of the event's
       own level and the wall), so a seek and a slow frame land on the same picture */
    const lens = (() => {
      const g = new THREE.Group(); g.visible = false; camera.add(g);
      const geo = new THREE.PlaneGeometry(1, 1);
      const mk = (map, order, add, color) => {
        const m = new THREE.Mesh(geo, B({ map, color: color === undefined ? 0xffffff : color, transparent: true, depthTest: false, depthWrite: false,
          toneMapped: false, fog: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending }));
        m.renderOrder = order; m.frustumCulled = false; m.visible = false; g.add(m); return m;
      };
      const tDrop = tex(makeDropT(THREE, cnv)), tTrail = tex(makeTrailT(THREE, cnv)), tLock = tex(makeLockT(THREE, cnv)), tBub = tex(makeBubbleT(THREE, cnv));
      const tCau = tex(makeCausticT(THREE, cnv)); tCau.repeat.set(3, 4.1);   // (the cells' size on a plane the frame's whole height)
      const L = { g, waterOn: false, waterT0: 0,
        wash: mk(tex(makeWashT(THREE, cnv)), 9980, false), water: mk(tex(makeWaterT(THREE, cnv)), 9981, false), caus: mk(tCau, 9982, true),
        lamp: mk(tGlow, 9983, true, 0xffd8a0), him: mk(tGlow, 9984, true, 0xf4f6ff), kid: mk(tGlow, 9984, true, 0x8cbcff), ring: mk(tBub, 9984, true, 0x8cbcff),
        bubs: [], drops: [], trails: [], locks: [] };
      L.caus.material.alphaMap = tex(makeDepthFadeT(THREE, cnv));   // (the light from above fading with depth: no line across the water)
      L.bloom = mk(tex(makeBloomT(THREE, cnv)), 9979, true);       // (CP8: a child's colour from the edges of sight, V2)
      for (let i = 0; i < 10; i++) L.bubs.push(mk(tBub, 9983, true, 0xc8e4ff));
      for (let i = 0; i < 6; i++) { L.trails.push(mk(tTrail, 9985, false)); L.drops.push(mk(tDrop, 9986, false)); }
      for (let i = 0; i < 2; i++) L.locks.push(mk(tLock, 9985, false));
      g.dispose = () => geo.dispose();
      owned.push(g);                                                // (dispose takes it off the camera)
      return L;
    })();
    /* HIS PHONE, on the floor beside him after the little one (it slid from his pocket as he fell back against the bed's
       frame): the aftermath reads the hour off it — from the floor the bed's head hides the bedside clock (by photograph,
       "his look drawn to the clock" found only the pillow) — and ending A's nights find it there again (CP8). Its top
       away from him, so he reads it the right way up */
    const PHONE_FLOOR = { x: -0.06, z: -0.02, ry: 0.4 };
    const phone = (() => {
      const S2 = makePhoneScreen(THREE, cnv); tex(S2.t);
      const g = new THREE.Group(); g.visible = false; worldR.add(g);
      box(0.075, 0.008, 0.155, 0, 0.004, 0, M({ color: 0x14161a, roughness: 0.3, metalness: 0.4 }), g, false);
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.066, 0.143), B({ map: S2.t, toneMapped: false }));
      scr.rotation.x = -Math.PI / 2; scr.position.y = 0.0085; g.add(scr);
      g.position.set(PHONE_FLOOR.x, 0.001, PHONE_FLOOR.z); g.rotation.y = PHONE_FLOOR.ry;
      return { g, scr, S: S2 };
    })();
    function phoneLook(secs) {                                       // his look down onto it, from where he sits
      const dx = PHONE_FLOOR.x - yaw.position.x, dz = PHONE_FLOOR.z - yaw.position.z, d = Math.hypot(dx, dz);
      viewTo(Math.atan2(-dx, -dz), Math.max(-0.78, Math.atan2(0.01 - yaw.position.y, d)), secs);
    }
    function lensWH() { const d = 0.1, h = d * Math.tan(camera.fov * Math.PI / 360); return { d, h, w: h * camera.aspect }; }
    function lensPut(m, x, y, sw, sh, op) {
      m.visible = op > 0.003; if (!m.visible) return;
      m.position.set(x, y, 0); m.scale.set(sw, sh, 1); m.material.opacity = Math.min(1, op);
    }
    function lensOff() {
      lens.waterOn = false; lens.g.visible = false;
      for (const m of lens.g.children) m.visible = false;
    }
    /* the tears (each: its time after the tears begin, x as a share of the half-width, the height it starts at as a share
       of the half-height, and how fast it runs, in half-heights a second) */
    const DROPS = [[0.0, -0.34, 0.55, 0.10], [0.9, 0.22, 0.40, 0.14], [1.7, -0.08, 0.62, 0.08], [2.8, 0.41, 0.30, 0.12], [4.0, -0.52, 0.20, 0.11], [5.2, 0.05, 0.48, 0.09]];
    function littleLens(t) {
      const { d, h, w } = lensWH(); lens.g.position.set(0, 0, -d);
      const out = 1 - smooth(cl01((t - (LFT.come - 0.6)) / 0.6));
      const kw = smooth(cl01((t - LFT.into) / 2.5)) * out, kh = smooth(cl01((t - LFT.into - 1.0) / 3.0)) * out, kt = cl01((t - LFT.tears) / 0.5) * out;
      if (!(kw > 0.003 || kh > 0.003 || kt > 0.003)) { if (!lens.waterOn) lensOff(); return; }
      lens.g.visible = true;
      lensPut(lens.wash, 0, 0, 2.2 * w, 2.2 * h, 0.85 * kw);
      lens.locks.forEach((m, i) => {                                 // his locks, one at each edge, drifting as if under water
        const sgn = i ? 1 : -1, sway = 0.06 * w * Math.sin(t * 0.55 + i * 2.1) + 0.03 * w * Math.sin(t * 1.3 + i);
        lensPut(m, sgn * w * 0.86 + sway, h * 0.15 + 0.03 * h * Math.sin(t * 0.4 + i), 0.5 * h, 2.4 * h, 0.75 * kh);
        m.rotation.z = sgn * 0.18 + 0.06 * Math.sin(t * 0.5 + i * 1.7);
      });
      DROPS.forEach(([t0, fx, fy, v], i) => {                        // each drop rests a moment, then runs, its wet line above it
        const u = t - LFT.tears - t0, D = lens.drops[i], R = lens.trails[i];
        if (u < 0 || kt <= 0) { D.visible = R.visible = false; return; }
        const run = Math.max(0, u - 0.6), y0 = fy * h, y = y0 - v * h * run - 0.02 * h * run * run, x = fx * w + 0.01 * w * Math.sin(u * 3 + i);
        const sz = 0.075 * h * (1 + 0.15 * (i % 3)), op = smooth(cl01(u / 0.4)) * kt * (y < -1.2 * h ? 0 : 1);
        lensPut(D, x, y, sz, sz * 1.15, op);
        const len = Math.max(0.001, y0 - y);
        lensPut(R, x, y + len / 2 + sz * 0.3, sz * 0.35, len + sz * 0.4, op * 0.8);
      });
    }
    function comeWaterOn(on) {
      lens.waterOn = !!on; lens.waterT0 = wallNow();
      for (const m of [lens.water, lens.caus, lens.lamp, lens.him, lens.kid, lens.ring, ...lens.bubs]) m.visible = false;
      if (on) lens.g.visible = true; else lensOff();
    }
    function comeWaterFrame(lv, puAt) {                              // every frame of COME BACK (comeClimb, v24.7)
      if (!lens.waterOn) return;
      const { d, h, w } = lensWH(), now = wallNow(), kin = smooth(cl01((now - lens.waterT0) / 0.6));
      lens.g.visible = true; lens.g.position.set(0, 0, -d);
      for (const m of [lens.wash, ...lens.locks, ...lens.drops, ...lens.trails]) m.visible = false;
      lensPut(lens.water, 0, 0, 2.2 * w, 2.2 * h, 0.94 * kin);
      lens.caus.material.map.offset.set((now * 0.021) % 1, (now * 0.013) % 1);
      lensPut(lens.caus, 0, 0, 2.2 * w, 2.2 * h, (0.16 + 0.22 * lv) * kin);
      const hy = -0.72 * h + 1.5 * h * lv;                            // his light, at the level the climb has reached
      lensPut(lens.lamp, 0, 0.95 * h, (0.9 + 1.4 * lv) * h, (0.9 + 1.4 * lv) * h, (0.5 + 0.5 * lv) * kin);
      lensPut(lens.him, 0, hy, 0.20 * h, 0.20 * h, 0.95 * kin);
      const held = Math.max(0, lv - 0.55) * 1.7;                      // beside him, holding on — and letting go as he rises
      const ky = hy - 0.12 * h - held * h, kx = 0.16 * w * (1 - 0.3 * Math.min(1, held));
      lensPut(lens.kid, kx, ky, 0.13 * h, 0.13 * h, 0.9 * kin * (1 - 0.5 * cl01(held)));
      const pu = puAt !== undefined ? puAt : 9;                         // a ring when the bells ring (since the pull, on the film's clock)
      lensPut(lens.ring, kx, ky, (0.15 + 0.9 * pu) * h, (0.15 + 0.9 * pu) * h, 0.7 * (1 - cl01(pu / 0.9)) * kin);
      lens.bubs.forEach((m, i) => {
        const sp = 0.10 + 0.05 * (i % 4), yy = ((now * sp + (i * 0.618) % 1) % 1) * 2.4 * h - 1.2 * h;
        lensPut(m, (((i * 0.37) % 1) - 0.5) * 1.6 * w + 0.02 * w * Math.sin(now * 2 + i), yy, 0.03 * h, 0.03 * h,
                0.6 * kin * (1 - cl01((yy + 0.2 * h) / h)));
      });
    }
    /* PEEK-A-BOO, PLAYED (v24.7, Chad: "For the peekaboo scene, also no need for a minigame for that one, just play out the
       whole peekabo scene") — the fingers part by themselves: a peek, held; they close (hiding); and part again wider
       with a giggle, until he scuttles. A function of the film's clock (a seek and a skip land on the same picture); its
       sounds are the film's cues */
    function shyGapAt(t) {
      const a = SFT.peek, s = smooth;
      return 0.6 * s(cl01((t - a) / 0.6)) * (1 - s(cl01((t - a - 1.25) / 0.3))) + s(cl01((t - a - 1.85) / 0.5));
    }
    /* COME BACK (§4.5, inside the little one's film): the water, the light above, his light and the little one's below;
       each pull the bells and a soft blue ring from below.
       (v24.7, Chad: "there is also no need for that minigame that drags the slider up" — it was S39's surface event, a
       gauge climbed by a drag against the pulls; it PLAYS now: comeClimb is his level as a function of the film's clock —
       up a little, held and taken down at each pull, then up to the light, the little one letting go as he rises. No
       conduct note is banked for it any more: it is not the player's act) */
    function comeBegin() { littleLive.lv = 0.18; littleLive.climbOn = true; look('SURFACE', 0.6); comeWaterOn(true); }
    function comeLevel(u) {
      const s = smooth, T = LFT;
      const up = (a, b, from, to) => from + (to - from) * s(cl01((u - a) / (b - a)));
      if (u < T.pull1) return up(0, T.pull1, 0.18, 0.38);
      if (u < T.pull1 + 0.5) return up(T.pull1, T.pull1 + 0.5, 0.38, 0.27);           // held, and taken down
      if (u < T.pull2) return up(T.pull1 + 0.5, T.pull2, 0.27, 0.56);
      if (u < T.pull2 + 0.5) return up(T.pull2, T.pull2 + 0.5, 0.56, 0.47);
      return up(T.pull2 + 0.5, T.climb, 0.47, 1.0);                                  // and up to the light
    }
    function comeClimb(u) {
      littleLive.lv = comeLevel(u);
      const pu = [LFT.pull1, LFT.pull2].reduce((m, p) => (u >= p ? u - p : m), 9);   // the ring, from the pull just rung
      comeWaterFrame(littleLive.lv, pu);
    }
    function surfaceStart() { littleLive.climbOn = false; comeWaterOn(false); look('NIGHT', 0.8); if (kit && kit.flash) kit.flash({ color: '#fff2d6', secs: 1.4 }); }   // a rush of white-gold light
    /* the surfacing (5.6 s since CP12, his gasp inside it): a rush of white-gold light that fades as colour returns; he
       falls back against the bed's frame */
    function surfaceFrame(u, api) {
      const k = smooth(cl01(u / 1.2));
      const P = lerp3([KNEEL.x, 0.75, KNEEL.z], [-0.42, 0.58, 0.55], k), L = [RISER.x, 0.9, 0.4];
      camAt(P[0], P[1] - 0.04 * Math.sin(Math.PI * cl01(u / 0.5)), P[2], L[0], L[1], L[2]);
      lensTo(KIDS[2].lens + (72 - KIDS[2].lens) * smooth(cl01(u / 1.6)));   // (the blue's narrow lens opens with the gasp, not on the cut to play)
      if (api && api.handPose) api.handPose(null, 0);
      if (api && api.handsRoot) api.handsRoot.visible = false;
    }
    /* THE CITY'S LIT WINDOWS GOING OUT ONE BY ONE (V12, the little one's hours): over the window's 'late' painting, one plane
       carrying exactly the windows the night has lit and 'late' has not — painted by the very loop that paints the view
       (makeWindowT: the same seed, so the same windows) — each with the moment it goes out written in its alpha; the
       material's alphaTest is that moment, so as cityOut runs from 1 to 0 they go dark one by one, and nothing is drawn
       on a canvas mid-film (an unlit material, and its alphaTest stays above 0: no new program at any point) */
    function buildCityOut() {
      if (!roomLive.view || roomLive.cityOv || roomLive.blocks) return;      // (real rooms across: each goes out by itself, cityOut)
      const v = roomLive.view;
      const o = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), B({ map: tex(makeWindowLitT(THREE, cnv)), toneMapped: false, fog: false, alphaTest: 0.2 }));
      o.position.copy(v.position); o.position.x -= 0.03; o.rotation.copy(v.rotation); o.visible = false; worldR.add(o);
      roomLive.cityOv = o;
    }
    function cityOut(k) {                                       // k 1 → 0: the night's windows → 'late'; k < 0 hides it
      if (roomLive.blocks) { const S = WIN_STATES[roomLive.viewState] || WIN_STATES.late; roomLive.blocks.lit.value = k < 0 ? S.lit : WIN_STATES.late.lit + (WIN_STATES.night.lit - WIN_STATES.late.lit) * cl01(k); return; }
      const o = roomLive.cityOv; if (!o) return;
      if (k < 0) { o.visible = false; return; }
      o.visible = true; o.material.alphaTest = 0.2 + 0.8 * (1 - cl01(k)) + 0.001;
    }
    /* a burnt-out stick's grey stub, and its lit colour back */
    const mStub = M({ color: 0x8a8580, roughness: 0.95 }), mStickLit = M({ color: 0x9a2418, roughness: 0.8 });

