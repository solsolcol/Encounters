    /* ---------------------------------------------- the board, the clock */
    const board = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.95), matBoard);
    board.position.set(2.0, 1.55, -R.z + 0.01);
    world.add(board);
    const clockFace = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.30), matClock);
    clockFace.position.set(DOOR_WC.x, 2.55, R.z - 0.01);
    clockFace.rotation.y = Math.PI;
    world.add(clockFace);
    clock.set('21:58');

    /* ------------------------------------------------------ the block ---- */
    const blockWalls = [];
    function bwall(w, h, d, x, y, z, mat = matTile) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.receiveShadow = true;
      world.add(m); blockWalls.push(m);
      return m;
    }
    {
      const bx = (BLOCK.x0 + BLOCK.x1) / 2, bw = BLOCK.x1 - BLOCK.x0, bd = BLOCK.z1 - BLOCK.z0, bz = (BLOCK.z0 + BLOCK.z1) / 2;
      /* v7.2: the side walls begin at the bunk wall's BACK face — begun at
         its inner face (z = 4.0) they were coplanar with it and fought it
         for the pixels: a white stripe down the far wall in every shot */
      const wz0 = BLOCK.z0 + R.wall, wd = BLOCK.z1 - wz0, wz = (wz0 + BLOCK.z1) / 2;
      const f = new THREE.Mesh(new THREE.PlaneGeometry(bw, bd), matTileFloor);
      f.rotation.x = -Math.PI / 2; f.position.set(bx, 0.002, bz); f.receiveShadow = true; world.add(f);
      const c = new THREE.Mesh(new THREE.PlaneGeometry(bw, bd), matCeil);
      c.rotation.x = Math.PI / 2; c.position.set(bx, R.h, bz); world.add(c);
      bwall(R.wall, R.h, wd, BLOCK.x0 - R.wall / 2, R.h / 2, wz);            // −x
      bwall(R.wall, R.h, wd, BLOCK.x1 + R.wall / 2, R.h / 2, wz);            // +x (the partition)
      bwall(bw + R.wall * 2, R.h, R.wall, bx, R.h / 2, BLOCK.z1 + R.wall / 2); // far wall
      /* the wall the block shares with the bunk faces it in tile — WITH THE
         DOORWAY CUT OUT OF IT (v9.1). Chad: "when i walk into the toilet, and
         then turn back to my bed, i cannot see the entrance/door to get back
         to my bed." He was describing this plane exactly: it ran the full
         5.5 m of the shared wall at full height and covered the opening, so
         from inside the block the way out was a flat sheet of tile. It is not
         a blocker, so he could always WALK through it — which is worse, not
         better: the block had no visible exit and the one that worked was
         invisible. Three pieces now, left of the door, right of it, and the
         lintel over it, so the lit bunk shows through the hole. */
      {
        const bz = BLOCK.z0 + R.wall + 0.01;
        const dl = DOOR_WC.x - DOOR_WC.w / 2, dr = DOOR_WC.x + DOOR_WC.w / 2;
        const piece = (w, h, x, y) => {
          const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), matTile);
          m.position.set(x, y, bz); world.add(m);
        };
        piece(dl - BLOCK.x0, R.h, (BLOCK.x0 + dl) / 2, R.h / 2);
        piece(BLOCK.x1 - dr, R.h, (dr + BLOCK.x1) / 2, R.h / 2);
        piece(DOOR_WC.w, R.h - DOOR_WC.h, DOOR_WC.x, (R.h + DOOR_WC.h) / 2);
        /* and a jamb round the opening, so it still reads as a doorway when
           the bunk beyond it is dark */
        const matJamb = new THREE.MeshStandardMaterial({ color: 0x7f8a84, roughness: 0.7 });
        for (const jx of [dl, dr]) {
          const j = new THREE.Mesh(new THREE.BoxGeometry(0.05, DOOR_WC.h, 0.05), matJamb);
          j.position.set(jx, DOOR_WC.h / 2, bz - 0.03); world.add(j);
        }
        const head = new THREE.Mesh(new THREE.BoxGeometry(DOOR_WC.w + 0.1, 0.05, 0.05), matJamb);
        head.position.set(DOOR_WC.x, DOOR_WC.h, bz - 0.03); world.add(head);
      }
      // four cubicles along the far wall, a low partition each, a shower head each
      for (let i = 0; i < 3; i++) {
        bwall(0.06, 2.0, 1.1, BLOCK.x0 + 1.35 * (i + 1) - 0.02, 1.0, BLOCK.z1 - 0.55);
      }
      for (let i = 0; i < 4; i++) {
        const hx = BLOCK.x0 + 0.65 + 1.35 * i;
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.9, 6), matMetal);
        pipe.position.set(hx, 1.7, BLOCK.z1 - 0.06); world.add(pipe);
        const head = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.03, 0.06, 10), matMetal);
        head.position.set(hx, 2.15, BLOCK.z1 - 0.14); head.rotation.x = 0.9; world.add(head);
      }
      /* (v35.0) THE PIPE COMES OUT OF A TAP. It ended in the middle of the wall with nothing on it, under a man who has just said "a timer tap": the push button every
         barracks shower has, its rose on the tile, the arm that carries the head, two clips, and a drain where the water goes. */
      {
        const matTap = new THREE.MeshStandardMaterial({ color: 0x9aa3aa, roughness: 0.34, metalness: 0.5 }), wall = BLOCK.z1, pz = wall - 0.06;
        const [gc, gx] = cnv(128); gx.fillStyle = '#6d757b'; gx.fillRect(0, 0, 128, 128); gx.fillStyle = '#0b0d0f';
        for (let r = 0; r < 7; r++) for (let k = 0; k < 2; k++) gx.fillRect(16 + k * 50, 15 + r * 15, 44, 7);
        gx.strokeStyle = '#3a4046'; gx.lineWidth = 5; gx.strokeRect(3, 3, 122, 122);
        const grate = new THREE.CanvasTexture(gc); grate.colorSpace = THREE.SRGBColorSpace; const matGrate = new THREE.MeshStandardMaterial({ map: grate, roughness: 0.42, metalness: 0.35 });
        const taps = new THREE.Group(); world.add(taps); const bit = (geo, x, y, z, m = matTap) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); taps.add(o); return o; };
        for (let i = 0; i < 4; i++) {
          const hx = BLOCK.x0 + 0.65 + 1.35 * i, along = (r0, r1, l, y, z, n = 18) => { const o = bit(new THREE.CylinderGeometry(r0, r1, l, n), hx, y, z); o.rotation.x = Math.PI / 2; return o; };
          bit(new THREE.SphereGeometry(0.019, 12, 9), hx, 2.15, pz, matMetal);                                    // the bend, and the arm out to the head
          { const arm = bit(new THREE.CylinderGeometry(0.012, 0.012, 0.08, 8), hx, 2.152, pz - 0.04, matMetal); arm.rotation.x = Math.PI / 2; }
          for (const y of [1.52, 1.94]) { bit(new THREE.BoxGeometry(0.052, 0.018, 0.012), hx, y, wall - 0.006, matMetal); bit(new THREE.BoxGeometry(0.034, 0.018, 0.056), hx, y, wall - 0.036, matMetal); }
          bit(new THREE.CylinderGeometry(0.021, 0.021, 0.022, 6), hx, 1.255, pz);                                 // the nut the pipe goes into
          bit(new THREE.CylinderGeometry(0.025, 0.025, 0.078, 18), hx, 1.206, pz); bit(new THREE.SphereGeometry(0.025, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), hx, 1.167, pz).scale.y = 0.45;
          along(0.044, 0.047, 0.012, 1.206, wall - 0.006, 26); along(0.015, 0.015, 0.05, 1.206, wall - 0.035);     // the rose on the tile, and the stub behind it
          along(0.018, 0.02, 0.026, 1.206, pz - 0.034); along(0.027, 0.03, 0.014, 1.206, pz - 0.053, 26);          // the button's neck, and the button
          { const cap = bit(new THREE.SphereGeometry(0.027, 26, 8, 0, Math.PI * 2, 0, Math.PI / 2), hx, 1.206, pz - 0.06); cap.rotation.x = -Math.PI / 2; cap.scale.y = 0.24; }
          const dr = bit(new THREE.PlaneGeometry(0.15, 0.15), hx, 0.010, wall - 0.42, matGrate); dr.rotation.x = -Math.PI / 2; dr.receiveShadow = true;
        }
        fuse(THREE, taps);
      }
      // a drain in the corridor, a timer tap on the partition
      const drain = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), matDrain);
      drain.rotation.x = -Math.PI / 2; drain.position.set(-3.2, 0.004, 5.2); world.add(drain);
      const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.18, 8), matMetal);
      tap.rotation.z = Math.PI / 2; tap.position.set(BLOCK.x1 - 0.1, 1.05, 5.0); world.add(tap);
    }
    /* THE WATER: the far cubicle's shower, a sheet of falling drops that the
       night turns on. Points, cheap, hidden until then. */
    const WATER_N = LOW ? 60 : 140;
    const WATER_AT = { x: BLOCK.x0 + 0.65 + 1.35 * 3, z: BLOCK.z1 - 0.18 };
    const waterGeo = new THREE.BufferGeometry();
    const waterPos = new Float32Array(WATER_N * 3), waterOff = [];
    /* (v35.0) THE WATER FALLS IN LINES. Each drop was a soft ball as wide as a hand; each is a thin line now, longer than it is wide by thirty, and they spread from the
       head's own width to the width they had at the floor, where they break: small drops jump off the tile. */
    const waterPut = (i, y) => { const w = 0.34 + 0.66 * Math.min(1, Math.max(0, 1 - y / 2.1)); waterPos[i * 3] = WATER_AT.x + waterOff[i][0] * w; waterPos[i * 3 + 1] = y; waterPos[i * 3 + 2] = WATER_AT.z + waterOff[i][1] * w; };
    for (let i = 0; i < WATER_N; i++) {
      waterOff.push([(Math.random() - 0.5) * 0.24, (Math.random() - 0.5) * 0.20]);
      waterPut(i, Math.random() * 2.1);
    }
    waterGeo.setAttribute('position', new THREE.BufferAttribute(waterPos, 3));
    const lineTex = makeWaterLine(THREE, cnv);
    const water = new THREE.Points(waterGeo, new THREE.PointsMaterial({
      map: lineTex, color: 0xdde8ff, size: 0.20, transparent: true, opacity: 0.8, depthWrite: false }));
    water.visible = false;
    world.add(water);
    const SPLASH_N = LOW ? 26 : 46, splashGeo = new THREE.BufferGeometry(), splashPos = new Float32Array(SPLASH_N * 3), splashOf = [];
    for (let i = 0; i < SPLASH_N; i++) splashOf.push([Math.random() * Math.PI * 2, 0.35 + Math.random() * 0.65, Math.random(), (Math.random() - 0.5) * 0.18, (Math.random() - 0.5) * 0.14]);
    splashGeo.setAttribute('position', new THREE.BufferAttribute(splashPos, 3));
    let splashT = 0, showerTail = 0;
    const splashPut = () => { splashOf.forEach(([a, k, ph, ox, oz], i) => { const u = (splashT * (2.2 + 1.3 * (1 - k)) + ph) % 1; splashPos[i * 3] = WATER_AT.x + ox + Math.sin(a) * 0.16 * k * u; splashPos[i * 3 + 1] = 0.015 + 0.17 * k * k * 4 * u * (1 - u); splashPos[i * 3 + 2] = WATER_AT.z + oz - Math.abs(Math.cos(a)) * 0.15 * k * u; }); };
    splashPut();
    const splash = new THREE.Points(splashGeo, new THREE.PointsMaterial({ map: dotTex, color: 0xdde8ff, size: 0.022, transparent: true, opacity: 0.85, depthWrite: false }));
    splash.visible = false; splash.frustumCulled = false;
    world.add(splash);
    /* and a falling SHEET behind the drops — white drops vanish against
       white tile (the scene frames showed a dry cubicle with the loop
       running), a scrolling streak plane does not */
    const streakTex = makeStreaks(THREE, cnv);
    const streak = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 2.1),
      new THREE.MeshBasicMaterial({ map: streakTex, color: 0x9fb6d0, transparent: true, opacity: 0.7,
        side: THREE.DoubleSide, depthWrite: false, fog: false }));
    streak.position.set(WATER_AT.x, 1.05, WATER_AT.z + 0.02);
    streak.visible = false;
    world.add(streak);
    const puddle = new THREE.Mesh(new THREE.CircleGeometry(0.3, 16),
      new THREE.MeshStandardMaterial({ color: 0x6f7c86, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.55 }));
    puddle.rotation.x = -Math.PI / 2; puddle.position.set(WATER_AT.x, 0.006, WATER_AT.z - 0.1);
    puddle.visible = false;
    world.add(puddle);
    const showerLight = new THREE.PointLight(0xa8bce0, 0, 3.4, 2.0);
    showerLight.position.set(WATER_AT.x, 1.6, WATER_AT.z - 0.4);
    scene.add(showerLight); owned.push(showerLight);
    let showerOn = false;
    /* (v35.0) shut, it falls out: what has left the head still reaches the floor, half a second of it */
    function setShower(on) { showerTail = !on && showerOn ? 0.55 : 0; showerOn = !!on; streak.material.opacity = 0.7; water.visible = streak.visible = puddle.visible = splash.visible = showerOn || showerTail > 0; showerLight.intensity = showerOn ? 2.4 : 0; }

    /* ----------------------------------------------------- the balcony --- */
    {
      const bf = new THREE.Mesh(new THREE.PlaneGeometry(BALC.x1 - BALC.x0, BALC.z1 - BALC.z0), matFloor.clone());
      bf.material.color.setHex(0xb8b4a8);
      bf.rotation.x = -Math.PI / 2; bf.position.set((BALC.x0 + BALC.x1) / 2, 0.001, 0); bf.receiveShadow = true; world.add(bf);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(BALC.x1 - BALC.x0 + 0.2, 0.25, BALC.z1 - BALC.z0), matCeil);
      roof.position.set((BALC.x0 + BALC.x1) / 2, R.h + 0.12, 0); roof.castShadow = !LOW; world.add(roof);
      /* v9.2: NO PARAPET. Chad: "remove the parapet entirely instead of just
         cutting a gate." It was a 1 m wall the whole length of the balcony
         and it was the only thing between the player and the square, which
         is where the fall-in happens now. Taking it out rather than cutting
         a gate in it costs nothing and buys something: the march code needs
         no new gate at all — `marchLegs` already routes through the bunk's
         own wall and then runs across open floor, and open floor is now
         everything from the bed row to the yellow line. The roof columns and
         the two end walls stay, so the balcony still reads as a storey. */
      // two columns holding the roof, at the ends
      for (const cz of [BALC.z0 + 0.3, BALC.z1 - 0.3]) {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.3, R.h, 0.3), matWall);
        col.position.set(BALC.x1 - 0.15, R.h / 2, cz); world.add(col); walls.push(col);
      }
      // the outer face of the bunk's +x wall is the balcony's inner wall; it is the same wall
      // the ends of the balcony: low walls so it reads as a storey, not a stage
      for (const ez of [BALC.z0, BALC.z1]) {
        const e = new THREE.Mesh(new THREE.BoxGeometry(BALC.x1 - BALC.x0, R.h, 0.2), matWall);
        e.position.set((BALC.x0 + BALC.x1) / 2, R.h / 2, ez); e.receiveShadow = true; world.add(e); walls.push(e);
      }
    }

    /* (v35.0: the hour on the block across the square: 1 the film's morning, 0 the evening he falls in on, by the corridor lamps) */
    let sunNow = 0, campU = null; const campHour = (k) => { if (campU) campU.hour(k > 0.02 ? { amb: [k, k, k], sun: k, night: 0, lamps: 0.55 } : { amb: [0.036, 0.044, 0.066], sun: 0, night: 0.95, lamps: 1.0 }); };
    /* --------------------------------------------- THE PARADE SQUARE (v9.2)
       Chad: "instead of falling in at the yellow line at the balcony, i want
       everyone to fall in at the parade square with the carpark type ground.
       Everyone falls in at the parade square in a single line (with yellow
       line) and they are facing the other block."

       This square already existed — a flat tarmac plane from the parapet out
       to x 40, laid at v7.1 as something to LOOK at from the balcony. It is a
       PLACE now: the parapet is gone (above), the player's bounds reach x 20,
       and the whole fall-in happens out here.

       What makes a Tekong square read as a car park is not the asphalt, which
       it already had, but the PAINT — so it gets the v8.9 recipe's bays as
       real geometry: standard 2.5 m bays, 5.0 m deep, two rows back to back
       with a shared head line, in ONE InstancedMesh. Geometry rather than a
       texture for the same reason as v8.9: a 10 cm stripe on an 11.5 m tile is
       two texels and aliases to nothing.

       THE BAYS START AT x 21, which is past where anyone stands — the line is
       at 14 and the two seniors at 17.6 and 18.8 — so the inspection happens
       on clear tarmac with the car park behind it, which is what a square that
       is a car park six days a week actually looks like.                    */
    {
      const sq = new THREE.Mesh(new THREE.PlaneGeometry(SQUARE.x1 - SQUARE.x0, SQUARE.z1 - SQUARE.z0), matTarmac);
      sq.rotation.x = -Math.PI / 2; sq.position.set((SQUARE.x0 + SQUARE.x1) / 2, -0.02, 0); sq.receiveShadow = true;
      world.add(sq);
      // THE FALL-IN LINE, painted yellow, one line across the square
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.10, 12), matLine);
      line.rotation.x = -Math.PI / 2; line.position.set(SQ.line, -0.012, 0); world.add(line);
      /* the bays: dividers 5 m deep every 2.5 m across two rows, and the head
         line the two rows share. One draw call for the lot. */
      {
        const BAY_W = 2.5, BAY_D = 5.0, X0 = 21, ZN = 22;
        const divs = [];
        for (const xc of [X0 + BAY_D / 2, X0 + BAY_D * 1.5]) {
          for (let z = -ZN; z <= ZN + 0.01; z += BAY_W) divs.push({ x: xc, z, w: BAY_D, d: 0.10 });
        }
        divs.push({ x: X0 + BAY_D, z: 0, w: 0.10, d: ZN * 2 });          // the shared head line
        const bays = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1),
          new THREE.MeshStandardMaterial({ color: 0x8e8f88, roughness: 0.95 }), divs.length);
        const mtx = new THREE.Matrix4(), q = new THREE.Quaternion();
        q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
        divs.forEach((d, i) => {
          mtx.compose(new THREE.Vector3(d.x, -0.011, d.z), q, new THREE.Vector3(d.w, d.d, 1));
          bays.setMatrixAt(i, mtx);
        });
        bays.instanceMatrix.needsUpdate = true;
        bays.computeBoundingSphere();          // v8.6: so the stand culls like every other one
        world.add(bays);
      }
      /* THE OTHER BLOCK — what the line faces. Low and long and 19 m past the
         line, so it fills the eye without filling the sky: measured from the
         balcony it stands about 25 degrees tall, a building across a square
         rather than a wall at the end of one. */
      const bw = 46, bh = 11, bd = 10, bx = 38;
      const n5 = world.children.length;                    // (v35.0: from here to the grass, the block as it was)
      const far = new THREE.Mesh(new THREE.BoxGeometry(bd, bh, bw), matWall);
      far.position.set(bx, bh / 2, 0); far.receiveShadow = true; world.add(far); walls.push(far);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(bd + 0.7, 0.5, bw + 0.7),
        new THREE.MeshStandardMaterial({ color: 0x8a9a7c, roughness: 0.9 }));
      cap.position.set(bx, bh + 0.25, 0); world.add(cap);
      // its floor bands and windows, on the face the line looks at
      const matBand = new THREE.MeshStandardMaterial({ color: 0xd79a52, roughness: 0.9 });
      const matPane = new THREE.MeshStandardMaterial({ color: 0x2a3a44, roughness: 0.35, metalness: 0.3 }), P9 = [];
      for (let f = 0; f < 3; f++) {
        const y = 2.4 + f * 3.3;
        const bnd = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.3, bw + 0.4), matBand);
        bnd.position.set(bx - bd / 2 - 0.05, y + 1.5, 0); world.add(bnd);
        for (let i = 0; i < 13; i++) {
          const w = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.3, 1.6), matPane);
          w.position.set(bx - bd / 2 - 0.08, y, -bw / 2 + 2.4 + i * 3.5); world.add(w); P9.push(w);
        }
      }
      if (ctx.props) { ctx.props.swap(P9, 'window', { face: '-x', kind: 'louvre', panes: 2, blades: 8, thick: 0.26, hood: 0.3, paint: { wall: 0xcdc5b0, frame: 0x3b4247 }, room: { lit: 0.12, curtain: 0, walls: [0xcfd3c4, 0xc9c4b2], wide: 2 } }); ctx.props.put(world, [0.12, bh, 0.12], [-22.6, -7.9, 7.9, 22.6].map(z => [bx - bd / 2 - 0.07, bh / 2, z]), 'pipe', { face: '-x', r: 0.06, paint: { pvc: 0xb9b4a2 } }); }      // (v35.0, seam 128: they were dark boxes)
      // the grass beyond, and under the trees
      /* THE BLOCK AS IT REALLY IS (30 Dec 2026, Chad's R320: "i think you made the bmtc building look too old. I suggest you compare to some real photos"): five floors of open corridors, clean cream, yellow frames, red tiles (masters/up/e2c1/tekong/camp.py), in the old one's place, which stays solid behind it.
         Two lights: the film's morning, and the evening he falls in on, by its own corridor lamps */
      const old5 = world.children.slice(n5);
      if (ctx.props && ctx.props.place) ctx.props.place(world, 'ph_tkcamp', { light: ['ph_tkcampa'], night: ['ph_tkcampan'], shade: 'ph_tkcamps', env: 'ph_tkcampenv', sun: SUN_S, gain: 1.0, power: 1.46, top: 1.7, nightTop: 0.78, with: () => old5, then: (g, U) => { campU = U; campHour(sunNow); } });
      const gr = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), matGrass);
      gr.rotation.x = -Math.PI / 2; gr.position.set(56, -0.05, 0); gr.receiveShadow = true;
      world.add(gr);
    }
    /* the trees round the square, dealt from seed 7 (the v6.15/v6.17 kit) —
       Chad's three files, four kinds.

       v9.3: FIFTEEN OF THE TWENTY-TWO WERE INSIDE THE BUILDING. The far
       block is a solid box spanning x 33..43, z -23..23, and the stand was
       laid out along "the far edge of the square" before the block grew to
       that size — so two thirds of this chapter's trees were parsed, built,
       instanced and drawn entirely within an opaque box, where nothing could
       ever see them. Found by photographing the square for the flagpoles:
       two crowns poke through the block's face in the wide shot.

       They line the SIDES now, just outside the painted bays (z +/-25) with
       the rest tucked round the block's ends, which is where a camp's trees
       actually are and which frames the square from the line instead of
       standing behind a wall. Every spot is checked against the block's box
       and against the player's bounds (maxX 20, z -3.7..7.2). */
    const TREE_AT = [
      [14, -25], [20, -25], [26, -25], [32, -25], [38, -25],
      [14,  25], [20,  25], [26,  25], [32,  25], [38,  25],
      [44, -25], [46, -18], [46, 18], [44, 25], [50, 0],
      [44, -12], [45, 4], [44, 20], [30, -26], [31, 27], [48, -26], [49, 26]
    ];
    const treeStand = plantTrees(world, TREE_AT.map(([x, z], i) => ({ x, z, h: 6.4 + ((i * 29) % 9) * 0.3 })),
      { seed: 7, tint: new THREE.Color(0.92, 0.96, 0.88), roughness: 0.94, lowKeep: 0.55 });

