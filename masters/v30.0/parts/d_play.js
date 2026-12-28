    /* ================================================================ THE FRAME, AND THE STAGE HANDED TO THE ENGINE
       (masters/v30.0/parts/d_play.js: PLAY's from M6; begun by WORDS as the skeleton's) */
    const wallClock = { t: 0 };
    let lastWall0 = 0, lastWall = 0, pausedAt = 0;

    /* the decision's anchor (the engine's pile): the one table still down, where Darren sets the amulet. The decision is
       opened by the confession's end (c_play.js confessed), never by walking up to it; the pile is live only while the
       question stands, so a decision stepped back from is opened again there */
    const INTERACT_R = 2.6;
    const PILE_POS = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const _ndc = new THREE.Vector3();
    const pileLive = () => decOpen && phase === 'ask';
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, PILE_POS.y + 1.0, PILE_POS.z).project(camera); }
    function pileInView() { if (!pileLive()) return false; const n = pileScreen(); return n.z < 1 && Math.abs(n.x) < 1.1 && Math.abs(n.y) < 1.1; }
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

    function snap() { return { phase, story: storySnap() }; }
    function restore() {}
    /* A SAME-CHAPTER REPLAY never runs build() again: everything a run changes is put back here (v8.1) */
    function reset() {
      phase = null; booted = false; dropTodo(); speakReset(); lineQ.length = 0; heard.clear();
      dayClock.t = 0; wallClock.t = 0; lastWall0 = 0; lastWall = 0; pausedAt = 0;
      storyReset(); worldReset();
    }

    /* what he cannot walk through: every solid of the place, a column from the floor (v5.03) */
    var BX52 = null;   // (each solid's box in the list the engine reads: var, so b_world.js's chairUp may ask before this part has run)
    function blockers() {
      const out = []; BX52 = new Map();
      for (const s of solids) { s.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(s); bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); BX52.set(s, bb); }
      return out;
    }
    /* (build 13) A SOLID TAKEN OFF THE FLOOR OR PUT BACK after the build (a chair put up on its table): its box in the engine's
       list changed in place (the engine reads the list itself, never a copy: main.js BLOCKERS); `gone` empties it (no point is
       in an empty box, and the engine passes empty ones by) */
    function reblock(s, gone) { const bb = BX52 && BX52.get(s); if (!bb) return;
      if (gone) { bb.makeEmpty(); return; }
      s.updateWorldMatrix(true, false); bb.setFromObject(s); bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); }

    function dispose() {
      alive = false;
      /* (R50, F1: the world's hook given back while it is the head) */
      if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR;
      flRestore(true);                                         // (the hands' root as the engine had it, his arms given back: c_play.js R17)
      const geos = new Set(), ms = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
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

    worldPhase('safe', false);
    return (S = {
      world, noteTex, blockers: blockers(),
      /* true only once every model is unpacked and every body that has landed is set up, so all of it is done under the
         curtain and warmed before the black lifts (episode 4 chapter 4's R51; v14.15) */
      ready: () => worldReady(),
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      skyAt: () => worldSkyAt(),
      arrivals: ARRIVALS, keepIn: KEEP, grounds: GROUNDS, groundAt: flatGround,
      get phase() { return phase; },
      setPhase, applyPhase,
      warmPhase: (p) => warm(String(p || 'close').split(':')[0]),      // (under Continue's card: seam 118)
      presets: PRESETS,
      /* (Spirit Vision opened or shut by the player: c_play.js onVision) */
      onVision,
      plan: { CAFE_IN, COUNTER, BENCH, TABLE, STREET, LANE, BUS, THAIRM, STATION, SPOT, FILMPLACE, WORLD },
      /* (the body probes' handle: feetscan, jointscan, clipscan, headturn read the cast and every person by it) */
      dbg: { cast, people, clocks: {}, fn: { rest, take, pose, hold, put, gaze, lieTake },
             /* (a probe holds the question back while it photographs the thread: thread.hold; nothing in play sets it) */
             thread,
             /* (build 13: the trains' clock in play, which a probe sets to photograph a train where it wants one) */
             mrt: mrt52 },
      info: () => ({ phase, mark: mark(), t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], until: +speak.until.toFixed(2),
                     pending: speak.pending ? speak.pending.name : null, applied: booted, busy: play.busy, decOpen, story: storySnap(), world: WORLD.state() }),
      sayLine, queueLine, queueFn, queueGap, dayClock, after,
      /* (a probe's handle on the script as the chapter holds it) */
      script: { SECS, LINES, SAID, VOICED },
      films: FILMSAPI,
      /* (v35.0, the hundred-and-eleventh seam, z_tail.js LIFE52) whom or what the films' focus goes to by name: one of the cast; his phone as it is held up; the cup, the amulet and Darren's phone on the table; the bin in the lane */
      filmHead: (n) => (cast[n] ? cast[n].group : n === 'phone' ? (phone2().visible ? phone2() : null) : n === 'cup' ? FILMPLACE.cups.at : n === 'amulet' ? [TABLE.x + 0.06, 0.78, TABLE.z + 0.04] : n === 'speaker' ? [TABLE.x + 0.1, 0.77, TABLE.z - 0.12] : n === 'bin' ? [0.35, GY_LANE + 1.1, LANE.z1 - 0.5] : null),
      /* (R63, R64: the bed a film hands its music to, and how far in: c_play.js HAND52, set by the films' tracks) */
      hand: HAND52,
      filmCut: (n, how) => { if (FACES52) FACES52.cut(n, how); if (how !== 'draw') return; lodTick(); peopleLevels(); if (FACES52) FACES52.mid(); },      // (a picture laid over a film, taken by another lens: whose face moves and who stands there whole is chosen anew by it)
      hotspots: worldHotspots(hotspots),
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }
