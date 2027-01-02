  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, LOW, kit, plantTrees,
            assetBytes, rescueTextures, redoShadows, cnv, makeHellNote, makeConcrete, makeGrass,
            getState, startDecision, worldSfx, soundOff, warmSounds, HEAD_RE } = ctx;

    const owned = [];
    let alive = true;
    const parsedGlb = new Map();                // parseOnce()'s cache — see the cast

    /* ------------------------------------------------------------- the map */
    const APRON = { x: 14.0, z0: -8.0, z1: 7.5 };
    const LINE  = { z: -8.0, x0: -14.0, x1: 8.0, h: 7.2 };      // the company line, two storeys
    const STORE = { z: 7.5, x0: -7.0, x1: 12.0, h: 4.2 };       // the stores block
    const ARMS   = { x: -3.6, z: 6.9 };
    const STORES = { x: 1.6, z: 6.9 };
    const OFFICE = { x: 8.4, z: 6.9 };
    const ENC = { x: 7.0, z: 4.2 };
    ENC.ry = Math.atan2(0 - ENC.x, 0 - ENC.z);                  // a model faces +z at ry 0: aimed back down the apron

    /* ----------------------------------------------------------- textures */
    const noteTex = makeHellNote();                             // the contract wants one
    const grassTex = makeGrass ? makeGrass() : null;
    const cTex = makeConcrete ? makeConcrete() : null;
    const tarmacTex = makeTarmac(THREE, cnv);
    const formTex = makeForm(THREE, cnv);
    const boardTex = makeNotice(THREE, cnv);
    const shutTex = makeShutter(THREE, cnv);
    const madeTex = [noteTex, tarmacTex, formTex, boardTex, shutTex];

    const matTarmac = new THREE.MeshStandardMaterial({ map: tarmacTex, roughness: 0.95 });
    const matGrass = new THREE.MeshStandardMaterial(grassTex ? { map: grassTex.map, roughnessMap: grassTex.rough, color: 0x9fb37a, roughness: 1 } : { color: 0x7d9a5c, roughness: 1 });
    /* makeConcrete() hands back { map, rough }, NOT a texture — the same
       shape makeGrass() has one line above. Assigning the whole object as
       `map` gave three.js something with no `.matrix`, and
       refreshMaterialUniforms threw on every frame that drew the block. */
    const matBlock = new THREE.MeshStandardMaterial(cTex ? { map: cTex.map, roughnessMap: cTex.rough, color: 0xdfd8c4, roughness: 0.95 } : { color: 0xdfd8c4, roughness: 0.95 });
    const matBand = new THREE.MeshStandardMaterial({ color: 0x8e9b74, roughness: 0.9 });
    const matWhite = new THREE.MeshStandardMaterial({ color: 0xe9e6dc, roughness: 0.9 });
    const matSteel = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.4, metalness: 0.7 });
    const matFrame = new THREE.MeshStandardMaterial({ color: 0x4d5257, roughness: 0.55, metalness: 0.6 });
    const matDark  = new THREE.MeshStandardMaterial({ color: 0x23262a, roughness: 0.95 });
    // the inside of a stores hatch: dark, but not a hole (v14.1)
    const matRecess = new THREE.MeshStandardMaterial({ color: 0x6b6357, roughness: 0.95 });
    const matStrip = new THREE.MeshStandardMaterial({ color: 0xf2f4f0, emissive: 0xd8e2ea,
                                                      emissiveIntensity: 0.9, roughness: 0.6 });
    const matShut  = new THREE.MeshStandardMaterial({ map: shutTex, roughness: 0.6, metalness: 0.35 });
    const matWood  = new THREE.MeshStandardMaterial({ color: 0x8a6b4a, roughness: 0.8 });
    const matGreen = new THREE.MeshStandardMaterial({ color: 0x4f5a3c, roughness: 0.9 });
    const matYellow = new THREE.MeshStandardMaterial({ color: 0xe0b23a, roughness: 0.8 });
    const matProxy = new THREE.MeshStandardMaterial({ color: 0x3b4238, roughness: 0.9 });
    const matForm  = new THREE.MeshStandardMaterial({ map: formTex, roughness: 0.92 });
    const matBoard = new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.92 });

    const world = new THREE.Group();
    scene.add(world);

    const walls = [], solids = [], STAY9 = [];      // (STAY9: what goes on being drawn once the modelled camp stands: signs, papers, the flag, the fence)
    const box = (w, h, d, x, y, z, mat, parent = world) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.castShadow = !LOW; m.receiveShadow = true;
      parent.add(m); return m;
    };

    /* ------------------------------------------------------------ the ground
       Tarmac over the apron, grass beyond it on both sides. */
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), matGrass);
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; ground.receiveShadow = true; world.add(ground);
    const apron = new THREE.Mesh(new THREE.PlaneGeometry(APRON.x * 2 + 4, APRON.z1 - APRON.z0 + 1.2), matTarmac);
    apron.rotation.x = -Math.PI / 2;
    apron.position.set(0, 0, (APRON.z0 + APRON.z1) / 2);
    apron.receiveShadow = true; world.add(apron);
    // a painted kerb line down each long edge
    box(APRON.x * 2 + 4, 0.012, 0.14, 0, 0.006, APRON.z0 + 0.5, matWhite);
    box(APRON.x * 2 + 4, 0.012, 0.14, 0, 0.006, APRON.z1 - 0.5, matWhite);

    /* ------------------------------------------------- the company line (−z)
       Two storeys of balconies with a stair tower, along the whole −z side. */
    function mkBlock(o, storeys, balcony) {
      const len = o.x1 - o.x0, cx = (o.x0 + o.x1) / 2;
      const RP = ctx.props, D9 = [], W9 = [], S9 = [], face = box(len, o.h, 0.9, cx, o.h / 2, o.z - 0.45, matBlock);
      walls.push(face);
      box(len + 0.5, 0.26, 1.4, cx, o.h + 0.1, o.z - 0.45, matWhite);          // the parapet cap
      for (let s = 0; s < storeys; s++) {
        const y = 0.2 + s * (o.h / storeys);
        box(len, 0.16, 0.2, cx, y + (o.h / storeys) - 0.5, o.z + 0.04, matBand);   // the band under each floor
        if (!balcony) continue;
        // the balcony rail and its uprights
        const R9 = [box(len, 0.08, 0.06, cx, y + (o.h / storeys) - 0.42, o.z + 0.12, matWhite)];
        for (let x = o.x0 + 0.9; x < o.x1; x += 1.8) R9.push(box(0.06, 0.9, 0.06, x, y + (o.h / storeys) - 0.85, o.z + 0.12, matWhite));
        if (RP) RP.put(world, [len, 0.94, 0.05], [[cx, y + (o.h / storeys) - 0.85, o.z + 0.12]], 'rail', { post: 1.8, gap: 0.12, with: R9, paint: { tube: matWhite } });      // (v35.0, seam 128: a whole railing)
      }
      /* doors and louvred windows along the face. v14.1: the guard was
         `o.x1 - 0.8`, but the widest thing this loop DRAWS is the window at
         `x + 1.6` (half-width 0.65), so the last one hung 0.85 m past the end
         of the block in mid-air — and one step earlier it would have been
         buried in the stair tower (x1-3 … x1). The guard is the window's own
         far edge plus the tower's footprint. */
      for (let x = o.x0 + 1.4; x < o.x1 - 4.6; x += 3.2) {
        for (let s = 0; s < storeys; s++) {
          const y = 0.1 + s * (o.h / storeys);
          D9.push(box(0.95, 2.05, 0.05, x, y + 1.02, o.z + 0.03, matDark));
          W9.push(box(1.30, 0.80, 0.05, x + 1.6, y + 1.60, o.z + 0.03, matFrame));
          for (let k = 0; k < 5; k++) S9.push(box(1.24, 0.06, 0.07, x + 1.6, y + 1.30 + k * 0.15, o.z + 0.05, matWhite));
        }
      }
      /* (v35.0, seam 128: they were black rectangles) doors with their frames, slats and handles; windows of glass louvres in a surround, a bunk behind each; the rainwater's pipes at the block's two ends */
      if (RP) { RP.swap(D9, 'door', { kind: 'louvre', kick: 0, thick: 0.1, paint: { leaf: 0x43504a, frame: 0x8f958a } }); RP.swap(W9, 'window', { kind: 'louvre', panes: 2, blades: 6, thick: 0.17, surround: 0.06, with: S9, paint: { wall: matWhite, frame: 0x858c8f }, room: { lit: 0.14, curtain: 0, walls: [0xcfd3c4, 0xc9c4b2], wide: 2.6 } }); for (const px of [o.x0 + 0.35, o.x1 - 3.3]) RP.put(world, [0.1, o.h, 0.1], [[px, o.h / 2, o.z + 0.07]], 'pipe', { paint: { pvc: 0xb9b4a2 } }); }
      // a stair tower at the +x end
      box(3.0, o.h + 0.6, 2.6, o.x1 - 1.5, (o.h + 0.6) / 2, o.z - 1.1, matBlock);
      return face;
    }
    mkBlock(LINE, 2, true);
    /* the stores block: single storey, a long roof over a walkway */
    /* v14.1: THE FACE HAS REAL HOLES IN IT NOW. It was one solid 19 m box
       from z 7.50 to 8.40, and everything the counters were dressed with —
       the rifle rack, the stores shelves, and the STOREMAN who speaks all
       three clearance lines — was built at z 7.95-8.65, i.e. inside the
       concrete. The armskote grille stood over a flat wall and the clerk was
       a voice from nowhere. This is v9.1's toilet doorway again: left, right
       and between segments, a sill under each opening and a lintel over it,
       and a dark back panel 0.88 m in so the hole is a recess and not a view
       of the sky. The player can never pass z 6.2 (the chapter's own bound),
       so none of this changes where anyone can walk. */
    const OPEN = { y0: 1.06, y1: 2.66, hw: 1.45 };          // the hatch, in world y
    const HOLES = [ARMS.x, STORES.x];                       // the office is a door in a solid wall
    const segs = [[STORE.x0, HOLES[0] - OPEN.hw], [HOLES[0] + OPEN.hw, HOLES[1] - OPEN.hw],
                  [HOLES[1] + OPEN.hw, STORE.x1]];
    for (const [a, b2] of segs) {
      if (b2 - a < 0.02) continue;
      walls.push(box(b2 - a, STORE.h, 0.9, (a + b2) / 2, STORE.h / 2, STORE.z + 0.45, matBlock));
    }
    for (const hx of HOLES) {
      // the sill — a BLOCKER too, so the wall is still a wall at the engine's
      // one collision sample (y = 1.00, and the sill's top is 1.06)
      walls.push(box(OPEN.hw * 2, OPEN.y0, 0.9, hx, OPEN.y0 / 2, STORE.z + 0.45, matBlock));
      box(OPEN.hw * 2, STORE.h - OPEN.y1, 0.9, hx, (STORE.h + OPEN.y1) / 2, STORE.z + 0.45, matBlock); // the lintel
      box(OPEN.hw * 2 + 0.1, OPEN.y1 - OPEN.y0 + 0.2, 0.06, hx, (OPEN.y0 + OPEN.y1) / 2, STORE.z + 0.86, matRecess);  // the recess back
      /* and a strip light under the lintel — EMISSIVE, not a real light, so
         the hatch reads without a fourth shadow-casting lamp on a phone
         (v9.4's flag stand: lit without a light) */
      box(OPEN.hw * 1.7, 0.05, 0.10, hx, OPEN.y1 - 0.09, STORE.z + 0.30, matStrip);
    }
    box(STORE.x1 - STORE.x0 + 1.6, 0.20, 2.8, (STORE.x0 + STORE.x1) / 2, STORE.h + 0.1, STORE.z - 0.6, matBand);   // the walkway roof
    /* v14.1: PLACED TO MISS THE COUNTERS. The old run started at x -6.0 and
       stepped 3.4 m, which put a post within a metre of all three counter
       centres — photographed, one stood dead across the stores hatch, and a
       post between the player and the thing he has to act on is the one
       place a post must not be. These sit between the counters instead, no
       nearer than 2.6 m to any of them. */
    for (const x of [-6.4, -1.0, 5.0, 11.4]) {
      const p = box(0.24, STORE.h, 0.24, x, STORE.h / 2, STORE.z - 1.8, matWhite); solids.push(p);
    }

    /* ---------------------------------------------------------- the counters
       Three of them, in the stores block's face: the armskote (a steel grille
       over a counter, a rifle rack visible behind it), the stores (a roller
       shutter half up over a counter, racks behind), and the company office
       (a door, a notice board, a bench outside it). */
    function mkCounter(at, kind) {
      const g = new THREE.Group(); g.position.set(at.x, 0, at.z); world.add(g);
      const top = box(2.6, 0.10, 0.62, 0, 0.98, 0, matSteel, g); solids.push(top);
      const B9 = box(2.6, 0.92, 0.50, 0, 0.46, 0.08, matFrame, g);
      if (ctx.props) ctx.props.put(g, [2.6, 1.03, 0.62], [[0, 0.515, 0]], 'counter', { with: [top, B9], paint: { top: matSteel, leaf: 0x59635a } });      // (v35.0, seam 128: boarded, its foot let in)
      /* v14.1: THE FAKE OPENING IS GONE. Every counter used to draw a
         2.9 x 1.55 m dark panel on the wall to suggest a hatch. The armskote
         and the stores have a REAL hole now (see the face above), and at the
         office the panel was doing active harm: photographed, it sat 1.5 cm
         in FRONT of the office's own wooden door and hid the top metre of
         it, and since the encik stands right there it put a black slab
         behind him in all four outcome scenes. The office is a door, a
         notice board and a counter, which is what a company office is. */
      if (kind === 'arms') {
        // a steel grille, and a rifle rack behind it in the dark
        for (let k = 0; k < 11; k++) box(0.05, 1.45, 0.05, -1.30 + k * 0.26, 1.82, 0.56, matSteel, g);
        box(2.6, 0.06, 0.06, 0, 1.12, 0.56, matSteel, g);
        box(2.6, 0.06, 0.06, 0, 2.52, 0.56, matSteel, g);
        for (let k = 0; k < 9; k++) {
          const r = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.82, 0.07), matGreen);
          r.position.set(-1.0 + k * 0.25, 1.75, 0.95); r.rotation.z = 0.05; g.add(r);
        }
        box(2.4, 0.06, 0.4, 0, 1.30, 0.95, matFrame, g);
      } else if (kind === 'stores') {
        // a roller shutter, half up
        box(2.9, 0.95, 0.06, 0, 2.62, 0.58, matShut, g);
        box(2.9, 0.10, 0.12, 0, 2.12, 0.58, matFrame, g);
        for (const z of [0.95, 1.32]) for (let k = 0; k < 4; k++) box(2.2, 0.05, 0.40, 0, 1.25 + k * 0.42, z, matFrame, g);
        // a tray of torches on the counter, and a clipboard
        for (let k = 0; k < 6; k++) box(0.05, 0.05, 0.20, -0.75 + k * 0.10, 1.06, -0.12, matDark, g);
        box(0.46, 0.02, 0.32, 0.85, 1.05, -0.05, matWood, g);
      } else {
        // the company office: a door, a notice board beside it, a bench outside
        // the wall's front plane is z 7.50 = local 0.60, so the door sat
        // exactly in it and z-fought along its whole face (v14.1)
        const O9 = box(1.05, 2.15, 0.07, -0.2, 1.08, 0.545, matWood, g);
        const K9 = box(0.07, 0.07, 0.10, 0.22, 1.05, 0.45, matSteel, g);
        if (ctx.props) ctx.props.swap(O9, 'door', { kind: 'panel', face: '-z', thick: 0.1, with: K9, paint: { leaf: matWood, frame: 0x6a5138 } });
        /* a PlaneGeometry faces +z, and the player is always on the -z side
           of this block, so this board was back-face culled and never once
           drawn (v14.1) */
        const nb = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.82), matBoard);
        nb.position.set(1.35, 1.60, 0.52); nb.rotation.y = Math.PI; g.add(nb); STAY9.push(nb);
        const N9 = [box(1.5, 0.06, 0.34, 0.4, 0.44, -1.15, matWood, g), box(1.5, 0.44, 0.34, 0.4, 0.22, -1.15, matFrame, g)]; solids.push(N9[1]);
        if (ctx.props) ctx.props.put(g, [1.5, 0.47, 0.36], [[0.4, 0.235, -1.15]], 'bench', { with: N9, paint: { ply: matWood } });
        // the clearance form, face up on the counter
        const fm = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.42), matForm);
        fm.rotation.x = -Math.PI / 2; fm.position.set(-0.55, 1.035, -0.10); g.add(fm); STAY9.push(fm);
      }
      return g;
    }
    const cArms   = mkCounter(ARMS,   'arms');
    const cStores = mkCounter(STORES, 'stores');
    const cOffice = mkCounter(OFFICE, 'office');

    /* ------------------------------------------------------------ dressing */
    /* THE TRUCKS. v14.5, Chad: "you could have used the 3d truck model that
       you already have" — and three green boxes on wheels stood here while
       his Kamaz (v11.2, the tonner of chapter 3's film and chapter 4's range)
       sat in the asset table. Two of them now, REVERSED IN the way a transport
       line parks them: tail to the company line, nose out to the apron, so
       the cabs are what the player sees stepping out of his block. The model
       is prepped with the cab at −z (e2c4), so nose-out is a half turn, and
       its origin is NOT centred in z (local z −4.674..+2.408), which with the
       half turn puts the truck at world z  z0 − 2.408 … z0 + 4.674.
       Blockers are the MODEL's footprint, not the primitive's (the v14.3
       law: the player could stand inside e2c4's cab). The primitive stands
       until the model lands, so a failed download costs a nicer prop and
       never the chapter (v4.7). */
    const TRUCKS = [{ x: -12.35, z: -5.45 }, { x: -8.95, z: -5.45 }];
    const truckBoxes = [];
    for (const T of TRUCKS) {
      const v = new THREE.Group(); v.position.set(T.x, 0, T.z); v.rotation.y = Math.PI; world.add(v);
      const fb = new THREE.Group(); v.add(fb);
      box(2.6, 1.10, 5.0, 0, 1.05, 1.55, matGreen, fb);           // the cargo bed, toward the line
      box(2.4, 1.60, 1.9, 0, 1.45, -2.9, matGreen, fb);           // the cab, toward the apron
      T.group = v; T.fb = fb;
      truckBoxes.push(new THREE.Box3(new THREE.Vector3(T.x - 1.55, 0, T.z - 2.50),
                                     new THREE.Vector3(T.x + 1.55, 3.40, T.z + 4.76)));
    }
    parseOnce('kamaz').then(gltf => {
      if (!alive) return;
      for (const T of TRUCKS) {
        const g = gltf.scene.clone(true);
        g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; o.frustumCulled = true; } });
        T.group.add(g); T.fb.visible = false;
      }
      redoShadows();
    }).catch(err => { console.warn('kamaz failed to load', err); ctx.loadFail && ctx.loadFail('kamaz', err); });
    // their bays, painted: a yellow box round each one, as a transport line marks them
    for (const T of TRUCKS) {
      const zc = T.z + 1.13, L = 7.9, W = 3.25;
      box(W, 0.012, 0.10, T.x, 0.007, zc - L / 2, matYellow);
      box(W, 0.012, 0.10, T.x, 0.007, zc + L / 2, matYellow);
      box(0.10, 0.012, L, T.x - W / 2, 0.007, zc, matYellow);
      box(0.10, 0.012, L, T.x + W / 2, 0.007, zc, matYellow);
    }
    // bins and a hose reel against the stores block
    solids.push(box(0.62, 0.95, 0.62, -6.0, 0.475, 6.4, matGreen));
    solids.push(box(0.62, 0.95, 0.62, -5.2, 0.475, 6.4, matGreen));
    /* v35.0 (Chad's R316, 29 Dec 2026: "The graphic improvements are still not significant enough") A CAMP IN USE: the armskote's two green blocks are its crates, with ammunition boxes and jerrycans about; stores by the lorries; pipes, a condenser and a hose on the walls; past the fence the island's trees where the ground ran out to a bare line. Real, scanned things (Poly Haven, CC0). Nothing of his is moved or gone */
    if (ctx.props && ctx.props.told.on) { const PR = ctx.props, W2 = solids.slice(-2), Q = Math.PI / 2, N = -7.99;
      PR.dress(world, [['ph_old_military_crate', -6.0, 0, 6.4, 0.06, { w: 0.86, with: W2 }], ['ph_old_military_crate', -6.02, 0.36, 6.4, 3.09, { w: 0.84 }], ['ph_old_military_crate', -5.16, 0, 6.42, Math.PI + 0.04, { w: 0.80 }], ['ph_ammo_box', -5.34, 0.345, 6.40, 0.15, { h: 0.2 }], ['ph_ammo_box', -5.14, 0.345, 6.44, -0.1, { h: 0.2 }], ['ph_ammo_box', -4.95, 0.345, 6.40, 0.05, { h: 0.2 }],
        ['ph_metal_jerrycan_green', -6.62, 0, -7.83, 0.1, { h: 0.46 }], ['ph_metal_jerrycan_green', -6.36, 0, -7.84, 0, { h: 0.46 }], ['ph_metal_jerrycan_green', -6.10, 0, -7.82, -0.12, { h: 0.46 }], ['ph_metal_jerrycan_green', -5.62, 0, -7.84, 1.4, { h: 0.46 }], ['ph_metal_tool_chest', -14.42, 0, -5.2, Q, { h: 0.9 }], ['ph_hand_truck', -14.36, 0, -3.9, 2.2, { h: 1.15 }], ['ph_old_military_crate', 8.62, 0, -7.50, 0.04, { w: 0.86 }], ['ph_old_military_crate', 8.66, 0.36, -7.52, -0.06, { w: 0.86 }], ['ph_plastic_crate_03', 7.62, 0, -7.45, 0.2, {}], ['ph_garden_hose_wall_mounted_01', 3.55, 0.95, N + 0.09, 0, { h: 0.5 }], ['ph_exterior_aircon_unit', 5.95, 4.05, N + 0.49, 0, { w: 0.86 }], ['ph_exterior_aircon_unit', 7.05, 4.05, N + 0.49, 0, { w: 0.86 }]]);
      PR.put(world, [0.1, 7.0, 0.1], [[-14.0 + 3.0, 3.5, N + 0.16], [0.98, 3.5, N + 0.16], [5.35, 3.5, N + 0.16]], 'pipe', { paint: { pvc: 0xd9d3c0 } });
      /* THE SUN ON THE YARD (Chad's R319): late afternoon, low over the company line: its roof, its rails and whoever passed throw long shades over the tarmac */
      if (PR.sun) PR.sun(world, { way: [-20, 11, -14], dark: 0.42, on: [{ at: [-22, 0, -8], u: [44, 0, 0], v: [0, 0, 26], px: 2048, edge: 0.03, soft: 0.06 }] });
      PR.far(world, { seed: 53, at: [0, 0], rows: [{ from: [-66, -44], to: [66, -50], n: 16, h: [10, 15], deep: 10 }, { from: [-68, 48], to: [66, 54], n: 16, h: [10, 15], deep: 10 }, { from: [-72, -40], to: [-70, 44], n: 12, h: [10, 14], deep: 9 }, { from: [64, -40], to: [66, 46], n: 11, h: [10, 14], deep: 9 }] }); }
    // v14.1: on the wall (face at z 7.50), not floating 0.51 m off it
    box(0.5, 0.5, 0.18, 11.2, 1.30, STORE.z - 0.09, matFrame);
    // a flagpole at the +x end of the apron, bare (episode 2's convention since v10.2)
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 8.0, 10), matWhite);
    pole.position.set(12.4, 4.0, -1.0); world.add(pole);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), matWhite);
    ball.position.set(12.4, 8.05, -1.0); world.add(ball);
    solids.push(box(0.9, 0.34, 0.9, 12.4, 0.17, -1.0, matWhite));

    /* ---------------------------------------------------------------- trees
       Round the outside, well clear of the apron and of the sight-line from
       the spawn to the encik. */
    let treeStand = null;
    if (plantTrees) {
      const spots = [];
      /* v14.5: the ring was thickened (26 draws -> 48) and it has buildings
         in it now, so a draw that lands inside one — or on the camp road —
         is thrown away rather than planted through a roof (v9.3: fifteen of
         e2c1's square's trees were inside its far block). */
      const KEEP_OUT = [[-28, 8, 13.5, 27.5], [-36, 4, -29, -17], [8, 32, -24, -11],
                        [19, 35, -13, 13], [-44, -16, -4, 4.5]];
      const clear = (x, z) => !KEEP_OUT.some(([x0, x1, z0, z1]) => x > x0 && x < x1 && z > z0 && z < z1);
      for (let i = 0; i < 48; i++) {
        const r = hash(i, 5);
        const side = i % 2 ? 1 : -1;
        const x = -26 + hash(i, 11) * 52;
        const z = side > 0 ? 13.0 + r * 16 : -15.0 - r * 16;
        if (Math.abs(x) < 15 && side > 0 && z < 15) continue;
        if (!clear(x, z)) continue;
        /* `h` IS THE HEIGHT IN METRES, and it is the key plantTrees reads.
           This said `s` and meant a scale, so every instance composed with
           `undefined * jitter` = NaN and all 51 trees in the chapter were
           garbage geometry — black shards, one clump of which stood in the
           film. The trees are normalised to height 1.0 at prep (v6.15), so
           the author's 0.85-1.35 spread is kept by scaling a real height. */
        spots.push({ x, z, h: 7.2 * (0.85 + hash(i, 17) * 0.5) });
      }
      /* and the two ends, which were bare: a clump either side of the hall
         and either side of the gate, so neither building stands on a lawn */
      for (const [x, z, h] of [[18.5, -9.5, 8.2], [21.5, -12.5, 7.0], [18.0, 9.5, 7.6], [22.0, 13.0, 8.8],
                               [-15.8, -10.5, 7.8], [-17.5, -14.0, 6.9], [-16.0, 9.0, 8.4], [-18.0, 12.5, 7.2],
                               [36.0, -6.0, 9.4], [37.0, 7.0, 8.6]]) spots.push({ x, z, h });
      treeStand = plantTrees(world, spots, { tint: 0xd8c9a4, shadow: !LOW, lowKeep: 0.36, roughness: 0.92 });   // v14.5: 0.45 -> 0.36, the ring is thicker
    }

    /* ------------------------------------------------------- the camp around it
       v14.5, Chad: "looks too plain ... just feels too sparse and empty".
       Photographed from play before any of this: the apron ran to a bare
       horizon at both ends, the company line and the stores block were the
       only buildings in the camp, and nothing moved but the encik. A camp is
       a town. What follows is the rest of it — all primitives and drawn
       textures (CSP-safe, no download), none of it inside the chapter's
       bounds (x ±13.2, z -7.2…6.2) except the painted lines, the signs and
       the lamp posts, which are blockers where they stand. */
    const signTex = [];
    function sign(text, w, h, bg, fg, x, y, z, ry = 0) {
      const t = makeSign(THREE, cnv, text, w / h, bg, fg); signTex.push(t);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
        new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }));
      m.position.set(x, y, z); m.rotation.y = ry; world.add(m); STAY9.push(m);
      return m;
    }
    // what each hatch IS, over it — the three counters the objective names
    sign('ARMSKOTE', 2.0, 0.46, '#1f3b2a', '#f1ecd8', ARMS.x, 3.30, STORE.z - 0.01, Math.PI);
    sign('Q-STORE', 2.0, 0.46, '#1f3b2a', '#f1ecd8', STORES.x, 3.30, STORE.z - 0.01, Math.PI);
    sign('COY OFFICE', 1.9, 0.40, '#1f3b2a', '#f1ecd8', OFFICE.x - 0.2, 2.62, STORE.z - 0.02, Math.PI);
    // the company's own name across the line, and the slogan every camp carries
    // (on the stair tower, whose face is clear of the balcony rails: tower front z -7.80)
    sign('BRAVO COY', 2.5, 0.62, '#e9e4d2', '#2c4a33', LINE.x1 - 1.5, 5.6, LINE.z + 0.215);
    {
      const gs = sign('SAFETY IS EVERYONE\'S RESPONSIBILITY', 3.4, 0.62, '#1d4f8f', '#ffffff', 11.2, 2.05, -7.05);
      for (const dx of [-1.5, 1.5]) solids.push(box(0.08, 2.4, 0.08, 11.2 + dx, 1.2, -7.12, matFrame));
      box(3.5, 0.72, 0.04, 11.2, 2.05, -7.10, matFrame);
      gs.position.z = -7.07;
    }
    // a red fire-hose cabinet and an extinguisher on the line's face
    const matRed = new THREE.MeshStandardMaterial({ color: 0xb3261e, roughness: 0.55 });
    // (in the one clear stretch of the face, between the last window, x 2.45,
    // and the stair tower, x 5.0)
    const F9 = box(0.7, 0.9, 0.22, 3.0, 1.25, LINE.z + 0.11, matRed), E9 = box(0.18, 0.5, 0.18, 3.75, 0.30, LINE.z + 0.18, matRed);
    if (ctx.props) { ctx.props.swap(F9, 'hosebox', { paint: { case: matRed } }); ctx.props.swap(E9, 'extinguisher', { paint: { case: matRed } }); }      // (v35.0, seam 128: they were two red blocks)

    /* THE DRYING: shirts and towels on the upper balcony rail, which is what a
       company line looks like at four in the afternoon on any day of the
       week. Olive, white and the PT blue, dealt from the chapter's hash. */
    {
      const cols = [0x55603f, 0xe8e6de, 0x2f5f9e, 0x4b5638, 0xd9d4c4];
      const mats = cols.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, side: THREE.DoubleSide }));
      for (let i = 0; i < 16; i++) {
        const x = LINE.x0 + 1.0 + hash(i, 41) * (LINE.x1 - LINE.x0 - 5.5);
        const w = 0.42 + hash(i, 43) * 0.3, h = 0.5 + hash(i, 47) * 0.35;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mats[Math.floor(hash(i, 53) * mats.length)]);
        m.position.set(x, 3.33 - h / 2, LINE.z + 0.16); m.rotation.x = 0.04; world.add(m);
        if (ctx.props) ctx.props.swap(m, 'cloth', { kind: i % 3 === 1 ? 'shirt' : 'towel', seed: i + 3, paint: { cloth: m.material } });      // (v35.0, seam 128: they were flat cards: washing goes over a rail and falls in folds)
      }
    }

    // lamp posts down the line's side of the apron, unlit in the afternoon
    const matLamp = new THREE.MeshStandardMaterial({ color: 0x9aa0a2, roughness: 0.6, metalness: 0.35 });
    for (const x of [-4.8, 4.45]) {
      solids.push(box(0.16, 6.2, 0.16, x, 3.1, -7.35, matLamp));
      box(0.10, 0.10, 1.5, x, 6.1, -6.7, matLamp);
      box(0.34, 0.14, 0.62, x, 6.0, -6.0, matLamp);
    }

    /* THE SKYLINE, three blocks and a hall. Each face is ONE textured box
       (makeFacade: storeys and bays drawn, repeated), not hundreds of window
       boxes — a building nobody walks to costs twelve triangles. */
    const facadeTex = makeFacade(THREE, cnv); signTex.push(facadeTex);
    const facadeMats = [];
    function block(x0, x1, z0, z1, h, storeys, faceZ, roof = 0xcfc9b6) {
      const tex = facadeTex.clone(); tex.needsUpdate = true;
      const bays = Math.max(1, Math.round(Math.abs(x1 - x0) / 3.4));
      tex.repeat.set(bays, storeys); signTex.push(tex);
      const face = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92 });
      const plain = new THREE.MeshStandardMaterial({ color: 0xd9d2bd, roughness: 0.95 });
      const top = new THREE.MeshStandardMaterial({ color: roof, roughness: 0.95 });
      facadeMats.push(face, plain, top);
      // BoxGeometry material order: +x, -x, +y, -y, +z, -z
      const mats = [plain, plain, top, plain, faceZ > 0 ? face : plain, faceZ < 0 ? face : plain];
      const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, h, z1 - z0), mats);
      m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2); m.castShadow = false; m.receiveShadow = true;
      world.add(m);
      /* (v35.0, seam 128) the windows drawn on that face stand on it: each in the very place and size it is drawn, its surround, its hood, its glass blades, a room behind it */
      if (ctx.props) { const bw = Math.abs(x1 - x0) / bays, bh = h / storeys, zf = faceZ > 0 ? z1 : z0, at = []; for (let s = 0; s < storeys; s++) for (let b = 0; b < bays; b++) at.push([Math.min(x0, x1) + bw * (b + 0.5), bh * (s + 0.5234), zf + Math.sign(faceZ) * 0.09]); ctx.props.put(world, [bw * 0.64, bh * 0.46, 0.22], at, 'window', { face: faceZ > 0 ? '+z' : '-z', kind: 'louvre', panes: 3, blades: 7, hood: 0.32, paint: { wall: plain, frame: 0x7b8387 }, room: { lit: 0.07, curtain: 0.12, walls: [0xcfd3c4, 0xc9c4b2], wide: 1.6 } }); for (const px of [Math.min(x0, x1) + 0.12, Math.max(x0, x1) - 0.12]) ctx.props.put(world, [0.12, h, 0.12], [[px, h / 2, zf + Math.sign(faceZ) * 0.06]], 'pipe', { r: 0.06, face: faceZ > 0 ? '+z' : '-z', paint: { pvc: 0xb9b4a2 } }); }
      return m;
    }
    block(-26, 6, 15.5, 25.5, 13.6, 4, -1);               // the barracks behind the stores block
    block(-34, 2, -27, -19, 16.8, 5, 1);                  // and the tall one behind the company line
    block(10, 30, -22, -13, 10.4, 3, 1);                  // past the line's +x end
    // a water tank on the barracks' roof
    box(3.2, 2.2, 2.4, -8.0, 14.7, 20.0, matWhite);
    box(3.4, 0.14, 2.6, -8.0, 15.85, 20.0, matBand);

    /* THE HALL at the +x end — the first thing the player sees: the spawn
       faces straight down the apron at it, and before v14.5 that was grass
       and sky. A multi-purpose hall with a gabled roof and its doors open. */
    {
      const HX = 27.0, HZ = 0.0, HW = 12.0, HL = 22.0, HH = 7.0;
      const hall = new THREE.MeshStandardMaterial({ color: 0xe2dccb, roughness: 0.92 });
      const roof = new THREE.MeshStandardMaterial({ color: 0x6f3a2c, roughness: 0.85 });
      box(HW, HH, HL, HX, HH / 2, HZ, hall);
      for (const s2 of [-1, 1]) {
        const r = box(HW / 2 + 0.9, 0.22, HL + 1.4, HX + s2 * HW / 4.3, HH + 1.35, HZ, roof);
        r.rotation.z = -s2 * 0.46;
      }
      // the ridge runs along z, so the gables are the two z ends
      const tri = new THREE.Shape();
      tri.moveTo(-HW / 2, 0); tri.lineTo(HW / 2, 0); tri.lineTo(0, 2.95); tri.closePath();
      const gm = new THREE.MeshStandardMaterial({ color: 0xe2dccb, roughness: 0.92, side: THREE.DoubleSide });
      for (const zz of [HZ - HL / 2, HZ + HL / 2]) {
        const g = new THREE.Mesh(new THREE.ShapeGeometry(tri), gm);
        g.position.set(HX, HH, zz); world.add(g);
      }
      // the long wall facing the apron, and its big doors
      const H9 = []; for (const dz of [-6.5, 0, 6.5]) H9.push(box(0.06, 3.6, 3.2, HX - HW / 2 - 0.02, 1.8, dz, matDark));
      if (ctx.props) ctx.props.swap(H9, 'door', { kind: 'open', face: '-x', thick: 0.16, paint: { frame: 0x6f4a35 }, room: { wide: 6, deep: 11, sill: 0, over: 2.6, lit: 0, day: 1.9, curtain: 0, shine: 0, glass: 0xffffff, walls: [0xe6dcc2, 0xe6dcc2] } });      // (v35.0, seam 128: its doors stand open on a hall)
      box(0.08, 0.9, 7.0, HX - HW / 2 - 0.03, 5.2, 0, matBand);
      /* (v35.0, seam 128) what the wall of such a hall has and this one was too plain without: its frame standing out of the infill, a plinth, glass louvres high up over the two outer doors, the eaves' gutter and its pipes */
      if (ctx.props) { const xf = HX - HW / 2, P = ctx.props; P.put(world, [0.2, HH, 0.36], [-10.82, -8.7, -4.3, 4.3, 8.7, 10.82].map(z => [xf - 0.09, HH / 2, z]), 'post', { face: '-x', foot: 0.5, paint: { wall: hall } }); P.put(world, [0.2, 0.95, 3.2], [[xf - 0.08, 5.2, -6.5], [xf - 0.08, 5.2, 6.5]], 'window', { face: '-x', kind: 'louvre', panes: 4, blades: 7, hood: 0.22, paint: { wall: hall, frame: 0x7b8387 }, room: { lit: 0, day: 0.8, curtain: 0, sill: 4.2, over: 1.4, deep: 9, wide: 6 } });
        P.put(world, [0.18, 0.2, HL + 1.3], [[xf - 0.62, HH + 0.62, 0]], 'post', { face: '-x', paint: { wall: 0x8f938c } }); P.put(world, [0.12, HH + 0.5, 0.12], [[xf - 0.14, HH / 2 + 0.25, -4.62], [xf - 0.14, HH / 2 + 0.25, 4.62]], 'pipe', { face: '-x', r: 0.06, paint: { pvc: 0xb9b4a2 } }); }
      sign('MULTI-PURPOSE HALL', 6.4, 0.8, '#e2dccb', '#2c4a33', HX - HW / 2 - 0.05, 5.2, 0, -Math.PI / 2);
      // a covered linkway from the apron's end to the hall
      box(0.18, 2.8, 0.18, 17.0, 1.4, 2.6, matWhite); box(0.18, 2.8, 0.18, 17.0, 1.4, 5.0, matWhite);
      box(0.18, 2.8, 0.18, 20.9, 1.4, 2.6, matWhite); box(0.18, 2.8, 0.18, 20.9, 1.4, 5.0, matWhite);
      box(4.4, 0.16, 3.0, 18.95, 2.86, 3.8, matBand);
      box(4.2, 0.03, 2.6, 18.95, 0.015, 3.8, matWhite);
    }

    /* THE GATE behind the spawn: a guardhouse and a boom across the camp
       road, and the perimeter fence running off it both ways with a coil of
       concertina along the top. The road the tonners came in on. */
    {
      const GX = -20.0;
      const road = new THREE.Mesh(new THREE.PlaneGeometry(22, 6.5), matTarmac);
      road.rotation.x = -Math.PI / 2; road.position.set(GX - 3, 0.004, 0.2); road.receiveShadow = true; world.add(road);
      box(3.2, 2.9, 3.0, GX - 2.2, 1.45, -5.2, matBlock);
      box(3.8, 0.2, 3.6, GX - 2.2, 3.0, -5.2, matBand);
      const G9 = box(1.6, 0.9, 0.05, GX - 0.58, 1.75, -5.2, matDark);                 // its window
      if (ctx.props) ctx.props.swap(G9, 'window', { kind: 'slide', panes: 2, thick: 0.14, room: { lit: 0, curtain: 0 } });
      box(0.4, 1.1, 0.4, GX - 0.4, 0.55, -3.1, matWhite);                    // the boom's post
      const boom = box(6.0, 0.12, 0.12, GX - 0.4, 1.0, 0.0, matWhite);
      boom.rotation.y = Math.PI / 2;
      for (let k = 0; k < 6; k++) box(0.13, 0.13, 0.52, GX - 0.4, 1.0, -2.35 + k * 1.0, matRed);
      const fenceTex = makeChainLink(THREE, cnv); signTex.push(fenceTex);
      const fm = new THREE.MeshStandardMaterial({ map: fenceTex, alphaTest: 0.5, side: THREE.DoubleSide,
                                                  roughness: 0.6, metalness: 0.4 });
      facadeMats.push(fm);
      for (const [z0, z1] of [[-30, -3.4], [3.4, 30]]) {
        const L = z1 - z0;
        const ft = fenceTex.clone(); ft.needsUpdate = true; ft.repeat.set(L / 2.4, 1); signTex.push(ft);
        const f = new THREE.Mesh(new THREE.PlaneGeometry(L, 2.4), fm.clone());
        f.material.map = ft;
        f.position.set(GX + 1.0, 1.2, (z0 + z1) / 2); f.rotation.y = Math.PI / 2; world.add(f); STAY9.push(f);
        for (let z = z0; z <= z1 + 0.01; z += 3.0) STAY9.push(box(0.07, 2.7, 0.07, GX + 1.0, 1.35, z, matFrame));
        // the concertina: one helix along the top, a tube, never a torus per coil
        const pts = [];
        for (let i = 0; i <= L * 4; i++) {
          const t = i / 4, a = t * Math.PI * 2 / 0.55;
          pts.push(new THREE.Vector3(GX + 1.0 + Math.cos(a) * 0.28, 2.72 + Math.sin(a) * 0.28, z0 + t));
        }
        const coil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 3, 0.012, 3, false), matSteel);
        world.add(coil); STAY9.push(coil);
      }
    }

    /* THE FLAG. The pole at the apron's +x end stood bare — and episode 2's
       convention since v10.2 is not bare poles, it is that ONLY the
       Singapore flag flies. Drawn exactly as e2c1 draws it (2:3, #EE2536 over
       white, the crescent and five stars in the hoist half), and it waves by
       moving its own vertices. */
    const flags = [];
    {
      const fw = 1.8, fh = fw * 2 / 3;
      const t = makeSgFlag(THREE, cnv); signTex.push(t);
      const geo = new THREE.PlaneGeometry(fw, fh, 12, 4); geo.translate(fw / 2, 0, 0);
      const fm2 = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, side: THREE.DoubleSide })); fm2.material.userData.placeOff = true;      /* (lit as he had it, red and white against the sky: in the depot's own light its white was grey. 31 Dec 2026, R386) */
      fm2.position.set(12.4, 8.0 - 0.2 - fh / 2, -1.0 + 0.07);
      fm2.rotation.y = -Math.PI / 2;           // its fly runs off along +z, across the apron's end
      world.add(fm2);
      flags.push({ mesh: fm2, w: fw, base: geo.attributes.position.array.slice() });
    }

    /* THE CAMP AS AN OLDER CAMP OF OURS REALLY IS (1 Jan 2027, Chad's R363, R391, R392: "it must be a total upgrade, even in buildings, floor, wall, environments, objects, props"; "Many chapters still look bad"): modelled from photographs of Guillemard Camp, the two-storey lines of Woodlands Camp and the Kranji stores
       (masters/up/e2c5/depot/depot.py): the company line with its rooms set back behind open corridors, rails, washing and boots; the stores under their verandah, the rifles racked behind the armskote's bars, the shelves of the Q-store; the hall with its doors folded back on its floor and its stage; the blocks behind, the guardhouse; the apron with its drains,
       bays and patches; its light followed once, at his hour. Each wall, hatch, post and door stands where it stood; what was drawn before stays behind it, undrawn, and nothing that moves, speaks or is read has changed */
    if (ctx.props && ctx.props.place) { const stays = new Set([...STAY9, ...flags.map(f => f.mesh)]), mine = /^(place|dress|fill):|^props:(fartree|hosebox|extinguisher)\b/;
      ctx.props.place(world, 'ph_dep', { light: ['ph_depa', 'ph_depb'], shade: 'ph_deps', env: 'ph_depenv', sun: [-20, 11, -14], warm: [1, 0.85, 0.62], gain: 1.16, power: 0.95, top: 1.7, back: 0.6, paints: { soff: [0.32, 0.42, 0.26], roof: [0.72, 0.42, 0.20], grass: [0.40, 0.32, 0.34], cgreen: [0.22, 0.17, 0.15], dado: [0.50, 0.44, 0.38], wall: [0.92, 0.90, 0.82], white: [0.88, 0.86, 0.80], inner: 0.4, floor: [0.29, 0.28, 0.25], wood: [0.95, 0.80, 0.55] },      /* (by his own pictures of 26 December, paint by paint, twenty moments: the real roughness had let the whole sky lie on the block: 2 Jan 2027, R360) */
        with: () => { const L = world.children.filter(o => o.isMesh && !stays.has(o) && !mine.test(o.name)); for (const g of [cArms, cStores, cOffice]) g.traverse(o => { if (o.isMesh && !stays.has(o)) L.push(o); }); return L; },
        then: (g, U) => { U.amb.value.set(1.30, 1.22, 1.06); } }); }      // (the shade of the yard warmer and a little lighter, as he had it: worked out under a blue sky it read blue)

    /* BIRDS. Four mynahs' worth of dark specks turning over the camp — the
       cheapest thing in the chapter and the one that says the air is alive. */
    const birds = [];
    {
      const bm = new THREE.MeshBasicMaterial({ color: 0x2a2a2a, side: THREE.DoubleSide });
      /* (v35.0) a wing lies flat, broad at the shoulder, swept back to a point, and beats UP AND DOWN: the plain strip was turned flat on the mesh and beaten about its
         own face, so the two swung fore and aft like scissors and stood on the lens as bent black sticks. A slim body and a tail between them. */
      const flat = (pts) => { const v = []; for (let i = 1; i < pts.length - 1; i++) for (const q of [pts[0], pts[i], pts[i + 1]]) v.push(q[0], q[2] || 0, q[1]); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); return g; };
      const wing = flat([[0.02, 0.07], [0.02, -0.07], [0.17, -0.06], [0.30, -0.10], [0.40, -0.17], [0.31, -0.01], [0.17, 0.075]]);
      const trunk = flat([[0, 0.21], [-0.022, 0.15], [-0.035, 0.05], [-0.030, -0.06], [-0.045, -0.24], [0.045, -0.24], [0.030, -0.06], [0.035, 0.05], [0.022, 0.15]]);
      for (let i = 0; i < 5; i++) {
        const g = new THREE.Group();
        const l = new THREE.Mesh(wing, bm), r = new THREE.Mesh(wing, bm);
        r.scale.x = -1;
        g.add(l, r, new THREE.Mesh(trunk, bm)); world.add(g);
        birds.push({ g, l, r, cx: -6 + hash(i, 61) * 18, cz: -4 + hash(i, 67) * 10,
                     rad: 9 + hash(i, 71) * 9, y: 16 + hash(i, 73) * 10,
                     sp: (0.16 + hash(i, 79) * 0.1) * (i % 2 ? 1 : -1), ph: hash(i, 83) * 6.3 });
      }
    }
    function updateWorldLife(t) {
      for (const f of flags) {
        const a = f.mesh.geometry.attributes.position, arr = a.array, b = f.base;
        for (let i = 0; i < arr.length; i += 3) {
          const x = b[i], grip = x / f.w;
          arr[i + 2] = b[i + 2] + Math.sin(x * 3.4 - t * 2.4) * 0.13 * grip * grip;
          arr[i + 1] = b[i + 1] - 0.05 * grip * grip;
        }
        a.needsUpdate = true;
      }
      for (const B of birds) {
        const a = B.ph + t * B.sp;
        B.g.position.set(B.cx + Math.cos(a) * B.rad, B.y + Math.sin(t * 0.7 + B.ph) * 0.8, B.cz + Math.sin(a) * B.rad);
        B.g.rotation.y = -a + (B.sp > 0 ? 0 : Math.PI);
        const flap = Math.sin(t * 9 + B.ph) * 0.55;
        B.l.rotation.z = flap; B.r.rotation.z = -flap;
      }
    }

