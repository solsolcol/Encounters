    /* ======================================================== PLAY I · THE OFFERINGS (CP6, §4.2)
       22:50, his room. Their water, then their drinks — each bottle opened in his own hands (the cap twisted off, the
       straw slid in, its neck bent to the child) and carried to its child; then the incense lit at the desk and given,
       one stick each; then the mat, the music box wound, añjali, and the night's dedication. Every step is the engine's
       `craft` (S37) on a held prop — gentle: no grade, no price, no failure — and every order a press. What a Continue
       must not lose is a RECEIPT in the phase string (v7.3) — `care:water,d.red,d.shy,d.little,lit,i.red,i.shy,i.little,
       care`; a Continue inside a drink begins that drink again, its bottle back in the bag. */
    const TOUCHY = !!((window.matchMedia && matchMedia('(pointer: coarse)').matches) || 'ontouchstart' in window);   // (the engine's HAS_TOUCH: which words a brief gives)
    /* (CP13, the save lens: 'foam' is a receipt too — a cap twisted too fast was remembered only in memory, so a Continue
       paid the care award it had spoilt; it stands after 'care', outside the first eight a later phase restores) */
    const CARE_ORDER = ['water', 'd.red', 'd.shy', 'd.little', 'lit', 'i.red', 'i.shy', 'i.little', 'care', 'foam'];
    const careDone = new Set();
    let careBusy = false;
    const drinksN = () => KIDS.filter(K => careDone.has('d.' + K.key)).length;
    const sticksN = () => KIDS.filter(K => careDone.has('i.' + K.key)).length;
    const careTag = () => CARE_ORDER.filter(r => careDone.has(r)).join(',');
    function careSave() { if (kit) kit.setPhase(careDone.size ? 'care:' + careTag() : 'care'); }
    function careStep() {                      // the order still open
      if (!careDone.has('water')) return 'water';
      if (drinksN() < 3) return careLive.carry >= 0 ? 'carry' : 'drink';
      if (!careDone.has('lit')) return 'light';
      if (sticksN() < 3) return 'stick';
      return 'sit';
    }
    function careObjective() {
      if (careBusy) return null;
      const s = careStep();
      if (s === 'water') return W.objWater;
      if (s === 'drink') return W.objDrinks;
      if (s === 'carry') return W.objGiveDrinks;
      if (s === 'light') return W.objIncense;
      if (s === 'stick') return W.objSticks;
      return W.objSit;
    }
    const careOk = () => phase === 'care' && !careBusy && quiet();
    const nextKid = () => KIDS.findIndex(K => !careDone.has('d.' + K.key));
    const nextStick = () => KIDS.findIndex(K => !careDone.has('i.' + K.key));      // (v29.1: the one press for the sticks is at the first still owed)
    /* the viewmodel's lens (its own: 52°, at the origin of the hands' scene, looking down −z) — what a held thing's point
       on the screen is, for the craft's `at` (S37: a thing in his hand is projected by the chapter) */
    const VM_T = Math.tan(26 * Math.PI / 180), _vp = new THREE.Vector3();
    /* a thing in the WORLD, where it falls on the screen (shares of the frame, the craft's `at`): the bottle on the desk */
    function worldAt(obj, ox = 0, oy = 0, oz = 0) {
      if (!obj || !obj.parent) return null;
      obj.updateWorldMatrix(true, false);
      const p = obj.localToWorld(_vp.set(ox, oy, oz)).project(camera);
      if (p.z > 1) return null;
      return { sx: 0.5 + 0.5 * p.x, sy: 0.5 - 0.5 * p.y };
    }
    function vmAt(obj, ox = 0, oy = 0, oz = 0) {
      if (!obj || !obj.parent) return null;
      obj.updateWorldMatrix(true, false);
      const p = obj.localToWorld(_vp.set(ox, oy, oz));
      if (p.z > -0.01) return null;
      return { sx: 0.5 + 0.5 * (p.x / -p.z) / (VM_T * camera.aspect), sy: 0.5 - 0.5 * (p.y / -p.z) / VM_T };
    }
    /* the hands' pose that holds a thing, with where that thing stands across the frame on every screen (S40's `sx`: the
       palm named at that share of the half-width at its depth — by photograph, on a phone a held thing stood half off
       the right edge): the lighter's flame in the middle. (The bottle is not held while it is opened: Chad, v23.0 CP7 —
       "if you know its impossible for you to get the fingers right, then dont do that animation, just have the bottle
       animate itself": it stands on the desk and opens under the player's finger) */
    const HOLD_SX = {};                                       // (the lighter is not held either: it lights itself on the desk — the same call)
    function handsTo(name, k, o = {}) {
      if (!kit || !kit.handPose) return;
      const X = name && HOLD_SX[name];
      kit.handPose(name, k, X ? Object.assign({}, o, X) : o);
    }
    const _pl = new THREE.Vector3(), _pr = new THREE.Vector3(), _ax = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
    const _q = new THREE.Quaternion(), _m4 = new THREE.Matrix4(), _m4b = new THREE.Matrix4(), _sc = new THREE.Vector3(1, 1, 1);
    /* a thing held in a hand, stood with its +y along `dir` and its origin at `at` (both in the hands' scene), written in
       its hand's own frame */
    function standAt(obj, at, dir) {
      const L = obj.parent; if (!L) return;
      L.updateWorldMatrix(true, false);
      _q.setFromUnitVectors(_up, dir);
      _m4.compose(at, _q, _sc);
      _m4b.copy(L.matrixWorld).invert().multiply(_m4);
      _m4b.decompose(obj.position, obj.quaternion, obj.scale);
    }
    /* CARRIED: a thing in his right hand as he walks — stood upright through the palm, its lower part in the fist and a
       little toward the lens (by photograph: held by a fixed turn in the arm's frame, the bottle hung below the frame's
       edge and only the straw's tip was seen) */
    const _cu = new THREE.Vector3(0, 1, 0.12).normalize();
    function carryFrame(obj, below) {
      if (!kit || !kit.handPalm || !kit.handPalm('right', _pr)) return;
      standAt(obj, _pr.clone().addScaledVector(_cu, -below), _cu);
    }
    /* the yaw from where he stands to a place on the altar */
    function altarYaw(x, z, from) { const p = from || yaw.position; return Math.atan2(-(x - p.x), -(z - p.z)); }
    /* AT THE DESK: he sits on his chair, the eye down to 1.18 m over the desk (kit.pose — as the mat's sitting is), rooted */
    const CHAIR = { x: -0.32, z: -1.02 };
    /* where standing up from it puts him (CP13, the geometry lens): the chair's own column (padded, floor to 1.40) holds
       the spot he sat on, and collide() refuses every step that lands inside a blocker — so, stood up there and let go,
       he could turn but never walk, and the next order (the altar, 2 m off) was out of reach. He steps back and to his
       right as he rises, onto open floor clear of the chair, the desk and the shelf (walktest floods from it: arrivals) */
    const STAND_UP = { x: 0.22, z: -0.62 };
    function sitAtDesk(resumed) {
      careLive.seat = true;
      if (!resumed) sfxAt('k5chair', 0.4);                  // (v24.3: the gas lift's sigh and the seat)
      yaw.position.x = CHAIR.x; yaw.position.z = CHAIR.z;
      if (kit) { kit.root(true); kit.pose('lying', { y: 1.18, yaw: 0, span: 1.1, pitchLo: -1.1, pitchHi: 0.4, secs: resumed ? 0.05 : 0.8 }); }
      yaw.rotation.y = 0; pitch.rotation.x = -0.62;          // square to the desk (by photograph: a press kept the look it was made
                                                              // with, and the lamp's shade filled the top of a phone's frame)
    }
    function standUp() {
      careLive.seat = false;
      sfxAt('k5chairup', 0.54);                              // (v24.3: the chair rolled back as he stands)
      if (!kit) return;
      kit.pose('standing', { secs: 0.6 });
      careLive.glide = { fx: yaw.position.x, fz: yaw.position.z, tx: STAND_UP.x, tz: STAND_UP.z, t0: wallNow(), secs: 0.6, unroot: true };
    }
    /* ORDER 1a · THEIR WATER: a hold at the jug — his hand on it, the jug tips, the three cups fill one after another */
    function pourWater() {
      if (careStep() !== 'water' || !careOk() || !kit || !kit.event) return false;
      careBusy = true; kit.objective(null);
      const J = roomLive.jug;
      kit.event({ kind: 'craft', label: W.hotJug, steps: [{ g: 'hold', secs: 1.2, word: W.craftWater }],
        at: () => (J ? { x: J.position.x, y: J.position.y + 0.08, z: J.position.z } : null),
        onProgress: (s, k) => { careLive.pour = k; pourSound(); },
      }).then((r) => {
        /* (CP13, the save lens: an event aborted by a Retry or a faint resolves AFTER the reset, and its handler went on
           to mark the act done in the fresh run — every handler here stops on an abort) */
        if (!alive || (r && r.aborted)) return;
        careLive.pour = 1; careDone.add('water');
        pourStop(0.35);
        queueGap(0.4); queueLine('z5water');
        /* (CP13, the save lens: every PLAY I receipt is WRITTEN after its line — written before, a Continue in the
           line's seconds restored the act done and the line never said.
           v24.7: and his look turns to the desk behind him, where the drinks' bag waits, before the order comes — every
           drink after the first already did; the first left him facing the altar with the order's thing out of sight) */
        queueFn(() => { careSave(); lookToDesk(1.1); after(1.15, () => { careBusy = false; objectiveFor('care'); }); });
        void r;
      });
      return true;
    }
    /* (CP13, the sound lens: the pour played its fourteen-second take AFTER the cups were full. It plays while the jug
       pours now — started on the hold's first progress, heard only while the hold is moving the water (a hand let go
       holds the jug still and the water stops), brought down when the third cup is full) */
    const POUR_VOL = 0.6;                                     // (v24.3: 0.4 sat 26 dB under the music)
    function pourSound() {
      careLive.pourAt = wallNow();
      if (!careLive.pourS) {
        const P = careLive.pourS = sfxAt('k5pour', POUR_VOL, ALTAR.x0, (ALTAR.z0 + ALTAR.z1) / 2);
        if (P) P.addEventListener('ended', () => { if (careLive.pourS === P) careLive.pourS = null; });
      }
    }
    function pourStop(secs) { const P = careLive.pourS; careLive.pourS = null; sfxDown(P, secs); }
    function pourGain() {
      const P = careLive.pourS, g = P && P.__g && P.__g.gain; if (!g) return;
      const want = wallNow() - (careLive.pourAt || 0) < 0.15 ? POUR_VOL : 0.0001;
      try { g.setTargetAtTime(want, P.context.currentTime, 0.05); } catch { /* over */ }
    }
    function waterFrame() {
      pourGain();
      const k = careLive.pour;
      /* (v24.3: each cup's own pour as it begins to fill, rising as it fills — over the jug's long pour) */
      if (careBusy && careStep() === 'water') {
        const n = [0, 1, 2].filter(i => k * 3 - i > 0.02).length;
        while (careLive.cupN < n) { sfxAt('k5cup', 0.71, ALTAR.x0, ALTAR_Z[careLive.cupN]); careLive.cupN++; }
      }
      roomLive.cups.forEach((C, i) => {
        const f = cl01(k * 3 - i);
        C.water.visible = f > 0.02;
        C.water.position.y = ALTAR.top + 0.01 + 0.037 * f;
      });
      if (roomLive.jug) roomLive.jug.rotation.x = careBusy && careStep() === 'water' ? -0.9 * Math.sin(Math.PI * cl01(k)) : 0;
    }
    /* ORDER 1b · THEIR DRINKS, one at a time: at the desk, the bottle out of the bag into his hands, then the craft — the
       cap twisted off (a ratchet click every 30°, the seal at 270°, the cap lifting off at the end, and set aside on the
       desk), the straw slid in out of its sleeve (bubbles rising), its neck bent; then he stands with it in his right hand
       and the order names the child it is for */
    function atDeskDrink() {
      if (careStep() !== 'drink' || !careOk() || !kit || !kit.event) return false;
      const i = nextKid(); if (i < 0) return false;
      /* (v24.2, L6-1: the drink is GIVEN at its place, which is where its OBJECTIVE COMPLETE lands — the bag's press posted
         one more, before any drink was made) */
      careBusy = true; kit.objective(null, { complete: false }); deskMark();
      sitAtDesk(false);
      if (!careLive.bagSaid) { careLive.bagSaid = true; queueGap(0.6); queueLine('z5bag'); }
      queueGap(0.3);
      queueFn(() => drinkCraft(i));
      return true;
    }
    function drinkCraft(i) {
      const K = KIDS[i], H = careLive.held;
      heldReset();                                         // a fresh bottle: cap on, straw in its sleeve over it
      sfxAt('k5bottleout', 0.85, CHAIR.x, CHAIR.z - 0.4);
      deskBottle(true);                                    // out of the bag, stood on the desk before him
      /* (a narrow screen aims 5 cm higher, so the bottle stands lower in it — CP13, the play's vision review: on a phone the
         craft's panel stands under the stat bars, to 39 % of the height, and lay over the straw as it slid in and bent) */
      viewTo(Math.atan2(-(WORK.x - CHAIR.x), -(WORK.z - CHAIR.z)), Math.atan2(DESK.top + (camera.aspect < 1 ? 0.17 : 0.12) - DESK_EYE, Math.hypot(WORK.x - CHAIR.x, WORK.z - CHAIR.z)), 0.6);
      const first = !careLive.briefed; careLive.briefed = true;
      let clicks = 0, sealed = false, stiffSaid = false;
      kit.event({ kind: 'craft', label: W.briefCapTitle, brief: first ? (TOUCHY ? W.briefCap : W.briefCapKey) : undefined, demo: 'twist',
        steps: [{ g: 'twist', turns: K.capTurns, word: W.craftCap },
                { g: 'slide', dir: 'down', len: 0.2, word: W.craftStraw },
                { g: 'slide', dir: 'side', len: 0.08, word: W.craftBend }],
        at: () => (careLive.capOff ? worldAt(H.g, 0, BOTTLE_CAP_Y, 0) : worldAt(H.cap, 0, 0.006, 0)),
        onProgress: (s, k) => {
          if (s === 0) {
            const deg = k * K.capTurns * 360;
            careLive.capA = deg * Math.PI / 180;
            while (clicks < Math.floor(deg / 30)) { clicks++; sfxAt(K.capTurns > 1.6 ? 'k5stiff' : 'k5ratchet', 0.32, CHAIR.x, CHAIR.z - 0.4); }
            if (!sealed && deg >= 270) { sealed = true; sfxAt('k5seal', 0.5, CHAIR.x, CHAIR.z - 0.4); sfxAt('k5hiss', 0.35, CHAIR.x, CHAIR.z - 0.4); }
            if (K.capTurns > 1.6 && !stiffSaid && deg >= 200) { stiffSaid = true; queueLine('z5stiff'); }   // the little one's stiff cap: "Come on... open..." (§4.2)
          } else if (s === 1) careLive.slide = k;
          else careLive.bend = k;
        },
        onStep: (s) => {
          if (s === 0) {                                   // the cap off, and set down on the desk
            sfxAt('k5capoff', 0.45, CHAIR.x, CHAIR.z - 0.4); careLive.capOff = true; capAside(i);
            sfxAt('k5tear', 0.35, CHAIR.x, CHAIR.z - 0.4); careLive.sleeveOff = true; sleeveAside(i);
          } else if (s === 1) {
            sfxAt('k5slide', 0.4, CHAIR.x, CHAIR.z - 0.4); after(0.3, () => sfxAt('k5bubbles', 0.3, CHAIR.x, CHAIR.z - 0.4));
            if (K.key === 'shy') after(1.1, () => sfxAt('k5plip', 0.22, CHAIR.x, CHAIR.z - 0.4));   // one bubble back up: almost a giggle (§4.2)
          } else sfxAt('k5bend', 0.35, CHAIR.x, CHAIR.z - 0.4);
        },
        onFoam: () => { careLive.foamed = true; careLive.foamT = 1; careDone.add('foam'); sfxAt('k5foam', 0.4, CHAIR.x, CHAIR.z - 0.4); },
      }).then((r) => {
        if (!alive || (r && r.aborted)) return;
        careLive.slide = 1; careLive.bend = 1;
        drinkDone(i);                                      // (v29.1, R112: the next one opens by itself; after the last he takes all three)
      });
    }
    /* (v29.1, R112: Chad, 3 Dec 2026, "Streamline it so that each action is only clicked or done once, and each action once
       done will show the player doing it for all three kumans anyway. So one click = 3 kumans all done, but still show the
       player doing it one by one for all 3.") THE OTHER TWO OPEN BY THEMSELVES. He twists the first cap (the craft above);
       each drink made is stood aside on the desk, opened, and the next comes out of the bag and opens before him on its
       own, as the first did under his finger: its cap turned off on the ratchet (the little one's stiff, and "Come on...
       open..."), the sleeve torn, the straw slid in and bent. Then he stands with the three together and the order is to
       give them their drinks: one press, and he gives each its own, one after another (placeDrinks). Each drink's receipt
       is still its own (`d.red`, ...), written as it is given, so a Continue between two lands with the rest to make. */
    const MADE_AT = [[-0.27, -1.262], [-0.205, -1.262]];         // where a made drink waits on the desk (right of WORK, short of the caps)
    function drinkDone(i) {
      careLive.madeList.push(i);
      const left = KIDS.map((K, j) => j).filter(j => !careDone.has('d.' + KIDS[j].key) && !careLive.madeList.includes(j));
      if (!left.length) { carryDrinks(); return; }
      madeAside(i);                                              // this one aside, opened
      after(0.35, () => autoOpen(left[0]));
    }
    function madeAside(i) {
      const B = careLive.madeB[i], at = MADE_AT[Math.min(careLive.madeList.length - 1, MADE_AT.length - 1)];
      deskBottle(false);
      if (B) { B.g.position.set(at[0], DESK.top + 0.018, at[1]); B.g.visible = true; }
      sfxAt('k5set', 0.35, CHAIR.x, CHAIR.z - 0.4);
    }
    function autoOpen(i) {
      if (!alive || phase !== 'care') return;
      const K = KIDS[i];
      heldReset();                                              // a fresh bottle: cap on, straw in its sleeve over it
      sfxAt('k5bottleout', 0.85, CHAIR.x, CHAIR.z - 0.4);
      deskBottle(true);                                         // out of the bag, stood on the desk before him
      careLive.auto = { i, t0: dayClock.t, tw: K.capTurns > 1.6 ? 2.4 : 1.4, clicks: 0, sealed: false, off: false, slid: false, bent: false, done: false };
      if (K.capTurns > 1.6) queueLine('z5stiff');               // the little one's stiff cap: "Come on... open..." (§4.2), as his own twist of it said
    }
    /* the opening that plays, on the chapter's clock (a Retry drops it: careReset), the craft's own sounds at the craft's
       own moments: a ratchet click every 30°, the seal at 270°, the cap off and the sleeve torn, the straw, its bend */
    function autoFrame() {
      const A = careLive.auto; if (!A) return;
      const K = KIDS[A.i], u = dayClock.t - A.t0, T0 = 0.45, T1 = T0 + A.tw;
      if (!A.off) {
        const deg = smooth(cl01((u - T0) / A.tw)) * K.capTurns * 360;
        careLive.capA = deg * Math.PI / 180;
        while (A.clicks < Math.floor(deg / 30)) { A.clicks++; sfxAt(K.capTurns > 1.6 ? 'k5stiff' : 'k5ratchet', 0.32, CHAIR.x, CHAIR.z - 0.4); }
        if (!A.sealed && deg >= 270) { A.sealed = true; sfxAt('k5seal', 0.5, CHAIR.x, CHAIR.z - 0.4); sfxAt('k5hiss', 0.35, CHAIR.x, CHAIR.z - 0.4); }
        if (u >= T1) {
          A.off = true; sfxAt('k5capoff', 0.45, CHAIR.x, CHAIR.z - 0.4); careLive.capOff = true; capAside(A.i);
          sfxAt('k5tear', 0.35, CHAIR.x, CHAIR.z - 0.4); careLive.sleeveOff = true; sleeveAside(A.i);
        }
        return;
      }
      const S0 = T1 + 0.3, S1 = S0 + 0.6, B0 = S1 + 0.15, B1 = B0 + 0.35;
      careLive.slide = cl01((u - S0) / (S1 - S0)); careLive.bend = cl01((u - B0) / (B1 - B0));
      if (!A.slid && u >= S0) {
        A.slid = true; sfxAt('k5slide', 0.4, CHAIR.x, CHAIR.z - 0.4); after(0.3, () => sfxAt('k5bubbles', 0.3, CHAIR.x, CHAIR.z - 0.4));
        if (K.key === 'shy') after(1.1, () => sfxAt('k5plip', 0.22, CHAIR.x, CHAIR.z - 0.4));   // one bubble back up: almost a giggle (§4.2)
      }
      if (!A.bent && u >= B0) { A.bent = true; sfxAt('k5bend', 0.35, CHAIR.x, CHAIR.z - 0.4); }
      if (!A.done && u >= B1 + 0.25) { A.done = true; careLive.auto = null; careLive.slide = 1; careLive.bend = 1; drinkDone(A.i); }
    }
    /* the three made: off the desk into his hands together (the hands out of sight, CP13), and he stands; his look goes to
       the first of them, and the order is to give them their drinks */
    function carryDrinks() {
      const C = careLive.carry3, list = careLive.madeList.slice();
      deskBottle(false);
      for (const B of careLive.madeB) B.g.visible = false;
      C.list.forEach((b, j) => { b.g.visible = list.includes(j); });
      kit.hold(C.g, { pos: HELD_R.pos, rot: HELD_R.rot, bare: true });
      const first = Math.min(...list);
      careLive.carry = first;
      standUp();
      viewTo(altarYaw(ROW.back, ALTAR_Z[first], STAND_UP), -0.42, 0.9);   // (his look to the first of them, as it went to the one a drink was for)
      after(0.95, () => { careBusy = false; objectiveFor('care'); placeRing(first, true); });   // (once the look has arrived: the turn writes it till then)
    }
    /* TO HIM: the place before the child glows on the runner; a press there crouches him (the eye dips to 1.0), his hand
       sets the bottle down with its straw's bend turned to the child's mouth, he says his line, and the child's eyes catch
       the lamp for a moment — a glint, the first hint, nothing more (§4.2) */
    const HELD_R = { pos: [0.02, -0.17, -0.15], rot: [0.15, 0, 0] };   // (by photograph, CP6)
    function placeRing(i, on) { for (let j = 0; j < 3; j++) if (careLive.rings[j]) careLive.rings[j].visible = on && j === i; }
    /* (v29.1, R112) ONE PRESS GIVES ALL THREE: at the first of them, and he gives each its own drink in turn, as each was
       given by its own press before — he crouches before that child (the glide along the altar), sets it down with its
       straw's bend to the child's mouth, says his line, the glint; then on to the next, still crouched. Each drink's
       receipt is written after its own line (CP13), the care award after the third, as before */
    function placeDrinks(i0) {
      if (careStep() !== 'carry' || careLive.carry !== i0 || !careOk() || !kit) return false;
      careBusy = true; kit.objective(null); placeRing(-1, false);
      const order = careLive.madeList.filter(j => !careDone.has('d.' + KIDS[j].key)).sort((a, b) => a - b);
      const one = (n) => {
        if (!alive) return;
        const i = order[n], K = KIDS[i], last = n === order.length - 1;
        kneelBefore(i, ROW.back, ALTAR_Z[i] + 0.06);
        if (kit.handPose) kit.handPose('place', 1, { secs: 0.5 });
        after(0.65, () => {
          const C = careLive.carry3; if (C && C.list[i]) C.list[i].g.visible = false;   // that one out of his hands
          if (last) { kit.hold(null); careLive.carry = -1; careLive.madeList = []; }
          if (kit.handPose) kit.handPose(null, 0, { secs: 0.5 });
          careLive.placed[i] = true; bottleShow(i, true);
          sfxAt('k5set', 0.8, ROW.back, ALTAR_Z[i]);
          /* (v24.3: one khim note as each drink is given — C, E, G across the three) */
          if (worldSfx && !(soundOff && soundOff())) worldSfx('k5given', 0.41, [1, 1.26, 1.5][i], 0);
          careDone.add('d.' + K.key);
        });
        queueGap(0.9);
        /* his line to that child (each name written out, so chaptertest checks all three), and the glint halfway through it */
        const glintAt = (name) => () => after(Math.max(0.6, (SECS[name] || 2.4) * 0.5), () => glint(i));
        if (i === 0) queueLine('z5red', glintAt('z5red'));
        else if (i === 1) queueLine('z5shy', glintAt('z5shy'));
        else queueLine('z5little', glintAt('z5little'));
        queueGap(0.3);
        queueFn(() => {
          if (!alive) return;
          if (!last) { careSave(); one(n + 1); return; }   // (that drink's receipt after its line; on to the next, still crouched)
          kit.pose('standing', { secs: 0.6 }); kit.root(false);
          if (drinksN() === 3 && !careLive.foamed && !careDone.has('foam') && !careDone.has('care')) {      // their drinks, prepared with care (the receipt is the note, v7.3)
            careDone.add('care'); if (kit.conduct) kit.conduct({ a: 3, note: W.noteCare });
          }
          careSave();                                   // (the drink's receipt and the award's, together, after his line — CP13)
          /* and his look goes back to the desk, where the incense waits — by photograph: standing up 0.4 m from the altar,
             the little one's head filled a phone's frame and the next order was behind him */
          lookToDesk(1.1);
          after(1.15, () => { careBusy = false; objectiveFor('care'); });
        });
      };
      one(0);
      return true;
    }
    function glint(i, quiet) { const G = careLive.glints[i]; if (G) { G.t = 0.0001; G.sp.visible = true; if (!quiet) sfxAt('k5glint', 0.22, RISER.x, ALTAR_Z[i]); } }   // (v24.3, L3-6: it was silent)
    /* he steps up to the altar before that child and crouches there, his look on the place — a short glide on wall time,
       rooted while he does it (by photograph: he crouched wherever the press found him, and from the room's middle the
       drink went down out of his reach and out of the frame) */
    const KNEEL_X = ALTAR.x0 - 0.40;
    function kneelBefore(i, x, z) {
      const tx = KNEEL_X, tz = ALTAR_Z[i] + 0.03;
      sfxAt('k5kneel', 0.18);                                // (v24.3: his knees and a sleeve onto the tiles)
      careLive.glide = { fx: yaw.position.x, fz: yaw.position.z, tx, tz, t0: wallNow(), secs: 0.55 };
      kit.root(true);
      kit.pose('lying', { y: 1.0, yaw: -Math.PI / 2, span: 1.2, pitchLo: -1.0, pitchHi: 0.5, secs: 0.5 });
      viewTo(Math.atan2(-(x - tx), -(z - tz)), Math.atan2(ALTAR.top + 0.1 - 1.0, Math.hypot(x - tx, z - tz)), 0.6);
    }
    function glideFrame() {
      const G = careLive.glide; if (!G) return;
      const k = smooth(cl01((wallNow() - G.t0) / G.secs));
      yaw.position.x = G.fx + (G.tx - G.fx) * k; yaw.position.z = G.fz + (G.tz - G.fz) * k;
      if (k >= 1) { careLive.glide = null; if (G.unroot && kit) kit.root(false); }   // (standUp's: rooted until he is off the chair's spot)
    }
    /* ORDER 2 · THEIR INCENSE, at the desk again: the lighter in his left hand — the first strike only sparks, the second
       lights it, a warm glow on his hands — the three sticks' tips held in the flame till they catch, and waved out: three
       embers, three threads of smoke */
    function atDeskIncense() {
      if (careStep() !== 'light' || !careOk() || !kit) return false;
      careBusy = true; kit.objective(null); deskMark();
      sitAtDesk(false);
      const Lg = careLive.lighter, St = careLive.sticks;
      careLive.catchK = 0; deskIncense('stage');
      /* his look onto the packet's mouth and the lighter, at the flame's height (the bottle's own move) */
      { const tx = PKT_O.x + 0.07, ty = DESK.top + 0.09, tz = PKT_O.z;
        viewTo(Math.atan2(-(tx - CHAIR.x), -(tz - CHAIR.z)), Math.atan2(ty - DESK_EYE, Math.hypot(tx - CHAIR.x, tz - CHAIR.z)), 0.6); }
      /* (v24.7, Chad: "For the light the incense objective, no need to have that minigame of lighting the sticks, just
         immediately make the incense sticks lit after clicking on the objective.") — the lighting PLAYS by itself, the
         minigame's three steps in two seconds: the lighter struck and lit, the three tips leaned into its flame and
         catching one after another, the flames waved out to three embers (incLightFrame, on the chapter's clock — a Retry
         drops the rest with `todo`, and careReset brings the flame's loop down) */
      careLive.incLight = { t0: dayClock.t };
      after(0.05, () => sfxAt('k5spark', 0.4, CHAIR.x, CHAIR.z - 0.4));   // (the first strike only sparks, as the minigame's first tap did)
      after(0.3, () => { sfxAt('k5flick', 0.45, CHAIR.x, CHAIR.z - 0.4); Lg.flame.visible = true;
                         careLive.flameS = loopAt('k5flameloop', 0.21, CHAIR.x, CHAIR.z - 0.4); });   // (v24.3: the flame; v24.5, R1-4: as long as it burns)
      after(1.05, () => sfxAt('k5catch', 0.85, CHAIR.x, CHAIR.z - 0.4));
      after(1.95, () => { sfxAt('k5wave', 0.4, CHAIR.x, CHAIR.z - 0.4); sfxDown(careLive.flameS, 0.15); careLive.flameS = null;
                          Lg.flame.visible = false; St.tips.forEach(T => { T.fl.visible = false; T.em.visible = true; }); });
      after(2.35, () => {
        careLive.incLight = null;
        careLive.catchK = 0; deskIncense('left');                    // (the packet and the lighter stay where they were used)
        kit.hold(St.g, { pos: STICKS_R.pos, rot: STICKS_R.rot, bare: true });   // (the sticks to his hand, to carry to them — the hand out of sight)
        careDone.add('lit');
        queueGap(0.3); queueLine('z5incense');
        /* (v29.1, R124: the code review) his look to the bowl a press answers: since R112 that is only the first stick still
           owed (one press gives all three), and the middle one's bowl, where the look went while any bowl took a press, lay
           0.26 rad from the first's, outside its 0.16 cone, so E and a click did nothing until he turned (v7.5: a mark the
           chapter turns him to is inside its aim). The look is the one the sticks' own turn to the next bowl used before
           R112 (onto a point 0.1 m over the altar's top at that bowl: by photograph, CP13) */
        queueFn(() => { careSave(); standUp();
          const n = Math.max(0, nextStick()), bx = ROW.mid - STAND_UP.x, bz = ALTAR_Z[n] - STAND_UP.z;
          viewTo(altarYaw(ROW.mid, ALTAR_Z[n], STAND_UP), Math.max(-1.0, Math.atan2(ALTAR.top + 0.1 - 1.62, Math.hypot(bx, bz) || 0.3)), 0.9);
          after(0.95, () => { careBusy = false; objectiveFor('care'); }); });
      });
      return true;
    }
    /* the lighting's frame (v24.7): the tips leaning into the flame from 0.45 s, held in it, back out as it is waved out; each
       tip's ember and flame catching in its turn, as the minigame's hold showed them */
    function incLightFrame() {
      const L = careLive.incLight, St = careLive.sticks; if (!L || !St) return;
      const u = dayClock.t - L.t0, k = smooth(cl01((u - 0.45) / 0.55)) * (1 - smooth(cl01((u - 1.95) / 0.35)));
      careLive.catchK = k;
      if (u < 1.95) St.tips.forEach((T, j) => { T.em.visible = k > 0.35 + j * 0.15; T.fl.visible = k > 0.55 + j * 0.12; });
    }
    /* THE INCENSE LIGHTS ITSELF (Chad, on the bottle: "if you know its impossible for you to get the fingers right, then
       dont do that animation, just have the bottle animate itself" — and the two hands holding the lighter and the sticks
       were the same broken fingers, by photograph): for this order the packet lies on the desk before him, its mouth
       toward the lighter standing beside it, the three sticks out of the mouth. A tap strikes the lighter, the hold leans
       the sticks' tips down into its flame, the flick puts the flames out — the player's finger moves them, as it turns
       the cap. 'stage' sets all three out; 'left' leaves the packet and the lighter where they were used (the sticks are
       his to carry); off puts the packet home and takes the lighter and the sticks off the desk */
    const PKT_O = { x: -0.30, z: -1.265 };                       // the packet's mouth: where the sticks lean from
    const STICK_OUT = 0.161, STICK_UP = 1.08;                    // the sticks' length out of the mouth; their lean at rest (rad above level)
    function deskIncense(mode) {
      const Lg = careLive.lighter, St = careLive.sticks, Pk = careLive.packet; if (!Lg || !St || !Pk) return;
      careLive.incDesk = mode === 'stage';
      if (mode) {
        Pk.position.set(PKT_O.x - 0.22, DESK.top + 0.036, PKT_O.z); Pk.rotation.set(0, 0, -Math.PI / 2 + 0.02);   // (v24.2, L5-10: on the wood, not in it)
        if (Lg.g.parent !== worldR) worldR.add(Lg.g);
        const lx = PKT_O.x + 0.142;
        Lg.g.position.set(lx, DESK.top + 0.018, PKT_O.z); Lg.g.rotation.set(0, Math.atan2(CHAIR.x - lx, CHAIR.z - PKT_O.z), 0); Lg.g.scale.setScalar(1);   // (stood on the surface, CP8: at DESK.top its foot was in the slab)
        /* (v24.10, Chad: "option d cutscene, when he light the incense, the incense is missing" — giveStick hides each stick in
           the bundle as it is given, and 'stage' never set them out again, so after a PLAYED run ending D struck the lighter
           over three hidden sticks; every probe had opened the decision by a phase jump, which gives nothing) */
        if (mode === 'stage') { if (St.g.parent !== worldR) { if (St.g.parent) St.g.parent.remove(St.g); worldR.add(St.g); } St.g.children.forEach(c => { c.visible = true; }); St.g.scale.setScalar(1); incenseFrame(); }
      } else {
        Pk.position.set(DESK_AT.packet[0], DESK.top + 0.018, DESK_AT.packet[1]); Pk.rotation.set(0, 0.5, Math.PI / 2 - 0.02);
        if (Lg.g.parent === worldR) worldR.remove(Lg.g);
        if (St.g.parent === worldR) worldR.remove(St.g);
      }
    }
    const _io = new THREE.Vector3(), _ifl = new THREE.Vector3(), _idF = new THREE.Vector3(), _id0 = new THREE.Vector3(), _idd = new THREE.Vector3();
    const _iq = new THREE.Quaternion(), _iy = new THREE.Vector3(0, 1, 0);
    function incenseFrame() {                                    // every frame of the order: the sticks leaning by catchK
      const Lg = careLive.lighter, St = careLive.sticks; if (!Lg || !St || St.g.parent !== worldR) return;
      _io.set(PKT_O.x, DESK.top + 0.02, PKT_O.z);
      Lg.g.updateWorldMatrix(true, true); Lg.flame.getWorldPosition(_ifl); _ifl.y -= 0.006;     // (into the flame's foot)
      _idF.subVectors(_ifl, _io); const reach = _idF.length(); _idF.multiplyScalar(1 / reach);
      const hz = Math.hypot(_idF.x, _idF.z) || 1;
      _id0.set(Math.cos(STICK_UP) * _idF.x / hz, Math.sin(STICK_UP), Math.cos(STICK_UP) * _idF.z / hz);
      const k = smooth(cl01(careLive.catchK));
      _idd.copy(_id0).lerp(_idF, k).normalize();
      _iq.setFromUnitVectors(_iy, _idd); St.g.quaternion.copy(_iq);
      const out = STICK_OUT + (reach - STICK_OUT) * k;          // (and slid out, so at full lean the tips sit in the flame)
      St.g.position.copy(_io).addScaledVector(_idd, out - 0.221);  // (makeSticks: the tips at 0.221 from the base)
    }
    const LIGHTER_L = { pos: [-0.012, -0.03, -0.15], rot: [0, 0, 0] };   // (by photograph, CP6)
    const STICKS_R = { pos: [0.012, -0.06, -0.15], rot: [-0.3, 0, 0] };  // (by photograph, CP6)
    /* ORDER 3 · ONE STICK EACH: a press at the sand bowls, and he pushes one stick into each child's sand in turn; its smoke
       rises straight up. (v29.1, R112: ONE press for the three, at the first still owed — "one click = 3 kumans all done,
       but still show the player doing it one by one for all 3" — he crouches before each in turn, as each press did
       before, and stays down from one to the next; each stick's receipt the moment it is given, as before) */
    function giveSticks(i0) {
      if (careStep() !== 'stick' || i0 !== nextStick() || !careOk() || !kit) return false;
      careBusy = true; kit.objective(null);
      const order = KIDS.map((K, j) => j).filter(j => !careDone.has('i.' + KIDS[j].key));
      const one = (n) => {
        if (!alive) return;
        const i = order[n], K = KIDS[i];
        kneelBefore(i, ROW.mid, ALTAR_Z[i]);
        if (kit.handPose) kit.handPose('place', 1, { secs: 0.4 });
        after(0.65, () => {
          careDone.add('i.' + K.key); careSave(); stickShow(i, true);
          sfxAt('k5sand', 0.4, ROW.mid, ALTAR_Z[i]);
          const m = sticksN() - 1, St = careLive.sticks;                    // one fewer in his hand
          if (St.g.children[m]) St.g.children[m].visible = false;
          if (kit.handPose) kit.handPose(null, 0, { secs: 0.4 });
          if (sticksN() === 3) { kit.hold(null); setPhase('sit'); }
          after(0.6, () => {
            if (!alive) return;
            if (n < order.length - 1) { one(n + 1); return; }
            kit.pose('standing', { secs: 0.5 }); kit.root(false);
            /* the third given, the mat is beside him and below the frame (by photograph): his look goes down to it, its mark
               at the frame's foot — unless he stands on it already, when careFrame sits him */
            const mdx = MAT.x - yaw.position.x, mdz = MAT.z - yaw.position.z;
            if (phase === 'sit' && Math.hypot(mdx, mdz) > 0.28) { viewTo(Math.atan2(-mdx, -mdz), -0.85, 0.9); after(0.95, () => { careBusy = false; objectiveFor(phase); }); }
            else { careBusy = false; objectiveFor(phase); }
          });
        });
      };
      one(0);
      return true;
    }
    /* ORDER 4 · SIT WITH THEM: the mat; the music box wound (one turn of its key — the cap taught the gesture, so no brief,
       the hint drawn at the key), its lid lifting and the lullaby; añjali, his words to them, a bow, and the night's
       dedication; the clock at 23:12. (CP7 takes it on from here: the question, and the openings.) */
    function sitWithThem() {
      if (phase !== 'sit' || seated || !quiet() || careBusy || !kit) return false;
      careBusy = true; kit.objective(null);
      sitDown(false);
      /* his look to the box as he settles (it stands at the little one's end — 41° right of the altar from the mat, off a
         phone's frame), and back to the three for the clasp (by photograph: a press made looking down at the rug left
         the three above the frame and the key's hint in the panel's corner) */
      const BX = 1.30, BZ = (RISER.z1 + ALTAR.z1) / 2;
      viewTo(Math.atan2(-(BX - MAT.x), -(BZ - MAT.z)), Math.atan2(ALTAR.top + 0.08 - 0.9, Math.hypot(BX - MAT.x, BZ - MAT.z)), 1.0);
      after(1.0, () => {
        const B = roomLive.box;
        const keyAt = () => { if (!roomLive.boxKey) return null; const p = roomLive.boxKey.getWorldPosition(new THREE.Vector3()); return { x: p.x, y: p.y, z: p.z }; };
        careLive.keyN = 0;
        const go = kit.event ? kit.event({ kind: 'craft', label: W.titleBox, steps: [{ g: 'twist', turns: 1, word: W.craftWind }], at: keyAt,
          onProgress: (s, k) => {
            if (roomLive.boxKey) roomLive.boxKey.rotation.x = k * Math.PI * 2;
            /* (v24.3, L3-7: a click of the key every 30° as he turns it — it had turned in silence, its ratchet after) */
            while (careLive.keyN < Math.floor(k * 12)) { careLive.keyN++; sfxAt('k5key', 0.8, 1.30, (RISER.z1 + ALTAR.z1) / 2); }
          } }) : Promise.resolve();
        void B;
        go.then((r) => {
          if (!alive || (r && r.aborted)) return;
          sfxAt('k5lid', 0.9, 1.30, (RISER.z1 + ALTAR.z1) / 2);   // (v24.3: the lid lifting, where the key's ratchet was)
          careLive.boxOpenTo = 1; careLive.drumRate = 1; careLive.lullW = 0;
          viewTo(-Math.PI / 2, -0.12, 1.4);                     // (back to the three, for the clasp)
          /* (v24.3, L3-3: the tune is two phrases; where a third would begin the box RUNS DOWN — the phrase begun again and
             slowing to a stop, the drum with it — instead of the drum turning silently through the question and the
             openings. v24.5 (R1-1, R1-6): the tune and its run-down are ONE file, k5lullroom, cut on the tune's measured
             phrase (masters/v24.5/fates3.py): the run-down had been a second sound started 20.6 s after the tune by a
             gate the bag failed, so it struck the 25th note's E again 0.3 s after the tune had, and with the bag open the
             drum turned in silence until it closed. careFrame turns the drum by the file's own timeline, on WALL time
             from its start: it plays on under the pause menu, where the chapter clock stands still — the two clocks) */
          after(0.8, () => { sfxAt('k5lullroom', 0.5, 1.30, (RISER.z1 + ALTAR.z1) / 2); careLive.lullW = wallNow(); });
          after(1.6, () => {
            if (kit.pray) kit.pray(true, { secs: 1.0, y: -0.33 });
            queueGap(0.8); queueLine('z5eat');
            queueGap(0.6); queueFn(() => { careLive.bowT = 0.0001; sfxAt('k5wai', 0.3, MAT.x, MAT.z); });
            queueGap(2.0); queueLine('z5dedic');
            queueGap(0.8);
            queueFn(() => {
              if (kit.pray) kit.pray(false, { secs: 0.8 });
              roomClock('23:12');
              after(1.2, () => { careBusy = false; askBeat(); });   // the question, and the openings (CP7)
            });
          });
        });
      });
      return true;
    }
    /* the things of PLAY I in the room: the bag on the desk and the incense packet beside it; the three bottles he will set
       before them (each with its straw, bent to its child) and their glowing places; the stick he gives each, standing in
       its sand; the caps and the sleeves he sets aside on the desk; a glint for each child's eyes; and the bottle, straw,
       lighter and sticks that ride his hands */
    const careLive = { carry: -1, pour: 0, foamed: false, foamT: 0, briefed: false, bagSaid: false, seat: false, grip: '',
                       capA: 0, slide: 0, bend: 0, capOff: false, sleeveOff: false, catchK: 0, sparkT: 0, boxOpen: 0, boxOpenTo: 0,
                       bowT: 0, held: null, heldStraw: null, heldSleeve: null, lighter: null, sticks: null,
                       bottles: [], placed: [false, false, false], rings: [], glints: [], sticksSet: [], capsDesk: [], sleevesDesk: [],
                       deskBag: null, drinksBag: null, packet: null, pourS: null, pourAt: 0,
                       cupN: 0, keyN: 0, flameS: null, lullW: 0, incLight: null,   // (v24.3: the cups poured, the key's clicks, the flame's sound; the box's tune, v24.5; the lighting that plays, v24.7)
                       madeB: [], madeList: [], carry3: null, auto: null };   // (v29.1, R112: the drinks made waiting on the desk; those made this round; the three carried together; the opening that plays)
    /* where a drink is opened: on the desk before his chair, in front of the laptop (its base's front edge at z −1.315),
       straight ahead of him; the eye at the desk */
    const WORK = { x: -0.34, z: -1.265 }, DESK_EYE = 1.18;
    function deskBottle(on) {
      const H = careLive.held; if (!H) return;
      careLive.onDesk = !!on;
      if (on) { if (H.g.parent !== worldR) worldR.add(H.g); H.g.position.set(WORK.x, DESK.top + 0.018, WORK.z); H.g.rotation.set(0, -0.5, 0); H.g.scale.setScalar(1); }
      else if (H.g.parent === worldR) worldR.remove(H.g);
    }
    const DESK_AT = { bag: [-0.80, -1.33], packet: [-0.62, -1.26], caps: [[-0.10, -1.25], [-0.06, -1.27], [-0.02, -1.25]],
                      sleeves: [[0.145, -1.235], [0.16, -1.255], [0.175, -1.24]] };   // (beyond the caps: the incense is lit where they used to lie)
    function buildOfferings() {
      const R = worldR, A = ALTAR, DT = DESK.top;
      // the bottles at the altar (the drinkAt places), each with its straw bent toward its child (+x, up the riser)
      for (let i = 0; i < 3; i++) {
        const P = roomLive.drinkAt[i], b = makeBottle(), st = makeStraw();
        b.g.position.copy(P); b.cap.visible = false;                        // (set down open: its cap is on the desk)
        st.g.position.y = 0.012; st.top.rotation.z = -1.15; b.g.add(st.g);   // its bend toward the child (+x)
        b.g.visible = false; R.add(b.g);
        careLive.bottles.push(b);
        const ring = glowP(0.16, 0.16, 0xffd8a0, 0.55, P.x, A.top + 0.008, P.z, -Math.PI / 2); ring.visible = false; careLive.rings.push(ring);
        /* (CP13, the play's vision review: at 5 cm and near-white it sat between the red one's eyes like a third eye, glowing,
           on his scowl — a catch-light now: smaller, warm, at one eye) */
        const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlow, color: 0xffd8a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
        mats.push(gl.material); gl.scale.setScalar(0.03); gl.position.set(RISER.x - 0.05, A.top + A.riser + KIDS[i].h * 0.8, ALTAR_Z[i] - 0.012); gl.visible = false; R.add(gl);
        careLive.glints.push({ sp: gl, t: 0 });
        // his stick in the sand (one each), its ember the altar's own (roomLive.embers)
        /* (CP13, the geometry lens: at A.top + 0.03 its foot stood 4 mm OVER the sand, which the close inserts showed; 1 cm
           lower it goes 6 mm in — the embers' heights below follow it) */
        const sk = new THREE.Group(); sk.position.set(ROW.mid, A.top + 0.02, ALTAR_Z[i]); sk.visible = false; R.add(sk);
        cyl(0.0018, 0.0018, 0.16, 0, 0.09, 0, M({ color: 0x9a2418, roughness: 0.8 }), 5, sk);
        careLive.sticksSet.push(sk);
        // the cap and the torn sleeve, set aside on the desk
        const c = new THREE.Group(); c.position.set(DESK_AT.caps[i][0], DT + 0.018, DESK_AT.caps[i][1]); c.rotation.x = Math.PI; c.visible = false; R.add(c);
        cyl(0.0144, 0.0144, 0.013, 0, -0.0065, 0, mCapB, 18, c); careLive.capsDesk.push(c);   // (v24.2, L5-10: turned over, its height goes UP from the wood — it was 12.5 mm in the desk)
        const sl = makeSleeve(); sl.scale.set(1, 0.4, 1); sl.rotation.set(0.2, 0.4 * i, Math.PI / 2); sl.position.set(DESK_AT.sleeves[i][0], DT + 0.02, DESK_AT.sleeves[i][1]); sl.visible = false; R.add(sl);
        careLive.sleevesDesk.push(sl);
      }
      // the incense packet on the desk
      /* (v24.2, L5-10: stood on its edge, half its 3.6 cm width hangs under its origin — at DT + 0.018 the lower half of its
         printed face was in the desk) */
      { const pk = new THREE.Group(); pk.position.set(DESK_AT.packet[0], DT + 0.036, DESK_AT.packet[1]); pk.rotation.set(0, 0.5, Math.PI / 2 - 0.02); R.add(pk);
        box(0.036, 0.22, 0.012, 0, 0.11, 0, M({ map: tex(makeIncensePackT(THREE, cnv)), roughness: 0.8 }), pk, false);
        careLive.packet = pk; }
      /* (v29.1, R112) the drinks made, each waiting on the desk (opened, its straw in and bent) while the next is opened;
         and the three carried to them together, the two in front side by side and the third behind (the hand out of sight) */
      for (let i = 0; i < 3; i++) {
        const b = makeBottle(), st = makeStraw(); b.cap.visible = false;
        st.g.position.y = 0.012; st.top.rotation.z = -1.15; b.g.add(st.g);
        b.g.rotation.y = 0.6; b.g.visible = false; R.add(b.g); careLive.madeB.push(b);
      }
      { const g = new THREE.Group(), list = [], AT = [[-0.032, 0.012], [0.032, 0.012], [0, -0.046]];
        for (let i = 0; i < 3; i++) {
          const b = makeBottle(), st = makeStraw(); b.cap.visible = false;
          st.g.position.y = 0.012; st.top.rotation.z = -1.15; b.g.add(st.g);
          b.g.position.set(AT[i][0], 0, AT[i][1]); b.g.rotation.y = Math.PI / 2; g.add(b.g); list.push(b);
        }
        careLive.carry3 = { g, list }; }
      // the things that ride his hands (never in the world: kit.hold carries them)
      { const b = makeBottle(), st = makeStraw(), sl = makeSleeve();
        b.g.add(st.g); b.g.add(sl);
        careLive.held = { g: b.g, cap: b.cap, straw: st, sleeve: sl }; }
      careLive.lighter = makeLighter();
      careLive.sticks = makeSticks();
    }
    /* the desk's bag is the counter's own (built after the room): a clone, on his desk where the home film sets it down —
       the FIRST dusk's; and tonight's, the provision shop's (§4.0c H3: "a provision-shop bag, three red bottles showing"),
       which play's z5bag is about (CP13, the films' vision review: tonight and play showed the amulet shop's bag with the
       red bundle still in its mouth, weeks later) */
    function deskBag() {
      if (careLive.deskBag || !cntLive.bag) return;
      const b = cntLive.bag.clone(); b.position.set(DESK_AT.bag[0], DESK.top + 0.018, DESK_AT.bag[1]); b.rotation.y = 0.3; b.scale.setScalar(1); b.visible = false;
      worldR.add(b); careLive.deskBag = b;
      const d = makeDrinksBag(); d.position.set(DESK_AT.bag[0], DESK.top + 0.018, DESK_AT.bag[1]); d.rotation.y = 0.25; d.visible = true;
      worldR.add(d); careLive.drinksBag = d;
    }
    /* the provision shop's carrier: plain white plastic (no words on it — Chad's ruling on chapter 4's bag), its two loop
       handles up, and over its rim the necks and caps of three red drinks (only what shows above it is built) */
    function makeDrinksBag() {
      const g = new THREE.Group();
      const mP = M({ color: 0xf0f0ea, roughness: 0.6, side: THREE.DoubleSide });
      const BW = 0.22, BD = 0.12, BH = 0.13;
      for (const [w, x, z, ry] of [[BW, 0, BD / 2, 0], [BW, 0, -BD / 2, Math.PI], [BD, BW / 2, 0, Math.PI / 2], [BD, -BW / 2, 0, -Math.PI / 2]]) {
        const sd = new THREE.Mesh(new THREE.PlaneGeometry(w, BH, 4, 3), mP); sd.position.set(x, BH / 2, z); sd.rotation.y = ry;
        const pa = sd.geometry.attributes.position;                         // (a soft, slumped plastic: its rim dips and its faces bow)
        for (let k = 0; k < pa.count; k++) { const u = pa.getX(k) / (w / 2), v = pa.getY(k) / (BH / 2);
          pa.setZ(k, 0.008 * (1 - u * u) * (0.6 + 0.4 * v)); if (v > 0.99) pa.setY(k, pa.getY(k) - 0.012 * (1 - u * u)); }
        sd.geometry.computeVertexNormals(); sd.castShadow = !LOW; sd.receiveShadow = true; g.add(sd);
      }
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(BW, BD), mP); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.002; g.add(fl);
      for (const sz of [-1, 1]) {                                            // the handles, a loop over each long face
        const z = sz * (BD / 2 - 0.004);
        const c = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.07, BH - 0.01, z), new THREE.Vector3(-0.05, BH + 0.07, z * 0.6),
                                              new THREE.Vector3(0.05, BH + 0.07, z * 0.6), new THREE.Vector3(0.07, BH - 0.01, z)]);
        g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 16, 0.006, 6, false), mP));
      }
      /* three drinks standing in it — play's own bottle, so its clear shoulder, neck and cap show over the rim (CP13, the
         films' second vision review: the shoulders were solid red cones, and in H3's insert, close, they read as funnels) */
      for (let k = 0; k < 3; k++) {
        const b = makeBottle(); b.g.position.set((k - 1) * 0.066, 0.004, k === 1 ? 0.012 : -0.01); b.g.rotation.y = k * 1.3; g.add(b.g);
      }
      return g;
    }
    function heldReset() {
      const H = careLive.held; if (!H) return;
      careLive.capA = 0; careLive.slide = 0; careLive.bend = 0; careLive.capOff = false; careLive.sleeveOff = false; careLive.foamT = 0;
      H.cap.visible = true; H.cap.rotation.y = 0; H.cap.position.y = BOTTLE_CAP_Y;
      H.sleeve.visible = true; heldStrawFrame();
    }
    /* the straw in his hands: in its sleeve above the neck, then sliding down into the drink, then its neck bent */
    function heldStrawFrame() {
      const H = careLive.held; if (!H) return;
      const y = BOTTLE_CAP_Y + 0.02 + (0.012 - BOTTLE_CAP_Y - 0.02) * smooth(cl01(careLive.slide));
      H.straw.g.position.y = y; H.straw.top.rotation.z = -1.15 * smooth(cl01(careLive.bend));
      H.straw.g.visible = careLive.capOff;
      H.sleeve.position.y = BOTTLE_CAP_Y + 0.12; H.sleeve.visible = !careLive.sleeveOff && careLive.capOff;
    }
    function capAside(i) { const H = careLive.held; if (H) H.cap.visible = false; if (careLive.capsDesk[i]) careLive.capsDesk[i].visible = true; }
    function sleeveAside(i) { if (careLive.sleevesDesk[i]) careLive.sleevesDesk[i].visible = true; }
    function bottleShow(i, on) { const B = careLive.bottles[i]; if (B) B.g.visible = on; }
    function stickShow(i, on) { if (careLive.sticksSet[i]) careLive.sticksSet[i].visible = on; if (roomLive.embers[i]) roomLive.embers[i].visible = on; }
    /* per frame (in the room): the held bottle's place in his hands, its cap's turn and lift, the straw, the water, the
       glints, the box's lid, the bow */
    function careFrame(wdt) {
      glideFrame();
      /* the mat sits him the moment he steps onto it (§4.2: "walking onto it sits him"), as a press on it does */
      if ((phase === 'sit' || phase === 'open3') && !seated && !careBusy && !openLive.busy && getState() === 'play'
          && Math.hypot(yaw.position.x - MAT.x, yaw.position.z - MAT.z) < 0.28) { if (phase === 'sit') sitWithThem(); else sitAgain(); }
      if (careLive.incLight) incLightFrame();                 // (v24.7: the lighting plays — it moves catchK, which incenseFrame leans the sticks by)
      if (careLive.auto) autoFrame();                         // (v29.1, R112: a drink opening by itself)
      if (careLive.incDesk) incenseFrame();
      else if (careLive.carry >= 0 && careLive.carry3 && careLive.carry3.g.parent && !careLive.grip) carryFrame(careLive.carry3.g, 0.06);   // (v29.1: the three together)
      else if (careDone.has('lit') && sticksN() < 3 && careLive.sticks && careLive.sticks.g.parent) carryFrame(careLive.sticks.g, 0.05);
      const H = careLive.held;
      if (H && careLive.onDesk && !careLive.capOff) { H.cap.rotation.y = careLive.capA; H.cap.position.y = BOTTLE_CAP_Y + 0.004 * cl01(careLive.capA / (Math.PI * 3)); }
      heldStrawFrame();
      waterFrame();
      for (const G of careLive.glints) if (G.t > 0) {
        G.t += wdt; const k = G.t / 0.9; G.sp.material.opacity = 0.7 * Math.sin(Math.PI * cl01(k));
        if (k >= 1) { G.t = 0; G.sp.visible = false; }
      }
      careLive.boxOpen += (careLive.boxOpenTo - careLive.boxOpen) * (1 - Math.exp(-wdt / 0.35));
      if (roomLive.boxLid) roomLive.boxLid.rotation.x = -1.9 * smooth(cl01(careLive.boxOpen));
      if (careLive.lullW && !endLive.on) {                    // (v24.5: the drum by k5lullroom's own timeline, on wall time)
        const u = wallNow() - careLive.lullW - LULL_RUNDOWN;   // the run-down: 1.0 -> 0.42 over 5 s (fates3.py), then it stops
        careLive.drumRate = u < 0 ? 1 : u < 5 ? 1 - 0.58 * smooth(u / 5) : 0.42 * (1 - smooth(cl01((u - 5) / 0.3)));
      }
      if (roomLive.boxDrum && careLive.boxOpen > 0.5) roomLive.boxDrum.rotation.x += wdt * 2.2 * (careLive.drumRate === undefined ? 1 : careLive.drumRate);   // (C overwinds it, A lets it run down: CP8)
      if (careLive.bowT > 0) {                                // the bow: the eye dips 0.35 rad and comes back (1.6 s)
        const prev = careLive.bowT; careLive.bowT += wdt; const f = (t) => 0.35 * Math.sin(Math.PI * cl01(t / 1.6));
        pitch.rotation.x -= f(careLive.bowT) - f(prev);
        if (careLive.bowT >= 1.6) careLive.bowT = 0;
      }
    }
    /* a Continue into PLAY I: the room as its receipts say — the cups full, the drinks given set down, the cap and sleeve of
       each on the desk, the sticks given standing lit, the sticks in his hand once lit — and the step still owed; a drink
       begun and not given begins again (§10.1) */
    function careResume(tagStr) {
      careDone.clear();
      for (const r of String(tagStr || '').split(',')) if (CARE_ORDER.includes(r)) careDone.add(r);
      careBusy = false; careLive.carry = -1; careLive.grip = ''; careLive.seat = false;
      careLive.madeList = []; careLive.auto = null; for (const B of careLive.madeB) B.g.visible = false;   // (v29.1: a drink made and not given is made again)
      if (careLive.carry3) careLive.carry3.list.forEach(b => { b.g.visible = true; });
      careLive.pour = careDone.has('water') ? 1 : 0; careLive.foamed = careDone.has('foam');
      careLive.cupN = careDone.has('water') ? 3 : 0;
      KIDS.forEach((K, i) => {
        const given = careDone.has('d.' + K.key);
        careLive.placed[i] = given; bottleShow(i, given);
        if (careLive.capsDesk[i]) careLive.capsDesk[i].visible = given;
        if (careLive.sleevesDesk[i]) careLive.sleevesDesk[i].visible = given;
        stickShow(i, careDone.has('i.' + K.key));
      });
      careLive.bagSaid = careDone.has('d.red') || careDone.has('d.shy') || careDone.has('d.little');
      careLive.briefed = careLive.bagSaid;
      placeRing(-1, false);
      deskIncense(careDone.has('lit') ? 'left' : false);    // (the packet and the lighter where the lighting left them)
      if (kit) {
        kit.hold(null);
        if (careDone.has('lit') && sticksN() < 3) {          // the sticks still to give, lit, in his hand
          kit.hold(careLive.sticks.g, { pos: STICKS_R.pos, rot: STICKS_R.rot, bare: true });
          const n = sticksN();                                      // (the ones given leave his hand from the first: giveStick)
          careLive.sticks.tips.forEach((T, j) => { T.fl.visible = false; T.em.visible = j >= n; });
          careLive.sticks.g.children.forEach((c, j) => { c.visible = j >= n; });
        }
      }
    }
    /* the room's PLAY I as build() leaves it (the reset law) */
    function careReset() {
      careDone.clear(); careBusy = false;
      Object.assign(careLive, { carry: -1, pour: 0, foamed: false, foamT: 0, briefed: false, bagSaid: false, seat: false, grip: '',
                                capA: 0, slide: 0, bend: 0, capOff: false, sleeveOff: false, catchK: 0, sparkT: 0, boxOpen: 0, boxOpenTo: 0, bowT: 0,
                                lighterOn: false, cupN: 0, keyN: 0, lullW: 0, incLight: null,   // (v24.7: incLight, the lighting that plays)
                                madeList: [], auto: null });                                     // (v29.1, R112: the drinks made this round; the opening that plays)
      for (const B of careLive.madeB) B.g.visible = false;
      if (careLive.carry3) careLive.carry3.list.forEach(b => { b.g.visible = true; });
      sfxDown(careLive.flameS, 0.1); careLive.flameS = null;          // (v24.3: the lighter's flame, and the cups' and the key's counts)
      deskBottle(false); deskIncense(false);
      if (careLive.deskBag) careLive.deskBag.visible = false;        // (play's desk: tonight's bag of drinks, CP13)
      if (careLive.drinksBag) careLive.drinksBag.visible = true;
      careLive.placed = [false, false, false];
      for (let i = 0; i < 3; i++) { bottleShow(i, false); stubShow(i, false); if (careLive.capsDesk[i]) careLive.capsDesk[i].visible = false;
                                    if (careLive.sleevesDesk[i]) careLive.sleevesDesk[i].visible = false; }
      for (const G of careLive.glints) { G.t = 0; G.sp.visible = false; }
      placeRing(-1, false);
      if (careLive.lighter) careLive.lighter.flame.visible = false;
      if (careLive.sticks) { careLive.sticks.tips.forEach(T => { T.em.visible = false; T.fl.visible = false; }); careLive.sticks.g.children.forEach(c => { c.visible = true; }); }
      careLive.glide = null;
      pourStop(0.12);
      if (roomLive.boxKey) roomLive.boxKey.rotation.x = 0;
      if (roomLive.jug) roomLive.jug.rotation.x = 0;
      waterFrame();
    }
    /* probes only: one of PLAY I's held moments, held still — so the props in his hands are photographed against their
       poses without a minigame running (the poses are eased on wall time; a probe waits them out) */
    function careLab(what, k = 0) {
      if (!kit || !careLive.held) return false;
      kit.hold(null); careLive.grip = ''; careLive.lighterOn = false; deskIncense(false);
      if (what === 'bottle' || what === 'straw') {
        heldReset(); deskBottle(true);
        if (what === 'straw') { careLive.capOff = true; careLive.slide = k; if (careLive.held) careLive.held.cap.visible = false; }
        else careLive.capA = k;
        if (kit.handPose) kit.handPose(null, 0, { secs: 0.05 });
      } else if (what === 'carry') {
        if (kit.handPose) kit.handPose(null, 0, { secs: 0.05 });
        careLive.capOff = true; careLive.slide = 1; careLive.bend = 1;
        kit.hold(careLive.held.g, { pos: HELD_R.pos, rot: HELD_R.rot, bare: true });
      } else if (what === 'lighter') {                        // (k: 0 unlit, 1 lit, 1..2 the sticks leaning in)
        deskIncense('stage');
        careLive.lighter.flame.visible = k > 0.5;
        careLive.catchK = Math.max(0, k - 1);
        if (kit.handPose) kit.handPose(null, 0, { secs: 0.05 });
      } else if (kit.handPose) kit.handPose(null, 0, { secs: 0.05 });
      return true;
    }
    /* THE ROOM'S ARRIVAL LOOK: onto the altar — from the jug at its near end to the little one at its far end, the middle
       of that span, and down onto them — on any screen (by photograph, CP5: from the door at the old look a phone saw a
       bare wall, the altar and the first order's jug off its right edge) */
    function roomArriveLook() {
      const az = (x, z) => Math.atan2(-(x - yaw.position.x), -(z - yaw.position.z));
      const a0 = az(ROW.mid, ALTAR.z0 + 0.08), a1 = az(RISER.x, ALTAR_Z[2]);
      /* (a narrow screen leans toward the jug, the first order: at the span's middle a phone put its mark on the frame's
         left edge — by photograph — so there the aim is a third of the way along, the little one at the right edge) */
      const f = 0.5 - 0.17 * cl01((1.0 - camera.aspect) / 0.54);
      yaw.rotation.y = a0 + Math.atan2(Math.sin(a1 - a0), Math.cos(a1 - a0)) * f;
      pitch.rotation.x = -0.6;
    }

    /* THE DOUBLES (CP7, §4.4): each child's own scan, a light in his shape — translucent, glowing at its edges (a rim that
       brightens where the surface turns away from the lens), its colour his (red-gold, amber, pale blue). The FAR level's
       geometry (100–141k triangles; the near level is for a macro and is 4–10× that), under one unlit shader: additive, no
       depth write, so the room shows through him and he never hides behind a seam of his own. Unlit, so no light state of
       the room's makes a new program for it (v15.1), and the curtain's warm compiles it (it hangs in the room, hidden).
       Never a block figure: the scan or nothing (the v21.16 rule) — until the scan has landed there is no double. */
    const DOUBLE_TINT = [0xffa060, 0xffc070, 0x9cc8ff];        // the red one's red-gold, the shy one's amber, the little one's pale blue
    const doubles = [null, null, null];
    function makeDoubleMat(hex) {
      const m = new THREE.ShaderMaterial({
        uniforms: { uCol: { value: new THREE.Color(hex) }, uK: { value: 0 }, uRim: { value: 1.8 } },
        vertexShader: `varying vec3 vN; varying vec3 vV;
          void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
                        gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform vec3 uCol; uniform float uK; uniform float uRim; varying vec3 vN; varying vec3 vV;
          void main() { float r = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), uRim);
                        gl_FragColor = vec4(uCol * (0.34 + 1.2 * r) * uK, 1.0); }`,   // (the body's share raised from 0.18: by photograph, a small one far off read as rings)
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide, toneMapped: false, fog: false
      });                                                         // (front faces only: both sides of every fold added up into rings — by photograph)
      mats.push(m);
      return m;
    }
    /* THE DEPTH PRIME: the same body drawn first into depth alone, so the light above is drawn on its NEAREST surface only.
       The scans carry shells inside shells (the robe over the body, the garland over both), and additive light adds every
       one of them: front faces alone still read as rings on a small one seen from above (by photograph, the shy one at
       the mat). Drawn in the transparent pass (after the room, which it must never punch through), just before the light
       (renderOrder 4, the light 5), the same vertex code so the depths agree, pushed a hair back so the nearest surface
       passes the light's test and the shells behind it do not */
    let doublePrime = null;
    function makeDoublePrime() {
      if (doublePrime) return doublePrime;
      doublePrime = new THREE.ShaderMaterial({
        vertexShader: `void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `void main() { gl_FragColor = vec4(0.0); }`,
        transparent: true, colorWrite: false, depthWrite: true, depthTest: true, side: THREE.FrontSide,
        polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2, toneMapped: false, fog: false
      });
      mats.push(doublePrime);
      return doublePrime;
    }
    /* his double: built from the far level the moment the scan has landed (and kept: one per child, in the room) */
    function doubleOf(i) {
      if (doubles[i]) return doubles[i];
      const L = kidLive[i]; if (!L || !L.ready || !L.farSrc) return null;
      const K = KIDS[i], mat = makeDoubleMat(DOUBLE_TINT[i]);
      const g = new THREE.Group(), body = L.farSrc.clone(), prime = L.farSrc.clone();
      body.traverse(o => { if (o.isMesh) { o.material = mat; o.castShadow = false; o.receiveShadow = false; o.renderOrder = 5; } });
      prime.traverse(o => { if (o.isMesh) { o.material = makeDoublePrime(); o.castShadow = false; o.receiveShadow = false; o.renderOrder = 4; } });
      g.add(prime); g.add(body); g.scale.setScalar(K.h);
      g.position.copy(L.altar.position); g.rotation.y = L.altar.rotation.y;
      g.visible = false; worldR.add(g);
      doubles[i] = { g, mat, K, home: g.position.clone(), ry: g.rotation.y };
      return doubles[i];
    }
    /* a double's light, 0..1 (its uK), and where it stands — the films write both every frame from their own clocks */
    function doubleSet(i, k, x, y, z, ry, s = 1) {
      const D = doubleOf(i); if (!D) return;
      D.g.visible = k > 0.003; D.mat.uniforms.uK.value = k;
      if (x != null) D.g.position.set(x, y, z);
      if (ry != null) D.g.rotation.y = ry;
      D.g.scale.setScalar(D.K.h * s);
    }
    function doublesOff() { for (let i = 0; i < 3; i++) if (doubles[i]) { doubles[i].g.visible = false; doubles[i].mat.uniforms.uK.value = 0; doubles[i].g.position.copy(doubles[i].home); doubles[i].g.rotation.y = doubles[i].ry; } }
