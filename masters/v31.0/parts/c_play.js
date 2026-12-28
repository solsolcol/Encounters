    /* ================================================================ THE PLAY (masters/v31.0/parts/c_play.js: the plan's 5 and
       6, its 7)
       THE PHASES (the plan's 5: each a save): room -> knock -> fifth -> retreat -> lift.
         room     HIS ROOM, 304, "Settled in": a quiet while (the window, the town and the far chedi, the air conditioner's
                  rattle, the tokay outside); then BANGING on his door. "Open the door." (a press: it opens as he reaches it)
         knock    "Brother, please come": Desmond in the corridor; his line and Zavier's; "Go with Desmond to his room." (the
                  lift marked); Desmond walks ahead to the lift; in the car (a press: "Get in the lift"), the doors close,
                  the numbers climb 3, 4, 5 while they talk; the doors open on the fifth floor (the car on the fifth floor:
                  the same car, a world away, its doors shut while it changes: nothing is seen)
         fifth    "The fifth floor": Desmond walks ahead, stops short of 508, holds out the key (it floats across:
                  R17), his line; "Open Desmond's door." (a press): THE DOOR's film (`door`, unskippable the first time),
                  `retreat` booked before it
         retreat  BACK AWAY (the plan's 6): its instructions and START (the briefing-only kind, its own picture `blow`); then
                  play: back down the corridor to the lift, the rushes, BLOW (the chapter's button), the shove (the
                  eighty-fifth seam), the lift's numbers climbing; "Get in the lift." (a press) and THE LIFT's film, `lift`
                  booked before it
         lift     the decision (the plan's 7), opened as the lobby's lift doors open; opened again from the lift's panel
       A Continue lands at the START of its phase, and what was done rides the phase string. The phase string is the save's
       only receipt (v7.3). */
    const W = DATA.words;
    const PHASES = ['room', 'knock', 'fifth', 'retreat', 'lift'];
    /* THE RECEIPTS a phase can carry on the phase string:
         room   k the knock heard (a Continue after it: the order to open stands at once)
         knock  r the ride under way (a Continue lands at the door again: the lines and the walk are the phase)
         fifth  g the key given (a Continue: the key in hand, the order to open stands) */
    const RECEIPTS = { room: ['k'], knock: ['r'], fifth: ['g'], retreat: [], lift: [] };
    const play = { run: 0, busy: false, found: new Set() };
    let phase = null, booted = false, decOpen = false, lookName = 'ROOM';
    const live = (run) => alive && run === play.run;
    const myX = () => yaw.position.x, myZ = () => yaw.position.z;
    const distTo = (x, z) => Math.hypot(myX() - x, myZ() - z);

    function mark() { return (RECEIPTS[phase] || []).filter(c => play.found.has(c)).join(','); }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'room', f = new Set(tag.split(',').filter(Boolean));   // (a chapter-start save, no phase, begins in his room)
      return { p, found: RECEIPTS[p].filter(c => f.has(c)) };
    }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }
    function got(c) { play.found.add(c); saveMark(); }
    /* A PHASE BOOKED: the phase string says it from now, with nothing done in it yet; the order that was up is done, and the
       new phase's order waits for whatever hands off to it (v21.21) */
    function book(p) {
      phase = p; play.found = new Set();
      if (kit) { kit.setPhase(p + ':'); kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
      strain.urge = false;
    }

    /* ---------------------------------------------------------------- the light of each phase (the chapter's own presets) */
    const LOOK_OF = { room: 'ROOM', knock: 'HALL', fifth: 'HALL', retreat: 'HALL', lift: 'LOBBY' };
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
    const SPEAKER = { ds: () => cast.desmond, pm: () => cast.pim, ly: () => cast.lily };
    function speakerStarts(name) {
      const L = LINES[name], f = L && SPEAKER[L[0]]; if (!f) return;
      const P = f(); if (!P || !P.ready || P.hidden) return;
      if (P.talkTake && !walkerOf(P) && !P.stillTalk) talk(P, SECS[name] || 2.5);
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
    /* (R41, Chad, 12 Dec 2026: "Same for every hit the player gets, but maybe more like an ughh sound": a hit landing while he
       is speaking knocks the words out of him: his line taken down in 60 ms (the engine's own `__g`, "so a caller can ramp it
       down instead of cutting it dead") and the window it held let go, so his grunt is heard alone; `who` names whose line
       may be cut (his own, at a hit; anyone's, as he faints)) */
    function cutLine(who) {
      const s = speak.src, n = speak.name;
      if (!s || !n || dayClock.t >= speak.voiceTo || (who && !n.startsWith(who))) return false;
      try { const g = s.__g && s.__g.gain, ac = s.context, t = ac ? ac.currentTime : 0;
        if (g && ac) { g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + 0.06); }
        s.stop(ac ? t + 0.08 : 0); } catch (e) { }
      speak.src = null; speak.name = null; speak.voiceTo = dayClock.t; speak.until = dayClock.t;
      return true;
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
    function say(name) { if (!LINES[name]) console.warn('e5c3: no line ' + name + ' in the script'); queueLine(name); }
    function sayFrom(P, name) { if (!LINES[name]) console.warn('e5c3: no line ' + name + ' in the script'); queueLine(name, null, 1, P && P.group ? panTo(P.group.position.x, P.group.position.z) : 0); }
    /* what follows the lines now queued, once every one of them is done (v21.21); dropped if the phase has been left */
    function andThen(fn) { const run = play.run; queueFn(() => { if (live(run)) fn(); }); }

    /* ---------------------------------------------------------------- the orders (one at a time, after the lines that
       hand off to them: v21.21; COMPLETE only for what he did: v8.7), each marked where it lives (v14.8) */
    function objectiveFor(opts) {
      if (!kit || play.busy) return;
      let o = null, wp = null;
      if (phase === 'room' && play.found.has('k')) { o = W.objDoor; wp = SPOT.door304; }
      else if (phase === 'knock') { o = W.objLift; wp = SPOT.lift3; }
      else if (phase === 'fifth' && play.found.has('g')) { o = W.objOpen508; wp = SPOT.door508; }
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
      door304: { x: FL3.x + COR.x1 + COR.wall + 0.25, y: 1.3, z: FL3.z + doorZ(1) },
      lift3:   { x: FL3.x, y: 1.4, z: FL3.z + COR.zl - 0.2 },
      door508: { x: FL5.x + COR.x1 - 0.12, y: 1.3, z: FL5.z + doorZ(3) },
      lift5:   { x: FL5.x, y: 1.4, z: FL5.z + COR.zl - 0.2 },
      panel:   { x: LOB.x, y: 1.3, z: LB.z0 - 0.4 }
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
    const FLOAT53 = { key: { at: [0.04, -0.12, -0.42], tilt: -0.35 }, phone: { at: [0.03, -0.10, -0.40], tilt: -0.9 } };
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
    function carry(g, name) { if (!g) return; if (name) FL.held.set(g, { at: FLOAT53[name], k: 0 }); else flPutAway(g); }
    function flTick(wdt, st) {
      flNoArms(st);
      for (const [g, H] of FL.held) { H.k = Math.min(1, H.k + (wdt || 0) / 0.5); if (st === 'cine') g.visible = false; else flShow(g, H.at, H.k); }
    }
    function flRestore(leaving) {
      for (const g of [...FL.held.keys()]) flPutAway(g);
      if (leaving) { for (const c of FL.hid) c.visible = true; FL.hid.clear(); }
    }
    /* 508'S KEY CARD, its big plastic tag (a red tag with the number in white, a brass ring), made here: a few clean shapes
       (R13 of episode 5 chapter 1: simple enough to make in code), floated as R17 floats a carried thing. (R20, his words:
       "The room keys, can remove the actual key and treat it as a tappable card. Just remove the key part and keep the rest
       of the model." The brass key that hung from the ring is gone; the tag is the card, tapped on 508's reader in the door's
       film: c_yfilm.js picDoor) */
    const key53 = (() => {
      const g = new THREE.Group(); g.name = "508's key card on its tag";
      const [c, x] = wCanvas(128, 256); x.fillStyle = '#a8241c'; x.fillRect(0, 0, 128, 256); wSpots(x, 128, 256, rng(53401), 16, 0.05, 6, 24);
      x.fillStyle = '#f4ece0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 54px Arial, Helvetica, sans-serif'; x.fillText('508', 64, 140);
      x.font = 'bold 18px Arial, Helvetica, sans-serif'; x.fillText('HOTEL', 64, 200);
      const mt = M({ map: tex(done(THREE, c, false)), roughness: 0.35, emissive: 0x100404 });
      /* (R14, photographed floating before him on a phone: a plain red tag, no number: a rounded box lays its picture in
         metres, so its 5 by 10 cm faces showed a red corner of the 128 by 256 picture. Its body is the red, and the picture
         is laid whole on each face, front and back, 0.6 mm proud of it, read the right way round from each side) */
      rbox(M({ color: 0xa8241c, roughness: 0.35, emissive: 0x100404 }), 0, -0.06, 0, 0.05, 0.1, 0.012, 0.012);
      quadUV(mt, [-0.02, -0.105, 0.0066], [0.02, -0.105, 0.0066], [0.02, -0.015, 0.0066], [-0.02, -0.015, 0.0066]);
      quadUV(mt, [0.02, -0.105, -0.0066], [-0.02, -0.105, -0.0066], [-0.02, -0.015, -0.0066], [0.02, -0.015, -0.0066]);
      flush(g);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0018, 6, 18), mBrass); ring.position.set(0, 0.002, 0); owned.push(ring.geometry); g.add(ring);
      return g;
    })();

    /* ================================================================ PEOPLE WALKING IN PLAY (Desmond to the lift, ahead of him
       on the fifth floor): along a path at the pace of their own walk (its travel over its length, the people's machinery's
       `P.travel`: v26.0, never a speed made up), turned along the way, their walk on while they move and their rest when they
       arrive; on wall time (v7.1). `walkTo(P, [[x, z], ...], { done, speed })` */
    const walkers = [];
    const walkerOf = (P) => walkers.find(w => w.P === P) || null;
    /* (R15: the pace the take walks at, read from its planted foot (c_cast.js `pace`); its hips' own travel only where the
       take really travels; 1.1 m a second if neither can be read) */
    /* (R20, "the guy with glasses need to run faster not walk, he seems too chill": a run is paced the same way, from its own
       planted foot, inside a run's range: RUN53 is the take he runs in, the one measured best on his body) */
    const RUN53 = 'Run_02';
    function walkPace(P, tk = 'Walking') { const pc = P.pace && P.pace[tk], tr = P.travel && P.travel[tk], a = P.acts && P.acts[tk];
      const run = /^Run/.test(tk), lo = run ? 1.8 : 0.6, hi = run ? 4.2 : 1.8;
      if (pc > 0.3) return Math.max(lo, Math.min(hi, pc));
      const tv = tr && a ? Math.hypot(tr[0], tr[1]) / Math.max(0.3, a.getClip().duration) : 0;
      return tv > 0.3 ? Math.max(lo, Math.min(run ? hi : 1.6, tv)) : (run ? 2.8 : 1.1); }
    function walkTo(P, path, o = {}) {
      if (!P) return;
      for (let i = walkers.length - 1; i >= 0; i--) if (walkers[i].P === P) walkers.splice(i, 1);
      const pts = [[P.group.position.x, P.group.position.z], ...path];
      const seg = []; let L = 0; for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(d); L += d; }
      const tk = o.take && P.acts && P.acts[o.take] ? o.take : 'Walking';
      walkers.push({ P, pts, seg, L, s: 0, speed: o.speed || 0, done: o.done || null, face: o.face != null ? o.face : null, take: tk });
      if (P.acts && P.acts[tk]) take(P, tk, 0.35);
    }
    /* (R26, Chad, 11 Dec 2026: "now desmond's running speed makes him dart out instantly at super high speed, make his running
       speed consistent instead of being so fast at the start". Build 24 moved him at the run's full 4 m a second from the
       first frame, while his run was still fading in from standing: a dart. Now every walk and run picks up from standing
       (WALK_ACC, RUN_ACC m/s/s) to one steady pace and eases down into its last metre, and the take plays at the speed he
       is really moving (its timeScale the share of its own pace, never under a third), so the feet keep to the ground the
       whole way. A run's steady pace is RUN_V (3.3 m a second: a man running in a corridor), not the take's 4.0) */
    const WALK_ACC = 2.2, RUN_ACC = 3.2, RUN_V = 3.3, WALK_DEC = 1.8, RUN_DEC = 3.0;
    function walkTick(wdt) {
      for (let i = walkers.length - 1; i >= 0; i--) {
        const w = walkers[i], P = w.P, run = /^Run/.test(w.take), pace = walkPace(P, w.take);
        const vTop = w.speed || (run ? Math.min(RUN_V, pace) : pace) * (w.slow || 1);
        const left = w.L - w.s, dt = Math.min(0.1, wdt);
        const vEnd = Math.sqrt(2 * (run ? RUN_DEC : WALK_DEC) * Math.max(0, left)) + 0.25;
        w.v = Math.min(vTop, vEnd, (w.v || 0) + (run ? RUN_ACC : WALK_ACC) * dt);
        const v = w.v, act = P.acts && P.acts[w.take];
        if (act && pace > 0.3) act.timeScale = Math.max(0.34, Math.min(1.15, v / pace));
        const s1 = Math.min(w.L, w.s + v * dt);
        let s = s1, k = 0; while (k < w.seg.length - 1 && s > w.seg[k]) { s -= w.seg[k]; k++; }
        const a = w.pts[k], b = w.pts[k + 1] || a, u = w.seg[k] > 1e-6 ? Math.min(1, s / w.seg[k]) : 1;
        const x = a[0] + (b[0] - a[0]) * u, z = a[1] + (b[1] - a[1]) * u;
        /* (R15: a walk that would bring his solid onto the player waits for him to step aside: at rest after a quarter of a
           second, walking on when the way is clear. Only a step TOWARD the player waits: one away from him never does) */
        if (P === cast.desmond && walksInto(P, x, z)) {
          w.held = (w.held || 0) + wdt; w.v = 0;
          if (w.held > 0.25 && !w.resting) { rest(P, 0.3); w.resting = true; }
          continue;
        }
        if (w.resting) { take(P, w.take, 0.3); w.resting = false; }
        w.held = 0; w.s = s1;
        const want = Math.atan2(b[0] - a[0], b[1] - a[1]);
        const ry = P.group.rotation.y + angTo(P.group.rotation.y, want) * Math.min(1, wdt * 6);
        put(P, x, z, ry, 0);
        if (w.s >= w.L - 1e-4) {
          walkers.splice(i, 1);
          if (act) act.timeScale = 1;
          if (w.face != null) P.group.rotation.y = w.face;
          rest(P, 0.5);
          if (w.done) w.done();
        }
      }
    }

    /* ================================================================ DESMOND'S SOLID IN PLAY (R15: "the player can clip through
       him with no collision detection": nobody in the chapter had a solid, and he stands and walks in the corridors the
       player walks in). A column of his size (0.44 m square; the engine keeps 0.14 m round every solid) that follows him
       every frame of play while he is in the place: taken away while he is hidden, and never shut over the player (a
       solid moved onto him would hold him inside it: the engine refuses every step that stays in one), so where the
       two stand together after a film or a Continue it waits until he has stepped out; his walk waits for the player
       rather than walk into him (walkTick). A film never asks it: it is moved only in play (storyTick) */
    const DES_HALF = 0.22, DES_REACH = DES_HALF + 0.14 + 0.06;
    const desSolid = solidBox(DES_HALF * 2, 2.2, DES_HALF * 2, 0, -5, 0);
    const desSol = { on: false, x: 0, z: 0 };
    function walksInto(P, x, z) {
      const px = myX(), pz = myZ();
      if (Math.abs(px - x) >= DES_REACH || Math.abs(pz - z) >= DES_REACH) return false;
      return Math.hypot(px - x, pz - z) < Math.hypot(px - P.group.position.x, pz - P.group.position.z);
    }
    function desOff() { if (!desSol.on) return; desSolid.position.y = -5; if (typeof reblock === 'function') reblock(desSolid, true); desSol.on = false; }
    function desTick() {
      const P = cast.desmond;
      if (!P || !P.ready || P.hidden || !P.group.visible || !phase || phase === 'room') { desOff(); return; }
      const x = P.group.position.x, z = P.group.position.z, r = DES_HALF + 0.14 + 0.02;
      if (Math.abs(myX() - x) < r && Math.abs(myZ() - z) < r) { desOff(); return; }
      if (desSol.on && Math.abs(desSol.x - x) < 0.004 && Math.abs(desSol.z - z) < 0.004) return;
      desSolid.position.set(x, 1.1, z);
      if (typeof reblock === 'function') reblock(desSolid, false);
      desSol.on = true; desSol.x = x; desSol.z = z;
    }

    /* ================================================================ PLAY 1 · HIS ROOM, "SETTLED IN" (the plan's 5, beat 2): a
       quiet while, then the banging on his door; "Open the door." */
    /* (R17, "The door loud banging at the start of the chapter can start slightly earlier": 12 s of play in his room before
       it, now 8: the room's quiet kept long enough to be heard, the black of the opening long lifted by then) */
    const KNOCK_AT = 8.0;
    function roomBegin(found) {
      lookAt0(LOOK_OF.room); warm('room');
      WORLD.doorOpen(3, 304, 0); WORLD.liftDoors(3, 1); WORLD.liftNum('3');
      if (found.includes('k')) { after(0.6, () => objectiveFor()); return; }
      const run = play.run;
      /* (R20, his words: "When player is in the room, can have a voiceline like 'finally back in my room, time to take a
         shower and turn in early tonight.. '": said as he wrote it, a moment into play; the banging after it, never over it:
         at KNOCK_AT if the line is done, else 0.6 s after it ends) */
      after(1.2, () => { if (live(run) && phase === 'room' && !play.found.has('k')) { say('zv53r1');
        /* (R34: he begins BACK AWAY with his LP Phiboon amulet in his bag: it comes off here, as he gets ready to shower) */
        andThen(() => { if (phase === 'room') amuletOff(); }); } });
      after(KNOCK_AT, () => { if (!live(run) || phase !== 'room') return;
        if (lineQ.length || speak.pending || dayClock.t < speak.until) { queueGap(0.6); andThen(() => { if (phase === 'room') knock(); }); }
        else knock(); });
    }
    /* the banging (hard and fast), the phone buzzing with it, and the order */
    function knock() {
      if (play.found.has('k')) return;
      sfx53('u53bang', 0.9, panTo(SPOT.door304.x, SPOT.door304.z));
      /* (R26: its sting, the room's music gone under it) */
      sfx53('u53sknock', 0.75, 0);
      if (kit && kit.buzz) kit.buzz([60, 80, 60, 80, 60]);
      got('k');
      const run = play.run;
      /* (R14's code read: the door can be pressed the moment the first banging is heard, and the second came 1.6 s after it
         whatever had happened, over an open door and Desmond already talking: it comes only while the door is still shut) */
      after(1.6, () => { if (!live(run) || phase !== 'room' || play.busy) return; sfx53('u53bang', 0.75, panTo(SPOT.door304.x, SPOT.door304.z)); objectiveFor(); });
    }
    /* "Open the door.": the door swings in as he reaches it (no hand drawn: R17), Desmond in the corridor */
    /* (R10, "the door abruptly opens instead of a smooth slow open": 304 swung open in 0.6 s; now 1.6 s, eased at both ends) */
    const door53 = { k: 0, want: 0, F: 3, no: 304, secs: 1.6 };
    function openDoor304() {
      if (phase !== 'room' || play.busy) return false;
      play.busy = true; const run = play.run;
      if (kit) { kit.objective(null, { complete: true }); kit.waypoint(null); }
      sfx53('u53latch', 1, panTo(SPOT.door304.x, SPOT.door304.z));
      /* (R14, photographed on a phone: the leaf swings 95 degrees into the room round its hinge, its edge 0.89 m from it, and
         the press reaches 1.9 m, so a player who walks up to the door and presses it from just inside had the door come
         through his face. He steps back as he opens it, as anyone does: out along the line from the hinge through where he
         stands, to 1.12 m from it, over 0.9 s (the engine's shove, its look untouched), clear of the leaf's edge before it
         gets to him; nothing moves if he already stands clear) */
      { const hx = FL3.x + COR.x1 + COR.wall - 0.03, hz = FL3.z + doorZ(1) - DOOR_W / 2 + 0.006, dx = myX() - hx, dz = myZ() - hz, d = Math.hypot(dx, dz);
        const a = Math.atan2(dx, dz) * 180 / Math.PI;
        if (d < 1.12 && a > -10 && a < 110 && kit && kit.shove) kit.shove({ x: hx, z: hz }, { m: 1.12 - d, secs: 0.9, tilt: 0 }); }
      door53.F = 3; door53.no = 304; door53.want = 1;
      standAt(cast.desmond, STATION.knock.desmond);
      after(0.5, () => { if (!live(run)) return;
        book('knock'); play.busy = true;
        lookAt0(LOOK_OF.knock, 1.2);
        knockTalk(); });
      return true;
    }
    function knockTalk() {
      const P = cast.desmond;
      sayFrom(P, 'ds53k1');                                     // "Brother! Sorry, sorry, so late. ..."
      /* (R300, 28 Dec 2026, "fuller dialogue to feel more like a movie": he asks, and Desmond has to say it) */
      say('zv53k2');                                            // "Desmond? Slow down. What do you mean, weird?"
      sayFrom(P, 'ds53k2');                                     // "I don't know how to say it. You'll laugh at me."
      say('zv53k3');                                            // "I won't laugh."
      sayFrom(P, 'ds53k3');                                     // "It's like somebody is standing right behind me. ..."
      queueGap(0.5);
      say('zv53k1');                                            // "Okay. Okay, let's go and see."
      andThen(() => { play.busy = false; objectiveFor();
        /* he goes ahead to the lift, and waits in it */
        walkTo(P, [[FL3.x + 0.05, FL3.z + doorZ(1) + 0.9], [FL3.x - 0.1, FL3.z + COR.zl - 0.6], [FL3.x + 0.35, FL3.z + CAR.z0 + 0.9]], { face: Math.PI, take: RUN53 });
      });
    }
    /* PLAY 2 · KNOCK: in the lift and up (a press at its doors) */
    function knockBegin(found) {
      lookAt0(LOOK_OF.knock); warm('knock');
      WORLD.doorOpen(3, 304, 1); door53.k = 1; door53.want = 1; WORLD.liftDoors(3, 1); WORLD.liftNum('3');
      standAt(cast.desmond, STATION.knock.desmond);
      play.busy = true; knockTalk();
    }
    function getInLift3() {
      if (phase !== 'knock' || play.busy) return false;
      play.busy = true; got('r'); const run = play.run;
      if (kit) { kit.objective(null, { complete: true }); kit.waypoint(null); }
      /* into the car beside Desmond, turned to its doors (R10: the doors close slowly, on their own sound). (R14's code read:
         IN A SHORT DIP TO BLACK, as episode 5 chapter 2 moves him (v24.12: a change in the world made where it cannot be
         seen): he was put into the car and turned about in one frame in view, from as far as the press reaches, and Desmond
         with him from wherever his walk had got to, mostly still in the corridor, since he walks slower than a player) */
      if (kit && kit.fade) kit.fade(1, 0.3);
      after(0.35, () => { if (!live(run)) return;
        const P = cast.desmond;
        if (walkerOf(P)) { walkers.splice(walkers.indexOf(walkerOf(P)), 1); }
        standAt(P, { x: FL3.x + 0.35, z: FL3.z + CAR.z0 + 0.9, ry: Math.PI });
        yaw.position.set(FL3.x - 0.25, EYE, FL3.z + CAR.z0 + 0.75); yaw.rotation.y = 0; pitch.rotation.x = 0;
        if (kit && kit.root) kit.root(true); rooted53 = true;
        if (kit && kit.fade) kit.fade(0, 0.6);
        /* (R62) as the black lifts and the doors close, his eyes come round to Desmond's face (its middle at 1.50 m: c_yfilm.js
           HEAD), and Desmond turns to him; on the fifth floor (ride) both turn back to the doors */
        { const dx = P.group.position.x - yaw.position.x, dz = P.group.position.z - yaw.position.z;
          turnTo53({ wait: 0.25, dur: 1.3, yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(1.50 - EYE, Math.hypot(dx, dz)),
                     P, ry: faceTo(P.group.position.x, P.group.position.z, yaw.position.x, yaw.position.z) }); }
        lift53.F = 3; lift53.want = 0; lift53.secs = 1.6;
        sfx53('u53ding', 0.9, 0); sfx53('u53lshut', 0.5, 0);
        after(1.6, () => { if (!live(run)) return; ride(run); }); });
      return true;
    }
    /* THE RIDE UP: the numbers climb while they talk; the car on the fifth floor (shut, the same picture inside); its doors
       open there */
    function ride(run) {
      sfx53('u53motor', 0.8, 0);
      say('zv53u1');                                            // "When did it start?"
      queueFn(() => { WORLD.liftNum('4', 1); });
      say('ds53u1');                                            // "The moment I opened the door. ..."
      say('zv53u2');                                            // "Did you see anything?"
      queueFn(() => { WORLD.liftNum('5', 1); });
      say('ds53u3');                                            // "No. That's the worst part. ..."
      andThen(() => {
        /* (the car on the fifth floor: he and Desmond where they stood in it, the doors shut there too) */
        const dx = myX() - FL3.x, dz = myZ() - FL3.z;
        WORLD.liftDoors(5, 0); lift53.F = 5; lift53.k = 0; lift53.want = 0;
        yaw.position.x = FL5.x + dx; yaw.position.z = FL5.z + dz;
        standAt(cast.desmond, { x: FL5.x + 0.35, z: FL5.z + CAR.z0 + 0.9, ry: cast.desmond.group.rotation.y });
        /* (R62) back to the doors, he and Desmond, before they part (they open 0.5 s on, over 2.2 s) */
        turnTo53({ dur: 0.9, yaw: 0, pitch: 0, P: cast.desmond, ry: Math.PI });
        WORLD.liftDoors(3, 0); WORLD.liftNum('5');
        sfx53('u53ding', 0.9, 0);
        /* (R10: the doors slide open over 2.2 s on the fifth floor, and as they part its tubes flicker and buzz, the
           flicker running away from the car down the corridor (arrive53, doorTick); he walks once they are open) */
        after(0.5, () => { if (!live(run)) return; lift53.want = 1; lift53.secs = 2.2; arrive53.on = true; arrive53.t = 0;
          sfx53('u53lopen', 0.55, 0); sfx53('u53tube', 0.6, 0);
          after(0.75, () => { if (live(run)) sfx53('u53tube', 0.45, -0.25); });
          /* (R300: the doors stand open on that corridor, and neither of them goes: the rest is said looking into it) */
          after(2.0, () => { if (!live(run)) return;
            say('zv53u3');                                      // "And the room itself? Lights, water, everything okay?"
            say('ds53u4');                                      // "Everything's okay. It's a nice room, you know. ..."
            say('ds53u2');                                      // "I didn't even take my bag. ..."
            say('zv53u4');                                      // "You did the right thing."
            andThen(() => { unroot(); book('fifth'); fifthTalk(); }); }); });
      });
    }

    /* ================================================================ PLAY 3 · THE FIFTH FLOOR (the plan's 5, beat 4): Desmond
       walks ahead, stops two metres short of 508, holds out the key; "Open Desmond's door." */
    function fifthBegin(found) {
      lookAt0(LOOK_OF.fifth); warm('fifth');
      WORLD.liftDoors(5, 1); WORLD.liftNum('5'); WORLD.doorOpen(5, 508, 0);
      flick53.on = true;                                        // (the tube by 508 flickers on a Continue at the key too)
      if (found.includes('g')) { standAt(cast.desmond, DES_SHORT); carry(key53, 'key'); after(0.6, () => objectiveFor()); return; }
      standAt(cast.desmond, STATION.fifth.desmond);
      fifthTalk();
    }
    const DES_SHORT = { x: FL5.x - 0.35, z: FL5.z + doorZ(3) + 2.2, ry: Math.PI };
    function fifthTalk() {
      play.busy = true; const run = play.run, P = cast.desmond;
      /* (one tube near 508 flickering: the play's fx) */
      flick53.on = true;
      walkTo(P, [[FL5.x + 0.1, FL5.z - 4.0], [DES_SHORT.x, DES_SHORT.z]], { face: 0.25, take: RUN53, done: () => {
        if (!live(run)) return;
        sayFrom(P, 'ds53f1');                                   // "You open, brother. I don't want to go in already."
        say('zv53f1');                                          // "Stay behind me. And if I tell you to go, you go. Don't wait for me."
        sayFrom(P, 'ds53f2');                                   // "Why would you tell me to go?"
        say('zv53f2');                                          // "Just stay behind me."
        andThen(() => { carry(key53, 'key'); sfx53('u53cardput', 0.6, 0); got('g'); play.busy = false; objectiveFor(); }); } });
    }
    function openDoor508() {
      if (phase !== 'fifth' || play.busy || !play.found.has('g')) return false;
      play.busy = true;
      if (kit) { kit.objective(null, { complete: true }); kit.waypoint(null); }
      carry(key53, null);
      /* THE DOOR's film: booked first (a film from play saves first: v21.1), unskippable the first time (kit.film's noSkip,
         the chapter sealed once lifts it), its world handed to BACK AWAY */
      book('retreat'); play.busy = true;
      const first = !(ctx.sealedBefore && ctx.sealedBefore('e5c3'));
      film('door', () => { retreatBegin(); }, { noSkip: first });
      return true;
    }

    /* ================================================================ PLAY 4 · BACK AWAY (the plan's 6, made again at his
       word. R21: "the minigame, im not sure how it is supposed to be played , all i have to do is walk to the lift? Thats not
       really a game isnt it? What is the mechanism here? Why not first make the player open spirit vision, then player can
       see the spirit randomly appear at random spots along the hallway, each time closer and closer to the player? See how
       you can blend the spirit vision mechanic and the random appearance and dissappearance , and your minigame logic of
       getting pushed back and having to do something"; R22, his pick of three: "Open Spirit Vision to see the spirit: it
       pops up at random spots down the hallway, closer each time. Face it and tap BLOW when it's near to throw it back,
       then back toward the lift. Eye shut or too slow: it shoves you back and costs sanity. Holding the eye open tires it,
       so you look, blow, close, move."). The case's "Chant. Blow. Retreat." played as LOOK, BLOW, BACK AWAY. It opens with
       its instructions and START (the briefing-only kind, its own picture `blow`). Then THE FORCE COMES AT HIM IN
       APPROACHES: each time it shows itself at a spot picked at random across the corridor in front of him toward the room,
       a little closer each time (BK.steps: 9, 7, 5.2, 3.6 and 2.2 m), shown 1.3 s and gone 0.75 s, and then it reaches him.
       It is SEEN through his Spirit Vision (a tall dark shape edged in violet, its smoke round it), and without it only by
       what it does to the place: the tube over it flickering, its cold rush heard from where it is (panned), the BLOW
       button's ring filling as it comes and beating once it is close enough to throw: never a test of eyesight, three ways
       at once. BLOW throws it back to the door only when he SEES it (the eye open, its wave out to it), FACES it (within 35
       degrees) and it is CLOSE (4 m); a blow that fails says why in a word over the picture (his breath goes out all the
       same). Thrown back, it is gone for 2.6 to 4 s: the time to back away. One that reaches him shoves him back, presses
       the picture in, quickens his heart, buzzes the phone and costs Sanity (a worn amulet's guard cuts it); stepping
       toward the room brings the next approach at once and nearer, or the one coming a step nearer; standing still brings
       them sooner. THE EYE TIRES HIM: open in this corridor its strain fills in 9 s (40 elsewhere) and past full drains his
       nerve, so he looks, blows, closes it and moves; the eye asks to be opened while the thing is coming and it is shut,
       and to be closed when it is tired (strainTick). The lift's numbers climb as he backs away, its doors opening only
       once he is at them and two more approaches have come (12 s at most). It cannot be lost: low on Sanity it comes
       slower and is thrown from further. Every clock wall time; every spot seeded */
    /* (R34, Chad, 11 Dec 2026: "make the minigame much harder with higher sanity damage, and if the player is knocked by the
       entity 4 times, he faints and the chapter fails". Build 24's numbers beside each: it shows 1.0 s (1.3) and is gone
       0.5 s (0.75), so it reaches him 7.5 s after it first shows (10.25); it comes again 1.8 to 2.8 s after it is thrown or
       lands (2.6 to 4.0); BLOW throws it from 3.6 m (4.0), within 40 degrees (45), and needs 1.1 s to come back (0.8); a hit
       costs 10 Sanity (4), 14 when he had stepped toward the room (6); Spirit Vision tires him in 7 s (9); the lift opens
       once three more have come at its doors (two), 16 s at most (12); and nothing eases off when his Sanity is low (it
       did: R22's "it cannot be lost"). KNOCKS is the faint: the fourth hit ends it (`knocked`)) */
    const BK = {
      steps: [9.0, 7.0, 5.2, 3.6, 2.2], frac: [1.0, 0.8, 0.6, 0.42, 0.26], nearest: 1.0,
      show: 1.0, hide: 0.5, reach: 3.6, cone: 0.70, gap: [1.8, 2.8], first: 1.8, gapStill: 0.7,
      recharge: 1.1, cost: 10, costIn: 14, floor: 5, awareness: 4, strainUp: 1 / 7, knocks: 4,
      lift: { at: FL5.z + COR.zl - 1.6, rushes: 3, maxWait: 16 }
    };
    const back = { on: false, live: false, q: 53, next: 0, app: null, best: 0, stepped: false, still: 0, lastZ: 0, recharge: 0,
                   atLift: -1, rushesAtLift: 0, liftOpen: false, landed: 0, blown: 0, misses: 0, hint: 0, t: 0, num: 'G', said: new Set(),
                   firstSaid: false, worn: false, down: false, want: null };
    const bkRnd = () => ((back.q = (back.q * 9301 + 49297) % 233280) / 233280);
    /* (R24: the thing's own voice, a woman's wail, and its cry when it is thrown back, each a little higher or lower than the
       last: a stream of their own, so the spots' stream above stays as it was, bit for bit: v6.15) */
    const fxQ = { q: 5303 };
    const fxRnd = () => ((fxQ.q = (fxQ.q * 9301 + 49297) % 233280) / 233280);
    const DOOR508 = () => ({ x: FL5.x + COR.x1, z: FL5.z + doorZ(3) });
    /* HIS LP PHIBOON AMULET (R34, Chad, 11 Dec 2026: "the moment the minigame starts, the first objective should ask the
       player to equip his lp phiboon amulet, then only after the lp phiboon amulet is equipped, the blow ability appears on
       the screen"). The engine's item `amulet` (episode 1 chapter 3's gift, the bag carrying it since). He took it off in
       his room to shower (amuletOff; said over the picture until R51, below); a player who never had one (a chapter opened from the
       selector) is given his there, in the bag. BACK AWAY reads it off the bag every frame (v11.6): worn, BLOW is on the
       screen; not worn, BLOW is gone, the bag pulses and the order asks for it. It is never lost: a bag with no room left
       keeps it on (BLOW from the start) */
    const AMULET = 'amulet';
    const amuletOn = () => !!(kit && kit.equipped && kit.equipped(AMULET));
    /* (R51, Chad, 12 Dec 2026, of "You took off your LP Phiboon amulet to shower." drawn across the middle of his phone,
       its first words off the page: "Why is the text cropped like that? And is this text even necessary?" It was not: he
       has just said he is going to shower, and BACK AWAY's first order and its first step tell him to put the amulet on.
       Taken out; the engine's words that were cut off are fitted to the page since (main.js popFit)) */
    function amuletOff() {
      if (!kit || !kit.has || !kit.equipped || !kit.take || !kit.give) return false;
      if (amuletOn()) {
        if (!kit.take(AMULET)) return false;
        if (!kit.give(AMULET)) { kit.equip(AMULET); return false; }       // (no room in the bag: it stays on)
      } else if (!kit.has(AMULET)) { if (!kit.give(AMULET)) return false; }
      else return true;                                                  // (already in his bag)
      if (kit.urge) kit.urge(null);                                      // (nothing to do with it yet: the bag does not pulse)
      return true;
    }
    /* what the order says while BACK AWAY runs: the amulet first; then the lift, with the hits so far once there is one */
    function backObjective() {
      if (!kit) return;
      if (!back.worn) { kit.objective(W.objWear); kit.waypoint(null); return; }
      kit.objective(back.liftOpen ? W.objInLift : back.landed > 0 ? W.objBackHits.replace('{n}', String(back.landed)).replace('{of}', String(BK.knocks)) : W.objBack);
      kit.waypoint(SPOT.lift5);
    }
    function retreatBegin() {
      phase = 'retreat'; play.busy = true;
      lookAt0(LOOK_OF.retreat); warm('retreat');
      /* (the lift's doors drawn shut AND known shut: lift53 still held them open from the ride up, so when the car came
         back for him its doors were asked to open and, already "open", never moved: BACK AWAY's lift stood shut while
         it said "Come, come! It's here!"; found reading the code for R10, 10 Dec 2026) */
      WORLD.doorOpen(5, 508, 1); WORLD.liftDoors(5, 0); lift53.F = 5; lift53.k = 0; lift53.want = 0; WORLD.liftNum('G');
      standAt(cast.desmond, STATION.retreat.desmond);
      force53(true);
      const A = STATION.retreat.at; yaw.position.set(A.x, EYE, A.z); yaw.rotation.y = A.ry; pitch.rotation.x = -0.02;
      const run = play.run;
      /* (the words for a finger wherever the engine treats the device as a phone or a tablet: its fine-pointer mark is off
         there, every Samsung browser included, R105 to R107; TOUCHY, e5c1's copy of the engine's old test, kept beside it) */
      const finger = TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
      /* (R32: its first line over the numbered steps) */
      const brief = W.evBackBrief + '\n' + (finger ? W.evBackTouch : W.evBackKey);
      const go = () => { if (!live(run)) return; backStart(); };
      if (kit && kit.event) kit.event({ kind: 'guard', label: W.evBackTitle, demo: 'blow', brief }).then(go, go);
      else go();
    }
    function backStart() {
      Object.assign(back, { on: true, live: true, q: 53, app: null, best: myZ(), stepped: false, still: 0, lastZ: myZ(), recharge: 0,
                            atLift: -1, rushesAtLift: 0, liftOpen: false, landed: 0, blown: 0, misses: 0, hint: 0, t: 0, num: 'G', said: new Set(), btn: 1.0,
                            want: null });
      back.next = back.t + BK.first; fxQ.q = 5303;
      play.busy = false;
      /* (R14's code read: BACK AWAY's price is paid as each approach lands, and every save in it wrote the Sanity it had
         left, so a game closed in the middle of it came back to its start with that Sanity gone, and paid again: the run
         held as it began (the engine's held point, kit.losePoint), every save in it writing that, let go at the lift) */
      /* (R34: BACK AWAY always begins with the amulet in his bag (a Continue or a Retry whose run had it on included), taken
         off BEFORE the run is held, so Retry begins with the order to wear it again; BLOW only once it is on) */
      amuletOff();
      back.worn = amuletOn(); back.down = false; back.loseWait = false;
      back.held = !!(kit && kit.losePoint && kit.losePoint());
      blowButton(back.worn);
      if (back.worn) backWant('zv53b1', 6);                       // (R43: his amulet already on: BLOW ready from the start)
      if (kit && kit.urge) kit.urge(back.worn ? null : AMULET);
      backObjective();
    }
    /* DESMOND AT THE LIFT calls the numbers as they climb, once each (the plan's 6): on two, on three, as it opens; and the
       homage once, frightened, after the first time it reaches them (captioned, the Pali over its meaning: chantCaps) */
    function backSay(name) {
      if (back.said.has(name)) return; back.said.add(name);
      const P = cast.desmond, pan = P && P.group ? panTo(P.group.position.x, P.group.position.z) : 0;
      if (name === 'ds53b4') queueLine(name, () => chantCaps(kit, 'ds53b4'), 1, pan); else sayFrom(P, name);
    }
    /* HIS VOICE IN BACK AWAY (R41 to R43, Chad, 12 Dec 2026: "When the player faints, as he faints there should maybe be a
       groaning voice from the player. Same for every hit the player gets, but maybe more like an ughh sound"; "And after every
       hit maybe the player should say some voicelines. Something like 'this entity has very strong vengeance in it.. '";
       "Even if player doesnt get hit, player should say some voicelines throughout the minigame as he backs away").
       A GRUNT lands on the frame the hit does (v13.0), never queued behind a line: his own line still speaking is cut
       (cutLine), the grunt played at once, and the line window held for its length so whatever is queued comes after it.
       AFTER A HIT, his line (zv53h1 to h3) goes to the FRONT of the queue (before Desmond's homage after the first).
       AS HE BACKS AWAY, a line of his waits (`back.want`, one at a time, the newest) for a moment when nobody is speaking
       AND it can be heard whole before anything can reach him (landIn: the approach's steps left, or the next one's); held
       past its `wait` it is dropped. Each is said once a run (back.said) */
    function grunt(name) {
      cutLine('zv53');
      if (VOICED.has(name) && worldSfx && !(soundOff && soundOff())) worldSfx(name, 1, 1, 0);
      speak.until = Math.max(speak.until, dayClock.t + (SECS[name] || 1.5)); heard.add(name);
    }
    function backWant(name, wait) { if (back.said.has(name) || (back.want && back.want.name === name)) return; back.want = { name, until: back.t + wait }; }
    function landIn() {
      const step = appShow() + appHide(), n = BK.steps.length;
      if (back.app) return (n - 1 - back.app.i) * step + Math.max(0, step - back.app.t);
      if (back.liftOpen) return Infinity;
      return Math.max(0, back.next - back.t) + n * step;
    }
    function backWantTick() {
      const q = back.want; if (!q) return;
      if (back.said.has(q.name) || back.t > q.until) { back.said.add(q.name); back.want = null; return; }
      if (lineBusy() || landIn() < (SECS[q.name] || 2.5) + 0.6) return;
      back.said.add(q.name); back.want = null; say(q.name);
    }
    /* BLOW's icon: a breath going out, three strokes of air (drawn here, as episode 4 chapter 5's SMELL) */
    const blowIcon = (() => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d');
      x.strokeStyle = '#fff0c4'; x.lineCap = 'round'; x.lineJoin = 'round';   // (R24: gold-white, on the middle button's gold)
      x.lineWidth = 6; x.beginPath(); x.arc(22, 48, 9, 0, Math.PI * 2); x.stroke();
      x.lineWidth = 5;
      for (const [y, L] of [[30, 54], [48, 64], [66, 50]]) { x.beginPath(); x.moveTo(38, y); x.bezierCurveTo(38 + L * 0.35, y - 8, 38 + L * 0.65, y + 8, 38 + L, y); x.stroke(); }
      return c; })();
    function blowButton(on) {
      if (!kit || !kit.button) return;
      if (!on) { kit.button('blow', null); return; }
      /* (R14: pressed the moment the finger comes down on it: a tap made while the other thumb holds the stick makes no click,
         and BLOW tapped as he backed away did nothing on a phone: tools/probes/e5c3blowtap.mjs) */
      /* (R24: "the blowing should not be a button on the right, it should be in the middle of the screen, slightly more bottom
         aligned": the engine's eighty-sixth seam, `mid`) */
      kit.button('blow', { icon: blowIcon, label: W.blowLabel, key: 'Space', wait: 0, pulse: false, down: true, mid: true, onPress: () => blow() });
    }
    /* (R34: "much harder": nothing eases off when his Sanity is low any more (build 24 showed it longer, hid it longer and
       let it be thrown from further under 35): standing still still brings it sooner) */
    const appShow = () => BK.show;
    const appHide = () => BK.hide * (back.still > 2.5 ? BK.gapStill : 1);
    const appReach = () => BK.reach;
    /* AN APPROACH: which of BK.steps it is at, the time in it, where it shows; `hard` (he stepped toward the room) begins
       nearer */
    function appStart(hard) {
      back.app = { i: hard ? 2 : 0, t: 0, hard: !!hard, x: 0, z: 0, d: 0 };
      appPlace();
      if (back.blown >= 1) backWant('zv53b2', 2.5);               // (R43) "It keeps coming after us." (the case file's)
      /* (R24: "The entity should also have its own wailing sound or voice, like a female entity": its wail as it comes, from
         where it shows, the louder the nearer) */
      const A = back.app;
      sfx53('u53wail', 0.35 + 0.3 * (1 - A.d / BK.steps[0]), panTo(A.x, A.z), 0.94 + 0.12 * fxRnd());
    }
    /* where it shows this time: d metres in front of him toward the room, at a spot across the corridor picked at random;
       its cold rush heard from there, the louder the closer. (Build 21's first play, measured: BACK AWAY begins 2.2 m from
       508's door, so the first three spots all fell on the doorway, already in reach: each step is also a share of the way
       between him and the doorway (BK.frac), so it comes closer each time however near the door he stands, never nearer
       than a metre) */
    function appPlace() {
      const A = back.app, D = DOOR508(), way = Math.max(0, myZ() - (D.z + 0.3));
      const d = Math.max(BK.nearest, Math.min(BK.steps[A.i], way * BK.frac[A.i]));
      const x0 = FL5.x + COR.x0 + 0.35, x1 = FL5.x + COR.x1 - 0.35;
      A.d = d; A.t = 0; A.x = x0 + (x1 - x0) * bkRnd(); A.z = Math.max(D.z + 0.3, myZ() - d);
      sfx53('u53appear', 0.7 + 0.3 * (1 - d / BK.steps[0]), panTo(A.x, A.z));
    }
    const appDist = () => back.app ? Math.hypot(back.app.x - myX(), back.app.z - myZ()) : Infinity;
    const appNear = () => appDist() <= appReach();
    /* does he see it: his sight open (on, or held), its wave out as far as it */
    function appSeen() { const v = kit && kit.vision ? kit.vision() : null; if (!v || !(v.on || v.held)) return false;
      return !back.app || v.r >= appDist() - 0.5; }
    /* does he face it: the angle between where he looks (level) and where it is (within 45 degrees: build 21's play, 2 of 4
       blows missed at 35 as he stood turned to the door in the side wall) */
    function appFaced() {
      if (!back.app) return false;
      const fx = -Math.sin(yaw.rotation.y), fz = -Math.cos(yaw.rotation.y), dx = back.app.x - myX(), dz = back.app.z - myZ(), L = Math.hypot(dx, dz) || 1;
      return Math.acos(Math.max(-1, Math.min(1, (fx * dx + fz * dz) / L))) <= BK.cone;
    }
    /* a blow that fails says why, a word over the picture (kit.pop), never more often than once in 0.9 s */
    function blowWhy(text) { if (kit && kit.pop && back.t >= back.hint) { kit.pop(text, { screen: { sx: 0.5, sy: 0.6 }, tone: 'white', secs: 1.6, key: 'blow53' }); back.hint = back.t + 0.9; } }
    function blow() {
      if (!back.on || back.down || back.recharge > 0 || !back.worn) return false;
      back.recharge = BK.recharge;
      sfx53('u53blow', 0.8, 0);
      svBreath();                                                // (R14: his breath in Spirit Vision)
      const A = back.app;
      if (!A) return true;                                       // (nothing coming: his breath goes out, nothing more)
      if (!appSeen()) { back.misses++; blowWhy(W.blowBlind); return true; }
      if (!appNear()) { blowWhy(W.blowFar); return true; }
      if (!appFaced()) { back.misses++; blowWhy(W.blowFace); return true; }
      /* thrown back: it goes back to the door, fading; the tube over it steadies; the chant swells */
      SV.recede = { x: A.x, z: A.z, toZ: DOOR508().z + 0.4, t: 0 };
      back.app = null; back.blown++;
      back.next = back.t + gapNext();
      sfx53('u53push', 0.7, panTo(A.x, A.z));
      /* (R24: "It should react with a sound everytime it gets blown back": its cry, from where it was thrown) */
      sfx53('u53shriek', 0.8, panTo(A.x, A.z), 0.9 + 0.2 * fxRnd());
      if (back.atLift >= 0) back.rushesAtLift++;
      return true;
    }
    function gapNext() { const g = BK.gap[0] + (BK.gap[1] - BK.gap[0]) * bkRnd(); return back.still > 2.5 ? g * BK.gapStill : g; }
    /* IT REACHES HIM: the shove away from it, the pressure, his heart, its price (never under 25) */
    function rushLands() {
      const A = back.app; back.app = null; back.landed++;
      SV.land = { x: A ? A.x : myX(), z: myZ(), t: 0 }; SV.recede = null;      // (in Spirit Vision it passes through him)
      const hard = A && A.hard, from = A ? { x: A.x, z: Math.min(A.z, myZ()) - 0.6 } : DOOR508();
      if (kit && kit.shove) kit.shove(from, { m: hard ? 1.6 : 1.1, secs: 0.6, tilt: 0.08 });
      if (kit && kit.streak) kit.streak({ k: 1.6, secs: 0.6, far: 1.6 });      // (Chad's R299: thrown back, the corridor runs out from him)
      if (kit && kit.press) { kit.press(0.55, { secs: 0.12 }); const run = play.run; after(0.7, () => { if (live(run) && kit.press) kit.press(0, { secs: 0.9 }); }); }
      if (kit && kit.buzz) kit.buzz([90, 40, 120]);
      /* (R24: "When player gets pushed back, it should have sanity damage, screen shake, red vignette effect"; and its wail as it
         goes through him) */
      edgeHit(0.9); shakeHit(0.055, 0.75);
      sfx53('u53wail', 0.7, 0, 1.04 + 0.08 * fxRnd());
      sfx53('u53hit', 1, 0);
      sfx53('u53heart', 0.8, 0);
      { const run = play.run; after(0.9, () => { if (live(run)) sfx53('u53breath', 0.5, 0); }); }
      /* (R41, R42) his grunt as it lands, each hit the next of three; the fourth is the faint's groan (knockedOut); after the
         first three, his line, ahead of anything queued */
      back.want = null;
      if (back.landed < BK.knocks) { grunt(['zv53g1', 'zv53g2', 'zv53g3'][(back.landed - 1) % 3]);
        lineQ.unshift({ name: 'zv53h' + Math.min(3, back.landed), onStart: null, vol: 1, pan: 0 }); }
      const san = kit && kit.stat ? kit.stat('sanity') : 100, cost = hard ? BK.costIn : BK.cost;
      /* (R34: a hit costs 10, 14 when he had stepped toward the room; it never takes him under BK.floor itself: the fourth hit
         is the faint, whatever is left) */
      if (kit && kit.award && Number.isFinite(san) && san > BK.floor) kit.award('sanity', -Math.min(cost, san - BK.floor), { minigame: true });
      if (back.landed >= BK.knocks) { knockedOut(); return; }
      if (back.atLift >= 0) back.rushesAtLift++;
      back.next = back.t + gapNext();
      if (back.landed === 1) backSay('ds53b4');                // "Namo tassa bhagavato ..." (once)
      if (kit && kit.pop) kit.pop(W.hitCount.replace('{n}', String(back.landed)).replace('{of}', String(BK.knocks)), { screen: { sx: 0.5, sy: 0.42 }, tone: 'white', big: true, secs: 1.8, key: 'hit53' });
      backObjective();
    }
    /* THE FOURTH HIT: he faints (R34: "if the player is knocked by the entity 4 times, he faints and the chapter fails"). The
       engine's own faint (its film, its card: the fifty-third seam, kit.lose) with the chapter's two lines, and (the
       sixty-sixth seam's `resume`) Retry begins BACK AWAY again where it was held, the amulet back in his bag; Restart
       chapter under it. The run stays held: the save is BACK AWAY's start. Refused (a window up), asked again each frame */
    const LOSS53 = () => ({ say: W.lostSay, teaching: W.lostTeach, resume: true });
    function knockedOut() {
      /* (R41: "as he faints there should maybe be a groaning voice from the player": whatever is being said goes down with him
         (the engine's own law at a faint, v6.6), and his groan begins on the hit's frame, under the faint's film) */
      back.want = null; cutLine(); grunt('zv53g4');
      back.down = true; back.app = null; SV.recede = null;
      blowButton(false); if (kit && kit.urge) kit.urge(null);
      WORLD.tubesAll(5, 1);
      SV.breathT = -1; if (SV.gw) SV.gw.visible = false;
      if (kit) { kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
      lineQ.length = 0;
      if (!kit || !kit.lose || !kit.lose(LOSS53())) back.loseWait = true;
    }
    function backTick(wdt) {
      if (!back.on || getState() !== 'play') return;
      if (back.down) { if (back.loseWait && kit && kit.lose && kit.lose(LOSS53())) back.loseWait = false; return; }
      /* (R34: the amulet read off the bag every frame: put on, BLOW appears (with its word and a bell); taken off again, BLOW
         goes and the order asks for it) */
      const worn = amuletOn();
      if (worn !== back.worn) {
        back.worn = worn; blowButton(worn);
        if (kit && kit.urge) kit.urge(worn ? null : AMULET);
        if (worn) { sfx53('u53amulet', 0.7, 0); backWant('zv53b1', 6);      // (R43) "Chant. Blow. Retreat." (the case file's)
          if (kit && kit.pop) kit.pop(W.blowReady, { screen: { sx: 0.5, sy: 0.6 }, tone: 'gold', secs: 2.4, key: 'blow53' }); }
        backObjective();
      }
      const w = Math.min(0.1, wdt); back.t += w;
      back.recharge = Math.max(0, back.recharge - w);
      /* where he stands: stepping toward the room (past the furthest he has backed from it) brings the next approach at once
         and nearer, or the one coming a step nearer; standing still brings them sooner */
      const z = myZ();
      if (z > back.best) back.best = z;
      if (z < back.best - 0.6) { back.stepped = true; back.best = z + 0.6;
        if (!back.app) { if (!back.liftOpen) appStart(true); }
        else if (back.app.i < BK.steps.length - 1) { back.app.i++; appPlace(); } }
      back.still = Math.abs(z - back.lastZ) < 0.01 ? back.still + w : 0; back.lastZ = z;
      /* (R14, the real-input play-through: once the lift stands open no new approach is sent (one stepping back toward the
         room still brings one): a shove landing as he turned to the open lift moved its mark under his finger) */
      if (!back.app && back.t >= back.next && !back.liftOpen) appStart(false);
      /* the approach: shown, gone, a step nearer; after its last step it reaches him */
      if (back.app) { const A = back.app; A.t += w;
        if (A.t >= appShow() + appHide()) { if (A.i >= BK.steps.length - 1) rushLands(); else { A.i++; appPlace(); } } }
      const A = back.app, shown = !!A && A.t < appShow(), near = appNear();
      /* (R24: "When the player sees the entity for the first time he should say something like 'for the first time, i'm not able
         to make out fully what it is'": the door's film says it, as his sight is forced open on it (c_yfilm.js marks it said);
         where that film was not seen here (a Continue into BACK AWAY), the first time his sight shows it to him) */
      if (!back.firstSaid && A && shown && appSeen()) { back.firstSaid = true; sfx53('u53ssee', 0.8, panTo(A.x, A.z)); say('zv53e1'); }
      if (kit && kit.button && back.worn) {
        const fill = A ? (A.i + 1) / BK.steps.length : 0;
        kit.button('blow', { wait: back.recharge > 0 ? back.recharge / BK.recharge : 0, pulse: near, on: fill > 0.05 });
      }
      /* the tube over it flickering while it shows (seen with the eye shut too), dimmed while it is gone from there */
      const F = FLOORS[5];
      if (F) for (let i = 0; i < F.tubes.length; i++) { const tz = F.tubes[i].z;
        let k = 1;
        if (A && shown && Math.abs(tz - A.z) < 2.0) k = Math.sin(back.t * 31 + i * 1.7) > 0.1 ? 0.18 : 1;
        else if (A && Math.abs(tz - A.z) < 1.2) k = 0.6;
        WORLD.tubeK(5, i, k); }
      /* the lift: its numbers climb as he backs away; at its doors, they open once two more approaches have come (12 s at
         most) */
      const prog = c01((z - (FL5.z + doorZ(3) + 2.0)) / (BK.lift.at - (FL5.z + doorZ(3) + 2.0)));
      const num = prog < 0.25 ? 'G' : prog < 0.45 ? '1' : prog < 0.65 ? '2' : prog < 0.85 ? '3' : '4';
      if (!back.liftOpen) WORLD.liftNum(num, 1);
      if (num !== back.num) { back.num = num;
        if (num === '2') backSay('ds53b1');                        // "Brother, it's coming! It's on two!"
        else if (num === '3') backSay('ds53b2');                   // "Three... four..."
        else if (num === '1') backWant('zv53b3', 8);               // (R43) "Don't turn your back on it. Keep backing away."
        else if (num === '4') backWant('zv53b5', 6); }             // (R43) "Almost there. Don't stop."
      if (z >= BK.lift.at - 0.4 && back.atLift < 0) { back.atLift = back.t; back.rushesAtLift = 0; }
      if (back.atLift >= 0 && !back.liftOpen && (back.rushesAtLift >= BK.lift.rushes || back.t - back.atLift >= BK.lift.maxWait)) {
        back.liftOpen = true; WORLD.liftNum('5'); sfx53('u53ding', 1, 0); lift53.F = 5; lift53.want = 1; lift53.secs = 1.4;
        backSay('ds53b3');                                         // "Come, come! It's here!"
        backObjective();
      }
      /* (R43) standing still while it comes; at the lift with its doors shut; and whichever of his lines is waiting */
      if (back.still > 3.0 && back.app && back.atLift < 0 && !back.liftOpen) backWant('zv53b4', 2);
      if (back.atLift >= 0 && !back.liftOpen && back.t - back.atLift > 1.5) backWant('zv53b6', 6);
      backWantTick();
      /* Desmond at the lift pressing its call button again and again (the plan's 6), until it opens */
      if (!back.liftOpen && back.t >= (back.btn || 0)) { back.btn = back.t + 3.2 + bkRnd() * 1.6; const L5 = SPOT.lift5; sfx53('u53btn', 0.8, L5 ? panTo(L5.x, L5.z) : 0); }
    }
    function backStop() {
      if (back.held && kit && kit.losePoint) kit.losePoint(null); back.held = false;
      back.on = false; back.live = false; back.app = null; blowButton(false);
      WORLD.tubesAll(5, 1);
      /* (R24: his gold breath and the red edge never carried into the lift's film) */
      SV.breathT = -1; if (SV.gw) SV.gw.visible = false; EDGE.t = -1; edgeK(0);
    }
    function getInLift5() {
      if (phase !== 'retreat' || !back.liftOpen || play.busy) return false;
      play.busy = true;
      if (kit) { kit.objective(null, { complete: true }); kit.waypoint(null); }
      /* (R14: the phase booked FIRST, so the save BACK AWAY's held run writes as it is let go (backStop) is the lobby's, with
         what BACK AWAY cost and paid: let go at 'retreat', a game closed under the lift's film or the question came back to
         BACK AWAY with its price already paid and its Awareness already banked, and paid and banked them again) */
      book('lift'); play.busy = true;
      /* what it pays: Awareness for reaching the lift without once stepping toward the room (never Wisdom: v7.0) */
      if (!back.stepped && kit && kit.award) kit.award('awareness', BK.awareness);
      backStop();
      back.want = null; lineQ.length = 0; cutLine();      // (25 Dec 2026, played by real taps: in the lift within a second of the third blow, his "..." of play ran on for a second under this film's first line, which is his too: the engine's own law, v6.6, a film ends what play was saying)
      film('lift', () => { liftBegin(); });
      return true;
    }
    /* the force at 508's doorway: he cannot walk into it while it stands (a solid in the doorway) */
    const forceSolid = solidBox(0.5, 2.2, DOOR_W, FL5.x + COR.x1 + COR.wall + 0.3, -5, FL5.z + doorZ(3));
    function force53(on) { forceSolid.position.y = on ? 1.1 : -5; if (typeof reblock === 'function') reblock(forceSolid, !on); }

    /* ================================================================ R14's debug (10 Dec 2026): THE FORCE AND HIS BREATH IN
       SPIRIT VISION, as the plan designs them and the first builds never drew (its 3: "Through Spirit Vision it is a wall of
       dark smoke edged in the violet the game gave the Pee in chapter 2"; "In Spirit Vision his breath is a pale white-blue
       mist pushing the dark back"; its 5, beat 4: the eye "shows nothing yet but a faint darkness under the door"; its 6: "In
       Spirit Vision the rush is a wall of dark smoke"). Episode 5 chapter 2's smoke (R57), made for this: each puff a sprite
       on the vision's own layer (ctx.visionLayer), drawn into the vision's spirit picture ADDED, its colour what it lays over
       the vision's negative and its alpha its strength (black lays black, the Pee's violet violet, his breath its pale
       white-blue: src/vision.js, "LAID ON, never added"); never drawn outside the vision; revealed by the vision's wave as
       every spirit is; never in the lens (a puff within a metre of it fades). On wall time in play (storyTick), seeded
       (v6.15). Before 508's door on the fifth floor: a thin dark seeping out under it; open (BACK AWAY): a dark mass in its
       doorway; each rush: a wall of it filling the corridor at the rush's front, its trail behind it toward the door, pushed
       back to the door by a blow, passing through him when it lands; each blow: his breath going out from him */
    /* (his breath a clear light blue: the vision draws the corridor near white, and the paler blue first tried vanished on it) */
    /* (R24, Chad, 11 Dec 2026: "Make the entity some sort of red and black smoke entity. Its current shape is weird."; "Make the
       blowing effect more golden.": its smoke black and a dark blood red with embers of a brighter red, where it was dark and
       violet; his breath gold, where it was a light blue. His own word, over the rule of v25.5 that a gold glow is Grandmaster
       Pho's alone: this is his breath, asked gold by him) */
    const ENT_BLACK = 0x000000, ENT_RED = 0xb01410, ENT_EMBER = 0xff4a1c, BREATH_GOLD = 0xffc24a;
    /* (the vision lays a puff's colour as it is held, unconverted for the screen, so its gold is asked lighter to show the same
       gold: build 24's pictures, BREATH_GOLD read orange through the vision) */
    const BREATH_GOLD_VIS = 0xffe49a;
    const SV = { g: null, door: [], wall: [], breath: [], t: 0, recede: null, land: null, breathT: -1, bo: new THREE.Vector3(), bd: new THREE.Vector3(),
                 gw: null, gold: [] };
    /* (a puff's picture: three ragged wisps, value noise in four octaves under a soft round edge, the shape in the alpha:
       episode 5 chapter 2's smokeTexture, as it stands) */
    function svTexture(seed) {
      const N = 128, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'), im = x.createImageData(N, N);
      let q = seed; const rnd = () => ((q = (q * 9301 + 49297) % 233280) / 233280);
      const G = 16, lat = []; for (let i = 0; i < (G + 1) * (G + 1); i++) lat.push(rnd());
      const at = (gx, gy) => lat[(gy % (G + 1)) * (G + 1) + (gx % (G + 1))];
      const vn = (u, v, f) => { const X = u * f, Y = v * f, x0 = Math.floor(X), y0 = Math.floor(Y), fx = X - x0, fy = Y - y0;
        const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
        const a0 = at(x0, y0) + (at(x0 + 1, y0) - at(x0, y0)) * sx, a1 = at(x0, y0 + 1) + (at(x0 + 1, y0 + 1) - at(x0, y0 + 1)) * sx;
        return a0 + (a1 - a0) * sy; };
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
        const u = i / N, v = j / N, r = Math.hypot(u - 0.5, v - 0.5) * 2;
        const n = 0.5 * vn(u, v, 2) + 0.25 * vn(u, v, 4) + 0.15 * vn(u, v, 8) + 0.1 * vn(u, v, 16);
        const edge = Math.max(0, 1 - r), soft = edge * edge * (3 - 2 * edge);
        const a = Math.max(0, Math.min(1, (n - 0.3) * 3.0)) * soft;
        const o = (j * N + i) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = Math.round(255 * a);
      }
      x.putImageData(im, 0, 0);
      const t = new THREE.CanvasTexture(cv); madeTex.push(t); return t;
    }
    function svMake() {
      if (SV.g || ctx.visionLayer == null) return;
      const tx = [svTexture(531), svTexture(5317), svTexture(53171)];
      let s = 533; const q = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      SV.g = new THREE.Group(); SV.g.name = 'the force and his breath in Spirit Vision (R14)'; SV.g.visible = false; world.add(SV.g);
      const sprite = (i, color) => { const m = new THREE.SpriteMaterial({ map: tx[i % 3], color, transparent: true, depthTest: false, depthWrite: false, fog: false });
        /* (R24: each puff's colour laid TRUE, multiplied by its own strength: three's sprite shader never does it (its
           premultipliedAlpha is not read there), so every puff added its colour at full over its whole disc while its strength
           faded to its edge, and the vision, dividing the colour by the strength, laid it saturated right out to a hard round
           edge: build 24's first pictures, bright red discs. The step added after the shader's last) */
        m.toneMapped = false; m.blending = THREE.CustomBlending; m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneFactor; m.blendEquation = THREE.AddEquation;
        m.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <fog_fragment>', '#include <fog_fragment>\n\tgl_FragColor.rgb *= gl_FragColor.a;'); };
        m.customProgramCacheKey = () => 'e5c3 sprite laid by its strength';
        m.blendSrcAlpha = THREE.OneFactor; m.blendDstAlpha = THREE.OneFactor; m.blendEquationAlpha = THREE.AddEquation; m.rotation = q() * Math.PI * 2;
        const sp = new THREE.Sprite(m); sp.layers.set(ctx.visionLayer); sp.frustumCulled = false; SV.g.add(sp); return sp; };
      /* (R24: mostly black, three in ten a blood red, one in ten an ember of a brighter red, smaller: `c` 0 black, 1 red, 2 ember) */
      const kindOf = (i) => (i % 10 === 9 ? 2 : i % 10 >= 6 ? 1 : 0), colOf = [ENT_BLACK, ENT_RED, ENT_EMBER];
      for (let i = 0; i < 16; i++) { const c = kindOf(i); SV.door.push({ sp: sprite(i, colOf[c]), c, u: q(), v: q(), w: q(), ph: q(), turn: (q() - 0.5) * 1.2, rot: q() * 6.28 }); }
      for (let i = 0; i < 56; i++) { const c = kindOf(i); SV.wall.push({ sp: sprite(i, colOf[c]), c, u: q(), v: q(), w: q(), ph: q(), turn: (q() - 0.5) * 1.8, rot: q() * 6.28, sw: q() }); }
      for (let i = 0; i < 14; i++) SV.breath.push({ sp: sprite(i, BREATH_GOLD_VIS), u: q() - 0.5, v: q() - 0.5, w: q(), turn: (q() - 0.5) * 1.6, rot: q() * 6.28 });
    }
    svMake();
    /* (R24) HIS BREATH OUT OF SPIRIT VISION: puffs of the same gold in the world's own picture, its light ADDED (never through
       the vision's negative, which would turn it dark: with his sight open the vision's own gold puffs above are drawn
       instead); seen whenever he blows with his sight shut, in play and in the door's film */
    function goldMake() {
      if (SV.gw) return;
      const tx = [svTexture(5331), svTexture(53311)];
      let s = 5333; const q = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
      SV.gw = new THREE.Group(); SV.gw.name = 'his breath, gold, out of Spirit Vision (R24)'; SV.gw.visible = false; world.add(SV.gw);
      for (let i = 0; i < 16; i++) {
        const m = new THREE.SpriteMaterial({ map: tx[i % 2], color: BREATH_GOLD, transparent: true, depthTest: false, depthWrite: false, fog: false,
                                             blending: THREE.AdditiveBlending });
        m.toneMapped = false; m.rotation = q() * Math.PI * 2;
        const sp = new THREE.Sprite(m); sp.frustumCulled = false; sp.visible = false; SV.gw.add(sp);
        SV.gold.push({ sp, u: q() - 0.5, v: q() - 0.5, w: q(), turn: (q() - 0.5) * 1.6, rot: q() * 6.28 });
      }
    }
    goldMake();
    /* THE FORCE'S OWN SHAPE in the vision, edged in the Pee's violet: the vision's own spirits (ctx.spirit: a glowing silhouette
       drawn only through the vision, its edge the brightest, revealed by the wave, seen faintly through walls): under 508's
       door a low flat shape, in its open doorway a tall one, and each rush's wall one filling the corridor at its front. (R14,
       measured in the page: the vision draws its spirits' layer ONLY while some spirit is registered (src/vision.js
       spiritOn), and this chapter had none: the puffs above were placed and shown, and no picture had them. Episode 5 chapter
       2 had Darren's dark glow registered, so its smoke was drawn) */
    const SVF = { door: null, wall: null, fxDoor: null, fxWall: null };
    if (ctx.spirit && SV.g) {
      const geo = new THREE.SphereGeometry(1, 28, 18); owned.push(geo);
      const mk = () => { const m = new THREE.Mesh(geo); m.visible = false; SV.g.add(m); return m; };
      SVF.door = mk(); SVF.wall = mk();
      /* (R24: "Its current shape is weird": its own shape no longer a bright-edged egg but a soft red glow deep in its smoke,
         the edge low and the body fuller, small; the smoke is its shape now) */
      SVF.fxDoor = ctx.spirit(SVF.door, { color: ENT_RED, fill: 0.16, rim: 0.7, power: 1.6, flicker: 0.4, xray: 0.4 });
      SVF.fxWall = ctx.spirit(SVF.wall, { color: ENT_RED, fill: 0.2, rim: 0.65, power: 1.5, flicker: 0.45, xray: 0.4 });
      if (!SVF.fxDoor || !SVF.fxWall) { SVF.door.visible = SVF.wall.visible = false; SVF.door = SVF.wall = null; }
    }
    const _svE = new THREE.Vector3(), _svP = new THREE.Vector3();
    /* one puff where it is now, as large and as strong as given, times the wave's reveal and its distance from the lens */
    function svPut(f, x, y, z, size, a, rot, v, nearIn = 1.0) {
      const d = Math.hypot(x - _svE.x, y - _svE.y, z - _svE.z);
      const rev = 1 - Math.min(1, Math.max(0, (d - (v.r - 0.35)) / 0.7)), near = Math.min(1, Math.max(0, (d - 0.35) / nearIn));
      f.sp.position.set(x, y, z); f.sp.scale.set(size, size, 1); f.sp.material.rotation = rot;
      f.sp.material.opacity = Math.max(0, Math.min(1, a * rev * near)); f.sp.visible = f.sp.material.opacity > 0.004;
    }
    /* his breath going out as he blows (blow(): from the lens, along where he looks, level) */
    function svBreath() {
      if (!SV.g) return;
      camera.updateMatrixWorld(); camera.getWorldPosition(SV.bo);
      SV.bd.set(0, 0, -1).applyQuaternion(camera.getWorldQuaternion(new THREE.Quaternion())); SV.bd.y = 0;
      if (SV.bd.lengthSq() < 1e-4) SV.bd.set(0, 0, -1); SV.bd.normalize(); SV.breathT = 0;
    }
    /* (R24) ONE BREATH, laid at its time T (seconds since he blew; under 0, none): its puffs out from SV.bo along SV.bd (level,
       unit), spreading over two and a half metres in about a second; `put` lays each (the vision's puffs through svPut, the
       world's gold through goldPut); a0 its strength */
    function breathLay(list, put, T, a0) {
      const sx = -SV.bd.z, sz = SV.bd.x;   // (across his look)
      for (const f of list) {
        if (!(T >= 0)) { f.sp.visible = false; continue; }
        const u = Math.min(1, T / (0.75 + 0.35 * f.w)), e = 1 - Math.pow(1 - u, 2.2), dist = 0.45 + 2.6 * e;
        _svP.copy(SV.bo).addScaledVector(SV.bd, dist);
        const fade = Math.min(1, T / 0.12) * Math.pow(1 - u, 1.1);
        put(f, _svP.x + sx * f.u * (0.15 + 0.9 * e), _svP.y - 0.22 + f.v * (0.12 + 0.6 * e), _svP.z + sz * f.u * (0.15 + 0.9 * e),
            0.18 + 0.75 * e, a0 * fade, f.rot + f.turn * u);
      }
    }
    /* a gold puff in the world's picture: as large and as strong as given, fading within a few centimetres of the lens */
    function goldPut(f, x, y, z, size, a, rot) {
      const d = Math.hypot(x - _svE.x, y - _svE.y, z - _svE.z), near = Math.min(1, Math.max(0, (d - 0.3) / 0.35));
      f.sp.position.set(x, y, z); f.sp.scale.set(size, size, 1); f.sp.material.rotation = rot;
      f.sp.material.opacity = Math.max(0, Math.min(1, a * near)); f.sp.visible = f.sp.material.opacity > 0.004;
    }
    /* 508's door in the vision: shut, a thin dark seeping out under it and up its face; open, a dark mass in its doorway; k its
       strength (the door's film raises and lowers it) */
    const DSZ = [1, 1.3, 0.6], DAS = [0.42, 0.5, 0.5], DAO = [0.75, 0.6, 0.55];
    function doorPuffs(D, shut, t, v, k = 1) {
      for (const f of SV.door) {
        if (k <= 0.01) { f.sp.visible = false; continue; }
        const u = ((t / 3.6 + f.ph) % 1 + 1) % 1, env = Math.pow(Math.sin(Math.PI * u), 1.3), rot = f.rot + f.turn * u;
        /* (shut: out from under it and up its face, against the door's white in the vision's negative: laid along the floor
           alone, black on the floor's dark grey, it was not seen, photographed on a phone; its red more than its black) */
        if (shut) svPut(f, D.x - 0.04 - 0.1 * f.w * u, 0.04 + (0.08 + 0.5 * f.v) * u, D.z + (f.u - 0.5) * 0.8, (0.16 + 0.24 * u) * DSZ[f.c], k * env * DAS[f.c] * (1 - 0.5 * f.v * u), rot, v);
        else svPut(f, D.x + 0.15 + 0.55 * f.w - 0.25 * u, 0.2 + 1.8 * f.v + 0.12 * u, D.z + (f.u - 0.5) * 0.8, (0.4 + 0.3 * u) * DSZ[f.c], k * env * DAO[f.c], rot, v);
      }
      /* (R24: "Its current shape is weird": the hard-edged egg the vision's own spirit drew in the doorway, photographed, was it;
         kept registered, so the vision still draws its spirits' layer (R14: it draws it only while one is registered), never
         drawn) */
      if (SVF.door) SVF.door.visible = false;
    }
    /* THE THING ITSELF (R22; R24: "some sort of red and black smoke entity. Its current shape is weird."): a column of churning
       smoke a little taller than a man, narrow at its foot and its head and widest at its middle, black with a blood red
       through it and embers of a brighter red, every puff rising and turning about its middle. `at` where it stands
       ({ x, z }), k its strength (0..1), s how wide (1 a man's; the door's film widens it as it rushes the lens) */
    const ESZ = [1, 1.1, 0.45], EAW = [0.78, 0.6, 0.72];
    function entityAt(at, k, t, v, s = 1) {
      const on = !!at && k > 0.01;
      if (SVF.wall) SVF.wall.visible = false;                    // (its egg never drawn: kept registered only, as the door's above)
      for (const f of SV.wall) {
        if (!on) { f.sp.visible = false; continue; }
        const u = ((t / (1.4 + 0.6 * f.sw) + f.ph) % 1 + 1) % 1, env = Math.pow(Math.sin(Math.PI * u), 0.7);
        const h = f.v, prof = 0.14 + 0.3 * Math.sin(Math.PI * Math.min(1, 0.06 + h));
        const ang = f.u * 6.2832 + t * (0.9 + 0.8 * f.sw) * (f.turn > 0 ? 1 : -1), rad = prof * (0.45 + 0.55 * f.w) * s;
        svPut(f, at.x + Math.cos(ang) * rad, 0.12 + 1.9 * h + 0.32 * u, at.z + Math.sin(ang) * rad * 0.8,
              (0.34 + 0.32 * u) * ESZ[f.c] * (0.75 + 0.25 * s), env * k * EAW[f.c], f.rot + f.turn * u * 2, v, 0.9);
      }
    }
    function svTick(wdt) {
      if (!SV.g) return;
      const w = Math.min(0.1, Math.max(0, wdt || 0)); SV.t += w;
      if (SV.breathT >= 0) { SV.breathT += w; if (SV.breathT > 1.2) SV.breathT = -1; }
      if (SV.recede) { SV.recede.t += w; if (SV.recede.t > 0.8) SV.recede = null; }
      if (SV.land) { SV.land.t += w; if (SV.land.t > 0.5) SV.land = null; }
      const v = kit && kit.vision ? kit.vision() : null;
      camera.updateMatrixWorld(); camera.getWorldPosition(_svE);
      /* (R24) his breath, gold, in the world's picture while his sight is shut (open, the vision's own gold puffs below) */
      const visNow = !!(v && v.r > 0.01);
      if (SV.gw) { const on = SV.breathT >= 0 && !visNow; SV.gw.visible = on; if (on) breathLay(SV.gold, goldPut, SV.breathT, 0.42); }
      const show = visNow && (phase === 'fifth' || phase === 'retreat') && getState() === 'play';
      SV.g.visible = show; if (!show) return;
      const D = DOOR508(), shut = phase === 'fifth', t = SV.t;
      /* 508's door: shut, a thin dark seeping out under it along the floor; open, a dark mass filling its doorway */
      doorPuffs(D, shut, t, v);
      /* THE THING ITSELF (R22): where it shows, a tall dark shape edged in violet with its smoke round it, coming up in a
         flicker as it shows and going as it goes; thrown back by a blow, it goes back to the door fading; reaching him, it
         passes through him and is gone */
      const A = back.app;
      let at = null, k = 0;
      if (A) { const T = A.t, sh = appShow(); at = A;
        k = T < 0.18 ? (T / 0.18) * (Math.sin(T * 95) > -0.3 ? 1 : 0.35) : T < sh ? 1 : T < sh + 0.22 ? 1 - (T - sh) / 0.22 : 0; }
      else if (SV.recede) { const r = SV.recede, u = Math.min(1, r.t / 0.8); at = { x: r.x, z: r.z + (r.toZ - r.z) * (1 - (1 - u) * (1 - u)) }; k = 1 - u; }
      else if (SV.land) { at = { x: SV.land.x, z: SV.land.z + 0.4 + 2.0 * SV.land.t }; k = 1 - SV.land.t / 0.5; }
      entityAt(at, k, t, v, 1);
      /* his breath: out from the lens along his look, spreading, over a second (R24: gold) */
      breathLay(SV.breath, (f, x, y, z, size, a, rot) => svPut(f, x, y, z, size, a, rot, v, 0.25), SV.breathT, 0.65);
    }
    function svReset() { SV.t = 0; SV.recede = null; SV.land = null; SV.breathT = -1; if (SV.g) SV.g.visible = false; if (SV.gw) SV.gw.visible = false; }

    /* ================================================================ R24: THE PUSH FELT ("When player gets pushed back, it should
       have sanity damage, screen shake, red vignette effect"). THE RED EDGE: red closing in from the screen's edges (kit.edge);
       k its strength, in play on wall time (edgeHit), in the door's film a function of its clock (c_yfilm.js: EDGE.film while
       it lays it). THE SHAKE: his look rolled and tipped by a dying tremor, laid on as deltas and
       taken off again (v11.1: his look stays his), in play only (a film shakes its own lens after its track: c_yfilm.js) */
    /* (the red edge is the engine's glow at the edges of his sight, kit.edge (the fifty-sixth seam, episode 4 chapter 4's gold),
       in a blood red, shown in a film too where asked (`cine`, v31.0): over the picture and every pass drawn into it. First
       built as a quad in the 3D picture, photographed: under Spirit Vision's negative and its vignette, and under the
       pressure's dark edge, it came out grey and then black) */
    const EDGE = { t: -1, peak: 0, film: false, k: 0 }, EDGE_RED = [160, 10, 6];
    function edgeK(k) { EDGE.k = k > 0.003 ? k : 0; if (!kit || !kit.edge) return;
      if (EDGE.k > 0) kit.edge({ color: EDGE_RED, k: EDGE.k, secs: 0.01, cine: true }); else kit.edge(null); }
    function edgeHit(peak) { EDGE.t = 0; EDGE.peak = peak; }
    /* its shape in time: up in 0.08 s, down over the next 0.92 */
    const edgeOf = (t, peak) => t < 0 ? 0 : t < 0.08 ? peak * t / 0.08 : t < 1.0 ? peak * Math.pow(1 - (t - 0.08) / 0.92, 1.6) : 0;
    function edgeTick(wdt, st) {
      if (st === 'cine') { if (!EDGE.film && (EDGE.t >= 0 || EDGE.k > 0)) { EDGE.t = -1; edgeK(0); } return; }   // (a film lays its own, or none)
      if (EDGE.t < 0) { if (EDGE.k > 0) edgeK(0); return; }
      if (st === 'play') EDGE.t += Math.min(0.1, wdt);
      edgeK(edgeOf(EDGE.t, EDGE.peak)); if (EDGE.t >= 1.0) EDGE.t = -1;
    }
    const SHK = { t: -1, amp: 0, secs: 0.7, r: 0, p: 0 };
    function shakeHit(amp, secs) { shakeOff(); SHK.t = 0; SHK.amp = amp; SHK.secs = secs; }
    /* the tremor at time t: a roll and a smaller tip, dying over `secs` (the door's film lays the same on its lens) */
    function shakeOf(t, amp, secs) { if (!(t >= 0) || t >= secs) return [0, 0]; const d = Math.pow(1 - t / secs, 1.5);
      return [amp * d * Math.sin(t * 38 + 0.4), 0.45 * amp * d * Math.sin(t * 29 + 1.9)]; }
    function shakeTick(wdt, st) {
      if (st === 'cine') { SHK.r = SHK.p = 0; SHK.t = -1; return; }   // (a film writes the lens whole: what was laid is gone with it)
      if (SHK.t < 0) return;
      if (st === 'play') SHK.t += Math.min(0.1, wdt);
      const [r, p] = shakeOf(SHK.t, SHK.amp, SHK.secs);
      camera.rotation.z += r - SHK.r; pitch.rotation.x += p - SHK.p; SHK.r = r; SHK.p = p;
      if (SHK.t >= SHK.secs) SHK.t = -1;
    }
    function shakeOff() { if (SHK.t >= 0) { camera.rotation.z -= SHK.r; pitch.rotation.x -= SHK.p; } SHK.r = SHK.p = 0; SHK.t = -1; }

    /* ================================================================ THE DECISION (the plan's 7): opened as the lobby's lift
       doors open, from inside the lift. Not timed; the world is held while the panel is open (v11.4); opened again from the
       lift's panel (d_play.js: the pile is live only while the question stands) */
    let rooted53 = false;
    function unroot() { if (rooted53 && kit && kit.root) kit.root(false); rooted53 = false; }
    function liftBegin() {
      phase = 'lift'; lookAt0(LOOK_OF.lift); warm('lift');
      WORLD.liftDoors('L', 1); WORLD.liftNum('G'); WORLD.liftDoors(5, 0);
      worldPhase('lift');
      if (kit && kit.root) { kit.root(true); rooted53 = true; }
      const run = play.run;
      after(0.8, () => { if (live(run)) openDecision(); });
    }
    function openDecision() {
      decOpen = true;
      if (kit && kit.vision && visOpen()) kit.vision(false);
      if (kit && kit.pulse) kit.pulse(null); strain.step = -1;
      if (getState() === 'play') startDecision();
    }

    /* ================================================================ THE PLAY'S DRAWN THINGS (each frame, whatever the state)
       the door swinging, the lift's doors sliding, the tube near 508 flickering */
    const lift53 = { F: 3, k: 1, want: 1, secs: 1.1 };
    /* (R10) the fifth floor's tubes as the lift's doors open there: each flickers in turn, near to far, then holds */
    const arrive53 = { on: false, t: 0, lit: true };
    const flick53 = { on: false, t: 0 };
    function doorTick(wdt, st) {
      if (st === 'cine') return;
      const w = Math.min(0.1, wdt || 0);
      if (door53.k !== door53.want) { door53.k += Math.sign(door53.want - door53.k) * Math.min(Math.abs(door53.want - door53.k), w / door53.secs); WORLD.doorOpen(door53.F, door53.no, smo(door53.k)); }
      if (lift53.k !== lift53.want) { lift53.k += Math.sign(lift53.want - lift53.k) * Math.min(Math.abs(lift53.want - lift53.k), w / lift53.secs); WORLD.liftDoors(lift53.F, smo(lift53.k)); }
      if (arrive53.on) {
        /* the doors part; the power sags (every tube out, the light at a quarter: HALLOUT); then the tubes stutter back one
           by one from the car down the corridor, the light flickering with them, and hold */
        arrive53.t += w; const F = WORLD.FLOORS[5]; let on = 0, n = 0;
        if (F && F.tubes) { n = F.tubes.length; const order = F.tubes.map((q, i) => [q.z, i]).sort((a, b) => b[0] - a[0]);
          order.forEach(([, i], r) => { const a = arrive53.t, u = a - 0.45 - 0.12 * r;
            const k = a < 0.15 ? 1 : u < 0 ? 0.07 : u < 0.7 ? (Math.sin(u * 53 + r * 1.7) > 0.25 ? 1 : 0.07) : 1;
            WORLD.tubeK(5, i, k); if (k > 0.5) on++; }); }
        const lit = n ? on * 2 >= n : true;
        if (lit !== arrive53.lit) { arrive53.lit = lit; if (kit && kit.daylight) kit.daylight(lit ? HALL : HALLOUT, 0); }
        if (arrive53.t > 1.2 + 0.12 * n) { arrive53.on = false; WORLD.tubesAll(5, 1); if (!arrive53.lit && kit && kit.daylight) kit.daylight(HALL, 0); arrive53.lit = true; }
      }
      if (flick53.on && phase === 'fifth' && !back.on) { flick53.t += w; const on = Math.sin(flick53.t * 23) > -0.2 || Math.sin(flick53.t * 3.1) > 0.6; WORLD.tubeK(5, 6, on ? 1 : 0.15); }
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
      strain.heat = Math.max(0, Math.min(1.2, strain.heat + (open ? (back.on ? BK.strainUp : STRAIN.up) : -STRAIN.down) * wdt));
      const step = !open ? -1 : strain.heat >= 1 ? 3 : strain.heat >= 0.75 ? 2 : strain.heat >= 0.45 ? 1 : 0;
      if (step !== strain.step && !back.on) {
        if (kit.pulse) kit.pulse(step < 0 ? null : { bpm: [100, 116, 134, 156][step], secs: 2, erratic: step === 3 ? 0.35 : 0 });
        strain.step = step;
      }
      if (open && strain.heat >= 1 && getState() === 'play') {
        const v = kit.stat ? kit.stat('sanity') : null, room = (Number.isFinite(v) ? v : 100) - STRAIN.floor;
        if (room > 0) kit.award('sanity', -Math.min(room, STRAIN.drain * wdt), { minigame: true });
      }
      if (kit.visionStrain) kit.visionStrain(strain.heat > 0.002 ? Math.min(1, strain.heat) : null, { warn: STRAIN.warn });
      /* (R22: the eye asks to be opened while the thing is coming at him in BACK AWAY and it is shut; to be closed when tired) */
      if (kit.visionUrge) { const want = open ? (strain.heat >= STRAIN.warn ? 'close' : false) : (back.on && back.app && !back.liftOpen ? 'open' : false);
        if (want !== strain.urge) { strain.urge = want; kit.visionUrge(want); } }
    }
    function strainReset() { strain.heat = 0; strain.step = -1; strain.urge = false; if (kit && kit.visionStrain) kit.visionStrain(null); }
    function onVision(on) {}

    /* ================================================================ THE PLAY'S SOUND (the plan's 11). Every sound is named
       once in a_sounds.js (U53_SOUNDS); a sound not made yet plays nothing (SND53). The beds eased by place and beat */
    function sfx53(name, vol, pan = 0, rate = 1) { if (SND53.has(name) && worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, rate, pan); }
    function panTo(x, z) { const dx = x - myX(), dz = z - myZ(), a = Math.atan2(dx, -dz) + yaw.rotation.y; return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75); }
    /* (a bed's short name is never a sound's name: the assembler reads quoted names) */
    const BED_NAMES = ['room', 'hall', 'lobby', 'lift', 'walk', 'back', 'roar', 'chnt', 'mroom'];
    const BED_SND = { room: 'u53broom', hall: 'u53bhall', lobby: 'u53blobby', lift: 'u53blift', walk: 'u53mwalk', back: 'u53mback', roar: 'u53roar', chnt: 'u53chant', mroom: 'u53mroom' };
    const BED_EASE = { room: 1.2, hall: 1.2, lobby: 1.2, lift: 0.8, walk: 2.0, back: 1.0, roar: 0.4, chnt: 0.8, mroom: 2.5 };
    const BED_ON = new Set(['play', 'decide', 'menu', 'inventory', 'ledger', 'unlock', 'picture']);
    const BEDS = { mix: {}, at: {} };
    for (const k of BED_NAMES) BEDS.mix[k] = 0;
    DATA.ambience.beds.forEach((b, i) => { for (const k in BED_SND) if (BED_SND[k] === b[0]) BEDS.at[k] = i; });
    function bedsTick(wdt, st) {
      if (!(wdt > 0)) return;
      const want = {}; for (const k of BED_NAMES) want[k] = 0;
      const B0 = DATA.ambience.beds;
      if (BED_ON.has(st) && phase) {
        /* (R26, Chad, 11 Dec 2026: "this entire chapter has no background music or theme music, it is rather flat. There should
           be more music, stings, effects, etc". Build 24 played music only in the corridors, at 0.1 to 0.24 of its level
           (about 40 dB under the voices: measured, unheard) and none in his room. Now his room has its own (M10, gone the
           moment the banging starts: its sting), the corridors' music is up where it is heard under the beds (about 27 dB
           under full scale, 10 dB under a voice), and BACK AWAY's pulse is up with it) */
        /* (R56, Chad, 12 Dec 2026: "There must always be some music at any point in this chapter": the knock took his room's
           music away and nothing came in under the banging until the corridor; now the walk up's dread comes in as the room's
           music goes. And the lift down and the lobby's question had only the lobby's bed once the lift film's note had died:
           his room's own music under the question, held for as long as he takes) */
        /* (R58, Chad, 12 Dec 2026: "The background music is all too soft". Measured as a phone plays it (two 150 Hz
           high-passes): his room's music had been at -26 dBFS, the corridors' at -28 to -30 and BACK AWAY's at -23, 13 to
           18 dB under the voices; now each is at about -20 to -21 with nobody speaking (his room's and the corridors' at 1,
           BACK AWAY's at 0.75 of files a little louder), and the duck under a line is the chapter's own 11 dB (DATA.mix).
           The chant through him at 1: a soft murmur 13 dB under BACK AWAY's music, where at 0.36 it was 19 dB under, unheard) */
        if (phase === 'room') { want.room = 0.5; want.mroom = play.found.has('k') ? 0 : 1; want.walk = play.found.has('k') ? 0.83 : 0; }
        else if (phase === 'knock') { if (rooted53) want.lift = 0.45; else want.hall = 0.45; want.walk = play.found.has('r') ? 1 : 0.83; }
        else if (phase === 'fifth') { want.hall = 0.4; want.walk = 1; }
        else if (phase === 'retreat') { want.hall = 0.2; want.back = back.on && !back.down ? 0.75 : 0.45; want.chnt = back.on && !back.down ? 1 : 0; want.roar = back.app ? 0.2 + 0.5 * c01(1 - appDist() / 10) : 0.05; }
        else if (phase === 'lift') { want.lobby = 0.4; want.mroom = 1; }
      }
      for (const n of BED_NAMES) { BEDS.mix[n] += (want[n] - BEDS.mix[n]) * (1 - Math.exp(-wdt / BED_EASE[n])); if (B0[BEDS.at[n]]) B0[BEDS.at[n]][1] = SND53.has(BED_SND[n]) ? BEDS.mix[n] : 0; }
    }
    function soundReset() { for (const k of BED_NAMES) BEDS.mix[k] = 0; for (const b of DATA.ambience.beds) { b[1] = 0; if (b.length > 3) b[3] = 1; } }
    /* the lines and sounds each phase can ask for, warmed as it begins (v10.2) */
    const LINE_WARM = { room: /^zv53r1$|^zv53k[1-3]$|^ds53k[1-3]$/, knock: /^(ds53k[1-3]|zv53k[1-3]|zv53u[1-4]|ds53u[1-4])$/, fifth: /^(ds53f[12]|zv53f[12])$/, retreat: /^(ds53b[1-4]|zv53e1|zv53g[1-4])$/, lift: /^zv53[A-D]$/ };
    function warm(p) {
      if (!warmSounds) return;
      const list = Object.keys(LINES).filter(n => LINE_WARM[p] && LINE_WARM[p].test(n) && VOICED.has(n));
      for (const s of U53_SOUNDS) list.push(s);
      if (list.length) warmSounds(list.filter(n => VOICED.has(n) || SND53.has(n)));
    }

    /* ---------------------------------------------------------------- the things he can press (each offered only in its
       phase, only while no line is handing off, and never once it is done: derived, so a replay needs nothing put back) */
    const hotspots = [
      { id: 'door304', pos: SPOT.door304, radius: 1.9, prompt: W.hotDoor, markY: 0, hits: markHit(() => SPOT.door304),
        enabled: () => phase === 'room' && !play.busy && play.found.has('k'), onInteract() { return openDoor304(); } },
      { id: 'lift3', pos: SPOT.lift3, radius: 2.0, prompt: W.hotLift, markY: 0, hits: markHit(() => SPOT.lift3), ground: 'the knock (304 open)',
        enabled: () => phase === 'knock' && !play.busy, onInteract() { return getInLift3(); } },
      { id: 'door508', pos: SPOT.door508, radius: 2.4, prompt: W.hotOpen508, markY: 0, hits: markHit(() => SPOT.door508), ground: 'the fifth floor (its lift open)',
        enabled: () => phase === 'fifth' && !play.busy && play.found.has('g'), onInteract() { return openDoor508(); } },
      { id: 'lift5', pos: SPOT.lift5, radius: 2.2, prompt: W.hotInLift, markY: 0, hits: markHit(() => SPOT.lift5), ground: 'the fifth floor (its lift open)',
        enabled: () => phase === 'retreat' && back.liftOpen && !play.busy, onInteract() { return getInLift5(); } }
    ];
    /* the later ground the walk test enters (v26.18): the knock, 304's door open */
    GROUNDS.push({ what: 'the knock (304 open)', enter() { setPhase('knock'); }, ready() { return phase === 'knock' && door53.k >= 1; } });
    /* (and the fifth floor as the ride leaves it, its lift's doors open: in the first frame they are shut, and the walk test's
       flood from the car could not reach 508's door, which build 8's sealed lobby car showed: until then the flood had come
       round through the dark outside) */
    GROUNDS.push({ what: 'the fifth floor (its lift open)', enter() { setPhase('fifth'); }, ready() { return phase === 'fifth'; } });

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    /* (R62, Chad, 13 Dec 2026: "When the player first enters the lift with desmond, the camera should automatically turn to
       face desmond inside the lift.") A TURN OF HIS EYES IN PLAY, eased on wall time (smoothstep over `dur`, from `t` under 0:
       a wait first): his look from where it is to Desmond's face, and Desmond's body from the doors to him (v14.5: one who
       talks to him turns his whole body to him); on the fifth floor both back to the doors as they open. Written absolute
       while it runs, the look his again the frame it ends */
    const turn53 = { on: false, t: 0, dur: 1, y0: 0, y1: 0, p0: 0, p1: 0, P: null, r0: 0, r1: 0 };
    function turnTo53(o) {
      Object.assign(turn53, { on: true, t: -(o.wait || 0), dur: o.dur || 1.2, y0: yaw.rotation.y, y1: o.yaw, p0: pitch.rotation.x, p1: o.pitch,
                              P: o.P || null, r0: o.P ? o.P.group.rotation.y : 0, r1: o.P ? o.ry : 0 });
    }
    function turnTick(wdt) {
      if (!turn53.on) return;
      turn53.t += wdt; const k = smo(c01(turn53.t / turn53.dur));
      yaw.rotation.y = turn53.y0 + angTo(turn53.y0, turn53.y1) * k; pitch.rotation.x = turn53.p0 + (turn53.p1 - turn53.p0) * k;
      if (turn53.P && turn53.P.group) turn53.P.group.rotation.y = turn53.r0 + angTo(turn53.r0, turn53.r1) * k;
      if (turn53.t >= turn53.dur) { turn53.on = false; turn53.P = null; }
    }
    function storyTick(wdt) { strainTick(wdt); backTick(wdt); walkTick(wdt); desTick(); svTick(wdt); turnTick(wdt); }
    /* AMBIENT ONE-SHOTS one at a time from a seeded stream on the chapter clock (v21.13): panned, quieter while anyone
       speaks, only in the phases they fit (the town through his window; a tube's buzz in the corridors); storyReset
       rewinds the stream */
    const AMB = { q: 531, next: 4, room: [['u53gecko', 0.4], ['u53moto', 0.28], ['u53dog', 0.22]], knock: [['u53tube', 0.28]], fifth: [['u53tube', 0.32]] };
    const ambRnd = () => ((AMB.q = (AMB.q * 9301 + 49297) % 233280) / 233280);
    function ambTick(st) {
      if (st !== 'play' || !phase || !AMB[phase] || dayClock.t < AMB.next) return;
      const L = AMB[phase], s = L[Math.floor(ambRnd() * L.length) % L.length];
      sfx53(s[0], s[1] * (lineBusy() ? 0.5 : 1), phase === 'room' ? 0.55 : (ambRnd() * 2 - 1) * 0.6);
      AMB.next = dayClock.t + 7 + ambRnd() * 8;
    }
    function fxTick(wdt, st) { flTick(wdt, st); doorTick(wdt, st); bedsTick(wdt, st); ambTick(st); edgeTick(wdt, st); shakeTick(wdt, st); if (st !== 'cine') WORLD.fanAt(wallClock.t); WORLD.mistAt(wallClock.t); }

    /* ---------------------------------------------------------------- a phase set from outside (a probe; the walk test's
       later grounds) and a phase applied from the save (a Continue, the selector, a replay: every phase is covered, and
       anything else is the first) */
    function setPhase(p) { applyPhase(PHASES.includes(p) ? p : 'room'); saveMark(); }
    function playClear() {
      if (!kit) return;
      if (kit.pulse) kit.pulse(null); if (kit.hush) kit.hush(0, { secs: 0 }); if (kit.lens) kit.lens(null, { secs: 0 });
      if (kit.press) kit.press(0, { secs: 0 });
      if (kit.visionUrge) kit.visionUrge(false);
      strainReset(); unroot(); backStop(); force53(false); svReset(); desOff(); shakeOff();
      walkers.length = 0; flick53.on = false; arrive53.on = false; arrive53.lit = true;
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
      WORLD.rest(); door53.k = 0; door53.want = 0; lift53.F = 3; lift53.k = 1; lift53.want = 1; lift53.secs = 1.1;
      worldPhase(R.p);
      if (R.p === 'room') roomBegin(R.found);
      else if (R.p === 'knock') knockBegin(R.found);
      else if (R.p === 'fifth') fifthBegin(R.found);
      else if (R.p === 'retreat') { book('retreat'); retreatBegin(); }
      else { book('lift'); liftBegin(); }
    }
    function storyReset() {
      /* (R40: a seated arm's lift taken off on a replay) */
      for (const k in cast) seatLiftOff(cast[k]);
      turn53.on = false; turn53.P = null;                       // (R62: no turn carried into a replay)
      play.run++; play.busy = false; play.found = new Set(); decOpen = false;
      soundReset();
      if (kit && kit.captions) kit.captions(null);
      playClear();
      door53.k = 0; door53.want = 0; lift53.F = 3; lift53.k = 1; lift53.want = 1; lift53.secs = 1.1;
      Object.assign(back, { on: false, live: false, q: 53, app: null, stepped: false, liftOpen: false, landed: 0, blown: 0, misses: 0, hint: 0, t: 0, btn: 0,
                            firstSaid: false, worn: false, down: false, loseWait: false });
      AMB.q = 531; AMB.next = 4;
      lookAt0('ROOM');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, held: FL.held.size,
                                    back: { on: back.on, app: back.app ? { i: back.app.i, d: +appDist().toFixed(2), shown: back.app.t < appShow() } : null, landed: back.landed, blown: back.blown, stepped: back.stepped, liftOpen: back.liftOpen } }; }
