    /* ============================================== WORLD M · THE TEMPLE (CP5)
       Chapter 4's merit-film temple (e3c4.js, its World M, at v22.5), COPIED by its own code and numbers (a chapter never
       imports another) — under World M's group at x −250 here (chapter 4 stood it at z +250). Its own comment follows, and
       where this chapter differs a comment says (World M: ...): the counter's film M sees its hall by candlelight
       (TEMPLE_NIGHT) and ending D its courtyard and hall at first light (TEMPLE_DAWN, CP8).
       --- chapter 4's comment: THE TEMPLE AT SUNSET (CP6 · the merit film)
       S1·09: "Later I went to a temple and made a contribution dedicated to her." A Thai temple in Singapore at
       sunset, built for the one film that shows it: a courtyard of slabs with its bell in a little pavilion and a
       bodhi tree on a white plinth, the hall on its base with three stepped gables against the glow (chapter 2's
       recipes: slab roofs with tiles, gilt edges, naga bargeboards and chofa), the city's blocks beyond the wall, and
       inside — polished floor, red columns, Chad's Buddha at the back, Chad's monk on his dais by the east wall, the
       donation box by the door, the silver bowl and the brass vessel for kruat nam. 250 m from every world (the far
       plane is 160 m, v8.9) under a sky of its own (the engine's is centred on the origin, v21.0). Nobody walks here:
       it is drawn only while its film runs (worldM.visible), so play never pays for it, and the chapter's entry curtain
       has already drawn it once, forced visible, so nothing in it compiles or uploads on screen (v14.15/v15.1).
       Lit by the film's own daylight (M_DUSK outside, M_HALL in) — never a new light (v15.1). */
    const MHALL = { x0: -6, x1: 6, z0: -16, z1: -2, F: 0.45, H: 5.0, T: 0.3 };   // its floor on a 0.45 base; walls 5 m over it
    const MDOOR = { hw: 1.2, h: 3.2 };
    const MDAIS = { x: 5.0, z: -8.6, w: 1.4, d: 2.6, h: 0.45 };     // the monk's dais against the east wall; he faces −x
    const MKNEEL = { x: 3.2, z: -8.6 };                               // where he kneels before it, facing +x
    const MBOWL = { x: 3.78, z: -8.42 };                              // the bowl on the floor before his knees
    const MBOX = { x: -3.1, z: -3.5 };                                // the donation box, inside the door on the left
    const MTREE = { x: 9.4, z: 6.2, r: 1.75, h: 0.42 };               // the bodhi on its plinth, east of the hall's front
    const MBELL = { x: -9.0, z: 4.6 };                                // the bell in its pavilion, west of the path
    const MALT = { z: -15.25, w: 3.6, d: 1.3 };                       // the Buddha's altar against the back wall
    /* (v24.7) ENDING D'S MORNING, ITS OWN PLACE (Chad: "why did you completely copy the merit making scene again? If you
       want to have the merit making scene, at least make it look different from the ep 3 chp 4 one ... Maybe a different
       tree?") — not chapter 4's hall, dais, bell or bodhi on its plinth: the great old oak on the grass outside the
       temple's west wall (the tree kit's oak, which chapter 4 never plants), a low teak platform in its shade where the
       monk sits facing east, the mat he kneels on, and the roots the water is given to. Morning mist, a sky of its own.
       All of it in World M's `garden` group, drawn only while ending D is there (gardenSet) */
    const OAK = { x: -29.0, z: 3.0, h: 15.0, ry: 0.4 };               // (its height is the kit's own jitter on this seed: measured, not h)
    const PLAT = { x: OAK.x + 3.75, z: OAK.z, w: 1.5, d: 2.1, top: 0.42 };   // the monk's platform; its length along z
    const KN2 = { x: OAK.x + 6.0, z: OAK.z };                           // where he kneels on his mat, facing −x (the monk)
    const GB = { x: KN2.x - 0.58, y: 0.012, z: KN2.z - 0.18 };          // the silver bowl on the mat, at his right hand
    const ROOT = { x: OAK.x + 1.3, z: OAK.z + 1.2 };                    // the roots the water is given to (south-east of the trunk, among them:
                                                                        //  by photograph, 3.2 m out it poured onto bare ground with no root in frame)
    /* (World M: its group is the chapter's own, at x −250 — declared with the other two worlds) */
    const mLive = { on: false, shot: '', dusk: 0, duskTo: 0, flames: [], smoke: [], motes: [], petals: [], drops: [], ripples: [],
                    stream: null, streamOut: null, water: null, wet: null, mote: null, trail: [], bell: null, envelope: null, envIn: null,
                    vessel: null, bowl: null, bowl2: null, shafts: [], t: 0 };
    const merit = { monk: { model: null, bones: [], head: null, neck: null, rest: null, ready: false } };
    function buildTemple() {
      const G = worldM, F = MHALL.F;
      const tSky = tex(makeMSky(THREE, cnv)), tSlab = tex(makeMSlabs(THREE, cnv)), tPlaster = tex(makeMPlaster(THREE, cnv));
      const tFloor = tex(makeMFloor(THREE, cnv)), tTile = tex(makeMTiles(THREE, cnv, '#c4622a', '#5a240e')), tTile2 = tex(makeMTiles(THREE, cnv, '#a8321c', '#561208'));
      const tEarth = tex(makeMEarth(THREE, cnv)), tGrass = tex(makeMGrass(THREE, cnv)), tWin = tex(makeMWindow(THREE, cnv));
      const tScreen = tex(makeMScreen(THREE, cnv)), tBox = tex(makeMBoxFront(THREE, cnv)), tEnv = tex(makeMEnvelope(THREE, cnv));
      const tPetal = tex(makeMLeaf(THREE, cnv)), tRip = tex(makeMRipple(THREE, cnv)), tStream = tex(makeMStream(THREE, cnv));
      const tGlow = tex(makeYinGlow(THREE, cnv)), tFlame = tex(makeYinFlame(THREE, cnv)), tSmoke = tex(makeYinSmoke(THREE, cnv));   // (World M: chapter 4 borrowed World Y's; this chapter draws its own)
      const mSlab = M({ map: tSlab, roughness: 0.88, color: 0xc8beb0 }); tSlab.repeat.set(16, 16);
      const mPlaster = M({ map: tPlaster, roughness: 0.9 }); tPlaster.repeat.set(3, 1);
      const mWhite = M({ color: 0xece6da, roughness: 0.85 });
      const mFloor = M({ map: tFloor, roughness: 0.22, metalness: 0.05 }); tFloor.repeat.set(6, 7);
      const mLac = M({ color: 0x7e140c, roughness: 0.32, metalness: 0.05 });
      const mLacD = M({ color: 0x4e0c06, roughness: 0.4 });
      const mTeak = M({ color: 0x4a2a16, roughness: 0.55 });
      const mSoffit = M({ color: 0x4a2c1a, roughness: 0.85 });
      const mEarth = M({ map: tEarth, roughness: 1 }); tEarth.repeat.set(2, 2);
      const mGrass = M({ map: tGrass, roughness: 1, color: 0xa8b090 }); tGrass.repeat.set(8, 8);
      const mWinGlow = new THREE.MeshBasicMaterial({ map: tWin, fog: false }); mats.push(mWinGlow);   // (World M: its handle — at night the windows are dark)
      mLive.winGlow = mWinGlow;
      const mSilver = M({ color: 0xd8dadc, roughness: 0.3, metalness: 0.55 }); mSilver.userData.placeOff = 1;      /* (the bowl and its water stay in his own light: in the place's they were a dark grey pool, and his is pale; 31 Dec 2026, R386) */
        // (v24.7, by photograph: at 0.9 metal with nothing to reflect it read black, v8.9's law)
      const mBrass = M({ color: 0xc89a48, roughness: 0.26, metalness: 0.85 });
      const mSaffron = M({ color: 0xc8701c, roughness: 0.85 });
      const mCarpet = M({ color: 0x8a1c14, roughness: 0.95 });
      const gold = M({ color: 0xd9a63c, roughness: 0.3, metalness: 0.55, emissive: 0x3a2406, emissiveIntensity: 0.6 });   // (World M: chapter 4's matGold)
      const matDark = M({ color: 0x15100e, roughness: 0.8 });                                                               // (and its matDark)

      /* ---- the sky: a dome of its own, the sun low behind the hall and a little to its west (makeMSky) */
      { const sky = new THREE.Mesh(new THREE.SphereGeometry(138, 48, 24), new THREE.MeshBasicMaterial({ map: tSky, side: THREE.BackSide, fog: false, depthWrite: false }));
        mats.push(sky.material); sky.renderOrder = -5; sky.frustumCulled = false; G.add(sky); mLive.sky = sky; }

      /* ---- the ground: the courtyard's slabs, grass beyond the walls, the path's kerbs */
      { const yard = new THREE.Mesh(new THREE.PlaneGeometry(30, 28), mSlab); yard.rotation.x = -Math.PI / 2; yard.position.set(0, 0, 8); yard.receiveShadow = true; G.add(yard);
        const lawn = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), mGrass); lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, -0.02, 0); G.add(lawn);
        const under = new THREE.Mesh(new THREE.PlaneGeometry(14, 16), mSlab); under.rotation.x = -Math.PI / 2; under.position.set(0, 0.004, -9); G.add(under); }
      // the courtyard wall, white with gilt-capped piers; the gate at the south
      { const wallH = 1.7;
        const seg = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z1 - z0, x1 - x0);
          const w = box(L, wallH, 0.24, (x0 + x1) / 2, wallH / 2, (z0 + z1) / 2, mWhite, G, false); w.rotation.y = -a;
          box(L + 0.08, 0.08, 0.32, (x0 + x1) / 2, wallH + 0.04, (z0 + z1) / 2, mLac, G, false).rotation.y = -a;
          for (let s = 0; s <= L + 0.01; s += 3.2) { const px = x0 + (x1 - x0) * s / L, pz = z0 + (z1 - z0) * s / L;
            box(0.42, wallH + 0.3, 0.42, px, (wallH + 0.3) / 2, pz, mWhite, G, false);
            const bud = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), gold); bud.scale.y = 1.6; bud.position.set(px, wallH + 0.5, pz); G.add(bud); } };
        seg(-15, -20, -15, 22); seg(15, -20, 15, 22); seg(-15, 22, -2.2, 22); seg(2.2, 22, 15, 22); seg(-15, -20, 15, -20); }

      /* ---- THE HALL: its base, walls, door, windows; roofs in three steps; gables with naga and chofa */
      { const cx = 0, cz = (MHALL.z0 + MHALL.z1) / 2, W = MHALL.x1 - MHALL.x0, D = MHALL.z1 - MHALL.z0, T = MHALL.T, top = F + MHALL.H;
        box(W + 0.8, F, D + 0.8, cx, F / 2, cz, mWhite, G, false);                                      // the base
        box(W + 0.86, 0.06, D + 0.86, cx, F - 0.03, cz, gold, G, false);                                // its gilt lip
        for (let i = 0; i < 3; i++) box(3.4, 0.15, 0.4, 0, 0.075 + i * 0.15, MHALL.z1 + 1.2 - i * 0.4, mWhite, G, false);   // the steps
        // the walls: the back, the two sides, and the front in three pieces round the door
        const wall = (w, h, d, x, y, z) => box(w, h, d, x, y, z, mPlaster, G, false);
        wall(W, MHALL.H, T, cx, F + MHALL.H / 2, MHALL.z0 - T / 2);
        wall(T, MHALL.H, D + 2 * T, MHALL.x0 - T / 2, F + MHALL.H / 2, cz);
        wall(T, MHALL.H, D + 2 * T, MHALL.x1 + T / 2, F + MHALL.H / 2, cz);
        const side = (W / 2 - MDOOR.hw);
        wall(side, MHALL.H, T, MHALL.x0 + side / 2, F + MHALL.H / 2, MHALL.z1 + T / 2);
        wall(side, MHALL.H, T, MHALL.x1 - side / 2, F + MHALL.H / 2, MHALL.z1 + T / 2);
        wall(MDOOR.hw * 2, MHALL.H - MDOOR.h, T, 0, F + MDOOR.h + (MHALL.H - MDOOR.h) / 2, MHALL.z1 + T / 2);
        // the door's gilt frame and its pointed crown, outside and in; the two leaves folded back against the wall inside
        for (const zf of [MHALL.z1 + T + 0.01, MHALL.z1 - 0.01]) {
          for (const s of [-1, 1]) box(0.14, MDOOR.h, 0.05, s * (MDOOR.hw + 0.07), F + MDOOR.h / 2, zf, gold, G, false);
          box(MDOOR.hw * 2 + 0.28, 0.14, 0.05, 0, F + MDOOR.h + 0.07, zf, gold, G, false);
          const cr = new THREE.Mesh(new THREE.ShapeGeometry(mCrown(THREE, MDOOR.hw * 2 + 0.5, 1.2)), gold); cr.position.set(0, F + MDOOR.h + 0.14, zf); if (zf < MHALL.z1) cr.rotation.y = Math.PI; G.add(cr);
        }
        for (const s of [-1, 1]) { const leaf = box(MDOOR.hw, MDOOR.h - 0.05, 0.06, s * (MDOOR.hw + MDOOR.hw / 2 + 0.02), F + MDOOR.h / 2, MHALL.z1 - 0.06, mLac, G, false);
          box(MDOOR.hw * 0.7, 0.04, 0.02, leaf.position.x, F + 2.2, MHALL.z1 - 0.1, gold, G, false); box(MDOOR.hw * 0.7, 0.04, 0.02, leaf.position.x, F + 0.9, MHALL.z1 - 0.1, gold, G, false); }
        // windows: framed, crowned, glowing with the sunset from inside (painted, never a light)
        const winAt = [];
        for (const z of [-4.6, -12.4]) for (const s of [-1, 1]) winAt.push({ x: s > 0 ? MHALL.x1 : MHALL.x0, z, s });
        for (const w of winAt) {
          const xi = w.x - w.s * 0.005, xo = w.x + w.s * (T + 0.012);
          const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.0), mWinGlow); glow.position.set(xi, F + 2.0, w.z); glow.rotation.y = w.s > 0 ? -Math.PI / 2 : Math.PI / 2; G.add(glow);
          const dark = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.0), mLacD); dark.position.set(xo, F + 2.0, w.z); dark.rotation.y = w.s > 0 ? Math.PI / 2 : -Math.PI / 2; G.add(dark);
          for (const xx of [xi - w.s * 0.03, xo]) {
            for (const dz of [-1, 1]) box(0.06, 2.12, 0.08, xx, F + 2.0, w.z + dz * 0.64, gold, G, false);
            box(0.06, 0.08, 1.36, xx, F + 0.96, w.z, gold, G, false);
            const cr = new THREE.Mesh(new THREE.ShapeGeometry(mCrown(THREE, 1.5, 0.8)), gold); cr.position.set(xx, F + 3.04, w.z);
            cr.rotation.y = (xx === xo) === (w.s > 0) ? Math.PI / 2 : -Math.PI / 2; G.add(cr);
          }
          mLive.shafts.push({ x: xi, z: w.z, s: w.s });
        }
        // the ceiling: dark teak boards and beams; the interior's dado
        const ce = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mTeak); ce.rotation.x = Math.PI / 2; ce.position.set(cx, top - 0.01, cz); G.add(ce);
        for (let z = MHALL.z0 + 1.6; z < MHALL.z1; z += 2.4) box(W, 0.22, 0.18, cx, top - 0.12, z, mLacD, G, false);
        for (const s of [-1, 1]) { box(0.02, 0.9, D, s * (W / 2 - 0.01), F + 0.45, cz, mLac, G, false); box(0.03, 0.05, D, s * (W / 2 - 0.015), F + 0.92, cz, gold, G, false); }
        box(W, 0.9, 0.02, cx, F + 0.45, MHALL.z0 + 0.01, mLac, G, false);
        // the floor: polished stone; a red runner from the door to the altar
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mFloor); fl.rotation.x = -Math.PI / 2; fl.position.set(cx, F + 0.002, cz); fl.receiveShadow = true; G.add(fl);
        const run = new THREE.Mesh(new THREE.PlaneGeometry(1.4, D - 2.2), mCarpet); run.rotation.x = -Math.PI / 2; run.position.set(0, F + 0.006, cz + 0.6); G.add(run);
        for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.PlaneGeometry(0.06, D - 2.2), gold); e.rotation.x = -Math.PI / 2; e.position.set(s * 0.73, F + 0.007, cz + 0.6); G.add(e); }
        // two rows of red-lacquered columns, gilt bands and lotus capitals
        const capG = new THREE.LatheGeometry([[0.2, 0], [0.24, 0.06], [0.3, 0.16], [0.34, 0.26], [0.36, 0.3]].map(([a, b]) => new THREE.Vector2(a, b)), 12);
        for (const s of [-1, 1]) for (const z of [-5.6, -10.4, -13.8]) {
          const x = s * 2.45;
          cyl(0.2, 0.2, MHALL.H - 0.35, x, F + (MHALL.H - 0.35) / 2, z, mLac, 14, G);
          for (const by of [0.5, 1.4, MHALL.H - 0.8]) cyl(0.215, 0.215, 0.07, x, F + by, z, gold, 14, G);
          const cap = new THREE.Mesh(capG, gold); cap.position.set(x, F + MHALL.H - 0.35, z); G.add(cap);
        }
        // the roofs in three steps, as chapter 2's: the hall's two tiers, then the porch's stepping forward over the steps
        const tileFor = (t0, slope, len) => { const t = t0.clone(); t.repeat.set(slope / 2.8, len / 2.8); t.needsUpdate = true; madeTex.push(t); return M({ map: t, roughness: 0.6 }); };
        const roofPair = (z0, z1, hw, eave, ridge, tt) => {
          const rise = ridge - eave, slope = Math.hypot(rise, hw), ang = Math.atan2(rise, hw), len = z1 - z0, tile = tileFor(tt, slope, len);
          for (const s of [-1, 1]) {
            const p = new THREE.Mesh(new THREE.BoxGeometry(slope, 0.16, len), [gold, gold, tile, mSoffit, gold, gold]);
            p.rotation.z = -s * ang; p.position.set(s * hw / 2, (eave + ridge) / 2 - 0.08 / Math.cos(ang), (z0 + z1) / 2); G.add(p);
          }
          box(0.24, 0.26, len, 0, ridge + 0.06, (z0 + z1) / 2, gold, G, false);
          return { ang };
        };
        const fins = [], finD = new THREE.Object3D();
        const nagaEdge = (x0, y0, x1, y1, z, s) => {
          const L = Math.hypot(x1 - x0, y1 - y0), nx = (y1 - y0) / L * s, ny = Math.abs(x1 - x0) / L, th = Math.atan2(-nx, ny);
          for (let d = 0.35; d < L - 0.2; d += 0.32) { const k = d / L;
            finD.position.set(x0 + (x1 - x0) * k + nx * 0.1, y0 + (y1 - y0) * k + ny * 0.1, z); finD.rotation.set(0, 0, th + s * 0.35); finD.scale.set(1, 1, 0.35); finD.updateMatrix(); fins.push(finD.matrix.clone()); }
          const g = new THREE.Group(); g.position.set(x0 + s * 0.05, y0 + 0.02, z); G.add(g);
          g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(s * 0.16, 0.06, 0), new THREE.Vector3(s * 0.24, 0.26, 0), new THREE.Vector3(s * 0.2, 0.44, 0)]), 10, 0.05, 6, false), gold));
          const hd = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), gold); hd.scale.set(1.3, 0.85, 0.8); hd.position.set(s * 0.25, 0.47, 0); g.add(hd);
          for (let c = 0; c < 3; c++) { const cr = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.14 - c * 0.02, 5), gold); cr.position.set(s * (0.2 - c * 0.05), 0.56 - c * 0.02, 0); cr.rotation.z = s * (0.3 + c * 0.25); g.add(cr); }
          g.scale.setScalar(1.6);
        };
        const gableFront = (z, hw, eave, ridge) => {
          const rise = ridge - eave, ang = Math.atan2(rise, hw), slope = Math.hypot(rise, hw);
          const carve = M({ map: tex(makeMGable(THREE, cnv, hw * 2, rise)), roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide });
          const tg = new THREE.ShapeGeometry(mTri(THREE, hw * 1.9, rise * 0.95)), tu = tg.attributes.uv, tp = tg.attributes.position;
          for (let i = 0; i < tu.count; i++) tu.setXY(i, tp.getX(i) / (hw * 1.9) + 0.5, tp.getY(i) / (rise * 0.95));
          const tri = new THREE.Mesh(tg, carve); tri.position.set(0, eave, z); G.add(tri);
          box(hw * 1.9, 0.26, 0.14, 0, eave + 0.05, z + 0.05, gold, G, false);
          box(hw * 1.9, 0.12, 0.16, 0, eave + 0.24, z + 0.06, mLac, G, false);
          for (const s of [-1, 1]) { const b = box(slope + 0.35, 0.22, 0.12, s * hw / 2, (eave + ridge) / 2 + 0.1, z + 0.06, gold, G, false); b.rotation.z = -s * ang; nagaEdge(s * (hw + 0.1), eave + 0.05, 0, ridge + 0.15, z + 0.08, s); }
          const cf = []; for (let i = 0; i <= 10; i++) { const k = i / 10; cf.push(new THREE.Vector3(0, ridge + k * 1.3, z + k * k * 0.75)); }
          G.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cf), 16, 0.08, 6, false), gold));
        };
        const RW = W + 2 * T, WT = top;
        const A = { hw: RW / 2 + 1.2, ridge: 12.4, z0: MHALL.z0 - T - 0.9, z1: MHALL.z1 + T + 0.9 };
        A.eave = (WT + 0.08 - 1.2 * A.ridge / A.hw) / (1 - 1.2 / A.hw);
        const lowerY = (d) => A.eave + (A.hw - d) * (A.ridge - A.eave) / A.hw;
        const B = { hw: A.hw - 1.5, ridge: 14.6, z0: A.z0 + 1.6, z1: A.z1 - 1.6 }; B.eave = lowerY(B.hw) + 0.6;
        roofPair(A.z0, A.z1, A.hw, A.eave, A.ridge, tTile);
        const rB = roofPair(B.z0, B.z1, B.hw, B.eave, B.ridge, tTile2);
        for (const s of [-1, 1]) { const dx = B.hw - 0.45, y0 = lowerY(dx) - 0.15, y1 = B.eave + 0.45 * Math.tan(rB.ang) - 0.1;
          box(0.12, y1 - y0, B.z1 - B.z0 - 0.4, s * dx, (y0 + y1) / 2, (B.z0 + B.z1) / 2, mWhite, G, false); }
        gableFront(A.z1, A.hw, A.eave, A.ridge); gableFront(B.z1, B.hw, B.eave, B.ridge);
        for (const t2 of [A, B]) { const tri = new THREE.Mesh(new THREE.ShapeGeometry(mTri(THREE, t2.hw * 1.9, (t2.ridge - t2.eave) * 0.95)), gold); tri.position.set(0, t2.eave, t2.z0); tri.rotation.y = Math.PI; G.add(tri); }
        // the porch: its own roof stepping forward over the steps, on two white pillars and a lacquered beam
        const P = { hw: 3.6, eave: 4.3, ridge: 6.9, z0: MHALL.z1 + T, z1: MHALL.z1 + 2.2 };
        roofPair(P.z0, P.z1, P.hw, P.eave, P.ridge, tTile); gableFront(P.z1, P.hw, P.eave, P.ridge);
        for (const s of [-1, 1]) { const px = s * 2.7, pz = MHALL.z1 + 1.9;
          box(0.62, 0.3, 0.62, px, 0.15, pz, mWhite, G, false); box(0.4, 4.0, 0.4, px, 0.3 + 2.0, pz, mWhite, G, false);
          for (const by of [0.7, 2.4, 3.9]) box(0.43, 0.07, 0.43, px, by, pz, gold, G, false);
          const cap = new THREE.Mesh(capG, gold); cap.scale.setScalar(1.05); cap.position.set(px, 4.25, pz); G.add(cap); }
        box(6.2, 0.3, 0.36, 0, 4.5, MHALL.z1 + 1.9, mLac, G, false);
        { const bladeIM = new THREE.InstancedMesh(new THREE.ConeGeometry(0.075, 0.24, 3), gold, fins.length);
          fins.forEach((m, i) => bladeIM.setMatrixAt(i, m)); bladeIM.instanceMatrix.needsUpdate = true; bladeIM.computeBoundingSphere(); G.add(bladeIM); }
        // little bells under the eaves
        { const hang = []; for (const s of [-1, 1]) for (let z = A.z1 - 0.6; z > A.z0 + 0.5; z -= 1.6) hang.push([s * (A.hw - 0.05), A.eave - 0.08, z]);
          const bellG = new THREE.LatheGeometry([[0, 0.09], [0.005, 0.09], [0.005, 0.0], [0.03, -0.005], [0.045, -0.04], [0.06, -0.1], [0.064, -0.11], [0, -0.11]].map(([a, b]) => new THREE.Vector2(a, b)), 10);
          const im = new THREE.InstancedMesh(bellG, gold, hang.length), d = new THREE.Object3D();
          hang.forEach(([x, y, z], i) => { d.position.set(x, y, z); d.rotation.set(0, i * 0.7, (hash(i, 77) - 0.5) * 0.12); d.scale.setScalar(1.6); d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
          im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); G.add(im); }
      }

      /* ---- inside: the altar, the Buddha, candles, flowers, incense; the monk's dais; the box; the bowl and vessel */
      { // the Buddha's altar: a red-and-gold screen on the back wall, three stepped tiers
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.2), M({ map: tScreen, roughness: 0.55, metalness: 0.15 })); scr.position.set(0, F + 2.2, MHALL.z0 + 0.03); G.add(scr);
        for (let i = 0; i < 3; i++) { const w = MALT.w - i * 0.6, d = MALT.d - i * 0.3, h = 0.42;
          box(w, h, d, 0, F + h / 2 + i * h, MALT.z - 0.15 + i * 0.15, i % 2 ? mLac : gold, G, false);
          box(w + 0.04, 0.03, d + 0.04, 0, F + (i + 1) * h, MALT.z - 0.15 + i * 0.15, gold, G, false); }
        const altTop = F + 3 * 0.42;
        thai('buddha', 0, altTop, MALT.z + 0.15, { s: 4.0, hd: true, hdAt: 2.5, parent: G, cast: false });
        for (const s of [-1, 1]) {
          thai('candle', s * 0.9, F + 2 * 0.42, MALT.z + 0.05, { parent: G, s: 1.4 });
          thai('orchid', s * 1.35, F + 0.42, MALT.z - 0.2, { parent: G, s: 1.3 });
          thai('lotusbowl', s * 0.55, F + 2 * 0.42, MALT.z + 0.1, { parent: G, s: 0.8 });
        }
        thai('incense', 0, F + 2 * 0.42, MALT.z + 0.3, { parent: G, s: 1.0 });
        // the flames on the altar and the dais, and the incense's smoke (painted; never a light)
        /* (CP13, the counter's vision review: the dais flame stood in the candle's wax. Measured off the kit's candle: a
           candlestick to its dish at 0.23, the taper to 0.36, its tip to 0.411 at s 1 — so each flame is put on its own
           candle's tip, 0.41 × its scale, where chapter 4's numbers had them 0.11 and 0.23 m down in the wax) */
        const TIP = 0.41;
        for (const [x, y, z] of [[-0.9, F + 2 * 0.42 + TIP * 1.4, MALT.z + 0.05], [0.9, F + 2 * 0.42 + TIP * 1.4, MALT.z + 0.05], [MDAIS.x - 0.55, F + MDAIS.h + TIP * 0.9, MDAIS.z + 1.0]]) {
          const fm = new THREE.SpriteMaterial({ map: tFlame, color: 0xffd090, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(fm);
          const fl = new THREE.Sprite(fm); fl.scale.set(0.05, 0.11, 1); fl.position.set(x, y, z); G.add(fl);
          const hm = new THREE.SpriteMaterial({ map: tGlow, color: 0xff9a40, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(hm);
          const halo = new THREE.Sprite(hm); halo.scale.set(0.5, 0.5, 1); halo.position.set(x, y, z); G.add(halo);
          mLive.flames.push({ fl, halo, k: Math.random() * 6, y });
        }
        for (let i = 0; i < 6; i++) { const m = new THREE.SpriteMaterial({ map: tSmoke, color: 0xe8e0d8, transparent: true, opacity: 0, depthWrite: false }); mats.push(m);
          const sp = new THREE.Sprite(m); G.add(sp); mLive.smoke.push({ sp, t: i / 6, k: i * 1.7 }); }
        mLive.smokeAt = new THREE.Vector3(0, F + 2 * 0.42 + 0.3, MALT.z + 0.3);

        // the monk's dais: carpeted, gilt-edged, its back panel on the wall; a backrest cushion; a phan of flowers
        const dx = MDAIS.x, dz = MDAIS.z, dw = MDAIS.w, dd = MDAIS.d, dh = MDAIS.h;
        box(dw, dh, dd, dx, F + dh / 2, dz, mLac, G, false);
        box(dw + 0.04, 0.04, dd + 0.04, dx, F + dh, dz, gold, G, false);
        const top = new THREE.Mesh(new THREE.PlaneGeometry(dw - 0.1, dd - 0.1), mCarpet); top.rotation.x = -Math.PI / 2; top.position.set(dx, F + dh + 0.022, dz); G.add(top);
        /* (CP13, the counter's vision review: at x1 − 0.03 the panel lay IN the face of the dado's gold strip, which runs the
           wall's length at F + 0.92 — a dashed gold line flickered across it behind the monk; 1.5 cm in front of it now. It
           is chapter 4's merit film's panel too, the flicker Chad named there) */
        const panel = new THREE.Mesh(new THREE.PlaneGeometry(dd, 2.6), M({ map: tScreen, roughness: 0.55, metalness: 0.15 })); panel.position.set(MHALL.x1 - 0.045, F + dh + 1.3, dz); panel.rotation.y = -Math.PI / 2; G.add(panel);
        thai('cushtri', MHALL.x1 - 0.32, F + dh, dz, { parent: G, ry: -Math.PI / 2, s: 1.0 });
        thai('phan', dx - 0.55, F + dh, dz - 0.95, { parent: G, s: 0.9 });
        thai('candle', dx - 0.55, F + dh, dz + 1.0, { parent: G, s: 0.9 });
        thai('reedmat', MKNEEL.x - 0.05, F, MKNEEL.z, { parent: G, ry: Math.PI / 2, s: 1.0 });
        // a ceremonial fan (talapat) standing in its holder beside him: a gilt-rimmed leaf on a lacquered pole
        { const fan = new THREE.Group(); fan.position.set(dx + 0.15, F + dh, dz - 0.95); G.add(fan);
          cyl(0.012, 0.012, 1.5, 0, 0.75, 0, mLacD, 8, fan);
          const leaf = new THREE.Mesh(new THREE.CircleGeometry(0.26, 24), M({ color: 0x8a1810, roughness: 0.6, side: THREE.DoubleSide })); leaf.scale.y = 1.25; leaf.position.y = 1.2; leaf.rotation.y = -Math.PI / 2; fan.add(leaf);
          const rim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.012, 6, 32), gold); rim.scale.y = 1.25; rim.position.y = 1.2; rim.rotation.y = -Math.PI / 2; fan.add(rim); }

        // the donation box by the door: a lacquered stand, a teak box with its slot and its sign
        { const g = new THREE.Group(); g.position.set(MBOX.x, F, MBOX.z); G.add(g);
          box(0.72, 0.74, 0.5, 0, 0.37, 0, mLac, g, false); box(0.76, 0.03, 0.54, 0, 0.75, 0, gold, g, false);
          box(0.56, 0.44, 0.38, 0, 0.77 + 0.22, 0, mTeak, g, false);
          const fr = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.42), M({ map: tBox, roughness: 0.6 })); fr.position.set(0, 0.99, 0.191); g.add(fr);
          box(0.58, 0.02, 0.4, 0, 1.22, 0, mTeak, g, false);                               // the lid, teak
          for (const [w, d, x, z] of [[0.6, 0.016, 0, 0.2], [0.6, 0.016, 0, -0.2], [0.016, 0.4, 0.29, 0], [0.016, 0.4, -0.29, 0]]) box(w, 0.024, d, x, 1.221, z, gold, g, false);   // its gilt edge
          box(0.30, 0.004, 0.064, 0, 1.232, 0, gold, g, false);                               // the brass slot plate
          const slot = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.012), matDark); slot.rotation.x = -Math.PI / 2; slot.position.set(0, 1.2345, 0); g.add(slot); }   // the slot, flush (CP6: a raised black bar read as a block on the lid)
        // the envelope in the box's slot (the insert) and his own (the hand): the same drawn front
        { const mE = M({ map: tEnv, roughness: 0.85 }), mEb = M({ color: 0xf2ede0, roughness: 0.9 });
          const mk = () => { const e = new THREE.Group();
            const f = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.095), mE); f.position.z = 0.0011; e.add(f);
            const b = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.095, 0.002), mEb); e.add(b);
            return e; };
          mLive.envelope = mk(); mLive.envelope.visible = false;                         // his, for kit.hold
          const ins = mk(); ins.rotation.set(0, 0, 0); ins.position.set(MBOX.x, F + 1.235 + 0.05, MBOX.z); ins.visible = false; G.add(ins); mLive.envIn = ins;
          owned.push({ dispose: () => mLive.envelope.traverse(o => { if (o.geometry) o.geometry.dispose(); }) }); }
        // the silver bowl and the brass vessel for kruat nam, on the floor before his knees
        { const bowl = new THREE.Group(); bowl.position.set(MBOWL.x, F, MBOWL.z); G.add(bowl);
          const prof = [[0.0, 0.0], [0.05, 0.0], [0.055, 0.012], [0.075, 0.03], [0.088, 0.055], [0.094, 0.075], [0.098, 0.082], [0.094, 0.082], [0.088, 0.074], [0.08, 0.05], [0.06, 0.026], [0.0, 0.016]];
          const bg = new THREE.LatheGeometry(prof.map(([a, b]) => new THREE.Vector2(a, b)), 40);
          const b = new THREE.Mesh(bg, mSilver); bowl.add(b);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.096, 0.003, 6, 40), mSilver); ring.rotation.x = Math.PI / 2; ring.position.y = 0.082; bowl.add(ring);
          // its water: a disc whose level rises as it fills (mTick), with the ripples on it
          const wm = new THREE.MeshStandardMaterial({ color: 0x9fb6c0, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.72 }); wm.userData.placeOff = 1; mats.push(wm);
          const water = new THREE.Mesh(new THREE.CircleGeometry(0.08, 32), wm); water.rotation.x = -Math.PI / 2; water.position.y = 0.022; water.visible = false; bowl.add(water);
          mLive.water = water; mLive.bowl = bowl;
          for (let i = 0; i < 5; i++) { const rm = new THREE.MeshBasicMaterial({ map: tRip, transparent: true, opacity: 0, depthWrite: false, color: 0xfff4e8 }); mats.push(rm);
            const r = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.05), rm); r.rotation.x = -Math.PI / 2; r.position.y = 0.0225; bowl.add(r); mLive.ripples.push({ r, t: i / 5 }); }
          // the vessel: a small brass kendi — round body, a neck, a spout — held from above the frame, tipping
          const v = new THREE.Group(); G.add(v); mLive.vessel = v;
          const vb = new THREE.LatheGeometry([[0, 0], [0.035, 0.002], [0.055, 0.02], [0.062, 0.05], [0.055, 0.08], [0.03, 0.1], [0.018, 0.115], [0.02, 0.15], [0.026, 0.158], [0.0, 0.158]].map(([a, b]) => new THREE.Vector2(a, b)), 28);
          const body = new THREE.Mesh(vb, mBrass); v.add(body);
          const sp = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.04, 0.05, 0), new THREE.Vector3(0.08, 0.07, 0), new THREE.Vector3(0.11, 0.095, 0)]), 8, 0.007, 8, false), mBrass); v.add(sp);
          v.userData.spout = new THREE.Vector3(0.112, 0.096, 0);
          v.visible = false; }
        // the water itself: a thin stream (a tube re-shaped every frame from the spout to the surface) with its flow
        { const sm = new THREE.MeshBasicMaterial({ map: tStream, color: 0xe8f4ff, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide }); mats.push(sm);
          tStream.wrapS = tStream.wrapT = THREE.RepeatWrapping;
          mLive.streamMat = sm; mLive.streamGeo = null;
          const st = new THREE.Mesh(new THREE.BufferGeometry(), sm); st.visible = false; st.frustumCulled = false; G.add(st); mLive.stream = st;
          for (let i = 0; i < 10; i++) { const gm = new THREE.SpriteMaterial({ map: tGlow, color: 0xfff0d8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(gm);
            const s = new THREE.Sprite(gm); s.scale.set(0.012, 0.012, 1); s.visible = false; G.add(s); mLive.drops.push({ s, t: i / 10 }); } }
        // light through the west windows: slanted shafts of the sunset, dust turning in them (painted)
        for (const w of mLive.shafts) {
          if (w.s > 0) continue;
          const shm = new THREE.MeshBasicMaterial({ map: tex(makeMShaft(THREE, cnv)), color: 0xffc890, transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }); mats.push(shm);
          const sh = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.3), shm);
          sh.position.set(w.x + 2.3, F + 1.25, w.z + 0.9); sh.rotation.set(0, -0.62, -0.42); G.add(sh); w.mesh = sh;
        }
      }

      /* ---- the courtyard: the bell in its pavilion, the bodhi on its plinth, lamps, a spirit house, plants */
      { // the bell pavilion: four red posts, a small two-step roof, the bronze bell hanging with its striker
        const g = new THREE.Group(); g.position.set(MBELL.x, 0, MBELL.z); g.rotation.y = 0.5; G.add(g);
        box(2.6, 0.3, 2.6, 0, 0.15, 0, mWhite, g, false);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) { cyl(0.09, 0.09, 2.9, sx * 1.05, 0.3 + 1.45, sz * 1.05, mLac, 10, g); cyl(0.1, 0.1, 0.06, sx * 1.05, 0.9, sz * 1.05, gold, 10, g); }
        box(2.5, 0.16, 2.5, 0, 3.25, 0, mLac, g, false);
        const roof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.2, 4, 1), M({ map: tTile, roughness: 0.6 })); roof.rotation.y = Math.PI / 4; roof.position.y = 3.95; g.add(roof);
        const roof2 = new THREE.Mesh(new THREE.ConeGeometry(1.1, 0.9, 4, 1), M({ map: tTile2, roughness: 0.6 })); roof2.rotation.y = Math.PI / 4; roof2.position.y = 4.75; g.add(roof2);
        const fin = new THREE.Mesh(new THREE.ConeGeometry(0.08, 1.0, 8), gold); fin.position.y = 5.6; g.add(fin);
        const swing = new THREE.Group(); swing.position.set(0, 3.15, 0); g.add(swing);
        cyl(0.012, 0.012, 0.4, 0, -0.2, 0, mLacD, 6, swing);
        const bg = new THREE.LatheGeometry([[0, 0.0], [0.04, 0.0], [0.07, -0.03], [0.12, -0.2], [0.17, -0.45], [0.22, -0.62], [0.24, -0.66], [0.0, -0.66]].map(([a, b]) => new THREE.Vector2(a, b)), 28);
        const bell = new THREE.Mesh(bg, M({ color: 0x8a6a34, roughness: 0.35, metalness: 0.8 })); bell.position.y = -0.4; swing.add(bell);
        mLive.bell = { swing, t: -9 };
        const striker = cyl(0.05, 0.05, 1.0, 0.5, 2.3, 0, mTeak, 8, g); striker.rotation.z = Math.PI / 2;
      }
      { // the bodhi's plinth: a white ring wall with a gilt lip, earth inside; the cloth round the trunk once it lands
        const t = MTREE;
        const ringO = new THREE.Mesh(new THREE.CylinderGeometry(t.r, t.r, t.h, 40, 1, true), mWhite); ringO.position.set(t.x, t.h / 2, t.z); G.add(ringO);
        const lip = new THREE.Mesh(new THREE.TorusGeometry(t.r, 0.06, 6, 48), gold); lip.rotation.x = Math.PI / 2; lip.position.set(t.x, t.h, t.z); G.add(lip);
        const earth = new THREE.Mesh(new THREE.CircleGeometry(t.r - 0.03, 40), mEarth); earth.rotation.x = -Math.PI / 2; earth.position.set(t.x, t.h - 0.02, t.z); G.add(earth);
        // the wet patch the water makes (a darker, glossier disc that grows), and the bowl that pours it (the insert)
        const wm = new THREE.MeshStandardMaterial({ color: 0x1c120a, roughness: 0.25, transparent: true, opacity: 0, depthWrite: false, alphaMap: tex(makeMWet(THREE, cnv)) }); mats.push(wm);
        const wet = new THREE.Mesh(new THREE.CircleGeometry(0.34, 28), wm); wet.rotation.x = -Math.PI / 2; wet.position.set(t.x - 0.62, t.h - 0.012, t.z + 0.42); G.add(wet); mLive.wet = wet;
        const b2 = mLive.bowl.clone(true); b2.visible = false; G.add(b2); mLive.bowl2 = b2;
        b2.traverse(o => { if (o === b2) return; if (o.material && o.material.transparent) o.visible = false; });   // (its own water hidden: the stream leaves it)
        // fallen bodhi leaves on the earth, lying flat, one instanced mesh (CP6: drawn roots, thick or thin, read as worms
        // and as cut cigars at the insert's distance; a planter under a bodhi has its leaves, not its roots, on show)
        { const lm = new THREE.MeshStandardMaterial({ map: tPetal, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85 }); mats.push(lm);
          const LN = 70, leaves = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.075, 0.095), lm, LN);
          const lmx = new THREE.Matrix4(), lq = new THREE.Quaternion(), le = new THREE.Euler(), lc = new THREE.Color();
          for (let i = 0; i < LN; i++) {
            const a = hash(i, 51) * Math.PI * 2, rr = 0.35 + Math.sqrt(hash(i, 53)) * (t.r - 0.45);
            le.set(-Math.PI / 2 + (hash(i, 55) - 0.5) * 0.25, 0, hash(i, 57) * Math.PI * 2, 'XZY'); lq.setFromEuler(le);
            const s = 0.75 + hash(i, 59) * 0.5;
            lmx.compose(new THREE.Vector3(t.x + Math.cos(a) * rr, t.h - 0.016 + hash(i, 61) * 0.004, t.z + Math.sin(a) * rr), lq, new THREE.Vector3(s, s, s));
            leaves.setMatrixAt(i, lmx);
            leaves.setColorAt(i, lc.set([0xb8a060, 0x8a6a3a, 0xc8b070, 0x7a8a40, 0x9a7a44][i % 5]));
          }
          leaves.receiveShadow = true; leaves.computeBoundingSphere(); G.add(leaves); }
        // the warm glow the light is born in, on the wet earth (painted, additive)
        { const gg = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: tGlow, color: 0xffd8a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
          mats.push(gg.material); gg.rotation.x = -Math.PI / 2; gg.position.set(t.x - 0.62, t.h - 0.004, t.z + 0.42); gg.visible = false; G.add(gg); mLive.groundGlow = gg; }
        // bodhi leaves let go by the breeze (CP6: frangipani petals drew as white stars against the dusk), and the
        // light that rises from the water
        for (let i = 0; i < 18; i++) { const pm = new THREE.SpriteMaterial({ map: tPetal, color: [0xffffff, 0xe8e0a0, 0xc8d890][i % 3], transparent: true, opacity: 0, depthWrite: false }); mats.push(pm);
          const s = new THREE.Sprite(pm); s.visible = false; G.add(s); mLive.petals.push({ s, i }); }
        const mm = new THREE.SpriteMaterial({ map: tGlow, color: 0xfff6e0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); mats.push(mm);
        mLive.mote = new THREE.Sprite(mm); mLive.mote.visible = false; G.add(mLive.mote);
        const hm = new THREE.SpriteMaterial({ map: tGlow, color: 0xffd8a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); mats.push(hm);
        mLive.moteHalo = new THREE.Sprite(hm); mLive.moteHalo.visible = false; G.add(mLive.moteHalo);
        for (let i = 0; i < 14; i++) { const tm = new THREE.SpriteMaterial({ map: tGlow, color: 0xfff0d0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }); mats.push(tm);
          const s = new THREE.Sprite(tm); s.visible = false; G.add(s); mLive.trail.push({ s, i }); }
      }
      // lamps along the path (warm, just lit: painted), a spirit house, potted plants and the kit's pieces
      for (const [x, z] of [[-2.6, 8], [2.6, 8], [-2.6, 14], [2.6, 14], [-2.6, 20], [2.6, 20]]) {
        cyl(0.05, 0.07, 2.4, x, 1.2, z, mLacD, 8, G);
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), new THREE.MeshBasicMaterial({ color: 0xffd8a0, fog: false })); mats.push(lamp.material); lamp.position.set(x, 2.5, z); G.add(lamp);
        const hm = new THREE.SpriteMaterial({ map: tGlow, color: 0xffb060, transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(hm);
        const h = new THREE.Sprite(hm); h.scale.set(1.3, 1.3, 1); h.position.set(x, 2.5, z); G.add(h);
      }
      thai('spirit', -11.5, 0, 14.5, { parent: G, ry: Math.PI / 2, s: 1.2 });
      for (const [x, z, k, s] of [[-4.2, 0.4, 'lotusbowl', 1.4], [4.2, 0.4, 'lotusbowl', 1.4], [-7.6, -1.5, 'travpalm', 1.6], [7.6, -1.5, 'travpalm', 1.6], [12.5, 15, 'banana', 1.5], [-12.6, 9, 'fern', 1.6], [6.6, 13.5, 'urnclay', 1.3], [-6.4, 13.2, 'waterjar', 1.2]])
        thai(k, x, 0, z, { parent: G, s, ry: hash(x, z) * 6 });
      // a small white chedi on the west, its spire gilt
      { const cg = new THREE.Group(); cg.position.set(-11.5, 0, -10); G.add(cg);
        for (let i = 0; i < 4; i++) box(3.2 - i * 0.7, 0.5, 3.2 - i * 0.7, 0, 0.25 + i * 0.5, 0, mWhite, cg, false);
        const bell = new THREE.Mesh(new THREE.SphereGeometry(0.9, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), mWhite); bell.scale.y = 1.4; bell.position.y = 2.0; cg.add(bell);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.32, 3.4, 16), gold); spire.position.y = 4.9; cg.add(spire);
        for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.3 - i * 0.04, 0.04, 6, 16), gold); r.rotation.x = Math.PI / 2; r.position.y = 3.4 + i * 0.22; cg.add(r); } }
      // trees: the bodhi itself (always — the film is built on its roots), and the city's trees beyond the wall
      if (plantTrees) {
        treeStands.push(plantTrees(G, [{ x: MTREE.x, y: MTREE.h - 0.02, z: MTREE.z, h: 12.5, always: true, kind: 0 }], { seed: 271, tint: 0xf0c8a0, shadow: false }));
        /* (v24.7: the fifth stood at [-20, 6], 2.4 m from ending D's walk to the oak — by photograph its trunk filled half a
           desktop's frame) */
        treeStands.push(plantTrees(G, [[-13, 18], [13, 19], [-13.4, -4], [13.6, -6], [-17.5, 11.5], [20, 8], [-24, -14], [22, -20], [-6, 30], [8, 32], [-30, 24], [30, 26], [0, -30], [-16, -32], [16, -30]]
          .map(([x, z], i) => ({ x, z, h: 7 + (i % 4) * 1.4 })), { seed: 277, tint: 0xd8b090, lowKeep: 0.6 }));
      }
      // the city beyond: HDB blocks round the temple, their windows coming on (chapter 3's estate recipe, the game's block)
      parseOnce('hdb').then(gl => {
        if (!alive) return;
        const est = new THREE.Group(); G.add(est);
        for (const [x, z, ry] of [[-46, -62, 0.2], [-8, -78, -0.1], [34, -66, 0.35], [70, -30, 1.4], [-74, -18, -1.3], [62, 40, 0.9], [-60, 52, -0.6], [10, 92, 0.05]]) {
          const b = gl.scene.clone(true); b.scale.setScalar(0.001); b.rotation.y = ry; b.updateMatrixWorld(true);
          const bb = new THREE.Box3().setFromObject(b); b.position.set(x - (bb.min.x + bb.max.x) / 2, -bb.min.y, z - (bb.min.z + bb.max.z) / 2); est.add(b);
        }
        est.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
        mLive.estate = est; est.visible = !mLive.gardenOn;          // (v24.8: never behind ending D's garden — gardenSet)
      }).catch(err => { console.warn('hdb failed to load', err); ctx.loadFail && ctx.loadFail('hdb', err); });

      /* ---- (v24.7) THE GARDEN, ending D's morning (OAK, PLAT, KN2, GB, ROOT, above): the great oak on the grass outside
         the west wall and a grove of the kit's other trees round it, the monk's low teak platform in its shade, his reed
         mat and the young man's, the bare earth under the crown with its fallen leaves, mist lying on the grass and
         standing between the trees, the sun's shafts slanting through the crown, and a morning sky of its own. One group,
         shown only while ending D is there (gardenSet): the chapter's curtain draws it once, forced visible, so nothing in
         it compiles or uploads on screen (v14.15/v15.1). Like all of World M, it casts no shadow */
      { const GG = new THREE.Group(); GG.visible = false; G.add(GG); mLive.garden = GG;
        // the morning sky (the hall's dome is chapter 4's sunset)
        { const sm = new THREE.Mesh(new THREE.SphereGeometry(137.5, 48, 24), new THREE.MeshBasicMaterial({ map: tex(makeMSkyMorn(THREE, cnv)), side: THREE.BackSide, fog: false, depthWrite: false }));
          mats.push(sm.material); sm.renderOrder = -5; sm.frustumCulled = false; GG.add(sm); }
        // the oak (the kit's tree2 on its own seed — ×1.049 of `h`, so 15.7 m, and all but upright) and the grove round it
        if (plantTrees) {
          treeStands.push(plantTrees(GG, [{ x: OAK.x, y: -0.02, z: OAK.z, h: OAK.h, ry: OAK.ry, always: true, kind: 1 }], { seed: 303, tint: 0xece6d4, shadow: false }));
          treeStands.push(plantTrees(GG, [[-41, -6, 11], [-44, 6, 12], [-39, 17, 10], [-32, 18.5, 9], [-36, -15, 10], [-48, -1, 13], [-51, 13, 12], [-42, 27, 11], [-33, -24, 11], [-46, -16, 12]]
            .map(([x, z, h]) => ({ x, z, h })), { seed: 313, tint: 0xd6d8c8, lowKeep: 0.6 }));
        }
        // the bare earth under the crown, soft at its rim, and the fallen leaves on it
        { const tE = tex(makeMEarth(THREE, cnv)); tE.repeat.set(5, 5);
          const em = new THREE.MeshStandardMaterial({ map: tE, color: 0x9a8a72, roughness: 1, transparent: true, depthWrite: false, alphaMap: tex(makeMWet(THREE, cnv)) }); mats.push(em);
          const e = new THREE.Mesh(new THREE.CircleGeometry(5.6, 48), em); e.rotation.x = -Math.PI / 2; e.position.set(OAK.x + 0.6, -0.016, OAK.z + 0.3); GG.add(e);
          const lm = new THREE.MeshStandardMaterial({ map: tPetal, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85 }); mats.push(lm);
          const LN = 170, lv = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.075, 0.095), lm, LN);
          const lmx = new THREE.Matrix4(), lq = new THREE.Quaternion(), le = new THREE.Euler(), lc = new THREE.Color();
          for (let i = 0; i < LN; i++) {
            const a = hash(i, 71) * Math.PI * 2, rr = 1.0 + Math.sqrt(hash(i, 73)) * 5.6;
            const x = OAK.x + Math.cos(a) * rr; let z = OAK.z + Math.sin(a) * rr;
            if (x > PLAT.x - PLAT.w / 2 - 0.1 && x < KN2.x + 0.6 && Math.abs(z - OAK.z) < 1.2) z += (z < OAK.z ? -1 : 1) * 1.3;   // (none under the platform or his mat)
            le.set(-Math.PI / 2 + (hash(i, 75) - 0.5) * 0.3, 0, hash(i, 77) * Math.PI * 2, 'XZY'); lq.setFromEuler(le);
            const s = 0.8 + hash(i, 79) * 0.5;
            lmx.compose(new THREE.Vector3(x, -0.012 + hash(i, 81) * 0.004, z), lq, new THREE.Vector3(s, s, s));
            lv.setMatrixAt(i, lmx); lv.setColorAt(i, lc.set([0xa88a50, 0x7a6438, 0xb89a58, 0x6a7a38, 0x8a6a3a][i % 5]));
          }
          lv.computeBoundingSphere(); GG.add(lv); }
        // the monk's platform: teak boards on four legs, an apron round it, a reed mat on it (his cushion is his own group's)
        { const P = new THREE.Group(); P.position.set(PLAT.x, 0, PLAT.z); GG.add(P);
          const mT = M({ color: 0x5c3a22, roughness: 0.6 }), mT2 = M({ color: 0x4a2e1a, roughness: 0.66 });
          const nb = 6, bw = PLAT.d / nb;
          for (let k = 0; k < nb; k++) box(PLAT.w, 0.05, bw - 0.008, 0, PLAT.top - 0.025, -PLAT.d / 2 + bw * (k + 0.5), k % 2 ? mT : mT2, P, false);
          for (const s of [-1, 1]) { box(PLAT.w, 0.09, 0.04, 0, PLAT.top - 0.095, s * (PLAT.d / 2 - 0.02), mT2, P, false); box(0.04, 0.09, PLAT.d, s * (PLAT.w / 2 - 0.02), PLAT.top - 0.095, 0, mT2, P, false); }
          for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.08, PLAT.top - 0.05, 0.08, sx * (PLAT.w / 2 - 0.08), (PLAT.top - 0.05) / 2, sz * (PLAT.d / 2 - 0.08), mT2, P, false);
          box(1.0, 0.008, 1.3, -0.08, PLAT.top + 0.004, 0, M({ map: tex(makeWeaveT(THREE, cnv, '#b89c62', 5411)), roughness: 0.95 }), P, false);
          /* his alms bowl beside him, in the knitted saffron cover a monk carries it in, its black lacquer lid showing at the
             top with a brass knob, the strap slack on the mat; and a folded saffron cloth (by photograph: a bare black
             sphere in the corner of a phone's frame read as a bowling ball) */
          { const bg = new THREE.Group(); bg.position.set(-0.22, PLAT.top - 0.004, PLAT.d / 2 - 0.3); bg.scale.y = 0.84; P.add(bg);
            const kn = M({ map: tex(makeWeaveT(THREE, cnv, '#c06a1c', 5417)), roughness: 0.92 });
            const cv = new THREE.Mesh(new THREE.SphereGeometry(0.12, 22, 14, 0, Math.PI * 2, 0.6, Math.PI - 0.6), kn); cv.position.y = 0.12; bg.add(cv);
            const lid = new THREE.Mesh(new THREE.SphereGeometry(0.118, 22, 6, 0, Math.PI * 2, 0, 0.64), M({ color: 0x1c1814, roughness: 0.22 }));
            lid.position.y = 0.12; bg.add(lid);
            const rim = new THREE.Mesh(new THREE.TorusGeometry(0.0675, 0.008, 6, 28), M({ color: 0x9a4e14, roughness: 0.9 }));
            rim.rotation.x = Math.PI / 2; rim.position.y = 0.12 + 0.12 * Math.cos(0.6); bg.add(rim);   // the cover's drawn mouth round the lid
            const nob = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), gold); nob.position.y = 0.243; bg.add(nob);
            const st = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.006, 5, 24, Math.PI * 1.3), M({ color: 0x9a4e14, roughness: 0.9 }));
            st.rotation.set(-Math.PI / 2, 0, 0.4); st.scale.set(1, 1.6, 1); st.position.set(0.19, 0.009, 0.02); bg.add(st); }
          box(0.3, 0.05, 0.22, -0.22, PLAT.top + 0.033, -PLAT.d / 2 + 0.28, mSaffron, P, false);
        }
        // his own mat on the grass before it, ferns at the trunk (by photograph: a water jar at the platform's foot stood a metre
        // in front of the lens in the shot round the roots, and in the middle of the first — it went)
        box(1.15, 0.008, 0.8, KN2.x - 0.25, 0.004, KN2.z, M({ map: tex(makeWeaveT(THREE, cnv, '#c4a86a', 5413)), roughness: 0.95 }), GG, false);
        thai('fern', OAK.x - 1.6, 0, OAK.z - 2.6, { parent: GG, s: 1.2, ry: 1.1, cast: false });
        thai('fern', OAK.x - 2.2, 0, OAK.z + 1.8, { parent: GG, s: 1.0, ry: 2.4, cast: false });
        // the mist: patches lying on the grass, drifting; veils standing between the trees (turned to the lens each frame)
        { const tM = tex(makeMMist(THREE, cnv));
          mLive.mist = [];
          for (let i = 0; i < 9; i++) {
            const mm = new THREE.MeshBasicMaterial({ map: tM, color: 0xe8ecea, transparent: true, opacity: 0.5, depthWrite: false, fog: false, side: THREE.DoubleSide }); mats.push(mm);
            const s = 9 + hash(i, 91) * 8, m = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.7), mm);
            m.rotation.set(-Math.PI / 2, 0, hash(i, 93) * Math.PI);
            const a = hash(i, 95) * Math.PI * 2, rr = 4 + hash(i, 97) * 14;
            m.userData.base = [OAK.x + Math.cos(a) * rr, 0.08 + hash(i, 99) * 0.4, OAK.z + Math.sin(a) * rr]; m.userData.op = 0.35 + hash(i, 101) * 0.25;
            m.position.set(m.userData.base[0], m.userData.base[1], m.userData.base[2]); GG.add(m); mLive.mist.push(m);
          }
          mLive.veils = [];
          for (const [x, z, w, h, op] of [[-42, -2, 26, 7, 0.55], [-46, 12, 24, 6, 0.5], [-38, 22, 22, 6, 0.45], [-40, -16, 24, 7, 0.5], [-56, 4, 34, 9, 0.6], [-30, -30, 30, 8, 0.45]]) {
            const vm = new THREE.MeshBasicMaterial({ map: tM, color: 0xdfe4e4, transparent: true, opacity: op, depthWrite: false, fog: false, side: THREE.DoubleSide }); mats.push(vm);
            const v = new THREE.Mesh(new THREE.PlaneGeometry(w, h), vm); v.position.set(x, h * 0.38, z); GG.add(v); mLive.veils.push(v);
          }
        }
        // the sun's shafts through the crown, slanting west from its east side (each turned on its own length to the lens)
        { const tR = tex(makeMShaft(THREE, cnv));
          mLive.rays = [];
          for (let i = 0; i < 5; i++) {
            const rm = new THREE.MeshBasicMaterial({ map: tR, color: 0xffe2b4, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }); mats.push(rm);
            const r = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), rm); r.frustumCulled = false; GG.add(r);
            mLive.rays.push({ r, top: new THREE.Vector3(OAK.x + 6.4 + 0.5 * (i % 2), 10.5 + 0.6 * (i % 3), OAK.z - 2.8 + 1.4 * i),
                              dir: new THREE.Vector3(-0.42, -0.9, 0.06 * (i - 2)).normalize(), len: 11.5, w: 0.7 + 0.35 * ((i * 7) % 3), op: 0.10 + 0.03 * (i % 3), ph: i * 1.7 });
          }
        }
        /* ---- (v24.8) THE COMPOUND ROUND THE GARDEN. Chad: "For ending d, when it reaches the monk part, why are there hdb
           blocks in the background? Replace the hdb blocks with temple buildings and temple compound instead." While the
           garden is on, the estate is not drawn (gardenSet) and the garden stands inside the temple's own grounds, each
           place chosen against the shot that looks that way, on a phone's narrow frame as well as a desktop's: the
           ordination hall in its walled court with its bai sema, behind the oak (the kneel, the years, the end of the walk);
           the bell tower (the walk); a second hall to the north-west (the lights' climb); the great chedi in its court to
           the north (the grounds at first light, the round of the trunk) and a mondop past the hall's courtyard; an open
           sala; the preaching hall to the south-west (the monk's teaching) and the monks' kutis past it. The hall's own
           recipes — roofs stepped and stacked, carved gables with gilt bargeboards, blades, naga curls and chofa, white
           walls, gilt window frames under pointed crowns, lotus capitals — every piece merged by material into five meshes
           coloured per vertex (World A's shopBatch shape): no download, no light, no shadow, and the morning's fog standing
           each one back to its distance */
        { const CB = {}, cbat = (k) => CB[k] || (CB[k] = { P: [], N: [], C: [], U: [], I: [] });
          const _cm = new THREE.Matrix4(), _cq = new THREE.Quaternion(), _ce = new THREE.Euler(), _cv = new THREE.Vector3(), _cs = new THREE.Vector3(), _cn = new THREE.Matrix3(), _cc = new THREE.Color();
          const UPY = new THREE.Vector3(0, 1, 0), ONE3 = new THREE.Vector3(1, 1, 1);
          // a piece posed in a building's frame F (o: rx/ry/rz in the order o.ord, sx/sy/sz, its uv scaled by us/vs), into batch k
          const put = (k, geo, F, x, y, z, col, o = {}) => {
            const b = cbat(k), us = o.us || 1, vs = o.vs || 1, base = b.P.length / 3;
            _ce.set(o.rx || 0, o.ry || 0, o.rz || 0, o.ord || 'YXZ'); _cq.setFromEuler(_ce);
            _cm.compose(_cv.set(x, y, z), _cq, _cs.set(o.sx || 1, o.sy || 1, o.sz || 1)).premultiply(F); _cn.getNormalMatrix(_cm);
            _cc.set(col);
            const pa = geo.attributes.position, na = geo.attributes.normal, ua = geo.attributes.uv;
            for (let i = 0; i < pa.count; i++) {
              _cv.fromBufferAttribute(pa, i).applyMatrix4(_cm); b.P.push(_cv.x, _cv.y, _cv.z);
              _cv.fromBufferAttribute(na, i).applyMatrix3(_cn).normalize(); b.N.push(_cv.x, _cv.y, _cv.z);
              b.C.push(_cc.r, _cc.g, _cc.b);
              b.U.push(ua ? ua.getX(i) * us : 0, ua ? ua.getY(i) * vs : 0);
            }
            if (geo.index) for (let i = 0; i < geo.index.count; i++) b.I.push(base + geo.index.getX(i));
            else for (let i = 0; i < pa.count; i++) b.I.push(base + i);
            geo.dispose();
          };
          const frame = (x, z, ry) => new THREE.Matrix4().compose(new THREE.Vector3(x, 0, z), new THREE.Quaternion().setFromAxisAngle(UPY, ry), ONE3);
          const bx = (k, F, w, h, d, x, y, z, col, o) => put(k, new THREE.BoxGeometry(w, h, d), F, x, y, z, col, o);
          const lathe = (pts, sr, sh, seg) => new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r * sr, h * sh)), seg);   // (every profile bottom to top: its faces outward)
          const WH = 0xece6da, WH2 = 0xdcd4c4, GD = 0xd9a63c, BRZ = 0x8a6a34, LAC = 0x7e140c, DK = 0x2a140c, SOF = 0x4a2c1a, TEAK = 0x6a4a2c, TEAKD = 0x3e2616, STONE = 0xcfc6b2;
          const CAP = [[0.2, 0], [0.24, 0.06], [0.3, 0.16], [0.34, 0.26], [0.36, 0.3]];
          /* a pair of slopes over z0..z1, eaves at ±hw (height eave), the ridge on the middle (height ridge): the tiles over,
             the soffit under, a gilt fascia along each eave and a gilt cap on the ridge (the hall's roofPair, as planes) */
          const cRoof = (F, z0, z1, hw, eave, ridge, tk) => {
            const rise = ridge - eave, slope = Math.hypot(rise, hw), ang = Math.atan2(rise, hw), len = z1 - z0, zc = (z0 + z1) / 2, ca = Math.cos(ang), sa = Math.sin(ang);
            for (const s of [-1, 1]) {
              const cx = s * hw / 2, cy = (eave + ridge) / 2;
              put(tk, new THREE.PlaneGeometry(slope + 0.12, len), F, cx, cy, zc, 0xffffff, { rx: -Math.PI / 2, rz: -s * ang, ord: 'ZYX', us: slope / 2.8, vs: len / 2.8 });
              put('w', new THREE.PlaneGeometry(slope + 0.12, len), F, cx - s * sa * 0.12, cy - ca * 0.12, zc, SOF, { rx: Math.PI / 2, rz: -s * ang, ord: 'ZYX' });
              bx('g', F, 0.08, 0.22, len + 0.04, s * (hw + 0.04), eave - 0.06, zc, GD);
            }
            bx('g', F, 0.26, 0.28, len + 0.1, 0, ridge + 0.04, zc, GD);
            return ang;
          };
          /* a gable at z = zf facing `face` (+1 the front, −1 the back): the carved panel, a gilt beam and a lacquered band
             under it, gilt bargeboards with their blades along each slope, a naga's head curling up at each foot, the chofa
             at the apex (the hall's gableFront and nagaEdge) — or, `plain`, a teak board and teak bargeboards (a kuti's) */
          const cGable = (F, zf, face, hw, eave, ridge, plain) => {
            const rise = ridge - eave, ang = Math.atan2(rise, hw), slope = Math.hypot(rise, hw), ry = face > 0 ? 0 : Math.PI, f6 = zf + face * 0.06;
            const tg = new THREE.ShapeGeometry(mTri(THREE, hw * 1.9, rise * 0.95)), tu = tg.attributes.uv, tp = tg.attributes.position;
            for (let i = 0; i < tu.count; i++) tu.setXY(i, tp.getX(i) / (hw * 1.9) + 0.5, tp.getY(i) / (rise * 0.95));
            if (plain) {
              put('w', tg, F, 0, eave, zf, TEAKD, { ry });
              for (const s of [-1, 1]) bx('w', F, slope + 0.3, 0.18, 0.1, s * hw / 2, (eave + ridge) / 2 + 0.08, f6, TEAKD, { rz: -s * ang });
              return;
            }
            put('gb', tg, F, 0, eave, zf, 0xffffff, { ry });
            bx('g', F, hw * 1.9, 0.26, 0.14, 0, eave + 0.05, zf + face * 0.05, GD);
            bx('w', F, hw * 1.9, 0.12, 0.16, 0, eave + 0.24, f6, LAC);
            for (const s of [-1, 1]) {
              bx('g', F, slope + 0.35, 0.22, 0.12, s * hw / 2, (eave + ridge) / 2 + 0.1, f6, GD, { rz: -s * ang });
              const x0 = s * (hw + 0.1), y0 = eave + 0.05, dy = ridge + 0.15 - y0, L = Math.hypot(x0, dy), nx = dy / L * s, ny = Math.abs(x0) / L, th = Math.atan2(-nx, ny);
              for (let d = 0.45; d < L - 0.3; d += 0.42) { const k = d / L;
                put('g', new THREE.ConeGeometry(0.09, 0.3, 3), F, x0 * (1 - k) + nx * 0.14, y0 + dy * k + ny * 0.14, zf + face * 0.08, GD, { rz: th + s * 0.35, sz: 0.35 }); }
              put('g', new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(s * 0.29, 0.11, 0), new THREE.Vector3(s * 0.43, 0.47, 0), new THREE.Vector3(s * 0.36, 0.79, 0)]), 8, 0.08, 5, false), F, x0 + s * 0.05, y0 + 0.02, zf + face * 0.08, GD);
              put('g', new THREE.SphereGeometry(0.12, 8, 6), F, x0 + s * 0.48, y0 + 0.86, zf + face * 0.08, GD, { sx: 1.3, sy: 0.85, sz: 0.8 });
            }
            const cf = []; for (let i = 0; i <= 8; i++) { const k = i / 8; cf.push(new THREE.Vector3(0, k * 1.5, face * k * k * 0.9)); }
            put('g', new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cf), 12, 0.1, 6, false), F, 0, ridge + 0.1, zf, GD);
          };
          /* the roofs over walls of half-width wh topping out at `top`: tier A meets the wall's top at the wall line (the
             hall's eave formula), each next tier 1.5 m in (then 1.4), 2.2 m up (then 1.8), 1.6 m shorter at each end and its
             eave 0.6 m over the tier under it, a white band beneath; gables at both ends of each */
          const cTiers = (F, wh, top, len, o) => {
            const T = [], tks = o.tk || ['ta', 'tb'];
            let hw = wh + (o.ov || 1.5), ridge = top + (o.rise || 6), z0 = -len / 2 - (o.oz ?? 0.8), z1 = len / 2 + (o.oz ?? 0.8);
            let eave = (top + 0.08 - (hw - wh) * ridge / hw) / (1 - (hw - wh) / hw);
            for (let t = 0; t < (o.tiers || 1); t++) {
              if (t > 0) { const P = T[t - 1]; hw = P.hw - (t === 1 ? 1.5 : 1.4); ridge = P.ridge + (t === 1 ? 2.2 : 1.8);
                eave = P.eave + (P.hw - hw) * (P.ridge - P.eave) / P.hw + 0.6; z0 = P.z0 + 1.6; z1 = P.z1 - 1.6; }
              const ang = cRoof(F, z0, z1, hw, eave, ridge, tks[t % tks.length]);
              if (t > 0) { const P = T[t - 1];
                for (const s of [-1, 1]) { const dx = hw - 0.45, y0 = P.eave + (P.hw - dx) * (P.ridge - P.eave) / P.hw - 0.15, y1 = eave + 0.45 * Math.tan(ang) - 0.1;
                  bx('w', F, 0.12, y1 - y0, z1 - z0 - 0.4, s * dx, (y0 + y1) / 2, (z0 + z1) / 2, WH); } }
              T.push({ hw, ridge, eave, z0, z1 });
              cGable(F, z1, 1, hw, eave, ridge, o.plain); cGable(F, z0, -1, hw, eave, ridge, o.plain);
            }
            return T;
          };
          /* a Thai hall in its frame F, its length on z and its front at +z: the raised base with a gilt lip, the porch's
             platform and its steps, white walls (solid — nothing inside is ever seen), the door and the windows in gilt
             frames under their crowns; the roofs (cTiers), and the porch's own stepping forward over the steps on two white
             pillars with a lacquered beam (the hall's porch) */
          const cHall = (F, o) => {
            const w = o.w, len = o.len, base = o.base, top = base + o.wall, hz = len / 2, pd = 2.6;
            bx('w', F, w + 1.4, base, len + 1.4, 0, base / 2, 0, WH2);
            bx('g', F, w + 1.46, 0.07, len + 1.46, 0, base - 0.03, 0, GD);
            bx('w', F, w, o.wall, len, 0, base + o.wall / 2, 0, WH);
            bx('w', F, w * 0.8, base, pd, 0, base / 2, hz + 0.7 + pd / 2, WH2);
            const ns = Math.max(2, Math.round(base / 0.17)), sw = Math.min(3.8, w * 0.45);
            for (let i = 0; i < ns; i++) { const sh = base * (ns - i) / (ns + 1); bx('w', F, sw, sh, 0.34, 0, sh / 2, hz + 0.7 + pd + 0.17 + i * 0.34, WH2); }
            const dh = Math.min(3.6, o.wall * 0.6), dw = Math.min(2.4, w * 0.24);
            put('w', new THREE.PlaneGeometry(dw, dh), F, 0, base + dh / 2, hz + 0.012, DK);
            for (const s of [-1, 1]) bx('g', F, 0.16, dh + 0.12, 0.06, s * (dw / 2 + 0.08), base + dh / 2, hz + 0.03, GD);
            bx('g', F, dw + 0.32, 0.16, 0.06, 0, base + dh + 0.08, hz + 0.03, GD);
            put('g', new THREE.ShapeGeometry(mCrown(THREE, dw + 0.6, dh * 0.42)), F, 0, base + dh + 0.16, hz + 0.04, GD);
            const nwin = Math.max(2, Math.floor((len - 2) / 3.2)), wy = base + o.wall * 0.48, whh = Math.min(2.2, o.wall * 0.42);
            for (let i = 0; i < nwin; i++) { const z = -hz + 1 + (len - 2) * (i + 0.5) / nwin;
              for (const s of [-1, 1]) { const x = s * (w / 2 + 0.012), ry = s * Math.PI / 2;
                put('w', new THREE.PlaneGeometry(1.1, whh), F, x, wy, z, DK, { ry });
                for (const dz of [-1, 1]) bx('g', F, 0.06, whh + 0.1, 0.12, x + s * 0.02, wy, z + dz * 0.6, GD);
                bx('g', F, 0.06, 0.1, 1.32, x + s * 0.02, wy - whh / 2 - 0.05, z, GD);
                put('g', new THREE.ShapeGeometry(mCrown(THREE, 1.5, 0.8)), F, x + s * 0.03, wy + whh / 2 + 0.02, z, GD, { ry }); } }
            cTiers(F, w / 2, top, len, o);
            const ph = Math.min(w / 2 - 0.5, 4.2), pe = base + o.wall * 0.62, pr = pe + ph * 0.72, pz1 = hz + 0.7 + pd;
            cRoof(F, hz, pz1, ph, pe, pr, 'ta'); cGable(F, pz1, 1, ph, pe, pr);
            for (const s of [-1, 1]) { const px = s * (ph - 0.9), pz = pz1 - 0.4, h = pe + 0.1 - base;
              bx('w', F, 0.42, h, 0.42, px, base + h / 2, pz, WH);
              for (const by of [0.6, h * 0.55]) bx('g', F, 0.45, 0.07, 0.45, px, base + by, pz, GD);
              put('g', lathe(CAP, 1, 1, 10), F, px, base + h - 0.3, pz, GD); }
            bx('w', F, ph * 2 - 0.6, 0.3, 0.36, 0, pe + 0.25, pz1 - 0.4, LAC);
          };
          // a wall from (x0,z0) to (x1,z1) in frame F: white, a lacquered coping, piers every 3.2 m with gilt buds (the courtyard's)
          const cWall = (F, x0, z0, x1, z1, h) => {
            const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z1 - z0, x1 - x0), n = Math.max(1, Math.round(L / 3.2));
            bx('w', F, L, h, 0.26, (x0 + x1) / 2, h / 2, (z0 + z1) / 2, WH, { ry: -a });
            bx('w', F, L + 0.08, 0.08, 0.34, (x0 + x1) / 2, h + 0.04, (z0 + z1) / 2, LAC, { ry: -a });
            for (let i = 0; i <= n; i++) { const px = x0 + (x1 - x0) * i / n, pz = z0 + (z1 - z0) * i / n;
              bx('w', F, 0.44, h + 0.32, 0.44, px, (h + 0.32) / 2, pz, WH);
              put('g', new THREE.SphereGeometry(0.14, 8, 6), F, px, h + 0.52, pz, GD, { sy: 1.6 }); }
          };
          /* a walled court ±hx by hz0..hz1 in frame F, a gate (two tall piers under gilt spires) in each side `gates` names:
             [front (+z), back, +x, −x] */
          const cCourt = (F, hx, hz0, hz1, h, gates) => {
            const g = 2.2;
            const side = (x0, z0, x1, z1, gate) => {
              if (!gate) { cWall(F, x0, z0, x1, z1, h); return; }
              const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L;
              cWall(F, x0, z0, mx - ux * g, mz - uz * g, h); cWall(F, mx + ux * g, mz + uz * g, x1, z1, h);
              for (const s of [-1, 1]) { const px = mx + s * ux * g, pz = mz + s * uz * g;
                bx('w', F, 0.8, h + 1.7, 0.8, px, (h + 1.7) / 2, pz, WH); bx('g', F, 0.85, 0.08, 0.85, px, h + 0.9, pz, GD);
                put('g', new THREE.ConeGeometry(0.3, 1.6, 8), F, px, h + 2.5, pz, GD); }
            };
            side(-hx, hz1, hx, hz1, gates[0]); side(-hx, hz0, hx, hz0, gates[1]); side(hx, hz0, hx, hz1, gates[2]); side(-hx, hz0, -hx, hz1, gates[3]);
          };
          // a bai sema, a boundary stone of the ordination hall: a gilt leaf on a white pedestal, facing out (drawn both ways)
          const cSema = (F, x, z, a) => {
            bx('w', F, 0.62, 0.5, 0.62, x, 0.25, z, WH);
            for (const r of [a, a + Math.PI]) put('g', new THREE.ShapeGeometry(mCrown(THREE, 0.5, 0.95)), F, x, 0.5, z, GD, { ry: r });
          };
          /* the great chedi: three square terraces, the round base in its mouldings, the bell, the harmika, the gilt spire of
             rings tapering to a finial; a small chedi at each corner of the top terrace */
          const BODY = [[0, 0], [4.2, 0], [4.2, 0.5], [3.85, 0.55], [3.85, 1.0], [3.45, 1.05], [3.45, 1.5], [3.1, 1.55], [3.25, 1.75], [3.6, 2.5], [3.65, 3.3], [3.5, 4.3], [3.05, 5.3], [2.35, 6.2], [1.45, 6.8], [0.6, 7.1], [0, 7.15]];
          const SPIRE = [[0, 0]]; for (let i = 0; i < 11; i++) { const r = 0.95 * (1 - i / 14); SPIRE.push([r, i * 0.42], [r * 0.8, i * 0.42 + 0.21]); }
          SPIRE.push([0.34, 4.62], [0.07, 10.2], [0, 10.25]);
          const cChedi = (F, s) => {
            let y = 0;
            for (const [w, h] of [[13, 1.2], [10.8, 1.1], [8.8, 1.0]]) { bx('w', F, w * s, h * s, w * s, 0, (y + h / 2) * s, 0, WH); bx('g', F, w * s + 0.06, 0.08, w * s + 0.06, 0, (y + h) * s - 0.03, 0, GD); y += h; }
            put('w', lathe(BODY, s, s, 28), F, 0, y * s, 0, WH);
            for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const px = cx * 3.75 * s, pz = cz * 3.75 * s;
              put('w', lathe(BODY, 0.15 * s, 0.26 * s, 12), F, px, y * s, pz, WH);
              put('g', new THREE.ConeGeometry(0.14 * s, 2.0 * s, 8), F, px, (y + 2.8) * s, pz, GD); }
            y += 7.0;
            bx('w', F, 2.1 * s, 1.0 * s, 2.1 * s, 0, (y + 0.5) * s, 0, WH); bx('g', F, 2.3 * s, 0.12 * s, 2.3 * s, 0, (y + 1.0) * s, 0, GD);
            y += 1.06;
            put('g', lathe(SPIRE, s, s, 20), F, 0, y * s, 0, GD);
            put('g', new THREE.SphereGeometry(0.17 * s, 10, 8), F, 0, (y + 10.4) * s, 0, GD);
          };
          /* the mondop: a square shrine on its base, a door under its crown in each face, a lacquered cornice, and its roof in
             five diminishing tiers to a tall gilt spire */
          const cMondop = (F) => {
            bx('w', F, 9, 1.2, 9, 0, 0.6, 0, WH2); bx('g', F, 9.06, 0.08, 9.06, 0, 1.17, 0, GD);
            bx('w', F, 6.4, 5.2, 6.4, 0, 3.8, 0, WH);
            for (let f = 0; f < 4; f++) { const ry = f * Math.PI / 2, nx = Math.sin(ry), nz = Math.cos(ry), px = nx * 3.212, pz = nz * 3.212;
              put('w', new THREE.PlaneGeometry(1.6, 2.8), F, px, 2.6, pz, DK, { ry });
              put('g', new THREE.ShapeGeometry(mCrown(THREE, 2.2, 1.3)), F, nx * 3.222, 4.05, nz * 3.222, GD, { ry });
              for (const s of [-1, 1]) bx('g', F, 0.14, 2.9, 0.06, px + nz * s * 0.88, 2.6, pz - nx * s * 0.88, GD, { ry }); }
            bx('w', F, 7.2, 0.4, 7.2, 0, 6.6, 0, LAC); bx('g', F, 7.3, 0.08, 7.3, 0, 6.83, 0, GD);
            let y = 6.8;
            for (let k = 0; k < 5; k++) { const r = 5.6 - k * 0.8, h = 1.6 - k * 0.12;
              put(k % 2 ? 'tb' : 'ta', new THREE.ConeGeometry(r, h, 4, 1), F, 0, y + h / 2, 0, 0xffffff, { ry: Math.PI / 4, us: 3, vs: 1 });
              y += h * 0.72; }
            put('g', new THREE.ConeGeometry(0.62, 8, 12), F, 0, y + 4.2, 0, GD);
            for (let i = 0; i < 6; i++) put('g', new THREE.TorusGeometry(0.6 - i * 0.07, 0.07, 5, 14), F, 0, y + 0.4 + i * 0.32, 0, GD, { rx: Math.PI / 2 });
          };
          /* the bell tower: a white tower on its base, an opening in each face under its crown, the belfry over it on four
             posts with the bell hanging, and a stepped roof to a gilt spire */
          const cBellTower = (F) => {
            bx('w', F, 5.0, 1.0, 5.0, 0, 0.5, 0, WH2); bx('g', F, 5.06, 0.08, 5.06, 0, 0.97, 0, GD);
            bx('w', F, 3.8, 6.0, 3.8, 0, 4.0, 0, WH);
            for (let f = 0; f < 4; f++) { const ry = f * Math.PI / 2, nx = Math.sin(ry), nz = Math.cos(ry);
              put('w', new THREE.PlaneGeometry(1.1, 2.0), F, nx * 1.912, 4.2, nz * 1.912, DK, { ry });
              put('g', new THREE.ShapeGeometry(mCrown(THREE, 1.5, 0.9)), F, nx * 1.922, 5.2, nz * 1.922, GD, { ry }); }
            bx('w', F, 4.6, 0.35, 4.6, 0, 7.18, 0, LAC);
            for (const sx of [-1, 1]) for (const sz of [-1, 1]) { bx('w', F, 0.32, 2.7, 0.32, sx * 1.9, 8.7, sz * 1.9, WH); bx('g', F, 0.35, 0.08, 0.35, sx * 1.9, 7.8, sz * 1.9, GD); }
            put('g', lathe([[0, 0], [0.24, 0], [0.22, 0.04], [0.17, 0.21], [0.12, 0.46], [0.07, 0.63], [0.04, 0.66], [0, 0.66]], 2.2, 2.2, 16), F, 0, 8.25, 0, BRZ);
            bx('w', F, 4.4, 0.3, 4.4, 0, 10.2, 0, LAC);
            let y = 10.35;
            for (const [r, h] of [[4.0, 1.5], [2.9, 1.25], [1.9, 1.05]]) { put('ta', new THREE.ConeGeometry(r, h, 4, 1), F, 0, y + h / 2, 0, 0xffffff, { ry: Math.PI / 4, us: 3, vs: 1 }); y += h * 0.7; }
            put('g', new THREE.ConeGeometry(0.34, 4.2, 10), F, 0, y + 2.4, 0, GD);
          };
          /* an open sala: a raised floor, two rows of white posts with gilt bands and lotus capitals, lacquered beams, and a
             two-tier roof */
          const cSala = (F) => {
            const W2 = 3.0, L2 = 4.8, base = 0.6, post = 3.0, top = base + post;
            bx('w', F, W2 * 2 + 1.0, base, L2 * 2 + 1.0, 0, base / 2, 0, WH2); bx('g', F, W2 * 2 + 1.06, 0.07, L2 * 2 + 1.06, 0, base - 0.03, 0, GD);
            bx('w', F, W2 * 2 + 0.6, 0.04, L2 * 2 + 0.6, 0, base + 0.02, 0, TEAK);
            for (let i = 0; i < 3; i++) { const sh = base * (3 - i) / 4; bx('w', F, 2.6, sh, 0.34, 0, sh / 2, L2 + 0.67 + i * 0.34, WH2); }
            for (const sx of [-1, 1]) for (const z of [-L2, 0, L2]) { const px = sx * W2;
              bx('w', F, 0.34, post, 0.34, px, base + post / 2, z, WH);
              for (const by of [0.5, post * 0.6]) bx('g', F, 0.37, 0.07, 0.37, px, base + by, z, GD);
              put('g', lathe(CAP, 1, 1, 10), F, px, top - 0.3, z, GD); }
            for (const sx of [-1, 1]) bx('w', F, 0.3, 0.32, L2 * 2 + 0.5, sx * W2, top + 0.16, 0, LAC);
            for (const z of [-L2, L2]) bx('w', F, W2 * 2 + 0.3, 0.32, 0.3, 0, top + 0.16, z, LAC);
            cTiers(F, W2 + 0.17, top + 0.32, L2 * 2, { tiers: 2, ov: 1.1, rise: 3.4, oz: 0.9 });
          };
          // a monk's kuti: a teak house on stilts, its veranda and stair, windows and door, a steep tiled roof and plain teak gables
          const cKuti = (F) => {
            for (const sx of [-1, 1]) for (const sz of [-1, 0, 1]) bx('w', F, 0.22, 1.8, 0.22, sx * 1.95, 0.9, sz * 2.5, TEAKD);
            bx('w', F, 4.4, 0.18, 6.0, 0, 1.89, 0, TEAKD);
            bx('w', F, 3.8, 2.5, 4.6, 0, 3.23, -0.4, TEAK);
            bx('w', F, 3.8, 0.9, 0.08, 0, 2.43, 2.92, TEAKD);
            put('w', new THREE.PlaneGeometry(0.9, 1.9), F, 0, 2.93, 1.912, DK);
            for (const s of [-1, 1]) for (const z of [-2.0, 0.2]) put('w', new THREE.PlaneGeometry(0.9, 1.0), F, s * 1.912, 3.3, z, DK, { ry: s * Math.PI / 2 });
            for (let i = 0; i < 5; i++) bx('w', F, 1.0, 0.07, 0.3, 1.5, 1.98 * (5 - i) / 6, 3.15 + i * 0.3, TEAKD);
            cTiers(F, 1.9, 4.48, 4.6, { tiers: 1, ov: 0.9, rise: 2.9, oz: 0.9, tk: ['tb'], plain: true });
          };
          const IDF = new THREE.Matrix4();
          // a paved path through the grass, slab grey (its top 1.5 cm over the lawn)
          const cPath = (pts, w) => { for (let i = 0; i < pts.length - 1; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
            bx('w', IDF, Math.hypot(x1 - x0, z1 - z0) + w * 0.5, 0.04, w, (x0 + x1) / 2, -0.005, (z0 + z1) / 2, STONE, { ry: -Math.atan2(z1 - z0, x1 - x0) }); } };

          // THE PLACES (World M's own coordinates; every place checked against the shots that look its way)
          { const U = frame(-68, -5, Math.PI / 2);                  // the ordination hall (ubosot), its front to the oak
            cHall(U, { w: 10, len: 20, base: 1.0, wall: 6.0, tiers: 3, ov: 1.6, rise: 6.5 });
            cCourt(U, 9, -13.5, 17.5, 1.3, [true, false, false, false]);
            for (const [x, z, a] of [[0, 16.6, 0], [7.4, 11.4, 0.6], [7.6, 0, Math.PI / 2], [7.4, -11.4, 2.5], [0, -12.2, Math.PI], [-7.4, -11.4, -2.5], [-7.6, 0, -Math.PI / 2], [-7.4, 11.4, -0.6]]) cSema(U, x, z, a); }
          cHall(frame(-56, -34, 0.63), { w: 8.5, len: 15, base: 0.7, wall: 5.2, tiers: 2, ov: 1.5, rise: 5.6 });   // the viharn, to the north-west
          cBellTower(frame(-63, -21, 0.3));
          { const C = frame(-27, -54, 0.1); cChedi(C, 1.25); cCourt(C, 11.5, -11.5, 11.5, 1.4, [true, true, true, true]); }   // the great chedi, north
          cMondop(frame(2, -52, 0.05));
          cSala(frame(-64, 14, 1.997));
          /* the preaching hall, south-west, side-on behind the monk's teaching: long, so its roofs stand on both sides of him
             (by photograph, front-on it stood behind his head and the shot saw a white wall at his ear) */
          cHall(frame(-50.5, 39, 0.947), { w: 11, len: 22, base: 0.9, wall: 5.0, tiers: 2, ov: 1.6, rise: 5.6 });
          for (const [x, z, a] of [[-73, 31, 2.1], [-78, 41, 2.3], [-40, 61, 2.9]]) cKuti(frame(x, z, a));
          cPath([[-36, -1.5], [-50.5, -5]], 2.4);                    // from the garden to the ordination hall's gate
          cPath([[-31, -12], [-27, -42.5]], 2.0);                    // and north to the chedi's

          // five meshes: walls (and every painted colour), gold, the two tiles, the carved gables
          const cmat = {
            w: M({ vertexColors: true, roughness: 0.85 }),
            g: M({ vertexColors: true, roughness: 0.3, metalness: 0.55, emissive: 0x3a2406, emissiveIntensity: 0.6 }),   // (the hall's gold)
            ta: M({ map: tTile, vertexColors: true, roughness: 0.6 }),
            tb: M({ map: tTile2, vertexColors: true, roughness: 0.6 }),
            gb: M({ map: tex(makeMGable(THREE, cnv, 12, 7)), vertexColors: true, roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide }),
          };
          for (const k of Object.keys(CB)) {
            const b = CB[k]; if (!b.I.length) continue;
            const g = new THREE.BufferGeometry();
            g.setAttribute('position', new THREE.Float32BufferAttribute(b.P, 3));
            g.setAttribute('normal', new THREE.Float32BufferAttribute(b.N, 3));
            g.setAttribute('color', new THREE.Float32BufferAttribute(b.C, 3));
            g.setAttribute('uv', new THREE.Float32BufferAttribute(b.U, 2));
            g.setIndex(b.P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(b.I, 1) : new THREE.Uint16BufferAttribute(b.I, 1));
            g.computeBoundingSphere();
            const m = new THREE.Mesh(g, cmat[k]); m.castShadow = false; m.receiveShadow = false; m.name = 'compound:' + k; GG.add(m);
          }
        }
      }

      /* ---- Chad's monk on his dais (chapter 3's shop monk, the same file): seated cross-legged on his own floor take,
         grounded on his posed skin, his hands joined by a two-bone solve with the palms measured off his own skin
         (e3c3's monkPray), his head a little bowed; while the chant runs his head dips on each of its four phrases */
      { const mk = merit.monk;
        const g0 = new THREE.Group(); g0.position.set(MDAIS.x + 0.12, F + MDAIS.h, MDAIS.z); g0.rotation.y = -Math.PI / 2; G.add(g0); mk.group = g0;
        const cush = box(0.9, 0.06, 0.74, 0, 0.03, 0.05, mSaffron, g0, false);   // (CP13, the counter's vision review: at 0.72 his crossed feet hung over its ends)
        parseOnce('monkshop').then((gltf) => {
          if (!alive) return;
          const g = cloneSkinned(gltf.scene);
          g.traverse(o => { if (o.isBone) mk.bones.push(o); if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
          g0.add(g); mk.model = g;
          g.updateMatrixWorld(true);
          let lo = Infinity, hi = -Infinity;
          for (const b of mk.bones) { b.getWorldPosition(_mv); lo = Math.min(lo, _mv.y); hi = Math.max(hi, _mv.y); }
          const crown = mk.bones.some(b => /HeadTop_End|head_end/.test(b.name));
          if (isFinite(lo) && hi > lo) g.scale.multiplyScalar(1.70 / ((hi - lo) / (crown ? 1 : 0.935)));
          const clip = (gltf.animations || []).find(c => c.name === 'Sit_Cross_Legged_on_Floor');
          if (clip) { const mixer = new THREE.AnimationMixer(g), act = mixer.clipAction(clip);
            act.play(); act.time = clip.duration * 0.3; act.paused = true; mixer.update(0);
            owned.push({ dispose: () => mixer.stopAllAction() }); }
          g.updateMatrixWorld(true);
          let sl = Infinity, seat = Infinity;
          g.traverse(o => {
            if (!o.isSkinnedMesh) return;
            o.skeleton.update();
            const hb = o.skeleton.bones.map(b => /hips|pelvis/i.test(b.name));
            const sI = o.geometry.attributes.skinIndex, sW = o.geometry.attributes.skinWeight, n = o.geometry.attributes.position.count;
            for (let i = 0; i < n; i += 7) {
              o.getVertexPosition(i, _mv); _mv.applyMatrix4(o.matrixWorld); if (_mv.y < sl) sl = _mv.y;
              if (sI && sW) { let w = 0; for (let k = 0; k < 4; k++) if (hb[sI.getComponent(i, k)]) w += sW.getComponent(i, k); if (w > 0.5 && _mv.y < seat) seat = _mv.y; }
            }
          });
          const cushTop = g0.position.y + 0.06;
          if (isFinite(sl)) g.position.y += (isFinite(seat) ? Math.max(cushTop - 0.008 - seat, cushTop - 0.045 - sl) : cushTop + 0.012 - sl) / g0.scale.y;
          g.updateMatrixWorld(true);
          mk.head = mkBone(mk, /(^|[^A-Za-z])Head(_\d+)?$|mixamorigHead(_\d+)?$/);
          if (mk.head) {
            const tp0 = mk.head.children.find(ch => ch.isBone && /HeadTop|head_end/i.test(ch.name)) || mk.head.children.find(ch => ch.isBone);
            if (tp0) { const fwd = new THREE.Vector3(-1, 0, 0), hp = mk.head.getWorldPosition(new THREE.Vector3()), tp = tp0.getWorldPosition(new THREE.Vector3());
              mkAim(mk.head, tp.sub(hp).normalize(), new THREE.Vector3(0, 1, 0).multiplyScalar(Math.cos(0.2)).addScaledVector(fwd, Math.sin(0.2)).normalize()); g.updateMatrixWorld(true); }
          }
          mkPray(mk, new THREE.Vector3(-1, 0, 0));
          mk.rest = mk.head ? mk.head.quaternion.clone() : null;
          g.updateMatrixWorld(true);
          // his culling sphere round his posed skin (v18.5's law), generous
          const bb = new THREE.Box3();
          g.traverse(o => { if (!o.isSkinnedMesh) return; o.skeleton.update(); const n = o.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 3000));
            for (let i = 0; i < n; i += st) { o.getVertexPosition(i, _mv); _mv.applyMatrix4(o.matrixWorld); bb.expandByPoint(_mv); } });
          if (!bb.isEmpty()) { const sph = bb.getBoundingSphere(new THREE.Sphere()); sph.radius = Math.max(sph.radius * 1.4, 1.1);
            g.traverse(o => { if (!o.isSkinnedMesh) return; o.frustumCulled = true; const inv = o.matrixWorld.clone().invert(), k = o.matrixWorld.getMaxScaleOnAxis() || 1;
              o.boundingSphere = new THREE.Sphere(sph.center.clone().applyMatrix4(inv), sph.radius / k); }); }
          mk.ready = true;
        }).catch(err => { console.warn('monk failed to load', err); ctx.loadFail && ctx.loadFail('monkshop', err); });
      }
    }
    /* the monk's bones and his añjali, e3c3's own (mAim, mPalmOf, mPalmTo, mPalmReach, monkPray), copied — a chapter
       imports nothing: turn a bone so a world direction `from` becomes `to`; find a hand's palm off its own skin; turn
       the palm to the other hand; solve each arm twice so the wrists stand the palms' thickness apart */
    const _mq = new THREE.Quaternion(), _mq2 = new THREE.Quaternion(), _mv = new THREE.Vector3();
    const mkBone = (mk, re) => mk.bones.find(b => re.test(b.name)) || null;
    function mkAim(bone, from, to) {
      _mq.setFromUnitVectors(from, to);
      bone.getWorldQuaternion(_mq2); _mq2.premultiply(_mq);
      const pq = bone.parent ? bone.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion();
      bone.quaternion.copy(pq.invert().multiply(_mq2));
    }
    function mkPalmOf(mk, hand, tip, S) {
      mk.model.updateMatrixWorld(true);
      const pts = [];
      mk.model.traverse(o => {
        if (!o.isSkinnedMesh || !o.skeleton) return;
        const bi = o.skeleton.bones.indexOf(hand), ti = tip ? o.skeleton.bones.indexOf(tip) : -1;
        const sI = o.geometry.attributes.skinIndex, sW = o.geometry.attributes.skinWeight;
        if (bi < 0 || !sI || !sW) return;
        o.skeleton.update();
        const n = o.geometry.attributes.position.count;
        for (let i = 0; i < n; i++) {
          let w = 0; for (let k = 0; k < 4; k++) { const j = sI.getComponent(i, k); if (j === bi || (ti >= 0 && j === ti)) w += sW.getComponent(i, k); }
          if (w < 0.6) continue;
          o.getVertexPosition(i, _mv); _mv.applyMatrix4(o.matrixWorld);
          pts.push(hand.worldToLocal(_mv.clone()));
        }
      });
      if (pts.length < 30) return null;
      const f = (tip ? tip.position.clone() : new THREE.Vector3(0, 1, 0)).normalize();
      const m = new THREE.Vector3(); for (const q of pts) m.add(q); m.multiplyScalar(1 / pts.length);
      const e1 = new THREE.Vector3(1, 0, 0); if (Math.abs(e1.dot(f)) > 0.9) e1.set(0, 0, 1);
      e1.addScaledVector(f, -e1.dot(f)).normalize();
      const e2 = new THREE.Vector3().crossVectors(f, e1), d = new THREE.Vector3();
      let saa = 0, sab = 0, sbb = 0;
      for (const q of pts) { d.subVectors(q, m); const a = d.dot(e1), b = d.dot(e2); saa += a * a; sab += a * b; sbb += b * b; }
      const th = 0.5 * Math.atan2(2 * sab, saa - sbb);
      const w = e1.clone().multiplyScalar(Math.cos(th)).addScaledVector(e2, Math.sin(th));
      let s3 = 0; for (const q of pts) { const x = d.subVectors(q, m).dot(w); s3 += x * x * x; }
      const thumb = w.clone().multiplyScalar(s3 < 0 ? -1 : 1);
      const palm = S === 'Left' ? new THREE.Vector3().crossVectors(f, thumb) : new THREE.Vector3().crossVectors(thumb, f);
      return { pts: pts.filter((_, i) => i % 2 === 0), f, palm: palm.normalize() };
    }
    function mkPalmTo(hand, pl, inward) {
      const hq = hand.getWorldQuaternion(new THREE.Quaternion());
      const Fv = pl.f.clone().applyQuaternion(hq).normalize();
      const N = pl.palm.clone().applyQuaternion(hq), Tv = inward.clone();
      N.addScaledVector(Fv, -N.dot(Fv)); Tv.addScaledVector(Fv, -Tv.dot(Fv));
      if (N.lengthSq() < 1e-8 || Tv.lengthSq() < 1e-8) return;
      N.normalize(); Tv.normalize();
      const ang = Math.atan2(new THREE.Vector3().crossVectors(N, Tv).dot(Fv), N.dot(Tv));
      _mq.setFromAxisAngle(Fv, ang);
      hand.getWorldQuaternion(_mq2); _mq2.premultiply(_mq);
      const pq = hand.parent ? hand.parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion();
      hand.quaternion.copy(pq.invert().multiply(_mq2));
    }
    function mkPalmReach(hand, pl, inward) {
      hand.updateWorldMatrix(true, false);
      const wr = hand.getWorldPosition(new THREE.Vector3()), q = [];
      for (const pt of pl.pts) q.push(_mv.copy(pt).applyMatrix4(hand.matrixWorld).sub(wr).dot(inward));
      q.sort((x, y) => x - y);
      return Math.max(0.005, q[Math.floor(q.length * 0.97)] || 0);
    }
    function mkPray(mk, fwd) {
      const g = mk.model; g.updateMatrixWorld(true);
      const side = new THREE.Vector3(fwd.z, 0, -fwd.x), up = new THREE.Vector3(0, 1, 0);
      const chestB = mkBone(mk, /LeftShoulder(_\d+)?$/), chest = chestB && chestB.parent;
      if (!chest) return;
      const C = chest.getWorldPosition(new THREE.Vector3());
      for (const sd of [1, -1]) {
        const S = sd > 0 ? 'Left' : 'Right';
        const arm = mkBone(mk, new RegExp(S + 'Arm(_\\d+)?$')), fore = mkBone(mk, new RegExp(S + 'ForeArm(_\\d+)?$')), hand = mkBone(mk, new RegExp(S + 'Hand(_\\d+)?$'));
        if (!arm || !fore || !hand) continue;
        const tip = hand.children.find(ch => ch.isBone);
        const pl = mkPalmOf(mk, hand, tip, S), inward = side.clone().multiplyScalar(-sd);
        const solve = (spread) => {
          const sh = arm.getWorldPosition(new THREE.Vector3()), el = fore.getWorldPosition(new THREE.Vector3()), wr = hand.getWorldPosition(new THREE.Vector3());
          const a = sh.distanceTo(el), b = el.distanceTo(wr);
          const T0 = C.clone().addScaledVector(fwd, 0.10 + a * 0.55).addScaledVector(up, -0.09).addScaledVector(side, sd * spread);
          const dvec = T0.clone().sub(sh); let dl = dvec.length();
          dl = Math.min(Math.max(dl, Math.abs(a - b) + 0.01), a + b - 0.005);
          const dir = dvec.normalize();
          const pole = up.clone().multiplyScalar(-1).addScaledVector(side, sd * 0.55).addScaledVector(fwd, -0.15).normalize();
          const n = pole.addScaledVector(dir, -pole.dot(dir)).normalize();
          const cosA = (a * a + dl * dl - b * b) / (2 * a * dl), sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
          const elbow = sh.clone().addScaledVector(dir, a * cosA).addScaledVector(n, a * sinA);
          mkAim(arm, el.clone().sub(sh).normalize(), elbow.clone().sub(sh).normalize());
          g.updateMatrixWorld(true);
          const el2 = fore.getWorldPosition(new THREE.Vector3()), wr2 = hand.getWorldPosition(new THREE.Vector3());
          const T1 = sh.clone().addScaledVector(dir, dl);
          mkAim(fore, wr2.clone().sub(el2).normalize(), T1.clone().sub(el2).normalize());
          g.updateMatrixWorld(true);
          const el3 = fore.getWorldPosition(new THREE.Vector3()), wr3 = hand.getWorldPosition(new THREE.Vector3());
          const hdir = tip ? tip.getWorldPosition(new THREE.Vector3()).sub(wr3).normalize() : wr3.clone().sub(el3).normalize();
          mkAim(hand, hdir, up.clone().multiplyScalar(0.92).addScaledVector(fwd, 0.25).addScaledVector(side, pl ? 0 : -sd * 0.12).normalize());
          g.updateMatrixWorld(true);
          if (pl) { mkPalmTo(hand, pl, inward); g.updateMatrixWorld(true); }
        };
        solve(0.035);
        if (pl) solve(mkPalmReach(hand, pl, inward) + 0.002);
      }
    }


    buildRoomR();
    /* PLAY I's things (CP6): after the room, whose cups, places and box they stand on (built before it, the first boot
       read the drinks' places before there were any) */
    buildOfferings(); deskBag(); careReset();
    /* PLAY II's (CP7): what the red one's stamps and his slam make jump on the runner, and the window's hours */
    for (const Bt of careLive.bottles) RATTLE.push({ o: Bt.g, y0: Bt.g.position.y });
    for (const C of roomLive.cups) RATTLE.push({ o: C.cup, y0: C.cup.position.y });
    for (const bw of roomLive.bowls) RATTLE.push({ o: bw, y0: bw.position.y });
    for (const ty of roomLive.toys) RATTLE.push({ o: ty, y0: ty.position.y });
    buildCityOut();
    if (warmSounds) warmSounds(['k5stamp', 'k5peek', 'k5pull', 'k5bells', 'k5loosen', 'k5glint', 'k5after']);   // PLAY II's own (CP7; the aftermath's note, CP11)
    /* the epilogue's cues come from epiCues, a helper every ending calls — the engine's scan reads a scene's own source
       and cannot see them, so they are warmed here (CP11: until then they were planned and played nothing) */
    if (warmSounds) warmSounds(['k5epi', 'z5epi0', 'z5epi1', 'z5epi2', 'z5epi3']);
    /* v24.3 · the sound buff's play-time sounds: the hands' acts, the stings, the box's run-down, the places' noises */
    if (warmSounds) warmSounds(['k5step', 'k5cup', 'k5chair', 'k5chairup', 'k5kneel', 'k5key', 'k5lid', 'k5mat', 'k5wrap', 'k5baglift',
                                'k5phone', 'k5flameloop', 'k5reveal', 'k5vow', 'k5given', 'k5return', 'k5lullroom',
                                'k5gecko', 'k5moto', 'k5dog', 'k5liftmotor', 'k5gate', 'k5fridge', 'k5drip', 'k5bus',
                                'k5guard', 'k5liftding', 'k5mop', 'k5walkie', 'k5escal', 'k5shutter']);
    if (warmSounds) warmSounds(['k5pour', 'k5bottleout', 'k5ratchet', 'k5stiff', 'k5seal', 'k5hiss', 'k5capoff', 'k5tear', 'k5slide', 'k5bubbles',
                                'k5plip', 'k5bend', 'k5foam', 'k5spark', 'k5flick', 'k5catch', 'k5wave', 'k5sand', 'k5wai']);   // PLAY I's own (CP6)
    /* every line said in PLAY (CP13, the sound lens: none was warmed, and sayLine says a line whose bytes have not
       decoded silently after 1.6 s — behind the films' 66 cues the owner's hello could be a moving mouth with no voice;
       e3c1–e3c4 each warm theirs, e3c4's as PLAY_LINES) */
    if (warmSounds) warmSounds(['ow5hello', 'z5yinq', 'ow5yin', 'ow5red', 'ow5shy', 'ow5little', 'ow5give', 'z5children', 'z5promise',
                                'ow5careful', 'z5water', 'z5bag', 'z5red', 'z5shy', 'z5little', 'z5stiff', 'z5incense', 'z5eat', 'z5dedic',
                                'z5wonder', 'z5ask', 'z5loose', 'z5time', 'z5felt', 'z5fasc']);
    buildTemple();                                   // World M (CP5): after everything it reads at call time

    /* ---- FILM M's NIGHT (§4.0b, §4.1c, V30): the hall's dais end by candlelight — a low lacquered table before the dais, a
       gold tray on it with the three facing the monk, two candles on the table's far side and a small bowl of incense, and
       the white thread (sai sin) from his joined hands to a ring round them: a monk chanting a blessing holds one (the
       research's F13: ordinary practice, consistent with consecration; kept). Nothing from a cemetery or a body is anywhere
       in it (§2.7). Drawn only while film M runs (worldM.visible and its own group) */
    const nightSet = { g: null, tray: null, flames: [], smoke: [], thread: null, ring: null, built: false };
    function buildNightSet() {
      const F = MHALL.F, G = new THREE.Group(); G.visible = false; worldM.add(G); nightSet.g = G;
      const tx = MDAIS.x - MDAIS.w / 2 - 0.36, tz = MDAIS.z;
      nightSet.tray = { x: tx, y: F + 0.347, z: tz };
      const mLacq = M({ color: 0x5a0e08, roughness: 0.35 }), mG = M({ color: 0xd9a63c, roughness: 0.3, metalness: 0.6, emissive: 0x3a2406, emissiveIntensity: 0.5 });
      box(0.52, 0.04, 0.74, tx, F + 0.3, tz, mLacq, G, false);
      box(0.54, 0.012, 0.76, tx, F + 0.325, tz, mG, G, false);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.04, 0.28, 0.04, tx + sx * 0.22, F + 0.14, tz + sz * 0.33, mLacq, G, false);
      const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.19, 0.016, 36), mG); tray.position.set(tx, F + 0.339, tz); G.add(tray);
      // two candles on the far (monk's) side of the table, and their painted flames and glow
      const tFl = tex(makeYinFlame(THREE, cnv)), tGl = tex(makeYinGlow(THREE, cnv)), tSm = tex(makeYinSmoke(THREE, cnv));
      const mWax = M({ color: 0xf2e6c8, roughness: 0.7 });
      for (const sz of [-1, 1]) {
        const cx = tx + 0.18, cz = tz + sz * 0.27;
        cyl(0.018, 0.018, 0.13, cx, F + 0.331 + 0.065, cz, mWax, 12, G);
        const fm = new THREE.SpriteMaterial({ map: tFl, color: 0xffd090, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(fm);
        const fl = new THREE.Sprite(fm); fl.scale.set(0.028, 0.06, 1); fl.position.set(cx, F + 0.331 + 0.155, cz); G.add(fl);
        const hm = new THREE.SpriteMaterial({ map: tGl, color: 0xff9a40, transparent: true, opacity: 0.45, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(hm);
        const halo = new THREE.Sprite(hm); halo.scale.set(0.42, 0.42, 1); halo.position.copy(fl.position); G.add(halo);
        nightSet.flames.push({ fl, halo, k: sz * 2.1, y: fl.position.y });
      }
      // a small brass bowl of sand with three sticks, its smoke rising
      /* (by photograph: on the tray's monk-side rim the sticks stood between the lens and the three in M3's close-up — it
         stands at the table's near corner, beside the offerings, out of both shots' line to them) */
      { const bx = tx - 0.19, bz = tz - 0.27;
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.034, 0.04, 20), M({ color: 0xb8893c, roughness: 0.3, metalness: 0.85 })); bowl.position.set(bx, F + 0.351, bz); G.add(bowl);
        const mStick = M({ color: 0x8a2a18, roughness: 0.8 });
        for (let i = 0; i < 3; i++) { const st = cyl(0.0018, 0.0018, 0.2, bx + (i - 1) * 0.012, F + 0.37 + 0.1, bz + (i - 1) * 0.004, mStick, 5, G); st.rotation.z = (i - 1) * 0.08; }
        for (let i = 0; i < 4; i++) { const m = new THREE.SpriteMaterial({ map: tSm, color: 0xe8e0d8, transparent: true, opacity: 0, depthWrite: false }); mats.push(m);
          const sp = new THREE.Sprite(m); G.add(sp); nightSet.smoke.push({ sp, t: i / 4, x: bx, y: F + 0.57, z: bz }); } }
      // the thread's ring round the three on the tray (the run up to his hands is laid once he has landed: threadLay)
      nightSet.threadMat = M({ color: 0xf2ece0, roughness: 0.85, emissive: 0x2a2620 });
      /* (by photograph: a ring at 0.17 m passed in front of the little one and read across his chest in the close-up — it
         follows the tray's own rim now, round all three at their feet) */
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.0022, 6, 56), nightSet.threadMat); ring.rotation.x = Math.PI / 2; ring.position.set(tx, F + 0.35, tz); G.add(ring);
      nightSet.ring = ring;
    }
    buildNightSet();
    /* the thread from his joined hands down to the ring, sagging between (a tube laid once, when he and his prayer pose have
       landed: the hands' middle read off his bones) */
    function threadLay() {
      if (nightSet.thread || !merit.monk.ready || !merit.monk.model) return;
      const mk = merit.monk, L = mkBone(mk, /LeftHand(_\d+)?$/), R = mkBone(mk, /RightHand(_\d+)?$/);
      if (!L || !R) return;
      mk.model.updateMatrixWorld(true);
      const a = L.getWorldPosition(new THREE.Vector3()).add(R.getWorldPosition(new THREE.Vector3())).multiplyScalar(0.5);
      worldM.worldToLocal(a);
      const T = nightSet.tray, b = new THREE.Vector3(T.x + 0.2, T.y + 0.003, T.z);   // (on the rim's ring, its nearest point to him)
      /* from his joined hands it falls onto the dais, runs to its front and over the gilt lip, and down to the ring (by
         photograph: a sag BELOW both ends — the first cut — ran it through the dais's front, so it seemed to stop in mid-air) */
      const F = MHALL.F, lipX = MDAIS.x - MDAIS.w / 2 - 0.02, topY = F + MDAIS.h + 0.034;   // (a hair over the carpet: at 4 mm the curve dipped into it, a gap in the thread)
      /* three pieces, so no piece can dip under the carpet (a spline through them all did, and broke the thread there): the
         fall from his hands onto the dais, a straight run along it to the lip, and the drop from the lip to the ring */
      const down = new THREE.Vector3(Math.max(lipX + 0.14, a.x - 0.2), topY, a.z + (b.z - a.z) * 0.6);
      const lip = new THREE.Vector3(lipX - 0.005, topY, a.z + (b.z - a.z) * 0.8);
      const curve = new THREE.CurvePath();
      curve.add(new THREE.QuadraticBezierCurve3(a, new THREE.Vector3(down.x + 0.02, (a.y + topY) / 2, (a.z + down.z) / 2), down));
      curve.add(new THREE.LineCurve3(down, lip));
      curve.add(new THREE.QuadraticBezierCurve3(lip, new THREE.Vector3(lip.x - 0.05, topY, lip.z), b));
      nightSet.thread = new THREE.Mesh(new THREE.TubeGeometry(curve, 72, 0.0022, 5, false), nightSet.threadMat);
      nightSet.g.add(nightSet.thread);
    }

