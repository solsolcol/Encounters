    /* ---------------------------------------------- THE ROAD POCKET (film)
       Chad's forest with its road (v11.2), 150 m off and inside its own
       painted dusk (chapter 1's memory-pocket recipe: a bubble whose back
       wall is a depth surface, so the harbour 150 m away never shows through
       it). Chad's Kamaz DRIVES the road with the section dozing on its
       benches and the player on the front of the left one, looking out of
       the open back; it stops two thirds of the way along, the file forms
       behind it, and the walk in is the road ahead. Every material is
       fog-free. Why the forest is the FILM's and not the harbour's:
       docs/V11.0-E2C3-PLAN.md §18. */
    const pocket = new THREE.Group();
    pocket.position.set(PK.x, 0, PK.z);
    pocket.visible = false;
    world.add(pocket);
    const pbox = (w, h, d, x, y, z, mat) => box(w, h, d, x, y, z, mat, pocket);
    const skyMat = new THREE.MeshBasicMaterial({ map: duskSky, side: THREE.BackSide, fog: false });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(130, 32, 18), skyMat); sky.position.y = 0; pocket.add(sky);
    const pGround = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), nf({ map: litterTex, color: 0x5a4a34, roughness: 1 }));
    pGround.rotation.x = -Math.PI / 2; pGround.position.y = -2.6; pocket.add(pGround);   // under the forest's deepest dip (−0.31 × FOREST.S)
    /* THE FOREST: the ground with the road painted into it and 1,480 tree
       cards, joined to three meshes offline (tools/prepforest.mjs), at
       FOREST.S, every material fog-free, the leaf cards a MASK cutout
       (v6.16's law). It lands async and `ready()` waits for it: a film that
       opens on a bare plane and pops a forest in is worse than a longer
       black. */
    const forest = new THREE.Group(); forest.scale.setScalar(FOREST.S); pocket.add(forest);
    let forestReady = false;
    loadGltf('forest').then(gltf => {
      if (!alive) return;
      const g = gltf.scene;
      g.traverse(o => {
        if (!o.isMesh || !o.material) return;
        const m = o.material;
        m.fog = false; m.roughness = 0.95; m.metalness = 0;
        if (m.alphaTest > 0 || m.transparent) { m.transparent = false; m.alphaTest = 0.45; m.side = THREE.DoubleSide; m.depthWrite = true; }
        if (m.map) m.map.anisotropy = 4;
        m.needsUpdate = true;
        o.castShadow = false; o.receiveShadow = false; o.frustumCulled = true;
      });
      forest.add(g); forestReady = true;
    }).catch(err => { console.warn('forest failed', err); ctx.loadFail && ctx.loadFail('forest', err); forestReady = true; });

    /* THE ROAD, AS NUMBERS: `roadAt(s, off)` is the point s metres along the
       traced centreline (off metres to the RIGHT of travel) in POCKET
       coordinates, with the terrain's own height there and the heading a
       vehicle driving it holds (0 = toward −z, the truck model's forward).
       The heading is read over a 5 m window rather than off one 2.8 m
       segment, so a polyline's corners are a steering wheel turning and not
       a truck snapping its nose. */
    const roadLen = (() => { let L = 0; for (let i = 1; i < ROAD.length; i++) L += Math.hypot(ROAD[i][0] - ROAD[i - 1][0], ROAD[i][2] - ROAD[i - 1][2]); return L * FOREST.S; })();
    function roadPos(s) {
      const S = FOREST.S; let acc = 0; s = Math.max(0, Math.min(roadLen, s));
      for (let i = 1; i < ROAD.length; i++) {
        const a = ROAD[i - 1], b = ROAD[i]; const seg = Math.hypot(b[0] - a[0], b[2] - a[2]) * S;
        if (acc + seg >= s || i === ROAD.length - 1) {
          const k = Math.max(0, Math.min(1, (s - acc) / seg));
          return { x: (a[0] + (b[0] - a[0]) * k) * S, y: (a[1] + (b[1] - a[1]) * k) * S, z: (a[2] + (b[2] - a[2]) * k) * S };
        }
        acc += seg;
      }
    }
    function roadAt(s, off = 0) {
      const p = roadPos(s), q0 = roadPos(s - 2.5), q1 = roadPos(s + 2.5);
      const dx = q1.x - q0.x, dz = q1.z - q0.z, dh = Math.hypot(dx, dz) || 1;
      return { x: p.x - dz / dh * off, y: p.y, z: p.z + dx / dh * off,
               ry: Math.atan2(-dx, -dz), pitch: Math.atan2(q1.y - q0.y, dh) };
    }

    // THE TONNER: Chad's Kamaz 5330 (assets/kamaz.glb, tools/preptruck.mjs) — cab at −z, open rear at +z, wheels on y = 0
    const TB = { w: 2.78, len: 4.56, floor: 1.48, seat: 1.93, h: 1.62 };   // the bed, MEASURED off the model: inner width and length, the floor, the bench seats, the headroom
    const truck = new THREE.Group(); truck.rotation.order = 'YXZ'; pocket.add(truck);
    let truckReady = false, truckBaseY = 0;
    loadGltf('kamaz').then(gltf => {
      if (!alive) return;
      const g = gltf.scene;
      g.traverse(o => { if (!o.isMesh || !o.material) return; o.material.fog = false; o.material.needsUpdate = true; if (o.material.map) o.material.map.anisotropy = 4; o.castShadow = false; o.receiveShadow = false; });
      truck.add(g); truckReady = true; if (ctx.props) ctx.props.roll(g, 'kamaz');      /* (Chad's R387: what drives turns its wheels) */
    }).catch(err => { console.warn('kamaz failed', err); ctx.loadFail && ctx.loadFail('kamaz', err); truckReady = true; });
    const tailPivot = new THREE.Group(); tailPivot.position.set(0, TB.floor, TB.len / 2); truck.add(tailPivot);   // the model's rear is open; the name the film and restore() know, now empty
    /* THE RIDERS: seven on the benches, dozing on the rig's own sitting take
       (Sit_and_Doze_Off — sampled seventeen times across its 17 s, the head
       stays 0.62 m over the hips throughout: an upright doze with no fold,
       v8.0's law). Its hips sit 0.54 m over the rig's origin and the bench
       0.45 over the floor, so a man whose origin is ON THE FLOOR sits on the
       bench; his hips land 0.05 m ahead of his origin, so x ±1.10 puts them
       over the bench centres at ±1.05, facing the aisle. The player is the
       seventh man, on the front of the left bench, and nobody sits within
       two metres of him on it — found by render: a man one seat along on
       the same bench is a helmet filling the right of the frame. */
    const riders = [];
    for (const [rx, rz] of [[-1.10, 0.35], [-1.10, 1.25], [1.10, -1.45], [1.10, -0.55], [1.10, 0.35], [1.10, 1.25]]) {
      const r = mkRig('fbosling', { parent: truck, x: rx, z: rz, ry: rx < 0 ? Math.PI / 2 : -Math.PI / 2, height: 1.74,
                                    idle: 'Sit_and_Doze_Off', phase: hash(riders.length, 61), rate: 0.9 + hash(riders.length, 62) * 0.2 });
      r.group.position.y = TB.floor;
      riders.push(r);
    }
    const CAM_SEAT = { x: -1.05, y: TB.floor + 1.12, z: -1.55 };   // a seated eye: the bench + 0.67
    /* THE DRIVE: from just inside the forest's edge to the brakes, 0.64 of
       the road, over the film's 0.3–17.0 (the film eases it: fast, then
       slowing to the stop). The camera RIDES: it is computed from the truck's
       own matrix every frame, so a seek lands on the same frame. */
    const DRIVE = { s0: 3.0, s1: roadLen * 0.64 };
    function driveTo(k) {
      const p = roadAt(DRIVE.s0 + (DRIVE.s1 - DRIVE.s0) * k);
      truck.position.set(p.x, p.y, p.z); truckBaseY = p.y;
      truck.rotation.x = p.pitch; truck.rotation.y = p.ry;
      truck.updateWorldMatrix(true, false);
    }
    const _seat = new THREE.Vector3();
    function rideCam(t) {
      /* (30 Dec 2026: the lens rides on the truck, and the truck rocked by the WORLD's clock (updateNotes, below): at another point of its rock each time the film was seen, up to 34 mm aside of where his film of 25 December has it. In the film it rocks by the film's own clock, from the very point it had there: the same picture every time, to the millimetre) */
      truck.rotation.z = Math.sin((t + 2.186667) * 3.1) * 0.006 * roadK; truck.updateWorldMatrix(true, false);
      _seat.set(CAM_SEAT.x, CAM_SEAT.y, CAM_SEAT.z); truck.localToWorld(_seat);
      yaw.position.copy(_seat);
      yaw.rotation.y = truck.rotation.y + Math.PI + 0.30 + Math.sin(t * 0.7) * 0.03;   // out of the back, turned to the aisle and the opening
      pitch.rotation.x = -0.04 - truck.rotation.x + Math.sin(t * 1.3) * 0.01;
    }
    /* THE DROP-OFF, all of it deterministic from the stop: the file forms
       on the road behind the tail-gate facing the truck, the commander
       kneels off the right verge facing back down the file, the camera
       stands off the left verge BEHIND the last man and pans up the line
       to the truck. Heights are the terrain's, off `roadAt`. */
    const DROP = { cam0: roadAt(DRIVE.s1 - 13.5, -3.0), cam1: roadAt(DRIVE.s1 - 12.0, -2.6), look: roadAt(DRIVE.s1 - 5.0) };   // the whole file AHEAD of the lens (found by render: level with it, the men read as facing away from the truck)
    const cmdFilm = (() => {
      const p = roadAt(DRIVE.s1 - 3.4, 1.6);
      /* a Mixamo rig at ry 0 faces +z (v10.3) and `ry` off roadAt is the
         truck's, whose forward is −z: ALONG the road is ry + π, back down it
         is ry. He faces back down the file, turned a little to the road. */
      const r = mkRig('fbosling', { parent: pocket, x: p.x, z: p.z, ry: p.ry + 0.5, height: 1.74, idle: KNEEL, rate: 0.9, lift: 0.015 });
      r.group.position.y = p.y; return r;
    })();
    const file = [];
    for (let i = 0; i < 5; i++) {
      const p = roadAt(DRIVE.s1 - 4.0 - 1.25 * i, i % 2 ? 0.3 : -0.3);
      const r = mkRig('fbosling', { parent: pocket, x: p.x, z: p.z, ry: p.ry + Math.PI, height: 1.74, idle: 'Idle_3', phase: hash(i, 81) });   // facing the truck
      r.group.position.y = p.y;
      r.home = { x: p.x, y: p.y, z: p.z, ry: p.ry + Math.PI };
      file.push(r);
    }
    function fileHome() { for (const r of file) if (r.home) { r.group.position.set(r.home.x, r.home.y, r.home.z); r.group.rotation.y = r.home.ry; } }
    /* THE WALK IN: the road AHEAD of the truck (the cut having put the
       section past it), 2.2 m between men and the nearest 2.5 m ahead of
       the lens, the lead man ending 3 m short of the road's end; the camera
       at the file's tail, on the terrain, looking up the road. Backs to the
       camera: ry + π (found by render — the first pass had five men
       moonwalking toward the lens). */
    const WALK = 14, WALK_S0 = DRIVE.s1 + 7.5;
    function walkIn(k, t) {
      file.forEach((r, j) => { const p = roadAt(WALK_S0 + 2.5 + 2.2 * (4 - j) + WALK * k, j % 2 ? 0.25 : -0.25); r.group.position.set(p.x, p.y, p.z); r.group.rotation.y = p.ry + Math.PI; });
      const c = roadAt(WALK_S0 + WALK * k);
      yaw.position.set(PK.x + c.x, c.y + 1.60 + Math.sin(t * 6.3) * 0.02, PK.z + c.z);
      yaw.rotation.y = c.ry + Math.sin(t * 0.9) * 0.03;
    }
    let roadK = 0;                                     // 1 while the truck is "moving" (the road and the walls scroll)
    let skyK = 1;                                      // the pocket's painted sky, darkened over the walk in

