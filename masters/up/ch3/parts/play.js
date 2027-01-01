    /* ================================================================== */
    /* THE THING YOU CAN ACT ON                                           */
    /* ================================================================== */
    /* The altar, at the front, which you have to walk the whole aisle to get
       a proper look at. The radius stops you short of the ritual space — the
       medium's stool is a blocker — so the decision opens from the head of
       the aisle, which is exactly where a fifteen-year-old would actually
       be standing. */
    const PILE_POS = new THREE.Vector3(ALTAR.x, 0, ALTAR.z);
    /* Wide, because the RITUAL SPACE is walled off (see blockers) and the
       player is stopped at the head of the aisle, three and a half metres
       short of the altar. The first pass let them walk to within half a
       metre of the medium's back, which is both wrong about how anyone
       behaves at one of these and a bad shot: at that range he is an
       anonymous dark shape filling the frame. */
    const INTERACT_R = 4.0;
    const HIGHLIGHT_R = 6.6;
    const MARK_R = 13.0;

    const ringGeo = new THREE.RingGeometry(1.35, 1.85, 40);
    const altarRing = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({
      color: 0x63d6c8, transparent: true, opacity: 0, side: THREE.DoubleSide,
      depthWrite: false, fog: false }));
    altarRing.rotation.x = -Math.PI / 2;
    altarRing.position.set(0, 0.03, 0.55);
    altarRing.visible = false;
    altar.add(altarRing);

    /* v14.7 (Chad: "The exclamation mark on the tangki altar is way too
       small, and not very visible"): the mark is the SAME jade diamond with
       a "!" that the engine puts over the amulet and every hotspot, so the
       player reads the next place to go in the language the last one used;
       it is drawn OVER the tent (no depth test, a late render order),
       because from the back of the aisle forty-eight chairs and thirty
       heads stand between him and the altar; and updatePile keeps its SIZE
       ON SCREEN steady by growing it with distance. */
    const markGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeSoftDot('rgba(99,214,200,0.85)', 'rgba(99,214,200,0)'),
      transparent: true, depthWrite: false, depthTest: false, fog: false,
      blending: THREE.AdditiveBlending }));
    markGlow.scale.setScalar(0.9);
    markGlow.renderOrder = 20;
    const mark = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeMark(cnv), transparent: true, depthWrite: false, depthTest: false, fog: false,
      sizeAttenuation: true }));
    mark.scale.setScalar(0.30);
    mark.renderOrder = 21;
    const markRoot = new THREE.Group();
    markRoot.position.set(0, 2.05, 0.30);
    markRoot.visible = false;
    markRoot.add(markGlow, mark);
    altar.add(markRoot);

    const _ndc = new THREE.Vector3(), _ray = new THREE.Raycaster(), _ptr = new THREE.Vector2();
    const syncCamera = () => {
      camera.updateWorldMatrix(true, false);
      camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    };
    function pileDist() {
      return Math.hypot(yaw.position.x - PILE_POS.x, yaw.position.z - PILE_POS.z);
    }
    function pileScreen() {
      syncCamera();
      return _ndc.set(PILE_POS.x, 1.10, PILE_POS.z).project(camera);
    }
    function pileInView() {
      if (!amuletWorn()) return false;        // v14.7: locked until the amulet is worn (v12.5: inView says LIVE)
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
    }
    function pointerHitsPile(cx, cy) {
      if (!amuletWorn() || pileDist() > INTERACT_R) return false;
      syncCamera();
      _ptr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
      _ray.setFromCamera(_ptr, camera);
      if (_ray.intersectObjects([tableTop, cloth, eBody], false).length) return true;
      const n = pileScreen();
      if (n.z > 1) return false;
      const sx = (n.x * 0.5 + 0.5) * innerWidth, sy = (-n.y * 0.5 + 0.5) * innerHeight;
      return Math.hypot(cx - sx, cy - sy) < Math.min(innerWidth, innerHeight) * 0.11;
    }
    function canInteract() { return getState() === 'play' && pileDist() < INTERACT_R && amuletWorn(); }
    function interactPile() {
      if (!canInteract()) return false;
      startDecision();
      return true;
    }

    /* ================================================================== */
    /* v14.7 · THE AMULET FLOW                                            */
    /* ================================================================== */
    /* Chad: "the player must go through this amulet flow completely, before
       the player can talk to the tangki to proceed." So the altar is LOCKED
       — no mark, no ring, no badge, no tap, no decision — until the amulet
       is worn, and the HUD walks him through it: take it off her table (E,
       the badge, or a tap on the amulet itself), the Item Unlocked splash
       (the engine's), her line, the bag pulsing (kit.give), equip it in the
       AMULET box, OBJECTIVE COMPLETE — and the chapter is its own again.
       The step is DERIVED from the bag every frame (e2c3's torch rule,
       v11.6), never stored: a Continue lands on the right order whatever
       was saved, a player who takes it off before the altar is asked again
       without a COMPLETE for going backwards (v8.7: a HUD that congratulates
       a step undone is lying), and one who already wears it on arrival has
       no flow at all. A fresh run of this chapter (reset) puts it back on
       her table — the auntie gives it every time the chapter is played, the
       way e2c3's torch lies on the ground every time. */
    const TOUCH = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    const amuletWorn = () => !kit || !kit.equipped || kit.equipped('amulet');
    let amStep = -2;                  // -2 not begun, 0 take it, 1 equip it, 2 worn
    function amuletStep() {
      if (!kit || !kit.objective || getState() !== 'play') return;
      const has = kit.has('amulet'), worn = kit.equipped('amulet');
      const want = !has ? 0 : !worn ? 1 : 2;
      if (want === amStep) return;
      const first = amStep === -2, back = !first && want < amStep;
      if (first && want === 2) { amStep = 2; return; }          // worn on arrival: no flow at all
      amStep = want;
      const opts = (first || back) ? { complete: false } : undefined;
      if (want === 0) {
        kit.objective(DATA.words.objAmulet, opts);
        if (kit.itemWarm) kit.itemWarm('amulet');               // the splash opens on the model, not its stand-in
      } else if (want === 1) {
        kit.objective(DATA.words.objEquip, opts);
        if (kit.urge) kit.urge('amulet');                       // the bag pulses until it is worn
      } else kit.objective(null, opts);                         // OBJECTIVE COMPLETE, and the altar is open
    }
    function takeAmulet() {
      if (!kit || !kit.give || getState() !== 'play' || kit.has('amulet')) return false;
      if (!kit.give('amulet')) return false;
      amuletRoot.visible = false;
      if (kit.unlock) kit.unlock('amulet');
      giftBegin();
      return true;
    }
    function pointerHitsAmulet(cx, cy) {
      if (!amuletRoot.visible) return false;
      syncCamera();
      _ptr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
      _ray.setFromCamera(_ptr, camera);
      return _ray.intersectObject(amProxy, false).length > 0;
    }
    /* the press: inside 1.8 m from any view (a thing on a table at arm's
       length is under the lens — e2c3's torch reason), its anchor above the
       amulet so the engine's `!` stands over it */
    const amuletSpot = { id: 'amulet', pos: { x: AM.x, y: 0.95, z: AM.z }, radius: 1.8, anyView: true,
      markY: 0.14, prompt: TOUCH ? DATA.words.hotAmuletTouch : DATA.words.hotAmulet,
      enabled: () => amuletRoot.visible && getState() === 'play',
      hits: pointerHitsAmulet, onInteract() { return takeAmulet(); } };

    /* HER LINE. "Ah boy, you like this one? Auntie give it to you, keep it
       well!" — a beat after the pickup (under the splash, which is see-
       through), on her talking take, turned from her table to the boy, and
       back to her papers when she is done. On WALL time: the chapter's dt
       is clamped and this is a sentence, not an animation. The turn and the
       talking take are timed from the moment the LINE STARTS, not from the
       pickup: the first splash of a session builds the item renderer, and a
       long frame there (measured: six seconds on a software-rendered box)
       used to spend the whole beat before her voice had begun, so she
       turned back and fell silent-bodied under her own sentence. The audio
       and the wall clock both run through a stall, so from the line's start
       they stay together. If the decision or a scene opens while she is
       still turned to him (a player who equips it and reaches the altar in
       under seven seconds), she is put back at her table on that frame and
       the beat ends: the story is the chapter's again, and a scene's snap()
       must not record her mid-turn and hand that back at its end. */
    const GIFT_AT = 0.9, GIFT_LINE = 4.99, GIFT_TURN = 0.6, GIFT_BACK = 0.8;
    let gift = null;
    const turnTo = (a, b, k) => {
      let d = (b - a) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return a + d * k;
    };
    const ease = k => k * k * (3 - 2 * k);
    function giftBegin() { gift = { t0: performance.now(), tLine: 0, from: auntie.rotation.y, to: auntie.rotation.y }; }
    function updateGift() {
      if (!gift) return;
      const st = getState();
      if (st === 'cine' || st === 'decide') {
        auntie.rotation.y = gift.from;
        if (auntTalk) auntSet(false);
        gift = null;
        return;
      }
      const now = performance.now();
      if (!gift.tLine) {
        if ((now - gift.t0) / 1000 < GIFT_AT) return;
        gift.tLine = now;
        gift.to = Math.atan2(yaw.position.x - auntie.position.x, yaw.position.z - auntie.position.z);
        auntSet(true);
        if (worldSfx) worldSfx('v3aunt6', 1.0); if (kit && kit.said) kit.said('v3aunt6');
      }
      const u = (now - gift.tLine) / 1000;
      if (u < GIFT_LINE) { auntie.rotation.y = turnTo(gift.from, gift.to, ease(Math.min(1, u / GIFT_TURN))); return; }
      if (auntTalk) auntSet(false);
      const k = Math.min(1, (u - GIFT_LINE) / GIFT_BACK);
      auntie.rotation.y = turnTo(gift.to, gift.from, ease(k));
      if (k >= 1) { auntie.rotation.y = gift.from; gift = null; }
    }

    function updatePile(t) {
      if (getState() === 'cine' || !amuletWorn()) {   // v14.7: no mark, no ring, while the altar is locked
        markRoot.visible = altarRing.visible = false;
        return;
      }
      /* v14.7 (Chad: "the blue glowing colour ring around the altar/tangki
         does not appear until player is near to it. It should always be
         visible ... so that player knows where to go next. But it should
         only appear after the entire amulet flow is completed."). Since
         v4.1 both faded in by distance — the mark from MARK_R 13 m, the ring
         from HIGHLIGHT_R 6.6 m — the rule every episode-1 chapter shares,
         written for a walk toward one thing from where you stand. Chapter 3
         now sends the player away first, to the auntie's table 8.75 m off
         (and he starts 19.8 m out), so the rule hid the next place to go at
         the one moment he needs it. Once the amulet is worn both are ON at
         any distance: the mark at full strength and a steady size on screen
         (about 0.09 of its distance, never under 0.5 m), the ring pulsing,
         brighter as he closes in. The return above is the gate: nothing at
         all until the flow is done. */
      const dist = pileDist();
      markRoot.visible = true;
      const beat = 0.72 + 0.28 * Math.sin(t * 3.1);
      const size = Math.max(0.5, dist * 0.09);
      markRoot.position.y = 2.75 + size * 0.5 + Math.sin(t * 1.9) * 0.06 * size;   // clear of Guan Gong's head behind him
      mark.material.opacity = 1;
      mark.scale.setScalar(size * (0.93 + beat * 0.11));
      markGlow.scale.setScalar(size * 2.2);
      markGlow.material.opacity = 0.35 + 0.35 * beat;
      const near = THREE.MathUtils.clamp(
        (HIGHLIGHT_R - dist) / (HIGHLIGHT_R - INTERACT_R), 0, 1);
      altarRing.visible = true;
      altarRing.material.opacity = (0.55 + 0.30 * Math.sin(t * 2.6)) * (0.75 + 0.25 * near);
    }

    /* ================================================================== */
    /* WHAT MOVES                                                         */
    /* ================================================================== */
    let noteStorm = 1;              // the contract's name for "how much air"
    let drumBeat = 1;               // scenes slow the ritual and stop it
    let crowdLife = 1;              // and can freeze the audience dead

    const _m4 = new THREE.Matrix4();
    function updateNotes(dt, t) {
      /* The canvas, breathing. A tentage in still air still moves, and it is
         the only thing above your head in this whole chapter. The panels
         nearest the eave move most, because that is the edge that is only
         tied down every four metres. */
      const cp = canvasGeo.attributes.position.array;
      for (let i = 0; i < cp.length; i += 3) {
        const u = canvasBase[i], v = canvasBase[i + 1];
        const edge = Math.abs(u) / T.x;                 // 0 at the ridge, 1 at the eave
        cp[i + 2] = canvasBase[i + 2]
          + (Math.sin(t * 0.9 + v * 0.42 + u * 0.3) * 0.055
           + Math.sin(t * 0.4 + v * 0.2) * 0.035) * noteStorm * (0.15 + edge);
      }
      canvasGeo.attributes.position.needsUpdate = true;
      const sp2 = skirtGeo.attributes.position.array;
      for (let i = 0; i < sp2.length; i += 3) {
        sp2[i + 2] = skirtBase[i + 2]
          + Math.sin(t * 1.3 + skirtBase[i] * 0.5) * 0.05 * noteStorm;
      }
      skirtGeo.attributes.position.needsUpdate = true;

      /* THE CAST'S OWN CLIPS RUN IN EVERY STATE — v5.19, and this is the
         line that was missing. Everything below the early return is an
         AMBIENT POSE WRITE, and a cutscene must own those or its staging is
         overwritten on the same frame. A MIXER is not a pose write: it
         plays the take a scene has explicitly asked for. Running them
         together meant that from the first frame of every cutscene the
         tang-ki stopped dead — the long hold that is the whole of scene A,
         the face-to-face that is the whole of scene B, and the magic take
         Chad asked for in all three — and thirty seated people stopped with
         him. Chad found it: "why is the tangki animation always frozen in
         the cutscenes". So the mixers move ABOVE the return; only the poses
         stay below it.
            The crowd still answers `crowdLife`, because a scene that drives
         it to 0 ("everything stops at once") means that, and only that. */
      if (medMixer) medMixer.update(dt * (medRate !== null ? medRate
        : medCur === 'idle3' ? Math.min(Math.max(drumBeat, 0.45), 2.4)
        : 1));
      for (const em of encikMixers) em.update(dt * crowdLife);
      for (const sm of specialMixers) sm.update(dt * crowdLife);
      /* v5.22: the auntie's idle runs with the tent (a scene that stills
         everyone stills her), her talking take at full speed; and the
         slide undoes the two takes' root offset as the mixer blends them */
      if (auntMixer) {
        auntMixer.update(auntTalk ? dt : dt * crowdLife);
        auntSlide(auntTalkAct.getEffectiveWeight());
      }
      if (brazMixer) brazMixer.update(brazTalk ? dt : 0);   // frame 0 held until a scene asks

      /* v14.7: the amulet — its table copy and glow, the HUD's order, and
         her line — before the return, because the copy's visibility and the
         end of her beat must be settled in every state */
      updateAmulet(t);
      amuletStep();
      updateGift();

      /* THE RITUAL, and a cutscene owns it outright while one is running.
         Without this, a scene that poses the medium or throws his flags up
         is overwritten by this function on the very same frame — the head
         survived only because nothing here writes head.rotation. */
      if (getState() === 'cine') return;

      // the priest keeps the beat, and the drum is the tent's pulse
      const swing = Math.sin(t * 2.4 * drumBeat);
      handDrum.rotation.z = swing * 0.16 * drumBeat;
      handDrum.children[1].rotation.z = 0.6 + Math.max(0, swing) * 0.5 * drumBeat;

      /* The medium. A slow tremor, and the flags turning over — enough that
         he is clearly not sitting still, never so much that he reads as a
         puppet. A cutscene takes this over by setting drumBeat to 0. */
      const md = medium.userData;
      md.head.position.x = Math.sin(t * 5.7) * 0.012 * drumBeat;
      md.torso.rotation.z = Math.sin(t * 1.7) * 0.05 * drumBeat;
      medium.rotation.z = Math.sin(t * 0.9) * 0.02 * drumBeat;
      /* v4.8: the proxy head's tremor is re-laid onto his head bone, so the
         scenes' drives reach the model without knowing it exists. It stays
         BELOW the return with the other pose writes — `+=` on top of the
         value the mixer just wrote is only safe while the mixer and this
         line run on the same frame, which they do here and only here.
         (The mixers themselves moved above the return at v5.19.) */
      if (medHead) medHead.rotation.z += md.head.position.x * 7;
      for (let i = 0; i < flags.length; i++) {
        flags[i].rotation.z = (i ? 1 : -1) * (0.5 + Math.sin(t * 2.1 + i) * 0.35 * drumBeat);
      }

      // and the crowd, which breathes and does nothing else at all
      for (const f of crowd) {
        const ph = f.userData.ph;
        f.position.y = Math.sin(t * 1.1 + ph) * 0.008 * crowdLife;
        f.userData.head.rotation.y = Math.sin(t * 0.37 + ph) * 0.09 * crowdLife;
      }
      for (const f of standers) {
        const ph = f.userData.ph;
        f.position.y = Math.sin(t * 0.9 + ph) * 0.010 * crowdLife;
      }

      // embers, going up out of the brazier and the joss
      for (let i = 0; i < sparks.length; i++) {
        const s2 = sparks[i];
        s2.y += dt * s2.rise * noteStorm;
        if (s2.y > 3.6) { s2.y = 0.75; s2.ph = Math.random() * 10; }
        _m4.makeRotationY(t * 1.4 + s2.ph);
        _m4.setPosition(
          s2.ox + Math.sin(t * 1.1 + s2.ph) * s2.spread * (0.4 + s2.y * 0.3),
          s2.y,
          s2.oz + Math.cos(t * 0.9 + s2.ph) * s2.spread * (0.4 + s2.y * 0.3));
        flying.setMatrixAt(i, _m4);
      }
      flying.instanceMatrix.needsUpdate = true;

      /* The smoke columns. One shared material, so a puff cannot fade on its
         own — it grows instead, which at this opacity reads the same and
         costs one material rather than sixteen. */
      for (const p of puffs) {
        const rise = (t * 0.22 + p.ph) % 2.4;
        p.sp.position.y = p.base + rise;
        p.sp.position.x = (p.atBraz ? BRAZ.x : ALTAR.x)
          + Math.sin(t * 0.5 + p.ph) * 0.16 * (0.3 + rise / 2.4);
        p.sp.scale.setScalar(p.size * (0.55 + rise * 0.42));
      }
    }

    function updateFire(t) {
      const fl = 0.86 + Math.sin(t * 7.3) * 0.09 + Math.sin(t * 19.1) * 0.05;
      if (getState() !== 'cine') {
        fireLight.intensity = 3.4 * fl;
        brazLight.intensity = 2.8 * (BRAZFIRE ? 0.84 * BRAZFIRE.level(t) : 0.82 + Math.sin(t * 5.1) * 0.14 + Math.random() * 0.05);
        mouth.material.color.setHSL(0.045, 1, 0.40 + fl * 0.13);
        for (const f of flames) f.scale.y = 0.86 + fl * 0.3;
      }
    }

    function updateSlow(sdt, t) {
      const p = haze.geometry.attributes.position.array;
      for (let i = 0; i < HAZE_N; i++) {
        p[i * 3 + 1] += sdt * (0.02 + (hazeSeed[i] % 1) * 0.035) * noteStorm;
        p[i * 3] += Math.sin(t * 0.24 + hazeSeed[i]) * sdt * 0.05;
        if (p[i * 3 + 1] > 3.9) {
          p[i * 3 + 1] = 0.2;
          p[i * 3] = (Math.random() - 0.5) * T.x * 1.95;
          p[i * 3 + 2] = (Math.random() - 0.5) * T.z * 1.95;
        }
      }
      haze.geometry.attributes.position.needsUpdate = true;
    }

    /* ------------------------------------------------------ cutscene state */
    function snap() {
      return {
        storm: noteStorm, beat: drumBeat, life: crowdLife, medR: medRate,
        tent: tentLights.map(l => l.intensity),
        keyI: key.intensity, fire: fireLight.intensity, braz: brazLight.intensity,
        mediumRot: medium.rotation.clone(),
        mediumPos: medium.position.clone(),   // scene B borrows his body
        headRot: medium.userData.head.rotation.clone(),
        headPos: medium.userData.head.position.clone(),
        oddRot: chairRot[ODD_I], backRot: chairRot[BACK_I],
        auntieRot: auntie.rotation.y,
        brazRot: standers[2].rotation.y,     // v5.22: she turns to him in scene B
        hero: heroNote.visible, hazeOp: haze.material.opacity
      };
    }
    function restore(s) {
      noteStorm = s.storm; drumBeat = s.beat; crowdLife = s.life;
      medRate = s.medR === undefined ? null : s.medR;
      auntIdle();                        // v5.21: a skipped scene leaves her idle
      brazIdle();                        // v5.22: and the woman at the brazier too
      /* v5.19: and put him back on the rest take. A scene that is SKIPPED
         never reaches its own `medPlay('idle3')`, so he was left casting.
         Invisible until this build, because he was frozen anyway; now the
         mixer runs and he would spell-cast through the rest of the chapter.
         (ch5 learned the same lesson at v5.07 with the walk take.) */
      medPlay('idle3', 1, 0);
      tentLights.forEach((l, i) => { l.intensity = s.tent[i]; });
      key.intensity = s.keyI;
      fireLight.intensity = s.fire;
      brazLight.intensity = s.braz;
      medium.rotation.copy(s.mediumRot);
      medium.position.copy(s.mediumPos);
      medium.userData.head.rotation.copy(s.headRot);
      medium.userData.head.position.copy(s.headPos);
      chairRot[ODD_I] = s.oddRot; placeChair(ODD_I);
      chairRot[BACK_I] = s.backRot; placeChair(BACK_I);
      for (const im of chairIMs) im.instanceMatrix.needsUpdate = true;
      auntie.rotation.y = s.auntieRot;
      if (s.brazRot !== undefined) standers[2].rotation.y = s.brazRot;
      heroNote.visible = s.hero;
      haze.material.opacity = s.hazeOp;
    }

    // taken before a frame has run, so a restart gets the pristine values
    // however many times you go round
    const REST = {
      tent: tentLights.map(l => l.intensity),
      keyI: key.intensity,
      oddRot: chairRot[ODD_I], backRot: chairRot[BACK_I],
      auntieRot: auntie.rotation.y,
      brazRot: standers[2].rotation.y
    };
    function reset() {
      noteStorm = 1; drumBeat = 1; crowdLife = 1; medRate = null;
      /* v14.7: a fresh run of the chapter puts the amulet back on her table,
         and the order back to its start (the v8.1 law: whatever a run
         changed, the reset changes back — here in the bag's form, as e2c3
         takes its torch back) */
      if (kit && kit.take && kit.has && kit.has('amulet')) kit.take('amulet');
      amStep = -2; gift = null;
      auntIdle();
      brazIdle();
      medPlay('idle3', 1, 0);        // v5.19: never restart him mid-spell
      tentLights.forEach((l, i) => { l.intensity = REST.tent[i]; });
      key.intensity = REST.keyI;
      medium.rotation.set(0, 0, 0);
      medium.position.set(MEDIUM.x, 0, MEDIUM.z);
      medium.userData.head.rotation.set(0, 0, 0);
      medium.userData.head.position.set(0, MED_HEAD_Y, 0);
      chairRot[ODD_I] = REST.oddRot; placeChair(ODD_I);
      chairRot[BACK_I] = REST.backRot; placeChair(BACK_I);
      for (const im of chairIMs) im.instanceMatrix.needsUpdate = true;
      auntie.rotation.y = REST.auntieRot;
      standers[2].rotation.y = REST.brazRot;
      heroNote.visible = true;
      haze.material.opacity = 0.34;
    }

    /* ------------------------------------------------------------ collision
       There are no walls here, so the furniture is the level. The six
       seating blocks are built BY HAND rather than through
       Box3.setFromObject().expandByScalar(), and that is load-bearing:

         collide()   tests the player at y = 1.0
         lineClear() marches HER sightline at y = 1.4

       A box that tops out at 1.20 therefore stops you walking through the
       chairs and does NOT block her being seen over them — which is the
       entire staging of this chapter. An expanded box would reach 1.17+ from
       a 0.95 chair and start eating her appearances at random. */
    function blockers() {
      const out = [];
      const box = (x0, x1, y1, z0, z1) => out.push(new THREE.Box3(
        new THREE.Vector3(Math.min(x0, x1), -0.2, Math.min(z0, z1)),
        new THREE.Vector3(Math.max(x0, x1), y1, Math.max(z0, z1))));

      // the seating: two blocks a row, low enough to see over
      for (const rz of ROW_Z) {
        box(-4.10, -0.45, 1.20, rz - 0.60, rz + 0.60);
        box(0.45, 4.10, 1.20, rz - 0.60, rz + 0.60);
      }
      // and the things that are actually solid
      box(ALTAR.x - 1.75, ALTAR.x + 1.75, 2.60, ALTAR.z - 1.30, ALTAR.z + 0.75);
      /* THE RITUAL SPACE, not the man: the whole floor between the front row
         and the altar, which is the part of a tentage nobody walks into. It
         is what stops the player at the head of the aisle. */
      box(-1.35, 1.35, 1.60, -6.40, -4.05);
      box(-2.35, -1.15, 1.90, -7.10, -5.90);                       // the priest
      box(BRAZ.x - 0.75, BRAZ.x + 0.75, 1.20, BRAZ.z - 0.75, BRAZ.z + 0.75);
      box(PAPER.x - 1.35, PAPER.x + 0.75, 1.20, PAPER.z - 1.20, PAPER.z + 1.20);
      // the giant joss, which stands OUTSIDE the altar's own box
      for (const bx of [-2.0, 2.0]) {
        box(ALTAR.x + bx - 0.22, ALTAR.x + bx + 0.22, 2.60,
            ALTAR.z + 0.10 - 0.22, ALTAR.z + 0.10 + 0.22);
      }
      // the poles, so you cannot walk out through the frame — including the
      // two CENTRE uprights, one of which stands in the entrance itself
      for (const sx of [-1, 1]) {
        for (const pz of POLE_Z) {
          box(sx * T.x - 0.22, sx * T.x + 0.22, 2.90, pz - 0.22, pz + 0.22);
        }
      }
      for (const pz of [-T.z, T.z]) box(-0.22, 0.22, 2.90, pz - 0.22, pz + 0.22);
      // and the people standing at the edges, who were walk-through
      for (const f of standers) {
        box(f.position.x - 0.28, f.position.x + 0.28, 1.20,
            f.position.z - 0.24, f.position.z + 0.24);
      }
      if (ctx.props && ctx.props.told.on) out.push(new THREE.Box3(new THREE.Vector3(-6.0, 0, -5.8), new THREE.Vector3(-4.85, 1.2, -0.3)), new THREE.Box3(new THREE.Vector3(5.2, 0, 2.2), new THREE.Vector3(6.0, 1.2, 3.5)), new THREE.Box3(new THREE.Vector3(5.3, 0, 6.2), new THREE.Vector3(6.1, 1.2, 7.0)));      // (v35.0, R316: the table of offerings, the crew's things)
      return out;
    }

    /* ------------------------------------------------------------ teardown
       Advancing a chapter is dispose() then build(), never a page reload.
       This gives the GPU back everything build() took — geometries,
       materials, and the textures hanging off them, which removing objects
       from the scene does NOT free. Copied from chapter 2 exactly, plus the
       three InstancedMesh geometries, which world.traverse() does reach but
       which are worth naming here so nobody removes them by accident.
       leaktest builds and disposes many times over and watches
       renderer.info; this discipline is the only thing that passes it. */
    function dispose() {
      alive = false;
      // v6.15: the tree stands first — their geometry and sheets are the
      // engine's shared kit, and the sweep below frees everything it reaches
      for (const g of treeStands) g.userData.disposeTrees?.();
      treeStands.length = 0;
      const geos = new Set(), mats = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
        if (o.isSprite && o.material) mats.add(o.material);
      });
      scene.remove(world);
      for (const o of owned) { o.parent?.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const im of [...chairIMs, flying]) im.dispose?.();   // v6.15: the trees' own InstancedMeshes went with the stand, above
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) {
          m[k]?.dispose?.();
        }
        m.dispose();
      }
      // the procedural sources, which no mesh points at directly
      for (const t of [gTex.map, gTex.rough, cTex.map, cTex.rough,
                       parkMap, parkRough, lacquerTex,
                       noteTex, dotTex, canvasTex, floralTex, goldTex]) t?.dispose?.();
      world.clear();
      S = null;
    }

    /* v14.7: her line decodes ahead of the pickup (v8.0: a sample that has
       not decoded plays nothing), and the splash's sting with it */
    if (warmSounds) warmSounds(['v3aunt6', 'itemunlock']);

    return (S = {
      world, noteTex, blockers: blockers(),
      ready: () => hdbReady,
      hotspots: [amuletSpot],                    // v14.7: the amulet on her table
      /* v14.7, for probes: the flow's step and the table copy */
      amulet: { root: amuletRoot, proxy: amProxy, pos: AM, cushion,
                get step() { return amStep; }, get gift() { return !!gift; } },
      pile: {
        pos: PILE_POS, radius: INTERACT_R, group: altar,
        dist: pileDist, screen: pileScreen, inView: pileInView,
        hits: pointerHitsPile, interact: interactPile,
        glow: () => altarRing.material.opacity
      },

      /* The contract's own prop names first — chapter 1 called them drum,
         ash, smoke and embers, and here the brazier really is a drum with
         ash in it — and then this chapter's cast, which its scenes direct. */
      drum, ash, embers, heroNote, smoke, flying, jossTips, fireLight,
      tent, tentLights, key, bounce, tubes, canvasGeo, roof, skirtL, skirtR,
      altar, tableTop, effigy, bigTips, flames, altarRing,
      medium, stool, flags, priest, handDrum, auntie, paperTable,
      brazier, brazLight, mouth, crowd, standers, crowdRoot, haze,
      seatIM, backIM, legIM, chairAt, chairRot, ODD_I, BACK_I,
      ALTAR, MEDIUM, BRAZ, PAPER, T, ROW_Z, COL_X,
      turnChair(i, ry) { chairRot[i] = ry; placeChair(i);
        for (const im of [seatIM, backIM, legIM]) im.instanceMatrix.needsUpdate = true; },
      get noteStorm() { return noteStorm; },
      set noteStorm(v) { noteStorm = v; },
      get drumBeat() { return drumBeat; },
      set drumBeat(v) { drumBeat = v; },
      /* v5.19: null hands his mixer back to the rule above (idle follows
         the ritual, a named take runs at its own speed); a number forces it,
         and 0 is the only honest way to say "he does not move". */
      get medRate() { return medRate; },
      set medRate(v) { medRate = v; },
      /* v5.21: the auntie talks only while a scene says so; v5.22: the
         setter crossfades her two takes, the woman at the brazier (kana at
         v5.22, the scolding granny since v5.29) has the same switch, and a handle so a scene can turn her */
      /* v5.29: the seating plan, for the probe — counts per kind and how
         many neighbouring pairs still share one. It must read 0. */
      seatStats: () => SEAT_KIND.__stats(),
      get auntTalk() { return auntTalk; },
      set auntTalk(v) { auntSet(v); },
      get brazierTalk() { return brazTalk; },
      set brazierTalk(v) { brazTalk = !!v; },
      get brazierWoman() { return standers[2]; },
      medPlay,                                   // v5.07: the medium's takes
      get medClip() { return medCur || null; },
      get crowdLife() { return crowdLife; },
      set crowdLife(v) { crowdLife = v; },

      updateNotes, updatePile, updateFire, updateSlow,
      setNoteTexture(tex) {
        if (!tex) return;
        noteMat.map = tex;
        noteMat.color.setScalar(1.75);
        noteMat.emissive.setScalar(0.20);
        noteMat.emissiveMap = tex;
        noteMat.needsUpdate = true;
      },
      snap, restore, reset, dispose
    });
  }

