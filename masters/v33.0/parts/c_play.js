    /* ================================================================ THE PLAY (masters/v33.0/parts/c_play.js: the plan's 8 and
       9, its 10)
       THE PHASES (the plan's 8: each a save): room -> hers -> ask.
         room   HIS ROOM, 914: "Put your bag down." (the luggage rack), "Close the curtains." (the window), "Turn off the main
                light." (the switch by the bed): the room down to its lamps; "Everything seemed normal."; then the first
                blow inside the wall; "Find where the banging is coming from." (it is loudest at the mirror's left side;
                within a metre it stops); "It seemed to come from one side of my room. Near the mirror."; three knocks at his
                door; "Answer the door." (a press): THE KNOCK's film (`knock`), `hers` booked before it
         hers   HER ROOM, 916: "Look around her room." (three marks: her suitcase, the dressing table, the window), her lines
                and his as he looks; then THE MIRROR's film (`mirror`, unskippable the first time), `ask` booked before it
         ask    the decision (the plan's 10), opened as the mirror's film ends; opened again from her mirror
       A Continue lands at the START of its phase, and what was done rides the phase string. The phase string is the save's
       only receipt (v7.3). THE NIGHT'S LEDGER rides it too, in capitals, carried from phase to phase (the plan's 9.4: what
       each choice and quick moment changes, read by the endings): H he said "Hello?" to the wall; P he told her it was the
       pipes; X she fell (the catch missed); 1, 2, 3 the glimpses seen.
       THE M1 SKELETON (the tracker's CP1.3): the night's own moments (CHOOSE, QUICK, DON'T MOVE, HOLD YOUR BREATH, the
       glimpses, the moth) are M2's engine pieces and M5's and M6's play; until then each choice takes the quieter way (the
       plan's 9.2: what a closed ring takes) and the ledger stays empty */
    const W = DATA.words;
    const PHASES = ['room', 'hers', 'ask'];
    const LEDGER = ['H', 'P', 'X', '1', '2', '3'];
    /* THE RECEIPTS a phase can carry on the phase string:
         room  b the bag down, c the curtains closed, l the main light off, f the banging found, k the knock heard
         hers  s her suitcase, t her dressing table, w her window (each looked at)
         and the ledger's capitals in every phase from the one they can be set in */
    const RECEIPTS = { room: ['n', 'b', 'c', 'l', 'f', 'k', 'H', '1'], hers: ['s', 't', 'w', 'H', 'P', '1', '2', '3'], ask: ['H', 'P', 'X', '1', '2', '3'] };
    const play = { run: 0, busy: false, found: new Set() };
    let phase = null, booted = false, decOpen = false, lookName = 'ROOM';
    const live = (run) => alive && run === play.run;
    const myX = () => yaw.position.x, myZ = () => yaw.position.z;
    const distTo = (x, z) => Math.hypot(myX() - x, myZ() - z);
    const ledger = (c) => play.found.has(c);

    function mark() { return (RECEIPTS[phase] || []).filter(c => play.found.has(c)).join(','); }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'room', f = new Set(tag.split(',').filter(Boolean));   // (a chapter-start save, no phase, begins in his room)
      return { p, found: RECEIPTS[p].filter(c => f.has(c)) };
    }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }
    function got(c) { play.found.add(c); saveMark(); }
    /* A PHASE BOOKED: the phase string says it from now, with nothing done in it yet but the ledger it carries; the order
       that was up is done, and the new phase's order waits for whatever hands off to it (v21.21) */
    function book(p) {
      const keep = [...play.found].filter(c => LEDGER.includes(c) && RECEIPTS[p].includes(c));
      phase = p; play.found = new Set(keep); warm(p);
      if (kit) { kit.setPhase(p + ':' + mark()); kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
      strain.urge = false;
    }

    /* ---------------------------------------------------------------- the light of each phase (the chapter's own presets) */
    function lookAt0(name, secs = 0) { lookName = name; worldLook(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || HALL, secs); }

    /* ---------------------------------------------------------------- the chapter's clock and its one voice at a time
       (chapter 3's queue, as episode 4 and episode 5's chapters copy it). The clock runs in play only, on wall time, so a
       panel stands it still while a voice plays on (v21.21); the line queue and every timer of the play run on it. */
    const dayClock = { t: 0 };
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const heard = new Set();
    const speak = { until: 0, pending: null, voiceTo: 0, src: null, name: null };
    function speakReset() { speak.until = 0; speak.pending = null; speak.voiceTo = 0; speak.src = null; speak.name = null; }
    const lineBusy = () => dayClock.t < speak.until || !!speak.pending || lineQ.length > 0;
    /* A LINE WHOSE TAKE HAS NOT LANDED IS SHOWN: its words at the foot of the screen for its length, under who says them */
    function showLine(name) {
      const L = LINES[name];
      if (!L || !kit || !kit.captions) return;
      kit.captions([{ at: 0, end: (SECS[name] || 2.5) + 0.4, text: L[2], sub: WHO[L[0]] || '' }]);
    }
    /* WHO SAYS IT TALKS FROM THE LINE'S OWN START and rests after (v11.4), and looks at the lens */
    const SPEAKER = { ch: () => cast.cheryl };
    function speakerStarts(name) {
      faceSay(name); const L = LINES[name], f = L && SPEAKER[L[0]]; if (!f) return;
      const P = f(); if (!P || !P.ready || P.hidden) return;      // (R69, R170: `faceSay`: her lips on the line's own sounds, or how she takes another's line: c_zface.js)
      if (P.talkTake && !P.stillTalk) talk(P, SECS[name] || 2.5);
      gaze(P, 'lens', { secs: 0.7, reach: 0.7 });
      after((SECS[name] || 2.5) + 0.6, () => { if (P.gaze && P.gaze.target === 'lens') gaze(P, null, { secs: 1.0 }); });
    }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length; a line with no take
       yet (not in VOICED) is shown at once; a voiced line whose bytes have not landed is held a while and then shown, so a
       beat chained on a line never stops */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = (silent) => { speak.voiceTo = dayClock.t + (SECS[name] || 2.5); speak.until = speak.voiceTo + 0.25; heard.add(name); speakerStarts(name); if (silent) showLine(name); if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if (!VOICED.has(name)) { start(true); return true; }
      if ((soundOff && soundOff()) || !worldSfx) { start(false); return true; }
      { const src = worldSfx(name, vol, 1, pan); if (src) { speak.src = src; speak.name = name; start(false); return true; } }
      speak.pending = { name, vol, start, pan, give: dayClock.t + 6.0 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (soundOff && soundOff()) { speak.pending = null; q.start(false); return; }
      if (dayClock.t > q.give) { speak.pending = null; q.start(true); return; }
      const src = worldSfx(q.name, q.vol, 1, q.pan);
      if (src) { speak.pending = null; speak.src = src; speak.name = q.name; q.start(false); }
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
    /* a line of the script, by its key; a person's line heard from where they stand */
    function say(name) { if (!LINES[name]) console.warn('e5c5: no line ' + name + ' in the script'); queueLine(name); }
    function sayFrom(P, name) { if (!LINES[name]) console.warn('e5c5: no line ' + name + ' in the script'); queueLine(name, null, 1, P && P.group ? panTo(P.group.position.x, P.group.position.z) : 0); }
    /* what follows the lines now queued, once every one of them is done (v21.21); dropped if the phase has been left */
    function andThen(fn) { const run = play.run; queueFn(() => { if (live(run)) fn(); }); }

    /* ---------------------------------------------------------------- the orders (one at a time, after the lines that
       hand off to them: v21.21; COMPLETE only for what he did: v8.7), each marked where it lives (v14.8) */
    function objectiveFor(opts) {
      if (!kit || play.busy) return;
      let o = null, wp = null;
      if (phase === 'room') {
        if (!play.found.has('b')) { o = W.objBag; room.bagAt = bagStage(); wp = room.bagAt === 1 ? BAGWAY : SPOT.rack; }
        else if (!play.found.has('c')) { o = W.objCurtains; wp = SPOT.curtains; }
        else if (!play.found.has('l')) { o = W.objLight; wp = SPOT.switch; }
        /* (R48, 21 Dec 2026: "i cant even hear any banging, and i dont know where to go, the objective cant be cleared?":
           on a phone's speaker the blow's low thud is barely there, and the order had no mark. The mark comes with the first
           blow, on the side of the mirror it is loudest at: v14.8, the next place is always marked once it is the goal) */
        else if (room.banging && !play.found.has('f')) { o = W.objFind; wp = room.blows > 0 ? SPOT.bang : null; }
        else if (play.found.has('k')) { o = W.objDoor; wp = SPOT.door914; }
      } else if (phase === 'hers' && hers.looking) { o = W.objLook; wp = null; }
      kit.objective(o, opts);
      kit.waypoint(wp);
    }

    /* ---------------------------------------------------------------- a film from play, and what it hands to. A film
       the engine will not play (not in play, or no such film) costs the film, never the story: its hand-off runs */
    function film(key, next, o = {}) {
      herOff();                                                  // (no film's lens or way ever meets her solid)
      const run = play.run, go = () => { if (live(run)) next(); };
      if (!kit || !kit.film || !kit.film(key, Object.assign({ onDone: go, layFirst: true }, o))) go();
    }

    /* ================================================================ WHERE HE IS AND WHAT HE PRESSES (each mark at the
       height it is read at: v7.5; each a press on the thing itself: v14.7) */
    const SPOT = {
      rack:     { x: ROOMS.r914.rackAt[0], y: 0.9, z: ROOMS.r914.rackAt[2] },
      curtains: { x: ROOMS.r914.X(RIN.D - 0.4), y: 1.5, z: ROOMS.r914.Z(ROOMS.r914.W / 2) },
      switch:   { x: ROOMS.r914.switchAt[0], y: ROOMS.r914.switchAt[1], z: ROOMS.r914.switchAt[2] },
      /* the banging: loudest at the mirror's left side as he faces it (the plan's 8, P1) */
      bang:     { x: ROOMS.r914.mirror.at[0] + 0.55, y: 1.5, z: ROOMS.r914.mirror.at[2] },
      door914:  { x: FL9.x + RIN.x0 + 0.3, y: 1.3, z: FL9.z + doorZ(B914) },
      hCase:    { x: ROOMS.r916.caseAt[0], y: 0.34, z: ROOMS.r916.caseAt[2] },          // (R96: on the floor by the dressing table, where she was unpacking it)
      hTable:   { x: ROOMS.r916.X(5.85), y: 1.1, z: ROOMS.r916.Z(0.3) },
      hWindow:  { x: ROOMS.r916.X(RIN.D - 0.4), y: 1.5, z: ROOMS.r916.Z(ROOMS.r916.W / 2) },
      mirror:   { x: ROOMS.r916.mirror.at[0], y: 1.5, z: ROOMS.r916.mirror.at[2] },
      /* THE GLIMPSES' THINGS (the plan's 9.3), each glowing faintly in Spirit Vision: the slippers by his bed, her water
         glass on her bedside table, her make-up bag on her dressing table (their models are M4's) */
      slippers: { x: ROOMS.r914.X(ROOMS.r914.bed.e - ROOMS.r914.bed.w / 2 - 0.25), y: 0.25, z: ROOMS.r914.Z(ROOMS.r914.bed.L * 0.62) },
      glass:    { x: ROOMS.r916.lamps[0][0], y: 0.62, z: ROOMS.r916.lamps[0][2] + 0.1 },
      mbag:     { x: ROOMS.r916.X(5.6), y: 0.82, z: ROOMS.r916.Z(0.35) }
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
       through the engine's right arm, as episode 5's chapters float theirs (flRoot, flShow, flPutAway); his arms are kept out
       of the hands' root while the chapter plays (flNoArms) and given back as it is left */
    const FL = { root: null, hid: new Set(), rootVis: null, held: new Map() };
    const FLOAT55 = { bag: { at: [0.06, -0.2, -0.55], tilt: -0.2 }, phone: { at: [0.03, -0.10, -0.40], tilt: -0.9 } };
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
      if (FL.root && FL.rootVis != null) FL.root.visible = FL.rootVis; FL.rootVis = null;
    }
    function flNoArms(st) {
      if (st === 'cine') return;
      const root = FL.root || (st === 'play' ? flRoot() : null); if (!root) return;
      for (const c of root.children) if (!FL.held.has(c) && c.visible && !hasLight(c)) { FL.hid.add(c); c.visible = false; }
    }
    function carry(g, name) { if (!g) return; if (name) FL.held.set(g, { at: FLOAT55[name], k: 0 }); else flPutAway(g); }
    function flTick(wdt, st) {
      flNoArms(st);
      for (const [g, H] of FL.held) { H.k = Math.min(1, H.k + (wdt || 0) / 0.5); if (st === 'cine') g.visible = false; else flShow(g, H.at, H.k); }
    }
    function flRestore(leaving) {
      for (const g of [...FL.held.keys()]) flPutAway(g);
      if (leaving) { for (const c of FL.hid) c.visible = true; FL.hid.clear(); }
    }

    /* ================================================================ PLAY 1 · HIS ROOM, 914 (the plan's 8, P1; its 9.3)
       Three small things that settle a man into a hotel room for the night, each a press; the room down to its lamps; the
       quiet, and then the first blow inside the wall. The banging comes again as he walks, panned truly, loudest at the
       mirror's left side; within a metre of it it stops. Three knocks at his door, small and human */
    const room = { banging: false, next: 0, blows: 0, knockAt: 0, blowAt: 0, shakeAt: 0 };
    /* (`near`, H-OWED's exam, 24 Dec 2026: 1.1 until then, and of all the floor in his room only a slot two centimetres wide, between the stool and the curtains, lay within it: who walked straight up to the mirror was stopped by the stool 1.19 to
       1.30 m from its left side, and the banging went on with nothing left to do (Chad, 21 Dec: "the objective cant be cleared?"). Before the stool, and in the corner on its other side, count now; the bed's foot, 2 m off, does not.
       `far`: and nobody is left with it: from the sixth blow on the reach grows, to 2.3 m by the ninth, whoever stands listening in the room's middle) */
    const BANG = { first: 2.2, gap: [2.6, 4.2], near: 1.45, far: 2.3 };
    /* (25 Dec 2026) THE BAG'S MARK LEADS HIM ROUND THE WARDROBE. His door opens straight at the wardrobe's end, and the rack stands behind it: a mark on the rack pointed him, through the wardrobe, into the nook beside the door, and who
       followed it stood there. Until he is past the wardrobe the mark stands where his entry opens into the room, half a metre clear of its front; then on the rack, in sight by then */
    const BAGWAY = { x: ROOMS.r914.X(2.3), y: 1.3, z: ROOMS.r914.Z(2.92) }, bagStage = () => (Math.abs(myX() - ROOMS.r914.X(0)) < (room.bagAt === 2 ? 1.2 : 1.55) ? 1 : 2);
    function bagTick() {
      if (phase !== 'room' || !room.bagAt || play.busy || play.found.has('b') || !kit) return;
      const k = bagStage(); if (k !== room.bagAt) { room.bagAt = k; kit.waypoint(k === 1 ? BAGWAY : SPOT.rack); }
    }
    function roomBegin(found) {
      room.bagAt = 0;
      lookAt0(found.includes('l') ? 'LAMPS' : 'ROOM');
      WORLD.curtainsAt('r914', found.includes('c') ? 1 : 0);
      if (found.includes('l')) WORLD.light('r914Light', 0);
      room.banging = found.includes('l') && !found.includes('f');
      room.blows = 0; room.next = dayClock.t + BANG.first; room.blowAt = 0; room.shakeAt = 0;
      if (found.includes('f') && !found.includes('k')) { knockSoon(0.6); return; }
      nightCard(() => objectiveFor());
    }
    /* THE NIGHT'S CARD (the plan's 9.2): the five things the player does, taught once with START and its own picture (v8.7,
       v18.2) as play first begins, before the first order; its receipt ('n') keeps a Continue from showing it again. Its
       words name the input for the device (v18.5) */
    function nightCard(then) {
      if (play.found.has('n') || !kit || !kit.event) { then(); return; }
      const run = play.run;
      play.busy = true;
      const go = () => { if (!live(run)) return; play.busy = false; got('n'); then(); };
      const ev = kit.event({ kind: 'guard', label: W.nightTitle, demo: 'night', brief: W.nightBrief });
      if (ev && ev.then) ev.then(go, go); else go();
    }
    function putBag() {
      if (phase !== 'room' || play.found.has('b') || play.busy) return false;
      got('b'); sfx55('u55rack', 0.8, panTo(SPOT.rack.x, SPOT.rack.z));
      /* (R83, 22 Dec 2026: "There is no need for cheryl to say checked in safely when they literally walked up the room together") the message
         that came here, a minute after their goodnights at the doors, is gone: the next order follows, as every other does */
      objectiveFor({ complete: true }); return true;
    }
    function closeCurtains() {
      if (phase !== 'room' || play.found.has('c') || play.busy) return false;
      got('c'); curt55.want = 1; curt55.name = 'r914'; sfx55('u55curtain', 0.8, panTo(SPOT.curtains.x, SPOT.curtains.z)); objectiveFor({ complete: true });
      return true;
    }
    function lightOff() {
      if (phase !== 'room' || play.found.has('l') || play.busy) return false;
      got('l'); sfx55('u55switch', 0.8, panTo(SPOT.switch.x, SPOT.switch.z)); WORLD.light('r914Light', 0); lookAt0('LAMPS', 0.4); objectiveFor({ complete: true });
      /* "Everything seemed normal." Two seconds of the room's quiet; then the first blow inside the wall */
      say('zv55r1');
      andThen(() => { room.banging = true; room.blows = 0; room.next = dayClock.t + BANG.first; objectiveFor(); });
      return true;
    }
    /* the banging's own clock: a blow every few seconds while he looks for it; within a metre of its side it stops */
    function bangTick() {
      if (phase !== 'room' || !room.banging || play.busy) return;
      if (distTo(SPOT.bang.x, SPOT.bang.z) < BANG.near + (BANG.far - BANG.near) * c01((room.blows - 5) / 4) && room.blows > 0) {
        room.banging = false; objectiveFor({ complete: true });
        say('zv55r2');
        andThen(() => chooseHello());
        return;
      }
      if (dayClock.t >= room.next) {
        room.blows++;
        /* (R48, R50: "When it is banging, the mirror should shake, with a mirror shaking sound") the blow a little louder; at
           its own hit (each take's, sound/picks.json) his mirror shakes on its hooks, struck on its left as he faces it, with
           its glass and frame rattling (u55rattle: in the band a phone plays, where the thud is not), and the room's music
           and air dip under it for a moment (bangDuck) */
        const pan = panTo(SPOT.bang.x, SPOT.bang.z), hit = BANG_HIT[bangAt.i % 3];
        bang55(1.0, pan);
        room.blowAt = dayClock.t; room.shakeAt = dayClock.t + hit; room.shakeK = 1;
        after(Math.max(0, hit - 0.1), () => { if (phase === 'room') sfx55('u55rattle', 0.8, pan); });   // (its own hit 0.1 s in)
        if (room.blows === 1) objectiveFor();
        /* (R55 to R57: after the second blow, his thought: he took it for her, next door, until it came again) */
        if (room.blows === 2) after(1.6, () => { if (phase === 'room' && room.banging && !play.busy) say('zv55r4'); });
        room.next = dayClock.t + BANG.gap[0] + (BANG.gap[1] - BANG.gap[0]) * ((room.blows * 0.37) % 1);
      }
    }
    /* THE NIGHT'S FIRST CHOICE (the plan's 9.3, 9.4), as the banging stops beside the mirror: "Say: 'Hello?'" or "Stay
       quiet." (8 s; time takes the quiet one), and the moth with its words. Its receipt ('f') is booked only once it is
       answered, so a Continue in the middle of it finds the banging again and asks again. HELLO: he says it to the wall;
       the next blow lands at once behind his headboard, then three beyond the wall on her side, and her knock comes
       sooner (the ledger's H: her first line in the knock is "It was right behind my bed!", and the exchange's first
       windows are shorter). QUIET: as the case */
    const HELLO = { first: 0.15, hers: [0.9, 1.45, 1.9], knock: 2.4, quiet: 2.0 };
    function chooseHello() {
      const run = play.run;
      const answered = (hello) => {
        if (!live(run)) return;
        play.busy = false; got('f');
        if (kit && kit.moth) { kit.moth({ say: true }); sfx55('u55moth', 0.7); }
        if (!hello) { knockSoon(HELLO.quiet); return; }
        got('H');
        say('zv55r3');
        andThen(() => {
          const B9 = ROOMS.r914.bed, B6 = ROOMS.r916.bed;
          /* (23 Dec 2026, R50 and R125's audit: "When it is banging, the mirror should shake, with a mirror shaking sound": these four never did. The first shakes his mirror hard, the three beyond the wall lightly) */
          const blow = (v, pan, k) => { const hit = BANG_HIT[bangAt.i % 3]; bang55(v, pan); room.blowAt = dayClock.t; room.shakeAt = dayClock.t + hit; room.shakeK = k;
            after(Math.max(0, hit - 0.1), () => { if (live(run)) sfx55('u55rattle', 0.8 * k, pan); }); };
          after(HELLO.first, () => { if (live(run)) blow(1.0, panTo(B9.x, B9.head), 1); });
          for (const t of HELLO.hers) after(t, () => { if (live(run)) blow(0.55, panTo(B6.x, B6.head), 0.45); });
          knockSoon(HELLO.knock);
        });
      };
      if (!kit || !kit.event) { answered(false); return; }
      play.busy = true;
      const ev = kit.event({ kind: 'pick', options: [W.pickHello, W.pickQuiet], quiet: 1, secs: 8, guard: 0.35 });      // (23 Dec 2026: it opens by itself as he walks the wall on A and D, or looks with the thumb that lands where an answer stands: a press in its first third of a second answers nothing)
      if (ev && ev.then) ev.then(r => answered(!!r && r.pick === 0), () => answered(false)); else answered(false);
    }
    /* A GLIMPSE pressed (the plan's 9.3): its receipt booked, his sight shut, its film; nothing changes in the world */
    function glimpse(n) {
      const c = String(n);
      if (play.found.has(c) || play.busy) return false;
      play.busy = true; got(c);
      if (kit && kit.vision && visOpen()) kit.vision(false);
      film('glimpse' + n, () => { play.busy = false; objectiveFor(); });
      return true;
    }
    function knockSoon(secs) {
      const run = play.run;
      after(secs, () => { if (!live(run)) return; sfx55('u55knock', 0.9, panTo(SPOT.door914.x, SPOT.door914.z)); got('k'); objectiveFor(); });
    }
    function answerDoor() {
      if (phase !== 'room' || !play.found.has('k') || play.busy) return false;
      play.busy = true; if (kit) { kit.objective(null); kit.waypoint(null); }
      /* (she waits at his door in her fear, not her rest: Shaken, her arms in and a glance back over her shoulder toward
         her own room. Her rest take holds her arms out from her sides and read as a mannequin there, on a phone and a
         desktop alike: CP5.1's pictures, 18 Dec 2026) */
      film('knock', () => { worldPhase('door'); BEDS.where = 'door'; take(cast.cheryl, 'Shaken', 1.4); WORLD.doorOpen(9, 914, 1); WORLD.doorOpen(9, 916, 1); doorChoice(); });
      return true;
    }
    /* THE NIGHT'S SECOND CHOICE (the plan's 9.3, 9.4), made in play between the knock's two films, she waiting at his open
       door after "Then who's knocking?": the truth, "Something's in that wall.", or the pipes (the ledger's P). 8 s; time
       takes the pipes, the answer that calms (drawn dashed from the start). The moth flies, without its words now. Her
       room is booked only once he has answered, so a Continue in the middle of it is at his door's knock again */
    function doorChoice() {
      const run = play.run;
      const answered = (pipes) => {
        if (!live(run)) return;
        if (kit && kit.moth) { kit.moth({ say: pipes ? W.mothPipes : W.mothTruth }); sfx55('u55moth', 0.6); }
        if (pipes) got('P');
        book('hers');
        film('knockB', () => { play.busy = false; worldPhase('hers'); BEDS.where = 'hers'; hersBegin([]); });
      };
      if (!kit || !kit.event) { answered(true); return; }
      const ev = kit.event({ kind: 'pick', options: [W.pickTruth, W.pickPipes], quiet: 1, secs: 8, guard: 0.35 });
      if (ev && ev.then) ev.then(r => answered(!r || r.pick !== 0), () => answered(true)); else answered(true);
    }

    /* ================================================================ PLAY 2 · HER ROOM, 916 (the plan's 8, P2): his room
       turned round, her things in it; "Look around her room." (three marks), her lines and his as he looks; then THE
       MIRROR's film, not skippable the first time (kit.film noSkip), and the question */
    const hers = { looking: false, said: 0 };
    /* (R96 to R98, 22 Dec 2026: "it seems to jump through alot of missing context"; "When player taps on window in cheryl's room, she should say, no, not this window, the
       sound is coming from the wall..") WHAT IS SAID IS ABOUT WHAT HE PRESSED: her suitcase, the mirror on the shared wall, the window. (They were three pairs of lines said in
       one order whatever he looked at.) His "Let me look around first." only where there is something left to look at */
    const HER_LINES = { s: ['ch55h1', 'zv55h3', 'ch55h4'], t: ['ch55h2', 'zv55h1', 'ch55h3', 'zv55h2'], w: ['ch55h5', 'zv55h4', 'ch55h6'] };
    function hersBegin(found) {
      lookAt0('LAMPS');
      hers.said = ['s', 't', 'w'].filter(c => found.includes(c)).length; hers.looking = hers.said < 3;      // (23 Dec 2026: a Continue once all three are looked at was told to look around)
      objectiveFor();
      if (hers.said >= 3) mirrorSoon();
    }
    function lookAt(c) {
      if (phase !== 'hers' || play.found.has(c) || play.busy) return false;
      got(c);
      /* (R101) she turns to the thing he has pressed, then back to him */
      { const Q = c === 's' ? SPOT.hCase : c === 't' ? SPOT.hTable : SPOT.hWindow; faceAt(cast.cheryl, Q.x, Q.z, Q.y, { back: 1.6 }); }
      for (const n of HER_LINES[c]) if (!(n === 'zv55h2' && hers.said >= 2)) say(n);
      hers.said++;
      if (hers.said >= 3) { hers.looking = false; objectiveFor({ complete: true }); andThen(() => mirrorSoon()); }
      return true;
    }
    function mirrorSoon() {
      const run = play.run;
      after(1.2, () => { if (!live(run)) return; play.busy = true;
        /* (23 Dec 2026, R125's debug: the question was booked as this film BEGAN. A phone that closes a page left in the background, as phones do, came back at the question: the shaking mirror and her
           fall, the one film a first play may not skip, never seen. It is booked as the film hands over; a Continue before that has all three looks behind it and comes to the mirror again) */
        warm('ask');
        const noSkip = !(ctx.sealedBefore && ctx.sealedBefore('e5c5'));
        film('mirror', () => film('mirrorB', () => { play.busy = false; book('ask'); worldPhase('ask'); askBegin(); }, { noSkip }), { noSkip }); });
    }

    /* ================================================================ THE DECISION (the plan's 10): opened as THE MIRROR ends,
       her mirror shaking and her beside him. Not timed; the world is held while the panel is open (v11.4); opened again from
       her mirror (d_play.js: the pile is live only while the question stands) */
    let rooted55 = false;
    function unroot() { if (rooted55 && kit && kit.root) kit.root(false); rooted55 = false; }
    function askBegin() {
      phase = 'ask'; lookAt0('LAMPS'); letGo(SPENT.ask.concat(saidOf('room', 'knock', 'knockB', 'hers', 'mirror', 'mirrorB')));
      if (kit && kit.root) { kit.root(true); rooted55 = true; }
      const run = play.run;
      after(0.6, () => { if (live(run)) openDecision(); });
    }
    function openDecision() {
      decOpen = true;
      if (kit && kit.vision && visOpen()) kit.vision(false);
      if (kit && kit.pulse) kit.pulse(null); strain.step = -1;
      if (getState() === 'play') startDecision();
    }

    /* ================================================================ (R33, the AAA pass's D3: "the decision as a scene: her face
       held and slowly pushed in on") THE QUESTION AS A SHOT: as the decision opens his eyes go to her face (eased over 1.4 s
       from wherever they were; he cannot look round while it is open) and the lens closes on it slowly over the question
       (from the world's 72 degrees to 50, over 24 s), the window drawn over the picture (a_head.js decideScene). Stepping back
       gives the lens back over 0.6 s and leaves his eyes where they are; a pick hands the lens to its film */
    const DEC55 = { on: false, t: 0, y0: 0, p0: 0, hb: undefined };
    const wrapPI = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    function decTick(wdt, st) {
      const P = cast.cheryl;
      if (st === 'decide' && decOpen) {
        if (!DEC55.on) { DEC55.on = true; DEC55.t = 0; DEC55.y0 = yaw.rotation.y; DEC55.p0 = pitch.rotation.x; DEC55.f = DEC55.cx = undefined; DEC55.l0 = camera.fov; }
        DEC55.t += Math.max(0, Math.min(0.1, wdt || 0));
        if (P && P.ready && P.group.visible) {
          /* (her head itself, read from its bone each frame: where she stands left her face at the frame's left edge, her take
             holding her head off her feet, build 131's pictures) */
          if (DEC55.hb === undefined) { DEC55.hb = null; if (P.bone) for (const n in P.bone) if (/^(mixamorig:?)?Head$/.test(n)) { DEC55.hb = P.bone[n]; break; } }
          const g = P.group.position, hp = DEC55.hb ? DEC55.hb.getWorldPosition(_hv) : _hv.set(g.x, g.y + 1.47, g.z);
          const dx = hp.x - yaw.position.x, dz = hp.z - yaw.position.z, dy = hp.y + 0.05 - yaw.position.y;
          /* (her face held in the picture's upper part, above the window: the look aimed below it by the angle that puts it
             0.42 of the half-height above the middle at the lens of this moment, so it stays there as the lens closes;
             aimed at her face, it stood behind the question on a phone, build 131's first pictures) */
          /* (24 Dec 2026: the window over the picture is as tall as its words, and on a short page, his own, it covered her mouth and chin and the stat rows crossed her forehead) HER WHOLE FACE, FROM HER
             HAIR TO HER CHIN, IN WHAT THE WINDOW LEAVES OF THE PAGE, all of it read off the page itself: her chin clear of the window's top and of the dark that falls above it; the lens closes only as far as
             her face still fits (50 degrees wherever it does, a tall phone and a desktop as before); and where the stat rows would cross her face she stands between them and the round buttons */
          const box = (q) => { const e = typeof document !== 'undefined' && document.querySelector ? document.querySelector(q) : null; return e && e.getBoundingClientRect ? e.getBoundingClientRect() : null; };
          const pr = box('#decide .panel'), H = typeof innerHeight === 'number' ? innerHeight : 0, W1 = typeof innerWidth === 'number' ? innerWidth : 0, ez = (k, to) => DEC55[k] === undefined || DEC55.t < 0.1 ? to : DEC55[k] + (to - DEC55[k]) * Math.min(1, (wdt || 0) * 3);
          const f = DEC55.f = ez('f', pr && H > 0 && pr.height > 0 ? Math.max(0.16, Math.min(0.62, pr.top / H)) : 0.44);      // the share of the page's height the window leaves
          const d = Math.max(0.3, Math.hypot(dx, dz)), TOP = 0.11, CHIN = 0.12, lens = Math.max(50, Math.min(DEC55.l0, 2 * THREE.MathUtils.radToDeg(Math.atan(1 / (2 * d * Math.max(0.2, (f - 0.055) / (TOP + CHIN)))))));
          if (kit && kit.lens) kit.lens(DEC55.l0 + (lens - DEC55.l0) * smo(c01(DEC55.t / 24)), { secs: 0 });
          const th = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2), m = 1 / (2 * d * th), eye = Math.min((0.14 + f) / 2, f - 0.045 - CHIN * m);      // m: the share of the page a metre takes where she stands; eye: where her eyes stand, from the page's top
          const mE = 1 / (2 * d * Math.tan(THREE.MathUtils.degToRad(lens) / 2)), eyeE = Math.min((0.14 + f) / 2, f - 0.045 - CHIN * mE);      // the same at the lens's end: which side she stands is settled as the question opens, never on the way
          const sr = box('#stats'), br = box('#mute'), face = 0.1 * mE * H, crossed = sr && br && sr.width > 0 && br.width > 0 && W1 > 0 && (eyeE - TOP * mE) * H < sr.bottom && W1 / 2 - face < sr.right && br.left - sr.right > face * 1.4;
          const cx = DEC55.cx = ez('cx', crossed ? (sr.right * 0.57 + br.left * 0.43) / W1 : 0.5), side = Math.atan((2 * cx - 1) * th * (H > 0 ? W1 / H : 1));
          const up = Math.atan(th * Math.max(0.1, Math.min(0.9, 1 - 2 * eye)));
          const ty = Math.atan2(-dx, -dz) + side, tp = Math.atan2(dy, d) - up, u = smo(c01(DEC55.t / 1.4));
          yaw.rotation.y = DEC55.y0 + wrapPI(ty - DEC55.y0) * u; pitch.rotation.x = DEC55.p0 + (tp - DEC55.p0) * u;
        }
      } else if (DEC55.on) { DEC55.on = false; if (st === 'play' && kit && kit.lens) kit.lens(null, { secs: 0.6 }); }
    }

    /* ================================================================ THE PLAY'S DRAWN THINGS (each frame, whatever the state):
       his curtains drawn as he asked, eased on wall time */
    const curt55 = { name: 'r914', k: 0, want: 0, secs: 1.6 };
    function curtTick(wdt, st) {
      if (st === 'cine') return;
      const w = Math.min(0.1, wdt || 0);
      if (curt55.k !== curt55.want) { curt55.k += Math.sign(curt55.want - curt55.k) * Math.min(Math.abs(curt55.want - curt55.k), w / curt55.secs); WORLD.curtainsAt(curt55.name, smo(curt55.k)); }
    }

    /* ================================================================ SPIRIT VISION'S STRAIN (episode 4 chapter 4's, as episode
       5's chapters carry it): his heart climbs while his sight is open and settles while it is shut, the ring on the eye red
       from 0.85; past full his nerve drains a point a second, never under 20 */
    const STRAIN = { up: 1 / 40, down: 1 / 3.0, drain: 1.0, floor: 20, warn: 0.85 };
    const strain = { heat: 0, step: -1, urge: false };
    const visOpen = () => { const v = kit && kit.vision ? kit.vision() : null; return !!(v && (v.on || v.held)); };
    function strainTick(wdt) {
      if (!kit || !kit.vision) return;
      const open = visOpen();
      strain.heat = Math.max(0, Math.min(1.2, strain.heat + (open ? STRAIN.up : -STRAIN.down) * wdt));
      const step = !open ? -1 : strain.heat >= 1 ? 3 : strain.heat >= 0.75 ? 2 : strain.heat >= 0.45 ? 1 : 0;
      if (step !== strain.step) {
        if (kit.pulse) kit.pulse(step < 0 ? null : { bpm: [100, 116, 134, 156][step], secs: 2, erratic: step === 3 ? 0.35 : 0 });
        strain.step = step;
      }
      if (open && strain.heat >= 1 && getState() === 'play' && !(kit.eventActive && kit.eventActive())) {      // (23 Dec 2026: nor while a choice is open: the eye's button is off the screen then, and he could not shut it)
        const v = kit.stat ? kit.stat('sanity') : null, roomLeft = (Number.isFinite(v) ? v : 100) - STRAIN.floor;
        if (roomLeft > 0) kit.award('sanity', -Math.min(roomLeft, STRAIN.drain * wdt), { minigame: true });
      }
      if (kit.visionStrain) kit.visionStrain(strain.heat > 0.002 ? Math.min(1, strain.heat) : null, { warn: STRAIN.warn });
      if (kit.visionUrge) { const want = open && strain.heat >= STRAIN.warn ? 'close' : false;
        if (want !== strain.urge) { strain.urge = want; kit.visionUrge(want); } }
    }
    function strainReset() { strain.heat = 0; strain.step = -1; strain.urge = false; if (kit && kit.visionStrain) kit.visionStrain(null); }
    function onVision(on) {}

    /* ================================================================ THE PLAY'S SOUND (the plan's 14). Every sound is named
       once in a_sounds.js (U55_SOUNDS); a sound not made yet plays nothing (SND55). The beds eased by place and beat (M8) */
    function sfx55(name, vol, pan = 0, rate = 1) { return SND55.has(name) && worldSfx && !(soundOff && soundOff()) ? worldSfx(name, vol, rate, pan) : null; }
    /* THE THEVADA'S VOICE (M8, CP8.2): a line of words of no language played as his voice (his bus, the music ducked under it:
       main.js isVoice holds every line of his), never captioned; a line with no take yet passes without a sound */
    function tv55(name, vol = 1) { return VOICED.has(name) && worldSfx && !(soundOff && soundOff()) ? worldSfx(name, vol, 1, 0) : null; }   // (its source handed back: a skipped ending stops it, y_endings.js)
    function panTo(x, z) { const dx = x - myX(), dz = z - myZ(), a = Math.atan2(dx, -dz) + yaw.rotation.y; return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75); }
    /* THE BANGING'S THREE VOICES (the plan's 14: "never the same twice running"): taken in turn, each a little off in pitch */
    const BANG55 = ['u55bang', 'u55bang2', 'u55bang3'], bangAt = { i: 0 };
    /* (R48) each take's hit, in seconds from its start as encoded (sound/picks.json `hit`) */
    const BANG_HIT = [0.67, 0.07, 0.76];
    /* (R50) THE MIRROR SHAKING at a blow: hard at the hit, dying in 0.9 s; given back still once it has */
    function shakeTick() {
      if (!room.shakeAt) return;
      const s = dayClock.t - room.shakeAt;
      if (s < 0) return;
      if (s >= 0.9 || phase !== 'room') { room.shakeAt = 0; WORLD.mirrorAt('r914', 0); return; }
      const k = 1 - s / 0.9; WORLD.mirrorAt('r914', k * k * (room.shakeK || 1), dayClock.t, -1);
    }
    /* (R48) how far the room's music and air are dipped under a blow: down over 0.3 s from its start, held to just past
       its hit, back over 1.2 s */
    function bangDuck() {
      if (!room.blowAt || phase !== 'room') return 0;
      const s = dayClock.t - room.blowAt, h = room.shakeAt ? room.shakeAt - room.blowAt : 0.7;
      const dn = Math.min(1, Math.max(0, s / 0.3)), up = Math.min(1, Math.max(0, (s - h - 0.45) / 1.2));
      return dn * (1 - up);
    }
    function bang55(vol, pan = 0) { const i = bangAt.i++ % 3; sfx55(BANG55[i], vol, pan, [1, 0.96, 1.04][(bangAt.i * 2) % 3]); }
    /* THE BEDS, MIXED BY PLACE AND BEAT (the plan's 14; THERE IS ALWAYS MUSIC, R56 of e5c3, and it is heard, R58). Each bed's
       want in play by the phase and where he stands; under a film by the film's own wants (bedsFilm: set every frame from
       its clock by its picture, c_yfilm.js; a film that asks nothing keeps what was playing); under the cards after an
       ending by the cards' (the lesson card's bed; the season's close once the episode card is up). Eased on wall time.
       (a bed's short name is never a sound's name: the assembler reads quoted names) */
    const BED_NAMES = ['ac', 'cor', 'city', 'lobby', 'street', 'taxi', 'room', 'xlow', 'xhigh', 'xheld', 'card', 'close', 'glim', 'rise', 'herb', 'zb'];
    const BED_SND = { ac: 'u55bac', cor: 'u55bcor', city: 'u55bcity', lobby: 'u55blobby', street: 'u55bstreet', taxi: 'u55btaxi',
                      room: 'u55mroom', xlow: 'u55chant', xhigh: 'u55mxhigh', xheld: 'u55mxheld', card: 'u55mcard', close: 'u55mclose', glim: 'u55glimhum',
                      rise: 'u55mrise', herb: 'u55herbreath', zb: 'u55zbreath' };   // (R33's E2 and E3: the exchange's rise, her breath, his held breath)   // (R28: the exchange's low layer is his whispered chant, never the struck drum heard as "a marching band")
    const BED_EASE = { ac: 1.0, cor: 1.0, city: 1.0, lobby: 1.0, street: 1.0, taxi: 1.0, room: 2.0, xlow: 0.6, xhigh: 0.5, xheld: 1.2, card: 2.0, close: 1.6, glim: 0.45,
                       rise: 0.6, herb: 0.8, zb: 0.7 };
    const BED_ON = new Set(['play', 'decide', 'menu', 'inventory', 'ledger', 'unlock', 'picture']);
    const BEDS = { mix: {}, at: {}, film: null, where: 'room' };
    for (const k of BED_NAMES) BEDS.mix[k] = 0;
    DATA.ambience.beds.forEach((b, i) => { for (const k in BED_SND) if (BED_SND[k] === b[0]) BEDS.at[k] = i; });
    /* a film's wants for this frame ({ ac: 0.4, room: 1, ... }: a bed it names; every other at 0), or null to keep what plays */
    function bedsFilm(w) { BEDS.film = w; }
    const epCardUp = () => { const e = typeof document !== 'undefined' && document.getElementById('episode'); return !!e && !e.classList.contains('hide'); };
    function bedsTick(wdt, st) {
      if (!(wdt > 0)) return;
      const want = {}; for (const k of BED_NAMES) want[k] = 0;
      const B0 = DATA.ambience.beds; let hold = false, fast = 1;
      if (BED_ON.has(st) && phase) {
        BEDS.film = null;
        const w = BEDS.where;
        /* his room: its air conditioning, the city through the window (less once the curtains are drawn), his room's music; at
           his open door after the knock, the corridor; her room and the question as his */
        if (w === 'door') { want.cor = 0.45; want.ac = 0.25; want.room = 1; }
        else { want.ac = 0.5; want.city = phase === 'room' ? 0.32 - 0.22 * curt55.k : 0.1; want.room = 1; }
        /* (R33's "music that follows the danger", 23 Dec 2026: it rose in the exchange only) while the banging goes on, the exchange's rising layer under the room's music, stronger the nearer he comes to it */
        if (phase === 'room' && room.banging) want.rise = 0.12 + 0.48 * (1 - Math.min(1, Math.max(0, (distTo(SPOT.bang.x, SPOT.bang.z) - 0.9) / 3.6)));
        want.glim = glimK.hum;
      } else if (st === 'cine') {
        if (BEDS.film) { Object.assign(want, BEDS.film); fast = 0.35; } else hold = true;
      } else if (st === 'result' || st === 'complete' || st === 'lost') {
        if (epCardUp()) want.close = 1; else want.card = 1;
      } else hold = true;
      const dk = st === 'play' ? bangDuck() : 0;          // (R48) the music and the air dipped under a blow, 6 dB at most
      for (const n of BED_NAMES) {
        if (!hold) { BEDS.mix[n] += (want[n] - BEDS.mix[n]) * (1 - Math.exp(-wdt / (BED_EASE[n] * fast))); if (!(want[n] > 0) && BEDS.mix[n] < 0.0005) BEDS.mix[n] = 0; }   // (to nothing at last: a hair over it is still a loop, and one let go was decoded again for it)
        const dip = dk && (n === 'room' || n === 'ac' || n === 'city') ? 1 - 0.5 * dk : 1;
        if (B0[BEDS.at[n]]) B0[BEDS.at[n]][1] = SND55.has(BED_SND[n]) ? BEDS.mix[n] * dip : 0;
      }
      /* (R33's E2) a film may raise a bed's pitch (its `_rate`: the exchange's pad and its rise, a semitone up every two rounds);
         every other moment plays each at its own (the bed's fourth value, main.js loopRate) */
      { const RT = (!hold && st === 'cine' && BEDS.film && BEDS.film._rate) || null;
        for (const n of ['xhigh', 'rise']) { const b = B0[BEDS.at[n]]; if (b) b[3] = RT && Number.isFinite(RT[n]) ? RT[n] : 1; } }
    }
    function soundReset() { for (const k of BED_NAMES) BEDS.mix[k] = 0; BEDS.film = null; BEDS.where = 'room'; bangAt.i = 0; ambReset();
      for (const b of DATA.ambience.beds) { b[1] = 0; if (b.length > 3) b[3] = 1; } }
    /* THE NIGHT'S OWN SOUNDS ON THE CHAPTER CLOCK (v21.13): a door down the corridor, the ice machine, a tray, the minibar, a
       far siren, a plane, a motorbike, a train far off, one at a time from a seeded stream, panned, never while a line is
       said, only in the rooms (never while the banging is his to find, never in the question) */
    const AMB55 = { next: 20, seed: 5 };
    const AMB_LIST = ['u55doorfar', 'u55ice', 'u55tray', 'u55minibar', 'u55siren', 'u55plane', 'u55moto', 'u55trainfar', 'u55passby', 'u55dingfar'];
    function ambRnd() { AMB55.seed = (AMB55.seed * 16807) % 2147483647; return (AMB55.seed - 1) / 2147483646; }
    function ambReset() { AMB55.next = dayClock.t + 20; AMB55.seed = 5; }
    function ambTick() {
      /* (R125's debug, 23 Dec 2026: the wait ran out while nothing could sound, so a siren or a motorbike came the instant he had answered a choice, over the blows or in the hush before her knock) */
      if (!(phase === 'room' || phase === 'hers') || play.busy || (phase === 'room' && room.banging) || BEDS.where === 'door') { AMB55.next = Math.max(AMB55.next, dayClock.t + 8); return; }
      if (dayClock.t < AMB55.next) return;
      if (lineBusy()) { AMB55.next = dayClock.t + 2; return; }
      const n = AMB_LIST[Math.floor(ambRnd() * AMB_LIST.length) % AMB_LIST.length];
      /* (R33's E3) two guests passing outside his door (her door, in her room), the lift's bell far down the corridor: heard
         from the door's side of the room; everything else from anywhere about it */
      const door = phase === 'room' ? SPOT.door914 : { x: FL9.x + RIN.x0 + 0.3, z: FL9.z + doorZ(B916) };
      if (n === 'u55passby' || n === 'u55dingfar') sfx55(n, n === 'u55passby' ? 0.5 : 0.36, panTo(door.x, door.z));
      else sfx55(n, 0.3 + 0.14 * ambRnd(), (ambRnd() * 2 - 1) * 0.7);
      AMB55.next = dayClock.t + 16 + 14 * ambRnd();
    }
    /* the lines and sounds each phase can ask for, warmed as it begins (v10.2).
       (R125's debug, 23 Dec 2026) HOWEVER HE COMES TO IT: this ran only where a phase was applied (a Continue, a probe), so for a player who walked from his room to the question the voice in his
       mouth was never decoded, and each of its eleven takes, asked for once, was silent. book() asks too; and with the question's own go the four endings' first lines, so the one after a quick answer is there.
       WHAT IS DONE WITH IS LET GO (episode 5 chapter 1's R81): every effect was asked for in every phase, 428 MB of decoded sound from play's first frame, the opening's music and all four endings' in it.
       The opening's own go as play begins; the endings' music is the decision's (the engine decodes it as the question opens); the knock's and the mirror's, and his sight's two beds (asked for
       again if he steps back and opens it), at the question; the three endings he did not choose as his own begins. Every way back into play asks for what it needs again */
    const LINE_WARM = { room: ['room'], hers: ['hers'], ask: ['card', 'thevada', 'link', 'quiet'] };
    const END_MUS = { A: 'u55mendA', B: 'u55mendB', C: 'u55mendC', D: 'u55mendD' };
    const SPENT = { open: ['u55theme', 'u55marrive', 'u55btaxi', 'u55taxidoor', 'u55trainnear', 'u55case', 'u55carby', 'u55buspass', 'u55tukpass', 'u55carfar', 'u55grill', 'u55stall'],
                    ask: ['u55mknock', 'u55mmirror', 'u55tone', 'u55visbed', 'u55vismus'] };
    const saidOf = (...groups) => groups.flatMap(g => SAID[g] || []).filter(n => VOICED.has(n));
    function letGo(names) { if (ctx.releaseSounds) ctx.releaseSounds(names); }
    function letGoEnd(k) { const o = ['A', 'B', 'C', 'D'].filter(x => x !== k); letGo(o.map(x => END_MUS[x]).concat(saidOf(...o.map(x => 'end' + x)))); }
    function warm(p) {
      if (!warmSounds) return;
      const not = new Set([...SPENT.open, ...Object.values(END_MUS), ...(p === 'ask' ? SPENT.ask : [])]);
      const first = p === 'ask' ? ['endA', 'endB', 'endC', 'endD'].map(g => SAID[g][0]) : [];
      /* (24 Dec 2026, the whole night played on build 170: the engine's own struck note, which answers a choice and a quick moment, and the paper of the question were each asked for before they were
         unpacked, and the first of each was silent) */
      warmSounds(saidOf(...(LINE_WARM[p] || [])).concat(first, ['uiconfirm', 'paper'], U55_SOUNDS.filter(s => !not.has(s))));
      letGo(SPENT.open.concat(saidOf('open')));
    }

    /* ---------------------------------------------------------------- the things he can press (each offered only in its
       phase, only while no line is handing off, and never once it is done: derived, so a replay needs nothing put back) */
    /* (23 Dec 2026, R125's debug: both their doors stand open once he has followed her in, and he may go back to look at his own side of that wall: her dressing table, her glass and her make-up bag were
       offered to him there, through the wall) those three are not pressed from his own room; everywhere else their marks stand as they did, and lead him back to hers */
    const inHis = () => { const R = ROOMS.r914, a = R.Z(0), b = R.Z(R.W); return myX() > R.X(0) && myZ() > Math.min(a, b) && myZ() < Math.max(a, b); };
    const hotspots = [
      /* (25 Dec 2026: 2.2 m until then, which reached him at his own door with the wardrobe between: one press and the bag was down, a thud, nothing seen. Now past the wardrobe, the rack in sight) */
      { id: 'rack', pos: SPOT.rack, radius: 1.6, prompt: W.hotBag, markY: 0, hits: markHit(() => SPOT.rack),
        enabled: () => phase === 'room' && !play.busy && !play.found.has('b') && bagStage() === 2, onInteract() { return putBag(); } },      // (and no mark of it through the wardrobe before that)
      { id: 'curtains', pos: SPOT.curtains, radius: 2.4, prompt: W.hotCurtains, markY: 0, hits: markHit(() => SPOT.curtains),
        enabled: () => phase === 'room' && !play.busy && play.found.has('b') && !play.found.has('c'), onInteract() { return closeCurtains(); } },
      { id: 'switch', pos: SPOT.switch, radius: 2.0, prompt: W.hotLight, markY: 0, hits: markHit(() => SPOT.switch),
        enabled: () => phase === 'room' && !play.busy && play.found.has('c') && !play.found.has('l'), onInteract() { return lightOff(); } },
      { id: 'door914', pos: SPOT.door914, radius: 2.4, prompt: W.hotDoor, markY: 0, hits: markHit(() => SPOT.door914),
        enabled: () => phase === 'room' && !play.busy && play.found.has('k'), onInteract() { return answerDoor(); } },
      { id: 'hCase', pos: SPOT.hCase, radius: 2.2, prompt: W.hotCase, markY: 0, hits: markHit(() => SPOT.hCase), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && !play.found.has('s') && !lineBusy(), onInteract() { return lookAt('s'); } },
      { id: 'hTable', pos: SPOT.hTable, radius: 2.2, prompt: W.hotTable, markY: 0, hits: markHit(() => SPOT.hTable), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && !play.found.has('t') && !lineBusy() && !inHis(), onInteract() { return lookAt('t'); } },
      { id: 'hWindow', pos: SPOT.hWindow, radius: 2.4, prompt: W.hotWindow, markY: 0, hits: markHit(() => SPOT.hWindow), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && !play.found.has('w') && !lineBusy(), onInteract() { return lookAt('w'); } },
      /* the glimpses, seen and pressed only in Spirit Vision */
      { id: 'g1', pos: SPOT.slippers, radius: 2.6, prompt: W.hotGlimpse, markY: 0, hits: markHit(() => SPOT.slippers),
        enabled: () => phase === 'room' && !play.busy && visOpen() && play.found.has('b') && !play.found.has('1') && !lineBusy(), onInteract() { return glimpse(1); } },
      { id: 'g2', pos: SPOT.glass, radius: 2.4, prompt: W.hotGlimpse, markY: 0, hits: markHit(() => SPOT.glass), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && visOpen() && !play.found.has('2') && !lineBusy() && !inHis(), onInteract() { return glimpse(2); } },
      { id: 'g3', pos: SPOT.mbag, radius: 2.4, prompt: W.hotGlimpse, markY: 0, hits: markHit(() => SPOT.mbag), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && visOpen() && !play.found.has('3') && !lineBusy() && !inHis(), onInteract() { return glimpse(3); } }
    ];
    /* the later ground the walk test enters (v26.18): her room, as the knock's film puts him there */
    GROUNDS.push({ what: 'her room (the knock done)', enter() { setPhase('hers'); }, ready() { return phase === 'hers'; } });

    /* ================================================================ (R33, the AAA pass's C4: "the glimpses shimmer and hum to
       be found") THE GLIMPSES TO BE FOUND: while Spirit Vision is open, each glimpse there to be pressed (its place's phase,
       not yet seen, the first once his bag is down: the hotspots' own tests) shimmers over its thing (WORLD.glimmer) and hums,
       faint anywhere in its room and louder the nearer he stands (the hum is a bed, eased: BEDS' glim). The light eases in
       as his sight opens and out as it shuts or a film or a window takes the screen */
    const GLIMS = [{ c: '1', ph: 'room', need: 'b', at: () => SPOT.slippers, y: 0.12 },
                   { c: '2', ph: 'hers', need: null, at: () => SPOT.glass, y: 0.66 },
                   { c: '3', ph: 'hers', need: null, at: () => SPOT.mbag, y: 0.86 }];
    const glimK = { v: 0, hum: 0, t: 0 };
    function glimTick(wdt, st) {
      const live = st === 'play' && !play.busy && visOpen();
      glimK.v += ((live ? 1 : 0) - glimK.v) * (1 - Math.exp(-Math.max(0, wdt) / 0.35));
      glimK.t += Math.max(0, wdt);
      const list = []; let hum = 0;
      for (const g of GLIMS) {
        const there = phase === g.ph && !play.found.has(g.c) && (!g.need || play.found.has(g.need));
        const p = g.at(), k = there ? glimK.v : 0;
        list.push({ x: p.x, y: g.y, z: p.z, k });
        if (k > 0) { const d = Math.hypot(p.x - myX(), p.z - myZ()); hum = Math.max(hum, k * (0.14 + 0.5 * Math.pow(Math.max(0, Math.min(1, (4.5 - d) / 3.7)), 1.4))); }
      }
      glimK.hum = hum;
      if (WORLD.glimmer) WORLD.glimmer(glimK.v > 0.002 ? list : null, glimK.t);
    }

    /* ================================================================ SHE IS SOLID IN PLAY (23 Dec 2026, R125's debug; episode 5 chapter 3's R15 and R19: "the player can clip through him with no
       collision detection"; a person is solid). In her room, and in the corridor at his door while he chooses what to tell her, there was nothing of her to stop him: he walked through her. A column of
       her size (0.44 m square; the engine keeps 0.14 m round every solid) where she stands, in play alone; never shut over him (a solid laid on him would hold him inside it), and off the floor before a
       film begins and at the question, where he does not walk. Flooded: every mark of her room is in reach with it there */
    const HERHALF = 0.22, herSolid = solidBox(HERHALF * 2, 2.2, HERHALF * 2, 0, -5, 0), herSol = { on: false, x: 0, z: 0 };
    function herOff() { if (!herSol.on) return; herSol.on = false; herSolid.position.y = -5; if (typeof reblock === 'function') reblock(herSolid, true); }
    function herTick() {
      const P = cast.cheryl; if (!P || !P.ready || P.hidden || !P.group.visible || phase === 'ask' || getState() !== 'play') { herOff(); return; }   // (THE MIRROR begins inside this very frame: it is a film already)
      const x = P.group.position.x, z = P.group.position.z, r = HERHALF + 0.14 + 0.02;
      if (herSol.on && Math.abs(herSol.x - x) < 0.004 && Math.abs(herSol.z - z) < 0.004) return;
      if (Math.abs(myX() - x) < r && Math.abs(myZ() - z) < r) { herOff(); return; }
      herSolid.position.set(x, 1.1, z); if (typeof reblock === 'function') reblock(herSolid, false); herSol.on = true; herSol.x = x; herSol.z = z;
    }
    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    function storyTick(wdt) { strainTick(wdt); bagTick(); bangTick(); shakeTick(); ambTick(); herTick(); }
    function fxTick(wdt, st) { flTick(wdt, st); curtTick(wdt, st); glimTick(wdt, st); decTick(wdt, st); bedsTick(wdt, st);
      WORLD.bagOn(play.found.has('b') || (phase != null && phase !== 'room')); }   // (build 7: his backpack on the rack once he has put it down)

    /* ---------------------------------------------------------------- a phase set from outside (a probe; the walk test's
       later grounds) and a phase applied from the save (a Continue, the selector, a replay: every phase is covered, and
       anything else is the first) */
    function setPhase(p) { applyPhase(PHASES.includes(p) ? p : 'room'); saveMark(); }
    function playClear() {
      if (!kit) return;
      if (kit.pulse) kit.pulse(null); if (kit.hush) kit.hush(0, { secs: 0 }); if (kit.lens) kit.lens(null, { secs: 0 });
      if (kit.press) kit.press(0, { secs: 0 });
      if (kit.visionUrge) kit.visionUrge(false);
      strainReset(); unroot();
      flRestore();
      if (kit.pose) kit.pose('standing', { secs: 0.05 });
    }
    /* (25 Dec 2026, H-OWED's exam: the card watched as it goes, a save at a time) CONTINUE'S CARD GOES OVER THE NIGHT AS IT WILL BE PLAYED. The saved phase was laid on the first frame of play alone, and play begins only when the
       card has gone: for the nine tenths of a second of its going he saw the room from the spot he had saved at, its lamps lit and its curtains open whatever he had done, a bare hand of his in the lower corner (R17: none of his is
       drawn), and was then thrown up to five metres to the phase's place. All of a phase that is SEEN is laid under the black now (where he stands and looks, who is there, the lamps, the curtains, his bag on the rack, no hand); play's
       first frame lays it once more, the same, and begins its order and its lines. `under`: laid again if a body lands while the card is up */
    let under = '';
    const cardUp = () => { const e = typeof document !== 'undefined' && document.getElementById('chapter'); return !!(e && !e.classList.contains('hide')); };      // (before an opening film there is no card yet, and over its last picture the film still runs: the card alone, in no film, is a Continue's)
    function underCard() {
      if (!cardUp()) return;
      flNoArms('play');
      const R = readMark(kit ? kit.getPhase() : null), k = [R.p, ...R.found, people.filter(P => P && P.ready).length].join();
      if (k === under) return; under = k; phase = R.p; play.found = new Set(R.found); standAs(R);
    }
    function standAs(R) {
      const his = R.p === 'room', shut = his && R.found.includes('c') ? 1 : 0, dark = !his || R.found.includes('l');
      WORLD.rest(); curt55.k = shut; curt55.want = shut; curt55.name = 'r914';
      worldPhase(R.p); BEDS.where = R.p; lookAt0(dark ? 'LAMPS' : 'ROOM'); WORLD.curtainsAt('r914', shut);
      if (his && dark) WORLD.light('r914Light', 0);
    }
    function applyPhase(saved) {
      const R = readMark(saved);
      phase = R.p; play.run++; play.busy = false; play.found = new Set(R.found); decOpen = false; DEC55.on = false; DEC55.hb = undefined;
      lineQ.length = 0; speakReset(); dropTodo();
      if (kit && kit.captions) kit.captions(null);
      if (kit && kit.eventActive && kit.eventActive() && kit.abortEvent) kit.abortEvent();
      playClear();
      hers.looking = false; hers.said = 0; room.banging = false; room.blows = 0;
      standAs(R); warm(R.p); ambReset();
      if (R.p === 'room') roomBegin(R.found);
      else if (R.p === 'hers') hersBegin(R.found);
      else askBegin();
    }
    function storyReset() {
      play.run++; play.busy = false; play.found = new Set(); decOpen = false; DEC55.on = false; DEC55.hb = undefined; under = '';
      recReset(); exReset(); herOff();
      soundReset();
      if (kit && kit.captions) kit.captions(null);
      playClear();
      curt55.k = 0; curt55.want = 0; curt55.name = 'r914';
      hers.looking = false; hers.said = 0; room.banging = false; room.blows = 0; room.next = 0;
      lookAt0('ROOM');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, held: FL.held.size,
                                    room: { banging: room.banging, blows: room.blows }, hers: { looking: hers.looking, said: hers.said } }; }
