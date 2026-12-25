    /* ------------------------------------------------------- between worlds
       Under the kit's black: the player put down in the next world, its light,
       a warm of everything (kit.warm — the curtain's own), then the black
       lifts (e3c3's toShrine shape) */
    function placeIn(w) {
      const p = w === 'H' ? HARRIVE : w === 'T' ? TARRIVE : { x: DATA.spawn.x, z: DATA.spawn.z };
      yaw.position.x = p.x; yaw.position.z = p.z;
      /* (v22.3, L6-4: World H faces the owner who greets him — "Ah, you came back!" was said from 69° off every screen) */
      yaw.rotation.y = w === 'H' ? Math.atan2(-(HX + 3.98 - p.x), -(-2.45 - p.z)) : 0; pitch.rotation.x = -0.02;
      if (kit) { kit.daylight(w === 'H' ? H_DAY : w === 'T' ? T_DAY : null, 0); kit.pose('standing', { secs: 0.05 }); }
    }
    function toWorld(w, resumed, at, tag) {
      const run = ++worldRun;
      /* a Continue put in this world under the chapter card (the preplace in updateNotes) raises no black of its own:
         it used to show the shop, snap to black, warm and fade it in a second time (CP11; e3c3's SR-1 shape) */
      const cold = resumed && preplaced === w;
      if (kit) { kit.root(true); kit.presence(0); if (!cold) kit.fade(1, 0.01); }
      if (!cold) {
        placeIn(w);
        if (w === 'H') hEnter(at || 'han', tag);
        else if (w === 'T') tEnter(at || 'tray', resumed);
      }
      wDark = !resumed;
      const tagNow = at === 'trayHold' ? [...held].join(',') : at === 'hanHold' && tag === 'done' ? 'done' : undefined;
      /* v22.3 (L7-2): all three already held before a Continue — the fourth piece comes again (below), and no "Hold the
         pieces · 3/3" is posted for it to clear a second later with an OBJECTIVE COMPLETE for a beat done before the save */
      if (w === 'T' && held.size >= PIECE_N) { phase = at || 'tray'; if (kit) { kit.setPhase(tagNow ? phase + ':' + tagNow : phase); kit.objective(null, { complete: false }); } }
      else setPhase(at || (w === 'H' ? 'han' : 'tray'), tagNow);
      const warmed = !cold && kit && kit.warm ? kit.warm() : Promise.resolve(0);   // (a preplace was warmed by the curtain)
      warmed.then(() => {
        if (!alive || run !== worldRun) return;
        if (!resumed) {
          const lift = () => { if (run !== worldRun) return; if (kit) kit.fade(0, 1.6); wDark = false; objectiveFor(phase); };   // (the order with the picture)
          if (w === 'H') { queueLine('z4han0', () => after(SECS.z4han0 * 0.6, lift)); queueGap(0.6);
                           queueLine('ow4hello', () => personTalk(hLive.owner, SECS.ow4hello)); queueLine('z4fine'); }
          else { queueLine('z4tray0', () => after(SECS.z4tray0 * 0.6, lift)); queueGap(0.6);
                 queueLine('to4hello', () => { personTalk(tLive.owner, SECS.to4hello); after(0.9, () => teaPour()); }); }
          queueFn(() => { if (kit) kit.root(false); });
        } else if (kit) {
          kit.fade(0, 1.2); kit.root((w === 'T' && tX.seated) || (w === 'H' && at === 'hanHold' && tag === 'done'));   // (let go: rooted until the run, as live)
          // all three already held before a Continue: the fourth piece comes again
          if (w === 'T' && held.size >= PIECE_N) { queueGap(1.0); queueFn(() => theUnknown()); }
          // let go already, before a Continue: the piece on the glass, and his last words still to say, then the run
          if (w === 'H' && at === 'hanHold' && tag === 'done') { queueGap(1.4); queueLine('z4go', () => after(SECS.z4go + 0.3, () => runOut())); }
        }
      });
    }

    /* ------------------------------------------------------- the decision */
    const _ndc = new THREE.Vector3();
    const INTERACT_R = 2.4;
    const pile = new THREE.Group(); pile.position.copy(PILE_POS); world.add(pile);
    const pileLive = () => decOpen && phase === 'decide' && worldOf(yaw.position.x) === 'T';   // (v22.3: not while z4feel is still said)
    function pileDist() { return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z); }
    function pileScreen() { camera.updateMatrixWorld(); return _ndc.set(PILE_POS.x, 1.0, PILE_POS.z).project(camera); }
    function pileInView() {
      if (!pileLive()) return false;
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 1.1 && Math.abs(n.y) < 1.1;
    }
    function pointerHitsPile() { return pileLive() && pileDist() < INTERACT_R; }
    function interactPile() {
      if (!pileLive()) return false;
      startDecision();
      return true;
    }

    /* ------------------------------------------------------------- hotspots
       Anchors at EYE height on the thing itself (the v7.5 law); the looks are
       PRESSED, never timed (v21.9's pressAim) */
    const _tapRay = new THREE.Raycaster(), _tapPtr = new THREE.Vector2(), _tapHit = new THREE.Vector3();
    const tapBox = (x0, y0, z0, x1, y1, z1) => {
      const bb = new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1));
      return (cx, cy) => {
        camera.updateMatrixWorld();
        _tapPtr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
        _tapRay.setFromCamera(_tapPtr, camera);
        return !!_tapRay.ray.intersectBox(bb, _tapHit);
      };
    };
    const hotspots = [
      { id: 'lkBottles', lookKey: 'bottles', pos: { x: YSHOP.x0 + 0.3, y: 1.3, z: -3.08 }, radius: 6, aim: 0.30, pressAim: true, once: true, markFar: 6, prompt: W.lookBottles,
        enabled: () => phase === 'yin' && quiet(), onInteract() { return lookAt('bottles'); } },
      { id: 'lkPhotos', lookKey: 'photos', pos: { x: YSHOP.x1 - 0.1, y: 1.7, z: -5.9 }, radius: 6, aim: 0.30, pressAim: true, once: true, markFar: 6, prompt: W.lookPhotos,
        enabled: () => phase === 'yin' && quiet(), onInteract() { return lookAt('photos'); } },
      { id: 'lkAltar', lookKey: 'altar', pos: { x: YALT.x, y: 1.15, z: YALT.z + 0.15 }, radius: 7, aim: 0.30, pressAim: true, once: true, markFar: 7, prompt: W.lookAltar,
        enabled: () => phase === 'yin' && quiet(), onInteract() { return lookAt('altar'); } },
      { id: 'keeper', pos: { x: KEEP.x, y: 1.35, z: KEEP.z }, radius: 2.6, prompt: W.hotKeeper, markY: 0.3,
        enabled: () => phase === 'yinKeeper' && quiet(), onInteract() { return keeperShows(); } },
      { id: 'locket', pos: { x: YBOX.x, y: YCNT.top + 0.1, z: YBOX.z }, radius: 2.2, prompt: W.hotLocket, markY: 0.2,
        enabled: () => phase === 'yinHold' && !yin.on && !yin.setDown && quiet(), onInteract() { return pickLocket(); } },
      { id: 'owner', pos: { x: HX + 3.98, y: 1.45, z: -2.45 }, radius: 2.7, prompt: W.hotOwner, markY: 0.3,
        enabled: () => phase === 'han' && quiet(), onInteract() { return ownerShows(); } },
      { id: 'hanuman', pos: { x: HX + H.LPT.x, y: H.RCNT.top + 0.12, z: H.LPT.z }, radius: 2.2, prompt: W.hotHanuman, markY: 0.12,
        hits: tapBox(HX + H.LPT.x - 0.14, H.RCNT.top, H.LPT.z - 0.14, HX + H.LPT.x + 0.14, H.RCNT.top + 0.2, H.LPT.z + 0.14),
        enabled: () => phase === 'hanHold' && !hanX.on && !hanX.released && stand.k > 0.9 && quiet(), onInteract() { return pickHanuman(); } },
      { id: 'stool', pos: { x: TSTOOL.x, y: 0.8, z: TSTOOL.z }, radius: 1.8, prompt: W.hotStool, markY: 0.25,
        enabled: () => phase === 'tray' && !tX.seated && quiet(), onInteract() { return sitDown(); } },
      { id: 'pcLersi', pos: pieceAt('lersi'), radius: 1.6, prompt: W.hotLersi, markY: 0.06,
        hits: tapBox(pieceAt('lersi').x - 0.06, TCNT.top, TTRAY.z - 0.07, pieceAt('lersi').x + 0.06, TCNT.top + 0.16, TTRAY.z + 0.07),
        enabled: () => pieceReady('lersi'), onInteract() { return holdPiece('lersi'); } },
      { id: 'pcWess', pos: pieceAt('wess'), radius: 1.6, prompt: W.hotWess, markY: 0.12,
        hits: tapBox(pieceAt('wess').x - 0.06, TCNT.top, TTRAY.z - 0.07, pieceAt('wess').x + 0.06, TCNT.top + 0.2, TTRAY.z + 0.07),
        enabled: () => pieceReady('wess'), onInteract() { return holdPiece('wess'); } },
      { id: 'pcNaga', pos: pieceAt('naga'), radius: 1.6, prompt: W.hotNaga, markY: 0.06,
        hits: tapBox(pieceAt('naga').x - 0.05, TCNT.top, TTRAY.z - 0.07, pieceAt('naga').x + 0.05, TCNT.top + 0.1, TTRAY.z + 0.07),   // (v22.1: the ball on its stand)
        enabled: () => pieceReady('naga'), onInteract() { return holdPiece('naga'); } }
    ];
    for (const h of hotspots) { const en = h.enabled; h.enabled = () => !wDark && (!en || en()); }   // (v22.3: none under an arrival's black)

    /* ---------------------------------------------------------- per frame */
    function watchTick() {
      const x = yaw.position.x, z = yaw.position.z;
      if (phase === 'yinDone' && worldOf(x) === 'Y' && z > -0.2 && Math.abs(x) < 0.7 && quiet()) leaveYin();
    }
    const wallNow = () => performance.now() / 1000;
    let lastFrame = 0;
    function updateNotes(dt, t) {
      const now = wallNow();
      const wdt = lastFrame ? Math.min(0.5, now - lastFrame) : 0; lastFrame = now;
      /* (v22.3, L8-2: World T's street is merged a batch a material, the batches' spheres 95 m across, so they passed the
         frustum from World Y, both pockets and ending B's room and went to the GPU to be clipped by its far plane —
         it is drawn only from World T itself, the shop, the five-foot way and the road) */
      if (tLive.streetG) tLive.streetG.visible = yaw.position.x < -100 && yaw.position.z > -150;
      yTick(wdt); peopleTick(wdt);
      const st = getState();
      yinTick(wdt, st); mixBedsY(wdt, st); mixBedsM(wdt);
      hTick(wdt); mixBedsH(wdt, st);
      tTickAll(wdt, st); mixBedsT(wdt, st); mixBedsE(wdt, st);
      const live = st === 'play' || st === 'unlock' || st === 'choose';
      /* a Continue into World H or T is put there UNDER the chapter card, so the card lifts on the shop it resumes in —
         not on the Yin shop for the frames before play boots the phase, then black, then the shop (CP11) */
      if (!booted && !preplaced && kit) {
        const RA = resumeAt(kit.getPhase());
        if (RA) { preplaced = RA.w; placeIn(RA.w); if (RA.w === 'H') hEnter(RA.at, RA.tag); else tEnter(RA.at, true); }
      }
      if (!live) { lastWall = 0; return; }
      if (lastWall) dayClock.t += Math.min(0.5, now - lastWall);
      lastWall = now;
      if (!booted) {
        booted = true;
        applyPhase(kit ? kit.getPhase() : null);
      }
      runTodo(); runSpeak(); runQueue();
      if (st !== 'play') return;
      watchTick(); wrongTick(); hAmbTick(); tAmbTick(); tZoneTick();
    }
    function updatePile() {}
    function updateFire() {}
    function updateSlow() {}

    /* ------------------------------------------------------------ a resume
       A Continue lands on the order still open, in its world: a look spent is
       spent, a piece held is held; an experience is begun again from its
       pickup (never resumed half-way). */
    /* where a saved phase resumes past World Y: the world, the phase it enters on, its tag — and, for the tray, the pieces
       already held. Shared by applyPhase and the preplace under the chapter card */
    function resumeAt(p0) {
      const tag = String(p0 || '').split(':'), p = PHASES.includes(tag[0]) ? tag[0] : 'yin', at = PHASES.indexOf(p);
      if (at >= PHASES.indexOf('tray')) {
        if (p === 'trayHold' && tag[1]) for (const k of tag[1].split(',')) if (['lersi', 'wess', 'naga'].includes(k)) held.add(k);
        if (p === 'decide') { held.add('lersi'); held.add('wess'); held.add('naga'); }
        return { w: 'T', at: p === 'decide' ? 'trayHold' : p };
      }
      if (at >= PHASES.indexOf('han')) return { w: 'H', at: p, tag: tag[1] };
      return null;
    }
    function applyPhase(p) {
      const RA = resumeAt(p);
      if (RA) { toWorld(RA.w, true, RA.at, RA.tag); return; }
      const tag = String(p || '').split(':');
      p = tag[0];
      if (!PHASES.includes(p)) p = 'yin';
      if (p === 'yin' && tag[1]) for (const k of tag[1].split(',')) if (['bottles', 'photos', 'altar'].includes(k)) looked.add(k);
      for (const h of hotspots) if (h.lookKey && looked.has(h.lookKey)) h.done = true;
      if (p === 'yin' && looked.size >= LOOK_N) p = 'yinKeeper';
      const setDown = p === 'yinHold' && tag[1] === 'down';      // set down already: at the door, her merit line again
      if (setDown) p = 'yinDone';
      /* the experience is begun again from its pickup (yinHold: the box open, the locket in it); after it, the box
         stays open, the tape stopped, and the door waits */
      if (p === 'yinHold' || p === 'yinDone') { if (yLive.box) { yLive.box.open = 1; yLive.box.lid.rotation.z = -1.9; } }
      if (p === 'yinDone') { yin.stopped = true; yin.clicked = true; yin.rate = 0.02; }
      /* v22.3 (L1-2): set down already, her merit line not yet begun — the whole answer is said again, as live: his
         promise, the bell, her two lines, him standing at her box (rooted, no order), and the door's order on her merit
         line (yinDone). It used to resume on her merit line alone, so a save taken in the ~11 s after the set-down lost
         the promise the merit note and ending B refer back to. They pay nothing. */
      if (setDown) {
        yin.setDown = true;
        setPhase('yinHold', 'down');
        if (kit) kit.root(true);
        queueGap(1.0);
        queueLine('z4yin');
        queueFn(() => { yin.bellSwing = 0.6; if (worldSfx) worldSfx('y4bell', 0.3, 1, panAt(DOORBELL.x, DOORBELL.z)); });
        queueGap(1.2);
        queueLine('yk4heard', () => personTalk(yLive.keeper, SECS.yk4heard));
        queueLine('yk4merit', () => { personTalk(yLive.keeper, SECS.yk4merit); yinDone(); });
        return;
      }
      setPhase(p, p === 'yin' && looked.size ? [...looked].join(',') : undefined);
      if (p === 'yinDone' && kit && kit.waypoint) kit.waypoint({ x: 0, y: 1.3, z: 0.1 });
      /* v22.3 (L1-3): a Continue saved while she handed it over (yinHold, her last line spoken over the bookmark) hears
         her say it again before the box is offered — the order to pick it up is hers */
      if (p === 'yinHold') queueLine('yk4gentle', () => personTalk(yLive.keeper, SECS.yk4gentle));
    }

