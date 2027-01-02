    /* ================================================================== */
    /* v5.17 · THE BEDROOM MODELS                                          */
    /* ================================================================== */
    /* Chad's five Sketchfab pieces — the bed, the wardrobe, the study
       table, the chair and the curtain — on the same contract every bought
       model in this game loads under: async, over a primitive that stays
       visible until the real bytes land, and sized from the model's OWN
       measured geometry to the box the primitive already occupies. That
       last part is what keeps this a dressing change and not a re-staging:
       blockers() was computed from the primitives at build time, the gap
       is measured off BED, and five scenes drive cameras to fixed points
       in this room. Nothing here moves any of them.                     */
    const loadGLB = (key, fn) => {
      assetBytes(key).then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
        if (!alive) return;                    // disposed while the bytes flew
        rescueTextures(gltf, BUF);
        fn(gltf);
        redoShadows();
      }, (err) => console.warn(key + ' failed to load', err)))
        .catch(err => console.warn(key + ' failed to load', err));
    };
    // the box of one object, in the frame of whatever it is about to hang in
    const boxOf = (o) => { o.updateMatrixWorld(true); return new THREE.Box3().setFromObject(o); };
    const shade = (g) => g.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = !LOW; o.receiveShadow = true;
    });

    /* THE BED. Scaled by WIDTH, never by length: the gap beside it is the
       chapter, and the bed's left edge is one wall of that gap. Its
       headboard is at its own low z — measured, not assumed — which is the
       end this room's pillow is at, so it needs no turning.             */
    let bedModel = null, bedRestY = 0;
    loadGLB('bed', (gltf) => {
      const g = gltf.scene;
      const b = boxOf(g);
      const w = b.max.x - b.min.x;
      if (!(w > 0)) return;
      const sc = BED.w / w;
      g.scale.setScalar(sc);
      const b2 = boxOf(g);
      bedRestY = -b2.min.y;
      g.position.set(-(b2.min.x + b2.max.x) / 2, bedRestY, -(b2.min.z + b2.max.z) / 2);
      shade(g);
      bed.add(g);
      bedModel = g;
      g.traverse(o => { if (o.isMesh && o.material && o.material.color && !o.material.userData.his9) { o.material.userData.his9 = 1; o.material.color.multiply(new THREE.Color().setRGB(1.0, 0.80, 0.72)); } });      // (2 Jan 2027, R360: its blanket had gone blue in the new light; in his own game it is a grey that leans to olive: held against his pictures, paint by paint)
      /* the primitives go only now, and the mattress and blanket stay in
         the group as INVISIBLE PROXIES: scene D drives their y to make the
         bed take someone's weight beside your head, and updateNotes lays
         that movement onto the model, which is one mesh and cannot dip a
         corner of itself. */
      for (const o of [frame, mattress, blanket, pillow, headboard]) o.visible = false;
    });

    /* THE WARDROBE. Its doors are at its own +z (measured off the knob
       mesh), and in this room the wardrobe stands against the right wall
       with its doors facing the room, which is -x: a quarter turn.      */
    loadGLB('wardrobe', (gltf) => {
      const g = gltf.scene;
      g.rotation.y = -Math.PI / 2;
      const b = boxOf(g);
      const h = b.max.y - b.min.y;
      if (!(h > 0)) return;
      const sc = WARD.h / h;
      g.scale.setScalar(sc);
      const b2 = boxOf(g);
      g.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      shade(g);
      wardrobe.add(g);
      for (const o of [wardBody, wardDoorL, wardDoorR, wardGapMesh]) o.visible = false;
    });

    /* THE STUDY TABLE. Scaled by the DESK BODY's own height, not by the
       model's box — the box includes a lamp and a water bottle, and a desk
       scaled by those would stand at a child's knee. The body is found as
       the mesh with the largest footprint, and its top surface becomes
       DESK.top, which is the height the hell note has always been laid at.
       The model brings its own lamp, so ours goes with the primitives. */
    loadGLB('table', (gltf) => {
      const g = gltf.scene;
      let body = null, bodyBox = null, bestArea = 0;
      g.updateMatrixWorld(true);
      g.traverse(o => {
        if (!o.isMesh) return;
        const bb = new THREE.Box3().setFromObject(o);
        const area = (bb.max.x - bb.min.x) * (bb.max.z - bb.min.z);
        if (area > bestArea) { bestArea = area; body = o; bodyBox = bb; }
      });
      if (!body) return;
      const h = bodyBox.max.y - bodyBox.min.y;
      if (!(h > 0)) return;
      const sc = DESK.top / h;
      g.scale.setScalar(sc);
      g.updateMatrixWorld(true);
      const bb2 = new THREE.Box3().setFromObject(body);
      g.position.set(-(bb2.min.x + bb2.max.x) / 2, -bb2.min.y, -(bb2.min.z + bb2.max.z) / 2);
      shade(g);
      desk.add(g);
      for (const o of [deskTop, ...deskLegs, ...books, lampBase, lampArm, lampHead]) o.visible = false;
    });

    /* THE CHAIR. Its backrest is at its own -z (measured: everything above
       the seat has a mean z of -128 in its own millimetres), and a chair at
       a desk faces the desk — which from where it stands is -z. So it is
       turned half round, inside a group that already carries the small
       angle it was never quite square at.                               */
    loadGLB('chair', (gltf) => {
      const g = gltf.scene;
      g.rotation.y = Math.PI;
      const b = boxOf(g);
      const h = b.max.y - b.min.y;
      if (!(h > 0)) return;
      const sc = 0.885 / h;                    // a folding chair, floor to back
      g.scale.setScalar(sc);
      const b2 = boxOf(g);
      g.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      shade(g);
      chair.add(g);
      for (const o of chair.children) if (o !== g) o.visible = false;
    });

    /* THE CURTAIN. Its folds run along its own z and its drop along its own
       x, so it hangs by a quarter turn about Z inside a group turned a
       quarter about Y. Scaled per axis, which for cloth is not a distortion
       but a width: 0.60 across, 1.55 down, and the folds kept deep enough
       to read from the bed. It arrived with the cloth baked as TWO HUNDRED
       morph targets and a 200x200 weight matrix — five megabytes for a
       curtain, and a morph texture in every frame — so the targets are
       gone and it moves the way the primitive did, from this chapter's own
       clock. */
    let curtainSwing = null;
    loadGLB('curtain', (gltf) => {
      const g = gltf.scene;
      const b = boxOf(g);
      const drop = b.max.x - b.min.x, wide = b.max.z - b.min.z;
      if (!(drop > 0 && wide > 0)) return;
      g.rotation.z = Math.PI / 2;               // its x is the drop: stand it up
      g.scale.set(1.42 / drop, 0.42, 0.72 / wide);   // hem clear of the desk below
      /* it ships with no texture at all — one untextured material — so the
         cloth is coloured here, to the same washed cotton the primitive
         sheet used rather than the flat white it arrives as */
      g.traverse(o => {
        if (!o.isMesh || !o.material) return;
        for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          m.color.setHex(0xcfc7bb); m.roughness = 0.94; m.metalness = 0;
          m.side = THREE.DoubleSide;
        }
      });
      const inner = new THREE.Group();
      inner.rotation.y = Math.PI / 2;           // and its z is the width: face the room
      inner.add(g);
      inner.updateMatrixWorld(true);
      /* hang it from a RAIL POINT: the cloth's top edge at the group's own
         origin, centred across it, so swinging the group swings the curtain
         from the rod the way cloth actually moves */
      const bi = new THREE.Box3().setFromObject(inner);
      inner.position.set(-(bi.min.x + bi.max.x) / 2, -bi.max.y, -(bi.min.z + bi.max.z) / 2);
      curtainSwing = new THREE.Group();
      /* v5.24 — HUNG CLEAR OF THE WINDOW. Chad: "the curtain is colliding
         with the window." It was, and by a measured amount: the cloth's
         folds reach 4.9 cm BEHIND its rail point, so at the primitive's
         z of 0.10 its back face sat at 0.051 — inside the grille bars,
         which occupy 0.039 to 0.061, and inside the louvres behind them.
         Its own swing then drove the hem another 3 cm each way, so it
         sliced through the bars every few seconds.

         0.21 puts the back face at 0.16, and MEASURED over a whole swing
         cycle the cloth's nearest point to the bars is 4.9 cm in play and
         2.9 cm at the height of scene A's storm. (0.175 was tried first
         and measured at 2 mm in the storm — right, but not a gap you can
         trust on a phone.) It hangs over the back edge of the desk now
         rather than tucking behind it, which is what a curtain over a desk
         under a window actually does, and the hem (0.82) stays clear above
         the desktop (0.76) — a swing about the rail only ever lifts it. */
      curtainSwing.position.set(curtain.position.x, WIN.top + 0.14, 0.21);
      curtainSwing.add(inner);
      shade(g);
      winGroup.add(curtainSwing);
      curtain.visible = false;
      /* v35.0 (R316): cloth that falls in its pleats, hung on the same rail point, so it swings as it did */
      if (ctx.props && ctx.props.told.on) { g.visible = false; ctx.props.put(curtainSwing, [0.60, 1.42, 0.085], [[0, -0.70, 0]], 'drape', { seed: 4, folds: 6, paint: { drape: cloth2(), rod: 0x3a2a20 } }); }
    });

    /* v35.0 (Chad's R316, 29 Dec 2026: "The graphic improvements are still not significant enough") THE BEDROOM IS A BOY'S. Bare walls, a bare ceiling and four pieces of furniture before; now what such a room has, with real, scanned things (Poly Haven, CC0; src/props `dress`) and what every flat has made properly (src/props/home.mjs). Nothing of his is moved or gone; what is new stands against the walls and on what stood there, off every way he walks */
    let cloth2_ = null; function cloth2() { return cloth2_ || (cloth2_ = new THREE.MeshStandardMaterial({ color: 0xcfc7bb, roughness: 0.94, side: THREE.DoubleSide })); }
    if (ctx.props && ctx.props.told.on) { const PR = ctx.props, H = Math.PI / 2, P2 = PR.picture, N = -R.z;
      PR.paint(matFloor, 'ph_terrazzo', { repeat: [0.8, 0.8], rough: 0.36, tint: 0xd6e1ff });
      /* (30 Dec 2026, Chad's R360, "Some chapters look completely off from what i intended": here his wall had been given a paint of mine, two to four times as light as his, and the room was another room. His wall is his again, its colour to the point; the scan gives it its grain and nothing else: skins.json) */
      PR.put(world, [0.44, 1.42, 0.085], [[-0.92, WIN.top + 0.14 - 0.70, N + 0.21]], 'drape', { seed: 11, folds: 5, paint: { drape: cloth2(), rod: 0x3a2a20 }, rail: [-0.28, 1.88] });
      PR.put(world, [R.x * 2, 0.07, 0.07], [[0, R.h - 0.035, N + 0.035, 0], [0, R.h - 0.035, R.z - 0.035, Math.PI]], 'cove', { paint: { wall: matCeil } }); PR.put(world, [R.z * 2, 0.07, 0.07], [[-R.x + 0.035, R.h - 0.035, 0, H], [R.x - 0.035, R.h - 0.035, 0, -H]], 'cove', { paint: { wall: matCeil } });
      const things2 = [
        ['ph_vintage_suitcase', 1.61, 2.05, -1.18, -H, { parts: /_01/, w: 0.64 }], ['ph_cardboard_box_01', 1.62, 2.05, -0.66, 0.25, { h: 0.27 }],
        ['ph_wooden_display_shelves_01', -1.22, 0, R.z - 0.195, H, { tint: 0x8a6a4c }], ['ph_book_encyclopedia_set_01', -1.56, 1.165, R.z - 0.20, Math.PI, { w: 0.31 }], ['ph_carved_wooden_elephant', -1.22, 1.165, R.z - 0.20, 2.6, { h: 0.19 }], ['ph_rubber_duck_toy', -0.87, 1.165, R.z - 0.20, 2.9, { h: 0.2 }], ['ph_cassette_player', -1.22, 0.80, R.z - 0.20, 3.4, { h: 0.24 }], ['ph_chess_set', -1.56, 0.80, R.z - 0.20, 0.1, { w: 0.30 }], ['ph_dirty_football', -0.87, 0.80, R.z - 0.20, 0.6, { h: 0.22 }], ['ph_book_encyclopedia_set_01', -1.22, 0.42, R.z - 0.20, Math.PI, { w: 0.31 }], ['ph_cardboard_box_01', -1.42, 1.555, R.z - 0.20, 1.62, { h: 0.24 }], ['ph_boombox', -0.93, 1.555, R.z - 0.19, Math.PI - 0.1, { w: 0.42 }],
        ['ph_ukulele_01', -0.50, 0.0, R.z - 0.10, Math.PI, { h: 0.66, lean: [-0.16, 0] }],
        ['ph_alarm_clock_01', 0.96, 0.742, -1.98, -0.35], ['ph_stationery_supplies', -0.12, 0.742, -1.99, 0.2, { w: 0.24 }], ['ph_binder_notebook', 0.62, 0.742, -1.36, 0.35, { w: 0.42 }],
        ['ph_hanging_picture_frame_02', 1.95, 1.34, 3.866, Math.PI, { w: 0.62 }], ['ph_chinese_stool', 3.18, 0, 3.52, 0.2, { h: 0.5 }], ['ph_potted_plant_02', 3.18, 0.5, 3.52, 0.9, { h: 0.62 }]
      ], laid2 = PR.dress(world, things2);
      /* (31 Dec 2026: the frame of 29 Dec hangs where his small one hung, and his stood in the middle of it, a picture in a picture: his is there until the new one is) */
      if (laid2 && laid2.then) laid2.then(R2 => { if (R2 && R2[things2.findIndex(q => q[0] === 'ph_hanging_picture_frame_02')]) photoFrame.visible = photo.visible = false; });
      PR.put(world, [0.50, 0.75, 0.02], [[-R.x + 0.011, 1.56, -0.52, H]], 'sheet', { curl: 0.007, paint: { face: P2('ph_solar', { wait: 0x1c2740, rough: 0.6 }) } }); PR.put(world, [0.84, 0.56, 0.02], [[R.x - 0.011, 1.58, 0.20, -H]], 'sheet', { curl: 0.009, paint: { face: P2('ph_worldmap', { wait: 0x7c8a94, rough: 0.75 }) } }); if (PR.put(world, [0.28, 0.25, 0.02], [[0.06, 1.47, R.z + 0.133, 0]], 'sheet', { curl: 0.008, paint: { face: P2('ph_calendar', { wait: 0xb8b0a0 }) } })) cal.visible = false;      /* (his own calendar, a plain sheet, was a hand taller and stood out behind it) */
      PR.put(world, [0.62, 0.07, 0.07], [[-0.18, 1.62, R.z - 0.036, Math.PI]], 'pegs', { n: 4 }); PR.put(world, [0.34, 0.44, 0.15], [[-0.40, 1.40, R.z - 0.125, Math.PI]], 'satchel', { paint: { body: 0x27406b, line: 0x15202f } }); PR.put(world, [0.40, 0.60, 0.05], [[0.02, 1.36, R.z - 0.075, Math.PI]], 'cloth', { kind: 'towel', seed: 5, paint: { cloth: 0x8fa3b8 } });
      PR.put(world, [0.116, 0.086, 0.02], [[0.36, 1.28, R.z - 0.011, Math.PI]], 'plate', { n: 2 }); PR.put(world, [0.086, 0.086, 0.02], [[0.24, 1.28, R.z - 0.011, Math.PI]], 'plate', { kind: 'fan' }); PR.put(world, [0.086, 0.086, 0.03], [[-0.62, 0.34, N + 0.016, 0], [-R.x + 0.016, 0.34, 1.30, H]], 'plate', { kind: 'socket' });
      PR.put(world, [0.024, 1.19, 0.014], [[0.33, 1.92, R.z - 0.008, Math.PI]], 'trunk', {}); PR.put(world, [2.06, 0.014, 0.024], [[0.33, R.h - 0.007, 1.12, H]], 'trunk', {}); PR.put(world, [0.36, 0.014, 0.024], [[0.15, R.h - 0.007, 0.09, 0]], 'trunk', {}); PR.put(world, [0.02, 0.21, 0.013], [[-0.62, 0.195, N + 0.007, 0], [-R.x + 0.007, 0.195, 1.30, H]], 'trunk', {}); }

    /* THE BOY'S BEDROOM AND THE PASSAGE OUTSIDE IT, AS SUCH ROOMS REALLY ARE (2 Jan 2027, Chad's R391, R392, R344, R454): modelled on these very numbers with the walls, stone and fittings of the same family's flat in chapters 4 and 5 (masters/up/ch2/room/room2.py), in his own colours. Its light was followed once for each of his four lamps apart: the street's, through his nine
       louvres and his six bars, so that it "lays the room out in bars" on a phone as well, where no lamp throws a shadow; the altar's candle; the passage's tube; what comes round the corner from the living room. Each burns as strong as the chapter's own burns on that frame. His walls stay where they are, solid and undrawn, and are drawn if the new ones never land; his door, his
       louvres, the curtain, the bed, everything that stands or hangs in the room stays his */
    { const P9 = ctx.props, K9 = 'ph_room2'; if (P9 && P9.place && P9.has && P9.has(K9)) { const both = (c) => ['a', 'b'].map(q => K9 + q + c), S0 = LOW ? 26 : 44, v9 = new THREE.Vector3();
      P9.place(world, K9, { paints: { ter2: [4.6, 5.0, 6.2], w2: [0.48, 0.45, 0.50], w2h: [0.72, 0.52, 0.42], c2: [0.80, 0.67, 0.70], c2h: [1.9, 1.6, 1.7], sk2: [1.5, 1.9, 2.4] }      /* (his floor is a pale stone, his walls a little warmer than the flat's: held against his own pictures) */, light: both(''), mix: both('m'), shade: K9 + 's', env: K9 + 'env', sun: [0, 1, 0], power: 0.0001, top: 0.8, film: 1.25, who: 0.62, lamp: 1, fog: false, boxes: [[[-R.x, -0.01, -R.z], [R.x, R.h, R.z], [0.35, 1.3, 0.1]], [[-3.4, -0.01, R.z + R.wall], [3.6, R.h, R.z + R.wall + 1.56], [0.9, 1.4, R.z + R.wall + 0.8]]],
        with: () => { const L = []; for (const o of world.children) { if (!o.isMesh || o.isSkinnedMesh || /^(place|dress|fill):/.test(o.name)) continue; if ([matWall, matCeil, matFloor, skirtMat, jambMat].includes(o.material) || o === hallTube) L.push(o); }
          for (const o of winGroup.children) if (o.isMesh && o.material === matMetal) L.push(o);
          world.traverse(o => { if (!o.isMesh || !['cove', 'plate', 'trunk'].includes(o.userData.piece)) return; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); v9.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld); if (o.userData.piece === 'cove' || v9.z > R.z + R.wall) L.push(o); });      /* (the cove is the room's own now; the switches, sockets and the trunking of the bedroom stay) */
          return L; },
        then: (g, U) => { let was = ''; const c = (k) => [k, k, k]; U.follow = () => { const s = street.intensity / S0, a = fireLight.intensity / 3.4, h = hallLight.intensity / 3.4, l = livingGlow.intensity / (LOW ? 0.5 : 0.8), sig = [s, a, h, l].map(v => v.toFixed(3)).join(); if (sig === was) return; was = sig; const F = ROOM9;
            U.lamps({ pages: [[c(s * F.street), c(a * F.altar), F.tube.map(v => v * h * F.hallIn)], [F.tube.map(v => v * h * F.hall), c(l * F.living), c(s * F.streetOut)]], back: [[0.5 * s * F.street + 0.3 * a * F.altar, 0.4 * s * F.street + 0.1 * a * F.altar, 0.25 * s * F.street + 0.06 * a * F.altar], c(0.8 * h * F.hall + 0.2 * l * F.living)], lit: { hall: c(Math.min(1, 0.02 + 0.98 * h)), street: c(0), altar: c(0), living: c(0) } }); }; U.again = () => { was = ''; U.follow(); }; U.follow(); } }); } }

    return (S = {
      world, noteTex, blockers: blockers(),
      /* v35.0 (Chad's R356 and R307): the new mother's own face moves (src/faces/plain.mjs), laid on the whole of her; what she feels on each line: masters/v34.0/faces/notes/ch2.txt */
      ...(ctx.lib && ctx.lib.mum && ctx.lib.mum.ready ? { faced: { load: 'ch2faces', secs: { v2ma: 4.99 }, people: { mother: { person: () => mumNew && mumNew.face, stands: (on) => mumNew && mumNew.close(on), file: 'e1mumhf', code: 'v2ma', body: /Material_0/, self: { seed: 43, lead: 'left', shows: 0.7, hold: 0.55, smile: 0.35, frown: 0.4, knit: 0.35, lift: 0.7, blink: 4.4, apart: 2.0, low: 0.2 }, mood: ['tired', 0.3] } } } } : {}),
      ready: () => hdbReady,
      pile: {
        pos: PILE_POS, radius: INTERACT_R, group: gap,
        dist: pileDist, screen: pileScreen, inView: pileInView,
        hits: pointerHitsPile, interact: interactPile,
        glow: () => gapRing.material.opacity
      },

      /* The props the scenes borrow. The first row is the contract's own
         names — chapter 1 called them drum, ash, smoke and embers; here
         they are the door, the candle tip and the dust — and the second is
         this chapter's own cast.                                          */
      drum: door, ash: candleTip, embers, heroNote, smoke, flying,
      jossTips, fireLight,
      bed, mattress, blanket, pillow, gap, gapDark, wardrobe, wardDoorL,
      desk, chair, door, doorLeaf, curtain, fan, altar, candleTip,
      street, hallLight, hallTube, dust, mother,
      DOOR, BED, GAP, R, WIN, DOOR_AJAR, DOOR_OPEN, HALL, MUM,
      get fanSpeed() { return fanSpeed; },
      set fanSpeed(v) { fanSpeed = v; },
      get noteStorm() { return noteStorm; },
      set noteStorm(v) { noteStorm = v; },

      get mumTalk() { return mumTalk; },
      set mumTalk(v) { mumTalk = v; },
      mumPlay,
      get mumClip() { return mumCur ? mumCur.getClip().name : null; },
      updateNotes, updatePile, updateFire, updateSlow,
      setNoteTexture(tex) {
        if (!tex) return;
        noteMat.map = tex;
        noteMat.color.setScalar(1.75);
        noteMat.emissive.setScalar(0.20);
        noteMat.emissiveMap = tex;
        noteMat.needsUpdate = true;
      },
      snap, restore, reset, dispose
    });
  }

