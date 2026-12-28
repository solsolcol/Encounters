    /* ------------------------------------------------------ the chapter clock */
    const PHASES = ['counter', 'care', 'sit', 'open1', 'open2', 'open3', 'after', 'decide'];
    let phase = 'counter';
    let booted = false, preplaced = '';       // preplaced: the world a Continue was put in under the chapter card
    const dayClock = { t: 0 };
    let lastWall = 0;
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();

    const speak = { until: 0, pending: null };
    function speakReset() { speak.until = 0; speak.pending = null; }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length, and a line whose
       bytes have not landed is held a moment (v8.0) and then spoken silently, so a beat chained on a line's start never
       stops the chapter */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = () => { speak.until = dayClock.t + (SECS[name] || 2.5) + 0.25; heard.add(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if ((soundOff && soundOff()) || !worldSfx) { start(); return true; }
      if (worldSfx(name, vol, 1, pan)) { start(); return true; }
      speak.pending = { name, vol, start, pan, give: dayClock.t + 1.6 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (dayClock.t > q.give || (soundOff && soundOff())) { speak.pending = null; q.start(); return; }
      if (worldSfx(q.name, q.vol, 1, q.pan)) { speak.pending = null; q.start(); }
      else speak.until = dayClock.t + 0.2;
    }
    /* one voice at a time, in order, never dropped (the v9.5 queue) */
    const lineQ = [];
    function queueLine(name, onStart, vol = 1, pan = 0) { lineQ.push({ name, onStart, vol, pan }); }
    function queueGap(secs) { lineQ.push({ gap: secs }); }
    function queueFn(fn) { lineQ.push({ fn }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ.shift();
      if (q.fn) { q.fn(); return; }
      if (q.gap) { speak.until = dayClock.t + q.gap; return; }
      sayLine(q.name, q.vol, q.onStart, q.pan);
    }
    const quiet = () => !lineQ.length && !speak.pending && dayClock.t >= speak.until;

    /* ------------------------------------------------------------ the phases */
    const W = DATA.words;
    const worldOf = (x) => x > 100 ? 'S' : x < -100 ? 'M' : 'R';
    let worldRun = 0;                          // a world change's run token (a reset or a second change cancels the first)
    let wDark = false;                         // a world arrived in under its black: the order and the marks wait for the picture
    let decOpen = false;                       // the decision has opened by itself once (until then the pile is not pressable)
    function setPhase(p, tag) {
      phase = p;
      if (kit) kit.setPhase(tag ? p + ':' + tag : p);
      objectiveFor(p, tag);
    }
    function objectiveFor(p) {
      if (!kit) return;
      if (wDark) { kit.objective(null, { complete: false }); deskMark(); return; }
      const o = p === 'counter' ? counterObjective() : p === 'care' ? careObjective() : OPEN_I[p] !== undefined ? openObjective()
              : { sit: W.objSit, after: null, decide: null }[p];
      kit.objective(o || null);
      deskMark();
    }
    /* THE DESK, MARKED (v24.7, Chad: "For objective 'make their drinks' it is not very clear that the player must turn his
       back to face the computer table. Is there a way to make that more obvious?"): while an order that is done at the
       desk is open and nothing is under way — the drinks (the bag on it), the incense (the packet) — the kit's waypoint
       stands on that thing; behind him it pins to the side of the screen he should turn to (v19.2). Every other moment
       clears it, so it never stands over a minigame or a walk to the altar */
    function deskMark() {
      if (!kit || !kit.waypoint) return;
      const s = phase === 'care' && !wDark && !careBusy ? careStep() : '';
      const at = s === 'drink' ? DESK_AT.bag : s === 'light' ? DESK_AT.packet : null;
      kit.waypoint(at ? { x: at[0], y: DESK.top + 0.22, z: at[1] } : null);
    }
    /* his look to the desk, where the drinks' bag waits (after the water, and after each drink is given) */
    function lookToDesk(secs) {
      const dx = DESK_AT.bag[0] - yaw.position.x, dz = DESK_AT.bag[1] - yaw.position.z;
      viewTo(Math.atan2(-dx, -dz), Math.atan2(DESK.top + 0.1 - 1.62, Math.hypot(dx, dz)), secs);
    }

    /* ------------------------------------------------------- between worlds
       Under the kit's black: the player put down in the next world, its light, a warm of everything (kit.warm — the
       curtain's own), then the black lifts (chapter 4's toWorld) */
    function placeIn(w) {
      if (w === 'R') {
        yaw.position.x = R_ARRIVE.x; yaw.position.z = R_ARRIVE.z;
        roomArriveLook();                                      // onto the altar, the jug to the little one (CP6)
      } else {
        yaw.position.x = S_SPAWN.x; yaw.position.z = S_SPAWN.z;
        /* (CP13, the films' vision review: on a phone the resting hand covered half the bundle on the glass, the thing to
           press; a phone's look a little lower lifts it above the fingertips, the owner's face still under the stats) */
        yaw.rotation.y = DATA.spawn.rot; pitch.rotation.x = camera.aspect < 1 ? -0.22 : -0.12;
      }
      if (kit) { if (w === 'R') look('NIGHT', 0); else kit.daylight(null, 0); kit.pose('standing', { secs: 0.05 }); }
    }
    function toWorld(w, resumed, at, tag) {
      const run = ++worldRun;
      const cold = resumed && preplaced === w;           // put there under the chapter card already: no black of its own
      if (kit) { kit.root(false); kit.presence(0); if (!cold) kit.fade(1, 0.01); }
      if (!cold) placeIn(w);
      wDark = !resumed;
      setPhase(at || (w === 'R' ? 'sit' : 'counter'), tag);
      const warmed = !cold && kit && kit.warm ? kit.warm() : Promise.resolve(0);
      warmed.then(() => {
        if (!alive || run !== worldRun) return;
        if (kit) kit.fade(0, resumed ? 1.2 : 1.6);
        wDark = false; objectiveFor(phase);
        /* (a Continue into the decision opens it once he is on the floor by the bed and the black has lifted: opened on the
           boot's frame, his eye was still at standing height — a stopped clock eases no pose — and a phone saw the window
           over the panel, the three below it; by photograph) */
        if (phase === 'decide') after(resumed ? 1.3 : 0.3, () => { if (alive && phase === 'decide' && !decOpen) openDecision(); });
        else if (phase === 'after') afterBeat(true);           // the aftermath's lines are its beat: said again (CP7)
      });
    }

    /* ------------------------------------------------------- the counter (CP5, §4.0b)
       The black lifts on the counter: the owner across the glass, the red bundle between them, the old masters behind
       him. He stands there rooted and free to look (kit.root). FIVE ORDERS, each answered by a press and never by a
       timer (v21.9's pressAim — the reticle on the thing, or a tap on it); every line on the queue, so a press is held
       while one is said (quiet()) and a line is never dropped (the v9.5 queue). What a Continue must not lose is a
       RECEIPT in the phase string (v7.3) — `counter:yin,m.red,m.shy,m.little,give,card,vow`:
         yin       the first look, his question, the owner's answer and film M — written as the film ENDS (CP13 R8:
                   kit.film saves first, so a save made inside it lands BEFORE it and the film is seen whole again)
         m.<kid>   each child met — written when the owner's line about him ENDS, so a Continue never loses a story
         give      the owner's words over the three, and his own
         card      film K (written as it ends, as yin)
         vow       the promise, once the three are in the bag
       A resume lands on the order still open with the finished beats in place, and says nothing twice. */
    const CNT_ORDER = ['yin', 'm.red', 'm.shy', 'm.little', 'give', 'card', 'vow'];
    const cntDone = new Set();
    let cntBusy = false;                       // between a press and its next order: the lines, the films, the touch, the wrap
    const metN = () => KIDS.filter(K => cntDone.has('m.' + K.key)).length;
    const cntTag = () => CNT_ORDER.filter(r => cntDone.has(r)).join(',');
    function cntSave() { if (kit) kit.setPhase(cntDone.size ? 'counter:' + cntTag() : 'counter'); }
    function cntStep() {                       // the order still open
      if (!cntDone.has('yin')) return cntLive.opened ? 'look' : 'hello';
      if (metN() < 3) return 'meet';
      if (!cntDone.has('give')) return 'give';
      if (!cntDone.has('card')) return 'card';
      if (!cntDone.has('vow')) return 'vow';
      return 'bag';
    }
    function counterObjective() {
      if (cntBusy) return null;
      const s = cntStep();
      return s === 'look' ? W.objLookBundle : s === 'meet' ? W.objMeet.replace('{n}', String(metN()))
           : s === 'card' ? W.objCard : s === 'vow' ? W.objPromise : s === 'bag' ? W.objTake : null;
    }
    const cntOk = () => phase === 'counter' && !cntBusy && quiet();
    const atCnt = (o) => [SX + o.x, o.z];      // a counter place in the world's own x

    /* HELLO, and the bundle opened: the three set out on its cloth one by one */
    function counterHello() {
      if (cntLive.helloOn) return;
      cntLive.helloOn = true;
      queueGap(0.9);
      queueLine('ow5hello', () => { personTalk(cntLive.owner, SECS.ow5hello); after(Math.max(1.6, SECS.ow5hello * 0.6), openBundle); });
    }
    function openBundle(now) {
      if (cntLive.opened) return;
      cntLive.opened = true;
      setShow(cntLive.bundleSet, false, now); setShow(cntLive.clothSet, true, now);
      if (now) { for (const S of cntLive.kidSet) setShow(S, true, true); return; }
      sfxAt('k5bundle', 0.55, ...atCnt(CNT));
      if (worldSfx && !(soundOff && soundOff())) worldSfx('k5reveal', 0.54, 1, 0);   // (v24.3: the three coming out, a soft reveal; the counter's music follows)
      viewTo(clothYaw(), CNT_LOOK, 1.3);                // his look comes down onto the three (by photograph: on a phone the first was cut)
      KIDS.forEach((K, i) => after(0.55 + 0.45 * i, () => { setShow(cntLive.kidSet[i], true); sfxAt('k5figset', 0.42, SX + CNT.x, CNT_Z[i]); }));
      after(0.55 + 0.45 * 2 + 0.8, () => { if (phase === 'counter') objectiveFor('counter'); });   // ORDER 1, once all three are out
    }
    /* ORDER 1 · what he has brought out: the misconception, its answer, and film M (where they came from) */
    function lookBundle() {
      if (cntStep() !== 'look' || !cntOk()) return false;
      cntBusy = true; if (kit) kit.objective(null);                    // OBJECTIVE COMPLETE: he has looked
      queueGap(0.5);
      queueLine('z5yinq');
      queueGap(0.4);
      queueLine('ow5yin', () => personTalk(cntLive.owner, SECS.ow5yin));
      queueGap(0.6);
      queueFn(() => cntFilm('made', 'yin'));
      return true;
    }
    /* a film from the counter (M, K): its receipt is WRITTEN when it ends (CP13, the save lens: written first, the save
       kit.film makes as it starts already had it, and a phone closed during the film never showed its words — the owner's
       answer to the misconception, or his card — on a Continue); the film hands its black to the kit's fade and the
       counter lifts it, his look where it was (restoreWorld) */
    function cntFilm(key, receipt) {
      cntDone.add(receipt);
      const done = () => {
        if (!alive) return;
        cntSave();
        cntLive.ownerLook = 0;
        if (kit) kit.fade(0, 1.2);
        if (key === 'card') viewTo(ownerYaw(), promisePitch(), 1.2);   // the promise is HIS: the look comes up to him as the black lifts
        /* the order and its marks wait for the picture (chapter 4's v22.3 law; by photograph, on a phone: the next order and
           three "!" stood on the film's black while it lifted) */
        after(0.9, () => { cntBusy = false; objectiveFor('counter'); });
      };
      /* `noSkip` only until the chapter has been completed once (S41: the purpose's own words must be seen the first time) */
      const firstTime = !(ctx.sealedBefore && ctx.sealedBefore('e3c5'));
      if (!kit || !kit.film || !kit.film(key, { noSkip: firstTime, onDone: done })) done();
    }
    /* ORDER 2 · meet each of them, in any order: the owner's story of each — the shy one's with the old auntie's music
       box, wound and set by them, its lullaby playing on to the end of the counter */
    function meetKid(K) {
      if (cntStep() !== 'meet' || cntDone.has('m.' + K.key) || !cntOk()) return false;
      cntDone.add('m.' + K.key);
      const last = metN() === 3;
      if (last) { cntBusy = true; if (kit) kit.objective(null); }       // the third: OBJECTIVE COMPLETE (e3c3's browse)
      else objectiveFor('counter');                                     // the count is a beat each time
      const name = 'ow5' + K.key;
      queueGap(0.35);
      queueLine(name, () => {
        personTalk(cntLive.owner, SECS[name]);
        if (K.key === 'shy') after(Math.max(1.2, SECS[name] * 0.72), () => windBox(false));   // "...with her music box."
      });
      queueFn(cntSave);                                                 // the receipt when his line ENDS
      if (last) queueFn(giveBeat);
      return true;
    }
    function windBox(now) {
      setShow(cntLive.boxSet, true, now);
      if (now) { cntLive.boxOpen = cntLive.boxOpenTo = 1; startLull(); return; }
      sfxAt('k5set', 0.7, ...atCnt(CNT_BOX));
      after(0.5, () => { sfxAt('k5wind', 0.55, ...atCnt(CNT_BOX)); cntLive.windT = 1.3; });
      after(1.9, () => { cntLive.boxOpenTo = 1; sfxAt('k5lid', 0.9, ...atCnt(CNT_BOX)); startLull(); });
    }
    /* (v24.3, L3-3: the box's tune PLAYS ON at the counter — a loop of its two phrases, k5boxloop, which mixBeds raises
       while cntLive.lull holds and pans toward the box; the one 24 s take left the drum turning in silence through the
       card, the promise and the wrap) */
    function startLull() { cntLive.lull = true; }
    function boxTick(wdt) {
      const B = cntLive.box; if (!B) return;
      cntLive.boxOpen += (cntLive.boxOpenTo - cntLive.boxOpen) * (1 - Math.exp(-wdt / 0.35));
      if (Math.abs(cntLive.boxOpenTo - cntLive.boxOpen) < 0.002) cntLive.boxOpen = cntLive.boxOpenTo;
      B.lid.rotation.x = -1.9 * smooth(cl01(cntLive.boxOpen));
      if (cntLive.windT > 0) { cntLive.windT -= wdt; B.key.rotation.x += wdt * 9; }
      if (cntLive.lull) B.drum.rotation.x += wdt * 0.9;
    }
    /* 3/3 · what he is giving them — and THE TOUCH: the lens leans over the glass to the little one until his face and his
       long hair fill the frame; the bells on his ring tinkle once, very faintly; the lens goes back (CP13: no hand — see
       leanSolve). Then the card, set down on the glass past the red one */
    function giveBeat() {
      cntBusy = true;
      queueGap(0.7);
      queueLine('ow5give', () => { personTalk(cntLive.owner, SECS.ow5give); after(Math.max(2.0, SECS.ow5give * 0.48), leanIn); });
      queueGap(0.3);
      queueLine('z5children');
      queueGap(0.9);
      queueFn(() => {
        setShow(cntLive.cardSet, true); setShow(cntLive.penSet, true); sfxAt('k5slip', 0.45, ...atCnt(CNT_CARD));
        cntDone.add('give'); cntSave();
        after(0.7, () => { cntBusy = false; objectiveFor('counter'); });       // ORDER 3
      });
    }
    /* the touch's timing: the lean in, the moment the touch would land (the bells), the hold, the lean back (CP13: the
       reach pose that the lens was once solved for is gone — leanSolve below) */
    const LEAN = { secs: 1.0, reach: 0.9, hold: 1.4, back: 0.8 };
    const _lv = new THREE.Vector3();
    /* THE TOUCH, without a hand (CP13, the counter's vision review: the reach pose's hand read, on a phone, as a fist of
       flesh filling the lower half of the frame over the little one, and on a desktop as a bare tube whose knuckles hid
       his face — no fingers to be seen resting on anything; Chad's ruling on the bottle: "if you know its impossible for
       you to get the fingers right, then dont do that animation"). The lens leans in over the glass until his face and
       his long hair fill the middle of the frame, from 0.40 m back at the standing eye; the bells on his ring tinkle once,
       very faintly, at the moment the touch would have landed; and it leans back */
    function leanSolve() {
      const H = _lv.set(SX + CNT.x, CNT.y + KIDS[2].h * 0.72, CNT_Z[2]), ey = yaw.position.y, back = 0.40;
      return { x: H.x - back, z: H.z, ry: -Math.PI / 2, px: Math.atan2(H.y - ey, back) };
    }
    function leanIn() {
      if (cntLive.lean || !kit) return;
      cntLive.lean = { t0: dayClock.t, from: { x: yaw.position.x, z: yaw.position.z, ry: yaw.rotation.y, px: pitch.rotation.x }, to: leanSolve(), backAt: Infinity };
      const L = LEAN;
      after(L.secs + L.reach, () => sfxAt('k5bellsfaint', 0.32, SX + CNT.x, CNT_Z[2]));
      after(L.secs + L.reach + L.hold + L.back * 0.5, () => { if (cntLive.lean) cntLive.lean.backAt = dayClock.t - cntLive.lean.t0; });
    }
    /* where his look goes when the cloth opens: onto the middle of the three, low enough that all three stand above his
       hand and high enough that the owner's face stays under the HUD (by photograph, on a phone: at the arrival's pitch
       the three sat behind the hand, and at its yaw the first of them was cut by the frame's left edge) */
    const CNT_LOOK = -0.29;
    /* and where it goes for the promise: up onto the owner, his "!" (over his head) a little under the objective box on any
       screen — 0.4 of the half-height above the middle — and the three still in the frame under him (by photograph, on a
       phone: after film K the look stayed down on the three, and the order "Give him your promise" had no mark in the
       frame, its "!" behind the round buttons) */
    function ownerYaw() { const dx = SX + OWN.x - yaw.position.x, dz = OWN.z - yaw.position.z; return Math.atan2(-dx, -dz); }
    function promisePitch() {
      const d = Math.hypot(SX + OWN.x - yaw.position.x, OWN.z - yaw.position.z), up = Math.atan2(1.78 - yaw.position.y, d);
      return up - Math.atan(0.4 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    }
    function clothYaw() { const dx = SX + CNT.x - yaw.position.x, dz = CNT_Z[1] - yaw.position.z; return Math.atan2(-dx, -dz); }
    function viewTo(ry, px, secs) {
      cntLive.view = { t0: dayClock.t, secs, from: { ry: yaw.rotation.y, px: pitch.rotation.x }, to: { ry, px } };
    }
    function viewTick() {
      const V = cntLive.view; if (!V) return;
      const k = smooth(cl01((dayClock.t - V.t0) / V.secs)), dy = Math.atan2(Math.sin(V.to.ry - V.from.ry), Math.cos(V.to.ry - V.from.ry));
      yaw.rotation.y = V.from.ry + dy * k; pitch.rotation.x = V.from.px + (V.to.px - V.from.px) * k;
      if (k >= 1) cntLive.view = null;
    }
    function leanTick() {
      const L = cntLive.lean; if (!L) return;
      const t = dayClock.t - L.t0, k = smooth(cl01(t / LEAN.secs)) * (1 - smooth(cl01((t - L.backAt) / LEAN.secs)));
      const F = L.from, T = L.to, dy = Math.atan2(Math.sin(T.ry - F.ry), Math.cos(T.ry - F.ry));
      yaw.position.x = F.x + (T.x - F.x) * k; yaw.position.z = F.z + (T.z - F.z) * k;
      yaw.rotation.y = F.ry + dy * k; pitch.rotation.x = F.px + (T.px - F.px) * k;
      if (t > L.backAt + LEAN.secs) cntLive.lean = null;
    }
    /* ORDER 3 · his card: film K reads it, line by line, and then his face — what he asks of the one who takes them */
    function readCard() {
      if (cntStep() !== 'card' || !cntOk()) return false;
      cntBusy = true; if (kit) kit.objective(null);
      queueGap(0.3);
      queueFn(() => cntFilm('card', 'card'));
      return true;
    }
    /* ORDER 4 · the promise: a single press (the hold is the yield's, §4.3 — the hand that promises must never feel like the
       hand that opens the door), his hands joined in añjali, his words; the owner's face softens; then he wraps them in
       their cloth and packs them, the box and the card into a paper bag — a beat in the dark (the kit's own fade), and the
       bag on the glass when the light comes back */
    function promise() {
      if (cntStep() !== 'vow' || !cntOk()) return false;
      cntBusy = true; if (kit) kit.objective(null);
      if (kit && kit.pray) kit.pray(true, { secs: 0.9, y: -0.33 });   // (the episode's own height: at the default the clasp hid the three and the owner on a phone)
      queueGap(1.0);
      queueLine('z5promise');
      queueFn(() => { if (worldSfx && !(soundOff && soundOff())) worldSfx('k5vow', 0.6, 1, 0); });   // (v24.3: the promise answered — a bowl bell over a chord)
      queueGap(0.5);
      queueFn(() => { if (kit && kit.pray) kit.pray(false, { secs: 0.8 }); });
      queueGap(0.4);
      queueLine('ow5careful', () => personTalk(cntLive.owner, SECS.ow5careful));
      queueGap(0.5);
      queueFn(wrapUp);
      return true;
    }
    function wrapUp() {
      if (kit) kit.fade(1, 0.45);
      after(0.2, () => sfxAt('k5wrap', 0.62, ...atCnt(CNT)));      // (v24.3: the three wrapped in their cloth, in the dark)
      after(0.55, () => { packed(); sfxAt('k5bag', 0.55, ...atCnt(CNT)); });
      after(1.7, () => {
        if (kit) kit.fade(0, 0.8);
        cntDone.add('vow'); cntSave();
        after(0.5, () => { cntBusy = false; objectiveFor('counter'); });     // ORDER 5
      });
    }
    function packed() {                       // the three, the cloth, the box and the card in the bag; his pen stays on the wood
      for (const S of [cntLive.bundleSet, cntLive.clothSet, cntLive.boxSet, cntLive.cardSet, ...cntLive.kidSet]) setShow(S, false, true);
      setShow(cntLive.bagSet, true, true);
      cntLive.lull = false; cntLive.boxOpen = cntLive.boxOpenTo = 0;
    }
    /* ORDER 5 · take them home: the bag lifted off the glass, and the home film (CP9). The phase moves on BEFORE the film —
       the home film is not a phase, so a Continue after the bag lands at 22:50 in his room (§10.1).
       (v24.7, Chad: "When he picks up the bag from the amulet shop, the bag cuts through his hands model. Maybe no need to
       place it into his hand." — it was held at the palm, through the fingers: it leaves the glass with its sound now, and
       the home film opens on it set down on his desk) */
    function takeHome() {
      if (cntStep() !== 'bag' || !cntOk()) return false;
      cntBusy = true; if (kit) kit.objective(null);
      setShow(cntLive.bagSet, false, true);
      sfxAt('k5baglift', 1.0, ...atCnt(CNT));                    // (v24.3: the bag lifted off the glass — a clink and its paper)
      after(1.0, () => {
        if (kit) kit.setPhase('care');
        const done = () => { if (alive) { careResume(''); toWorld('R', false, 'care'); } };
        if (!kit || !kit.film || !kit.film('home', { onDone: done })) done();
      });
      return true;
    }
    /* a Continue (or a first arrival): the counter exactly as its receipts say — the things on the glass, the box out and
       playing once the shy one is met — and the beat still owed, never one already said */
    function counterResume(tagStr) {
      cntDone.clear();
      for (const r of String(tagStr || '').split(',')) if (CNT_ORDER.includes(r)) cntDone.add(r);
      cntBusy = false; cntLive.helloOn = false; cntLive.lean = null; cntLive.view = null; cntLive.ownerLook = 0; cntLive.lookPt = null;
      cntLive.opened = cntDone.has('yin');
      const packedUp = cntDone.has('vow');
      setShow(cntLive.bundleSet, !cntLive.opened, true);
      setShow(cntLive.clothSet, cntLive.opened && !packedUp, true);
      for (const S of cntLive.kidSet) setShow(S, cntLive.opened && !packedUp, true);
      const boxOut = cntDone.has('m.shy') && !packedUp;
      setShow(cntLive.boxSet, boxOut, true);
      cntLive.boxOpen = cntLive.boxOpenTo = boxOut ? 1 : 0; cntLive.lull = false; cntLive.windT = 0;
      if (boxOut) startLull();
      setShow(cntLive.cardSet, cntDone.has('give') && !packedUp, true);
      setShow(cntLive.penSet, cntDone.has('give'), true);
      setShow(cntLive.bagSet, packedUp, true);
      phase = 'counter';
      /* (CP13, the save lens: a Continue put him where the save was taken — mid-lean over the glass during the touch —
         and rooted him there; the counter is played from one mark) */
      yaw.position.x = S_SPAWN.x; yaw.position.z = S_SPAWN.z;
      if (kit) kit.root(true);
      cntSave();
      const s = cntStep();
      /* a Continue looks where the play-through looks at that order: down onto the three once the cloth is open, up to the
         owner for the promise and the bag (by photograph, on a phone: at the spawn's own look the three sat behind his hand
         and the card's "!" in the frame's corner) */
      if (cntLive.opened && !packedUp && s !== 'vow') { yaw.rotation.y = clothYaw(); pitch.rotation.x = CNT_LOOK; }
      if (s === 'vow' || s === 'bag') { yaw.rotation.y = ownerYaw(); pitch.rotation.x = promisePitch(); }
      if (s === 'hello') { objectiveFor('counter'); counterHello(); return; }
      if (s === 'give') { cntBusy = true; objectiveFor('counter'); giveBeat(); return; }
      objectiveFor('counter');
    }

    /* -------------------------------------------------------- the room (CP2)
       CP6 plays the offerings, CP7 the question and the openings (§4.2–§4.6). Here, the mat and the decision. */
    let seated = false;
    function sitDown(resumed) {
      seated = true;
      if (!resumed) sfxAt('k5mat', 0.9);                     // (v24.3: the reeds under him as he sits)
      yaw.position.x = MAT.x; yaw.position.z = MAT.z;
      if (kit) {
        kit.root(true);
        kit.pose('lying', { y: 0.90, yaw: -Math.PI / 2, span: 0.9, pitchLo: -0.6, pitchHi: 0.5, secs: resumed ? 0.05 : 0.9 });
      }
    }
    function openDecision() {
      decOpen = true;
      if (getState() === 'play') startDecision();
    }

    /* ------------------------------------------------------- the decision */
    const _ndc = new THREE.Vector3();
    const INTERACT_R = 2.4;
    const PILE_POS = new THREE.Vector3((ALTAR.x0 + ALTAR.x1) / 2, 0, (ALTAR.z0 + ALTAR.z1) / 2);   // the altar
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const pileLive = () => decOpen && phase === 'decide' && worldOf(yaw.position.x) === 'R';
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, ALTAR.top + 0.2, PILE_POS.z).project(camera); }
    function pileInView() {
      if (!pileLive()) return false;
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 1.1 && Math.abs(n.y) < 1.1;
    }
    function pointerHitsPile() { return pileLive() && pileDist() < INTERACT_R; }
    function interactPile() {
      if (!pileLive()) return false;
      startDecision();
      return true;
    }

    /* ------------------------------------------------------------- hotspots
       Anchors on the thing itself (the v7.5 law); the counter's are PRESSED, never timed — the reticle on the thing and a
       press, or a tap on the thing (`hits`) or its mark (v21.9's pressAim; e3c4's tapBox) */
    const _tapRay = new THREE.Raycaster(), _tapPtr = new THREE.Vector2(), _tapHit = new THREE.Vector3();
    const tapBox = (x0, y0, z0, x1, y1, z1) => {
      const bb = new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1));
      return (cx, cy) => {
        camera.updateMatrixWorld();
        _tapPtr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
        _tapRay.setFromCamera(_tapPtr, camera);
        return !!_tapRay.ray.intersectBox(bb, _tapHit);
      };
    };
    const cntAt = (x, z) => ({ x: SX + x, z });
    const hotspots = [
      { id: 'bundle', pos: { ...cntAt(CNT.x, CNT.z), y: CNT.y + 0.1 }, radius: 2.6, aim: 0.22, pressAim: true, markY: 0.22, prompt: W.hotBundle,
        hits: tapBox(SX + CNT.x - CNT.w / 2, CNT.y - 0.01, CNT.z - CNT.l / 2, SX + CNT.x + CNT.w / 2, CNT.y + 0.3, CNT.z + CNT.l / 2),
        enabled: () => cntStep() === 'look' && cntOk(), onInteract() { return lookBundle(); } },
      ...KIDS.map((K, i) => ({
        /* (v24.7, Chad: "it took me some time to find the zone that triggers the label to come up" — at 0.14 rad each one's
           label came up only within 8° of his middle, and from where he stands the three are 13° apart, so a look at the
           cloth, a head or a "!" with any slack named nobody. At 0.30 the cones overlap, and the engine gives a look inside
           two to the nearer one: any look within 17° of the three names the child it is nearest) */
        id: 'kid_' + K.key, pos: { ...cntAt(CNT.x, CNT_Z[i]), y: CNT.y + K.h * 0.55 }, radius: 2.6, aim: 0.30, pressAim: true,   // (v24.2, L1-5: its "!" sat 0.14–0.17 rad off a 0.09 cone; overlapping cones go to the nearer)
        markY: K.h * 0.45 + 0.03, prompt: W['hot' + K.key[0].toUpperCase() + K.key.slice(1)],   // (v24.2, L5-3: 4 cm lower — at +0.07 each "!" stood 0.142–0.164 off its own 0.14 cone; at +0.03, 0.105–0.128, the next one's 0.198 away)
        hits: tapBox(SX + CNT.x - 0.08, CNT.y - 0.01, CNT_Z[i] - 0.085, SX + CNT.x + 0.08, CNT.y + K.h + 0.03, CNT_Z[i] + 0.085),
        enabled: () => cntStep() === 'meet' && !cntDone.has('m.' + K.key) && cntOk(), onInteract() { return meetKid(K); } })),
      { id: 'card', pos: { ...cntAt(CNT_CARD.x, CNT_CARD.z), y: CNT.y + 0.01 }, radius: 2.6, aim: 0.2, pressAim: true, markY: 0.05, prompt: W.hotCard,   // (CP13: at 0.16 its "!" stood on the shy one's chest behind it)
        hits: tapBox(SX + CNT_CARD.x - 0.07, CNT.y - 0.01, CNT_CARD.z - 0.06, SX + CNT_CARD.x + 0.07, CNT.y + 0.05, CNT_CARD.z + 0.06),
        enabled: () => cntStep() === 'card' && cntOk(), onInteract() { return readCard(); } },
      /* (the promise and the bag answer a tap on their mark as the others here do — `pressAim`: by photograph, on a phone a
         tap on the bag's "!", which floats over its handles, pressed nothing) */
      { id: 'promise', pos: { ...cntAt(OWN.x, OWN.z), y: 1.38 }, radius: 3.0, aim: 0.3, pressAim: true, markY: 0.4, prompt: W.hotPromise,
        hits: tapBox(SX + OWN.x - 0.3, 0.95, OWN.z - 0.35, SX + OWN.x + 0.3, 1.8, OWN.z + 0.35),
        enabled: () => cntStep() === 'vow' && cntOk(), onInteract() { return promise(); } },
      { id: 'bag', pos: { ...cntAt(CNT.x, CNT.z), y: CNT.y + 0.16 }, radius: 2.6, aim: 0.25, pressAim: true, markY: 0.24, prompt: W.hotBag,
        hits: tapBox(SX + CNT.x - 0.1, CNT.y - 0.01, CNT.z - 0.15, SX + CNT.x + 0.1, CNT.y + 0.42, CNT.z + 0.15),
        enabled: () => cntStep() === 'bag' && cntOk(), onInteract() { return takeHome(); } },
      /* PLAY I (CP6): their water (the jug), their drinks (the bag on the desk), each drink's place, their incense (the
         packet), each one's sand; all `pressAim` with `hits`, as the counter's are */
      { id: 'jug', pos: { x: ROW.mid, y: ALTAR.top + 0.08, z: ALTAR.z0 + 0.08 }, radius: 1.8, aim: 0.25, pressAim: true, markY: 0.16, prompt: W.hotJug,
        hits: tapBox(ROW.mid - 0.06, ALTAR.top, ALTAR.z0 + 0.02, ROW.mid + 0.06, ALTAR.top + 0.14, ALTAR.z0 + 0.14),
        enabled: () => careStep() === 'water' && careOk(), onInteract() { return pourWater(); } },
      /* (v24.2, L1-2: reaches measured from where each order leaves him — the bag 2.07 m after the first drink and 2.33
         after the second, the packet 2.44 after the third, the shy one's place 1.61 and the little one's 1.86 from
         STAND_UP, his sand 1.72: their "!" stood in his view out of reach, and a tap on it did nothing. The press
         seats or kneels him itself, so a longer reach costs nothing) */
      { id: 'drinks', pos: { x: DESK_AT.bag[0], y: DESK.top + 0.15, z: DESK_AT.bag[1] }, radius: 2.8, aim: 0.3, pressAim: true, markY: 0.22, prompt: W.hotDrinks,
        hits: tapBox(DESK_AT.bag[0] - 0.12, DESK.top, DESK_AT.bag[1] - 0.12, DESK_AT.bag[0] + 0.12, DESK.top + 0.36, DESK_AT.bag[1] + 0.12),
        enabled: () => careStep() === 'drink' && careOk(), onInteract() { return atDeskDrink(); } },
      ...KIDS.map((K, i) => ({
        /* (its mark over his head, CP13 — the play's vision review: at the runner's height it stood between two of them from
           where he stands, over the next one's shoulder; and raised over the drink's place, 0.13 m before him and 0.06 to
           his left, it still stood a third of the way to the next one on a phone. Anchored on the child himself now — the
           tap box stays on the drink's place) */
        id: 'place_' + K.key, pos: { x: RISER.x, y: ALTAR.top + 0.1, z: ALTAR_Z[i] }, radius: 2.0, aim: 0.32, pressAim: true, markY: K.h + 0.1, prompt: W.hotPlace,   // (v24.2, L1-2/L1-5: in reach, and its "!" over his head inside its own cone)
        hits: tapBox(ROW.back - 0.06, ALTAR.top, ALTAR_Z[i] + 0.0, ROW.back + 0.06, ALTAR.top + 0.2, ALTAR_Z[i] + 0.12),
        enabled: () => careStep() === 'carry' && careLive.carry === i && careOk(), onInteract() { return placeDrinks(i); } })),
      { id: 'packet', pos: { x: DESK_AT.packet[0], y: DESK.top + 0.08, z: DESK_AT.packet[1] }, radius: 2.8, aim: 0.3, pressAim: true, markY: 0.16, prompt: W.hotPacket,
        hits: tapBox(DESK_AT.packet[0] - 0.13, DESK.top, DESK_AT.packet[1] - 0.08, DESK_AT.packet[0] + 0.13, DESK.top + 0.08, DESK_AT.packet[1] + 0.08),
        enabled: () => careStep() === 'light' && careOk(), onInteract() { return atDeskIncense(); } },
      ...KIDS.map((K, i) => ({
        id: 'sand_' + K.key, pos: { x: ROW.mid, y: ALTAR.top + 0.06, z: ALTAR_Z[i] }, radius: 2.0, aim: 0.16, pressAim: true, markY: 0.12, prompt: W.hotBowl,
        hits: tapBox(ROW.mid - 0.05, ALTAR.top, ALTAR_Z[i] - 0.05, ROW.mid + 0.05, ALTAR.top + 0.08, ALTAR_Z[i] + 0.05),
        enabled: () => careStep() === 'stick' && i === nextStick() && careOk(), onInteract() { return giveSticks(i); } })),   // (v29.1: one press, at the first still owed)
      /* (a tap on the rug or on its mark sits him, as a press does — by photograph, a phone's tap on the "!" pressed
         nothing — and stepping onto it does too: careFrame) */
      ...KIDS.map((K, i) => ({
        id: 'open_' + K.key, pos: { x: RISER.x, y: ALTAR.top + ALTAR.riser + K.h * 0.6, z: ALTAR_Z[i] }, radius: 1.8, aim: 0.22, pressAim: true, markY: 0.14, prompt: W.hotOpen,
        hits: tapBox(RISER.x - 0.08, ALTAR.top + ALTAR.riser, ALTAR_Z[i] - 0.08, RISER.x + 0.08, ALTAR.top + ALTAR.riser + K.h, ALTAR_Z[i] + 0.08),
        enabled: () => OPEN_I[phase] === i && seated && openOk(), onInteract() { return openPress(i); } })),
      /* (v24.2, L5-3: its aim point was at the SEATED eye, 0.9 — looking down at the rug from standing was 0.36–0.39 off a
         0.35 cone, and the look the game hands him by the desk 0.495 off; on the rug now, the "!" where it always was, 0.6) */
      { id: 'mat', pos: { x: MAT.x, y: 0.35, z: MAT.z }, radius: 1.6, aim: 0.35, pressAim: true, prompt: W.hotMat, markY: 0.25,
        hits: tapBox(MAT.x - 0.32, 0, MAT.z - 0.5, MAT.x + 0.32, 0.06, MAT.z + 0.5),
        enabled: () => (phase === 'sit' || phase === 'open3') && !seated && quiet() && !openLive.busy && !careBusy,   // (v24.2, L1-6: as its handler asks)
        onInteract() { return phase === 'open3' ? sitAgain() : sitWithThem(); } }
    ];
    for (const h of hotspots) { const en = h.enabled; h.enabled = () => !wDark && (!en || en()); }   // none under an arrival's black

