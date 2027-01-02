  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, plantTrees,
            assetBytes, rescueTextures, redoShadows, cnv, makeHellNote, makeGrass,
            getState, startDecision, worldSfx, soundOff, warmSounds, HEAD_RE } = ctx;

    const owned = [];
    let alive = true;

    /* ------------------------------------------------------------- the map */
    const HIS = { x: 0, z: 0 };
    const CENTRE = { x: 0, z: 4.0 };
    /* the section, resting: where each man is and which way he faces (a
       Mixamo rig at ry 0 faces +z). His scrape is the rear one; the buddy's
       is beside it; the commander's chemlights are across the ring. */
    const BUDDY  = { x: -2.7, z: 1.1, ry: Math.PI + 0.35 };
    const KNEEL1 = { x: 3.1, z: 1.6, ry: Math.PI - 0.4 };
    const KNEEL2 = { x: -3.6, z: 4.8, ry: -0.7 };
    const LIE1   = { x: 3.8, z: 4.9, ry: 0.4 };
    const CMD    = { x: 0.5, z: 7.7, ry: Math.PI };
    const SCRAPES = [HIS, BUDDY, KNEEL1, KNEEL2, LIE1, CMD];
    const PK = { x: 0, z: -150 };                       // the film's road pocket
    /* v11.2: the film's set is Chad's forest (assets/forest.glb) at FOREST.S
       times its file scale. The number is MEASURED against the road: 0.39
       units wide in the ground sheet, which at x8 is 3.1 m — a laterite
       track a 2.9 m Kamaz fits with a boot's width to spare; the trees come
       out 6–16 m, the trunks half a metre. ROAD is the road's centreline in
       FILE units, traced off the ground sheet (dbg-road: eyeballed waypoints
       refined to the dark ruts' peak in every eighth row, mapped to world
       space through the mesh's own UVs, smoothed, resampled to 37 points
       2.8 m apart). The truck drives it and the file walks the end of it. */
    const FOREST = { S: 8 };
    const ROAD = [[1.302,0.079,5.062], [1.032,0.135,4.843], [0.777,0.188,4.607], [0.542,0.138,4.35], [0.294,0.082,4.106], [0.028,0.06,3.883], [-0.241,0.017,3.663], [-0.493,-0.025,3.424], [-0.692,-0.044,3.141], [-0.852,-0.066,2.832], [-1.092,-0.041,2.584], [-1.375,-0.021,2.382], [-1.651,-0.027,2.171], [-1.866,-0.044,1.901], [-2.013,-0.031,1.586], [-2.086,-0.018,1.252], [-1.978,-0.036,0.924], [-1.958,-0.033,0.579], [-1.845,-0.004,0.268], [-1.572,-0.063,0.055], [-1.297,-0.039,-0.156], [-1.099,-0.066,-0.439], [-0.89,-0.031,-0.714], [-0.599,-0.019,-0.902], [-0.291,-0.013,-1.064], [0.02,-0.008,-1.22], [0.33,-0.009,-1.378], [0.638,-0.016,-1.539], [0.942,-0.024,-1.708], [1.236,-0.029,-1.894], [1.512,-0.029,-2.106], [1.765,-0.017,-2.344], [1.985,-0.012,-2.613], [2.133,-0.022,-2.926], [2.247,-0.04,-3.254], [2.385,-0.007,-3.573], [2.384,0.001,-3.916]];

    /* ----------------------------------------------------------- textures */
    const noteTex = makeHellNote();                     // the contract wants one
    const paint = (S, fn, repeat) => {
      const [c, cx] = cnv(S); fn(cx, S);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
      return t;
    };
    const madeTex = [noteTex];
    const mt = (t) => { madeTex.push(t); return t; };
    // leaf litter: dark, wet, a hand of browns and one green in ten
    const litterTex = mt(paint(512, (cx, S) => {
      cx.fillStyle = '#17140f'; cx.fillRect(0, 0, S, S);
      for (let i = 0; i < 2600; i++) {
        const x = hash(i, 1) * S, y = hash(i, 2) * S, r = 3 + hash(i, 3) * 9, a = hash(i, 4) * Math.PI;
        const g = hash(i, 5);
        cx.fillStyle = g < 0.1 ? `rgba(${40 + g * 200},${70 + g * 120},${30},0.85)`
                              : `rgba(${38 + g * 40},${28 + g * 28},${14 + g * 12},${0.55 + g * 0.4})`;
        cx.save(); cx.translate(x, y); cx.rotate(a); cx.beginPath(); cx.ellipse(0, 0, r, r * 0.45, 0, 0, 7); cx.fill(); cx.restore();
      }
    }, [14, 14]));
    /* (v35.0) THE FLOOR HE LOOKS DOWN AT. One sheet of 512 points lay over eight and a half metres of it: a leaf was as long as his forearm, soft as smoke, and cut off along a
       straight line wherever two sheets met. The same earth and the same leaves (a hand of browns, one green in ten) at their own size, 5 to 14 cm: a sheet over three metres,
       leaf on leaf with its rib and the shade it throws, and one that runs over the sheet's edge goes on at the other side. (The heaps, the film's far ground and the pressed
       patch keep the old sheet.) */
    const floorTex = mt(paint(1024, (cx, S) => {
      cx.fillStyle = '#14110d'; cx.fillRect(0, 0, S, S);
      const leaf = (x, y, r, w, a, bend) => { cx.setTransform(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), x, y); cx.beginPath(); cx.moveTo(-r, 0); cx.quadraticCurveTo(-r * 0.25, -w * (1 + bend), r, 0); cx.quadraticCurveTo(-r * 0.25, w * (1 - bend), -r, 0); };
      for (let i = 0; i < 2700; i++) {
        const X = hash(i, 11) * S, Y = hash(i, 12) * S, r = 9 + hash(i, 13) * 15, w = r * (0.44 + hash(i, 14) * 0.34), a = hash(i, 15) * Math.PI * 2, b = (hash(i, 16) - 0.5) * 0.7, g = hash(i, 17), up = 0.55 + 0.45 * i / 2700;
        const tone = g < 0.1 ? [44 + g * 160, 66 + g * 110, 28] : [40 + g * 44, 29 + g * 30, 15 + g * 13], c = (k) => `rgb(${tone.map(v => Math.round(v * k)).join(',')})`;
        for (let dx = 0; dx <= 1; dx++) for (let dy = 0; dy <= 1; dy++) {
          const x = X + (dx ? (X < S / 2 ? S : -S) : 0), y = Y + (dy ? (Y < S / 2 ? S : -S) : 0); if (x < -26 || x > S + 26 || y < -26 || y > S + 26) continue;
          leaf(x + 2.2, y + 2.8, r, w, a, b); cx.fillStyle = 'rgba(6,5,3,0.5)'; cx.fill();                       // the shade it throws on the ones under it
          leaf(x, y, r, w, a, b); cx.fillStyle = c(up); cx.fill();
          cx.beginPath(); cx.moveTo(-r, 0); cx.quadraticCurveTo(-r * 0.25, w * (1 - b), r, 0); cx.quadraticCurveTo(0, b * w * -0.5, -r, 0); cx.fillStyle = 'rgba(0,0,0,0.20)'; cx.fill();      // the half that turns away
          cx.beginPath(); cx.moveTo(-r * 1.12, 0); cx.quadraticCurveTo(0, -b * w * 0.5, r * 0.86, 0); cx.strokeStyle = c(up * 1.35); cx.lineWidth = 0.9; cx.stroke();                        // its rib and its stalk
        }
      }
      cx.setTransform(1, 0, 0, 1, 0, 0);
    }, [38, 38]));
    floorTex.anisotropy = 8;
    // a fern card: fronds on transparent, drawn from the base
    const fernTex = mt(paint(256, (cx, S) => {
      cx.clearRect(0, 0, S, S);
      for (let f = 0; f < 7; f++) {
        const a = -Math.PI / 2 + (f - 3) * 0.32, L = S * (0.55 + hash(f, 7) * 0.4);
        cx.strokeStyle = `rgba(${30 + f * 6},${70 + hash(f, 8) * 50},${28},0.95)`; cx.lineWidth = 3;
        cx.beginPath(); cx.moveTo(S / 2, S); cx.lineTo(S / 2 + Math.cos(a) * L, S + Math.sin(a) * L); cx.stroke();
        for (let k = 0.15; k < 1; k += 0.07) {
          const px = S / 2 + Math.cos(a) * L * k, py = S + Math.sin(a) * L * k, w = S * 0.09 * (1 - k);
          cx.fillStyle = `rgba(${34 + f * 5},${80 + hash(f * 9 + k * 30, 9) * 50},${30},0.9)`;
          cx.beginPath(); cx.ellipse(px, py, w, w * 0.35, a + Math.PI / 2, 0, 7); cx.fill();
        }
      }
    }));
    const duskSky = mt(paint(512, (cx, S) => {
      const g = cx.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, '#2a3654'); g.addColorStop(0.42, '#6b5a5c'); g.addColorStop(0.5, '#c07a52'); g.addColorStop(0.56, '#e8b27a'); g.addColorStop(1, '#3a2a24');
      cx.fillStyle = g; cx.fillRect(0, 0, S, S);
    }));
    const grassTex = makeGrass ? makeGrass() : null;

    const world = new THREE.Group();
    scene.add(world);
    const nfm = (o) => new THREE.MeshStandardMaterial(Object.assign({}, o));
    const nf = (o) => new THREE.MeshStandardMaterial(Object.assign({ fog: false }, o));
    const box = (w, h, d, x, y, z, mat, parent = world) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.castShadow = !LOW; m.receiveShadow = true;
      parent.add(m); return m;
    };

    /* --------------------------------------------------------- the ground */
    const matLitter = nfm({ map: floorTex, color: 0x9a8a6a, roughness: 1 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), matLitter);
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; world.add(ground);
    const woodWas = [ground];                           // (2 Jan 2027: what the modelled wood stands for, laid aside when it lands: world_wood.js)
    const matMud = nfm({ color: 0x0f0c08, roughness: 1 });
    const matSpoil = nfm({ map: litterTex, color: 0x6a5a40, roughness: 1 });
    const matPack = nfm({ color: 0x2c3a2a, roughness: 0.95 });
    const matRifle = nfm({ color: 0x15171a, roughness: 0.55, metalness: 0.4 });
    const solids = [];
    /* THE SCRAPES, already dug (Chad: "everyone is just resting by their
       shellscrape they digged"): a dark rectangle where the earth is gone,
       the spoil heaped on the outer lip, a pack and a rifle on it. Each lies
       tangent to the ring, outboard of its man. */
    const packs = [];
    for (const s of SCRAPES) {
      const dx = s.x - CENTRE.x, dz = s.z - CENTRE.z, d = Math.hypot(dx, dz) || 1;
      const ox = dx / d, oz = dz / d;                    // outward
      const g = new THREE.Group(); g.position.set(s.x + ox * 0.95, 0, s.z + oz * 0.95); g.rotation.y = Math.atan2(ox, oz); world.add(g);
      const hole = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.62), matMud); hole.rotation.x = -Math.PI / 2; hole.position.y = 0.012; g.add(hole); woodWas.push(hole);
      const spoil = box(1.9, 0.20, 0.38, 0, 0.10, 0.48, matSpoil, g); spoil.rotation.x = 0.18; woodWas.push(spoil);
      packs.push(box(0.42, 0.34, 0.26, 0.55, 0.37, 0.50, matPack, g));
      const rifle = box(0.9, 0.05, 0.06, -0.35, 0.24, 0.50, matRifle, g); rifle.rotation.y = 0.12;
    }

    /* ------------------------------------------------------- undergrowth */
    const matFern = nfm({ map: fernTex, transparent: false, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, color: 0x8a9a7a });
    const FERN_N = LOW ? 110 : 190;
    const ferns = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.1, 1.1), matFern, FERN_N);
    {
      const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3();
      for (let i = 0; i < FERN_N; i++) {
        const a = hash(i, 31) * Math.PI * 2, r = 5.4 + hash(i, 32) * 11;
        let x = CENTRE.x + Math.cos(a) * r, z = CENTRE.z + Math.sin(a) * r;
        if (Math.abs(x) < 1.4 && z > 8) x += 2.2 * Math.sign(x || 1);      // keep the track open
        const h = 0.7 + hash(i, 33) * 0.7;
        p.set(x, h * 0.5, z); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), hash(i, 34) * Math.PI); sc.set(h, h, 1);
        mtx.compose(p, q, sc); ferns.setMatrixAt(i, mtx);
      }
      ferns.instanceMatrix.needsUpdate = true; ferns.computeBoundingSphere(); ferns.castShadow = false; world.add(ferns); woodWas.push(ferns);
    }
    /* the strangler fig ahead of his scrape (spot 1) and the fallen log
       (spot 2): the two things the torch finds first, built of primitives */
    const matBark = nfm({ color: 0x3a3028, roughness: 0.98 });
    const FIG = { x: -1.2, z: -6.5 };
    {
      const g = new THREE.Group(); g.position.set(FIG.x, 0, FIG.z); world.add(g);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 9, 10), matBark); trunk.position.y = 4.5; trunk.castShadow = !LOW; g.add(trunk); woodWas.push(g);
      for (let i = 0; i < 9; i++) {
        const a = i / 9 * Math.PI * 2, r = 0.9 + hash(i, 41) * 0.6;
        const root = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.11, 2.6, 6), matBark);
        root.position.set(Math.cos(a) * r * 0.55, 1.1, Math.sin(a) * r * 0.55); root.rotation.z = Math.cos(a) * 0.55; root.rotation.x = -Math.sin(a) * 0.55; g.add(root);
      }
      solids.push(trunk);
    }
    const LOG = { x: -5.2, z: -3.2 };
    {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 4.2, 9), matBark); log.rotation.z = Math.PI / 2; log.rotation.y = 0.5; log.position.set(LOG.x, 0.3, LOG.z); log.castShadow = !LOW; world.add(log); solids.push(log); woodWas.push(log);
      const matFungus = nfm({ color: 0xc9b58a, roughness: 0.9 });
      for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.05, 0.05, 8), matFungus); f.position.set(LOG.x + (i - 2) * 0.55, 0.52, LOG.z + (i - 2) * 0.3); f.rotation.z = 0.4; world.add(f); woodWas.push(f); }
    }
    const GAP = { x: 5.6, z: -7.4 };

    /* ------------------------------------------------------------ the trees
       Chad's kit, dealt from seed 23: a ring round the clearing from 8 m out
       with a corridor left open for the track at +z, thicker further out.
       The two trunks either side of GAP are placed by hand — "a gap between
       two trunks, going nowhere". Trunks inside the bounds get a blocker. */
    const TREE_AT = [[4.7, -7.7, 8.2], [6.6, -7.1, 7.6]];
    /* v11.3 (Chad: "increase the density of trees, add more trees in the
       playable night scene"): 88 candidates → 230, with a second, closer
       band from 6.0 m — and a SIGHT-LINE rule the first stand only had by
       luck: no trunk within 1.1 m of the line from his scrape to any of the
       six torch spots (the fig, the log, the gap's two trunks, the buddy,
       the chemlights), or within 1.6 m of any man, or on the track. A
       forest that hides what the objective asks him to look at is a puzzle
       with no answer. Measured after: the stand is 2.4x denser and every
       spot is still looked at by `dwellFires` in the probe. */
    const LOOK_AT = [[FIG.x, FIG.z], [LOG.x, LOG.z], [4.7, -7.7], [6.6, -7.1], [BUDDY.x, BUDDY.z], [CMD.x + 0.2, CMD.z + 0.5]];
    const segDist = (px, pz, ax, az, bx, bz) => { const vx = bx - ax, vz = bz - az, t = Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / (vx * vx + vz * vz || 1))); return Math.hypot(px - (ax + vx * t), pz - (az + vz * t)); };
    for (let i = 0; i < 230; i++) {
      const a = hash(i, 51) * Math.PI * 2, r = i < 88 ? 8.2 + hash(i, 52) * 24 * (hash(i, 53) < 0.5 ? 0.35 : 1) : 6.0 + hash(i, 52) * 22 * (hash(i, 53) < 0.6 ? 0.4 : 1);
      const x = CENTRE.x + Math.cos(a) * r, z = CENTRE.z + Math.sin(a) * r;
      if (Math.abs(x) < 2.4 && z > 9) continue;                          // the track
      if (Math.hypot(x - FIG.x, z - FIG.z) < 2.2 || Math.hypot(x - LOG.x, z - LOG.z) < 2.4) continue;
      if (LOOK_AT.some(([tx, tz]) => segDist(x, z, HIS.x, HIS.z, tx, tz) < 1.1)) continue;
      if (SCRAPES.some(m => Math.hypot(x - m.x, z - m.z) < 1.6)) continue;
      if (TREE_AT.some(([tx, tz]) => Math.hypot(x - tx, z - tz) < 1.5)) continue;   // no two trunks in one spot
      TREE_AT.push([x, z, 6.5 + hash(i, 54) * 4.5]);
    }
    /* v16.5: the GAP's two trunks are `always` — they are a torch spot, and
       on a phone (lowKeep 0.6) BOTH had been thinned away since v11.0, so
       "a gap between two trunks" pointed at an empty patch of dark. And the
       blockers are built from the trees this device actually PLANTED: from
       TREE_AT, every thinned trunk inside the bounds was an invisible wall. */
    const treeStand = plantTrees ? plantTrees(world, TREE_AT.map(([x, z, h], i) => ({ x, z, h, always: i < 2 })),
      { seed: 23, tint: new THREE.Color(0.72, 0.86, 0.70), roughness: 0.97, lowKeep: 0.6, torchlit: 'wood' }) : null;
    const treeBlockers = (treeStand ? treeStand.userData.planted : []).map(sp => [sp.x, sp.z])
      .filter(([x, z]) => x > DATA.bounds.minX - 0.5 && x < DATA.bounds.maxX + 0.5 && z > DATA.bounds.minZ - 0.5 && z < DATA.bounds.maxZ + 0.5)
      .map(([x, z]) => new THREE.Box3(new THREE.Vector3(x - 0.42, 0, z - 0.42), new THREE.Vector3(x + 0.42, 2.5, z + 0.42)));

    /* --------------------------------------------------------- the lights */
    const chem = new THREE.PointLight(0xff2a1a, 1.4, 5.5, 1.8); chem.position.set(CMD.x + 0.3, 0.35, CMD.z + 0.6); world.add(chem);
    const matChem = nfm({ color: 0xff3020, emissive: 0xff2a10, emissiveIntensity: 1.6, roughness: 0.6 });
    for (const [dx, dz] of [[0.3, 0.6], [-0.4, 0.9]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.15, 6), matChem); c.position.set(CMD.x + dx, 0.08, CMD.z + dz); c.rotation.z = 0.9; world.add(c); }
    const fill = new THREE.PointLight(0x2a3a5a, 0.35, 16, 1.6); fill.position.set(0, 5, 4); world.add(fill);

