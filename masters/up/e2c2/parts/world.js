  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, LOW, kit, plantTrees,
            assetBytes, rescueTextures, redoShadows, cnv, makeHellNote, makeConcrete, makeGrass,
            getState, startDecision, worldSfx, soundOff, warmSounds, HEAD_RE } = ctx;

    const owned = [];
    let alive = true;

    /* ------------------------------------------------------------- the map */
    const H = { x: 9.0, z: 7.0, h: 4.2, wall: 0.18 };
    const ROW_Z = [-4.6, -1.55, 1.55, 4.6];
    const TBL = { x0: -2.9, x1: 4.1, w: 0.80, top: 0.76, bench: 0.68, seat: 0.46, benchW: 0.32 };
    const OURS = 2;                                    // the section's table
    const ENC = { x: 7.6, z: -5.6 };                    // his corner
    ENC.ry = Math.atan2(1.0 - ENC.x, 0 - ENC.z);        // a model faces +z at ry 0: aimed at the hall's middle
    const COUNTER = { x: -7.4, d: 0.8, z0: -4.2, z1: 4.2, h: 0.92 };
    const PK = { x: 0, z: -80 };                        // the night pocket's origin

    /* ----------------------------------------------------------- textures */
    const noteTex = makeHellNote();                     // the contract wants one
    const terrazzo = makeTerrazzo(THREE, cnv);
    const pinkTex = makeLaminate(THREE, cnv);
    const menuTex = makeMenu(THREE, cnv);
    const clock = makeClock(THREE, cnv);
    const signTex = makeSign(THREE, cnv, 'RETURN YOUR TRAYS HERE', '#1d3a5f');
    const wasteTex = makeSign(THREE, cnv, 'TAKE WHAT YOU EAT · NO WASTAGE', '#8a2a1e');
    const grassTex = makeGrass ? makeGrass() : null;
    const cTex = makeConcrete ? makeConcrete() : null;
    const tarmacTex = makeTarmac(THREE, cnv);
    const tileTex = makeTiles(THREE, cnv);
    const boardTex = makeBoard(THREE, cnv);
    const streakTex = makeStreaks(THREE, cnv);
    const winView = makeWinView(THREE, cnv);
    const dotTex = ctx.makeSoftDot ? ctx.makeSoftDot('rgba(255,244,220,0.9)', 'rgba(255,244,220,0)') : null;
    const paint = (S, fn, repeat) => {
      const [c, cx] = cnv(S); fn(cx, S);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
      return t;
    };
    const madeTex = [noteTex, terrazzo, pinkTex, menuTex, clock.tex, signTex, wasteTex, tarmacTex, tileTex, boardTex, streakTex, winView];

    const matWall = new THREE.MeshStandardMaterial({ color: 0xe6dfcd, roughness: 0.96 });
    const matDado = new THREE.MeshStandardMaterial({ color: 0x6f8f6a, roughness: 0.9 });
    const matCeil = new THREE.MeshStandardMaterial({ color: 0xd9d6cc, roughness: 0.99 });
    const matFloor = new THREE.MeshStandardMaterial({ map: terrazzo, roughness: 0.55, metalness: 0.02 });
    const matPink = new THREE.MeshStandardMaterial({ map: pinkTex, roughness: 0.35, metalness: 0.02 });
    const matSteel = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.35, metalness: 0.85 });
    const matFrame = new THREE.MeshStandardMaterial({ color: 0x4d5257, roughness: 0.5, metalness: 0.7 });
    const matBench = new THREE.MeshStandardMaterial({ color: 0xc46f86, roughness: 0.5 });
    const matTray = new THREE.MeshStandardMaterial({ color: 0x8a5a3a, roughness: 0.7 });
    const matPlate = new THREE.MeshStandardMaterial({ color: 0xf0ede4, roughness: 0.4 });
    const matFood = new THREE.MeshStandardMaterial({ color: 0xb8863c, roughness: 0.9 });
    const matCup = new THREE.MeshStandardMaterial({ color: 0x2f5f9a, roughness: 0.5 });
    const matTube = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff6e6, emissiveIntensity: 1.4, roughness: 0.4 });
    const matPillar = new THREE.MeshStandardMaterial({ color: 0xd8d2c0, roughness: 0.95 });
    const matRoof = new THREE.MeshStandardMaterial({ color: 0x8e5a48, roughness: 0.85 });
    const matGrass = new THREE.MeshStandardMaterial(grassTex ? { map: grassTex.map, roughnessMap: grassTex.rough, color: 0x9fb37a, roughness: 1 } : { color: 0x7d9a5c, roughness: 1 });
    const matBlock = new THREE.MeshStandardMaterial({ color: 0xd9d1bc, roughness: 0.95 });
    const matTarmac = new THREE.MeshStandardMaterial({ map: tarmacTex, roughness: 0.95 });
    const matMenu = new THREE.MeshStandardMaterial({ map: menuTex, roughness: 0.9 });
    const matSign = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.85 });
    const matWaste = new THREE.MeshStandardMaterial({ map: wasteTex, roughness: 0.85 });
    const matGlass = new THREE.MeshStandardMaterial({ color: 0xcfe6ee, transparent: true, opacity: 0.28, roughness: 0.1, metalness: 0.1 });
    const matWhite = new THREE.MeshStandardMaterial({ color: 0xe8e8e2, roughness: 0.85 });
    const matProxy = new THREE.MeshStandardMaterial({ color: 0x3b4238, roughness: 0.9 });

    const world = new THREE.Group();
    scene.add(world);

    /* ---------------------------------------------------------- the shell */
    const walls = [], solids = [], wallFans = [], hallWas = [];      // (hallWas: the pieces of his hall that stand in groups of their own: ph_cook, below)
    const box = (w, h, d, x, y, z, mat, parent = world) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.castShadow = !LOW; m.receiveShadow = true;
      parent.add(m); return m;
    };
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(H.x * 2, H.z * 2), matFloor);
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; world.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(H.x * 2, H.z * 2), matCeil);
    ceil.rotation.x = Math.PI / 2; ceil.position.y = H.h; world.add(ceil);
    // two solid END walls (−x behind the servery, +x behind the encik) with a painted dado
    walls.push(box(H.wall, H.h, H.z * 2, -H.x - H.wall / 2, H.h / 2, 0, matWall));
    walls.push(box(H.wall, H.h, H.z * 2, H.x + H.wall / 2, H.h / 2, 0, matWall));
    box(0.02, 1.1, H.z * 2, H.x - 0.01, 0.55, 0, matDado);
    box(0.02, 1.1, H.z * 2, -H.x + 0.01, 0.55, 0, matDado);
    /* v10.1: BOTH LONG SIDES ARE OPEN (Chad: "The side walls should mostly be
       open"). A Tekong cookhouse is a roof on pillars: a low parapet you can
       lean on, a pillar every three metres, a beam, and the roof reaching
       out over a walkway. The parapets are the blockers, so the bounds and
       walktest do not move. */
    for (const side of [-1, 1]) {
      const z = side * (H.z + 0.125);
      const parapet = box(H.x * 2, 1.05, 0.25, 0, 0.525, z, matPillar);
      walls.push(parapet);
      box(H.x * 2 + 0.1, 0.06, 0.34, 0, 1.08, z, matWhite);                  // a capping
      for (let x = -H.x; x <= H.x + 0.01; x += 3.0) solids.push(box(0.36, H.h, 0.36, x, H.h / 2, z, matPillar));
      box(H.x * 2 + 0.4, 0.5, 0.4, 0, H.h - 0.25, z, matPillar);            // the beam
      // the roof's overhang and its fascia, over the walkway outside
      const ov = box(H.x * 2 + 1.2, 0.18, 2.4, 0, H.h + 0.12, side * (H.z + 1.3), matRoof);
      ov.rotation.x = side * 0.06;
      box(H.x * 2 + 1.2, 0.34, 0.06, 0, H.h - 0.02, side * (H.z + 2.5), matWhite);
      // v10.1: a wall fan on every second pillar, blowing along the hall
      for (const x of [-6, 0, 6]) {
        const f = new THREE.Group(); f.position.set(x, 2.55, side * (H.z - 0.25)); f.rotation.y = side > 0 ? Math.PI : 0; world.add(f);
        box(0.08, 0.08, 0.22, 0, 0, 0.1, matFrame, f);
        const cage = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.012, 6, 24), matFrame); cage.position.z = 0.22; f.add(cage);
        const blades = new THREE.Group(); blades.position.z = 0.19; f.add(blades);
        for (let i = 0; i < 3; i++) { const b = box(0.06, 0.2, 0.01, 0, 0.11, 0, matWhite, blades); const w = new THREE.Group(); w.rotation.z = i * Math.PI * 2 / 3; w.add(b); blades.add(w); }
        blades.userData.moves = true;
        wallFans.push(blades); hallWas.push(...f.children.filter(q => q !== blades));
      }
    }
    const roofTop = box(H.x * 2 + 1.2, 0.2, H.z * 2 + 0.4, 0, H.h + 0.2, 0, matRoof);
    roofTop.receiveShadow = false;

    /* fluorescent fittings: three rows of four, on the ceiling */
    const tubes = [], tubeLights = [];
    const TUBE_I = LOW ? 8 : 5;                         // v10.1: daylight floods the hall from both sides; the tubes are fill
    for (const z of [-4.2, 0, 4.2]) for (const x of [-6.5, -2.2, 2.2, 6.5]) {
      const h9 = box(1.3, 0.08, 0.2, x, H.h - 0.06, z, matFrame);
      const t = box(1.2, 0.03, 0.06, x, H.h - 0.11, z, matTube);
      tubes.push(t); if (ctx.props) ctx.props.put(world, [1.3, 0.11, 0.2], [[x, H.h - 0.07, z]], 'batten', { with: [h9, t], paint: { glow: matTube } });      // (v35.0, seam 128)
      if (Math.abs(x) < 3 && z === 0) {                  // two lights, not twelve: the sky does the rest
        const L = new THREE.PointLight(0xfff3e0, TUBE_I, 9, 1.6);
        L.position.set(x, H.h - 0.3, z); world.add(L); tubeLights.push(L);
      }
    }

    /* ------------------------------------------------------- the servery
       v10.1: Chad's BUFFET WARMERS take the counter — "Replace the food with
       this food models at the food serve station" — five steel warmers with
       their lids up, a dish in each (the food is a photograph on a plane
       inside the tray, which is what a bain-marie looks like from above),
       and two stacks of plates at the end. MEASURED off the file
       (dbg-food.mjs): it spans 5.83 m along its own x, 1.06 m across, and
       stands with its base at y 1.737 — modelled on a counter that is not in
       the file — so it is turned a quarter to run along the counter's z,
       and dropped by 1.737 − COUNTER.h so its feet land on the steel. The
       primitive wells stay hidden underneath as the proxy in case the bytes
       never come. */
    const counter = box(COUNTER.d, COUNTER.h, COUNTER.z1 - COUNTER.z0, COUNTER.x, COUNTER.h / 2, 0, matSteel);
    solids.push(counter);
    box(COUNTER.d + 0.1, 0.04, COUNTER.z1 - COUNTER.z0 + 0.1, COUNTER.x, COUNTER.h + 0.02, 0, matSteel);
    const wells = [];
    for (let z = COUNTER.z0 + 0.6; z < COUNTER.z1 - 0.3; z += 0.75) {
      wells.push(box(0.5, 0.02, 0.6, COUNTER.x, COUNTER.h + 0.05, z, matFrame));
      wells.push(box(0.42, 0.06, 0.52, COUNTER.x, COUNTER.h + 0.08, z, [matFood, matPlate, matCup][Math.floor(hash(z * 10, 3) * 3)]));
    }
    const FOOD_BASE = 1.737, FOOD_CX = -1.19;            // the model's own floor and the x-centre of its span (−4.10…1.72)
    let foodModel = null;
    assetBytes('foodwarmer').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const m = gltf.scene;
      m.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; } });
      m.rotation.y = Math.PI / 2;                       // its length (x) along the counter (z); its +x end lands at −z
      m.position.set(COUNTER.x, COUNTER.h + 0.04 - FOOD_BASE, FOOD_CX);
      world.add(m); foodModel = m;
      if (ctx.props && ctx.props.told.on) { const st = []; m.traverse(o => { if (!o.isMesh) return; const q = [].concat(o.material)[0]; if (/Food_Warmer/.test(q.name)) { q.metalness = 0.35; q.roughness = 0.3; q.color.set(0xd3d8da); } if (/Stack_of_Plate/.test(o.name) || /Stack_of_Plate/.test((o.parent || {}).name)) st.push(o); }); m.updateMatrixWorld(true); st.forEach((o, i) => { const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()), z = b.getSize(new THREE.Vector3()); if (ctx.props.put(world, [Math.min(z.x, z.z) * 0.44, z.y * 0.62, Math.min(z.x, z.z) * 0.44], [[c.x - 0.13, b.min.y + z.y * 0.31, c.z - 0.13], [c.x + 0.15, b.min.y + z.y * 0.31, c.z + 0.14]], 'plates', { seed: 3 + i })) o.visible = false; }); }      // (v35.0, R316: two drums of sixteen triangles were the plates)
      for (const w of wells) w.visible = false;
      redoShadows();
    })).catch(() => {});
    // the sneeze guard and its posts
    box(0.02, 0.45, COUNTER.z1 - COUNTER.z0, COUNTER.x + 0.3, COUNTER.h + 0.62, 0, matGlass);
    for (const z of [COUNTER.z0, 0, COUNTER.z1]) box(0.03, 0.62, 0.03, COUNTER.x + 0.3, COUNTER.h + 0.45, z, matFrame);
    // the kitchen wall behind: a hatch and the menu board, a sink, a shelf of pots
    const hatch = [box(3.2, 1.6, 0.06, -H.x + 0.04, 1.75, -1.0, matFrame),
    box(3.0, 1.4, 0.02, -H.x + 0.08, 1.75, -1.0, new THREE.MeshStandardMaterial({ color: 0x1c1f22, roughness: 0.9 }))], potsWere = [];
    const menu = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.2), matMenu);
    menu.position.set(-H.x + 0.02, 2.2, 2.4); menu.rotation.y = Math.PI / 2; world.add(menu);
    const waste = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.4), matWaste);
    waste.position.set(-H.x + 0.02, 1.35, 2.4); waste.rotation.y = Math.PI / 2; world.add(waste);
    box(1.2, 0.9, 0.6, -H.x + 0.32, 0.45, -3.2, matSteel);                    // the sink unit
    box(1.1, 0.06, 0.5, -H.x + 0.32, 0.93, -3.2, matFrame);
    box(0.03, 0.3, 0.03, -H.x + 0.32, 1.1, -3.2, matSteel);                  // its tap
    box(0.02, 1.6, 0.02, -H.x + 0.06, 1.7, -4.4, matFrame);                  // stacked pots on a shelf
    box(0.5, 0.04, 2.0, -H.x + 0.3, 2.4, -3.6, matFrame);
    for (let i = 0; i < 4; i++) { const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.22, 12), matSteel); pot.position.set(-H.x + 0.3, 2.53, -4.4 + i * 0.45); world.add(pot); potsWere.push(pot); }
    // a stack of trays, a water dispenser, a bin
    box(0.5, 0.35, 0.36, -6.6, 0.175 + COUNTER.h, -4.6, matTray);
    solids.push(box(0.45, 1.5, 0.45, -8.4, 0.75, 6.0, matSteel));
    solids.push(box(0.5, 0.8, 0.5, 8.4, 0.4, 6.2, matFrame));
    /* v10.1: THE QUEUE RAIL in front of the servery — steel posts and a rail
       the section files along — and a TRAY-RETURN RACK by the +x end with
       its sign, which is what every cookhouse has and this one did not */
    const RAIL_X = COUNTER.x + 1.35;
    for (const z of [-4.0, -2.0, 0, 2.0, 4.0]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.95, 8), matSteel); p.position.set(RAIL_X, 0.475, z); world.add(p); solids.push(p);
      const ft = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.03, 10), matSteel); ft.position.set(RAIL_X, 0.015, z); world.add(ft);
    }
    box(0.03, 0.03, 8.0, RAIL_X, 0.95, 0, matSteel);
    box(0.03, 0.03, 8.0, RAIL_X, 0.55, 0, matSteel);
    /* v10.8 (Chad): "the return tray shelf doesnt look like a shelf, make it look
       like a shelf with layers. And have 2 return stations to fill up the empty
       space." The v10.1 rack was a solid box with four slabs drawn INSIDE it, so
       from the hall it read as a cabinet. Each station is open steel shelving
       now — four posts, five shelves you can see between, a lip on every
       shelf's front, trays stacked on the middle levels — and the BLOCKER is an
       invisible box of the same footprint (`blockers()` boxes an invisible mesh
       exactly as a visible one, v9.0). The second station stands down the same
       wall at z −2.2, clear of the notice board (z 0.6) and the encik's corner. */
    const matShelfPost = new THREE.MeshStandardMaterial({ color: 0x8f9396, roughness: 0.45, metalness: 0.6 });
    function mkReturn(z) {
      const RX = 8.4, W = 0.6, D = 1.6;
      const blk = box(W, 1.8, D, RX, 0.9, z, matFrame); blk.visible = false; solids.push(blk);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.04, 1.78, 0.04, RX + sx * (W / 2 - 0.02), 0.89, z + sz * (D / 2 - 0.02), matShelfPost);
      const LEVELS = [0.22, 0.6, 0.98, 1.36, 1.74];
      LEVELS.forEach((y, li) => {
        box(W, 0.025, D, RX, y, z, matSteel);                                 // the shelf
        box(0.02, 0.05, D, RX - W / 2 + 0.01, y + 0.03, z, matShelfPost);    // its lip, hall side
        if (li === 0 || li === 4) return;
        // trays on the working levels: two stacks of two or three, a loose one
        const n = 2 + (li % 2);
        for (let k = 0; k < n; k++) {
          const tz = z - D / 2 + 0.28 + k * 0.5 + (hash(li * 3 + k, 17) - 0.5) * 0.06;
          const stack = 1 + Math.floor(hash(li + k * 5, 19) * 3);
          for (let t = 0; t < stack; t++) box(0.42, 0.02, 0.30, RX - 0.03, y + 0.025 + t * 0.022, tz, matTray);
        }
      });
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.35), matSign);
      sg.position.set(H.x - 0.02, 2.1, z); sg.rotation.y = -Math.PI / 2; world.add(sg);
    }
    mkReturn(4.0);
    mkReturn(-2.2);
    // a notice board and the hall clock on the encik's wall, condiments on the tables
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.95), new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.9 }));
    board.position.set(H.x - 0.02, 1.6, 0.6); board.rotation.y = -Math.PI / 2; world.add(board);
    const hallClock = makeClock(THREE, cnv); madeTex.push(hallClock.tex); hallClock.set('07:10');
    const hallClockFace = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), new THREE.MeshStandardMaterial({ map: hallClock.tex, transparent: true, roughness: 0.85 }));
    hallClockFace.position.set(H.x - 0.02, 3.0, -2.2); hallClockFace.rotation.y = -Math.PI / 2; world.add(hallClockFace);
    /* v35.0 (Chad's R316, 29 Dec 2026: "The graphic improvements are still not significant enough") THE COOKHOUSE WORKS. Its steel had nothing to reflect and stood black, its hatch stuck out of the wall edge on, its ceiling and its kitchen wall were blank. Now: stainless steel that looks it, the hatch in the wall where it was meant with its shutter down, beams and conduit overhead, the kitchen's shelves with their pots, tubs, gas and jerrycans, notices, and the camp's trees past the parade square. Real, scanned things (Poly Haven, CC0; src/props `dress`). Nothing of his is moved or gone, nothing on the way he walks */
    if (ctx.props && ctx.props.told.on) { const PR = ctx.props, Q = Math.PI / 2, W0 = -H.x;
      matSteel.color.set(0xc3c8ca); matSteel.metalness = 0.32; matSteel.roughness = 0.38; matFrame.metalness = 0.35; PR.put(world, [3.2, 1.6, 0.06], [[W0 + 0.035, 1.75, -1.0, Q]], 'post', { b: 0.006, with: hatch, paint: { wall: matFrame } });
      PR.put(world, [2.96, 1.38, 0.12], [[W0 + 0.115, 1.75, -1.0, Q]], 'shutter', {}); PR.swap(counter, 'steelcab', { face: '+x', bays: 12 }); PR.put(world, [0.26, 0.24, H.z * 2 + 0.2], [-6, -3, 0, 3, 6].map(x => [x, H.h - 0.119, 0]), 'post', { b: 0.012, paint: { wall: 0xcfcbbf } });
      PR.put(world, [17.8, 0.04, 0.04], [[0, H.h - 0.262, -4.2 + 0.32], [0, H.h - 0.262, 4.2 + 0.32]], 'conduit', { r: 0.014, boxes: [-4.4, 0, 4.4] }); PR.put(world, [13.8, 0.06, 0.06], [[W0 + 0.05, 3.62, 0, Q]], 'conduit', { r: 0.026, step: 1.4, paint: { pvc: 0x93989a } });
      PR.dress(world, [['ph_steel_frame_shelves_01', W0 + 0.30, 0, 4.42, Q, { h: 1.9 }], ['ph_pot_enamel_01', W0 + 0.30, 2.42, -4.32, 0.3, { h: 0.27, with: potsWere }], ['ph_pot_enamel_01', W0 + 0.31, 2.42, -3.86, 1.2, { h: 0.24 }], ['ph_brass_pot_01', W0 + 0.29, 2.42, -3.44, 0.5, { h: 0.24 }], ['ph_plastic_thermos', W0 + 0.31, 2.42, -3.06, 2.2, { h: 0.34 }], ['ph_wooden_bowl_01', W0 + 0.30, 2.42, -2.78, 0, { w: 0.26 }],
        ['ph_industrial_pastic_container', W0 + 0.42, 0, -5.30, Q, { h: 0.78 }], ['ph_small_lpg_tank', W0 + 0.34, 0, -6.16, 0.4, { h: 0.62 }], ['ph_small_lpg_tank', W0 + 0.78, 0, -6.30, 1.7, { h: 0.62 }], ['ph_plastic_jerrycan', W0 + 0.36, 0.0, 5.32, Q, { h: 0.42 }], ['ph_plastic_jerrycan', W0 + 0.74, 0.0, 5.36, Q + 0.2, { h: 0.42 }], ['ph_plastic_crate_02', W0 + 0.42, 0, 6.62, 0.1, {}], ['ph_electric_stove', W0 + 0.36, 0, 3.30, Q, { h: 0.92 }], ['ph_pot_enamel_01', W0 + 0.34, 0.92, 3.26, 0.9, { h: 0.26 }], ['ph_fire_alarm', H.x - 0.004, 1.42, -3.55, -Q, { h: 0.16 }], ['ph_plastic_broom', H.x - 0.16, 0, 6.72, -Q, { h: 1.35, lean: [-0.09, 0] }]]);
      PR.put(world, [0.52, 0.78, 0.02], [[H.x - 0.011, 1.78, 2.05, -Q], [W0 + 0.011, 2.30, 0.86, Q]], 'sheet', { curl: 0.006, paint: { face: PR.picture('ph_drinkwater', { wait: 0xcfcabb, rough: 0.8 }) } }); PR.put(world, [0.146, 0.086, 0.02], [[H.x - 0.011, 1.30, -5.9, -Q]], 'plate', { n: 3 }); PR.put(world, [0.024, 2.6, 0.014], [[H.x - 0.008, 2.62, -5.9, -Q]], 'trunk', {});
      PR.far(world, { seed: 47, at: [0, 0], gain: 1, rows: [{ from: [-62, 60], to: [66, 66], n: 16, h: [10, 15], deep: 10 }, { from: [-64, -30], to: [-58, 50], n: 10, h: [9, 14], deep: 9 }, { from: [62, -34], to: [64, 52], n: 10, h: [9, 14], deep: 9 }, { from: [-60, -48], to: [62, -52], n: 14, h: [10, 15], deep: 9 }] }); }

    /* v10.1: CHAD'S CAFE STAFF behind the counter — "Add this cafe staff
       behind the food serve station as a staff". It is a scan (no rig, no
       clips: a person standing, 1.9 m from sole to crown, centred on the
       origin), so it stands as a scan does — feet on the floor behind the
       warmers, turned to face the hall — where the serving is done from.
       Two of them, one at each end of the servery, so the line has someone
       to be served by wherever it stops. A capsule proxy stands there until
       the bytes land. */
    const STAFF_AT = [{ x: COUNTER.x - 0.75, z: -1.9 }, { x: COUNTER.x - 0.75, z: 1.7 }];
    const staff = { ready: false, group: new THREE.Group(), models: [] };
    world.add(staff.group);
    const staffProxies = STAFF_AT.map(p => { const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.2, 4, 8), matProxy); c.position.set(p.x, 0.9, p.z); c.visible = false; staff.group.add(c); return c; });   // (v21.16: never drawn — a capsule was a block of a person; until the model lands, and for good if it never does, the place stands empty)
    assetBytes('cafestaff').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const src = gltf.scene;
      src.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; } });
      src.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(src);
      const h = bb.max.y - bb.min.y;
      const s = 1.72 / (h || 1.9);                      // a Singaporean cook, not a 1.9 m portrait
      STAFF_AT.forEach((p, i) => {
        const m = i === 0 ? src : src.clone(true);
        m.scale.setScalar(s);
        m.position.set(p.x, -bb.min.y * s, p.z);
        m.rotation.y = Math.PI / 2 + (i ? -0.25 : 0.2); // the scan faces its own +z; a quarter turn puts that on +x, into the hall
        staff.group.add(m); staff.models.push(m);
        staffProxies[i].visible = false;
      });
      staff.ready = true; redoShadows();
    }, (err) => { console.warn('cafestaff failed', err); staff.ready = true; }))
      .catch(err => { console.warn('cafestaff failed', err); staff.ready = true; });

    /* ---------------------------------------------------------- the tables
       Chad's photograph: pink laminate tops on a steel frame with the benches
       attached. Four rows along x; the section's is ROW_Z[OURS]. */
    const tables = [];
    const trays = [];
    function mkTray(x, z, ry, dressed) {
      const g = new THREE.Group();
      g.position.set(x, TBL.top + 0.01, z); g.rotation.y = ry;
      box(0.42, 0.02, 0.30, 0, 0.01, 0, matTray, g);
      if (dressed) {
        const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.02, 14), matPlate);
        pl.position.set(-0.08, 0.03, 0.02); g.add(pl);
        const fd = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), matFood);
        fd.scale.set(1, 0.5, 1); fd.position.set(-0.08, 0.05, 0.02); g.add(fd);
        const cp = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.09, 10), matCup);
        cp.position.set(0.13, 0.06, -0.06); g.add(cp);
        const sp = box(0.12, 0.006, 0.02, 0.10, 0.025, 0.08, matSteel, g);
        sp.rotation.y = 0.3;
      }
      world.add(g); trays.push(g); return g;
    }
    ROW_Z.forEach((z, ri) => {
      const cx = (TBL.x0 + TBL.x1) / 2, len = TBL.x1 - TBL.x0;
      const top = box(len, 0.04, TBL.w, cx, TBL.top - 0.02, z, matPink);
      const frame = new THREE.Group(); world.add(frame); hallWas.push(frame);
      for (const x of [TBL.x0 + 0.35, cx, TBL.x1 - 0.35]) {
        box(0.05, TBL.top - 0.04, 0.05, x, (TBL.top - 0.04) / 2, z - 0.25, matFrame, frame);
        box(0.05, TBL.top - 0.04, 0.05, x, (TBL.top - 0.04) / 2, z + 0.25, matFrame, frame);
        box(0.05, 0.05, TBL.bench * 2 + 0.2, x, 0.12, z, matFrame, frame);        // the foot rail the benches hang off
        for (const s of [-1, 1]) box(0.05, TBL.seat - 0.12, 0.05, x, (TBL.seat + 0.12) / 2, z + s * TBL.bench, matFrame, frame);
      }
      for (const s of [-1, 1]) box(len, 0.04, TBL.benchW, cx, TBL.seat, z + s * TBL.bench, matBench);
      tables.push({ top, z });
      // v10.1: condiments in the middle of every table — a chilli bottle, a soy bottle, a tissue box
      box(0.07, 0.18, 0.07, cx - 0.1, TBL.top + 0.09, z, new THREE.MeshStandardMaterial({ color: 0xc0341c, roughness: 0.5 }));
      box(0.06, 0.2, 0.06, cx + 0.02, TBL.top + 0.10, z + 0.05, new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.4 }));
      box(0.16, 0.09, 0.1, cx + 0.16, TBL.top + 0.045, z - 0.06, matWhite);
      // trays: every seat at ours, a scatter elsewhere
      for (const s of [-1, 1]) for (const x of [-1.6, 0.6, 2.8]) {
        const ours = ri === OURS || (ri === 1 && x === 0.6);   // v10.8: the two extra diners' seats at the next table get real trays too
        if (ours || hash(ri * 7 + x, 11) < 0.45) mkTray(x + (ours ? 0 : (hash(x, ri) - 0.5) * 0.3), z - s * 0.22, s > 0 ? Math.PI : 0, ours || hash(x, ri + 5) < 0.6);
      }
    });

    /* THE COOKHOUSE, AS SUCH A HALL REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R346 "Many of them lack proper textures and details and geometry", R454). Modelled whole from photographs of the army's own halls at BMTC (masters/up/e2c2/cook/cook.py) on these very numbers: his floor, walls, pillars, tables and benches, his counter, racks,
       rail and lamps, each where it stands here, of real tiles, laminate and steel, its daylight followed once. What is his and is read or moves stays as it is and hangs where it hung: the menu, the signs, the board, the clock, the fans' blades, the warmers, the food, the trays, every man. His hall stays behind it, undrawn, and is drawn if the new one never lands */
    { const P9 = ctx.props, K9 = 'ph_cook'; if (P9 && P9.place && P9.has && P9.has(K9)) P9.place(world, K9, { paints: { ceil9: [0.34, 0.38, 0.30], wall9: [0.27, 0.31, 0.33], beam9: [0.50, 0.55, 0.48], pil: [0.48, 0.55, 0.58], green: [0.14, 0.27, 0.22], pink: [0.95, 0.68, 0.85], bench: [1.08, 0.80, 1.02], floor9: [1.4, 1.58, 1.7], steel9: [0.13, 0.16, 0.20] }      /* (each paint brought to his own pictures of this hall: tools/place/paintfit.py; R360) */, light: [K9 + 'a', K9 + 'b'], shade: K9 + 's', env: K9 + 'env', sun: [14, 20, 8], warm: [1, 0.94, 0.84], gain: 1, power: 1.5, top: 3.2, film: 1.25, lamp: 1, fog: false, who: 0.68,
        with: () => { const b = new THREE.Box3(), c = new THREE.Vector3(), L = [...hallWas], keep = /^(place|dress|fill):|^props:(sheet|plate|trunk|fan|far)/;
          for (const o of world.children) { if (!o.isMesh || o.isSkinnedMesh || keep.test(o.name) || (o.geometry.type === 'PlaneGeometry' && o !== floor && o !== ceil)) continue; o.updateWorldMatrix(true, false); b.setFromObject(o).getCenter(c); if (Math.abs(c.x) < 10.3 && Math.abs(c.z) < 10 && c.y < 4.9) L.push(o); } return L; } }); }

    /* -------------------------------------------------- the seated section
       Six on `Sit_and_Doze_Off` (the take with no fold — v8.0's law), three
       a side, hips on the bench. One parse, six clones. A man who is asked
       SITS UP: his take crosses to `Chair_Sit_Idle_M` parked inside its
       upright window for the length of his line, then back to dozing. */
    const SEAT_X = [-1.6, 0.6, 2.8];
    const OURS_Z = ROW_Z[OURS];
    const SEATS = [];                                   // { x, z, ry, id }
    for (const [i, x] of SEAT_X.entries()) SEATS.push({ x, z: OURS_Z - TBL.bench, ry: 0, i });            // facing +z, into the table
    for (const [i, x] of SEAT_X.entries()) SEATS.push({ x, z: OURS_Z + TBL.bench, ry: Math.PI, i: i + 3 });
    /* v10.8 (Chad): "add 2 more bunkmates seated on another table at the
       cookhouse, with their food as well, same configuration as the rest.
       Since we are supposed to have 9 people in total including the player."
       Two at the next table toward the servery (row 1, z −1.55), facing each
       other across it — the same dozing take, the same trays, dealt by the
       same loop. Six at ours + these two + him = nine. */
    SEATS.push({ x: 0.6, z: ROW_Z[1] - TBL.bench, ry: 0, i: 6 });
    SEATS.push({ x: 0.6, z: ROW_Z[1] + TBL.bench, ry: Math.PI, i: 7 });
    /* v10.1: which seat is whose. The buddy keeps seat 0 but the "3am" line
       is a FOURTH recruit's now (r2hear, David), at seat 1 beside him; the
       old ids ride in saved phase strings and are simply ignored. */
    const WHO = { recruit4: 1, recruit3: 2, bunkmate: 4 };
    const DOZE = 'Sit_and_Doze_Off';   // v13.0: the sit-up take is gone — see sitUp()
    const CULL_SPHERE = {
      admintee:  { x: 0.067, y: 0.870, z: 0.011, r: 1.376 },
      encik2:    { x: 0.015, y: 0.832, z: -0.037, r: 1.253 },
      fbosling:  { x: 0.056, y: 0.833, z: 0.121, r: 1.439 },   // v10.8: the flagpole ghost (e2c1's table; v11.2: the nine-take file)
      sleepanim: { x: 0.582, y: 85.062, z: 19.032, r: 130.851 },
    };
    function wideBounds(root, key) {
      const d = CULL_SPHERE[key];
      root.traverse(o => {
        if (!o.isMesh) return;
        o.frustumCulled = true;
        if (!d || !o.isSkinnedMesh) return;
        const sp = new THREE.Sphere(new THREE.Vector3(d.x, d.y, d.z), d.r * 1.25);
        o.boundingSphere = sp.clone();
        if (o.geometry) o.geometry.boundingSphere = sp.clone();
      });
    }
    const seated = { rigs: [], ready: false, group: new THREE.Group() };
    world.add(seated.group);
    const proxies = SEATS.map(sp => {
      const p = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.7, 4, 8), matProxy);
      p.position.set(sp.x, 0.75, sp.z); p.castShadow = false; p.visible = false; seated.group.add(p); return p;   // (v21.16: never drawn — a capsule was a block of a person; until the model lands, and for good if it never does, the place stands empty)
    });
    assetBytes('admintee').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      gltf.scene.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = false; } });
      wideBounds(gltf.scene, 'admintee');
      gltf.scene.updateMatrixWorld(true);
      const v = new THREE.Vector3(); let lo = Infinity, hi = -Infinity, crown = false;
      gltf.scene.traverse(o => { if (!o.isBone) return; o.getWorldPosition(v); lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); if (/HeadTop_End/.test(o.name)) crown = true; });
      const s = 1.70 / (((hi - lo) / (crown ? 1 : 0.935)) || 1.7);
      const dozeClip = gltf.animations.find(a => a.name === DOZE) || gltf.animations[0];
      SEATS.forEach((sp, i) => {
        const g = new THREE.Group();
        g.position.set(sp.x, 0, sp.z); g.rotation.y = sp.ry; g.scale.setScalar(s);
        const m = cloneSkinned(gltf.scene);
        wideBounds(m, 'admintee');
        g.add(m); seated.group.add(g);
        const mixer = new THREE.AnimationMixer(m);
        const doze = mixer.clipAction(dozeClip);
        let hd = null; m.traverse(o => { if (o.isBone && !hd && HEAD_RE.test(o.name)) hd = o; });
        doze.play(); doze.time = dozeClip.duration * hash(i, 4);
        mixer.update(0.0001);
        /* hips on the bench: a seated take's legs fold under, so the man is
           grounded by his HIPS to the seat, not by his feet to the floor */
        m.updateMatrixWorld(true);
        let hip = null; m.traverse(o => { if (o.isBone && !hip && /Hips/.test(o.name)) hip = o; });
        if (hip) { hip.getWorldPosition(v); m.position.y += (TBL.seat + 0.10 - (v.y - g.position.y)) / s; }
        proxies[i].visible = false;
        seated.rigs.push({ g, m, mixer, doze, up: false, rate: 0.85 + hash(i, 9) * 0.3,
                           head: hd, group: g,
                           look: { want: 0, w: 0, x: 0, y: 0, saved: new THREE.Quaternion(), hasSaved: false } });
        doze.setEffectiveTimeScale(seated.rigs[i].rate);
      });
      seated.ready = true;
      redoShadows();
      try { dressHim(gltf, s); } catch (e) { console.warn('the sleeping admin tee failed', e); }   // v14.9 (a throw in a loader callback is silent — v12.2)
    }, (err) => { console.warn('admintee failed', err); seated.ready = true; }))
      .catch(err => { console.warn('admintee failed', err); seated.ready = true; });
    /* v13.0 (Chad: "when player talks to each bunkmate, their body position
       twitches and causes their legs to cut into the bench"). He is right and
       the cause is one clip change, measured on the shipped asset:

         Sit_and_Doze_Off    hips 0.641-0.647   lowest vertex 0.071 @ z 0.23
         Chair_Sit_Idle_M    hips 0.708-0.719   lowest vertex 0.100 @ z 0.02

       So the cut LIFTED THE WHOLE MAN 7.0 cm — that is the twitch — and pulled
       his feet 21 cm back under him into the bench he is sitting at. And a
       third defect neither of us had seen: Chair_Sit_Idle_M's head sits 0.52 m
       over its hips only in its first and last sixth and COLLAPSES to 0.26 in
       between (v8.0 measured this and called the take "not an idle"), so at
       rate 0.55 a line longer than ~2.9 s had him folding his head to his
       knees mid-sentence.

       Three defects, one cause, so the cure is to stop changing the clip. The
       doze take holds the hips rock-steady and the feet out where no bench is;
       a man who is asked ANSWERS WITH HIS HEAD — he turns it to the player for
       the length of his line, which is chapter 3's kneeling man (v11.4) — and
       stirs, because `rate` now nudges the doze rather than starting a second
       take. The API, the call sites and every timeline are unchanged. */
    function sitUp(i, secs, rate) {
      const r = seated.rigs[i];
      if (!r) return;
      r.look.want = 1;
      r.doze.setEffectiveTimeScale(r.rate * (1 + (rate || 0.55) * 0.5));
      r.up = true;
      if (secs > 0) after(secs, () => { if (r.up) sitDown(i); });
    }
    function sitDown(i) {
      const r = seated.rigs[i];
      if (!r) return;
      r.look.want = 0;
      r.doze.setEffectiveTimeScale(r.rate);
      r.up = false;
    }
    function allSitDown() { seated.rigs.forEach((r, i) => { if (r.up) sitDown(i); }); }
    /* v13.0: the answer, as a head turn. Ported from chapter 3's kneeling man
       (v11.4) with v11.5's law: a mixer only writes a bone when the value
       CHANGES, so last frame's offset has to be undone before the mixer runs
       or the additive turn stacks and the head spins. */
    const _lookP = new THREE.Vector3(), _lookH = new THREE.Vector3();
    function headUndo(r) { if (r.look.hasSaved && r.head) r.head.quaternion.copy(r.look.saved); }
    function headLook(r, dt) {
      const head = r.head; if (!head) return;
      r.look.saved.copy(head.quaternion); r.look.hasSaved = true;
      camera.getWorldPosition(_lookP); head.getWorldPosition(_lookH);
      const dx = _lookP.x - _lookH.x, dz = _lookP.z - _lookH.z, flat = Math.hypot(dx, dz);
      let dy = Math.atan2(dx, dz) - r.group.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      const YAW = 0.85, PIT = 0.36, EYE_UP = 0.11, DOWN_BIAS = 0.08;
      const w = r.look.w;
      const wy = Math.abs(dy) > YAW + 0.9 ? 0 : Math.max(-YAW, Math.min(YAW, dy));
      const wx = flat < 0.05 ? 0 : Math.max(-PIT, Math.min(PIT, Math.atan2(_lookP.y - (_lookH.y + EYE_UP), flat) - DOWN_BIAS));
      const k = Math.min(1, dt * 3.5);
      r.look.y += (wy * w - r.look.y) * k; r.look.x += (wx * w - r.look.x) * k;
      head.rotation.y += r.look.y;
      head.rotation.x += (-r.look.x - head.rotation.x) * 0.88 * w;
    }
    function seatLooks(dt) {
      for (const r of seated.rigs) {
        r.look.w += (r.look.want - r.look.w) * Math.min(1, dt * 2.4);
        if (r.look.w > 0.002 || Math.abs(r.look.y) > 0.002 || Math.abs(r.look.x) > 0.002) headLook(r, dt);
        else r.look.hasSaved = false;
      }
    }

