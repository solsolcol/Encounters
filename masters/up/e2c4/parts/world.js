  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, plantTrees,
            assetBytes, rescueTextures, cnv, getState, startDecision, worldSfx, soundOff, warmSounds, HEAD_RE } = ctx;

    const world = new THREE.Group(); scene.add(world);
    const owned = [], madeTex = [], rigs = [], solids = [], boxes = [];
    let alive = true, S = null;

    const nfm = (o) => new THREE.MeshStandardMaterial(Object.assign({}, o));
    const box = (w, h, d, x, y, z, mat, parent = world) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.castShadow = !LOW; m.receiveShadow = true;
      parent.add(m); return m;
    };

    const HIS = { x: LANE(6), z: 0 };              // his lane
    const BUD = { x: LANE(5), z: 0 };              // the buddy, lane five
    /* v13.0 (Chad: "You can also place the encik at the table with the live
       rounds"): the safety officer stands at the AMMO POINT, which is where a
       range's safety officer actually stands and what the film's second shot
       has claimed since v12.1 — it said "the safety officer beside it" while
       he was eleven metres away behind the firing line. The −x end of the
       table, so his blocker column is 3.5 m clear of the spawn. */
    const SAFETY = { x: -9.15, z: 8.75 };         // the safety officer at the ammo point
    const TOWER = { x: 14.2, z: 4.6 };
    const AMMO = { x: -7.6, z: 8.6 };
    const AMMO_TOP = 0.82;                        // the ammo table's own surface
    /* v13.1: build() scope, NOT the block below — a variable declared inside
       a block and read from a GLTF callback outside it throws a
       ReferenceError the loader's own catch then swallows whole, which is
       exactly how v8.4 shipped six men as green capsules (v8.5's law). */
    let ammoOld = null;                           // the primitives Chad's two models supersede
    const PILE_POS = new THREE.Vector3(HIS.x, 1.0, -1.35);   // the target area, straight out of his lane
    const INTERACT_R = 2.6;
    const RANGE = { s1: -62, s2: -98, s3: -132 };            // the compressed hundred, two hundred, three hundred

    /* ------------------------------------------------------------ the ground
       Bare laterite and lalang, mown flat on the firing point and rough out
       along the arc. One big plane with a painted tile — the arc has to read
       as an open strip a long way out, and a texture does that where a
       hundred meshes would not. */
    const gTex = (() => {
      const [c, g] = cnv(256);
      g.fillStyle = '#3a3628'; g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 2600; i++) {
        const x = Math.random() * 256, y = Math.random() * 256, r = 0.6 + Math.random() * 2.2;
        const v = Math.random();
        g.fillStyle = v < 0.45 ? 'rgba(74,68,48,0.55)' : v < 0.8 ? 'rgba(30,30,22,0.5)' : 'rgba(96,92,64,0.35)';
        g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(24, 48); t.anisotropy = 4;
      madeTex.push(t); return t;
    })();
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(320, 340), nfm({ map: gTex, color: 0x9a9a92, roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; ground.position.set(2, 0, -75); ground.receiveShadow = true; world.add(ground);

    /* the berm: the low mound the line fires over, and the one thing that
       makes "forward of the line" impossible in play */
    const matEarth = nfm({ color: 0x4a4436, roughness: 1 });
    const berm = box(46, 0.9, 1.6, 2, 0.45, -2.4, matEarth); solids.push(berm);
    const bags0 = [];
    for (let i = 0; i < 24; i++) {                       // sandbags along its top
      const b = box(0.52, 0.2, 0.3, -9.5 + i * 1.0, 0.98, -2.42, nfm({ color: 0x5a5344, roughness: 1 }));
      b.rotation.y = (hash(i, 3) - 0.5) * 0.3; bags0.push(b);
    }

    /* --------------------------------------------------------- the lanes */
    const matPost = nfm({ color: 0x3c3a30, roughness: 0.95 });
    const matPaint = nfm({ color: 0xd8d2bc, roughness: 0.9, emissive: 0x2a2620, emissiveIntensity: 0.4 });
    const lanes = [];
    for (let n = 1; n <= 8; n++) {
      const x = LANE(n);
      const marker = box(0.1, 1.05, 0.1, x - 1.05, 0.52, -0.2, matPost);
      const plate = box(0.34, 0.24, 0.03, x - 1.05, 1.16, -0.2, matPaint);
      /* the number, painted */
      const [c, g] = cnv(64);
      g.fillStyle = '#d8d2bc'; g.fillRect(0, 0, 64, 64);
      g.fillStyle = '#1a1a16'; g.font = 'bold 44px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(String(n), 32, 35);
      const t = new THREE.CanvasTexture(c); madeTex.push(t);
      plate.material = nfm({ map: t, roughness: 0.9, emissive: 0x151412, emissiveIntensity: 0.5 });
      /* the firing point itself: a mat and a sandbag rest */
      const mat = box(1.9, 0.04, 1.6, x, 0.02, 0.35, nfm({ color: 0x2e3228, roughness: 1 }));
      const rest = box(1.0, 0.24, 0.42, x, 0.12, -0.55, nfm({ color: 0x5a5344, roughness: 1 }));
      lanes.push({ n, x, marker, plate, mat, rest });
    }

    /* --------------------------------------------------------- the targets
       A Figure 11 is a printed man on a board. It is DRAWN (no download),
       one texture shared by every target, and the boards are planes on
       posts — at sixty metres and beyond nothing else would read. */
    const figTex = (() => {
      const [c, g] = cnv(128);
      g.fillStyle = '#6e7256'; g.fillRect(0, 0, 128, 128);
      g.translate(16, 0);                                  // the man drawn in a 96-wide column of a 128 square
      g.fillStyle = '#23251c';
      g.beginPath(); g.ellipse(48, 30, 15, 18, 0, 0, 7); g.fill();               // head and helmet
      g.fillRect(30, 46, 36, 50);                                                 // chest
      g.beginPath(); g.moveTo(30, 48); g.lineTo(14, 84); g.lineTo(24, 88); g.lineTo(38, 58); g.fill();
      g.beginPath(); g.moveTo(66, 48); g.lineTo(82, 84); g.lineTo(72, 88); g.lineTo(58, 58); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(0, 96, 96, 32);
      const t = new THREE.CanvasTexture(c); madeTex.push(t); return t;
    })();
    /* a faint self-light on the boards: the range between flares is very
       dark and an olive board at a hundred metres was a black rectangle on
       black tarmac. A real target area is lit; this is the cheap version of
       lit, and it costs no light and no shadow pass. */
    const matFig = nfm({ map: figTex, roughness: 1, side: THREE.DoubleSide,
                         emissive: 0x6e7256, emissiveIntensity: 0.48 });
    /* v12.3, Chad: "make all targets bigger, its quite hard to aim them."
       He is right, and the arithmetic says how much. A Figure 11 is 1.05 x
       1.5 m, and this lens is 72 degrees VERTICAL: on a 390 x 844 phone a
       board 1.5 m tall subtends 844 * 1.5 / (2 * tan(36) * d) pixels — 14 px
       at 62 m, 9 at 98, 7 at 132. Under AIM's 30-degree lens that is 34 / 21
       / 16. A thumb cannot aim at nine pixels.
       So the board is scaled, and by DISTANCE rather than by a flat number,
       because a flat multiplier leaves the far bank exactly as unreadable as
       it was relative to the near one. `BOARD_K` is the base and the rest is
       d / 62, so every bank subtends the same angle and all three read alike:
       25 px on a phone at rest, 60 in AIM. It costs nothing in believability
       because there is not one object in the target area to judge a size
       against — the whole range is compressed already (the tower still calls
       them a hundred, two hundred and three hundred metres).
       The board's own y is half its height, so its bottom stays exactly on
       the pivot and the drop still folds it flat to the ground. */
    const BOARD_K = 1.8, BOARD_W = 1.05, BOARD_H = 1.5;
    function mkTarget(x, z, opts = {}) {
      const g = new THREE.Group(); g.position.set(x, 0, z); world.add(g);
      const k = BOARD_K * Math.max(1, Math.abs(z) / Math.abs(RANGE.s1));
      const w = BOARD_W * k, h = BOARD_H * k;
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.08 * k, 0.7, 0.08 * k), matPost);
      post.position.y = 0.35; g.add(post);
      const pivot = new THREE.Group(); pivot.position.y = 0.66; g.add(pivot);
      const board = new THREE.Mesh(new THREE.PlaneGeometry(w, h), matFig);
      board.position.y = h / 2; pivot.add(board);
      const T = { group: g, pivot, board, x, z, w, h, down: false, hit: false, kind: opts.kind || 'static' };
      T.set = (down) => { T.down = down; pivot.rotation.x = down ? -Math.PI / 2 : 0; };
      if (opts.down) T.set(true);
      return T;
    }
    /* v13.0 (item 17): EVERY bank is built DOWN. "All targets should be down,
       until the wave starts" holds from the chapter's first frame, not only
       between waves — the film opens on an arc with nothing standing in it,
       and so does play. `far` is scenery at 132 m and has always been down. */
    const statics = [4, 5, 6].map(n => mkTarget(LANE(n), RANGE.s1, { kind: 'static', down: true }));
    const popups  = [5, 6, 7].map(n => mkTarget(LANE(n), RANGE.s2, { kind: 'pop', down: true }));
    const far     = [3, 6].map(n => mkTarget(LANE(n), RANGE.s3, { kind: 'far', down: true }));

    /* the mover: a Figure 11 on a trolley that runs a rail across the arc */
    const rail = box(26, 0.06, 0.12, HIS.x, 0.07, RANGE.s2 + 3.0, nfm({ color: 0x2a2a26, roughness: 0.9 }));
    const mover = mkTarget(HIS.x - 12, RANGE.s2 + 3.0, { kind: 'mover', down: true });
    mover.group.position.y = 0.16;
    const MOVER = { x0: HIS.x - 12.5, x1: HIS.x + 12.5, t: 0, on: false, dir: 1 };

    /* --------------------------------------------------- behind the line */
    const matSteel = nfm({ color: 0x4a4e4a, roughness: 0.7, metalness: 0.2 });
    /* THE TOWER. v13.0, Chad: "the watch tower looks incomplete, can you make
       it look like a proper watch tower?" It was four legs, a deck, two rails
       and a horn — a table on stilts. A range control tower has a ROOF over
       the man in it, a LADDER he got up by, a kick plate so nothing rolls off
       the deck, a red obstruction light, the range's own red flag, and a MAN.
       All primitives; the only download is the soldier, and he is `fbosling`,
       which the chapter already parses for the safety officer. */
    const TOWER_DECK = 3.26;                     // the deck's top surface
    {
      const g = new THREE.Group(); g.position.set(TOWER.x, 0, TOWER.z); world.add(g);
      for (const [dx, dz] of [[-1.1, -1.1], [1.1, -1.1], [-1.1, 1.1], [1.1, 1.1]])
        { const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.2, 0.14), matSteel); l.position.set(dx, 1.6, dz); g.add(l); }
      /* cross-bracing on the two sides a player can see from the line */
      for (const dz of [-1.1, 1.1]) for (const sgn of [-1, 1]) {
        const br = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.07, 0.06), matSteel);
        br.position.set(0, 1.6, dz); br.rotation.z = sgn * 0.96; g.add(br);
      }
      const deck = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 2.8), matSteel); deck.position.y = 3.2; g.add(deck);
      /* a kick plate all the way round, and the rail above it */
      for (const [dx, dz, w, d] of [[0, -1.38, 2.8, 0.05], [0, 1.38, 2.8, 0.05], [-1.38, 0, 0.05, 2.8], [1.38, 0, 0.05, 2.8]]) {
        const kp = new THREE.Mesh(new THREE.BoxGeometry(w, 0.34, d), nfm({ color: 0x40453e, roughness: 0.9 }));
        kp.position.set(dx, TOWER_DECK + 0.17, dz); g.add(kp);
      }
      for (const [dx, dz, w, d] of [[0, -1.35, 2.8, 0.08], [0, 1.35, 2.8, 0.08], [-1.35, 0, 0.08, 2.8], [1.35, 0, 0.08, 2.8]])
        { const r = new THREE.Mesh(new THREE.BoxGeometry(w, 0.07, d), matSteel); r.position.set(dx, 4.2, dz); g.add(r); }
      /* four corner posts and a roof with a small overhang */
      for (const [dx, dz] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]])
        { const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.0, 0.09), matSteel); p2.position.set(dx, TOWER_DECK + 1.0, dz); g.add(p2); }
      const roof = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.10, 3.15), nfm({ color: 0x4e534a, roughness: 0.92 }));
      roof.position.y = TOWER_DECK + 2.05; g.add(roof);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.09, 2.4), nfm({ color: 0x585d52, roughness: 0.92 }));
      cap.position.y = TOWER_DECK + 2.14; g.add(cap);
      /* the ladder, up the +z face, where the line cannot see through it */
      for (const dx of [-0.24, 0.24]) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3.42, 0.05), matSteel);
        st.position.set(dx, 1.71, 1.52); g.add(st);
      }
      for (let i = 0; i < 10; i++) {
        const r = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.035, 0.035), matSteel);
        r.position.set(0, 0.28 + i * 0.33, 1.52); g.add(r);
      }
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.42, 8, 1, true), nfm({ color: 0x5a5a52, roughness: 0.8, side: THREE.DoubleSide }));
      horn.position.set(-1.0, 4.0, -1.4); horn.rotation.x = Math.PI / 2 + 0.25; g.add(horn);
      /* the red obstruction light on the roof, and the range's red flag */
      const obs = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6),
        nfm({ color: 0xff3b22, emissive: 0xff2a10, emissiveIntensity: 2.6 }));
      obs.position.set(0, TOWER_DECK + 2.26, 0); g.add(obs);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 1.5, 6), matSteel);
      mast.position.set(1.34, TOWER_DECK + 2.9, -1.34); g.add(mast);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.40),
        nfm({ color: 0xc41f14, roughness: 0.95, side: THREE.DoubleSide, emissive: 0x3a0603, emissiveIntensity: 0.8 }));
      flag.position.set(1.34 + 0.31, TOWER_DECK + 3.42, -1.34); g.add(flag);
      const lamp = new THREE.PointLight(0xffd0a0, 1.1, 9, 1.8); lamp.position.set(0, 3.6, 0); g.add(lamp);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), nfm({ color: 0xffe0b0, emissive: 0xffc890, emissiveIntensity: 2.2 }));
      bulb.position.set(0, 3.55, 0); g.add(bulb);
      boxes.push(new THREE.Box3(new THREE.Vector3(TOWER.x - 1.4, 0, TOWER.z - 1.4), new THREE.Vector3(TOWER.x + 1.4, 3.4, TOWER.z + 1.4)));
    }
    /* THE AMMO POINT: a table, and on it the thing the chapter is about.
       v13.0, Chad: "the props of the live rounds dont look like anything like
       it." They were four olive boxes 46 cm long — at the film's one-metre
       shot that is four bricks. What a man actually sees on an ammo table is
       BRASS: loose rounds standing in a tray, magazines beside them, and the
       steel boxes they came out of. The rounds are near their real size
       (5.56 x 45 is 5.7 mm across and 57 mm long; these are 9 mm by 48, a
       shade fat so they still read on a phone), brass, metallic and lit by
       the red lamp that is already there — the one light in the shot. */
    {
      const t = box(2.2, 0.08, 0.9, AMMO.x, 0.78, AMMO.z, nfm({ color: 0x534e3e, roughness: 0.95 }));
      solids.push(t);
      for (const [dx, dz] of [[-1.0, -0.38], [1.0, -0.38], [-1.0, 0.38], [1.0, 0.38]])
        box(0.07, 0.78, 0.07, AMMO.x + dx, 0.39, AMMO.z + dz, matSteel);
      const TOP = AMMO_TOP;
      /* v13.1: everything the two Sketchfab models supersede goes in ONE
         group, so the swap is a single flag rather than a list of meshes
         somebody has to keep in step (the v9.1/v9.2 `supersede` lesson,
         where the posts and rails were missed twice). The table, its legs
         and the red lamp are NOT in here — they are not superseded. */
      ammoOld = new THREE.Group(); world.add(ammoOld);
      const matBrass = nfm({ color: 0xb08a3c, roughness: 0.32, metalness: 0.85 });
      const matLead  = nfm({ color: 0x8a6a46, roughness: 0.55, metalness: 0.3 });
      const matMag   = nfm({ color: 0x24261f, roughness: 0.82, metalness: 0.15 });
      const matCan   = nfm({ color: 0x3c4434, roughness: 0.94 });
      const matCanLid = nfm({ color: 0x323a2c, roughness: 0.94 });
      const matTray  = nfm({ color: 0x5c5f55, roughness: 0.7, metalness: 0.25 });

      /* two steel ammo boxes at the far end, lids up, with a handle each */
      for (const dx of [-0.82, -0.44]) {
        box(0.32, 0.17, 0.20, AMMO.x + dx, TOP + 0.085, AMMO.z - 0.16, matCan, ammoOld);
        box(0.33, 0.025, 0.21, AMMO.x + dx, TOP + 0.182, AMMO.z - 0.16, matCanLid, ammoOld);
        const h = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 5, 10), matSteel);
        h.position.set(AMMO.x + dx, TOP + 0.205, AMMO.z - 0.16); h.rotation.y = Math.PI / 2; ammoOld.add(h);
        box(0.20, 0.012, 0.012, AMMO.x + dx, TOP + 0.13, AMMO.z - 0.262, nfm({ color: 0xb9b199, roughness: 1 }), ammoOld);   // the stencil
      }

      /* THE ROUNDS: a shallow open tray with six by three standing in it */
      box(0.30, 0.012, 0.19, AMMO.x + 0.08, TOP + 0.006, AMMO.z + 0.02, matTray, ammoOld);
      for (const [ddx, ddz, w, d] of [[0, -0.095, 0.30, 0.012], [0, 0.095, 0.30, 0.012],
                                      [-0.15, 0, 0.012, 0.19], [0.15, 0, 0.012, 0.19]])
        box(w, 0.036, d, AMMO.x + 0.08 + ddx, TOP + 0.024, AMMO.z + 0.02 + ddz, matTray, ammoOld);
      const caseGeo = new THREE.CylinderGeometry(0.0045, 0.0048, 0.040, 7);
      const tipGeo  = new THREE.ConeGeometry(0.0045, 0.013, 7);
      for (let i = 0; i < 18; i++) {
        const cx = AMMO.x + 0.08 + (-0.115 + (i % 6) * 0.046);
        const cz = AMMO.z + 0.02 + (-0.055 + Math.floor(i / 6) * 0.055);
        const c = new THREE.Mesh(caseGeo, matBrass); c.position.set(cx, TOP + 0.026, cz); ammoOld.add(c);
        const tp = new THREE.Mesh(tipGeo, matLead);  tp.position.set(cx, TOP + 0.0525, cz); ammoOld.add(tp);
      }
      /* four rounds lying loose beside the tray, because nobody's table is tidy */
      for (let i = 0; i < 4; i++) {
        const cx = AMMO.x + 0.42 + i * 0.026, cz = AMMO.z + 0.19 - i * 0.012;
        const c = new THREE.Mesh(caseGeo, matBrass);
        c.position.set(cx, TOP + 0.0048, cz); c.rotation.z = Math.PI / 2; c.rotation.y = 0.2 + i * 0.13; ammoOld.add(c);
      }

      /* MAGAZINES: four standing in a row at the near end, slightly tapered */
      for (let i = 0; i < 4; i++) {
        const mx = AMMO.x + 0.66 + i * 0.05;
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.185, 0.072), matMag);
        m.position.set(mx, TOP + 0.093, AMMO.z - 0.10); m.rotation.z = 0.05 - i * 0.02; ammoOld.add(m);
        box(0.032, 0.014, 0.074, mx, TOP + 0.190, AMMO.z - 0.10, matSteel, ammoOld);   // the feed lips
      }
      const lamp = new THREE.PointLight(0xff5530, 0.9, 7, 1.9); lamp.position.set(AMMO.x, 1.7, AMMO.z); world.add(lamp); owned.push(lamp);
    }

    /* --------------------------------------------------------- the trees
       Either side of the arc and behind the line, and NEVER in the strip:
       the whole chapter is a long look down an open lane. */
    const TREE_AT = [];
    for (let i = 0; i < 64; i++) {
      const side = i % 2 ? 1 : -1;
      const x = side * (17 + hash(i, 11) * 16);
      const z = 9 - hash(i, 17) * 120;
      TREE_AT.push([x, z, 6.5 + hash(i, 23) * 5]);
    }
    for (let i = 0; i < 14; i++) TREE_AT.push([-16 + hash(i, 31) * 34, 12 + hash(i, 37) * 10, 6 + hash(i, 41) * 4]);
    const treeStand = plantTrees ? plantTrees(world, TREE_AT.map(([x, z, h]) => ({ x, z, h })),
      { seed: 41, tint: new THREE.Color(0.66, 0.78, 0.66), roughness: 0.97, lowKeep: 0.55 }) : null;
    /* v35.0 (31 Dec 2026, Chad's R363, R346): THE RANGE AS ONE IS (src/props/range.mjs, from the army's own photographs): banks of turf either side and the great one that stops the rounds, a berm of earth with bags of burlap along it, worn red ground where each man lies, his poncho, grass that stands up. Every lane, target, bag and board stands where it stood; what it stands for is laid aside, and is there again if it cannot be made */
    if (ctx.props && ctx.props.range) try {
      const G9 = ctx.props.range(world, { lanes: lanes.map(l => l.x), banks: [RANGE.s1, RANGE.s2, RANGE.s3], cx: 2, berm: { x: [-21, 25], z: -2.4, h: 0.9 }, bags: bags0.map(b => [b.position.x, b.position.y, b.position.z, b.rotation.y]), rests: lanes.map(l => [l.x, -0.55]), mats: lanes.map(l => [l.x, 0.35]) });
      if (G9) { ground.position.y = -0.16; ctx.props.aside([berm, ...bags0, ...lanes.flatMap(l => [l.mat, l.rest])]); }
    } catch (e) { console.error('the range as one is', e); }
    /* v16.5: blockers from the trees this device actually PLANTED — built
       from TREE_AT, every trunk a phone thinned away was an invisible wall */
    const treeBlockers = (treeStand ? treeStand.userData.planted : []).map(sp => [sp.x, sp.z])
      .filter(([x, z]) => x > DATA.bounds.minX - 1 && x < DATA.bounds.maxX + 1 && z > DATA.bounds.minZ - 1 && z < DATA.bounds.maxZ + 1)
      .map(([x, z]) => new THREE.Box3(new THREE.Vector3(x - 0.42, 0, z - 0.42), new THREE.Vector3(x + 0.42, 2.5, z + 0.42)));

