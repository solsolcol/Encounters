    /* ============================================== WORLD Y · THE YIN SHOP (CP4)
       An old mall's top floor one afternoon: a dead corridor of shutters along an atrium void, its escalator running
       up out of the floor below (CP10), and at the far end the one unit still open — a narrow shop lit red, an old song on a cassette. Lamps are
       emissive and painted (the v15.1 law: a light count never changes in play): a red bulb on the spirit altar,
       one tube that flickers, candles; every pool of light on a wall or the floor is an additive plane. What moves
       (the flames, the tube, the beads, the back curtain, the dust, the smoke) is driven from yTick each frame. */
    const yLive = { flames: [], tube: null, tubeGlow: [], beads: [], curtain: null, motes: null, smoke: [], redGlow: [], k: 1, flameK: 1, redK: 1, smokeK: 1 };

    /* ------------------------------------------------------------------ WORLD Y, built
       (a function declaration: hoisted, and CALLED BELOW the people's own declarations — it makes the keeper with
       mkPerson, which reads `people` and its scratch vectors at call time: the v21.1 dead-zone law) */
    function buildWorldY() {
      const G = worldY;
      const W = YSHOP.x1 - YSHOP.x0, D = YSHOP.z1 - YSHOP.z0, cz = (YSHOP.z0 + YSHOP.z1) / 2, H = YSHOP.H;
      /* ---- textures and materials (drawn; nothing downloaded but the two photographs) */
      const tFloor = tex(makeYinFloor(THREE, cnv));
      const tPlaster = tex(makeYinPlaster(THREE, cnv));
      const tWood = tex(makeYinWood(THREE, cnv));
      const tCeil = tex(makeYinCeil(THREE, cnv));
      const tRedCloth = tex(makeYinRedCloth(THREE, cnv));
      const tYant = tex(makeYinYant(THREE, cnv, 3));
      const tYant2 = tex(makeYinYant(THREE, cnv, 7));
      const tCurtain = tex(makeYinCurtain(THREE, cnv));
      const tLace = tex(makeYinLace(THREE, cnv));
      const tShutter = tex(makeYinShutter(THREE, cnv));
      const tTerr = tex(makeYinTerrazzo(THREE, cnv));
      const tCeilC = tex(makeYinCeilC(THREE, cnv));
      const tGlassWords = tex(makeYinGlassWords(THREE, cnv));
      const tCal = tex(makeYinCalendar(THREE, cnv));
      const tRadio = tex(makeYinRadio(THREE, cnv));
      const tFlame = tex(makeYinFlame(THREE, cnv));
      const tSmoke = tex(makeYinSmoke(THREE, cnv));
      const tGlow = tex(makeYinGlow(THREE, cnv));
      yLive.tSmoke = tSmoke; yLive.tGlow = tGlow;       // CP5: his breath's puffs and the static's glow
      const tSky = tex(makeYinSkylight(THREE, cnv));
      const tSigns = tex(makeYinSigns(THREE, cnv));
      const tToLet = tex(makeYinToLet(THREE, cnv));
      const tExit = tex(makeYinExit(THREE, cnv));
      const tLabel = tex(makeYinLabel(THREE, cnv));
      const repeatTex = (t, rx, ry) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; madeTex.push(c); return c; };
      const mFloor   = M({ map: tFloor, roughness: 0.62, metalness: 0.0 });
      const mPlaster = M({ map: tPlaster, color: 0xd9c6ae, roughness: 0.96 });
      const mWood    = M({ map: tWood, color: 0x8c5a3c, roughness: 0.48 });
      const mWoodDk  = M({ map: tWood, color: 0x4a2c1c, roughness: 0.42 });
      const mCeil    = M({ map: tCeil, color: 0xc8baa4, roughness: 0.95 });
      const mRed     = M({ map: tRedCloth, color: 0xffffff, roughness: 0.82 });
      const mCurtain = M({ map: tCurtain, roughness: 0.9, side: THREE.DoubleSide });
      const mLace    = M({ map: tLace, color: 0xf0e6d6, roughness: 0.9, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide });
      const mGlass   = M({ color: 0xbfd4cf, roughness: 0.06, metalness: 0.2, transparent: true, opacity: 0.12, depthWrite: false });
      const mGlassDirty = M({ color: 0xaab4ae, roughness: 0.22, metalness: 0.1, transparent: true, opacity: 0.15, depthWrite: false });   // CP5a: glass, not grime
      const mAlu     = M({ color: 0x8e9294, roughness: 0.4, metalness: 0.7 });
      const mBrass   = M({ color: 0xb08a3e, roughness: 0.36, metalness: 0.8 });
      const mGilt    = M({ color: 0xb8913a, roughness: 0.4, metalness: 0.7, emissive: 0x241604, emissiveIntensity: 0.4 });
      const mWhiteWax = M({ color: 0xf1ead8, roughness: 0.55 });
      const mVelvet  = M({ color: 0x4a0d14, roughness: 0.92 });
      const mSatin   = M({ color: 0xe6d8bc, roughness: 0.45 });
      const mPaper   = M({ color: 0xe9dcc0, roughness: 0.92 });
      const mYant    = M({ map: tYant, roughness: 0.9 });
      const mYant2   = M({ map: tYant2, roughness: 0.9 });
      const mBlack   = M({ color: 0x0b0908, roughness: 0.9 });
      const mShutter = M({ map: repeatTex(tShutter, 2, 1), color: 0xa9adb0, roughness: 0.55, metalness: 0.45 });
      const mTerr    = M({ map: repeatTex(tTerr, (YMALL.x1 - YMALL.x0) / 2.5, (YMALL.z1 - YMALL.z0) / 2.5), color: 0x9c988e, roughness: 0.38 });
      const mCeilC   = M({ map: repeatTex(tCeilC, (YMALL.x1 - YMALL.x0) / 2.4, (YMALL.z1 - YMALL.z0) / 2.4), color: 0x9c968c, roughness: 0.95 });
      const mPillar  = M({ color: 0xcfc8ba, roughness: 0.6 });
      const mSteel   = M({ color: 0x9aa0a4, roughness: 0.32, metalness: 0.85 });
      const mRubber  = M({ color: 0x141414, roughness: 0.6 });
      const mDarkUnit = M({ color: 0x0d0c0c, roughness: 0.95 });
      const mSlab    = M({ color: 0x8a8478, roughness: 0.9 });
      const addMat = (map, color, op) => { const m = new THREE.MeshBasicMaterial({ map, color, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }); mats.push(m); return m; };
      const glowPlane = (w, h, color, op, x, y, z, rx = 0, ry = 0) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), addMat(tGlow, color, op));
        m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.renderOrder = 3; m.userData.op = op; G.add(m); return m;
      };
      /* a plane whose texture repeats once per `per` metres (the wall planes; boxes would stretch it) */
      const tiled = (w, h, mat, per, x, y, z, ry = 0, rx = 0) => {
        const geo = new THREE.PlaneGeometry(w, h), uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / per, uv.getY(i) * h / per);
        const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0); m.receiveShadow = true; G.add(m); return m;
      };
      const matRep = (base, t) => { const m = base.clone(); m.map = t; mats.push(m); return m; };
      /* a box whose texture repeats once per `per` metres on every face (BoxGeometry's faces: +x −x +y −y +z −z) */
      const boxT = (w, h, d, x, y, z, mat, per) => {
        const geo = new THREE.BoxGeometry(w, h, d), uv = geo.attributes.uv;
        const span = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
        for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * span[f][0] / per, uv.getY(i) * span[f][1] / per); }
        const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.receiveShadow = true; G.add(m); return m;
      };
      const mPlasterR = matRep(mPlaster, repeatTex(tPlaster, 1, 1));
      const mWoodR = matRep(mWood, repeatTex(tWood, 1, 1));
      const mWoodDkR = matRep(mWoodDk, repeatTex(tWood, 1, 1));

      /* ---- the shell. The CP1 boxes stay as the BLOCKERS, drawn no more; what is seen is planes and trims. */
      { const f = floorAt(W, D, 0, cz, mFloor, G);
        const uv = f.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * W / 1.2, uv.getY(i) * D / 1.2); }
      { const c = ceilAt(W, D, 0, H, cz, mCeil, G);
        const uv = c.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * W / 2.4, uv.getY(i) * D / 2.4);
        c.material = matRep(mCeil, repeatTex(tCeil, 1, 1)); }
      // (CP5a: the missing ceiling panel over the back corner is gone — a shop that is open mends its ceiling)
      const blockerOnly = (w, h, d, x, y, z) => { const m = hidBox(w, h, d, x, y, z, G); walls.push(m); return m; };
      blockerOnly(W + 0.4, H, 0.2, 0, H / 2, YSHOP.z0 - 0.1);
      blockerOnly(0.2, H, D, YSHOP.x0 - 0.1, H / 2, cz);
      blockerOnly(0.2, H, D, YSHOP.x1 + 0.1, H / 2, cz);
      const lw = YDOOR.x0 - YSHOP.x0, rw = YSHOP.x1 - YDOOR.x1;
      blockerOnly(lw, H, 0.2, YSHOP.x0 + lw / 2, H / 2, 0.1);
      blockerOnly(rw, H, 0.2, YDOOR.x1 + rw / 2, H / 2, 0.1);
      // the walls as they are seen: a dark wainscot to 0.95 m, a rail, painted plaster above (CP5a: plain paint
      // with the ordinary marks of a shop in use — no damp, no cracks)
      const WAIN = 0.95;
      const wallRun = (len, cx, cz2, ry) => {
        tiled(len, H - WAIN, mPlasterR, 2.2, cx, WAIN + (H - WAIN) / 2, cz2, ry);
        tiled(len, WAIN, mWoodDkR, 1.1, cx, WAIN / 2, cz2, ry);
        const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.045, 0.03), mWood);
        rail.position.set(cx, WAIN, cz2); rail.rotation.y = ry; G.add(rail);
        const skirting = new THREE.Mesh(new THREE.BoxGeometry(len, 0.09, 0.02), mWoodDk);
        skirting.position.set(cx, 0.045, cz2); skirting.rotation.y = ry; G.add(skirting);
      };
      wallRun(W, 0, YSHOP.z0 + 0.001, 0);                          // the back wall, facing +z
      wallRun(D, YSHOP.x0 + 0.001, cz, Math.PI / 2);              // the left wall, facing +x
      wallRun(D, YSHOP.x1 - 0.001, cz, -Math.PI / 2);             // the right wall, facing −x
      // a cornice where the walls meet the ceiling
      for (const [len, x, z, ry] of [[W, 0, YSHOP.z0 + 0.03, 0], [D, YSHOP.x0 + 0.03, cz, Math.PI / 2], [D, YSHOP.x1 - 0.03, cz, Math.PI / 2]]) {
        const c = new THREE.Mesh(new THREE.BoxGeometry(len, 0.07, 0.06), mPlaster); c.position.set(x, H - 0.035, z); c.rotation.y = ry; c.userData.own9 = 1; G.add(c);
      }

      /* ---- the front: glass either side of the door on a tiled sill, a header, the door frame, the beads */
      const SILL = 0.78, GL = YDOOR.h;
      /* (v22.3, L2-5: each run ends 1 cm inside its door jamb — the sill, its cap and the end mullion ended in the jamb's
         inner face and fought it) */
      for (const [x0, x1] of [[YSHOP.x0, YDOOR.x0 - 0.01], [YDOOR.x1 + 0.01, YSHOP.x1]]) {
        const w = x1 - x0, cx = (x0 + x1) / 2;
        box(w, SILL, 0.2, cx, SILL / 2, 0.1, mWoodDk, G, false);
        box(w, 0.05, 0.26, cx, SILL + 0.025, 0.1, mWood, G, false);
        const g1 = new THREE.Mesh(new THREE.PlaneGeometry(w, GL - SILL), mGlassDirty); g1.position.set(cx, (SILL + GL) / 2, 0.1); g1.renderOrder = 2; G.add(g1);
        // aluminium mullions: either end and one in the middle
        for (const mx of [x0 + 0.02, cx, x1 - 0.02]) box(0.04, GL - SILL, 0.06, mx, (SILL + GL) / 2, 0.1, mAlu, G, false);
        box(w, 0.05, 0.08, cx, GL + 0.021, 0.1, mAlu, G, false);   // (v22.3, L2-4: its underside 4 mm under the header's)
        // old lace, half drawn, just inside the glass
        const lace = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.62, (GL - SILL) * 0.72), mLace);
        lace.position.set(x0 < 0 ? x0 + w * 0.31 : x1 - w * 0.31, SILL + (GL - SILL) * 0.62, -0.04); G.add(lace);
        const rod = cyl(0.008, 0.008, w, cx, SILL + (GL - SILL) * 0.99, -0.04, mBrass, 6, G); rod.rotation.z = Math.PI / 2;
      }
      boxT(W, H - GL, 0.2, 0, (H + GL) / 2, 0.1, mPlasterR, 2.2);           // the header over door and glass
      // the painted words on the right-hand glass, read from the corridor (and backwards from inside)
      { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.5), new THREE.MeshStandardMaterial({ map: tGlassWords, transparent: true, depthWrite: false, roughness: 0.5, side: THREE.DoubleSide }));
        mats.push(p.material); p.position.set((YDOOR.x1 + YSHOP.x1) / 2, 1.62, 0.134); G.add(p); }   // (v22.3, L2-7: 4 mm proud of the middle mullion, not 10.5 cm off the glass)
      // the door frame, and the door itself folded back against the inside of the left glass
      box(0.07, GL, 0.24, YDOOR.x0 - 0.035, GL / 2, 0.1, mWoodDk, G, false);
      box(0.07, GL, 0.24, YDOOR.x1 + 0.035, GL / 2, 0.1, mWoodDk, G, false);
      box(YDOOR.x1 - YDOOR.x0 + 0.14, 0.08, 0.24, 0, GL + 0.032, 0.1, mWoodDk, G, false);   // the lintel (v22.3, L2-4: 8 mm under the header)
      { const leaf = new THREE.Group(); leaf.position.set(YDOOR.x0 - 0.02, 0, -0.02); leaf.rotation.y = Math.PI * 0.94; G.add(leaf);
        box(0.92, 0.06, 0.05, 0.46, 0.03, 0, mWoodDk, leaf, false); box(0.92, 0.06, 0.05, 0.46, GL - 0.06, 0, mWoodDk, leaf, false);
        box(0.06, GL - 0.06, 0.05, 0.03, GL / 2, 0, mWoodDk, leaf, false); box(0.06, GL - 0.06, 0.05, 0.89, GL / 2, 0, mWoodDk, leaf, false);
        const lg = new THREE.Mesh(new THREE.PlaneGeometry(0.8, GL - 0.12), mGlass); lg.position.set(0.46, GL / 2, 0); leaf.add(lg); }
      // the door's brass bell, inside, above the opening
      { const arm = box(0.02, 0.02, 0.16, 0.3, GL + 0.02, -0.12, mBrass, G, false);
        yLive.bell = cyl(0.0, 0.035, 0.05, 0.3, GL - 0.04, -0.19, mBrass, 10, G); }
      // the bead curtain in the doorway: strings of red and dark wood beads, swaying from the wall clock
      { const n = 15, bead = new THREE.SphereGeometry(0.011, 6, 4);
        const per = 34, total = n * per;
        const red = new THREE.InstancedMesh(bead, M({ color: 0x8a1c14, roughness: 0.35, metalness: 0.1 }), Math.ceil(total / 2));
        const dark = new THREE.InstancedMesh(bead, M({ color: 0x3b2414, roughness: 0.45 }), Math.ceil(total / 2));
        red.frustumCulled = dark.frustumCulled = false;
        G.add(red); G.add(dark);
        yLive.beads = { red, dark, n, per, x0: YDOOR.x0 + 0.04, x1: YDOOR.x1 - 0.04, top: GL - 0.02, step: 0.055, z: 0.12, t: 0, push: 0 };
        const rail = box(YDOOR.x1 - YDOOR.x0, 0.03, 0.03, 0, GL - 0.005, 0.12, mWoodDk, G, false); }

      /* ---- the LEFT wall: three tall cabinets of spirit amulets (the oil bottles in the middle one) — drawn, and
         standing only until CHAD'S yin amulet shelf lands in their place (below, after their contents) */
      const CAB = { x0: YSHOP.x0, x1: YSHOP.x0 + 0.46, h: 2.12, base: 0.56 };
      const cabZ = [[-1.18, -2.38], [-2.48, -3.68], [-3.78, -4.98]];
      const SHELF = [0.62, 0.98, 1.34, 1.7, 2.04];
      const YSHELF = { d: 0.322, w: 1.228, h: 2.0, gap: 0.01 };     // Chad's shelf, measured (masters/v22.0/yinmodels)
      const glows = [];
      const cabStart = G.children.length;
      cabZ.forEach(([za, zb], ci) => {
        const w = za - zb, cz2 = (za + zb) / 2, xd = CAB.x1 - CAB.x0, xc = (CAB.x0 + CAB.x1) / 2;
        box(xd, CAB.base, w, xc, CAB.base / 2, cz2, mWood, G, false);                         // the cupboard under it
        // its collision is the SHELF's footprint, drawn cabinet or shelf: padded 0.14 it stands 0.47 off the wall, in
        // front of the drawn glass (0.46) and 0.14 short of the shelf's face, its full height (it hides her, girlSeen)
        solids.push(hidBox(YSHELF.d, YSHELF.h, YSHELF.w, CAB.x0 + YSHELF.gap + YSHELF.d / 2, YSHELF.h / 2, cz2, G));
        box(xd, 0.04, w, xc, CAB.h, cz2, mWoodDk, G, false);                                   // its top
        box(xd, 0.08, w + 0.04, xc, CAB.h + 0.06, cz2, mWood, G, false);                      // a cornice
        box(0.02, CAB.h - CAB.base, w, CAB.x0 + 0.01, (CAB.h + CAB.base) / 2, cz2, mRed, G, false);   // back: old red baize
        for (const zz of [za, zb]) box(xd, CAB.h, 0.04, xc, CAB.h / 2, zz, mWood, G, false);     // its sides
        for (const sy of SHELF.slice(1)) {
          const s = new THREE.Mesh(new THREE.BoxGeometry(xd - 0.03, 0.008, w - 0.06), mGlass); s.position.set(xc, sy, cz2); s.renderOrder = 2; G.add(s);
        }
        // the glass front in two doors, a brass lock between them
        const gf = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.06, CAB.h - CAB.base - 0.04), mGlass);
        gf.rotation.y = Math.PI / 2; gf.position.set(CAB.x1 + 0.002, (CAB.h + CAB.base) / 2, cz2); gf.renderOrder = 2; G.add(gf);
        box(0.03, CAB.h - CAB.base, 0.03, CAB.x1, (CAB.h + CAB.base) / 2, cz2, mWood, G, false);
        box(0.02, 0.05, 0.02, CAB.x1 + 0.02, 1.25, cz2, mBrass, G, false);
        // the cupboard doors' panels and knobs
        for (const dz of [-w / 4, w / 4]) {
          box(0.012, CAB.base - 0.12, w / 2 - 0.08, CAB.x1 + 0.006, CAB.base / 2, cz2 + dz, mWoodDk, G, false);
          cyl(0.012, 0.012, 0.02, CAB.x1 + 0.016, CAB.base * 0.6, cz2 + dz * 0.25, mBrass, 8, G).rotation.z = Math.PI / 2;
        }
        // a dim warm strip under each cabinet's top (its own light, painted)
        const strip = box(0.02, 0.012, w - 0.1, CAB.x1 - 0.06, CAB.h - 0.03, cz2, new THREE.MeshBasicMaterial({ color: 0xffb070 }), G, false);
        mats.push(strip.material);
        glows.push(glowPlane(w * 1.2, 1.3, 0xff7a40, 0.10, CAB.x0 + 0.03, 1.5, cz2, 0, Math.PI / 2));
      });
      /* the cabinets' contents, instanced: bottles of oil with something inside, lockets, takrut on red cord, folded
         cloth yants, wrapped bundles, white candles */
      { const r = (() => { let s = 7; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();
        const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), sc = new THREE.Vector3(), p = new THREE.Vector3();
        const put = (list, x, y, z, ry = 0, s = 1, rx = 0, rz = 0) => list.push([x, y, z, ry, s, rx, rz]);
        const bottles = [], caps = [], cores = [], labels = [], lockets = [], takrut = [], cords = [], yants = [], bundles = [], candles = [], stands = [];
        cabZ.forEach(([za, zb], ci) => {
          const zc = (za + zb) / 2, w = za - zb;
          SHELF.slice(0, 4).forEach((sy, si) => {
            const y = sy + 0.006;
            if (ci === 1) {                                          // the oil bottles, two rows a shelf
              for (let k = 0; k < 9; k++) for (const row of [0, 1]) {
                const z = zb + 0.08 + k * (w - 0.16) / 8 + (row ? 0.05 : 0), x = CAB.x0 + 0.14 + row * 0.13 + (r() - 0.5) * 0.02;
                const s = 0.8 + r() * 0.5;
                put(bottles, x, y, z, r() * 6, s); put(caps, x, y + 0.072 * s, z, 0, s);
                put(cores, x, y + 0.028 * s, z, r() * 6, s * (0.7 + r() * 0.5), r() * 0.6, r() * 0.6);
                if (r() < 0.6) put(labels, x + 0.017 * s, y + 0.035 * s, z, Math.PI / 2, s);
              }
            } else if (ci === 0) {
              if (si === 0 || si === 2) {                            // cloth yants, folded, stacked
                for (let k = 0; k < 4; k++) { const z = zb + 0.15 + k * (w - 0.3) / 3; for (let h = 0; h < 3; h++) put(yants, CAB.x0 + 0.24, y + 0.006 + h * 0.012, z, (r() - 0.5) * 0.3, 1); }
              } else {                                               // takrut on red cord, laid in rows
                for (let k = 0; k < 10; k++) { const z = zb + 0.1 + k * (w - 0.2) / 9; put(takrut, CAB.x0 + 0.22, y + 0.008, z, Math.PI / 2 + (r() - 0.5) * 0.4, 0.8 + r() * 0.5); put(cords, CAB.x0 + 0.22, y + 0.003, z, r() * 6, 1); }
              }
            } else {
              if (si % 2 === 0) {                                    // lockets on little stands
                for (let k = 0; k < 6; k++) { const z = zb + 0.12 + k * (w - 0.24) / 5, x = CAB.x0 + 0.26; put(stands, x, y, z, 0, 1); put(lockets, x + 0.006, y + 0.05, z, Math.PI / 2, 0.9 + r() * 0.3, -0.25); }
              } else {                                               // wrapped bundles in red and saffron cloth
                for (let k = 0; k < 5; k++) { const z = zb + 0.14 + k * (w - 0.28) / 4; put(bundles, CAB.x0 + 0.22, y + 0.035, z, r() * 0.8, 0.8 + r() * 0.5); }
              }
            }
          });
          // two white candles on the top shelf of each cabinet, unlit
          for (const dz of [-0.3, 0.3]) put(candles, CAB.x0 + 0.24, SHELF[4] + 0.006, zc + dz, 0, 1);
        });
        const mk = (geo, mat, list, cast = false) => {
          if (!list.length) return null;
          const im = new THREE.InstancedMesh(geo, mat, list.length);
          list.forEach(([x, y, z, ry, s, rx, rz], i) => { e.set(rx || 0, ry, rz || 0); q.setFromEuler(e); sc.setScalar(s); p.set(x, y, z); mtx.compose(p, q, sc); im.setMatrixAt(i, mtx); });
          im.instanceMatrix.needsUpdate = true; im.castShadow = cast && !LOW; im.computeBoundingSphere(); G.add(im); return im;
        };
        const bottleGeo = new THREE.CylinderGeometry(0.016, 0.019, 0.07, 10); bottleGeo.translate(0, 0.035, 0);
        mk(bottleGeo, M({ color: 0xc9a060, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.55, depthWrite: false }), bottles);
        const capGeo = new THREE.CylinderGeometry(0.008, 0.009, 0.016, 8); capGeo.translate(0, 0.008, 0);
        mk(capGeo, M({ color: 0x3a1410, roughness: 0.5 }), caps);
        const coreGeo = new THREE.IcosahedronGeometry(0.01, 0); coreGeo.scale(0.8, 1.4, 0.7);
        mk(coreGeo, M({ color: 0x2a140c, roughness: 0.9 }), cores);
        const labelGeo = new THREE.PlaneGeometry(0.022, 0.026);
        mk(labelGeo, M({ map: tLabel, roughness: 0.9 }), labels);
        const locketGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.006, 16); locketGeo.rotateX(Math.PI / 2);
        mk(locketGeo, mGilt, lockets);
        const standGeo = new THREE.BoxGeometry(0.03, 0.05, 0.04); standGeo.translate(0, 0.025, 0);
        mk(standGeo, mVelvet, stands);
        const takGeo = new THREE.CylinderGeometry(0.005, 0.005, 0.05, 8); takGeo.rotateZ(Math.PI / 2);
        mk(takGeo, M({ color: 0x8d7d5c, roughness: 0.35, metalness: 0.7 }), takrut);
        const cordGeo = new THREE.TorusGeometry(0.035, 0.0018, 4, 18); cordGeo.rotateX(Math.PI / 2);
        mk(cordGeo, M({ color: 0x9a1a14, roughness: 0.7 }), cords);
        const yantGeo = new THREE.BoxGeometry(0.12, 0.01, 0.16);
        mk(yantGeo, mYant, yants);
        const bundleGeo = new THREE.BoxGeometry(0.07, 0.06, 0.09);
        mk(bundleGeo, M({ color: 0x9a3a14, roughness: 0.85 }), bundles.filter((_, i) => i % 2 === 0));
        mk(bundleGeo, M({ color: 0xc8861c, roughness: 0.85 }), bundles.filter((_, i) => i % 2 === 1));
        const candleGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.14, 10); candleGeo.translate(0, 0.07, 0);
        mk(candleGeo, mWhiteWax, candles);
      }
      const cabParts = G.children.slice(cabStart);
      /* CHAD'S yin amulet shelf (v22.0 CP5: "this is the yin amulet shelf in the yin shop, replace your generated ones
         with this model"): a dark wooden cabinet of yin stock — lockets, prai oil, kuman thong, takrut cases, two skulls
         — three along the wall where the drawn cabinets stood, each a THREE.LOD: the near cut within 3.2 m (2.4 on a
         phone), the far cut beyond wearing the near one's own material (v21.8). The middle one is MIRRORED, so the wall
         is not one shelf stamped three times. The drawn cabinets stand until both cuts land (a failed download costs the
         nicer shelf, never the wall, v4.7) and go on the frame they do. */
      Promise.all([parseOnce('yinshelf'), parseOnce('yinshelflod')]).then(([near, far]) => {
        if (!alive) return;
        let nearMat = null;
        near.scene.traverse(m => { if (m.isMesh && !nearMat) nearMat = m.material; });
        if (!nearMat) return;
        for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap']) if (nearMat[k]) nearMat[k].anisotropy = 8;
        cabZ.forEach(([za, zb], ci) => {
          const lod = new THREE.LOD();
          const n = near.scene.clone(true), f = far.scene.clone(true);
          f.traverse(m => { if (m.isMesh) m.material = nearMat; });
          for (const o of [n, f]) o.traverse(m => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = true; } });
          lod.addLevel(n, 0); lod.addLevel(f, LOW ? 2.4 : 3.2);
          lod.position.set(CAB.x0 + YSHELF.gap + YSHELF.d / 2, 0, (za + zb) / 2);
          lod.rotation.y = Math.PI / 2;                       // its face (+z in the file) to the shop (+x)
          if (ci === 1) lod.scale.x = -1;
          G.add(lod);
        });
        for (const o of cabParts) o.visible = false;
        yLive.shelves = true;
      }).catch(err => { console.warn('yinshelf failed to load', err); ctx.loadFail && ctx.loadFail('yinshelf', err); });

      /* ---- the BACK: the spirit altar on red cloth, the covered mirror, the red bulb; the back room's curtain */
      { const A = YALT, top = A.h;
        solids.push(box(A.w, top, A.d, A.x, top / 2, A.z, mRed, G, false));
        // the cloth's front drape and its gold fringe
        const drape = new THREE.Mesh(new THREE.PlaneGeometry(A.w + 0.04, top - 0.04), mRed); drape.position.set(A.x, top / 2, A.z + A.d / 2 + 0.006); G.add(drape);
        box(A.w + 0.04, 0.03, 0.012, A.x, 0.02, A.z + A.d / 2 + 0.008, mGilt, G, false);
        // the upper tier against the wall
        const t2 = { w: 1.12, d: 0.3, y: top + 0.36 };
        box(t2.w, 0.36, t2.d, A.x, top + 0.18, YSHOP.z0 + t2.d / 2 + 0.01, mWood, G, false);
        box(t2.w + 0.06, 0.03, t2.d + 0.04, A.x, t2.y + 0.015, YSHOP.z0 + t2.d / 2 + 0.01, mRed, G, false);
        const ty = top + 0.005, uy = t2.y + 0.03;
        // red soda with straws: the drink one leaves for the young dead
        const sodaG = new THREE.CylinderGeometry(0.024, 0.026, 0.2, 12); sodaG.translate(0, 0.1, 0);
        const neckG = new THREE.CylinderGeometry(0.011, 0.02, 0.05, 10); neckG.translate(0, 0.225, 0);
        const strawG = new THREE.CylinderGeometry(0.003, 0.003, 0.2, 5); strawG.translate(0, 0.1, 0);
        const mSoda = M({ color: 0xb4121e, roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.86 });
        const mStraw = M({ color: 0xf2e6c8, roughness: 0.5 });
        [[-0.5, 0.12], [-0.36, 0.2], [0.42, 0.18], [0.55, 0.1], [-0.18, -0.02]].forEach(([dx, dz], i) => {
          const b = new THREE.Group(); b.position.set(A.x + dx, ty, A.z + dz); G.add(b);
          b.add(new THREE.Mesh(sodaG, mSoda)); b.add(new THREE.Mesh(neckG, mSoda));
          const st = new THREE.Mesh(strawG, mStraw); st.position.y = 0.17; st.rotation.z = 0.18 * (i % 2 ? 1 : -1); b.add(st);
        });
        // a bowl of rice, a cup of water, a small plate of sweets
        cyl(0.07, 0.045, 0.05, A.x + 0.05, ty + 0.025, A.z + 0.16, M({ color: 0xe8e2d6, roughness: 0.3 }), 16, G);
        const rice = new THREE.Mesh(new THREE.SphereGeometry(0.066, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), M({ color: 0xf4f0e4, roughness: 0.9 }));
        rice.position.set(A.x + 0.05, ty + 0.045, A.z + 0.16); rice.scale.y = 0.45; G.add(rice);
        cyl(0.03, 0.025, 0.06, A.x + 0.24, ty + 0.03, A.z + 0.22, mGlass, 12, G);
        cyl(0.08, 0.08, 0.012, A.x - 0.62, ty + 0.006, A.z + 0.2, M({ color: 0xd8c8a8, roughness: 0.4 }), 16, G);
        for (let k = 0; k < 5; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, 0.03), M({ color: [0xe86a8a, 0x7ac84a, 0xf2d24a][k % 3], roughness: 0.6 })); s.position.set(A.x - 0.62 + (k - 2) * 0.03, ty + 0.022, A.z + 0.2 + (k % 2) * 0.02); G.add(s); }
        // a young woman's things: a small hand mirror, a comb, a lipstick, a bottle of perfume (CP5c: the comb, the lipstick,
        // the perfume and one candle had been laid INSIDE the upper tier's box — it covers the top's back 0.31 m — and are on
        // the open cloth in front of it now)
        { const mir = new THREE.Group(); mir.position.set(A.x + 0.3, ty + 0.006, A.z - 0.02); mir.rotation.y = -0.4; G.add(mir);
          const fr = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.008, 18), M({ color: 0xd8a0a8, roughness: 0.4 })); fr.position.y = 0.004; mir.add(fr);
          const gl = new THREE.Mesh(new THREE.CircleGeometry(0.042, 18), M({ color: 0x8a96a0, roughness: 0.05, metalness: 0.9 })); gl.rotation.x = -Math.PI / 2; gl.position.y = 0.0085; mir.add(gl);
          const hd = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.008, 0.08), fr.material); hd.position.set(0, 0.004, 0.085); mir.add(hd); }
        box(0.11, 0.008, 0.035, A.x + 0.15, ty + 0.004, A.z + 0.03, M({ color: 0x2a1a12, roughness: 0.5 }), G, false);
        cyl(0.007, 0.007, 0.05, A.x + 0.02, ty + 0.025, A.z + 0.0, M({ color: 0xb01c2a, roughness: 0.3, metalness: 0.4 }), 8, G);
        cyl(0.018, 0.022, 0.06, A.x - 0.08, ty + 0.03, A.z + 0.01, M({ color: 0xe0b8c8, roughness: 0.1, transparent: true, opacity: 0.7 }), 10, G);
        // jasmine garlands: rings of white buds with a red tassel, over the tier and on the cloth
        { const budG = new THREE.SphereGeometry(0.009, 6, 4), mBud = M({ color: 0xf7f4ea, roughness: 0.7 });
          const rings = [[A.x - 0.28, uy, YSHOP.z0 + 0.16, 0.09], [A.x + 0.28, uy, YSHOP.z0 + 0.16, 0.09], [A.x + 0.62, ty, A.z - 0.05, 0.08]];
          const n = rings.length * 26;
          const im = new THREE.InstancedMesh(budG, mBud, n); let i = 0;
          const mtx = new THREE.Matrix4();
          for (const [x, y, z, R] of rings) for (let k = 0; k < 26; k++) { const a = k / 26 * Math.PI * 2; mtx.makeTranslation(x + Math.cos(a) * R, y + 0.01, z + Math.sin(a) * R * 0.55); im.setMatrixAt(i++, mtx); }
          im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); G.add(im);
          for (const [x, y, z, R] of rings) { const tas = cyl(0.008, 0.016, 0.07, x, y + 0.035, z + R * 0.55 + 0.01, M({ color: 0xc8241c, roughness: 0.8 }), 6, G); } }
        // candles on the altar, lit
        for (const [dx, dz, h] of [[-0.66, -0.12, 0.16], [0.68, -0.14, 0.13], [-0.27, -0.03, 0.1]]) {
          const c = cyl(0.015, 0.016, h, A.x + dx, ty + h / 2, A.z + dz, mWhiteWax, 10, G);
          yLive.flames.push({ x: A.x + dx, y: ty + h + 0.025, z: A.z + dz, s: 0.05 });
        }
        // the incense pot and its sticks (their tips glow; the smoke rises from them)
        cyl(0.07, 0.055, 0.08, A.x - 0.36, uy + 0.04, YSHOP.z0 + 0.15, mBrass, 14, G);
        for (let k = 0; k < 5; k++) {
          const st = cyl(0.0018, 0.0018, 0.24, A.x - 0.36 + (k - 2) * 0.012, uy + 0.18, YSHOP.z0 + 0.15 + (k % 2) * 0.01, M({ color: 0x8a2a1c, roughness: 0.7 }), 4, G);
          st.rotation.z = (k - 2) * 0.04;
          const tip = new THREE.Mesh(new THREE.SphereGeometry(0.003, 4, 3), new THREE.MeshBasicMaterial({ color: 0xff5a20 })); mats.push(tip.material);
          tip.position.set(A.x - 0.36 + (k - 2) * 0.012 - Math.sin((k - 2) * 0.04) * 0.12, uy + 0.3, YSHOP.z0 + 0.15 + (k % 2) * 0.01); G.add(tip);
        }
        yLive.smokeAt = new THREE.Vector3(A.x - 0.36, uy + 0.31, YSHOP.z0 + 0.16);
        // the covered mirror on the wall above the tier (a mirror is covered for the dead), and a cloth yant beside it
        { const fr = box(0.42, 0.56, 0.03, A.x + 0.18, 1.86, YSHOP.z0 + 0.02, mWood, G, false);
          const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.5), mRed); cloth.position.set(A.x + 0.18, 1.88, YSHOP.z0 + 0.04); G.add(cloth);
          const cl2 = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.12), mRed); cl2.position.set(A.x + 0.18, 1.6, YSHOP.z0 + 0.05); cl2.rotation.x = -0.35; G.add(cl2); }
        { const y = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.56), mYant2); y.position.set(A.x - 0.42, 1.88, YSHOP.z0 + 0.012); G.add(y); }
        // the red bulb in its little cage on a bracket: the shop's own colour
        box(0.03, 0.03, 0.14, A.x - 0.12, 2.16, YSHOP.z0 + 0.07, mBrass, G, false);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), new THREE.MeshBasicMaterial({ color: 0xff2a1a })); mats.push(bulb.material);
        bulb.position.set(A.x - 0.12, 2.08, YSHOP.z0 + 0.14); G.add(bulb); yLive.bulb = bulb;
        yLive.redGlow.push(glowPlane(2.6, 2.0, 0xff2a14, 0.55, A.x, 1.75, YSHOP.z0 + 0.02));          // on the back wall
        yLive.redGlow.push(glowPlane(3.6, 3.0, 0xff2414, 0.26, A.x, 0.012, A.z + 1.3, -Math.PI / 2));   // on the floor before it
        yLive.redGlow.push(glowPlane(0.7, 0.7, 0xff5030, 0.9, A.x - 0.12, 2.08, YSHOP.z0 + 0.18));      // the bulb's own halo
        // a woven mat before the altar
        const mat = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.7), M({ color: 0x8a6a3a, roughness: 0.95 })); mat.rotation.x = -Math.PI / 2; mat.position.set(A.x, 0.004, A.z + 0.85); G.add(mat);
      }
      // the back room: a dark doorway in the back-left corner, an old floral curtain that moves on a draught
      { const dx0 = YSHOP.x0 + 0.25, dx1 = dx0 + 0.86, dh = 2.05;
        box(0.06, dh, 0.1, dx0 - 0.03, dh / 2, YSHOP.z0 + 0.02, mWoodDk, G, false);
        box(0.06, dh, 0.1, dx1 + 0.03, dh / 2, YSHOP.z0 + 0.02, mWoodDk, G, false);
        box(dx1 - dx0 + 0.12, 0.08, 0.1, (dx0 + dx1) / 2, dh + 0.04, YSHOP.z0 + 0.02, mWoodDk, G, false);
        const dark = new THREE.Mesh(new THREE.PlaneGeometry(dx1 - dx0, dh), mBlack); dark.position.set((dx0 + dx1) / 2, dh / 2, YSHOP.z0 + 0.004); G.add(dark);
        const cg = new THREE.PlaneGeometry(dx1 - dx0 + 0.04, dh - 0.06, 10, 16);
        const cur = new THREE.Mesh(cg, mCurtain); cur.position.set((dx0 + dx1) / 2, (dh - 0.06) / 2 + 0.03, YSHOP.z0 + 0.07); G.add(cur);
        yLive.curtain = { mesh: cur, base: Float32Array.from(cg.attributes.position.array), w: dx1 - dx0 + 0.04, h: dh - 0.06, gust: 0 };
        const rod = cyl(0.01, 0.01, dx1 - dx0 + 0.2, (dx0 + dx1) / 2, dh - 0.02, YSHOP.z0 + 0.07, mBrass, 6, G); rod.rotation.z = Math.PI / 2;
      }

      /* ---- the RIGHT wall, back half: what a Yin shop hangs (Chad: "Usually it is female ghosts, sometimes the portraits
         look like demons" — and the demon is PHRA NGAN, "you should generate something that looks like a phra ngan"),
         and between them hers, a photograph, with fresh white flowers under it */
      const PX = YSHOP.x1 - 0.012;
      const frameOn = (w, h, z, y, mFrame, depth = 0.03) => {
        const g = new THREE.Group(); g.position.set(PX - depth / 2, y, z); g.rotation.y = -Math.PI / 2; G.add(g);
        const fw = Math.min(w, h) * 0.12;
        box(w + fw * 2, fw, depth, 0, h / 2 + fw / 2, 0, mFrame, g, false);
        box(w + fw * 2, fw, depth, 0, -h / 2 - fw / 2, 0, mFrame, g, false);
        box(fw, h, depth, -w / 2 - fw / 2, 0, 0, mFrame, g, false);
        box(fw, h, depth, w / 2 + fw / 2, 0, 0, mFrame, g, false);
        box(w, h, 0.004, 0, 0, -depth / 2 + 0.002, mBlack, g, false);
        return g;
      };
      const ptgMat = new THREE.MeshStandardMaterial({ color: 0xd8ccb4, roughness: 0.72, visible: false }); mats.push(ptgMat);
      const girlMat = new THREE.MeshStandardMaterial({ color: 0xe0d4bc, roughness: 0.6, visible: false }); mats.push(girlMat);
      yLive.girlMat = girlMat;
      /* the paintings: one sheet (masters/v22.0/cp5/paintings.sh), 1088 x 1536 — Phra Ngan seated with his whiskey,
         cigarettes and photographs of women at his feet, Phra Ngan close, Mae Nak in her doorway, Nang Tani at her banana
         tree. Each rect is in the sheet's pixels, top-down (the texture is not flipped, as the photographs' was not). */
      const ptgCell = (geo, x0, y0, x1, y1) => {
        const uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, (x0 + uv.getX(i) * (x1 - x0)) / 1088, (y1 - uv.getY(i) * (y1 - y0)) / 1536);
      };
      const PAINTINGS = [
        // [z, y, w, h, [x0, y0, x1, y1] in the sheet, frame (0 dark wood, 1 gilt), a hand's tilt]
        [-4.78, 1.70, 0.46, 0.69, [0, 0, 512, 768], 1, 0.008],        // Phra Ngan, seated, his offerings at his feet
        [-5.40, 1.74, 0.40, 0.60, [0, 768, 512, 1536], 0, -0.006],     // Mae Nak in her doorway
        [-6.50, 1.74, 0.40, 0.60, [512, 768, 1024, 1536], 0, 0.005],   // Nang Tani at her banana tree
        [-7.22, 1.70, 0.42, 0.56, [512, 0, 1088, 768], 1, -0.009]      // Phra Ngan, close, his eyes
      ];
      const mFrames = [M({ map: tWood, color: 0x3a2214, roughness: 0.5 }), mGilt];
      yLive.paintings = [];
      for (const [z, y, w, h, r, fi, tilt] of PAINTINGS) {
        const g = frameOn(w, h, z, y, mFrames[fi], 0.035);
        const geo = new THREE.PlaneGeometry(w, h); ptgCell(geo, r[0], r[1], r[2], r[3]);
        const ph = new THREE.Mesh(geo, ptgMat); ph.position.z = 0.004; g.add(ph);
        g.rotation.z = tilt;                                  // hung by hand: none quite level
        yLive.paintings.push(g);
      }
      // hers, larger, in a gilt frame, and under it a small ledge with fresh white flowers, a cup, a burnt-down candle
      // (CP5: her photograph is the portrait under the glass of Chad's yin amulet, in an old oval mat —
      // masters/v22.0/yinmodels/matphoto.py — so the wall and the locket in his hand are the same woman)
      { const g = frameOn(0.28, 0.37, YGIRL.z, YGIRL.y, mGilt, 0.035);
        const ph = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.37), girlMat);
        const uv = ph.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
        ph.position.z = 0.006; g.add(ph);
        const ly = YGIRL.y - 0.31;
        box(0.12, 0.025, 0.46, YSHOP.x1 - 0.06, ly, YGIRL.z, mWood, G, false);
        box(0.02, 0.07, 0.02, YSHOP.x1 - 0.02, ly - 0.045, YGIRL.z - 0.18, mWood, G, false);
        box(0.02, 0.07, 0.02, YSHOP.x1 - 0.02, ly - 0.045, YGIRL.z + 0.18, mWood, G, false);
        // the vase and its white flowers
        cyl(0.03, 0.024, 0.13, YSHOP.x1 - 0.07, ly + 0.078, YGIRL.z - 0.1, M({ color: 0x5f7a86, roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.6 }), 12, G);
        const stemM = M({ color: 0x3e6a2a, roughness: 0.8 }), petal = M({ color: 0xfbf8f0, roughness: 0.65 }), core = M({ color: 0xe8d070, roughness: 0.6 });
        for (let k = 0; k < 7; k++) {
          const a = k / 7 * Math.PI * 2, rr = 0.035 + (k % 2) * 0.025;
          const fx = YSHOP.x1 - 0.07 + Math.cos(a) * rr * 0.6, fz = YGIRL.z - 0.1 + Math.sin(a) * rr, fy = ly + 0.2 + (k % 3) * 0.03;
          const st = cyl(0.002, 0.002, 0.12, fx, fy - 0.06, fz, stemM, 4, G); st.rotation.z = Math.cos(a) * 0.2; st.rotation.x = Math.sin(a) * 0.2;
          const head = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 6), petal); head.scale.y = 0.55; head.position.set(fx, fy, fz); G.add(head);
          const cc = new THREE.Mesh(new THREE.SphereGeometry(0.007, 6, 4), core); cc.position.set(fx - 0.004, fy + 0.008, fz); G.add(cc);
        }
        cyl(0.022, 0.018, 0.05, YSHOP.x1 - 0.07, ly + 0.038, YGIRL.z + 0.06, mGlass, 10, G);
        const cnd = cyl(0.012, 0.012, 0.035, YSHOP.x1 - 0.07, ly + 0.03, YGIRL.z + 0.15, mWhiteWax, 10, G);
        yLive.flames.push({ x: YSHOP.x1 - 0.07, y: ly + 0.062, z: YGIRL.z + 0.15, s: 0.035 });
        yLive.girlFlower = glowPlane(0.8, 0.8, 0xffc890, 0.10, YSHOP.x1 - 0.015, ly + 0.25, YGIRL.z, 0, -Math.PI / 2);
      }
      // the paintings arrive when their bytes do (a failed download costs the pictures, never the room: until then
      // each frame holds its dark backing)
      // (CP5a: the paintings are dark by nature — night, smoke, a god in shadow — so their own colours are lent a little
      // light, v21.11's recipe for the Ming painting, or under ordinary shop light they read as four dark boards)
      loadImageTexture('yinptg', 'image/jpeg').then(t => { if (!alive || !t) return; madeTex.push(t); ptgMat.map = t; ptgMat.color.set(0xffffff);
        ptgMat.emissive.set(0xffffff); ptgMat.emissiveMap = t; ptgMat.emissiveIntensity = 0.22; ptgMat.visible = true; ptgMat.needsUpdate = true; }).catch(() => {});
      loadImageTexture('yingirl', 'image/jpeg').then(t => {
        if (!alive || !t) return; madeTex.push(t); yLive.girlTex = t;
        girlMat.map = t; girlMat.color.set(0xffffff); girlMat.visible = true; girlMat.needsUpdate = true;
        if (yLive.locketFace) { yLive.locketFace.material.map = t; yLive.locketFace.material.visible = true; yLive.locketFace.material.needsUpdate = true; }
      }).catch(() => {});

      /* ---- the keeper's corner: the counter, the shelves behind it, the stock in front of it */
      { const C = YCNT, cw = C.x1 - C.x0, cd = C.zf - C.zb, ccx = (C.x0 + C.x1) / 2, ccz = (C.zf + C.zb) / 2;
        solids.push(box(cw, 0.74, cd, ccx, 0.37, ccz, mWood, G, false));
        box(cw + 0.04, 0.03, cd + 0.04, ccx, 0.755, ccz, mWoodDk, G, false);
        // a glass showcase on top: velvet inside, a few old pieces and cards
        const gs = new THREE.Mesh(new THREE.BoxGeometry(cw - 0.04, 0.17, cd - 0.06), mGlass); gs.position.set(ccx, 0.86, ccz); gs.renderOrder = 2; G.add(gs);
        box(cw - 0.06, 0.006, cd - 0.08, ccx, 0.776, ccz, mVelvet, G, false);
        box(cw + 0.04, 0.025, cd + 0.04, ccx, C.top - 0.0125, ccz, mWoodDk, G, false);
        for (let k = 0; k < 7; k++) { const p = cyl(0.016, 0.016, 0.005, ccx + ((k * 0.37) % 0.3 - 0.15), 0.782, C.zf - 0.25 - k * 0.27, mGilt, 12, G); }
        // its front panels
        for (let k = 0; k < 3; k++) box(0.012, 0.56, cd / 3 - 0.06, C.x0 - 0.006, 0.36, C.zf - cd / 6 - k * cd / 3, mWoodDk, G, false);
        // on top: the velvet box (shut until she opens it), a brass bell, a paper fan, a ledger
        const vb = new THREE.Group(); vb.position.set(YBOX.x, C.top, YBOX.z); G.add(vb);
        box(0.16, 0.05, 0.12, 0, 0.025, 0, mVelvet, vb, false);
        const lid = new THREE.Group(); lid.position.set(0.08, 0.05, 0); vb.add(lid);          // hinged at its +x edge (her side)
        box(0.16, 0.035, 0.12, -0.08, 0.0175, 0, mVelvet, lid, false);
        box(0.13, 0.004, 0.095, 0, 0.051, 0, mSatin, vb, false);
        yLive.box = { group: vb, lid, open: 0 };
        // the locket inside: a round gold locket on a fine chain, her photograph under its glass
        const lk = new THREE.Group(); lk.position.set(0, 0.058, 0); vb.add(lk);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.021, 0.0035, 6, 24), mGilt); rim.rotation.x = -Math.PI / 2; lk.add(rim);
        const back = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.004, 24), mGilt); lk.add(back);
        const faceMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, visible: false }); mats.push(faceMat);
        const fgeo = new THREE.CircleGeometry(0.018, 24), fuv = fgeo.attributes.uv;
        for (let i = 0; i < fuv.count; i++) fuv.setXY(i, 0.28 + fuv.getX(i) * 0.44, 1 - (0.08 + (1 - fuv.getY(i)) * 0.4));
        const face = new THREE.Mesh(fgeo, faceMat); face.rotation.x = -Math.PI / 2; face.position.y = 0.0025; lk.add(face);
        yLive.locketFace = face;
        const lens = new THREE.Mesh(new THREE.CircleGeometry(0.018, 24), mGlass); lens.rotation.x = -Math.PI / 2; lens.position.y = 0.0035; lk.add(lens);
        const bail = new THREE.Mesh(new THREE.TorusGeometry(0.004, 0.0012, 4, 10), mGilt); bail.position.set(0, 0, -0.025); bail.rotation.y = Math.PI / 2; lk.add(bail);
        const chainG = new THREE.TorusGeometry(0.003, 0.0008, 3, 6), mChain = yinChainMat;
        for (let k = 0; k < 14; k++) { const ln = new THREE.Mesh(chainG, mChain); const a = k / 14 * Math.PI * 1.6 + 2.0; ln.position.set(Math.cos(a) * 0.045, 0, -0.03 + Math.sin(a) * 0.03); ln.rotation.y = a; lk.add(ln); }
        yLive.locket = lk;
        /* CHAD'S yin amulet (v22.0 CP5: "this is the yin amulet that the player holds") on her satin: 7 cm with its
           bail, lying face up, its bail to her side so the portrait reads the right way up from his side of the
           counter; every triangle within 1.6 m (an amulet ships at full detail, v14.14), the far cut beyond. The drawn
           locket stands until it lands; its chain stays, coiled round it. */
        { const drawn = [rim, back, face, lens, bail];
          yinAmulet().then(A => {
            if (!alive) return;
            const lod = new THREE.LOD(), turn = new THREE.Group(); turn.rotation.y = -Math.PI / 2;
            const lay = new THREE.Group(); lay.rotation.x = -Math.PI / 2; lay.scale.setScalar(0.07); lay.position.y = 0.0031;
            lod.addLevel(A.near.clone(true), 0); lod.addLevel(A.far.clone(true), 1.6);
            lay.add(lod); turn.add(lay); lk.add(turn);
            for (const o of drawn) o.visible = false;
          }).catch(() => {});
        }
        // the brass bell, the fan, the ledger
        cyl(0.03, 0.035, 0.035, C.x0 + 0.2, C.top + 0.0175, C.zf - 0.2, mBrass, 14, G);
        { const fan = new THREE.Mesh(new THREE.CircleGeometry(0.14, 16, 0, Math.PI), M({ map: tYant, color: 0xe8d8b8, roughness: 0.9, side: THREE.DoubleSide }));
          fan.rotation.x = -Math.PI / 2; fan.position.set(C.x1 - 0.2, C.top + 0.004, C.zb + 0.35); fan.rotation.z = 0.6; G.add(fan); }
        box(0.2, 0.025, 0.28, C.x1 - 0.18, C.top + 0.0125, C.zb + 0.75, M({ color: 0x5a1c14, roughness: 0.8 }), G, false);
        // the wall behind her: a shelf, the cassette radio playing its song, a thermos, a calendar
        const sy = 1.48;
        box(0.24, 0.025, 2.1, YSHOP.x1 - 0.12, sy, -2.6, mWood, G, false);
        for (const zz of [-1.7, -3.5]) box(0.03, 0.12, 0.03, YSHOP.x1 - 0.02, sy - 0.07, zz, mWood, G, false);
        const radio = new THREE.Group(); radio.position.set(YSHOP.x1 - 0.12, sy + 0.0125, -2.2); radio.rotation.y = -Math.PI / 2; G.add(radio);
        { const body = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.17, 0.1), [mAlu, mAlu, mAlu, mAlu, M({ map: tRadio, roughness: 0.5, metalness: 0.4 }), mAlu]);
          body.position.y = 0.085; radio.add(body);
          const handle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.008, 6, 18, Math.PI), mBlack); handle.position.y = 0.17; radio.add(handle);
          const ant = cyl(0.002, 0.002, 0.34, 0.15, 0.32, 0, mAlu, 4, radio); ant.rotation.z = -0.5; }
        yLive.radioAt = new THREE.Vector3(YSHOP.x1 - 0.12, sy + 0.1, -2.2);
        cyl(0.04, 0.04, 0.26, YSHOP.x1 - 0.12, sy + 0.14, -3.1, M({ color: 0xb02020, roughness: 0.4, metalness: 0.3 }), 14, G);
        cyl(0.05, 0.05, 0.1, YSHOP.x1 - 0.12, sy + 0.06, -2.85, mBrass, 14, G);
        { const cal = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.45), M({ map: tCal, roughness: 0.9 })); cal.position.set(YSHOP.x1 - 0.006, 2.0, -2.9); cal.rotation.y = -Math.PI / 2; G.add(cal); }
        // the stock in front of her corner: an open shelf unit facing the shop — cartons, stacks of yellow paper
        // offerings, joss in bundles, red candles in packets (a hidden blocker keeps its footprint solid)
        { const hb = hidBox(0.8, 1.86, 1.05, 2.0, 0.93, -0.83, G); solids.push(hb);
          const SX0 = 1.62, SX1 = 2.38, SZ0 = -1.35, SZ1 = -0.31, SH = 1.86, sxc = (SX0 + SX1) / 2;
          box(SX1 - SX0, SH, 0.03, sxc, SH / 2, SZ0 + 0.015, mWoodDk, G, false);              // its two sides
          box(SX1 - SX0, SH, 0.03, sxc, SH / 2, SZ1 - 0.015, mWoodDk, G, false);
          box(0.02, SH, SZ1 - SZ0, SX1 - 0.01, SH / 2, (SZ0 + SZ1) / 2, mWoodDk, G, false);   // its back, on the wall
          box(SX1 - SX0 + 0.02, 0.04, SZ1 - SZ0 + 0.02, sxc, SH + 0.02, (SZ0 + SZ1) / 2, mWood, G, false);
          const cartons = M({ color: 0x8a6c48, roughness: 0.92 }), yellow = M({ color: 0xd2ac34, roughness: 0.85 }),
                pink = M({ color: 0xc8607a, roughness: 0.8 }), redP = M({ color: 0xa8201a, roughness: 0.6 }), joss = M({ color: 0x8a3a1c, roughness: 0.8 });
          const rs = yRng(211);
          for (let k = 0; k < 5; k++) {
            const sy = 0.06 + k * 0.42;
            box(SX1 - SX0 - 0.03, 0.02, SZ1 - SZ0 - 0.06, sxc, sy, (SZ0 + SZ1) / 2, mWood, G, false);
            if (k === 4) break;
            let z = SZ0 + 0.06;
            while (z < SZ1 - 0.12) {
              const kind = (rs() * 5) | 0, w = 0.12 + rs() * 0.16;
              if (z + w > SZ1 - 0.05) break;
              const zc = z + w / 2, xd = SX0 + 0.06 + rs() * 0.06;
              if (kind === 0) box(0.34, 0.2 + rs() * 0.1, w, xd + 0.17, sy + 0.12, zc, cartons, G, false);
              else if (kind === 1) for (let q = 0; q < 5; q++) box(0.24, 0.02, w * 0.9, xd + 0.14, sy + 0.02 + q * 0.021, zc, q % 2 ? yellow : M({ color: 0xe0c050, roughness: 0.85 }), G, false);
              else if (kind === 2) for (let q = 0; q < 3; q++) { const c = cyl(0.025, 0.025, 0.3, xd + 0.06 + q * 0.05, sy + 0.16, zc, joss, 8, G); }
              else if (kind === 3) box(0.2, 0.1, w, xd + 0.12, sy + 0.06, zc, redP, G, false);
              else box(0.22, 0.16, w, xd + 0.13, sy + 0.09, zc, pink, G, false);
              z += w + 0.02;
            }
          }
        }
        // and behind her, at the end of the counter, a low cabinet with her table lamp on it, lit (closes her corner;
        // CP5a: a lamp in an open shop is on — the shade glows, a warm pool on the cabinet and the wall)
        solids.push(box(0.8, 0.86, 0.32, 2.0, 0.43, -4.02, mWood, G, false)); solids[solids.length - 1].userData.own9 = 1;
        cyl(0.06, 0.08, 0.04, 2.1, 0.88, -4.02, mBrass, 12, G);
        cyl(0.01, 0.01, 0.3, 2.1, 1.05, -4.02, mBrass, 6, G);
        cyl(0.08, 0.14, 0.14, 2.1, 1.22, -4.02, M({ color: 0x8a3422, roughness: 0.7, side: THREE.DoubleSide, emissive: 0xff8a4a, emissiveIntensity: 0.55 }), 14, G);
        glowPlane(0.9, 0.9, 0xffb070, 0.22, 2.1, 0.865, -4.02, -Math.PI / 2);
        glowPlane(1.1, 1.0, 0xffb070, 0.14, YSHOP.x1 - 0.004, 1.3, -4.02, 0, -Math.PI / 2);
      }

      /* ---- CP5c: SKULLS, and the shop's other occult things (Chad: "there are usually many skulls or occult items all
         over, that is the real eerie part"). The skull is a REAL scan (tools/prepskull.mjs: Khronos's ScatteringSkull,
         CC0, made bone from its own ambient occlusion), cloned where a yin shop keeps them — the middle of her altar's
         upper tier, the counter beside the velvet box between two black candles, small carved ones in the counter's
         showcase, the keeper's shelf, the top of the stock, the tops of the yin shelves, her lamp cabinet — each with
         its own finish (bone, smoked, black lacquer). Nothing stands in for one until it lands (v21.16). Lengths in
         metres, brow to back; `ry` turns the face (+z in the file) to the room. */
      const SKULLS = [
        [YALT.x, 1.17, YSHOP.z0 + 0.16, 0, 0.20, 'bone'],                          // her altar's upper tier, in the middle
        [YALT.x + 0.47, 1.17, YSHOP.z0 + 0.15, -0.3, 0.09, 'black'],               // a small black one at its end
        [1.22, YCNT.top, -2.05, -Math.PI / 2 + 0.12, 0.20, 'smoke'],               // the counter, by the velvet box
        [1.36, 0.779, -1.84, -Math.PI / 2 + 0.3, 0.045, 'bone'],                   // carved ones in the showcase
        [1.12, 0.779, -2.40, -Math.PI / 2 - 0.2, 0.04, 'black'],
        [1.35, 0.779, -3.18, -Math.PI / 2, 0.05, 'smoke'],
        [YSHOP.x1 - 0.12, 1.4925, -1.85, -Math.PI / 2 - 0.15, 0.18, 'bone'],       // her shelf, behind her
        [2.0, 1.90, -0.62, -Math.PI / 2 + 0.25, 0.20, 'smoke'],                    // on top of the stock
        [CAB.x0 + 0.17, YSHELF.h, -1.62, Math.PI / 2 - 0.2, 0.18, 'bone'],         // on the yin shelves
        [CAB.x0 + 0.17, YSHELF.h, -4.52, Math.PI / 2 + 0.25, 0.20, 'black'],
        [1.78, 0.86, -3.88, -Math.PI / 2 - 0.4, 0.12, 'smoke']                     // her lamp cabinet
      ];
      parseOnce('yinskull').then(k => {
        if (!alive) return;
        let base = null; k.scene.traverse(m => { if (m.isMesh && !base) base = m.material; });
        if (!base) return;
        const tint = (c, o = {}) => { const m = base.clone(); m.color.set(c); Object.assign(m, o); mats.push(m); return m; };
        const fin = { bone: base, smoke: tint(0x8f8070, { roughness: 0.7 }), black: tint(0x2c2622, { roughness: 0.3, metalness: 0.1 }) };
        for (const [x, y, z, ry, len, f] of SKULLS) {
          const s = k.scene.clone(true); s.scale.setScalar(len / 0.2); s.position.set(x, y, z); s.rotation.y = ry;
          s.traverse(m => { if (m.isMesh) { m.material = fin[f]; m.castShadow = false; m.receiveShadow = true; } });
          G.add(s);
        }
      }).catch(err => { console.warn('yinskull failed to load', err); ctx.loadFail && ctx.loadFail('yinskull', err); });
      // two black candles beside the counter's skull (one lit), and a black one burning on her altar's tier
      { const mBlackWax = M({ color: 0x17120f, roughness: 0.55 });
        for (const [x, z, h, lit] of [[1.40, -1.86, 0.15, true], [1.43, -2.24, 0.10, false]]) {
          cyl(0.016, 0.017, h, x, YCNT.top + h / 2, z, mBlackWax, 10, G);
          if (lit) yLive.flames.push({ x, y: YCNT.top + h + 0.025, z, s: 0.05 });
        }
        cyl(0.014, 0.015, 0.12, YALT.x - 0.18, 1.17 + 0.06, YSHOP.z0 + 0.12, mBlackWax, 10, G);
        yLive.flames.push({ x: YALT.x - 0.18, y: 1.17 + 0.145, z: YSHOP.z0 + 0.12, s: 0.045 }); }
      // a small coffin (a lok song) bound in red cord on the stock's top, and a meed mor — a ritual knife, its handle
      // wound in red — laid on her shelf
      { const cof = new THREE.Group(); cof.position.set(2.02, 1.90, -1.05); cof.rotation.y = 0.2; G.add(cof);
        const mCof = M({ color: 0x3a2116, roughness: 0.6 }), mCord = M({ color: 0x9c1a14, roughness: 0.7 });
        const lidG = new THREE.CylinderGeometry(0.035, 0.035, 0.16, 6, 1); lidG.rotateZ(Math.PI / 2); lidG.scale(1, 0.7, 1);
        const body = new THREE.Mesh(lidG, mCof); body.position.y = 0.025; cof.add(body);
        for (const dx of [-0.045, 0.045]) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.002, 4, 14), mCord); t.rotation.y = Math.PI / 2; t.position.set(dx, 0.025, 0); cof.add(t); }
        const kn = new THREE.Group(); kn.position.set(YSHOP.x1 - 0.13, 1.4925, -3.42); kn.rotation.y = 0.5; G.add(kn);
        box(0.13, 0.003, 0.024, 0.065, 0.004, 0, M({ color: 0xb8bcc0, roughness: 0.25, metalness: 0.9 }), kn, false);
        const hd = cyl(0.009, 0.01, 0.09, -0.045, 0.01, 0, M({ color: 0x1a1210, roughness: 0.5 }), 8, kn); hd.rotation.z = Math.PI / 2;
        for (let i = 0; i < 6; i++) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.0105, 0.0016, 4, 10), mCord); w.rotation.y = Math.PI / 2; w.position.set(-0.08 + i * 0.013, 0.01, 0); kn.add(w); } }

      /* ---- the ceiling's fittings: two, each two tubes, both working (CP5a: an open shop keeps its lights on);
         the front one is the one the shop makes stutter when a look is answered (lookAnswer's bottles), and the
         back one over the altar end is steady. Each paints its pool on the floor and its spill on the ceiling. */
      const fitting = (fz, mat, glows) => {
        const fy = H - 0.05;
        box(0.26, 0.06, 1.3, 0, fy, fz, M({ color: 0xd8d6d0, roughness: 0.5 }), G, false);
        for (const tx of [-0.06, 0.06]) {
          const t = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.2, 10), mat);
          t.rotation.x = Math.PI / 2; t.position.set(tx, fy - 0.04, fz); G.add(t);
        }
        glows.push(glowPlane(3.4, 4.4, 0xdce8ff, 0.14, 0, 0.013, fz, -Math.PI / 2));
        glows.push(glowPlane(1.2, 2.4, 0xeef4ff, 0.30, 0, H - 0.008, fz, Math.PI / 2));
      };
      { const mTube = new THREE.MeshBasicMaterial({ color: 0xeef4ff }); mats.push(mTube);
        fitting(-3.6, mTube, yLive.tubeGlow);            // over the middle, where the bottles stand
        yLive.tube = { material: mTube };                // the stutter writes this one material: both its tubes
        const mTube2 = new THREE.MeshBasicMaterial({ color: 0xeef4ff }); mats.push(mTube2);
        yLive.tubeGlow2 = []; fitting(-6.5, mTube2, yLive.tubeGlow2); yLive.tube2 = { material: mTube2 }; }   // behind the fan
      /* HER SHOP AS SUCH A UNIT REALLY IS (2 Jan 2027, Chad's R391, R392, R344, R346, R454 and R457 "surfaces that are totally black"): masters/up/e3c4/shop/yin.py, on these very numbers and in these colours: waxed vinyl tiles each laid a quarter turn from the last, grooved boards under a rail, plaster rolled many times, the mall's hung ceiling in its tees, the counter of framed
         panels, the stand, the shelf on its brackets, the chest, the front's sill and posts. Its light was followed once for each of: the tube that stutters, the other tube, all that burns red and low (the bulb over the altar, its candles, the lamp on her chest), and the grey day of the mall; each burns as its own does on that frame. What stood for all this is laid aside, never
         taken out, and comes back if the file never lands; Chad's shelves, the altar and its cloth, the papers, the curtain, the beads, the glass and everything on the shelves stay his own */
      { const P9 = ctx.props, K9 = 'ph_yin'; if (P9 && P9.place && P9.has && P9.has(K9)) { const YIN9 = { tube: 1.5, tube2: 1.5, red: 1.3, mall: 1.2 }, shell9 = new Set([mFloor, mPlasterR, mWoodDkR, mCeil]), wood9 = new Set([mWood, mWoodDk]), v9 = new THREE.Vector3(), b9 = new THREE.Box3(), c9 = (k) => [k, k, k];
        P9.place(G, K9, { paints: { vin: [1.80, 3.40, 6.00], wb: [1.90, 0.62, 0.28], cl9: [1.50, 2.40, 4.50], wk: [1.20, 0.35, 0.22] }      /* (each paint held against his own of 26 December, in his films and four ways round while one walks: tools/place/paintfit.sh, 2 Jan 2027, 17:12) */, light: [K9 + 'a', K9 + 'b'], mix: [K9 + 'am', K9 + 'bm'], night: [K9 + 'an', K9 + 'bn'], nightTop: 0.6, shade: K9 + 's', env: K9 + 'env', hours: true, sun: [0, 1, 0], power: 0.0001, top: 1.6, film: 1.25, who: 0.62, lamp: 1, fog: false, boxes: [[[YSHOP.x0, -0.01, YSHOP.z0], [YSHOP.x1, YSHOP.H, YSHOP.z1 + 0.2], [0, 1.4, -3.9]]],
          with: () => { const L = []; G.updateMatrixWorld(true); for (const o of G.children) { if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || walls.includes(o) || /^(place|dress|fill|props):/.test(o.name)) continue; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); b9.copy(o.geometry.boundingBox).applyMatrix4(o.matrix); b9.getCenter(v9); const s9 = [b9.max.x - b9.min.x, b9.max.y - b9.min.y, b9.max.z - b9.min.z];
              if (v9.z > 0.24 || v9.z < -8.2 || Math.abs(v9.x) > 2.6) continue; const base = o.material && (o.material.map === tCeil || shell9.has(o.material)), round = o.geometry.type === 'CylinderGeometry', wood = wood9.has(o.material);
              const wain = wood && s9[1] < 0.1 && Math.max(s9[0], s9[2]) > 4, sill = wood && v9.z > -0.05 && v9.z < 0.22, hers = wood && !round && v9.x > 0.88 && v9.x < 1.6 && v9.z > -3.8 && v9.z < -1.4 && v9.y < 0.96, stand = wood && !round && v9.x > 1.58 && v9.z > -1.4 && v9.z < -0.28, shelf = wood && !round && v9.x > 2.1 && v9.y > 1.35 && v9.y < 1.5 && v9.z < -1.5 && v9.z > -3.8, bed = o.material === mVelvet && s9[2] > 1.8;
              if (base || o.userData.own9 || wain || sill || hers || stand || shelf || bed || yLive.tubeGlow.includes(o) || yLive.tubeGlow2.includes(o)) L.push(o); } return L; },
          then: (g, U) => { let was = ''; U.follow = () => { const F = YIN9, on = (L) => L.length ? L[0].material.opacity / Math.max(0.01, L[0].userData.op) : 1, a = on(yLive.tubeGlow) * F.tube, b = on(yLive.tubeGlow2) * F.tube2, r = on(yLive.redGlow) * F.red, sig = [a, b, r].map(v => v.toFixed(3)).join(); if (sig === was) return; was = sig; const P = [c9(a), c9(b), c9(r)], m = F.mall;
            U.lamps({ pages: [P, P], back: [[0.30 * a + 0.20 * b + 0.16 * r + 0.03 * m, 0.28 * a + 0.19 * b + 0.05 * r + 0.03 * m, 0.24 * a + 0.16 * b + 0.03 * r + 0.035 * m], [0.30 * a + 0.20 * b + 0.16 * r + 0.03 * m, 0.28 * a + 0.19 * b + 0.05 * r + 0.03 * m, 0.24 * a + 0.16 * b + 0.03 * r + 0.035 * m]], lit: { tube: c9(a), tube2: c9(b), red: c9(r), mall: c9(m) } }); U.hour({ amb: [1, 1, 1], sun: 0, night: m }); }; U.again = () => { was = ''; U.follow(); }; U.follow(); } }); } }
      // an old ceiling fan over the back of the shop, turning slowly; the cold (CP5) slows it to a stop
      { const fan = new THREE.Group(); fan.position.set(0.2, H, -5.7); G.add(fan);
        cyl(0.012, 0.012, 0.32, 0, -0.16, 0, mBrass, 8, fan);
        cyl(0.09, 0.07, 0.1, 0, -0.36, 0, M({ color: 0x5a4a3a, roughness: 0.4, metalness: 0.5 }), 16, fan);
        const rot = new THREE.Group(); rot.position.y = -0.42; fan.add(rot);
        const blade = M({ map: tWood, color: 0x6a4630, roughness: 0.5 });
        for (let k = 0; k < 3; k++) { const b = box(0.56, 0.008, 0.11, 0.33, 0, 0, blade, rot, false); const a = new THREE.Group(); a.rotation.y = k / 3 * Math.PI * 2; a.add(b); rot.add(a);
          box(0.06, 0.012, 0.03, 0.08, 0.004, 0, mBrass, a, false); }
        yLive.fan = { rot, speed: 1.35, k: 1 }; }
      // a string of small cloth yants hung across the shop near the altar, sagging, stirring on the draught
      { const z = -6.9, n = 9, y0 = 2.44, sag = 0.18, x0 = YSHOP.x0 + 0.08, x1 = YSHOP.x1 - 0.08;
        const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24, xx = x0 + (x1 - x0) * u; pts.push(new THREE.Vector3(xx, y0 - sag * 4 * u * (1 - u), z)); }
        const cord = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.003, 4, false), M({ color: 0x9a1a14, roughness: 0.7 })); G.add(cord);
        const flagGeo = new THREE.PlaneGeometry(0.13, 0.17); flagGeo.translate(0, -0.085, 0);
        const mF1 = M({ map: tYant, roughness: 0.9, side: THREE.DoubleSide }), mF2 = M({ map: tYant2, roughness: 0.9, side: THREE.DoubleSide });
        yLive.flags = [];
        for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, xx = x0 + (x1 - x0) * u;
          const f = new THREE.Mesh(flagGeo, i % 2 ? mF2 : mF1); f.position.set(xx, y0 - sag * 4 * u * (1 - u) - 0.004, z); G.add(f); yLive.flags.push({ f, seed: i * 1.37 }); } }
      // the candles' flames: billboards, each with a small warm pool on whatever is under it
      const fMat = new THREE.SpriteMaterial({ map: tFlame, color: 0xffd8a0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
      mats.push(fMat);
      for (const f of yLive.flames) {
        const sp = new THREE.Sprite(fMat); sp.position.set(f.x, f.y, f.z); sp.scale.set(f.s * 0.5, f.s, 1); G.add(sp); f.sprite = sp;
        f.pool = glowPlane(f.s * 6, f.s * 6, 0xffa050, 0.28, f.x, f.y - 0.01, f.z); f.pool.material = f.pool.material.clone(); mats.push(f.pool.material);
        f.seed = f.x * 13.7 + f.z * 7.1;
      }
      // a little dust where the light falls (CP5a: a shop's ordinary dust, not a red haze)
      { const n = LOW ? 20 : 40, pos = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { pos[i * 3] = YSHOP.x0 + 0.2 + ((i * 0.6180339) % 1) * (W - 0.4); pos[i * 3 + 1] = 0.3 + ((i * 0.381966) % 1) * 2.1; pos[i * 3 + 2] = YSHOP.z0 + 0.3 + ((i * 0.7548776) % 1) * (D - 0.6); }
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        const pm = new THREE.PointsMaterial({ color: 0xfff0e0, size: 0.01, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending, map: tGlow, fog: false });
        mats.push(pm);
        const pts = new THREE.Points(geo, pm); pts.frustumCulled = false; G.add(pts);
        yLive.motes = { pts, base: Float32Array.from(pos), n };
      }
      // incense smoke: a few soft puffs climbing from the sticks, recycled
      { const sm = new THREE.SpriteMaterial({ map: tSmoke, color: 0xd8c8c0, transparent: true, opacity: 0.0, depthWrite: false, fog: false });
        mats.push(sm);
        for (let k = 0; k < 6; k++) { const m = sm.clone(); mats.push(m); const sp = new THREE.Sprite(m); sp.position.copy(yLive.smokeAt); G.add(sp); yLive.smoke.push({ sp, t: k / 6, k: k * 1.7 }); } }

      /* ---- the CORRIDOR: terrazzo, the ceiling and its fittings, the shutters, the railing over the void */
      { const X0 = YMALL.x0, X1 = YMALL.x1, CW = X1 - X0, ccx = (X0 + X1) / 2, CH = YMALL.H;
        floorAt(CW, YMALL.z1 - YMALL.z0, ccx, (YMALL.z0 + YMALL.z1) / 2, mTerr, G);
        const ceil = ceilAt(CW, YMALL.z1 - YMALL.z0, ccx, CH, (YMALL.z0 + YMALL.z1) / 2, mCeilC, G);
        // the ends of the corridor (blockers, and seen)
        /* (v22.3, L2-8: to z 5.0, where the void's own end walls begin — they shared the plane over z 5.0–5.1) */
        walls.push(box(0.2, CH, 5.1, X0 - 0.1, CH / 2, 2.45, mPillar, G, false));
        walls.push(box(0.2, CH, 5.1, X1 + 0.1, CH / 2, 2.45, mPillar, G, false));
        // the shopfronts along z 0, either side of hers: shutters down, one half up on a dark unit, one TO LET
        const units = [[X0, -18.6, 'shut'], [-18.6, -13.2, 'glass'], [-13.2, -7.8, 'half'], [-7.8, -2.65, 'shut'], [2.65, X1, 'shut']];
        units.forEach(([a, b, kind], ui) => {
          const w = b - a, cx = (a + b) / 2;
          walls.push(hidBox(w, CH, 0.2, cx, CH / 2, -0.1, G));
          const fasc = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, 0.5), M({ map: tSigns, roughness: 0.8 }));
          { const uv = fasc.geometry.attributes.uv; const row = ui % 4; for (let i = 0; i < uv.count; i++) uv.setY(i, (row + uv.getY(i)) / 4); }
          fasc.position.set(cx, 2.86, 0.02); G.add(fasc);
          if (kind === 'shut') {
            tiled(w - 0.1, 2.6, mShutter, 2.6, cx, 1.3, 0.01);
            box(w - 0.1, 0.06, 0.06, cx, 0.03, 0.03, mSteel, G, false);
          } else if (kind === 'half') {
            tiled(w - 0.1, 1.5, mShutter, 2.6, cx, 1.85, 0.01);
            box(w - 0.1, 0.06, 0.06, cx, 1.1, 0.03, mSteel, G, false);
            const dk = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, 1.1), mDarkUnit); dk.position.set(cx, 0.55, -0.4); G.add(dk);
            floorAt(w - 0.1, 0.4, cx, -0.2, mDarkUnit, G);
          } else {
            const dk = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, 2.6), mDarkUnit); dk.position.set(cx, 1.3, -0.6); G.add(dk);
            const gl = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.1, 2.5), mGlassDirty); gl.position.set(cx, 1.3, 0.0); gl.renderOrder = 2; G.add(gl);
            for (const px of [cx - w * 0.25, cx + w * 0.22]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.56), M({ map: tToLet, roughness: 0.9 })); p.position.set(px, 1.45, 0.012); G.add(p); }
          }
        });
        // pillars between the units, tiled; and either side of her door
        const mPillarT = matRep(mPillar, repeatTex(tPlaster, 1, 1)); mPillarT.color.set(0xb4ada2);
        for (const px of [-18.6, -13.2, -7.8, -2.65, 2.65]) walls.push(boxT(0.5, CH, 0.5, px, CH / 2, 0.25, mPillarT, 1.6));   // (v22.3, L2-3: blockers — he walked 30 cm into each)
        /* (v22.3, L2-6: a dark backing over the whole run of fronts, from the shutters' tops to the ceiling, so the slits
           over each fascia, between the shutters and the fascias and over her board show the space above the units and
           not the sky) */
        { const bk = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH - 2.6), M({ color: 0x24211e, roughness: 1 })); bk.position.set(ccx, (2.6 + CH) / 2, -0.005); G.add(bk); }
        // her own fascia: a red board, a gold border, and what she sells in gold letters (CP5a: an open shop says
        // what it is; the words are world art — the jetty sign's precedent — and name no real business)
        { const sign = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 0.52), M({ map: tex(makeYinFascia(THREE, cnv)), roughness: 0.6, emissive: 0x2a0a04, emissiveIntensity: 0.6 }));
          sign.position.set(0, 2.88, 0.205); G.add(sign);
          box(4.95, 0.03, 0.03, 0, 3.15, 0.21, mGilt, G, false); box(4.95, 0.03, 0.03, 0, 2.61, 0.21, mGilt, G, false); }
        // the tube fittings along the corridor, every four metres, lit (CP5a: an old mall on a quiet afternoon keeps
        // its lights on); one far down is out, as one always is (not binary). One material for every lit tube.
        { const mFit = M({ color: 0xbfbcb4, roughness: 0.5 }), mCorTube = new THREE.MeshBasicMaterial({ color: 0xe6eef8 }); mats.push(mCorTube);
          const tubeGeo = new THREE.CylinderGeometry(0.014, 0.014, 1.15, 8);
          for (let x = X0 + 2; x < X1 - 1; x += 4) {
            box(0.24, 0.05, 1.22, x, CH - 0.03, 2.4, mFit, G, false);
            if (x === X0 + 6) continue;                    // the one that is out
            const fl = x === X0 + 18 ? (yLive.flick = []) : null;   // CP10: the one the opening film's walk comes to, stuttering
            for (const tx of [-0.055, 0.055]) { const t = new THREE.Mesh(tubeGeo, mCorTube); t.rotation.x = Math.PI / 2; t.position.set(x + tx, CH - 0.07, 2.4); G.add(t); if (fl) fl.push(t); }
            const g1 = glowPlane(3.2, 4.2, 0xdce6f4, 0.10, x, 0.012, 2.4, -Math.PI / 2);
            const g2 = glowPlane(1.6, 2.8, 0xeef4ff, 0.16, x, CH - 0.006, 2.4, Math.PI / 2);
            if (fl) fl.push(g1, g2);
          } }
        // the railing over the void: a steel handrail, balusters, glass panels; a gap where the escalator lands
        const RZ = YMALL.z1, GAP0 = -14.2, GAP1 = -12.4;
        for (const [a, b] of [[X0, GAP0], [GAP1, X1]]) {
          const w = b - a, cx = (a + b) / 2;
          walls.push(box(w, 1.05, 0.06, cx, 0.525, RZ, mGlassDirty, G, false));
          box(w, 0.05, 0.08, cx, 1.07, RZ, mSteel, G, false);
          box(w, 0.06, 0.1, cx, 0.03, RZ, mSteel, G, false);
          for (let x = a + 0.05; x < b; x += 1.2) box(0.04, 1.05, 0.04, x, 0.525, RZ, mSteel, G, false);
        }
        // the escalator's landing: an UP escalator, so its blocker is the one way nobody goes (CP10: the tape that
        // said "nobody rides it today" went when the opening film began to ride it up)
        walls.push(hidBox(GAP1 - GAP0, 1.4, 0.3, (GAP0 + GAP1) / 2, 0.7, RZ));
        // the corridor slab's edge, the void, the floor below with a few lit units, the far side, the skylight
        box(CW, 0.42, 0.25, ccx, -0.21, RZ + 0.12, mSlab, G, false);
        const vz = (YVOID.z0 + YVOID.z1) / 2, vd = YVOID.z1 - YVOID.z0;
        floorAt(CW, vd + 2, ccx, vz, mTerr, G).position.y = YVOID.floor;
        { const lowFront = new THREE.Mesh(new THREE.PlaneGeometry(CW, 4.2), mDarkUnit); lowFront.position.set(ccx, YVOID.floor + 2.1, RZ + 0.3); G.add(lowFront);
          for (const lx of [-17, -6, 1.5]) glowPlane(3.2, 2.2, 0xffd8a0, 0.14, lx, YVOID.floor + 1.3, RZ + 0.32); }
        // the far walkway (z 11 → 14): its slab, railing, floor, shutters, ceiling
        box(CW, 0.42, 0.25, ccx, -0.21, YVOID.z1 - 0.12, mSlab, G, false);
        floorAt(CW, 3, ccx, YVOID.z1 + 1.5, mTerr, G);
        box(CW, 0.05, 0.08, ccx, 1.07, YVOID.z1, mSteel, G, false);
        { const gl = new THREE.Mesh(new THREE.PlaneGeometry(CW, 1.05), mGlassDirty); gl.position.set(ccx, 0.525, YVOID.z1); gl.renderOrder = 2; G.add(gl); }
        tiled(CW, 2.6, mShutter, 2.6, ccx, 1.3, YVOID.z1 + 3, Math.PI);
        { const fs = new THREE.Mesh(new THREE.PlaneGeometry(CW, 0.5), M({ map: tSigns, roughness: 0.8 })); fs.rotation.y = Math.PI; fs.position.set(ccx, 2.86, YVOID.z1 + 2.98); G.add(fs); }
        ceilAt(CW, 3, ccx, CH, YVOID.z1 + 1.5, mCeilC, G);
        // its fittings, lit like this side's, and two of its units open (their light on the walkway's floor and out
        // across the void — CP5a: a quiet floor, not an abandoned one)
        { const mFit2 = M({ color: 0xbfbcb4, roughness: 0.5 }), mT2 = new THREE.MeshBasicMaterial({ color: 0xe6eef8 }); mats.push(mT2);
          const tg = new THREE.CylinderGeometry(0.014, 0.014, 1.15, 8), fz = YVOID.z1 + 1.5;
          for (let x = X0 + 4; x < X1 - 1; x += 5) {
            box(0.24, 0.05, 1.22, x, CH - 0.03, fz, mFit2, G, false);
            for (const tx of [-0.055, 0.055]) { const t = new THREE.Mesh(tg, mT2); t.rotation.x = Math.PI / 2; t.position.set(x + tx, CH - 0.07, fz); G.add(t); }
            glowPlane(3.0, 3.0, 0xdce6f4, 0.09, x, 0.012, fz, -Math.PI / 2);
          }
          for (const ux of [-16.5, -5.0]) {
            glowPlane(3.6, 2.3, 0xffe2b8, 0.20, ux, 1.25, YVOID.z1 + 2.97, 0, Math.PI);
            glowPlane(3.4, 2.2, 0xffd8a8, 0.10, ux, 0.013, YVOID.z1 + 2.0, -Math.PI / 2);
          } }
        // bulkheads up to the skylight on both sides of the void, and the skylight: an afternoon through its panes
        for (const bz of [RZ, YVOID.z1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(CW, YVOID.sky - CH), mSlab); b.position.set(ccx, (CH + YVOID.sky) / 2, bz); b.rotation.y = bz === RZ ? 0 : Math.PI; G.add(b); }   // (v22.3, L2-2: each faces the void — both faced away, so the sky showed over the far walkway)
        { const sky = new THREE.Mesh(new THREE.PlaneGeometry(CW, vd), new THREE.MeshBasicMaterial({ map: repeatTex(tSky, CW / 4, 1), color: 0xc4ced6, fog: false }));
          mats.push(sky.material); sky.rotation.x = Math.PI / 2; sky.position.set(ccx, YVOID.sky, vz); G.add(sky); }
        /* CP10 · the void's two ENDS were open: down the atrium from the railing, and straight ahead up the escalator the
           opening film rides, there was nothing — the night behind the set. Each end is a wall now from the floor below to
           the skylight, banded where the floors are, and keeps what an old mall keeps there: at the far (east) end, the
           floor's number painted big, a cloth banner letting the empty units, a lightbox with a sale nobody took down (one
           tube dead), a lit unit on the floor below; at the west end, an older banner, the number again, a shutter below.
           The far walkway's two ends are walled too, and the floor below has a far side (dark units, two lit). */
        { const tLease = tex(makeYinLease(THREE, cnv)), tLevel = tex(makeYinLevel(THREE, cnv));
          const mLease = M({ map: tLease, roughness: 0.92, side: THREE.DoubleSide });
          const mLevel = M({ map: tLevel, roughness: 0.9, transparent: true, depthWrite: false });
          const endWall = (x, ry, sgn) => {
            tiled(vd, YVOID.sky - YVOID.floor, mPillarT, 2.4, x, (YVOID.sky + YVOID.floor) / 2, vz, ry);
            tiled(3, CH, mPillarT, 2.4, x, CH / 2, YVOID.z1 + 1.5, ry);                       // the far walkway's end
            box(0.06, 0.42, vd, x + sgn * 0.03, -0.21, vz, mSlab, G, false);                    // the floor's slab edge
            box(0.05, 0.16, vd, x + sgn * 0.025, CH + 0.08, vz, mSlab, G, false);               // the ceiling line
            box(0.05, 0.42, vd, x + sgn * 0.025, YVOID.floor + 3.4, vz, mSlab, G, false);       // the floor below's
          };
          endWall(X1, -Math.PI / 2, -1);
          endWall(X0, Math.PI / 2, 1);
          // the east end: the number, the banner on its rod and wires, the lightbox, the lit unit below
          { const lv = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.25), mLevel); lv.rotation.y = -Math.PI / 2; lv.position.set(X1 - 0.012, 4.25, 6.2); G.add(lv);
            const bn = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 4.9), mLease); bn.rotation.y = -Math.PI / 2; bn.position.set(X1 - 0.08, 3.65, 10.0); G.add(bn);
            box(0.035, 0.035, 1.56, X1 - 0.08, 6.12, 10.0, mSteel, G, false);
            for (const wz of [9.35, 10.65]) box(0.008, 0.28, 0.008, X1 - 0.08, 6.26, wz, mSteel, G, false);
            const tSale = tex(makeYinSaleBox(THREE, cnv));
            box(0.18, 1.47, 3.72, X1 - 0.09, 1.375, 7.1, M({ color: 0x3c4044, roughness: 0.5, metalness: 0.6 }), G, false);
            const face = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.35), new THREE.MeshBasicMaterial({ map: tSale, color: 0xc8d0d0 }));
            mats.push(face.material); face.rotation.y = -Math.PI / 2; face.position.set(X1 - 0.185, 1.375, 7.1); G.add(face);
            glowPlane(4.4, 2.2, 0xd8eef0, 0.07, X1 - 0.19, 1.375, 7.3, 0, -Math.PI / 2);
            const lu = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.6), mDarkUnit); lu.rotation.y = -Math.PI / 2; lu.position.set(X1 - 0.02, YVOID.floor + 1.3, 7.6); G.add(lu);
            glowPlane(3.6, 2.2, 0xffd8a0, 0.14, X1 - 0.04, YVOID.floor + 1.3, 7.6, 0, -Math.PI / 2); }
          // the west end: an older banner, the number, a shutter on the floor below
          { const bn = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 4.9), mLease); bn.rotation.y = Math.PI / 2; bn.position.set(X0 + 0.08, 3.4, 6.9); G.add(bn);
            bn.material = mLease.clone(); bn.material.color.set(0xd4c4b8); mats.push(bn.material);
            box(0.035, 0.035, 1.56, X0 + 0.08, 5.87, 6.9, mSteel, G, false);
            for (const wz of [6.25, 7.55]) box(0.008, 0.52, 0.008, X0 + 0.08, 6.14, wz, mSteel, G, false);
            const lv = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.25), mLevel); lv.rotation.y = Math.PI / 2; lv.position.set(X0 + 0.012, 4.25, 9.6); G.add(lv);
            tiled(5.0, 2.6, mShutter, 2.6, X0 + 0.02, YVOID.floor + 1.3, 8.4, Math.PI / 2); }
          // the floor below's far side, under the far walkway: dark units, two of them lit
          { const fl = new THREE.Mesh(new THREE.PlaneGeometry(CW, 4.18), mDarkUnit); fl.rotation.y = Math.PI; fl.position.set(ccx, YVOID.floor + 2.09, YVOID.z1 - 0.3); G.add(fl);
            for (const lx of [-12, -1.5]) glowPlane(3.2, 2.2, 0xffd8a0, 0.12, lx, YVOID.floor + 1.3, YVOID.z1 - 0.32, 0, Math.PI); } }
        /* CP10 · and the corridor's own east end, which the film's walk looks down the whole way to her door, was a bare
           white wall: the stair door with its sign and EXIT over it, the hose reel in its red cabinet, a notice board, a bin */
        { const ex = X1 - 0.01, mDoor = M({ color: 0x6c706a, roughness: 0.55, metalness: 0.2 });
          box(0.04, 2.22, 1.14, X1 - 0.02, 1.11, 3.9, M({ color: 0x3e403e, roughness: 0.5 }), G, false);
          const dr = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.1), mDoor); dr.rotation.y = -Math.PI / 2; dr.position.set(X1 - 0.045, 1.05, 3.9); G.add(dr);
          const win = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.5), mDarkUnit); win.rotation.y = -Math.PI / 2; win.position.set(X1 - 0.048, 1.55, 3.9); G.add(win);
          box(0.035, 0.04, 0.78, X1 - 0.075, 1.0, 3.9, mSteel, G, false);
          const tHose = tex(makeYinHoseSign(THREE, cnv)), sgn = (lo, w, h, y, z) => {
            const g2 = new THREE.PlaneGeometry(w, h), uv = g2.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, lo + uv.getY(i) * 0.5);
            const m = new THREE.Mesh(g2, M({ map: tHose, roughness: 0.6 })); m.rotation.y = -Math.PI / 2; m.position.set(ex - 0.01, y, z); G.add(m); return m; };
          sgn(0, 0.62, 0.155, 2.33, 3.9);                                                    // STAIRCASE
          const exS = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.16), new THREE.MeshBasicMaterial({ map: tExit, toneMapped: false })); mats.push(exS.material);
          exS.rotation.y = -Math.PI / 2; exS.position.set(ex - 0.02, 2.62, 3.9); G.add(exS);
          glowPlane(1.4, 0.8, 0x40ff80, 0.16, ex - 0.03, 2.6, 3.9, 0, -Math.PI / 2);
          // the hose reel: a red cabinet, its glass, the reel inside
          { const mCab = M({ color: 0xa8241c, roughness: 0.45 });
            box(0.04, 0.9, 0.75, X1 - 0.02, 1.25, 1.25, mCab, G, false);                       // its back
            for (const dy of [-0.435, 0.435]) box(0.22, 0.03, 0.75, X1 - 0.11, 1.25 + dy, 1.25, mCab, G, false);
            for (const dz of [-0.36, 0.36]) box(0.22, 0.9, 0.03, X1 - 0.11, 1.25, 1.25 + dz, mCab, G, false); }
          const reel = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.05, 8, 20), M({ color: 0xc02a20, roughness: 0.5 })); reel.rotation.y = Math.PI / 2; reel.position.set(X1 - 0.11, 1.25, 1.25); G.add(reel);
          const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.82), mGlass); gl.rotation.y = -Math.PI / 2; gl.position.set(X1 - 0.215, 1.25, 1.25); gl.renderOrder = 2; G.add(gl);
          sgn(0.5, 0.6, 0.15, 1.86, 1.25);                                                   // FIRE HOSE REEL
          walls.push(hidBox(0.3, 1.4, 0.85, X1 - 0.15, 0.7, 1.25, G));
          // the notice board, a few sheets pinned to it, and the bin under it
          box(0.03, 0.66, 0.92, X1 - 0.015, 1.45, 2.55, M({ color: 0x9a7650, roughness: 0.95 }), G, false);
          [[1.6, 2.32, 0.22, 0.3, 0xece4d2], [1.52, 2.62, 0.2, 0.26, 0xf2e8a8], [1.3, 2.78, 0.18, 0.22, 0xe6e0d4], [1.28, 2.42, 0.24, 0.18, 0xdcd6e2]]
            .forEach(([y, z, w, h, col]) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M({ color: col, roughness: 0.9 })); p.rotation.y = -Math.PI / 2; p.position.set(X1 - 0.033, y, z); G.add(p); });
          cyl(0.19, 0.17, 0.62, X1 - 0.28, 0.31, 2.55, M({ color: 0x4e5e52, roughness: 0.6 }), 16, G);
          walls.push(hidBox(0.45, 1.0, 0.45, X1 - 0.28, 0.5, 2.55, G)); }
        // the escalator, rising out of the floor below to its landing (the opening film rides it)
        { const e0 = new THREE.Vector3(-21.2, YVOID.floor, 6.25), e1 = new THREE.Vector3(GAP0 + 0.3, 0, 6.25);
          const len = e0.distanceTo(e1), ang = Math.atan2(e1.y - e0.y, e1.x - e0.x), mid = e0.clone().lerp(e1, 0.5);
          const truss = new THREE.Group(); truss.position.copy(mid); truss.rotation.z = ang; G.add(truss);
          box(len, 0.5, 1.1, 0, -0.35, 0, M({ color: 0x5e6266, roughness: 0.5, metalness: 0.6 }), truss, false);
          for (const sz of [-0.58, 0.58]) { box(len, 0.9, 0.06, 0, 0.35, sz, mGlassDirty, truss, false); box(len, 0.06, 0.1, 0, 0.82, sz, mRubber, truss, false); }
          // CP10 (the opening film rides it, and on a phone its steps were black slabs): steel skirts beside the steps, the
          // balustrade's light under each handrail (painted: an emissive strip, no lamp — v15.1). (The handrails' curl at
          // each end was tried and taken out: on a stair with no level run at its head, the curl stood tilted with the
          // incline and read from the step as two black horns.)
          { const mLightStrip = new THREE.MeshBasicMaterial({ color: 0xd2e2ee }); mats.push(mLightStrip);
            for (const sz of [-0.51, 0.51]) box(len, 0.24, 0.02, 0, 0.02, sz, mSteel, truss, false);
            for (const sz of [-0.545, 0.545]) box(len, 0.022, 0.012, 0, 0.73, sz, mLightStrip, truss, false); }
          // the steps: a grooved tread with its yellow nose and sides, a cleated riser, steel elsewhere (BoxGeometry's
          // groups: +x −x +y −y +z −z)
          const mTread = M({ map: tex(makeYinTread(THREE, cnv)), roughness: 0.42, metalness: 0.6 });
          const mRiser = M({ map: tex(makeYinRiser(THREE, cnv)), roughness: 0.5, metalness: 0.55 });
          const stepG = new THREE.BoxGeometry(0.4, 0.2, 1.0), nS = Math.floor(len / 0.4);
          const steps = new THREE.InstancedMesh(stepG, [mSteel, mRiser, mTread, mSteel, mSteel, mSteel], nS); const mtx = new THREE.Matrix4();
          for (let k = 0; k < nS; k++) { const t = (k + 0.5) / nS; const x = e0.x + (e1.x - e0.x) * t, y = e0.y + (e1.y - e0.y) * t; mtx.makeTranslation(x, y - 0.06, 6.25); steps.setMatrixAt(k, mtx); }
          steps.instanceMatrix.needsUpdate = true; steps.computeBoundingSphere(); G.add(steps);
          // its head's landing: a slab of the floor reaching out from the corridor's edge to the stair (CP10: a 3 cm plate
          // alone over the void read, from the last step, as a table), steel on top, glass on its two open sides, and a
          // short panel closing the railing's gap down to the landing's width
          { const lx0 = e1.x, lx1 = GAP1 + 0.3, lz0 = RZ, lz1 = 6.85, lcx = (lx0 + lx1) / 2, lcz = (lz0 + lz1) / 2, lw = lx1 - lx0, ld = lz1 - lz0;
            box(lw, 0.42, ld, lcx, -0.21, lcz, mSlab, G, false);
            box(lw, 0.012, ld, lcx, 0.006, lcz, mSteel, G, false);
            for (const [w, d, x, z] of [[lw, 0.06, lcx, lz1], [0.06, ld, lx1, lcz], [lx0 - GAP0, 0.06, (GAP0 + lx0) / 2, RZ]]) {
              box(w, 1.05, d, x, 0.525, z, mGlassDirty, G, false);
              box(Math.max(w, 0.08), 0.05, Math.max(d, 0.08), x, 1.07, z, mSteel, G, false);
            } }
          // the comb plates at its head and foot, yellow where the steps go under; the foot's own landing on the floor below
          { const mComb = M({ color: 0xd2ac26, roughness: 0.45, metalness: 0.4 });
            box(0.08, 0.02, 0.98, e1.x + 0.04, e1.y + 0.022, 6.25, mComb, G, false);
            box(1.6, 0.03, 1.2, e0.x - 0.8, e0.y + 0.015, 6.25, mSteel, G, false);
            box(0.08, 0.02, 0.98, e0.x - 0.04, e0.y + 0.035, 6.25, mComb, G, false); }
          yLive.escalator = { e0, e1, steps, nS, z: 6.25, v: 0.6 };    // (CP10: running up, 0.6 m a second — yTick; the opening film rides it)
        }
        // the EXIT at the corridor's west end, green over a shut fire door
        { const d = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.1), M({ color: 0x5a5e58, roughness: 0.6 })); d.rotation.y = Math.PI / 2; d.position.set(X0 + 0.01, 1.05, 2.5); G.add(d);
          const ex = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.16), new THREE.MeshBasicMaterial({ map: tExit, toneMapped: false })); mats.push(ex.material);
          ex.rotation.y = Math.PI / 2; ex.position.set(X0 + 0.02, 2.4, 2.5); G.add(ex);
          glowPlane(1.4, 0.8, 0x40ff80, 0.18, X0 + 0.03, 2.35, 2.5, 0, Math.PI / 2); }
      }

      /* ---- the people: the keeper behind her counter; the woman at the edge of the frame (hidden until CP5 calls) */
      // the keeper is CHAD'S Yin shop owner (v22.0: "use this model to become the shop owner of the yin amulet shop"),
      // on a retargeted standing idle and her own talking take (masters/v22.0/owners/make.sh)
      yLive.keeper = mkPerson('yinkeeper', { x: KEEP.x, z: KEEP.z, ry: -Math.PI / 2, height: 1.57, idle: 'Idle_9', talk: 'Talk_with_Left_Hand_on_Hip', idleRate: 0.8, talkRate: 0.9, talkWeight: 0.85, look: 0.8 });
      /* the woman at the edge of his sight: CHAD'S ghost ("Horror Ghost Character - Blood Stained Spirit", adhamasalah,
         Sketchfab, CC BY 4.0 — "You can use this female ghost model, if you need to show a ghost literally appearing in
         the scene"): long black hair down over her face, a white dress stained with blood, barefoot; standing still */
      yLive.girl = mkPerson('yinghost', { x: -1.2, z: -5.6, ry: Math.PI / 2, height: 1.6, still: true, hidden: true, ghost: true });
    }

