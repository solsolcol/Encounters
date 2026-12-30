  /* ====================================================================== */
  /* THE WORLD                                                              */
  /* ====================================================================== */

  function build(ctx) {
    const { THREE, GLTFLoader, scene, camera, yaw, LOW,
            assetBytes, rescueTextures, redoShadows,
            cnv, makeSoftDot, makeConcrete, makeLacquer,
            makeHellNote, getState, startDecision, HEAD_RE } = ctx;

    /* SHRINE is the engine's anchor for HER — chapter 1's burner, this
       chapter's gap. The altar is a different thing entirely and lives on
       the right wall: it is the one warm light in the room, and what the
       engine warms the player's hands from as they cross it. Keeping them
       apart matters, because the first pass had them share a position and
       the family's altar ended up floating over the bed. */
    const SHRINE = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const ALTAR = { x: 1.62, z: 1.25 };

    const owned = [];         // parented to the SCENE, so dispose() needs a list
    let alive = true;         // a GLB landing after dispose() must not build

    /* --------------------------------------------------------- the room */
    const R = {                       // interior half-extents and the ceiling
      x: 1.9, z: 2.2, h: 2.6, wall: 0.12
    };

    /* ------------------------------------------------------------ textures */
    const cTex = makeConcrete();
    const lacquerTex = makeLacquer();
    const noteTex = makeHellNote();
    const dotTex = makeSoftDot('rgba(255,240,214,0.9)', 'rgba(255,240,214,0)');

    // painted plaster: the concrete texture at a fine scale reads as the
    // orange-peel roll finish every one of these flats has
    const wallMap = cTex.map.clone(); wallMap.needsUpdate = true;
    wallMap.repeat.set(2.2, 1.6);
    const matWall = new THREE.MeshStandardMaterial({
      map: wallMap, color: 0x9aa2ac, roughness: 0.97, metalness: 0 });
    const matCeil = new THREE.MeshStandardMaterial({ color: 0xb9c0c8, roughness: 0.99 });

    // terrazzo, which is what these floors are: pale chips in grey
    const floorTex = makeTerrazzo(cnv);
    const matFloor = new THREE.MeshStandardMaterial({
      map: floorTex, roughness: 0.62, metalness: 0.02 });
    /* (v35.0) ITS CHIPS ARE THE SIZE OF CHIPS. One picture of the stone was stretched over each whole floor, so in here a chip was as wide as a plate, and another size again in
       every other room. Every floor of it is laid at one scale now, 1.6 m to the picture: chips of 1 to 3 cm. The colours and the draw are as they were. */
    const laid = (w, d) => { const g = new THREE.PlaneGeometry(w, d), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 1.6, uv.getY(i) * d / 1.6); return g; };

    const matWood = new THREE.MeshStandardMaterial({ color: 0x53381f, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = new THREE.MeshStandardMaterial({ color: 0x2e1f13, roughness: 0.8, metalness: 0.03 });
    const matSheet = new THREE.MeshStandardMaterial({ color: 0xb9b3a4, roughness: 0.94 });
    const matBlanket = new THREE.MeshStandardMaterial({ color: 0x4a5a6b, roughness: 0.95 });
    const matMetal = new THREE.MeshStandardMaterial({ color: 0x4a4f57, roughness: 0.5, metalness: 0.8 });
    const matPaint = new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.7 });
    const matLacquer = new THREE.MeshStandardMaterial({ map: lacquerTex, roughness: 0.42, metalness: 0.18 });
    const matGlass = new THREE.MeshStandardMaterial({
      color: 0x1b2430, roughness: 0.18, metalness: 0.1, transparent: true, opacity: 0.35 });
    // the gap's own darkness: an unlit black that eats the streetlight
    const matVoid = new THREE.MeshBasicMaterial({ color: 0x000000, fog: false });

    const world = new THREE.Group();
    scene.add(world);

    /* ---------------------------------------------------------- the shell */
    const floor = new THREE.Mesh(laid(R.x * 2, R.z * 2), matFloor);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    world.add(floor);

    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(R.x * 2, R.z * 2), matCeil);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.y = R.h;
    world.add(ceil);

    /* The four walls, as boxes — which is also what blockers() looks for, so
       the room stops you by being a room rather than by an invisible cage.
       The window and the door are cut by building each of those walls in
       pieces around the opening; a hole in a box is not a thing three.js
       does, and three small boxes are cheaper than any way of faking it. */
    const walls = [];
    function wall(w, h, d, x, y, z) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matWall);
      m.position.set(x, y, z);
      m.castShadow = true; m.receiveShadow = true;
      world.add(m); walls.push(m);
      return m;
    }
    // left (the bed's wall) and right (the wardrobe's), both solid
    wall(R.wall, R.h, R.z * 2, -R.x - R.wall / 2, R.h / 2, 0);
    wall(R.wall, R.h, R.z * 2, R.x + R.wall / 2, R.h / 2, 0);

    // far wall, with the window: sill, head, and a jamb either side
    const WIN = { x: -0.10, w: 1.50, sill: 0.95, top: 2.10 };
    const zFar = -R.z - R.wall / 2;
    wall(R.x * 2, WIN.sill, R.wall, 0, WIN.sill / 2, zFar);                       // under
    wall(R.x * 2, R.h - WIN.top, R.wall, 0, (R.h + WIN.top) / 2, zFar);           // over
    /* The jambs are measured from the WINDOW, not from the wall's middle.
       The window is off centre (it is over the desk, not over the room), so
       splitting the leftover width in half put a slab of plaster across the
       glass and left a hole beside it. */
    const winL = WIN.x - WIN.w / 2, winR = WIN.x + WIN.w / 2;
    const lw = winL - (-R.x), rw = R.x - winR;
    wall(lw, WIN.top - WIN.sill, R.wall,
         -R.x + lw / 2, (WIN.sill + WIN.top) / 2, zFar);
    wall(rw, WIN.top - WIN.sill, R.wall,
         R.x - rw / 2, (WIN.sill + WIN.top) / 2, zFar);

    // near wall, with the door
    const DOOR = { x: 1.05, w: 0.86, h: 2.05 };
    const zNear = R.z + R.wall / 2;
    wall(R.x * 2, R.h - DOOR.h, R.wall, 0, (R.h + DOOR.h) / 2, zNear);            // over
    const leftRun = (DOOR.x - DOOR.w / 2) - (-R.x);
    wall(leftRun, DOOR.h, R.wall, -R.x + leftRun / 2, DOOR.h / 2, zNear);
    const rightRun = R.x - (DOOR.x + DOOR.w / 2);
    wall(rightRun, DOOR.h, R.wall, R.x - rightRun / 2, DOOR.h / 2, zNear);

    // skirting, because a room without one reads as a box
    const skirtMat = new THREE.MeshStandardMaterial({ color: 0x6d7480, roughness: 0.85 });
    for (const [w, d, x, z] of [[R.x * 2, 0.03, 0, -R.z + 0.015],
                                [R.x * 2, 0.03, 0, R.z - 0.015],
                                [0.03, R.z * 2, -R.x + 0.015, 0],
                                [0.03, R.z * 2, R.x - 0.015, 0]]) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(w, 0.09, d), skirtMat);
      s.position.set(x, 0.045, z);
      world.add(s);
    }

    /* -------------------------------------------------- window and outside */
    const winGroup = new THREE.Group();
    winGroup.position.set(WIN.x, 0, -R.z - 0.02);
    world.add(winGroup);

    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(WIN.w, WIN.top - WIN.sill), matGlass);
    glass.position.set(0, (WIN.sill + WIN.top) / 2, 0);
    winGroup.add(glass);

    // louvres: the horizontal glass slats that cut the streetlight into bars
    const louvreGeo = new THREE.BoxGeometry(WIN.w - 0.06, 0.075, 0.02);
    for (let i = 0; i < 9; i++) {
      const l = new THREE.Mesh(louvreGeo, matGlass);
      l.position.set(0, WIN.sill + 0.09 + i * 0.125, 0.02);
      l.rotation.x = -0.42;
      winGroup.add(l);
    }
    // and the grille, which every one of these windows has
    const barGeo = new THREE.BoxGeometry(0.022, WIN.top - WIN.sill, 0.022);
    for (let i = 0; i < 6; i++) {
      const b = new THREE.Mesh(barGeo, matMetal);
      b.position.set(-WIN.w / 2 + 0.14 + i * ((WIN.w - 0.28) / 5),
                     (WIN.sill + WIN.top) / 2, 0.05);
      winGroup.add(b);
    }

    // the curtain, pushed to one side, and it moves when nothing does
    const curtain = new THREE.Mesh(
      new THREE.PlaneGeometry(0.52, WIN.top - WIN.sill + 0.34, 6, 1), matSheet);
    curtain.position.set(WIN.w / 2 - 0.16, (WIN.sill + WIN.top) / 2 - 0.1, 0.10);
    curtain.material.side = THREE.DoubleSide;
    winGroup.add(curtain);
    const curtainBase = curtain.geometry.attributes.position.array.slice();

    /* The block across the way. It is the same model chapter 1 stands under,
       put where a neighbouring block would be and seen only through a metre
       and a half of window — so it costs one already-downloaded file and
       gives the room an outside to be inside of. */
    let hdbReady = false; const LITS = [];
    assetBytes('hdb').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;                  // disposed while the bytes flew
      rescueTextures(gltf, BUF);
      const blk = gltf.scene;
      blk.scale.setScalar(0.001);
      blk.position.set(2.0, -1.0, -26.0);  // across the car park, and below us
      blk.rotation.y = 0.22;
      blk.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = false;              // nothing out there lights this room
        o.receiveShadow = false;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) { m.roughness = 0.95; m.metalness = 0; }
      });
      world.add(blk);
      /* (Chad's R363, 30 Dec 2026) and in its place, once it stands, the block as a real one: src/props/index.mjs, block */
      const done = () => { hdbReady = true; redoShadows(); }, nb = ctx.props && ctx.props.block && ctx.props.block(world, { at: [2.0, -1.0, -26.0], turn: 0.22, hour: 'night', old: () => [blk, ...LITS] }); if (nb && nb.then) nb.then(done, done); else done();
    }, (err) => console.warn('HDB failed to load', err)))
      .catch(err => console.warn('HDB failed to load', err));

    // a handful of lit windows over there, so the block is inhabited
    const litMat = new THREE.MeshBasicMaterial({ color: 0xffd9a0, fog: false });
    const litGeo = new THREE.PlaneGeometry(0.9, 0.7);
    for (const [lx, ly] of [[-2.2, 5.4], [1.6, 8.1], [4.4, 3.2], [-4.8, 11.0], [3.1, 13.6]]) {
      const w2 = new THREE.Mesh(litGeo, litMat);
      w2.position.set(lx, ly, -25.4);
      world.add(w2); LITS.push(w2);
    }

