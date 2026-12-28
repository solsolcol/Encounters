    /* ================================================================ THE PLAY (masters/v32.0/parts/c_play.js: the plan's 8, 9
       and 10)
       THE PHASES (each a save): in -> fence -> back -> turn.
         in     THE WALK IN, "CLEAR THE PATH" (the plan's 9.1): from the village's last lamp. "Everybody wearing your amulet?";
                the nine fall in behind him two by two; his chant begins at the second lamp; three heavy places, each cleared
                with BLOW (the chapter's button, only with his LP Phiboon on); the plane, the bus stop, the taxi; THE TREE the
                first time (no BLOW; the look up and Spirit Vision each answered once); the bend; at the hill's foot THE
                FENCE's film (`fence`), `fence` booked before it
         fence  AFTER THE FENCE: he at the stair's foot turned back; "Lead everyone back to Changi Village."; the nine loose
                behind him; at lamp B the walk back's game, `back` booked as he reaches it
         back   KEEP THEM WALKING (the plan's 9.2, his pick): its instructions and START; the run held as it begins
                (kit.losePoint: every save in it is its start); lapses, presses, the count, his own look; four notices and
                he begins again at lamp B; past lamp A the eight file past him, Ryan has stopped, THE TURN's film (`turn`),
                `turn` booked before it
         turn   the decision (the plan's 10), opened as the film ends; opened again from Ryan himself
       A Continue lands at the START of its phase. The phase string is the save's only receipt (v7.3).
       THIS IS THE TRACKER'S M1 SKELETON: every phase is reachable and each game is played in its plain form (the line
       behind him, the heavy places and BLOW, the lapses and their presses, the count, the loss). What M6 adds is said
       where it goes: the dust in the torch's beam, the lamps burning low, the gold breath, the rings over the people,
       the darkening at the top of the picture, the taxi and the plane, every sound */
    const W = DATA.words;
    const PHASES = ['in', 'fence', 'back', 'tree', 'turn'];
    /* (the way back's game keeps its place in the mark: the stretch reached, and how many of the nine had stopped by
       then: c_zgame.js rgCheckpoint) */
    const RECEIPTS = { in: [], fence: [], back: ['st1', 'st2', 'st3', 'st4', 'bk1', 'bk2', 'bk3'], tree: ['bk1', 'bk2', 'bk3'], turn: ['bk1', 'bk2', 'bk3'] };
    const play = { run: 0, busy: false, found: new Set() };
    let phase = null, booted = false, decOpen = false, lookName = 'ROAD';
    const live = (run) => alive && run === play.run;
    const myX = () => yaw.position.x, myZ = () => yaw.position.z;
    const distTo = (x, z) => Math.hypot(myX() - x, myZ() - z);

    function mark() { return (RECEIPTS[phase] || []).filter(c => play.found.has(c)).join(','); }
    function readMark(p0) {
      const [p1, tag = ''] = String(p0 || '').split(':');
      const p = PHASES.includes(p1) ? p1 : 'in', f = new Set(tag.split(',').filter(Boolean));   // (a chapter-start save, no phase, begins the walk in)
      return { p, found: RECEIPTS[p].filter(c => f.has(c)) };
    }
    function saveMark() { if (kit) kit.setPhase(phase + ':' + mark()); }
    /* A PHASE BOOKED: the phase string says it from now, with nothing done in it yet; the order that was up is done, and the
       new phase's order waits for whatever hands off to it (v21.21) */
    function book(p) {
      phase = p; play.found = new Set();
      if (kit) { kit.setPhase(p + ':'); kit.objective(null); kit.waypoint(null); if (kit.visionUrge) kit.visionUrge(false); }
    }

    /* ---------------------------------------------------------------- the light by where he is on the road (the chapter's own
       presets: the village's edge, the road, under the tree, the hill's foot), eased as he walks from one into the next */
    function lookAt0(name, secs = 0) { lookName = name; worldLook(name); if (kit && kit.daylight) kit.daylight(PRESETS[name] || ROAD, secs); }
    const placeLook = (s) => (phase === 'tree' ? 'TREE' : s < 36 ? 'VILLAGE' : (s > RS.limb[0] - 8 && s < RS.limb[1] + 6) ? 'TREE' : s > RS.bend + 12 ? 'HILL' : 'ROAD');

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
    const SPEAKER = { ry: () => cast.ryan, js: () => cast.jason, ly: () => cast.lily, ds: () => cast.desmond, bn: () => cast.benny, rs: () => cast.rose, ml: () => cast.meiling };
    function speakerStarts(name) {
      faceSay54(name); const L = LINES[name], f = L && SPEAKER[L[0]]; if (!f) return;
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
    function say(name) { if (!LINES[name]) console.warn('e5c4: no line ' + name + ' in the script'); queueLine(name); }
    function sayFrom(P, name) { if (!LINES[name]) console.warn('e5c4: no line ' + name + ' in the script'); queueLine(name, null, 1, P && P.group ? panTo(P.group.position.x, P.group.position.z) : 0); }
    /* what follows the lines now queued, once every one of them is done (v21.21); dropped if the phase has been left */
    function andThen(fn) { const run = play.run; queueFn(() => { if (live(run)) fn(); }); }

    /* ---------------------------------------------------------------- a film from play, and what it hands to. A film
       the engine will not play (not in play, or no such film) costs the film, never the story: its hand-off runs */
    function film(key, next, o = {}) {
      const run = play.run, go = () => { if (live(run)) next(); };
      if (!kit || !kit.film || !kit.film(key, Object.assign({ onDone: go, layFirst: true }, o))) go();
    }

    /* ================================================================ WHERE HE IS ON THE ROAD, AND WHAT HE PRESSES */
    const _hv = new THREE.Vector3();
    /* a mark pressed as the thing itself (a tap or a click within a share of the screen of where it is drawn) */
    const markHit = (posF, frac = 0.09) => function (x, y) {
      const p = posF(), r = Math.min(innerWidth, innerHeight) * frac;
      camera.updateMatrixWorld();
      _hv.set(p.x, p.y, p.z).project(camera);
      return _hv.z < 1 && Math.hypot(x - (_hv.x * 0.5 + 0.5) * innerWidth, y - (-_hv.y * 0.5 + 0.5) * innerHeight) < r;
    };
    /* does he face a point (level): the angle between where he looks and where it is, within `cone` radians */
    function faces(x, z, cone) {
      const fx = -Math.sin(yaw.rotation.y), fz = -Math.cos(yaw.rotation.y), dx = x - myX(), dz = z - myZ(), L = Math.hypot(dx, dz) || 1;
      return Math.acos(Math.max(-1, Math.min(1, (fx * dx + fz * dz) / L))) <= cone;
    }
    /* HIS PLACE ON THE ROAD, read every frame of play: his s and d, the furthest he has led the line the way it is going
       (`dir` 1 toward the hospital, -1 back toward the village) */
    const lead = { s: RS.spawn, d: 0, far: RS.spawn, dir: 1 };
    function leadTick() {
      const q = roadNear(myX(), myZ(), lead.s); lead.s = q.s; lead.d = q.d;
      lead.far = lead.dir > 0 ? Math.max(lead.far, q.s) : Math.min(lead.far, q.s);
    }
    function leadSet(s, dir) { lead.s = lead.far = s; lead.d = 0; lead.dir = dir; }

    /* ================================================================ R17 (CLAUDE.md, "A HAND IS SHOWN ONLY WHERE IT CAN BE
       SHOWN RIGHT"): NO HAND OF HIS IS DRAWN. What he carries floats in the hands' own scene (the lens's frame), found once
       through the engine's right arm, as episode 5's chapters float theirs (flRoot, flShow, flPutAway); his arms are kept out
       of the hands' root while the chapter plays (flNoArms) and given back as it is left */
    const FL = { root: null, hid: new Set(), rootVis: null, held: new Map() };
    /* (what he carries in a film's hands' scene and where it floats: the endings' bowl and dipper are M7's) */
    const FLOAT54 = {};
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
    function carry(g, name) { if (!g) return; if (name) FL.held.set(g, { at: FLOAT54[name], k: 0 }); else flPutAway(g); }
    function flTick(wdt, st) {
      flNoArms(st);
      for (const [g, H] of FL.held) { H.k = Math.min(1, H.k + (wdt || 0) / 0.5); if (st === 'cine') g.visible = false; else flShow(g, H.at, H.k); }
    }
    function flRestore(leaving) {
      for (const g of [...FL.held.keys()]) flPutAway(g);
      if (leaving) { for (const c of FL.hid) c.visible = true; FL.hid.clear(); }
    }

    /* ================================================================ THE NINE BEHIND HIM (the plan's 9.1: "Nine people walk
       behind him two by two at his pace, each at their own take's walking speed, each solid (he cannot walk through them,
       they cannot walk through him), stopping when he stops, never overtaking"). Each has a PLACE IN THE LINE (c_cast.js
       lineSpot) that follows the furthest he has led; each walks the footway's own line toward its place at the pace its
       own walk covers the ground (the people's machinery's `pace`, read from the planted foot: never a speed made up),
       picking up and easing down, its take played at the speed it is really moving so its feet keep to the ground; each a
       solid column that follows it and is never shut over him (a solid moved onto him would hold him in it), and a step
       that would bring one onto him waits. On wall time (v7.1). A film never asks this: it is moved only in play */
    const FOL = [];
    const FOL_GAP = 2.3, FOL_HALF = 0.2, FOL_REACH = FOL_HALF + 0.14 + 0.06, FOL_ACC = 2.0, FOL_DEC = 1.8;
    /* (R69, 16 Dec 2026, his picture of the line far behind him on the footpath: "When walking ahead normally, everyone else
       walks too slow and gets left behind. Match the walking speed properly and ease the speed where ever needed. So people
       dont suddenly just dart around." He walks at 2.55 m/s (the engine's walk); each of them walked no faster than its own
       take's pace, 0.7 to 1.6. Now each keeps up with HIM: its top speed is how fast he has been leading the line (FOLV.v,
       eased over 0.4 s, so a stop or a start of his is never a jolt in theirs), a little more to close a gap it has fallen
       into, never past FOL_TOP; picked up at FOL_ACC and eased into its place at FOL_DEC as before, so nobody overshoots or
       darts; its walk played as fast as it really moves, up to FOL_TS times, so its feet still keep to the ground) */
    const FOL_TOP = 2.9, FOL_TS = 2.4, FOLV = { far: null, v: 0 };
    /* (R77/R81, 16 Dec 2026: "Yes give the animation"; "Yes group ease into light jog". He walks at 2.55 m/s, a jog's speed: Meshy's
       Quick_Walk, bought for it, was measured slower than their walk (shorter steps), and no walk of the library covers his pace at
       its own beat. So each one keeps up as a person does: walking while slow, easing into a LIGHT JOG as the line speeds up, its
       own walk and its own run (the run that came with its rig: masters/v32.0/people/keys.json) blended by speed, their steps kept
       in time: one phase, in cycles, driven by the ground covered over the blend's stride, each take at that phase from its own left
       heel's strike. Each body's numbers read from its own keys (tools/probes/spotgait.mjs on assets/p54<name>.glb, 16 Dec 2026):
       the ground a second (pace), a cycle's length, the left heel's strike, the take's length. Pure walk to GAIT.v0, pure run from
       GAIT.v1, eased between (at his 2.55 m/s, a little under half the run: a cadence of two and a half steps a second)) */
    const GAIT = { v0: 1.4, v1: 4.0, up: 0.3, down: 0.4 };
    const GW2 = (pace) => ({ pace, cyc: 1.0333, str: 0.2, dur: 1.0333 }), GR2 = (pace) => ({ pace, cyc: 0.6333, str: 0.1333, dur: 0.6333 });
    /* (v35.0: GW and GR are the seven bodies whose walk and run held their first frame twice (c_cast.js LOOPS54): the paces below were read with that frame in them, a cycle of 32 and 20 frames.
       It is 31 and 19 now, over the same ground, so a second of it covers that much more) */
    const GW = (pace) => GW2(pace * 32 / 31), GR = (pace) => GR2(pace * 20 / 19);
    const GAIT54 = { ryan: { w: GW(1.1974), r: GR(4.3428) }, jason: { w: GW(1.1197), r: GR(4.1573) }, benny: { w: GW(1.0597), r: GR(4.065) },
                     rose: { w: GW(0.9864), r: GR(3.784) }, meiling: { w: GW(1.0343), r: GR(3.9892) }, lily: { w: GW(0.9494), r: GR(3.3499) },
                     desmond: { w: GW(1.1883), r: GR(4.4678) }, ravi: { w: GW2(1.2413), r: GR2(4.4945) }, mala: { w: GW2(1.131), r: GR2(3.5673) } };
    const gaitOf = (n, P) => { const G = GAIT54[n]; return G && P && P.acts && P.acts.Running && P.acts.Walking ? G : null; };
    /* one frame of a person's gait at speed v (m/s) and the blend's weight over its rest (fam, eased in and out on wall time):
       its walk and run posed at one phase, its rest under them while it starts or stops (the people's machinery's pose) */
    function gaitPose(P, G, st, v, wdt) {
      const b = v <= GAIT.v0 ? 0 : v >= GAIT.v1 ? 1 : (() => { const x = (v - GAIT.v0) / (GAIT.v1 - GAIT.v0); return x * x * (3 - 2 * x); })();
      const stride = (1 - b) * G.w.pace * G.w.cyc + b * G.r.pace * G.r.cyc;
      st.ph = ((st.ph || 0) + Math.max(0, v) * wdt / Math.max(0.2, stride)) % 1;
      const tw = (G.w.str + st.ph * G.w.cyc) % G.w.dur, tr = (G.r.str + st.ph * G.r.cyc) % G.r.dur;
      const rk = (P.takes54 && P.takes54.rest) || 'Idle_3', R = P.acts[rk], rt = R ? R.time % R.getClip().duration : 0;   // (its own time, run on by the people's frame)
      const fam = Math.max(0, Math.min(1, st.fam));
      if (R && fam < 0.999) pose(P, 'Walking', tw, true, 'Running', b * fam, tr, rk, 1 - fam, rt);
      else pose(P, 'Walking', tw, true, 'Running', b, tr);
      st.b = b;
    }
    const folSolid = NINE.map(() => solidBox(FOL_HALF * 2, 2.2, FOL_HALF * 2, 0, -5, 0));
    const walkerOf = (P) => FOL.find(F => F.P === P && F.walking) || null;
    function folPace(F) { const tk = F.P.takes54.walk, pc = F.P.pace && F.P.pace[tk]; return pc > 0.3 ? Math.max(0.7, Math.min(1.6, pc)) : 1.15; }
    /* the line as a phase begins: who is where (c_cast.js has just stood them there), and which way it walks */
    function folSet(order, s, dir, skip) {
      folOff(); FOL.length = 0; FOLV.far = null; FOLV.v = 0;
      order.forEach((n, i) => { if (skip && skip.includes(n)) return; const q = lineSpot(i, order.length, s, dir);
        FOL.push({ P: cast[n], name: n, i, s: q.s, d: q.d, v: 0, still: 9, held: false, face: null, stopAt: null, walking: false, sol: folSolid[NINE.indexOf(n)], on: false, sx: 0, sz: 0 }); });
    }
    function folOff() { for (const F of FOL) if (F.on) { F.sol.position.y = -5; if (typeof reblock === 'function') reblock(F.sol, true); F.on = false; } }
    function folSolidTick(F) {
      const P = F.P, x = P.group.position.x, z = P.group.position.z, r = FOL_HALF + 0.14 + 0.02;
      if (P.hidden || (Math.abs(myX() - x) < r && Math.abs(myZ() - z) < r)) { if (F.on) { F.sol.position.y = -5; if (typeof reblock === 'function') reblock(F.sol, true); F.on = false; } return; }
      if (F.on && Math.abs(F.sx - x) < 0.004 && Math.abs(F.sz - z) < 0.004) return;
      F.sol.position.set(x, 1.1, z);
      if (typeof reblock === 'function') reblock(F.sol, false);
      F.on = true; F.sx = x; F.sz = z;
    }
    function folTick(wdt) {
      if (!FOL.length) return;
      const dt = Math.min(0.1, wdt), dir = lead.dir, px = myX(), pz = myZ();
      /* how fast he is leading the line: the furthest he has led, per second of wall time (a jump of the line, a new phase
         or a Continue, is no speed) */
      const dFar = FOLV.far == null ? 0 : (lead.far - FOLV.far) * dir; FOLV.far = lead.far;
      const leadNow = wdt > 0 && dFar > 0 && dFar < 3 ? Math.min(FOL_TOP, dFar / wdt) : 0;
      FOLV.v += (leadNow - FOLV.v) * (1 - Math.exp(-Math.max(0, wdt) / 0.4));
      for (const F of FOL) {
        const P = F.P; if (!P || !P.ready || P.hidden) continue;
        const row = Math.floor(F.i / 2), slot0 = lead.far - dir * (FOL_GAP + row * ROW);
        /* (one who stops at a place goes no further than it: Ryan, under the limb, on the way back) */
        const slot = F.stopAt == null ? slot0 : dir > 0 ? Math.min(slot0, F.stopAt) : Math.max(slot0, F.stopAt);
        const togo = F.held ? 0 : (slot - F.s) * dir, pace = folPace(F);
        const top = Math.min(FOL_TOP, pace * FOL_TS, Math.max(pace, FOLV.v + Math.min(0.9, 0.35 * Math.max(0, togo - 0.8))));
        let v = Math.min(top, Math.sqrt(2 * FOL_DEC * Math.max(0, togo - 0.05)), F.v + FOL_ACC * dt);
        /* (never slowing harder than FOL_DEC, unless its place asks it: build 101's pace probe saw the line drop from 2.55 to
           1.15 m/s in half a second as he stopped, its top following his eased speed down; walking behind him at his speed
           each trails its place by just the room it needs to stop at FOL_DEC, so it now eases to a stop in it) */
        v = Math.max(v, Math.min(F.v - FOL_DEC * dt, Math.sqrt(2 * FOL_DEC * Math.max(0, togo - 0.05))));
        if (togo <= 0.05) v = 0;
        const ns = F.s + dir * v * dt, [nx, nz] = roadPos(ns, F.d);
        /* (a step TOWARD him that would bring this one's solid onto him waits; one away from him never does) */
        if (v > 0 && Math.abs(px - nx) < FOL_REACH + 0.2 && Math.abs(pz - nz) < FOL_REACH + 0.2
            && Math.hypot(px - nx, pz - nz) < Math.hypot(px - P.group.position.x, pz - P.group.position.z)) v = 0;
        F.v = v;
        if (v > 0.02) { F.s = ns; F.still = 0; } else F.still += wdt;
        const [x, z] = roadPos(F.s, F.d), want = F.face != null ? F.face : (dir > 0 ? faceIn(F.s) : faceOut(F.s));
        put(P, x, z, P.group.rotation.y + angTo(P.group.rotation.y, want) * Math.min(1, wdt * 5), 0);
        const tk = P.takes54.walk, act = P.acts && P.acts[tk], G = gaitOf(F.name, P);
        if (G) {
          /* (R81) its walk easing into a light jog with the line's speed; begun from where its weights stand, let go to its rest */
          if (v > 0.08 && !F.walking) { F.walking = true; F.g = { ph: 0, fam: Math.max(0, Math.min(1, (P.w.Walking || 0) + (P.w.Running || 0))) }; }
          if (F.walking) {
            const g = F.g; g.fam += (v > 0.08 ? wdt / GAIT.up : -wdt / GAIT.down);
            if (g.fam <= 0 && v <= 0.08) { F.walking = false; rest(P, 0); }
            else gaitPose(P, G, g, v, wdt);
          }
        }
        else if (v > 0.08) { if (!F.walking) { take(P, tk, 0.3); F.walking = true; } if (act) act.timeScale = Math.max(0.34, Math.min(FOL_TS, v / pace)); }
        else if (F.walking && F.still > 0.25) { if (act) act.timeScale = 1; rest(P, 0.4); F.walking = false; }
        folSolidTick(F);
      }
    }
    function folReset() { folOff(); for (const F of FOL) { const a = F.P && F.P.acts && F.P.acts[F.P.takes54.walk]; if (a) a.timeScale = 1; } FOL.length = 0; FOLV.far = null; FOLV.v = 0; }
    const folOf = (name) => FOL.find(F => F.name === name) || null;

    /* ================================================================ HIS LP PHIBOON AMULET (the plan's 8: "If the player's own
       is not on, the objective asks him to wear it; BLOW can only come with it on", as he asked for the last chapter: R34
       there). The engine's item `amulet`, the bag carrying it since episode 1. A player who has none (a chapter opened from
       the selector) is given his, in the bag. Read off the bag every frame (v11.6) */
    const AMULET = 'amulet';
    const amuletOn = () => !!(kit && kit.equipped && kit.equipped(AMULET));
    function amuletReady() { if (kit && kit.has && kit.give && !amuletOn() && !kit.has(AMULET)) kit.give(AMULET); }

    /* ================================================================ THE HEAVY PLACES, SEEN (R98, 16 Dec 2026, Chad: "how is
       the first minigame played? I dont understand at all? Is it broken? Whats the point of the first game? I didn't even have
       to do anything for it. Either make it meaningful or remove it."). The walk in's first game, CLEAR THE PATH, was played
       by ear: his chant rising near three heavy places nothing drew, BLOW within 7 m; its chant was never made (R99) and
       nothing in it could fail. It did not serve, so it is WATCHED now (v24.12): each heavy place is a dark smoke low over the
       road; his chant rises as the line comes near it; he blows BY HIMSELF, his gold breath going out from him into it, and
       it breaks up. No window, no button. Every part on the wall's clock of play (IN.ft), drawn only in the walk in */
    const HVX = { made: false, pats: [], motes: [], flash: null, bt: -9, at: null };
    function hvSprite(map, color, add) { const m = new THREE.SpriteMaterial({ map, color, transparent: true, depthWrite: false, opacity: 0, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, fog: !add });
      mats.push(m); const sp = new THREE.Sprite(m); sp.visible = false; sp.renderOrder = add ? 9 : 7; world.add(sp); return sp; }
    function hvMake() { if (HVX.made || !IN.hv.length) return; HVX.made = true; let q = 911;
      const r = () => ((q = (q * 9301 + 49297) % 233280) / 233280);
      for (const H of IN.hv) { const P = { H, sp: [] };
        for (let j = 0; j < 9; j++) P.sp.push({ s: hvSprite(rgTex, 0x150709, false), a: r() * 6.283, rad: 0.25 + r() * 0.9, y: 0.25 + r() * 1.25, size: 1.1 + r() * 1.0, w: (r() < 0.5 ? -1 : 1) * (0.25 + r() * 0.35), ph: r() * 6.283 });
        /* (build 113, the walk in's first pictures: near-black smoke over a dark footway at night was a dull stain on the path, not
           smoke. The tree's own smoke reads because a deep red burns inside it and lights the ground under it: so does this, a
           low red glow in the smoke and its red on the path, the dark wisps seen against it) */
        P.glow = hvSprite(haloTex54, 0xa8261a, true);
        /* (drawn before the dark wisps, never over them: laid over them its light washed them out, and the smoke was a red blob) */
        P.glow.renderOrder = 6;
        { const m = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xb02a18, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
          m.toneMapped = false; mats.push(m); const q = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); owned.push(q.geometry);
          q.rotation.x = -Math.PI / 2; q.renderOrder = 3; q.visible = false; world.add(q); P.stain = q; }
        HVX.pats.push(P); }
      for (let j = 0; j < 14; j++) HVX.motes.push({ s: hvSprite(haloTex54, 0xffc46a, true), d: j * 0.022, sp: (r() - 0.5) * 0.5, ph: r() * 6.283 });
      HVX.flash = hvSprite(haloTex54, 0xffcf7a, true); }
    function hvHide() { for (const P of HVX.pats) { for (const q of P.sp) q.s.visible = false; if (P.glow) P.glow.visible = false; if (P.stain) P.stain.visible = false; } for (const m of HVX.motes) m.s.visible = false; if (HVX.flash) HVX.flash.visible = false; }
    const _hvA = new THREE.Vector3(), _hvB = new THREE.Vector3();
    function hvTick(wdt, st) {
      if (phase !== 'in' || !IN.on) { if (HVX.made) hvHide(); return; }
      hvMake(); if (st === 'play') IN.ft += wdt; const t = IN.ft;
      for (const P of HVX.pats) { const H = P.H, nd = distTo(H.x, H.z), bu = H.bt != null ? c01((t - H.bt - 0.38) / 1.0) : 0;
        if (H.st !== 2 || bu < 1) H.vk = (H.vk || 0) + (((H.st < 2 ? c01((24 - nd) / 9) : 1)) - (H.vk || 0)) * (1 - Math.exp(-wdt / 0.8));
        const k = (H.vk || 0) * (1 - bu * bu);
        for (const q of P.sp) { const sp = q.s; if (k < 0.01) { sp.visible = false; continue; }
          /* (each wisp kept high enough that its soft edge, not its middle, meets the path: a sprite cut by the ground is a hard line) */
          const a = q.a + q.w * t, rr = q.rad * (1 + 1.4 * bu), y = Math.max(q.y, 0.42 * q.size * (1 + 0.6 * bu)) + 0.12 * Math.sin(t * 0.7 + q.ph) + 0.6 * bu * q.y;
          sp.position.set(H.x + Math.cos(a) * rr, y, H.z + Math.sin(a) * rr); sp.scale.setScalar(q.size * (1 + 0.6 * bu)); sp.material.rotation = q.ph + 0.3 * t * q.w;
          sp.material.opacity = 0.62 * k * (0.8 + 0.2 * Math.sin(t * 1.3 + q.ph)); sp.visible = true; }
        /* its red: a low glow in the smoke, breathing, and its light on the path under it; flared a moment as his breath lands, then gone with it */
        const fl = H.bt != null ? Math.max(0, 1 - Math.abs(t - H.bt - 0.55) / 0.35) : 0, gk = k * (0.75 + 0.25 * Math.sin(t * 2.1 + H.i)) + 0.6 * fl * (1 - bu);
        if (P.glow) { const G = P.glow; if (gk < 0.01) G.visible = false; else { G.position.set(H.x, 1.2 + 0.1 * Math.sin(t * 0.9 + H.i), H.z); G.scale.setScalar(2.6 * (1 + 0.3 * bu)); G.material.opacity = Math.min(0.7, 0.38 * gk); G.visible = true; } }
        if (P.stain) { const Q = P.stain; if (gk < 0.01) Q.visible = false; else { Q.position.set(H.x, 0.03, H.z); Q.scale.set(3.2 * (1 + 0.4 * bu), 3.2 * (1 + 0.4 * bu), 1); Q.material.opacity = Math.min(0.55, 0.32 * gk); Q.visible = true; } } }
      /* his breath: gold going out from his mouth into it; a gold flash where it lands */
      const H = HVX.at, u0 = t - HVX.bt;
      if (H && u0 >= 0 && u0 < 1.2) { camera.getWorldPosition(_hvA); camera.getWorldDirection(_hvB);
        const ox = _hvA.x + _hvB.x * 0.45, oy = _hvA.y - 0.2, oz = _hvA.z + _hvB.z * 0.45, tx = H.x, ty = 0.9, tz = H.z;
        for (const m of HVX.motes) { const u = c01((u0 - m.d) / 0.42); if (u <= 0 || u >= 1 || u0 - m.d > 0.5) { m.s.visible = false; continue; }
          const e = 1 - (1 - u) * (1 - u), sw = Math.sin(u * Math.PI) * 0.35;
          m.s.position.set(ox + (tx - ox) * e + Math.cos(m.ph + u * 5) * sw * m.sp, oy + (ty - oy) * e + Math.sin(m.ph + u * 5) * sw * 0.4, oz + (tz - oz) * e + Math.sin(m.ph + u * 5) * sw * m.sp);
          m.s.scale.setScalar(0.22 + 0.3 * u); m.s.material.opacity = 0.75 * Math.sin(Math.PI * Math.min(1, u * 1.15)); m.s.visible = true; }
        const f = c01((u0 - 0.38) / 0.55); if (f > 0 && f < 1) { HVX.flash.position.set(tx, ty, tz); HVX.flash.scale.setScalar(1.2 + 2.2 * f); HVX.flash.material.opacity = 0.85 * (1 - f) * (1 - f); HVX.flash.visible = true; } else HVX.flash.visible = false; }
      else { for (const m of HVX.motes) m.s.visible = false; if (HVX.flash) HVX.flash.visible = false; }
    }
    /* HIS BREATH, BY HIMSELF: once the line is near a heavy place and his eyes are on it (or it is right beside him) */
    function inBreath(H) {
      H.st = 2; H.bt = IN.ft; HVX.at = H; HVX.bt = IN.ft; IN.cleared++;
      sfx54('u54blow', 0.8, 0); const run = play.run;
      after(0.4, () => { if (live(run)) sfx54('u54clear', 0.7, panTo(H.x, H.z)); });
      if (IN.cleared === 1) say('zv54i6'); else if (IN.cleared === 2) say('zv54i7');
    }

    /* ================================================================ PLAY 1 · THE WALK IN (the plan's 9.1; no fail; its game
       WATCHED since R98: the heavy places, seen, above). What it shows is the case's own sentence: the chanting is not random;
       it comes where the dark is heavy, and the urge to blow comes only where something needs clearing.
       THE SIGNAL: his chant (a loop, the play's mixer sets its level from `IN.chantK`: how near a heavy place is, from 14 m;
       under the tree, its highest). THE HEAVY PLACES: three, their spots from a seeded stream inside fixed stretches (the
       same on a replay after reset). Within 7 m of one, with his eyes on it (or within 3.5 m whatever he looks at), he blows
       by himself and it breaks up; the group feels the first one coming (Auntie Rose). Nothing fails.
       THE TREE: the chant at its highest and BLOW never offered; his look risen into the branches and Spirit Vision opened
       there are each answered once, so the rule of the way back is taught on the way in, before it can cost anything (v8.7) */
    const HV = { hear: 14, auto: 7, near: 3.5, cone: 0.9, cold: 9 };
    const IN = { on: false, done: new Set(), hv: [], q: 54, chantK: 0, taught: false, worn: false, asked: false, coldSaid: false,
                 cleared: 0, ft: 0, upT: 0, upSaid: false, svSaid: false, ct: 0, cq: 77, talk: false, talkEnd: -1, chHeard: new Set(), spOn: false, spNext: 1e9, lastWhy: -99 };
    const inRnd = () => ((IN.q = (IN.q * 9301 + 49297) % 233280) / 233280);
    /* (the chant's own spells, his R110: a stream of their own, so the heavy places' draws stand where they stood; and the
       talk in which the group speaks of his chanting, which it is heard under: his line that it began, Ryan's question,
       his answer, Desmond's "That one is normal". His own later thoughts are not on it: said as a heavy place breaks up,
       they are said as the chant dies away with it) */
    const CH54 = ['zv54i3', 'ry54i1', 'zv54i4', 'ds54i2'];
    const inChRnd = () => ((IN.cq = (IN.cq * 9301 + 49297) % 233280) / 233280);
    const SPOT = { stair: (() => { const [x, z] = roadPos(RS.stair - 3, 0); return { x, y: 1.4, z }; })(),
                   village: (() => { const [x, z] = roadPos(RS.spawn - 6, 0); return { x, y: 1.4, z }; })() };
    function inObjective() {
      if (!kit || phase !== 'in' || play.busy || !IN.asked) return;
      if (!IN.worn) { kit.objective(W.objWear); kit.waypoint(null); if (kit.urge) kit.urge(AMULET); return; }
      if (kit.urge) kit.urge(null);
      kit.objective(W.objLead); kit.waypoint(SPOT.stair);
    }
    function inBegin() {
      phase = 'in'; lookAt0('VILLAGE'); warm('in');
      worldPhase('in'); folSet(LINE.in, STATION.in.line.s, STATION.in.line.dir); leadSet(STATION.in.at.s, 1);
      Object.assign(IN, { on: true, done: new Set(), q: 54, chantK: 0, taught: false, asked: false, coldSaid: false, cleared: 0, ft: 0, upT: 0, upSaid: false, svSaid: false,
                          ct: 0, cq: 77, talk: false, talkEnd: -1, chHeard: new Set(), spOn: false, spNext: 1e9, lastWhy: -99 });
      HVX.at = null; HVX.bt = -9;
      IN.hv = RS.heavy.map(([a, b], i) => { const s = a + (b - a) * inRnd(), d = i === 1 ? 3.6 + 2.4 * inRnd() : -1.2 + 2.2 * inRnd(), [x, z] = roadPos(s, d); return { i, s, d, x, z, st: 0, bt: null, vk: 0 }; });
      if (HVX.made) HVX.pats.forEach((P, i) => { P.H = IN.hv[i]; });
      amuletReady(); IN.worn = amuletOn();
      const run = play.run;
      after(0.8, () => { if (!live(run)) return;
        say('zv54i1'); sayFrom(cast.rose, 'rs54i1'); sayFrom(cast.desmond, 'ds54i1'); sayFrom(cast.benny, 'bn54i1');
        andThen(() => { IN.asked = true; inObjective(); }); });
    }
    /* what happens where, as he leads the line past it (each once: `IN.done`) */
    const IN_BEATS = [
      [RS.spawn + 11, 'led', () => say('zv54i2')],
      /* (the whisper rises a breath before he says it, so the chant he speaks of is heard first: R99; held while he and the
         group speak of it, his R110, and faded in over two seconds before his line, R111) */
      [RS.chant, 'chantOn', () => { IN.talk = true; queueGap(2.0); say('zv54i3'); sayFrom(cast.ryan, 'ry54i1'); say('zv54i4'); sayFrom(cast.desmond, 'ds54i2'); }],
      [RS.plane, 'plane', () => { sayFrom(cast.jason, 'js54i1'); sayFrom(cast.lily, 'ly54i1'); sayFrom(cast.meiling, 'ml54i1'); }],
      [RS.limb[0] - 2, 'tree', () => say('zv54i8')],
      [RS.hill + 2, 'fence', () => toFence()]
    ];
    const underTree = (s) => s > RS.limb[0] - 8 && s < RS.limb[1] + 5;
    /* IS HIS LOOK IN THE BRANCHES: the middle of his view, as a ray, against the tree's crown (a ball over its trunk and
       the long low limb's own, across the footway and the road): 0 clear, toward 1 as it goes in. The play warns from
       above 0 and counts from a half (c_play.js: the walk back). The balls are the fig's own, measured on its model
       (masters/v32.0/props/make.sh): its crown from 7.6 to 19 m, 6.4 m bankward of the trunk to 13 m roadward; its limb
       6.9 m up, reaching 13 m toward the road */
    const CROWN = (() => { const [x, z] = roadPos(RS.tree, RS.treeD + 1.5), [lx, lz] = roadPos(RS.tree, RS.treeD + 7.2); return [{ x, y: 13, z, r: 8.6 }, { x: lx, y: 7.4, z: lz, r: 4.6 }]; })();
    const _lk = new THREE.Vector3(), _lo = new THREE.Vector3();
    function lookInBranches() {
      camera.getWorldPosition(_lo); camera.getWorldDirection(_lk);
      let best = 0;
      for (const C of CROWN) { const ox = C.x - _lo.x, oy = C.y - _lo.y, oz = C.z - _lo.z, t = ox * _lk.x + oy * _lk.y + oz * _lk.z; if (t <= 0) continue;
        const miss = Math.sqrt(Math.max(0, ox * ox + oy * oy + oz * oz - t * t)); best = Math.max(best, c01(1.35 - miss / C.r)); }
      return best;
    }
    const visOpen = () => { const v = kit && kit.vision ? kit.vision() : null; return !!(v && (v.on || v.held)); };
    function inTick(wdt) {
      if (!IN.on || phase !== 'in' || getState() !== 'play') return;
      const worn = amuletOn(); if (worn !== IN.worn) { IN.worn = worn; inObjective(); }
      if (play.busy) return;
      for (const [s, id, fn] of IN_BEATS) if (lead.far >= s && !IN.done.has(id)) { IN.done.add(id); fn(); if (phase !== 'in') return; }
      /* the heavy places: the nearest one not yet cleared */
      let H = null, nd = 1e9;
      for (const h of IN.hv) { if (h.st >= 2) continue; if (lead.far > h.s + HV.hear) { h.st = 3; continue; }   // (led past it: it lets go once the line has passed)
        const d = distTo(h.x, h.z); if (d < nd) { nd = d; H = h; } }
      const tree = underTree(lead.s);
      /* (build 112: from the moment it begins, half its strength and more, never the quarter it was: R99's whisper, measured
         through a phone's band, sat 21 dB under the walk in's music at a quarter, and under his own voice's dip it was gone)
         (his R110, 17 Dec 2026: "the player's whispering chant should come and go when there is red smoke entity around, or
         when the other devotees mention his chanting, or just come and go intermittently during the walk, and not constant
         throughout the entire walk as it gets a little annoying". It stood at half strength from his line to the hill. Now it
         comes: near a heavy place not yet cleared, by how near (from 14 m); under the tree, at its height; while he and the
         group speak of it, from the whisper before his line until their talk has ended and three seconds more; and between
         them in spells of its own, seven to twelve seconds of it after twelve to twenty-one of none, on the walk's own clock.
         Faded in and out by the mixer, never stepped: his R111) */
      IN.ct += wdt;
      if (IN.done.has('chantOn')) {
        /* (the talk, from the whisper before his line until Desmond's has been said and two seconds more: build 117 waited for
           every line to end, and the group's other talk held it on for forty seconds) */
        for (const n of CH54) if (heard.has(n) && !IN.chHeard.has(n)) { IN.chHeard.add(n); IN.talkEnd = Math.max(IN.talkEnd, IN.ct + (SECS[n] || 2.5) + 2);
          if (n === 'ds54i2') { IN.talk = false; IN.spOn = false; IN.spNext = IN.talkEnd + 12 + 9 * inChRnd(); } }
      }
      const heavyK = H && nd < HV.hear ? 0.55 + 0.45 * c01(1 - nd / HV.hear) : 0;
      const talkK = IN.talk || IN.ct < IN.talkEnd ? 0.6 : 0;
      /* (a spell of its own begins only ten seconds after the last of the others has ended and never in the twenty metres
         before the tree, so each comes and goes on its own: build 119's first cut ran a spell into the tree's, one chant of
         46 s) */
      if (heavyK > 0 || talkK > 0 || tree) IN.lastWhy = IN.ct;
      if (IN.done.has('chantOn') && !IN.talk && IN.ct >= IN.spNext) {
        const nearTree = lead.s > RS.limb[0] - 28 && lead.s < RS.limb[1] + 5;
        if (!IN.spOn && (IN.ct - IN.lastWhy < 10 || nearTree)) IN.spNext = IN.ct + 4;
        else { IN.spOn = !IN.spOn; IN.spNext = IN.ct + (IN.spOn ? 7 + 5 * inChRnd() : 12 + 9 * inChRnd()); } }
      const spellK = IN.spOn ? 0.5 : 0;
      IN.chantK = !IN.done.has('chantOn') ? 0 : tree ? 1 : Math.max(heavyK, talkK, spellK);
      if (H && IN.done.has('chantOn') && !tree) {
        /* (the first one heard: he knows the feeling; the group feels the cold of it as they come near; then his breath) */
        if (!IN.taught && nd < HV.hear && !lineBusy()) { IN.taught = true; say('zv54i5'); }
        if (H.st === 0 && nd < HV.cold) { H.st = 1; if (!IN.coldSaid) { IN.coldSaid = true; sayFrom(cast.rose, 'rs54i2'); } }
        if (H.st <= 1 && ((nd < HV.auto && faces(H.x, H.z, HV.cone)) || nd < HV.near)) inBreath(H);
      }
      /* under the tree, the first time: his look in the branches. (His sight opened there is c_zsight.js's since R79: the
         patch it cannot make out, its ring filling three times as fast, the shut by itself with his thought; it was shut
         the instant it opened, with nothing seen) */
      if (tree) {
        if (lookInBranches() > 0.5) { IN.upT += wdt; if (IN.upT > 0.5 && !IN.upSaid) { IN.upSaid = true; say('zv54i9'); if (kit && kit.award) kit.award('sanity', -2); } } else IN.upT = 0;
      }
    }
    function inStop() { IN.on = false; if (kit && kit.urge) kit.urge(null); }
    /* THE FENCE's film from play (the plan's 8, F1): `fence` booked before it, so a game closed in it comes back after it */
    function toFence() {
      inStop(); book('fence'); play.busy = true; folOff();
      film('fence', () => fenceBegin(), {});
    }

    /* ================================================================ PLAY 2 · AFTER THE FENCE (the plan's 8, P2's first row):
       he at the stair's foot turned back toward the village, the nine loose behind him; "Lead everyone back to Changi
       Village."; at lamp B the game */
    function fenceBegin() {
      phase = 'fence'; play.busy = false; lookAt0('HILL'); warm('fence');
      worldPhase('fence'); folSet(LINE.back, STATION.fence.line.s, STATION.fence.line.dir); leadSet(STATION.fence.at.s, -1);
      if (kit && !UC.on) { kit.objective(W.objBack); kit.waypoint(SPOT.village); }
    }
    function fenceTick() {
      if (phase !== 'fence' || play.busy || getState() !== 'play') return;
      /* (the way back's game begins at the stair's foot, where the film left him: the plan's 9.3.3, stretch 0) */
      book('back'); railsBegin(false);
    }

    /* ================================================================ PLAY 3 · THE WAY BACK is the rails' game (c_zgame.js:
       railsBegin at the stair's foot, then THE TURN's film and the tree, bossBegin). The first game written here, KEEP
       THEM WALKING (the plan's 9.2: nine people looked after without looking up, each lapse settled by a press), was
       replaced at his word (R8 to R34 of docs/V32.0-E5C4-PLAN.md) and stayed dormant behind a switch until the rails'
       game played through; it was taken out whole on 15 Dec 2026 (the tracker's M6b.6): its code, its two things to
       press, its fifteen lines and its words. Git keeps it (the commit before that one). */

    /* ================================================================ THE DECISION (the plan's 10): opened as THE TURN's film
       ends, he at lamp A turned back to Ryan. Not timed; the world is held while the panel is open (v11.4); opened again
       from Ryan himself (d_play.js: the pile is live only while the question stands) */
    function turnBegin() {
      phase = 'turn'; play.busy = false; lookAt0('TREE'); warm('turn');
      worldPhase('turn'); folReset(); HOLD54.live = true;
      /* (M9, 16 Dec 2026: THE QUESTION'S OWN PICTURE. The eye at lamp A looked level past Ryan, and on a phone the decision's
         window covers the lower half of the screen, so the boy the question is about stood under the window and only the
         crown and the bus stop were seen. The eye now looks down at him, a quarter of the way toward the tree's trunk, his
         feet a hand above the window's top (6 degrees over the screen's middle line), so all of him and the trunk behind
         him stand in what is seen) */
      { const A = stationAt(STATION.turn.at), [rx, rz] = roadPos(STATION.turn.ryan.s, STATION.turn.ryan.d), [tx, tz] = roadPos(RS.tree, RS.treeD + 1.0);
        const px = rx + (tx - rx) * 0.25, pz = rz + (tz - rz) * 0.25, D = Math.hypot(rx - A.x, rz - A.z);
        yaw.rotation.y = Math.atan2(-(px - A.x), -(pz - A.z)); pitch.rotation.x = Math.atan2(-EYE, Math.max(2, D)) - 0.105; }
      const run = play.run;
      /* (M9, 16 Dec 2026, the code read's L18: THE QUESTION NEVER OPENS UNDER A FINGER STILL FIGHTING. It opened 0.6 s after the
         tree fight's end, and the fight is a game of fast taps low on the screen, where the question's answers then stand: a
         player still tapping picked an answer he never read (the played fight's own run on build 92 went on into ending C;
         the engine's 340 ms guard is shorter than a hand that has not yet seen the fight end). Now the fight's end is a beat
         of its own, and a true one: the question says "Everyone is calling his name", and two of them call it, then the
         question) */
      after(0.4, () => { if (!live(run)) return;
        sayFrom(cast.lily, 'ly54x1'); sayFrom(cast.meiling, 'ml54x1');
        andThen(() => after(0.6, () => { if (live(run)) openDecision(); })); });
    }
    function openDecision() {
      decOpen = true;
      if (visOpen() && kit && kit.vision) kit.vision(false);
      if (getState() === 'play') startDecision();
    }
    function onVision(on) {}

    /* ================================================================ THE PLAY'S SOUND (the plan's 14). Every sound is named
       once in a_sounds.js (U54_SOUNDS); a sound not made yet plays nothing (SND54). The beds eased by place and beat */
    function sfx54(name, vol, pan = 0, rate = 1) { if (SND54.has(name) && worldSfx && !(soundOff && soundOff())) worldSfx(name, vol, rate, pan); }
    function panTo(x, z) { const dx = x - myX(), dz = z - myZ(), a = Math.atan2(dx, -dz) + yaw.rotation.y; return THREE.MathUtils.clamp(Math.sin(a) * 0.75, -0.75, 0.75); }
    /* (a bed's short name is never a sound's name: the assembler reads quoted names) */
    const BED_NAMES = ['vil', 'road', 'tree', 'hill', 'min', 'mbk', 'chnt'];
    const BED_SND = { vil: 'u54bvillage', road: 'u54broad', tree: 'u54btree', hill: 'u54bhill', min: 'u54min', mbk: 'u54mback', chnt: 'u54chant' };
    const BED_EASE = { vil: 2.0, road: 2.0, tree: 1.5, hill: 2.0, min: 2.5, mbk: 2.0, chnt: 0.8 };
    const BED_ON = new Set(['play', 'decide', 'menu', 'inventory', 'ledger', 'unlock', 'picture']);
    const BEDS = { mix: {}, at: {}, chDb: -50 };
    for (const k of BED_NAMES) BEDS.mix[k] = 0;
    DATA.ambience.beds.forEach((b, i) => { for (const k in BED_SND) if (BED_SND[k] === b[0]) BEDS.at[k] = i; });
    function bedsTick(wdt, st) {
      if (!(wdt > 0)) return;
      const want = {}; for (const k of BED_NAMES) want[k] = 0;
      const B0 = DATA.ambience.beds;
      /* THERE IS ALWAYS MUSIC (CLAUDE.md, R56 of the last chapter): every phase's beds carry a music bed, never a room tone
         alone: the walk in's (u54min) from the village to the fence, the walk back's (u54mback) from the fence to the
         question, held under the question for as long as he takes. The insects go quiet under the tree; the chant through
         him by how near a heavy place is */
      if (BED_ON.has(st) && phase) {
        const lk = placeLook(lead.s);
        want.vil = lk === 'VILLAGE' ? 0.5 : 0; want.road = lk === 'ROAD' ? 0.5 : lk === 'VILLAGE' ? 0.2 : 0; want.tree = lk === 'TREE' ? 0.5 : 0; want.hill = lk === 'HILL' ? 0.45 : 0;
        /* (the music gives way a little to the chant while it is strong, and is never gone: there is always music) */
        if (phase === 'in') { want.min = 1 - 0.35 * IN.chantK; want.chnt = IN.chantK; }
        else { want.mbk = 1; want.chnt = phase === 'fence' ? 0.3 : 0; }
      }
      /* (his R111, 17 Dec 2026: "Fade in and out his whispering chant so that it doesn't start and stop abruptly". The chant
         is eased in decibels, not in its level: out of silence at 16 dB a second and, once it can be heard (over -20 dB), at
         6, so it grows over about four seconds and its swell under the tree takes most of one; it dies away at 6 dB a second
         while loud and 10 once faint, about five seconds. An ease of its level jumped from nothing to a third of its strength
         in its first half second; build 118's first cut at 16 dB a second all the way rose 4 dB in a quarter second at the
         tree, measured by tools/probes/e5c4chant.mjs) */
      { const tDb = want.chnt > 0.003 ? 20 * Math.log10(want.chnt) : -50, d = tDb - BEDS.chDb, loud = BEDS.chDb > -20;
        BEDS.chDb += d > 0 ? Math.min(d, (loud ? 6 : 16) * wdt) : Math.max(d, -(loud ? 6 : 10) * wdt); }
      for (const n of BED_NAMES) { if (n === 'chnt') BEDS.mix.chnt = BEDS.chDb <= -49.9 ? 0 : Math.pow(10, BEDS.chDb / 20);
        else BEDS.mix[n] += (want[n] - BEDS.mix[n]) * (1 - Math.exp(-wdt / BED_EASE[n]));
        if (B0[BEDS.at[n]]) B0[BEDS.at[n]][1] = SND54.has(BED_SND[n]) ? BEDS.mix[n] : 0; }
    }
    function soundReset() { scStop(); for (const k of BED_NAMES) BEDS.mix[k] = 0; BEDS.chDb = -50; for (const b of DATA.ambience.beds) { b[1] = 0; if (b.length > 3) b[3] = 1; } }
    /* the lines and sounds each phase can ask for, warmed as it begins (v10.2) */
    const LINE_WARM = { in: /^(zv|ry|js|ly|ds|bn|rs|ml)54i\d+$/, fence: /^zv54b1$/, back: /^((zv|ry|js|ly|ds|bn|rs|ml)54b|zv54u)\d+$/, tree: /^((zv|ry|ly)54t|zv54u)\d+$/, turn: /^(zv54[A-D]|ly54x1|ml54x1)$/ };
    function warm(p) {
      if (!warmSounds) return;
      const list = Object.keys(LINES).filter(n => LINE_WARM[p] && LINE_WARM[p].test(n) && VOICED.has(n));
      for (const s of U54_SOUNDS) list.push(s);
      if (list.length) warmSounds(list.filter(n => VOICED.has(n) || SND54.has(n)));
    }

    /* ---------------------------------------------------------------- the things he can press: none of the chapter's own in
       play (the walk in is played with BLOW, the chapter's button; the way back and the tree with a tap on the picture and
       the rails' own buttons). The first way-back game's two (the one who had lapsed, and Ryan) went out with it */
    const hotspots = [];
    /* (NO LATER GROUND: the walk test's later grounds are places a player WALKS to something, v26.18. The first way-back
       game, played on foot, was one: 'the walk back (lamp B)', with the lapsed one and Ryan to press. The way back is the
       rails' game now (c_zgame.js): the chapter carries his eyes, he walks nowhere and presses nothing on the ground, so the
       walk test's ground for it named no hotspot and failed (M9, build 89). Its arrival, the stair's foot, is one of the
       stage's `arrivals`, and the first frame's flood keeps him on the road; the decision's pile is walked to from the
       spawn) */

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    function storyTick(wdt) { leadTick(); if (phase && !play.busy) { const want = placeLook(lead.s); if (want !== lookName) lookAt0(want, 3.0); }
      folTick(wdt); inTick(wdt); fenceTick(); svTick54(wdt); }
    function fxTick(wdt, st) { flTick(wdt, st); bedsTick(wdt, st); scTick(wdt, st); holdTick(wdt, st); hvTick(wdt, st); }
    /* (M9, 16 Dec 2026, the code read's L17: THE HOLD AT THE QUESTION. Its words say the red smoke is on Ryan's shoulders,
       and the endings' films lay the fight's five knots of it on him from their first frame (c_zgame.js hairFilm), but
       nothing laid them while the question was open: after a real fight its last frame stood frozen, after a Continue
       there was nothing at all. Laid here on every frame the question's ground is up and no film is playing; a film lays
       its own, and hands it back with its end) */
    const HOLD54 = { live: false, on: false, t: 0 };
    const HOLD_ST = new Set(['play', 'decide', 'menu', 'inventory']);
    function holdTick(wdt, st) {
      if (HOLD54.live && phase === 'turn' && HOLD_ST.has(st)) { HOLD54.t += wdt; HOLD54.on = true; hairFilm(true, 0, HOLD54.t); }
      else if (HOLD54.on && st !== 'cine') { HOLD54.on = false; hairFilm(false); }
    }

    /* ---------------------------------------------------------------- a phase set from outside (a probe; the walk test's
       later grounds) and a phase applied from the save (a Continue, the selector, a replay: every phase is covered, and
       anything else is the first) */
    function setPhase(p) { applyPhase(PHASES.includes(p) ? p : 'in'); saveMark(); }
    function playClear() {
      if (!kit) return;
      if (kit.pulse) kit.pulse(null); if (kit.hush) kit.hush(0, { secs: 0 }); if (kit.lens) kit.lens(null, { secs: 0 });
      if (kit.press) kit.press(0, { secs: 0 });
      if (kit.visionUrge) kit.visionUrge(false);
      if (kit.urge) kit.urge(null);
      inStop(); railsStop(); bossStop(); folReset(); svReset54();
      HOLD54.live = false; HOLD54.on = false;                    // (the hold at the question: laid again only by turnBegin)
      flRestore();
      if (kit.pose) kit.pose('standing', { secs: 0.05 });
    }
    /* (25 Dec 2026, H-OWED's exam: the card watched as it goes, a save at a time) CONTINUE'S CARD GOES OVER THE PLACE AS IT WILL BE PLAYED. The saved phase was laid on play's first frame alone, and play begins only when the card has
       gone: for the nine tenths of a second of its going he saw the place from the spot he had saved at, in another phase's light, with a bare hand of his in the corner, and was then thrown to where the phase puts him. The phase is laid while the card is still black
       (UC.on: no order is given there and no window opens; its lines and timers, which play alone runs, are let go; the save's own words are left as they were), again if a body lands meanwhile, and play's first frame lays it once
       more, the same, and begins it. (Before an opening film there is no card yet, and over its last picture the film still runs: the card alone, in no film, is a Continue's) */
    const UC = { key: '', on: false };
    const cardUp = () => { const e = typeof document !== 'undefined' && document.getElementById('chapter'); return !!(e && !e.classList.contains('hide')); };
    function underCard() {
      if (!cardUp()) return;
      flNoArms('play');
      const p = kit ? kit.getPhase() : null, k = p + '|' + people.filter(P => P && P.ready).length;
      if (k === UC.key) return; UC.key = k; UC.on = true;
      try { applyPhase(p); } finally { UC.on = false; }
      lineQ.length = 0; speakReset(); dropTodo(); if (kit) { kit.setPhase(p); if (kit.pulse) kit.pulse(null); }
    }
    function applyPhase(saved) {
      const R = readMark(saved);
      phase = R.p; play.run++; play.busy = false; play.found = new Set(R.found); decOpen = false;
      lineQ.length = 0; speakReset(); dropTodo();
      if (kit && kit.captions) kit.captions(null);
      if (kit && kit.eventActive && kit.eventActive() && kit.abortEvent) kit.abortEvent();
      playClear();
      WORLD.rest();
      if (R.p === 'in') inBegin();
      else if (R.p === 'fence') { book('fence'); fenceBegin(); }
      else if (R.p === 'back') { book('back'); play.found = new Set(R.found); saveMark(); railsBegin(true); }
      else if (R.p === 'tree') { book('tree'); play.found = new Set(R.found); saveMark(); bossBegin(); }
      else { book('turn'); play.found = new Set(R.found); saveMark(); turnBegin(); }
    }
    function storyReset() {
      play.run++; play.busy = false; play.found = new Set(); decOpen = false;
      soundReset();
      if (kit && kit.captions) kit.captions(null);
      playClear();
      IN.q = 54;
      leadSet(RS.spawn, 1);
      lookAt0('ROAD');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, lead: { s: +lead.s.toFixed(2), d: +lead.d.toFixed(2), far: +lead.far.toFixed(2), dir: lead.dir },
                                    line: FOL.map(F => [F.name, +F.s.toFixed(1), F.walking ? 1 : 0, F.held ? 1 : 0]),
                                    walkIn: { on: IN.on, chant: +IN.chantK.toFixed(2), taught: IN.taught, worn: IN.worn, cleared: IN.cleared, heavy: IN.hv.map(h => [+h.s.toFixed(1), +h.d.toFixed(1), h.st]) },
                                    rails: railsSnap() }; }
