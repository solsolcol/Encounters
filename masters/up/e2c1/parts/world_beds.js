    /* ------------------------------------------- THE REAL BUNK BED (v9.0)
       Chad, with a Sketchfab model: "Replace all bunk beds you generated,
       with this 3d model bunk bed." A tubular army bunk — posts, guard rail,
       a ladder, two olive mattresses with a pillow on each — where nine beds
       of boxes and cylinders used to be.

       MEASURED BY `tools/prepbunk.mjs`, which prints these four numbers and
       asserts them, so nothing here is a guess:
         length (x) 2.004   width (z) 1.313   height (y) 1.710
         mattress tops at 0.592 and 1.575, and THE PILLOWS ARE AT THE −x END.

       THE FIT IS TO THE PRIMITIVE, not the other way round, and that is the
       whole reason this change is safe. Every number the room is built on —
       `blockers()`, `walktest`'s route, the bed zone, where a sleeper lies,
       which cells the fall-in can be reached through — comes off the
       primitive mattress, and the primitive mattress does not move. The model
       is scaled onto it:

         x  BED.len / 2.004 = 0.948     (1.90 m: barely anything)
         z  BED.wid / 1.313 = 0.685     (0.90 m: a real squeeze, and forced)
         y  so the two mattress TOPS land exactly on BED.low and BED.high,
            which is 1.017 with the frame sunk 5.2 cm into the floor

       The z squeeze is not a preference. The balcony row's beds are 1.15 m
       apart (`ROW_Z_BALC`), so a bed at the model's own 1.31 m would OVERLAP
       its neighbour; and scaling uniformly by width instead would leave a
       1.37 m bed for a 1.72 m man to lie on. Fitting the footprint keeps the
       room, the collision and the walk exactly as they are, and a tubular
       frame squeezed across its short axis reads as a narrower bed rather
       than as a distorted one.

       The y fit is EXACT rather than near, because the sheet, the pillow, the
       folded blanket and the sleeper's blanket all sit at `deck + a few
       centimetres` and a 2 cm error is a sheet floating over a mattress.
       Solving both decks at once gives the 5.2 cm sink; the feet go under the
       floor plane, where nothing can see them.

       THE PILLOW END is why the bed turns. The model's pillows are at its −x
       end and `headTowardWall` is −1 on the wall row and +1 on the balcony
       row, so the balcony row's beds are turned a half circle and both rows
       put a pillow against their own wall.

       It loads ASYNC over the primitives, which stay standing until the bytes
       land: a failed download costs a nicer bed, never the chapter. */
    const BUNK = { len: 2.004, wid: 1.313, deckLo: 0.592, deckHi: 1.575, botLo: 0.319, botHi: 1.302 };
    const BUNK_SX = BED.len / BUNK.len;
    const BUNK_SZ = BED.wid / BUNK.wid;
    const BUNK_SY = (BED.high - BED.low) / (BUNK.deckHi - BUNK.deckLo);
    const BUNK_DY = BED.low - BUNK.deckLo * BUNK_SY;
    assetBytes('bunkbed').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const src = gltf.scene;
      src.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; } });
      beds.forEach((b, i) => {
        /* clone() shares geometry and material, so nine beds are one upload
           and nine draws — and each is its own object, so v8.4's culling
           drops the ones the lens is not pointed at, which is most of them */
        const m = i === 0 ? src : src.clone(true);
        m.scale.set(BUNK_SX, BUNK_SY, BUNK_SZ);
        m.position.set(0, BUNK_DY, 0);
        m.rotation.y = b.head > 0 ? Math.PI : 0;
        b.group.add(m);
        b.model = m;
        for (const o of b.supersede) o.visible = false;
        /* v9.2: the deck a man lies on, MEASURED off this bed's own model
           rather than assumed. The nominal fit puts the lower mattress top on
           BED.low exactly; the mesh's own top reads 0.549, a millimetre under,
           and a millimetre is the difference between resting and floating. */
        {
          /* THE MATRICES FIRST. `Box3.setFromObject` updates the object it is
             given and its DESCENDANTS — never its ancestors — so measuring a
             child of a model that was positioned and scaled a line ago reads
             the model's STALE matrix. Measured: without this the union came
             back at 0.591, which is the mattress top in the model's OWN
             coordinates (BUNK.deckLo 0.592), and every sleeper in the room
             went from 2.0 cm off his bed to 4.2. */
          m.updateWorldMatrix(true, true);
          const bb = new THREE.Box3();
          m.traverse(o => {
            if (!o.isMesh) return;
            const ob = new THREE.Box3().setFromObject(o);
            if (ob.max.y < 1.0 && ob.max.y > 0.3) bb.union(ob);   // the LOWER mattress: the only part topping out between the floor and the top deck
          });
          if (!bb.isEmpty()) b.deckTop = bb.max.y;
          lieMeasure(b, m);
          settleBed(b);
        }
        /* v9.0 moved the primitive WIRE BASE down to 1.260 here, to sit just
           under the model's top mattress. v9.1 supersedes it instead (see
           mkBed): the model's frame carries its own base, and a second one
           hanging 1.5 cm below a mattress is one of the three leftovers Chad
           saw. It is hidden the moment the model lands, and if the download
           never lands the primitive bed stands untouched, base and all. */
      });
      redoShadows();                          // nine new shadow casters, as every other loader here does
    })).catch(() => {});                      // the primitives are already standing

    // lockers between the beds, against the wall
    const lockers = [];
    const lockerGeo = new THREE.BoxGeometry(0.5, 1.8, 0.5), L9 = [], M9 = []; L9.seams = [];
    for (const rx of ROW_X) for (const lz of lockZs(rx)) {
      const l = new THREE.Mesh(lockerGeo, matLocker);
      l.position.set(rx < 0 ? -R.x + 0.27 : R.x - 0.27, 0.9, lz);
      l.castShadow = !LOW; l.receiveShadow = true;
      world.add(l); lockers.push(l);
      // a door seam
      const seam = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 1.7),
        new THREE.MeshStandardMaterial({ color: 0x2a2d2a, roughness: 0.9 }));
      seam.position.set(rx < 0 ? -R.x + 0.53 : R.x - 0.53, 0.9, lz);
      seam.rotation.y = rx < 0 ? Math.PI / 2 : -Math.PI / 2;
      world.add(seam); (rx < 0 ? L9 : M9).push(l); L9.seams.push(seam);
      // v13.0: the green pack on top of each locker is gone at Chad's ask
    }
    if (ctx.props) { ctx.props.swap(L9, 'locker', { face: '+x', with: L9.seams, paint: { leaf: matLocker } }); ctx.props.swap(M9, 'locker', { face: '-x', paint: { leaf: matLocker } }); }      // (v35.0, seam 128)

    /* v7.2: LOUVRED WINDOWS along the −x wall, one above each bed head — a
       Tekong bunk is lit from both long sides, and this room was a box lit
       from one. The glass is a pale overcast sky by day and goes to the
       night's blue-black with the room (`setWindows(k)`, k = nightK). */
    /* v7.9 (Chad's Tekong photograph): A LONG TABLE DOWN THE MIDDLE with the
       chairs stacked on it. It runs along X — the room is 12 m across and 8
       deep, its two bed rows face each other over the x axis, so the long
       axis of the open floor is x, not z — and it stands in the FAR half, at
       z 2.55. Both of those are forced. The entrance is at x 0 on the −z
       wall and the spawn is 0.6 m inside it, so a table down the z axis
       stood a stack of chairs in the doorway (rendered from the spawn: a
       black wall a metre from the lens); and the balcony opening is z ±1.2
       with v7.4's gangway running through it, which the far half clears by
       a metre. `walktest` proves the gangway, the toilet, the doors and the
       corridor still work. */
    const tables = [];
    {
      const TAB = { x: 0, z: 2.55, len: 3.60, dep: 0.75, top: 0.735 };
      const matTable = new THREE.MeshStandardMaterial({ color: 0xd7cfbb, roughness: 0.7 });
      const matChair = new THREE.MeshStandardMaterial({ color: 0xb08a52, roughness: 0.8 });
      const T9 = [], C9 = [], top = new THREE.Mesh(new THREE.BoxGeometry(TAB.len, 0.05, TAB.dep), matTable); T9.push(top);
      top.position.set(TAB.x, TAB.top, TAB.z); top.castShadow = !LOW; top.receiveShadow = true;
      world.add(top); tables.push(top);
      for (const lx of [-TAB.len / 2 + 0.18, TAB.len / 2 - 0.18]) for (const lz of [-0.27, 0.27]) {
        const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.71, 8), matMetal);
        lg.position.set(TAB.x + lx, 0.355, TAB.z + lz); world.add(lg); T9.push(lg);
      }
      /* three stacks of three, backs to the wall. Only the BOTTOM chair
         carries legs — that is what a stack looks like: the ones above nest
         into it, the seat rising 8.5 cm at a time. */
      const seatGeo = new THREE.BoxGeometry(0.40, 0.035, 0.40);
      const backGeo = new THREE.BoxGeometry(0.40, 0.36, 0.035);
      const clegGeo = new THREE.BoxGeometry(0.035, 0.42, 0.035);
      for (const sx of [-1.15, 0, 1.15]) {
        for (const cx of [-0.17, 0.17]) for (const cz of [-0.17, 0.17]) {
          const lg = new THREE.Mesh(clegGeo, matMetal);
          lg.position.set(TAB.x + sx + cx, 0.97, TAB.z + cz); world.add(lg); C9.push(lg);
        }
        for (let i = 0; i < 3; i++) {
          const st = new THREE.Mesh(seatGeo, matChair);
          st.position.set(TAB.x + sx + 0.012 * i, 1.18 + i * 0.085, TAB.z); st.rotation.y = 0.025 * i;
          st.castShadow = !LOW; world.add(st); C9.push(st);
          const bk = new THREE.Mesh(backGeo, matChair);
          bk.position.set(TAB.x + sx + 0.012 * i, 1.38 + i * 0.085, TAB.z + 0.185); bk.rotation.y = 0.025 * i;
          bk.rotation.x = 0.12; bk.castShadow = !LOW; world.add(bk); C9.push(bk);
        }
      }
      if (ctx.props) { ctx.props.put(world, [TAB.len, 0.76, TAB.dep], [[TAB.x, 0.38, TAB.z]], 'table', { with: T9, inset: 0.18, paint: { top: matTable, tube: matMetal } }); ctx.props.put(world, [0.42, 0.9, 0.42], [-1.15, 0, 1.15].map(sx => [TAB.x + sx, 1.21, TAB.z, Math.PI]), 'plychair', { stack: 3, legs: 0, with: C9, paint: { ply: matChair, tube: matMetal } }); }      // (v35.0, seam 128: bent ply on steel tube, a steel-legged table)
    }

    /* v7.9 (Chad's Tekong photograph): the windows are BIG and their frames
       are BLACK, and there are trees behind them. The wall is one box and
       cutting a real opening through it would move the blockers, so the view
       is PAINTED into the pane (`winView`, the memory-pocket trick) — sky
       over a tree line over a far block — and the pane keeps lerping to
       night with the room exactly as it did. */
    const winView = makeWinView(THREE, cnv);
    const matGlass = new THREE.MeshStandardMaterial({ map: winView, emissiveMap: winView,
      color: 0xcfdfe8, emissive: 0xdfe9ef, emissiveIntensity: 0.9, roughness: 0.3 });
    const matFrame = new THREE.MeshStandardMaterial({ color: 0x22262a, roughness: 0.55, metalness: 0.35 });
    const WIN = { w: 1.30, h: 1.30, y: 1.72 };
    const winGeo = { glass: new THREE.PlaneGeometry(WIN.w, WIN.h), slat: new THREE.BoxGeometry(0.02, 0.05, WIN.w - 0.05),
                     frameV: new THREE.BoxGeometry(0.04, WIN.h + 0.09, 0.06), frameH: new THREE.BoxGeometry(0.04, 0.06, WIN.w + 0.09),
                     mullV: new THREE.BoxGeometry(0.03, WIN.h, 0.045), mullH: new THREE.BoxGeometry(0.03, 0.045, WIN.w) };
    for (const wzz of ROW_Z) {
      const gl = new THREE.Mesh(winGeo.glass, matGlass);
      gl.position.set(-R.x + 0.012, WIN.y, wzz); gl.rotation.y = Math.PI / 2; world.add(gl);
      for (const dy of [-WIN.h / 2, WIN.h / 2]) { const fr = new THREE.Mesh(winGeo.frameH, matFrame); fr.position.set(-R.x + 0.02, WIN.y + dy, wzz); world.add(fr); }
      for (const dz of [-WIN.w / 2, WIN.w / 2]) { const fr = new THREE.Mesh(winGeo.frameV, matFrame); fr.position.set(-R.x + 0.02, WIN.y, wzz + dz); world.add(fr); }
      // the panes: one bar across, one up the middle
      const mh = new THREE.Mesh(winGeo.mullH, matFrame); mh.position.set(-R.x + 0.02, WIN.y + 0.10, wzz); world.add(mh);
      const mv = new THREE.Mesh(winGeo.mullV, matFrame); mv.position.set(-R.x + 0.02, WIN.y, wzz); world.add(mv);
      // the top light's louvres, tilted open
      for (let i = 0; i < 3; i++) {
        const sl = new THREE.Mesh(winGeo.slat, matFrame);
        sl.position.set(-R.x + 0.045, WIN.y + 0.24 + i * 0.16, wzz); sl.rotation.z = 0.55; world.add(sl);
      }
    }
    let winK = 0;
    const GLASS_DAY = { c: new THREE.Color(0xcfdfe8), e: new THREE.Color(0xdfe9ef), i: 0.9 };
    const GLASS_NIGHT = { c: new THREE.Color(0x0b1220), e: new THREE.Color(0x14203a), i: 0.35 };
    function setWindows(k) {
      winK = Math.max(0, Math.min(1, k));
      matGlass.color.copy(GLASS_DAY.c).lerp(GLASS_NIGHT.c, winK);
      matGlass.emissive.copy(GLASS_DAY.e).lerp(GLASS_NIGHT.e, winK);
      matGlass.emissiveIntensity = GLASS_DAY.i + (GLASS_NIGHT.i - GLASS_DAY.i) * winK;
    }
    setWindows(1);            // v7.5: play begins at 21:58 — dark glass; only the film's dusk drives this 0 -> 1

    /* v7.2: the dressing a bunk has and a render does not — an extinguisher
       and a bin by the entrance, a broom in the corner, a bucket by the
       block door */
    {
      const ext = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.5, 12),
        new THREE.MeshStandardMaterial({ color: 0xb8241c, roughness: 0.45, metalness: 0.3 }));
      // on the far side of the door from the sergeant (his stand is x 1.3; the first try put it in his back)
      ext.position.set(DOOR_IN.x - 0.85, 0.95, -R.z + 0.14); world.add(ext);
      const extTop = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 8), matMetal);
      extTop.position.set(DOOR_IN.x - 0.85, 1.26, -R.z + 0.14); world.add(extTop);
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.06), matMetal);
      bracket.position.set(DOOR_IN.x - 0.85, 0.75, -R.z + 0.09); world.add(bracket);
      const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.56, 14),
        new THREE.MeshStandardMaterial({ color: 0x4a5a4e, roughness: 0.7 }));
      bin.position.set(DOOR_IN.x - 1.4, 0.28, -R.z + 0.36); bin.castShadow = !LOW; world.add(bin);
      const broom = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 6),
        new THREE.MeshStandardMaterial({ color: 0x8a6a3a, roughness: 0.8 }));
      broom.position.set(-R.x + 0.16, 0.66, R.z - 0.42); broom.rotation.z = -0.14; broom.rotation.x = 0.06; world.add(broom);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.3),
        new THREE.MeshStandardMaterial({ color: 0x5a4a2a, roughness: 0.95 }));
      head.position.set(-R.x + 0.25, 0.06, R.z - 0.4); world.add(head);
      const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.28, 12),
        new THREE.MeshStandardMaterial({ color: 0xd9b23a, roughness: 0.6 }));
      bucket.position.set(DOOR_WC.x + 0.85, 0.14, R.z - 0.3); world.add(bucket);

      /* v9.1: what stands where the entrance used to be. Sealing the −z wall
         (above) left 12 m² of blank paint in the middle of the shot the film
         ends on, so the wall is dressed the way a bunk's is: a rail of hooks
         with two towels on it, and a first-aid box beside them. All
         primitives, no download, and all of it flat against the wall — the
         blockers box the WALL, so nothing here is walked into. */
      const matRail = new THREE.MeshStandardMaterial({ color: 0x8d949a, roughness: 0.5, metalness: 0.5 });
      const rail = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.035, 0.035), matRail);
      rail.position.set(0, 1.72, -R.z + 0.07); world.add(rail);
      for (const hx of [-0.6, -0.3, 0, 0.3, 0.6]) {
        const hook = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.09, 0.022), matRail);
        hook.position.set(hx, 1.67, -R.z + 0.10); world.add(hook);
      }
      const matTowel = [0x9fb0a4, 0x6f7f92];
      [-0.3, 0.3].forEach((tx, i) => {
        const tw = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.62, 0.045),
          new THREE.MeshStandardMaterial({ color: matTowel[i], roughness: 0.95 }));
        tw.position.set(tx, 1.35, -R.z + 0.10); tw.rotation.z = i ? 0.03 : -0.04; world.add(tw); if (ctx.props) ctx.props.swap(tw, 'cloth', { kind: 'towel', seed: i + 2, paint: { cloth: tw.material } });      // (v35.0, R316: they were two blocks)
      });
      const aid = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.30, 0.13),
        new THREE.MeshStandardMaterial({ color: 0xe6e2d6, roughness: 0.7 }));
      aid.position.set(1.05, 1.62, -R.z + 0.08); world.add(aid);
      const cross = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.01),
        new THREE.MeshStandardMaterial({ color: 0xb8241c, roughness: 0.6 }));
      cross.position.set(1.05, 1.62, -R.z + 0.145); world.add(cross);
      const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.16, 0.01),
        new THREE.MeshStandardMaterial({ color: 0xb8241c, roughness: 0.6 }));
      crossV.position.set(1.05, 1.62, -R.z + 0.145); world.add(crossV);
      /* v35.0 (Chad's R316, 29 Dec 2026: "The graphic improvements are still not significant enough") THE BUNK IS A BUNK. Lit and still, it was a bare hall with beds: a cylinder for an extinguisher, a block for the first aid, blank walls, a blank ceiling over half of his screen. Now: gloss paint to the shoulder with its line, concrete beams and the conduit that feeds the lamps, the stores' rack, crates and suitcases on the lockers, boots under the beds, notices; real, scanned things (Poly Haven, CC0; src/props `dress`), what no scan gives made properly (src/props/home.mjs). Nothing of his is moved or gone */
      if (ctx.props && ctx.props.told.on) { const PR = ctx.props, H = Math.PI / 2, P2 = PR.picture, N = -R.z, D = 1.02;
        PR.swap(ext, 'extinguisher', { with: [extTop], paint: { case: ext.material } }); PR.swap(bin, 'bin', { paint: { body: bin.material } }); PR.swap(bucket, 'bucket', { paint: { body: bucket.material } });
        /* (30 Dec 2026, Chad's R360, "Some chapters look completely off from what i intended": here his wall had been given a paint of mine, two to four times as light as his, and the room was another room. His wall is his again, its colour to the point; the scan gives it its grain and nothing else: skins.json) */ const mDado = new THREE.MeshStandardMaterial({ color: 0x5d5a4c, roughness: 0.42 }); mDado.name = 'mDado';
        PR.put(world, [R.x * 2, D, 0.006], [[0, D / 2, N + 0.004, 0]], 'dado', { paint: { dado: mDado, line: 0x3f3d33 } }); PR.put(world, [2.2, D, 0.006], [[-4.9, D / 2, R.z - 0.004, Math.PI]], 'dado', { paint: { dado: mDado, line: 0x3f3d33 } }); PR.put(world, [8.8, D, 0.006], [[1.6, D / 2, R.z - 0.004, Math.PI]], 'dado', { paint: { dado: mDado, line: 0x3f3d33 } }); PR.put(world, [R.z * 2, D, 0.006], [[-R.x + 0.004, D / 2, 0, H]], 'dado', { paint: { dado: mDado, line: 0x3f3d33 } }); PR.put(world, [2.8, D, 0.006], [[R.x - 0.004, D / 2, -2.6, -H], [R.x - 0.004, D / 2, 2.6, -H]], 'dado', { paint: { dado: mDado, line: 0x3f3d33 } });
        PR.put(world, [0.24, 0.21, R.z * 2], [-4.25, -1.42, 1.42, 4.25].map(x => [x, R.h - 0.104, 0]), 'post', { b: 0.012, paint: { wall: matCeil } });
        PR.put(world, [R.z * 2, 0.03, 0.03], [[-2.6, R.h - 0.014, 0, H], [2.6, R.h - 0.014, 0, H]], 'conduit', { boxes: [-2.0, 2.4] }); PR.put(world, [5.2, 0.03, 0.03], [[0, R.h - 0.014, N + 0.12, 0]], 'conduit', {}); PR.put(world, [R.x * 2, 0.05, 0.05], [[0, 2.62, R.z - 0.05, Math.PI]], 'conduit', { r: 0.024, step: 1.5, paint: { pvc: 0x8c9090 } });
        PR.dress(world, [
          ['ph_medical_box', 1.05, 1.62, N + 0.012, 0, { w: 0.44, lean: [H, 0], with: [aid, cross, crossV] }], ['ph_wooden_broom', -R.x + 0.24, 0, R.z - 0.42, H, { h: 1.42, lean: [-0.13, 0], with: [broom, head] }], ['ph_fire_alarm', R.x - 0.004, 1.42, -1.42, -H, { h: 0.16 }],
          ['ph_worn_metal_rack', 2.92, 0, R.z - 0.31, Math.PI, { h: 1.75 }], ['ph_ammo_box', 2.66, 0.40, R.z - 0.32, 0.1, { h: 0.2 }], ['ph_ammo_box', 2.80, 0.40, R.z - 0.32, 0, { h: 0.2 }], ['ph_ammo_box', 2.94, 0.40, R.z - 0.31, -0.08, { h: 0.2 }], ['ph_ammo_box', 3.12, 0.40, R.z - 0.32, 0.3, { h: 0.2 }], ['ph_metal_jerrycan_green', 2.72, 0.85, R.z - 0.31, 1.5, { h: 0.40 }], ['ph_metal_jerrycan_green', 2.94, 0.85, R.z - 0.32, 1.62, { h: 0.40 }], ['ph_metal_jerrycan_green', 3.15, 0.85, R.z - 0.31, 1.5, { h: 0.40 }], ['ph_metal_toolbox', 2.80, 1.30, R.z - 0.31, 3.2, { w: 0.40 }], ['ph_plastic_crate_03', 3.17, 1.30, R.z - 0.31, 1.6, { h: 0.24, tint: 0x9aa89a }], ['ph_wooden_military_crate', 2.92, 1.75, R.z - 0.31, Math.PI, { w: 0.82 }],
          ['ph_cardboard_box_01', -5.72, 1.80, 2.30, 0.12, { h: 0.27 }],
          ...[-3.0, -1.5, 0, 1.5, 3.0].map((z, i) => ['ph_rubber_boots', -3.92, 0, z + (i % 2 ? 0.10 : -0.14), H + (i - 2) * 0.07, { parts: /boots$/, h: 0.27, tint: 0x3d3b39 }]), ...[-3.35, -2.2, 2.2, 3.35].map((z, i) => ['ph_rubber_boots', 3.92, 0, z + (i % 2 ? -0.12 : 0.12), -H + (i - 2) * 0.08, { parts: /boots$/, h: 0.27, tint: 0x3d3b39 }]),
          ['ph_clipboard', -0.58, 0.762, 2.52, 0.4], ['ph_modified_thermos', 0.60, 0.762, 2.62, 0.7, { h: 0.27 }], ['ph_binder_notebook', 0.58, 0.762, 2.38, 0.2, { w: 0.4 }]
        ]);
        /* (Chad's R318: "Whats this on top of the lockers?", of a travel case) what a recruit keeps there: his kit bag, his helmet, his blankets folded square */
        PR.put(world, [0.68, 0.32, 0.36], [[-5.70, 1.962, -2.25, H + 0.06], [-5.71, 1.962, 0.72, H - 0.05], [5.70, 1.962, -1.42, -H + 0.04]], 'duffel', { seed: 3 }); PR.put(world, [0.46, 0.21, 0.60], [[-5.72, 1.905, -0.82, 0.03], [5.71, 1.905, 1.36, -0.04]], 'blankets', { n: 3, paint: { cloth: 0x5b6350 } }); PR.put(world, [0.255, 0.165, 0.29], [[-5.70, 2.092, -0.74, H + 0.3], [5.69, 2.092, 1.30, -H - 0.2]], 'helmet', {});
        const card = { wait: 0xb9b29c, rough: 0.85 }; PR.put(world, [0.44, 0.66, 0.02], [[-2.42, 1.74, N + 0.011, 0], [-0.86, 2.10, R.z - 0.011, Math.PI]], 'sheet', { curl: 0.006, paint: { face: P2('ph_knots', card) } }); PR.put(world, [0.44, 0.66, 0.02], [[3.24, 1.74, N + 0.011, 0], [0.86, 2.10, R.z - 0.011, Math.PI]], 'sheet', { curl: 0.007, paint: { face: P2('ph_drinkwater', card) } });
        PR.put(world, [0.146, 0.086, 0.02], [[-2.62, 1.30, R.z - 0.015, Math.PI], [1.02, 1.12, N + 0.011, 0]], 'plate', { n: 3 }); PR.put(world, [0.024, 1.62, 0.014], [[-2.62, 2.16, R.z - 0.012, Math.PI]], 'trunk', {}); }
    }

