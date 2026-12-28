    /* ------------------------------------------------- the chapter clock */
    const PHASES = ['arrive', 'called', 'consult', 'items', 'work', 'storm', 'decide'];   // (v24.9: no 'wait' — the queue went)
    let phase = 'arrive';
    let booted = false, preplaced = '';
    const dayClock = { t: 0 };
    let lastWall = 0, pausedAt = 0;                       // (v24.5: pausedAt, when a panel stopped the clock — L3-4)
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();

    const speak = { until: 0, pending: null, voiceTo: 0 };      // (v24.5: voiceTo, where the voice itself ends — L3-4)
    function speakReset() { speak.until = 0; speak.pending = null; speak.voiceTo = 0; }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length, a line whose
       bytes have not landed is held a moment (v8.0) and then spoken silently — so a beat chained on a line's start never
       stops the chapter */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = () => { speak.voiceTo = dayClock.t + (SECS[name] || 2.5); speak.until = speak.voiceTo + 0.25; heard.add(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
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
    function queueFn(fn) { lineQ.push({ fn }); }
    function queueGap(gap) { lineQ.push({ gap }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ.shift();
      if (q.fn) { q.fn(); return; }
      if (q.gap) { speak.until = dayClock.t + q.gap; return; }
      sayLine(q.name, q.vol, q.onStart, q.pan);
    }

    /* ------------------------------------------------------------ the phases */
    const W = DATA.words;
    /* the boundaries sit 60 m off each set (the shop and its corridor span ±12 m, the room ±3 m): O5's wide stands at
       x −130 on the dyke road and was counted the shop's, so on a phone the paddies and the storm dome were never drawn
       and the shot was six seconds of flat purple (CP9, by photograph) */
    function worldOf(x) { return x > 190 ? 'R' : x < -375 ? 'T' : x < -190 ? 'S' : 'C'; }
    let worldRun = 0;
    let wDark = false;
    let decOpen = false;
    function setPhase(p, tag, opts) {
      phase = p;
      /* from the door on, whether he asked Pong rides every bookmark (~ask), so a Continue in the room banks the right
         note at the decision and the endings' book says what he learned (v24.9: it lived in the stock book's pages) */
      if (p !== 'arrive' && play.asked.has('pong')) tag = (tag || '') + '~ask';
      if (kit) kit.setPhase(tag ? p + ':' + tag : p);
      objectiveFor(p, opts);
    }
    /* the orders (§4.2–§4.4). `opts.complete === false` where the change is not his doing, so the HUD never
       congratulates him for something he did not do (the v8.7 lie) */
    function objectiveFor(p, opts) {
      if (!kit) return;
      if (wDark) { kit.objective(null, { complete: false }); kit.waypoint(null); return; }
      let o = null, wp = null;
      if (p === 'arrive') o = play.greeted ? null : W.objFollow;
      /* (v24.24, L3-1: "Go in" and its marks wait for Pong at the steps — the door is offered only once he is there (v24.9),
         and the order, up with his "Come, come", had nothing marking the door for the six seconds of his walk) */
      else if (p === 'called') { if (play.pongAtDoor) { o = W.objGoIn; wp = { x: RDOOR.x, y: 1.9, z: RDOOR.z - 0.5 }; play.doorWp = true; } }   // (the frame takes it off while the door's own mark shows — L5-13)
      else if (p === 'consult') o = play.kneeling ? null : W.objKneel;
      else if (p === 'items') o = play.offerOn && !play.offered ? W.objOffer : null;
      else if (p === 'work') o = play.signsOn ? W.objWatch.replace('{n}', String(play.signs.size)) : null;   // (v24.24, L3-3: not over the lines it waits on)
      kit.objective(o, opts);
      if (p !== 'arrive') kit.waypoint(wp);
    }
    let lookName = 'YARD0', hushAt = -1;                 // the light's preset now, and when the storm's hush began (the beds')
    function look(name, secs = 0) {
      if (kit) kit.daylight(PRESETS[name] || null, secs);
      domeTint(name, secs);
      lookName = name;
    }

    /* ------------------------------------------------------- between worlds (e3c5's toWorld) */
    function placeIn(w) {
      if (w === 'R') { yaw.position.x = R_ARRIVE.x; yaw.position.z = R_ARRIVE.z; yaw.rotation.y = R_ARRIVE.ry; pitch.rotation.x = -0.12; }
      else { yaw.position.x = DATA.spawn.x; yaw.position.z = DATA.spawn.z; yaw.rotation.y = DATA.spawn.rot; pitch.rotation.x = 0; }
      if (kit) { look(w === 'R' ? 'ROOM' : 'YARD0', 0); kit.pose('standing', { secs: 0.05 }); }
    }
    function toWorld(w, resumed, at, tag) {
      const run = ++worldRun;
      const cold = resumed && preplaced === w;
      if (kit) { kit.root(false); kit.presence(0); if (!cold) kit.fade(1, 0.01); }
      if (!cold) placeIn(w);
      wDark = !cold;
      setPhase(at || (w === 'R' ? 'consult' : 'arrive'), tag);
      const warmed = !cold && kit && kit.warm ? kit.warm() : Promise.resolve(0);
      warmed.then(() => {
        if (run !== worldRun || !alive) return;
        wDark = false;
        if (kit && !cold) kit.fade(0, 0.8);
        objectiveFor(phase);
      });
    }
    function openDecision() {
      decOpen = true;
      if (getState() === 'play') startDecision();
    }

    /* ------------------------------------------------------- the decision: the master, in the room */
    const _ndc = new THREE.Vector3();
    const INTERACT_R = 3.2;
    const PILE_POS = new THREE.Vector3(RX + MASTER.x, 0, MASTER.z);
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const pileLive = () => decOpen && phase === 'decide' && worldOf(yaw.position.x) === 'R';
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, 1.0, PILE_POS.z).project(camera); }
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

    /* ================================================================ THE PLAY (CP8, §4.2–§4.6)
       P1 arrive → P2 wait (ASK: the three in the sala, then Pong; THE QUEUE IS TIME) → P3 called → P4 consult (the mat,
       the wai, the day he was born, the reading) → P5 items (the tray, the teacher's offering) → P6 work (the chant; the
       four signs, each written in the ledger) → P7 storm (WHAT CHANGED?) → decide. Every beat on the chapter clock (wall
       time, v7.1); every line through the queue, one voice at a time; each beat's receipt in the phase string, so a
       Continue lands where a reload would (§10.1). */
    const play = {
      run: 0,                         // a token: a callback from before a reset finds it changed and does nothing
      asked: new Set(), busy: false,                // (v24.9: the one question, to Pong at the door — no queue, no number)
      greeted: false, tree: false, pongAtDoor: false, calledAt: 0, slateAt: 0,   // (calledAt: the chapter clock when the door was ordered; slateAt: his chalk going on, v24.24)
      item: '', offerOn: false, offered: false,         // (v24.9: no birthday pick — the slate is written without one)
      signs: new Set(), signsOn: false, herSeen: false, breathNext: 0, gestNext: 0, chantNext: 0,
      clothSeen: false, gestSeen: false, gustNext: 0,          // (v24.5: the cloth has breathed, his hands have moved — L1-5; the draught — L1-2)
      kneeling: false, turning: null, called: false,
      drone: null,                    // the storm's drone while it sounds (its source, to be ramped down)
      chants: []                      // the master's chant as it sounds (CP13: never stopped, it ran on through the hush)
    };
    /* THE SOUNDS PLAY ASKS FOR, warmed so the first of each is heard (CP13: nothing here was ever warmed — the first
       chant, the drone, the match and the tube were silent, and a cold line was spoken without its voice after 1.6 s).
       The yard's and the room's from the start (short lines, about 25 MB decoded); the work's and the storm's — the
       24 s chant, the 43 s drone — once he is called in, and on any Continue into the room */
    /* (v24.9: the yard straight in — the queue's calls, the three in the sala, the board's marker and the stock book's
       pages are gone from play; the birthday pick from the room) */
    const WARM_YARD = ['pg1come', 'pn1ready', 'pn1water', 'q1water', 'w4water', 'q1pg1', 'pg1me', 'q1nobody', 'pg1go', 'q1tree',
      'pg1tree', 'w4dog', 'w4sandals'];
    const WARM_ROOM = ['w4kneel', 'fm1hello', 'q1wai', 'fm1shop', 'pg1shop', 'q1shop', 'pg1th1', 'fm1good', 'pg1good',
      'fm1hm', 'fm1read', 'pg1read', 'q1short', 'w4tray', 'pn1tray', 'pg1items', 'fm1items', 'pg1nk', 'pg1tk', 'pg1py',
      'pg1offer', 'w4envelope', 'fm1anu', 'fm1eyes', 'pg1eyes', 'w4match', 'w4barestep'];
    const WARM_WORK = ['fm1chant', 'fm1chant2', 'w4cloth', 'w4mala', 'q1smoke', 'q1cloth', 'q1shadow', 'q1her', 'w4tube',
      'pg1power', 'w4storm', 'w4thunder', 'w4crack', 'w4rainstop'];
    if (warmSounds) warmSounds(WARM_YARD.concat(WARM_ROOM));
    /* the rain built now too, hidden, so the loading curtain compiles its shader and uploads its buffers (v24.5, L4-3: built
       by its first call — on screen when he was sent to the door, or on a Continue's first frame there) */
    if (kit && kit.rain) kit.rain(0);
    const warmWork = () => { if (warmSounds) warmSounds(WARM_WORK); };
    /* the four endings' sounds, asked for as the storm begins (v24.5, L3 P3: the engine warms every scene at the decision,
       A's and B's ~330 s of audio first, so a quick pick of C on a slow phone could open on silence — the storm is half a
       minute of head start). Their names are read off the scenes themselves, run once against a recording stub (as
       chaptertest walks them), with each piece Pong may name in A */
    const warmEndings = () => {
      if (!warmSounds) return;
      const names = new Set(), noop = () => {};
      for (const item of ['nangkwak', 'phayant', 'takrut']) for (const sc of [scStill, scQuestion, scCertain, scEnough]) {
        const api = { sfx: (t, k) => names.add(k), sfxFade: noop, fade: noop, tr: noop, step: noop, rawK: (k) => k, phone: noop,
                      stage: { films: { begin: noop, frame: noop, end: noop }, play: { state: { item } } } };
        try { sc({ tracks: [], stings: [], keep: {} }, null, api); } catch (e) { /* a stub the scene outgrew: the engine's own warm still runs */ }
      }
      warmSounds([...names]);
    };
    /* a one-shot that waits for its bytes (a long sound decoded late is still the sound): tried now, then every tenth of a
       second of wall time for `wait` seconds; muted, it is not waited for */
    function sfxReady(name, vol, keep, wait = 3) {
      const run = play.run, t0 = wallNow();
      const go = () => {
        if (!live(run) || (soundOff && soundOff())) return;
        const s2 = worldSfx ? worldSfx(name, vol) : null;
        if (s2) { if (keep) keep(s2); return; }
        if (wallNow() - t0 < wait) setTimeout(go, 100);
      };
      go();
    }
    function chantStop(tau = 0.25) {
      for (const d of play.chants.splice(0)) {
        try { const t = d.context.currentTime; if (d.__g && tau > 0) { d.__g.gain.setTargetAtTime(0, t, tau); d.stop(t + tau * 6); } else d.stop(); } catch (e) {}
      }
    }
    const live = (run) => alive && run === play.run;
    const KNEEL_Y = RMC.EYE.y;                                       // his eye on the mat (§4.3)
    const faceMaster = () => Math.atan2(-(MASTER.x - CMAT.x), -(MASTER.z - CMAT.z));
    /* one line, its speaker on his talking take for the line's own length */
    function line(name, P, vol = 1) {
      queueLine(name, () => { if (P) personTalk(P, (SECS[name] || 2.5) * 0.92); subtitle(kit, name); }, vol);
    }
    function lines(list) { for (const [n, P] of list) line(n, P); }
    /* the receipt is the note (v7.3): a note that is banked is banked once, whatever a Continue replays */
    function bank(note) {
      if (!kit || !note) return;
      const got = kit.getConduct ? kit.getConduct().notes : [];
      if (!got.includes(note)) kit.conduct({ note, s: 0, a: 0 });
    }
    /* THE STOCK BOOK as the endings show it (v24.9: no page is written in play — Chad, of the nine note pages: "gather
       notes that are inconsequential?"): his own hand, built from what he did — under "Who is he?" Pong's answer if he
       asked for it, nothing if he never did; under "What I saw" the signs he noticed, as what they were */
    function bookEntries() {
      const out = [];
      if (play.asked.has('pong')) out.push({ page: 'who', text: W.ledPongF });
      for (const k of play.signs) if (SIGN[k]) out.push({ page: 'saw', text: W[SIGN[k][1]] });
      return out;
    }

    /* ---------------------------------------------------------------- the yard's props: the board */
    function boardSet(n) {
      if (yard.board) { drawQueueBoard(yard.board.canvas.getContext('2d'), 512, 224, n); yard.board.tex.needsUpdate = true; }
    }
    /* a person who goes in or out of sight does it where he cannot be watched doing it: hidden on the first frame his
       head is off the screen (or when he is in another world) */
    const _hv = new THREE.Vector3();
    function hideUnseen(P) { if (P) P.hideUnseen = true; }
    function unseenTick() {
      for (const P of people) {
        if (!P.hideUnseen || !P.group.visible) continue;
        P.group.getWorldPosition(_hv); _hv.y += 1.5;
        camera.updateMatrixWorld(); _hv.project(camera);
        const off = _hv.z > 1 || Math.abs(_hv.x) > 1.08 || Math.abs(_hv.y) > 1.08 || worldOf(yaw.position.x) !== 'C';
        if (off) { P.group.visible = false; P.hideUnseen = false; }
      }
    }

    /* ---------------------------------------------------------------- the routes (World C, metres; §4.1)
       The sala is a raised floor (0.32) with its steps at the front between x ±1.1 (a post stands at their top, x 0);
       the receiving room's door is at the top of its own three steps (RDOOR) and its dark doorway takes whoever walks in
       (the room's box hides them behind its front face). Everyone goes round the board and Pa Noi. */
    const ROUTE_OUT = [[7.9, -6.15], [7.9, -5.0], [6.4, -2.0], [4.6, 2.6], [1.9, 6.4], [0.7, 9.4], [0.4, 12.6]];

    /* ================================================================ P1 · ARRIVE (v24.9: STRAIGHT IN — Chad's call)
       Chad, 29 Oct: "is it really necessary to have the other customers there, to wait one by one for your turn, to
       gather notes that are inconsequential?" It was not: the queue took about three of the chapter's nine and a half
       minutes whichever way it was played, and the notes changed nothing later. Pong walks him in to Pa Noi; she greets
       them, gives water, and they go straight to the master's door, where ONE question can be put to Pong — the case
       file's lesson (who can vouch for him?) as a single act (docs/V24.9-E4C1-TIGHTER.md). */
    /* a fresh start of the chapter owns no piece and no page (CP13: the bag and the ledger outlive a replay — the bag adds
       a second piece and a Continue then picked the first): the three pieces are taken back, and the pages a v24.0–v24.8
       run of this chapter wrote go, the episode's others stay */
    const PIECES = ['nangkwak', 'takrut', 'phayant'];
    const OLD_PAGES = new Set(['who:joy', 'who:lim', 'who:sb', 'who:pong', 'who:read', 'saw:smoke', 'saw:cloth', 'saw:shadow', 'saw:her']);
    function freshRun() {
      if (!kit) return;
      if (kit.has && kit.take) for (const id of PIECES) { let n = 0; while (kit.has(id) && n++ < 8) kit.take(id); }
      if (kit.ledger && kit.ledger.set) {
        /* (v24.5, L2-5: only THIS chapter's pages — the book belongs to the episode) */
        const keep = kit.ledger.entries().filter(e => !OLD_PAGES.has(e.id));
        if (keep.length !== kit.ledger.entries().length) kit.ledger.set(keep);
      }
    }
    function arriveBegin() {
      setPhase('arrive');
      freshRun();
      look('YARD0', 0);
      boardSet(14);
      /* (v24.13) the yard's dog, seen now: it lifted its head as the pickup stopped (O7) and barks at the newcomers — the
         sound from where it lies, its mouth opened by the bark (dog.barkT0); awake while they come in */
      dog.lastNear = wallNow();
      after(3.4, () => {
        if (phase !== 'arrive' || !worldSfx) return;
        const rel = angTo(yaw.rotation.y, Math.atan2(-(DOG.x - yaw.position.x), -(DOG.z - yaw.position.z)));
        if (worldSfx('w4dog', 0.3, 1, Math.max(-0.9, Math.min(0.9, -Math.sin(rel) * 0.9)))) dog.barkT0 = wallNow();
      });
      after(0.9, () => {
        if (play.greeted) return;                  // (CP13: a Continue beside Pa Noi greets on the first frame; greet() walks him in)
        line('pg1come', cast.pong);
        queueFn(() => { if (!play.greeted || !cast.pong.walk) personWalk(cast.pong, ARRIVE_IN, { speed: 1.1, ry: 2.3, tag: 'in' }); });
      });
    }
    const ARRIVE_IN = [[3.3, 10.2], [2.4, 9.8], [0.9, 7.2], [1.6, 4.0], [2.25, 2.35]];   // (v24.5, L5-10: round the pickup's nose, not through it)
    /* Pa Noi greets them when he comes up to her (the waypoint is on Pong, then on her): the master is waiting; water
       first (hospitality, the first and the last); and Pong takes him on to the door */
    function greet() {
      if (play.greeted) return;
      play.greeted = true;
      if (kit) kit.objective(null);                // he followed Pong in: COMPLETE, and the next order comes with Pong's
      look('YARD1', 8);                            // the storm deck crosses the sun while she speaks
      line('pn1ready', cast.noi);
      queueFn(() => { if (worldSfx) worldSfx('w4water', 0.5); });    // the dispenser's tap into a paper cup (CP13)
      queueGap(0.5);                                                    // (v24.5, L3-8: a beat before she speaks again)
      line('pn1water', cast.noi);
      line('q1water', null);
      queueFn(() => calledBegin(false));
      /* Pong comes up beside them: on from his walk in if he is still on it, in from the gate if he never came (a
         Continue beside Pa Noi, CP13) */
      whenReady(cast.pong, (P) => { if (!(P.walk && P.walk.tag === 'in') && P.group.position.z > 4.2) personWalk(P, ARRIVE_IN, { speed: 1.1, ry: 2.3, tag: 'in' }); });
    }

    /* ================================================================ P2 · CALLED: to the door, and the one question */
    /* Pong waits BESIDE the steps, left of them and clear of the awning, turned to the yard: so the door and he are two
       things to look at — from the sala's corner they stand 9° apart on the screen, and his narrow cone (ask) lets the
       door have the badge whenever the reticle is on the door (the aimed spot wins a press, v21.9) */
    const PONG_DOOR = { x: 6.45, z: -5.05, ry: -0.34 };
    const PONG_TO_DOOR = [[4.4, 1.9], [6.0, -2.0], [PONG_DOOR.x, PONG_DOOR.z]];
    function calledBegin(resumed) {
      play.called = true;
      warmWork();
      setPhase('called', undefined, resumed ? { complete: false } : undefined);
      if (!resumed) {
        look('YARD2', 6);                          // the storm closing in as they go to the door
        line('pg1go', cast.pong);
      }
      /* Pong goes to the room's steps to take his sandals off, and waits there for him; the first drops.
         (v24.9, the play-through: the door waits for him. He has 9.5 m to walk and the player 8.6 m at 2.55 m/s, so at
         1.1 m/s anyone who followed "Go in" was through the door about five seconds before Pong reached the steps — and
         the one question, offered only while he stands there, was never seen. He walks brisker now (1.5, his take at
         1.15×), the door is offered once he is there, and his "!" and the door's appear together; yardFrame finishes
         his walk if it has not ended 20 s after the order, so the door can never stay shut) */
      play.calledAt = Math.max(dayClock.t, 0.001);
      whenReadyOr(cast.pong, (P) => {
        if (resumed) { personPut(P, PONG_DOOR.x, PONG_DOOR.z, PONG_DOOR.ry); P.seated = false; P.sitW = 0; pongAtSteps(); return; }
        personWalk(P, PONG_TO_DOOR, { speed: 1.5, ry: PONG_DOOR.ry, then: () => pongAtSteps() });
      }, () => pongAtSteps());        // (his model never came: his place is the door's, and he can still be asked)
      if (kit && kit.rain) kit.rain(0.12, { secs: resumed ? 0 : 4, len: 0.5 });   // (CP13: the engine's shape is (k, opts) — the ease and the length were dropped)
    }
    /* Pong is at the steps: the door is offered, and the order to go in goes up with its marks (v24.24, L3-1) */
    function pongAtSteps() { play.pongAtDoor = true; if (phase === 'called') objectiveFor('called'); }
    const doorLive = () => worldOf(yaw.position.x) === 'C' && phase === 'called' && !play.busy && play.pongAtDoor;
    /* ASK (§4.2, now one question): "who can genuinely vouch for him?" — the man who brought him has never been here
       either. Optional; asking pays two awareness once, its receipt in the bookmark of the same tick (~ask), before his
       own line, so a Continue never asks again (v24.5, L2-4) */
    const askOpen = () => phase === 'called' && play.pongAtDoor && !play.busy && !play.asked.has('pong') && worldOf(yaw.position.x) === 'C';
    function askPong() {
      if (!askOpen()) return false;
      play.busy = true;
      const run = play.run;
      /* (v24.5, Chad: "Are you telling me you dont see any problems with how pong head and neck turns?" — he turns his
         body to the one asking him, and his head looks the rest of the way) */
      queueFn(() => pongTurnTo(yaw.position));
      lines([['q1pg1', null], ['pg1me', cast.pong]]);
      queueFn(() => {
        if (!live(run)) return;
        play.asked.add('pong');
        if (kit) kit.award('awareness', 2);
        setPhase('called', undefined, { complete: false });
      });
      line('q1nobody', null);
      queueFn(() => { play.busy = false; });
      return true;
    }
    /* Pong, standing, turned toward a point in the world (his head looks the rest of the way) */
    function pongTurnTo(at) {
      const P = cast.pong; if (!P || !P.group || !P.group.parent) return;
      const p = P.group.parent.worldToLocal(_ptv.copy(at));
      P.turnTo = Math.atan2(p.x - P.group.position.x, p.z - P.group.position.z);
    }
    const _ptv = new THREE.Vector3();
    /* the takhian tree with its dresses (a folk custom, shown respectfully, never explained further) */
    function treeLook() {
      if (play.tree || play.busy) return false;
      play.tree = true;
      play.busy = true;                            // (v24.24, L3-2: the door, live inside his question, cut Pong's answer)
      line('q1tree', null);
      line('pg1tree', cast.pong);
      queueFn(() => { play.busy = false; });
      return true;
    }
    function enterRoom() {
      if (phase !== 'called' || play.busy) return false;
      lineQ.length = 0;                            // (CP13: Pong's yard line was carried into the room)
      /* (v24.5, L5-6: the yard's walks are finished as he goes in — a walk stops while its world is hidden, and Pong's to the
         steps came back, mid-yard, in the endings' yard shots) */
      for (const P of [cast.pong]) if (P && P.walk) {
        const W = P.walk, e = W.pts[W.pts.length - 1]; personPut(P, e[0], e[1], W.ry); if (W.then) W.then(); }
      if (kit && kit.rain) kit.rain(0);
      if (worldSfx) worldSfx('w4sandals', 0.7);
      toWorld('R', false, 'consult');
      consultBegin(false);
      return true;
    }

    /* ================================================================ P4 · THE READING (World R) */
    /* the client's mat: a glow on the floor, the engine's "!" over it; step into it, or press it, and he kneels (legs
       folded to one side, as a client does) facing the master */
    const matZone = (() => {
      const g = new THREE.Group(); g.position.set(CMAT.x, 0.03, CMAT.z); g.visible = false; g.userData.dyn = true; worldR.add(g);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), B({ color: 0xf2c46a, transparent: true, opacity: 0.2, depthWrite: false, fog: false }));
      disc.rotation.x = -Math.PI / 2; g.add(disc);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.38, 0.45, 40), B({ color: 0xffd98a, transparent: true, opacity: 0.8, depthWrite: false, fog: false,
                                                                                 blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.003; g.add(ring);
      const wave = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.45, 40), B({ color: 0xffd98a, transparent: true, opacity: 0.7, depthWrite: false, fog: false,
                                                                                blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      wave.rotation.x = -Math.PI / 2; wave.position.y = 0.005; wave.userData.moves = true; g.add(wave);
      g.userData.parts = { disc, ring, wave };
      return g;
    })();
    function zoneTick(now) {
      if (!matZone.visible) return;
      const { disc, ring, wave } = matZone.userData.parts, k = (now % 2) / 2;
      wave.scale.setScalar(1 + k * 0.9); wave.material.opacity = 0.7 * (1 - k);
      ring.material.opacity = 0.6 + 0.3 * Math.sin(now * 3.1); disc.material.opacity = 0.16 + 0.08 * Math.sin(now * 3.1);
    }
    /* a glide and a turn to a heading, the eye easing to its height (e3c2's) */
    const smooth = (u) => u * u * (3 - 2 * u);
    function turnTo(to, secs, o, done) {
      play.turning = { t: 0, from: yaw.rotation.y, to, secs, y: o.y, span: o.span, lo: o.lo, hi: o.hi, done,
                       pos: o.pos || null, p0: { x: yaw.position.x, z: yaw.position.z }, pitch: o.pitch, pt0: pitch.rotation.x };
    }
    function turnTick(wdt) {
      const T2 = play.turning; if (!T2) return;
      T2.t += wdt / T2.secs;
      const k = smooth(Math.min(1, T2.t));
      let d = T2.to - T2.from; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
      yaw.rotation.y = T2.from + d * k;
      if (T2.pos) { yaw.position.x = T2.p0.x + (T2.pos.x - T2.p0.x) * k; yaw.position.z = T2.p0.z + (T2.pos.z - T2.p0.z) * k; }
      if (T2.pitch != null) pitch.rotation.x = T2.pt0 + (T2.pitch - T2.pt0) * k;
      if (kit) kit.pose('lying', { y: T2.y, yaw: yaw.rotation.y, span: 0.02, pitchLo: Math.min(T2.lo, pitch.rotation.x - 0.01), pitchHi: Math.max(T2.hi, pitch.rotation.x + 0.01), secs: 0.9 });
      if (T2.t >= 1) {
        play.turning = null;
        if (kit) kit.pose('lying', { y: T2.y, yaw: T2.to, span: T2.span, pitchLo: T2.lo, pitchHi: T2.hi, secs: 0.05 });
        if (T2.done) T2.done();
      }
    }
    const KNEEL = { y: KNEEL_Y, span: 1.2, lo: -0.85, hi: 0.5 };
    function consultBegin(resumed) {
      play.kneeling = false;
      matZone.visible = true;
      herCtl.show(false);
      setPhase('consult');
    }
    function kneel(instant) {
      if (play.kneeling) return false;
      play.kneeling = true; matZone.visible = false;
      if (kit) kit.root(true);
      /* the order is done the moment he kneels (CP8, by photograph: "Kneel on the mat" stood over him kneeling through the
         whole greeting); a resume that kneels him puts it away without a COMPLETE */
      if (phase === 'consult') objectiveFor('consult', instant ? { complete: false } : undefined);
      if (!instant && worldSfx) worldSfx('w4kneel', 0.6);         // (CP13: a Continue kneels him without a sound)
      if (instant) {
        yaw.position.x = RX + CMAT.x; yaw.position.z = CMAT.z; yaw.rotation.y = faceMaster(); pitch.rotation.x = -0.06;
        if (kit) kit.pose('lying', { y: KNEEL.y, yaw: faceMaster(), span: KNEEL.span, pitchLo: KNEEL.lo, pitchHi: KNEEL.hi, secs: 0.05 });
        return true;
      }
      turnTo(faceMaster(), 1.0, Object.assign({ pos: { x: RX + CMAT.x, z: CMAT.z }, pitch: -0.06 }, KNEEL), () => greeting());
      return true;
    }
    function greeting() {
      const M2 = cast.master, PR = cast.pongR;
      if (kit && kit.pray) kit.pray(true, { secs: 0.8, y: -0.33 });         // the wai on arrival
      lines([['q1wai', null], ['fm1hello', M2]]);                         // the junior greets first; the senior returns it (research §1.4)
      queueFn(() => { if (kit && kit.pray) kit.pray(false, { secs: 0.9 }); });
      lines([['fm1shop', M2], ['pg1shop', PR], ['q1shop', null]]);
      queueFn(() => { if (PR.head && M2.head) PR.lookAt = M2.head; });       // Pong says it to the master in Thai
      line('pg1th1', PR);
      queueFn(() => { PR.lookAt = null; });
      lines([['fm1good', M2], ['pg1good', PR]]);
      /* (v24.9, Chad's call: no birthday pick — it changed nothing but the chalk on the slate) */
      queueFn(() => { slateBegin(); reading(); });
    }
    /* the master writes the matter on his slate in chalk — the amulet shop, ร้านพระ — with the small square of a
       reckoning under it */
    /* (v24.24, L6-5: since v24.9 — no birthday pick, whose panel hid the change — the chalk appeared whole in one frame, on a
       desktop in plain sight: now it goes on over 1.6 s as he says "Mm...", his head bowed to the slate — the matter's
       word, then the reckoning's grid, then its numbers (roomFrame draws it as `play.slateAt` runs) */
    function slateBegin() { play.slateAt = wallNow(); if (cast.master) cast.master.bow = 0.22; }
    function slateWrite(id, k = 1) {
      const S2 = room.slate; if (!S2) return;
      const x = S2.ctx, Wd = 256, Hd = 180;
      let sd = 4567; const rnd = () => (sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0) / 4294967296;   // (the same dust every time it is drawn)
      x.fillStyle = '#20262a'; x.fillRect(0, 0, Wd, Hd);
      for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(200,210,214,${(rnd() * 0.05).toFixed(3)})`; x.fillRect(rnd() * Wd, rnd() * Hd, 2, 1); }
      x.strokeStyle = 'rgba(232,236,236,0.85)'; x.fillStyle = 'rgba(236,240,240,0.92)';
      x.font = `bold 34px ${THAI_FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
      if (!id) { S2.tex.needsUpdate = true; return; }
      const kt = Math.min(1, k / 0.45), kg = Math.max(0, Math.min(1, (k - 0.45) / 0.35)), kd = Math.max(0, Math.min(1, (k - 0.8) / 0.2));
      if (kt > 0) { x.save(); x.beginPath(); x.rect(0, 0, Wd / 2 - 72 + 144 * kt, Hd); x.clip(); x.translate(Wd / 2, 40); x.rotate(-0.03); x.fillText('ร้านพระ', 0, 0); x.restore(); }
      x.lineWidth = 2.2;
      const gx = 78, gy = 72, gs = 33, nl = Math.round(8 * kg);
      for (let i = 0, li = 0; i <= 3; i++) {
        if (li++ < nl) { x.beginPath(); x.moveTo(gx + i * gs, gy); x.lineTo(gx + i * gs + (i % 2) * 1.5, gy + 3 * gs); x.stroke(); }
        if (li++ < nl) { x.beginPath(); x.moveTo(gx, gy + i * gs); x.lineTo(gx + 3 * gs, gy + i * gs + (i % 2) * 1.5); x.stroke(); }
      }
      x.font = `22px ${THAI_FONT}`;
      const digits = ['๑', '๒', '๓', '๔', '๕', '๖', '๗', '๘', '๙'];
      const start = 3, nd = Math.ceil(9 * kd - 1e-9);
      for (let n = 0; n < nd; n++) x.fillText(digits[(n + start) % 9], gx + (n % 3) * gs + gs / 2, gy + Math.floor(n / 3) * gs + gs / 2 + 1);
      S2.tex.needsUpdate = true;
    }
    function reading() {
      const M2 = cast.master, PR = cast.pongR, run = play.run;
      lines([['fm1hm', M2], ['fm1read', M2], ['pg1read', PR], ['q1short', null]]);
      queueFn(() => { if (live(run)) itemsBegin(false); });   // (v24.9: no page is written after it)
    }

    /* ================================================================ P5 · THE ITEMS */
    /* the tray Pa Noi brings: red lacquer on a short pedestal, set on the floor beside his mat — a small Phra Ngan (v29.1,
       R112: a Nang Kwak until then), a takrut on its cord, a pha yant folded — and, once he has given it, his envelope */
    const tray = (() => {
      const g = new THREE.Group(); g.position.set(0.5, 0, -0.42); g.rotation.y = -0.35; g.visible = false; g.userData.dyn = true; worldR.add(g);
      const mk = (geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); g.add(o); return o; };
      const lacq = M({ color: 0x7a1414, roughness: 0.32 }), gold = M({ color: 0xc89a3a, roughness: 0.35, metalness: 0.7 });
      mk(new THREE.CylinderGeometry(0.06, 0.09, 0.07, 18), lacq, 0, 0.035, 0);
      mk(new THREE.CylinderGeometry(0.2, 0.19, 0.022, 32), lacq, 0, 0.081, 0);
      mk(new THREE.TorusGeometry(0.2, 0.008, 6, 40), gold, 0, 0.094, 0).rotation.x = Math.PI / 2;
      const T = 0.093;
      /* the Phra Ngan's stand-in until its model lands (v4.7; v29.1, R112: it was a gilt Nang Kwak medallion): a dark cast
         medallion of him seated, his topknot bent over, on a red card */
      /* (v29.1, R115: Chad, "Do all of it", of "your own hand covers most of the Phra Ngan. Should I move it a few cm on the
         tray?") across to the tray's right edge, where the player's resting hand never comes over it as he looks down from
         his mat (tools/probes/traygrid.mjs: the near-left quarter, where it sat, is the one the hand covers); 1 cm clear of
         the takrut's cord and of the pha yant, inside the rim. It was at (-0.1, 0.03) */
      const nk = new THREE.Group(); nk.position.set(0.14, T, -0.02); g.add(nk);
      const card = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.004, 0.1), M({ color: 0xa81e22, roughness: 0.7 })); card.position.y = 0.002; nk.add(card);
      const med = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.005, 24), M({ color: 0x2a221e, roughness: 0.45, metalness: 0.7 })); med.position.set(0, 0.0065, 0.01); nk.add(med);
      const medT = (() => { const [c, x] = cnv(64); x.fillStyle = '#2a221e'; x.fillRect(0, 0, 64, 64); x.strokeStyle = '#a8673c'; x.lineWidth = 3;
        x.beginPath(); x.arc(32, 32, 28, 0, Math.PI * 2); x.stroke();
        x.beginPath(); x.arc(32, 24, 5, 0, Math.PI * 2); x.stroke();
        x.beginPath(); x.moveTo(30, 19); x.quadraticCurveTo(28, 9, 36, 8); x.stroke();
        x.beginPath(); x.moveTo(25, 46); x.quadraticCurveTo(25, 31, 32, 31); x.quadraticCurveTo(39, 31, 39, 46); x.stroke();
        x.beginPath(); x.moveTo(18, 50); x.quadraticCurveTo(32, 42, 46, 50); x.quadraticCurveTo(32, 56, 18, 50); x.stroke();
        return tex(done(THREE, c, false)); })();
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.023, 24), M({ map: medT, roughness: 0.45, metalness: 0.6 })); face.rotation.x = -Math.PI / 2; face.position.set(0, 0.0095, 0.01); nk.add(face);
      /* the takrut: a small dark metal roll on its cord */
      const tk = new THREE.Group(); tk.position.set(0.06, T, -0.07); g.add(tk);
      const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.06, 10), M({ color: 0x3a3430, roughness: 0.4, metalness: 0.8 })); roll.rotation.z = Math.PI / 2; roll.position.y = 0.008; tk.add(roll);
      const cord = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.0018, 4, 32), M({ color: 0x1a1a1a, roughness: 0.8 })); cord.rotation.x = Math.PI / 2; cord.position.set(0, 0.003, 0.02); cord.scale.set(1, 0.7, 1); tk.add(cord);
      /* the pha yant: a white cloth folded in four, the yant's red lines showing */
      const py = new THREE.Group(); py.position.set(0.07, T, 0.08); g.add(py);
      const yt = (() => { const [c, x] = cnv(64); x.fillStyle = '#f2ece0'; x.fillRect(0, 0, 64, 64); x.strokeStyle = '#a81e22'; x.lineWidth = 2;
        x.strokeRect(6, 6, 52, 52); x.beginPath(); x.moveTo(32, 10); x.lineTo(54, 50); x.lineTo(10, 50); x.closePath(); x.stroke();
        for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(14, 16 + i * 9); x.lineTo(28, 16 + i * 9); x.stroke(); }
        return tex(done(THREE, c, false)); })();
      const cloth2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.006, 0.08), [M({ color: 0xece4d4, roughness: 0.9 }), M({ color: 0xece4d4, roughness: 0.9 }),
        M({ map: yt, roughness: 0.9 }), M({ color: 0xece4d4, roughness: 0.9 }), M({ color: 0xece4d4, roughness: 0.9 }), M({ color: 0xece4d4, roughness: 0.9 })]);
      cloth2.position.y = 0.003; cloth2.rotation.y = 0.3; py.add(cloth2);
      /* his envelope, white, set across the tray's front */
      const env = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.003, 0.06), M({ color: 0xf6f4ee, roughness: 0.85 })); env.position.set(-0.04, T + 0.006, -0.1); env.rotation.y = 0.25; env.visible = false; g.add(env);
      g.userData.pieces = { nangkwak: nk, takrut: tk, phayant: py }; g.userData.env = env;
      /* (v24.17) the three pieces are Chad's own scans (masters/v24.15/make.sh; since v29.1 the first is the Phra Ngan made
         from real photographs, masters/v29.1/make.sh): a bronze Nang Kwak seated on her stepped
         base, a takrut with its metal caps and rings, a pha yant rolled with its yant showing — each the LIGHT cut here (a
         few centimetres on a tray: a phone draws nothing finer at this size), the full scan in the bag's own views
         (ITEM_DEFS, the amulet rule). Each is sized by its own box and set on the tray's top; the drawn piece stands until
         its scan lands (v4.7) */
      const real = (key, grp, size, axis, ry, rz) => parseOnce(key).then(({ scene: sc }) => {
        if (!alive) return;
        const m = sc.clone(true); m.rotation.set(0, ry, rz);
        m.updateMatrixWorld(true);
        const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3());
        m.scale.setScalar(size / sz[axis]); m.updateMatrixWorld(true); bb.setFromObject(m);
        m.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
        m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; if (key === 'e4nangkwak' || key === 'e4phrangan') bronzeLift(o); } });
        for (const c of [...grp.children]) c.visible = false;
        grp.add(m);
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
      /* (v29.1, R112) the Phra Ngan, 10 cm to the tip of his topknot (the Nang Kwak was 7.5 cm, and a third of his height is
         topknot): his face to the client on his mat, as hers was (atan2(-0.5, 0.42) less the tray's own -0.35) */
      /* (v29.1, R115) still facing the client on his mat, from where it now stands: atan2(-0.638, 0.391) less the tray's -0.35 */
      real('e4phrangan', nk, 0.1, 'y', -0.67, 0);
      real('e4takrut', tk, 0.066, 'x', 0, Math.PI / 2);          // lying along the tray, 6.6 cm
      real('e4phayant', py, 0.085, 'x', 0.3, 0);                 // the rolled cloth, 8.5 cm
      return g;
    })();
    const TRAY_W = () => new THREE.Vector3(RX + tray.position.x, 0.12, tray.position.z);
    function trayShow(on) { tray.visible = !!on; for (const k in tray.userData.pieces) tray.userData.pieces[k].visible = k !== play.item; tray.userData.env.visible = play.offered; }
    /* the view down onto the tray beside him, and back up to the master */
    const yawToTray = () => { const t = TRAY_W(); return Math.atan2(-(t.x - yaw.position.x), -(t.z - yaw.position.z)); };
    function lookTray(on, done2) {
      const KN = Object.assign({}, KNEEL);
      turnTo(on ? yawToTray() : faceMaster(), 0.8, Object.assign(KN, { pitch: on ? -0.62 : -0.06, lo: on ? -0.9 : KNEEL.lo }), done2);
    }
    function itemsBegin(resumed) {
      setPhase('items', play.item);
      if (resumed) {
        trayShow(true);
        if (play.item) { offerBegin(); return; }
        after(0.8, () => lookTray(true, () => chooseItem()));
        return;
      }
      /* Pa Noi comes through the curtained doorway with the tray */
      const NR = cast.noiR, run = play.run;
      const trayDown = (P) => {
        if (!live(run)) return;
        trayShow(true);
        if (worldSfx) worldSfx('w4tray', 0.6);
        queueGap(0.5);                                 // (v24.24, L2-2: the tray set down, heard before her "Please", not under it)
        line('pn1tray', P);
        if (P) queueFn(() => personWalk(P, [[1.75, -1.1], [2.07, -2.45]], { speed: 0.9, then: () => { P.group.visible = false; } }));
        lines([['pg1items', cast.pongR], ['fm1items', cast.master]]);
        queueFn(() => lookTray(true, () => chooseItem()));
      };
      whenReadyOr(NR, () => {
        if (!live(run)) return;
        NR.group.visible = true;
        personPut(NR, 2.07, -2.3, 0);
        personWalk(NR, [[1.75, -1.1], [0.92, -0.62]], { speed: 0.9, ry: -2.3, then: () => trayDown(NR) });
      }, () => after(1.2, () => trayDown(null)));   // her model never came: the tray is simply there, her voice from the doorway
    }
    function chooseItem() {
      const run = play.run;
      if (!kit || !kit.choose) return;
      kit.choose(['nangkwak', 'takrut', 'phayant'], { label: W.chooseLabel, title: W.chooseTitle }).then(id => {
        if (!live(run)) return;
        if (!id) { after(0.8, chooseItem); return; }
        play.item = id;
        if (kit.give) { kit.give(id); if (kit.urge) kit.urge(null); }
        if (kit.itemWarm) kit.itemWarm(id);                      // (v24.17) its full scan for the bag's views, fetched now in the background
        trayShow(true);
        bank(W['note_' + id]);
        setPhase('items', id);
        line({ nangkwak: 'pg1nk', takrut: 'pg1tk', phayant: 'pg1py' }[id], cast.pongR);
        offerBegin();
      });
    }
    function offerBegin() {
      line('pg1offer', cast.pongR);
      queueFn(() => { play.offerOn = true; objectiveFor('items'); });
    }
    function offer() {
      if (!play.offerOn || play.offered) return false;
      play.offerOn = false; play.offered = true;
      trayShow(true);
      if (worldSfx) worldSfx('w4envelope', 0.6);
      objectiveFor('items');
      queueGap(0.5);                                   // (v24.5, L3-8: the envelope heard before his blessing, not under it)
      line('fm1anu', cast.master);
      queueFn(() => lookTray(false, () => workBegin(false)));
      return true;
    }

    /* ================================================================ P6 · THE WORK: the chant and the four signs */
    /* the chant. Until v24.23 the homage and the Nang Kwak trade formula, chanted and captioned (§4.4); at v24.24 WHISPERED,
       with no words on screen (Chad, 1 Nov 2026: "change all of his chanting to something that cannot really hear and
       intelligible. So that he seem more yin and creepy. Like a whispering voice. But still in the same thai voice" —
       "Except for his creepy chanting, that part will not have any subtitles"); since v24.25 WORDLESS and no Buddhist
       chant at all ("The ajahn is supposed to be evil so he should not even chant proper buddhist chants and should be
       chanting something else"): meaningless syllables in his own whispered voice, laid three deep so no word can be made
       out (masters/v24.24/make.sh, layer.py). The room trembles under it (roomFrame). */
    function chantStart() {
      /* when it is heard to begin (v24.5, L3 P2: a Continue asks for the work's sounds on its first frame, and the chant can
         still be decoding) — muted, or not decoded within sfxReady's wait, it is counted from 3.1 s on */
      const run = play.run; let begun = false;
      const begin = () => { if (begun || !live(run) || phase !== 'work') return; begun = true; play.chantAt = wallNow(); };
      sfxReady('fm1chant', 0.8, d => { play.chants.push(d); begin(); });
      if (soundOff && soundOff()) begin(); else setTimeout(begin, 3100);
      play.chantNext = wallNow() + (SECS.fm1chant || 28);          // on WALL time (CP13: the chapter clock stops under a ledger page)
    }
    /* (v24.5: he holds a wai while the master chants over him, and through the storm — as he did when he came in, and as
       episode 3 chapter 1's blessing and Sak Yant hold it (Chad's rule there). The walking hand, out over the low table,
       covered the table's middle on a phone: the cup's second place, the change WHAT CHANGED? asks him to find first, was
       under it (photographed, v24.5's storm probe). Held low — the fingertips at the foot of the frame, e3c1's −0.37 —
       so the table is clear on both screens; let go as the chant ends) */
    function prayOn(now) { if (kit && kit.pray) kit.pray(true, { secs: now ? 0 : 1.2, y: -0.37 }); }
    /* (v24.5, L5-7: the covered bowl breathes only once the blessing has been chanted through — then so the captions'
       panel, up for 84 % of the chant, never stood over the bowl's dome on a phone. The chant has no captions since
       v24.24 and the bowl still waits for its end, so the first sign keeps its place in the work) */
    const chantOver = () => play.chantAt > 0 && wallNow() >= play.chantAt + (SECS.fm1chant || 28) + 0.4;
    function workBegin(resumed) {
      setPhase('work', [...play.signs].join(','));
      const go = () => {
        roomCtl.candles(true, resumed ? 0.01 : 1.6);
        if (!resumed && worldSfx) worldSfx('w4match', 0.6);
        cast.master.look = 0;                     // his eyes close for the chant
        chantStart();
        prayOn(resumed);
        roomCtl.rain(resumed ? 0.7 : 0.35, resumed ? 0.01 : 6);
        if (!resumed) after(12, () => { if (phase === 'work') roomCtl.rain(0.7, 18); });
        herCtl.at('door'); herCtl.show(true);
        play.signsOn = true; play.breathNext = dayClock.t + 8; play.gestNext = dayClock.t + 4;
        objectiveFor('work');
      };
      if (resumed) { go(); return; }
      lines([['fm1eyes', cast.master], ['pg1eyes', cast.pongR]]);
      queueFn(go);
    }
    /* each sign: what he says as he notices it, and what the endings' book says he saw (v24.9: no page in play) */
    const SIGN = { smoke: ['q1smoke', 'ledSmokeF'], cloth: ['q1cloth', 'ledClothF'], shadow: ['q1shadow', 'ledShadowF'], her: ['q1her', 'ledHerF'] };
    /* (v24.5, L1-5: the cloth's sign only once it has breathed, the shadow's once his hands have moved — offered from the
       work's first frame, "The cloth over the bowl moved" could be said before anything had) */
    const signOpen = (k) => phase === 'work' && play.signsOn && !play.busy && !play.signs.has(k) && worldOf(yaw.position.x) === 'R'
                            && (k !== 'her' || play.herSeen) && (k !== 'cloth' || play.clothSeen) && (k !== 'shadow' || play.gestSeen);
    function sign(key) {
      if (!signOpen(key)) return false;
      play.busy = true;
      const S2 = SIGN[key], run = play.run;
      /* she is gone as he turns to her (CP13: the doorway's cone is wider than her fade on a phone, so she could stand there
         through "No. There's no one.") — and back at the edge of sight after his line, while the work goes on */
      if (key === 'her') herCtl.show(false);
      line(S2[0], null);
      /* noticing it is the act (v24.9, Chad: no page to write — "gather notes that are inconsequential?"): two awareness,
         paid once, its receipt in the bookmark of the same tick */
      queueFn(() => {
        if (!live(run)) return;
        play.signs.add(key); play.busy = false;
        if (kit) kit.award('awareness', 2);
        /* (v24.5, L1-6: the fourth goes straight into the storm — its "4/4" order between two OBJECTIVE COMPLETEs was an
           empty beat) */
        if (play.signs.size >= 4) { stormBegin(false); return; }
        setPhase('work', [...play.signs].join(','));
        if (key === 'her' && phase === 'work') herCtl.show(true);
      });
      return true;
    }
    /* her place on the screen, for the sign's look-spot and the storm's fourth flash: wherever she stands now */
    const herPos = { x: RX + RMC.HER.door.x, y: 1.32, z: RMC.HER.door.z };
    function herPosSync() { const p = HER_SPOT(); herPos.x = RX + p.x; herPos.z = p.z; herPos.y = 1.32 + (onPlat(p) ? RMC.PLAT.top : 0); }

    /* ================================================================ P7 · THE STORM: WHAT CHANGED? */
    const chg = {
      cup: { id: 'cup', pos: { x: RX + RMC.CUP[0].x, y: RMC.LOWT.top + 0.06, z: RMC.CUP[0].z } },
      cloth: { id: 'cloth', pos: { x: RX + RMC.BOWL.x, y: RMC.LOWT.top + 0.13, z: RMC.BOWL.z } },
      /* (v24.5, L1-3: what visibly stops is the PENDULUM, ~100 px under the dial it was scored at — a tap on the stopped
         pendulum was a false tap. The whole clock counts now: anywhere along its dial-to-bob line, the miss ring on its case) */
      clock: { id: 'clock', pos: { x: RX + RMC.CLOCK.x, y: RMC.CLOCK.y1 - 0.34, z: RM.z0 + 0.1 },
               hits: (x, y) => segHit(x, y, [RX + RMC.CLOCK.x, RMC.CLOCK.y1 - 0.13, RM.z0 + 0.1], [RX + RMC.CLOCK.x, RMC.CLOCK.y1 - 0.56, RM.z0 + 0.1], 0.09) },
      her: { id: 'her', pos: herPos }
    };
    /* a screen point within `frac` of the screen's short side of the segment a→b, as projected now */
    const _sa = new THREE.Vector3(), _sb = new THREE.Vector3();
    function segHit(x, y, a, b, frac) {
      camera.updateMatrixWorld();
      _sa.set(a[0], a[1], a[2]).project(camera); _sb.set(b[0], b[1], b[2]).project(camera);
      if (_sa.z > 1 || _sb.z > 1) return false;
      const ax = (_sa.x + 1) / 2 * innerWidth, ay = (1 - _sa.y) / 2 * innerHeight, bx2 = (_sb.x + 1) / 2 * innerWidth, by = (1 - _sb.y) / 2 * innerHeight;
      const dx = bx2 - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1, u = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L2));
      return Math.hypot(x - (ax + dx * u), y - (ay + dy * u)) < frac * Math.min(innerWidth, innerHeight);
    }
    function stormBegin(resumed) {
      setPhase('storm');
      warmEndings();
      play.signsOn = false;
      roomCtl.rain(1, resumed ? 0.01 : 2.5);
      roomCtl.tube(false, !resumed);
      if (!resumed) sfxReady('w4tube', 0.55, null, 1);              // the tube flickers and dies with the power
      droneStop(0);
      after(resumed ? 0.05 : 1.7, () => look('DARK', resumed ? 0.01 : 0.5));
      /* (v24.24, L1-1: not on a Continue — the film follows at once with its own first flash and thunder, and the two doubled) */
      if (!resumed && kit && kit.lightning) kit.lightning({ power: 0.7, near: 0.25, thunder: 'w4thunder', vol: 0.8 });
      herCtl.at('door'); herCtl.show(true); herPosSync();
      if (resumed) prayOn(true);                    // (v24.5: a Continue into the storm kneels him in the wai the chant began)
      /* (v24.24, L2-2: he says it once the tube has died and the room is dark — said with the flicker, the reaction came
         before its cause, and the tube's own sound was lost under his voice) */
      if (!resumed) { queueGap(2.0); line('pg1power', cast.pongR); }
      /* he faces the master before the storm is shown to him (CP13: WHAT CHANGED? was played from wherever the fourth sign
         left his eyes); the film begins on exactly that view, so it is his eyes going on (v24.12) */
      queueFn(() => faceRoom(() => stormWatch()));
    }
    function faceRoom(done) {
      const d = Math.abs(angTo(yaw.rotation.y, faceMaster())) + Math.abs(pitch.rotation.x + 0.06);
      if (d < 0.02) { done(); return; }
      turnTo(faceMaster(), Math.min(1.0, 0.35 + d * 0.6), Object.assign({ pitch: -0.06 }, KNEEL), done);
    }
    /* THE STORM, WATCHED (v24.12, Chad: "the lightning game is way too hard" — and his pick of three replacements, "No
       game, just watch"). WHAT CHANGED? was a spot-the-difference memory test in 2.6 s flashes on a phone's screen: hard
       for eyesight and memory, not for the lesson, and the four signs had taught that lesson a minute before. The storm is
       a film now (films.frame 'storm', the stage draws it), and the hush and the decision come after it in play, as
       before. Refused while play is not running (the menu up on the frame it began), it waits for play */
    function stormWatch() {
      const run = play.run;
      const go = () => { if (live(run) && phase === 'storm') stormEnd(); };
      /* not over a black still lifting: a film begins on the black its caller has up and this one never lifts it — a
         Continue into the storm started it under the arrival's fade and played all of it black (photographed, phone) */
      if (kit && kit.getFade && kit.getFade() > 0.02) { after(0.2, stormWatch); return; }
      if (kit && kit.film && kit.film('storm', { onDone: go })) return;
      if (kit && kit.film && getState() !== 'play') { after(0.3, stormWatch); return; }
      go();                                        // (no film to play: the hush, the room as the storm leaves it — stormEnd)
    }
    /* the one low drone under the storm, from the film's first frame (CP13's from START); stopped with the rain (stormEnd) */
    function stormDrone() { droneStop(0); sfxReady('w4storm', 0.42, d => { if (phase === 'storm') play.drone = d; else try { d.stop(); } catch (e) {} }); }
    function droneStop(tau) {
      const d = play.drone; play.drone = null;
      if (!d) return;
      try { const t = d.context.currentTime; if (d.__g && tau > 0) { d.__g.gain.setTargetAtTime(0, t, tau); d.stop(t + tau * 6); } else d.stop(); } catch (e) {}
    }
    function stormEnd() {
      setPhase('storm', 'done');                   // the storm is over: a Continue from here lands on the decision (CP13)
      /* (v24.12: no note on the card — there is no game to have played; the room as the storm leaves it, whether the film ran
         to its end, was skipped or never played) */
      roomCtl.cup(1); roomCtl.clothShift(true); roomCtl.clock(false); herCtl.at('step'); herPosSync();
      roomCtl.rain(0, 0.25);                       // all at once
      droneStop(0.08);                             // and the drone with it
      chantStop(0.08); play.chantNext = 0;         // and the chant: he has stopped (CP13: it ran on under the decision)
      roomCtl.smokeStraight(true);                 // and every sign settles: the table's smoke goes straight up with the fan's air
      herCtl.show(false);
      if (worldSfx) worldSfx('w4rainstop', 0.7);
      after(0.5, () => look('HUSH', 2.8));
      cast.master.look = 1;                        // his eyes open: the kind face he had at the start
      if (kit && kit.pray) kit.pray(false, { secs: 1.4 });   // and his hands come down from the wai (v24.5)
      after(3.4, () => decideBegin(false));
    }

    /* ================================================================ DECIDE */
    function decideBegin(resumed) {
      /* whether he asked Pong: the bookmark carries it (~ask, v24.9); a save from v24.0–v24.8 carried it only in the stock
         book's pages, read here for it (only the yard's asks — who:read was written for everyone) */
      const askedAny = play.asked.size || (kit && kit.ledger && kit.ledger.entries().some(e => /^who:/.test(e.id) && e.id !== 'who:read'));
      bank(askedAny ? W.noteAsked : W.noteNeverAsked);
      setPhase('decide');
      if (resumed) after(0.6, openDecision); else openDecision();
    }

    /* ---------------------------------------------------------------- the frame's share */
    function playTick(now, wdt) {
      unseenTick();
      zoneTick(now);
      if (getState() !== 'play') return;
      turnTick(wdt);
      const inC = worldOf(yaw.position.x) === 'C', inR = worldOf(yaw.position.x) === 'R';
      if (phase === 'arrive' && inC && !play.greeted) {   // (CP13: after the greeting it came back over her for ten seconds)
        const P = cast.pong;
        if (P && P.ready && P.walk) kit.waypoint({ x: P.group.position.x, y: 2.0, z: P.group.position.z });
        else kit.waypoint({ x: cast.noi.group.position.x, y: 2.0, z: cast.noi.group.position.z });
        if (Math.hypot(yaw.position.x - cast.noi.group.position.x, yaw.position.z - cast.noi.group.position.z) < 3.4 && !play.greeted) { kit.waypoint(null); greet(); }
      }
      /* (v24.5, L5-13: the door's own "!" and the called waypoint stood ~48 px apart on a phone — one mark: the waypoint
         only while the door's mark is not drawn on the screen, which the engine does within 16 m) */
      if (phase === 'called' && inC && !wDark && kit && kit.waypoint) {
        const dp = _hv.set(RDOOR.x, 1.6, RDOOR.z - 0.5); camera.updateMatrixWorld(); dp.project(camera);
        const near = Math.hypot(yaw.position.x - RDOOR.x, yaw.position.z - (RDOOR.z - 0.5)) < 15.5;
        /* (v24.24, L3-1: the door's own mark is drawn only while the door is live — the same function decides both) */
        const wp = doorLive() && !(near && dp.z < 1 && Math.abs(dp.x) < 0.95 && Math.abs(dp.y) < 0.95);
        if (wp !== play.doorWp) { play.doorWp = wp; kit.waypoint(wp ? { x: RDOOR.x, y: 1.9, z: RDOOR.z - 0.5 } : null); }
      }
      if (phase === 'consult' && inR && !play.kneeling && matZone.visible && !wDark
          && Math.hypot(yaw.position.x - (RX + CMAT.x), yaw.position.z - CMAT.z) < 0.42) kneel(false);
      if ((phase === 'work' || phase === 'storm') && inR) {
        if (phase === 'work') {
          /* the cloth breathes now and then; his hands move over the mala, so his shadow can be seen to follow late */
          if (dayClock.t >= play.breathNext && chantOver()) { roomCtl.breathe(); if (worldSfx) worldSfx('w4cloth', 0.35); play.breathNext = dayClock.t + 9 + 5 * ((dayClock.t * 7.13) % 1);
                                              after(1.2, () => { play.clothSeen = true; }); }   // (v24.5, L1-5)
          /* (v24.5, L3-8: his hands move over the mala between lines — under one its beads were ducked to nothing) */
          if (dayClock.t >= play.gestNext && dayClock.t >= speak.until && !speak.pending) { personTalk(cast.master, 2.6); if (worldSfx) worldSfx('w4mala', 0.36); play.gestNext = dayClock.t + 7 + 4 * ((dayClock.t * 3.71) % 1);
                                              after(1.0, () => { play.gestSeen = true; }); }   // (v24.5, L1-5)
          /* (v24.5, L1-2: three signs written and she has not been seen — on a phone, whose frame is a third as wide, the
             doorway is 40° off the view the work gives and nothing else changes: the curtain in it stirs in a draught,
             heard from its side, every 11–15 s until he looks that way) */
          if (play.signs.size === 3 && !play.signs.has('her') && !play.herSeen && play.signsOn && !play.busy) {
            if (!play.gustNext) play.gustNext = dayClock.t + 5;
            else if (dayClock.t >= play.gustNext) {
              roomCtl.gust();
              const rel = angTo(yaw.rotation.y, Math.atan2(-(RX + RMC.CURT.x0 + 0.37 - yaw.position.x), -(RM.z0 - yaw.position.z)));
              if (worldSfx) worldSfx('w4cloth', 0.55, 0.85, Math.max(-0.9, Math.min(0.9, -Math.sin(rel) * 0.9)));
              play.gustNext = dayClock.t + 11 + 4 * ((dayClock.t * 5.17) % 1);
            }
          }
          if (!play.herSeen && (her.k > 0.45 || (cast.her && cast.her.failed))) play.herSeen = true;   // (CP13: her model failed — the doorway is still the sign)
          herPosSync();
        }
      }
    }

    /* ---------------------------------------------------------------- the hotspots */
    const near = (P, dy = 1.1) => ({ x: P ? P.group.position.x : 0, y: (P ? P.group.position.y : 0) + dy, z: P ? P.group.position.z : 0 });
    /* does the ground segment (ax, az)→(bx, bz) pass through the box { x0, x1, z0, z1 }? (a slab test) */
    function segBox(ax, az, bx, bz, B2) {
      let t0 = 0, t1 = 1;
      for (const [p, d, lo, hi] of [[ax, bx - ax, B2.x0, B2.x1], [az, bz - az, B2.z0, B2.z1]]) {
        if (Math.abs(d) < 1e-9) { if (p < lo || p > hi) return false; continue; }
        let u0 = (lo - p) / d, u1 = (hi - p) / d; if (u0 > u1) [u0, u1] = [u1, u0];
        t0 = Math.max(t0, u0); t1 = Math.min(t1, u1); if (t0 > t1) return false;
      }
      return true;
    }
    /* the one question, on Pong where he waits by the steps: a press on what is looked at (v21.9), in a cone narrow
       enough that the door beside him keeps the badge when the reticle is on the door (v24.9) */
    const askSpot = (Pf, prompt) => {
      const pos = { x: 0, y: 0, z: 0 };
      return { id: 'ask-pong', get pos() { const P = Pf(); const p = near(P, 1.15); pos.x = p.x; pos.y = p.y; pos.z = p.z; return pos; },
               radius: 4.2, aim: 0.16, pressAim: true, markY: 0.8, prompt, enabled: askOpen,   // (his "!" over his head: standing, 0.42 put it on his face)
               onInteract() { return askPong(); } };
    };
    /* (v24.24, Chad: "the four objectives are very hard to find, the trigger area is too small") a tap within 16 % of the
       screen's short side of a sign presses it — twice the old reach, a thumb's width on his phone — and it is the open sign
       NEAREST the finger that answers, so two wider circles never hand a tap to the wrong one (the engine takes the first
       spot that says yes) */
    const SIGN_TAP = 0.16;
    const signAt = (p) => { camera.updateMatrixWorld(); _hv.set(p.x, p.y, p.z).project(camera);
      return _hv.z < 1 ? [(_hv.x * 0.5 + 0.5) * innerWidth, (-_hv.y * 0.5 + 0.5) * innerHeight] : null; };
    const signHit = (key) => (x, y) => {
      let best = null, bd = Math.min(innerWidth, innerHeight) * SIGN_TAP;
      for (const k of Object.keys(SIGN_POS)) {
        if (!signOpen(k)) continue;
        const q = signAt(SIGN_POS[k]()); if (!q) continue;
        const d = Math.hypot(x - q[0], y - q[1]); if (d < bd) { bd = d; best = k; }
      }
      return best === key;
    };
    /* a tap on a spot's own "!" (or on the thing under it) presses it: the door and the tray answer a finger as the people
       do (CP8, the phone probe: the mark over the door took no tap — only the badge at the foot of the screen did) */
    const markHit = (posF, markY, frac = 0.09) => (x, y) => { const p = posF(); camera.updateMatrixWorld();
      return [p.y, p.y + markY].some((py) => { _hv.set(p.x, py, p.z).project(camera);
        return _hv.z < 1 && Math.hypot(x - (_hv.x * 0.5 + 0.5) * innerWidth, y - (-_hv.y * 0.5 + 0.5) * innerHeight) < Math.min(innerWidth, innerHeight) * frac; }); };
    const smokePos = { x: RX + RMC.INC.x - 0.09, y: RMC.LOWT.top + 0.3, z: RMC.INC.z + 0.06 };
    const clothPos = { x: RX + RMC.BOWL.x, y: RMC.LOWT.top + 0.15, z: RMC.BOWL.z };
    const shadowPos = { x: RX + 0, y: 1.62, z: WALL_Z };
    const SIGN_POS = { smoke: () => smokePos, cloth: () => clothPos, shadow: () => shadowPos, her: () => herPos };
    const hotspots = [
      askSpot(() => cast.pong, W.hotPong),
      { id: 'tree', pos: { x: CMP.TAKHIAN.x, y: 1.5, z: CMP.TAKHIAN.z + 0.9 }, radius: 12, aim: 0.22, pressAim: true, mark: false, prompt: W.hotTree,
        enabled: () => !play.tree && !play.busy && phase === 'called' && worldOf(yaw.position.x) === 'C'
                       && !segBox(yaw.position.x, yaw.position.z, CMP.TAKHIAN.x, CMP.TAKHIAN.z + 0.9, CMP.ROOMX),   // (CP13: offered through the room's walls)
        onInteract() { return treeLook(); } },
      { id: 'door', pos: { x: RDOOR.x, y: 1.6, z: RDOOR.z - 0.5 }, radius: 3.2, prompt: W.hotDoor,
        hits: markHit(() => ({ x: RDOOR.x, y: 1.6, z: RDOOR.z - 0.5 }), 0.55),
        enabled: () => doorLive(),   // (v24.9: not while Pong is being asked; offered once he stands at the steps — calledBegin)
        onInteract() { return enterRoom(); } },
      /* the glowing place on the floor IS the mat's mark (CP8, by photograph: the engine's "!" floated at chest height over
         it and read as a mark on the far wall; the anchor stays at 1.0 so the badge is offered from the door) */
      { id: 'mat', pos: { x: RX + CMAT.x, y: 1.0, z: CMAT.z }, radius: 2.2, prompt: W.hotMat, mark: false,
        enabled: () => worldOf(yaw.position.x) === 'R' && phase === 'consult' && !play.kneeling && !wDark,   // (v24.24, L3-4: not in the arrival's black)
        onInteract() { return kneel(false); } },
      { id: 'offer', get pos() { const t = TRAY_W(); return { x: t.x, y: 0.2, z: t.z }; }, radius: 2.2, prompt: W.hotOffer, markY: 0.22, anyView: true,
        hits: markHit(() => { const t = TRAY_W(); return { x: t.x, y: 0.2, z: t.z }; }, 0.22),
        enabled: () => worldOf(yaw.position.x) === 'R' && phase === 'items' && play.offerOn && !play.offered,
        onInteract() { return offer(); } },
      /* (v24.24: the aim cones wider — 0.17/0.15/0.30/0.24 rad, hard to find, Chad — where two now overlap the engine gives
         the press to the one the reticle is nearer, by fraction of its cone) */
      { id: 'sign-smoke', pos: smokePos, radius: 4, aim: 0.3, pressAim: true, mark: false, prompt: W.lookSmoke,
        hits: signHit('smoke'), enabled: () => signOpen('smoke'), onInteract() { return sign('smoke'); } },
      { id: 'sign-cloth', pos: clothPos, radius: 4, aim: 0.28, pressAim: true, mark: false, prompt: W.lookCloth,
        hits: signHit('cloth'), enabled: () => signOpen('cloth'), onInteract() { return sign('cloth'); } },
      { id: 'sign-shadow', pos: shadowPos, radius: 4, aim: 0.42, pressAim: true, mark: false, prompt: W.lookShadow,
        hits: signHit('shadow'), enabled: () => signOpen('shadow'), onInteract() { return sign('shadow'); } },
      { id: 'sign-her', pos: herPos, radius: 5, aim: 0.36, pressAim: true, mark: false, prompt: W.lookHer,
        hits: signHit('her'), enabled: () => signOpen('her'), onInteract() { return sign('her'); } }
    ];

