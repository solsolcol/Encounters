    /* ----------------------------------------------------------- the pile
       THE ENCIK IS THE PILE: walk up, act, four choices. Offered only once
       the kit is clear and the turn has come. */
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
    function pileLive() { return phase === 'spot' || phase === 'decide'; }
    function pileInView() {
      if (!pileLive()) return false;
      if (pileDist() < 1.5) return true;
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
    }
    function pointerHitsPile(cx, cy) {
      if (!pileLive() || pileDist() > INTERACT_R) return false;
      const n = pileScreen();
      if (n.z > 1) return false;
      const sx = (n.x * 0.5 + 0.5) * innerWidth, sy = (-n.y * 0.5 + 0.5) * innerHeight;
      return Math.hypot(cx - sx, cy - sy) < Math.min(innerWidth, innerHeight) * 0.16;
    }
    function interactPile() {
      if (getState() !== 'play' || pileDist() >= INTERACT_R) return false;
      if (phase === 'spot') { beginTalk(); return true; }
      if (phase === 'decide') { startDecision(); return true; }
      return false;
    }

    /* ---------------------------------------------------------- the clock
       Four phases: `clear` (the three counters, in any order), `spot` (walk
       to him), `talk` (the exchange, rooted), `decide`. What has been handed
       in is DERIVED FROM THE BAG wherever it can be (the v11.6 law), so a
       resume lands on the right count whatever was saved. */
    let phase = 'clear';
    let booted = false;
    const dayClock = { t: 0 };
    let lastWall = 0;
    const todo = [];
    function after(secs, fn) { todo.push({ at: dayClock.t + secs, fn }); todo.sort((a, b) => a.at - b.at); }
    function runTodo() { while (todo.length && todo[0].at <= dayClock.t) todo.shift().fn(); }
    function dropTodo() { todo.length = 0; }
    const done = new Set();                       // 'arms' | 'stores' | 'office'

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
    /* A QUEUE OF LINES, each waiting for the one before it (the v9.5
       count-off's shape): `sayLine` refuses a line while another speaks, and
       on a one-frame-a-second box several `after` slots flush in one tick, so
       a conversation laid out by hand would lose its middle and report
       nothing. */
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
    if (warmSounds) warmSounds(['n5hi', 'e5hi', 'n5ord', 'e5ord', 'e5turn',
                                'c5arms', 'c5store', 'c5form',
                                'riflerack', 'armsdoor', 'storecount', 'storedesk', 'platoonmarch']);

    /* A PLATOON GOES PAST, now and then, somewhere else in the camp. It is an
       EVENT on the chapter's own deterministic stream, and `reset()` clears
       it (the v8.1/v9.2 law). No march during the conversation: two men
       talking is the whole chapter. */
    let marchAt = 0, marchSeed = 0, marchN = 0;
    function marchBook(first) {
      if (!first) marchN++;
      const r = hash(marchN, 71 + marchSeed);
      marchAt = dayClock.t + (first ? 14 + 14 * r : 48 + 40 * r);
    }
    function marchTick() {
      if (!marchAt) marchBook(true);
      if (dayClock.t < marchAt) return;
      if (phase === 'spot' || phase === 'talk' || phase === 'decide') { marchAt = dayClock.t + 12; return; }
      /* v14.2: AND NOT WHEN HE IS ALMOST AT THE ENCIK. The phase gate above
         stops a pass-by STARTING during the talk, and cannot stop one
         already in flight — `platoonmarch` is a 16 s one-shot, so a pass-by
         begun a second before `spot` plays its whole tail over "Encik? Encik,
         it's me. Hawk Company.", which is the quiet two-man exchange the
         chapter is built on. There is no way to know the future, but there
         is a good proxy for it: a player within 8 m of him is about to speak
         to him. Holding off there closes almost the whole window, and costs
         nothing — the apron is 30 m across, so the pass-bys still run
         wherever the player actually spends the clearance. */
      if (pileDist() < 8.0) { marchAt = dayClock.t + 6; return; }
      /* v14.1: and the BOOKING follows the sound, not the other way round —
         `worldSfx` hands back null for a sample that has not decoded, so a
         pass-by that never played used to count as one and push the next
         one a minute out. `marchN` now means "passes heard", as it does in
         e2c1 (v9.2). */
      if (worldSfx && worldSfx('platoonmarch', 0.30)) marchBook(false);
      else marchAt = dayClock.t + 1.5;
    }

    function setPhase(p) {
      phase = p;
      if (!kit) return;
      kit.setPhase(p === 'clear' ? 'clear:' + [...done].join(',') : p);
    }
    function objClear() {
      if (!kit) return;
      kit.objective(DATA.words.objClear.replace('{n}', String(done.size)));
      const next = !done.has('arms') ? ARMS : !done.has('stores') ? STORES : OFFICE;
      /* v14.1: the office has a BENCH outside it (mkCounter's `office` branch,
         local (0.4, -1.15), a 1.5 x 0.34 solid) and the diamond was planted
         inside its blocker — a waypoint on a spot nobody can stand on. */
      kit.waypoint(next === OFFICE ? { x: next.x - 1.5, y: 1.2, z: next.z - 1.3 }
                                   : { x: next.x, y: 1.2, z: next.z - 1.3 });
    }
    function objEncik() {
      if (!kit) return;
      kit.objective(DATA.words.objEncik);
      kit.waypoint({ x: ENC.x - 0.9, y: 1.2, z: ENC.z - 1.0 });
    }
    /* Each counter banks its own note, and the NOTE IS THE RECEIPT (v7.3) —
       `kit.conduct` dedupes on it, so a resume can never pay twice. */
    function handIn(id, item, line, snd) {
      if (done.has(id)) return false;
      if (kit && item && kit.has && kit.has(item)) kit.take(item);
      done.add(id);
      if (worldSfx && snd) worldSfx(snd, 0.9);
      if (id === 'arms' && worldSfx) after(1.1, () => worldSfx('armsdoor', 0.7));
      /* v14.1: QUEUED, not said. `sayLine` REFUSES a line while another is
         still playing and hands back false, and this ignored it — so on the
         natural left-to-right route the armskote's 5.04 s line was still
         running when the player reached the stores counter two seconds later
         and `c5store` was dropped on the floor with no error. The queue is
         the one the conversation already uses (the v9.5 count-off's shape):
         a held line lands as soon as the mouth is free, which reads as the
         previous clerk finishing behind your shoulder. */
      queueLine(line);
      if (kit) kit.conduct({ note: CLEAR_NOTE[id], s: 0, a: 0 });
      setPhase('clear');
      if (done.size >= 3) {
        /* the one award, and ITS OWN NOTE IS THE RECEIPT (v7.3): a resume
           that re-runs this can never pay it twice, because kitConduct
           refuses a note the card already carries */
        if (kit) kit.conduct({ note: 'Cleared your kit before you spoke to him.', s: 4, a: 4 });
        setPhase('spot'); objEncik();
      } else objClear();
      return true;
    }
    const CLEAR_NOTE = {
      arms:   'Handed your rifle back.',
      stores: 'Handed your torch back.',
      office: 'Signed your clearance.'
    };

    /* --------------------------------------------------------- the talk
       Not a cutscene: a scripted exchange IN PLAY, so the player is inside
       it and can look at his face. `kit.root` holds him where he stands —
       he is in a conversation, which is what root is for. */
    function encTalk(take, secs) {
      encik.play(take, 1, 0.3);
      after(secs + 0.2, () => { if (encik.cur === take) encik.play('Idle_9', 1, 0.4); });
    }
    function beginTalk() {
      if (phase !== 'spot') return;
      setPhase('talk');
      if (kit) { kit.root(true); kit.objective(''); kit.waypoint(null); }
      /* v14.1: the queue is NOT emptied here. It used to be, and the only
         thing that can be in it at this point is a clerk line the player
         walked away from — binning it is the very bug the queue was added
         to fix. `beginTalk` can only run once (it returns unless the phase
         is `spot`, and sets `talk` on its first line), so nothing stale can
         be carried in. */
      queueLine('n5hi');
      queueGap(0.35);
      queueLine('e5hi', () => encTalk(ENC_TALK[0], SECS.e5hi));
      queueGap(0.5);
      queueLine('n5ord');
      queueGap(0.3);
      queueLine('e5ord', () => encTalk(ENC_TALK[0], SECS.e5ord));
      queueGap(1.4);                                   // the beat before he turns it
      queueLine('e5turn', () => encTalk(ENC_TALK[1], SECS.e5turn));
      queueGap(1.1);                                   // and the beat after: nothing, the camp carrying on
      queueFn(() => {
        setPhase('decide');
        if (kit) kit.root(false);
        startDecision();                               // it opens by itself (e2c3's precedent)
      });
    }
    function applyPhase(p) {
      done.clear();
      /* THE PHASE STRING IS THE RECEIPT. setPhase writes `clear:` plus the
         list every time a counter is done, so it already names exactly what
         has been handed in — and it is the ONLY thing that can, because the
         office form is not an item and the bag can never account for it.
         THE BAG IS NEVER READ AS A RECEIPT. It was, and it was wrong in
         exactly the case that matters most: on the first frame of a fresh
         run nothing has issued anything yet, so an empty bag read as two
         counters already handed in, the phase string was rewritten to say
         so, and the arms and stores hotspots were dead for the whole
         chapter. An empty bag means "he has not been given his kit", never
         "he has handed it in". */
      if (typeof p === 'string' && p.startsWith('clear:')) {
        for (const id of p.slice(6).split(',')) if (CLEAR_NOTE[id]) done.add(id);
      }
      /* AND THE BAG IS MADE TO MATCH IT, both ways: he carries whatever he
         has not yet handed in and nothing he has. That is what ISSUES his
         kit on the first frame of a fresh run, where nothing has called
         reset() and the bag arrives empty. */
      if (kit && kit.has && kit.give && kit.take) {
        /* v14.6: the torch only. Chad: "for the entire game, at least for now,
           there is only the torch" — the rifle is still handed back at the
           armskote (the counter, its line and its sound are the story), it
           simply is not an item in the bag. handIn() takes a rifle only if
           the bag has one, so an old save that still carries it hands it in. */
        for (const [id, item] of [['stores', 'torch']]) {
          const want = !done.has(id) && p !== 'talk' && p !== 'decide' && p !== 'spot';
          if (want && !kit.has(item)) kit.give(item);
          if (!want && kit.has(item)) kit.take(item);
        }
        // and a rifle a save from before v14.6 still carries goes back quietly
        if (done.has('arms') && kit.has('rifle')) kit.take('rifle');
        /* v14.1: `kit.give` starts the bag button's equip pulse, which is
           right for a torch a chapter OFFERS (e2c3) and wrong for kit a
           chapter ISSUES so it can be handed back. It was telling the player
           to equip the two things he is here to get rid of. */
        if (kit.urge) kit.urge(null);
      }
      /* `spot` IS a receipt in itself: the phase is only ever set once all
         three counters are done, so a save that names it means the clearance
         is over even though the bag can only ever account for two of the
         three (the office form is not an item). Without this a resume taken
         after the clearance landed back in `clear` with the office still to
         do, and the player was sent to hand in a form he had already
         handed in. */
      if (p === 'talk' || p === 'decide' || p === 'spot' || done.size >= 3) {
        done.add('arms'); done.add('stores'); done.add('office');
        /* THE CONVERSATION IS SPENT on a resume: nobody hears the turn twice,
           and nobody is left standing rooted with no dialogue running. */
        if (p === 'talk' || p === 'decide') { setPhase('decide'); if (kit) { kit.root(false); kit.objective(DATA.words.objEncik); kit.waypoint({ x: ENC.x - 0.9, y: 1.2, z: ENC.z - 1.0 }); } return; }
        setPhase('spot'); objEncik(); return;
      }
      setPhase('clear'); objClear();
    }

    /* ------------------------------------------------------------ hotspots
       v14.1: THE ANCHORS SIT AT EYE HEIGHT, ON THE COUNTER. They used to sit
       0.7 m in FRONT of each counter at y 1.30 — which is z 6.20, the exact
       maxZ the chapter's own bounds stop the player at. So walking straight
       up to a counter, which is the only thing anyone does, put the anchor
       DIRECTLY UNDER THE LENS: `hotspotVisible` projects it to NDC and it
       left the frame, the badge went out, and the press fell through. This
       is the v7.5 law ("a doorway's floor point is 44 degrees under the lens
       from a metre away") met a second time. From the bound the anchor is
       now 0.70 m out and 0.07 m under the eye — dead ahead. */
    const hotspots = [
      { id: 'arms', pos: { x: ARMS.x, y: 1.55, z: ARMS.z }, radius: 2.4, prompt: DATA.words.hotArms,
        enabled: () => phase === 'clear' && !done.has('arms'),
        onInteract() { return handIn('arms', 'rifle', 'c5arms', 'riflerack'); } },
      { id: 'stores', pos: { x: STORES.x, y: 1.55, z: STORES.z }, radius: 2.4, prompt: DATA.words.hotStores,
        enabled: () => phase === 'clear' && !done.has('stores'),
        onInteract() { return handIn('stores', 'torch', 'c5store', 'storedesk'); } },
      { id: 'office', pos: { x: OFFICE.x, y: 1.55, z: OFFICE.z }, radius: 2.4, prompt: DATA.words.hotOffice,
        enabled: () => phase === 'clear' && !done.has('office'),
        onInteract() { return handIn('office', null, 'c5form', 'storecount'); } }
    ];

    /* ---------------------------------------------------------- per frame */
    /* v14.5: THE MUSIC'S LEVEL, BY PHASE. Up while he clears his kit, down
       under the conversation, and OUT under the four endings, where `e5theme`
       has to come in over nothing rather than over a march. The film runs it
       under the narration. Eased on wall time, written into the declaration
       the engine reads every frame (e2c1's shape, v9.2). */
    let marchK = 0, lastMix = 0;
    function mixBeds(wdt) {
      const st = getState();
      const talked = phase === 'talk' || phase === 'decide';
      let want;
      if (st === 'play') want = phase === 'clear' ? 0.42 : phase === 'spot' ? 0.30 : 0.16;
      else if (st === 'decide') want = 0.16;
      else want = talked ? 0 : 0.30;                 // the film; and the endings, cards and rank
      marchK += (want - marchK) * (1 - Math.exp(-wdt / 1.1));
      DATA.ambience.beds[1][1] = marchK;
    }
    function updateNotes(dt, t) {
      // the mixers run in every state (v5.19): a cutscene owns the poses, never the clocks
      if (encik.mixer && encik.group.visible) encik.mixer.update(dt);
      if (storeman.mixer && storeman.group.visible) storeman.mixer.update(dt);
      for (const e of extras) if (e.mixer && e.group.visible && e !== extras[1]) e.mixer.update(dt);
      for (const r of pushers) if (r.mixer) r.mixer.update(dt);
      if (corporal && corporal.mixer) corporal.mixer.update(dt);
      const nowW = performance.now() / 1000;
      const wdt = lastMix ? Math.min(0.5, nowW - lastMix) : 0;
      lastMix = nowW;
      walkTick(dt);                                   // (v35.0) the two walkers' own clock, and their mixers with it
      if (!LOW) shadesGo(getState() === 'cine');
      updateWorldLife(t);
      mixBeds(wdt);
      /* a card or a scene arriving mid-turn must not leave him stepping on
         the spot underneath it: the turn is play's, and so is its walk take */
      if (getState() !== 'play' && encStep) { encStep = false; if (encik.cur === 'Walking') encik.play('Idle_9', 1, 0.3); }
      if (getState() !== 'play') { lastWall = 0; return; }
      // the chapter's clock runs on WALL time (v7.1's law), only in play
      const now = performance.now() / 1000;
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) { booted = true; applyPhase(kit ? kit.getPhase() : null); }
      runTodo(); runSpeak(); runQueue(); marchTick();
      encFaceTick(wdt);
    }
    function updatePile(t) {
      if (getState() === 'cine') { pileRing.visible = false; return; }
      const on = pileLive();
      const near = THREE.MathUtils.clamp((8 - pileDist()) / (8 - INTERACT_R), 0, 1);
      pileRing.visible = on && near > 0.01;
      pileRing.material.opacity = near * (0.5 + 0.3 * Math.sin(t * 2.6));
    }
    function updateFire() {}
    function updateSlow() {}

    /* ---------------------------------------------------------- lifecycle */
    function snap() { return { cur: encik.cur, x: encik.group.position.x, z: encik.group.position.z, ry: encik.group.rotation.y }; }
    function restore(s) {
      putEncik();
      encik.group.visible = true;
      if (kit) kit.root(false);
    }
    function reset() {
      putEncik(); encik.group.visible = true;
      dropTodo(); speakReset(); lineQ.length = 0;
      done.clear(); booted = false; dayClock.t = 0; lastWall = 0;
      marchAt = 0; marchN = 0; marchSeed = (marchSeed + 1) % 97;
      walkReset();
      if (kit) {
        kit.root(false);
        kit.daylight(null, 0); kit.presence(0);
        /* the kit goes back in the bag, so a replay has something to hand in
           (the v8.1 law, in the bag's form) */
        if (kit.give) { if (!kit.has('torch')) kit.give('torch'); }   // v14.6: the torch is the only item
        if (kit.urge) kit.urge(null);
        kit.setPhase('clear:');
      }
      phase = 'clear';
    }
    function blockers() {
      const out = [];
      const b = (o, pad = 0.20) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); out.push(bb); };
      const solid = (o, pad = 0.14) => { o.updateWorldMatrix(true, false); const bb = new THREE.Box3().setFromObject(o); bb.expandByScalar(pad); bb.min.y = 0; bb.max.y = Math.max(bb.max.y, 1.40); out.push(bb); };
      for (const w of walls) b(w);
      for (const s of solids) solid(s);
      // the Kamaz pair, from the model's own footprint (v14.5)
      for (const bb of truckBoxes) out.push(bb.clone());
      // the three counters are columns, so the player stops at them rather than in them
      for (const c of [ARMS, STORES, OFFICE]) {
        out.push(new THREE.Box3(new THREE.Vector3(c.x - 1.45, 0, c.z - 0.45),
                                new THREE.Vector3(c.x + 1.45, 1.40, c.z + 0.95)));
      }
      // the encik: nobody walks through him
      out.push(new THREE.Box3(new THREE.Vector3(ENC.x - 0.42, 0, ENC.z - 0.42),
                              new THREE.Vector3(ENC.x + 0.42, 1.8, ENC.z + 0.42)));
      // v14.1: nor through the two men on the line
      // (v14.5: the second walks now, and a man who moves is not a wall)
      for (const e of EXTRA) if (e.idle !== 'Walking') out.push(new THREE.Box3(new THREE.Vector3(e.x - 0.40, 0, e.z - 0.40),
                                                     new THREE.Vector3(e.x + 0.40, 1.8, e.z + 0.40)));
      // v14.5: the push-up pair, bodies along x from the feet at x 11.0, and the corporal over them
      out.push(new THREE.Box3(new THREE.Vector3(9.35, 0, PUSH[0].z - 0.45), new THREE.Vector3(11.5, 1.40, PUSH[PUSH.length - 1].z + 0.45)));
      out.push(new THREE.Box3(new THREE.Vector3(CORP.x - 0.40, 0, CORP.z - 0.40), new THREE.Vector3(CORP.x + 0.40, 1.8, CORP.z + 0.40)));
      if (ctx.props && ctx.props.told.on) out.push(new THREE.Box3(new THREE.Vector3(-6.9, 0, -7.9), new THREE.Vector3(-5.3, 1.0, -7.2)), new THREE.Box3(new THREE.Vector3(5.6, 0, -7.9), new THREE.Vector3(7.5, 1.0, -7.1)), new THREE.Box3(new THREE.Vector3(-14.9, 0, -5.9), new THREE.Vector3(-13.9, 1.2, -3.4)));      // (v35.0, R316: the stores by the wall and the lorries)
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
      storeman.mixer?.stopAllAction();
      for (const e of extras) e.mixer?.stopAllAction();
      for (const r of pushers) r.mixer?.stopAllAction();
      corporal?.mixer?.stopAllAction();
      for (const w of walkers) w.rig.mixer?.stopAllAction();
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) m[k]?.dispose?.();
        m.dispose();
      }
      for (const t of madeTex) t?.dispose?.();
      for (const t of signTex) t?.dispose?.();
      world.clear();
      S = null;
    }

    const readyAt = performance.now();
    return (S = {
      world, noteTex, blockers: blockers(),
      ready: () => encik.ready || performance.now() - readyAt > 12000,
      pile: { pos: PILE_POS, radius: INTERACT_R, group: pile,
              dist: pileDist, screen: pileScreen, inView: pileInView,
              hits: pointerHitsPile, interact: interactPile,
              glow: () => pileRing.material.opacity },
      // the engine's chapter-1 handles, unused here
      drum: null, ash: null, embers: null, heroNote: null, smoke: null, flying: null,
      jossTips: [], fireLight: null,
      get noteStorm() { return 1; },
      set noteStorm(v) {},
      // the chapter's own
      APRON, LINE, STORE, ARMS, STORES, OFFICE, ENC,
      encik, ENC_TALK, storeman, extras, putEncik,
      pushers, corporal, walkers, TRUCKS,
      encInfo: () => ({ ry: +encik.group.rotation.y.toFixed(3), cur: encik.cur, step: encStep,
                        want: +Math.atan2(yaw.position.x - ENC.x, yaw.position.z - ENC.z).toFixed(3) }),
      cArms, cStores, cOffice,
      sayLine, after, dayClock, done,
      get phase() { return phase; },
      setPhase, applyPhase, beginTalk,
      clearInfo: () => ({ phase, done: [...done], obj: kit && kit.getPhase ? kit.getPhase() : null }),
      speakInfo: () => ({ t: +dayClock.t.toFixed(2), until: +speak.until.toFixed(2),
                          pending: speak.pending ? speak.pending.name : null, queued: lineQ.length }),
      ambient: () => ({ marchAt: +marchAt.toFixed(1), marchN, music: +marchK.toFixed(3),
                        beds: DATA.ambience.beds.map(b => [b[0], +b[1].toFixed(3)]) }),
      hotspots,
      updateNotes, updatePile, updateFire, updateSlow,
      snap, restore, reset, dispose
    });
  }

