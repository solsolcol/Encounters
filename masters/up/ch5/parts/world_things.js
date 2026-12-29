    /* ------------------------------------------------------ dining set --- */
    const TABLE = { x: 1.3, z: -0.6, w: 1.5, d: 0.9, top: 0.75 };
    const table = new THREE.Group();
    table.position.set(TABLE.x, 0, TABLE.z);
    world.add(table);
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(TABLE.w, 0.045, TABLE.d), matWood);
    tableTop.position.y = TABLE.top;
    tableTop.castShadow = true; tableTop.receiveShadow = true;
    table.add(tableTop);
    for (const [lx, lz] of [[-0.66, -0.36], [0.66, -0.36], [-0.66, 0.36], [0.66, 0.36]]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, TABLE.top, 0.06), matWoodDark);
      l.position.set(lx, TABLE.top / 2, lz);
      l.castShadow = true;
      table.add(l);
    }
    /* (v35.0) THE TABLE, THE CHAIRS, THE TELEVISION AND THE REST ARE MADE (mkTable and the others, below): the same things in the same places and the same sizes, with a grain, rounded
       edges and their parts. The plain boxes stay where they stood, not drawn: they are what a hand presses and a walk stops at. */
    const woodM = woodOf(THREE, 0x5d4023, 0.62), woodD = woodOf(THREE, 0x33241a, 0.62, 5), brassM = new THREE.MeshStandardMaterial({ color: 0x9a7a3c, roughness: 0.35, metalness: 0.4 });
    for (const o of table.children) o.visible = false;
    mkTable(THREE, table, woodM, woodD);
    // a teapot and two cups: somebody lives here
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), matCream);
    pot.scale.y = 0.8;
    pot.position.set(-0.3, TABLE.top + 0.085, 0.1);
    pot.castShadow = true;
    table.add(pot);
    for (const cx of [-0.08, 0.10]) {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.05, 10), matCream);
      cup.position.set(cx, TABLE.top + 0.048, 0.16);
      table.add(cup);
      cup.visible = false;                         // (v35.0: the peg that stood for it stays, not drawn; the cup is mkTeacup's, below)
      const tea = mkTeacup(THREE, cx < 0 ? 0.62 : 0.7); tea.position.set(cx, TABLE.top + 0.0225, 0.16); tea.rotation.y = cx * 8; table.add(tea);
    }
    pot.visible = false;                           // (v35.0: and the ball; the pot is mkTeapot's)
    { const made = mkTeapot(THREE); made.position.set(-0.3, TABLE.top + 0.0225, 0.1); made.rotation.y = 0.6; table.add(made); }
    // the third cup, poured for the tang-ki — v5voice: he hasn't touched his
    const cup3 = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.026, 0.05, 10), matCream);
    cup3.position.set(0.42, TABLE.top + 0.048, -0.22);
    table.add(cup3);
    cup3.visible = false;                          // (v35.0: his is full: he hasn't touched it)
    { const tea = mkTeacup(THREE, 0.8); tea.position.set(0.42, TABLE.top + 0.0225, -0.22); tea.rotation.y = 2.2; table.add(tea); }

    function diningChair(x, z, ry) {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = ry;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.42), matWood);
      seat.position.y = 0.46; seat.castShadow = true;
      g.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.04), matWood);
      back.position.set(0, 0.73, -0.19); back.castShadow = true;
      g.add(back);
      for (const [lx, lz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) {
        const l = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.46, 0.04), matWoodDark);
        l.position.set(lx, 0.23, lz);
        g.add(l);
      }
      for (const o of g.children) o.visible = false;
      mkChair(THREE, g, woodM, woodD);
      world.add(g);
      return g;
    }
    /* THE CHAIR — chapter 4's thinking chair, in its exact spot: the film
       finds the note taped under THIS seat. Furniture now, not the
       interactable — the tang-ki is the thing you speak to.             */
    const CHAIR = { x: 1.3, z: 0.25 };
    const chairTh = diningChair(CHAIR.x, CHAIR.z, Math.PI);   // back to +z
    const chairs = [chairTh,
      diningChair(TABLE.x - 0.45, TABLE.z - 0.62, 0),
      diningChair(TABLE.x + 0.45, TABLE.z - 0.62, 0),
      diningChair(TABLE.x + 0.62, TABLE.z + 0.55, Math.PI + 0.14)];

    /* ------------------------------------------------------------- sofa -- */
    const sofa = new THREE.Group();
    sofa.position.set(2.62, 0, 1.15);
    sofa.rotation.y = -Math.PI / 2;             // facing -x, at the TV
    world.add(sofa);
    const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.42, 0.85), matFabric);
    sofaBase.position.y = 0.21;
    sofaBase.castShadow = true; sofaBase.receiveShadow = true;
    sofa.add(sofaBase);
    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.52, 0.24), matFabric);
    sofaBack.position.set(0, 0.66, -0.30);
    sofaBack.castShadow = true;
    sofa.add(sofaBack);
    for (const ax of [-0.95, 0.95]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.30, 0.85), matFabric);
      arm.position.set(ax, 0.55, 0);
      arm.castShadow = true;
      sofa.add(arm);
    }
    for (const cx of [-0.62, 0, 0.62]) {
      const cu = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.6), matCushion);
      cu.position.set(cx, 0.47, 0.05);
      sofa.add(cu);
    }

    /* CHAD'S SOFA — v5.24, Sketchfab, replacing the boxes above. 3.4 MB and
       13,984 triangles down to 331 KB and 6,292, with every map but base
       colour dropped (the CSP-safe rescueTextures only ever restores base
       colour, so a normal or AO map is pure download).

       It needs no fitting numbers of its own, which is the nice part: the
       file is 80 x 39 x 38 in its own units, and scaled uniformly so its
       LENGTH is the primitive's 1.9 m it comes out 0.93 deep and 0.90 high
       against the boxes' 0.85 and 0.92. So one scalar, measured from the
       file rather than guessed, and no per-axis squashing.

       Its length runs along its own z and the group's runs along local x
       (the group is turned a quarter about Y to face the TV), so it is
       turned a quarter the other way inside the group. That also puts its
       BACK where the primitive's back is: the model's backrest is at +x of
       its own centre, which a quarter turn sends to local -z, exactly where
       sofaBack sat.

       The primitive stays in the group, hidden: `sofaBase` is what
       `blockers()` boxes for the collision column, and a download that
       never lands must still leave something to sit on.                */
    assetBytes('sofa').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      g.updateMatrixWorld(true);
      let b = new THREE.Box3().setFromObject(g);
      const sz = new THREE.Vector3(); b.getSize(sz);
      if (!(sz.x > 0 && sz.y > 0 && sz.z > 0)) return;
      const s = 1.90 / Math.max(sz.x, sz.z);     // its longest floor axis IS its length
      g.scale.setScalar(s);
      g.rotation.y = Math.PI / 2;                // length onto the group's local x
      g.updateMatrixWorld(true);
      b = new THREE.Box3().setFromObject(g);
      g.position.set(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
      g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      for (const c of [...sofa.children]) c.visible = false;
      sofa.add(g);
      redoShadows();
    }, () => {})).catch(() => {});

    /* ------------------------------------------------------ TV and console */
    const tvConsole = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.42, 1.1), matWoodDark);
    tvConsole.position.set(-2.85, 0.21, 0.4);
    tvConsole.castShadow = true; tvConsole.receiveShadow = true;
    world.add(tvConsole);
    const tv = new THREE.Group();
    tv.position.set(-2.82, 0.42, 0.4);
    tv.rotation.y = Math.PI / 2;                // facing +x, at the sofa
    world.add(tv);
    const tvBody = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.52, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x2b2b30, roughness: 0.55 }));
    tvBody.position.set(0, 0.26, -0.12);
    tvBody.castShadow = true;
    tv.add(tvBody);
    const tvScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.40), matScreen);
    tvScreen.position.set(0, 0.27, 0.132);
    tv.add(tvScreen);
    for (const o of [tvConsole, tvBody, tvScreen]) o.visible = false;
    const tvSnow = mkTelevision(THREE, tv, matScreen);                 // (its glass is the scenes' own screen, matScreen: snow when it is lit)
    { const con = new THREE.Group(); con.position.set(-2.85, 0, 0.4); world.add(con); mkConsole(THREE, con, woodM, woodD, brassM); }
    // the static's own light, so the burst strobes the room; off until C
    const tvLight = new THREE.PointLight(0xcfd8e8, 0, 5.0, 1.5);
    tvLight.position.set(-2.4, 0.8, 0.4);
    scene.add(tvLight); owned.push(tvLight);

    /* ----------------------------------------------- the 90s house phone -- */
    const phoneTable = new THREE.Group();
    phoneTable.position.set(-0.4, 0, R.zNear - 0.24);
    world.add(phoneTable);
    const ptTop = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.035, 0.36), matWood);
    ptTop.position.y = 0.78;
    ptTop.castShadow = true; ptTop.receiveShadow = true;
    phoneTable.add(ptTop);
    for (const [lx, lz] of [[-0.24, -0.14], [0.24, -0.14], [-0.24, 0.14], [0.24, 0.14]]) {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.78, 0.04), matWoodDark);
      l.position.set(lx, 0.39, lz);
      phoneTable.add(l);
    }
    for (const o of phoneTable.children) o.visible = false;
    mkPhoneTable(THREE, phoneTable, woodM, woodD, brassM);
    { shoeRack.visible = false; const rack = new THREE.Group(); rack.position.set(DOORM.x + 1.0, 0, R.zNear - 0.22); world.add(rack); mkRack(THREE, rack, woodM, woodD); }
    const phone = new THREE.Group();
    phone.position.set(0, 0.7975, 0.02);
    phoneTable.add(phone);
    const matPhone = new THREE.MeshStandardMaterial({ color: 0x8c2f2a, roughness: 0.5 });
    const phoneBase = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.075, 0.24), matPhone);
    phoneBase.geometry.translate(0, 0.0375, 0);
    phoneBase.castShadow = true;
    phone.add(phoneBase);
    // twelve buttons in a keypad
    const keyMat = new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.6 });
    for (let r2 = 0; r2 < 4; r2++) for (let cc = 0; cc < 3; cc++) {
      const k = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.012, 0.02), keyMat);
      k.position.set(-0.032 + cc * 0.032, 0.078, -0.02 + r2 * 0.032);
      k.rotation.x = -0.16;
      phone.add(k);
    }
    /* the HANDSET, its own group so scene C can leave it hanging: home
       transform written down, because a prop a scene moves must have a
       truth to be put back to. */
    const handset = new THREE.Group();
    const HANDSET_HOME = { pos: new THREE.Vector3(0, 0.115, -0.084), rot: new THREE.Euler(0, 0, 0) };
    handset.position.copy(HANDSET_HOME.pos);
    phone.add(handset);
    const hsBar = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.03, 0.19), matPhone);
    hsBar.castShadow = true;
    handset.add(hsBar);
    for (const hz of [-0.082, 0.082]) {
      const cupHS = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.026, 0.035, 10), matPhone);
      cupHS.position.set(0, -0.012, hz);
      handset.add(cupHS);
    }
    // the coiled cord: a helix from the handset's end to the base
    const coilPts = [];
    for (let i = 0; i <= 60; i++) {
      const u = i / 60;
      coilPts.push(new THREE.Vector3(
        0.055 + Math.cos(u * Math.PI * 14) * 0.012,
        0.1 - u * 0.06,
        -0.06 + u * 0.1 + Math.sin(u * Math.PI * 14) * 0.012));
    }
    const cord = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 90, 0.004, 6),
      new THREE.MeshStandardMaterial({ color: 0x6b201c, roughness: 0.6 }));
    phone.add(cord);
    // the notepad and pencil beside it
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.008, 0.15),
      new THREE.MeshStandardMaterial({ color: 0xe8e0cc, roughness: 0.9 }));
    pad.position.set(0.16, 0.802 - 0.7975, 0.04);
    phone.add(pad);
    /* (v35.0) THE TELEPHONE, MADE (mkTelephone, below). A red box with a bar across it stood for it; the same red, the same twelve keys, in the same place, and the boxes stay,
       not drawn. The receiver is still `handset`, lying on its hook at HANDSET_HOME, and its cord follows it wherever a scene puts it. */
    for (const o of phone.children) if (o !== handset && o !== pad) o.visible = false;
    for (const o of handset.children) o.visible = false;
    const TEL = mkTelephone(THREE, phone, handset); HANDSET_HOME.pos.copy(TEL.home); handset.position.copy(TEL.home);
    const cordTick = cordFor(THREE, phone, handset, TEL, camera, LOW ? 34 : 44); cordTick();

    // the wall clock over the phone table
    const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 20),
      new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.7 }));
    clockFace.rotation.x = Math.PI / 2;
    clockFace.position.set(-0.4, 1.95, R.zNear - 0.03);
    world.add(clockFace);
    const clockRim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.014, 8, 24), matWoodDark);
    clockRim.position.copy(clockFace.position);
    world.add(clockRim);
    const handM = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.11, 0.006), matWoodDark);
    handM.geometry.translate(0, 0.05, 0);
    handM.position.set(-0.4, 1.95, R.zNear - 0.048);
    world.add(handM);
    const handH = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.075, 0.006), matWoodDark);
    handH.geometry.translate(0, 0.033, 0);
    handH.position.set(-0.4, 1.95, R.zNear - 0.046);
    handH.rotation.z = -2.1;                     // just past seven, evening
    world.add(handH);

    /* -------------------------------------------------- the home altar ---- */
    const homeAltar = new THREE.Group();
    homeAltar.position.set(-2.98, 0, -2.15);
    world.add(homeAltar);
    const altShelf = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.035, 0.4), matLacquer);
    altShelf.position.y = 1.7;
    altShelf.castShadow = true;
    homeAltar.add(altShelf);
    const altBody = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.12, 10),
      new THREE.MeshStandardMaterial({ color: 0x8c1f18, roughness: 0.6 }));
    altBody.position.set(0, 1.78, 0.05);
    homeAltar.add(altBody);
    const altTip = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xff6a2a, fog: false }));
    altTip.position.set(0, 1.855, 0.05);
    homeAltar.add(altTip);
    const jossTips = [altTip];
    const fruitMat4 = new THREE.MeshStandardMaterial({ color: 0xd8791c, roughness: 0.72 });
    const altFruit = [];
    for (const fz of [-0.1, -0.02]) {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 10), fruitMat4);
      f.position.set(0.02, 1.755, fz);
      f.scale.y = 0.88;
      homeAltar.add(f);
      altFruit.push(f);
    }

    /* v5.08: CHAD'S VIETNAMESE ALTAR (Sketchfab) replaces the shelf — both
       tiers: the cabinet on the floor against the kitchen-corner wall, the
       shrine hung above it. It loads over the primitives; on arrival the
       slab hides, and the lamp, its flame and the oranges are RE-SEATED on
       the lower tier's top surface, measured from the model rather than
       assumed. Which mesh is which tier is measured too: the one whose
       centre sits lower is the cabinet. Its box joins the blockers, by
       reference, so the player cannot walk through a piece of furniture
       that arrived after the walls were counted. */
    const ALT_H = 2.15;                          // floor to the top of the shrine
    const ALT_YAW = Math.PI / 2;                 // the file's +z front turned to +x, into the room
    assetBytes('altar').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      const meshes = [];
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; meshes.push(o); } });
      g.rotation.y = ALT_YAW;
      g.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(g);
      const size = box.getSize(new THREE.Vector3());
      if (!(size.y > 0)) return;
      const s = ALT_H / size.y;
      g.scale.setScalar(s);
      g.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(g);
      /* ground it, back it to the wall, centre it on the old shelf's z —
         all in WORLD terms, then into the group's own frame */
      const wall = -R.x + R.wall * 0.5;
      g.position.set(wall - b2.min.x - homeAltar.position.x, -b2.min.y,
                     -2.15 - (b2.min.z + b2.max.z) / 2 - homeAltar.position.z);
      homeAltar.add(g);
      g.updateMatrixWorld(true);
      // the tiers, by height
      const tiers = meshes.map(m => ({ m, box: new THREE.Box3().setFromObject(m) }))
        .sort((a, b) => (a.box.min.y + a.box.max.y) - (b.box.min.y + b.box.max.y));
      const lower = tiers[0].box;
      const topY = lower.max.y;                  // the cabinet's top, world
      const fx = lower.max.x - 0.14 - homeAltar.position.x;   // near the front edge
      const fz = (lower.min.z + lower.max.z) / 2 - homeAltar.position.z;
      altShelf.visible = false;
      altBody.position.set(fx, topY + 0.06, fz + 0.06);
      altTip.position.set(fx, topY + 0.135, fz + 0.06);
      altFruit[0].position.set(fx + 0.02, topY + 0.03, fz - 0.10);
      altFruit[1].position.set(fx + 0.02, topY + 0.03, fz - 0.02);
      // the cabinet is furniture: a column the walk cannot enter
      const bb = new THREE.Box3(
        new THREE.Vector3(lower.min.x - 0.10, 0, lower.min.z - 0.10),
        new THREE.Vector3(lower.max.x + 0.14, 1.40, lower.max.z + 0.10));
      BLK.push(bb);
      redoShadows();
    }, () => {})).catch(() => {});

    /* ------------------------------------------------------ the ceiling fan */
    const fan = new THREE.Group();
    fan.position.set(1.2, R.h - 0.24, -0.5);
    world.add(fan);
    const fanRod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8), matMetal);
    fanRod.position.y = 0.13;
    fan.add(fanRod);
    const fanHub = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.07, 14), matMetal);
    fan.add(fanHub);
    const bladeGeo = new THREE.BoxGeometry(0.72, 0.012, 0.17);
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(bladeGeo, matWoodDark);
      const a = (i / 3) * Math.PI * 2;
      b.position.set(Math.cos(a) * 0.42, -0.015, Math.sin(a) * 0.42);
      b.rotation.y = -a;
      b.rotation.z = 0.09;
      b.castShadow = !LOW;
      fan.add(b);
    }
    if (ctx.props) ctx.props.put(fan, [1.56, 0.29, 1.56], [[0, 0.065, 0]], 'fan', { chord: 0.19, root: 0.1, with: fan.children.slice(), paint: { blade3: matWoodDark, hub: matMetal } });      // (v35.0, seam 128: a fan as they hang in every flat here, its blades as dark as they were)

