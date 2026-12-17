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
    const RECEIPTS = { room: ['b', 'c', 'l', 'f', 'k', 'H', '1'], hers: ['s', 't', 'w', 'H', 'P', '1', '2', '3'], ask: ['H', 'P', 'X', '1', '2', '3'] };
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
      phase = p; play.found = new Set(keep);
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
      const L = LINES[name], f = L && SPEAKER[L[0]]; if (!f) return;
      const P = f(); if (!P || !P.ready || P.hidden) return;
      if (P.talkTake && !P.stillTalk) talk(P, SECS[name] || 2.5);
      gaze(P, 'lens', { secs: 0.7, reach: 0.7 });
      after((SECS[name] || 2.5) + 0.6, () => { if (P.gaze && P.gaze.target === 'lens') gaze(P, null, { secs: 1.0 }); });
    }
    /* A LINE IS A BEAT, HEARD OR NOT (e3c3's law): a muted game speaks it silently on its own length; a line with no take
       yet (not in VOICED) is shown at once; a voiced line whose bytes have not landed is held a while and then shown, so a
       beat chained on a line never stops */
    function sayLine(name, vol = 1, onStart, pan) {
      if (dayClock.t < speak.until) return false;
      const start = (silent) => { speak.voiceTo = dayClock.t + (SECS[name] || 2.5); speak.until = speak.voiceTo + 0.25; heard.add(name); speakerStarts(name); if (silent) showLine(name); if (onStart) onStart(); };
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
        if (!play.found.has('b')) { o = W.objBag; wp = SPOT.rack; }
        else if (!play.found.has('c')) { o = W.objCurtains; wp = SPOT.curtains; }
        else if (!play.found.has('l')) { o = W.objLight; wp = SPOT.switch; }
        else if (room.banging && !play.found.has('f')) { o = W.objFind; wp = null; }
        else if (play.found.has('k')) { o = W.objDoor; wp = SPOT.door914; }
      } else if (phase === 'hers' && hers.looking) { o = W.objLook; wp = null; }
      kit.objective(o, opts);
      kit.waypoint(wp);
    }

    /* ---------------------------------------------------------------- a film from play, and what it hands to. A film
       the engine will not play (not in play, or no such film) costs the film, never the story: its hand-off runs */
    function film(key, next, o = {}) {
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
      hCase:    { x: ROOMS.r916.X(2.7), y: 0.9, z: ROOMS.r916.Z(ROOMS.r916.W - 0.3) },
      hTable:   { x: ROOMS.r916.X(5.85), y: 1.1, z: ROOMS.r916.Z(0.3) },
      hWindow:  { x: ROOMS.r916.X(RIN.D - 0.4), y: 1.5, z: ROOMS.r916.Z(ROOMS.r916.W / 2) },
      mirror:   { x: ROOMS.r916.mirror.at[0], y: 1.5, z: ROOMS.r916.mirror.at[2] }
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
    const room = { banging: false, next: 0, blows: 0, knockAt: 0 };
    const BANG = { first: 2.2, gap: [2.6, 4.2], near: 1.1 };
    function roomBegin(found) {
      lookAt0(found.includes('l') ? 'LAMPS' : 'ROOM');
      WORLD.curtainsAt('r914', found.includes('c') ? 1 : 0);
      if (found.includes('l')) WORLD.light('r914Light', 0);
      room.banging = found.includes('l') && !found.includes('f');
      room.blows = 0; room.next = dayClock.t + BANG.first;
      if (found.includes('f') && !found.includes('k')) { knockSoon(0.6); return; }
      objectiveFor();
    }
    function putBag() {
      if (phase !== 'room' || play.found.has('b') || play.busy) return false;
      got('b'); objectiveFor({ complete: true });
      return true;
    }
    function closeCurtains() {
      if (phase !== 'room' || play.found.has('c') || play.busy) return false;
      got('c'); curt55.want = 1; curt55.name = 'r914'; objectiveFor({ complete: true });
      return true;
    }
    function lightOff() {
      if (phase !== 'room' || play.found.has('l') || play.busy) return false;
      got('l'); WORLD.light('r914Light', 0); lookAt0('LAMPS', 0.4); objectiveFor({ complete: true });
      /* "Everything seemed normal." Two seconds of the room's quiet; then the first blow inside the wall */
      say('zv55r1');
      andThen(() => { room.banging = true; room.blows = 0; room.next = dayClock.t + BANG.first; objectiveFor(); });
      return true;
    }
    /* the banging's own clock: a blow every few seconds while he looks for it; within a metre of its side it stops */
    function bangTick() {
      if (phase !== 'room' || !room.banging || play.busy) return;
      if (distTo(SPOT.bang.x, SPOT.bang.z) < BANG.near && room.blows > 0) {
        room.banging = false; got('f'); objectiveFor({ complete: true });
        /* (M5: the night's first CHOOSE here, "Say: 'Hello?'" / "Stay quiet.", the moth; until then the quieter way) */
        say('zv55r2');
        andThen(() => knockSoon(2.0));
        return;
      }
      if (dayClock.t >= room.next) {
        room.blows++;
        sfx55('u55bang', 0.9, panTo(SPOT.bang.x, SPOT.bang.z));
        room.next = dayClock.t + BANG.gap[0] + (BANG.gap[1] - BANG.gap[0]) * ((room.blows * 0.37) % 1);
      }
    }
    function knockSoon(secs) {
      const run = play.run;
      after(secs, () => { if (!live(run)) return; sfx55('u55knock', 0.9, panTo(SPOT.door914.x, SPOT.door914.z)); got('k'); objectiveFor(); });
    }
    function answerDoor() {
      if (phase !== 'room' || !play.found.has('k') || play.busy) return false;
      play.busy = true; if (kit) { kit.objective(null); kit.waypoint(null); }
      book('hers');
      film('knock', () => { play.busy = false; worldPhase('hers'); hersBegin([]); }, { noSkip: false });
      return true;
    }

    /* ================================================================ PLAY 2 · HER ROOM, 916 (the plan's 8, P2): his room
       turned round, her things in it; "Look around her room." (three marks), her lines and his as he looks; then THE
       MIRROR's film, not skippable the first time (kit.film noSkip), and the question */
    const hers = { looking: false, said: 0 };
    const HER_LINES = [['ch55h1'], ['ch55h2', 'zv55h1'], ['ch55h3', 'zv55h2']];
    function hersBegin(found) {
      lookAt0('LAMPS');
      hers.looking = true; hers.said = ['s', 't', 'w'].filter(c => found.includes(c)).length;
      objectiveFor();
      if (hers.said >= 3) mirrorSoon();
    }
    function lookAt(c) {
      if (phase !== 'hers' || play.found.has(c) || play.busy) return false;
      got(c);
      for (const n of HER_LINES[Math.min(hers.said, 2)]) say(n);
      hers.said++;
      if (hers.said >= 3) { hers.looking = false; objectiveFor({ complete: true }); andThen(() => mirrorSoon()); }
      return true;
    }
    function mirrorSoon() {
      const run = play.run;
      after(1.2, () => { if (!live(run)) return; play.busy = true;
        book('ask');
        film('mirror', () => { play.busy = false; worldPhase('ask'); askBegin(); }, { noSkip: !(ctx.sealedBefore && ctx.sealedBefore('e5c5')) }); });
    }

    /* ================================================================ THE DECISION (the plan's 10): opened as THE MIRROR ends,
       her mirror shaking and her beside him. Not timed; the world is held while the panel is open (v11.4); opened again from
       her mirror (d_play.js: the pile is live only while the question stands) */
    let rooted55 = false;
    function unroot() { if (rooted55 && kit && kit.root) kit.root(false); rooted55 = false; }
    function askBegin() {
      phase = 'ask'; lookAt0('LAMPS');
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
      if (open && strain.heat >= 1 && getState() === 'play') {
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
    function sfx55(name, vol, pan = 0, rate = 1) { if (SND55.has(name) && worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, rate, pan); }
    function panTo(x, z) { const dx = x - myX(), dz = z - myZ(), a = Math.atan2(dx, -dz) + yaw.rotation.y; return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75); }
    function bedsTick(wdt, st) {}
    function soundReset() { for (const b of DATA.ambience.beds) { b[1] = 0; if (b.length > 3) b[3] = 1; } }
    /* the lines and sounds each phase can ask for, warmed as it begins (v10.2) */
    const LINE_WARM = { room: /^zv55r[1-3]$/, hers: /^(ch55h[1-3]|zv55h[12])$/, ask: /^zv55[A-D]$/ };
    function warm(p) {
      if (!warmSounds) return;
      const list = Object.keys(LINES).filter(n => LINE_WARM[p] && LINE_WARM[p].test(n) && VOICED.has(n));
      for (const s of U55_SOUNDS) list.push(s);
      if (list.length) warmSounds(list.filter(n => VOICED.has(n) || SND55.has(n)));
    }

    /* ---------------------------------------------------------------- the things he can press (each offered only in its
       phase, only while no line is handing off, and never once it is done: derived, so a replay needs nothing put back) */
    const hotspots = [
      { id: 'rack', pos: SPOT.rack, radius: 2.2, prompt: W.hotBag, markY: 0, hits: markHit(() => SPOT.rack),
        enabled: () => phase === 'room' && !play.busy && !play.found.has('b'), onInteract() { return putBag(); } },
      { id: 'curtains', pos: SPOT.curtains, radius: 2.4, prompt: W.hotCurtains, markY: 0, hits: markHit(() => SPOT.curtains),
        enabled: () => phase === 'room' && !play.busy && play.found.has('b') && !play.found.has('c'), onInteract() { return closeCurtains(); } },
      { id: 'switch', pos: SPOT.switch, radius: 2.0, prompt: W.hotLight, markY: 0, hits: markHit(() => SPOT.switch),
        enabled: () => phase === 'room' && !play.busy && play.found.has('c') && !play.found.has('l'), onInteract() { return lightOff(); } },
      { id: 'door914', pos: SPOT.door914, radius: 2.4, prompt: W.hotDoor, markY: 0, hits: markHit(() => SPOT.door914),
        enabled: () => phase === 'room' && !play.busy && play.found.has('k'), onInteract() { return answerDoor(); } },
      { id: 'hCase', pos: SPOT.hCase, radius: 2.2, prompt: W.hotCase, markY: 0, hits: markHit(() => SPOT.hCase), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && !play.found.has('s') && !lineBusy(), onInteract() { return lookAt('s'); } },
      { id: 'hTable', pos: SPOT.hTable, radius: 2.2, prompt: W.hotTable, markY: 0, hits: markHit(() => SPOT.hTable), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && !play.found.has('t') && !lineBusy(), onInteract() { return lookAt('t'); } },
      { id: 'hWindow', pos: SPOT.hWindow, radius: 2.4, prompt: W.hotWindow, markY: 0, hits: markHit(() => SPOT.hWindow), ground: 'her room (the knock done)',
        enabled: () => phase === 'hers' && !play.busy && !play.found.has('w') && !lineBusy(), onInteract() { return lookAt('w'); } }
    ];
    /* the later ground the walk test enters (v26.18): her room, as the knock's film puts him there */
    GROUNDS.push({ what: 'her room (the knock done)', enter() { setPhase('hers'); }, ready() { return phase === 'hers'; } });

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    function storyTick(wdt) { strainTick(wdt); bangTick(); }
    function fxTick(wdt, st) { flTick(wdt, st); curtTick(wdt, st); bedsTick(wdt, st); }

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
    function applyPhase(saved) {
      const R = readMark(saved);
      phase = R.p; play.run++; play.busy = false; play.found = new Set(R.found); decOpen = false;
      lineQ.length = 0; speakReset(); dropTodo();
      if (kit && kit.captions) kit.captions(null);
      if (kit && kit.eventActive && kit.eventActive() && kit.abortEvent) kit.abortEvent();
      playClear();
      WORLD.rest(); curt55.k = 0; curt55.want = 0; curt55.name = 'r914';
      hers.looking = false; hers.said = 0; room.banging = false; room.blows = 0;
      worldPhase(R.p); warm(R.p);
      if (R.p === 'room') { if (R.found.includes('c')) { curt55.k = 1; curt55.want = 1; } roomBegin(R.found); }
      else if (R.p === 'hers') hersBegin(R.found);
      else askBegin();
    }
    function storyReset() {
      play.run++; play.busy = false; play.found = new Set(); decOpen = false;
      soundReset();
      if (kit && kit.captions) kit.captions(null);
      playClear();
      curt55.k = 0; curt55.want = 0; curt55.name = 'r914';
      hers.looking = false; hers.said = 0; room.banging = false; room.blows = 0; room.next = 0;
      lookAt0('ROOM');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, held: FL.held.size,
                                    room: { banging: room.banging, blows: room.blows }, hers: { looking: hers.looking, said: hers.said } }; }
