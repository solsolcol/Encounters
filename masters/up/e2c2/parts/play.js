    /* ----------------------------------------------------------- the pile
       The encik IS the pile: walk up, act, four choices. Offered only once
       the three men have been asked. */
    const PILE_POS = new THREE.Vector3(ENC.x, 0, ENC.z);
    const INTERACT_R = 2.6;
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
    function pileScreen() { syncCamera(); return _ndc.set(PILE_POS.x, 1.45, PILE_POS.z).project(camera); }
    function pileInView() {
      if (phase !== 'encik') return false;
      if (pileDist() < 1.5) return true;
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
    }
    function pointerHitsPile(cx, cy) {
      if (phase !== 'encik' || pileDist() > INTERACT_R) return false;
      const n = pileScreen();
      if (n.z > 1) return false;
      const sx = (n.x * 0.5 + 0.5) * innerWidth, sy = (-n.y * 0.5 + 0.5) * innerHeight;
      return Math.hypot(cx - sx, cy - sy) < Math.min(innerWidth, innerHeight) * 0.16;
    }
    function interactPile() {
      if (getState() !== 'play' || phase !== 'encik' || pileDist() >= INTERACT_R) return false;
      startDecision();
      return true;
    }

    /* ------------------------------------------------------------- the day
       Two phases: `ask` (the three men, in any order) and `encik`. The men
       already asked ride in the phase string — `ask:recruit4,recruit3` — so
       a resume lands on the same count (v7.3's law). */
    let phase = 'ask';
    let booted = false;
    const dayClock = { t: 0 };
    let lastWall = 0;
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const asked = new Set();
    const ASK_ORDER = ['recruit4', 'bunkmate', 'recruit3'];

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
    if (warmSounds) warmSounds(['r2hear', 'k2three', 'r2siao', 'marchcall', 'n2known', 'e2hurry',
                                'e2A', 'e2saw', 'e2cock', 'e2ok', 'e2hmm', 'n2sigh', 'n2alone', 'e2D1', 'e2D2']);   // v10.2: the encik's six as well, belt and braces
    /* v10.2: A QUEUE OF LINES, in order, each waiting for the one before it
       (the v9.5 count-off's shape): `sayLine` refuses a line while another
       speaks, and on a slow box several `after` slots flush in one tick, so
       two lines laid out by hand would lose the second. An entry is a line
       (with what to do on the frame it starts) or a function to run once
       the queue reaches it. */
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

    /* v10.1: A PLATOON GOES PAST (Chad: "Outside environment should sometimes
       have soldiers marching sound with 'left, left, left right left...'").
       `marchcall` is the sergeant's cadence over the boots, mixed as a
       pass-by (masters/v10.1/mk.py). It is an EVENT on the chapter's own
       deterministic stream — first between 12 and 24 s into play, then every
       42–78 s — louder the nearer the player stands to the open +z side,
       where the square is, and only by day: the pocket's night never hears
       it. `reset()` clears it (the v8.1/v9.2 law). */
    let marchAt = 0, marchSeed = 0, marchN = 0, outK = 0;
    function marchBook(first) {
      marchN++;
      const r = hash(marchN, 71 + marchSeed);
      marchAt = dayClock.t + (first ? 12 + 12 * r : 42 + 36 * r);
    }
    function marchTick() {
      if (!marchAt) marchBook(true);
      if (dayClock.t < marchAt || pocket.visible) return;
      if (worldSfx) worldSfx('marchcall', 0.42 + 0.30 * outK);
      marchBook(false);
    }

    function setPhase(p) { phase = p; if (kit) kit.setPhase(p === 'ask' ? 'ask:' + [...asked].join(',') : p); }
    function objAsk() {
      if (!kit) return;
      kit.objective(DATA.words.objAsk.replace('{n}', String(asked.size)));
      kit.waypoint(null);
    }
    function objEncik() {
      if (!kit) return;
      kit.objective(DATA.words.objEncik);
      kit.waypoint({ x: ENC.x - 0.6, y: 1.2, z: ENC.z + 0.6 });
    }
    function askOne(id, line) {
      const seat = WHO[id];
      const ok = sayLine(line, 1, () => sitUp(seat, (SECS[line] || 3) + 0.6));
      if (!ok) return false;
      if (asked.has(id)) return true;
      asked.add(id);
      setPhase('ask');
      objAsk();                                  // 1/3, 2/3, 3/3 — each a beat
      if (asked.size >= 3) afterThree();
      return true;
    }
    /* v10.2 (Chad): "The player should also have an internal voiceline that
       says 'I think I'm not the only one who knows about this...' right after
       talking to 3 bunkmates ... first before the encik shouting voiceline
       plays" — then the encik: "Hurry up and eat, fall in soon!" The third
       man's own line finishes first (the queue waits on the same window his
       line booked), his thought lands, the encik shouts on his raised-hand
       take, and only then does the objective turn to him. A resume into
       three-asked lands on `encik` directly: the beat is spent. */
    function afterThree() {
      queueGap(0.6);
      queueLine('n2known');
      queueGap(0.5);
      queueLine('e2hurry', () => {
        encik.play(ENC_TALK[1], 1, 0.3);
        after((SECS.e2hurry || 2.5) + 0.2, () => { if (encik.cur === ENC_TALK[1]) encik.play('Idle_9', 1, 0.4); });
      });
      queueGap(0.4);
      queueFn(() => { if (phase === 'ask') { setPhase('encik'); objEncik(); } });
    }
    function applyPhase(p) {
      asked.clear();
      if (typeof p === 'string' && p.startsWith('ask:')) {
        for (const id of p.slice(4).split(',')) if (WHO[id] !== undefined) asked.add(id);
      }
      if (p === 'encik' || asked.size >= 3) { for (const id of ASK_ORDER) asked.add(id); setPhase('encik'); objEncik(); return; }
      setPhase('ask'); objAsk();
    }

    /* ------------------------------------------------------------ hotspots */
    const hotspots = [
      { id: 'recruit4', pos: { x: SEATS[WHO.recruit4].x, y: 1.15, z: SEATS[WHO.recruit4].z }, radius: 2.0, prompt: DATA.words.hotRecruit2,
        enabled: () => phase === 'ask' && !asked.has('recruit4'),
        onInteract() { return askOne('recruit4', 'r2hear'); } },
      { id: 'bunkmate', pos: { x: SEATS[WHO.bunkmate].x, y: 1.15, z: SEATS[WHO.bunkmate].z }, radius: 2.0, prompt: DATA.words.hotBunkmate,
        enabled: () => phase === 'ask' && !asked.has('bunkmate'),
        onInteract() { return askOne('bunkmate', 'k2three'); } },
      { id: 'recruit3', pos: { x: SEATS[WHO.recruit3].x, y: 1.15, z: SEATS[WHO.recruit3].z }, radius: 2.0, prompt: DATA.words.hotRecruit,
        enabled: () => phase === 'ask' && !asked.has('recruit3'),
        onInteract() { return askOne('recruit3', 'r2siao'); } }
    ];

    /* ---------------------------------------------------------- per frame */
    function updateNotes(dt, t) {
      // the mixers run in every state (v5.19): a cutscene owns the poses, never the clocks
      for (const r of seated.rigs) headUndo(r);                     // v13.0, the v11.5 law
      for (const r of seated.rigs) if (r.mixer && seated.group.visible) r.mixer.update(dt);
      if (seated.group.visible) seatLooks(dt);                      // v13.0: laid on after the mixer
      if (encik.mixer && encik.group.visible) encik.mixer.update(dt);
      if (ghostFlag.mixer && ghostFlag.group.visible) ghostFlag.mixer.update(dt);
      if (pocket.visible) {
        for (const f of fanBlades) f.rotation.y += dt * 6.5;
        for (const r of sleepRigs) if (r.mixer) { propOff(r); r.mixer.update(dt); if (r.ready) propUp(r); }
        if (showerOn) {
          const pa = water.geometry.attributes.position;
          for (let i = 0; i < WATER_N; i++) { let y = pa.array[i * 3 + 1] - dt * 3.2; if (y < 0) y += 2.1; pa.array[i * 3 + 1] = y; }
          pa.needsUpdate = true;
          streak.material.map.offset.y -= dt * 1.6;
        }
        blockFlicker += dt;
        blockLight.intensity = (pocket.visible ? 1.6 : 0) * (0.85 + 0.15 * Math.sin(blockFlicker * 37) * Math.sin(blockFlicker * 5.3));
      } else {
        for (const f of wallFans) f.rotation.z += dt * 9;
        for (const f of sqFlags) {
          const a = f.mesh.geometry.attributes.position, arr = a.array, b = f.base;
          for (let i = 0; i < arr.length; i += 3) { const x = b[i], grip = x / f.w; arr[i + 2] = b[i + 2] + Math.sin(x * 3.4 - t * 2.6 + f.ph) * 0.16 * grip * grip; arr[i + 1] = b[i + 1] - 0.05 * grip * grip; }
          a.needsUpdate = true;
        }
      }
      if (getState() !== 'play') { lastWall = 0; return; }
      // the chapter's clock runs on WALL time (v7.1's law), only in play
      const now = performance.now() / 1000;
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);   // capped at half a second a frame, as e2c1's is, so a stalled tab never skips a beat
      lastWall = now;
      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }
      // the kitchen is louder by the servery; the square is louder by the open side
      kitchenK = THREE.MathUtils.clamp(1 - (yaw.position.x - COUNTER.x - 0.6) / 9, 0, 1);
      outK = THREE.MathUtils.clamp((yaw.position.z + 1) / 7.5, 0, 1);
      mixBeds();
      runTodo(); runSpeak(); runQueue(); marchTick();
    }
    function updatePile(t) {
      if (getState() === 'cine') { pileRing.visible = false; return; }
      const on = phase === 'encik';
      const near = THREE.MathUtils.clamp((7 - pileDist()) / (7 - INTERACT_R), 0, 1);
      pileRing.visible = on && near > 0.01;
      pileRing.material.opacity = near * (0.5 + 0.3 * Math.sin(t * 2.6));
    }
    function updateFire(t) {
      if (getState() === 'cine' || pocket.visible) return;
      const fl = 1 - (Math.random() < 0.015 ? 0.08 : 0);
      for (const L of tubeLights) L.intensity = TUBE_I * fl;
    }
    function updateSlow() {}

    /* ---------------------------------------------------------- lifecycle */
    function snap() {
      return { night: pocket.visible, door: doorPivot.rotation.y, showerVol, tickVol, up: seated.rigs.map(r => r.up) };
    }
    function restore(s) {
      setNight(!!s.night);
      doorPivot.rotation.y = s.door;
      showerVol = s.showerVol || 0; tickVol = s.tickVol || 0; mixBeds();
      allSitDown();
      putEncik();
      encik.group.visible = true;
    }
    function reset() {
      setNight(false); doorPivot.rotation.y = DOOR_AJAR;
      allSitDown(); putEncik(); encik.group.visible = true;
      dropTodo(); speakReset(); lineQ.length = 0;
      asked.clear(); booted = false; dayClock.t = 0; lastWall = 0;
      marchAt = 0; marchN = 0; marchSeed = (marchSeed + 1) % 97; outK = 0; kitchenK = 0.5; mixBeds();
      if (kit) { kit.daylight(null, 0); kit.presence(0); kit.setPhase('ask:'); }
      phase = 'ask';
    }
    function blockers() {
      const out = [];
      const b = (o, pad = 0.20) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); out.push(bb); };
      const solid = (o, pad = 0.14) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); };
      for (const w of walls) b(w);
      for (const s of solids) solid(s);
      // a table and its two benches are one column
      for (const tb of tables) {
        out.push(new THREE.Box3(new THREE.Vector3(TBL.x0 - 0.14, 0, tb.z - TBL.bench - TBL.benchW / 2 - 0.14),
                                new THREE.Vector3(TBL.x1 + 0.14, 1.40, tb.z + TBL.bench + TBL.benchW / 2 + 0.14)));
      }
      // the encik: nobody walks through him
      out.push(new THREE.Box3(new THREE.Vector3(ENC.x - 0.42, 0, ENC.z - 0.42), new THREE.Vector3(ENC.x + 0.42, 1.8, ENC.z + 0.42)));
      if (ctx.props && ctx.props.told.on) out.push(new THREE.Box3(new THREE.Vector3(-9.0, 0, 2.8), new THREE.Vector3(-8.1, 1.9, 5.7)), new THREE.Box3(new THREE.Vector3(-9.0, 0, -6.8), new THREE.Vector3(-7.9, 1.0, -4.8)));      // (v35.0, R316: the kitchen's shelves and tubs)
      return out;
    }
    function dispose() {
      alive = false;
      if (treeStand) treeStand.userData.disposeTrees?.();   // BEFORE the sweep: the kit's maps are shared (v6.15)
      const geos = new Set(), mats = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
      });
      scene.remove(world);
      for (const o of owned) { o.parent?.remove(o); o.dispose?.(); }
      owned.length = 0;
      encik.mixer?.stopAllAction();
      ghostFlag.mixer?.stopAllAction();
      for (const r of seated.rigs) r.mixer?.stopAllAction();
      for (const r of sleepRigs) r.mixer?.stopAllAction();
      him.mixer?.stopAllAction();
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const t of madeTex) t?.dispose?.();
      if (wallMap) wallMap.dispose();
      world.clear();
      S = null;
    }

    const readyAt = performance.now();
    return (S = {
      world, noteTex, blockers: blockers(),
      ready: () => (encik.ready && seated.ready) || performance.now() - readyAt > 12000,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => pileRing.material.opacity },
      drum: doorPivot, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: tubeLights[0],
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      // the chapter's own
      H, TBL, ROW_Z, OURS, SEATS, WHO, ENC, PK, R, BED, HIS, DOOR_WC, BLOCK, DOOR_AJAR, DOOR_OPEN, WATER_AT,
      encik, ENC_TALK, seated, sitUp, sitDown, allSitDown, staff, ghostFlag, FLAG_GHOST,
      pocket, setNight, setShower, showHim, him, himInfo: () => ({ shown: himRoot.visible, ready: !!him.model, box: him.box || null, y: +himBody.position.y.toFixed(3) }), doorPivot, doorLight, nightLight, blockLight, clock, clockFace, blanket, fanBlades,
      beds, hisBed, sleepers, sleepRigs, sleeperRoot, foodModel: () => foodModel,
      tubeLights, tubes,
      sayLine, asked, after, dayClock,
      get phase() { return phase; },
      setPhase, applyPhase,
      askInfo: () => ({ phase, asked: [...asked], obj: kit && kit.getPhase ? kit.getPhase() : null }),
      speakInfo: () => ({ t: +dayClock.t.toFixed(2), until: +speak.until.toFixed(2), pending: speak.pending ? speak.pending.name : null, queued: lineQ.length }),
      ambient: () => ({ hallK, kitchenK, outK, marchAt: +marchAt.toFixed(1), marchN, beds: DATA.ambience.beds.map(b => [b[0], +b[1].toFixed(3)]) }),
      sleepInfo: () => sleepers.map(s => { const bb = new THREE.Box3().setFromObject(s.obj); return { bed: [s.bed.x, s.bed.z], rig: !!s.rig, deck: +s.bed.deckTop.toFixed(3), lo: +bb.min.y.toFixed(3), x: [+bb.min.x.toFixed(2), +bb.max.x.toFixed(2)], z: [+(bb.min.z - PK.z).toFixed(2), +(bb.max.z - PK.z).toFixed(2)] }; }),
      updateNotes, updatePile, updateFire, updateSlow,
      setNoteTexture() {},
      snap, restore, reset, dispose,
      hotspots
    });
  }

