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
    const waterPos = new Float32Array(WATER_N * 3);
    for (let i = 0; i < WATER_N; i++) {
      waterPos[i * 3] = WATER_AT.x + (Math.random() - 0.5) * 0.22;
      waterPos[i * 3 + 1] = Math.random() * 2.1;
      waterPos[i * 3 + 2] = WATER_AT.z + (Math.random() - 0.5) * 0.18;
    }
    waterGeo.setAttribute('position', new THREE.BufferAttribute(waterPos, 3));
    const water = new THREE.Points(waterGeo, new THREE.PointsMaterial({
      map: dotTex, color: 0xdde8ff, size: 0.085, transparent: true, opacity: 0.8, depthWrite: false }));
    water.visible = false;
    world.add(water);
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
    function setShower(on) { showerOn = !!on; water.visible = streak.visible = puddle.visible = showerOn; showerLight.intensity = showerOn ? 2.4 : 0; }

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
      const far = new THREE.Mesh(new THREE.BoxGeometry(bd, bh, bw), matWall);
      far.position.set(bx, bh / 2, 0); far.receiveShadow = true; world.add(far); walls.push(far);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(bd + 0.7, 0.5, bw + 0.7),
        new THREE.MeshStandardMaterial({ color: 0x8a9a7c, roughness: 0.9 }));
      cap.position.set(bx, bh + 0.25, 0); world.add(cap);
      // its floor bands and windows, on the face the line looks at
      const matBand = new THREE.MeshStandardMaterial({ color: 0xd79a52, roughness: 0.9 });
      const matPane = new THREE.MeshStandardMaterial({ color: 0x2a3a44, roughness: 0.35, metalness: 0.3 });
      for (let f = 0; f < 3; f++) {
        const y = 2.4 + f * 3.3;
        const bnd = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.3, bw + 0.4), matBand);
        bnd.position.set(bx - bd / 2 - 0.05, y + 1.5, 0); world.add(bnd);
        for (let i = 0; i < 13; i++) {
          const w = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.3, 1.6), matPane);
          w.position.set(bx - bd / 2 - 0.08, y, -bw / 2 + 2.4 + i * 3.5); world.add(w);
        }
      }
      // the grass beyond, and under the trees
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

