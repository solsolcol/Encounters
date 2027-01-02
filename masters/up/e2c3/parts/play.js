    /* ---------------------------------------------------------- the pile
       The ground at his feet IS the pile: the decision opens by itself at
       the end of the pressure beat, and a press on the ground reopens it. */
    const PILE_POS = new THREE.Vector3(HIS.x, 0, HIS.z);
    const INTERACT_R = 3.0;
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const pileRing = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 0.70, 24),
      new THREE.MeshBasicMaterial({ color: 0x63d6c8, transparent: true, opacity: 0,
        side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    pileRing.rotation.x = -Math.PI / 2; pileRing.position.y = 0.02; pileRing.visible = false;
    pile.add(pileRing);
    const _ndc = new THREE.Vector3();
    const syncCamera = () => { camera.updateWorldMatrix(true, false); camera.matrixWorldInverse.copy(camera.matrixWorld).invert(); };
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { syncCamera(); return _ndc.set(PILE_POS.x, 0.2, PILE_POS.z).project(camera); }
    function pileInView() { return phase === 'decide'; }
    function pointerHitsPile(cx, cy) { return phase === 'decide' && pileDist() < INTERACT_R; }
    function interactPile() {
      if (getState() !== 'play' || phase !== 'decide' || pileDist() >= INTERACT_R) return false;
      startDecision();
      return true;
    }

    /* ------------------------------------------------------------ the night
       Three phases: `look` (the six spots, in the phase string as
       `look:1,3,5`), `pressure` (the beat, re-run whole on a resume) and
       `decide`. The chapter's clock runs on wall time (v7.1's law). */
    let phase = 'look';
    let booted = false;
    let gear = -1;                                     // v11.6: 0 pick it up · 1 equip it · 2 switch it on, derived from the bag each frame
    const TOUCH = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    const dayClock = { t: 0 };
    let lastWall = 0;
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const seen = new Set();
    const speak = { until: 0, pending: null };
    function speakReset() { speak.until = 0; speak.pending = null; }
    function sayLine(name, vol = 1, onStart) {
      if (!worldSfx) return false;
      if (dayClock.t < speak.until) return false;
      const start = () => { speak.until = dayClock.t + (SECS[name] || 2.5) + 0.25; if (kit && kit.said) kit.said(name); if (onStart) onStart(); };
      if (worldSfx(name, vol)) { start(); return true; }
      if (soundOff && soundOff()) { start(); return true; }          // (v35.0: a line is a beat, heard or not, as in every chapter since episode 3's third: muted, it was waited for three seconds and dropped)
      speak.pending = { name, vol, start, give: dayClock.t + 3 };
      speak.until = dayClock.t + 0.2;
      return true;
    }
    function runSpeak() {
      const q = speak.pending;
      if (!q || dayClock.t < speak.until) return;
      if (dayClock.t > q.give || (soundOff && soundOff())) { speak.pending = null; q.start(); return; }
      if (worldSfx(q.name, q.vol)) { speak.pending = null; q.start(); }
      else speak.until = dayClock.t + 0.2;
    }
    const lineQ = [];
    function queueLine(name, onStart) { lineQ.push({ name, onStart }); }
    function queueFn(fn) { lineQ.push({ fn }); }
    function queueGap(secs) { lineQ.push({ gap: secs }); }
    function runQueue() {
      if (!lineQ.length || speak.pending || dayClock.t < speak.until) return;
      const q = lineQ[0];
      if (q.fn) { lineQ.shift(); q.fn(); return; }
      if (q.gap) { lineQ.shift(); speak.until = dayClock.t + q.gap; return; }
      lineQ.shift();
      sayLine(q.name, 1, q.onStart);
    }
    if (warmSounds) warmSounds(['torchclick', 'n3spot1', 'n3spot2', 'n3spot3', 'b3here', 'n3spot5', 'n3spot6',
                                'stingpress', 'ghostlaugh', 'legpress', 'n3press', 'n3look', 'n3still',
                                'ghostrunleaf', 'leaflift', 'leafdraw', 'n3A1', 'n3A2', 'n3B1', 'n3B2',
                                'n3C1', 'n3C2', 'b3C1', 'b3C2', 'b3C3', 'n3D1', 'n3D2', 's3hiss', 'b3D',
                                'bushrustle1', 'bushrustle2', 'bushrustle3', 'nightcall1', 'nightcall2', 'k3bush', 'torchpick']);

    let jungleK = 1;                                   // the bed, ducked under "nothing around..."
    function mixBeds() {
      for (const b of DATA.ambience.beds) {
        if (b[0] === 'junglenight') b[1] = 0.34 * jungleK;
        if (b[0] === 'junglelife') b[1] = 0.30 * jungleK;
        if (b[0] === 'tonner') b[1] = 0;
      }
    }
    function setPhase(p) {
      phase = p;
      if (kit) kit.setPhase(p === 'look' ? 'look:' + [...seen].join(',') + (kneelSaid ? ',k' : '') : p);   // v11.4: `k` — the kneeling man has spoken
    }
    function objLook() {
      if (!kit) return;
      kit.objective(DATA.words.objLook.replace('{n}', String(seen.size)));
      kit.waypoint(null);
    }
    /* v11.6 (Chad): THE TORCH IS EARNED. Play opens on his bare hands with
       the torch lit on the ground: pick it up (E, or a tap), then open the
       bag and equip it — the bag button pulses until he does — then switch
       it on (F, or the torch icon, which only appears once it is in his
       hand). Each is an order the HUD completes; the third completion is
       the night's own "Look around". The step is DERIVED from the bag and
       the switch every frame rather than stored, so a Continue lands on the
       right order whatever was saved, and unequipping the torch later
       simply asks again (without a COMPLETE for going backwards — a HUD
       that congratulates a step undone is lying, v8.7). */
    function beginGear() {
      setPhase('gear'); gear = -1;
      if (kit && kit.take) kit.take('torch');          // a replay finds it on the ground again
      if (kit && kit.torchOn) kit.torchOn(false);
      gearStep(true);
    }
    function gearStep(first) {
      if (phase !== 'gear' || !kit) return;
      const has = kit.has ? kit.has('torch') : true, eq = kit.equipped ? kit.equipped('torch') : true;
      const want = !has ? 0 : !eq ? 1 : !torchOn() ? 2 : 3;
      if (want === 3) { gtorchShow(false); beginLook(); return; }
      if (want === gear) return;
      const back = want < gear;                        // undone, not completed
      gear = want;
      const opts = (first || back) ? { complete: false } : undefined;
      if (want === 0) { gtorchShow(true); gtorchSet(true); kit.objective(DATA.words.objPick, opts); }
      else if (want === 1) { gtorchShow(false); kit.objective(DATA.words.objEquip, opts); if (kit.urge) kit.urge('torch'); }
      else { gtorchShow(false); kit.objective(TOUCH ? DATA.words.objSwitchTouch : DATA.words.objSwitch, opts); }
      kit.waypoint(null);
    }
    function pickTorch() {
      if (phase !== 'gear' || gear !== 0 || !kit || !kit.give) return false;
      if (!kit.give('torch')) return false;
      gtorchShow(false);
      if (worldSfx) worldSfx('torchpick', 0.9);
      gearStep();
      return true;
    }
    function beginLook() { setPhase('look'); objLook(); }
    /* THE SIX SPOTS. Seeing one says its line, counts it (1/6 · 2/6 … each
       an OBJECTIVE COMPLETE beat, v8.7) and, on the sixth, starts the
       pressure. Five is the chemlights across the ring and six is the ground
       at his own feet on the ring's side — both unlocked in that order, so
       the last thing the objective makes him do is stand with his BACK to the
       jungle, looking down. The pressure comes from behind. */
    const SPOT_LINE = { 1: 'n3spot1', 2: 'n3spot2', 3: 'n3spot3', 4: 'b3here', 5: 'n3spot5', 6: 'n3spot6' };
    function seeSpot(n) {
      if (phase !== 'look' || seen.has(n)) return false;
      const ok = sayLine(SPOT_LINE[n], 1, n === 4 ? () => talk(buddy, (SECS.b3here || 2.5) + 0.2) : undefined);   // v11.4: he talks through it
      if (!ok) return false;
      seen.add(n);
      setPhase('look');
      objLook();
      if (seen.size >= 6) after((SECS[SPOT_LINE[6]] || 4) + 1.5, () => { if (phase === 'look') beginPressure(); });
      return true;
    }
    /* v11.4 (Chad): THE KNEELING MAN under the torch says his one line —
       "There's someone running around in the bushes, but the next section is
       at least a kilometer away..." — once, off the objective's count, head
       turned to the player for the length of it. He rides the phase string
       as `k` so a resume does not make him say it twice. */
    let kneelSaid = false;
    function seeKneel() {
      if (phase !== 'look' || kneelSaid) return false;
      const ok = sayLine('k3bush', 1, () => { kneelLook.want = 1; after((SECS.k3bush || 4) + 0.4, () => { kneelLook.want = 0; }); });
      if (!ok) return false;
      kneelSaid = true; setPhase('look');
      return true;
    }
    /* THE PRESSURE. A shake the chapter performs on the lens (roll and a
       kick down on the pitch, decaying over 0.45 s), the sting, the laugh
       from behind, the buzz, then his line — then the objective turns to the
       ground and PRESENCE drains until the beam is on it. */
    /* v11.1 (Chad): "the shake is way too fast and ends too fast ... more
       like a camera stumble because the player almost stumbled". 0.45 s of
       43 Hz jitter is a buzz; this is a body catching itself — the head
       drops, the world rolls once and lurches sideways, and it all settles
       over SHAKE_SECS. Applied as DELTAS on yaw and pitch so the mouse still
       owns the look underneath it. The player is ROOTED, hit for -10/-10 on
       the frame, and BLEEDS 3 sanity a second under the red frame until he
       answers (kit.root / kit.hurt, v11.1). */
    const SHAKE_SECS = 1.9;
    let shakeT = 0, shakeBase = 0, pressT = 0, yawOff = 0, pitchOff = 0;
    let downT = 0, looked = false;
    function beginPressure(resume) {
      setPhase('pressure');
      if (kit) { kit.objective(null, { complete: false }); kit.waypoint(null); }
      shakeT = SHAKE_SECS; shakeBase = pitch.rotation.x; pressT = 0; yawOff = 0; pitchOff = 0;
      if (worldSfx) worldSfx('stingpress', 0.95);
      if (kit) {
        kit.haptic([120, 60, 180, 80, 240]);
        kit.root(true);
        if (!resume) { kit.award('sanity', -10); kit.award('awareness', -10); }   // once; a resume has already paid
        kit.hurt({ perSec: 1.5 });   // v11.3: halved (Chad: "the sanity damage per second is too fast")
        if (kit.flash) kit.flash({ color: 'rgba(150,20,16,0.55)', secs: 0.7 });
      }
      after(0.25, () => { if (worldSfx) { worldSfx('legpress', 0.7); worldSfx('ghostlaugh', 0.5, 1, 0.65); } });
      after(0.55, () => sayLine('n3press'));
      after(0.55 + (SECS.n3press || 5) + 0.3, () => {
        if (phase !== 'pressure') return;
        if (kit) {
          kit.objective(DATA.words.objDown);
          const fx = -Math.sin(yaw.rotation.y), fz = -Math.cos(yaw.rotation.y);
          kit.waypoint({ x: yaw.position.x + fx * 0.7, y: 0.12, z: yaw.position.z + fz * 0.7 });
          kit.presence(0.3);
        }
        downT = 0; looked = false;
      });
    }
    function onLooked() {
      looked = true;
      if (kit) { kit.presence(0); kit.waypoint(null); }
      jungleK = 0.2; mixBeds();
      queueLine('n3look');
      queueGap(0.6);
      queueLine('n3still');
      queueGap(0.3);
      queueFn(() => {
        if (phase !== 'pressure') return;
        setPhase('decide');
        if (kit) kit.objective(null);
        after(0.4, () => { if (getState() === 'play' && phase === 'decide') startDecision(); });
      });
    }
    function applyPhase(p) {
      seen.clear();
      if (p == null || p === '') { beginGear(); return; }            // v11.6: a fresh night begins with the torch on the ground
      if (p === 'gear') { setPhase('gear'); gear = -1; gearStep(true); return; }   // a Continue: the bag says which order stands
      /* past the pickup — this run, or a save from before the torch was an
         item — he has it, it is in his hand, and it is on */
      gtorchShow(false);
      if (kit && kit.equip) kit.equip('torch');
      if (kit && kit.torchOn) kit.torchOn(true);
      if (typeof p === 'string' && p.startsWith('look:')) {
        for (const s of p.slice(5).split(',')) { if (s === 'k') { kneelSaid = true; continue; } const n = parseInt(s, 10); if (n >= 1 && n <= 6) seen.add(n); }
      }
      if (p === 'decide') {
        setPhase('decide');
        if (kit) { kit.objective(null); kit.waypoint(null); kit.presence(0); }
        return;
      }
      if (p === 'pressure' || seen.size >= 6) {
        for (let n = 1; n <= 6; n++) seen.add(n);
        beginPressure(true);
        return;
      }
      setPhase('look'); objLook();
    }

    /* ------------------------------------------------------------ hotspots
       Torch spots: `dwell` 0.8 s inside `aim` of the reticle — the eighteenth
       seam. Enabled only while the torch is on: no beam, no looking, and the
       marks vanish with it (the objective says why).
       v12.5: the cones were a QUARTER of the beam they are aimed with — the
       torch's own half-angle is 0.40 rad, so a tree could be lit square in
       the middle of the light and still count for nothing, which is what "the
       tree cannot be clicked" felt like from the player's side. Each is about
       half the beam now, so a thing plainly IN the light counts. Measured
       from the scrape, the closest two of the seven anchors are 47° apart
       (the three trees; the people and the ground are further), against the
       23° two 0.20 cones would need to touch — no look can answer two. */
    const torchOn = () => !kit || !kit.torchIsOn || kit.torchIsOn();
    const spotOn = (n, needs) => () => phase === 'look' && !seen.has(n) && torchOn() && (needs === undefined || seen.has(needs));
    const hotspots = [
      /* v11.6: the torch on the ground — a PRESS, inside 1.6 m from any
         view (a thing at your feet is under the lens, the `feet` spot's
         reason); the hotspot mark stands over it until it is taken */
      { id: 'torch', pos: { x: GT.x, y: 0.25, z: GT.z }, radius: 1.6, prompt: TOUCH ? DATA.words.hotTorchTouch : DATA.words.hotTorch, markY: 0.22, anyView: true,
        enabled: () => phase === 'gear' && gear === 0 && gtorch.visible, onInteract() { return pickTorch(); } },
      { id: 'fig', pos: { x: FIG.x, y: 1.4, z: FIG.z }, radius: 12, dwell: 0.8, aim: 0.20, prompt: DATA.words.hotSpot, markY: 0.9,
        enabled: spotOn(1), onInteract() { return seeSpot(1); } },
      { id: 'log', pos: { x: LOG.x, y: 0.5, z: LOG.z }, radius: 12, dwell: 0.8, aim: 0.20, prompt: DATA.words.hotSpot,
        enabled: spotOn(2), onInteract() { return seeSpot(2); } },
      { id: 'gap', pos: { x: GAP.x, y: 1.5, z: GAP.z }, radius: 13, dwell: 0.8, aim: 0.20, prompt: DATA.words.hotSpot,
        enabled: spotOn(3), onInteract() { return seeSpot(3); } },
      { id: 'buddy', pos: { x: BUDDY.x, y: 1.15, z: BUDDY.z }, radius: 9, dwell: 0.8, aim: 0.22, prompt: DATA.words.hotBuddy,
        enabled: spotOn(4), onInteract() { return seeSpot(4); } },
      { id: 'chem', pos: { x: CMD.x + 0.2, y: 0.6, z: CMD.z + 0.5 }, radius: 13, dwell: 0.8, aim: 0.20, prompt: DATA.words.hotSpot, markY: 0.7,
        enabled: spotOn(5, 4), onInteract() { return seeSpot(5); } },
      /* v11.4: the kneeling man to his right, once, off the count — the anchor
         at a kneeling man's head (the KNEEL take's hips sit 0.53 m up) */
      { id: 'kneel', pos: { x: KNEEL1.x, y: 1.0, z: KNEEL1.z }, radius: 9, dwell: 0.8, aim: 0.22, prompt: DATA.words.hotBuddy, markY: 0.75,
        enabled: () => phase === 'look' && !kneelSaid && torchOn(), onInteract() { return seeKneel(); } },
      { id: 'feet', pos: { x: HIS.x, y: 0.12, z: HIS.z + 0.95 }, radius: 2.6, dwell: 0.8, aim: 0.28, prompt: DATA.words.hotFeet, markY: 0.35, anyView: true,
        enabled: spotOn(6, 5), onInteract() { return seeSpot(6); } }
    ];

    /* v11.3 (Chad: "shuffling noises in the bushes"): THE BUSHES. Something
       moves in the undergrowth every 12–28 s and a far animal calls every
       24–52 s, from the chapter's own deterministic stream (v9.2's
       platoonmarch shape), PANNED to a side so the ear turns before the
       torch does — which is the chapter. Stated in `dayClock` and cleared by
       reset() (the v8.1 law); never during the pressure's own beat, whose
       silence is the point ("not even the sound of vegetation moving"). */
    let bushAt = 0, callAt = 0, bushSeed = 13, bushN = 0, callN = 0;
    const bushRand = () => { bushSeed = (bushSeed * 1664525 + 1013904223) >>> 0; return bushSeed / 4294967296; };
    const BUSH_GAP = [12, 28], CALL_GAP = [24, 52];
    function bushTick() {
      if (!worldSfx) return;
      /* v12.5: THIS GUARD NAMED TWO PHASES THAT DO NOT EXIST. The chapter's
         phases are gear, look, pressure and decide; `press` and `down` were
         never any of them, so since v11.3 the bushes have rustled and the
         animals called straight through the beat whose whole point is that
         they do not — under "Nothing around... no one... no footsteps... not
         even the sound of vegetation moving around me." */
      if (phase === 'pressure' || phase === 'decide') { bushAt = 0; callAt = 0; return; }
      if (!bushAt) bushAt = dayClock.t + 6 + bushRand() * 10;
      if (!callAt) callAt = dayClock.t + 14 + bushRand() * 16;
      if (dayClock.t >= bushAt) {
        const name = 'bushrustle' + (1 + Math.floor(bushRand() * 3)), pan = (bushRand() < 0.5 ? -1 : 1) * (0.45 + bushRand() * 0.45);
        if (worldSfx(name, 0.32 + bushRand() * 0.30, 0.92 + bushRand() * 0.16, pan)) { bushN++; bushAt = dayClock.t + BUSH_GAP[0] + bushRand() * (BUSH_GAP[1] - BUSH_GAP[0]); }
        else bushAt = dayClock.t + 1.5;
      }
      if (dayClock.t >= callAt) {
        const name = 'nightcall' + (1 + Math.floor(bushRand() * 2)), pan = (bushRand() - 0.5) * 1.4;
        if (worldSfx(name, 0.18 + bushRand() * 0.14, 0.9 + bushRand() * 0.2, pan)) { callN++; callAt = dayClock.t + CALL_GAP[0] + bushRand() * (CALL_GAP[1] - CALL_GAP[0]); }
        else callAt = dayClock.t + 1.5;
      }
    }

    /* ---------------------------------------------------------- per frame */
    function updateNotes(dt, t) {
      headUndo(kneel1, kneelLook);   // v11.4: the clip's head back before the mixer writes (or does not)
      for (const r of rigs) if (r.mixer && r.group.visible && (r.group.parent !== truck && r.group.parent !== pocket || pocket.visible)) r.mixer.update(dt);
      /* v11.4: the kneeling man's head, laid on AFTER his mixer wrote the pose */
      kneelLook.w += (kneelLook.want - kneelLook.w) * Math.min(1, dt * 2.2);
      if (kneelLook.w > 0.002 || Math.abs(kneelLook.y) > 0.002 || Math.abs(kneelLook.x) > 0.002) headLook(kneel1, kneelLook, dt); else kneelLook.hasSaved = false;
      if (farRun && getState() !== 'play') farEnd();   // v11.4: never a ghost frozen at half alpha behind a panel
      if (pocket.visible) {
        truck.rotation.z = Math.sin(t * 3.1) * 0.006 * roadK; truck.position.y = truckBaseY + Math.sin(t * 5.3) * 0.012 * roadK;
        skyMat.color.setScalar(skyK);
      }
      if (getState() !== 'play') { lastWall = 0; return; }
      const now = performance.now() / 1000;
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }
      bushTick(); farTick();
      if (phase === 'gear') gearStep();   // v11.6: the bag and the switch decide the order on screen
      // the shake: roll and a kick down, decaying — the chapter owns the lens for half a second
      if (shakeT > 0) {
        shakeT = Math.max(0, shakeT - dt);
        pressT += dt;
        const a = shakeT / SHAKE_SECS;                         // 1 -> 0, the settle
        const k = Math.min(1, pressT / SHAKE_SECS);            // 0 -> 1
        camera.rotation.z = Math.sin(pressT * 6.5) * 0.11 * a * a + Math.sin(pressT * 2.3) * 0.045 * a;
        const dip = -0.26 * Math.sin(Math.PI * Math.min(1, k * 1.6)) * (0.35 + 0.65 * a) - Math.sin(pressT * 9) * 0.02 * a * a;
        const yo = Math.sin(pressT * 4.1) * 0.09 * a;
        pitch.rotation.x += dip - pitchOff; pitchOff = dip;
        yaw.rotation.y += yo - yawOff; yawOff = yo;
        if (shakeT <= 0) { camera.rotation.z = 0; pitch.rotation.x -= pitchOff; yaw.rotation.y -= yawOff; pitchOff = 0; yawOff = 0; }
      }
      // the torch down on the ground, held: the line that answers it
      if (phase === 'pressure' && !looked && kit && kit.getPresence() > 0) {
        const down = torchOn() && pitch.rotation.x < -0.85;
        downT = down ? downT + dt : Math.max(0, downT - dt * 2);
        if (downT >= 1.0) onLooked();
      }
      runTodo(); runSpeak(); runQueue();
    }
    function updatePile(t) {
      if (getState() === 'cine') { pileRing.visible = false; return; }
      const on = phase === 'decide';
      pileRing.visible = on;
      pileRing.material.opacity = on ? 0.35 + 0.25 * Math.sin(t * 2.6) : 0;
    }
    function updateFire(t) {
      chem.intensity = 1.4 + Math.sin(t * 7.3) * 0.12 + Math.sin(t * 2.1) * 0.08;
    }
    function updateSlow() {}

    /* ---------------------------------------------------------- lifecycle */
    function snap() {
      return { run: { x: runner.group.position.x, z: runner.group.position.z, ry: runner.group.rotation.y, a: runner.ghostA || 0 },
               patch: { v: patch.visible, x: patch.position.x, z: patch.position.z, s: patch.scale.x },
               pocket: pocket.visible, roadK, skyK, jungleK, roll: camera.rotation.z };
    }
    function restore(s) {
      pocket.visible = !!s.pocket; roadK = s.roadK || 0; skyK = s.skyK ?? 1;
      runner.group.position.set(s.run.x, 0, s.run.z); runner.group.rotation.y = s.run.ry; ghostAlpha(runner, s.run.a || 0);
      if (runner.acts && runner.idle) runner.play(runner.idle, 1, 0);
      patch.visible = !!s.patch.v; patch.position.x = s.patch.x; patch.position.z = s.patch.z; patch.scale.setScalar(s.patch.s || 1);
      jungleK = s.jungleK ?? 1; mixBeds();
      camera.rotation.z = s.roll || 0;
      tailPivot.rotation.x = 0;
      fileHome(); for (const r of file) if (r.acts) r.play('Idle_3', 1, 0);
      if (kit) kit.daylight(null, 0);
      talkReset(); if (buddy.acts) buddy.play('Idle_3', 1, 0);   // v11.4: a scene's talking take ends with the scene
      if (farRun) farEnd();
    }
    function reset() {
      pocket.visible = false; roadK = 0; skyK = 1;
      runner.group.position.set(RUN_HOME.x, 0, RUN_HOME.z); runner.group.rotation.y = 0; ghostAlpha(runner, 0);
      patch.visible = false; patch.scale.setScalar(1);
      camera.rotation.z = 0;
      dropTodo(); speakReset(); lineQ.length = 0;
      seen.clear(); booted = false; dayClock.t = 0; lastWall = 0;
      shakeT = 0; downT = 0; looked = false; jungleK = 1; mixBeds(); yawOff = 0; pitchOff = 0;
      bushAt = 0; callAt = 0; bushSeed = 13; bushN = 0; callN = 0;   // v11.3: the bushes are stated in dayClock too
      if (farRun) farEnd(); farAt = 0; farN = 0; farSeed = 29;          // v11.4: and the far runs
      talkReset(); kneelSaid = false; kneelLook.want = 0; kneelLook.w = 0; kneelLook.x = 0; kneelLook.y = 0;
      /* v12.5: the accumulated LOOK is run state, the v8.1 law again — and
         visible now that the mark draws it, so a replay would open on a
         half-filled ring. e2c4 has cleared it since v12.3; this chapter,
         which is where the seam was written, never did. */
      for (const h of hotspots) { h.dwellT = 0; h.done = false; }
      if (kit) { if (kit.hurt) kit.hurt(null); if (kit.root) kit.root(false); }
      fileHome();
      if (kit) { kit.daylight(null, 0); kit.presence(0); kit.setPhase(null); if (kit.torchOn) kit.torchOn(false); if (kit.take) kit.take('torch'); }   // v11.6: a fresh night starts with the torch on the ground, not in his hand
      gear = -1; gtorchShow(false);
      phase = 'look';
    }
    function blockers() {
      const out = [];
      const solid = (o, pad = 0.14) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); };
      for (const s of solids) solid(s);
      for (const b of treeBlockers) out.push(b);
      for (const m of [BUDDY, KNEEL1, KNEEL2, LIE1, CMD]) out.push(new THREE.Box3(new THREE.Vector3(m.x - 0.45, 0, m.z - 0.45), new THREE.Vector3(m.x + 0.45, 1.8, m.z + 0.45)));
      return out;
    }
    function dispose() {
      alive = false;
      if (treeStand) treeStand.userData.disposeTrees?.();
      if (woodKit) woodKit.userData.disposeTrees?.();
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

    const readyAt = performance.now();
    return (S = {
      world, noteTex, blockers: blockers(),
      ready: () => (cmd.ready && buddy.ready && lie.ready && riders.every(r => r.ready) && forestReady && truckReady && woodReady) || performance.now() - readyAt > 20000,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => pileRing.material.opacity },
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: chem,
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      // the chapter's own
      HIS, CENTRE, BUDDY, KNEEL1, KNEEL2, LIE1, CMD, FIG, LOG, GAP, PK, TB, RUN_HOME, FOREST, ROAD, DRIVE, DROP, roadLen,
      cmd, buddy, kneel1, kneel2, lie, runner, cmdFilm, file, riders, ghostAlpha, patch,
      pocket, truck, tailPivot, forest, chem, roadAt, driveTo, rideCam, walkIn, fileHome,
      setRoad: (k) => { roadK = k; }, setSky: (k) => { skyK = k; }, setJungle: (k) => { jungleK = k; mixBeds(); },
      sayLine, seen, after, dayClock,
      get phase() { return phase; },
      setPhase, applyPhase, beginPressure,
      gtorchShow, gtorchSet, pickTorch, GT, get gear() { return gear; },   // v11.6
      lookInfo: () => ({ phase, seen: [...seen], obj: kit && kit.getPhase ? kit.getPhase() : null, downT: +downT.toFixed(2), looked, shakeT: +shakeT.toFixed(2) }),
      speakInfo: () => ({ t: +dayClock.t.toFixed(2), until: +speak.until.toFixed(2), pending: speak.pending ? speak.pending.name : null, queued: lineQ.length }),
      ambient: () => ({ jungleK, beds: DATA.ambience.beds.map(b => [b[0], +b[1].toFixed(3)]), bush: { at: +bushAt.toFixed(1), callAt: +callAt.toFixed(1), fired: bushN, calls: callN, t: +dayClock.t.toFixed(1), trees: TREE_AT.length },
                        far: { at: +farAt.toFixed(1), n: farN, run: farRun ? { k: +((dayClock.t - farRun.t0) / farRun.dur).toFixed(2), x: +runner.group.position.x.toFixed(2), z: +runner.group.position.z.toFixed(2), a: +(runner.ghostA || 0).toFixed(2) } : null },
                        kneel: { said: kneelSaid, w: +kneelLook.w.toFixed(2), y: +kneelLook.y.toFixed(2) }, talking: [...talkers].map(r => r.cur),
                        gear: { step: gear, on: gtOn, vis: gtorch.visible } }),
      updateNotes, updatePile, updateFire, updateSlow,
      setNoteTexture() {},
      snap, restore, reset, dispose,
      hotspots
    });
  }

