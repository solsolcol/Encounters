  /* ====================================================================== */
  /* THE WORLD                                                              */
  /* ====================================================================== */

  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, LOW,
            assetBytes, rescueTextures, redoShadows,
            cnv, makeSoftDot, makeGround, makeConcrete, makeLacquer,
            makeHellNote, getState, startDecision, HEAD_RE, plantTrees,
            kit, worldSfx, warmSounds, cullBySphere, unifySkeletons } = ctx;   // v14.7: the amulet — the bag, her line, and its decode; v15.2: one exact skeleton per model

    /* SHRINE is her anchor — the middle of the seating. The ALTAR is a
       different thing entirely, nine metres away at the front, and keeping
       them apart is the whole point (see the note in DATA). */
    const SHRINE = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const ALTAR = { x: 0, z: -7.4 };
    const MEDIUM = { x: 0, z: -5.6 };
    const BRAZ = { x: 5.2, z: -4.6 };
    const PAPER = { x: 5.0, z: -1.0 };

    /* v4.7: the bought models' orientation corrections, tuned by eye from
       screenshots — a bought file's forward axis is a fact about its
       exporter, not about this tent. */
    const SEAT_YAW = Math.PI;         // backrest at -z in the file, so identity faces +z: flip it
    const GG_YAW = 0;                 // Guan Gong faces the crowd
    const ENCIK_Z = -0.05;            // hips just behind the pan centre, in his facing frame
    /* v5.07: the tang-ki's height is measured to his HEAD JOINT, because
       that is the topmost bone his rig has (no HeadTop_End), and 1.68
       there put the top of his skull at ~1.81 and the hairpin at 2.09 —
       a 2.1 m man, "more than 1.5x a normal person" (Chad). 1.50 puts the
       skull at ~1.63 and the pin at ~1.88: a slightly short old man whose
       topknot clears the player's 1.62 m eye line. Measured, in ch5. */
    const PRAY_H = 1.50;              // the tang-ki STANDS: floor to head joint
    const BOY_YAW = 0;                // which way the boy scan faces at identity
    /* v5.16 · the standing man. His toes measure +z of his feet, so he
       faces +z at identity like the boy, and the stander wrapper's own
       Math.PI is what turns him to the altar. STAND_H is the primitive
       standers' floor-to-crown: head centre (0.86 + 0.775) * h plus the
       hair cap's 0.11, at the h = 1.00 the right-edge stander is built
       with — so the model lands at the height of the men beside him. */
    const STAND_YAW = 0;
    const STAND_H = 1.74;
    const SHRINE_YAW = -0.12;         // the second figure angles toward the principal

    const owned = [];         // parented to the SCENE, so dispose() needs a list
    let alive = true;         // a GLB landing after dispose() must not build

    /* --------------------------------------------------------- the tent */
    const T = { x: 6.0, z: 9.0, eave: 2.9, ridge: 4.3, pole: 0.055 };

    // the seating, laid out once and read by everything that needs it
    /* FOUR rows since v4.5 (Chad: down from six, with more space between
       them "so it is easier to walk through"). The pitch is 2.0 m against
       chair blockers 1.2 m deep, which leaves an 0.8 m walkway between any
       two rows — the engine collides a POINT, so that is a generous lane.
       Everything below (chairs, blockers, crowd fill, the odd chair's
       index) derives from this array and moves with it. */
    const ROW_Z = [-4.4, -2.4, -0.4, 1.6];
    const COL_X = [-3.6, -2.7, -1.8, -0.9, 0.9, 1.8, 2.7, 3.6];
    const ODD = { row: 3, col: 2 };     // row four — now also the back row
    const BACK = { row: 3, col: 5 };    // the far side of that same back row
    /* v5.05: two seats belong to somebody else. Chad's note was that the
       crowd reads as too many copies of one man, and it did — every sitter
       was Encik Lim tinted and half of them mirrored. These two are their
       own characters with their own clips: one clapping along with the
       ceremony, one sitting through it unimpressed. Chosen for where they
       are seen from: both are aisle-side in the two middle rows, on
       opposite sides, and both survive the LOW thinning. */
    /* v5.21 — THE SEATED AUDIENCE IS THREE PEOPLE, SHUFFLED. Chad: "randomize
       and redistribute the encik, and the other 2 sitting figures ... so
       that the whole seated audience is a mix of these 3 models and don't
       look so repetitive as now the encik forms the large majority."
       Every taken seat is dealt one of the three KINDS below, a third each,
       shuffled with a FIXED seed so the tent is the same on every load.
       Each kind arrives through the same shared-skeleton loader the encik
       has used since v4.8, and hides only ITS OWN seats' placeholders when
       it lands — so a kind that never downloads costs its faces, never its
       chairs. */
    /* v5.29 — SIX kinds, not three. Chad's three new Meshy sitters join the
       three that were there: "Mix it up and redistribute randomly ... so
       that there is maximum diversity in the audience ... You must make
       sure every model is represented at least once ... Mathematically."
       Both halves of that are guaranteed below rather than hoped for. */
    const KINDS = ['encik', 'sitclap', 'sitangry', 'sitman', 'sitwoman', 'sitshout'];
    /* v5.22: no SPECIALS any more. gracy_lee — the one seated character
       with a skeleton of her own, on a retargeted take — is deleted at
       Chad's ask ("unfixable"), and her seat goes back into the shuffle. */

    /* ------------------------------------------------------------ textures */
    const gTex = makeGround();
    const cTex = makeConcrete();
    const lacquerTex = makeLacquer();
    const noteTex = makeHellNote();
    const dotTex = makeSoftDot('rgba(255,236,206,0.9)', 'rgba(255,236,206,0)');
    const canvasTex = makeStripe(cnv);
    const floralTex = makeFloral(cnv);
    const goldTex = makeGoldPaper(cnv);

    /* CONCRETE, not chapter 1's ground texture. That map is 38-72 out of
       255 — it was built for a void deck at midnight, and no amount of
       tinting makes a 0.2 albedo look like a car park at ten in the morning.
       Concrete's base is 112-158 and this is a multi-storey deck anyway.
       Cloned so the repeat can be its own, and disposed in dispose() for the
       same reason. */
    const parkMap = cTex.map.clone(); parkMap.needsUpdate = true;
    parkMap.repeat.set(30, 30);
    const parkRough = cTex.rough.clone(); parkRough.needsUpdate = true;
    parkRough.repeat.set(30, 30);
    const matTarmac = new THREE.MeshStandardMaterial({
      map: parkMap, roughnessMap: parkRough, roughness: 0.95, metalness: 0.01,
      color: 0x9c9a94 });
    const matKerb = new THREE.MeshStandardMaterial({
      map: cTex.map, roughnessMap: cTex.rough, roughness: 0.95, metalness: 0 });
    /* Slightly emissive, and that is the whole trick of a tent in daylight:
       canvas is thin, so its underside is not a shadowed surface — it GLOWS,
       with the sun coming through from the other side. Lit as a plain
       shadowed material the tent reads as a dark box under a bright sky,
       which is exactly what it is not. */
    const matCanvas = new THREE.MeshStandardMaterial({
      map: canvasTex, roughness: 0.95, metalness: 0, side: THREE.DoubleSide,
      emissive: 0xffffff, emissiveMap: canvasTex, emissiveIntensity: 0.22 });
    const matPole = new THREE.MeshStandardMaterial({
      color: 0x9aa1a8, roughness: 0.45, metalness: 0.75 });
    const matPlastic = new THREE.MeshStandardMaterial({
      color: 0xa3211d, roughness: 0.42, metalness: 0.03 });
    const matChairLeg = new THREE.MeshStandardMaterial({
      color: 0x8c9298, roughness: 0.5, metalness: 0.6 });
    const matCloth = new THREE.MeshStandardMaterial({
      color: 0x8c1410, roughness: 0.86, metalness: 0.02 });
    const matGold = new THREE.MeshStandardMaterial({
      color: 0xc79a3d, roughness: 0.32, metalness: 0.9 });
    const matWood = new THREE.MeshStandardMaterial({
      color: 0x3d2a19, roughness: 0.78, metalness: 0.04 });
    const matLacquer = new THREE.MeshStandardMaterial({
      map: lacquerTex, roughness: 0.42, metalness: 0.18 });
    const matMetal = new THREE.MeshStandardMaterial({
      color: 0x3b3f45, roughness: 0.55, metalness: 0.8 });
    const matPaper = new THREE.MeshStandardMaterial({
      map: goldTex, roughness: 0.9, metalness: 0.05 });
    const matFloral = new THREE.MeshStandardMaterial({
      map: floralTex, roughness: 0.86, metalness: 0.02 });
    const matSkin = new THREE.MeshStandardMaterial({
      color: 0x8a6247, roughness: 0.78, metalness: 0 });
    const matHair = new THREE.MeshStandardMaterial({
      color: 0x241c17, roughness: 0.72, metalness: 0.05 });
    const matDark = new THREE.MeshStandardMaterial({
      color: 0x232830, roughness: 0.85, metalness: 0.03 });
    const matSash = new THREE.MeshStandardMaterial({
      color: 0xd0a11c, roughness: 0.6, metalness: 0.12 });
    // the tube's own glass, which is a light source and takes none
    const matTube = new THREE.MeshBasicMaterial({ color: 0xdfe9ff, fog: false });

    const world = new THREE.Group();
    scene.add(world);

    /* ------------------------------------------------------- the car park */
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), matTarmac);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    world.add(ground);

    /* Parking lot lines. Four white strokes either side of the tent is the
       cheapest possible way to say "this is a car park and the tent is
       standing where the cars usually are". */
    /* The DIVIDERS between bays, so they run across the bay and repeat along
       it. The first pass had them 4.6 m long and 2.6 m apart down the same
       axis, which overlaps into one continuous stripe — a smear on the
       tarmac rather than a car park. */
    const matLine = new THREE.MeshBasicMaterial({ color: 0xb9b6a8, fog: true });
    const lineGeo = new THREE.PlaneGeometry(4.8, 0.10);
    for (const sx of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const l = new THREE.Mesh(lineGeo, matLine);
        l.rotation.x = -Math.PI / 2;
        l.position.set(sx * (T.x + 3.2), 0.012, -6.0 + i * 2.4);
        world.add(l);
      }
    }
    // and a kerb along the far side, because a car park has an edge
    // (1 Jan 2027, Chad's R402: "Why is there this row of kerb here? It is unnecessary": once its bays ran on past it, it lay across the middle of the car park and out over the grass. Laid only where the estate round it is not)
    if (!(ctx.props && ctx.props.told.on && ctx.makeGrass)) { const kerb = new THREE.Mesh(new THREE.BoxGeometry(46, 0.13, 0.30), matKerb);
    kerb.position.set(0, 0.065, 16.5);
    kerb.receiveShadow = true;
    world.add(kerb); }
    /* v35.0 (Chad's R316, 29 Dec 2026: "The graphic improvements are still not significant enough") AN ESTATE, NOT A PLAIN. The tarmac ran a hundred metres every way to a line of sky, its thirty-four trees standing in it. The car park has its edge now: a kerb, grass that the trees stand in, street lamps along it, and past the trees the blocks of the estate, near and far in the morning's haze. Beyond where he can walk, clear of the way out to her mark (x 2.3, z 23.5) and of every shot's subject */
    if (ctx.props && ctx.props.told.on && ctx.makeGrass) { const PR = ctx.props, H = Math.PI / 2, gT = ctx.makeGrass(), LX = 11.8, LZ = 36.4, face = (x, z) => Math.atan2(-x, 10 - z);
      const matVerge = new THREE.MeshStandardMaterial({ map: gT.map, roughnessMap: gT.rough, color: new THREE.Color(1.55, 1.62, 1.05), roughness: 1 }), rep = gT.map.repeat.x || 40;
      const lawn = (x0, x1, z0, z1) => { const w = x1 - x0, d = z1 - z0, g = new THREE.PlaneGeometry(w, d), U = g.attributes.uv, P = g.attributes.position; for (let i = 0; i < U.count; i++) U.setXY(i, (P.getX(i) + (x0 + x1) / 2) / 220, (P.getY(i) - (z0 + z1) / 2) / 220); const m = new THREE.Mesh(g, matVerge); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.09, (z0 + z1) / 2); m.receiveShadow = true; world.add(m); };
      lawn(-110, -LX, -12, 110); lawn(LX, 110, -12, 110); lawn(-LX, LX, LZ, 110);
      const edge = (w, d, x, z) => { const k = new THREE.Mesh(new THREE.BoxGeometry(w, 0.15, d), matKerb); k.position.set(x, 0.055, z); k.receiveShadow = true; world.add(k); }; edge(0.16, LZ + 12, -LX, (LZ - 12) / 2); edge(0.16, LZ + 12, LX, (LZ - 12) / 2); edge(LX * 2 + 0.16, 0.16, 0, LZ);
      /* THE SUN ON THE CAR PARK (Chad's R319, of episode 2's square: "too bare and flat"; it was as true of this one): every chair, pole, lantern and guy rope throws its shade on the tarmac, the tent its own, its cloth letting a little of the light through */
      if (PR.sun) PR.sun(world, { way: [16, 26, 12], dark: 0.38, thin: (o, m) => (m === matCanvas ? 0.30 : o.isInstancedMesh ? 0.62 : 1), trees: [[15.0, 19.0, 7.4, 4.6], [-9.0, 24.5, 7.8, 5.0]], on: [{ at: [-22, 0, -7], u: [44, 0, 0], v: [0, 0, 35], px: 2048, edge: 0.03, soft: 0.18 }] });
      PR.far(world, { seed: 61, gain: 1.0, at: [0, 6], blocks: [[-98, 8, face(-98, 8), { w: 84, h: 31 }], [-84, 92, face(-84, 92), { w: 84, h: 34, rear: true }], [100, 26, face(100, 26), { w: 84, h: 31, rear: true }], [70, 104, face(70, 104), { w: 84, h: 31 }], [-70, -84, 0.7, { w: 84, h: 34, rear: true }], [76, -92, -0.6, { w: 84, h: 36 }]],
        rows: [{ from: [-52, -14], to: [-46, 42], n: 9, h: [9, 13], deep: 8 }, { from: [48, -14], to: [46, 46], n: 9, h: [9, 13], deep: 8 }, { from: [-44, 56], to: [44, 60], n: 13, h: [9, 14], deep: 9 }] });
      PR.put(world, [0.24, 7.2, 0.24], [[-12.45, 3.69, 4.2, 0], [-12.45, 3.69, 26, 0], [12.45, 3.69, 12.4, Math.PI], [12.45, 3.69, 32.5, Math.PI]], 'lamppost', { arm: 1.5 });
      /* A CAR PARK AS THE ESTATE'S OWN ARE (Chad's R363, 30 Dec 2026: "it must be a total upgrade, even in ... floor, wall, environments"): lots down both sides in worn white paint with their numbers, the way through them told by arrows, cars standing in some of them. All past the tent and to the sides: the middle, where she stands, is as empty as it was */
      { const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); f(g, w, h); let s = 97; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < w * h / 210; i++) { g.globalAlpha = 0.25 + 0.6 * r(); g.beginPath(); g.ellipse(r() * w, r() * h, 0.6 + 3.2 * r() * r(), 0.5 + 1.6 * r(), r() * 3, 0, 7); g.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
        const paint = (t, n) => { const m = new THREE.MeshStandardMaterial({ map: t, color: 0xb9b7ac, roughness: 0.82, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); m.name = n; return m; }, flat = (w, d, m, x, z, r = 0) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); q.rotation.set(-H, 0, r); q.position.set(x, 0.008, z); q.receiveShadow = true; q.name = 'lot paint'; world.add(q); return q; };
        const mL = paint(cv(512, 16, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 1, w, h - 2); }), 'lotLine'), mA = paint(cv(96, 256, (g, w, h) => { g.fillStyle = '#fff'; g.beginPath(); for (const [x, y] of [[48, 6], [84, 92], [59, 92], [59, 250], [37, 250], [37, 92], [12, 92]]) g.lineTo(x, y); g.fill(); }), 'lotArrow');
        for (const s of [-1, 1]) { for (let i = 0; i <= 11; i++) flat(4.8, 0.10, mL, s * 9.24, 9.0 + i * 2.4); for (let i = 0; i < 11; i++) { if (i % 2) continue; const n = String((s < 0 ? 101 : 141) + i); flat(0.92, 0.40, paint(cv(128, 56, (g, w, h) => { g.fillStyle = '#fff'; g.font = 'bold 50px Arial, Helvetica, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, w / 2, h / 2 + 2); }), 'lotNo'), s * 7.05, 10.2 + i * 2.4, s * -H); } }
        flat(0.62, 1.9, mA, -3.4, 18.0, 0); flat(0.62, 1.9, mA, 4.9, 31.0, Math.PI);
        PR.dress(world, [['ph_carhatch', -9.4, 0, 22.2, -H + 0.015, {}], ['ph_carwagon', 9.4, 0, 31.8, -H, {}]]); }      /* (1 Jan 2027, Chad's R402: "i think there are too many cars in this chapter ... Remove some of the cars": two of my six are left) */
      /* and the tent has what a seventh-month tent has: lanterns down both slopes, a table of offerings, the crew's crates and stools at its edge */
      const paper = (c, e) => { const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.78, emissive: e, emissiveIntensity: 1 }); m.name = 'paperLamp'; return m; }, hang = (x, k) => Array.from({ length: 12 }, (_, i) => [x, 3.12, -8.1 + i * 1.47]).filter((_, i) => i % 2 === k); PR.put(world, [0.34, 0.66, 0.34], [...hang(-3, 0), ...hang(3, 1)], 'lantern', { paint: { lamp: paper(0xc22a1c, 0x3a0703) } }); PR.put(world, [0.34, 0.66, 0.34], [...hang(-3, 1), ...hang(3, 0)], 'lantern', { paint: { lamp: paper(0xe0a631, 0x4a2c04) } });
      PR.put(world, [2.3, 0.74, 0.72], [[-5.35, 0.37, -3.7, H]], 'table', { paint: { top: 0x9c2018 } });
      PR.dress(world, [['ph_bananas', -5.32, 0.745, -4.45, 0.6, {}], ['ph_food_pears_asian_01', -5.42, 0.745, -4.02, 0, { w: 0.34 }], ['ph_brass_pot_01', -5.30, 0.745, -3.56, 0.4, { h: 0.26 }], ['ph_brass_vase_01', -5.52, 0.745, -3.24, 0, { h: 0.32 }], ['ph_plastic_thermos', -5.42, 0.745, -2.92, 0.8, { h: 0.34 }], ['ph_wooden_bowl_01', -5.18, 0.745, -3.12, 0, { w: 0.24 }],
        ['ph_plastic_crate_03', -5.55, 0, -1.86, H, {}], ['ph_plastic_crate_03', -5.53, 0.30, -1.88, H + 0.06, {}], ['ph_plastic_crate_01', -5.50, 0, -1.28, H, {}], ['ph_cardboard_box_01', -5.45, 0, -0.62, 0.2, { h: 0.36 }], ['ph_folding_wooden_stool', -5.05, 0, -5.45, 0.7, {}], ['ph_cardboard_box_01', 5.55, 0, 2.55, 1.3, { h: 0.40 }], ['ph_plastic_crate_02', 5.52, 0, 3.12, H, {}], ['ph_small_lpg_tank', 5.62, 0, -5.9, 0.4, { h: 0.58 }], ['ph_hand_truck', 5.72, 0, 6.6, -2.2, { h: 1.15 }]]); }

    /* Two cars parked out at the edge of the light — boxes, seen at night
       from twenty metres, which is all they ever have to be. */
    const matCar = new THREE.MeshStandardMaterial({
      color: 0x2b3038, roughness: 0.35, metalness: 0.55 });
    const matWindscreen = new THREE.MeshStandardMaterial({
      color: 0x0d1218, roughness: 0.14, metalness: 0.2 });
    const boxCars = [];
    for (const [cx, cz, ry] of [[-9.6, 3.2, 0.06], [9.9, 6.4, -0.09]]) {
      const car = new THREE.Group();
      car.position.set(cx, 0, cz);
      car.rotation.y = ry;
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.62, 4.3), matCar);
      body.position.y = 0.60; body.castShadow = true;
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.52, 2.1), matWindscreen);
      cab.position.set(0, 1.14, -0.15);
      car.add(body, cab);
      world.add(car);
      boxCars.push(car);      // v4.7: hidden when the real cars land
    }

    /* TREES — rain trees at the edge of the car park, because a Singapore
       car park without trees reads as a render, and this one read as empty
       (Chad's note). Built the way the chairs are: one trunk geometry and
       one canopy geometry, instanced — fourteen trees, two draw calls.
       Every spot is hand-picked OUTSIDE the play bounds, clear of the two
       parked cars, and clear of the corridor out to the middle of the car
       park, which the opening film needs empty for a reason.             */
    /* v6.17: twenty more (Chad: more trees everywhere). Every one is still
       outside the play bounds and clear of the corridor the opening film
       tracks down — a second rank behind the first and a far line that
       closes the car park's edge off. */
    const TREE_AT = [
      [-13, -2], [-16, 6], [-14, 14], [-19, 22], [-12, 30],
      [13, 0], [16, 9], [14, 18], [19, 27], [12.5, 36],
      [-4, 40], [6, 44], [-9, 38], [16, 44],
      [-21, -6], [-24, 3], [-22, 12], [-26, 20], [-20, 34], [-25, 42],
      [21, -5], [24, 4], [22, 14], [26, 23], [20, 33], [25, 41],
      [-15, 48], [-5, 50], [5, 49], [14, 50], [-30, 12], [29, 12],
      [-31, 30], [30, 31]
    ];
    /* v6.15: CHAD'S TREES. The fourteen spots are unchanged — every one was
       picked outside the play bounds, clear of the two parked cars and clear
       of the corridor the opening film needs empty — but a puffed
       icosahedron on a cylinder is not a rain tree, and these are the real
       thing now, dealt from the engine's four kinds. Ten in the morning, so
       they are barely tinted; the tent is what the eye must hold, so they
       stay a fraction under the tarmac's brightness. */
    const treeStands = [plantTrees(world, TREE_AT.map(([x, z], i) => ({ x, z, h: 7.2 + ((i * 37) % 10) * 0.22 })),
      { seed: 41, tint: new THREE.Color(0.94, 0.98, 0.90), roughness: 0.94, lowKeep: 0.55 })];

    /* ------------------------------------------------------------ the block
       The same model chapter 1 stands under and chapter 2 sees through a
       window, put behind the altar end so the tent has something to be
       small underneath. Its ground floor stays solid this time — the player
       can never get within nine metres of it, and a painted void deck at
       that range, at night, past an altar, reads perfectly. */
    let hdbReady = false;
    assetBytes('hdb').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;                  // disposed while the bytes flew
      rescueTextures(gltf, BUF);
      const blk = gltf.scene;
      blk.scale.setScalar(0.001);          // the model is in millimetres
      blk.position.set(-1.7, 0, -15.8);    // face at about z = -11.5, off centre
      blk.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = false;              // nothing up there lights this tent
        o.receiveShadow = false;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          m.roughness = 0.94; m.metalness = 0;
          /* And DARK. The model's own textures are daylight-bright, and at
             twenty-five metres under the engine's moon the block was reading
             as a lit shopping mall behind the altar instead of the black
             cliff the whole shot is composed against. */
          /* Knocked back, not blacked out: the model is textured bright and
             a touch garish, and it stands twelve metres behind the altar in
             most of this chapter's shots. At 0.34 — the value the night
             version needed — it was a silhouette; a morning wants the
             building back. */
          m.color?.multiplyScalar(0.72);
          m.emissive?.setScalar(0);
        }
      });
      world.add(blk);
      /* TWO MORE BLOCKS, far off and hazy, because one building does not make
         an estate. Chad: "add more trees or duplicate hdb blocks in the far
         background to make the scene feel more alive. It's rather empty now."
         Clones SHARE the original's geometry and its already-darkened
         materials — placed after the traverse above on purpose, so nothing
         is darkened twice — which makes them almost free on the GPU and
         means dispose() cannot double-free anything the Set in dispose()
         would not have deduplicated anyway. One stands past the left edge of
         the car park, one off to the right, one behind the player's whole
         walk so turning round no longer faces an empty horizon. All three
         are far outside BOUNDS and deep in the morning haze.             */
      const FARS = [];
      for (const [bx, bz, ry] of [[-54, -34, 0.95], [46, -48, -0.60], [20, 64, 2.75]]) {
        const far = blk.clone();
        far.position.set(bx, 0, bz);
        far.rotation.y = ry;
        world.add(far); FARS.push(far);
      }
      /* No fake lit windows. There were fourteen and they were wrong twice —
         first hand-placed into the sky above the roofline, then placed off
         the model's BOUNDING BOX, which spans x -21..27 and z -41..-3 because
         the export includes its podium, so they landed on a plane in front of
         the tent. The chapter is a morning now and a lit window at ten in the
         morning is not a thing. The block has its own facade. */
      /* (Chad's R363, 30 Dec 2026) and in its place, once it stands, the block as a real one: src/props/index.mjs, block */
      const done = () => { hdbReady = true; redoShadows(); }, nb = ctx.props && ctx.props.block && ctx.props.block(world, { at: [-1.7, 0, -15.8], hour: { gain: 0.56 } /* (31 Dec 2026, Chad's R386, held against his own: his end wall is a light grey behind the altar, and in the full sun it stood white and pulled the eye off the medium) */, more: [[-54, -34, 0.95], [46, -48, -0.60], [20, 64, 2.75]], old: () => [blk, ...FARS] }); if (nb && nb.then) nb.then(done, done); else done();
    }, (err) => console.warn('HDB failed to load', err)))
      .catch(err => console.warn('HDB failed to load', err));


