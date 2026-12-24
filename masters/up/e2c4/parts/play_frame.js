    /* ------------------------------------------------------------ hotspots
       Two, and both are the chapter's premise rather than scenery.
       THE RADIO is a press at his own lane: the proper words, said once, in
       the confusion — the thing option A does and the thing the case file
       says to do. It is the only way to bank the report before the decision.
       TRACK is a `dwell` spot (the eighteenth seam, v11.0) whose `pos` is
       MUTATED every frame onto the cyclist: the engine reads h.pos.x on the
       frame, so a moving hotspot is a moving object and nothing else. It is
       the drill the range spent an hour teaching — hold the shape in your
       sight — and the chapter's whole trick is that obeying it is safe. */
    const trackPos = { x: 0, y: 1.1, z: -45 };
    const hotspots = [
      /* v13.2, Chad: "remove the E to 'call radio' interaction, it is not
         needed. The other voicelines we have now from the other shooters are
         good enough." Lane five's shout and the tower's reply already say
         the target area is empty, which was the beat the radio existed to
         deliver; a second way to say it was a prompt to press, not a thing
         to find out. `n4report` and `t4roger` stay in the pack — deleting a
         recorded take to remove a prompt is a trade with no upside (v9.6). */
      /* v12.3: `markFar` 60, because the drill had no cue on screen at any
         distance the cyclist is ever at — the marker walk clips at 16 m and
         the thing crosses between 22 and 46 — while the badge was owned by
         the radio at half a metre. At thirty metres the diamond renders
         small and dim, which is the right weight for an aid on a ghost.
         `aim` is per-pass for the same reason PASS_Z and PASS_SPD are: at
         4.2 m/s the third pass crosses a fixed 0.10 rad cone in 0.93 s
         against a 1.2 s dwell, so a player holding the sight perfectly
         still could not complete it. The cone opens as the thing speeds up.  */
      { id: 'track', pos: trackPos, radius: 60, markFar: 60, nearR: 8, dwell: 1.2,   // v14.4: dims and shrinks with distance, as its comment says
        get aim() { return PASS_AIM[Math.min(PASS_AIM.length - 1, pass)]; },
        prompt: DATA.words.hotTrack, markY: 0.8,
        /* v14.4: AND NOT ONCE HE HAS FIRED. The gate said nothing about
           `shots`, and between rounds the thing is re-shown for 1.5 s and
           then rides its pass — a player lining each shot up holds the
           reticle inside the cone for far longer than the 1.2 s dwell. So
           the card could print BOTH 'Held it in your sight. Kept your
           lane.' and 'Fired at it.' about the same run: `bank()` dedupes by
           note and cannot see a contradiction. The marker goes away with
           the first round too, which is the honest signal. */
        enabled: () => (phase === 'confuse' || phase === 'moment') && cycOn && cyc.a > 0.3 && tracked < 1 && shots === 0,
        /* v14.4: AND ONLY A LOOK ANSWERS IT. `nearestHotspot` offers a
           dwell spot to a press as soon as the reticle is inside its own
           cone (v12.5), and `radius: 60` makes the distance test trivial —
           so one tap of E banked the award and skipped the 1.2 s hold the
           spot exists to measure. `byLook` is set by `dwellHotspots` only
           (v14.4, engine); returning false leaves the badge up, so a press
           does nothing visible rather than being silently eaten. */
        onInteract(h) { return (h && h.byLook) ? doTrack() : false; } },
    ];
    /* the drill obeyed: the shape held in the sight instead of answered */
    function doTrack() {
      if (tracked || shots > 0) return false;   // v14.4: not after a round
      tracked = 1;
      bank({ a: 3, note: DATA.words.noteTrack });
      if (kit) kit.haptic(40);
      return true;
    }

    /* ---------------------------------------------------------- per frame */
    function updateNotes(dt, t) {
      for (const r of rigs) if (r.mixer && r.group.visible) r.mixer.update(dt);
      /* ABOVE the guard, the v5.19 shape: a guard meant to own the POSES
         must not silently own the mix as well. */
      mixBeds();
      if (getState() !== 'play') { lastWall = 0; return; }
      const now = performance.now() / 1000;
      /* WALL TIME, for everything that MOVES. `dt` is clamped to 0.05 s, so
         a phone under twenty frames a second ran the flare, the trolley and
         the cyclist at half speed or less — and it is hottest exactly when
         the chapter is busiest (v9.3's clock-mismatch law). The chapter's
         own clock has been on wall time since v7.1; these three were not. */
      const wdt = lastWall ? Math.min(0.5, now - lastWall) : 0.016;
      if (lastWall) dayClock.t += wdt;
      lastWall = now;
      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }
      flareFrame(wdt); moverFrame(wdt); cycFrame(wdt);
      /* the moving hotspot rides the thing it is on */
      trackPos.x = cyc.group.position.x; trackPos.z = cyc.group.position.z;
      /* THE WALK TO THE LINE, and reaching it is what ends it — the lane,
         not a button (v8.7's bed zone).

         v12.2: this used to read `phase === 'line' && drawn && ...`, and
         `drawn` only became true when the player found the ammo point's
         hotspot and pressed it. So a player who walked straight to lane six —
         which is what the objective's waypoint was pointing at as soon as he
         had his kit, and the only thing on a range anyone wants to do —
         arrived at the firing point and NOTHING HAPPENED: no load drill, no
         serial, no tower, and a rifle that could not fire either, because
         `weaponAvail()` was false with nothing in the hand slot. One
         conjunct, and it gated the whole chapter. It is gone with the beat
         it belonged to, and ZONE_R is both the circle drawn on the ground
         and the radius tested, so what is shown and what fires cannot drift
         apart (v8.7's law). */
      drawZone();
      const offLine = Math.hypot(yaw.position.x - LINE_ZONE.x, yaw.position.z - LINE_ZONE.z);
      if (phase === 'line' && offLine < ZONE_R) reachedLine();
      /* v14.3: THE TRIGGER IS DEAD UNTIL HE IS ON HIS LANE, and the HUD says
         so. DERIVED here rather than set by a phase (the v11.6 law): a
         resume, a replay, a reset or a cutscene that puts him somewhere else
         all land on the right answer on the next frame, because there is no
         stored flag to leave behind. `blockNow` only exists so the verb is
         called on a CHANGE - it paints a class and would otherwise run sixty
         times a second for nothing. */
      const wantBlock = (!kit || !kit.weaponBlock) ? null
        : (phase === 'line' || offLine > FIRE_R) ? DATA.words.noFire : null;
      if (wantBlock !== blockNow) { blockNow = wantBlock; kit.weaponBlock(wantBlock); }
      if (phase === 'moment') momentT += wdt;
      runTodo(); runSpeak(); runQueue();
    }
    /* the marker on the ground out in the target area, while the decision is
       open: the one thing on the screen that says where it is standing */
    function updatePile(t) {
      if (getState() === 'cine') { pileRing.visible = false; return; }
      const on = phase === 'decide';
      pileRing.visible = on;
      pileRing.material.opacity = on ? 0.30 + 0.22 * Math.sin(t * 3.1) : 0;
    }
    function updateFire(t) {
      /* the tower's lamp is the only steady light on the line; the flare is
         driven by its own frame. A faint sway so the range is never static. */
      lineFill.intensity = 0.5 + Math.sin(t * 0.7) * 0.06;
      if (cyc.a > 0) cycGlow.intensity = 2.6 * cyc.a * (0.85 + 0.15 * Math.sin(t * 2.3));
    }
    function updateSlow() {}

    /* ---------------------------------------------------------- lifecycle */
    function snap() {
      return { cyc: { x: cyc.group.position.x, y: cyc.group.position.y, z: cyc.group.position.z,
                      ry: cyc.group.rotation.y, a: cyc.a, on: cycOn },
               mover: { x: mover.group.position.x, t: MOVER.t, on: MOVER.on, down: mover.down },
               flare: { on: flareOn, t: flareT, life: flareLife, i: flare.intensity,
                        x: flare.position.x, y: flare.position.y },
               targets: statics.concat(popups, far, [mover]).map(x => x.down) };
    }
    function restore(s) {
      if (!s) return;
      cyc.group.position.set(s.cyc.x, s.cyc.y, s.cyc.z); cyc.group.rotation.y = s.cyc.ry;
      cycOn = !!s.cyc.on; cycAlpha(s.cyc.a || 0); cycWant = cyc.a;
      mover.group.position.x = s.mover.x; MOVER.t = s.mover.t; MOVER.on = !!s.mover.on; mover.set(!!s.mover.down);
      /* v14.4: AN ENDING DOES NOT HAND THE FLARE BACK. `snapWorld` takes
         this snapshot on the FIRST frame of an outcome scene — i.e. at the
         decision, where a flare is always burning — and then all four
         scenes deliberately tween that light to nothing (scArc over 14 s,
         scCloser over 16, scFire from 9, scRun over 8), because a flare
         that has burnt out is what "the dawn" in `n4dawn` is said over.
         Putting `s.flare.i` back re-lit the range at 260 the instant
         `cineEnd` ran, behind a card the player reads over the night, with
         no flare in the sky to explain it — and `flareBall.material.opacity`
         is not in the snapshot, so the light had no source object either.
         The film's restore is a different thing and keeps the old path:
         there the phase is still 'line' and the flare it fired on screen is
         genuinely still burning into play. */
      const ending = phase === 'decide';
      if (ending) {
        flareOn = false; flareT = 0; flareLife = 0;
        flare.intensity = 0; flareBall.material.opacity = 0;
      } else {
        flareOn = !!s.flare.on; flareT = s.flare.t; flareLife = s.flare.life;
        flare.intensity = s.flare.i;
      }
      flare.position.x = s.flare.x; flare.position.y = s.flare.y;
      flareBall.position.copy(flare.position);
      const all = statics.concat(popups, far, [mover]);
      if (s.targets) for (let i = 0; i < all.length; i++) all[i].set(!!s.targets[i]);
      /* and the SKY follows it, deliberately. `dayNow` is still FLARE when a
         scene ends (no outcome scene calls `kit.daylight`), so with the
         flare out this hands the chapter's own night back in one step — at
         `endFade` 1, under the black, before the 520 ms dissolve. A burnt
         out flare leaving night is the whole point of the beat; the card
         then rises over the night, which is what `clearCineFade` says it is
         for. */
      if (kit) { if (kit.daylight) kit.daylight(flareOn ? FLARE : null, 0); if (kit.weaponOut) kit.weaponOut(null); }
      filmKit.visible = false;   // the film borrowed it; play never has it
      mixBeds();
    }
    /* a replay starts the night again: the flare out, the rail still, the
       thing gone, the receipts spent, the kit back at the ammo point
       (the v8.1 / v8.2 / v8.7 / v9.2 / v9.5 law, a sixth time) */
    function reset() {
      dropTodo(); speakReset(); lineQ.length = 0;
      booted = false; dayClock.t = 0; lastWall = 0;
      flareOn = false; flareT = 0; flareLife = 0; flare.intensity = 0;
      flare.position.set(HIS.x, 46, -72); flareBall.position.copy(flare.position); flareBall.material.opacity = 0;
      /* v13.2: the smoke column is run state — a replay must not open with
         the last run's trail hanging in the sky (the v8.1 law, an eighth
         time). The light and the ball go back to their burst colours too,
         or a replay's first burst would be red. */
      trailClear(); flareHeadK = 1; flare.color.copy(FLARE_WHITE);
      flareBall.material.emissive.set(0xfff0c0); flareBall.material.color.set(0xfff6e0);
      MOVER.on = false; MOVER.t = 0; MOVER.dir = 1; mover.group.position.x = MOVER.x0; mover.set(true);
      /* v13.0: DOWN, all of them — item 17's rule holds from the first frame
         of the chapter, not only between waves. (`far` is scenery and is what
         `set(true)` has always left it as.) */
      for (const t of statics.concat(popups, far, [mover])) { t.hit = false; t.set(true); }
      cycEnd(); cyc.group.position.set(0, 0, -45); cyc.group.rotation.y = -Math.PI / 2; cyc.group.scale.setScalar(1);
      pass = 0; cycT = 0; cycStopped = false; shots = 0; tracked = 0;
      momentT = 0; bellDone = false; hot = false; serial = 0; hits = 0; early = 0; ending = false;
      /* v12.3: the accumulated LOOK is run state too. `dwellT` is the
         engine's counter on the chapter's own hotspot object, and reset()
         left it wherever the last run stopped — so a player looking at the
         thing when the bell rang banked the tracking award a few frames
         into the replay, for a look he had not taken (the v8.1 / v8.2 /
         v8.7 / v9.2 / v9.5 law, a seventh time). */
      for (const h of hotspots) { h.dwellT = 0; h.done = false; }
      filmKit.visible = false;
      mixBeds();
      if (kit) {
        kit.objective(null); kit.timer(null); kit.waypoint(null); kit.presence(0);
        kit.daylight(null, 0); kit.decisionClock(0); kit.setPhase(null);
        if (kit.hurt) kit.hurt(null); if (kit.root) kit.root(false);
        if (kit.torchOn) kit.torchOn(false);
        if (kit.weaponOut) kit.weaponOut(null);
        if (kit.ammo) kit.ammo(DATA.weapon.rounds, DATA.weapon.mags);
        /* v14.3: and the fire rule. It is re-derived on the next frame, but
           the CACHE has to go with it or the first frame of a replay would
           think the engine already knows (the v8.1 law, an eighth time). */
        if (kit.weaponBlock) kit.weaponBlock(null);
      }
      blockNow = null;
      phase = 'line';
    }
    function blockers() {
      const out = [];
      const solid = (o, pad = 0.14) => {
        o.updateWorldMatrix(true, false);
        const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad);
        bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb);
      };
      for (const s of solids) solid(s);
      for (const b of boxes) out.push(b);
      for (const b of treeBlockers) out.push(b);
      /* the men on the line: a column each, so nobody walks through a firer */
      for (const m of lineMen.map(x => ({ x: x.group.position.x, z: x.group.position.z })).concat([SAFETY]))
        out.push(new THREE.Box3(new THREE.Vector3(m.x - 0.45, 0, m.z - 0.45),
                                new THREE.Vector3(m.x + 0.45, 1.8, m.z + 0.45)));
      return out;
    }
    function dispose() {
      alive = false;
      if (treeStand) treeStand.userData.disposeTrees?.();
      const geos = new Set(), mats = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
      });
      scene.remove(world);
      for (const o of owned) { o.parent?.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const r of rigs) r.mixer?.stopAllAction();
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const t of madeTex) t?.dispose?.();
      world.clear();
      S = null;
    }

    /* v8.0's law: a chapter RECORDS what it wants warm; the pack loader
       drains the set when the bytes land. Every line a hotspot or a phase
       can ask for on its first press has to be in here, or the first press
       is silent by construction. */
    if (warmSounds) warmSounds(['n4pro2', 't4load', 't4ready',
                                't4fire1', 't4fire2', 't4fire3', 't4cease', 't4who', 't4neg',
                                'e4wait', 'b4stag', 'b4there', 'b4float', 'n4notarget', 'n4back',
                                'rangepa', 'rifleshot', 'riflecock', 'flarepop', 'flarelaunch', 'targethit',
                                /* v13.0: the sting on the frame the cyclist is SEEN and the three
                                   shouts that land on it — all four are first-press sounds in the
                                   strictest sense: they play once, on one frame, and a cold one
                                   would simply be silent (the v8.0 law). */
                                'stingcyc', 'b4cyc', 'k4cyc', 'r4cyc',
                                /* v12.3: `hudlock` is the arrival at the lane, and it is the
                                   FIRST world sound the chapter asks for — the engine warms its
                                   own HUD cues but this one is played through `worldSfx`, so
                                   nothing decoded it and the one time it fires was silent
                                   (the v8.0 law, a fourth time). */
                                'targetfall', 'bikebell', 'ghostlaugh', 'hudlock']);

    const readyAt = performance.now();
    return (S = {
      world, noteTex: null, blockers: blockers(),
      ready: () => (safety.ready && towerMan.ready && lineMen.every(m => m.ready) && cyc.ready && truckReady)
                   || performance.now() - readyAt > 20000,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => pileRing.material.opacity },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: lineFill,
      get noteStorm() { return 1; },
      set noteStorm(v) {},

      /* v12.0 rifle mode: what a round can hit, and what a round did */
      shootables, onShot,

      // the chapter's own, for the scenes and the probes
      HIS, BUD, SAFETY, TOWER, AMMO, RANGE, LANE, PILE_POS,
      buddy, safety, towerMan, lineMen, cyc, cycGlow, flare, flareBall, lineFill,
      statics, popups, far, mover, MOVER, rail, berm, lanes,
      cycStart, cycEnd, cycAlpha, flareUp, flareDown,
      /* v13.0: the film draws the same climb play draws (`flareFrame` never
         runs under a cutscene), so it borrows the arc rather than copying it */
      flarePlace, flareClimb, FLARE_RISE, FLARE_FROM,
      setMover: (on) => { MOVER.on = !!on; },
      /* the film and the scenes drive the burn themselves: updateNotes
         returns early when the state is not `play`, so flareFrame does not
         run under a cutscene and a flare left to the frame would hang */
      setFlare: (v) => {
        /* the film's own burn. It also has to age the smoke the climb laid
           down, because a cutscene never reaches `flareFrame`; and the light
           goes back to WHITE here, since the film bursts by calling this. */
        if (v > 0) { flareHeadK = 1; flare.color.copy(FLARE_WHITE); flareBall.material.emissive.set(0xfff0c0); flareBall.material.color.set(0xfff6e0); }
        flare.intensity = v; flareBall.material.opacity = Math.min(1, v / 260); flareBallSize();
        trailTick();
      },
      trailClear,
      /* what the smoke column actually IS on the frame, so "there is a trail"
         is a number a probe can read rather than a claim (v5.29's
         `seatStats()` move) */
      trailInfo: () => {
        const live = trail.filter(p => p.m.visible && p.m.material.opacity > 0.02);
        return { live: live.length,
                 lo: live.length ? +Math.min(...live.map(p => p.m.position.y)).toFixed(1) : 0,
                 hi: live.length ? +Math.max(...live.map(p => p.m.position.y)).toFixed(1) : 0 };
      },
      FLARE, FLARE_CLIMB, filmKit, truck,
      sayLine, after, dayClock, bank,
      get phase() { return phase; },
      setPhase, applyPhase, beginSerial, beginStag, beginConfuse, beginMoment, openDecision,
      /* v14.4: `sightDone` is on the record because the confusion's reveal
         is now owed by two different paths, and "it ran exactly once" is a
         claim a probe should be able to read (v5.29's `seatStats()` move). */
      lookInfo: () => ({ phase, serial, hits, hot, early, shots, tracked, sightDone,
                         pass, cycOn, cycA: +cyc.a.toFixed(2),
                         cyc: { x: +cyc.group.position.x.toFixed(2), z: +cyc.group.position.z.toFixed(2) },
                         flare: { on: flareOn, t: +flareT.toFixed(1), i: +flare.intensity.toFixed(0) },
                         mover: { on: MOVER.on, x: +mover.group.position.x.toFixed(2) },
                         obj: kit && kit.getPhase ? kit.getPhase() : null }),
      speakInfo: () => ({ t: +dayClock.t.toFixed(2), until: +speak.until.toFixed(2),
                          pending: speak.pending ? speak.pending.name : null, queued: lineQ.length }),
      ambient: () => ({ beds: DATA.ambience.beds.map(b => [b[0], +b[1].toFixed(3)]),
                        trees: TREE_AT.length, targets: statics.length + popups.length + far.length + 1 }),
      updateNotes, updatePile, updateFire, updateSlow,
      setNoteTexture() {},
      snap, restore, reset, dispose,
      hotspots
    });
  }

