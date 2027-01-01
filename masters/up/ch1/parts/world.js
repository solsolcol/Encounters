  /* ====================================================================== */
  /* THE WORLD                                                              */
  /* ====================================================================== */

  function build(ctx) {
    const { THREE, GLTFLoader, scene, camera, yaw, LOW,
            assetBytes, rescueTextures, redoShadows,
            cnv, makeSoftDot, makeGround, makeGrass, makeConcrete, makeLacquer,
            makeHellNote, loadImageTexture, getState, startDecision, HEAD_RE, plantTrees } = ctx;

    // The burner and everything that belongs to it — light, smoke, embers,
    // notes, the trigger radius — are positioned from this one point, so the
    // shrine can be moved without hunting down a dozen coordinates.
    const SHRINE = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);

    // things parented to the SCENE rather than to `world`; dispose() needs a
    // list because a scene-level light is not reachable from world.traverse
    const owned = [];
    let alive = true;         // a GLB that lands after dispose() must not build

  // The sodium lamps are built with their posts further down — see makeLamp().

  // candle / burner fire light (flickers)
  const fireLight = new THREE.PointLight(0xff7a26, 14, 16, 1.7);
  fireLight.position.set(SHRINE.x - 0.2, 0.95, SHRINE.z);
  scene.add(fireLight);

  /* ------------------------------------------------------------ materials */
  const gTex = makeGround();
  const grassTex = makeGrass();
  const cTex = makeConcrete();
  const lacquerTex = makeLacquer();
  const noteTex = makeHellNote();

  const matGround = new THREE.MeshStandardMaterial({
    map: gTex.map, roughnessMap: gTex.rough, roughness: 0.92, metalness: 0.02, color: 0xffffff
  });
  const matGrass = new THREE.MeshStandardMaterial({
    map: grassTex.map, roughnessMap: grassTex.rough, roughness: 0.98, metalness: 0
  });
  const matConcrete = new THREE.MeshStandardMaterial({
    map: cTex.map, roughnessMap: cTex.rough, roughness: 0.95, metalness: 0.0
  });
  const matLacquer = new THREE.MeshStandardMaterial({ map: lacquerTex, roughness: 0.42, metalness: 0.18 });
  const matMetal = new THREE.MeshStandardMaterial({ color: 0x39332c, roughness: 0.62, metalness: 0.85 });
  const matDarkWood = new THREE.MeshStandardMaterial({ color: 0x2a1c14, roughness: 0.78, metalness: 0.05 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xc79a3d, roughness: 0.3, metalness: 0.95 });

  /* --------------------------------------------------------------- world */
  const world = new THREE.Group();
  scene.add(world);

  // ground — grass everywhere outside the block
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), matGrass);
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  world.add(ground);

  /* ------------------------------------------------------------- the block */
  /* HDB.glb is a textured shell: its void deck is painted on the outside of a
     solid box, so there is nothing to walk into. The fix is to hide that box
     (Grd_Floor) and build a real corridor in the gap it leaves — floor, ceiling
     and pillars under the tower, which is how a void deck is actually put
     together anyway. The tower, roof, lift core and staircase are all the
     model's own.                                                              */

  const HDB_SCALE = 0.001;                        // the model is in millimetres
  const HDB_OFFSET = new THREE.Vector3(-4.706, 0, -4.30);   // tower centred, face at z=0
  const DECK = { w: 43.5, d: 19.8, zc: -9.8, clear: 3.0 };  // the corridor we build

  let hdbReady = false; const GALS = [];
  assetBytes('hdb').then(HDB_BUF => new GLTFLoader().parse(HDB_BUF, '', (gltf) => {
    if (!alive) return;            // disposed while the bytes were in flight
    rescueTextures(gltf, HDB_BUF);
    const blk = gltf.scene;
    blk.scale.setScalar(HDB_SCALE);
    blk.position.copy(HDB_OFFSET);
    blk.traverse(o => {
      if (!o.isMesh) return;
      if (o.name.includes('Grd_Floor')) { o.visible = false; return; }  // the solid box
      o.castShadow = true;
      o.receiveShadow = true;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) { m.roughness = 0.94; m.metalness = 0; }
    });
    world.add(blk);
    /* (Chad's R363, 30 Dec 2026) and in its place, once it stands, the block as a real one: src/props/index.mjs, block */
    const done = () => { hdbReady = true; redoShadows(); /* the block is most of what casts one */ }, nb = ctx.props && ctx.props.block && ctx.props.block(world, { at: HDB_OFFSET.toArray(), hour: 'night', upper: true, cast: true, fire: () => fireLight, old: () => [blk, ...GALS] }); if (nb && nb.then) nb.then(done, done); else done();
  }, (err) => console.warn('HDB failed to load', err)))
    .catch(err => console.warn('HDB failed to load', err));

  // --- the void deck we build underneath it
  const deckFloor = new THREE.Mesh(new THREE.PlaneGeometry(DECK.w, DECK.d), matGround);
  deckFloor.rotation.x = -Math.PI / 2;
  deckFloor.position.set(0, 0.012, DECK.zc);
  deckFloor.receiveShadow = true;
  world.add(deckFloor);

  const deckCeil = new THREE.Mesh(new THREE.BoxGeometry(DECK.w, 0.22, DECK.d), matConcrete);
  deckCeil.position.set(0, DECK.clear + 0.11, DECK.zc);
  deckCeil.castShadow = true; deckCeil.receiveShadow = true;
  world.add(deckCeil);

  const deckPillar = new THREE.BoxGeometry(0.6, DECK.clear, 0.6);
  // offset so the bay on the approach line is clear — a pillar dead ahead of
  // the spawn point makes the entrance read as blocked rather than inviting
  for (const px of [-21.75, -16.75, -11.75, -6.75, -1.75, 3.25, 8.25, 13.25, 18.25]) {
    for (const pz of [-1.2, -9.8, -18.2]) {
      const c = new THREE.Mesh(deckPillar, matConcrete);
      c.position.set(px, DECK.clear / 2, pz);
      c.castShadow = true; c.receiveShadow = true;
      world.add(c);
    }
  }

  const deckBack = new THREE.Mesh(new THREE.BoxGeometry(DECK.w, DECK.clear, 0.3), matConcrete);
  deckBack.position.set(0, DECK.clear / 2, -19.5);
  deckBack.castShadow = true; deckBack.receiveShadow = true;
  world.add(deckBack);

  /* v35.0 (Chad's R316, 29 Dec 2026: "The graphic improvements are still not significant enough") THE BLOCK IS A BLOCK AND STANDS IN ITS ESTATE. Its corridors were a photograph on a flat wall and the grass ran to a bare line of night. Now: three storeys of true common corridor where the painted ones are, in the same colours (src/props/hdb.mjs), tubes burning over some doors, washing, plants; past the trees the other blocks with their few lit windows; under the block what every void deck has: letter boxes, stone tables, a notice or two. Nothing of his moved, nothing on the way from where he starts to the burner */
  let FARG = null;
  if (ctx.props && ctx.props.told.on) { const PR = ctx.props, H = Math.PI / 2, F = [3.215, 5.93, 8.645], teal = 0x3a9a92, yell = 0xe6e286;
    GALS.push(PR.gallery(world, { at: [-3.32, -5.09], len: 17.42, floors: F, bays: [[0, 5.0, teal], [5.0, 10.42, yell], [10.42, 17.42, teal]], units: [2.35, 7.7, 13.9], night: true, on: 0.45, seed: 11 }));
    GALS.push(PR.gallery(world, { at: [-12.03, -2.66], turn: Math.atan2(0.34, 0.94), len: 5.86, floors: F, bays: [[0, 5.86, yell]], units: [2.9], night: true, on: 0.4, seed: 29, first: 2 }));
    const face = (x, z) => Math.atan2(-x, 6 - z); FARG = new THREE.Group(); FARG.name = 'far'; world.add(FARG); /* (the estate round the block; the memories of the opening stand in a little world of their own beside it, and its trees stood in their skies: a black one behind the boy at the sea. Not there while the lens is: below) */ PR.far(FARG, { night: true, seed: 71, gain: 0.42, at: [0, 8], tint: 0xd6e2ff, blocks: [[-86, -46, face(-86, -46), { w: 84, h: 31 }], [90, -40, face(90, -40), { w: 84, h: 34, rear: true }], [-104, 44, face(-104, 44), { w: 84, h: 31, rear: true }], [98, 58, face(98, 58), { w: 84, h: 31 }], [-20, 112, face(-20, 112), { w: 84, h: 34 }]] });
    PR.far(FARG, { seed: 83, gain: 0.16, tint: 0xb8c8e8, at: [0, 8], rows: [{ from: [-50, -20], to: [-48, 44], n: 8, h: [9, 13], deep: 8 }, { from: [48, -22], to: [48, 44], n: 8, h: [9, 13], deep: 8 }, { from: [-44, 58], to: [46, 56], n: 12, h: [9, 14], deep: 9 }] });
    PR.put(world, [1.75, 0.76, 1.75], [[-15.2, 0.39, -5.2], [11.0, 0.39, -5.6], [15.8, 0.39, -13.4], [-10.6, 0.39, -14.6]], 'stonetable', {}); PR.put(world, [1.9, 1.75, 0.34], [[-9.75, 0.88, -9.52, 0], [5.6, 0.88, -9.52, 0]], 'letterbox', { paint: { case: 0x8f979a, leaf: 0xa9b0b0 } });
    PR.put(world, [1.22, 0.07, 0.14], [[-14.2, 2.96, -5.4], [-9.2, 2.96, -13.6], [0.8, 2.96, -14.2], [10.8, 2.96, -5.4], [15.8, 2.96, -13.6]], 'batten', { tubes: 1, paint: { glow: 0x767b80 } }); PR.put(world, [43.0, 0.05, 0.05], [[0, 2.97, -9.4], [0, 2.97, -17.6]], 'conduit', { r: 0.02, step: 1.8, paint: { pvc: 0x8a8f8f } });
    PR.put(world, [0.09, DECK.clear, 0.09], [[-21.34, 1.5, -0.86], [8.62, 1.5, -0.86], [18.62, 1.5, -9.44]], 'pipe', { paint: { pvc: 0xb8b5a8 } });      /* (1 Jan 2027, Chad's R396: "why is there an annual calendar on the pillar of the hdb void deck? It does not make sense, its a public space": I had hung one there on 29 December; it is gone) */
    PR.dress(world, [['ph_trashbag', 13.75, 0, -0.62, 0.9, { h: 0.48 }], ['ph_plastic_monobloc_chair_01', -12.6, 0, -4.6, 2.3, {}], ['ph_plastic_monobloc_chair_01', 13.4, 0, -6.6, -0.8, {}], ['ph_cardboard_box_01', -7.5, 0, -1.55, 0.4, { h: 0.34 }], ['ph_hand_truck', 9.3, 0, -1.42, 2.7, { h: 1.15, lean: [-0.2, 0] }], ['ph_wooden_broom', -11.75, 0, -1.62, Math.PI, { h: 1.4, lean: [-0.12, 0] }], ['ph_potted_plant_02', -16.75, 0, -1.75, 0.5, { h: 1.2 }], ['ph_potted_plant_04', 18.25, 0, -1.75, 1.9, { h: 1.1 }]]); }

