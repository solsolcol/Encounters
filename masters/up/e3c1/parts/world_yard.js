    /* =========================================== THE WALKWAY AND THE KUTI
       A covered walkway out of the sala's west side: a plank floor on a stone
       slab, red posts, a low balustrade both sides, a tiled roof along it, and
       lanterns; at its end the kuti — a small white building against the
       compound's west wall with a tiled gable, shuttered windows, a pair of
       shoes outside, and the door that is the way into the private room. */
    let kutiLeaf = null;
    {
      const L = WALK.x0 - WALK.x1, cx = (WALK.x0 + WALK.x1) / 2, Z = WALK.z;
      box(L, SALA.floor, WALK.hw * 2 + 0.3, cx, SALA.floor / 2, Z, matStone, world, false);
      const wood3 = woodTex.clone(); wood3.needsUpdate = true; wood3.repeat.set(L / 1.6, 1.2); madeTex.push(wood3);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(L, WALK.hw * 2), new THREE.MeshStandardMaterial({ map: wood3, roughness: 0.45 }));
      fl.rotation.x = -Math.PI / 2; fl.position.set(cx, SALA.floor + 0.012, Z); fl.receiveShadow = true; world.add(fl);   // (v16.9: over the temple's ledge, clear of it)
      /* v16.9: the posts 3.4 m (were 2.6) so the roof clears the west door's head */
      for (let x = WALK.x0 - 0.5; x >= WALK.x1 + 0.2; x -= 1.6) {
        for (const sd of [-1, 1]) {
          const post = cyl(0.08, 0.09, 3.4, x, SALA.floor + 1.7, Z + sd * (WALK.hw + 0.02), matWhite, 10); solids.push(post);
          cyl(0.1, 0.1, 0.12, x, SALA.floor + 0.3, Z + sd * (WALK.hw + 0.02), matGoldC, 10);
        }
      }
      for (const sd of [-1, 1]) {
        const zr = Z + sd * (WALK.hw + 0.02);
        box(L, 0.1, 0.14, cx, SALA.floor + 3.42, zr, matGold);                 // the beam along the posts
        const top = box(L - 0.4, 0.07, 0.12, cx - 0.2, SALA.floor + 0.62, zr, matGold); solids.push(top);
        box(L - 0.4, 0.08, 0.14, cx - 0.2, SALA.floor + 0.06, zr, matWhite);
        for (let x = WALK.x0 - 0.3; x > WALK.x1 + 0.1; x -= 0.26) cyl(0.025, 0.025, 0.52, x, SALA.floor + 0.34, zr, matWhite, 6);
      }
      // the roof, ridge along the walkway, tiles over a dark underside
      const rise = 0.55, run = WALK.hw + 0.4, slope = Math.hypot(rise, run), ang = Math.atan2(rise, run);
      const tl = tileTex.clone(); tl.needsUpdate = true; tl.repeat.set(L / 1.2, 1); madeTex.push(tl);
      const mT = new THREE.MeshStandardMaterial({ map: tl, roughness: 0.6, side: THREE.DoubleSide });
      for (const sd of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(L + 0.4, slope), mT);
        p.rotation.order = 'YXZ'; p.rotation.x = -Math.PI / 2 + sd * ang;
        p.position.set(cx, SALA.floor + 3.52 + rise / 2, Z + sd * run / 2); p.castShadow = !LOW; world.add(p);
        const u = new THREE.Mesh(new THREE.PlaneGeometry(L + 0.4, slope), matCeil);
        u.rotation.copy(p.rotation); u.position.copy(p.position); u.position.y -= 0.05; world.add(u);
      }
      box(L + 0.4, 0.1, 0.1, cx, SALA.floor + 3.52 + rise + 0.03, Z, matGold);
      // lanterns under it
      // v16.3: Lanna lanterns, yellow and white — a round red one is a Chinese temple's
      const lm = new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.6, emissive: 0x5a3c06, emissiveIntensity: 0.6 });
      /* hung from the beams along the sides, so none of them stands between
         the sala and the sign over the door (CP6: the centre one did) */
      for (const [x, sd] of [[WALK.x0 - 1.3, 1], [cx, -1], [WALK.x1 + 1.3, 1]]) {
        const lz = Z + sd * (WALK.hw - 0.12);
        cyl(0.004, 0.004, 0.5, x, SALA.floor + 3.2, lz, matDark, 4);
        const l = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), lm); l.scale.set(1, 1.25, 1); l.position.set(x, SALA.floor + 2.8, lz); world.add(l);
      }
      // the sign at the sala's end: the way to the Ajarn
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.34), new THREE.MeshStandardMaterial({ map: tex(makeSignTex(THREE, cnv, 'SAK YANT  →', '#6d140e', '#f6e6b8', 2.65)), roughness: 0.7, side: THREE.DoubleSide }));
      sg.position.set(WALK.x0 - 1.3, SALA.floor + 2.9, Z + WALK.hw - 0.02); world.add(sg);
      /* v16.9 · THE WEST DOOR, where the walkway meets the temple: the
         middle window pair of the west wall was cut to the floor (tools/
         preptemple.mjs); lacquered red jambs with a gold edge cover the cut,
         and its two leaves stand open, flat against the hall's wall */
      const DH = 3.7, jz = [WDOOR.z0, WDOOR.z1];
      for (const [k, zj] of jz.entries()) {
        const zc = zj + (k ? 0.05 : -0.05);
        box(0.62, DH, 0.1, WDOOR.x, SALA.floor + DH / 2, zc, matRedD, world, false);
        box(0.64, DH, 0.02, WDOOR.x, SALA.floor + DH / 2, zc + (k ? -0.06 : 0.06), matGold, world, false);
        const lf = new THREE.Group(); lf.position.set(SALA.x0 + 0.04, SALA.floor, zj + (k ? 0.1 : -0.1)); world.add(lf);
        const w = 0.66;
        box(0.05, DH - 0.12, w, 0, (DH - 0.12) / 2, (k ? 1 : -1) * w / 2, matRed, lf, false);
        box(0.02, DH - 0.5, w - 0.14, 0.03, (DH - 0.12) / 2, (k ? 1 : -1) * w / 2, matGoldC, lf, false);
      }
      box(0.62, 0.12, WDOOR.z1 - WDOOR.z0 + 0.2, WDOOR.x, SALA.floor + DH + 0.06, (WDOOR.z0 + WDOOR.z1) / 2, matRedD, world, false);
    }
    {
      const K = KUTI, cx = (K.x0 + K.x1) / 2, cz = (K.z0 + K.z1) / 2, L = K.z1 - K.z0, Wd = K.x1 - K.x0;
      box(Wd + 0.3, SALA.floor, L + 0.3, cx, SALA.floor / 2, cz, matStone, world, false);
      walls.push(box(Wd, K.h, L, cx, SALA.floor + K.h / 2, cz, matWall));
      box(Wd + 0.02, 0.5, L + 0.02, cx, SALA.floor + 0.25, cz, matStone, world, false);    // the base band
      /* the gable faces the walkway: a roof whose ridge runs east–west, built
         with its ridge along a local z and turned a quarter */
      const rg = new THREE.Group(); rg.position.set(cx + 0.3, 0, cz); rg.rotation.y = Math.PI / 2; world.add(rg);
      const eave = SALA.floor + K.h, ridge = eave + 1.5, hw = L / 2 + 0.45, len = Wd + 0.9;
      const rise = ridge - eave, slope = Math.hypot(rise, hw), ang = Math.atan2(rise, hw);
      for (const sd of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.PlaneGeometry(slope, len), matTile);
        p.rotation.order = 'ZYX'; p.rotation.x = -Math.PI / 2; p.rotation.z = -sd * ang;
        p.position.set(sd * hw / 2, (eave + ridge) / 2, 0); p.castShadow = !LOW; rg.add(p);
        const u = new THREE.Mesh(new THREE.PlaneGeometry(slope, len), matCeil);
        u.rotation.copy(p.rotation); u.position.copy(p.position); u.position.y -= 0.05; rg.add(u);
      }
      box(0.14, 0.18, len, 0, ridge + 0.05, 0, matGold, rg);
      const tri = new THREE.Shape();
      tri.moveTo(-hw * 0.9, 0); tri.lineTo(hw * 0.9, 0); tri.lineTo(0, rise * 0.92); tri.closePath();
      const gab = new THREE.Mesh(new THREE.ShapeGeometry(tri), matGoldC); gab.position.set(0, eave + 0.02, len / 2 - 0.3); rg.add(gab);
      for (const sd of [-1, 1]) {
        const b = box(slope + 0.3, 0.16, 0.1, sd * hw / 2, (eave + ridge) / 2 + 0.08, len / 2 - 0.25, matGold, rg);
        b.rotation.z = -sd * ang;
      }
      const cf = [];
      for (let i = 0; i <= 10; i++) { const k = i / 10; cf.push(new THREE.Vector3(0, ridge + k * 0.7, len / 2 - 0.25 + k * k * 0.4)); }
      rg.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cf), 16, 0.035, 6, false), matGold));
      // the front: the door in its frame, shuttered windows either side
      const X = K.x1 + 0.005, fr = new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: 0.6 });
      const dw = 0.95, dh = 2.1;
      box(0.1, dh + 0.12, 0.1, X + 0.04, SALA.floor + (dh + 0.12) / 2, KDOOR.z - dw / 2 - 0.05, fr);
      box(0.1, dh + 0.12, 0.1, X + 0.04, SALA.floor + (dh + 0.12) / 2, KDOOR.z + dw / 2 + 0.05, fr);
      box(0.12, 0.12, dw + 0.22, X + 0.04, SALA.floor + dh + 0.06, KDOOR.z, fr);
      const dark = new THREE.Mesh(new THREE.PlaneGeometry(dw, dh), new THREE.MeshBasicMaterial({ color: 0x0c0906 }));
      dark.position.set(X + 0.002, SALA.floor + dh / 2, KDOOR.z); dark.rotation.y = Math.PI / 2; world.add(dark);
      kutiLeaf = new THREE.Group(); kutiLeaf.position.set(X + 0.03, SALA.floor, KDOOR.z - dw / 2); world.add(kutiLeaf);
      const leafM = new THREE.MeshStandardMaterial({ color: 0x7a4626, roughness: 0.55 });
      box(0.045, dh, dw, 0, dh / 2, dw / 2, leafM, kutiLeaf);
      for (const y of [0.55, 1.45]) box(0.02, 0.6, dw - 0.16, 0.03, y, dw / 2, matWoodD, kutiLeaf, false);
      box(0.02, 0.22, 0.5, 0.035, 1.62, dw / 2, new THREE.MeshStandardMaterial({ map: tex(makeYantCloth(THREE, cnv, 'gao', 0.44)), roughness: 0.8 }), kutiLeaf, false);   // v19.1: a Gao Yord, 0.5 x 0.22
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), matGold); knob.position.set(0.05, 1.0, dw - 0.1); kutiLeaf.add(knob);
      for (const wz of [KDOOR.z - 1.75, KDOOR.z + 1.75]) {
        const g = new THREE.Group(); g.position.set(X + 0.02, SALA.floor + 1.55, wz); world.add(g);
        box(0.06, 1.0, 0.9, 0, 0, 0, fr, g, false);
        for (const sd of [-1, 1]) {
          box(0.03, 0.92, 0.4, 0.035, 0, sd * 0.21, leafM, g, false);
          for (let k = 0; k < 6; k++) box(0.01, 0.02, 0.36, 0.055, -0.36 + k * 0.145, sd * 0.21, matWoodD, g, false);
        }
      }
      // the sign over the door, a lamp beside it, and someone's shoes outside
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.3), new THREE.MeshStandardMaterial({ map: tex(makeSignTex(THREE, cnv, 'PRIVATE ROOM · AJARN', '#1f1712', '#e9c46a', 3.7)), roughness: 0.7 }));
      sign.position.set(X + 0.03, SALA.floor + dh + 0.36, KDOOR.z); sign.rotation.y = Math.PI / 2; world.add(sign);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), new THREE.MeshStandardMaterial({ color: 0xfff0d0, emissive: 0xffc070, emissiveIntensity: 0.9, roughness: 0.4 }));
      lamp.position.set(X + 0.2, SALA.floor + 2.05, KDOOR.z + 0.78); world.add(lamp);
      box(0.2, 0.03, 0.03, X + 0.1, SALA.floor + 2.14, KDOOR.z + 0.78, matDark, world, false);        // its bracket
      box(0.02, 0.14, 0.08, X + 0.01, SALA.floor + 2.12, KDOOR.z + 0.78, matDark, world, false);
      const kr = new THREE.Group(); kr.position.set(X + 0.35, 0, KDOOR.z - 0.95); world.add(kr);
      box(0.3, 0.3, 0.7, 0, SALA.floor + 0.15, 0, matWoodL, kr, false);
      for (const dz of [-0.16, 0.16]) slipperPair(kr, 0, SALA.floor + 0.3, dz, Math.PI / 2, dz < 0 ? 0x2c3e66 : 0xb3261e);   // v16.9: Chad's slippers
    }

    /* v18.8 · THE SANGKATHAN SET (Chad: "this replaces the merit set that the
       player gets at the booth ... Replace all the existing generated merit
       set models with this new model, those on the table, and also make sure
       when the player picks it up, it shows this new model"). Every set in the
       chapter is made here — the stall's six, the pile on the monk's dais, the
       one presented, the one in his hands — so his model is put in every one:
       a yellow bucket of robe and necessities under a ribbon-tied wrap
       (tools/prepwess.mjs, 52k triangles), SET_H tall on the group's origin,
       facing +z. The drawn tray stays as the stand-in until it lands (v4.7).
       `after(model)` lets a caller dress the model once it is there (the hand's
       render order). */
    const SET_H = 0.42;
    function mkTray(after) {
      const g = new THREE.Group();
      const old = new THREE.Group(); g.add(old);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.05, 16),
        new THREE.MeshStandardMaterial({ color: 0xb98a3a, roughness: 0.5, metalness: 0.2 }));
      base.position.y = 0.025; old.add(base);
      // a lotus bud, marigolds, three sticks of incense, a candle, an envelope
      const lot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshStandardMaterial({ color: 0xf4b8c8, roughness: 0.6 }));
      lot.scale.set(1, 1.6, 1); lot.position.set(-0.05, 0.11, 0); old.add(lot);
      for (let k = 0; k < 7; k++) {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), new THREE.MeshStandardMaterial({ color: k % 2 ? 0xf2a11a : 0xf6c228, roughness: 0.8 }));
        const a = k / 7 * Math.PI * 2; m.position.set(Math.cos(a) * 0.11, 0.07, Math.sin(a) * 0.11); old.add(m);
      }
      for (let k = 0; k < 3; k++) {
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.26, 4), new THREE.MeshStandardMaterial({ color: 0x9a3b2a }));
        st.position.set(0.05 + k * 0.012, 0.09, -0.04); st.rotation.z = 1.35; old.add(st);
      }
      const cd = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 8), new THREE.MeshStandardMaterial({ color: 0xf3e4b0 }));
      cd.position.set(0.06, 0.09, 0.07); cd.rotation.z = 1.4; old.add(cd);
      const env = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.004, 0.07), new THREE.MeshStandardMaterial({ color: 0xf6f2e8, roughness: 0.8 }));
      env.position.set(0.0, 0.058, 0.085); env.rotation.y = 0.2; old.add(env);
      parseOnce('sangkathan').then(gltf => {
        if (!alive) return;
        const bb = new THREE.Box3().setFromObject(gltf.scene), k = SET_H / (bb.max.y - bb.min.y);
        const m = gltf.scene.clone(true); m.scale.setScalar(k); m.position.y = -bb.min.y * k;
        m.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; } });
        g.add(m); old.visible = false;
        if (after) after(m);
      }).catch(err => { console.warn('sangkathan failed to load', err); ctx.loadFail && ctx.loadFail('sangkathan', err); });
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; } });
      return g;
    }

    /* the mats, in rows facing the altar either side of the runner, and a
       bench along the west wall where men wait who cannot sit on the floor
       for an hour (v16.9: in the temple's hall — two columns west of the
       runner, one east of it, clear of the monk's dais) */
    for (const [mx, mz] of [[-3.7, -4.4], [-2.3, -4.4], [-3.7, -6.3], [-2.3, -6.3], [-3.7, -8.2], [-2.3, -8.2], [2.3, -4.4], [2.3, -6.3]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.6), matMat);
      m.rotation.x = -Math.PI / 2; m.position.set(mx, SALA.floor + 0.012, mz);
      m.receiveShadow = true; world.add(m);
    }
    const BENCH = { x: -4.95, z0: -3.3, z1: -7.0 };
    box(0.5, 0.06, BENCH.z0 - BENCH.z1, BENCH.x, SALA.floor + 0.44, (BENCH.z0 + BENCH.z1) / 2, matWoodL);
    for (const z of [BENCH.z0 - 0.2, BENCH.z1 + 0.2]) solids.push(box(0.44, 0.44, 0.08, BENCH.x, SALA.floor + 0.22, z, matWoodD));
    // the waiting mat glows when it is where the player should go (the zone)
    const zone = mkZone(WAIT.x, WAIT.z); const zoneSeat = mkZone(CUSH.x, DAIS.z + DAIS.d / 2 + 0.55);
    const zoneBless = mkZone(BLESS.x, BLESS.z);          // v16.1: where to kneel before the monk
    // a low table of amulets and water bottles along the east wall (v16.9)
    {
      box(0.5, 0.36, 1.4, 4.8, SALA.floor + 0.18, -5.2, matWoodD);
      for (let i = 0; i < 6; i++) {
        const b = cyl(0.03, 0.03, 0.2, 4.72, SALA.floor + 0.46, -5.7 + i * 0.2, new THREE.MeshStandardMaterial({ color: 0xb8d8e8, transparent: true, opacity: 0.7, roughness: 0.1 }), 8);
        void b;
      }
      solids.push(hid(box(0.5, 0.36, 1.4, 4.8, SALA.floor + 0.18, -5.2, matWoodD, world, false)));
    }

    /* ------------------------------------------------ the steps and the shoes
       A wooden rack at the foot of the steps with a dozen pairs on it and more
       on the paving beside it, and the sign every temple has. */
    const myShoes = new THREE.Group(); world.add(myShoes);
    {
      const g = new THREE.Group(); g.position.set(RACK.x, 0, RACK.z); g.rotation.y = 0; world.add(g);
      for (const y of [0.05, 0.32, 0.6]) box(1.5, 0.04, 0.36, 0, y, 0, matWoodL, g);
      for (const s of [-1, 1]) for (const z of [-0.16, 0.16]) box(0.05, 0.75, 0.05, s * 0.73, 0.37, z, matWoodD, g);
      /* v16.9: Chad's slippers, a colour a pair (slipperPair) — ten on the
         rack's two lower shelves, and five kicked off on the paving beside it */
      for (let i = 0; i < 10; i++) slipperPair(g, -0.58 + (i % 5) * 0.29, i < 5 ? 0.07 : 0.34, 0, (hash(i, 6) - 0.5) * 0.12, SLIP_PAL[(i * 5) % SLIP_PAL.length]);
      for (let i = 0; i < 5; i++) slipperPair(g, -1.3 - (i % 3) * 0.45, 0, 0.35 + Math.floor(i / 3) * 0.5 + (i % 2) * 0.12, (hash(i, 4) - 0.5) * 2.2, SLIP_PAL[(i * 7 + 3) % SLIP_PAL.length], true);
      solids.push(hid(box(1.5, 0.75, 0.4, RACK.x, 0.37, RACK.z, matWoodL, world, false)));
      // the sign, on a post
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.5),
        new THREE.MeshStandardMaterial({ map: tex(makeShoeSign(THREE, cnv)), roughness: 0.7 }));
      sg.position.set(RACK.x + 1.05, 1.35, RACK.z + 0.05); world.add(sg);
      box(0.06, 1.3, 0.06, RACK.x + 1.05, 0.65, RACK.z, matWoodD);
      box(0.96, 0.56, 0.03, RACK.x + 1.05, 1.35, RACK.z + 0.03, matWoodD);
      // HIS pair, which appears on the rack when he takes them off
      slipperPair(myShoes, 0.0, 0.62, 0.02, 0, 0x2a2622);
      myShoes.position.set(RACK.x + 0.35, 0, RACK.z); myShoes.visible = false;
      plantSlippers();                                   // every pair recorded by now (the kuti's came first)
    }

    /* ------------------------------------------------------ the offering stall
       A wooden stall with a striped awning on the west side of the path:
       trays of offering sets, garlands hanging from the awning, bundles of
       incense and candles, a cooler box, and the auntie behind it. */
    const stallTrays = [];
    {
      const g = new THREE.Group(); g.position.set(STALL.x, 0, STALL.z); g.rotation.y = Math.PI / 2; world.add(g);
      // local: +z is toward the path (world +x)
      box(3.2, 0.9, 0.9, 0, 0.45, 0, matWoodL, g);
      box(3.3, 0.06, 1.0, 0, 0.93, 0, matWoodD, g);
      for (const x of [-1.55, 1.55]) for (const z of [-0.45, 0.45]) box(0.08, 2.5, 0.08, x, 1.25, z, matWoodD, g);
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.7),
        new THREE.MeshStandardMaterial({ map: tex(makeStripes(THREE, cnv)), roughness: 0.85, side: THREE.DoubleSide }));
      aw.rotation.x = -Math.PI / 2 + 0.32; aw.position.set(0, 2.45, 0.35); aw.castShadow = !LOW; g.add(aw);
      // the trays of sets along the counter
      for (let i = 0; i < 6; i++) {
        const t = mkTray(); t.position.set(-1.25 + i * 0.5, 0.96, 0.18 - (i % 2) * 0.22); g.add(t); stallTrays.push(t);
      }
      // garlands hanging from the awning's front edge
      for (let i = 0; i < 7; i++) {
        const pts = [];
        const x0 = -1.5 + i * 0.5;
        for (let k = 0; k <= 10; k++) { const t = k / 10; pts.push(new THREE.Vector3(x0 + Math.sin(t * Math.PI) * 0.03, 2.12 - t * 0.38, 0.9)); }
        const col = [0xf6c228, 0xf5f0de, 0xf2a11a][i % 3];
        /* a string of flower beads, jasmine and marigold, not a tube: a tube
           this thick read as a row of bananas from the path (CP2) */
        const bm = new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 });
        const curve = new THREE.CatmullRomCurve3(pts);
        for (let k = 0; k <= 12; k++) {
          const bead = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 4), bm);
          bead.position.copy(curve.getPoint(k / 12)); g.add(bead);
        }
        // a tassel of a rose at the foot of each
        const tas = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshStandardMaterial({ color: 0xc8243a, roughness: 0.7 }));
        tas.position.copy(pts[pts.length - 1]); g.add(tas);
      }
      // incense bundles, candle boxes, the cooler, and a small price board
      for (let i = 0; i < 4; i++) {
        const b = cyl(0.04, 0.04, 0.32, -1.3 + i * 0.16, 1.12, -0.32, new THREE.MeshStandardMaterial({ color: 0xa23a22, roughness: 0.8 }), 8, g);
        void b;
      }
      box(0.5, 0.36, 0.34, 1.9, 0.18, 0.1, new THREE.MeshStandardMaterial({ color: 0x2d6fb0, roughness: 0.5 }), g);
      box(0.52, 0.06, 0.36, 1.9, 0.38, 0.1, matWhite, g);
      const pb = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.42),
        new THREE.MeshStandardMaterial({ map: tex(makePriceBoard(THREE, cnv)), roughness: 0.8 }));
      pb.position.set(1.2, 1.25, 0.47); g.add(pb);
      solids.push(hid(box(3.3, 0.9, 1.0, STALL.x, 0.45, STALL.z, matWoodL, world, false)));
      solids[solids.length - 1].rotation.y = Math.PI / 2;
    }

    /* ----------------------------------------------- the courtyard's east side
       The bodhi tree in its raised round planter with coloured cloths tied
       round it; the spirit house on its post by the gate; and across the east wall, the ubosot's long white
       flank with its gold windows and stacked roof. */
    {
      cyl(1.85, 1.95, 0.55, BODHI.x, 0.275, BODHI.z, matWhite, 28);
      /* v16.4: the rim is a RING — as a full disc it lay over the soil like a
         lid (photographed, CP2) */
      { const rim = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.07, 8, 48), matGold); rim.rotation.x = -Math.PI / 2; rim.position.set(BODHI.x, 0.57, BODHI.z); world.add(rim); }
      const soil = new THREE.Mesh(new THREE.CircleGeometry(1.8, 28), new THREE.MeshStandardMaterial({ color: 0x5a4632, roughness: 1 }));
      soil.rotation.x = -Math.PI / 2; soil.position.set(BODHI.x, 0.56, BODHI.z); world.add(soil);
      /* the tree is the kit's biggest kind (its own trunk); what devotees
         leave round it sits on the planter's rim: garlands and small figures */
      for (let i = 0; i < 9; i++) {
        const a = i / 9 * Math.PI * 2 + 0.3;
        const gm = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.02, 6, 14),
          new THREE.MeshStandardMaterial({ color: [0xf6c228, 0xf5f0de, 0xf2a11a][i % 3], roughness: 0.8 }));
        gm.rotation.x = Math.PI / 2; gm.position.set(BODHI.x + Math.cos(a) * 1.82, 0.64, BODHI.z + Math.sin(a) * 1.82); world.add(gm);
      }
      solids.push(cyl(1.95, 1.95, 1.0, BODHI.x, 0.5, BODHI.z, matWhite, 16));
      solids[solids.length - 1].visible = false;
    }
    // THE SPIRIT HOUSE on its post, by the east side of the gate
    const SPIRIT = { x: 5.4, z: 12.4 };
    {
      const g = new THREE.Group(); g.position.set(SPIRIT.x, 0, SPIRIT.z); g.rotation.y = Math.PI * 0.85; world.add(g);
      cyl(0.12, 0.14, 1.35, 0, 0.67, 0, matWhite, 10, g);
      box(0.9, 0.06, 0.9, 0, 1.36, 0, matGold, g);
      box(0.56, 0.5, 0.5, 0, 1.64, 0, matRed, g);
      for (const s of [-1, 1]) { const r = box(0.7, 0.04, 0.42, 0, 2.02, s * 0.14, matGold, g); r.rotation.x = s * 0.6; }
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.45, 8), matGold); sp.position.set(0, 2.35, 0); g.add(sp);
      box(0.22, 0.3, 0.02, 0, 1.6, 0.26, matDark, g);
      // what people leave: red drinks with straws, a garland, figurines
      for (let i = 0; i < 3; i++) {
        cyl(0.025, 0.025, 0.14, -0.3 + i * 0.1, 1.46, 0.36, new THREE.MeshStandardMaterial({ color: 0xd21f2a, roughness: 0.3, transparent: true, opacity: 0.85 }), 8, g);
        cyl(0.003, 0.003, 0.12, -0.3 + i * 0.1 + 0.01, 1.56, 0.36, matWhite, 3, g);
      }
      const gar = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 6, 16), new THREE.MeshStandardMaterial({ color: 0xf6c228, roughness: 0.8 }));
      gar.position.set(0.25, 1.44, 0.34); gar.rotation.x = Math.PI / 2; g.add(gar);
      solids.push(cyl(0.3, 0.3, 1.4, SPIRIT.x, 0.7, SPIRIT.z, matWhite, 8));
      solids[solids.length - 1].visible = false;
      /* v16.6: the pack's spirit house, carved teak on its post, in the
         primitive's place and facing the same way; and at its foot what
         people really leave there — a row of small rooster figurines */
      thai('spirit', SPIRIT.x, 0, SPIRIT.z, { s: 1.2, ry: Math.PI * 0.85, hide: [g] });
      const foot = new THREE.Group(); foot.position.set(SPIRIT.x, 0, SPIRIT.z); foot.rotation.y = Math.PI * 0.85; world.add(foot);
      for (let i = 0; i < 4; i++) thai('rooster', -0.33 + i * 0.22, 0, 0.5 + (i % 2) * 0.1, { s: 0.26, ry: 1.3 - i * 0.2, parent: foot, cast: false });
    }
    /* v17.3: the stray dog that slept here is gone (Chad: "Remove this dog") */

    /* THE UBOSOT — the ordination hall. Only its west flank is ever seen, over
       the east wall: white walls on a stepped base, tall pointed windows with
       gold frames and red shutters, the stacked red-and-green roof, the gables
       at both ends with their chofa. The monks are chanting in it. */
    {
      const L = UBO.z1 - UBO.z0, cz = (UBO.z0 + UBO.z1) / 2, cx = (UBO.x0 + UBO.x1) / 2, W = UBO.x1 - UBO.x0;
      box(W + 1.0, 0.7, L + 1.0, cx, 0.35, cz, matStone, world, false);
      const body = box(W, 5.4, L, cx, 3.4, cz, matWall); walls.push(body);
      const winTex = tex(makeUboWindow(THREE, cnv));
      const wm = new THREE.MeshStandardMaterial({ map: winTex, roughness: 0.6, emissive: 0x201004, emissiveIntensity: 0.3 });
      for (let i = 0; i < 5; i++) {
        const w = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.6), wm);
        w.position.set(UBO.x0 - 0.01, 3.1, UBO.z0 + 1.7 + i * (L - 3.4) / 4); w.rotation.y = -Math.PI / 2; world.add(w);
      }
      const uboFins = [];
      /* two tiers of roof, ridge along z, and the gables at the north and south ends.
         v17.5 (Chad: "Look at the roof of the other building, fix it"): the roof
         SITS ON THE WALLS now. It used to start at the wall top's height out at
         the eave, so where it crossed the wall it stood 0.8 m above it, with open
         sky between, and each slope was a zero-thickness sheet that vanished
         when seen edge-on from the courtyard. The lower tier's eave is solved so
         its slope meets the wall top; each slope is a slab with a dark wooden
         underside; the upper tier rests on the lower one over a short white
         band, as a stacked Lanna roof does. */
      const WALL_TOP = 6.1, soffit = new THREE.MeshStandardMaterial({ color: 0x4a2c1a, roughness: 0.85 });
      let lowerY = null;                         // the lower tier's surface height at a given half-width
      for (let t = 0; t < 2; t++) {
        const ridge = 10.4 + t * 1.4, hw = W / 2 + 1.2 - t * 1.5, zz0 = UBO.z0 - 0.9 + t * 1.6, zz1 = UBO.z1 + 0.9 - t * 1.6;
        const over = hw - W / 2;
        const eave = t === 0 ? (WALL_TOP + 0.08 - over * ridge / hw) / (1 - over / hw)   // the slope crosses the wall at its top
                             : lowerY(hw) + 0.6;                                          // the upper tier over a 0.6 m band
        const rise = ridge - eave, slope = Math.hypot(rise, hw), ang = Math.atan2(rise, hw);
        const tile = t ? matTile2 : matTile;
        for (const s of [-1, 1]) {
          // a slab, not a sheet: tiles on top, wood under, a gilt edge round it
          const p = new THREE.Mesh(new THREE.BoxGeometry(slope, 0.14, zz1 - zz0), [matGold, matGold, tile, soffit, matGold, matGold]);
          p.rotation.z = -s * ang;               // tilted about the RIDGE (z)
          p.position.set(cx + s * hw / 2, (eave + ridge) / 2 - 0.07 / Math.cos(ang), (zz0 + zz1) / 2);
          p.castShadow = !LOW; p.receiveShadow = true; world.add(p);
          if (t === 1) {
            // the band between the tiers, from under the lower slope up to under this one
            const dx = hw - 0.45, y0 = lowerY(dx) - 0.15, y1 = eave + 0.45 * Math.tan(ang) - 0.1;
            box(0.12, y1 - y0, zz1 - zz0 - 0.4, cx + s * dx, (y0 + y1) / 2, (zz0 + zz1) / 2, matWall);
          }
        }
        if (t === 0) { const e0 = eave, r0 = ridge, h0 = hw; lowerY = (d) => e0 + (h0 - d) * (r0 - e0) / h0; }
        box(0.2, 0.22, zz1 - zz0, cx, ridge + 0.06, (zz0 + zz1) / 2, matGold);
        for (const zz of [zz0, zz1]) {
          const tri = new THREE.Shape();
          tri.moveTo(-hw * 0.95, 0); tri.lineTo(hw * 0.95, 0); tri.lineTo(0, rise * 0.95); tri.closePath();
          const gb = new THREE.Mesh(new THREE.ShapeGeometry(tri), matGoldC);
          gb.position.set(cx, eave, zz); if (zz === zz0) gb.rotation.y = Math.PI; world.add(gb);
          /* v16.4: the naga blades up its edges (the south end faces the courtyard) */
          /* the south gable's edges: a gold bargeboard and the naga blades on
             it — without the board the blades floated over the bare roof edge
             (Chad's screenshot: "Look at the floating elements") */
          if (zz === zz1) for (const s of [-1, 1]) {
            const b = box(slope + 0.35, 0.22, 0.12, cx + s * hw / 2, (eave + ridge) / 2 + 0.1, zz + 0.06, matGold);
            b.rotation.z = -s * ang;
            nagaEdge(uboFins, cx + s * (hw + 0.1), eave + 0.05, cx, ridge + 0.15, zz + 0.06, s);
          }
          const cf = [];
          for (let i = 0; i <= 10; i++) { const k = i / 10; cf.push(new THREE.Vector3(cx, ridge + k * 1.2, zz + (zz === zz0 ? -1 : 1) * k * k * 0.7)); }
          world.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cf), 16, 0.07, 6, false), matGold));
        }
      }
      finMesh(uboFins);
    }

    /* the lanterns, strung from the stall's awning across to the sala's corner */
    {
      const pts = [new THREE.Vector3(-8.4, 2.6, 3.2), new THREE.Vector3(-10.62, 3.05, -3.82)];   // v16.9: to the bell tower (the sala's corner is gone)
      // v16.3: yellow, white and saffron Lanna lanterns — the round red ones read as a Chinese temple
      const lms = [0xf2c230, 0xf3ecdc, 0xe8912a].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, emissive: c, emissiveIntensity: 0.12 }));
      for (let i = 0; i <= 5; i++) {
        const k = i / 5, p = pts[0].clone().lerp(pts[1], k); p.y -= Math.sin(k * Math.PI) * 0.35;
        const l = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), lms[i % 3]); l.scale.set(1, 1.2, 1); l.position.copy(p); world.add(l);
      }
    }
    // THE BELL TOWER: four posts and a little tiered roof, the bell hanging in it
    const BELL = { x: -11.4, z: -4.6 };
    {
      for (const dx of [-0.8, 0.8]) for (const dz of [-0.8, 0.8]) solids.push(cyl(0.1, 0.1, 3.2, BELL.x + dx, 1.6, BELL.z + dz, matWhite, 10));
      box(2.0, 0.1, 2.0, BELL.x, 3.25, BELL.z, matGold);
      for (let i = 0; i < 2; i++) {
        for (const s of [-1, 1]) { const r = box(2.4 - i * 0.8, 0.06, 1.4 - i * 0.4, BELL.x, 3.7 + i * 0.55, BELL.z + s * 0.45, i ? matTile2 : matTile); r.rotation.x = s * 0.65; }
      }
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 0.7, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0x8a6a2a, roughness: 0.35, metalness: 0.6, side: THREE.DoubleSide }));
      bell.position.set(BELL.x, 2.6, BELL.z); world.add(bell);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), bell.material);
      cap.position.set(BELL.x, 2.95, BELL.z); world.add(cap);
      box(1.7, 0.08, 0.08, BELL.x, 3.15, BELL.z, matWoodD);
    }
    /* the bowls of lotus along the temple's base and the path (v17.1, Chad:
       "Remove all of these green/pink plants you created ... Replace with the
       lotus model from the asset pack" — the potted bougainvillea, a ball of
       green with pink spheres, is gone; the kit's footed lotus bowl stands in
       each spot, its blocker the pot's) */
    {
      for (const [x, z] of [[-4.4, 0.95], [-6.2, 0.95], [4.4, 0.95], [6.2, 0.95], [-2.8, 8.6], [2.8, 8.6]]) {
        thai('lotusbowl', x, 0, z, { s: 0.72, ry: x * 1.7 + z });
        solids.push(hid(cyl(0.36, 0.36, 0.6, x, 0.3, z, matProxy, 8)));
      }
    }

    /* ------------------------------------------------ v16.4 · THE CHEDI
       White and bell-shaped on three stepped terraces, a ring of lotus
       mouldings, a square harmika, and a gold spire of stacked rings to a
       point at 25 m — outside the west wall, so from the gate it rises clear
       of the sala on the left, and from the stall it stands over the wall. */
    {
      const g = new THREE.Group(); g.position.set(CHEDI.x, 0, CHEDI.z); world.add(g);
      let y = 0;
      for (const [w, h] of [[12, 1.0], [10, 1.0], [8, 1.0]]) {
        box(w, h, w, 0, y + h / 2, 0, matWhite, g); box(w + 0.1, 0.08, w + 0.1, 0, y + h, 0, matGold, g); y += h;
      }
      for (const [r0, h] of [[3.5, 0.6], [3.15, 0.55], [2.85, 0.5]]) {
        cyl(r0, r0 + 0.1, h, 0, y + h / 2, 0, matWhite, 32, g); cyl(r0 + 0.12, r0 + 0.12, 0.08, 0, y + h, 0, matGold, 32, g); y += h;
      }
      const bellPts = [[3.2, 0], [3.25, 0.4], [3.1, 1.6], [2.8, 2.8], [2.3, 3.9], [1.6, 4.8], [1.05, 5.4], [0.75, 5.8], [0, 5.9]].map(([a, b2]) => new THREE.Vector2(a, b2));
      const bell = new THREE.Mesh(new THREE.LatheGeometry(bellPts, 40), matWhite);
      bell.position.y = y; bell.castShadow = !LOW; bell.receiveShadow = true; g.add(bell);
      box(3.5, 0.12, 3.5, 0, y + 0.06, 0, matGold, g);                       // a gold band where the bell sits
      y += 5.6;
      box(1.9, 1.0, 1.9, 0, y + 0.5, 0, matWhite, g); box(2.1, 0.1, 2.1, 0, y + 1.0, 0, matGold, g); y += 1.05;
      for (let i = 0; i < 9; i++) { const rr = 0.85 - i * 0.07; cyl(rr, rr + 0.05, 0.4, 0, y + 0.2, 0, matGold, 20, g); y += 0.42; }
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.22, 5.2, 16), matGold);
      spire.position.y = y + 2.6; spire.castShadow = !LOW; g.add(spire);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), matGold); ball.position.y = y + 5.35; g.add(ball);
      g.userData.top = y + 5.5;
    }

    /* ----------------------------------------- v16.4 · THE COURTYARD GROUND
       The path of big pale slabs from the gate to the steps, stone kerbs
       along it, grass verges under the walls, and glazed jars of lotus. */
    {
      const pathTex = tex(makeSlabs(THREE, cnv));
      const pm = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 14.6), new THREE.MeshStandardMaterial({ map: pathTex, roughness: 0.85 }));
      pm.rotation.x = -Math.PI / 2; pm.position.set(0, 0.008, 7.6); pm.receiveShadow = true; world.add(pm);
      pathTex.repeat.set(2, 11);
      for (const sx of [-1.36, 1.36]) box(0.12, 0.05, 14.6, sx, 0.025, 7.6, matStone, world, false);
      // grass verges under the walls (the texture's density matched to the ground's)
      const verge = (w, d, x, z) => {
        const geo = new THREE.PlaneGeometry(w, d), uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 260 * 46 / 46, uv.getY(i) * d / 260);
        uv.needsUpdate = true;
        const m = new THREE.Mesh(geo, matGrass); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.009, z); m.receiveShadow = true; world.add(m);
        const ax = w < d;
        box(ax ? 0.1 : w, 0.06, ax ? d : 0.1, ax ? x + (x < 0 ? w / 2 : -w / 2) : x, 0.03, ax ? z : z + (z < 0 ? d / 2 : -d / 2), matStone, world, false);
      };
      verge(1.1, 37.1, -14.27, -4.25);          // the west wall (v16.9: to the moved north wall)
      verge(10.9, 1.1, -8.95, 14.27);           // the south wall, west of the gate
      verge(6.0, 1.1, 5.8, 14.27);              // the south wall, east of the gate (to the spirit house)
      verge(14.2, 1.1, 0.0, -22.77);            // the north wall, behind the temple (v16.9: moved back with it)
      // the lotus jars: glazed, a pad of leaves, two flowers and a bud
      const glaze = new THREE.MeshStandardMaterial({ color: 0x8aa89c, roughness: 0.22, metalness: 0.05 });   // celadon: a dark glaze read as a black blob (CP2)
      const water = new THREE.MeshStandardMaterial({ color: 0x3a4a3a, roughness: 0.1, metalness: 0.2 });
      const pad = new THREE.MeshStandardMaterial({ color: 0x4f7a3a, roughness: 0.7, side: THREE.DoubleSide });
      const petal = new THREE.MeshStandardMaterial({ color: 0xf0a6bf, roughness: 0.6 });
      const jarPts = [[0, 0], [0.34, 0.02], [0.5, 0.25], [0.55, 0.5], [0.46, 0.74], [0.4, 0.8], [0.44, 0.84]].map(([a, b2]) => new THREE.Vector2(a, b2));
      const jarGeo = new THREE.LatheGeometry(jarPts, 20);
      // an open lotus: a cup of petals, pointed, flaring out
      const lotusGeo = new THREE.LatheGeometry([[0, 0], [0.03, 0.01], [0.07, 0.05], [0.1, 0.1], [0.11, 0.13]].map(([a, b2]) => new THREE.Vector2(a, b2)), 8);
      for (const [jx, jz] of [[-4.2, 6.2], [-4.2, 10.2], [3.9, 10.3]]) {
        const j = new THREE.Mesh(jarGeo, glaze); j.position.set(jx, 0, jz); j.castShadow = !LOW; j.receiveShadow = true; world.add(j);
        const w = new THREE.Mesh(new THREE.CircleGeometry(0.4, 20), water); w.rotation.x = -Math.PI / 2; w.position.set(jx, 0.76, jz); world.add(w);
        const jar = [j, w];
        for (let k = 0; k < 4; k++) {
          const a = k * 1.7 + jx, lp = new THREE.Mesh(new THREE.CircleGeometry(0.14, 12, 0.3, Math.PI * 2 - 0.6), pad);
          lp.rotation.x = -Math.PI / 2; lp.position.set(jx + Math.cos(a) * 0.2, 0.775, jz + Math.sin(a) * 0.2); world.add(lp); jar.push(lp);
        }
        for (let k = 0; k < 3; k++) {
          const a = k * 2.2 + jz, fx = jx + Math.cos(a) * 0.12, fz = jz + Math.sin(a) * 0.12, h = 0.25 + k * 0.12;
          jar.push(cyl(0.008, 0.008, h, fx, 0.76 + h / 2, fz, matGreen, 4));
          const fl = new THREE.Mesh(k === 2 ? new THREE.SphereGeometry(0.05, 8, 6) : lotusGeo, petal);
          if (k === 2) fl.scale.set(1, 1.6, 1);
          fl.position.set(fx, 0.76 + h, fz); world.add(fl); jar.push(fl);
        }
        // v16.6: the pack's footed lotus bowl, the same footprint (1.0 m)
        thai('lotusbowl', jx, 0, jz, { s: 1.0, ry: jx + jz, hide: jar });
        solids.push(hid(cyl(0.55, 0.55, 0.9, jx, 0.45, jz, matStone, 8)));
      }
    }

    /* ----------------------------------------- v16.4 · THE BUDDHA GALLERY
       A covered gallery against the west wall (a phra rabiang): a white
       plinth, a blue-green glass backing, six seated gold Buddhas facing the
       courtyard, a candle before each, a lean-to tiled roof on white posts. */
    {
      const cz = (GAL.z0 + GAL.z1) / 2, L = GAL.z1 - GAL.z0, D = GAL.x1 - GAL.x0;
      box(D, 0.6, L, GAL.x0 + D / 2, 0.3, cz, matWhite);
      box(D + 0.06, 0.05, L + 0.06, GAL.x0 + D / 2, 0.62, cz, matGold);
      /* the backing stands IN FRONT of the wall's piers (they cut it in two, CP2):
         blue glass with a gold pointed niche behind each image */
      const back = new THREE.MeshStandardMaterial({ map: tex(makeNiches(THREE, cnv)), roughness: 0.4, metalness: 0.15 });
      const bp = new THREE.Mesh(new THREE.PlaneGeometry(L, 1.9), back);
      bp.rotation.y = Math.PI / 2; bp.position.set(-14.66, 1.55, cz); world.add(bp);
      box(0.06, 0.06, L, -14.64, 2.5, cz, matGold, world, false);
      const n = 6;
      for (let i = 0; i < n; i++) {
        const z = GAL.z0 + 0.45 + i * (L - 0.9) / (n - 1);
        const b = mkBuddha(GAL.x0 + 0.46, 0.62, z, 0.34); b.rotation.y = Math.PI / 2;
        thai('buddha', GAL.x0 + 0.46, 0.62, z, { s: 1.2, ry: Math.PI / 2, tint: GOLD_T, glow: 0.12, hide: [b] });   // v16.6
        cyl(0.016, 0.016, 0.1, GAL.x1 - 0.12, 0.68, z, new THREE.MeshStandardMaterial({ color: 0xf3e4b0, roughness: 0.6 }), 6);
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 5),
          new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: 0.95, fog: false }));
        fl.scale.set(1, 1.8, 1); fl.position.set(GAL.x1 - 0.12, 0.76, z); world.add(fl); candles.push(fl);
      }
      // the roof: a lean-to of tiles from over the wall down to the posts
      const x0 = GAL.x0 - 0.1, x1 = GAL.x1 + 0.55, y0 = 3.15, y1 = 2.55, run = x1 - x0, sl = Math.hypot(run, y0 - y1);
      const rf = new THREE.Mesh(new THREE.PlaneGeometry(sl, L + 0.8), matTile);
      rf.rotation.order = 'ZYX'; rf.rotation.x = -Math.PI / 2; rf.rotation.z = -Math.atan2(y0 - y1, run);
      rf.position.set((x0 + x1) / 2, (y0 + y1) / 2, cz); rf.castShadow = !LOW; world.add(rf);
      const un = new THREE.Mesh(new THREE.PlaneGeometry(sl, L + 0.8), matCeilP); un.rotation.copy(rf.rotation);
      un.position.copy(rf.position); un.position.y -= 0.05; world.add(un);
      box(0.08, 0.1, L + 0.8, x1, y1 - 0.02, cz, matGold);
      box(0.1, y0 - 2.4, L + 0.8, GAL.x0 - 0.04, (y0 + 2.4) / 2, cz, matWhite);   // its back wall, up to the roof (no gap over the compound wall)
      for (const z of [GAL.z0 - 0.3, cz, GAL.z1 + 0.3]) solids.push(cyl(0.08, 0.09, y1, GAL.x1 + 0.45, y1 / 2, z, matWhite, 10));
      solids.push(hid(box(D, 1.2, L, GAL.x0 + D / 2, 0.6, cz, matStone, world, false)));
    }

    /* ---------------------------------------------------- v16.4 · BELLS
       Small gold bells with leaf clappers along every eave, swinging in
       dressTick(). (The flagpoles went at Chad's word — "Remove the flags,
       there are no flags in temples" — and the long Lanna banners after them:
       "Remove all of these long colourful banners ... Thai temples dont
       usually have this". `tungs` is left holding the bodhi cloth's tail.) */
    const tungs = [], bellHang = [];
    {
      // the bells: where they hang, along the eaves
      for (const sx of [-1, 1]) {
        /* v16.9: under the temple's side eaves (measured on the placed model:
           the lower roof's edge at x ±8.0, 6.76 m, from z −0.5 to −17.5) */
        for (let z = -1.0; z > -17.2; z -= 1.35) bellHang.push(new THREE.Vector3(sx * 7.95, 6.66, z));
      }
      for (const z of [GAL.z0, (GAL.z0 + GAL.z1) / 2, GAL.z1]) bellHang.push(new THREE.Vector3(GAL.x1 + 0.55, 2.5, z));
    }
    const bellG = new THREE.LatheGeometry([[0, 0.09], [0.005, 0.09], [0.005, 0.0], [0.03, -0.005], [0.045, -0.04], [0.06, -0.1], [0.064, -0.11], [0, -0.11]].map(([a, b2]) => new THREE.Vector2(a, b2)), 10);
    const leafG = new THREE.PlaneGeometry(0.09, 0.13); leafG.translate(0, -0.22, 0);
    const matLeaf = new THREE.MeshStandardMaterial({ color: 0xd9a63c, roughness: 0.35, metalness: 0.45, side: THREE.DoubleSide, emissive: 0x3a2406, emissiveIntensity: 0.5 });
    const bellIM = new THREE.InstancedMesh(bellG, matGold, bellHang.length);
    const leafIM = new THREE.InstancedMesh(leafG, matLeaf, bellHang.length);
    for (const im of [bellIM, leafIM]) { im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.frustumCulled = false; world.add(im); }

    /* ---------------------------------------- v16.4 · THE BODHI'S CLOTHS
       Coloured cloths wound round the trunk the way Thai temples do, a
       tail hanging from the knot, and small offerings on the soil */
    {
      const cols = [0xe8912a, 0xe06a9a, 0xd8a12a, 0xf2c230, 0xf3ecdc];   // v17.3: saffron, not green
      for (let i = 0; i < 5; i++) {
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.3, 0.13, 24, 1, true),
          new THREE.MeshStandardMaterial({ color: cols[i], roughness: 0.85, side: THREE.DoubleSide }));
        band.position.set(BODHI.x, 1.0 + i * 0.13, BODHI.z); band.rotation.z = (i % 2 ? 1 : -1) * 0.04; world.add(band);
      }
      const tail = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.62), new THREE.MeshStandardMaterial({ color: 0xe06a9a, roughness: 0.85, side: THREE.DoubleSide }));
      tail.position.set(BODHI.x - 0.2, 0.98, BODHI.z + 0.22); tail.rotation.set(0.15, -0.8, 0.1); world.add(tail);
      tungs.push({ m: tail, ph: 3.1, tail: true });
      // and a small bowl of lotus on the soil (v17.1: the kit's, in place of three pink spheres)
      thai('lotusbowl', BODHI.x + 0.5, 0.56, BODHI.z + 0.6, { s: 0.28, ry: 0.6 });
    }

    /* ---------------------------------------- v16.6 · THE GARDEN, FROM THE KIT
       What grows under a wat's walls — banana, traveller's palm, elephant ear,
       fern, a clipped hedge — in the grass verges where nothing stood; the
       big earthen water jars by the gate and at the kuti; two roosters loose
       in the courtyard; a stack of floor cushions against the sala's east
       rail. A plant with a TRUNK brings a thin blocker for the trunk only (a
       leaf you walk into is a leaf; a trunk you walk through is a bug); a jar
       brings one its own size. */
    {
      /* v17.1, Chad: "Why are there so many plant types all over? Just
         standardize everything to use the same shortest bush all over the
         temple grounds" — every spot is the kit's clipped hedge now (1.0 m, the
         shortest bush in the pack), its long side laid along the wall it
         stands against (the hedge is 2.2 m along its own z) */
      const ALONG_X = Math.PI / 2, ALONG_Z = 0;
      const P = [
        // the south wall, west of the gate
        [-12.6, 14.15, ALONG_X], [-10.4, 14.15, ALONG_X], [-8.0, 14.15, ALONG_X], [-5.8, 14.15, ALONG_X],
        // the south wall, east of the gate
        [3.9, 14.3, ALONG_X], [7.9, 14.2, ALONG_X],
        // the west wall
        [-14.2, 4.2, ALONG_Z], [-14.2, 7.4, ALONG_Z], [-14.2, 10.6, ALONG_Z], [-14.2, 12.9, ALONG_Z], [-14.2, -4.7, ALONG_Z],
        // between the sala and the ubosot's flank
        [9.4, -10.4, ALONG_Z], [9.4, -6.6, ALONG_Z], [9.4, -2.6, ALONG_Z],
      ];
      for (const [x, z, ry] of P) thai('hedge', x, 0, z, { s: 0.9, ry });
      // the water jars: a big glazed ong by the gate with two clay pots, and two at the kuti
      thai('waterjar', -2.4, 0, 12.95, { s: 1.0, ry: 0.4, block: [0.6, 1.1] });
      thai('claypot', -3.55, 0, 13.35, { s: 0.9, block: [0.3, 0.7] });
      thai('claypot2', 2.75, 0, 13.3, { s: 0.85, ry: 1.2, block: [0.32, 0.7] });
      thai('claypot2', -12.2, 0, WALK.z - 2.3, { s: 0.9, ry: 2.1, block: [0.33, 0.75] });   // (v16.9: beside the kuti, clear of the walkway's base)
      thai('claypot', -12.15, 0, WALK.z + 1.4, { s: 0.9, ry: 0.6, block: [0.3, 0.7] });
      // two roosters, loose
      thai('rooster', BODHI.x - 3.4, 0, BODHI.z + 3.0, { s: 0.62, ry: 2.2 });
      thai('rooster', -7.2, 0, 9.6, { s: 0.58, ry: -0.8 });
      // floor cushions stacked against the sala's east rail, and a triangle one
      // (v16.9: inside the temple, against its east wall by the door)
      thai('cush6', 4.8, SALA.floor, -3.3, { s: 1.0, ry: 0.2, block: [0.32, 0.5] });
      thai('cush4', 4.8, SALA.floor, -3.95, { s: 1.0, ry: -0.3, block: [0.3, 0.4] });
      thai('cushtri', 4.85, SALA.floor, -6.6, { s: 0.55, ry: -Math.PI / 2, block: [0.32, 0.5] });
    }

    /* (v16.4 · the incense urn on the axis — pot, sticks, smoke, candles and
       its stone base — was built and taken out at Chad's word: "Remove this
       incense burner and the candles, and the square platform".) */

    /* ---------------------------------------------- v16.4 · MARIGOLDS
       Strings of marigold and jasmine (v16.7: no longer on the naga), a
       hanging strand on the front pillars and the porch posts, and one
       along the altar's new front step. One instanced mesh of beads. */
    {
      const beads = [], bcol = [];
      const O = new THREE.Color(0xf2a11a), Y = new THREE.Color(0xf6c228), W = new THREE.Color(0xf5f0de);
      const string = (pts, n, pal) => {
        const cv = new THREE.CatmullRomCurve3(pts);
        for (let k = 0; k <= n; k++) { beads.push(cv.getPoint(k / n)); bcol.push(pal[k % pal.length]); }
      };
      /* v16.7: no swag on the naga's neck any more (Chad: "has something
         hung around its neck, remove that thing") */
      /* v16.9: on the temple's two columns either side of the door (the old
         sala's four front pillars and its porch posts are gone) */
      for (const px of [-1.8, 2.0]) string([new THREE.Vector3(px, SALA.floor + 2.5, -0.82), new THREE.Vector3(px + 0.02, SALA.floor + 2.0, -0.82), new THREE.Vector3(px, SALA.floor + 1.55, -0.82)], 22, [O, Y, O, W]);
      string([new THREE.Vector3(ALT.x - 1.9, SALA.floor + 0.3, ALT.z + 1.42), new THREE.Vector3(ALT.x, SALA.floor + 0.18, ALT.z + 1.46), new THREE.Vector3(ALT.x + 1.9, SALA.floor + 0.3, ALT.z + 1.42)], 40, [O, Y]);
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.028, 6, 5), new THREE.MeshStandardMaterial({ roughness: 0.85 }), beads.length);
      const d = new THREE.Object3D();
      beads.forEach((p, i) => { d.position.copy(p); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, bcol[i]); });
      im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; im.computeBoundingSphere(); world.add(im);
    }

    /* ---------------------------------------- v16.4 · THE ALTAR, FULLER
       A low front step with a row of candles, tiered gold umbrellas (chatra)
       either side of the Buddha, and gold bowls heaped with flowers. The
       Buddha and the tiers under him do not move (the wai and the blessing
       were framed on them). */
    {
      box(4.2, 0.2, 0.5, ALT.x, SALA.floor + 0.1, ALT.z + 1.15, matGoldC);
      box(4.24, 0.03, 0.52, ALT.x, SALA.floor + 0.2, ALT.z + 1.15, matGold);
      for (let i = 0; i < 8; i++) {
        const cx = ALT.x - 1.75 + i * 0.5;
        cyl(0.018, 0.018, 0.14, cx, SALA.floor + 0.27, ALT.z + 1.18, new THREE.MeshStandardMaterial({ color: 0xf3e4b0, roughness: 0.6 }), 6);
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: 0.95, fog: false }));
        fl.scale.set(1, 1.8, 1); fl.position.set(cx, SALA.floor + 0.36, ALT.z + 1.18); world.add(fl); candles.push(fl);
      }
      for (const sx of [-1, 1]) {
        const x = ALT.x + sx * 2.2, z = ALT.z - 0.2;
        cyl(0.02, 0.02, 3.3, x, SALA.floor + 1.65, z, matGold, 6);
        for (let t = 0; t < 7; t++) {
          const r0 = 0.44 - t * 0.045, y = SALA.floor + 1.9 + t * 0.2;
          cyl(r0 * 0.3, r0, 0.08, x, y, z, t % 2 ? matGold : matWhite, 20);
          cyl(r0 + 0.01, r0 + 0.01, 0.03, x, y - 0.045, z, matGold, 20);
        }
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.22, 8), matGold); tip.position.set(x, SALA.floor + 3.42, z); world.add(tip);
        // a gold bowl heaped with marigolds on the first tier
        const bx = ALT.x + sx * 1.35, by = SALA.floor + 0.38, bz = ALT.z + 0.62;
        cyl(0.05, 0.07, 0.1, bx, by + 0.05, bz, matGold, 12);
        cyl(0.16, 0.08, 0.1, bx, by + 0.15, bz, matGold, 16);
        const heap = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf2a11a, roughness: 0.9 }));
        heap.scale.set(1, 0.7, 1); heap.position.set(bx, by + 0.2, bz); world.add(heap);
      }
    }

    /* ------------------------------------ v16.9 · THE HALL'S OTHER THINGS
       The temple's hall is bigger than the sala was, and a hall like it is
       never empty (Chad: "fill up the interior space of this new temple
       appropriately and make use of the extra space too"): a scripture
       cabinet in black lacquer and gold against the west wall, a gong on its
       red frame in the back corner past the monk, rows of small Buddha images
       on low stands either side of the altar, and a donation box by the door. */
    {
      const lacq = new THREE.MeshStandardMaterial({ color: 0x14100c, roughness: 0.28, metalness: 0.1 });
      // the scripture cabinet (tu phra tham): splayed legs, gilt panels on black
      {
        const g = new THREE.Group(); g.position.set(SALA.x0 + 0.34, SALA.floor, -12.3); g.rotation.y = Math.PI / 2; world.add(g);
        box(1.2, 1.05, 0.52, 0, 0.3 + 0.525, 0, lacq, g);
        box(1.28, 0.06, 0.6, 0, 1.38, 0, matGold, g);
        box(1.3, 0.1, 0.62, 0, 0.3, 0, lacq, g);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const l = box(0.07, 0.34, 0.07, sx * 0.55, 0.15, sz * 0.22, lacq, g); l.rotation.z = -sx * 0.12; }
        for (const sx of [-1, 1]) {
          box(0.5, 0.86, 0.01, sx * 0.28, 0.83, 0.265, matGoldC, g);
          box(0.52, 0.02, 0.012, sx * 0.28, 1.27, 0.266, matGold, g);
        }
        solids.push(hid(box(0.62, 1.4, 1.3, SALA.x0 + 0.34, SALA.floor + 0.7, -12.3, matProxy, world, false)));
      }
      // the gong (khong): a bronze disc with its boss, hung in a red frame, facing into the hall
      {
        const g = new THREE.Group(); g.position.set(SALA.x1 - 0.5, SALA.floor, -12.85); g.rotation.y = -Math.PI / 2; world.add(g);
        for (const sx of [-1, 1]) { cyl(0.05, 0.06, 1.75, sx * 0.55, 0.875, 0, matRed, 10, g); box(0.24, 0.08, 0.34, sx * 0.55, 0.04, 0, matRedD, g); }
        box(1.3, 0.1, 0.1, 0, 1.78, 0, matRed, g); box(1.36, 0.04, 0.12, 0, 1.85, 0, matGold, g);
        const bronze = new THREE.MeshStandardMaterial({ color: 0x8a6a2a, roughness: 0.35, metalness: 0.6, emissive: 0x241604, emissiveIntensity: 0.4 });
        const disc = cyl(0.38, 0.38, 0.05, 0, 1.08, 0, bronze, 32, g); disc.rotation.x = Math.PI / 2;
        const boss = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10), bronze); boss.position.set(0, 1.08, 0.04); boss.scale.z = 0.6; g.add(boss);
        for (const sx of [-1, 1]) { const c = cyl(0.006, 0.006, 0.34, sx * 0.2, 1.58, 0, matDark, 4, g); c.rotation.z = sx * 0.5; }
        const mallet = cyl(0.02, 0.02, 0.5, 0.45, 0.62, 0.1, matWoodD, 8, g); mallet.rotation.z = 0.4;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshStandardMaterial({ color: 0xece6d8, roughness: 0.9 })); head.position.set(0.55, 0.86, 0.1); g.add(head);
        solids.push(hid(box(0.5, 1.8, 1.3, SALA.x1 - 0.5, SALA.floor + 0.9, -12.85, matProxy, world, false)));
      }
      // the small images: a low stand either side of the altar, against the back wall
      for (const [x0, n] of [[-4.75, 4], [2.75, 2]]) {
        const w = n * 0.5 + 0.1, cx = x0 + w / 2, z = SALA.z0 + 0.35;
        box(w, 0.5, 0.5, cx, SALA.floor + 0.25, z, matRed);
        box(w + 0.04, 0.04, 0.54, cx, SALA.floor + 0.5, z, matGold);
        for (let i = 0; i < n; i++) {
          const bx = x0 + 0.3 + i * 0.5;
          thai('buddha', bx, SALA.floor + 0.52, z - 0.02, { s: 0.85, tint: GOLD_T, glow: 0.12, hide: [mkBuddha(bx, SALA.floor + 0.52, z - 0.02, 0.24)] });
          const fl = new THREE.Mesh(new THREE.SphereGeometry(0.012, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: 0.95, fog: false }));
          cyl(0.014, 0.014, 0.08, bx, SALA.floor + 0.56, z + 0.19, new THREE.MeshStandardMaterial({ color: 0xf3e4b0, roughness: 0.6 }), 6);
          fl.scale.set(1, 1.8, 1); fl.position.set(bx, SALA.floor + 0.62, z + 0.19); world.add(fl); candles.push(fl);
        }
        solids.push(hid(box(w, 0.9, 0.5, cx, SALA.floor + 0.45, z, matProxy, world, false)));
      }
      // the donation box, by the door
      {
        box(0.42, 0.62, 0.34, 1.55, SALA.floor + 0.31, SALA.z1 - 0.45, matWoodD);
        box(0.44, 0.04, 0.36, 1.55, SALA.floor + 0.63, SALA.z1 - 0.45, matGold);
        box(0.16, 0.012, 0.02, 1.55, SALA.floor + 0.652, SALA.z1 - 0.45, matDark);
        box(0.3, 0.22, 0.005, 1.55, SALA.floor + 0.42, SALA.z1 - 0.28, new THREE.MeshStandardMaterial({ map: tex(makeSignTex(THREE, cnv, 'ทำบุญ', '#6d140e', '#f6e6b8', 1.4)), roughness: 0.7 }));
        solids.push(hid(box(0.42, 0.62, 0.34, 1.55, SALA.floor + 0.31, SALA.z1 - 0.45, matProxy, world, false)));
      }
    }

    /* ---------------------------------------------------------------- trees
       Round the outside of the walls, and two frangipani by the gate; the
       bodhi's crown is the tree kit's biggest kind over our trunk. */
    let treeStand = null;
    if (plantTrees) {
      const spots = [];
      for (let i = 0; i < 44; i++) {
        const a = hash(i, 7) * Math.PI * 2, r = 24 + hash(i, 13) * 20;
        const x = 3 + Math.cos(a) * r, z = 1 + Math.sin(a) * r * 0.9;
        if (Math.abs(x) < 7 && z > 14) continue;                     // keep the road and the film's walk-in clear
        if (x > -16 && x < 22.5 && z > -24.5 && z < 16) continue;    // v16.9: not inside the compound (its north wall moved back 10.5 m)
        if (Math.hypot(x - CHEDI.x, z - CHEDI.z) < 9) continue;      // v16.4: nothing grows against the chedi
        const out = INHOUSE(x, z);      // (2 Jan 2027: a town stands there now: a tree that would grow through a roof stands beside the rows, none the fewer)
        spots.push({ x: out ? (x < 0 ? -21 - hash(i, 23) * 9 : 28 + hash(i, 23) * 8) : x, z: out ? 20 + hash(i, 29) * 40 : z, h: 8.5 * (0.8 + hash(i, 17) * 0.6) });
      }
      /* the bodhi's crown — `always`: on a phone the stand is thinned to 45 %
         and the bodhi went with it, leaving a planter of cloths round nothing
         (Chad: "What is this round thing supposed to be?") */
      spots.push({ x: BODHI.x, z: BODHI.z, h: 11.5, always: true });
      spots.push({ x: -4.6, z: 17.2, h: 5.2 }, { x: 4.6, z: 17.4, h: 4.8 });   // the frangipani outside the gate
      /* v16.1: the tree that stood at (-12.4, -10.6) is where the kuti is now */
      /* v16.4: the tree at (-13.4, -2.2) stood where the Buddha gallery is; it grows by the south-west corner now */
      spots.push({ x: -12.6, z: 10.8, h: 6.6 }, { x: -12.4, z: 7.9, h: 7.2 }, { x: 19.0, z: 12.0, h: 6.8 });
      treeStand = plantTrees(world, spots, { tint: 0xe0cfb0, shadow: !LOW, lowKeep: 0.45, roughness: 0.9 });
    }

    /* THE FORECOURT, AS SUCH A COURT REALLY IS (2 Jan 2027, Chad's R391, R344, R346, R367, R454): masters/up/e3c1/court/court.py, on these very numbers and in these paints: the big worn slabs, the paler path with its kerbs, grass under the walls, limewashed panels in their mouldings between the piers, stone copings, the gate's two pillars, the fourteen steps with their cheek
       walls, the ring round the great tree, the flank of the second hall. Its light is this chapter's own low sun of the morning, followed once: the long soft shade of the gate, the wall, the trees and the jars lies on the stones on a phone as well, where no lamp throws one. What his own flat faces were is laid aside, never taken out, and is drawn if the new ones never land; every
       gold thing, every roof, the nagas, the guardians, the temple, the jars, the hedges and the trees stay his */
    { const PR = ctx.props; if (PR && PR.place && PR.has && PR.has('ph_wcourt')) { const was = [], B9 = new THREE.Box3(), c9 = new THREE.Vector3(), d9 = new THREE.Vector3(), flat = (o) => { const g = o.geometry, q = g.parameters || {}, m = o.material; B9.setFromObject(o); B9.getCenter(c9); B9.getSize(d9);
        if (m === matPave || (g.type === 'PlaneGeometry' && q.width === 2.6 && q.height === 14.6) || (m === matGrass && o.position.y > 0) || (g.type === 'CircleGeometry' && q.radius === 1.8 && Math.abs(c9.x - BODHI.x) < 0.01)) return true;
        if (m === matStone) return c9.y < 0.1 || (Math.abs(c9.y - 2.48) < 0.01 && d9.y < 0.2) || (Math.abs(d9.x - STAIR.hw * 2) < 0.01 && B9.max.z < STAIR.foot + 0.01 && B9.min.z > -0.01) || (c9.x > UBO.x0 && Math.abs(c9.y - 0.35) < 0.01);
        if (m === matWall) return Math.abs(d9.y - 2.4) < 0.01 || (c9.x > UBO.x0 && Math.abs(d9.y - 5.4) < 0.01);
        if (m === matWhite) return g.type === 'ExtrudeGeometry' || (Math.abs(d9.y - 2.7) < 0.01 && Math.abs(d9.x - 0.56) < 0.01) || (Math.abs(d9.y - 4.2) < 0.01 && Math.abs(c9.z - GATE.z) < 0.01) || (Math.abs(c9.z - GATE.z) < 0.01 && Math.abs(d9.y - 0.5) < 0.01 && d9.x > 1.2) || (g.type === 'CylinderGeometry' && Math.abs(c9.x - BODHI.x) < 0.01 && Math.abs(c9.z - BODHI.z) < 0.01 && Math.abs(d9.y - 0.55) < 0.01);
        return false; };
      for (const o of world.children) if (o.isMesh && o.visible && !o.isInstancedMesh && !Array.isArray(o.material) && flat(o)) was.push(o);
      PR.place(world, 'ph_wcourt', { light: ['ph_wcourta', 'ph_wcourtb'], shade: 'ph_wcourts', env: 'ph_wcourtenv', paints: { yslab: [1.34, 1.13, 0.80], ypath: [1.58, 1.29, 0.96], ywhite: [1, 0.93, 0.80] }      /* (his own warm stone: held against his pictures, 2 Jan 2027) */, ...ROADLIT, lamp: 1, fog: true, who: 0.6, with: () => was }); } }

    /* ------------------------------------------------------------ the zones */
    function mkZone(x, z) {
      const g = new THREE.Group(); g.position.set(x, SALA.floor + 0.02, z); g.visible = false; world.add(g);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.62, 32),
        new THREE.MeshBasicMaterial({ color: 0xf2c46a, transparent: true, opacity: 0.22, depthWrite: false, fog: false }));
      disc.rotation.x = -Math.PI / 2; g.add(disc);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.58, 0.66, 40),
        new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.8, depthWrite: false, fog: false,
                                      blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; g.add(ring);
      const wave = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.66, 40), ring.material.clone());
      wave.rotation.x = -Math.PI / 2; wave.position.y = 0.006; wave.userData.moves = true; g.add(wave);
      g.userData = { disc, ring, wave };
      return g;
    }
    function zoneTick(g, t) {
      if (!g.visible) return;
      const { disc, ring, wave } = g.userData;
      const k = (t % 2.0) / 2.0;
      wave.scale.setScalar(1 + k * 0.9); wave.material.opacity = 0.7 * (1 - k);
      ring.material.opacity = 0.6 + 0.3 * Math.sin(t * 3.1);
      disc.material.opacity = 0.18 + 0.08 * Math.sin(t * 3.1);
    }

