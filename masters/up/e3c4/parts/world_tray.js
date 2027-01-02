    /* ============================================== WORLD T · THE TRAY SHOP (CP8, docs/V22.0-E3C4-PLAN.md §4.4)
       An old Chinatown shophouse one afternoon, its whole front folded open onto the five-foot way and a street in the
       sun: Chad's amulet shelves down the right wall and a teak cabinet of framed amulets, open shelves of antiques down
       the left (blue-and-white porcelain, clay teapots, brass, old clocks) under calligraphy, a long teak counter across
       the shop with its glass top over the velvet and a clay tea set, the pendulum clock on the back wall over the owner,
       the Buddha on a red altar in the back corner, the stair going up. Lamps are emissive and painted (the v15.1 law);
       the afternoon comes in at the front as a painted patch of sun on the tiles. Everything that moves (the fans, the
       pendulum, the lamps on their cords, the incense, the steam off the tea, the dust in the sun) is driven from tTick
       on wall time (the v7.4 law), and nothing in World T runs while he is in another world. */
    const TFRONT = { pier: 0.38, head: 2.78, way: 3.4 };          // the opening's piers, the header's underside, the five-foot way's ceiling
    const TSTAIR = { x0: 2.30, x1: 2.98, zFoot: -5.80, zTop: -8.88, n: 13 };   // the stair up, along the right wall behind the counter
    const TCLOCK = { x: 0.55, y: 2.30, z: -8.86 };                // the pendulum clock on the back wall, over the owner
    const TALTAR = { x: -2.02, z: -8.64, w: 1.30, d: 0.46, h: 0.92 };   // the Buddha's altar, the back wall's left
    const TTRAY  = { x: 0.55, z: -5.90, w: 0.44, d: 0.24 };      // the velvet tray on the counter, before his stool (local)
    const TSEAT  = { y: 0.64, eye: 1.38 };                        // his stool's seat; his eye, seated on it (0.74 m over the seat)
    const tLive = { t: 0, fans: [], fanK: 1, pend: null, swing: 0, clockOn: true, tickAt: 0, tickK: 1, lamps: [], lampSwing: 0, lampPh: 0,
                    smoke: [], steam: null, steamK: 0, motes: null, sun: null, shade: null, owner: null, walkers: [], cups: [],
                    glows: [], bulbs: [], amber: 0, red: 0, teal: 0, built: false };
    /* the endings' own state (CP9): declared here, before World T's per-frame functions that read it (bundlePlace and
       presTick run while build() does), so it is never in a `const`'s dead zone (the v21.1 trap) */
    const endLive = { on: '', where: 'shop', tension: 0, presOwn: false, presVis: false, halos: true, day: null, t0: null, holdBone: null,
                      holdPend: null, owner0: null, pres0: null, bundleAt: null, dusk: 0, room: 0, spilt: false };
    function buildWorldT() {
      const G = worldT;
      const W = TSHOP.x1 - TSHOP.x0, D = TSHOP.z1 - TSHOP.z0, cz = (TSHOP.z0 + TSHOP.z1) / 2, H = TSHOP.H;
      /* ---- textures and materials (drawn; nothing downloaded but the models) */
      const tTeak = tex(makeTeak(THREE, cnv, 4123)), tTeak2 = tex(makeTeak(THREE, cnv, 4131));
      const tTiles = tex(makeCementTilesT(THREE, cnv)), tPlaster = tex(makeShopPlasterT(THREE, cnv));
      const tFret = tex(makeFretwork(THREE, cnv)), tSign = tex(makeTraySign(THREE, cnv)), tAltarB = tex(makeAltarBackT(THREE, cnv));
      const tPorc = [4141, 4143, 4147].map(s => tex(makePorcelain(THREE, cnv, s)));
      const tShade = tex(makeShadeT(THREE, cnv)), tSun = tex(makeSunPatchT(THREE, cnv)), tClock = tex(makeOldClockFace(THREE, cnv));
      const tCal = tex(makeCalendarT(THREE, cnv)), tGlow = tex(makeYinGlow(THREE, cnv)), tSmoke = tex(makeYinSmoke(THREE, cnv)), tFlame = tex(makeYinFlame(THREE, cnv));
      const tFfw = tex(makePeranakanTiles(THREE, cnv));
      const tScrolls = ['福祿壽', '平安', '招財進寶', '和氣生財'].map((w, i) => tex(makeScroll(THREE, cnv, w, 4151 + i * 7)));
      tLive.tGlow = tGlow; tLive.tSmoke = tSmoke;
      const mTeak    = M({ map: tTeak, color: 0xc08a5c, roughness: 0.48 });
      const mTeakDk  = M({ map: tTeak2, color: 0x7a5032, roughness: 0.42 });
      const mTiles   = M({ map: tTiles, roughness: 0.5 });
      const mPlaster = M({ map: tPlaster, color: 0xf2e8d2, roughness: 0.95 });
      const mFfw     = M({ map: tFfw, roughness: 0.55 });
      const mGlass   = M({ color: 0xd4e4de, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.13, depthWrite: false });
      const mBrass   = M({ color: 0xb48a3c, roughness: 0.32, metalness: 0.85 });
      const mGilt    = M({ color: 0xc89a3e, roughness: 0.35, metalness: 0.7, emissive: 0x2a1a04, emissiveIntensity: 0.4 });
      const mRedLac  = M({ color: 0x8c1a12, roughness: 0.34 });
      const mBlkLac  = M({ color: 0x1c100a, roughness: 0.3 });
      const mEnamel  = M({ color: 0x2f5a46, roughness: 0.38, metalness: 0.15, side: THREE.DoubleSide });
      const mEnamelIn = M({ color: 0xf2eee2, roughness: 0.5, side: THREE.BackSide });
      const mVelvet  = M({ color: 0x6e0c12, roughness: 0.94 });
      const mClay    = M({ color: 0x7a3a22, roughness: 0.6 });
      const mClayDk  = M({ color: 0x4a2216, roughness: 0.55 });
      const mPaper   = M({ color: 0xe9dcc0, roughness: 0.92 });
      const mWhiteW  = M({ color: 0xf2ead6, roughness: 0.55 });
      const mOrange  = M({ color: 0xe8862a, roughness: 0.55 });
      const mIron    = M({ color: 0x2c2a28, roughness: 0.6, metalness: 0.5 });
      const mCeilT   = M({ map: tTeak2, color: 0x8a6444, roughness: 0.8 });
      const mPorc    = tPorc.map(t => M({ map: t, roughness: 0.16 }));
      const mClockF  = M({ map: tClock, roughness: 0.5 });
      const mBulb    = new THREE.MeshBasicMaterial({ color: 0xffe0a0 }); mats.push(mBulb);
      const addMat = (map, color, op) => { const m = new THREE.MeshBasicMaterial({ map, color, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }); mats.push(m); return m; };
      const glowPlane = (w, h, color, op, x, y, z, rx = 0, ry = 0, parent = G) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), addMat(tGlow, color, op));
        m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.renderOrder = 3; m.userData.op = op; parent.add(m); tLive.glows.push(m); return m;
      };
      /* a plane whose texture repeats once per `per` metres (wall planes; a box would stretch it) */
      const tiled = (w, h, mat, per, x, y, z, ry = 0, rx = 0, parent = G) => {
        const geo = new THREE.PlaneGeometry(w, h), uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / per, uv.getY(i) * h / per);
        const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; parent.add(m); return m;
      };
      /* a box whose texture repeats once per `per` metres on every face (BoxGeometry's faces: +x −x +y −y +z −z) */
      const boxT = (w, h, d, x, y, z, mat, per, parent = G) => {
        const geo = new THREE.BoxGeometry(w, h, d), uv = geo.attributes.uv;
        const span = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
        for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * span[f][0] / per, uv.getY(i) * span[f][1] / per); }
        const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = !LOW; m.receiveShadow = true; parent.add(m); return m;
      };
      const lathe = (pts, mat, x, y, z, s = 1, seg = 18, parent = G) => {
        const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r * s, h * s)), seg), mat);
        m.position.set(x, y, z); m.castShadow = false; m.receiveShadow = true; parent.add(m); return m;
      };
      const blockerOnly = (w, h, d, x, y, z) => { const m = hidBox(w, h, d, x, y, z, G); walls.push(m); return m; };
      const solidOnly = (w, h, d, x, y, z) => { const m = hidBox(w, h, d, x, y, z, G); solids.push(m); return m; };

      /* ---- THE SHELL. Blockers first (hidden; collision reads them drawn or not), then what is seen. */
      blockerOnly(W + 0.4, H, 0.2, 0, H / 2, TSHOP.z0 - 0.1);                        // the back wall
      blockerOnly(0.2, H, D, TSHOP.x0 - 0.1, H / 2, cz);                              // the left wall
      blockerOnly(0.2, H, D, TSHOP.x1 + 0.1, H / 2, cz);                              // the right wall
      for (const s of [-1, 1]) {
        blockerOnly(1.1, H, 0.2, s * 3.55, H / 2, -0.1);                              // the neighbours' shutters either side
        blockerOnly(0.2, H, TWAY.z1, s * 4.1, H / 2, TWAY.z1 / 2);                    // the five-foot way, closed at both ends
        /* (v22.3, L4-3: and something there to close it — the wall stood in the open, 0.8 m past the shop's pier, with the
           tiles, the ceiling and the shutters running on: crates stacked against the neighbour's shutter and a potted
           palm by the kerb. The gap left between them, under the eye, is the one the endings' walks take at z 1.15.) */
        const crate = M({ color: 0x8a6a44, roughness: 0.85 }), crate2 = M({ color: 0x6e5236, roughness: 0.88 });
        for (let i = 0; i < 3; i++) box(0.55, 0.4, 0.45, s * (4.42 + (i % 2) * 0.05), 0.2 + i * 0.4, 0.3 + i * 0.1, i % 2 ? crate2 : crate, G);
        box(0.5, 0.36, 0.4, s * 4.95, 0.18, 0.62, crate2, G);
        { const pot = lathe([[0, 0], [0.16, 0], [0.2, 0.34], [0.22, 0.36], [0, 0.36]], M({ color: 0x9a5a3a, roughness: 0.8 }), s * 4.38, 0, 1.62);
          void pot;
          const leaf = M({ color: 0x3e6a30, roughness: 0.8 });
          for (let k = 0; k < 7; k++) {
            const fr = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.62, 5), leaf);
            const a = k / 7 * Math.PI * 2;
            fr.position.set(s * 4.38 + Math.cos(a) * 0.12, 0.62, 1.62 + Math.sin(a) * 0.12);
            fr.rotation.set(Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55); G.add(fr);
          } }
      }
      // (v22.3, L4-3: our row's pillars either side of the shop stand on the way's street edge, and he walked into them)
      for (const s of [-1, 1]) solidOnly(0.4, 3.4, 0.4, s * 3.0, 1.7, 2.0);
      blockerOnly(8.4, 1.4, 0.2, 0, 0.7, TWAY.z1 + 0.15);                            // the kerb: he does not walk into the road
      // the floor: old cement tiles, 0.2 m, one sheet to every 0.8 m
      { const f = floorAt(W, D, 0, cz, mTiles, G), uv = f.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * W / 0.8, uv.getY(i) * D / 0.8); }
      // the walls: lime plaster over a teak dado to 1.0 m, a rail, a skirting
      const DADO = 1.0;
      const wallRun = (len, cx, cz2, ry) => {
        tiled(len, H - DADO, mPlaster, 2.6, cx, DADO + (H - DADO) / 2, cz2, ry);
        tiled(len, DADO, mTeakDk, 1.2, cx, DADO / 2, cz2, ry);
        const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.035), mTeak); rail.position.set(cx, DADO, cz2); rail.rotation.y = ry; G.add(rail);
      };
      wallRun(W, 0, TSHOP.z0 + 0.001, 0);                                             // the back wall, facing +z
      wallRun(D, TSHOP.x0 + 0.001, cz, Math.PI / 2);                                  // the left, facing +x
      wallRun(D, TSHOP.x1 - 0.001, cz, -Math.PI / 2);                                 // the right, facing −x
      // the ceiling: the floor above on its joists, the boards dark with age
      { const c = ceilAt(W, D, 0, H, cz, mCeilT, G), uv = c.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * W / 1.6, uv.getY(i) * D / 1.6); }
      for (let z = TSHOP.z0 + 0.45; z < -0.3; z += 0.75) boxT(W, 0.16, 0.1, 0, H - 0.08, z, mTeakDk, 1.2);
      for (const x of [TSHOP.x0 + 0.06, TSHOP.x1 - 0.06]) boxT(0.12, 0.22, D, x, H - 0.11, cz, mTeakDk, 1.2);   // the wall plates

      /* ---- THE FRONT, folded open: two plaster piers, a header with a carved gilt fretwork panel over the opening (both
         faces), the old folding timber doors stacked back against the piers, and a granite sill across the threshold */
      const OW = W - TFRONT.pier * 2;                                                 // the opening's width
      for (const s of [-1, 1]) boxT(TFRONT.pier, H, 0.3, s * (W / 2 - TFRONT.pier / 2), H / 2, -0.05, mPlaster, H);   // (v22.3, L4-7: one repeat a pier — at 2.6 the plaster's low dirt band came round again at 2.6 m, a tone step over the folded doors)
      boxT(OW, H - TFRONT.head, 0.3, 0, (H + TFRONT.head) / 2, -0.05, mPlaster, 2.6);
      for (const [z, ry] of [[-0.205, Math.PI], [0.105, 0]]) {
        const fr = new THREE.Mesh(new THREE.PlaneGeometry(OW, 0.56), M({ map: tFret, roughness: 0.4, metalness: 0.2 }));
        // the inner face looks into the shop (−z), the outer one onto the five-foot way (+z)
        fr.position.set(0, TFRONT.head + 0.3, z); fr.rotation.y = ry; G.add(fr);
      }
      box(OW + 0.1, 0.04, 0.36, 0, TFRONT.head - 0.02, -0.05, mTeakDk, G, false);      // the header's timber lintel
      box(OW, 0.05, 0.34, 0, 0.025, -0.02, M({ color: 0x8a8682, roughness: 0.7 }), G, false).userData.own9 = 1;   // the granite sill
      // the folding doors: four leaves each side, folded in a zigzag against the inside of each pier
      { const leafMat = M({ map: tTeak, color: 0x5a3a26, roughness: 0.5 }), panelMat = M({ map: tTeak2, color: 0x8a5a38, roughness: 0.55 });
        for (const s of [-1, 1]) {
          const x0 = s * (OW / 2 - 0.03);
          for (let i = 0; i < 4; i++) {
            const g = new THREE.Group(); g.userData.w9 = 'all'; g.position.set(x0 - s * (i % 2 ? 0.16 : 0.0), 0, -0.22 - i * 0.07); g.rotation.y = s * (i % 2 ? -1.15 : 1.15); G.add(g);
            box(0.035, 2.66, 0.42, 0, 1.36, 0.0, leafMat, g, false);
            for (const py of [0.75, 1.95]) box(0.04, 0.8, 0.3, 0, py, 0.0, panelMat, g, false);
            box(0.045, 0.06, 0.05, 0, 1.36, -0.16, mBrass, g, false);
          }
          // (v22.3, L4-3: solid — the right set was walk-through, the right wall's blocker only starting at x 2.8, and the
          // piers' inner 18 cm could be walked into)
          solidOnly(0.56, 2.66, 0.42, s * 2.51, 1.33, -0.325);
          solidOnly(TFRONT.pier, H, 0.3, s * (W / 2 - TFRONT.pier / 2), H / 2, -0.05);
        }
      }

      /* ---- THE FIVE-FOOT WAY: Peranakan tiles, its ceiling (the floor above), the street's own pillars stand at its edge */
      { const L = 8.2, f = new THREE.Mesh(new THREE.PlaneGeometry(L, TWAY.z1 - TWAY.z0), mFfw), uv = f.geometry.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * L / 0.4, uv.getY(i) * (TWAY.z1 - TWAY.z0) / 0.4);
        f.rotation.x = -Math.PI / 2; f.position.set(0, 0.003, (TWAY.z0 + TWAY.z1) / 2); f.receiveShadow = true; G.add(f); }
      { const c = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.02, TWAY.z1 - TWAY.z0), M({ color: 0xd4cab8, roughness: 0.9, emissive: 0x4a4236 }));   // (the street's, buildStreetT)
        // (12 mm under the way's own line: the fascia over the shop's opening has its underside there, and the street's
        // ceilings either side 10 mm under it — v22.2, one plane each, so nothing flickers)
        c.rotation.x = Math.PI / 2; c.position.set(0, TFRONT.way - 0.012, (TWAY.z0 + TWAY.z1) / 2); c.userData.own9 = 1; G.add(c); }
      // the shop's signboard: on the fascia over the five-foot way, to the street — and a second over the counter, inside
      { const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.69), M({ map: tSign, roughness: 0.4, metalness: 0.15 }));
        sg.position.set(0, 3.7, TWAY.z1 + 0.012); G.add(sg);
        const si = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.36), M({ map: tSign, roughness: 0.4, metalness: 0.15 }));
        si.position.set(TCLOCK.x, 3.26, TSHOP.z0 + 0.03); G.add(si);
        box(2.4, 0.42, 0.03, TCLOCK.x, 3.26, TSHOP.z0 + 0.012, mBlkLac, G, false); }
      // the afternoon on the floor inside the door (painted), the shade at the back (painted), dust turning in the sun
      tLive.sun = new THREE.Mesh(new THREE.PlaneGeometry(OW - 0.2, 2.6), new THREE.MeshBasicMaterial({ map: tSun, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
      mats.push(tLive.sun.material); tLive.sun.rotation.x = -Math.PI / 2; tLive.sun.position.set(0.2, 0.006, -1.2); tLive.sun.renderOrder = 2; G.add(tLive.sun);
      tLive.shade = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.02, D), new THREE.MeshBasicMaterial({ map: tShade, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false, fog: false }));
      mats.push(tLive.shade.material); tLive.shade.rotation.x = -Math.PI / 2; tLive.shade.rotation.z = Math.PI; tLive.shade.position.set(0, 0.005, cz); tLive.shade.renderOrder = 2; G.add(tLive.shade);
      { const n = LOW ? 70 : 140, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), r = rng(4171);
        for (let i = 0; i < n; i++) { pos[i * 3] = -2.2 + r() * 4.4; pos[i * 3 + 1] = 0.2 + r() * 2.5; pos[i * 3 + 2] = -3.2 + r() * 3.1; }
        geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const pm = new THREE.PointsMaterial({ map: tGlow, color: 0xffe2b0, size: 0.03, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
        mats.push(pm); tLive.motes = new THREE.Points(geo, pm); tLive.motes.frustumCulled = false; tLive.motes.userData.base = pos.slice(); G.add(tLive.motes); }

      /* ---- THE LEFT WALL: open teak shelves of antiques, three bays, five boards, and the calligraphy over them */
      const SH = { x0: TSHOP.x0, d: 0.4, h: 2.3, boards: [0.08, 0.5, 0.94, 1.38, 1.82, 2.26] };
      const bays = [[-0.75, -2.35], [-2.45, -4.05], [-4.15, -5.6]];
      const shelfX = SH.x0 + SH.d / 2;
      const r = rng(4173);
      bays.forEach(([za, zb]) => {
        const w = za - zb, zc = (za + zb) / 2;
        for (const y of SH.boards) boxT(SH.d, 0.035, w, shelfX, y, zc, mTeak, 1.0);
        for (const zz of [za, zb]) boxT(SH.d, SH.h, 0.04, shelfX, SH.h / 2, zz, mTeakDk, 1.0);
        solids.push(hidBox(SH.d, SH.h, w, shelfX, SH.h / 2, zc, G));
      });
      /* the antiques: porcelain on lathes (a ginger jar, a vase, a bowl on a stand), clay teapots, brass censers, a mantel
         clock, stacked old books — dealt along the boards from one seed so the wall is the same wall every time */
      const JAR = [[0, 0], [0.07, 0.01], [0.1, 0.05], [0.11, 0.12], [0.1, 0.18], [0.07, 0.21], [0.055, 0.215], [0.06, 0.24], [0.0, 0.245]];
      const VASE = [[0, 0], [0.05, 0.0], [0.06, 0.03], [0.09, 0.12], [0.085, 0.2], [0.045, 0.27], [0.035, 0.34], [0.05, 0.38], [0.0, 0.38]];
      const BOWL = [[0, 0], [0.05, 0], [0.05, 0.015], [0.1, 0.05], [0.12, 0.09], [0.11, 0.09], [0.09, 0.055], [0.0, 0.05]];
      const CENSER = [[0, 0], [0.05, 0.03], [0.08, 0.06], [0.085, 0.1], [0.07, 0.12], [0.04, 0.125], [0.0, 0.125]];
      const POT = [[0, 0], [0.05, 0], [0.065, 0.03], [0.07, 0.06], [0.06, 0.085], [0.03, 0.095], [0.02, 0.105], [0.0, 0.105]];
      const mBooks = [0x5a2a1a, 0x2a3a4a, 0x6a5a3a, 0x3a2a2a].map(c => M({ color: c, roughness: 0.85 }));
      const place = (y, zc, w, fn) => { let z = zc - w / 2 + 0.18; while (z < zc + w / 2 - 0.18) {   // (v22.3: 0.12 sank four jars 3–4 cm into the side panels)
        const used = fn(z, y); z += used + 0.06 + r() * 0.08; } };
      const AG = new THREE.Group(); AG.userData.w9 = 'keep'; G.add(AG);                                    // merged by material once built
      bays.forEach(([za, zb]) => {
        const w = za - zb, zc = (za + zb) / 2;
        SH.boards.slice(0, 5).forEach((y0, bi) => {
          const y = y0 + 0.018;
          place(y, zc, w, (z) => {
            const k = r(), x = shelfX + (r() - 0.5) * 0.08;
            if (k < 0.24) { lathe(JAR, mPorc[(r() * 3) | 0], x, y, z, 0.9 + r() * 0.5, 18, AG); return 0.24; }
            if (k < 0.40) { lathe(VASE, mPorc[(r() * 3) | 0], x, y, z, 0.8 + r() * 0.5, 18, AG); return 0.18; }
            if (k < 0.52) { box(0.12, 0.03, 0.12, x, y + 0.015, z, mBlkLac, AG, false); lathe(BOWL, mPorc[(r() * 3) | 0], x, y + 0.03, z, 1.0, 18, AG); return 0.24; }
            if (k < 0.68) { const pm = r() < 0.5 ? mClay : mClayDk; lathe(POT, pm, x, y, z, 1.0 + r() * 0.4, 18, AG);
                            const sp = cyl(0.008, 0.012, 0.07, x - 0.08, y + 0.06, z, pm, 6, AG); sp.rotation.z = 0.9;
                            box(0.02, 0.025, 0.07, x + 0.075, y + 0.06, z, pm, AG, false); return 0.2; }
            if (k < 0.80) { lathe(CENSER, mBrass, x, y + 0.03, z, 1.0 + r() * 0.3, 18, AG);
                            for (let l = 0; l < 3; l++) { const a = l * 2.094; cyl(0.008, 0.006, 0.035, x + Math.cos(a) * 0.05, y + 0.017, z + Math.sin(a) * 0.05, mBrass, 5, AG); } return 0.2; }
            if (k < 0.90 && bi > 0) {                                                  // a mantel clock, stopped long ago
              boxT(0.14, 0.2, 0.22, x, y + 0.1, z, mTeakDk, 0.5, AG);
              const f = new THREE.Mesh(new THREE.CircleGeometry(0.065, 20), mClockF); f.position.set(x + 0.071, y + 0.12, z); f.rotation.y = Math.PI / 2; AG.add(f);
              return 0.26;
            }
            for (let b = 0, n = 2 + ((r() * 3) | 0); b < n; b++)                       // a stack of old books
              box(0.2 - r() * 0.04, 0.035, 0.15, x, y + 0.018 + b * 0.036, z, mBooks[(r() * 4) | 0], AG, false);
            return 0.18;
          });
        });
      });
      // the calligraphy over the shelves, and a big floor jar of rolled scrolls by the door
      tScrolls.forEach((t, i) => {
        const s = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 1.2), M({ map: t, roughness: 0.9 })); s.position.set(TSHOP.x0 + 0.012, 2.95, -1.3 - i * 1.25); s.rotation.y = Math.PI / 2; G.add(s);
        cyl(0.01, 0.01, 0.38, TSHOP.x0 + 0.02, 2.33, -1.3 - i * 1.25, mTeakDk, 6, G).rotation.x = Math.PI / 2;
      });
      { const j = lathe([[0, 0], [0.16, 0.0], [0.2, 0.08], [0.24, 0.3], [0.22, 0.52], [0.15, 0.62], [0.13, 0.66], [0.15, 0.7], [0.0, 0.7]], mPorc[0], -2.45, 0, -0.45, 1.0, 22);
        for (let k = 0; k < 6; k++) { const a = k * 1.05; const sc = cyl(0.022, 0.022, 0.5, -2.45 + Math.cos(a) * 0.06, 0.82, -0.45 + Math.sin(a) * 0.06, mPaper, 8, G); sc.rotation.set(Math.sin(a) * 0.14, 0, Math.cos(a) * 0.14); }
        solids.push(hidBox(0.5, 0.8, 0.5, -2.45, 0.4, -0.45, G)); void j; }

      /* ---- THE RIGHT WALL: two of CHAD'S amulet shelves, backs to the wall, and between the stair and them a teak cabinet
         of framed amulets behind glass (Chad's trays standing up in it) — the drawn stand-ins stand until each lands */
      const RX = TSHOP.x1;
      for (const z of [-1.55, -3.0]) {
        const standIn = boxT(0.32, 1.9, 1.08, RX - 0.17, 0.95, z, mTeakDk, 1.0); standIn.visible = false;   // invisible from its first frame (v21.16)
        solids.push(hidBox(0.34, 1.9, 1.1, RX - 0.17, 0.95, z, G));
        H_SHELF(RX - 0.172, z, -Math.PI / 2, standIn, G);
      }
      { const cw = 1.1, cd = 0.42, ch = 2.1, zc = -4.5, xc = RX - cd / 2;
        boxT(cd, 0.62, cw, xc, 0.31, zc, mTeakDk, 1.0);                               // the cupboard under it
        boxT(cd, 0.05, cw + 0.04, xc, ch + 0.025, zc, mTeak, 1.0);                     // its top
        for (const zz of [zc - cw / 2, zc + cw / 2]) boxT(cd, ch - 0.62, 0.04, xc, (ch + 0.62) / 2, zz, mTeak, 1.0);
        box(0.02, ch - 0.62, cw, RX - 0.01, (ch + 0.62) / 2, zc, mVelvet, G, false);      // its back: red velvet
        for (const y of [1.1, 1.58]) box(cd - 0.04, 0.012, cw - 0.06, xc, y, zc, mGlass, G, false);
        const gf = new THREE.Mesh(new THREE.PlaneGeometry(cw - 0.04, ch - 0.66), mGlass); gf.rotation.y = -Math.PI / 2; gf.position.set(RX - cd - 0.002, (ch + 0.62) / 2, zc); gf.renderOrder = 2; G.add(gf);
        box(0.03, ch - 0.62, 0.03, RX - cd, (ch + 0.62) / 2, zc, mTeak, G, false);
        // Chad's framed trays, standing up on the shelves inside, their faces to the shop (−x)
        const S = 0.2, list = [], e = new THREE.Euler(0, -Math.PI / 2, 0, 'YXZ');
        for (const [y0, n] of [[0.621, 2], [1.107, 2], [1.587, 2]])   // (v22.3: on the cupboard's top and the glass shelves' — they floated 1.4–2 cm)
          for (let i = 0; i < n; i++) list.push([xc + 0.02, y0 + 1.0973 * S / 2, zc + (i - 0.5) * 0.46, e, S]);
        H_TRAYS(list, [], G);
        solids.push(hidBox(cd, ch, cw, xc, ch / 2, zc, G));
        const strip = box(0.02, 0.012, cw - 0.1, RX - cd + 0.06, ch - 0.03, zc, new THREE.MeshBasicMaterial({ color: 0xffd6a0 }), G, false); mats.push(strip.material);
        glowPlane(cw * 1.2, 1.4, 0xffa860, 0.08, RX - 0.03, 1.35, zc, 0, -Math.PI / 2);
      }

      /* ---- THE COUNTER: teak, its glass top over red velvet and Chad's trays (the shop's best), a clay tea set, a brass
         bell, a ledger and an abacus; two stools on the customer's side (his and one more) */
      const CW = TCNT.x1 - TCNT.x0, CX = (TCNT.x0 + TCNT.x1) / 2, CZf = TCNT.z + TCNT.d / 2;
      /* (the first build laid the frame as one solid slab, so the velvet and Chad's trays under the glass were inside it
         and never seen, and the glass's top sat 18 mm under TCNT.top, where every cup stood in the air: the case's top is
         a frame of four rails round a velvet bed now, the trays lie on the bed, and the glass is let into the rails with
         its top at TCNT.top) */
      const RIM = 0.05, CAS = 0.07;                                                   // the rails' width; the case's depth under the glass
      boxT(CW, TCNT.top - CAS, TCNT.d, CX, (TCNT.top - CAS) / 2, TCNT.z, mTeakDk, 1.2);
      box(CW - 0.02, 0.01, TCNT.d - 0.02, CX, TCNT.top - CAS + 0.005, TCNT.z, mVelvet, G, false);      // the velvet bed
      for (const s of [-1, 1]) {
        box(CW + 0.06, CAS, RIM, CX, TCNT.top - CAS / 2, TCNT.z + s * (TCNT.d / 2 + 0.03 - RIM / 2), mTeak, G, false);   // the long rails
        box(RIM, CAS, TCNT.d + 0.06 - 2 * RIM, CX + s * (CW / 2 + 0.03 - RIM / 2), TCNT.top - CAS / 2, TCNT.z, mTeak, G, false);   // the ends
      }
      box(CW + 0.06 - 2 * RIM, 0.008, TCNT.d + 0.06 - 2 * RIM, CX, TCNT.top - 0.004, TCNT.z, mGlass, G, false);   // the glass, let in
      solids.push(hidBox(CW, TCNT.top, TCNT.d, CX, TCNT.top / 2, TCNT.z, G));
      for (let i = 0; i < 6; i++) box(0.02, TCNT.top - 0.12, 0.02, TCNT.x0 + 0.3 + i * (CW - 0.6) / 5, (TCNT.top - 0.12) / 2 + 0.03, CZf + 0.002, mTeak, G, false);   // the face's mouldings
      { const S = 0.16, list = [], e = new THREE.Euler(-Math.PI / 2, Math.PI, 0, 'YXZ'), n = Math.floor((CW - 0.2) / (1.9036 * S + 0.02));
        for (let i = 0; i < n; i++) for (const a of [-1, 1]) {
          const x = CX + (i - (n - 1) / 2) * (1.9036 * S + 0.02);
          if (Math.abs(x - TTRAY.x) < 0.3) continue;                                   // not under his own tray
          list.push([x, TCNT.top - CAS + 0.01 + 0.0973 * S / 2, TCNT.z + a * (1.0973 * S / 2 + 0.01), e, S]);   // lying on the velvet bed
        }
        if (list.length % 2) list.pop();
        H_TRAYS(list, [], G); }
      // the tea set on the counter's left, the bell and the ledger on its right
      thai('teaset', CX - 1.05, TCNT.top, TCNT.z - 0.05, { s: 0.55, parent: G, cast: false, ry: 0.4 });
      box(0.3, 0.025, 0.22, CX + 1.05, TCNT.top + 0.012, TCNT.z - 0.04, mPaper, G, false);
      box(0.3, 0.03, 0.22, CX + 1.05, TCNT.top + 0.04, TCNT.z - 0.04, M({ color: 0x5a1a12, roughness: 0.8 }), G, false);
      { const ab = new THREE.Group(); ab.position.set(CX + 0.62, TCNT.top + 0.012, TCNT.z - 0.1); ab.rotation.y = 0.2; G.add(ab);
        box(0.32, 0.02, 0.13, 0, 0, 0, mTeakDk, ab, false);
        for (let i = 0; i < 9; i++) for (let k = 0; k < 6; k++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 4), mBlkLac); b.position.set(-0.13 + i * 0.033, 0.012, -0.05 + k * 0.02 + (k > 0 ? 0.015 : 0)); b.scale.y = 0.6; ab.add(b); } }
      { const bl = lathe([[0, 0], [0.035, 0.0], [0.03, 0.02], [0.02, 0.04], [0.008, 0.05], [0.0, 0.052]], mBrass, CX + 1.42, TCNT.top, TCNT.z + 0.05, 1.0); void bl; }
      // the two cups of tea at his place (CP8b pours them), one before him, one before the owner
      tLive.cups = [[TTRAY.x - 0.36, CZf - 0.1], [TTRAY.x - 0.25, TCNT.z - 0.18]].map(([x, z]) => {
        const c = lathe([[0, 0], [0.024, 0], [0.028, 0.006], [0.033, 0.04], [0.031, 0.04], [0.026, 0.008], [0.0, 0.006]], mWhiteW, x, TCNT.top, z, 1.0);
        const t = new THREE.Mesh(new THREE.CircleGeometry(0.029, 16), M({ color: 0x8a5a1e, roughness: 0.15 })); t.rotation.x = -Math.PI / 2; t.position.set(x, TCNT.top + 0.032, z); t.visible = false; G.add(t);
        return { cup: c, tea: t };
      });
      // his stool and the other, round teak seats on four legs
      for (const x of [TSTOOL.x - TX, TSTOOL.x - TX - 1.1]) {
        const sg = new THREE.Group(); sg.userData.w9 = 'keep'; sg.position.set(x, 0, TSTOOL.z); G.add(sg);
        if (x === TSTOOL.x - TX) tLive.stool = sg;                                   // (an ending knocks it over)
        cyl(0.17, 0.17, 0.04, 0, TSEAT.y - 0.02, 0, mTeak, 18, sg);
        for (let l = 0; l < 4; l++) { const a = l * Math.PI / 2 + Math.PI / 4, lg = cyl(0.018, 0.022, TSEAT.y - 0.04, Math.cos(a) * 0.12, (TSEAT.y - 0.04) / 2, Math.sin(a) * 0.12, mTeakDk, 6, sg); lg.rotation.set(Math.sin(a) * 0.08, 0, -Math.cos(a) * 0.08); }
        for (let l = 0; l < 4; l++) { const a = l * Math.PI / 2 + Math.PI / 4, rg = box(0.012, 0.012, 0.2, Math.cos(a) * 0.1, 0.22, Math.sin(a) * 0.1, mTeakDk, sg, false); rg.rotation.y = -a; }
        if (x !== TSTOOL.x - TX) solids.push(hidBox(0.36, 0.7, 0.36, x, 0.35, TSTOOL.z, G));
      }

      /* ---- THE BACK: the pendulum clock over the owner, the Buddha's altar in the left corner, the stair up on the right,
         a calendar, stock in paper on a rack */
      { const C = new THREE.Group(); C.position.set(TCLOCK.x, TCLOCK.y, TCLOCK.z); G.add(C);
        boxT(0.42, 0.98, 0.16, 0, 0, 0.0, mTeakDk, 0.6, C);                             // the case
        box(0.46, 0.06, 0.2, 0, 0.52, 0.0, mTeak, C, false); box(0.46, 0.06, 0.2, 0, -0.52, 0.0, mTeak, C, false);
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.16, 32), M({ map: tClock, roughness: 0.45 })); face.position.set(0, 0.24, 0.082); C.add(face);
        const hands = new THREE.Group(); hands.position.set(0, 0.24, 0.086); C.add(hands);
        const hh = box(0.012, 0.08, 0.004, 0, 0.035, 0, mBlkLac, hands, false), mh = box(0.008, 0.12, 0.004, 0, 0.055, 0.002, mBlkLac, hands, false);
        hh.parent.remove(hh); mh.parent.remove(mh);
        const hG = new THREE.Group(), mG = new THREE.Group(); hands.add(hG); hands.add(mG); hG.add(hh); mG.add(mh);
        hG.rotation.z = -(4 + 25 / 60) / 12 * Math.PI * 2; mG.rotation.z = -25 / 60 * Math.PI * 2;   // twenty-five past four, an afternoon
        const glassDoor = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.5), mGlass); glassDoor.position.set(0, -0.18, 0.083); glassDoor.renderOrder = 2; C.add(glassDoor);
        box(0.36, 0.5, 0.004, 0, -0.18, 0.02, mRedLac, C, false);                       // the case's back, red
        const pend = new THREE.Group(); pend.position.set(0, 0.06, 0.05); C.add(pend);
        box(0.008, 0.36, 0.004, 0, -0.18, 0, mBrass, pend, false);
        const bob = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.01, 22), mBrass); bob.rotation.x = Math.PI / 2; bob.position.y = -0.38; pend.add(bob);
        tLive.pend = pend; tLive.clockHands = { hG, mG }; }
      { const al = new THREE.Group(); al.userData.w9 = 'altar'; al.position.set(TALTAR.x, 0, TALTAR.z); G.add(al);
        boxT(TALTAR.w, TALTAR.h, TALTAR.d, 0, TALTAR.h / 2, 0, mRedLac, 0.8, al);
        box(TALTAR.w + 0.06, 0.04, TALTAR.d + 0.06, 0, TALTAR.h + 0.02, 0, mGilt, al, false);
        box(0.5, 0.18, 0.3, 0, TALTAR.h + 0.13, -0.05, mRedLac, al, false);            // the step the image sits on
        box(0.54, 0.02, 0.34, 0, TALTAR.h + 0.23, -0.05, mGilt, al, false);
        const back = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), M({ map: tAltarB, roughness: 0.8 })); back.position.set(0, TALTAR.h + 0.75, -TALTAR.d / 2 + 0.01); al.add(back);
        thai('buddha', 0, TALTAR.h + 0.24, -0.05, { s: 0.9, parent: al, cast: false });
        for (const sx of [-1, 1]) {
          thai('candle', sx * 0.38, TALTAR.h + 0.04, 0.08, { s: 0.45, parent: al, cast: false });
          const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.06), new THREE.MeshBasicMaterial({ map: tFlame, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
          mats.push(fl.material); fl.position.set(sx * 0.38, TALTAR.h + 0.2, 0.08); fl.userData.base = fl.position.clone(); al.add(fl); tLive.bulbs.push(fl);
          thai('orchid', sx * 0.55, TALTAR.h + 0.04, -0.08, { s: 0.36, parent: al, cast: false });
        }
        thai('incense', 0, TALTAR.h + 0.04, 0.12, { s: 0.42, parent: al, cast: false });
        // a plate of oranges, five, for the afternoon
        const plate = lathe([[0, 0], [0.09, 0], [0.11, 0.015], [0.0, 0.012]], mPorc[1], -0.22, TALTAR.h + 0.04, 0.1, 1.0, 18, al);
        for (const [ox, oz, oy] of [[0, 0, 0.04], [0.045, 0.02, 0.04], [-0.04, 0.025, 0.04], [0.01, -0.04, 0.04], [0.005, 0.0, 0.085]]) {
          const o = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 8), mOrange); o.position.set(-0.22 + ox, TALTAR.h + 0.04 + oy, 0.1 + oz); al.add(o); }
        void plate;
        // a red bulb over it in a small brass lamp, its glow painted on the wall
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff5a3c })); mats.push(lamp.material);
        lamp.position.set(0, TALTAR.h + 1.45, -TALTAR.d / 2 + 0.08); al.add(lamp);
        glowPlane(1.1, 1.1, 0xff4a2a, 0.22, TALTAR.x, TALTAR.h + 1.2, TALTAR.z - TALTAR.d / 2 + 0.03);
        // the incense smoke: three wisps rising off the pot
        for (let i = 0; i < 3; i++) {
          const sm = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.5), new THREE.MeshBasicMaterial({ map: tSmoke, transparent: true, opacity: 0, depthWrite: false, color: 0xd8d0c4, fog: false }));
          mats.push(sm.material); sm.position.set(TALTAR.x + (i - 1) * 0.02, TALTAR.h + 0.3, TALTAR.z + 0.12); sm.userData.ph = i / 3; G.add(sm); tLive.smoke.push(sm);
        }
        solids.push(hidBox(TALTAR.w, 1.2, TALTAR.d, TALTAR.x, 0.6, TALTAR.z, G)); }
      { const st = new THREE.Group(); st.userData.w9 = 'all'; G.add(st);
        const n = TSTAIR.n, run = (TSTAIR.zFoot - TSTAIR.zTop) / n, rise = H / n, w = TSTAIR.x1 - TSTAIR.x0, xc = (TSTAIR.x0 + TSTAIR.x1) / 2;
        for (let i = 0; i < n; i++) {
          const z = TSTAIR.zFoot - (i + 0.5) * run, y = (i + 1) * rise;
          boxT(w, 0.04, run + 0.04, xc, y - 0.02, z, mTeak, 0.9, st);                      // the tread
          boxT(w, rise - 0.04, 0.025, xc, y - rise / 2 - 0.02, z + run / 2, mTeakDk, 0.9, st);   // the riser
        }
        // its stringer on the open side, the banister and its balusters
        const len = Math.hypot(H, TSTAIR.zFoot - TSTAIR.zTop), ang = Math.atan2(H, TSTAIR.zFoot - TSTAIR.zTop);
        const sgr = boxT(0.05, 0.28, len, TSTAIR.x0 - 0.02, H / 2 - 0.1, (TSTAIR.zFoot + TSTAIR.zTop) / 2, mTeakDk, 0.9, st); sgr.rotation.x = ang;
        const rail = boxT(0.05, 0.06, len, TSTAIR.x0 - 0.02, H / 2 + 0.85, (TSTAIR.zFoot + TSTAIR.zTop) / 2, mTeak, 0.9, st); rail.rotation.x = ang;
        for (let i = 1; i < n; i += 1) { const z = TSTAIR.zFoot - (i + 0.5) * run, y = (i + 1) * rise; cyl(0.015, 0.015, 0.71, TSTAIR.x0 - 0.02, y + 0.355, z, mTeakDk, 6, st); }   // (v22.3: 0.86 poked 10 cm up through the rail, whose centreline is 0.71 over each tread)
        cyl(0.04, 0.04, 1.1, TSTAIR.x0 - 0.02, 0.55, TSTAIR.zFoot, mTeak, 8, st);         // the newel
        solids.push(hidBox(w + 0.05, 1.4, TSTAIR.zFoot - TSTAIR.zTop, xc, 0.7, (TSTAIR.zFoot + TSTAIR.zTop) / 2, G));
        // the dark opening it climbs into
        const hole = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.6), M({ color: 0x0c0806, roughness: 1 })); hole.rotation.x = Math.PI / 2; hole.position.set(xc, H - 0.002, TSTAIR.zTop + 0.8); hole.userData.w9 = 'all'; G.add(hole); }
      { const cal = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.51), M({ map: tCal, roughness: 0.85 })); cal.position.set(-0.7, 1.75, TSHOP.z0 + 0.012); G.add(cal); }
      // the owner's side of the counter: a low cabinet of stock in paper packets and a stool he never sits on
      boxT(1.6, 0.9, 0.4, -0.15, 0.45, TSHOP.z0 + 0.22, mTeakDk, 1.0);
      for (let i = 0; i < 9; i++) { const ph = 0.05 + r() * 0.06; r();   // (v22.3: on the cabinet's top at 0.9 — they floated and sank up to 2.5 cm; the second draw kept so the seed deals as before)
        box(0.14, ph, 0.1, -0.85 + i * 0.17, 0.9 + ph / 2, TSHOP.z0 + 0.22, [mPaper, mVelvet, mRedLac][i % 3], G, false); }
      solids.push(hidBox(1.6, 0.9, 0.4, -0.15, 0.45, TSHOP.z0 + 0.22, G));

      /* ---- THE FANS and THE LAMPS: two ceiling fans turning slowly (the kit's own), three green enamel pendants on their
         cords over the counter and one in the middle of the shop, their bulbs lit and their pools painted */
      for (const [x, z] of [[0, -2.6], [0.55, -7.1]]) {
        const pivot = new THREE.Group(); pivot.position.set(x, H - 0.67, z); G.add(pivot);
        thai('ceilfan', 0, 0, 0, { s: 0.55, parent: pivot, cast: false });
        tLive.fans.push(pivot);
      }
      for (const [x, z, y] of [[-0.45, -6.0, 2.42], [0.55, -6.0, 2.42], [1.55, -6.0, 2.42], [0.0, -3.4, 2.6]]) {
        const cord = cyl(0.004, 0.004, H - y, 0, -(H - y) / 2, 0, mIron, 4);              // hung from a pivot at the ceiling, so it can swing
        cord.parent.remove(cord);
        const pv = new THREE.Group(); pv.position.set(x, H, z); G.add(pv); pv.add(cord);
        const shade = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.12, 20, 1, true), mEnamel); shade.position.y = -(H - y) - 0.02; pv.add(shade);
        const inner = new THREE.Mesh(new THREE.ConeGeometry(0.168, 0.118, 20, 1, true), mEnamelIn); inner.position.copy(shade.position); pv.add(inner);
        if (ctx.props && ctx.props.has && ctx.props.has('ph_tray')) { shade.visible = inner.visible = false;      /* (his own two cones are there all the same, out of sight) */
        /* (2 Jan 2027, Chad's R346 "Many of them lack proper textures and details and geometry": a bare cone hung there; an enamel shade is spun: a rolled rim, a belly, a neck in its porcelain holder; as wide, as high and of the same green as it was) */
        const spun = (L9, m) => { const q = new THREE.Mesh(new THREE.LatheGeometry(L9.map(([r9, h9]) => new THREE.Vector2(r9, h9)), 30), m); q.position.y = -(H - y) - 0.02; pv.add(q); return q; };
        spun([[0.168, -0.0605], [0.1715, -0.0620], [0.1725, -0.0590], [0.1700, -0.0565], [0.1500, -0.0430], [0.1180, -0.0190], [0.0800, 0.0080], [0.0480, 0.0300], [0.0340, 0.0420], [0.0290, 0.0520], [0.0285, 0.0640], [0.0, 0.0640]], mEnamel);
        spun([[0.0, 0.0600], [0.0270, 0.0500], [0.0460, 0.0280], [0.0780, 0.0055], [0.1160, -0.0215], [0.1480, -0.0455], [0.1680, -0.0600]].reverse(), mEnamelIn);
        spun([[0.0205, 0.0630], [0.0205, 0.0960], [0.0165, 0.1040], [0.0080, 0.1120], [0.0045, 0.1180]], mWhiteW); spun([[0.0150, 0.0600], [0.0170, 0.0100], [0.0, 0.0095]].reverse(), mBrass); }
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), mBulb); bulb.position.y = -(H - y) - 0.06; pv.add(bulb);
        const pool = glowPlane(z > -5 ? 2.2 : 1.1, z > -5 ? 2.2 : 1.1, 0xffc070, z > -5 ? 0.1 : 0.16, x, z > -5 ? 0.012 : TCNT.top + 0.004, z > -5 ? z : TCNT.z, -Math.PI / 2);
        tLive.lamps.push({ pv, bulb, pool, ph: x * 1.7 + z });
      }

      /* ---- THE STREET OUTSIDE (chapter 3's lorong, by day): the row across the road, our own row either side of the
         shop, the five-foot ways, the road and its kerbs, the planting strip and its trees, the cars at the kerb, the
         blocks over the roofs. chapter 3's batch builder as it was (every piece posed in its UNIT's own frame: x across
         it, y up, z into the building, the street at −z; the far row as it is, ours turned round), its paint lit by
         THIS afternoon (a standard material on the vertex colour) where chapter 3's was lit by painted street lamps */
      function buildStreetT() {
        const rS = rng(4108);
        const SG = new THREE.Group(); G.add(SG); tLive.streetG = SG;   // (v22.3, L8-2: drawn only from World T itself — updateNotes)
        const dayMat = (map, o = {}) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, map: map || null, roughness: 0.92, metalness: 0, ...o }); mats.push(m); return m; };
        const unlitMat = (map, o = {}) => { const m = new THREE.MeshBasicMaterial({ vertexColors: true, map: map || null, ...o }); mats.push(m); return m; };
        const FR = new THREE.Matrix4(), _M = new THREE.Matrix4(), _L = new THREE.Matrix4(), _NM = new THREE.Matrix3(),
              _Q = new THREE.Quaternion(), _E = new THREE.Euler(0, 0, 0, 'YXZ'), _V = new THREE.Vector3(), _S1 = new THREE.Vector3(1, 1, 1), _c = new THREE.Color();
        const setFrame = (xc, zf, flip) => { FR.makeRotationY(flip ? Math.PI : 0).setPosition(xc, 0, zf); };
        const ident = () => FR.identity();
        function batch() {
          const P = [], N = [], C = [], U = [], I = [];
          const B = {
            add(geo, x, y, z, col, o = {}) {
              _E.set(o.rx || 0, o.ry || 0, 0, 'YXZ'); _Q.setFromEuler(_E);
              _L.compose(_V.set(x, y, z), _Q, _S1); _M.multiplyMatrices(FR, _L); _NM.getNormalMatrix(_M);
              _c.set(col); const k = o.k || 1;
              const pa = geo.attributes.position, na = geo.attributes.normal, ua = geo.attributes.uv, base = P.length / 3, ws = o.ws || 1;
              for (let i = 0; i < pa.count; i++) {
                _V.fromBufferAttribute(pa, i).applyMatrix4(_M); const px = _V.x, py = _V.y, pz = _V.z; P.push(px, py, pz);
                _V.fromBufferAttribute(na, i).applyMatrix3(_NM).normalize(); N.push(_V.x, _V.y, _V.z);
                C.push(_c.r * k, _c.g * k, _c.b * k);
                if (o.cell) { const q = o.cell; U.push(q[0] + ua.getX(i) * (q[2] - q[0]), q[1] + ua.getY(i) * (q[3] - q[1])); }
                else if (o.uv) U.push(ua.getX(i) * o.uv[0], ua.getY(i) * o.uv[1]);
                else {
                  const ax = Math.abs(_V.x), ay = Math.abs(_V.y), az = Math.abs(_V.z);
                  if (ay >= ax && ay >= az) U.push(px / ws, pz / ws); else if (ax >= az) U.push(pz / ws, py / ws); else U.push(px / ws, py / ws);
                }
              }
              if (geo.index) for (let i = 0; i < geo.index.count; i++) I.push(base + geo.index.getX(i));
              else for (let i = 0; i < pa.count; i++) I.push(base + i);
              geo.dispose();
              return B;
            },
            box(w, h, d, x, y, z, col, o) { return B.add(new THREE.BoxGeometry(w, h, d), x, y, z, col, o); },
            quad(w, h, x, y, z, col, o) { return B.add(new THREE.PlaneGeometry(w, h), x, y, z, col, o); },
            build(mat) {
              if (!I.length) return null;
              const g = new THREE.BufferGeometry();
              g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
              g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
              g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
              g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
              g.setIndex(P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1));
              g.computeBoundingSphere();
              const m = new THREE.Mesh(g, mat); m.castShadow = false; m.receiveShadow = true;
              SG.add(m); return m;
            },
          };
          return B;
        }
        const winTex = tex(makeStreetWindows(THREE, cnv)), signTex = tex(makeStreetSigns(THREE, cnv)), fanTex = tex(makeFanlight(THREE, cnv)),
              baluTex = tex(makeBalustrade(THREE, cnv)), acTex = tex(makeAcFront(THREE, cnv)), bladeTex = tex(makeBladeSigns(THREE, cnv)),
              roofTex = tex(makePanTiles(THREE, cnv)), vergeTex = tex(makeVerge(THREE, cnv)), hdbTex = tex(makeHdbDay(THREE, cnv)),
              shutTex = tex(makeShutter(THREE, cnv)), ffwTex = tex(makePeranakanTiles(THREE, cnv));
        const bPl = batch(), bWin = batch(), bSign = batch(), bFan = batch(), bBalu = batch(), bAC = batch(), bBlade = batch(),
              bRoof = batch(), bFloor = batch(), bVerge = batch(), bShut = batch(), bIn = batch(), bHdb = batch(), bRoad = batch(), bCeil = batch(),
              bShutR = batch();
        const WCELL = (i) => [i / 8 + 0.002, 0.004, (i + 1) / 8 - 0.002, 0.996];
        const SCELL = (i) => { const cc = i % 2, rr = Math.floor(i / 2); return [cc * 0.5 + 0.003, 1 - (rr + 1) * 80 / 1024 + 0.002, (cc + 1) * 0.5 - 0.003, 1 - rr * 80 / 1024 - 0.002]; };
        const BCELL = (i) => [i * 0.5 + 0.004, 0.004, (i + 1) * 0.5 - 0.004, 0.996];
        // by day: shutters shut or open, glass, a grille, curtains — never a lit room (chapter 3's night cells 1-3)
        const WIN = { shut: 0, glass: 4, open: 5, curtain: 6, grille: 7 };
        const PAL = [0xa6d4c0, 0xe8b6ba, 0xefd89a, 0xa8c6e4, 0xece0c6, 0xefc4a0, 0xc8b8da, 0x9ccec8, 0xe6e4dc, 0xd4e0a6, 0xf2d0c4, 0xb8dcd8];
        const TRIMS = [0xf6f2e8, 0xfaf7ee, 0xe8dfcc];
        const LOUV = [0x3e6c4c, 0x5c3c28, 0x34526c, 0x7c2c24, 0x4c5c3c, 0x2c5a5a];
        const CLOTH = [0xc8302a, 0x2a5aa8, 0xf0ece0, 0xe8c040, 0x4a8a5a, 0xd87aa0, 0x5a4a8a];
        const pick = (a) => a[(rS() * a.length) | 0];
        let lastSign = -1;
        const dealSign = () => { let s; do { s = 2 + ((rS() * 14) | 0); } while (s === lastSign); lastSign = s; return s; };

        let nRoof = 0;
        function shophouse(x0, x1, far, kind) {
          const w = x1 - x0, xc = (x0 + x1) / 2;
          const Gw = far ? 3.9 : 3.4, F = far ? 2.0 : 2.2, fy = far ? 0.15 : 0;
          setFrame(xc, far ? 16.0 : 2.2, !far);
          const shop = kind === 'kopi' || kind === 'mart', upper = kind === 'upper';
          const roll = rS();
          const nUp = shop || upper ? 2 : roll < 0.16 ? 1 : roll < 0.82 ? 2 : 3;
          const sr = rS(), style = upper ? 'early' : sr < 0.36 ? 'early' : sr < 0.6 ? 'deco' : 'late';
          const wallC = upper ? 0xe9d8b4 : pick(PAL), trim = pick(TRIMS), louv = upper ? 0x3e6c4c : pick(LOUV);
          const Y1 = Gw + 0.6, FH = 3.2, T = Y1 + nUp * FH;
          bPl.box(w - 0.01, T - Y1, 8.6, 0, (Y1 + T) / 2, 0.25 + 4.3, wallC, { k: 0.8 });
          const nw = w > 5.5 ? 3 : 2, A = w - 0.6, slot = A / nw, ww = Math.min(1.05, slot - 0.55);
          for (let f = 0; f < nUp; f++) {
            const y0 = Y1 + f * FH, y1 = y0 + FH, french = style === 'late' && f === 0;
            const wh = style === 'deco' ? 1.75 : 2.05, sill = y0 + (french ? 0.12 : 0.62), top = sill + wh;
            bPl.box(w, sill - y0, 0.25, 0, (y0 + sill) / 2, 0.125, wallC);
            bPl.box(w, y1 - top, 0.25, 0, (top + y1) / 2, 0.125, wallC);
            let xl = -w / 2;
            for (let i = 0; i <= nw; i++) {
              const xr = i < nw ? -A / 2 + slot * (i + 0.5) - ww / 2 : w / 2;
              bPl.box(xr - xl, wh, 0.25, (xl + xr) / 2, sill + wh / 2, 0.125, wallC);
              xl = xr + ww;
            }
            if (f > 0) bPl.box(w, 0.2, 0.14, 0, y0, -0.07, trim);
            for (let i = 0; i < nw; i++) {
              const cx = -A / 2 + slot * (i + 0.5), r0 = rS();
              const st = upper ? WIN.shut : r0 < 0.46 ? WIN.shut : r0 < 0.64 ? WIN.glass : r0 < 0.74 ? WIN.grille : r0 < 0.88 ? WIN.curtain : WIN.open;
              bWin.quad(ww, wh, cx, sill + wh / 2, 0.2, st === WIN.shut ? louv : 0xffffff, { ry: Math.PI, cell: WCELL(st) });
              bPl.box(ww + 0.2, 0.07, 0.18, cx, sill - 0.035, -0.07, trim);
              if (style === 'deco') bPl.box(ww + 0.36, 0.06, 0.34, cx, top + 0.1, -0.15, trim);
              else if (style === 'early') bPl.box(ww + 0.26, 0.12, 0.1, cx, top + 0.15, -0.05, trim);
              else {
                const fr = Math.min(ww / 2, y1 - top - 0.14);
                bPl.add(new THREE.CircleGeometry(fr + 0.07, 14, 0, Math.PI), cx, top + 0.02, -0.004, trim, { ry: Math.PI });
                bFan.add(new THREE.CircleGeometry(fr, 14, 0, Math.PI), cx, top + 0.02, -0.008, 0xffffff, { ry: Math.PI });
              }
              if (french) {
                bBalu.quad(ww + 0.06, 0.62, cx, sill + 0.31, -0.07, 0xffffff, { ry: Math.PI });
                bPl.box(ww + 0.3, 0.06, 0.32, cx, sill - 0.01, -0.16, trim);
              }
              if (!upper && rS() < 0.22 && (slot - ww) / 2 > 0.5) {
                const ax = cx + (i % 2 ? -1 : 1) * (ww / 2 + 0.5), ay = sill + 0.45;
                bPl.box(0.8, 0.56, 0.3, ax, ay, -0.16, 0xdcdad2);
                bAC.quad(0.46, 0.46, ax + 0.1, ay, -0.312, 0xffffff, { ry: Math.PI, uv: [1, 1] });
              }
              if (!french && !upper && rS() < 0.16) {
                const py = top - 0.18;
                bPl.box(0.035, 0.035, 2.1, cx, py, -1.05, 0x9a8a64);
                for (let j = 0, nj = 2 + ((rS() * 3) | 0); j < nj; j++) {
                  const gz = -0.45 - j * 0.55, gh = 0.5 + rS() * 0.35, gc = pick(CLOTH);
                  bPl.quad(0.46, gh, cx + 0.002, py - gh / 2 - 0.02, gz, gc, { ry: Math.PI / 2 });
                  bPl.quad(0.46, gh, cx - 0.002, py - gh / 2 - 0.02, gz, gc, { ry: -Math.PI / 2 });
                }
              }
            }
          }
          for (const s of [-1, 1]) {
            bPl.box(0.2, T - Y1, 0.12, s * (w / 2 - 0.1), (Y1 + T) / 2, -0.06, trim);
            bPl.box(0.26, 0.2, 0.2, s * (w / 2 - 0.13), T - 0.34, -0.1, trim);
          }
          bPl.box(w, 0.14, 0.3, 0, T - 0.05, -0.1, trim);
          bPl.box(w, 0.3, 0.55, 0, T + 0.15, -0.16, trim);
          if (style === 'deco') {
            bPl.box(w - 0.02, 1.05, 0.22, 0, T + 0.3 + 0.525, 0.0, wallC);
            bPl.box(w * 0.38, 0.5, 0.24, 0, T + 1.35 + 0.25, 0.0, wallC);
            bPl.box(w * 0.2, 0.3, 0.26, 0, T + 1.85 + 0.15, 0.0, wallC);
            bPl.box(w, 0.08, 0.3, 0, T + 1.35, -0.02, trim);
            bSign.quad(w * 0.34, 0.36, 0, T + 0.86, -0.113, 0xffffff, { ry: Math.PI, cell: SCELL(16 + ((rS() * 3) | 0)) });
          } else {
            const lift = style === 'late' ? 0.5 : 0;
            if (lift) bPl.box(w, 0.5, 0.2, 0, T + 0.3 + 0.25, 0.0, wallC);
            /* v22.2 (Chad: "the shophouses with the roof, the roof does not look complete"): the roof was its FRONT slope
               alone, a slab that stopped in mid-air half-way back over the house's flat top, open underneath at both ends —
               so wherever a neighbour stands lower, and at each row's last house, the street saw the sky through the roof.
               A whole pitched roof now: the front slope up to a ridge over the middle of the house, the back slope down to
               its rear eave, a capping along the ridge, a gable wall closing each end under the slopes, and a strip of wall
               along the back under the rear eave. Every other house sets its roof 12 mm higher, so two neighbours of one
               height never lay their 1.5 cm overhangs in the same plane (which would flicker). */
            const yb = T + 0.3 + lift + (nRoof++ % 2) * 0.012, z0 = -0.32, z2 = 9.17, zr = (z0 + z2) / 2, rise = 1.75;
            const run = zr - z0, len = Math.hypot(run, rise), ang = Math.atan2(rise, run);
            bRoof.box(w + 0.03, 0.1, len, 0, yb + rise / 2, (z0 + zr) / 2, 0xa05a3e, { rx: -ang, ws: 0.5 });
            bRoof.box(w + 0.03, 0.1, len, 0, yb + rise / 2, (zr + z2) / 2, 0xa05a3e, { rx: ang, ws: 0.5 });
            bRoof.box(w + 0.03, 0.12, 0.26, 0, yb + rise + 0.03, zr, 0x8a4a32, { ws: 0.5 });
            // the gables: the house's sides from its flat top up under the slopes (2 cm under the slabs' centre line, so the
            // join is inside the tiles), set 2 cm in from the side so they never share a plane with the house below them
            const sl = (z) => yb - 0.02 + rise * (z <= zr ? (z - z0) / run : (z2 - z) / run);
            const gs = new THREE.Shape([new THREE.Vector2(0, T - 0.02), new THREE.Vector2(8.85, T - 0.02), new THREE.Vector2(8.85, sl(8.85)),
                                        new THREE.Vector2(zr, sl(zr)), new THREE.Vector2(0, sl(0))]);
            for (const s of [-1, 1]) bPl.add(new THREE.ExtrudeGeometry(gs, { depth: 0.12, bevelEnabled: false }), s > 0 ? w / 2 - 0.02 : -w / 2 + 0.14, 0, 0, wallC, { ry: -Math.PI / 2, k: 0.8 });
            bPl.box(w - 0.04, sl(8.85) - T + 0.02, 0.2, 0, (T + sl(8.85)) / 2, 8.75, wallC, { k: 0.8 });
          }
          if (upper) { bPl.box(w, Y1 - Gw, 0.45, 0, (Gw + Y1) / 2, 0.225, wallC, { k: 0.92 }); return; }   // the shop's own fascia, its sign hung on it by buildWorldT
          bPl.box(w, Y1 - Gw, 0.45, 0, (Gw + Y1) / 2, 0.225, wallC, { k: 0.92 });
          const sg = kind === 'kopi' ? 0 : kind === 'mart' ? 1 : dealSign();
          bSign.quad(w - 0.75, 0.5, 0, (Gw + Y1) / 2, -0.006, 0xffffff, { ry: Math.PI, cell: SCELL(sg) });
          // (1 cm under the fascia's underside: in its plane, the two faces fought for the same pixels and the strip along
          // the way's street edge flickered as he walked — v22.2, Chad: "a texture on the ceiling of the corridor that
          // flickers and glitches as player walks")
          bCeil.quad(w, F, 0, Gw - 0.01, F / 2, 0xd4cab8, { rx: Math.PI / 2 });
          if (sg === 10 || sg === 3) {
            const bx = -w / 2 + 0.3, by = Y1 + 1.3;
            bPl.box(0.1, 1.95, 0.72, bx, by, -0.42, 0x2a2420);
            for (const s of [-1, 1]) bBlade.quad(0.62, 1.82, bx + s * 0.052, by, -0.42, 0xffffff, { ry: s * Math.PI / 2, cell: BCELL(sg === 10 ? 0 : 1) });
          }
          const sw = w - 0.9;
          if (!shop) {
            // a shutter half up on some by day (a dark shop behind it), right down on the rest
            const up = rS() < 0.35 ? 1.2 : 0;
            /* (v22.3, L5-1: ending A's dark window is on this row, and its last scare — someone a step behind him — stands
               in the dark room behind the glass, which this shutter, right down, hid; the part of it behind the glass is its
               own mesh, taken away while the window shows. Split in the frame's x, so the world-projected texture runs on.) */
            const rA = xc - REFL_X - 1.4, rB = xc - REFL_X + 1.4;
            if (!far && rB > -sw / 2 && rA < sw / 2 && up < 2.4) {
              const a = Math.max(-sw / 2, rA), b = Math.min(sw / 2, rB), yT = fy + 3.0, yG = fy + 2.56, yL = fy + up;
              if (a > -sw / 2) bShut.quad(a + sw / 2, 3.0 - up, (a - sw / 2) / 2, fy + 1.5 + up / 2, F - 0.02, 0xd8dadc, { ry: Math.PI });
              if (b < sw / 2) bShut.quad(sw / 2 - b, 3.0 - up, (b + sw / 2) / 2, fy + 1.5 + up / 2, F - 0.02, 0xd8dadc, { ry: Math.PI });
              bShut.quad(b - a, yT - yG, (a + b) / 2, (yT + yG) / 2, F - 0.02, 0xd8dadc, { ry: Math.PI });
              bShutR.quad(b - a, yG - yL, (a + b) / 2, (yG + yL) / 2, F - 0.02, 0xd8dadc, { ry: Math.PI });
            } else
            bShut.quad(sw, 3.0 - up, 0, fy + 1.5 + up / 2, F - 0.02, 0xd8dadc, { ry: Math.PI });
            if (up) bIn.quad(sw, up, 0, fy + up / 2, F + 0.05, 0x2a2622, { ry: Math.PI, k: 0.55 });
            bPl.box(sw + 0.1, 0.3, 0.32, 0, fy + 3.15, F - 0.16, 0x4a4e54);
            bPl.box(w, Gw - fy - 3.3, 0.2, 0, (fy + 3.3 + Gw) / 2, F + 0.1, wallC, { k: 0.85 });
            for (const s of [-1, 1]) bPl.box(0.45, 3.3, 0.2, s * (w / 2 - 0.225), fy + 1.65, F + 0.1, wallC, { k: 0.85 });
            if (rS() < 0.5) {
              const px = (rS() < 0.5 ? -1 : 1) * (w / 2 - 0.55);
              bPl.add(new THREE.CylinderGeometry(0.2, 0.15, 0.36, 8), px, fy + 0.18, 0.75, 0x8a5a3a);
              bPl.add(new THREE.IcosahedronGeometry(0.32, 1), px, fy + 0.6, 0.75, 0x35552c);
              (tLive.pots || (tLive.pots = [])).push(new THREE.Vector3(px, 0, 0.75).applyMatrix4(FR));   // CP9: an ending's walk bends round it
            }
            return;
          }
          const oh = 3.1, Dd = 6.0, warm = kind === 'kopi';
          bPl.box(w, Gw - fy - oh, 0.2, 0, (fy + oh + Gw) / 2, F + 0.1, wallC, { k: 0.85 });
          for (const s of [-1, 1]) bPl.box(0.45, oh, 0.2, s * (w / 2 - 0.225), fy + oh / 2, F + 0.1, wallC, { k: 0.85 });
          const wallIn = warm ? 0xe8d4b0 : 0xe6eef4, floorIn = warm ? 0xbca88c : 0xd4d8da, ceilIn = warm ? 0xf0e2c8 : 0xf4f6f8;
          bIn.quad(sw, Dd, 0, fy + 0.002, F + Dd / 2, floorIn, { rx: -Math.PI / 2, k: 0.48 });
          // (v22.3, L4-5: 1 cm in from the pilasters' inner faces and 1 cm under the lintel's underside — in their planes,
          // facing the same way, the two fought for the same pixels and flickered across the road)
          bIn.quad(sw, Dd, 0, fy + oh - 0.01, F + Dd / 2, ceilIn, { rx: Math.PI / 2, k: 0.4 });
          bIn.quad(Dd, oh, -sw / 2 + 0.01, fy + oh / 2, F + Dd / 2, wallIn, { ry: Math.PI / 2, k: 0.5 });
          bIn.quad(Dd, oh, sw / 2 - 0.01, fy + oh / 2, F + Dd / 2, wallIn, { ry: -Math.PI / 2, k: 0.5 });
          for (const z of [1.2, 3.2, 5.0]) for (const x of [-sw / 4, sw / 4]) bIn.box(1.2, 0.05, 0.08, x, fy + oh - 0.04, F + z, 0xffffff, { k: 1.4 });
          const back = new THREE.Mesh(new THREE.PlaneGeometry(sw, oh), unlitMat(tex(warm ? makeKopiBack(THREE, cnv) : makeMartBack(THREE, cnv)), { vertexColors: false, color: warm ? 0xc8c0b0 : 0xc8ccd0 }));
          back.applyMatrix4(_M.multiplyMatrices(FR, _L.compose(_V.set(0, fy + oh / 2, F + Dd), _Q.setFromEuler(_E.set(0, Math.PI, 0)), _S1)));
          SG.add(back);
          if (warm) {
            bIn.box(sw * 0.7, 1.05, 0.6, 0, fy + 0.525, F + Dd - 0.55, 0x6a3a1e, { k: 0.6 });
            for (const x of [-1.3, 1.3]) {
              bIn.box(0.8, 0.04, 0.8, x, fy + 0.75, F + 2.6, 0xe8e4dc, { k: 0.85 });
              bIn.box(0.06, 0.72, 0.06, x, fy + 0.37, F + 2.6, 0x2a2420, { k: 0.7 });
            }
            bIn.box(0.7, 1.8, 0.55, sw / 2 - 0.5, fy + 0.9, F + Dd - 0.6, 0xd8ecff, { k: 1.05 });
          } else {
            for (const x of [-1.4, 0, 1.4]) {
              bIn.box(0.55, 1.6, 3.2, x, fy + 0.8, F + 3.3, 0xc8ccd0, { k: 0.75 });
              for (let k = 0; k < 4; k++) bIn.box(0.57, 0.2, 3.1, x, fy + 0.35 + k * 0.38, F + 3.3, pick([0xc8302a, 0x2a6ac8, 0xe8c040, 0x3a9a5a, 0xe87a2a]), { k: 0.8 });
            }
            bIn.box(1.4, 1.0, 0.6, -sw / 2 + 0.9, fy + 0.5, F + 0.9, 0x8a8e92, { k: 0.8 });
          }
        }

        const fill = (a, b) => {
          const L = b - a, n = Math.max(1, Math.round(L / 5.25)), ws = []; let s = 0;
          for (let i = 0; i < n; i++) { const v = 0.84 + rS() * 0.34; ws.push(v); s += v; }
          const out = []; let x = a; for (const v of ws) { const w = L * v / s; out.push([x, x + w]); x += w; } return out;
        };
        const farRow = [...fill(-74, -20.5), [-20.5, -14.6, 'kopi'], ...fill(-14.6, 9.4), [9.4, 14.6, 'mart'], ...fill(14.6, 74)];
        const ourRow = [...fill(-72, -8.6), [-8.6, -3.0], [-3.0, 3.0, 'upper'], [3.0, 8.8], ...fill(8.8, 72)];
        for (const [x0, x1, kind] of farRow) shophouse(x0, x1, true, kind);
        for (const [x0, x1, kind] of ourRow) shophouse(x0, x1, false, kind);
        ident();
        const edges = (row) => [...new Set(row.flatMap(([a, b]) => [a, b]).map(v => +v.toFixed(3)))];
        for (const x of edges(farRow)) {
          bPl.box(0.45, 3.9 - 0.15, 0.45, x, 0.15 + 3.75 / 2, 16.225, 0xf2eee4);
          bPl.box(0.56, 0.32, 0.56, x, 0.15 + 0.16, 16.225, 0xe2dccc);
        }
        for (const x of edges(ourRow)) {
          bPl.box(0.4, 3.4, 0.4, x, 1.7, 2.0, 0xe6d9bf);
          bPl.box(0.5, 0.3, 0.5, x, 0.15, 2.0, 0xd6c9af);
        }
        bFloor.box(148, 0.15, 2.0, 0, 0.075, 17.0, 0xb0aaa0, { ws: 0.4 });
        bVerge.box(180, 0.1, 0.86, 0, 0.05, 15.57, 0xffffff, { ws: 1.5 });
        const ROAD_L = 180;
        /* (v22.3, L4-1: the road under the far kerb, and a concrete edge from the five-foot way's tiles to the near kerb —
           both strips were open to nothing, a band of the background colour along the foot of each kerb from the door) */
        bRoad.quad(ROAD_L, 12.46, 0, -0.03, 8.79, 0xffffff, { rx: -Math.PI / 2, ws: 6 });
        /* (v22.3, P-3: the thin strips in 12 m lengths — one 180 m box 9 cm wide is a triangle the rasterizer clips badly
           where it passes the lens, and it drew the double yellow line THROUGH the pillar in front of it, a dashed yellow
           line across the pillar's face from the end of the five-foot way) */
        const SEG = 12, strip = (fn) => { for (let x = -ROAD_L / 2 + SEG / 2; x < ROAD_L / 2; x += SEG) fn(x); };
        strip(x => bPl.box(SEG, 0.02, 0.25, x, -0.009, 2.315, 0xa8a49a));
        // our own five-foot way's tiles on either side of the shop's (buildWorldT lays the shop's)
        for (const s of [-1, 1]) bFloor.quad(68.9, 2.2, s * (4.1 + 34.45), 0.003, 1.1, 0xb0aaa0, { rx: -Math.PI / 2, ws: 0.4 });
        // the road's paint: a broken white line down the middle, double yellow along both kerbs
        for (let x = -88; x < 88; x += 6) bPl.box(3.0, 0.004, 0.12, x + 1.5, -0.02, 8.66, 0xf2f0e8);
        for (const z of [2.86, 3.0, 14.32, 14.46]) strip(x => bPl.box(SEG, 0.004, 0.09, x, -0.02, z, 0xe8c63a));
        // over the roofs: blocks of flats, by day
        for (const [x, z, w, h] of [[-48, 52, 36, 46], [-10, 62, 32, 54], [26, 50, 34, 40], [54, 60, 30, 50], [-30, -60, 40, 48], [30, -58, 36, 42]]) {
          bHdb.box(w, h, 12, x, h / 2, z, 0xffffff, { uv: [w / 24, h / 44.8] });
          bPl.box(6, 3.2, 5, x - w * 0.22, h + 1.6, z, 0x9a9690);
          bPl.add(new THREE.CylinderGeometry(1.3, 1.3, 2.2, 10), x + w * 0.25, h + 1.1, z, 0x9a9690);
        }
        bPl.build(dayMat(null));
        /* the five-foot ways' ceilings: painted plaster, and lit — from below by the street and the tiles, which no light
           here does (a downward face takes only the hemisphere's dark ground colour), so the bounce is an emissive warm
           grey (CP11: dark paint lit that way drew every walk along the shops with a black void for its top third) */
        bCeil.build(dayMat(null, { emissive: 0x4a4236, emissiveIntensity: 1 }));
        bWin.build(dayMat(winTex));
        bSign.build(dayMat(signTex, { roughness: 0.6 }));
        bFan.build(dayMat(fanTex));
        bBalu.build(dayMat(baluTex));
        bAC.build(dayMat(acTex));
        bBlade.build(dayMat(bladeTex, { roughness: 0.6 }));
        bRoof.build(dayMat(roofTex));
        bFloor.build(dayMat(ffwTex, { roughness: 0.6 }));
        bVerge.build(dayMat(vergeTex));
        bShut.build(dayMat(shutTex, { roughness: 0.55, metalness: 0.2 }));
        tLive.reflShut = bShutR.build(dayMat(shutTex, { roughness: 0.55, metalness: 0.2 }));   // (v22.3: down except while ending A's window shows)
        bIn.build(unlitMat(null));
        bHdb.build(dayMat(hdbTex));
        bRoad.build(dayMat(tex(makeDayAsphalt(THREE, cnv))));
        // the kerbs and the drain along ours
        const kerbM = M({ color: 0xb8b4aa, roughness: 0.85 });
        box(ROAD_L, 0.16, 0.16, 0, 0.08, 15.06, kerbM, SG, false);
        box(ROAD_L, 0.16, 0.2, 0, 0.08, 2.5, kerbM, SG, false);
        { const dm = M({ color: 0x1a1a1c, roughness: 0.96 }); const d = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_L, 0.3), dm);
          d.rotation.x = -Math.PI / 2; d.position.set(0, -0.02, 2.75); SG.add(d); }
        const was9 = SG.children.slice();      // (all of his street so far: what the modelled one, realStreet below, stands for)
        if (plantTrees) treeStands.push(plantTrees(SG, [-60, -47, -34.5, -22, -5.5, 4.5, 17.5, 27, 39, 55, 66]
          .map((x, i) => ({ x, y: 0.1, z: 15.55, h: 7.4 + (i % 3) * 0.9 })), { seed: 181, tint: 0xd8e0c8, lowKeep: 0.65 }));
        parseOnce('cars').then(gl => {
          if (!alive) return;
          gl.scene.updateMatrixWorld(true);
          const bodies = []; gl.scene.traverse(o => { if (o.isMesh) bodies.push(o); });
          [[-36.5, 14.6], [-27.5, 14.6], [3.5, 14.6], [23.5, 14.6], [33.0, 14.6], [-16.0, 3.4], [21.0, 3.4]].forEach(([x, kz], i) => {
            const src = bodies[i % bodies.length]; if (!src) return;
            const geo = src.geometry.clone(); geo.applyMatrix4(src.matrixWorld); geo.computeBoundingBox();
            let bb = geo.boundingBox;
            if (bb.max.z - bb.min.z > bb.max.x - bb.min.x) { geo.rotateY(Math.PI / 2); geo.computeBoundingBox(); bb = geo.boundingBox; }
            const s = 4.3 / (bb.max.x - bb.min.x);
            geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); geo.scale(s, s, s);
            geo.computeBoundingBox();
            const wd = geo.boundingBox.max.z - geo.boundingBox.min.z;
            const car = new THREE.Mesh(geo, src.material);
            car.position.set(x, -0.02, kz > 8 ? kz - wd / 2 : kz + wd / 2); car.rotation.y = i % 2 ? Math.PI : 0;
            car.castShadow = false; car.receiveShadow = false;
            SG.add(car); owned.push({ dispose: () => geo.dispose() }); realCar(car, i);
          });
        }).catch(e => { console.warn('e3c4: the parked cars did not load', e); ctx.loadFail && ctx.loadFail('cars', e); });
        realStreet(SG, was9);
        return SG;
      }
      /* HIS STREET AS SUCH A STREET REALLY IS (2 Jan 2027, Chad's R391 "I still dont see a big enough visual upgrade you promised", R392, R344): every house of it where his stood, as wide, as many floors, of his plaster's colour, under his shop's name; modelled from photographs of conserved ones (masters/up/e3c4/street/street.py). What stood for it is laid aside, never
         taken out, and comes back if the file never lands. The antique shop's own front, its board and its room, the lamps that come on one after another, the trees, the dark window of ending A and everybody in the street stay his. Its light was followed for the afternoon and for its lamps apart: his own hours turn them (streetHour) */
      function realStreet(SG, was) {
        const PR = ctx.props; if (!PR || !PR.place || !(PR.has && PR.has('ph_cht'))) return;
        PR.place(SG, 'ph_cht', { paints: { soff: [1.23, 1.50, 1.18], road: [1.60, 1.42, 1.31], five: [0.66, 0.60, 0.56] }, light: ['ph_chta', 'ph_chtb'], night: ['ph_chtan', 'ph_chtbn'], nightTop: 2.2, shade: 'ph_chts', env: 'ph_chtenv', film: 1.25, shine: 1, sun: [-3, 6, 8], power: 3.1, top: 3.0, lamp: 1, fog: false, who: 0.62, with: () => was.filter(o => o !== tLive.reflShut), then: (g, U) => {
          tLive.street9 = U; tLive.hour9 = ''; const old = tLive.reflShut; g.traverse(q => { if (q.isMesh && q.name === 'place:rslat') { tLive.reflShut = q; q.visible = old ? old.visible : true; } }); if (old && tLive.reflShut !== old) old.visible = false;
          if (PR.blocks) { const B = PR.blocks(SG, [[-48, 46, 36, 16], [-10, 56, 32, 19], [26, 44, 34, 14], [54, 54, 30, 17]].map(([x, z, w, rows], i) => ({ at: [x, 0, z], turn: Math.PI, w, rows, tone: [[1, 0.98, 0.93], [0.92, 0.97, 1.02], [1.03, 0.95, 0.88], [0.96, 1, 0.95]][i], shift: i * 3 + 1 })).concat([[-30, -54, 40, 17], [30, -52, 36, 15]].map(([x, z, w, rows], i) => ({ at: [x, 0, z], turn: 0, w, rows, shift: i * 5 + 2 }))), { seed: 4108 }); tLive.blocks9 = B; }
          streetHour(); } });
        if (PR.dress && (tLive.pots || []).length) PR.dress(SG, tLive.pots.map((q, i) => [['ph_potted_plant_02', 'ph_potted_plant_04', 'ph_potted_plant_01'][i % 3], q.x, q.z > 9 ? 0.15 : 0, q.z, i * 2.1, { h: [0.86, 0.62, 1.0][i % 3] }]));      // (in the pots' own places)
      }
      function realCar(car, i) { const PR = ctx.props; if (!PR || !PR.dress || !(PR.has && PR.has('ph_cht'))) return; const f = 'ph_car' + ['sedan', 'mpv', 'hatch', 'compact', 'suv', 'van', 'wagon'][i % 7], q = PR.dress(car, [[f, 0, 0, 0, 0, { soft: false }]]); if (q) q.then(Q => { const L = (Q || []).flat().filter(Boolean); if (!L.length) return; for (const m of L) { const u = PR.stood(m, { sun: [-3, 6, 8], gain: 0.8, env: 'ph_chtenv', up: [0.62, 0.66, 0.72], low: [0.24, 0.24, 0.25], vis: 1 }); if (u) (tLive.cars9 = tLive.cars9 || []).push([u, u.up.value.clone(), u.low.value.clone()]); } PR.aside([car]); tLive.hour9 = ''; streetHour(); }); }
      buildStreetT();
      // (v22.3, L4-3: the street's own pots inside the way's reach have their column too — one stood at x 3.55 with none)
      for (const p of tLive.pots || []) if (Math.abs(p.x) < 4.3 && p.z > 0 && p.z < TWAY.z1) solidOnly(0.44, 1.0, 0.44, p.x, 0.5, p.z);
      mergeByMaterial(AG);
      /* HIS ANTIQUE SHOP AS SUCH A SHOP REALLY IS (2 Jan 2027, Chad's R391, R392, R344, R346, R454): masters/up/e3c4/shop/tray.py, on these very numbers and in these colours: pressed cement tiles in his own pattern, lime plaster, a dado of framed teak, the floor above on its joists, the stair's turned balusters, folded doors with their louvres, a carved and gilt fretwork, the counter, the
         shelves, the altar cabinet, the clock's case. Its light was followed once for each of: the afternoon at the open front (the chapter's own hour turns it), the pendants, and the altar's bulb and candles. What stood for all this is laid aside, never taken out, and comes back if the file never lands; his porcelain, Chad's shelves and trays, the glass, the image, the clock's
         face, hands and pendulum, the lamps, the fans, the stools stay his own */
      { const P9 = ctx.props, K9 = 'ph_tray'; if (P9 && P9.place && P9.has && P9.has(K9)) { const TRAY9 = { day: 1, pend: [1.66, 2.24, 2.80], altar: 1.1 }, wood9 = new Set([mTiles, mPlaster, mTeak, mTeakDk, mCeilT, mFfw]), lac9 = new Set([mRedLac, mGilt]), v9 = new THREE.Vector3(), hemi9 = scene.children.find(o => o.isHemisphereLight), c9 = (k) => [k, k, k]; let D9 = null;      /* (his day is written down further on, in light.js: read when the shop lands, never here) */
        P9.place(G, K9, { paints: { lime9: [1.55, 1.82, 2.20], tk: [0.25, 0.20, 0.26], dk: [0.40, 0.28, 0.30], dkh: [0.5, 0.42, 0.42], tkh: [0.38, 0.33, 0.50], vel: [0.34, 0.14, 0.15], tflo: [1.05, 1.30, 1.40] }      /* (each paint held against his own of 26 December, in his films and four ways round while one walks: tools/place/paintfit.sh, 2 Jan 2027, 17:12) */, light: [K9 + 'a', K9 + 'b'], mix: [K9 + 'am', K9 + 'bm'], shade: K9 + 's', env: K9 + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.6, film: 1.25, who: 0.62, lamp: 1, fog: false, boxes: [[[TSHOP.x0, -0.01, TSHOP.z0], [TSHOP.x1, TSHOP.H, TSHOP.z1], [0, 1.5, -3.4]]],
          with: () => { const L = []; G.updateMatrixWorld(true); const go = (o, how) => { const h = o.userData.w9 || how; if (h === 'keep' || /^(place|dress|fill|props):/.test(o.name)) return; if (o.isMesh && !o.isInstancedMesh && !o.isSkinnedMesh && !walls.includes(o) && !solids.includes(o)) { const m = o.material; v9.setFromMatrixPosition(o.matrixWorld); G.worldToLocal(v9);
                const round = o.geometry.type === 'CylinderGeometry', inside = v9.x > -3.2 && v9.x < 3.2 && v9.z > -9.2 && v9.z < 2.25, stock = v9.z < -8.6 && v9.z > -9.4 && v9.x > -1.1 && v9.x < 0.8 && v9.y < 1.1, bed = m === mVelvet && !round && v9.y > 0.5;
                if (h === 'all' || (inside && !round && wood9.has(m)) || (h === 'altar' && lac9.has(m)) || (inside && m.map === tFret) || (inside && o.userData.own9) || stock || bed || o === tLive.sun || o === tLive.shade || tLive.lamps.some(q => q.pool === o) || (tLive.glows.includes(o) && !round)) L.push(o); }
              for (const q of o.children) go(q, h); }; for (const q of G.children) go(q, ''); return L; },
          then: (g, U) => { let was = ''; U.follow = () => { D9 = D9 || new THREE.Color(T_DAY.hemi[0]); const F = TRAY9, k = hemi9 ? hemi9.intensity / T_DAY.hemi[2] : 1, d = hemi9 ? [hemi9.color.r / Math.max(0.02, D9.r), hemi9.color.g / Math.max(0.02, D9.g), hemi9.color.b / Math.max(0.02, D9.b)].map(v => Math.min(1.6, v * k) * F.day) : c9(F.day), sig = d.map(v => v.toFixed(3)).join(); if (sig === was) return; was = sig; tLive.tray9 = U;
            const P = [d, F.pend, c9(F.altar)]; U.lamps({ pages: [P, P], back: [d.map(v => 0.55 * v + 0.28), d.map(v => 0.45 * v + 0.30)], lit: { day: c9(0), pend: c9(1.2), altar: c9(F.altar) } }); }; U.again = () => { was = ''; U.follow(); }; U.follow(); } }); } }
      tLive.built = true;
    }
    /* the tray shop, alive: its fans, its clock, its lamps, its smoke and its dust (wall time) */
    function tTick(wdt) {
      if (!tLive.frozen) tLive.t += wdt;                                              // when the clock stops, everything does
      const t = tLive.t;
      for (const f of tLive.fans) f.rotation.y -= wdt * 2.6 * tLive.fanK;
      if (tLive.pend) {                                                                // the pendulum: a second each way while the clock runs
        if (tLive.clockOn) tLive.swing += wdt * Math.PI * tLive.tickK;
        tLive.pend.rotation.z = Math.sin(tLive.swing) * 0.16 * (tLive.clockOn ? 1 : 0) + (tLive.clockOn ? 0 : tLive.stopA || 0);
      }
      tLive.lampPh += wdt;
      for (const L of tLive.lamps) {                                                   // the cords: the air from the fans, and a giant's step when it comes
        const a = 0.012 * Math.sin(t * 0.9 + L.ph) + tLive.lampSwing * Math.sin(t * 3.1 + L.ph * 2);
        L.pv.rotation.set(a, 0, 0.6 * a);
      }
      for (const sm of tLive.smoke) {
        const u = (t * 0.12 + sm.userData.ph) % 1;
        sm.position.y = TALTAR.h + 0.3 + u * 0.9; sm.material.opacity = 0.32 * Math.sin(Math.PI * u); sm.scale.set(1 + u * 1.6, 1 + u * 0.5, 1);
        sm.rotation.z = Math.sin(t * 0.7 + sm.userData.ph * 6) * 0.25;
        camera.getWorldQuaternion(sm.quaternion);
      }
      for (const fl of tLive.bulbs) { const k = 0.85 + 0.15 * Math.sin(t * 13 + fl.userData.base.x * 9) * Math.sin(t * 7.3); fl.scale.set(k, 0.9 + 0.2 * k, 1); fl.material.opacity = 0.9 * k; }
      if (tLive.motes) {
        const P = tLive.motes.geometry.attributes.position, B = tLive.motes.userData.base;
        for (let i = 0; i < P.count; i++) P.setXYZ(i, B[i * 3] + Math.sin(t * 0.21 + i) * 0.12, B[i * 3 + 1] + ((t * 0.03 + i * 0.13) % 1) * 0.3, B[i * 3 + 2] + Math.cos(t * 0.17 + i * 1.3) * 0.1);
        P.needsUpdate = true;
      }
    }
    /* static meshes merged by material, one geometry each (the tray shop's two hundred antiques on their shelves: one
       draw a material, not one a pot) — positions and normals baked through each mesh's matrix into the group's frame */
    function mergeByMaterial(group) {
      group.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(group.matrixWorld).invert(), m4 = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3();
      const by = new Map();
      group.traverse(o => { if (o.isMesh) { if (!by.has(o.material)) by.set(o.material, []); by.get(o.material).push(o); } });
      for (const [mat, list] of by) {
        if (list.length < 2) continue;
        const P = [], N = [], U = [], I = [];
        for (const o of list) {
          const g = o.geometry, pa = g.attributes.position, na = g.attributes.normal, ua = g.attributes.uv;
          if (!pa || !na) continue;
          m4.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(m4);
          const base = P.length / 3;
          for (let i = 0; i < pa.count; i++) {
            v.fromBufferAttribute(pa, i).applyMatrix4(m4); P.push(v.x, v.y, v.z);
            v.fromBufferAttribute(na, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z);
            U.push(ua ? ua.getX(i) : 0, ua ? ua.getY(i) : 0);
          }
          if (g.index) for (let i = 0; i < g.index.count; i++) I.push(base + g.index.getX(i));
          else for (let i = 0; i < pa.count; i++) I.push(base + i);
          o.parent.remove(o); g.dispose();
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
        geo.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
        geo.setIndex(P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1));
        geo.computeBoundingSphere();
        const m = new THREE.Mesh(geo, mat); m.castShadow = false; m.receiveShadow = true; group.add(m);
      }
    }
    buildWorldT();

