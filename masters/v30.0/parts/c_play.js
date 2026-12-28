    /* ================================================================ THE PLAY (masters/v30.0/parts/c_play.js: PLAY's, M6;
       the plan's 5 and 6, its 7; begun by WORDS as the skeleton's play, built by build 6)
       THE PHASES (the plan's 5: each a save; build 13 put CLOSE before them): close -> safe -> tug -> sit -> ask.
         close  CLOSING UP (build 13, R43: docs/V30.0-E5C2-STORY2.md beat 2): from inside the door, Darren behind the counter
                talking as he works: the two chairs still down put up on their tables, the two coffees picked up from the
                counter by the till, the amulet on the shelf there, Spirit Vision on Darren (the faint dark round him and the
                Phi's whisper, first heard), the coffees to his table; the film of the turn (`turn`) hands to safe
         safe   KEEP HIM SAFE (beat 2): Darren half-slumped on the bench, shaking. The orders one at a time, each a press:
                move the table away from him, get him lying on the floor (R20), check on him; then "Try to draw it out from his
                forehead.", a press at his forehead. Spirit Vision offered (the dark glow over him: c_cast.js, ctx.spiritAura;
                the murmur in the drone, his line once)
         tug    THE TUG OF WAR (beat 3, the plan's 6): the clock 10:14 to 10:57 across it; never won; ends when his strength
                is gone: the engine's own kind (`tug`, ENGINE's eighty-third seam) at the engine's numbers until PLAY tunes it
         sit    SIT WITH HIM (beat 6): get him some water (a press at the tap; the glass carried floating, no hand: R17), sit
                with him (a press at the chair): the confession, the amulet set on the table, the thread in Spirit Vision
         ask    the decision (the plan's 7), opened as the amulet is set down; opened again at the table after a step back
       A Continue lands at the START of its phase, and what was done rides the phase string ('safe:t,l': the table moved, him
       laid down). The phase string is the save's only receipt (v7.3).
       BETWEEN THE PHASES, the films (z_tail.js, FILMS): the opening before `safe`; THE CALL and THE TEACHING (beats 4 and 5)
       from the tug of war's end into `sit`. The next phase is BOOKED before its film begins (a film from play saves first:
       v21.1), so a game closed in the middle of a film comes back at the start of the phase the film hands to. */
    const W = DATA.words;
    const PHASES = ['close', 'safe', 'tug', 'sit', 'ask'];
    /* THE RECEIPTS a phase can carry on the phase string:
         close  a, b the two chairs up, k the coffees picked up (carried), m the amulet asked about, v Darren seen through
                Spirit Vision (the coffees set down ends the phase: the turn's film, `safe` booked before it)
         safe   t the table moved, l him laid on the floor, c him checked on, v Spirit Vision opened on him (an order since
                build 13: R38, R44)
         tug    (none: the event is one beat, and a Continue opens its brief again)
         sit    w the water brought, s sat with him (the confession heard, the amulet on the table)
         ask    e the thread seen through Spirit Vision (the question then opens; a Continue after it opens the question) */
    const RECEIPTS = { close: ['a', 'b', 'k', 'm', 'v'], safe: ['t', 'l', 'c', 'v'], tug: [], sit: ['w', 's'], ask: ['e'] };
    const play = { run: 0, busy: false, found: new Set() };
    let phase = null, booted = false, decOpen = false, lookName = 'CAFE';
    const live = (run) => alive && run === play.run;
    const myX = () => yaw.position.x, myZ = () => yaw.position.z;
    const distTo = (x, z) => Math.hypot(myX() - x, myZ() - z);

    function mark() { return (RECEIPTS[phase] || []).filter(c => play.found.has(c)).join(','); }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'close', f = new Set(tag.split(',').filter(Boolean));   // (build 13: a chapter-start save, no phase, begins at closing up)
      return { p, found: RECEIPTS[p].filter(c => f.has(c)) };
    }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }
    /* something done in this phase: its receipt and the save */
    function got(c) { play.found.add(c); saveMark(); }
    /* A PHASE BOOKED: the phase string says it from now, with nothing done in it yet; the order that was up is done, and
       the new phase's order waits for whatever hands off to it (v21.21) */
    function book(p) {
      phase = p; play.found = new Set();
      if (kit) { kit.setPhase(p + ':'); kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
      strain.urge = false;
    }

    /* ---------------------------------------------------------------- the light of each phase (the chapter's own presets) */
    const LOOK_OF = { close: 'CAFE', safe: 'CAFE', tug: 'CAFE', sit: 'CAFE', ask: 'CAFE' };
    function lookAt0(name, secs = 0) { lookName = name; worldLook(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || CAFE, secs); }

    /* ---------------------------------------------------------------- the chapter's clock and its one voice at a time
       (chapter 3's queue, as episode 4 and episode 5 chapter 1 copy it). The clock runs in play only, on wall time, so a
       panel stands it still while a voice plays on (v21.21); the line queue and every timer of the play run on it. */
    const dayClock = { t: 0 };
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();
    const speak = { until: 0, pending: null, voiceTo: 0 };
    function speakReset() { speak.until = 0; speak.pending = null; speak.voiceTo = 0; }
    const lineBusy = () => dayClock.t < speak.until || !!speak.pending || lineQ.length > 0;
    /* A LINE WHOSE TAKE HAS NOT LANDED IS SHOWN: its words at the foot of the screen for its length, under who says them */
    function showLine(name) {
      const L = LINES[name];
      if (!L || !kit || !kit.captions) return;
      kit.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.4, text: L[2], sub: WHO[L[0]] || '' }]);
    }
    /* WHO SAYS IT TALKS FROM THE LINE'S OWN START and rests after (v11.4), and looks at the lens */
    const SPEAKER = { ph: () => cast.pho, dr: () => cast.darren };
    function speakerStarts(name) {
      const L = LINES[name], f = L && SPEAKER[L[0]]; if (!f) return;
      const P = f(); if (!P || !P.ready || P.hidden) return;
      /* (build 13: standing behind his counter in `close`, Darren is never given his talk, which is a seated take: he only looks) */
      if (P.talkTake && !(P === cast.darren && phase === 'close')) { const fresh = P.cur !== P.talkTake && !(P.w[P.talkTake] >= 0.01); talk(P, SECS[name] || 2.5);
        if (fresh && P === cast.darren && P.acts[P.talkTake]) P.acts[P.talkTake].time = DTALK_FROM; }   // (R28: his talk begins where its head faces his front)
      gaze(P, 'lens', { secs: 0.7, reach: 0.7 });
      after((SECS[name] || 2.5) + 0.6, () => { if (P.gaze && P.gaze.target === 'lens') gaze(P, null, { secs: 1.0 }); });
    }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length; a line with no take
       yet (not in VOICED) is shown at once; a voiced line whose bytes have not landed is held a while and then shown, so a
       beat chained on a line never stops */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = (silent) => { speak.voiceTo = dayClock.t + (SECS[name] || 2.5); speak.until = speak.voiceTo + 0.25; heard.add(name); speakerStarts(name); FC52.say(name); if (silent) showLine(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if (!VOICED.has(name)) { start(true); return true; }
      if ((soundOff && soundOff()) || !worldSfx) { start(false); return true; }
      if (worldSfx(name, vol, 1, pan)) { start(false); return true; }
      speak.pending = { name, vol, start, pan, give: dayClock.t + 6.0 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (soundOff && soundOff()) { speak.pending = null; q.start(false); return; }
      if (dayClock.t > q.give) { speak.pending = null; q.start(true); return; }
      if (worldSfx(q.name, q.vol, 1, q.pan)) { speak.pending = null; q.start(false); }
      else speak.until = dayClock.t + 0.2;
    }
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
    /* a line of the script, by its key */
    function say(name) { if (!LINES[name]) console.warn('e5c2: no line ' + name + ' in the script'); queueLine(name); }
    /* (build 13: a line of Darren's heard from where he is, his voice panned to him; his own two places: behind his counter in
       `close`, before him on the bench or the floor after) */
    function sayDarren(name) { if (!LINES[name]) console.warn('e5c2: no line ' + name + ' in the script'); queueLine(name, null, 1, darrenPan()); }
    function darrenPan() { const P = cast.darren; if (!P || !P.group) return 0; return panTo(P.group.position.x, P.group.position.z); }
    /* THE PHI'S LANGUAGE AS A VOICE (build 13, R44 to R46; its lengths a_head.js PHI_SECS): a phrase through Darren's mouth on
       the line queue (one voice at a time: v5.30), from where he is; heard, never captioned (R55, 7 Dec 2026: "There is no
       need for captions for the phi language") and never translated (he cannot understand it: the case's "the signal" with
       no "translator"), its glow over him swelling with it in Spirit Vision (phi52.k). Muted or not landed, its length still
       passes (a beat is never lost) */
    const phi52 = { k: 0, until: 0 };
    function phiSay(name, vol = 0.9, gap = 0.35) {
      queueFn(() => {
        const s = PHI_SECS[name] || 3.0;
        if (!(soundOff && soundOff()) && worldSfx) worldSfx(name, vol, 1, darrenPan());
        FC52.say(name); speak.voiceTo = dayClock.t + s; speak.until = speak.voiceTo + gap;
        phi52.until = wallClock.t + s;
      });
    }
    /* what follows the lines now queued, once every one of them is done (v21.21); dropped if the phase has been left */
    function andThen(fn) { const run = play.run; queueFn(() => { if (live(run)) fn(); }); }

    /* ---------------------------------------------------------------- the orders (one at a time, after the lines that
       hand off to them: v21.21; COMPLETE only for what he did: v8.7), each marked where it lives (v14.8) */
    function objectiveFor(opts) {
      if (!kit || play.busy) return;                           // a line is handing off: the order waits for it
      let o = null, wp = null;
      if (phase === 'close') {
        if (!play.found.has('a') || !play.found.has('b')) { o = W.objChairs; wp = play.found.has('a') ? SPOT.chairB : SPOT.chairA; }
        else if (!play.found.has('k')) { o = W.objCoffee; wp = SPOT.coffee; }
        else if (!play.found.has('m')) { o = W.objAmulet; wp = SPOT.amuletShelf; }
        else if (!play.found.has('v')) { o = W.objSeeDarren; wp = SPOT.darrenCounter; }
        else { o = W.objCoffeeTable; wp = SPOT.table; }
      }
      else if (phase === 'safe') {
        if (!play.found.has('t')) { o = W.objTable; wp = SPOT.table; }
        else if (!play.found.has('l')) { o = W.objLay; wp = SPOT.bench; }
        else if (!play.found.has('c')) { o = W.objCheck; wp = SPOT.head; }
        else if (!play.found.has('v')) { o = W.objLookHim; wp = SPOT.head; }
        else { o = W.objDraw; wp = SPOT.head; }
      }
      else if (phase === 'sit') {
        if (!play.found.has('w')) { o = W.objWater; wp = SPOT.tap; }
        else if (!play.found.has('s')) { o = W.objSit; wp = SPOT.chair; }
      }
      kit.objective(o, opts);
      kit.waypoint(wp);
    }

    /* ---------------------------------------------------------------- a film from play, and what it hands to. A film
       the engine will not play (not in play, or no such film) costs the film, never the story: its hand-off runs */
    function film(key, next) {
      const run = play.run, go = () => { if (live(run)) next(); };
      if (!kit || !kit.film || !kit.film(key, { onDone: go, layFirst: true })) go();
    }

    /* ================================================================ WHERE HE IS AND WHAT HE PRESSES (each mark at the
       height it is read at: v7.5; each a press on the thing itself: v14.7), at WORLD's places */
    const SPOT = {
      table: { x: TABLE.x, y: TABLE.top + 0.1, z: TABLE.z },
      bench: { x: DARREN_SIT.x - 0.12, y: BENCH.seat + 0.55, z: BENCH.cz },               // on him where he sits (his chest)
      head:  { x: STATION.tug.darren.x, y: 0.18, z: -2.25 },                            // his forehead, lying on the floor (R20; laid: read from his head, headSpot)
      tap:   { x: things.tap.position.x, y: COUNTER.top + 0.2, z: things.tap.position.z },
      chair: { x: TABLE.x - 0.8, y: 0.6, z: TABLE.z },
      amulet: { x: TABLE.x, y: TABLE.top + 0.05, z: TABLE.z },
      /* (build 13, closing up: each at the height it is read at) */
      chairA: { x: 0.05, y: 0.85, z: -0.8 },                                            // the chair still down by the middle table
      chairB: { x: WINDOW_SEAT.x, y: 0.85, z: WINDOW_SEAT.z },                           // the chair still down at the window table
      coffee: { x: -1.63, y: COUNTER.top + 0.1, z: -4.48 },                              // the two coffees on the counter by the till
      amuletShelf: { x: SHELF.x + 0.02, y: 1.47, z: -4.62 },                             // the amulet on the shelf's lower board
      darrenCounter: { x: -1.0, y: 1.55, z: -5.3 }                                       // Darren behind the counter, his face
    };
    const _hv = new THREE.Vector3();
    /* a mark pressed as the thing itself (a tap or a click within a share of the screen of where it is drawn) */
    const markHit = (posF, frac = 0.09) => function (x, y) {
      const p = posF(), r = Math.min(innerWidth, innerHeight) * frac;
      camera.updateMatrixWorld();
      _hv.set(p.x, p.y, p.z).project(camera);
      return _hv.z < 1 && Math.hypot(x - (_hv.x * 0.5 + 0.5) * innerWidth, y - (-_hv.y * 0.5 + 0.5) * innerHeight) < r;
    };

    /* ================================================================ R17 (CLAUDE.md, "A HAND IS SHOWN ONLY WHERE IT CAN BE
       SHOWN RIGHT"): NO HAND OF HIS IS DRAWN. What he carries floats in the hands' own scene (the lens's frame), found once
       through the engine's right arm, as episode 5 chapter 1 floats its bowl and his phone (its flRoot, flShow, flPutAway);
       the arms the root holds are hidden while a thing floats, and given back when nothing does. Under a film nothing is
       floated: the film draws its own. FLOAT52's places chapter 1's numbers (its floated bowl and phone), the glass's photographed */
    const FL = { root: null, hid: new Set(), rootVis: null, held: new Map() };
    const FLOAT52 = { phone: { at: [0.03, -0.10, -0.40], tilt: -0.9 }, glass: { at: [0.02, -0.12, -0.42], tilt: 0.05 },
                      cups: { at: [0.0, -0.21, -0.64], tilt: 0.36 } };   // (photographed: at 0.44 m the two filled half the screen's foot)
    function flRoot() {
      if (FL.root) return FL.root;
      if (!kit || !kit.hold) return null;
      const a = new THREE.Group(); kit.hold(a, { hand: 'right', bare: true });
      let q = a; while (q.parent && !q.parent.isScene) q = q.parent;
      kit.hold(null, { hand: 'right' });
      if (q !== a && q.parent && q.parent.isScene && q.parent !== scene) FL.root = q;
      return FL.root;
    }
    const hasLight = (c) => { let y = false; c.traverse(q => { if (q.isLight) y = true; }); return y; };
    function flShow(g, A, k) {
      const root = flRoot(); if (!root || !g || !A) return;
      if (g.parent !== root) root.add(g);
      if (FL.rootVis == null) FL.rootVis = root.visible;
      root.visible = true; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0);
      const mine = new Set(FL.held.keys());
      for (const c of root.children) if (!mine.has(c) && c.visible && !hasLight(c)) { FL.hid.add(c); c.visible = false; }
      g.visible = k > 0.001;
      g.position.set(A.at[0], A.at[1] - 0.35 * (1 - smo(c01(k))), A.at[2]);
      g.rotation.set(A.tilt, 0, 0);
    }
    function flPutAway(g) {
      if (g && g.parent) g.parent.remove(g);
      if (g) FL.held.delete(g);
      if (FL.held.size) return;
      /* (his arms stay out of the root while the chapter plays: flNoArms; given back only as the chapter is left) */
      if (FL.root && FL.rootVis != null) FL.root.visible = FL.rootVis; FL.rootVis = null;
    }
    /* (build 6: AND NO HAND OF HIS AT REST. The engine draws his right hand at its walking rest in every chapter's play; here,
       sitting across the table from Darren, it hung flat at the foot of the picture, fingers out, a hand nobody holds so (R17:
       shown right, or not shown; this part's own word above: no hand of his is drawn). So on every frame but a film's his arms
       are kept out of the hands' root (derived on the frame, v11.1: the engine shows them again after a film, and this hides
       them again before a frame of play is drawn); a film hides them itself (noHands); they are given back as the chapter is
       left (flRestore(true)). No light of the root is touched, so the light count never changes on screen: v15.1) */
    function flNoArms(st) {
      if (st === 'cine') return;
      const root = FL.root || (st === 'play' ? flRoot() : null); if (!root) return;
      for (const c of root.children) if (!FL.held.has(c) && c.visible && !hasLight(c)) { FL.hid.add(c); c.visible = false; }
    }
    /* a thing floated before him: `name` its place in FLOAT52; null puts it away */
    function carry(g, name) { if (!g) return; if (name) FL.held.set(g, { at: FLOAT52[name], k: 0 }); else flPutAway(g); }
    function flTick(wdt, st) {
      flNoArms(st);
      for (const [g, H] of FL.held) { H.k = Math.min(1, H.k + (wdt || 0) / 0.5); if (st === 'cine') g.visible = false; else flShow(g, H.at, H.k); }
    }
    function flRestore(leaving) {
      for (const g of [...FL.held.keys()]) flPutAway(g);
      if (leaving) { for (const c of FL.hid) c.visible = true; FL.hid.clear(); }
    }
    /* the glass of water he brings: the café's own glass (w52glass, its full level: it is only ever seen close, before him)
       with the water in it (b_world.js glassWater), floated as R17 floats a carried thing (build 6: it was a plain cylinder) */
    const glass52 = (() => { const g = new THREE.Group(); g.name = 'the glass of water he carries';
      stand(WK.glass, 0, -0.05, 0, 0, { parent: g, near: true, done: (m, gg) => glassWater(gg) }); return g; })();
    /* THE TWO COFFEES HE CARRIES (build 13, closing up): the café's own cups on their saucers, as they stand on the table, floated
       before him as R17 floats a carried thing (the real two hidden while he carries them: WORLD.cupsAt) */
    const cups52 = (() => { const g = new THREE.Group(); g.name = 'the two coffees he carries';
      for (const [x, z, ry] of [[-0.07, 0.0, 0.6], [0.075, -0.05, 2.4]]) { const s = stand(WK.saucer, x, -0.03, z, 0, { parent: g, near: true }); stand(WK.kopi, 0, 0.0085, 0, ry, { parent: s, near: true }); }
      return g; })();
    /* HIS PHONE, its screen to him (the call's phone is the film's: this is the play's, for a film that hands to play with it,
       and for the endings' stubs): the clock and the name lit, as chapter 1's three o'clock lights its screen */
    const phone52 = { g: null };
    function holdPhone(on, time = '10:57') {
      if (!on) { if (phone52.g) { const g = phone52.g; phone52.g = null; carry(g, null); } return; }
      if (phone52.g) return;
      const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512; const x = cv.getContext('2d'); x.fillStyle = '#070b12'; x.fillRect(0, 0, 256, 512);
      x.fillStyle = '#dfe8f4'; x.textAlign = 'center'; x.font = '300 74px sans-serif'; x.fillText(time, 128, 150);
      x.font = '22px sans-serif'; x.fillStyle = '#9fb0c6'; x.fillText('Grandmaster Pho', 128, 300);
      x.fillStyle = '#2f9e5a'; x.beginPath(); x.arc(128, 420, 34, 0, Math.PI * 2); x.fill();
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; madeTex.push(tx);
      const sm = new THREE.MeshBasicMaterial({ map: tx, toneMapped: false }); mats.push(sm);
      const g = new THREE.Group(), body = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.136), sm); owned.push(body.geometry); g.add(body);
      phone52.g = g; carry(g, 'phone');
    }

    /* ================================================================ PLAY 0 · CLOSING UP (build 13: R43, "It feels like there isnt
       really any meat in this chapter"; R42, what passes between them; R44, the language first heard; docs/V30.0-E5C2-STORY2.md
       beat 2). From inside the door, where the opening leaves him, Darren behind his counter: the two chairs still down go up
       on their tables (a press on each: the chair rises and turns over onto its table, no hand drawn: R17), Darren talking as
       he works (the shop slow this week, almost closed three years ago: the seed of his confession); the two coffees he has
       made, on the counter by the till (a press: carried floating, R17); the amulet on the shelf beside them (a press: his
       question, "Long story lah."); Spirit Vision on Darren (an order, the eye asking for it: the faint dark round his head and
       the whisper he can almost hear, the Phi's language first heard); the coffees to his table (a press there). Darren:
       "Thanks. Sit, sit." and the film of the turn (z_tail.js `turn`), `safe` booked before it (a film from play saves first) */
    const CLOSE52 = { chairs: { a: 't6chair', b: 'windowChair' }, k: { a: 0, b: 0 } };
    /* Darren behind his counter: standing, his own Idle (Meshy's, on his own rig), the counter hiding his hands; the faint dark
       round him that only Spirit Vision sees */
    function darrenCounter() { const P = cast.darren; if (!P) return; standAt(P, STATION.close.darren); hold(P, 'Idle', 0.2, 5.4, 0.4, 11.0);
      darrenEyes(false); lyingSolid(false); auraOf(AURA_FAINT, 0); }
    const AURA_FAINT = 0.24;
    function closeBegin(found) {
      lookAt0(LOOK_OF.close); warm('close');
      WORLD.glassOn(false); WORLD.amuletAt('shelf'); WORLD.parcelAt('none');
      for (const c of found) play.found.add(c);
      for (const s of ['a', 'b']) { CLOSE52.k[s] = play.found.has(s) ? 1 : 0; WORLD.chairUp(CLOSE52.chairs[s], CLOSE52.k[s]); }
      WORLD.cupsAt(play.found.has('k') ? 'carried' : 'counter');
      if (play.found.has('k')) carry(cups52, 'cups');
      darrenCounter();
      if (kit && kit.vision) kit.vision(false);
      objectiveFor({ complete: false });
      /* (a Continue after the amulet: the eye asks for Darren again) */
      const run = play.run;
      if (play.found.has('m') && !play.found.has('v')) after(0.4, () => { if (live(run)) sightTick(); });
    }
    /* A CHAIR PUT UP: it rises off the floor, turns over and lands on its table's top (WORLD.chairUp, 0.75 s on the wall clock),
       a wooden knock as it lands; the first sets Darren talking (the shop) */
    function chairPut(s) {
      if (phase !== 'close' || play.busy || play.found.has(s)) return false;
      got(s); kit.objective(null, { complete: play.found.has('a') && play.found.has('b') });
      const run = play.run, t0 = wallClock.t, name = CLOSE52.chairs[s], at = s === 'a' ? SPOT.chairA : SPOT.chairB;
      sfx52('u52chair', 0.5, panTo(at.x, at.z));
      const step = () => { if (!live(run)) return; const k = c01((wallClock.t - t0) / 0.75); CLOSE52.k[s] = k; WORLD.chairUp(name, k);
        if (k < 1) after(0.02, step); };
      step();
      /* (R50's code review, F2: Darren's lines about the shop come with the first chair; a Continue saved after it, before they
         were heard, put the second chair up in silence and the seed of his confession was lost: they are said with it now) */
      if (play.found.has('a') && play.found.has('b') && !heard.has('dr52o2')) { play.busy = true;
        after(0.5, () => { if (!live(run)) return; sayDarren('dr52o2'); say('zv52o4'); sayDarren('dr52o5'); andThen(() => { play.busy = false; objectiveFor(); }); }); }
      else if (play.found.has('a') && play.found.has('b')) { play.busy = true; after(0.9, () => { if (!live(run)) return; andThen(() => { play.busy = false; objectiveFor(); }); }); }
      else if (!heard.has('dr52o2')) {
        /* (the first chair: Darren from behind his counter, the shop; his friend answering; three years ago) */
        play.busy = true;
        after(0.5, () => { if (!live(run)) return;
          sayDarren('dr52o2'); say('zv52o4'); sayDarren('dr52o5');
          andThen(() => { play.busy = false; objectiveFor(); }); });
      }
      else objectiveFor();
      return true;
    }
    /* THE TWO COFFEES picked up (the real two hidden, his two floated: R17); then the amulet beside them on the shelf */
    function coffeePick() {
      if (phase !== 'close' || play.busy || !play.found.has('a') || !play.found.has('b') || play.found.has('k')) return false;
      got('k'); kit.objective(null, { complete: false });
      sfx52('u52cup', 0.35, panTo(SPOT.coffee.x, SPOT.coffee.z));
      WORLD.cupsAt('carried'); carry(cups52, 'cups');
      objectiveFor();
      return true;
    }
    /* THE AMULET BY THE TILL: his question; "That one? Long story lah."; then the eye asks for Darren */
    function amuletLook() {
      if (phase !== 'close' || play.busy || !play.found.has('k') || play.found.has('m')) return false;
      got('m'); kit.objective(null, { complete: true });
      play.busy = true; const run = play.run;
      say('zv52o5'); sayDarren('dr52o6');
      andThen(() => { play.busy = false; objectiveFor(); sightTick(); });
      return true;
    }
    /* SPIRIT VISION ON DARREN (the order "Look at Darren with your Spirit Vision."): the faint dark round him swelling a little,
       the Phi's mutter under his breath, heard and not understood (u52phi5: no words a transcriber could write, so no caption:
       a whisper you can almost hear); his own thought */
    function seenDarren() {
      if (phase !== 'close' || play.busy || !play.found.has('m') || play.found.has('v')) return;
      got('v'); kit.objective(null, { complete: true });
      play.busy = true; const run = play.run;
      sfx52('u52stlook', 0.35, 0);
      after(0.3, () => { if (!live(run)) return; phi52.until = wallClock.t + 6.0; if (worldSfx && !(soundOff && soundOff())) worldSfx('u52phi5', 0.32, 1, darrenPan()); });
      queueGap(1.6); say('zv52o6');
      andThen(() => { play.busy = false; objectiveFor(); });
    }
    /* THE COFFEES SET DOWN ON HIS TABLE: Darren comes round ("Thanks. Sit, sit."), and the turn's film */
    function coffeeDown() {
      if (phase !== 'close' || play.busy || !play.found.has('v')) return false;
      kit.objective(null, { complete: true });
      play.busy = true; const run = play.run;
      carry(cups52, null); WORLD.cupsAt('table');
      sfx52('u52cup', 0.4, panTo(TABLE.x, TABLE.z));
      sayDarren('dr52o7');
      andThen(() => { if (!live(run)) return;
        if (kit.fade) kit.fade(1, 0.5);
        after(0.6, () => { if (!live(run)) return;
          play.busy = false; book('safe');
          film('turn', () => { worldPhase('safe'); safeBegin([]); if (kit && kit.fade) kit.fade(0, 0.6); }); }); });
      return true;
    }

    /* ================================================================ PLAY I · KEEP HIM SAFE (the plan's 5, beat 2) */
    const safe52 = { tableK: 0 };
    /* DARREN AS THE TAKING-OVER LEFT HIM (the plan's 5, beat 2: "half-slumped on the bench seat, shaking, eyes half open,
       white"): his Taken take held in its stretch that clears the backrest (TAKEN_WIN, c_cast.js: R20), his eyes rolled up;
       laid on the bench, his lying (c_cast.js standAt), his eyes still rolled up, until the call brings him back */
    /* (build 13, R30: "His hands are clipping through his legs": Taken's hands sank 8 cm into his thighs in the stretch he was held
       in; Meshy's Taken2 (bought for it: his arms dropped limp beside the bench, trembling) in its still stretch TAKEN2_WIN, his
       hands clear of his legs and his back of the backrest, measured (tools/probes/e5c2bench.mjs HANDS=1); Taken where his file
       has no Taken2) */
    function darrenTaken() { const P = cast.darren; if (!P) return; standAt(P, DARREN_SIT);
      whenReady(P, () => { if (P.acts.Taken2) { hold(P, 'Taken2', TAKEN2_WIN[0], TAKEN2_WIN[1], 0.4, TAKEN2_WIN[2]); P.group.position.x = DARREN_SIT.x + TAKEN2_DX; }
                           else hold(P, 'Taken', TAKEN_WIN[0], TAKEN_WIN[1], 0.4, TAKEN_WIN[2]); });
      darrenEyes(true); lyingSolid(false); auraOf(1, 0); }
    function darrenLaid() { const P = cast.darren; if (!P) return; standAt(P, STATION.tug.darren); darrenEyes(true); lyingSolid(true); auraOf(1, 0); whenReady(P, headSpot); after(0.3, () => headSpot(cast.darren)); }
    /* (his forehead where he lies, read from his own head as the take lays it: the marks and the tug's line end there) */
    /* (build 7: ON HIS FOREHEAD, read from his head's own bones as his take lays them: his rig's Head (the skull's foot),
       head_end (its crown) and headfront (his face). MEASURED as he lies (tools/probes/e5c2head.mjs, his head's own skin, 41,404
       points): it runs from 0.032 below Head to 0.267 along the crown, and its forehead (two thirds of that, the skin furthest
       out on the face's side) is 0.171 along the crown and 0.143 out: 0.687 of head_end's way and 0.944 of headfront's, laid
       1 cm proud of the skin. It had been his Head bone 9 cm straight up and 4 cm along -z: as he lies face up that hung over
       his face, and the tug's lens, at his head's end, drew it on his neck below his chin) */
    const _hH = new THREE.Vector3(), _hE = new THREE.Vector3(), _hF = new THREE.Vector3();
    function headSpot(P) { if (!P || !P.head) return; if (P.mixer) P.mixer.update(0); P.group.updateMatrixWorld(true); P.head.getWorldPosition(_hH);
      const be = P.bone && (P.bone.head_end || P.bone.Head_end), bf = P.bone && (P.bone.headfront || P.bone.HeadFront);
      if (be && bf) { be.getWorldPosition(_hE); bf.getWorldPosition(_hF);
        const up = _hE.clone().sub(_hH), out = _hF.clone().sub(_hH); out.addScaledVector(up, -out.dot(up) / Math.max(1e-6, up.lengthSq()));
        const v = _hH.clone().addScaledVector(up, 0.687).addScaledVector(out, 0.944);
        SPOT.head.x = v.x; SPOT.head.y = v.y; SPOT.head.z = v.z; return; }
      SPOT.head.x = _hH.x; SPOT.head.y = _hH.y + 0.09; SPOT.head.z = _hH.z - 0.04; }
    function darrenBack() { const P = cast.darren; if (!P) return; standAt(P, DARREN_SIT); darrenEyes(false); lyingSolid(false); auraOf(0, 0); }
    function lyingSolid(on) { if (things.darrenSolid) things.darrenSolid.position.y = on ? 0.6 : -5; }
    function safeBegin(found) {
      lookAt0(LOOK_OF.safe); warm('safe');
      WORLD.glassOn(false); WORLD.amuletAt('shelf'); WORLD.parcelAt('none');
      for (const c of found) play.found.add(c);
      if (play.found.has('t')) safe52.tableK = 1;
      tableAt(safe52.tableK);
      if (play.found.has('l')) darrenLaid(); else darrenTaken();
      if (kit && kit.vision) kit.vision(false);
      objectiveFor({ complete: false });
      groan52.next = dayClock.t + 2.5;
      /* (a Continue after he was checked on: the eye asks for him again) */
      const run = play.run;
      if (play.found.has('c') && !play.found.has('v')) after(0.4, () => { if (live(run)) sightTick(); });
    }
    /* the table slides clear of him (no hands drawn: R17), on the wall clock */
    /* (WORLD's own: the table slid clear toward the window with its cups, its pool and its collision; c_play's first one slid
       it 0.9 m along -x, onto his chair) */
    function tableAt(k) { if (WORLD.tableAt) WORLD.tableAt(k); }
    function moveTable() {
      if (phase !== 'safe' || play.busy || play.found.has('t')) return false;
      got('t'); kit.objective(null, { complete: true });
      const run = play.run, t0 = wallClock.t;
      sfx52('u52scrape', 0.45, panTo(TABLE.x, TABLE.z));
      const step = () => { if (!live(run)) return; const k = c01((wallClock.t - t0) / 0.8); safe52.tableK = k; tableAt(k); if (k < 1) after(0.05, step);
        else { play.busy = true; say('zv52k4'); andThen(() => { play.busy = false; objectiveFor(); }); } };   // "Okay. Okay, I got you." (build 13)
      step();
      return true;
    }
    function layDown() {
      if (phase !== 'safe' || play.busy || !play.found.has('t') || play.found.has('l')) return false;
      got('l'); kit.objective(null, { complete: true });
      /* (from sitting to lying is no take of his: the change is made in a short dip to black, never in view: v24.12. Build 13,
         R31 and R32: his words to Darren as he lays him down, Darren's groan in the dark, and from here the brooding music) */
      play.busy = true; const run = play.run;
      say('zv52k5');                                           // "Come. Lie down. Slowly."
      if (kit.fade) kit.fade(1, 0.3);
      after(0.9, () => { if (live(run)) sfx52('u52grn2', 0.55, darrenPan()); });
      after(1.0, () => { if (!live(run)) return; darrenLaid(); safe52.music = true;
        /* (build 7: in the same black his eyes go down to Darren where he now lies, his head and chest in the picture, where the
           next order is: from the bench he had looked at, Darren was under the foot of the picture, the order's mark at its edge) */
        { const L = STATION.tug.darren, dx = L.x - yaw.position.x, dz = (L.z - 0.25) - yaw.position.z; yaw.rotation.y = Math.atan2(-dx, -dz);
          pitch.rotation.x = Math.max(-1.0, Math.atan2(0.2 - EYE, Math.hypot(dx, dz))); }
        if (kit.fade) kit.fade(0, 0.6);
        say('zv52k6');                                         // "Stay with me, Darren."
        andThen(() => { play.busy = false; objectiveFor(); }); });
      return true;
    }
    function checkOn() {
      if (phase !== 'safe' || play.busy || !play.found.has('l') || play.found.has('c')) return false;
      got('c'); kit.objective(null, { complete: true });
      play.busy = true; const run = play.run;
      /* (build 13, R42 and R44: he speaks to Darren and IT answers, in its own language, not him; ice cold to the touch) */
      say('zv52k3');                                           // "Darren. Darren, can you hear me?"
      queueFn(() => { sfx52('u52stcold', 0.45, 0); shake52.jolt = 1; });
      queueGap(0.5);
      phiSay('u52phi4', 0.85);                                 // "Ngoh khruam... motuu ngaa." (it, through him)
      say('zv52k7');                                           // "His body was ice cold. And it was talking. Not in any language I knew."
      say('zv52k2');                                           // "Pho was not around. I was still an amateur, but I tried anyway."
      andThen(() => { play.busy = false; objectiveFor(); sightTick(); });
      return true;
    }
    /* SPIRIT VISION ON HIM (build 13: an order, R38 and R44): the dark over him swelling, thickest at his forehead; it speaks
       again (u52phi1, the phrase it keeps saying, captioned as heard); his two lines */
    function seenHim() {
      if (phase !== 'safe' || play.busy || !play.found.has('c') || play.found.has('v')) return;
      got('v'); kit.objective(null, { complete: true });
      play.busy = true;
      sfx52('u52stlook', 0.5, 0);
      queueGap(0.6);
      phiSay('u52phi1', 0.9);                                  // "Ngarueh tosa... khalim nureh. Ngarueh tosa."
      say('zv52k1');                                           // "It's saying something. I can't make out any of it."
      say('zv52k8');                                           // "It's sitting right on his forehead."
      andThen(() => { play.busy = false; objectiveFor(); });
    }
    function drawOut() {
      if (phase !== 'safe' || play.busy || !play.found.has('c') || !play.found.has('v')) return false;
      kit.objective(null, { complete: true });
      play.busy = true; const run = play.run;
      say('zv52k9');                                           // "Okay. Let's try." (build 13)
      andThen(() => { if (!live(run)) return; play.busy = false; book('tug'); tugBegin(); });
      return true;
    }
    /* Spirit Vision opened on him: the murmur he cannot make out (his line, once) */
    function onVision(on) {
      if (on && phase === 'ask' && thread.asked && !play.found.has('e')) { threadSeen(); return; }
      /* (build 13: each sight of Darren an order of its own, seen when the order stands AND he is in view: opened facing the
         shelf, the first try spent the moment on the wall (photographed); sightTick below waits for him to be looked at) */
      sightTick();
    }
    const _dv = new THREE.Vector3();
    function darrenInView() {
      const P = cast.darren; if (!P || !P.ready || P.hidden) return false;
      if (P.head) P.head.getWorldPosition(_dv); else _dv.set(P.group.position.x, 1.2, P.group.position.z);
      camera.updateMatrixWorld(); _dv.project(camera);
      return _dv.z < 1 && Math.abs(_dv.x) < 0.75 && Math.abs(_dv.y) < 0.8;
    }
    function sightTick() {
      if (play.busy || !visOpen() || getState() !== 'play') return;
      if (phase === 'close' && play.found.has('m') && !play.found.has('v') && darrenInView()) seenDarren();
      else if (phase === 'safe' && play.found.has('c') && !play.found.has('v') && darrenInView()) seenHim();
    }

    /* ================================================================ PLAY II · THE TUG OF WAR (the plan's 6): the engine's
       own kind, `tug` (ENGINE, M2: the eighty-third seam, docs/V30.0-E5C2-SEAMS.md): the line from the foot of the screen
       to his forehead, the warned pull-backs, the cost through evCut, the strength that always runs out. The wall clock runs
       10:14 to 10:57 with the strength he spends (1 - ts: the seam's own suggestion). Its numbers the seam's own (about
       45 s of holding to spend him: drain 0.025 a second, a pull-back every 3.6 to 6 s warned 0.9 s). Build 6, the plan's 11:
       the taut line's creak as a hold begins, the yank's snap on every pull-back and the breath knocked out of him on one held
       through, his heart (kit.pulse) quicker as his strength runs down, his breath shortening under the music with it (the
       beds: bedsTick); Darren trembling as a pull-back is warned and jolted as it comes. His sight is shut as it begins (an
       event takes every input: the eye could not be shut again until it ends) */
    const TUG = { from: [10, 14], to: [10, 57] };
    /* (after the call: the phone says 'Call ended' at 10:58 as the teaching ends, so the café's clock reads 10:59 while he
       sits with Darren and through the question, whichever way he came there (played through, sitBegin had put it back to
       10:57, a minute behind the phone; a Continue into the question left the reset's 10:12: build 9, e5c2save.mjs) */
    const AFTER_CALL = '10:59';
    function clockOf(k) { const m0 = TUG.from[0] * 60 + TUG.from[1], m1 = TUG.to[0] * 60 + TUG.to[1], m = Math.round(m0 + (m1 - m0) * c01(k)); return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); }
    function tugBegin() {
      lookAt0(LOOK_OF.tug); warm('tug');
      if (kit && kit.vision) kit.vision(false);
      tug52.held = false; tug52.creakAt = 0; tug52.bpm = 0; tug52.yankAt = 0; tug52.oofAt = 0; tugMix.ts = 1; tugMix.warnK = 0; tugMix.on = false; tugMix.live = false;
      worldPhase('tug'); darrenLaid();
      /* (looking down at his forehead from where he stands at Darren's head) */
      { const H = SPOT.head, dx = H.x - yaw.position.x, dz = H.z - yaw.position.z; yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(H.y - EYE, Math.hypot(dx, dz)); }
      if (WORLD.clock) WORLD.clock(clockOf(0));
      objectiveFor({ complete: false });
      const run = play.run;
      after(0.6, () => { if (!live(run) || !kit || !kit.event) return;
        const brief = W.evTugBrief + ' ' + (TOUCHY ? W.evTugTouch : W.evTugKey);
        /* (R23, 4 Dec 2026: "more like a music rhythm game ... 3 colour bars ... hold the keys for each long bar that comes
           down, hit and release at the proper timing. And it gets progressively harder and harder until the end"; R24: three
           keys on a desktop, a finger on each lane on a phone): the engine's rhythm game (the eighty-fourth seam), its bars
           coming down from his forehead, on its own music's beat (sound/beat.py: u52m3beat at 120.02 beats a minute, the first
           at 0.4791 s), faster and closer to the end of its 92 s; it cannot be won (the knot never past two thirds) and his
           strength runs out first for nearly everyone: the call to Thailand follows either way. R25, R26 (the same day: "Tweak
           the minigame so it doesn't look that out of place in this spiritual game"; "Now it looks too cartoonish like guitar
           hero"): the engine draws it as threads of light from his forehead with dark streaks coming down them, its colours
           soft (the engine's own, RH_COLORS) */
        /* (build 13, R33, Chad: "a sound as each bar comes down ... right, wrong and miss sounds with variations ... player
           voicelines as it gets harder ... every miss or imperfect: Darren growls and sways side to side, the screen shakes, a
           short red vignette, damage to all three stats ... a wraith's sound for each bar cleared": tugFx below. The engine's
           own clean-release sound is off (good: false): a bar cleared is the wraith's cry) */
        sfx52('u52sttug', 0.5, 0);
        kit.event({ kind: 'rhythm', label: W.evTugTitle, brief, at: () => SPOT.head, music: 'u52m3beat', musicVol: 0.85,
                    bpm: TUGR.bpm, beat0: TUGR.beat0, first: TUGR.first, len: TUGR.len, seed: 52,
                    good: false,
                    onSpawn: (rep) => { if (live(run)) tugSpawn(rep); },
                    onHit: (rep) => { if (live(run)) tugHit(rep); },
                    onRelease: (rep) => { if (live(run)) tugClear(rep); },
                    onLevel: (tm, ts, held, state, info) => { if (!live(run)) return;
                      if (WORLD.clock) WORLD.clock(clockOf(Math.max(1 - ts, ((info && info.t) || 0) / TUGR.len))); tugLevel(ts, held, state, info); },
                    onMiss: (rep) => { if (live(run)) tugYank(rep); } })
          .then(r => { if (!live(run) || !r || r.aborted) return; tugDone(r); }); });
    }
    /* THE TUG OF WAR'S ANSWERS (build 13, R33). Every sound one of its variations, taken in turn from a seeded stream (so a
       replay hears the same), each at most so often (near the end several bars a second come and go: a din otherwise):
         a bar coming into view   u52rspawn1..3, panned to its thread (left, middle, right)
         caught on time           u52rgood1..3 (the cord of light thrums); a PERFECT or GREAT
         caught off time          u52roff1..2 (it slips): a GOOD or SLIGHT, and a bar let go too soon: tugHurt(0.5)
         lost (let pass, held through)   u52rmiss1..3 (it yanks back): tugHurt(1)
         cleared (let go on time)  u52wraith1..3: a piece of it torn away, its cry
       tugHurt: Darren growls through it (u52grl1..3, the Phi's chain) or groans (u52grn1..4) and jerks side to side (laid on his
       place as a few centimetres and a few degrees about his length, taken off again: never a pose), the picture shakes (laid
       on the look as deltas and taken off again: v11.1), a short red edge (kit.flash), and all three stats down (Chad's own
       word for this game, R33: Wisdom too, the exception to v7.0), through evCut, a little each time and never past TUGCOST's
       caps; the engine's own price (Sanity, its `cost` and `costMax`) stays as it was. Now and then, on a lost bar, it shouts
       in its own language (u52phi3, "Let go!" to him; its words where captions go) */
    const TUGFX = { q: 52, spawnAt: -9, goodAt: -9, offAt: -9, missAt: -9, clearAt: -9, growlAt: -9, phiAt: -9, voiceTo: -9, lineI: 0,
                    paid: { sanity: 0, awareness: 0, wisdom: 0 }, sway: 0, swayDir: 1, swayT: 0, shake: 0, shakeT: 0 };
    const TUGCOST = { miss: { sanity: 0, awareness: 1.0, wisdom: 0.5 }, off: { sanity: 0.6, awareness: 0.4, wisdom: 0.2 },
                      cap: { sanity: 8, awareness: 12, wisdom: 6 } };
    const tugRnd = () => ((TUGFX.q = (TUGFX.q * 9301 + 49297) % 233280) / 233280);
    const tugPick = (list) => list[Math.floor(tugRnd() * list.length) % list.length];
    const lanePan = (l) => [-0.45, 0, 0.45][l] || 0;
    function tugSpawn(rep) {
      const now = wallClock.t; if (now < TUGFX.spawnAt) return; TUGFX.spawnAt = now + 0.22;
      sfx52(tugPick(['u52rspawn1', 'u52rspawn2', 'u52rspawn3']), 0.3, lanePan(rep.lane));
    }
    function tugHit(rep) {
      const now = wallClock.t, g = rep && rep.grade;
      if (g === 'perfect' || g === 'great') { if (now >= TUGFX.goodAt) { TUGFX.goodAt = now + 0.18; sfx52(tugPick(['u52rgood1', 'u52rgood2', 'u52rgood3']), 0.42, lanePan(rep.lane)); } return; }
      if (now >= TUGFX.offAt) { TUGFX.offAt = now + 0.25; sfx52(tugPick(['u52roff1', 'u52roff2']), 0.45, lanePan(rep.lane)); }
      tugHurt(0.5, 'off');
    }
    function tugClear(rep) {
      const now = wallClock.t; if (now < TUGFX.clearAt) return; TUGFX.clearAt = now + 0.4;
      sfx52(tugPick(['u52wraith1', 'u52wraith2', 'u52wraith3']), 0.4, lanePan(rep.lane) * 0.6);
    }
    function tugHurt(k, kind) {
      const now = wallClock.t;
      shake52.jolt = Math.max(shake52.jolt, k);
      TUGFX.sway = Math.max(TUGFX.sway, k); TUGFX.swayDir = -TUGFX.swayDir; TUGFX.swayT = 0;
      TUGFX.shake = Math.max(TUGFX.shake, k); TUGFX.shakeT = 0;
      if (kit && kit.flash) kit.flash({ color: 'rgba(150,14,10,' + (0.16 + 0.1 * k).toFixed(2) + ')', secs: 0.28 });
      if (now >= TUGFX.growlAt && now >= TUGFX.voiceTo) { TUGFX.growlAt = now + 1.6 + tugRnd() * 1.4;
        sfx52(tugPick(k >= 1 ? ['u52grl1', 'u52grl2', 'u52grl3', 'u52grn1', 'u52grn3'] : ['u52grn2', 'u52grn4', 'u52grl2']), k >= 1 ? 0.55 : 0.42, darrenPan()); }
      const C = TUGCOST[kind] || TUGCOST.miss;
      for (const st of ['sanity', 'awareness', 'wisdom']) {
        const room = TUGCOST.cap[st] - TUGFX.paid[st], c = Math.min(C[st] || 0, room);
        if (c > 0 && kit && kit.award) { TUGFX.paid[st] += c; kit.award(st, -c, { minigame: true }); }
      }
    }
    /* HIS LINES CLIMBING AS IT GETS HARDER (R33: "There should be player voicelines as it gets harder and harder"), each once,
       on the rhythm game's own clock (its share of the chart) or as his strength runs low, never over another voice (the
       engine's beat sounds aside); after "What do you want?" it answers him in its own language (u52phi2, "It is owed.") */
    const TUG_LINES = [[0.07, 'zv52g1'], [0.2, 'zv52g2'], [0.33, 'zv52g3'], [0.47, 'zv52g4'], [0.6, 'zv52g5'], [0.72, 'zv52g6'], [0.86, 'zv52g7']];
    function tugLines(u, ts) {
      const now = wallClock.t; if (now < TUGFX.voiceTo || TUGFX.lineI >= TUG_LINES.length) return;
      const [at, name] = TUG_LINES[TUGFX.lineI];
      if (u < at && !(name === 'zv52g7' && ts < 0.25)) return;
      TUGFX.lineI++;
      if (soundOff && soundOff()) showLine(name); else if (worldSfx) worldSfx(name, 1, 1, 0);
      heard.add(name); TUGFX.voiceTo = now + (SECS[name] || 2) + 0.5;
      if (name === 'zv52g6') { const run = play.run; after(SECS[name] + 0.5, () => { if (!live(run) || !(kit && kit.eventActive && kit.eventActive())) return;
        if (!(soundOff && soundOff()) && worldSfx) worldSfx('u52phi2', 0.85, 1, darrenPan()); FC52.say('u52phi2'); phi52.until = wallClock.t + PHI_SECS.u52phi2;
        TUGFX.voiceTo = wallClock.t + PHI_SECS.u52phi2 + 0.4; }); }
    }
    /* the picture shaken and Darren jerked side to side, every frame of the tug (taken off again when it ends) */
    const tugShake = { yaw: 0, pitch: 0 };
    function tugShakeTick(wdt, st) {
      /* (the last frame's delta off first, so the look stays his: v11.1) */
      if (tugShake.yaw || tugShake.pitch) { yaw.rotation.y -= tugShake.yaw; pitch.rotation.x -= tugShake.pitch; tugShake.yaw = 0; tugShake.pitch = 0; }
      TUGFX.shake = Math.max(0, TUGFX.shake - (wdt || 0) / 0.35); TUGFX.shakeT += wdt || 0;
      TUGFX.sway = Math.max(0, TUGFX.sway - (wdt || 0) / 0.9); TUGFX.swayT += wdt || 0;
      if (phase !== 'tug' || st !== 'play' || !(TUGFX.shake > 0.001)) return;
      const a = 0.011 * TUGFX.shake * TUGFX.shake, t = TUGFX.shakeT;
      tugShake.yaw = a * Math.sin(t * 97); tugShake.pitch = a * 0.8 * Math.sin(t * 83 + 1.1);
      yaw.rotation.y += tugShake.yaw; pitch.rotation.x += tugShake.pitch;
    }
    function tugShakeOff() { if (tugShake.yaw || tugShake.pitch) { yaw.rotation.y -= tugShake.yaw; pitch.rotation.x -= tugShake.pitch; } tugShake.yaw = 0; tugShake.pitch = 0; TUGFX.shake = 0; TUGFX.sway = 0; }
    function tugFxReset() { Object.assign(TUGFX, { q: 52, spawnAt: -9, goodAt: -9, offAt: -9, missAt: -9, clearAt: -9, growlAt: -9, phiAt: -9, voiceTo: -9, lineI: 0,
      paid: { sanity: 0, awareness: 0, wisdom: 0 }, sway: 0, swayDir: 1, swayT: 0, shake: 0, shakeT: 0 }); tugShakeOff(); }
    /* the tug's sound and his body, every frame of it (its numbers: the seam's report) */
    const tug52 = { held: false, creakAt: 0, bpm: 0 };
    /* (the rhythm game's grid: its music measured by sound/beat.py; its first streak on the 7th beat, 3.48 s in, so the first
       come the whole length of their threads into view before they are held; its chart to 92 s of the music's 100) */
    const TUGR = { bpm: 120.02, beat0: 0.4791, first: 3.48, len: 92 };
    function tugLevel(ts, held, state, info) {
      tugMix.ts = ts; tugMix.on = state !== 'lead' && state !== 'done'; tugMix.live = state !== 'done';
      if (tugMix.on) tugLines(((info && info.t) || 0) / TUGR.len, ts);
      /* (a bar lost jolts the line, Darren and the drone; `warnK` is the game's jolt, 1 falling to 0 over half a second) */
      tugMix.warnK = (info && info.warnK) || 0;
      shake52.k = tugMix.warnK > 0.02 ? 0.35 + 0.65 * tugMix.warnK : 0;
      /* (the creak as a hold begins: its take rises over 3.9 s, so one at most every 2.4 s) */
      if (held && !tug52.held && dayClock.t >= tug52.creakAt) { sfx52('u52creak', 0.16, 0); tug52.creakAt = dayClock.t + 3.2; }
      tug52.held = !!held;
      /* (his heart: 96 a minute as it begins, 160 as his strength runs out) */
      const bpm = Math.round(96 + 64 * (1 - ts));
      /* (R23: his heart is drawn on the HUD but not heard while the rhythm game's music plays: a heartbeat at its own rate
         beat against the music's 120, and the bars are played to the music) */
      if (kit && kit.pulse && Math.abs(bpm - tug52.bpm) >= 4) { tug52.bpm = bpm; kit.pulse({ bpm, secs: 1.5, sound: null }); }
    }
    function tugYank(rep) {
      /* (a bar missed or held past its end: the line yanked back and the breath knocked out of him; one let go too soon only
         slips, a smaller sound) */
      if (rep && rep.result === 'dropped') { sfx52('u52creak', 0.12, 0); if (wallClock.t >= TUGFX.offAt) { TUGFX.offAt = wallClock.t + 0.25; sfx52(tugPick(['u52roff1', 'u52roff2']), 0.45, lanePan(rep.lane)); } tugHurt(0.5, 'off'); return; }
      shake52.jolt = 1;
      if (wallClock.t >= TUGFX.missAt) { TUGFX.missAt = wallClock.t + 0.3; sfx52(tugPick(['u52rmiss1', 'u52rmiss2', 'u52rmiss3']), 0.5, lanePan(rep.lane)); }
      tugHurt(1, 'miss');
      /* (now and then it shouts at him in its own language: "Let go!") */
      if (wallClock.t >= TUGFX.phiAt && wallClock.t >= TUGFX.voiceTo && tugRnd() < 0.35) { TUGFX.phiAt = wallClock.t + 9 + tugRnd() * 6;
        const run = play.run; after(0.35, () => { if (!live(run)) return; if (!(soundOff && soundOff()) && worldSfx) worldSfx('u52phi3', 0.8, 1, darrenPan()); FC52.say('u52phi3');
          phi52.until = wallClock.t + PHI_SECS.u52phi3; TUGFX.voiceTo = wallClock.t + PHI_SECS.u52phi3 + 0.3; }); }
      /* (the yank once in 0.6 s at most and his breath knocked out once in 1.5 s: near the end bars are lost several a second) */
      if (dayClock.t >= (tug52.yankAt || 0)) { tug52.yankAt = dayClock.t + 0.6; sfx52('u52yank', 0.32, 0); if (kit && kit.pulse) kit.pulse({ kick: true }); }
      if (dayClock.t >= (tug52.oofAt || 0)) { tug52.oofAt = dayClock.t + 1.5; const run = play.run; after(0.08, () => { if (live(run)) sfx52('u52oof', 0.36, 0); }); }
    }
    function tugDone(r) {
      if (kit && kit.pulse) kit.pulse(null);
      tugMix.on = false; tugMix.live = false; shakeOff(); tugShakeOff();
      /* (his strength spent: the sting; build 13) */
      sfx52('u52stspent', 0.55, 0);
      if (WORLD.clock) WORLD.clock(clockOf(1));
      book('sit');
      /* (the teaching ends on its own black, handed to the kit's fade (z_tail.js keepFade): it is lifted here once Darren is
         back on the bench and he is at his place, 0.8 s. Build 7, found by the real play-through (tools/probes/e5c2play.mjs):
         nothing lifted it, so from build 3 on the water was fetched in the dark, the picture back only as he sat down) */
      film('call', () => film('teach', () => { worldPhase('sit'); sitBegin([]); if (kit && kit.fade) kit.fade(0, 0.8); }));
    }

    /* ================================================================ PLAY III · SIT WITH HIM (the plan's 5, beat 6) */
    function sitBegin(found) {
      lookAt0(LOOK_OF.sit); warm('sit'); darrenBack();
      /* (the table and his chair back between them, in the black after the call: build 8, found by the real play-through.
         Only a Continue (applyPhase) put them back; played through, the table stayed slid clear from the tug of war, and at
         the question the amulet and the glass stood in the air where its top should be) */
      safe52.tableK = 0; tableAt(0);
      WORLD.glassOn(found.includes('s')); WORLD.amuletAt(found.includes('s') ? 'table' : 'shelf'); WORLD.parcelAt('none');
      for (const c of found) play.found.add(c);
      if (WORLD.clock) WORLD.clock(AFTER_CALL);
      if (kit && kit.vision) kit.vision(false);
      /* (a Continue after the water: the glass back before him until he sits; build 7, e5c2save.mjs: it was put away, the order
         "Sit with him." standing with nothing carried) */
      if (play.found.has('w') && !play.found.has('s')) carry(glass52, 'glass');
      if (play.found.has('s')) { confessed(); return; }
      /* (build 13, R35 and R36: as the black lifts, he asks; Darren, weak, is thirsty: the order follows them) */
      if (!play.found.has('w')) {
        play.busy = true; const run = play.run;
        after(0.9, () => { if (!live(run)) return;
          say('zv52s1');                                       // "Hey. You okay?"
          sayDarren('dr52s2');                                 // "Ya... okay. Just very thirsty."
          andThen(() => { play.busy = false; objectiveFor({ complete: false }); }); });
        return;
      }
      objectiveFor({ complete: false });
    }
    function fetchWater() {
      if (phase !== 'sit' || play.busy || play.found.has('w')) return false;
      got('w'); kit.objective(null, { complete: true });
      sfx52('u52tap', 0.45, panTo(SPOT.tap.x, SPOT.tap.z));    // (the tap run into the glass: build 6)
      carry(glass52, 'glass');                                 // (the glass floats before him: R17)
      objectiveFor();
      return true;
    }
    function sitDown() {
      if (phase !== 'sit' || play.busy || !play.found.has('w') || play.found.has('s')) return false;
      kit.objective(null, { complete: true });
      /* (he sits down across the table from Darren in a short dip to black: the glass set down by Darren, the amulet he has
         brought from the shelf on the table between them; his place at his chair, his eyes on Darren: v24.12) */
      play.busy = true; const run = play.run;
      if (kit.fade) kit.fade(1, 0.3);
      after(0.4, () => { if (!live(run)) return;
        carry(glass52, null); WORLD.glassOn(true); WORLD.amuletAt('table');
        sfx52('u52glass', 0.4, 0);                             // (the glass set down by him, in the dark)
        seatHim();
        if (kit.fade) kit.fade(0, 0.6);
        after(0.7, () => { if (!live(run)) return;
          /* (build 13, R42: what passes between them before he admits it; the music turns to the confession's as he starts) */
          sayDarren('dr52s3');                                 // "Thanks, bro."
          say('zv52s2');                                       // "Darren. Pho says you promised it something. You know what he means?"
          queueFn(() => { sit52.conf = true; });
          sayDarren('dr52s1');                                 // the confession
          andThen(() => { got('s'); play.busy = false; confessed(); }); }); });
      return true;
    }
    const sit52 = { conf: false };
    /* the amulet on the table between them (w52amulet), the thread in Spirit Vision (build 6: THE THREAD, below), the decision */
    function confessed() {
      if (phase !== 'sit') return;
      book('ask'); askBegin();
    }

    /* ================================================================ THE DECISION (the plan's 7): opened as the amulet is
       set down. Not timed; the world is held while the panel is open (v11.4). It opens here, and again at the table after a
       step back (d_play.js: the pile is live only while the question stands) */
    function openDecision() {
      decOpen = true;
      /* (build 9, the real play-through: his sight stayed open as the question opened, so it was read over his sight's grey
         with his heart still beating from its strain. The thread has been seen: his sight is shut as the question opens and
         the strain's heart let go, nothing of play left running under the panel, v11.4) */
      if (kit && kit.vision && visOpen()) kit.vision(false);
      if (kit && kit.pulse) kit.pulse(null); strain.step = -1;
      if (getState() === 'play') startDecision();
    }
    /* (build 6, the plan's 5 beat 6: "Spirit Vision on it: a faint dark thread from the amulet to him". A beat that matters is
       guaranteed to be seen (v21.17): the question opens only once he has looked at the amulet through his sight, by a press of
       the eye (v21.9: never a timer for looking), the eye asking for it; his sight already open, it is seen at once. The thread
       stands 3.6 s, then the order is done and the question opens. A Continue after it (`ask:e`) opens the question) */
    /* SEATED IN HIS CHAIR ACROSS THE TABLE (build 6: "Sit with him" stood him at his chair's place at standing height, 1.62,
       the table and the amulet under the foot of the picture). As episode 5 chapter 1 seats him (kit.pose 'lying' holds the eye
       low, kit.root keeps him there): his eyes at the films' own height in that chair (c_yfilm.js TABLE_EYE, 1.18), looking
       down on the amulet with Darren above it, the look free about the table and the bench; let go by playClear */
    /* (the look as he sits: on a desk -0.3, the amulet low in the picture, Darren's face above it; on a phone -0.14, as the stats
       stand over the picture's top fifth there: at -0.36 his face stood under them, the amulet then at the foot of the picture.
       Measured from his chair: his face 1.28 m off at +5 degrees, the amulet 0.62 m off at -34) */
    const SEAT52 = { y: 1.18, span: 1.15, lo: -0.95, hi: 0.5, get pitch() { return isNarrow() ? -0.14 : -0.3; } };
    let seated52 = false;
    function seatHim() {
      if (!kit) return;
      const A = STATION.ask.at;
      yaw.position.set(A.x, SEAT52.y, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = SEAT52.pitch;
      if (kit.pose) kit.pose('lying', { y: SEAT52.y, yaw: A.ry, span: SEAT52.span, pitchLo: SEAT52.lo, pitchHi: SEAT52.hi, secs: 0.05 });
      if (kit.root) kit.root(true);
      seated52 = true;
    }
    function unseat52() { if (seated52 && kit && kit.root) kit.root(false); seated52 = false; }
    function askBegin() {
      lookAt0(LOOK_OF.ask); warm('ask');
      if (!seated52) seatHim();
      WORLD.glassOn(true); WORLD.amuletAt('table'); WORLD.parcelAt('none');
      if (WORLD.clock) WORLD.clock(AFTER_CALL);
      if (kit) { kit.objective(null, { complete: false }); kit.waypoint(null); }
      thread.asked = false; thread.shown = false;
      const run = play.run;
      if (play.found.has('e')) { after(1.2, () => { if (live(run)) openDecision(); }); return; }
      /* (build 13, R38: "After darren admits about not going back, the player should also say something before objective asks to
         open spirit vision") */
      play.busy = true;
      after(0.8, () => { if (!live(run)) return;
        say('zv52s3');                                         // "Can I look at it?"
        andThen(() => { if (!live(run)) return; play.busy = false;
          thread.asked = true;
          if (visOpen()) { threadSeen(); return; }
          thread.shown = true;
          if (kit) { kit.objective(W.objThread); kit.waypoint(SPOT.amulet); } }); });
    }
    function threadSeen() {
      if (play.busy || play.found.has('e')) return;
      play.busy = true; const run = play.run;
      if (kit) kit.waypoint(null);
      /* (build 13, R39 and R44: the thread's sting; from the amulet its whisper in its own language, the phrase it kept saying
         quieter now, its words where captions go; his line; Darren's question, and then the decision) */
      sfx52('u52stthread', 0.45, 0);
      /* (R58, 7 Dec 2026: "There should be no more spirit voices after pho is done": the amulet's whisper is gone; the sting
         and his line stay) */
      const done = () => { if (!live(run)) return;
        if (thread.hold) { after(0.5, done); return; }         // (a probe's hold, to photograph the thread: stage.dbg.thread)
        got('e');
        if (kit) kit.objective(null, thread.shown ? { complete: true } : undefined);
        say('zv52s4');                                         // "It's still tied to you. Right into your chest."
        sayDarren('dr52s4');                                   // "So what do I do now?"
        andThen(() => { play.busy = false; after(0.4, () => { if (live(run)) openDecision(); }); }); };
      after(4.6, done);
    }

    /* ================================================================ THE PLAY'S SOUND (the plan's 11; build 6: until then the
       play was silent but for its voices, every sound the films'). The sounds each phase can ask for are warmed as it begins
       (v10.2), its lines with them.
       THE BEDS (a_head.js `ambience`), eased by phase and beat: the café after closing; in `safe` under it the low drone that
       took the fridge's place at the turn, up once he has checked on him (the plan's 5 beat 2), and while his sight is open
       the Pee's murmur in it; in the tug of war its music, the wall clock, the drone and the murmur up as each pull-back is
       warned, his breath shortening as his strength runs down (its rate raised with it); after the call the fridge's hum back
       (the room a room again) and the confession's music, under the question too. Under a film, and under the cards after an
       ending (e5c1's R107), every one is 0: a film's own are its cues. LEVELS (v5.26): the café's where the opening film leaves
       it (0.5); the rest by their measured loudness (masters/v30.0/sound/measures-out.json: about -14.5 dBFS each, the café's
       -27.3, the murmur's -20.4, the tug's music -12.2, the confession's -13.0) to sit at -31 to -37 dBFS, the music at about
       -27; every bed is ducked under a voice by the engine */
    /* (a bed's short name is never a sound's name: the assembler reads quoted names: the clock's is episode 1's) */
    const BED_NAMES = ['cafe', 'fridge', 'drone', 'pee', 'm3', 'm6', 'wallclk', 'brth', 'm6a', 'sus', 'm2d'];
    const BED_SND = { cafe: 'u52bcafe', fridge: 'u52fridge', drone: 'u52drone', pee: 'u52pee', m3: 'u52m3tug', m6: 'u52m6conf', wallclk: 'u52clock', brth: 'u52breath', m6a: 'u52m6after', sus: 'u52m1sus', m2d: 'u52m2dread' };
    const BED_EASE = { cafe: 1.2, fridge: 1.5, drone: 1.0, pee: 0.6, m3: 1.5, m6: 2.0, wallclk: 1.0, brth: 0.6, m6a: 2.5, sus: 2.0, m2d: 2.0 };
    /* (R63, R64, 7 Dec 2026: A FILM'S MUSIC HANDED TO PLAY WITH NO GAP: "there should be a smoother music transition into the
       gameplay , now the music feels abruptly cut off". A film names the bed play goes on with and how far in it is (`HAND52`,
       set by the film's own track from its clock: z_tail.js), and under the film and under the chapter's card that bed stands
       at the level its phase will give it, times k, laid straight on (the film's track is the curve); play then takes it at
       the same level, on the same source. The card after a film keeps it heard: the engine's state stays 'cine' until play.
       Let go the moment play's own beds take over. LEVELS, measured (the encoded files' level where they sound): the
       suspense -21.2 dB at 0.55 is -26.4, as the film had it (0.62, -25.4; R56 set 0.2, -35.2: ten decibels quieter than the
       film, the cut he heard); the dread -15.6 dB, a third of it where a phone plays (HARM at encode), at 0.38 is -24.0,
       -28.7 where a phone plays, beside the brooding music's -28.7 at 0.15) */
    const HAND52 = { bed: '', k: 0 };
    const HAND_LVL = { sus: 0.55, m2d: 0.38 };
    const BED_ON = new Set(['play', 'decide', 'menu', 'inventory', 'ledger', 'unlock', 'picture']);
    const BEDS = { mix: {}, at: {} };
    for (const k of BED_NAMES) BEDS.mix[k] = 0;
    DATA.ambience.beds.forEach((b, i) => { for (const k in BED_SND) if (BED_SND[k] === b[0]) BEDS.at[k] = i; });
    const tugMix = { ts: 1, warnK: 0, on: false, live: false };
    const visOpen = () => { const v = kit && kit.vision ? kit.vision() : null; return !!(v && (v.on || v.held)); };
    function bedsTick(wdt, st) {
      if (!(wdt > 0)) return;
      const want = {}; for (const k of BED_NAMES) want[k] = 0;
      const B = DATA.ambience.beds;
      let hand = '';
      if (BED_ON.has(st) && phase) {
        HAND52.bed = ''; HAND52.k = 0;
        const sight = visOpen();
        /* (build 13: closing up, the café after closing and its fridge, a breath of the Pee's murmur under his sight; R56, 7 Dec
           2026: under it the suspense the opening film ended on (u52m1sus, mean -23.2 dB), as loud as the safe phase's music;
           KEEP HIM SAFE, the brooding music from the moment he lays Darren down, R32) */
        if (phase === 'close') { want.cafe = 0.5; want.fridge = 0.09; want.pee = sight ? 0.05 : 0; want.sus = HAND_LVL.sus; }
        /* (R61: before he lays him down, music; R64, 7 Dec 2026: "there should be a dramatic suspenseful music playing and not
           the calm ambient music": the dread, handed over from the turn's end) */
        else if (phase === 'safe') { want.cafe = 0.5; want.drone = play.found.has('c') ? 0.16 : 0.11; want.pee = sight ? 0.3 : 0.04; if (safe52.music) want.m3 = 0.15; else want.m2d = HAND_LVL.m2d; }
        else if (phase === 'tug') {
          const spent = 1 - tugMix.ts;
          /* (R23: the rhythm game plays its own music, u52m3beat; the old tug's bed is silent under it, the café low, the wall
             clock's tick down so it never fights the beat. R61, 7 Dec 2026: "Silent meaning no music": until its music begins,
             under its briefing, the brooding music laying him down began goes on, `live` the game's first frame) */
          want.cafe = 0.22; want.drone = 0.08 + 0.1 * tugMix.warnK; want.pee = 0.08 + 0.14 * tugMix.warnK; want.m3 = tugMix.live ? 0 : 0.15;
          want.wallclk = 0.03; want.brth = tugMix.on ? 0.04 + 0.08 * spent : 0;
          if (B[BEDS.at.brth]) B[BEDS.at.brth][3] = 1 + 0.35 * spent;
        }
        /* (after the call: the tired calm, R42, until he starts to admit it; then the confession's music, under the question too) */
        else { want.cafe = 0.5; want.fridge = 0.07; want.wallclk = 0.05; if (phase === 'sit' && !sit52.conf) want.m6a = 0.16; else want.m6 = 0.18; }
      }
      /* (R63, R64: under a film's end and the card, the bed the film hands to: HAND52) */
      else if ((st === 'cine' || st === 'chapter') && HAND52.bed && HAND_LVL[HAND52.bed] != null) {
        hand = HAND52.bed; want[hand] = HAND_LVL[hand] * Math.max(0, Math.min(1, +HAND52.k || 0));
      }
      /* (R31 of docs/V33.0-E5C5-PLAN.md: Spirit Vision now draws the world's beds back as it opens, as it does where it began;
         the Pee's murmur is what his sight is opened to hear here, so it keeps its own level: the duck divided out of it) */
      const vk52 = kit && kit.vision ? ((kit.vision() || {}).k || 0) : 0, vdk52 = (DATA.vision && DATA.vision.sound && DATA.vision.sound.duck) || 0;
      const peeKeep = 1 / Math.max(0.4, 1 - vdk52 * vk52);
      for (const n of BED_NAMES) { BEDS.mix[n] += (want[n] - BEDS.mix[n]) * (n === hand ? 1 : (1 - Math.exp(-wdt / BED_EASE[n]))); if (B[BEDS.at[n]]) B[BEDS.at[n]][1] = n === 'pee' ? BEDS.mix[n] * peeKeep : BEDS.mix[n]; }
    }
    /* THE PLACE'S OWN SMALL SOUNDS (v21.13): one at a time from a seeded stream on the play's clock, each panned to where it
       comes from, held back while a voice speaks, only in the phases they fit, rewound by reset(): the espresso machine
       ticking as it cools, a motorbike and a far bus through the glass, now and then a gecko on the wall outside (where each
       comes from: atMachine the machine on the counter, atStreet the road through the glass) */
    const AMB_AT = { atMachine: () => [-1.2, -4.6], atStreet: () => [0.6, 7.0], atPendant: () => [-0.5, -4.55], atCups: () => [TABLE.x, TABLE.z] };
    const AMB52 = {
      close: { gap: [5.0, 9.0], list: [['u52espresso', 0.22, 'atMachine'], ['u52moto', 0.16, 'atStreet'], ['u52bus', 0.12, 'atStreet'], ['u52gecko', 0.13, 'atStreet']] },
      /* (build 13, R37: the café wrong once it has him: a light flickering, the cups rattling on their own) */
      safe: { gap: [5.0, 9.0], list: [['u52espresso', 0.2, 'atMachine'], ['u52moto', 0.15, 'atStreet'], ['u52flicker', 0.3, 'atPendant'], ['u52rattle', 0.3, 'atCups'], ['u52bus', 0.11, 'atStreet'], ['u52gecko', 0.13, 'atStreet']] },
      sit:  { gap: [7.0, 13.0], list: [['u52espresso', 0.18, 'atMachine'], ['u52moto', 0.13, 'atStreet'], ['u52bus', 0.1, 'atStreet']] },
      ask:  { gap: [8.0, 14.0], list: [['u52moto', 0.11, 'atStreet'], ['u52bus', 0.09, 'atStreet']] }
    };
    const amb52 = { next: -1, q: 1, phase: '' };
    const ambRnd = () => ((amb52.q = (amb52.q * 9301 + 49297) % 233280) / 233280);
    function ambTick() {
      const A = AMB52[phase]; if (!A) return;
      if (amb52.phase !== phase) { amb52.phase = phase; amb52.q = 1 + phase.length * 17; amb52.next = dayClock.t + 3 + ambRnd() * 3; }
      if (dayClock.t < amb52.next) return;
      if (lineBusy()) { amb52.next = dayClock.t + 1.5; return; }
      const it = A.list[Math.floor(ambRnd() * A.list.length) % A.list.length], at = AMB_AT[it[2]] ? AMB_AT[it[2]]() : null;
      sfx52(it[0], it[1], at ? panTo(at[0], at[1]) : 0);
      /* (the light that flickers with its sound: the pendant over the counter dips, eased back: WORLD.light) */
      if (it[0] === 'u52flicker' && WORLD.flicker) WORLD.flicker(1.6);
      amb52.next = dayClock.t + A.gap[0] + ambRnd() * (A.gap[1] - A.gap[0]);
    }
    /* a one-shot of the play (a literal name, warmed with its phase: v10.2), panned to where it comes from */
    function sfx52(name, vol, pan = 0) { FC52.say(name); if (worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, 1, pan); }
    function panTo(x, z) { const dx = x - myX(), dz = z - myZ(), a = Math.atan2(dx, -dz) + yaw.rotation.y; return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75); }
    function soundReset() {
      for (const k of BED_NAMES) BEDS.mix[k] = 0;
      HAND52.bed = ''; HAND52.k = 0;
      for (const b of DATA.ambience.beds) { b[1] = 0; if (b.length > 3) b[3] = 1; }
      amb52.next = -1; amb52.q = 1; amb52.phase = '';
      tugMix.ts = 1; tugMix.warnK = 0; tugMix.on = false; tugMix.live = false; tug52.held = false; tug52.creakAt = 0; tug52.bpm = 0;
    }
    const LINE_WARM = { close: /^(zv52o[4-6]|dr52o[2567])$/, safe: /^zv52k/, tug: /^zv52g/, sit: /^(dr52s[123]|zv52s[12])$/, ask: /^(zv52s[34]|dr52s4|zv52[A-D])$/ };
    const WARM52 = {
      close: ['u52chair', 'u52cup', 'u52espresso', 'u52moto', 'u52bus', 'u52car', 'u52gecko', 'u52vison', 'u52visoff', 'u52stlook', 'u52phi5', 'u52heart',
              'u52mrtin', 'u52mrtout'],                                      // (the night's trains, fourteen seconds each: the first of them went by without a sound)
      safe: ['u52mrtin', 'u52mrtout', 'u52scrape', 'u52espresso', 'u52moto', 'u52bus', 'u52car', 'u52gecko', 'u52vison', 'u52visoff', 'u52heart', 'u52stcold', 'u52stlook', 'u52phi1', 'u52phi4',
             'u52grn1', 'u52grn2', 'u52grn3', 'u52grn4', 'u52moan1', 'u52moan2', 'u52moan3', 'u52flicker', 'u52rattle', 'u52sttug'],
      tug: ['u52mrtin', 'u52mrtout', 'u52creak', 'u52yank', 'u52oof', 'u52heart', 'u52car', 'u52m3beat', 'u52tap', 'u52sttug', 'u52stspent', 'u52rspawn1', 'u52rspawn2', 'u52rspawn3',
            'u52rgood1', 'u52rgood2', 'u52rgood3', 'u52roff1', 'u52roff2', 'u52rmiss1', 'u52rmiss2', 'u52rmiss3', 'u52wraith1', 'u52wraith2', 'u52wraith3',
            'u52grl1', 'u52grl2', 'u52grl3', 'u52grn1', 'u52grn2', 'u52grn3', 'u52grn4', 'u52phi2', 'u52phi3'],
      sit: ['u52mrtin', 'u52mrtout', 'u52tap', 'u52glass', 'u52espresso', 'u52moto', 'u52bus', 'u52car', 'u52vison', 'u52visoff', 'u52heart'],
      ask: ['u52mrtin', 'u52mrtout', 'u52moto', 'u52bus', 'u52car', 'u52vison', 'u52visoff', 'u52heart', 'u52stthread']
    };
    function warm(p) {
      if (!warmSounds) return;
      const L = Object.keys(LINES).filter(k => LINE_WARM[p] && LINE_WARM[p].test(k) && VOICED.has(k));
      warmSounds([...L, ...(WARM52[p] || [])]);
    }

    /* ================================================================ THE THREAD (the plan's 5, beat 6: "Spirit Vision on it:
       a faint dark thread from the amulet to him"; build 6). Seen only through Spirit Vision (ctx.spirit: the vision's own
       layer, drawn nowhere else), from the amulet where he set it on the table to Darren's chest (his rig's upper spine, a
       little before it), sagging a little; a slow beat runs along it from the amulet to him, and a small dark knot holds it at
       the amulet. Drawn only while the question stands (`ask`, not under a film or the cards after it); its pieces rebuilt only
       when his chest or the amulet has moved a millimetre (e5c1's red line's way). Never made where the vision has no picture
       (a plain tube must never be drawn in the world) */
    const THREAD_N = 12, THREAD_R = 0.005, THREAD_LOOK = { color: 0x5a2696, fill: 0.75, rim: 1.1, flicker: 0.12, xray: 0.6 };
    const thread = { segs: [], fx: [], knot: null, knotFx: null, key: '', k: 0, t: 0, asked: false, shown: false, dead: false, hold: false };
    const _ta = new THREE.Vector3(), _tc = new THREE.Vector3(), _tf = new THREE.Vector3();
    function threadEnds() {
      const a = WORLD.things.amulet; if (!a || !a.visible) return false;
      a.getWorldPosition(_ta); _ta.y += 0.012;
      const P = cast.darren, b = P && P.ready && !P.hidden && P.bone && (P.bone.Spine || P.bone.Spine01 || P.bone.neck);
      if (b) { b.getWorldPosition(_tc); _tf.set(0, 0, 1).applyQuaternion(P.group.quaternion); _tf.y = 0; if (_tf.lengthSq() > 1e-6) _tf.normalize(); _tc.addScaledVector(_tf, 0.09); _tc.y -= 0.05; }
      else _tc.set(DARREN_SIT.x - 0.1, BENCH.seat + 0.55, DARREN_SIT.z);
      return true;
    }
    function threadMake() {
      if (!ctx.spirit) { thread.dead = true; return; }
      for (let i = 0; i < THREAD_N; i++) {
        const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial()); m.visible = false; m.frustumCulled = false; m.name = 'the thread ' + i;
        world.add(m); thread.segs.push(m);
        const sp = ctx.spirit(m, THREAD_LOOK); if (!sp) { thread.dead = true; return; } thread.fx.push(sp);
      }
      const km = new THREE.Mesh(new THREE.SphereGeometry(0.02, 12, 10), new THREE.MeshBasicMaterial()); km.visible = false; km.frustumCulled = false; km.name = 'the thread\'s knot';
      world.add(km); thread.knot = km; thread.knotFx = ctx.spirit(km, Object.assign({}, THREAD_LOOK, { fill: 0.5, rim: 1.4, flicker: 0.25 }));
      if (!thread.knotFx) thread.dead = true;
    }
    function threadShape() {
      const d = _tc.clone().sub(_ta), mid = (u, sag) => _ta.clone().addScaledVector(d, u).add(new THREE.Vector3(0, sag, 0));
      const C = new THREE.CatmullRomCurve3([_ta.clone(), mid(0.33, -0.022), mid(0.66, -0.016), _tc.clone()]);
      for (let i = 0; i < THREAD_N; i++) {
        const pts = []; for (let j = 0; j <= 4; j++) pts.push(C.getPoint((i + j / 4) / THREAD_N));
        const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 6, THREAD_R, 8, false), m = thread.segs[i];
        m.geometry.dispose(); m.geometry = g;
      }
      thread.knot.position.copy(_ta);
    }
    function threadTick(wdt, st) {
      if (thread.dead) return;
      const want = phase === 'ask' && BED_ON.has(st) ? 1 : 0;
      thread.k += (want - thread.k) * (1 - Math.exp(-(wdt || 0) / 0.5)); thread.t += wdt || 0;
      const on = thread.k > 0.01 && threadEnds();
      if (!on) { if (thread.knot && thread.knot.visible) { for (const m of thread.segs) m.visible = false; thread.knot.visible = false; } return; }
      if (!thread.segs.length) { threadMake(); if (thread.dead) return; }
      const key = [_ta.x, _ta.y, _ta.z, _tc.x, _tc.y, _tc.z].map(v => v.toFixed(3)).join(',');
      if (key !== thread.key) { thread.key = key; threadShape(); }
      /* (the beat along it: a soft swell from the amulet to him every 3.2 s) */
      const front = (thread.t / 3.2) % 1 * 1.6 - 0.3;
      for (let i = 0; i < THREAD_N; i++) {
        const u = i / (THREAD_N - 1), b = Math.exp(-Math.pow((u - front) / 0.14, 2));
        thread.segs[i].visible = true; thread.fx[i].set('uAlpha', thread.k * (0.55 + 0.45 * b));
      }
      thread.knot.visible = true; thread.knotFx.set('uAlpha', thread.k * (0.7 + 0.3 * Math.sin(thread.t * 2.1)));
    }
    function threadReset() { thread.k = 0; thread.t = 0; thread.key = ''; thread.asked = false; thread.shown = false; for (const m of thread.segs) m.visible = false; if (thread.knot) thread.knot.visible = false; }

    /* ================================================================ SPIRIT VISION'S STRAIN (the plan's 6: "strained as
       there", episode 4 chapter 4's, build 6): his heart climbs while his sight is open and settles while it is shut, drawn as
       the ring on the eye (the fifty-ninth seam), red from 0.85, where the eye asks him to close it; past full his nerve
       (Sanity) drains a point a second, never under 20. A full ring is 40 s of sight; shut, it empties in 3 s. The eye asks him
       to OPEN while the order to look at the amulet stands. Never in the tug of war (his sight is shut as it begins; the
       tug's heart is its own) */
    const STRAIN = { up: 1 / 40, down: 1 / 3.0, drain: 1.0, floor: 20, warn: 0.85 };
    const strain = { heat: 0, step: -1, urge: false };
    function strainTick(wdt) {
      if (!kit || !kit.vision) return;
      if (phase === 'tug') { strain.heat = Math.max(0, strain.heat - STRAIN.down * wdt); strain.step = -1; if (kit.visionStrain) kit.visionStrain(null); return; }
      const open = visOpen();
      strain.heat = Math.max(0, Math.min(1.2, strain.heat + (open ? STRAIN.up : -STRAIN.down) * wdt));
      const step = !open ? -1 : strain.heat >= 1 ? 3 : strain.heat >= 0.75 ? 2 : strain.heat >= 0.45 ? 1 : 0;
      if (step !== strain.step) {
        if (kit.pulse) kit.pulse(step < 0 ? null : { bpm: [100, 116, 134, 156][step], secs: 2, erratic: step === 3 ? 0.35 : 0, sound: 'u52heart', vol: 0.28 });
        strain.step = step;
      }
      if (open && strain.heat >= 1 && getState() === 'play') {
        const v = kit.stat ? kit.stat('sanity') : null, room = (Number.isFinite(v) ? v : 100) - STRAIN.floor;
        if (room > 0) kit.award('sanity', -Math.min(room, STRAIN.drain * wdt), { minigame: true });
      }
      if (kit.visionStrain) kit.visionStrain(strain.heat > 0.002 ? Math.min(1, strain.heat) : null, { warn: STRAIN.warn });
      if (kit.visionUrge) {
        /* (build 13: the eye asks to open for each order to look: the thread's, and Darren's in closing up and keep him safe) */
        const asks = !play.busy && !open && ((phase === 'ask' && thread.asked && !play.found.has('e')) || (phase === 'close' && play.found.has('m') && !play.found.has('v'))
                     || (phase === 'safe' && play.found.has('c') && !play.found.has('v')));
        const want = open && strain.heat >= STRAIN.warn ? 'close' : asks ? 'open' : false;
        if (want !== strain.urge) { strain.urge = want; kit.visionUrge(want); }
      }
    }
    function strainReset() { strain.heat = 0; strain.step = -1; strain.urge = false; if (kit && kit.visionStrain) kit.visionStrain(null); }

    /* ================================================================ DARREN IN THE TUG OF WAR (build 6): trembling as a
       pull-back is warned and jolted as it comes, laid on his group's place as a few millimetres and taken off again (never a
       pose: his take is left as it is); off under a film and whenever the phase is left */
    const shake52 = { k: 0, jolt: 0, base: null, t: 0, last: null };
    /* (build 13: whoever else puts him somewhere (laying him down, a phase's station) has moved his base: a place that is not
       the one this wrote last is taken as the new base, and the old one is never put back over it. Built first with the
       base kept, the tremble that runs all through `safe` held him at his seat's place as he was laid, and he lay inside the
       bench: the play's probe, measured from his bones) */
    function shakeMoved(P) { return !!(shake52.base && shake52.last && P.group.position.distanceToSquared(shake52.last) > 1e-12); }
    function shakeTick(wdt, st) {
      const P = cast.darren; if (!P || !P.group) return;
      shake52.jolt = Math.max(0, shake52.jolt - (wdt || 0) / 0.3);
      const on = (phase === 'tug' || phase === 'safe') && st === 'play' && (shake52.k > 0.001 || shake52.jolt > 0.001 || TUGFX.sway > 0.001);
      if (shakeMoved(P)) shake52.base = null;
      if (!on) { if (shake52.base) { P.group.position.copy(shake52.base); shake52.base = null; } return; }
      if (!shake52.base) shake52.base = P.group.position.clone();
      shake52.t += wdt || 0;
      /* (R48's debug, R34: "his body should have some shaking": 0.0028 a unit of k was 1.3 mm at `safe`'s 0.45, under a pixel
         of a phone at the distance he is met; 0.008 is 3.6 mm there, about four pixels, a shiver, and 8 mm as the tug's line
         darkens) */
      const t = shake52.t, a = 0.008 * shake52.k, j = 0.012 * shake52.jolt * shake52.jolt, B = shake52.base;
      /* (build 13, R33: jerked side to side on a lost bar, across his length, dying away in under a second) */
      const sw = 0.035 * TUGFX.sway * Math.sin(TUGFX.swayT * 13) * TUGFX.swayDir;
      P.group.position.set(B.x + a * Math.sin(t * 83) + a * 0.6 * Math.sin(t * 131 + 1.3) + j + sw, B.y, B.z + a * Math.sin(t * 97 + 0.7));
      shake52.last = (shake52.last || P.group.position.clone()).copy(P.group.position);
    }
    function shakeOff() { const P = cast.darren; if (shake52.base && P && P.group && !shakeMoved(P)) P.group.position.copy(shake52.base); shake52.base = null; shake52.last = null; shake52.k = 0; shake52.jolt = 0; }

    /* ---------------------------------------------------------------- the things he can press (each offered only in its
       phase, only while no line is handing off, and never once it is done: derived, so a replay needs nothing put back) */
    const hotspots = [
      /* (build 13, closing up) */
      { id: 'chairA', pos: SPOT.chairA, radius: 1.8, prompt: W.hotChair, markY: 0, hits: markHit(() => SPOT.chairA),
        enabled: () => phase === 'close' && !play.busy && !play.found.has('a'), onInteract() { return chairPut('a'); } },
      { id: 'chairB', pos: SPOT.chairB, radius: 1.8, prompt: W.hotChair, markY: 0, hits: markHit(() => SPOT.chairB),
        enabled: () => phase === 'close' && !play.busy && !play.found.has('b'), onInteract() { return chairPut('b'); } },
      { id: 'coffee', pos: SPOT.coffee, radius: 1.8, prompt: W.hotCoffee, markY: 0, hits: markHit(() => SPOT.coffee),
        enabled: () => phase === 'close' && !play.busy && play.found.has('a') && play.found.has('b') && !play.found.has('k'), onInteract() { return coffeePick(); } },
      { id: 'amuletShelf', pos: SPOT.amuletShelf, radius: 1.9, prompt: W.hotAmuletShelf, markY: 0, hits: markHit(() => SPOT.amuletShelf),
        enabled: () => phase === 'close' && !play.busy && play.found.has('k') && !play.found.has('m'), onInteract() { return amuletLook(); } },
      { id: 'coffeeTable', pos: SPOT.table, radius: 1.8, prompt: W.hotCoffeeTable, markY: 0, hits: markHit(() => SPOT.table),
        enabled: () => phase === 'close' && !play.busy && play.found.has('v'), onInteract() { return coffeeDown(); } },
      { id: 'table', pos: SPOT.table, radius: 1.8, prompt: W.hotTable, markY: 0, hits: markHit(() => SPOT.table),
        enabled: () => phase === 'safe' && !play.busy && !play.found.has('t'), onInteract() { return moveTable(); } },
      { id: 'lay', pos: SPOT.bench, radius: 1.8, prompt: W.hotLay, markY: 0, hits: markHit(() => SPOT.bench),
        enabled: () => phase === 'safe' && !play.busy && play.found.has('t') && !play.found.has('l'), onInteract() { return layDown(); } },
      { id: 'check', pos: SPOT.head, radius: 1.8, prompt: W.hotCheck, markY: 0, hits: markHit(() => SPOT.head),
        enabled: () => phase === 'safe' && !play.busy && play.found.has('l') && !play.found.has('c'), onInteract() { return checkOn(); } },
      { id: 'draw', pos: SPOT.head, radius: 1.8, prompt: W.hotDraw, markY: 0, hits: markHit(() => SPOT.head),
        enabled: () => phase === 'safe' && !play.busy && play.found.has('c') && play.found.has('v'), onInteract() { return drawOut(); } },
      { id: 'tap', pos: SPOT.tap, radius: 1.8, prompt: W.hotTap, markY: 0, hits: markHit(() => SPOT.tap),
        enabled: () => phase === 'sit' && !play.busy && !play.found.has('w'), onInteract() { return fetchWater(); } },
      { id: 'besidehim', pos: SPOT.chair, radius: 1.8, prompt: W.hotSit, markY: 0, hits: markHit(() => SPOT.chair),
        enabled: () => phase === 'sit' && !play.busy && play.found.has('w') && !play.found.has('s'), onInteract() { return sitDown(); } }
    ];

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    /* DARREN WHILE IT HAS HIM (build 13, R34: "his body should have some shaking and he should groan from time to time"): a fine
       tremble all through `safe` (shake52.k), and every 5 to 9 s, when nobody is speaking, a groan or a moan from him with a
       jolt through his body (seated, his groans; lying, softer) */
    const groan52 = { next: 0, q: 7 };
    function groanTick() {
      if (phase !== 'safe') return;
      shake52.k = 0.45;
      if (dayClock.t < groan52.next) return;
      if (lineBusy()) { groan52.next = dayClock.t + 1.2; return; }
      groan52.q = (groan52.q * 9301 + 49297) % 233280; const u = groan52.q / 233280;
      const laid = play.found.has('l'), list = laid ? ['u52moan1', 'u52moan2', 'u52moan3', 'u52grn4'] : ['u52grn1', 'u52grn2', 'u52grn3', 'u52moan2'];
      sfx52(list[Math.floor(u * list.length) % list.length], laid ? 0.4 : 0.5, darrenPan());
      shake52.jolt = laid ? 0.6 : 1;
      groan52.next = dayClock.t + 5 + 4 * u;
    }
    /* THE PHI'S GLOW WITH ITS WORDS (build 13, R44: how the language is seen): while it speaks the dark over Darren swells in
       Spirit Vision and settles after (eased; in play only: a film sets its own) */
    function phiGlowTick(wdt, st) {
      phi52.k += ((wallClock.t < phi52.until ? 1 : 0) - phi52.k) * (1 - Math.exp(-(wdt || 0) / 0.35));
      if (st !== 'play' || !(phase === 'close' || phase === 'safe' || phase === 'tug')) return;
      const base = phase === 'close' ? AURA_FAINT : 1;
      auraOf(base * (1 + 0.6 * phi52.k), 0);
    }
    /* THE MRT'S TRAINS IN PLAY (build 13, R41): their own clock, wall time while the café is played (a tenth of a second a frame
       at most: a hidden tab's time never counts), the world's timetable laid from it every frame (b_world.js trainsAt); under a
       film the film's own clock for them, or none; each train heard as it comes in and as it pulls out, from its side,
       softer under the tug of war */
    const mrt52 = { t: 0 };
    function mrtTick(wdt, st) {
      if (!WORLD.trainsAt) return;
      if (st === 'play') {
        const t0 = mrt52.t; mrt52.t += Math.min(0.1, wdt || 0); WORLD.trainFilm(null); WORLD.trainsAt(mrt52.t); if (WORLD.extrasAt) WORLD.extrasAt(mrt52.t);
        for (const c of WORLD.trainCues(t0, mrt52.t)) {
          const v = phase === 'tug' ? 0.3 : 0.45, pan = panTo(c.x, c.z);
          if (c.arrive) sfx52('u52mrtin', v, pan); else sfx52('u52mrtout', v, pan); }
        /* (R53: each of the night's cars on Lorong 25A heard as it passes the glass, from its side, softer under the tug of war) */
        if (WORLD.trafficCues) for (const c of WORLD.trafficCues(t0, mrt52.t)) sfx52('u52car', phase === 'tug' ? 0.2 : 0.34, panTo(c.x, c.z));
      } else if (st === 'cine') WORLD.trainsAt(WORLD.trainFilmT());
    }
    function storyTick(wdt) { ambTick(); strainTick(wdt); groanTick(); sightTick(); }
    function fxTick(wdt, st) { flTick(wdt, st); shakeTick(wdt, st); tugShakeTick(wdt, st); phiGlowTick(wdt, st); bedsTick(wdt, st); threadTick(wdt, st); mrtTick(wdt, st); frontFaces(cast.darren); }

    /* ---------------------------------------------------------------- a phase set from outside (a probe; the walk
       test's later grounds) and a phase applied from the save (a Continue, the selector, a replay: every phase is
       covered, and anything else is the first) */
    function setPhase(p) { applyPhase(PHASES.includes(p) ? p : 'close'); saveMark(); }
    function playClear() {
      if (!kit) return;
      if (kit.pulse) kit.pulse(null); if (kit.hush) kit.hush(0, { secs: 0 }); if (kit.lens) kit.lens(null, { secs: 0 });
      if (kit.visionUrge) kit.visionUrge(false);
      shakeOff(); tugShakeOff(); strainReset(); threadReset(); unseat52();
      flRestore();
      if (kit.pose) kit.pose('standing', { secs: 0.05 });
    }
    function applyPhase(saved) {
      const R = readMark(saved);
      /* (a jump from one phase to another drops what the last one had queued: its lines, its timers, its busy hand-off:
         the v21.25 law, a phase jump leaves the line queue full) */
      phase = R.p; play.run++; play.busy = false; play.found = new Set(R.found); decOpen = false;
      lineQ.length = 0; speakReset(); dropTodo();
      if (kit && kit.captions) kit.captions(null);
      if (kit && kit.eventActive && kit.eventActive() && kit.abortEvent) kit.abortEvent();
      playClear();
      /* (the table: where it stands in `safe` until he moves it; slid clear while Darren lies on the floor (`tug`); back between
         them once he sits up again (`sit`, `ask`: put back in the black after the call) */
      safe52.tableK = R.p === 'tug' ? 1 : 0; tableAt(safe52.tableK);
      /* (build 13: the chairs put up and the coffees on his table from `safe` on; closing up sets its own from its receipts) */
      for (const s of ['a', 'b']) { CLOSE52.k[s] = R.p === 'close' ? 0 : 1; WORLD.chairUp(CLOSE52.chairs[s], CLOSE52.k[s]); }
      WORLD.cupsAt(R.p === 'close' ? 'counter' : 'table');
      safe52.music = R.p === 'safe' && R.found.includes('l'); sit52.conf = false; phi52.until = 0; tugFxReset();
      worldPhase(R.p);
      if (R.p === 'close') closeBegin(R.found);
      else if (R.p === 'safe') safeBegin(R.found);
      else if (R.p === 'tug') tugBegin();
      else if (R.p === 'sit') sitBegin(R.found);
      else { phase = 'ask'; worldPhase('ask'); askBegin(); }
    }
    function storyReset() {
      play.run++; play.busy = false; play.found = new Set(); decOpen = false;
      mrt52.t = 0; if (WORLD.trainFilm) { WORLD.trainFilm(null); WORLD.trainsAt(null); } if (WORLD.extrasAt) WORLD.extrasAt(null);
      soundReset();
      if (kit && kit.captions) kit.captions(null);
      playClear();
      safe52.tableK = 0; tableAt(0);
      /* (build 13: the café as the opening leaves it: the two chairs still down, the coffees on the counter) */
      for (const s of ['a', 'b']) { CLOSE52.k[s] = 0; WORLD.chairUp(CLOSE52.chairs[s], 0); }
      WORLD.cupsAt('counter');
      safe52.music = false; sit52.conf = false; phi52.k = 0; phi52.until = 0; groan52.next = 0; groan52.q = 7; tugFxReset();
      if (WORLD.clock) WORLD.clock('10:12');
      lookAt0('CAFE');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, table: +safe52.tableK.toFixed(2), held: FL.held.size }; }
