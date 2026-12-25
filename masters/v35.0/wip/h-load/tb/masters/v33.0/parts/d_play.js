    /* ================================================================ THE FRAME, AND THE STAGE HANDED TO THE ENGINE
       (masters/v33.0/parts/d_play.js; from episode 5 chapter 3's) */
    const wallClock = { t: 0 };
    let lastWall0 = 0, lastWall = 0, pausedAt = 0;

    /* the decision's anchor (the engine's pile): her mirror, where the question opens as THE MIRROR's film ends (c_play.js
       askBegin), never by walking up to it; the pile is live only while the question stands, so a decision stepped back
       from is opened again there (a press on her mirror) */
    const INTERACT_R = 2.6;
    const PILE_POS = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const _ndc = new THREE.Vector3();
    const pileLive = () => decOpen && phase === 'ask';
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, PILE_POS.y + 1.5, PILE_POS.z).project(camera); }
    /* (23 Dec 2026, R125's debug: STEPPED BACK FROM, THE QUESTION COULD NOT BE FOUND AGAIN. Its anchor is the very spot he is rooted on, so its mark stood under his own feet, in no picture whichever way
       he looked: no badge, no order, E did nothing, and on a desktop, whose click under the pointer's lock presses only what the reticle is on, nothing was left but Esc. The question is his, not a thing
       across the room: while it stands, it is there to be answered) */
    function pileInView() { return pileLive(); }
    function pointerHitsPile() { return pileLive() && pileDist() < INTERACT_R; }
    function interactPile() { if (!pileLive() || getState() !== 'play') return false; openDecision(); return true; }

    /* THE FRAME (episode 4's): the chapter's clock runs in play only; a voice plays on under a panel while the clock
       stands still, so its booking comes forward by the time the panel was up, as far as the voice's own end (e3c3's
       v21.21 law); the saved phase is applied on the first frame of play, never before (v9.3) */
    function updateNotes(dt, t) {
      const st = getState();
      const now = wallNow(), raw = lastWall0 ? Math.max(0, now - lastWall0) : 0, wdt = Math.min(0.25, raw); lastWall0 = now;
      wallClock.t += wdt;
      worldFrame(wdt, st);                                     // (the world's hook: its people and their levels)
      fxTick(wdt, st);                                         // (the play's drawn things: c_play.js)
      if (st === 'chapter' && !booted) underCard();             // (a Continue: c_play.js)
      if (st !== 'play') { if (!pausedAt) pausedAt = now; lastWall = 0; return; }
      if (pausedAt) { const away = Math.max(0, now - pausedAt); pausedAt = 0;
        if (speak.voiceTo > dayClock.t) { const cut = Math.min(away, speak.voiceTo - dayClock.t); speak.until -= cut; speak.voiceTo -= cut; } }
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }
      runTodo(); runSpeak(); runQueue();
      storyTick(Math.min(0.25, wdt));
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    /* (the engine's seams 107 and 108: the opening's shots drawn once under the curtain, and whose lighter body stands in for the soft focus's depth; the stage's preroll and depthLod) */
    const PRE55 = { done: false, n: 0 };
    function snap() { return { phase, story: storySnap() }; }
    function restore() {}
    /* A SAME-CHAPTER REPLAY never runs build() again: everything a run changes is put back here (v8.1) */
    function reset() {
      phase = null; booted = false; dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      dayClock.t = 0; wallClock.t = 0; lastWall0 = 0; lastWall = 0; pausedAt = 0;
      storyReset(); worldReset();
    }

    /* what he cannot walk through: every solid of the place, a column from the floor (v5.03) */
    var BX55 = null;   // (each solid's box in the list the engine reads: var, so b_world.js's doors may ask before this part has run)
    function blockers() {
      const out = []; BX55 = new Map();
      /* (a solid taken off the floor before this list is made, put below it at -5 (a door already open, the force not yet
         there), is no column: read as one it stood 1.4 m tall where it had been: e5c3's build 9) */
      for (const s of solids) { s.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(s);
        if (bb.max.y < 0) bb.makeEmpty(); else { bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); }
        out.push(bb); BX55.set(s, bb); }
      return out;
    }
    /* A SOLID TAKEN OFF THE FLOOR OR PUT BACK after the build (a door opened, a lift's doors): its box in the engine's
       list changed in place (the engine reads the list itself, never a copy: main.js BLOCKERS); `gone` empties it (no point is
       in an empty box, and the engine passes empty ones by) */
    function reblock(s, gone) { const bb = BX55 && BX55.get(s); if (!bb) return;
      if (gone) { bb.makeEmpty(); return; }
      s.updateWorldMatrix(true, false); bb.setFromObject(s); if (bb.max.y < 0) { bb.makeEmpty(); return; } bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); }

    function dispose() {
      alive = false;
      /* (R50, F1: the world's hook given back while it is the head) */
      if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR;
      flRestore(true);                                         // (the hands' root as the engine had it, his arms given back: c_play.js R17)
      const geos = new Set(), ms = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.isSkinnedMesh && o.skeleton) o.skeleton.dispose();                 // (each body's bones ride on a picture of their own)
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) ms.add(m);
      });
      scene.remove(world);
      for (const o of owned) { if (o.parent) o.parent.remove(o); if (o.dispose) o.dispose(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of ms) {
        for (const k of ['map', 'roughnessMap', 'metalnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) if (m[k] && m[k].dispose) m[k].dispose();
        m.dispose();
      }
      for (const m of mats) m.dispose();
      for (const t of madeTex) if (t && t.dispose) t.dispose();
      world.clear();
      S = null;
    }

    worldPhase('room', false);
    return (S = {
      world, noteTex, blockers: blockers(),
      /* true only once every model is unpacked and every body that has landed is set up, so all of it is done under the
         curtain and warmed before the black lifts (episode 4 chapter 4's R51; v14.15) */
      /* (R40 and R66 of the finale, 21 Dec 2026: "The long stutter is still happening in the intro cutscene". Measured,
         tools/probes/e5c5stall.mjs on build 138: the opening's one long frame was a program made the instant it cut into the
         cab, 7.7 s in, and another as she first came close at their doors: the street's lamps laid on her paint (c_yfilm.js
         phoneLight) hooked her every material at the film's first frame, so three made each a new program the first time it
         drew her after that, on screen. Hooked here, as she lands and before the curtain lifts, the warm under the curtain
         makes them; with the lamp at nothing it draws her exactly as before) */
      ready: () => { if (FILMSAPI && FILMSAPI.listsAsk) FILMSAPI.listsAsk(); const r = worldReady() && cutLay(); if (S) S.more = false; if (r && FILMSAPI) { if (FILMSAPI.feetWarm) FILMSAPI.feetWarm(); const w = FILMSAPI.lampWarm ? FILMSAPI.lampWarm(performance.now() + 12) : true; if (w !== true) { if (S) S.more = w || true; return false; } } return r; },      // (v34.0: some twelve milliseconds of it a call: main.js stageReady)
      more: false, warmPasses: (r, sc, cam) => WORLD.mirrorPasses(r, sc, cam),
        // (R157: and the lighter levels laid, before anything is warmed)
      /* (R109, 22 Dec 2026: "the pause and stutter is still there"; the engine's hundred-and-seventh seam) THE OPENING'S SHOTS, EACH DRAWN ONCE UNDER THE CURTAIN. Everything the
         curtain warms it warms as it stands under the curtain, drawn into one pixel from where play begins; the opening then cuts into a taxi whose cabin, two full bodies and two
         faces the phone has never really drawn, through a soft focus that draws the scene twice. His pause is at that cut, 7.65 s in ("when the intro reach 'i traveled with a
         friend'", R77), where no measure here finds anything new being made (tools/probes/glstate.mjs: every combination of program, layout, state and target the film draws after
         its fifth second was drawn before it began). What is left is what only a real drawing of the shot does on a phone. So each shot of the opening is staged here exactly
         as the film stages it (its own frame function, at the shot's first moment, and every second and a half of it into one pixel) and the engine draws it once, whole,
         through the film's own passes, while the loading word is up. Only before the opening film, once, and only when every body has landed; the film's own end puts the
         world back, and the film then stages everything from its first frame as it always did */
      preroll: function* (info) {
        if (!info || !info.intro || PRE55.done || !worldReady() || !FILMSAPI || !FILMSAPI.films) return;
        const X = FILMSAPI.films.open(OP55), cuts = ((F1.keysOf || {}).open || []).filter(k => k.cut).map(k => k.t).sort((a, b) => a - b);
        const lens = [yaw.position.clone(), yaw.rotation.y, pitch.rotation.x, camera.fov, camera.rotation.z];
        try {
          X.begin(null, null);
          /* FIRST EVERY CUT'S FIRST PICTURE, whole, and everything that shot has staged into one pixel (the engine's `'all'`): a cut is where a pause shows, so these come before
             anything else and are the ones a slow phone's time limit keeps. THEN each shot on its way, every second and a half, into one pixel: what a moving shot meets later (a
             car into the wet road's reflection 2.7 s into the first shot; a light switched on 4.7 s in) has then been drawn once in its own staging */
          const span = (i) => [cuts[i], i + 1 < cuts.length ? cuts[i + 1] : OP55.end], steps = [];
          for (let i = 0; i < cuts.length; i++) { const t = span(i)[0] + 0.04; steps.push([t], [t, 'all']); }
          for (let i = 0; i < cuts.length; i++) { const [t0, t1] = span(i); for (let t = t0 + 1.5; t < t1 - 0.05; t += 1.5) steps.push([t, 'all']); }
          /* (v34.0: they are drawn on the title now, while it is read; cut short there because he pressed START, they go on under the curtain from the step they stood at) */
          info.of = steps.length; let at = null;
          for (let j = info.from | 0; j < steps.length; j++) { const [t, all] = steps[j]; if (t !== at) { X.frame(t); at = t; PRE55.n++; } yield all; }
          PRE55.done = true;
        } finally {
          try { X.end(); } catch (err) { console.warn('preroll: the opening could not be put back', err); }
          if (kit && kit.focus) kit.focus(null, { secs: 0 }); if (kit && kit.grade) kit.grade(null, { secs: 0 }); if (kit && kit.bars) kit.bars(0);
          yaw.position.copy(lens[0]); yaw.rotation.y = lens[1]; pitch.rotation.x = lens[2]; camera.rotation.z = lens[4];
          if (camera.fov !== lens[3]) { camera.fov = lens[3]; camera.updateProjectionMatrix(); }
        }
      },
      /* (R109 and R157; the engine's hundred-and-eighth seam) THE SOFT FOCUS'S DEPTH FROM LIGHTER LEVELS. Its pass draws the whole scene a second time, at half the size, to read how far
         off each point is and nothing else. Build 157 stood the two people's 40,000-triangle bodies in for it and left it off: their hair's outline is another body's, millimetres off, and
         the picture showed it. Now each piece is drawn from a cut of ITSELF (b_world.js CUT55, tools/cutlists.mjs: a body of 294,000 triangles as 35,000 that stray half a millimetre
         from it), the level picked so that nothing strays by a whole pixel of that small picture, and put back exactly as it was */
      depthLod: (on) => cutDepth(on),
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      skyAt: () => worldSkyAt(),
      arrivals: ARRIVALS, keepIn: KEEP, grounds: GROUNDS, groundAt: flatGround, pileVia: PILE_VIA,
      get phase() { return phase; },
      /* (what the night left, the plan's 9.4: the endings and the knock's film read it as they begin) */
      ledger: () => [...play.found].filter(c => LEDGER.includes(c)),
      /* (a film's moment booking one of the ledger's letters: the mirror's catch missed, X) */
      night: (c) => { if (LEDGER.includes(c)) got(c); },
      setPhase, applyPhase,
      presets: PRESETS,
      /* (Spirit Vision opened or shut by the player: c_play.js onVision) */
      onVision,
      plan: { FL9, FL12, LOB, COR, BAYS, CAR, RIN, LB, DESK, BR, ST, STATION, SPOT, FILMPLACE, WORLD, ZSHARE },
      /* (the body probes' handle: feetscan, jointscan, clipscan, headturn read the cast and every person by it) */
      dbg: { cast, people, WORLD, F1, takes: TAKES, clocks: {}, fn: { lift: seatLiftOf, liftAt: SLIFT, rest, take, pose, hold, put, gaze, look: lookAt0, lookNow, doze: dozeF, stand: standF }, THREE, rooms: ROOMS, seat: SEAT55, beds: () => (BEDS.film ? Object.assign({}, BEDS.film) : null), bedSnd: BED_SND, hold: () => F1.hold || null,
        /* where the lens is and where it looks (a probe's read: the films' framing measured, never guessed) */
        cam: () => { camera.updateMatrixWorld(true); const e = camera.matrixWorld.elements;
          return [e[12], e[13], e[14], -e[8], -e[9], -e[10], camera.fov, camera.aspect].map(v => +v.toFixed(3)); } },
      info: () => ({ phase, mark: mark(), t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], until: +speak.until.toFixed(2),
                     pending: speak.pending ? speak.pending.name : null, applied: booted, busy: play.busy, decOpen, story: storySnap(), world: WORLD.state() }),
      sayLine, queueLine, queueFn, queueGap, dayClock, after,
      /* (M6: the exchange's live sounds, played inside a breath or DON'T MOVE while the film's clock stands: the play's own
         sound, which plays nothing for a sound not yet made) */
      sfx: sfx55, tv: tv55, letGoEnd,
      /* (whether the chapter was ever finished: the endings carry the night's game, so they cannot be skipped until it has
         been, as episode 3 chapter 5's films (the 41st seam's own rule)) */
      sealed: () => !!(ctx.sealedBefore && ctx.sealedBefore('e5c5')),
      /* (a probe's handle on the script as the chapter holds it) */
      script: { SECS, LINES, SAID, VOICED },
      films: FILMSAPI,
      hotspots: worldHotspots(hotspots),
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }
