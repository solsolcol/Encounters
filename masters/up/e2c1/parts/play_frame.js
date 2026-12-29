    /* --------------------------------------------------------- hotspots */
    const seen = new Set();
    /* v7.5 put a hotspot on the toilet door, because the leaf read as a wall
       and Chad got stuck behind it. v8.9 removes the hotspot instead of
       teaching the player to use it: the door simply stands open (see
       `DOOR_PLAY` above), so walking in and out needs no interaction at all —
       which is what he asked for, and is one fewer thing between him and the
       three things in that block he is actually meant to look at.
       v9.1 removes the ENTRANCE hotspot too, with the entrance itself (Chad:
       "remove the dark red corridor and the corridor interaction since it
       looks useless and pointless"). It offered a prompt and answered it by
       returning false — a thing to walk up to that does nothing — and the
       −z wall is solid now, so there is nothing there to ask about. */
    const hotspots = [
      /* the anchors sit at EYE height: a hotspot must be on screen to be offered, and a
         doorway's floor point is 44° under the lens from a metre away — outside the view */
      { id: 'shower', pos: { x: DOOR_WC.x + 0.4, y: 1.0, z: R.z + 2.2 }, radius: 2.6, prompt: DATA.words.hotShower,
        enabled: () => phase === 'free',
        onInteract() { seen.add('shower'); return sayLine('n1shower'); } },
      /* v8.0: every one of these went through `castSay`-shaped code that
         started the talk take BEFORE knowing whether the line would play, and
         hung its tail on `setTimeout` rather than the day clock. The take now
         rides the line's own `onStart`, so a held line brings its animation
         with it and a refused one moves nothing. */
      { id: 'buddy', pos: { x: -3.05, y: 1.3, z: 1.15 }, radius: 2.2, prompt: DATA.words.hotBuddy,
        enabled: () => phase === 'free' && buddy.group.visible,
        onInteract() {
          seen.add('buddy');
          return castSay(buddy, 'b1day', 'Talk_with_Hands_Open', 'Idle_9');
        } },
      /* v9.6: the NOTICE BOARD hotspot is gone — Chad: "it doesnt really add
         anything spiritual." It was the one interaction in the bunk that was
         pure barracks furniture (next week's live firing), and this episode's
         rule since v9.5 is that every beat earns its place by pointing at the
         haunting. The board still hangs on the wall; you just cannot ask it
         anything. `k1board` and `n1board` stay in the pack and the registry —
         nothing else names them, and deleting a recorded take to remove a
         prompt is a trade with no upside.
         The bunkmate no longer waits on it either: his line was gated on
         `seen.has('board')`, which with the board gone would have locked him
         out of the chapter entirely. */
      { id: 'bunkmate', pos: { x: 1.75, y: 1.3, z: -3.15 }, radius: 2.0, prompt: DATA.words.hotBunkmate,
        enabled: () => phase === 'free' && bunkmate.group.visible,
        onInteract() {
          seen.add('bunkmate');
          return castSay(bunkmate, 'k1three', TALK_NOSL, 'Idle_9');
        } }
    ];

    /* v9.6: a scene may hand one sleeper a different take. `at` is a hard cut
       (a sleeping man changing posture has no blend to make), and the rate is
       the man's own unless one is named. */
    function sleepTake(rig, name, rate, ease) {      // (v35.0) `ease`: seconds he takes to stir into it, on a man the film is looking at
      if (!rig || !rig.acts) return false;
      const nx = rig.acts[name];
      if (!nx) return false;
      propOff(rig);
      const was = ease ? Object.values(rig.acts).find(a => a !== nx && a.isRunning()) : null;
      for (const k in rig.acts) if (rig.acts[k] !== nx && rig.acts[k] !== was) rig.acts[k].stop();
      nx.reset();
      nx.setEffectiveTimeScale(rate || rig.rate || 0.85);
      nx.play();
      if (was) nx.crossFadeFrom(was, ease, false);
      rig.mixer.update(0.001);
      propUp(rig);
      return true;
    }
    /* and every man back on the take he was declared with — called by
       `restore()` when a cutscene ends and by `reset()` on a replay */
    function sleepTakeReset() {
      for (const rig of sleepRigs) sleepTake(rig, rig.take, rig.rate);
    }

    /* ------------------------------------------------------ per frame --- */
    const _v = new THREE.Vector3();
    function updatePile(t) {
      if (getState() === 'cine') { pileRing.visible = false; zone.visible = false; return; }
      const near = THREE.MathUtils.clamp((6 - pileDist()) / (6 - INTERACT_R), 0, 1);
      pileRing.visible = near > 0.01 && phase !== 'lightsout';
      pileRing.material.opacity = near * (0.62 + 0.38 * Math.sin(t * 2.6)) * (abed() ? 0.7 : 0.45);
      drawZone();
    }
    /* v8.7: the glow breathes and the radar sweeps. WALL TIME drives both —
       not the frame count (which stutters) and not the world clock (which a
       cutscene or a slow box can stretch) — so the sweep runs at one real
       speed on every device. Three bands a third of a period apart means one
       is always on its way out; each eases from the centre and fades as it
       widens, which is what stops it reading as a ring that restarts. */
    const WAVE_SECS = 2.1;
    let flareAt = 0;
    function drawZone() {
      const on = zoneOn();
      if (zone.visible !== on) zone.visible = on;
      if (!on) return;
      const now = performance.now() / 1000;
      zoneFlare = Math.max(0, 1 - (now - flareAt) / 0.7);
      const br = 0.5 + 0.5 * Math.sin(now * 2.0);           // the slow breath
      zoneFill.material.opacity = 0.50 + 0.16 * br + 0.30 * zoneFlare;
      zoneRim.material.opacity = 0.70 + 0.28 * br + 0.9 * zoneFlare;
      for (let i = 0; i < WAVES; i++) {
        const k = (((now / WAVE_SECS) + i / WAVES) % 1);    // 0..1, one full sweep
        const e = k * (2 - k);                              // ease out: fast away, settling at the rim
        zoneWaves[i].scale.setScalar(Math.max(0.001, 0.06 + 0.94 * e));
        // up quickly out of the centre, then away to nothing at the edge
        zoneWaves[i].material.opacity = 0.75 * Math.min(1, k * 6) * (1 - k) * (1 - k);
      }
    }
    /* WHEN the bed is a place to get to: on arrival, when the section has
       been sent back to it, and once lights out has been called for. The
       minigame's own phase turns it off — the overlay owns the screen. */
    function zoneOn() {
      if (phase === 'arrive') return !arrivedAt;
      if (phase === 'standby') return true;
      if (phase === 'free') return freeWarned;
      return false;
    }
    /* ------------------------------------------------- v9.2 · the camp outside
       Chad: "Maybe ambient sound effects are other platoons marching
       outside." There are two halves to that and they are different things.

       THE BED is `campamb`, and what it is keyed to is `outK` — 0 at his own
       bed, 1 once he is out on the square. The ramp runs from the balcony
       door to the far side of the balcony rather than from the bunk's middle,
       because that is where the room stops: past BALC.x0 there is no wall
       between him and the camp. mixBeds() is called only when outK has
       actually moved a hundredth, because the mix is rewritten into
       DATA.ambience.beds and the engine's ambient frame re-asserts every
       declared volume every frame — writing the same numbers on every one of
       them would be work for nothing.

       THE PLATOON is `platoonmarch`, a 16-second pass-by: measured, it swells
       from -63 dBFS to -32 at six seconds and recedes to -71, which is a
       body of men marching past a long way off rather than a loop of boots.
       So it is fired as an EVENT, not laid in as a bed — occasionally, at a
       distance, louder when he is outside where he could actually hear it.
       It runs only in the DAY's phases: nobody marches a platoon at three in
       the morning, and the night belongs to the shower and to her.

       The interval is dealt from the chapter's own stream so a run is
       reproducible, and `marchAt` is stated in `dayClock` — which means
       reset() must clear it, the v8.1/v8.2/v8.7 law a fourth time. */
    const PLATOON_GAP = [46, 82];        // seconds between pass-bys
    let marchAt = 0, marchSeed = 7, marchN = 0;
    const DAY_PHASE = { arrive: 1, fallin: 1, punish: 1, standby: 1, standbybed: 1, free: 1 };
    function marchRand() {               // a deterministic stream, not Math.random
      marchSeed = (marchSeed * 1664525 + 1013904223) >>> 0;
      return marchSeed / 4294967296;
    }
    function ambientTick() {
      /* how far out of the room he is: 0 inside, 1 on the square */
      const k = Math.max(0, Math.min(1, (yaw.position.x - (R.x - 1.5)) / (BALC.x1 - (R.x - 1.5))));
      if (Math.abs(k - outK) > 0.01) { outK = k; mixBeds(); }
      if (!DAY_PHASE[phase]) { marchAt = 0; return; }
      if (!marchAt) { marchAt = dayClock.t + 16 + marchRand() * 14; return; }
      if (dayClock.t < marchAt) return;
      /* worldSfx hands back null when the sample has not decoded; try again
         shortly rather than losing the pass-by (the v8.0 law) */
      if (worldSfx && worldSfx('platoonmarch', 0.34 + 0.40 * outK)) {
        marchN++;
        marchAt = dayClock.t + PLATOON_GAP[0] + marchRand() * (PLATOON_GAP[1] - PLATOON_GAP[0]);
      } else marchAt = dayClock.t + 1.5;
    }

    /* the day's watchers, on the chapter's own clock */
    let dayLast = 0, lastFreeze = 0;
    function updateDay() {
      if (getState() !== 'play') { dayLast = 0; return; }
      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }
      /* WALL time, not the frame's dt: the engine clamps dt to 0.05 s, so on a
         box drawing one frame a second a chapter clock on dt would run at a
         twentieth of real time (the probe found it: 3.4 s of day took 68 s).
         Capped at half a second a frame so a stalled tab never skips a beat. */
      const now = performance.now() / 1000;
      const d = dayLast ? Math.min(0.5, now - dayLast) : 0;
      dayLast = now;
      dayClock.t += d;
      /* v8.6: models arrive async long after build(), so the freeze is
         re-applied rather than done once — and only in PLAY, never under a
         cutscene, which owns the world (see freezeStatic). */
      if (dayClock.t > 2 && !frozen) freezeStatic(true);
      else if (frozen && dayClock.t - lastFreeze > 6) { lastFreeze = dayClock.t; refreeze(); }
      runTodo();
      runTweens(d);
      marchTick(d); crowdMarchTick(d);      // v8.2: the section, on real legs
      runSpeak();                 // v8.0: a held line, the moment its bytes land
      runCount();                 // v9.5: the count-off, paced by its own lines
      ambientTick();              // v9.2: the camp outside, and the platoons in it
      ghostWCTick();              // v9.6: the man standing in the shower, before three o'clock
      /* v7.2: reaching the bed used to fire the whistle on the same frame as
         his "That's mine. Bed one." — the line lands first now, then the
         whistle, then the sergeant */
      if (phase === 'arrive' && pileDist() < ZONE_R && !arrivedAt) {
        arrivedAt = dayClock.t;
        reachedBed('arrive');
        after(2.6, () => { if (phase === 'arrive') beginFallIn(); });
      }
      else if (phase === 'fallin' && yaw.position.x > LINE_X) onTheLine();
      /* v8.7 (Chad): "the player must tap on his bed to officially begin and
         trigger the standby bed minigame". Reaching the circle no longer
         STARTS it — it confirms the arrival and hands the player the press.
         Walking back from the balcony used to open a timed reaction test
         before anyone had looked up. */
      else if (phase === 'standby' && pileDist() < ZONE_R && !stoodBy) { stoodBy = true; reachedBed('standby'); }
      else if (phase === 'free' && freeTimer && !freeWarned && freeTimer.left() <= FREE_WARN) {
        freeWarned = true;
        if (kit) { kit.objective(DATA.words.objWarn, { complete: false }); kit.waypoint({ x: PILE_POS.x, y: 1.0, z: PILE_POS.z }); }
      }
    }
    function updateNotes(dt, t) {
      frameDt = dt;                 // v9.3: the march compensates against it
      updateDay();
      /* the CLOCKS run in every state (v5.19): a cutscene owns the poses,
         never the mixers */
      for (const r of [sergeant, buddy, bunkmate, encik, ghostFig, ghostLine, ghostWC]) if (r.mixer && r.group.visible) r.mixer.update(dt);
      for (const r of sleepRigs) if (r.mixer && sleeperRoot.visible) { propOff(r); r.mixer.update(dt); if (r.ready) propUp(r); }
      for (const f of fans) f.rotation.y += dt * 7.5 * fanSpeed;
      sqFurnitureTick(t, nightK);      // v9.3: the square's lamps and its flags
      if (showerOn || showerTail > 0) {
        if (!showerOn) { showerTail = Math.max(0, showerTail - dt); streak.material.opacity = 0.7 * showerTail / 0.55; if (!showerTail) water.visible = streak.visible = puddle.visible = splash.visible = false; }
        streakTex.offset.y -= dt * 1.6;
        const a = waterGeo.attributes.position.array;
        for (let i = 0; i < WATER_N; i++) {
          let y = a[i * 3 + 1] - dt * (3.6 + (i % 5) * 0.35);
          if (y < 0.02) y = showerOn ? 2.1 - Math.random() * 0.1 : showerTail > 0 ? -1 : Math.random() * 2.1;
          waterPut(i, y);
        }
        waterGeo.attributes.position.needsUpdate = true;
        splashT += dt; splashPut(); splashGeo.attributes.position.needsUpdate = true;
      }
      if (ferryRoot.visible) ferryTick(dt);
      if (jettyRoot.visible) { jettyWalk(dt); if (jettySea) jettySea.tick(dt); }
      crowdTick(dt);
      if (getState() === 'cine') return;
    }
    function updateFire(t) {
      // a fluorescent tube's faint flicker, the room's only "fire"
      if (getState() !== 'cine' && lightK > 0.02) {
        const fl = 1 - (Math.random() < 0.02 ? 0.08 : 0);
        for (const L of tubeLights) L.intensity = TUBE_I * lightK * fl;
      }
      /* v7.2: the block's tube at night — a slow breathing dip and, now
         and then, a stutter that nearly goes out; runs in every state (a
         scene in the block wants it) on the base the snapshot keeps */
      if (blockFlicker) {
        flickT = flickT > 0 ? flickT - 1 : (Math.random() < 0.012 ? 2 + Math.floor(Math.random() * 4) : 0);
        const breathe = 0.92 + 0.08 * Math.sin(t * 1.7) * Math.sin(t * 0.43);
        const k = breathe * (flickT > 0 ? 0.35 + Math.random() * 0.3 : 1);
        blockLight.intensity = blockBase * k;
        blockTube.material.emissiveIntensity = 1.6 * (0.55 + 0.45 * k);
      }
    }
    function updateSlow(sdt, t) {}

    /* ------------------------------------------------------ the switches */
    function setNightRoom(on) {
      // the day cast leaves, the sleepers arrive, the tubes go dark
      sergeant.group.visible = !on;
      buddy.group.visible = !on;
      bunkmate.group.visible = !on;
      encik.group.visible = !on;       // v8.2
      bunkCrowdShow(!on);              // v8.1: the six at their beds go with the rest of the day cast
      sleeperRoot.visible = on;
      /* v9.1: the folded blanket is Chad's model's now (superseded in mkBed),
         so a bed that is not slept in shows the model's own made mattress.
         Never write `.visible = true` here — that would resurrect a
         superseded mesh the next time the lights went out. */
      for (const b of beds) { if (!b.model) b.low.fold.visible = !on || b.his || !sleepers.find(s => s.bed === b); }
      setLights(on ? 0 : 1);
      clockGlow.intensity = CLOCK_GLOW;          // v7.5: the clock's red is on all evening
      balcLight.intensity = on ? 2.8 : 5;        // and so is the balcony's sodium lamp (v10.4: 6 -> 2.8 at night, so the block's tube is the room's light)
      nightLight.intensity = on ? 0.9 : 0;       // v10.4: 1.8 -> 0.9
      /* v7.2: 1.6 at night (3.2 blew the tiles to white), and the tube
         FLICKERS from here — a dying fluorescent is the block's own unease */
      blockBase = on ? 1.6 : (LOW ? 12 : 8);
      blockLight.intensity = blockBase;
      blockFlicker = on;
      setWindows(1);
      clock.set(on ? '03:00' : '21:58');
    }

    /* --------------------------------------------- snap / restore / reset */
    /* ---- v8.6: THE STATIC MESHES STOP RECOMPUTING THEIR MATRIX -------

       A mesh with `matrixAutoUpdate` on composes its local matrix from
       position/quaternion/scale on EVERY frame, and that sets
       `matrixWorldNeedsUpdate`, which then forces every descendant to
       recompute its world matrix too. For a bed that has not moved since
       build() that is pure waste, and this chapter has a lot of them: 3,126
       objects in the scene, of which the film's three sets alone are 2,136.

       WHICH ONES ARE SAFE was MEASURED, not guessed (`dbg-movers.mjs`):
       every object's local matrix sampled 130 times across the whole opening
       film and a full day of play. 569 objects ever changed — and 552 of
       them are BONES, driven by the mixers. Of the seventeen that are not,
       every single one is a Group or an Object3D: a cast member's group, a
       crowd copy's group, the camera rig, the ferry's swell.

       NO MESH EVER MOVES, because this chapter animates by turning GROUPS:
       the fan is a Group whose blades are fixed inside it, the toilet door
       is a leaf parented to a rotating pivot, and the wall clock is a
       redrawn TEXTURE with no moving geometry at all. So the rule is simply
       "meshes freeze, groups and bones never" — safe by construction rather
       than by a list that could go stale. Skinned meshes are left alone too,
       though their nodes are static: they cost 108 composes against the
       thousands this saves, and their skinning is delicate.

       AND IT LIFTS FOR EVERY CUTSCENE. A scene may move anything it likes,
       so the freeze is released in snap() — which the engine calls when a
       cutscene takes the world — and re-applied in restore(). Play is long
       and a scene is short, so the saving is kept where it matters and the
       risk is removed where it would bite.                                */
    let frozen = false;
    function freezeStatic(on) {
      if (on === frozen) return;
      world.traverse(o => {
        if (!o.isMesh || o.isSkinnedMesh) return;
        /* v8.7: ...and never anything that MOVES. v8.6 froze every non-skinned
           mesh in the world, which is right for a wall and catastrophic for
           the bed zone's radar rings: their scale was written every frame and
           composed into a matrix only when `refreeze()` ran, six seconds
           apart, so the ring jumped in six visible steps instead of sweeping.
           A mesh that animates its own transform declares it. */
        if (o.userData.moves) { o.matrixAutoUpdate = true; return; }
        if (on) { o.updateMatrix(); o.matrixAutoUpdate = false; }
        else o.matrixAutoUpdate = true;
      });
      frozen = on;
    }
    /* Models arrive async long after build(), so the freeze is re-applied
       rather than done once: `refreeze()` thaws and re-freezes, and the day
       clock calls it a few seconds in and after each phase change. */
    function refreeze() { if (frozen) { freezeStatic(false); freezeStatic(true); } }

    function snap() {
      freezeStatic(false);          // v8.6: a scene may move anything it likes
      return { door: doorPivot.rotation.y, fan: fanSpeed, lightK, shower: showerOn, showerVol, nightK,
               night: sleeperRoot.visible, ghost: ghostFig.group.visible,
               clockGlow: clockGlow.intensity, balc: balcLight.intensity,
               water: water.material.opacity, blanketHis: hisBed.low.on.visible,
               nightL: nightLight.intensity, blockL: blockLight.intensity, showerL: showerLight.intensity,
               blanketCam: blanketCam.visible, sleepRot: sleepers.map(o => [o.obj.rotation.x, o.obj.rotation.y, o.obj.rotation.z]), sleepAt: sleepers.map(o => o.obj.position.toArray()),
               winK, blockBase, blockFlicker, nbL: nbLight.intensity };
    }
    function restore(s) {
      doorPivot.rotation.y = s.door; fanSpeed = s.fan; setLights(s.lightK); setShower(s.shower);
      showerVol = s.showerVol; nightK = s.nightK; mixBeds();
      sleeperRoot.visible = s.night; ghostFig.group.visible = s.ghost;
      clockGlow.intensity = s.clockGlow; balcLight.intensity = s.balc;
      water.material.opacity = s.water; hisBed.low.on.visible = s.blanketHis;
      blanketCam.visible = s.blanketCam; blanketCam.material.opacity = 0;
      nightLight.intensity = s.nightL; blockLight.intensity = s.blockL; showerLight.intensity = s.showerL;
      if (s.winK !== undefined) setWindows(s.winK);
      nbLight.intensity = s.nbL || 0;
      if (s.blockBase !== undefined) { blockBase = s.blockBase; blockFlicker = !!s.blockFlicker; blockLight.intensity = blockBase; blockTube.material.emissiveIntensity = 1.6; }
      if (s.sleepRot) sleepers.forEach((o, i) => { const r = s.sleepRot[i]; if (r) o.obj.rotation.set(r[0], r[1], r[2]); });
      if (s.sleepAt) sleepers.forEach((o, i) => { const p = s.sleepAt[i]; if (p) o.obj.position.fromArray(p); if (o.rig) o.rig.turned = 0; });      // (v35.0: ending C turns one of them over about himself, which moves him)
      sergeant.group.visible = buddy.group.visible = bunkmate.group.visible = !s.night;
      encik.group.visible = !s.night;  // v8.2
      bunkCrowdShow(!s.night);
      fallOut(false, true);          // v8.2: a restored room is stood in, never run into         // v8.1
      for (const r of [sergeant, buddy, bunkmate, encik]) if (r.acts && r.idle) r.play(r.idle, 1, 0);
      sleepTakeReset();              // v9.6: scene C hands the neighbour a different take
      freezeStatic(true);            // v8.6: the scene is done; the room goes still again
    }
    function reset() {
      freezeStatic(false);           // v8.6: thaw before a replay moves anything
      sunNow = 0; campHour(0);                 // (v35.0: and the morning's sun on the square)
      ferryRoot.visible = jettyRoot.visible = paradeRoot.visible = false;   // v7.9: the film's three sets, in case a film was cut before its own step hid them
      doorPivot.rotation.y = DOOR_PLAY; fanSpeed = 1; setShower(false);
      /* v9.7: the corridor ghost now RUNS and FADES, so a replay has to put
         back his alpha and his spot as well as his visibility — the same law
         a sixth time. */
      ghostAlpha(ghostFig, 0);
      ghostFig.group.position.set(GHOST_FIG_HOME.x, 0, GHOST_FIG_HOME.z);
      ghostFig.group.rotation.y = GHOST_FIG_HOME.ry;
      if (ghostFig.idle) ghostFig.play(ghostFig.idle, 1, 0);
      water.material.opacity = 0.55; hisBed.low.on.visible = false;
      /* v9.5, the v8.1/v8.2/v8.7/v9.2 law a fifth time: the tenth man on the
         line and the count-off both belong to the run that just ended. A
         replay that inherited either would open the new morning with a ghost
         already standing in an empty rank, or with numbers arriving out of
         nowhere in the middle of the walk to the bed. */
      ghostLineShow(false); countReset();
      ghostWCShow(false); wcStage = 0;         // v9.6: and the man in the shower
      sleepTakeReset();                        // v9.6: a take a SCENE set is the scene's, not the next run's
      setNightRoom(false);                       // v7.5: leaves the evening lamps lit
      putSergeant(SGT_DOOR, true);               // v8.2: a reset stands them there, never walks them
      /* v8.2: AND THE SECTION COMES BACK IN. `fallOut(true)` puts eight men
         on the balcony and only `fallOut(false)` brings them back — which
         reset() never called, so a replay taken during or after the fall-in
         began the new morning with an empty bunk and the whole section
         already lined up outside. Measured on the shipped build: buddy,
         bunkmate and all six recruits still at x 7.40 after reset(). Safe
         before the first fall-in, because BUNK_AT is empty and the loop
         simply finds nothing to put back. */
      fallOut(false, true);
      dropTodo(); tweens.length = 0;
      nightK = 0; showerVol = 0; mixBeds();
      seen.clear(); bedTries = 0; fallLate = false; fallTimer = null; arrivedAt = 0;
      /* v8.7, the v8.1/v8.2 law again: anything a PHASE stated has to be
         cleared by whatever resets that phase, or the next run inherits it —
         a replay would begin with the bed already "reached". */
      stoodBy = false; zoneFlare = 0; flareAt = 0; zone.visible = false;
      booted = false; dayClock.t = 0;
      speakReset(); encTalkN = 0;      // v8.1: the mute window is in the clock that just went back to zero
      marchAt = 0; marchSeed = 7; marchN = 0; outK = 0;   // v9.2: the pass-by's next time is in that same clock
      freeWarned = false; freeTimer = null;    // and the evening's countdown belongs to the run that just ended
      if (kit) { kit.daylight(null, 0); kit.presence(0); kit.fade(0, 0.05); }
      beginArrive();
    }

    /* ------------------------------------------------------------ blockers */
    function blockers() {
      const out = [];
      const box = (o, pad = 0.20) => {
        o.updateWorldMatrix(true, false);
        const b = new THREE.Box3().setFromObject(o);
        b.expandByScalar(pad);
        out.push(b);
      };
      // furniture is a COLUMN, floor to above the probe (v5.03)
      const solid = (o) => {
        o.updateWorldMatrix(true, false);
        const b = new THREE.Box3().setFromObject(o);
        b.expandByScalar(0.14);
        b.min.y = 0; b.max.y = Math.max(b.max.y, 1.40);
        out.push(b);
      };
      for (const w of walls) box(w);
      for (const w of blockWalls) box(w, 0.16);
      for (const b of beds) solid(b.low.mattress);
      for (const l of lockers) solid(l);
      for (const t of tables) solid(t);        // v7.9: the centre table, clear of the gangway and the door
      /* (v35.0, 25 Dec 2026, H-OWED: TWO BEDS THAT ALL BUT TOUCH ARE ONE THING. Between the walls of two of them stood one centimetre of open floor, two metres long: pressed along the beds' ends he could slip into it, walk between the two mattresses to the
         strip behind them and find no way out but the same centimetre. Closed wherever two beds stand under ten centimetres apart: tools/exam/slits.js) */
      { const B = beds.map(b => new THREE.Box3().setFromObject(b.low.mattress).expandByScalar(0.14)); for (const p of B) for (const q of B) { const g = q.min.z - p.max.z; if (g > 0 && g < 0.1 && Math.min(p.max.x, q.max.x) > Math.max(p.min.x, q.min.x)) out.push(new THREE.Box3(new THREE.Vector3(Math.max(p.min.x, q.min.x), 0, p.max.z - 0.01), new THREE.Vector3(Math.min(p.max.x, q.max.x), 1.4, q.min.z + 0.01))); } }
      if (ctx.props && ctx.props.told.on) out.push(new THREE.Box3(new THREE.Vector3(2.38, 0, R.z - 0.66), new THREE.Vector3(3.46, 1.9, R.z)));      // (v35.0, R316: the stores' rack)
      return out;
    }

    /* ------------------------------------------------------------ teardown */
    function dispose() {
      alive = false;
      treeStand.userData.disposeTrees?.();      // BEFORE the sweep: the kit's maps are shared (v6.15)
      jettyTrees.userData.disposeTrees?.();
      paradeTrees.userData.disposeTrees?.();
      for (const t of filmTex) t.dispose?.();
      const geos = new Set(), mats = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
      });
      scene.remove(world);
      for (const o of owned) { o.parent?.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const r of [sergeant, buddy, bunkmate, encik, ghostFig, ghostLine, ghostWC]) r.mixer?.stopAllAction();
      for (const r of sleepRigs) r.mixer?.stopAllAction();
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const t of [cTex.map, cTex.rough, grassTex.map, grassTex.rough, wallMap, noteTex, dotTex,
                       tileTex, tarmacTex, boardTex, clock.tex, winView, terrazzoTex, weaveTex, streakTex, meshTex]) t?.dispose?.();
      world.clear();
      S = null;
    }

    const readyAt = performance.now();
    return (S = {
      world, noteTex, blockers: blockers(),
      // the film shows the sergeant and the buddy — and, since v7.9, opens on a
      // cabin full of seated recruits: wait for them, but never past twelve seconds
      ready: () => (sergeant.ready && buddy.ready && ferryRiders.ready) || performance.now() - readyAt > 12000,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => pileRing.material.opacity },
      // the contract's names, then this chapter's own
      drum: doorPivot, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: tubeLights[0],
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      beds, hisBed, lockers, fans, tubes, tubeLights, board, clockFace, clock,
      doorPivot, doorLeaf, DOOR_SHUT, DOOR_AJAR, DOOR_OPEN, DOOR_WC, DOOR_IN, OPEN, BLOCK, BALC, R, BED, WATER_AT,
      water, setShower, setLights, setNightRoom, setWindows, blockLight, clockGlow, CLOCK_GLOW, balcLight, nbLight, blanketCam,
      sunOut: (k) => { sunNow = k; campHour(k); },
      ferryRoot, jettyRoot, paradeRoot, paradeEncik, paradeCrowd, FERRY, JETTY, PARADE, PLAYER_SEAT, CAB, SEAT_X, SEAT_Z,
      sergeant, buddy, bunkmate, encik, encSay, sleepers, sleepRigs, sleeperRoot,
      /* v9.7: scene A drives the corridor ghost itself — it runs him in,
         fades him into the wall and puts him back where build() left him — so
         the fade and his rest spot are the stage's, not the scene's. */
      ghostFig, ghostAlpha, GHOST_FIG_HOME,
      ghostWC, WC_GHOST, WC_FACE_TAP,        // v10.3: the film's last shot borrows the man in the shower
      sayLine, seen, after, dayClock,
      bunkCrowds, bunkReady: () => bunkCrowds.every(c => c.ready),   // v8.1, for the probes
      /* v9.2, and it exists because a probe CANNOT see this any other way:
         `worldSfx` calls the engine's `snd()` directly and never touches
         `stingLog`, so the cue log is blind to the pass-by exactly as it is
         to the whistle and the push-ups. Reporting it here is the same move
         as v5.29's `seatStats()` — a claim about the mix that stays
         checkable instead of being taken on trust. */
      marchRate: () => rateLog.slice(),   // v9.3: the stride compensation, checkable
      /* v9.5, the same move a third time: a ghost's alpha and two men walking
         out of a room are CLAIMS, and a claim a probe cannot read is a claim
         taken on trust. `HIS` and `PILE_POS` go with them because a probe has
         to be able to stand where the player stands. */
      ghostLineState: () => ({ a: +(ghostLine.ghostA || 0).toFixed(3),
                               on: ghostLine.group.visible, ready: ghostLine.ready,
                               x: +ghostLine.group.position.x.toFixed(2),
                               z: +ghostLine.group.position.z.toFixed(2) }),
      castAt: () => ({ sgt: [+sergeant.group.position.x.toFixed(2), +sergeant.group.position.z.toFixed(2)],
                       enc: [+encik.group.position.x.toFixed(2), +encik.group.position.z.toFixed(2)],
                       encRy: +encik.group.rotation.y.toFixed(3) }),          // v10.3: which way he faces, checkable
      faceEncikAt: (x, z, secs) => faceRigAt(encik, x, z, secs),           // v10.3: the rope beat's turn, for the probes
      ghostWCState: () => ({ a: +(ghostWC.ghostA || 0).toFixed(3), on: ghostWC.group.visible,
                             stage: wcStage, ready: ghostWC.ready, ry: +ghostWC.group.rotation.y.toFixed(3),
                             x: +ghostWC.group.position.x.toFixed(2),
                             z: +ghostWC.group.position.z.toFixed(2) }),
      sleepTake, sleepTakeReset, NB_WAKE,
      /* which take each sleeper is actually running, and how far off his
         mattress he is — both claims this release makes, both checkable */
      sleepInfo: () => sleepers.map((o, i) => {
        /* half the sleepers are the STATUE, which has no rig at all — the mix
           is four and four since v9.1, so this must not assume one */
        const rig = o.rig || null;
        const run = rig && rig.acts
          ? Object.keys(rig.acts).find(k => rig.acts[k].isRunning() && rig.acts[k].getEffectiveWeight() > 0)
          : 'statue';
        /* the group's own ORIGIN is the mattress top (see the sleeper build),
           so how deep he lies in it is his skin box against that origin — and
           the group is refreshed first, because `setFromObject` walks down and
           never up (the v9.2 law). */
        /* how deep he lies in the mattress is his lowest SKINNED point against
           the bed's own `deckTop` — not against his group's origin, which the
           build already put on him by construction and which would read zero
           whatever SLEEP_SINK said. The parent is refreshed first because
           `setFromObject` walks down and never up (the v9.2 law). */
        o.obj.updateWorldMatrix(true, true);
        const box = new THREE.Box3().setFromObject(o.obj);
        return { i, bedZ: +o.bed.z.toFixed(2), take: run || null,
                 sinkCm: +(((o.bed.lieTop || o.bed.deckTop) - box.min.y) * 100).toFixed(1) };
      }),
      countInfo: () => ({ left: countQ.length, at: +countAt.toFixed(2),
                          until: +speak.until.toFixed(2),
                          pending: speak.pending ? speak.pending.name : null }),
      marchInfo: () => marchers.map(m => ({ k: m.rig.key, leg: m.i, of: m.legs.length,
                                            wait: +m.wait.toFixed(2), take: m.take })),
      HIS, PILE_POS,
      ambient: () => ({ outK: +outK.toFixed(3), marches: marchN,
                        nextMarchIn: marchAt ? +(marchAt - dayClock.t).toFixed(1) : null }),
      get phase() { return phase; },
      setPhase, applyPhase, beginFallIn, beginStandby, runStandbyBed, beginFree, beginLightsOut, beginNight,
      headcount, ropeBeat, seniorsOut, ghostLineShow,
      LIE_Y, LIE_YAW, LINE_X, BED_ITEMS,
      get fanSpeed() { return fanSpeed; },
      set fanSpeed(v) { fanSpeed = v; },
      updateNotes, updatePile, updateFire, updateSlow,
      setNoteTexture() {},          // no hell note in this chapter
      snap, restore, reset, dispose,
      hotspots
    });
  }

