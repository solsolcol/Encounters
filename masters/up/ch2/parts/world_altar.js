    /* ----------------------------------------------------- the altar shelf */
    const altar = new THREE.Group();
    altar.position.set(ALTAR.x, 0, ALTAR.z);
    world.add(altar);
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.035, 0.46), matLacquer);
    shelf.position.y = 1.66;
    shelf.castShadow = true;
    altar.add(shelf);
    const candleBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.036, 0.14, 12),
      new THREE.MeshStandardMaterial({ color: 0x8c1f18, roughness: 0.6 }));
    candleBody.position.set(-0.02, 1.75, 0);
    altar.add(candleBody);
    // the bulb: unlit material, so it glows without lighting anything twice
    const candleTip = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xff6a2a, fog: false }));
    candleTip.position.set(-0.02, 1.835, 0);
    altar.add(candleTip);
    const jossTips = [candleTip];             // the engine's fire flicker drives these
    // two oranges, because there are always two
    const fruitMat = new THREE.MeshStandardMaterial({ color: 0xd8791c, roughness: 0.72 });
    const altFruit = [];
    for (const fz of [-0.13, 0.13]) {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 10), fruitMat);
      f.position.set(-0.02, 1.716, fz);
      f.scale.y = 0.88;
      altar.add(f);
      altFruit.push(f);
    }

    /* v5.08: CHAD'S VIETNAMESE ALTAR, the UPPER TIER ONLY — "for the bedroom
       altar, use only the top one." The same file the flat hangs whole
       (ch4/ch5), scaled by the same rule (its full height to 2.15 m, so the
       shrine is the same object in both homes), with the cabinet hidden and
       the shrine hung on this wall. The tier is a shelf BOARD with carved
       brackets below it and the deity's picture above: its bounding box
       starts at the bracket tips, and the board — where things stand —
       sits 0.42 m above that (measured in the flat, where the cups on it
       show where it is). Hung so the board lands at 1.67, the old shelf's
       height. The candle and the oranges are re-seated on it. It loads
       over the shelf; a failed download leaves the shelf. */
    const ALT_H = 2.15, ALT_HANG = 1.25, ALT_BOARD = 0.42;
    const ALT_YAW = -Math.PI / 2;                // the file's +z front turned to -x, into the room
    assetBytes('altar').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      const meshes = [];
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; meshes.push(o); } });
      g.rotation.y = ALT_YAW;
      g.updateMatrixWorld(true);
      const size = new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3());
      if (!(size.y > 0)) return;
      g.scale.setScalar(ALT_H / size.y);
      g.updateMatrixWorld(true);
      const tiers = meshes.map(m => ({ m, box: new THREE.Box3().setFromObject(m) }))
        .sort((a, b) => (a.box.min.y + a.box.max.y) - (b.box.min.y + b.box.max.y));
      tiers[0].m.visible = false;                // the cabinet stays in the flat
      const top = tiers[tiers.length - 1].box;   // the shrine, in the model's frame
      const wall = R.x - R.wall * 0.5;
      // hang it: back to the +x wall, floor board at ALT_HANG, centred on the shelf's z
      g.position.set(wall - top.max.x - altar.position.x, ALT_HANG - top.min.y,
                     ALTAR.z - (top.min.z + top.max.z) / 2 - altar.position.z);
      altar.add(g);
      altar.updateWorldMatrix(true, true);      // (v35.0, the desk's find of 25 Dec 2026: the altar itself too, or, landing before the first picture is drawn, as it does on a Continue, what follows is measured without the altar's place and the candle, the oranges and the red lamp hang in the middle of the room)
      const b = new THREE.Box3().setFromObject(tiers[tiers.length - 1].m);   // world, hung
      const fx = b.min.x + 0.10 - altar.position.x;   // its open front is the room side (-x)
      const fz = (b.min.z + b.max.z) / 2 - altar.position.z;
      const board = b.min.y + ALT_BOARD;
      shelf.visible = false;
      candleBody.position.set(fx, board + 0.07, fz);
      candleTip.position.set(fx, board + 0.155, fz);
      altFruit[0].position.set(fx, board + 0.034, fz - 0.11);
      altFruit[1].position.set(fx, board + 0.034, fz + 0.11);
      fireLight.position.set(fx + altar.position.x - 0.02, board + 0.20, fz + altar.position.z);
      redoShadows();
    }, () => {})).catch(() => {});

    /* ------------------------------------------------------ the ceiling fan */
    const fan = new THREE.Group();
    fan.position.set(0, R.h - 0.24, -0.20);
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

    /* -------------------------------------------------------------- dust ---
       In the bars of streetlight, and only there. The engine drives these
       through updateNotes(), which is the seam chapter 1 uses for its
       drifting hell notes — the same verb, a different weather.           */
    const DUST_N = LOW ? 60 : 130;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(DUST_N * 3);
    const dustSeed = new Float32Array(DUST_N);
    for (let i = 0; i < DUST_N; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * R.x * 1.9;
      dustPos[i * 3 + 1] = 0.3 + Math.random() * 2.0;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * R.z * 1.9;
      dustSeed[i] = Math.random() * 100;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
      map: dotTex, size: 0.016, transparent: true, opacity: 0.34,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    world.add(dust);

    /* The engine expects a `flying` InstancedMesh and a `smoke`/`embers`
       pair — chapter 1's names for its own weather, and the fixture keeps
       them for the shape of the handle. This chapter has dust instead, so
       these are it: `flying` is the motes that catch the light near the
       window, and smoke/embers are the same cloud read at two scales. */
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xffe7c2, transparent: true, opacity: 0.5, fog: false,
      blending: THREE.AdditiveBlending, depthWrite: false });
    const FLY_N = LOW ? 14 : 30;
    const flying = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.012, 0.012), moteMat, FLY_N);
    flying.frustumCulled = false;
    world.add(flying);
    const motes = [];
    for (let i = 0; i < FLY_N; i++) {
      motes.push({ x: WIN.x + (Math.random() - 0.5) * 1.5,
                   y: 0.4 + Math.random() * 1.7,
                   z: -R.z + 0.2 + Math.random() * 1.5,
                   rise: 0.03 + Math.random() * 0.05,
                   ph: Math.random() * 10 });
    }
    const smoke = dust, embers = dust;      // one cloud, named for the contract

