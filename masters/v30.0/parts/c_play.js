    /* ================================================================ THE PLAY (masters/v30.0/parts/c_play.js: PLAY's, M6;
       the plan's 5 and 6, its 7; begun by WORDS as the skeleton's play: TODO-PLAY marks what is a stand-in)
       THE PHASES (the plan's 5: each a save): safe -> tug -> sit -> ask.
         safe   KEEP HIM SAFE (beat 2): Darren half-slumped on the bench, shaking. The orders one at a time, each a press:
                move the table away from him, get him lying on the bench, check on him; then "Try to draw it out from his
                forehead.", a press at his forehead. Spirit Vision offered (the dark glow over him: TODO-PLAY, ctx.spiritAura;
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
    const PHASES = ['safe', 'tug', 'sit', 'ask'];
    /* THE RECEIPTS a phase can carry on the phase string:
         safe   t the table moved, l him laid on the bench, c him checked on, v Spirit Vision opened on him (his line heard)
         tug    (none: the event is one beat, and a Continue opens its brief again)
         sit    w the water brought, s sat with him (the confession heard, the amulet on the table) */
    const RECEIPTS = { safe: ['t', 'l', 'c', 'v'], tug: [], sit: ['w', 's'], ask: [] };
    const play = { run: 0, busy: false, found: new Set() };
    let phase = null, booted = false, decOpen = false, lookName = 'CAFE';
    const live = (run) => alive && run === play.run;
    const myX = () => yaw.position.x, myZ = () => yaw.position.z;
    const distTo = (x, z) => Math.hypot(myX() - x, myZ() - z);

    function mark() { return (RECEIPTS[phase] || []).filter(c => play.found.has(c)).join(','); }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'safe', f = new Set(tag.split(',').filter(Boolean));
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
    }

    /* ---------------------------------------------------------------- the light of each phase (the chapter's own presets) */
    const LOOK_OF = { safe: 'CAFE', tug: 'CAFE', sit: 'CAFE', ask: 'CAFE' };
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
      if (P.talkTake) talk(P, SECS[name] || 2.5);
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
    /* what follows the lines now queued, once every one of them is done (v21.21); dropped if the phase has been left */
    function andThen(fn) { const run = play.run; queueFn(() => { if (live(run)) fn(); }); }

    /* ---------------------------------------------------------------- the orders (one at a time, after the lines that
       hand off to them: v21.21; COMPLETE only for what he did: v8.7), each marked where it lives (v14.8) */
    function objectiveFor(opts) {
      if (!kit || play.busy) return;                           // a line is handing off: the order waits for it
      let o = null, wp = null;
      if (phase === 'safe') {
        if (!play.found.has('t')) { o = W.objTable; wp = SPOT.table; }
        else if (!play.found.has('l')) { o = W.objLay; wp = SPOT.bench; }
        else if (!play.found.has('c')) { o = W.objCheck; wp = SPOT.head; }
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
       height it is read at: v7.5; each a press on the thing itself: v14.7). TODO-WORLD gives each its real place */
    const SPOT = {
      table: { x: TABLE.x, y: TABLE.top + 0.1, z: TABLE.z },
      bench: { x: DARREN_SIT.x - 0.12, y: BENCH.seat + 0.55, z: BENCH.cz },               // on him where he sits (his chest)
      head:  { x: STATION.tug.darren.x, y: 0.18, z: -2.25 },                            // his forehead, lying on the floor (R20; laid: read from his head, headSpot)
      tap:   { x: things.tap.position.x, y: COUNTER.top + 0.2, z: things.tap.position.z },
      chair: { x: TABLE.x - 0.8, y: 0.6, z: TABLE.z },
      amulet: { x: TABLE.x, y: TABLE.top + 0.05, z: TABLE.z }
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
       floated: the film draws its own. TODO-PLAY/TODO-FILM: FLOAT52's places are a first guess (chapter 1's numbers) */
    const FL = { root: null, hid: new Set(), rootVis: null, held: new Map() };
    const FLOAT52 = { phone: { at: [0.03, -0.10, -0.40], tilt: -0.9 }, glass: { at: [0.02, -0.12, -0.42], tilt: 0.05 } };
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
      for (const c of FL.hid) c.visible = true; FL.hid.clear();
      if (FL.root && FL.rootVis != null) FL.root.visible = FL.rootVis; FL.rootVis = null;
    }
    /* a thing floated before him: `name` its place in FLOAT52; null puts it away */
    function carry(g, name) { if (!g) return; if (name) FL.held.set(g, { at: FLOAT52[name], k: 0 }); else flPutAway(g); }
    function flTick(wdt, st) {
      for (const [g, H] of FL.held) { H.k = Math.min(1, H.k + (wdt || 0) / 0.5); if (st === 'cine') g.visible = false; else flShow(g, H.at, H.k); }
    }
    function flRestore() { for (const g of [...FL.held.keys()]) flPutAway(g); }
    /* the glass of water he brings (TODO-THINGS: a real glass, w52...; a plain stand-in until it lands) */
    const glass52 = (() => { const g = new THREE.Group(); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.028, 0.1, 20), M({ color: 0xcfe0ea, roughness: 0.1, transparent: true, opacity: 0.5, depthWrite: false })); owned.push(m.geometry); g.add(m); g.name = 'the glass of water (stand-in)'; return g; })();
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

    /* ================================================================ PLAY I · KEEP HIM SAFE (the plan's 5, beat 2) */
    const safe52 = { tableK: 0 };
    /* DARREN AS THE TAKING-OVER LEFT HIM (the plan's 5, beat 2: "half-slumped on the bench seat, shaking, eyes half open,
       white"): his Taken take held in its stretch that clears the backrest (TAKEN_WIN, c_cast.js: R20), his eyes rolled up;
       laid on the bench, his lying (c_cast.js standAt), his eyes still rolled up, until the call brings him back */
    function darrenTaken() { const P = cast.darren; if (!P) return; standAt(P, DARREN_SIT); hold(P, 'Taken', TAKEN_WIN[0], TAKEN_WIN[1], 0.4, TAKEN_WIN[2]); darrenEyes(true); lyingSolid(false); auraOf(1, 0); }
    function darrenLaid() { const P = cast.darren; if (!P) return; standAt(P, STATION.tug.darren); darrenEyes(true); lyingSolid(true); auraOf(1, 0); whenReady(P, headSpot); after(0.3, () => headSpot(cast.darren)); }
    /* (his forehead where he lies, read from his own head as the take lays it: the marks and the tug's line end there) */
    function headSpot(P) { if (!P || !P.head) return; if (P.mixer) P.mixer.update(0); P.group.updateMatrixWorld(true); const v = new THREE.Vector3(); P.head.getWorldPosition(v);
      SPOT.head.x = v.x; SPOT.head.y = v.y + 0.09; SPOT.head.z = v.z - 0.04; }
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
    }
    /* the table slides clear of him (no hands drawn: R17), on the wall clock */
    /* (WORLD's own: the table slid clear toward the window with its cups, its pool and its collision; c_play's first one slid
       it 0.9 m along -x, onto his chair) */
    function tableAt(k) { if (WORLD.tableAt) WORLD.tableAt(k); }
    function moveTable() {
      if (phase !== 'safe' || play.busy || play.found.has('t')) return false;
      got('t'); kit.objective(null, { complete: true });
      const run = play.run, t0 = wallClock.t;
      const step = () => { if (!live(run)) return; const k = c01((wallClock.t - t0) / 0.8); safe52.tableK = k; tableAt(k); if (k < 1) after(0.05, step); else objectiveFor(); };
      step();
      return true;
    }
    function layDown() {
      if (phase !== 'safe' || play.busy || !play.found.has('t') || play.found.has('l')) return false;
      got('l'); kit.objective(null, { complete: true });
      /* (from sitting to lying is no take of his: the change is made in a short dip to black, never in view: v24.12) */
      play.busy = true; const run = play.run;
      if (kit.fade) kit.fade(1, 0.3);
      after(0.4, () => { if (!live(run)) return; darrenLaid(); if (kit.fade) kit.fade(0, 0.6); play.busy = false; objectiveFor(); });
      return true;
    }
    function checkOn() {
      if (phase !== 'safe' || play.busy || !play.found.has('l') || play.found.has('c')) return false;
      got('c'); kit.objective(null, { complete: true });
      play.busy = true;
      say('zv52k2');                                           // "Pho was not around. I was still an amateur, but I tried anyway."
      andThen(() => { play.busy = false; objectiveFor(); });
      return true;
    }
    function drawOut() {
      if (phase !== 'safe' || play.busy || !play.found.has('c')) return false;
      kit.objective(null, { complete: true });
      book('tug'); tugBegin();
      return true;
    }
    /* Spirit Vision opened on him: the murmur he cannot make out (his line, once) */
    function onVision(on) {
      if (!on || phase !== 'safe' || play.found.has('v')) return;
      got('v'); say('zv52k1');                                 // "It's saying something. I can't make out any of it."
    }

    /* ================================================================ PLAY II · THE TUG OF WAR (the plan's 6): the engine's
       own kind, `tug` (ENGINE, M2: the eighty-third seam, docs/V30.0-E5C2-SEAMS.md): the line from the foot of the screen
       to his forehead, the warned pull-backs, the cost through evCut, the strength that always runs out. The wall clock runs
       10:14 to 10:57 with the strength he spends (1 - ts: the seam's own suggestion). TODO-PLAY: its numbers, its heart
       (kit.pulse), its sound, Darren's shaking with it */
    const TUG = { from: [10, 14], to: [10, 57] };
    function clockOf(k) { const m0 = TUG.from[0] * 60 + TUG.from[1], m1 = TUG.to[0] * 60 + TUG.to[1], m = Math.round(m0 + (m1 - m0) * c01(k)); return Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); }
    function tugBegin() {
      lookAt0(LOOK_OF.tug); warm('tug');
      worldPhase('tug'); darrenLaid();
      /* (looking down at his forehead from where he stands at Darren's head) */
      { const H = SPOT.head, dx = H.x - yaw.position.x, dz = H.z - yaw.position.z; yaw.rotation.y = Math.atan2(-dx, -dz); pitch.rotation.x = Math.atan2(H.y - EYE, Math.hypot(dx, dz)); }
      if (WORLD.clock) WORLD.clock(clockOf(0));
      objectiveFor({ complete: false });
      const run = play.run;
      after(0.6, () => { if (!live(run) || !kit || !kit.event) return;
        const brief = W.evTugBrief + ' ' + (TOUCHY ? W.evTugTouch : W.evTugKey);
        kit.event({ kind: 'tug', label: W.evTugTitle, brief, at: () => SPOT.head,
                    onLevel: (tm, ts) => { if (live(run) && WORLD.clock) WORLD.clock(clockOf(1 - ts)); } })
          .then(r => { if (!live(run) || !r || r.aborted) return; tugDone(); }); });
    }
    function tugDone() {
      if (WORLD.clock) WORLD.clock(clockOf(1));
      book('sit');
      film('call', () => film('teach', () => { worldPhase('sit'); sitBegin([]); }));
    }

    /* ================================================================ PLAY III · SIT WITH HIM (the plan's 5, beat 6) */
    function sitBegin(found) {
      lookAt0(LOOK_OF.sit); warm('sit'); darrenBack();
      WORLD.glassOn(found.includes('s')); WORLD.amuletAt(found.includes('s') ? 'table' : 'shelf'); WORLD.parcelAt('none');
      for (const c of found) play.found.add(c);
      if (WORLD.clock) WORLD.clock(clockOf(1));
      if (kit && kit.vision) kit.vision(false);
      if (play.found.has('w')) carry(glass52, null);
      objectiveFor({ complete: false });
      if (play.found.has('s')) { confessed(); }
    }
    function fetchWater() {
      if (phase !== 'sit' || play.busy || play.found.has('w')) return false;
      got('w'); kit.objective(null, { complete: true });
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
        const A = STATION.ask.at; yaw.position.set(A.x, EYE, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = -0.2;
        if (kit.fade) kit.fade(0, 0.6);
        after(0.7, () => { if (!live(run)) return;
          say('dr52s1');                                       // the confession
          andThen(() => { got('s'); play.busy = false; confessed(); }); }); });
      return true;
    }
    /* the amulet on the table between them (TODO-THINGS: w52amulet), the thread in Spirit Vision (TODO-PLAY), the decision */
    function confessed() {
      if (phase !== 'sit') return;
      book('ask'); askBegin();
    }

    /* ================================================================ THE DECISION (the plan's 7): opened as the amulet is
       set down. Not timed; the world is held while the panel is open (v11.4). It opens here, and again at the table after a
       step back (d_play.js: the pile is live only while the question stands) */
    function openDecision() {
      decOpen = true;
      if (getState() === 'play') startDecision();
    }
    function askBegin() {
      lookAt0(LOOK_OF.ask); warm('ask');
      WORLD.glassOn(true); WORLD.amuletAt('table'); WORLD.parcelAt('none');
      if (kit) { kit.objective(null, { complete: false }); kit.waypoint(null); }
      const run = play.run; after(1.2, () => { if (live(run)) openDecision(); });
    }

    /* ================================================================ THE PLAY'S SOUND (the plan's 11; TODO-SOUND). The
       sounds each phase can ask for are warmed as it begins (v10.2); the lines are warmed by their place */
    const LINE_WARM = { safe: /^zv52k/, tug: /^$/, sit: /^dr52s/, ask: /^zv52[A-D]$/ };
    function warm(p) {
      if (!warmSounds) return;
      const L = Object.keys(LINES).filter(k => LINE_WARM[p] && LINE_WARM[p].test(k) && VOICED.has(k));
      if (L.length) warmSounds(L);
    }

    /* ---------------------------------------------------------------- the things he can press (each offered only in its
       phase, only while no line is handing off, and never once it is done: derived, so a replay needs nothing put back) */
    const hotspots = [
      { id: 'table', pos: SPOT.table, radius: 1.8, prompt: W.hotTable, markY: 0, hits: markHit(() => SPOT.table),
        enabled: () => phase === 'safe' && !play.busy && !play.found.has('t'), onInteract() { return moveTable(); } },
      { id: 'lay', pos: SPOT.bench, radius: 1.8, prompt: W.hotLay, markY: 0, hits: markHit(() => SPOT.bench),
        enabled: () => phase === 'safe' && !play.busy && play.found.has('t') && !play.found.has('l'), onInteract() { return layDown(); } },
      { id: 'check', pos: SPOT.head, radius: 1.8, prompt: W.hotCheck, markY: 0, hits: markHit(() => SPOT.head),
        enabled: () => phase === 'safe' && !play.busy && play.found.has('l') && !play.found.has('c'), onInteract() { return checkOn(); } },
      { id: 'draw', pos: SPOT.head, radius: 1.8, prompt: W.hotDraw, markY: 0, hits: markHit(() => SPOT.head),
        enabled: () => phase === 'safe' && !play.busy && play.found.has('c'), onInteract() { return drawOut(); } },
      { id: 'tap', pos: SPOT.tap, radius: 1.8, prompt: W.hotTap, markY: 0, hits: markHit(() => SPOT.tap),
        enabled: () => phase === 'sit' && !play.busy && !play.found.has('w'), onInteract() { return fetchWater(); } },
      { id: 'besidehim', pos: SPOT.chair, radius: 1.8, prompt: W.hotSit, markY: 0, hits: markHit(() => SPOT.chair),
        enabled: () => phase === 'sit' && !play.busy && play.found.has('w') && !play.found.has('s'), onInteract() { return sitDown(); } }
    ];

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    function storyTick(wdt) {}
    function fxTick(wdt, st) { flTick(wdt, st); }

    /* ---------------------------------------------------------------- a phase set from outside (a probe; the walk
       test's later grounds) and a phase applied from the save (a Continue, the selector, a replay: every phase is
       covered, and anything else is the first) */
    function setPhase(p) { applyPhase(PHASES.includes(p) ? p : 'safe'); saveMark(); }
    function playClear() {
      if (!kit) return;
      if (kit.pulse) kit.pulse(null); if (kit.hush) kit.hush(0, { secs: 0 }); if (kit.lens) kit.lens(null, { secs: 0 });
      if (kit.visionUrge) kit.visionUrge(false);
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
      worldPhase(R.p);
      if (R.p === 'safe') safeBegin(R.found);
      else if (R.p === 'tug') tugBegin();
      else if (R.p === 'sit') sitBegin(R.found);
      else { phase = 'ask'; worldPhase('ask'); askBegin(); }
    }
    function storyReset() {
      play.run++; play.busy = false; play.found = new Set(); decOpen = false;
      if (kit && kit.captions) kit.captions(null);
      playClear();
      safe52.tableK = 0; tableAt(0);
      if (WORLD.clock) WORLD.clock('10:12');
      lookAt0('CAFE');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, table: +safe52.tableK.toFixed(2), held: FL.held.size }; }
