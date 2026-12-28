    /* ================================================================ THE FRAME, AND THE STAGE HANDED TO THE ENGINE
       (masters/v32.0/parts/d_play.js; from episode 5 chapter 3's) */
    const wallClock = { t: 0 };
    let lastWall0 = 0, lastWall = 0, pausedAt = 0;

    /* the decision's anchor (the engine's pile): where Ryan has stopped, the question opened as THE TURN's film ends
       (c_play.js turnBegin), never by walking up to it; the pile is live only while the question stands, so a decision
       stepped back from is opened again there (a press on Ryan) */
    const INTERACT_R = 12;
    const PILE_POS = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const _ndc = new THREE.Vector3();
    const pileLive = () => decOpen && phase === 'turn';
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, PILE_POS.y + 1.5, PILE_POS.z).project(camera); }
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
    var BX54 = null;   // (each solid's box in the list the engine reads: var, so an earlier part may ask before this one has run)
    function blockers() {
      const out = []; BX54 = new Map();
      /* (a solid taken off the floor before this list is made, put below it at -5 (the nine's own, until each stands), is
         no column: read as one it stood 1.4 m tall where it had been: episode 5 chapter 3's build 9) */
      for (const s of solids) { s.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(s);
        if (bb.max.y < 0) bb.makeEmpty(); else { bb.expandByScalar(0.14); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); }
        out.push(bb); BX54.set(s, bb); }
      /* THE ROAD'S EDGES (b_world.js edgeCols): each a column of its own, square to the world, a row of them along the curve */
      for (const [x, z, h] of edgeCols) out.push(new THREE.Box3(new THREE.Vector3(x - h, 0, z - h), new THREE.Vector3(x + h, 2.2, z + h)));
      return out;
    }
    /* A SOLID TAKEN OFF THE FLOOR OR PUT BACK after the build (each of the nine's own, as it walks): its box in the engine's
       list changed in place (the engine reads the list itself, never a copy: main.js BLOCKERS); `gone` empties it (no point is
       in an empty box, and the engine passes empty ones by) */
    function reblock(s, gone) { const bb = BX54 && BX54.get(s); if (!bb) return;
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

    worldPhase('in', false);
    return (S = {
      world, noteTex, blockers: blockers(),
      /* true only once every model is unpacked and every body that has landed is set up, so all of it is done under the
         curtain and warmed before the black lifts (episode 4 chapter 4's R51; v14.15) */
      ready: () => worldReady() && filmsKept() && facesStand() && (!HIMSKN54 || HIMSKN54.ready()),       // (v35.0: and the endings' ways worked out: c_yfilm.js filmsKept)
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => 0 },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      skyAt: () => worldSkyAt(),
      arrivals: ARRIVALS, keepIn: KEEP, grounds: GROUNDS, groundAt: flatGround, pileVia: PILE_VIA,
      get phase() { return phase; },
      setPhase, applyPhase,
      warmPhase: (p) => warm(String(p || 'in').split(':')[0]),      // (under Continue's card: seam 118)
      presets: PRESETS,
      /* (Spirit Vision opened or shut by the player: c_play.js onVision) */
      onVision,
      plan: { RD, RS, XS, WORLD_AT, STATION, SPOT, WORLD, HILLTOP, CROWN, roadAt, roadPos, roadNear, yawIn, yawOut, faceIn, faceOut },
      /* (the body probes' handle: feetscan, jointscan, clipscan, headturn read the cast and every person by it) */
      dbg: { him: () => (HIM54 ? HIM54.state : null), cast, people, clocks: { end: () => END54 }, fn: { rest, take, pose, hold, put, gaze, inBreath, lookInBranches }, lead, FOL, IN, HV, THREE, sight: SV54, roadPos, RS, rails: rgDbg, ghosts: { soldier: SOLDIERS[0].P, pontianak: PONTI.P, redlady: LADY.P }, road: { trees: ROADTREES, bush: ROADBUSH },
        /* where the lens is and where it looks (a probe's read: the films' framing measured, never guessed) */
        cam: () => { camera.updateMatrixWorld(true); const e = camera.matrixWorld.elements;
          return [e[12], e[13], e[14], -e[8], -e[9], -e[10], camera.fov, camera.aspect].map(v => +v.toFixed(3)); } },
      info: () => ({ phase, mark: mark(), t: +dayClock.t.toFixed(2), queued: lineQ.length, heard: [...heard], until: +speak.until.toFixed(2),
                     pending: speak.pending ? speak.pending.name : null, applied: booted, busy: play.busy, decOpen, story: storySnap(), world: WORLD.state() }),
      sayLine, queueLine, queueFn, queueGap, dayClock, after,
      /* (a probe's handle on the script as the chapter holds it) */
      script: { SECS, LINES, SAID, VOICED },
      films: FILMSAPI,
      /* (every shot of the opening drawn once under the curtain, so that no cut is the first time a phone draws from there; it waits till everybody it has in it stands, and is done once) */
      preroll: (() => { let done = false; const all = () => worldReady() && facesStand() && (!HIMSKN54 || HIMSKN54.ready()); return function* (info) { if (done || !info || !info.intro) return; for (let n = 0; !all() && n < 600; n++) yield; if (!worldReady()) return; done = true; yield* ctx.rollShots('intro', FILMSAPI.films.open(OP54), OP54.end); }; })(),
      /* (v35.0, the hundred-and-eleventh seam: the close pictures laid over the opening, z_tail.js LIFE54) whom such a picture is of; and as each is drawn, everybody's body is chosen by ITS lens (v26.5: the full one near it) */
      filmHead: (n) => (cast[n] ? cast[n].group : null),
      filmHim: (on, t) => { if (HIM54) HIM54.filmHim(on, t); },      // (v35.0, seam 122: Master Zavier stood where the film's own eyes are, for a picture that is not his eyes: c_zzahim.js)
      filmCut: (() => { const v = new THREE.Vector3(), out = [], seen = new Set(); return (n, how) => { faceCut54(n, how); if (how === 'on') seen.clear(); if (how !== 'draw') return; lodTick();
        /* (through so long a lens everybody within six metres reads as near: only whoever stands in that picture is given a full body, and keeps it while it lasts; the others keep the one they have) */
        const th = Math.tan((camera.fov || 72) * Math.PI / 360), tw = th * camera.aspect; out.length = 0;
        for (const P of people) { if (!P.ready || P.driver || P.force != null || !P.group.visible || seen.has(P)) continue; const g = P.group.position, d = -v.set(g.x, g.y + 1.2, g.z).applyMatrix4(camera.matrixWorldInverse).z; if (d > 0.3 && Math.abs(v.x) < d * tw + 0.35) { seen.add(P); continue; } P.force = Math.max(1, P.lvNow); out.push(P); }
        peopleLevels(); for (const P of out) P.force = null; faceMid(); if (HIM54) HIM54.drawn(); }; })(),
      hotspots: worldHotspots(hotspots),
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }
