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
    const folSolid = NINE.map(() => solidBox(FOL_HALF * 2, 2.2, FOL_HALF * 2, 0, -5, 0));
    const walkerOf = (P) => FOL.find(F => F.P === P && F.walking) || null;
    function folPace(F) { const tk = F.P.takes54.walk, pc = F.P.pace && F.P.pace[tk]; return pc > 0.3 ? Math.max(0.7, Math.min(1.6, pc)) : 1.15; }
    /* the line as a phase begins: who is where (c_cast.js has just stood them there), and which way it walks */
    function folSet(order, s, dir, skip) {
      folOff(); FOL.length = 0;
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
      for (const F of FOL) {
        const P = F.P; if (!P || !P.ready || P.hidden) continue;
        const row = Math.floor(F.i / 2), slot0 = lead.far - dir * (FOL_GAP + row * ROW);
        /* (one who stops at a place goes no further than it: Ryan, under the limb, on the way back) */
        const slot = F.stopAt == null ? slot0 : dir > 0 ? Math.min(slot0, F.stopAt) : Math.max(slot0, F.stopAt);
        const togo = F.held ? 0 : (slot - F.s) * dir, pace = folPace(F);
        let v = Math.min(pace, Math.sqrt(2 * FOL_DEC * Math.max(0, togo - 0.05)), F.v + FOL_ACC * dt);
        if (togo <= 0.05) v = 0;
        const ns = F.s + dir * v * dt, [nx, nz] = roadPos(ns, F.d);
        /* (a step TOWARD him that would bring this one's solid onto him waits; one away from him never does) */
        if (v > 0 && Math.abs(px - nx) < FOL_REACH + 0.2 && Math.abs(pz - nz) < FOL_REACH + 0.2
            && Math.hypot(px - nx, pz - nz) < Math.hypot(px - P.group.position.x, pz - P.group.position.z)) v = 0;
        F.v = v;
        if (v > 0.02) { F.s = ns; F.still = 0; } else F.still += wdt;
        const [x, z] = roadPos(F.s, F.d), want = F.face != null ? F.face : (dir > 0 ? faceIn(F.s) : faceOut(F.s));
        put(P, x, z, P.group.rotation.y + angTo(P.group.rotation.y, want) * Math.min(1, wdt * 5), 0);
        const tk = P.takes54.walk, act = P.acts && P.acts[tk];
        if (v > 0.08) { if (!F.walking) { take(P, tk, 0.3); F.walking = true; } if (act) act.timeScale = Math.max(0.34, Math.min(1.15, v / pace)); }
        else if (F.walking && F.still > 0.25) { if (act) act.timeScale = 1; rest(P, 0.4); F.walking = false; }
        folSolidTick(F);
      }
    }
    function folReset() { folOff(); for (const F of FOL) { const a = F.P && F.P.acts && F.P.acts[F.P.takes54.walk]; if (a) a.timeScale = 1; } FOL.length = 0; }
    const folOf = (name) => FOL.find(F => F.name === name) || null;

    /* ================================================================ HIS LP PHIBOON AMULET (the plan's 8: "If the player's own
       is not on, the objective asks him to wear it; BLOW can only come with it on", as he asked for the last chapter: R34
       there). The engine's item `amulet`, the bag carrying it since episode 1. A player who has none (a chapter opened from
       the selector) is given his, in the bag. Read off the bag every frame (v11.6) */
    const AMULET = 'amulet';
    const amuletOn = () => !!(kit && kit.equipped && kit.equipped(AMULET));
    function amuletReady() { if (kit && kit.has && kit.give && !amuletOn() && !kit.has(AMULET)) kit.give(AMULET); }

    /* ================================================================ BLOW (the chapter's button: in the screen's middle, a
       little low, gold; pressed as the finger comes down, so a tap made with the other thumb on the stick counts: the last
       chapter's R14 and R24, the engine's 86th seam) */
    const blowIcon = (() => { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d');
      x.strokeStyle = '#fff0c4'; x.lineCap = 'round'; x.lineJoin = 'round';
      x.lineWidth = 6; x.beginPath(); x.arc(22, 48, 9, 0, Math.PI * 2); x.stroke();
      x.lineWidth = 5;
      for (const [y, L] of [[30, 54], [48, 64], [66, 50]]) { x.beginPath(); x.moveTo(38, y); x.bezierCurveTo(38 + L * 0.35, y - 8, 38 + L * 0.65, y + 8, 38 + L, y); x.stroke(); }
      return c; })();
    function blowButton(on) {
      if (!kit || !kit.button) return;
      if (!on) { kit.button('blow', null); return; }
      kit.button('blow', { icon: blowIcon, label: W.blowLabel, key: 'Space', wait: 0, pulse: true, down: true, mid: true, onPress: () => blow() });
    }
    function blowWhy(text) { if (kit && kit.pop && dayClock.t >= IN.hint) { kit.pop(text, { screen: { sx: 0.5, sy: 0.6 }, tone: 'white', secs: 1.6, key: 'blow54' }); IN.hint = dayClock.t + 0.9; } }

    /* ================================================================ PLAY 1 · THE WALK IN, "CLEAR THE PATH" (the plan's 9.1;
       no fail). What he learns by playing it is the case's own sentence: the chanting is not random; it comes where the dark
       is heavy, and the urge to blow comes only where something needs clearing.
       THE SIGNAL: his chant (a loop, the play's mixer sets its level from `IN.chantK`: how near a heavy place is, from 14 m;
       under the tree, its highest). THE HEAVY PLACES: three, their spots from a seeded stream inside fixed stretches (the
       same on a replay after reset). BLOW is offered within 7 m of one, with his amulet on, and clears it when he faces it.
       Led into one uncleared, the group shivers and it lets go once the line has passed. Nothing fails.
       THE TREE: the chant at its highest and BLOW never offered; his look risen into the branches and Spirit Vision opened
       there are each answered once, so the rule of the way back is taught on the way in, before it can cost anything (v8.7) */
    const HV = { hear: 14, reach: 7, cone: 0.62, into: 2.2 };
    const IN = { on: false, done: new Set(), hv: [], q: 54, chantK: 0, taught: false, briefing: false, worn: false, asked: false, btn: false,
                 cleared: 0, recharge: 0, hint: 0, upT: 0, upSaid: false, svSaid: false };
    const inRnd = () => ((IN.q = (IN.q * 9301 + 49297) % 233280) / 233280);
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
      Object.assign(IN, { on: true, done: new Set(), q: 54, chantK: 0, taught: false, briefing: false, asked: false, btn: false, cleared: 0, recharge: 0, hint: 0, upT: 0, upSaid: false, svSaid: false });
      IN.hv = RS.heavy.map(([a, b], i) => { const s = a + (b - a) * inRnd(), d = i === 1 ? 3.6 + 2.4 * inRnd() : -1.2 + 2.2 * inRnd(), [x, z] = roadPos(s, d); return { i, s, d, x, z, st: 0 }; });
      amuletReady(); IN.worn = amuletOn();
      const run = play.run;
      after(0.8, () => { if (!live(run)) return;
        say('zv54i1'); sayFrom(cast.rose, 'rs54i1'); sayFrom(cast.desmond, 'ds54i1'); sayFrom(cast.benny, 'bn54i1');
        andThen(() => { IN.asked = true; inObjective(); }); });
    }
    /* what happens where, as he leads the line past it (each once: `IN.done`) */
    const IN_BEATS = [
      [RS.spawn + 11, 'led', () => say('zv54i2')],
      [RS.chant, 'chantOn', () => { say('zv54i3'); sayFrom(cast.ryan, 'ry54i1'); say('zv54i4'); sayFrom(cast.desmond, 'ds54i2'); }],
      [RS.plane, 'plane', () => { sayFrom(cast.jason, 'js54i1'); sayFrom(cast.lily, 'ly54i1'); sayFrom(cast.meiling, 'ml54i1'); }],
      [RS.limb[0] - 2, 'tree', () => say('zv54i8')],
      [RS.hill + 2, 'fence', () => toFence()]
    ];
    const underTree = (s) => s > RS.limb[0] - 8 && s < RS.limb[1] + 5;
    /* THE INSTRUCTIONS, the first time his chant quickens (the plan's 9.1), in the small window at the screen's foot, with
       its picture and START (v8.7, v18.2); the words for a finger wherever the engine treats the device as a phone */
    function teach() {
      IN.briefing = true; play.busy = true;
      const run = play.run, finger = TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
      const brief = W.evClearBrief + '\n' + (finger ? W.evClearTouch : W.evClearKey);
      const go = () => { if (!live(run)) return; IN.taught = true; IN.briefing = false; play.busy = false; say('zv54i5'); inObjective(); };
      if (kit && kit.event) kit.event({ kind: 'guard', label: W.evClearTitle, demo: 'blow', brief, low: true }).then(go, go); else go();
    }
    function blow() {
      if (!IN.on || IN.recharge > 0 || !IN.worn) return false;
      IN.recharge = 1.0;
      sfx54('u54blow', 0.8, 0);
      let H = null, nd = 1e9; for (const h of IN.hv) { if (h.st >= 2) continue; const d = distTo(h.x, h.z); if (d < nd) { nd = d; H = h; } }
      if (!H || nd > HV.reach + 0.5) return true;                  // (nothing to clear: his breath goes out, nothing more)
      if (!faces(H.x, H.z, HV.cone)) { blowWhy(W.blowFace); return true; }
      H.st = 2; IN.cleared++;
      sfx54('u54clear', 0.7, panTo(H.x, H.z));
      if (IN.cleared === 1) say('zv54i6'); else if (IN.cleared === 2) say('zv54i7');
      return true;
    }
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
      IN.recharge = Math.max(0, IN.recharge - wdt);
      const worn = amuletOn(); if (worn !== IN.worn) { IN.worn = worn; inObjective(); }
      if (play.busy) return;
      for (const [s, id, fn] of IN_BEATS) if (lead.far >= s && !IN.done.has(id)) { IN.done.add(id); fn(); if (phase !== 'in') return; }
      /* the heavy places: the nearest one not yet cleared */
      let H = null, nd = 1e9;
      for (const h of IN.hv) { if (h.st >= 2) continue; if (lead.far > h.s + HV.hear) { h.st = 3; continue; }   // (led past it: it lets go once the line has passed)
        const d = distTo(h.x, h.z); if (d < nd) { nd = d; H = h; } }
      const tree = underTree(lead.s);
      IN.chantK = !IN.done.has('chantOn') ? 0 : tree ? 1 : H ? 0.25 + 0.6 * c01(1 - nd / HV.hear) : 0.25;
      if (H && nd < HV.hear && !IN.taught && !IN.briefing && IN.done.has('chantOn') && !lineBusy()) { teach(); return; }
      const can = IN.taught && IN.worn && !!H && nd < HV.reach && !tree;
      if (can !== IN.btn) { IN.btn = can; blowButton(can); }
      if (H && H.st === 0 && nd < HV.into) { H.st = 1; sayFrom(cast.rose, 'rs54i2'); if (kit && kit.award) kit.award('sanity', -2); }
      /* under the tree, the first time: his look in the branches, and his sight opened there */
      if (tree) {
        if (lookInBranches() > 0.5) { IN.upT += wdt; if (IN.upT > 0.5 && !IN.upSaid) { IN.upSaid = true; say('zv54i9'); if (kit && kit.award) kit.award('sanity', -2); } } else IN.upT = 0;
        if (visOpen() && !IN.svSaid) { IN.svSaid = true; if (kit && kit.vision) kit.vision(false); say('zv54i10'); }
      }
    }
    function inStop() { IN.on = false; IN.btn = false; blowButton(false); if (kit && kit.urge) kit.urge(null); }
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
      if (kit) { kit.objective(W.objBack); kit.waypoint(SPOT.village); }
    }
    function fenceTick() {
      if (phase !== 'fence' || play.busy || getState() !== 'play') return;
      /* (the way back's game begins at the stair's foot, where the film left him: the plan's 9.3.3, stretch 0; the old
         game began at lamp B, a walk away) */
      if (RAILS54 || lead.far <= RS.lampB + 1.2) { book('back'); backBegin(false); }
    }

    /* ================================================================ PLAY 3 · THE WALK BACK, "KEEP THEM WALKING" (the plan's
       9.2, Chad's pick, R2). He looks after nine people without looking up.
       ONE AT A TIME, every `gap` seconds from a seeded stream, someone LAPSES: says their line (heard) and does their thing
       (seen); a count over them fills in `fill` seconds. He turns to them and presses (a tap on the person, E, a click): he
       says a short line, they stop it and walk. If the count fills first, IT HAS NOTICED: the objective keeps the count.
       HIS OWN lapses count the same: his look held in the branches for 0.8 s (half that with his torch on); Spirit Vision
       opened within 25 m of the tree (it shuts at once). Standing still under the tree for more than 6 s brings the lapses
       faster. AT FOUR he begins again at lamp B, the run as it stood there (kit.losePoint: every save in the game is its
       start). IT ENDS when he passes lamp A: the eight file past him into the light; Ryan, last in the line, has stopped
       under the limb; THE TURN's film, `turn` booked before it. The outcome card says how he did (W.keptLine).
       What it tests: restraint and looking after people, which is the lesson. Not aim, not speed: every press is a plain
       press, the count is slow, and nothing is asked of him that he cannot see and hear coming */
    /* (its looping picture, the engine's `walkon`, made for it: shell.html #evDemo.walkon; the fixture's stage.eventDemos;
       fixturetest walkonDemo) */
    const KEEP_DEMO = 'walkon';
    const KW = { fill: 4.2, gap: [5, 8], first: 3.5, gapStill: 0.55, still: 6, look: 0.8, lookTorch: 0.4, sv: 25, most: 4, reach: 26 };
    /* who lapses, how, their line and his (the plan's 8, P2): six of them, a stream of their own */
    const LAPSES = [
      { who: 'meiling', kind: 'torch', line: 'ml54b1', his: 'zv54b2' },
      { who: 'jason', kind: 'phone', line: 'js54b1', his: 'zv54b4' },
      { who: 'desmond', kind: 'stop', line: 'ds54b1', his: 'zv54b3' },
      { who: 'jason', kind: 'call', line: 'js54b2', his: 'zv54b5' },
      { who: 'benny', kind: 'behind', line: 'bn54b1', his: 'zv54b6' },
      { who: 'rose', kind: 'stop', line: 'rs54b1', his: 'zv54b7' }
    ];
    const G = { on: false, live: false, q: 541, t: 0, next: 0, cur: null, noticed: 0, caught: 0, lapses: 0, used: [], lookT: 0, still: 0, lastS: 0,
                ended: false, ryanStopped: false, midSaid: false, ryanSaid: false, down: false, loseWait: false, held: false, at: { x: 0, y: 1.5, z: 0 } };
    const gRnd = () => ((G.q = (G.q * 9301 + 49297) % 233280) / 233280);
    function backObjective() {
      if (!kit) return;
      kit.objective(G.noticed > 0 ? W.objNoticed.replace('{n}', String(G.noticed)).replace('{of}', String(KW.most)) : W.objBack);
      kit.waypoint(SPOT.village);
    }
    /* `place`: a Continue, a Retry or a probe puts him and the line at lamp B; reached by walking, they are where they are */
    function backBegin(place = true) {
      if (RAILS54) return railsBegin(place);                         // (v32.0: the way back is the rails' game, c_zgame.js; what follows is the old one, dormant)
      phase = 'back'; play.busy = true; lookAt0(place ? 'ROAD' : lookName); warm('back');
      if (place) { worldPhase('back'); folSet(LINE.back, STATION.back.line.s, STATION.back.line.dir); leadSet(STATION.back.at.s, -1); }
      const run = play.run, finger = TOUCHY || !(document.body && document.body.classList.contains('finePtr'));
      const brief = W.evKeepBrief + '\n' + (finger ? W.evKeepTouch : W.evKeepKey);
      const go = () => { if (!live(run)) return; gameStart(); };
      say('zv54b1');
      andThen(() => { if (kit && kit.event) kit.event({ kind: 'guard', label: W.evKeepTitle, demo: KEEP_DEMO, brief }).then(go, go); else go(); });
    }
    function gameStart() {
      Object.assign(G, { on: true, live: true, q: 541, t: 0, next: KW.first, cur: null, noticed: 0, caught: 0, lapses: 0, used: [], lookT: 0, still: 0, lastS: lead.s,
                         ended: false, ryanStopped: false, midSaid: false, ryanSaid: false, down: false, loseWait: false, pastT: 0 });
      play.busy = false;
      G.held = !!(kit && kit.losePoint && kit.losePoint());
      if (visOpen() && kit && kit.vision) kit.vision(false);
      backObjective();
    }
    /* a lapse begins: the next of the six this run has not had (then round again), one whose person is still walking */
    function lapseStart() {
      const pick = LAPSES.filter((L, i) => !G.used.includes(i) && folOf(L.who) && !folOf(L.who).held);
      if (!pick.length) { G.used = []; return; }
      const L = pick[Math.floor(gRnd() * pick.length) % pick.length], F = folOf(L.who);
      G.used.push(LAPSES.indexOf(L)); G.lapses++;
      G.cur = { L, F, t: 0 };
      if (L.kind === 'stop' || L.kind === 'behind' || L.kind === 'phone') F.held = true;
      sayFrom(F.P, L.line);
    }
    function lapseEnd() { const C = G.cur; if (!C) return; C.F.held = false; G.cur = null; G.next = G.t + (KW.gap[0] + (KW.gap[1] - KW.gap[0]) * gRnd()) * (G.still > KW.still ? KW.gapStill : 1); }
    /* he settles it: his line, and they walk */
    function settle() {
      const C = G.cur; if (!C || !G.on || G.down) return false;
      G.caught++; lineQ.length = 0; say(C.L.his); lapseEnd();
      return true;
    }
    function noticed() {
      G.noticed++;
      if (kit && kit.pop) kit.pop(W.noticedPop, { screen: { sx: 0.5, sy: 0.3 }, tone: 'violet', secs: 2.2, key: 'noticed54' });
      if (kit && kit.buzz) kit.buzz([120, 60, 120]);
      sfx54('u54noticed', 0.9, 0);
      backObjective();
      if (G.noticed >= KW.most) lost();
    }
    /* THE LOSS (the plan's 9.2: the lamp goes out, every sound stops, the picture closes in; card: "It noticed you."; begin
       again from lamp B, the run as it stood there). Refused (a window up), asked again each frame */
    const LOSS54 = () => ({ say: W.lostSay, teaching: W.lostTeach, resume: true });
    function lost() {
      G.down = true; if (G.cur) { G.cur.F.held = false; G.cur = null; }
      lineQ.length = 0; cutLine();
      if (kit) { kit.objective(null); kit.waypoint(null); }
      if (!kit || !kit.lose || !kit.lose(LOSS54())) G.loseWait = true;
    }
    function gameTick(wdt) {
      if (!G.on || phase !== 'back' || getState() !== 'play') return;
      if (G.down) { if (G.loseWait && kit && kit.lose && kit.lose(LOSS54())) G.loseWait = false; return; }
      G.t += wdt;
      G.still = Math.abs(lead.s - G.lastS) < 0.02 * Math.max(1, wdt * 60) && underTree(lead.s) ? G.still + wdt : 0; G.lastS = lead.s;
      /* Ryan, last in the line, stops under the limb and looks up (the plan's 9.2: "It ends ... Ryan, last in line, has stopped") */
      const R = folOf('ryan');
      if (R && R.stopAt == null) R.stopAt = RS.ryan;
      if (R && !G.ryanStopped && R.s <= RS.ryan + 0.12 && R.v < 0.05) { G.ryanStopped = true; R.held = true;
        const [tx, tz] = roadPos(RS.tree, RS.treeD); R.face = Math.atan2(tx - R.P.group.position.x, tz - R.P.group.position.z); }
      /* the lapses */
      if (G.cur) { G.cur.t += wdt; const P = G.cur.F.P.group.position; G.at.x = P.x; G.at.y = 1.5; G.at.z = P.z;
        if (G.cur.t >= KW.fill) { lapseEnd(); noticed(); if (G.down) return; } }
      else if (G.t >= G.next && !lineBusy() && lead.s < RS.lampB - 1 && lead.s > RS.lampA + 3) lapseStart();
      /* his own: his look in the branches, his sight opened near the tree */
      const up = lookInBranches();
      if (up > 0.5) { G.lookT += wdt; if (G.lookT >= ((kit && kit.torchIsOn && kit.torchIsOn()) ? KW.lookTorch : KW.look)) { G.lookT = 0; noticed(); if (G.down) return; } }
      else G.lookT = Math.max(0, G.lookT - wdt * 2);
      if (visOpen() && distTo(CROWN[0].x, CROWN[0].z) < KW.sv) { if (kit && kit.vision) kit.vision(false); noticed(); if (G.down) return; }
      if (!G.midSaid && lead.s < RS.tree && !lineBusy() && !G.cur) { G.midSaid = true; say('zv54b8'); }
      /* past lamp A: he is through */
      if (lead.far <= RS.lampA - 1.0 && !G.ended) { G.pastT = (G.pastT || 0) + wdt; if (G.ryanStopped || G.pastT > 6) gameEnd(); }
    }
    /* the game's end: the count, the eight past him into the light, then THE TURN's film */
    function gameEnd() {
      G.ended = true; G.live = false; if (G.cur) lapseEnd();
      play.busy = true;
      if (kit) { kit.objective(null); kit.waypoint(null); }
      if (kit && kit.conduct) kit.conduct(W.keptLine.replace('{n}', String(G.caught)).replace('{of}', String(G.lapses)));
      const run = play.run;
      say('zv54b9');
      andThen(() => { if (!live(run)) return; G.on = false; book('turn'); folOff(); film('turn', () => turnBegin(), { noSkip: !(ctx.sealedBefore && ctx.sealedBefore('e5c4')) }); });
    }
    function gameStop() { G.on = false; G.live = false; G.cur = null; G.down = false; G.loseWait = false; }

    /* ================================================================ THE DECISION (the plan's 10): opened as THE TURN's film
       ends, he at lamp A turned back to Ryan. Not timed; the world is held while the panel is open (v11.4); opened again
       from Ryan himself (d_play.js: the pile is live only while the question stands) */
    function turnBegin() {
      phase = 'turn'; play.busy = false; lookAt0('TREE'); warm('turn');
      worldPhase('turn'); folReset();
      const run = play.run;
      after(0.6, () => { if (live(run)) openDecision(); });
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
    const BEDS = { mix: {}, at: {} };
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
        if (phase === 'in') { want.min = 1; want.chnt = IN.chantK; }
        else { want.mbk = 1; want.chnt = phase === 'back' && G.on ? 0.9 : phase === 'fence' ? 0.3 : 0; }
      }
      for (const n of BED_NAMES) { BEDS.mix[n] += (want[n] - BEDS.mix[n]) * (1 - Math.exp(-wdt / BED_EASE[n])); if (B0[BEDS.at[n]]) B0[BEDS.at[n]][1] = SND54.has(BED_SND[n]) ? BEDS.mix[n] : 0; }
    }
    function soundReset() { scStop(); for (const k of BED_NAMES) BEDS.mix[k] = 0; for (const b of DATA.ambience.beds) { b[1] = 0; if (b.length > 3) b[3] = 1; } }
    /* the lines and sounds each phase can ask for, warmed as it begins (v10.2) */
    const LINE_WARM = { in: /^(zv|ry|js|ly|ds|bn|rs|ml)54i\d+$/, fence: /^zv54b1$/, back: /^(zv|ry|js|ly|ds|bn|rs|ml)54b\d+$/, tree: /^(zv|ry|ly)54t\d+$/, turn: /^zv54[A-D]$/ };
    function warm(p) {
      if (!warmSounds) return;
      const list = Object.keys(LINES).filter(n => LINE_WARM[p] && LINE_WARM[p].test(n) && VOICED.has(n));
      for (const s of U54_SOUNDS) list.push(s);
      if (list.length) warmSounds(list.filter(n => VOICED.has(n) || SND54.has(n)));
    }

    /* ---------------------------------------------------------------- the things he can press (each offered only in its
       phase and never once it is done: derived, so a replay needs nothing put back). The one who has lapsed is pressed as
       the person (a tap or a click on them, or E while he faces them: the 28th seam, a look-spot answered by a press) */
    const RYAN_AT = { x: 0, y: 1.5, z: 0 };
    const hotspots = [
      /* (`badgeDown`, the engine's 88th seam: the game is played with one thumb on the stick, and a tap on the BADGE made
         with the other makes no click; a tap on the person was always heard: tools/probes/e5c4presstap.mjs) */
      { id: 'settle', pos: G.at, radius: KW.reach, prompt: W.hotSettle, markY: 0, pressAim: true, aim: 0.3, badgeDown: true, hits: markHit(() => G.at, 0.12), ground: 'the walk back (lamp B)',
        enabled: () => phase === 'back' && G.on && !G.down && !!G.cur && !play.busy, onInteract() { return settle(); } },
      { id: 'ryan', pos: RYAN_AT, radius: 12, prompt: W.hotRyan, markY: 0, pressAim: true, aim: 0.3, badgeDown: true, hits: markHit(() => RYAN_AT, 0.12), ground: 'the walk back (lamp B)',
        enabled: () => { if (!(phase === 'back' && G.on && !G.down && G.ryanStopped && !G.ryanSaid && !play.busy)) return false; const P = cast.ryan.group.position; RYAN_AT.x = P.x; RYAN_AT.z = P.z; return true; },
        onInteract() { G.ryanSaid = true; say('zv54b10'); return true; } }
    ];
    /* the later ground the walk test enters (v26.18): the walk back's game at lamp B, the nine behind him there (the ground
       after the fence has nothing of its own to press and the same walls: the first frame's flood covers it, and its
       arrival, the stair's foot, is one of the stage's `arrivals`) */
    GROUNDS.push({ what: 'the walk back (lamp B)', enter() { setPhase('back'); }, ready() { return phase === 'back'; } });

    /* ================================================================ THE PLAY'S FRAME (d_play.js calls it every frame of
       play, after the line queue; the effects' every frame whatever the state) */
    function storyTick(wdt) { leadTick(); if (phase && !play.busy) { const want = placeLook(lead.s); if (want !== lookName) lookAt0(want, 3.0); }
      folTick(wdt); inTick(wdt); fenceTick(); gameTick(wdt); }
    function fxTick(wdt, st) { flTick(wdt, st); bedsTick(wdt, st); scTick(wdt, st); }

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
      inStop(); gameStop(); railsStop(); bossStop(); folReset();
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
      WORLD.rest();
      if (R.p === 'in') inBegin();
      else if (R.p === 'fence') { book('fence'); fenceBegin(); }
      else if (R.p === 'back') { book('back'); play.found = new Set(R.found); saveMark(); backBegin(true); }
      else if (R.p === 'tree' && RAILS54) { book('tree'); play.found = new Set(R.found); saveMark(); bossBegin(); }
      else { book('turn'); play.found = new Set(R.found); saveMark(); turnBegin(); }
    }
    function storyReset() {
      play.run++; play.busy = false; play.found = new Set(); decOpen = false;
      soundReset();
      if (kit && kit.captions) kit.captions(null);
      playClear();
      IN.q = 54; G.q = 541;
      leadSet(RS.spawn, 1);
      lookAt0('ROAD');
    }
    function storySnap() { return { phase, found: [...play.found], busy: play.busy, decOpen, look: lookName, lead: { s: +lead.s.toFixed(2), d: +lead.d.toFixed(2), far: +lead.far.toFixed(2), dir: lead.dir },
                                    line: FOL.map(F => [F.name, +F.s.toFixed(1), F.walking ? 1 : 0, F.held ? 1 : 0]),
                                    walkIn: { on: IN.on, chant: +IN.chantK.toFixed(2), taught: IN.taught, worn: IN.worn, cleared: IN.cleared, heavy: IN.hv.map(h => [+h.s.toFixed(1), +h.d.toFixed(1), h.st]), btn: IN.btn },
                                    rails: railsSnap(),
                                    game: { on: G.on, t: +G.t.toFixed(1), noticed: G.noticed, caught: G.caught, lapses: G.lapses, cur: G.cur ? [G.cur.L.who, G.cur.L.kind, +G.cur.t.toFixed(1)] : null, ryan: G.ryanStopped, ended: G.ended, down: G.down } }; }
