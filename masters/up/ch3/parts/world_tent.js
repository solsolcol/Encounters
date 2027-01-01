    /* ================================================================== */
    /* THE TENTAGE                                                        */
    /* ================================================================== */
    const tent = new THREE.Group();
    world.add(tent);

    /* The frame. Uprights every four and a half metres down both sides, an
       eave beam along each, and a ridge beam down the middle — which is
       also what the canvas hangs off and what the tubes are wired to. */
    const poleGeo = new THREE.CylinderGeometry(T.pole, T.pole, T.eave, 8);
    const POLE_Z = [-T.z, -4.5, 0, 4.5, T.z];
    const poles = [];
    for (const sx of [-1, 1]) {
      for (const pz of POLE_Z) {
        const p = new THREE.Mesh(poleGeo, matPole);
        p.position.set(sx * T.x, T.eave / 2, pz);
        p.castShadow = !LOW;
        tent.add(p); poles.push(p);
      }
    }
    // the two centre uprights, at the ends only, holding the ridge up
    const ridgePoleGeo = new THREE.CylinderGeometry(T.pole, T.pole, T.ridge, 8);
    for (const pz of [-T.z, T.z]) {
      const p = new THREE.Mesh(ridgePoleGeo, matPole);
      p.position.set(0, T.ridge / 2, pz);
      tent.add(p); poles.push(p);
    }
    const beamGeo = new THREE.BoxGeometry(0.08, 0.08, T.z * 2);
    for (const [bx, by] of [[-T.x, T.eave], [T.x, T.eave], [0, T.ridge]]) {
      const b = new THREE.Mesh(beamGeo, matPole);
      b.position.set(bx, by, 0);
      tent.add(b);
    }
    /* The rafters: eave up to ridge, one at every bay. The sign is worth a
       word — a box lying along +X and rotated by +theta about Z lifts its
       +X end, and the LEFT rafter is the one that rises with x. */
    const braceGeo = new THREE.BoxGeometry(T.x, 0.055, 0.055);
    const pitch = Math.atan2(T.ridge - T.eave, T.x);
    for (const sx of [-1, 1]) {
      for (const pz of POLE_Z) {
        const b = new THREE.Mesh(braceGeo, matPole);
        b.position.set(sx * T.x / 2, T.eave + (T.ridge - T.eave) / 2, pz);
        b.rotation.z = -sx * pitch;
        tent.add(b);
      }
    }

    /* The canvas. ONE plane laid flat and folded along its own middle, not
       two panels rotated into place: a PlaneGeometry turned by -90° about X
       maps its local z straight onto world Y, so the ridge is a line of
       vertices pushed up and the whole roof — pitch, sag and the breathing
       in updateNotes — is one array of heights. Both ends are left open,
       which is how these actually go up and is also what lets you see the
       block rising behind the altar from anywhere in the aisle.          */
    const canvasGeo = new THREE.PlaneGeometry(T.x * 2, T.z * 2, 12, 10);
    {
      const p = canvasGeo.attributes.position.array;
      for (let i = 0; i < p.length; i += 3) {
        p[i + 2] = T.ridge - (Math.abs(p[i]) / T.x) * (T.ridge - T.eave);
      }
      canvasGeo.attributes.position.needsUpdate = true;
      canvasGeo.computeVertexNormals();
    }
    const canvasBase = canvasGeo.attributes.position.array.slice();
    const roof = new THREE.Mesh(canvasGeo, matCanvas);
    roof.rotation.x = -Math.PI / 2;
    roof.receiveShadow = true;
    tent.add(roof);

    /* The side skirts — a metre of canvas hanging off each eave, so the tent
       has walls that stop at chest height and the dark outside shows under
       them. It frames every shot in here. One geometry, both sides: they
       breathe together, which at opposite ends of a twelve metre tent reads
       as one breeze rather than as a copy. */
    const skirtGeo = new THREE.PlaneGeometry(T.z * 2, 1.0, 10, 1);
    const skirtBase = skirtGeo.attributes.position.array.slice();
    const skirtL = new THREE.Mesh(skirtGeo, matCanvas);
    skirtL.rotation.y = Math.PI / 2;
    skirtL.position.set(-T.x, T.eave - 0.5, 0);
    tent.add(skirtL);
    const skirtR = new THREE.Mesh(skirtGeo, matCanvas);
    skirtR.rotation.y = -Math.PI / 2;
    skirtR.position.set(T.x, T.eave - 0.5, 0);
    tent.add(skirtR);

    /* The fluorescent tubes. Twelve of them wired along the three beams —
       and four point lights, because twelve would be twelve, and four spread
       down the ridge give the same flat cold wash for a third of the cost.
       This is the chapter's key light and its whole signature: a white box
       standing in a blue night.                                           */
    const tubeGeo = new THREE.BoxGeometry(0.055, 0.055, 1.22);
    const tubes = [];
    for (const [tx, ty] of [[-T.x + 0.12, T.eave - 0.10],
                            [T.x - 0.12, T.eave - 0.10],
                            [0, T.ridge - 0.14]]) {
      for (const tz of [-6.4, -2.1, 2.1, 6.4]) {
        const tb = new THREE.Mesh(tubeGeo, matTube);
        tb.position.set(tx, ty, tz);
        tent.add(tb); tubes.push(tb);
      }
    }
    const tentLights = [];
    const LIT_Z = LOW ? [-4.2, 4.2] : [-6.4, -2.1, 2.1, 6.4];
    for (const lz of LIT_Z) {
      /* Tuned DOWN from the first pass, which lit the tent like a school
         fête: from outside it was the box of light it should be, but from
         inside everything was flat and washed and the canvas read as a
         circus. A cheap tube is not white either — the tint is the faint
         warm green every one of these has. */
      const l = new THREE.PointLight(0xdde6d8, LOW ? 6 : 3.6, 15, 1.55);
      l.position.set(0, T.ridge - 0.30, lz);
      tent.add(l); tentLights.push(l);
    }
    /* One of them casts, and only one. Shadows here are frozen after the
       first few frames (the engine redraws them on demand), so a static
       crowd under a static light costs one map and then nothing. */
    const key = new THREE.SpotLight(0xdfe8e2, LOW ? 0 : 9, 22, Math.PI / 3.1, 0.62, 1.5);
    key.position.set(0.4, T.ridge + 0.6, -1.0);
    key.target.position.set(0, 0, -3.0);
    key.castShadow = !LOW;
    if (!LOW) {
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.bias = -0.0012;
      key.shadow.camera.near = 1; key.shadow.camera.far = 26;
    }
    tent.add(key, key.target);
    /* Into `owned` as well, exactly as chapter 1 does its sodium lamps:
       Light.dispose() is what frees a 1024x1024 shadow map, and
       world.traverse() never reaches a light, because a light has neither
       geometry nor material. renderer.info does not count render targets,
       so leaktest would not have caught this one. */
    owned.push(key, key.target);

    /* A little bounce off the canvas. A tent lit from inside is not a room
       with one lamp in it — the roof throws most of the light back down, and
       without this the crowd is a field of black silhouettes. */
    /* The light under the canvas, and in a morning it is most of what lights
       the crowd: sky above, hot tarmac below. */
    const bounce = new THREE.HemisphereLight(0xcadcf0, 0x9a9384, 0.72);
    bounce.position.set(0, T.eave, 0);
    tent.add(bounce);

    /* ================================================================== */
    /* THE ALTAR                                                          */
    /* ================================================================== */
    const altar = new THREE.Group();
    altar.position.set(ALTAR.x, 0, ALTAR.z);
    world.add(altar);

    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.08, 0.95), matWood);
    tableTop.position.y = 0.90;
    tableTop.castShadow = true; tableTop.receiveShadow = true;
    altar.add(tableTop);
    // the red cloth over it, hanging to the ground at the front
    const cloth = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.90, 1.02), matCloth);
    cloth.position.y = 0.45;
    cloth.receiveShadow = true;
    altar.add(cloth);
    const clothTrim = new THREE.Mesh(new THREE.BoxGeometry(3.02, 0.10, 1.04), matGold);
    clothTrim.position.y = 0.14;
    altar.add(clothTrim);

    /* What is on it. Three urns of joss, two pairs of candles, three plates
       of fruit and a stack of paper — the standard setting, and every one of
       them is a cylinder or a box because at this light level that is all
       any of them needs to be. */
    const urnGeo = new THREE.CylinderGeometry(0.13, 0.15, 0.20, 12);
    const jossTips = [];
    const jossGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.42, 4);
    const tipGeo = new THREE.SphereGeometry(0.012, 6, 5);
    const matTip = new THREE.MeshBasicMaterial({ color: 0xff7a1e, fog: false });
    for (const ux of [-0.85, 0, 0.85]) {
      const urn = new THREE.Mesh(urnGeo, matLacquer);
      urn.position.set(ux, 1.04, 0);
      urn.castShadow = true;
      altar.add(urn);
      for (let i = 0; i < 7; i++) {
        const st = new THREE.Mesh(jossGeo, matWood);
        const a = (i / 7) * Math.PI * 2;
        st.position.set(ux + Math.cos(a) * 0.055, 1.30, Math.sin(a) * 0.055);
        st.rotation.z = Math.cos(a) * 0.10;
        st.rotation.x = -Math.sin(a) * 0.10;
        altar.add(st);
        const tip = new THREE.Mesh(tipGeo, matTip);
        tip.position.set(st.position.x * 1.02, 1.51, st.position.z * 1.02);
        altar.add(tip); jossTips.push(tip);
      }
    }
    const candleGeo = new THREE.CylinderGeometry(0.045, 0.05, 0.34, 10);
    const flameGeo = new THREE.ConeGeometry(0.028, 0.10, 6);
    const matFlame = new THREE.MeshBasicMaterial({ color: 0xffc247, fog: false });
    const flames = [];
    for (const cx of [-1.28, 1.28]) {
      const cd = new THREE.Mesh(candleGeo, matCloth);
      cd.position.set(cx, 1.11, 0.06);
      cd.castShadow = true;
      altar.add(cd);
      const fl = new THREE.Mesh(flameGeo, matFlame);
      fl.position.set(cx, 1.33, 0.06);
      altar.add(fl); flames.push(fl);
    }
    const plateGeo = new THREE.CylinderGeometry(0.16, 0.14, 0.05, 12);
    const fruitGeo = new THREE.SphereGeometry(0.055, 8, 6);
    const matFruit = new THREE.MeshStandardMaterial({ color: 0xc4761f, roughness: 0.66 });
    for (const px of [-0.45, 0.45]) {
      const pl = new THREE.Mesh(plateGeo, matGold);
      pl.position.set(px, 0.965, 0.30);
      altar.add(pl);
      for (let i = 0; i < 4; i++) {
        const fr = new THREE.Mesh(fruitGeo, matFruit);
        fr.position.set(px + (i % 2 ? 0.06 : -0.06), 1.03,
                        0.30 + (i < 2 ? 0.05 : -0.05));
        altar.add(fr);
      }
    }

    /* THE NOTE. The thread out of chapter one, lying on the corner of the
       altar table where it should have been put back a week ago — and also
       what the engine textures the player's in-hand note from. */
    const noteMat = new THREE.MeshStandardMaterial({
      map: noteTex, roughness: 0.85, side: THREE.DoubleSide });
    const heroNote = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.095), noteMat);
    heroNote.rotation.x = -Math.PI / 2;
    heroNote.rotation.z = 0.24;
    heroNote.position.set(1.02, 0.945, 0.34);
    heroNote.receiveShadow = true;
    altar.add(heroNote);
    // and a loose stack of them beside it, because someone has been folding
    const stackGeo = new THREE.BoxGeometry(0.20, 0.035, 0.11);
    for (let i = 0; i < 3; i++) {
      const st = new THREE.Mesh(stackGeo, matPaper);
      st.position.set(-1.02, 0.955 + i * 0.033, 0.30);
      st.rotation.y = (Math.random() - 0.5) * 0.22;
      altar.add(st);
    }

    /* The effigy behind the altar. Da Shi Ye — the paper figure that stands
       over every seventh-month altar in Singapore. Stylised on purpose:
       tall, red and gold, mostly in silhouette against the block. Making it
       detailed would make it the subject of the shot, and it is not. */
    const effigy = new THREE.Group();
    effigy.position.set(0, 0, -0.75);
    /* (v21.16: never drawn — a figure of cylinders and boxes that stood only until the Guan Gong scan landed in its
       place; Chad's rule is no block figures anywhere, so a failed download leaves the plinth bare) */
    effigy.visible = false;
    altar.add(effigy);
    const eBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.62, 1.85, 10), matCloth);
    eBody.position.y = 0.93;
    eBody.castShadow = true;
    effigy.add(eBody);
    /* The face is painted paper, not gold leaf: a flat pale mask with a gold
       crown over it. In the first pass the head was matGold, which caught the
       altar's flame at full strength and read as a lamp on a cone. */
    const matEffigyFace = new THREE.MeshStandardMaterial({
      color: 0x9c8f7a, roughness: 0.92, metalness: 0.02 });
    const eHead = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.40, 0.28), matEffigyFace);
    eHead.position.y = 2.06;
    eHead.castShadow = true;
    effigy.add(eHead);
    // the eyes and mouth, three dark slots, which is all a face needs at this range
    const matSlot = new THREE.MeshBasicMaterial({ color: 0x140f0c, fog: true });
    for (const [ex, ey, ew, eh] of [[-0.08, 2.12, 0.08, 0.035],
                                    [0.08, 2.12, 0.08, 0.035],
                                    [0, 1.96, 0.13, 0.03]]) {
      const sl = new THREE.Mesh(new THREE.PlaneGeometry(ew, eh), matSlot);
      sl.position.set(ex, ey, 0.145);
      effigy.add(sl);
    }
    const eCrown = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.30, 6), matGold);
    eCrown.position.y = 2.40;
    effigy.add(eCrown);
    for (const sx of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.72, 0.10), matCloth);
      arm.position.set(sx * 0.42, 1.30, 0.06);
      arm.rotation.z = sx * 0.30;
      effigy.add(arm);
    }

    /* The two giant joss sticks, one either side of the altar. They are a
       metre taller than anyone here and their tips are the only orange in
       the front of the tent. */
    const bigJossGeo = new THREE.CylinderGeometry(0.055, 0.075, 2.6, 10);
    const bigTipGeo = new THREE.SphereGeometry(0.075, 8, 6);
    const bigTips = [];
    for (const bx of [-2.0, 2.0]) {
      const bj = new THREE.Mesh(bigJossGeo, matCloth);
      bj.position.set(bx, 1.30, 0.10);
      bj.castShadow = true;
      altar.add(bj);
      const bt = new THREE.Mesh(bigTipGeo, matTip);
      bt.position.set(bx, 2.62, 0.10);
      altar.add(bt); bigTips.push(bt); jossTips.push(bt);
    }

    /* The altar's own light — and the one the CONTRACT names `fireLight`,
       which is what the engine warms the player's hands from as they come up
       the aisle. Candles, joss and the paper on the table: it flickers,
       because all three of those do.                                      */
    // a candle in daylight is a candle, not a bonfire
    const fireLight = new THREE.PointLight(0xff8b33, 3.4, 9, 1.7);
    fireLight.position.set(ALTAR.x, 1.35, ALTAR.z + 0.30);
    scene.add(fireLight);
    owned.push(fireLight);

    /* ================================================================== */
    /* THE BRAZIER                                                        */
    /* ================================================================== */
    /* Out at the tent's edge, where it has to be. Chapter 1's burner idiom
       exactly: a drum, a hot mouth, embers going up. */
    const brazier = new THREE.Group();
    brazier.position.set(BRAZ.x, 0, BRAZ.z);
    world.add(brazier);
    const drum = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.40, 0.86, 14, 1, true), matMetal);
    drum.position.y = 0.43;
    drum.material.side = THREE.DoubleSide;
    drum.castShadow = true; drum.receiveShadow = true;
    brazier.add(drum);
    const ash = new THREE.Mesh(
      new THREE.CylinderGeometry(0.40, 0.40, 0.05, 14),
      new THREE.MeshStandardMaterial({ color: 0x1b1512, roughness: 1 }));
    ash.position.y = 0.70;
    brazier.add(ash);
    const mouth = new THREE.Mesh(
      new THREE.CircleGeometry(0.38, 14),
      new THREE.MeshBasicMaterial({ color: 0xff6a12, fog: false }));
    mouth.rotation.x = -Math.PI / 2;
    mouth.position.y = 0.73;
    brazier.add(mouth);
    const brazLight = new THREE.PointLight(0xff7220, 2.8, 7, 1.8);
    brazLight.position.set(BRAZ.x, 1.05, BRAZ.z);
    scene.add(brazLight);
    owned.push(brazLight);
    /* "Chapter 1's burner idiom exactly": so it is chapter 1's burner as that chapter has it now (1 Jan 2027, Chad's R396), by day (masters/up/ch1/deck, BURNER=1 DAY=1): the steel drum with its hatch and its holes, and a fire that is fire, as bright as its lamp is; the old drum, its ash and its mouth are laid aside under it */
    let BRAZFIRE = null;
    if (ctx.props && ctx.props.told.on && ctx.props.place) { const PR = ctx.props, pot = new THREE.Group(); pot.name = 'burner'; pot.rotation.y = -1.15; brazier.add(pot); let U1 = null;
      PR.place(pot, 'ph_burnday', { sun: [16, 26, 12], gain: 0.95, power: 1.7, top: 1.0, nightTop: [8.0], light: ['ph_burndaya'], night: ['ph_burndayan'], shade: 'ph_burndays', env: 'ph_burndayenv', with: () => [{ traverse: (f) => [drum, ash, mouth].forEach(f) }], then: (g, U) => { U.hour({ amb: [2.5, 2.45, 2.35], sun: 0, night: 0.9, lamps: 1 }); U1 = U; U.full = U.nk.value; } });
      if (PR.fire) BRAZFIRE = PR.fire(pot, { at: [0, 0.72, 0], h: 1.8, gain: 0.5, halo: 0.25, light: brazLight, full: 2.8, follow: (k) => { if (U1) U1.nk.value = U1.full * k; } }); }

    /* ================================================================== */
    /* THE PAPER TABLE, AND THE AUNTIE AT IT                              */
    /* ================================================================== */
    const paperTable = new THREE.Group();
    paperTable.position.set(PAPER.x, 0, PAPER.z);
    world.add(paperTable);
    const ptTop = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.06, 1.80), matWood);
    ptTop.position.y = 0.76;
    ptTop.castShadow = true; ptTop.receiveShadow = true;
    paperTable.add(ptTop);
    for (const [lx, lz] of [[-0.36, -0.78], [0.36, -0.78], [-0.36, 0.78], [0.36, 0.78]]) {
      const lg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.74, 0.06), matWood);
      lg.position.set(lx, 0.37, lz);
      paperTable.add(lg);
    }
    // the stacks she is working through
    for (let i = 0; i < 9; i++) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.09, 0.20), matPaper);
      st.position.set(-0.14 + (i % 3) * 0.16, 0.835,
                      -0.62 + Math.floor(i / 3) * 0.60);
      st.rotation.y = (Math.random() - 0.5) * 0.3;
      st.castShadow = true;
      paperTable.add(st);
    }

    /* ================================================================== */
    /* v14.7 · THE AMULET ON HER TABLE                                    */
    /* ================================================================== */
    /* Chad: "On the table where the auntie model is, there should be an
       amulet placed on the table, that has exclamation mark and the glowing
       effect to obviously show it can be interacted." It stands on a small
       red cushion against a little wooden easel at the table's NEAR end —
       the end the player walks up to from the back of the tent, clear of her
       stacks — face to him, leaning back so it looks up at a standing eye.
       The `!` is the engine's hotspot mark; the glow is this chapter's: a
       warm halo behind it that breathes, a ring of light on the wood, motes
       rising, and the amulet's own colours lit from within. All of that is
       shown in PLAY only — the film and the scenes see a thing on a table,
       not a game's marker. It is larger than the real thing (a small Rian is
       about three centimetres) because it has to read from the aisle. The
       table copy is shown exactly while the player does not hold the amulet
       (updateAmulet), so a resume, a replay and a pickup all agree. */
    const AM = { x: PAPER.x, z: PAPER.z + 0.78 };
    const AM_TOP = 0.79;                              // the table's top surface
    const AM_H = 0.105;                               // the model's height on the table, m (photographed from the aisle)
    const AM_TILT = -0.22;                            // leaning back, face up to the eye
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.026, 0.12), matCloth);
    cushion.position.set(AM.x, AM_TOP + 0.013, AM.z);
    cushion.castShadow = !LOW; cushion.receiveShadow = true;
    world.add(cushion);
    /* smaller than the amulet and right behind it, so from the front it is
       hidden and it only explains, from above, why the thing stands up */
    const easel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.055, 0.006), matWood);
    easel.position.set(AM.x, AM_TOP + 0.026 + 0.026, AM.z - 0.02);
    easel.rotation.x = AM_TILT;
    world.add(easel);
    const amuletRoot = new THREE.Group();             // what she gives: hidden while he holds it
    amuletRoot.position.set(AM.x, AM_TOP, AM.z);
    world.add(amuletRoot);
    const amTilt = new THREE.Group();                 // pivots at the amulet's foot, on the cushion
    amTilt.position.y = 0.026;
    amTilt.rotation.x = AM_TILT;
    amuletRoot.add(amTilt);
    /* v14.14: TWO LEVELS OF ONE AMULET. Chad: "ALL amulets must always show
       full quality." The full scan is 957k triangles, and the table is in
       view from most of the tent — drawn all the time it would be a
       phone-heating cost for a thing a few pixels wide. So the light
       `phiboon` is what stands there from afar and the full `phiboonhd` takes
       over inside AM_NEAR, where the amulet is big enough on screen for the
       difference to be seen. three's LOD picks by distance to whatever camera
       is drawing, so a cutscene close-up gets the full one too. */
    const AM_NEAR = 1.6;
    const amLod = new THREE.LOD();
    amTilt.add(amLod);
    // the stand-in until the model lands: a gold oval the same size
    const amStandIn = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.008, 24), matGold);
    amStandIn.rotation.x = Math.PI / 2;
    amStandIn.scale.set(1, 1, 1.55);
    amStandIn.position.y = AM_H / 2;
    amTilt.add(amStandIn);
    const amMats = [];                                 // the model's own, lit from within while it waits
    /* the model lands through loadGLB, which is declared with the bought
       models below — called from there (a const this early is still in its
       temporal dead zone while build() runs down to it) */
    function amuletModelLanded(gltf, near) {
      const m = gltf.scene;
      m.scale.setScalar(AM_H);                        // baked to a unit height (tools/prepamulet.mjs)
      m.position.y = AM_H / 2;                        // and centred: its foot on the cushion
      m.traverse(o => {
        if (!o.isMesh) return;
        /* v14.16: BOTH levels cast. The shadow map is drawn on demand, in
           whatever frame comes next, and LOD shows only one level in it — so
           a redraw taken while the camera stood inside AM_NEAR (a Continue
           saved at the table) used to leave the amulet with no shadow for
           the rest of the chapter. Only one level is ever visible, and an
           on-demand map costs nothing per frame. */
        o.castShadow = !LOW;
        for (const mt of (Array.isArray(o.material) ? o.material : [o.material])) {
          if (mt && mt.emissive) { mt.emissive.set(0xffffff); mt.emissiveIntensity = 0; amMats.push(mt); }
        }
      });
      amLod.addLevel(m, near ? 0 : AM_NEAR);          // v14.14: the near level is the full scan
      amStandIn.visible = false;
    }
    /* small and warm: additive light over her cream paper stacks sums to
       white, so the first, 40 cm halo blew the stack behind it out (seen in
       the photograph from the aisle); this one is a glow ROUND the amulet */
    const amHalo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeSoftDot('rgba(255,190,92,0.75)', 'rgba(255,150,40,0)'),
      transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    amHalo.position.set(0, 0.026 + AM_H * 0.5, -0.012);
    amHalo.scale.setScalar(0.22);
    amuletRoot.add(amHalo);
    const amRing = new THREE.Mesh(new THREE.RingGeometry(0.105, 0.15, 40), new THREE.MeshBasicMaterial({
      color: 0xffc65a, transparent: true, opacity: 0, side: THREE.DoubleSide,
      depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
    amRing.rotation.x = -Math.PI / 2;
    amRing.position.y = 0.004;
    amuletRoot.add(amRing);
    const moteMat = new THREE.SpriteMaterial({
      map: makeSoftDot('rgba(255,236,178,1)', 'rgba(255,200,90,0)'), color: 0xffffff,
      transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending });
    const amMotes = [];
    for (let i = 0; i < 7; i++) {
      const s = new THREE.Sprite(moteMat);
      s.userData.ph = i / 7; s.userData.a = i * 2.39;
      amuletRoot.add(s); amMotes.push(s);
    }
    /* what a tap or an unlocked click lands on: a ball round the amulet a
       little bigger than it, because at arm's length on a phone the thing
       itself is a thumbnail. Never drawn; a raycast still finds it. */
    const amProxy = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8),
      new THREE.MeshBasicMaterial({ visible: false }));
    amProxy.position.y = 0.026 + AM_H * 0.5;
    amuletRoot.add(amProxy);
    function updateAmulet(t) {
      amuletRoot.visible = !(kit && kit.has && kit.has('amulet'));
      const show = amuletRoot.visible && getState() === 'play';
      amHalo.visible = amRing.visible = show;
      for (const s of amMotes) s.visible = show;
      for (const mt of amMats) {
        // under the strict CSP the sheet arrives after the parse (rescueTextures)
        if (!mt.emissiveMap && mt.map) { mt.emissiveMap = mt.map; mt.needsUpdate = true; }
      }
      if (!show) { for (const mt of amMats) mt.emissiveIntensity = 0; return; }
      const beat = 0.5 + 0.5 * Math.sin(t * 2.6);
      amHalo.material.opacity = 0.38 + 0.32 * beat;
      amHalo.scale.setScalar(0.19 + 0.05 * beat);
      amRing.material.opacity = 0.12 + 0.24 * beat;
      for (const mt of amMats) mt.emissiveIntensity = 0.16 + 0.30 * beat;
      for (const s of amMotes) {
        const k = (t * 0.26 + s.userData.ph) % 1, a = s.userData.a + t * 0.6;
        const r = 0.05 + 0.03 * Math.sin(s.userData.a * 3 + t);
        s.position.set(Math.cos(a) * r, 0.03 + k * 0.36, Math.sin(a) * r * 0.6);
        s.scale.setScalar(0.024 * Math.sin(Math.PI * k));
      }
    }

