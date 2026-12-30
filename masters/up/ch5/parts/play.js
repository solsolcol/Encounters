    /* ------------------------------------------------------- dust and motes */
    const DUST_N = LOW ? 50 : 110;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(DUST_N * 3);
    const dustSeed = new Float32Array(DUST_N);
    for (let i = 0; i < DUST_N; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * R.x * 1.8;
      dustPos[i * 3 + 1] = 0.3 + Math.random() * 2.0;
      dustPos[i * 3 + 2] = -R.z + Math.random() * (R.z + R.zNear) * 0.92;
      dustSeed[i] = Math.random() * 100;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
      map: dotTex, size: 0.015, transparent: true, opacity: 0.28,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    world.add(dust);

    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xffe7c2, transparent: true, opacity: 0.45, fog: false,
      blending: THREE.AdditiveBlending, depthWrite: false });
    const FLY_N = LOW ? 12 : 26;
    const flying = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.012, 0.012), moteMat, FLY_N);
    flying.frustumCulled = false;
    world.add(flying);
    const motes = [];
    for (let i = 0; i < FLY_N; i++) {
      motes.push({ x: 2.0 + (Math.random() - 0.5) * 1.6,
                   y: 0.4 + Math.random() * 1.6,
                   z: 1.6 + (Math.random() - 0.5) * 1.6,
                   rise: 0.03 + Math.random() * 0.05,
                   ph: Math.random() * 10 });
    }
    const smoke = dust, embers = dust;

    /* ================================================================== */
    /* THE THING YOU CAN ACT ON — the chair                                */
    /* ================================================================== */
    const PILE_POS = new THREE.Vector3(SHRINE.x, 0, SHRINE.z);
    const INTERACT_R = 1.6;
    const HIGHLIGHT_R = 2.6;
    const MARK_R = 4.4;

    const chairRing = new THREE.Mesh(
      new THREE.RingGeometry(0.34, 0.48, 40),
      new THREE.MeshBasicMaterial({ color: 0x63d6c8, transparent: true, opacity: 0,
        side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
        depthWrite: false, fog: false }));
    chairRing.rotation.x = -Math.PI / 2;
    chairRing.position.set(SHRINE.x, 0.03, SHRINE.z);
    chairRing.visible = false;
    world.add(chairRing);

    const markGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeSoftDot('rgba(99,214,200,0.50)', 'rgba(99,214,200,0)'),
      transparent: true, depthWrite: false, fog: false, sizeAttenuation: false,
      blending: THREE.AdditiveBlending }));
    markGlow.scale.setScalar(0.34);
    const mark = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeMark4(cnv), transparent: true, depthWrite: false, fog: false,
      sizeAttenuation: false }));
    mark.scale.setScalar(0.115);
    const markRoot = new THREE.Group();
    markRoot.position.set(SHRINE.x, 1.95, SHRINE.z);   // over his head
    markRoot.visible = false;
    markRoot.add(markGlow, mark);
    world.add(markRoot);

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
      return _ndc.set(PILE_POS.x, 0.6, PILE_POS.z).project(camera);
    }
    function pileInView() {
      const n = pileScreen();
      return n.z < 1 && Math.abs(n.x) < 0.97 && Math.abs(n.y) < 0.97;
    }
    function pointerHitsPile(cx, cy) {
      if (pileDist() > INTERACT_R) return false;
      syncCamera();
      _ptr.set((cx / innerWidth) * 2 - 1, -(cy / innerHeight) * 2 + 1);
      _ray.setFromCamera(_ptr, camera);
      if (_ray.intersectObject(tangki, true).length) return true;
      const n = pileScreen();
      if (n.z > 1) return false;
      const sx = (n.x * 0.5 + 0.5) * innerWidth, sy = (-n.y * 0.5 + 0.5) * innerHeight;
      return Math.hypot(cx - sx, cy - sy) < Math.min(innerWidth, innerHeight) * 0.11;
    }
    function canInteract() { return getState() === 'play' && pileDist() < INTERACT_R; }
    function interactPile() {
      if (!canInteract()) return false;
      startDecision();
      return true;
    }

    function updatePile(t) {
      if (getState() === 'cine') {
        markRoot.visible = chairRing.visible = false;
        return;
      }
      const dist = pileDist();
      const m = THREE.MathUtils.clamp(
        (MARK_R - dist) / (MARK_R - INTERACT_R) * 1.9, 0, 1);
      markRoot.visible = m > 0.01;
      if (markRoot.visible) {
        const beat = 0.72 + 0.28 * Math.sin(t * 3.1);
        markRoot.position.y = 1.35 + Math.sin(t * 1.9) * 0.08;
        mark.material.opacity = m;
        mark.scale.setScalar(0.115 * (0.93 + beat * 0.11));
        markGlow.material.opacity = m * beat * 0.55;
      }
      const near = THREE.MathUtils.clamp(
        (HIGHLIGHT_R - dist) / (HIGHLIGHT_R - INTERACT_R), 0, 1);
      const on = near > 0.01;
      chairRing.visible = on;
      if (on) chairRing.material.opacity = near * (0.62 + 0.38 * Math.sin(t * 2.6)) * 0.55;
    }

    /* ================================================================== */
    /* WHAT MOVES                                                         */
    /* ================================================================== */
    let fanSpeed = 1;
    let noteStorm = 1;              // the contract's word for "how much air"

    const _m4 = new THREE.Matrix4();
    /* the cast breathes: his clip at half rate (a man standing quietly,
       listening to a house), hers at a domestic idle. tangBow is a scene's
       own addition, laid on the head bone AFTER the mixer each frame so it
       survives the clip — the ch3/v4.8 re-lay law.                      */
    /* THE LOOK (v5.03). A person whose head never moves is the deadest
       thing in a room, and both of these stand still for minutes at a time.
       In PLAY the camera IS the boy, so they track it: yaw and pitch on the
       head, clamped to what a neck actually does, eased so it follows
       instead of snapping, and laid on AFTER the mixer like every other
       additive here. Past the clamp plus a margin — the player behind her —
       it returns to neutral rather than craning, because a head screwed
       round backwards is worse than a still one.
       CUTSCENES DEFAULT TO OFF and opt in per scene: a film cuts to cameras
       that are not a person, and this chapter's own hard cut goes UNDER the
       dining table. A head that snapped to look at that would be a horror
       of a different kind.                                              */
    const _lookP = new THREE.Vector3(), _lookH = new THREE.Vector3();
    let lookOverride = null;            // a scene may force it on (1) or off (0)
    const lookWeight = () =>
      lookOverride !== null ? lookOverride : (getState() === 'play' ? 1 : 0);
    function headLook(head, group, st, dt, w) {
      if (!head) return;
      camera.getWorldPosition(_lookP);
      head.getWorldPosition(_lookH);
      const dx = _lookP.x - _lookH.x, dz = _lookP.z - _lookH.z;
      const flat = Math.hypot(dx, dz);
      let dy = Math.atan2(dx, dz) - group.rotation.y;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));        // wrap to +-PI
      /* AIM FROM THE EYES, AND SET PITCH ABSOLUTELY. Two errors compounded
         here and the result was a chin pointed at the player. The Mixamo
         head BONE sits at the base of the skull, ~11 cm under the eyes, so
         aiming it at a 1.62 m camera asks for far more lift than a look
         needs. And the clips carry their own head pitch — measured at
         -0.16 rad of chin-up — which an ADDITIVE offset piles onto instead
         of replacing: the total came to -0.247.
         So the origin rises to eye level, and pitch is driven to an
         ABSOLUTE target (yaw stays additive — the clips barely turn the
         head, 0.07 at rest). The small downward bias is deliberate: a face
         angled a few degrees down reads as attention, a face angled up
         reads as disdain, and she is shorter than him either way. */
      const YAW = 0.75, PIT = 0.34, EYE_UP = 0.11, DOWN_BIAS = 0.14;
      const wy = Math.abs(dy) > YAW + 0.9 ? 0 : Math.max(-YAW, Math.min(YAW, dy));
      const wx = flat < 0.05 ? 0 : Math.max(-PIT, Math.min(PIT,
        Math.atan2(_lookP.y - (_lookH.y + EYE_UP), flat) - DOWN_BIAS));
      const k = Math.min(1, dt * 3.5);
      st.y += (wy * w - st.y) * k;
      st.x += (wx * w - st.x) * k;
      head.rotation.y += st.y;
      head.rotation.x += (-st.x - head.rotation.x) * 0.88 * w;
    }
    const tangLook = { x: 0, y: 0 }, maLook = { x: 0, y: 0 };

    function castUpdate(dt) {
      const w = lookWeight();
      if (tangMixer) {
        /* full rate since v5.06. The half rate was tuned for the praying
           man's slow, wide prayer loop; a Mixamo standing idle is already
           small (measured: 1.8 mm of hand travel over two seconds at 0.5x),
           and halving it again left him reading as a photograph. */
        tangMixer.update(dt);
        if (tangHead && tangBow) tangHead.rotation.x += tangBow;
        headLook(tangHead, tangki, tangLook, dt, w);
      }
      if (maMixer) {
        if (maNew) maNew.update(dt, w); else { maMixer.update(dt * 0.9); headLook(maHead, ma, maLook, dt, w); }
      }
      if (!LOW) shadesGo();
    }
    /* (v35.0) A SHADOW GOES WITH WHOEVER CASTS IT. The shadow maps are drawn on demand (v15.0, when nothing that casts one moved), and nobody asked for them as these two walk: on a desktop he came to the table and his
       stood by the door, five metres behind him. While one of them is on the move, comes or goes, they are drawn again; standing still they cost nothing, and a phone draws none and never comes here. */
    const SHADES = [{ g: tangki, x: 99, z: 99 }, { g: ma, x: 99, z: 99 }]; let signWas = null;
    function shadesGo() {
      const sign = tangProps.some(m => m.visible); if (sign !== signWas) { signWas = sign; redoShadows(); }       // (his signboard, when it leaves his hand and when it comes back)
      for (const a of SHADES) { const x = a.g.visible ? a.g.position.x : 99, z = a.g.visible ? a.g.position.z : 99; if (Math.abs(x - a.x) + Math.abs(z - a.z) > 0.02) { a.x = x; a.z = z; redoShadows(); } }
    }

    function updateNotes(dt, t) {
      castUpdate(dt);
      fan.rotation.y += dt * 2.0 * fanSpeed;

      for (let i = 0; i < motes.length; i++) {
        const f = motes[i];
        f.y += dt * f.rise * noteStorm;
        if (f.y > 2.2) { f.y = 0.3; }
        _m4.makeRotationY(t * 0.6 + f.ph);
        _m4.setPosition(f.x + Math.sin(t * 0.5 + f.ph) * 0.08, f.y,
                        f.z + Math.cos(t * 0.4 + f.ph) * 0.06);
        flying.setMatrixAt(i, _m4);
      }
      flying.instanceMatrix.needsUpdate = true;
    }

    function updateFire(t) {
      // the ceiling tube glows exactly as bright as its light says it is —
      // which is what makes the film's switch-on beat land with no extra code
      ceilTube.material.color.setScalar(Math.min(1, 0.05 + ceilLight.intensity * 0.30));
      const fl = 0.88 + Math.sin(t * 2.3) * 0.07 + Math.sin(t * 7.1) * 0.03;
      if (getState() !== 'cine') {
        altLight.intensity = 0.9 * fl;
        altTip.material.color.setHSL(0.045, 1, 0.42 + fl * 0.1);
      }
    }

    function updateSlow(sdt, t) {
      const p = dust.geometry.attributes.position.array;
      for (let i = 0; i < DUST_N; i++) {
        p[i * 3 + 1] += sdt * (0.012 + (dustSeed[i] % 1) * 0.02) * noteStorm;
        p[i * 3] += Math.sin(t * 0.3 + dustSeed[i]) * sdt * 0.02;
        if (p[i * 3 + 1] > 2.45) {
          p[i * 3 + 1] = 0.15;
          p[i * 3] = (Math.random() - 0.5) * R.x * 1.8;
          p[i * 3 + 2] = -R.z + Math.random() * (R.z + R.zNear) * 0.92;
        }
      }
      dust.geometry.attributes.position.needsUpdate = true;
    }

    /* ------------------------------------------------------ cutscene state */
    function snap() {
      return {
        fanSpeed, storm: noteStorm,
        ceil: ceilLight.intensity, lamp: lampLight.intensity,
        alt: altLight.intensity, tvL: tvLight.intensity,
        tvCol: tvScreen.material.color.getHex(),
        doorRot: doorMain.rotation.y,
        hsPos: handset.position.clone(), hsRot: handset.rotation.clone(),
        hsParent: handset.parent,
        tangPos: tangki.position.clone(), tangRot: tangki.rotation.y,
        maPos: ma.position.clone(), maRot: ma.rotation.y,
        notePos: note.position.clone(), noteRot: note.rotation.clone(),
        noteParent: note.parent,
        dusk: duskFill.intensity, out: outLight.intensity,
        lateOp: lateMat.opacity,
        fog: scene.fog ? scene.fog.density : null
      };
    }
    function restore(s) {
      fanSpeed = s.fanSpeed; noteStorm = s.storm;
      ceilLight.intensity = s.ceil; lampLight.intensity = s.lamp;
      altLight.intensity = s.alt; tvLight.intensity = s.tvL;
      tvScreen.material.color.setHex(s.tvCol);
      doorMain.rotation.y = s.doorRot;
      if (s.hsParent && handset.parent !== s.hsParent) s.hsParent.add(handset);
      handset.visible = true;
      handset.position.copy(s.hsPos);
      handset.rotation.copy(s.hsRot);
      tangki.position.copy(s.tangPos); tangki.rotation.y = s.tangRot;
      ma.position.copy(s.maPos); ma.rotation.y = s.maRot;
      maPlay('idle');
      tangPlay('idle', 1, 0);                    // v5.07: a skipped scene leaves no walk running
      setTangProps(true);
      lookOverride = null;
      if (s.noteParent && note.parent !== s.noteParent) s.noteParent.add(note);
      note.position.copy(s.notePos);
      note.rotation.copy(s.noteRot);
      note.visible = true;
      tangBow = 0;
      if (s.dusk !== undefined) { duskFill.intensity = s.dusk; outLight.intensity = s.out; }
      lateMat.opacity = s.lateOp;
      if (scene.fog && s.fog !== null) scene.fog.density = s.fog;
    }

    const REST = {
      ceil: ceilLight.intensity, lamp: lampLight.intensity,
      alt: altLight.intensity,
      dusk: duskFill.intensity, out: outLight.intensity
    };
    function reset() {
      fanSpeed = 1; noteStorm = 1;
      ceilLight.intensity = REST.ceil;
      lampLight.intensity = REST.lamp;
      altLight.intensity = REST.alt;
      tvLight.intensity = 0;
      tvScreen.material.color.setHex(0x0a0c0e);
      doorMain.rotation.y = 0;
      phone.add(handset);
      handset.visible = true;
      handset.position.copy(HANDSET_HOME.pos);
      handset.rotation.set(0, 0, 0);
      tangki.position.set(SHRINE.x, 0, SHRINE.z);
      tangki.rotation.y = -0.85;
      tangPlay('idle', 1, 0);
      setTangProps(true);
      ma.position.set(-2.45, 0, -0.85);
      ma.rotation.y = 1.2;
      maPlay('idle');
      lookOverride = null;
      tangLook.x = tangLook.y = maLook.x = maLook.y = 0;
      table.add(note);
      note.position.copy(NOTE_HOME.pos);
      note.rotation.copy(NOTE_HOME.rot);
      note.visible = true;
      tangBow = 0;
      duskFill.intensity = REST.dusk; outLight.intensity = REST.out;
      lateMat.opacity = 0;
    }

    /* ------------------------------------------------------------ collision */
    function blockers() {
      const out = [];
      const box = o => {
        o.updateWorldMatrix(true, false);
        const b = new THREE.Box3().setFromObject(o);
        b.expandByScalar(0.20);
        out.push(b);
      };
      /* FURNITURE IS A COLUMN, and that needs saying out loud, because the
         reason it was walk-through is a two-centimetre miss. `collide()`
         samples ONE point, at y = 1.0. A tabletop sits at 0.75 and is thin,
         so even with the wall padding its box tops out at 0.98 — just under
         the probe. The sofa (0.62) and the chair seats (0.68) miss by more.
         Every one of them was solid in the list and solid nowhere else.
         A piece of furniture obstructs you at whatever height you meet it,
         so its blocker runs FLOOR TO ABOVE THE PROBE. The padding is
         smaller than a wall's: you brush past a chair, never past a wall. */
      const solid = o => {
        o.updateWorldMatrix(true, false);
        const b = new THREE.Box3().setFromObject(o);
        b.expandByScalar(0.14);
        b.min.y = 0;
        b.max.y = Math.max(b.max.y, 1.40);
        out.push(b);
      };
      for (const w of walls) box(w);
      solid(tableTop); solid(sofaBase); solid(tvConsole); solid(tvBody);
      solid(ptTop); solid(shoeRack); box(doorLeaf);
      box(tangProxy); box(maProxy);              // two people are solid
      for (const c of chairs) solid(c);          // the whole chair, not the seat slab
      /* (v35.0, 25 Dec 2026, H-OWED: 1.8 cm of open floor stood between Ma, where she stands, and the wall, 77 cm long: he could slip in behind it. Closed: tools/exam/slits.js) */
      out.push(new THREE.Box3(new THREE.Vector3(-3.02, 0, -1.12), new THREE.Vector3(-2.96, 1.4, -0.325)));
      return out;
    }

    /* ------------------------------------------------------------ teardown */
    function dispose() {
      alive = false;
      const geos = new Set(), mats = new Set();
      world.traverse(o => {
        if (o.geometry) geos.add(o.geometry);
        if (o.material) for (const m of (Array.isArray(o.material) ? o.material : [o.material])) mats.add(m);
        if (o.isSprite && o.material) mats.add(o.material);
      });
      scene.remove(world);
      for (const o of owned) { o.parent?.remove(o); o.dispose?.(); }
      owned.length = 0;
      for (const g of geos) g.dispose();
      for (const m of mats) {
        for (const k of ['map', 'roughnessMap', 'normalMap', 'emissiveMap', 'alphaMap']) {
          m[k]?.dispose?.();
        }
        m.dispose();
      }
      for (const t of [cTex.map, cTex.rough, wallMap, lacquerTex, noteTex,
                       floorTex, dotTex]) t?.dispose?.();
      world.clear();
      S = null;
    }

    const BLK = blockers();                    // by reference: the altar adds its box on arrival
    return (S = {
      world, noteTex, blockers: BLK,
      /* v35.0 (Chad's R356 and R307): the new mother's own face moves (src/faces/plain.mjs), laid on the whole of her; what she feels on each line: masters/v34.0/faces/notes/ch5.txt */
      ...(ctx.lib && ctx.lib.mum && ctx.lib.mum.ready ? { faced: { load: 'ch5faces', secs: { v5ma1: 2.19, v5ma2: 2.12 }, people: { mother: { person: () => maNew && maNew.face, stands: (on) => maNew && maNew.close(on), file: 'e1mumhf', code: 'v5ma', body: /Material_0/, self: { seed: 43, lead: 'left', shows: 0.7, hold: 0.55, smile: 0.35, frown: 0.4, knit: 0.35, lift: 0.7, blink: 4.4, apart: 2.0, low: 0.2 }, mood: ['concerned', 0.25] } } } } : {}),
      ready: () => hdbReady,
      pile: {
        pos: PILE_POS, radius: INTERACT_R, group: chairTh,
        dist: pileDist, screen: pileScreen, inView: pileInView,
        hits: pointerHitsPile, interact: interactPile,
        glow: () => chairRing.material.opacity
      },

      /* the contract's own names first, then this chapter's cast.
         fireLight is the home altar's oil-lamp glow — the chapter's one
         flame; the engine reads its position to warm the hands near it. */
      drum: doorMain, ash: altTip, embers, heroNote: null, smoke, flying,
      jossTips, fireLight: altLight,
      table, chairTh, chairs, sofa, tv, tvScreen, tvLight, tvConsole,
      phone, phoneTable, handset, HANDSET_HOME, cord,
      doorMain, doorLeaf, DOORM, DOORM_OPEN, gate,
      winGroup, kitDark, homeAltar, altTip, altLight,
      ceilLight, lampLight, duskFill, outLight, fan,
      hall, bedDoor, maDoor, lateMat, litWins,
      tangki, tangProxy, ma, note, NOTE_HOME, cup3, maPlay,
      get maClip() { return maCur ? maCur.getClip().name : null; },
      tangPlay,                                  // v5.07: his takes, by name
      get tangClip() { return tangCur || null; },
      get tangActs() { return tangActs; },       // read-only: probes seek a take by .time
      get tangHand() { return tangHand; },       // the bone the note rides in
      setTangProps,                              // his signboard and talismans, on or off
      set castLook(v) { lookOverride = v; },
      get castLook() { return lookOverride; },
      get tangBow() { return tangBow; },
      set tangBow(v) { tangBow = v; },
      CHAIR, TABLE, R, WIN, KDOOR, CORR,
      get fanSpeed() { return fanSpeed; },
      set fanSpeed(v) { fanSpeed = v; },
      get noteStorm() { return noteStorm; },
      set noteStorm(v) { noteStorm = v; },
      updateNotes, updatePile, updateFire, updateSlow,
      /* scene B closes the fog a little — the fear in his head — and
         not washed to the fog colour; the engine's api does not hand a
         scene reference to cutscenes, so the fog crosses this seam */
      setFogDensity(d) { if (scene.fog) scene.fog.density = d; },
      getFogDensity() { return scene.fog ? scene.fog.density : null; },
      /* the engine downloads the photographed note and hands it here;
         brightened as it goes in — the v3.8 lesson: a saturated print at
         interior light collapses into a dark tile.                      */
      setNoteTexture(tex) {
        noteMat.map = tex;
        noteMat.color.setScalar(1.75);
        noteMat.emissive = new THREE.Color(0x1a1408);
        noteMat.needsUpdate = true;
      },
      snap, restore, reset, dispose
    });
  }

