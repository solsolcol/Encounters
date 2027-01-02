    /* ============================================== WORLD R · THE RECEIVING ROOM (CP4, §4.3, §6.2)
       The master's receiving room: 5.4 × 4.6 m, 2.9 high, at x +250. Faded mint distemper over a darker dado, old cement
       tiles, a fibre-board ceiling on battens; one fluorescent tube, a ceiling fan that does not turn and a wall fan that
       does; his teak platform along the back wall under a three-tier altar shelf; a low table at its edge; two glass
       cabinets of amulets; louvred windows with the storm beyond; the door he came in by, and a curtained doorway into
       the house behind the master's left shoulder.
       EVERYTHING THE STORM'S "WHAT CHANGED?" ASKS ABOUT IS INSIDE A PHONE'S SLICE FROM THE MAT (§4.5): a portrait phone
       sees the centre third of the desktop's frame (AUDIT-2026-09), ±0.35 m at the table and ±0.87 m at the back wall
       from where he kneels — so the covered bowl, the cup and the candles are on the low table, the clock hangs beside
       the altar, and the place she steps to on a phone is behind his left shoulder. The four signs (§4.4) are look-spots
       and may sit anywhere: he turns to find them.
       Lit by the presets and painted glows only — never a new light (v15.1). */
    const RMC = {
      PLAT: { x0: -1.5, x1: 1.5, z0: RM.z0, z1: -1.4, top: 0.34 },      // the master's teak platform
      LOWT: { x0: -0.55, x1: 0.55, z0: -1.4, z1: -0.95, top: 0.38 },    // the low table at its edge
      ENTRY: { x0: -1.05, x1: -0.15, h: 2.05 },                          // the door he came in by (front wall)
      CURT: { x0: 1.7, x1: 2.45, h: 2.1 },                               // the curtained doorway into the house (back wall)
      WINL: { z0: -0.55, z1: 0.95, y0: 0.95, y1: 2.15 },                 // the louvred window, left wall
      WINR: { z0: -0.35, z1: 1.15, y0: 0.95, y1: 2.15 },                 // and right
      CLOCK: { x: 0.72, y0: 1.33, y1: 2.05 },                            // the pendulum clock beside the altar
      CUP: [{ x: 0.26, z: -1.03 }, { x: 0.06, z: -1.03 }],               // the water cup, and where it is at flash 2 (§4.5)
      BOWL: { x: -0.28, z: -1.08 },                                       // the covered bowl
      INC: { x: 0.16, z: -1.22 },                                         // the incense cup on the table (off the line to his face:
                                                                          // CP9, by photograph — at x 0 its straight smoke rose
                                                                          // through the master's face in every shot from the mat)
      HER: { door: { x: 1.98, z: -2.36 }, deskStep: { x: 1.72, z: -1.92 }, phoneStep: { x: 0.6, z: -2.25 } },
      EYE: { x: 0, y: 1.0, z: 0.0 }                                        // his eye when he kneels on the mat
    };
    const room = {
      tubeMat: null, tubeHalo: null, tubeCeil: null, tubeK: 1, tubeTo: 1, tubeDie: 0, tubeFlick: 0,
      candles: [], candleK: 0, candleTo: 0, pools: [], wash: null,
      fanBlades: null, fanBlur: null, fanRibbon: null, fanOn: true,
      ribbons: [], curtain: null, curtainBase: null,
      pendulum: null, clockRun: true, clockT: 0, hands: null,
      cup: null, cupAt: 0, cloth: null, clothBase: null, clothW: null, breathT: -1,
      smoke: [], smokeLean: 1,
      views: [], rains: [], floorBands: [], rainK: 0, rainTo: 0,
      drip: null, ripple: null, dripT: 0,
      shakers: [], hangs: [], tremor: 0, shook: false,   // (v24.24: the room under the chant — roomFrame)
      doorPaint: [], doorRain: null, doorVeil: null,      // (v24.26: the yard through the door — doorView)
      last: 0, forced: false
    };
    function buildRoom() {
      const R = worldR, { x0, x1, z0, z1, H } = RM, Wd = x1 - x0, Dp = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const { PLAT, LOWT, ENTRY, CURT, WINL, WINR, CLOCK } = RMC;
      /* (v35.0, 2 Jan 2027; Chad's R391, R392 "Many chapters still look bad", R363: "it must be a total upgrade, even in buildings, floor, wall") THE ROOM ITSELF IS MODELLED NOW (masters/up/e4c1/samnak/samnak.py, the place ph_sam): its walls, floor, boards, windows, doors, seat, table, cabinets and bench, wall for wall where these stand.
         These stay whole in a group of their own (`was`), joined by itself, and step aside when the modelled room has landed; whatever moves, burns, rattles or tells the story is his own as it was. `at9`: where the next thing is put */
      const was = room.was = new THREE.Group(); was.name = 'roomWas'; was.userData.dyn = true; R.add(was);
      let at9 = R;
      const add = (o, p = at9) => { p.add(o); return o; };
      const mesh = (g, m, x, y, z, p = at9) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = !LOW; o.receiveShadow = true; p.add(o); return o; };
      const bx = (w, h, d, m, x, y, z, p = at9) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);
      const cyl = (rt, rb, h, m, x, y, z, seg = 16, p = at9) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z, p);
      const lathe = (pts, m, x, y, z, seg = 20, p = at9) => mesh(new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q[0], q[1])), seg), m, x, y, z, p);
      const flat = (w, h, m, p = at9) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.add(o); return o; };
      const m4 = new THREE.Matrix4();
      /* (v24.24, Chad: "make things move or vibrate or shake as he chants") a thing that rattles under the chant: kept out of
         the room's merge, its own place and turn kept to come back to, and its own phase (roomFrame).
         v24.31 (Chad: "They look like they are flying around detached from where they are"): each rattles about ITS OWN
         base. An instanced group (the cabinets' bottles, scrolls and bundles) rattles instance by instance, each about its
         own origin with its own phase — the group itself was turned about the room's origin, two metres off, and swung
         them up to 14 cm through their glass (tools/probes/shake.mjs). And a thing that stands on its base keeps its foot on
         what it stands on: `base` is the radius of its foot (its lowest ring of points, when its origin is on it), and it
         is lifted by that radius times its tilt, so no edge of it sinks into the shelf as it tips. */
      const footR = (geo) => {
        geo.computeBoundingBox(); const P = geo.attributes.position, y0 = geo.boundingBox.min.y;
        if (Math.abs(y0) > 0.005) return 0;                   // (its origin is not on its foot: it turns about its middle)
        let r = 0; for (let i = 0; i < P.count; i++) if (P.getY(i) < y0 + 0.004) r = Math.max(r, Math.hypot(P.getX(i), P.getZ(i)));
        return r;
      };
      /* (v24.36) `ph`, if given, is its phase: a piece's near and far levels share one, so the level it is drawn in never
         jumps in its rattle */
      const shake = (o, amp = 1, ph = null) => {
        o.userData.dyn = true;
        const s = { o, p: o.position.clone(), r: o.rotation.clone(), ph: ph ?? 0.7 + room.shakers.length * 1.913, amp, base: o.geometry ? footR(o.geometry) : 0 };
        if (o.isInstancedMesh) {
          s.inst = [];
          for (let i = 0; i < o.count; i++) {
            o.getMatrixAt(i, m4); const I = { p: new THREE.Vector3(), q: new THREE.Quaternion(), sc: new THREE.Vector3(), ph: s.ph + i * 2.618 };
            m4.decompose(I.p, I.q, I.sc); s.inst.push(I);
          }
        }
        room.shakers.push(s); return o;
      };

      /* ---- the drawn sheets (the drawers are at the foot of the file) */
      const tTile = tex(makeCementTiles(THREE, cnv)); tTile.repeat.set(Wd / 0.4, Dp / 0.4);
      const tWall = tex(makeMintWall(THREE, cnv, H)); tWall.repeat.set(1 / 2.0, 1 / H);
      const tCeil = tex(makeCeilBoards(THREE, cnv)); tCeil.repeat.set(Wd / 1.2, Dp / 1.2);
      const tPlat = tex(makePlanks(THREE, cnv, 4461)); tPlat.repeat.set((PLAT.x1 - PLAT.x0) / 1.0, (PLAT.z1 - PLAT.z0) / 0.6);
      const tTable = tex(makePlanks(THREE, cnv, 4463, [74, 46, 26])); tTable.repeat.set(1.1, 0.75);
      const tDoor = tex(makePlanks(THREE, cnv, 4465, [86, 56, 34])); tDoor.repeat.set(0.25, 3.4); tDoor.rotation = Math.PI / 2;
      const tMat = tex(makeReedMat(THREE, cnv, 4471)), tMat2 = tex(makeReedMat(THREE, cnv, 4473));
      const tGlow = tex(makeGlow(THREE, cnv)), tFlame = tex(makeFlame(THREE, cnv)), tPuff = tex(makePuff(THREE, cnv));
      const tCurt = tex(makeCurtainPrint(THREE, cnv)); tCurt.repeat.set(2.2, 4.5);

      /* ---- materials */
      const mWall = M({ map: tWall, roughness: 0.93 });
      const mPaint = M({ color: 0x96c4ae, roughness: 0.9 });               // a reveal, a sill: the same distemper, plain
      const mGreen = M({ color: 0x2e4a3c, roughness: 0.55 });              // frames, bars: old dark-green gloss
      const mTeak = M({ color: 0x4a2e1a, roughness: 0.7 });
      const mTeakD = M({ color: 0x2e1c10, roughness: 0.75 });
      const mLacq = M({ color: 0x861414, roughness: 0.42 });               // red lacquer
      const mGold = M({ color: 0xc9a043, roughness: 0.38, metalness: 0.75 });
      const mBrass = M({ color: 0xb8892e, roughness: 0.32, metalness: 0.85 });
      const mSilver = M({ color: 0xc8ccd0, roughness: 0.28, metalness: 0.9 });
      /* (v24.40) the open vessels' own two-sided brass and silver: a lathe's floor faces down and its far inside wall
         away, so from above an open bowl drew as a rim with the platform or the tablet's lettering through it — the
         reviewer's photographs of v24.39's jar shots (the holy-water bowl behind the jar, the incense cup); the class of
         v24.12's offering dish */
      const mBrassIn = M({ color: 0xb8892e, roughness: 0.32, metalness: 0.85, side: THREE.DoubleSide });
      const mSilverIn = M({ color: 0xc8ccd0, roughness: 0.28, metalness: 0.9, side: THREE.DoubleSide });
      const mGlass = M({ color: 0xcfe2dc, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.12, depthWrite: false });
      const mFrost = M({ color: 0xbcd0d4, roughness: 0.35, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide });
      const mWhiteP = M({ color: 0xe8e4da, roughness: 0.5 });
      const mCream = M({ color: 0xe6dfcc, roughness: 0.38, metalness: 0.05 });
      const mConduit = M({ color: 0xd8d6cc, roughness: 0.6 });
      const mRedCloth = M({ color: 0x9a1418, roughness: 0.82, side: THREE.DoubleSide });
      const mCandle = M({ color: 0xf2eee2, roughness: 0.6, emissive: 0x2a1a08, emissiveIntensity: 0.4 });
      const mDarkRoom = M({ color: 0x0c0b0a, roughness: 1 });

      /* ---- the floor, the ceiling, the four walls (the door and the curtain cut from the foot of theirs, the windows
         holed) — each wall one ShapeGeometry whose UVs are its own metres, so the dado sits at a metre everywhere */
      at9 = was;
      const floor = flat(Wd, Dp, M({ map: tTile, roughness: 0.58 })); floor.rotation.x = -Math.PI / 2; floor.position.set(cx, 0, cz); floor.receiveShadow = true;
      const mCeil = M({ map: tCeil, roughness: 0.95, emissive: 0xffffff, emissiveMap: tCeil, emissiveIntensity: 0.32 }); room.ceilMat = mCeil;
      const ceil = flat(Wd, Dp, mCeil); ceil.rotation.x = Math.PI / 2; ceil.position.set(cx, H, cz);
      const wallGeo = (u0, u1, o) => {
        const s = new THREE.Shape(); s.moveTo(u0, 0);
        for (const n of (o.notch || [])) { s.lineTo(n[0], 0); s.lineTo(n[0], n[2]); s.lineTo(n[1], n[2]); s.lineTo(n[1], 0); }
        s.lineTo(u1, 0); s.lineTo(u1, H); s.lineTo(u0, H); s.lineTo(u0, 0);
        for (const h of (o.holes || [])) { const p = new THREE.Path(); p.moveTo(h[0], h[1]); p.lineTo(h[2], h[1]); p.lineTo(h[2], h[3]); p.lineTo(h[0], h[3]); p.lineTo(h[0], h[1]); s.holes.push(p); }
        return new THREE.ShapeGeometry(s);
      };
      const wBack = add(new THREE.Mesh(wallGeo(x0, x1, { notch: [[CURT.x0, CURT.x1, CURT.h]] }), mWall)); wBack.position.z = z0;
      const wFront = add(new THREE.Mesh(wallGeo(-x1, -x0, { notch: [[-ENTRY.x1, -ENTRY.x0, ENTRY.h]] }), mWall)); wFront.rotation.y = Math.PI; wFront.position.z = z1;
      const wLeft = add(new THREE.Mesh(wallGeo(-z1, -z0, { holes: [[-WINL.z1, WINL.y0, -WINL.z0, WINL.y1]] }), mWall)); wLeft.rotation.y = Math.PI / 2; wLeft.position.x = x0;
      const wRight = add(new THREE.Mesh(wallGeo(z0, z1, { holes: [[WINR.z0, WINR.y0, WINR.z1, WINR.y1]] }), mWall)); wRight.rotation.y = -Math.PI / 2; wRight.position.x = x1;
      for (const w of [wBack, wFront, wLeft, wRight]) w.receiveShadow = true;
      at9 = R;
      /* the walls' blockers: thick boxes behind each (the doorways too — he leaves by the door's hotspot, never on foot) */
      walls.push(hidBox(Wd + 1, H, 0.3, cx, H / 2, z0 - 0.15, R), hidBox(Wd + 1, H, 0.3, cx, H / 2, z1 + 0.15, R),
                 hidBox(0.3, H, Dp + 1, x0 - 0.15, H / 2, cz, R), hidBox(0.3, H, Dp + 1, x1 + 0.15, H / 2, cz, R));
      /* a stain where the roof has leaked over the bucket, and one under each window where the rain comes in */
      const tStainA = tex(makeStain(THREE, cnv, 4481)), tStainB = tex(makeStain(THREE, cnv, 4483));
      const stain = (t, w, h, op) => flat(w, h, B({ map: t, transparent: true, depthWrite: false, opacity: op }));
      { const s = stain(tStainA, 0.9, 0.9, 1); s.rotation.x = Math.PI / 2; s.position.set(2.2, H - 0.003, 1.6); }
      { const s = stain(tStainB, 0.9, 0.7, 1); s.rotation.y = Math.PI / 2; s.position.set(x0 + 0.003, 0.62, (WINL.z0 + WINL.z1) / 2); }

      /* ---- the louvred windows: the reveal, the sill, the frame, nine frosted slats open on their carriers, the
         grille, and outside them the painted storm and a sheet of rain on its own scroll (§7.1) */
      const tStormL = tex(makeStormView(THREE, cnv, 4491, false)), tStormR = tex(makeStormView(THREE, cnv, 4493, false));
      const window_ = (side, Wn, tStorm) => {
        const zc = (Wn.z0 + Wn.z1) / 2, zw = Wn.z1 - Wn.z0, yc = (Wn.y0 + Wn.y1) / 2, yh = Wn.y1 - Wn.y0;
        const xw = side < 0 ? x0 : x1, out = side < 0 ? -1 : 1;
        const G = new THREE.Group(); R.add(G); const F9 = new THREE.Group(); was.add(F9);      // (F9: its wood, sill and iron)
        bx(0.18, 0.02, zw, mPaint, xw + out * 0.09, Wn.y1 + 0.01, zc, F9);                    // the head's underside
        bx(0.18, yh, 0.02, mPaint, xw + out * 0.09, yc, Wn.z0 - 0.01, F9);                    // the jambs
        bx(0.18, yh, 0.02, mPaint, xw + out * 0.09, yc, Wn.z1 + 0.01, F9);
        bx(0.26, 0.045, zw + 0.1, mPaint, xw + out * 0.07, Wn.y0 - 0.02, zc, F9);              // the sill, proud of the wall
        const fx = xw + out * 0.1;
        bx(0.05, 0.05, zw, mGreen, fx, Wn.y0 + 0.025, zc, F9); bx(0.05, 0.05, zw, mGreen, fx, Wn.y1 - 0.025, zc, F9);
        bx(0.05, yh, 0.05, mGreen, fx, yc, Wn.z0 + 0.025, F9); bx(0.05, yh, 0.05, mGreen, fx, yc, Wn.z1 - 0.025, F9);
        bx(0.04, yh - 0.1, 0.04, mGreen, fx, yc, zc, F9);                                       // the mullion
        for (const zz of [Wn.z0 + 0.07, zc - 0.04, zc + 0.04, Wn.z1 - 0.07]) bx(0.012, yh - 0.1, 0.012, mSilver, fx - out * 0.02, yc, zz, F9);   // the carriers
        const NS = 9, sg = new THREE.BoxGeometry(0.006, 0.122, (zw - 0.14) / 2 - 0.02);
        for (const half of [-1, 1]) for (let k = 0; k < NS; k++) {
          const s = new THREE.Mesh(sg, mFrost); s.position.set(fx - out * 0.01, Wn.y0 + 0.1 + k * (yh - 0.2) / (NS - 1), zc + half * ((zw - 0.14) / 4 + 0.03));
          s.rotation.z = out * 0.5; G.add(s);
        }
        /* the grille inside the glass: verticals and two flats (Thai lek dad, painted the frames' green) */
        const bars = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.008, 0.008, yh - 0.04, 6), mGreen, 12);
        const m4 = new THREE.Matrix4(); let n = 0;
        for (let k = 0; k < 12; k++) { m4.makeTranslation(xw - out * 0.02, yc, Wn.z0 + 0.06 + k * (zw - 0.12) / 11); bars.setMatrixAt(n++, m4); }
        bars.count = n; F9.add(bars);
        for (const yy of [Wn.y0 + yh * 0.33, Wn.y0 + yh * 0.66]) bx(0.012, 0.03, zw - 0.04, mGreen, xw - out * 0.02, yy, zc, F9);
        /* outside: the storm, painted, and its rain */
        const view = flat(4.6, 3.0, B({ map: tStorm, fog: false, toneMapped: false, color: 0x8a8a96 }), G);
        view.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; view.position.set(xw + out * 1.6, 1.5, zc);
        room.views.push(view);
        /* (v24.5, L5 P2: from a spot near the window wall the gaps between the slats looked past the picture's edges and
           under it, at the bare background's flat colour — the picture is closed into a box on its own material, which the
           lightning lights: its ground laid flat from the wall out to it, its two edge columns carried back to the wall) */
        const onView = (gm, f) => { const uv = gm.attributes.uv; for (let i = 0; i < uv.count; i++) { const [a, b2] = f(uv.getX(i), uv.getY(i)); uv.setXY(i, a, b2); }
                                    const o = new THREE.Mesh(gm, view.material); G.add(o); return o; };
        const ground = onView(new THREE.PlaneGeometry(1.6, 4.6), (a, b2) => [side < 0 ? b2 : 1 - b2, 0.01 + 0.09 * (side < 0 ? a : 1 - a)]);
        ground.rotation.x = -Math.PI / 2; ground.position.set(xw + out * 0.8, 0, zc);
        for (const sd of [-1, 1]) {
          const wing = onView(new THREE.PlaneGeometry(1.6, 3.0), (a, b2) => [(sd > 0) === (side < 0) ? 0.004 : 0.996, b2]);
          wing.rotation.y = sd > 0 ? Math.PI : 0; wing.position.set(xw + out * 0.8, 1.5, zc + sd * 2.3);
        }
        const tRain = tex(makeRainSheet(THREE, cnv, 4501 + room.rains.length)); tRain.repeat.set(3, 1.6);
        const rain = flat(2.6, 1.8, B({ map: tRain, transparent: true, depthWrite: false, opacity: 0, color: 0xc8d4ec, fog: false }), G);
        rain.rotation.y = view.rotation.y; rain.position.set(xw + out * 0.55, 1.5, zc);
        room.rains.push(rain);
        /* the louvres' light on the floor when the lightning comes: blue bands, painted */
        const band = flat(1.1, zw, B({ map: tGlow, transparent: true, depthWrite: false, opacity: 0, color: 0x9ab0ff, blending: THREE.AdditiveBlending }), G);
        band.rotation.x = -Math.PI / 2; band.position.set(xw - out * 0.65, 0.006, zc);
        room.floorBands.push(band);
        return G;
      };
      window_(-1, WINL, tStormL); window_(1, WINR, tStormR);

      /* ---- the door he came in by: a teak frame, the panel door open against the wall, the threshold, and outside the
         yard in the storm under its eave (painted) */
      {
        const xc = (ENTRY.x0 + ENTRY.x1) / 2, w = ENTRY.x1 - ENTRY.x0;
        at9 = was;
        bx(0.07, ENTRY.h + 0.07, 0.2, mTeak, ENTRY.x0 - 0.035, (ENTRY.h + 0.07) / 2, z1 + 0.06);
        bx(0.07, ENTRY.h + 0.07, 0.2, mTeak, ENTRY.x1 + 0.035, (ENTRY.h + 0.07) / 2, z1 + 0.06);
        bx(w + 0.14, 0.07, 0.2, mTeak, xc, ENTRY.h + 0.035, z1 + 0.06);
        bx(w, 0.035, 0.22, mTeakD, xc, 0.0175, z1 + 0.05);
        const hinge = new THREE.Group(); hinge.position.set(ENTRY.x0 + 0.01, 0, z1 - 0.03); hinge.rotation.y = Math.PI - 0.16; was.add(hinge);
        const mDoor = M({ map: tDoor, roughness: 0.62 });
        bx(w - 0.02, ENTRY.h - 0.02, 0.04, mDoor, (w - 0.02) / 2, (ENTRY.h - 0.02) / 2, 0, hinge);
        for (const [py, ph] of [[0.5, 0.62], [1.45, 0.82]]) {
          bx(w - 0.24, ph, 0.012, mTeakD, (w - 0.02) / 2, py, 0.024, hinge);
          bx(w - 0.3, ph - 0.06, 0.014, mDoor, (w - 0.02) / 2, py, 0.028, hinge);
        }
        cyl(0.012, 0.012, 0.03, mBrass, w - 0.1, 1.0, 0.04, 10, hinge).rotation.x = Math.PI / 2;
        at9 = R;
        const tYard = tex(makeStormView(THREE, cnv, 4497, true));
        const v = flat(5.0, 3.2, B({ map: tYard, fog: false, toneMapped: false, color: 0x8a8a96 })); v.rotation.y = Math.PI; v.position.set(xc, 1.25, z1 + 2.4);
        room.views.push(v);
        const paint = [v];                                 // (v24.26: the painted yard, its step and its eave — hidden below)
        /* (v24.5, L5 P1: the painted yard stood 2.4 m out with nothing under it and nothing at its sides, so from inside
           the door a band of the bare background's flat colour showed between the step and the painted earth, and beside
           the step from either side of the room — the picture is closed into a box on its own material: its wet earth laid
           flat under the step and out to it, its edge columns carried back to the wall) */
        const onPic = (gm, f) => { const uv = gm.attributes.uv; for (let i = 0; i < uv.count; i++) { const [a, b2] = f(uv.getX(i), uv.getY(i)); uv.setXY(i, a, b2); }
                                   const o = new THREE.Mesh(gm, v.material); R.add(o); paint.push(o); return o; };
        const gnd = onPic(new THREE.PlaneGeometry(5.0, 2.4), (a, b2) => [a, 0.16 - 0.15 * b2]);
        gnd.rotation.set(-Math.PI / 2, 0, Math.PI); gnd.position.set(xc, -0.3, z1 + 1.25);
        for (const sd of [-1, 1]) {
          const wing = onPic(new THREE.PlaneGeometry(2.35, 3.2), (a, b2) => [sd > 0 ? 0.004 : 0.996, b2]);
          wing.rotation.y = -sd * Math.PI / 2; wing.position.set(xc + sd * 2.5, 1.25, z1 + 1.225);
        }
        const tRainD = tex(makeRainSheet(THREE, cnv, 4507)); tRainD.repeat.set(2.5, 1.6);
        const rd = flat(2.4, 2.6, B({ map: tRainD, transparent: true, depthWrite: false, opacity: 0, color: 0xc8d4ec, fog: false })); rd.rotation.y = Math.PI; rd.position.set(xc, 1.2, z1 + 0.8);
        room.rains.push(rd);
        const step = flat(1.6, 1.6, M({ color: 0x3a3632, roughness: 0.3, metalness: 0.1 })); step.rotation.x = -Math.PI / 2; step.position.set(xc, -0.16, z1 + 0.9);   // the wet step down
        const riser = bx(1.6, 0.16, 0.05, M({ color: 0x4a4440, roughness: 0.6 }), xc, -0.08, z1 + 0.12);
        const eave = flat(2.2, 1.4, mDarkRoom); eave.rotation.x = Math.PI / 2; eave.position.set(xc, ENTRY.h + 0.35, z1 + 0.75);   // the veranda roof over it
        /* (v24.26, Chad: "in the ajahn room, the door looks to the outside scenery but it is drawn so badly?") the painted
           yard is superseded by the yard itself, drawn round the room (doorView): the picture, its ground and wings, the
           step and the eave are hidden from the start, kept rather than removed, and nothing shows them again */
        paint.push(step, riser, eave);
        for (const o of paint) o.visible = false;
        room.doorPaint = paint;
        /* (v24.26) THE YARD'S RAIN, through the door: the engine's streaks (a thin quad each, turned to face him about its
           own fall) in a FIXED box over the yard in front of the door — never in the room, which the engine's own rain
           would fill, since it falls round the lens. doorFrame says how much falls */
        { const N = LOW ? 900 : 2200, B0 = [-9, -0.6, z1 + 0.25], BS = [17, 9.6, 22];
          const seed = new Float32Array(N * 16), corner = new Float32Array(N * 8), idx = [];
          let r = 0x2545f491; const rnd = () => { r ^= r << 13; r >>>= 0; r ^= r >>> 17; r ^= r << 5; r >>>= 0; return r / 4294967296; };
          for (let i = 0; i < N; i++) {
            const a = rnd(), b2 = rnd(), c = rnd(), d = rnd();
            for (let k = 0; k < 4; k++) { const j = i * 4 + k; seed.set([a, b2, c, d], j * 4); corner.set([(k & 1) ? 1 : -1, (k & 2) ? 1 : 0], j * 2); }
            const o = i * 4; idx.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
          }
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 12), 3));
          g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4)); g.setAttribute('aCorner', new THREE.BufferAttribute(corner, 2)); g.setIndex(idx);
          const rm = new THREE.ShaderMaterial({
            uniforms: { uTime: { value: 0 }, uK: { value: 0 }, uB0: { value: new THREE.Vector3(...B0) }, uBS: { value: new THREE.Vector3(...BS) },
                        uWind: { value: new THREE.Vector2(0.12, 0.04) }, uLen: { value: 0.55 }, uWidth: { value: LOW ? 0.016 : 0.011 },
                        uSpeed: { value: 9.0 }, uColor: { value: new THREE.Color(0xc8d4e4) }, uOpacity: { value: 0.42 } },
            vertexShader: `
              uniform float uTime, uK, uLen, uWidth, uSpeed; uniform vec3 uB0, uBS; uniform vec2 uWind;
              attribute vec4 aSeed; attribute vec2 aCorner; varying float vA; varying float vEnd;
              void main() {
                if (aSeed.w > uK) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); vA = 0.0; vEnd = 0.0; return; }
                vec3 w = uB0 + vec3(aSeed.x * uBS.x, mod(aSeed.y * uBS.y - uSpeed * uTime, uBS.y), aSeed.z * uBS.z);
                vec3 dir = normalize(vec3(uWind.x, -1.0, uWind.y));
                vec3 wp = (modelMatrix * vec4(w, 1.0)).xyz;
                vec3 to = wp - cameraPosition;
                vec3 side = normalize(cross(dir, to + vec3(0.0001)));
                vec3 p = wp - dir * uLen * aCorner.y + side * uWidth * aCorner.x;
                float d = length(to);
                vA = (1.0 - smoothstep(9.0, 26.0, d)) * smoothstep(0.6, 1.6, d);
                vEnd = aCorner.y;
                gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
              }`,
            fragmentShader: `
              uniform vec3 uColor; uniform float uOpacity; varying float vA; varying float vEnd;
              void main() {
                float a = uOpacity * vA * (1.0 - vEnd * 0.75) * smoothstep(0.0, 0.12, vEnd) * (1.0 - smoothstep(0.82, 1.0, vEnd));
                if (a < 0.003) discard;
                gl_FragColor = vec4(uColor, a);
              }`,
            transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide
          });
          mats.push(rm);
          const rain = new THREE.Mesh(g, rm); rain.frustumCulled = false; rain.renderOrder = 6; rain.visible = false; rain.userData.dyn = true;
          R.add(rain); room.doorRain = rain; }
        /* (v24.26) THE VEIL: a pane in the opening that MULTIPLIES what is seen through it. The yard is lit by the room's
           own lights (the engine's three are the only lights there are), so the storm's light outside is laid on here:
           doorFrame colours it from the preset's own dome tint, eased with it. It is drawn after the yard and its rain
           and tested against the room's depth, so nothing in the room in front of the door is touched */
        { const vm = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, fog: false, toneMapped: false,
            blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor,
            blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
          mats.push(vm);
          const veil = new THREE.Mesh(new THREE.PlaneGeometry(w, ENTRY.h), vm); veil.rotation.y = Math.PI; veil.position.set(xc, ENTRY.h / 2, z1 + 0.012);
          veil.renderOrder = 7; veil.visible = false; veil.userData.dyn = true; R.add(veil); room.doorVeil = veil; }
      }

      /* ---- the curtained doorway into the house: its frame, the dark passage behind, a plaque over it, and the
         curtain on its rod, drawn not quite across — she stands by it (§4.4) */
      {
        const xc = (CURT.x0 + CURT.x1) / 2, w = CURT.x1 - CURT.x0;
        at9 = was;
        bx(0.07, CURT.h + 0.07, 0.18, mTeak, CURT.x0 - 0.035, (CURT.h + 0.07) / 2, z0 - 0.05);
        bx(0.07, CURT.h + 0.07, 0.18, mTeak, CURT.x1 + 0.035, (CURT.h + 0.07) / 2, z0 - 0.05);
        bx(w + 0.14, 0.07, 0.18, mTeak, xc, CURT.h + 0.035, z0 - 0.05);
        at9 = R;
        const P = new THREE.Group(); P.position.set(xc, 0, z0 - 0.75); R.add(P);    // the passage: four dark faces and a far glimmer
        const pf = (ww, hh, rx, ry, px, py, pz) => { const o = flat(ww, hh, mDarkRoom, P); o.rotation.set(rx, ry, 0); o.position.set(px, py, pz); return o; };
        pf(w + 0.2, 1.4, -Math.PI / 2, 0, 0, 0.002, 0); pf(w + 0.2, 1.4, Math.PI / 2, 0, 0, CURT.h, 0);
        pf(1.4, CURT.h, 0, Math.PI / 2, -w / 2 - 0.1, CURT.h / 2, 0); pf(1.4, CURT.h, 0, -Math.PI / 2, w / 2 + 0.1, CURT.h / 2, 0);
        pf(w + 0.2, CURT.h, 0, 0, 0, CURT.h / 2, -0.7);
        const glim = flat(0.5, 1.2, B({ map: tGlow, transparent: true, depthWrite: false, opacity: 0.22, color: 0x6a5a40, blending: THREE.AdditiveBlending }), P);
        glim.position.set(0.2, 0.9, -0.69);
        cyl(0.01, 0.01, w + 0.18, mBrass, xc, CURT.h - 0.03, z0 + 0.03, 8).rotation.z = Math.PI / 2;
        const cw = 0.64, cg = new THREE.PlaneGeometry(cw, CURT.h - 0.06, 28, 1);
        const pos = cg.attributes.position;
        for (let i = 0; i < pos.count; i++) { const u = (pos.getX(i) + cw / 2) / cw; pos.setZ(i, 0.03 * Math.sin(u * Math.PI * 2 * 5.5)); }
        pos.needsUpdate = true; cg.computeVertexNormals();
        room.curtainBase = new Float32Array(pos.array);
        const cu = new THREE.Mesh(cg, M({ map: tCurt, roughness: 0.92, side: THREE.DoubleSide }));
        cu.position.set(CURT.x0 + cw / 2 + 0.01, (CURT.h - 0.06) / 2, z0 + 0.04); cu.castShadow = !LOW; R.add(cu);
        room.curtain = cu;
        const pl = flat(0.74, 0.185, B({ map: tex(makePlaque(THREE, cnv)) })); pl.position.set(xc, CURT.h + 0.3, z0 + 0.012);
        bx(0.78, 0.22, 0.02, mTeakD, xc, CURT.h + 0.3, z0 + 0.0);
      }

      /* ---- the master's platform: teak boards, a dark fascia, his cushion and the triangular pillow behind him, and
         what lives on it — the betel set, the palm-leaf books, the holy-water bowl, a flask, his mala in its dish */
      {
        const w = PLAT.x1 - PLAT.x0, d = PLAT.z1 - PLAT.z0, pxc = (PLAT.x0 + PLAT.x1) / 2, pzc = (PLAT.z0 + PLAT.z1) / 2;
        at9 = was;
        const top = bx(w, 0.05, d, [mTeak, mTeak, M({ map: tPlat, roughness: 0.58 }), mTeak, mTeak, mTeak], pxc, PLAT.top - 0.025, pzc);
        solids.push(top);
        bx(w, PLAT.top - 0.05, 0.04, mTeakD, pxc, (PLAT.top - 0.05) / 2, PLAT.z1 - 0.02);
        bx(0.04, PLAT.top - 0.05, d, mTeakD, PLAT.x0 + 0.02, (PLAT.top - 0.05) / 2, pzc);
        bx(0.04, PLAT.top - 0.05, d, mTeakD, PLAT.x1 - 0.02, (PLAT.top - 0.05) / 2, pzc);
        bx(w + 0.03, 0.02, 0.02, mTeak, pxc, PLAT.top - 0.06, PLAT.z1 + 0.005);        // the nosing
        at9 = R;
        const T0 = PLAT.top;
        bx(0.9, 0.05, 0.9, mGold, MASTER.x, T0 + 0.025, MASTER.z);
        bx(0.86, 0.075, 0.86, M({ color: 0x8a1a1c, roughness: 0.75 }), MASTER.x, T0 + 0.055, MASTER.z);
        /* the mon khwan: a triangular pillow, red with gold seams, against the wall behind him */
        const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(0.36, 0); tri.lineTo(0.04, 0.4); tri.lineTo(0, 0.4); tri.lineTo(0, 0);
        const tg = new THREE.ExtrudeGeometry(tri, { depth: 0.56, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 });
        const pil = mesh(tg, M({ color: 0x9a1c1e, roughness: 0.7 }), -0.28, T0, PLAT.z0 + 0.04); pil.rotation.y = Math.PI / 2;
        const tray = lathe([[0, 0], [0.15, 0], [0.16, 0.025], [0.15, 0.03]], mBrassIn, 0.98, T0 + 0.002, -2.22, 24);
        for (const [ox, oz, hh] of [[-0.06, -0.05, 0.07], [0.05, -0.06, 0.05], [0.07, 0.05, 0.06], [-0.05, 0.06, 0.08]])
          lathe([[0, 0], [0.028, 0], [0.034, hh * 0.6], [0.022, hh], [0.026, hh + 0.008]], mBrass, 0.98 + ox, T0 + 0.025, -2.22 + oz, 14);
        void tray;
        const mCloth = M({ color: 0xb06a2c, roughness: 0.85 });
        bx(0.46, 0.055, 0.075, mCloth, -1.08, T0 + 0.028, -2.32).rotation.y = 0.12;
        bx(0.46, 0.055, 0.075, mCloth, -1.06, T0 + 0.083, -2.31).rotation.y = 0.06;
        bx(0.42, 0.05, 0.07, M({ color: 0x7a2a1e, roughness: 0.85 }), -1.0, T0 + 0.025, -2.18).rotation.y = -0.1;
        bx(0.006, 0.061, 0.08, mGold, -1.08, T0 + 0.03, -2.32).rotation.y = 0.12;
        lathe([[0, 0], [0.07, 0], [0.12, 0.05], [0.125, 0.07], [0.118, 0.072]], mSilverIn, -0.74, T0 + 0.002, -1.62, 24);
        const grass = M({ color: 0x5a8a3a, roughness: 0.8, side: THREE.DoubleSide });
        for (let k = 0; k < 5; k++) { const g = flat(0.012, 0.16, grass); g.position.set(-0.74 + (k - 2) * 0.012, T0 + 0.1, -1.62); g.rotation.set(0.3, k * 0.6, (k - 2) * 0.18); }
        cyl(0.055, 0.055, 0.28, M({ color: 0xb02828, roughness: 0.45 }), 1.12, T0 + 0.14, -1.68);
        cyl(0.04, 0.05, 0.05, mWhiteP, 1.12, T0 + 0.305, -1.68);
        lathe([[0, 0], [0.032, 0], [0.036, 0.09], [0.034, 0.095]], mGlass, 1.0, T0, -1.62, 14);
        lathe([[0, 0], [0.07, 0], [0.08, 0.012]], mBrassIn, 0.52, T0 + 0.002, -1.6, 20);
        const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0085, 8, 6), M({ color: 0x3a2014, roughness: 0.5 }), 54);
        for (let k = 0; k < 54; k++) { const a = k / 54 * Math.PI * 2; m4.makeTranslation(0.52 + Math.cos(a) * 0.05, T0 + 0.02, -1.6 + Math.sin(a) * 0.04); beads.setMatrixAt(k, m4); }
        R.add(beads);
      }

      /* ---- the low table at the platform's edge, and what is on it: the covered bowl (§4.4), the incense, the slate,
         his water, two candles in brass, the matches, the dish where the teacher's offering goes */
      {
        const w = LOWT.x1 - LOWT.x0, d = LOWT.z1 - LOWT.z0, tx = (LOWT.x0 + LOWT.x1) / 2, tz = (LOWT.z0 + LOWT.z1) / 2;
        at9 = was;
        const top = bx(w, 0.04, d, [mTeakD, mTeakD, M({ map: tTable, roughness: 0.5 }), mTeakD, mTeakD, mTeakD], tx, LOWT.top - 0.02, tz);
        solids.push(top);
        for (const [lx, lz] of [[LOWT.x0 + 0.05, LOWT.z0 + 0.05], [LOWT.x1 - 0.05, LOWT.z0 + 0.05], [LOWT.x0 + 0.05, LOWT.z1 - 0.05], [LOWT.x1 - 0.05, LOWT.z1 - 0.05]])
          bx(0.05, LOWT.top - 0.04, 0.05, mTeakD, lx, (LOWT.top - 0.04) / 2, lz);
        bx(w - 0.08, 0.06, 0.02, mTeakD, tx, LOWT.top - 0.07, LOWT.z1 - 0.03);
        bx(w - 0.08, 0.06, 0.02, mTeakD, tx, LOWT.top - 0.07, LOWT.z0 + 0.03);
        at9 = R;
        const T = LOWT.top;
        /* the covered bowl: a brass bowl on a footed tray (phan) under a red cloth that falls in folds to the tray —
           (v24.39) the FALLBACK now: Chad's ghost jar stands in its place (below), and these three hide when it lands, so
           they are kept out of the room's merge (a merged mesh cannot be hidden) */
        const BW = RMC.BOWL;
        const bowlTray = lathe([[0, 0], [0.06, 0], [0.05, 0.03], [0.13, 0.045], [0.135, 0.06], [0.125, 0.062]], mBrass, BW.x, T, BW.z, 28);
        const bowlBrass = lathe([[0, 0], [0.06, 0], [0.1, 0.03], [0.115, 0.08], [0.11, 0.084]], mBrass, BW.x, T + 0.06, BW.z, 28);
        bowlTray.userData.dyn = true; bowlBrass.userData.dyn = true;
        const cg = new THREE.PlaneGeometry(0.42, 0.42, 26, 26); cg.rotateX(-Math.PI / 2);
        const cp = cg.attributes.position, base = new Float32Array(cp.count * 3), wts = new Float32Array(cp.count);
        const RIM = 0.118, TOPY = 0.144;
        for (let i = 0; i < cp.count; i++) {
          const u = cp.getX(i), v = cp.getZ(i), r = Math.hypot(u, v), a = Math.atan2(v, u);
          let px, py, pz;
          if (r <= RIM) { py = TOPY + 0.016 * (1 - (r / RIM) ** 2); px = u; pz = v; wts[i] = 1 - (r / RIM) ** 2; }
          else {
            const s = r - RIM, fold = 0.012 * Math.min(1, s / 0.05) * Math.sin(a * 7 + 0.6), drop = Math.min(s, 0.075);
            const rr = RIM + 0.012 + s * 0.25 + fold + Math.max(0, s - 0.075) * 0.85;
            py = TOPY - drop * 0.95 - Math.max(0, s - 0.075) * 0.05; px = Math.cos(a) * rr; pz = Math.sin(a) * rr; wts[i] = 0;
            py = Math.max(py, 0.064);
          }
          base[i * 3] = px; base[i * 3 + 1] = py; base[i * 3 + 2] = pz;
        }
        cp.array.set(base); cp.needsUpdate = true; cg.computeVertexNormals();
        const cloth = new THREE.Mesh(cg, mRedCloth); cloth.position.set(BW.x, T, BW.z); cloth.castShadow = !LOW; R.add(cloth);
        room.cloth = cloth; room.clothBase = base; room.clothW = wts;
        /* (v24.39) THE GHOST JAR — Chad: "You can replace ep4 chp 1, the red clothed jar in the ajahn's room with this model"
           ("Thai ghost jar หม้อแม่นาค" by N0M4DXII, Sketchfab, CC BY-NC-SA 4.0, credited): a clay pot, its mouth tied under a
           red cloth with a silver band, a yantra wheel inked on top. Prepared to the bowl's own height (16 cm) with its base
           on the bowl's spot, so every shot, sign and smoke path that looks there is unmoved (masters/v24.39/make.sh: its
           metal kept to the band, as the author's own render has it; levelled). It lands under the curtain; the bowl, its
           tray and its cloth then hide. Its cloth's DOME breathes as the bowl's cloth did — the vertices above the band,
           weighted to the middle (measured on the file: the band at 12.8–13.5 cm, the dome to 16 cm, radius 9.5 cm) — and
           at the storm's third flash the jar lies turned, as the cloth did (clothShift). */
        parseOnce('e4ghostjar').then(({ scene: js }) => {
          if (!alive) return;
          const j = js.clone(true);
          j.position.set(BW.x, T, BW.z);
          let jm = null;
          j.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; if (!jm) jm = o; } });
          R.add(j);
          if (jm) {
            /* its own copy of the geometry (the parsed original is never touched), and the dome's weights in the mesh's
               own (quantized) units: the file's node carries the dequantizing scale, so a lift in metres is divided by it */
            jm.geometry = jm.geometry.clone(); jm.updateMatrix();
            const P = jm.geometry.attributes.position, me = jm.matrix.elements, idx = [], w = [], base = new Float32Array(P.count);
            const v = new THREE.Vector3(), sm = (a, b, x) => { const q = Math.max(0, Math.min(1, (x - a) / (b - a))); return q * q * (3 - 2 * q); };
            for (let i = 0; i < P.count; i++) {
              base[i] = P.getY(i);
              v.set(P.getX(i), P.getY(i), P.getZ(i)).applyMatrix4(jm.matrix);
              if (v.y <= 0.136) continue;
              const r = Math.hypot(v.x, v.z), wt = sm(0.136, 0.152, v.y) * Math.max(0, 1 - (r / 0.095) ** 2);
              if (wt > 0.002) { idx.push(i); w.push(wt); }
            }
            room.jarB = { attr: P, base, idx, w, lift: 0.018 / Math.max(1e-6, Math.hypot(me[4], me[5], me[6])) };
          }
          /* (v24.40) its contact shadow, painted (v9.3: on a phone nothing casts one): the bowl stood on its brass tray, the
             jar stands on the bare wood, and the reviewer's close-ups found it set down rather than resting. A soft dark
             disc a millimetre over the table under it, dark to just past its widest (9.5 cm: the camera sees the table
             only outside the bulge, so a disc of the jar's own size hid under it and read as nothing) and gone by 15 cm,
             a child of the jar so the storm's turn carries it */
          { const [cs] = cnv(64), cx2 = cs.getContext('2d'), gr = cx2.createRadialGradient(32, 32, 2, 32, 32, 32);
            gr.addColorStop(0, 'rgba(0,0,0,0.6)'); gr.addColorStop(0.62, 'rgba(0,0,0,0.52)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
            cx2.fillStyle = gr; cx2.fillRect(0, 0, 64, 64);
            const sh = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), new THREE.MeshBasicMaterial({ map: tex(done(THREE, cs, false)),
              transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
            sh.rotation.x = -Math.PI / 2; sh.position.y = 0.001; sh.renderOrder = -1; j.add(sh); }
          room.jar = j;
          if (room.clothShifted) { j.rotation.y = 0.45; j.position.x = BW.x + 0.028; j.position.z = BW.z - 0.012; }
          bowlTray.visible = false; bowlBrass.visible = false; cloth.visible = false;
        }).catch(err => { console.warn('e4ghostjar failed to load', err); if (ctx.loadFail) ctx.loadFail('e4ghostjar', err); });
        /* (v35.0, 2 Jan 2027, Chad's R367 "Why are there some object, models, props ... with no shadows?") EVERY THING ON THE LOW TABLE RESTS ON IT: a soft shade under each, as wide as its foot and a little over, gone within two fingers; it goes with whatever moves (the cup at the second flash) and is gone with whatever is taken away */
        const shade9 = (box) => { const [c] = cnv(64), g = c.getContext('2d'), d = g.createImageData(64, 64); for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const u = Math.abs(x - 31.5) / 32, v = Math.abs(y - 31.5) / 32, e = box ? Math.hypot(Math.max(0, u - 0.62), Math.max(0, v - 0.62)) / 0.38 : Math.max(0, Math.hypot(u, v) - 0.55) / 0.45, k = Math.max(0, 1 - e); d.data[(y * 64 + x) * 4 + 3] = 255 * 0.58 * k * k * (3 - 2 * k); } g.putImageData(d, 0, 0); return new THREE.MeshBasicMaterial({ map: tex(done(THREE, c, false)), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }); };
        const round9 = shade9(false), box9 = shade9(true), under = (P, m, x, y, z, w, d, ry = 0) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); q.rotation.set(-Math.PI / 2, 0, ry); q.position.set(x, y, z); q.renderOrder = -1; q.userData.dyn = true; P.add(q); return q; };
        under(R, round9, RMC.INC.x, T + 0.0012, RMC.INC.z, 0.135, 0.135); under(R, box9, 0.21, T + 0.001, -1.25, 0.325, 0.245, -0.12); under(R, box9, 0.15, T + 0.0012, -1.02, 0.078, 0.06, 0.3); under(R, round9, -0.06, T + 0.0012, -1.03, 0.175, 0.175); for (const sx2 of [-0.42, 0.42]) under(R, round9, sx2, T + 0.001, -1.3, 0.15, 0.15);
        room.under9 = { round9, box9, under };
        /* the incense: a small brass cup of sand and three sticks; their tips glow */
        const IC = RMC.INC;
        lathe([[0, 0], [0.03, 0], [0.042, 0.04], [0.045, 0.05], [0.04, 0.052]], mBrassIn, IC.x, T + 0.002, IC.z, 18);
        /* (v24.40) its sand, at the sticks' feet (they stand from 4 cm up): before this the cup was empty and open */
        const sand = new THREE.Mesh(new THREE.CircleGeometry(0.0432, 18), M({ color: 0x6e6252, roughness: 1 }));
        sand.rotation.x = -Math.PI / 2; sand.position.set(IC.x, T + 0.044, IC.z); R.add(sand);
        const stick = M({ color: 0x8a2a1a, roughness: 0.8 });
        for (let k = 0; k < 3; k++) {
          const s = cyl(0.0026, 0.0026, 0.24, stick, IC.x + (k - 1) * 0.008, T + 0.16, IC.z, 5); s.rotation.z = (k - 1) * 0.07;
          const tip = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlow, color: 0xff6a2a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
          tip.scale.set(0.014, 0.014, 1); tip.position.set(IC.x + (k - 1) * 0.008 - Math.sin((k - 1) * 0.07) * 0.12, T + 0.28, IC.z); R.add(tip);
        }
        /* the slate, in its frame; the master writes his day on it (CP8 draws the word) */
        const sc = cnv(256)[0]; sc.height = 180;
        const sx = sc.getContext('2d'); sx.fillStyle = '#20262a'; sx.fillRect(0, 0, 256, 180);
        for (let i = 0; i < 300; i++) { sx.fillStyle = `rgba(200,210,214,${(Math.random() * 0.05).toFixed(3)})`; sx.fillRect(Math.random() * 256, Math.random() * 180, 2, 1); }
        const st = tex(done(THREE, sc, false)); room.slate = { canvas: sc, ctx: sx, tex: st };
        bx(0.25, 0.012, 0.18, mTeak, 0.21, T + 0.006, -1.25).rotation.y = -0.12;
        const sl = flat(0.22, 0.155, M({ map: st, roughness: 0.85 })); sl.rotation.set(-Math.PI / 2, 0, -0.12); sl.position.set(0.21, T + 0.0125, -1.25);
        bx(0.05, 0.008, 0.008, mWhiteP, 0.31, T + 0.016, -1.18);                                   // chalk
        /* his water: an enamel cup, white with a blue rim — it moves along the table at flash 2 */
        const cupG = new THREE.Group(); cupG.position.set(RMC.CUP[0].x, T, RMC.CUP[0].z); R.add(cupG);
        lathe([[0, 0], [0.034, 0], [0.038, 0.08], [0.04, 0.084]], mWhiteP, 0, 0, 0, 18, cupG);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.039, 0.003, 6, 20), M({ color: 0x1e3c8a, roughness: 0.4 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.084; cupG.add(rim);
        const hd = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.004, 6, 12, Math.PI), mWhiteP); hd.position.set(0.04, 0.045, 0); hd.rotation.z = -Math.PI / 2; cupG.add(hd);
        const water = flat(0.07, 0.07, M({ color: 0x9ab0b8, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.8 }), cupG); water.rotation.x = -Math.PI / 2; water.position.y = 0.07;
        /* (v24.31) its foot's radius, the lathe's first ring: roomFrame lifts it by this times its tip */
        under(cupG, round9, 0, 0.0012, 0, 0.125, 0.125);
        room.cup = cupG; room.cupFoot = 0.034;
        /* (v24.12) the wet ring it leaves where it stood — the storm film's close shot shows the cup moved by the ring beside it */
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.029, 0.037, 24), M({ color: 0x1a110b, roughness: 0.25, transparent: true, opacity: 0.5,
          depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
        ring.rotation.x = -Math.PI / 2; ring.position.set(RMC.CUP[0].x, T + 0.0008, RMC.CUP[0].z); ring.visible = false; R.add(ring); room.cupRing = ring;
        bx(0.05, 0.016, 0.035, M({ color: 0xc8a030, roughness: 0.6 }), 0.15, T + 0.008, -1.02).rotation.y = 0.3;     // the matches
        /* the offering dish (v24.12: its own two-sided silver — a lathe's floor faces down, so from above only the rim was
           drawn and the dish read as a hollow grey ring in the storm film's close shot of the cup beside it; and 4 mm off
           the wood, or its floor, drawn now, shares a plane with the table top (a jagged star of wood in the silver) or,
           at 2 mm, with the candles' painted pool laid over the table there (room.pools, LOWT.top + 0.002 — a pinwheel of
           its wedges)) */
        lathe([[0, 0], [0.05, 0], [0.062, 0.012], [0.058, 0.014]], M({ color: 0xc8ccd0, roughness: 0.28, metalness: 0.9, side: THREE.DoubleSide }), -0.06, T + 0.004, -1.03, 22);
        for (const sx2 of [-0.42, 0.42]) {
          lathe([[0, 0], [0.045, 0], [0.04, 0.012], [0.012, 0.02], [0.01, 0.07], [0.025, 0.08], [0.022, 0.086]], mBrass, sx2, T, -1.3, 18);
          room.candles.push(candle(sx2, T + 0.086, -1.3, 0.16));
        }
      }

      /* ---- the altar shelf (a hing phra): three red-lacquered tiers stepping back up the wall, gold edges, gilt
         brackets, a valance; the Buddha on the top tier (v24.14, Chad's model; a gilded chedi stood in for it until then);
         candles, incense, water, fruit, marigolds, two jasmine garlands; ribbons on its ends that the wall fan's air takes
         (§4.4 — beside the smoke that does not go with it) */
      {
        const Z = z0;
        /* (v24.14) each tier 10 cm deeper, so the top one seats Chad's Buddha ("Yoga - Buddha" by T.Koeniger, Sketchfab, CC
           BY 4.0 — 0.32 m tall and 0.185 deep, on a tier that was 0.12): everything on a tier keeps its distance from the
           tier's FRONT lip (ZF), so the shelf reads as it did with the image added above; the back panel and the brackets
           stay on the wall */
        const DEEP = 0.10, ZF = Z + DEEP;
        const tiers = [[0.9, 1.95, 0.26 + DEEP], [0.78, 2.17, 0.19 + DEEP], [0.66, 2.39, 0.12 + DEEP]];
        for (const [w, y, d] of tiers) { bx(w, 0.03, d, mLacq, 0, y, Z + d / 2); bx(w, 0.014, 0.012, mGold, 0, y + 0.002, Z + d - 0.004); }
        bx(0.92, 0.55, 0.012, mLacq, 0, 2.2, Z + 0.006);
        for (const [x, y] of [[-0.46, 2.2], [0.46, 2.2]]) bx(0.016, 0.57, 0.016, mGold, x, y, Z + 0.012);
        bx(0.94, 0.016, 0.016, mGold, 0, 2.48, Z + 0.012);
        for (const bxp of [-0.33, 0.33]) {
          const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.2, 0); sh.quadraticCurveTo(0.06, -0.04, 0, -0.2); sh.lineTo(0, 0);
          const br = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.024, bevelEnabled: false }), mGold, bxp - 0.012, 1.935, Z); br.rotation.y = -Math.PI / 2;
        }
        const val = flat(0.9, 0.11, B({ map: tex(makeValance(THREE, cnv)), transparent: true })); val.position.set(0, 1.88, ZF + 0.262);
        /* tier 3: the Buddha, highest, as a home altar keeps it (v24.14, Chad's model — the gilded chedi stood in for the image
           until it landed, and stands until it loads, v4.7), and two small brass bowls before it */
        const chedi = lathe([[0, 0], [0.06, 0], [0.06, 0.02], [0.05, 0.02], [0.05, 0.035], [0.042, 0.035], [0.045, 0.06], [0.04, 0.1], [0.028, 0.12],
               [0.02, 0.125], [0.02, 0.135], [0.016, 0.135], [0.016, 0.145], [0.012, 0.15], [0.009, 0.2], [0.004, 0.25], [0, 0.26]], mGold, 0, 2.405, ZF + 0.06, 20);
        /* (kept out of the room's merge, which bakes every still gold mesh into one and removes the original — hiding the
           original then hid nothing: photographed, the chedi stood in front of the Buddha) */
        chedi.userData.dyn = true;
        parseOnce('e4buddha').then(({ scene: bs }) => {
          if (!alive) return;
          const b = bs.clone(true);
          b.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
          b.position.set(0, 2.405, Z + (0.12 + DEEP) / 2 + 0.005); R.add(b);
          chedi.visible = false;
        }).catch(err => { console.warn('e4buddha failed to load', err); if (ctx.loadFail) ctx.loadFail('e4buddha', err); });
        for (const x of [-0.22, 0.22]) shake(lathe([[0, 0], [0.02, 0], [0.034, 0.03], [0.036, 0.034]], mBrass, x, 2.405, ZF + 0.06, 16), 1.1);
        /* tier 2: vases of marigolds, glasses of water */
        /* (v24.31) each vase's marigolds are its own bunch, a child of the vase, so they rattle IN it: the thirty were one
           group turned about the room's origin, and flew 23 cm out of their vases (tools/probes/shake.mjs) */
        const mariG = new THREE.IcosahedronGeometry(0.018, 1), mariM = M({ color: 0xf08a1a, roughness: 0.8 });
        for (const x of [-0.28, 0.28]) {
          const vase = shake(lathe([[0, 0], [0.03, 0], [0.024, 0.02], [0.034, 0.07], [0.024, 0.11], [0.03, 0.12]], mBrass, x, 2.185, ZF + 0.09, 16), 1.2);
          const mari = new THREE.InstancedMesh(mariG, mariM, 15);
          for (let k = 0; k < 15; k++) { const a = k * 2.39, rr = 0.012 + (k % 5) * 0.009; m4.makeTranslation(Math.cos(a) * rr, 2.31 - 2.185 + (k % 3) * 0.018, Math.sin(a) * rr); mari.setMatrixAt(k, m4); }
          vase.add(mari);
        }
        for (const x of [-0.1, 0.1]) shake(lathe([[0, 0], [0.018, 0], [0.02, 0.05], [0.021, 0.052]], mGlass, x, 2.185, ZF + 0.09, 12), 1.3);
        /* (v24.17) a Nang Kwak between the glasses — Chad's scan, the beckoning lady a shop keeps facing its door, below
           the Buddha as a home altar keeps her; the light cut the tray's piece is, 12 cm on her base */
        parseOnce('e4nangkwak').then(({ scene: ns }) => {
          if (!alive) return;
          const n = ns.clone(true); n.updateMatrixWorld(true);
          const bb = new THREE.Box3().setFromObject(n); n.scale.setScalar(0.12 / Math.max(1e-3, bb.max.y - bb.min.y));
          n.updateMatrixWorld(true); bb.setFromObject(n);
          n.position.set(-(bb.min.x + bb.max.x) / 2, 2.185 - bb.min.y, ZF + 0.07 - (bb.min.z + bb.max.z) / 2);
          n.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; bronzeLift(o); } });
          R.add(n);
        }).catch(err => { console.warn('e4nangkwak failed to load', err); if (ctx.loadFail) ctx.loadFail('e4nangkwak', err); });
        /* (v24.20) a Phra Rahu beside her, to her right — the image a Thai altar keeps against misfortune: Rahu who swallows
           the moon, a black bust with no body below the chest (the discus cut it away), rising from clouds, both hands
           holding the gold moon at his open mouth. Made from photographs of the REAL ones (Chad: "your rahu dont even look
           like the real thing. When you generate such statues or even amulets, you must always research real images first
           and base it off real image references") — Wat Si Sa Thong's great black Rahu with its golden moon, a black altar
           Rahu with a gold orb, an antique bronze one — as the reference picture's image references, then Meshy
           (masters/v24.20/make.sh). Black lacquer and gold leaf: the gold is metal by its own sheet and takes the bronze's
           lift. 15 cm tall at x −0.185, which keeps a centimetre's air to the glass of water and the marigold vase either
           side of him */
        parseOnce('e4rahu').then(({ scene: rs }) => {
          if (!alive) return;
          const r2 = rs.clone(true); r2.updateMatrixWorld(true);
          const bb = new THREE.Box3().setFromObject(r2); r2.scale.setScalar(0.15 / Math.max(1e-3, bb.max.y - bb.min.y));
          r2.updateMatrixWorld(true); bb.setFromObject(r2);
          r2.position.set(-0.185 - (bb.min.x + bb.max.x) / 2, 2.185 - bb.min.y, ZF + 0.07 - (bb.min.z + bb.max.z) / 2);
          r2.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; bronzeLift(o); } });
          R.add(r2);
        }).catch(err => { console.warn('e4rahu failed to load', err); if (ctx.loadFail) ctx.loadFail('e4rahu', err); });
        /* tier 1: the altar's incense, candles, a plate of bananas, a green coconut */
        lathe([[0, 0], [0.04, 0], [0.058, 0.04], [0.062, 0.06], [0.056, 0.064]], mBrass, 0, 1.965, ZF + 0.15, 20);
        for (let k = 0; k < 5; k++) { const s = cyl(0.0018, 0.0018, 0.2, M({ color: 0xc23a1c, roughness: 0.8 }), (k - 2) * 0.012, 2.1, ZF + 0.15, 5); s.rotation.z = (k - 2) * 0.05; }
        for (const x of [-0.38, 0.38]) {
          lathe([[0, 0], [0.025, 0], [0.008, 0.012], [0.007, 0.05], [0.016, 0.056]], mBrass, x, 1.965, ZF + 0.15, 14);
          room.candles.push(candle(x, 2.021, ZF + 0.15, 0.09));
        }
        lathe([[0, 0], [0.09, 0], [0.1, 0.012]], mSilver, -0.2, 1.965, ZF + 0.15, 22);
        const ban = M({ color: 0xd8c040, roughness: 0.6 });
        for (let k = 0; k < 5; k++) {
          const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.05, 0.05, 0), new THREE.Vector3(0.1, 0.03, 0));
          const b = mesh(new THREE.TubeGeometry(curve, 8, 0.012, 6), ban, -0.27, 1.985 + k * 0.004, ZF + 0.1 + k * 0.022); b.rotation.y = -0.3 + k * 0.05;
        }
        const coco = mesh(new THREE.SphereGeometry(0.06, 14, 10), M({ color: 0x6a9a3a, roughness: 0.55 }), 0.22, 2.025, ZF + 0.15); coco.scale.set(1, 1.1, 1);
        shake(coco, 0.8);
        /* the garlands: jasmine in a U from the tier's lip, a red tassel — (v24.31) each hung on its own pivot on the lip,
           the line through both its ends, so the chant swings it a little out from the shelf as one string (roomFrame,
           room.hangs) and both ends stay on the lip; the pair was one group turned about the room's origin, and swung 13 cm */
        const jasG = new THREE.SphereGeometry(0.008, 6, 5), jasM = M({ color: 0xf4f0e4, roughness: 0.7 });
        const rosG = new THREE.SphereGeometry(0.012, 6, 5), rosM = M({ color: 0xb4141c, roughness: 0.7 });
        for (const gx of [-0.16, 0.16]) {
          const pv = new THREE.Group(); pv.position.set(gx, 1.95, ZF + 0.265); pv.userData.dyn = true; R.add(pv);
          const jas = new THREE.InstancedMesh(jasG, jasM, 31), ros = new THREE.InstancedMesh(rosG, rosM, 7);
          let ji = 0, ri = 0;
          for (let k = 0; k <= 26; k++) { const u = k / 26; m4.makeTranslation((u - 0.5) * 0.16, -Math.sin(u * Math.PI) * 0.1, 0); jas.setMatrixAt(ji++, m4); }
          for (let k = 0; k < 7; k++) { m4.makeTranslation(0, 1.84 - k * 0.018 - 1.95, 0.001); (k < 4 ? jas : ros).setMatrixAt(k < 4 ? ji++ : ri++, m4); }
          for (let k = 0; k < 4; k++) { m4.makeTranslation((k - 1.5) * 0.008, 1.76 - (k % 2) * 0.01 - 1.95, 0.001); ros.setMatrixAt(ri++, m4); }
          jas.count = ji; ros.count = ri; pv.add(jas); pv.add(ros);
          room.hangs.push({ g: pv, ph: 1.1 + gx * 9, amp: 0.35, sway: false });
        }
        /* the ribbons on the shelf's ends: red, yellow, green; the fan's air takes them right */
        const ribC = [0xc81e24, 0xe8b020, 0x2a8a4a];
        for (const end of [-0.45, 0.45]) for (let k = 0; k < 3; k++) {
          const g = new THREE.PlaneGeometry(0.022, 0.3, 1, 6); g.translate(0, -0.15, 0);
          const rib = new THREE.Mesh(g, M({ color: ribC[k], roughness: 0.6, side: THREE.DoubleSide }));
          rib.position.set(end + (k - 1) * 0.024, 1.95, ZF + 0.262); R.add(rib);
          room.ribbons.push({ m: rib, ph: k * 1.7 + end * 3, base: new Float32Array(g.attributes.position.array) });
        }
        /* the altar's own smoke rises and goes with the fan's air, to the right: the control beside the table's */
        room.smoke.push(smokePath([[0, 2.08, ZF + 0.15], [0.01, 2.26, ZF + 0.15], [0.09, 2.42, ZF + 0.17], [0.26, 2.56, ZF + 0.2], [0.5, 2.68, ZF + 0.25], [0.78, 2.76, ZF + 0.32]], 24, 5.8, 0.32));
      }

      /* ---- the table's smoke, which does not: it rises, turns against the fan and goes down to the cloth (§4.4, §7.6) */
      {
        const I = RMC.INC, BW = RMC.BOWL, T = LOWT.top;
        room.smoke.push(smokePath([[I.x, T + 0.29, I.z], [I.x - 0.005, T + 0.45, I.z + 0.004], [I.x - 0.05, T + 0.58, I.z + 0.04], [BW.x + 0.13, T + 0.6, BW.z - 0.04],
                                   [BW.x + 0.03, T + 0.44, BW.z - 0.01], [BW.x, T + 0.24, BW.z], [BW.x, T + 0.17, BW.z]], 30, 5.2, 0.36));
        /* and after the storm, when every sign has settled (§4.6, ending A): the same stick's smoke rising straight and
           going with the fan like the altar's (smoke[2], off until roomCtl.smokeStraight) */
        room.smoke.push(smokePath([[I.x, T + 0.29, I.z], [I.x + 0.004, T + 0.47, I.z], [I.x + 0.02, T + 0.64, I.z + 0.01], [I.x + 0.08, T + 0.8, I.z + 0.03],
                                   [I.x + 0.2, T + 0.94, I.z + 0.06]], 26, 5.6, 0.34));
      }

      /* ---- the pendulum clock beside the altar: a teak case, a glass door, the dial at twenty to five, the pendulum
         (it stops at flash 3, §4.5) */
      {
        const xc = CLOCK.x, h = CLOCK.y1 - CLOCK.y0, yc = (CLOCK.y0 + CLOCK.y1) / 2, Z = z0;
        /* (v24.12) a case with a WINDOW: the pendulum hung inside a solid 10 cm box and was never seen, so "the clock has
           stopped" (flash 3) showed nothing in any shot. The case is a back 6 cm deep, and in front of it the dial's board,
           a bottom rail and two stiles, the pendulum swinging between them behind the glass; every front face stays at
           Z + 0.1, under the dial, the hands and the glass as before */
        bx(0.26, h, 0.06, mTeak, xc, yc, Z + 0.03);
        { const wTop = CLOCK.y1 - 0.26, wBot = CLOCK.y0 + 0.06;
          bx(0.26, CLOCK.y1 - wTop, 0.04, mTeak, xc, (CLOCK.y1 + wTop) / 2, Z + 0.08);      // the dial's board
          bx(0.26, wBot - CLOCK.y0, 0.04, mTeak, xc, (wBot + CLOCK.y0) / 2, Z + 0.08);      // the bottom rail
          for (const sd of [-1, 1]) bx(0.03, wTop - wBot, 0.04, mTeak, xc + sd * 0.115, (wTop + wBot) / 2, Z + 0.08); }   // the stiles
        const crest = new THREE.Shape(); crest.moveTo(-0.15, 0); crest.lineTo(0.15, 0); crest.lineTo(0.12, 0.05); crest.quadraticCurveTo(0, 0.13, -0.12, 0.05); crest.lineTo(-0.15, 0);
        mesh(new THREE.ExtrudeGeometry(crest, { depth: 0.11, bevelEnabled: false }), mTeakD, xc, CLOCK.y1, Z);
        bx(0.29, 0.03, 0.12, mTeakD, xc, CLOCK.y0 + 0.015, Z + 0.06);
        const dial = flat(0.17, 0.17, M({ map: tex(makeClockDial(THREE, cnv)), roughness: 0.5, transparent: true })); dial.position.set(xc, CLOCK.y1 - 0.13, Z + 0.101);
        const hm = M({ color: 0x1a1612, roughness: 0.5 });
        const hand = (len, wid) => { const g = new THREE.Group(); g.position.set(xc, CLOCK.y1 - 0.13, Z + 0.104); const b = new THREE.Mesh(new THREE.BoxGeometry(wid, len, 0.002), hm); b.position.y = len / 2 - 0.008; g.add(b); R.add(g); return g; };
        const hh = hand(0.045, 0.006), mh = hand(0.066, 0.004);
        hh.rotation.z = -((4 + 40 / 60) / 12) * Math.PI * 2; mh.rotation.z = -(40 / 60) * Math.PI * 2;
        room.hands = { hh, mh };
        const pend = new THREE.Group(); pend.position.set(xc, CLOCK.y1 - 0.25, Z + 0.07); R.add(pend);
        const rod = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.3, 0.004), mBrass); rod.position.y = -0.15; pend.add(rod);
        const bob = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.008, 22), mBrass); bob.rotation.x = Math.PI / 2; bob.position.y = -0.31; pend.add(bob);
        room.pendulum = pend;
        const gl = flat(0.22, h - 0.06, mGlass); gl.position.set(xc, yc, Z + 0.103);
        bx(0.22, 0.012, 0.004, mBrass, xc, CLOCK.y1 - 0.22, Z + 0.105);
      }

      /* ---- the wall fan, high on the back wall left of the altar: an old Hatari-style head on its bracket, three pale
         blades and the blur they make, a red ribbon on the guard streaming in its own air — the air goes right (+x) */
      {
        const P0 = new THREE.Vector3(-1.75, 2.28, z0 + 0.26);
        bx(0.05, 0.05, 0.22, mWhiteP, P0.x, P0.y + 0.02, z0 + 0.11);
        cyl(0.05, 0.06, 0.06, mWhiteP, P0.x, P0.y - 0.04, z0 + 0.24, 14);
        const head = new THREE.Group(); head.position.copy(P0); R.add(head);
        head.lookAt(P0.x + 1, P0.y - 0.28, P0.z + 0.62);
        const mFanBody = M({ color: 0xd4d2c8, roughness: 0.45 });
        const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.16, 16), mFanBody); motor.rotation.x = Math.PI / 2; motor.position.z = -0.1; head.add(motor);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.006, 6, 40), mSilver); head.add(ring);
        const ring2 = ring.clone(); ring2.position.z = -0.04; ring2.scale.setScalar(0.96); head.add(ring2);
        for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, sp = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.2, 4), mSilver); sp.position.set(Math.cos(a) * 0.1, Math.sin(a) * 0.1, 0.004); sp.rotation.z = a - Math.PI / 2; head.add(sp); }
        const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.01, 16), M({ color: 0x2a4aa0, roughness: 0.4 })); badge.rotation.x = Math.PI / 2; badge.position.z = 0.012; head.add(badge);
        const blades = new THREE.Group(); blades.position.z = -0.02; head.add(blades);
        const mBlade = M({ color: 0xa8c8e0, roughness: 0.3, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
        for (let k = 0; k < 3; k++) { const b = new THREE.Mesh(new THREE.CircleGeometry(0.1, 10, -0.5, 1.0), mBlade); b.position.set(0, 0, 0); b.rotation.z = k * Math.PI * 2 / 3; b.scale.set(1.7, 1, 1); blades.add(b); }
        room.fanBlades = blades;
        const blur = new THREE.Mesh(new THREE.CircleGeometry(0.18, 32), B({ map: tGlow, color: 0xbcd4e4, transparent: true, opacity: 0.18, depthWrite: false })); blur.position.z = -0.018; head.add(blur);
        room.fanBlur = blur;
        const rg = new THREE.PlaneGeometry(0.016, 0.26, 1, 8); rg.translate(0, -0.13, 0); rg.rotateX(-Math.PI / 2);
        const rb = new THREE.Mesh(rg, M({ color: 0xd01820, roughness: 0.6, side: THREE.DoubleSide })); rb.position.set(0.17, 0.08, 0.01); head.add(rb);
        room.fanRibbon = { m: rb, base: new Float32Array(rg.attributes.position.array) };
        /* its flex down the wall to a socket, in a conduit as old houses here run them */
        bx(0.018, 2.28 - 1.2, 0.012, mConduit, -1.6, (2.28 + 1.2) / 2, z0 + 0.008);
        bx(0.07, 0.11, 0.02, mWhiteP, -1.6, 1.15, z0 + 0.01);
      }

      /* ---- the fluorescent tube on its batten over the space between them, and its painted light; the ceiling fan that
         does not turn; the switch by the curtained door and the conduit up to both */
      {
        const ty = H, tz = -0.62;
        bx(1.26, 0.045, 0.075, mWhiteP, 0, ty - 0.0225, tz);
        const tubeM = B({ color: 0xeafff4 }); room.tubeMat = tubeM;
        cyl(0.013, 0.013, 1.18, tubeM, 0, ty - 0.062, tz, 10).rotation.z = Math.PI / 2;
        for (const e of [-0.6, 0.6]) cyl(0.018, 0.018, 0.03, M({ color: 0x8a8a84, roughness: 0.5 }), e, ty - 0.062, tz, 8).rotation.z = Math.PI / 2;
        const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlow, color: 0xd8ffea, transparent: true, depthWrite: false, opacity: 0.42, blending: THREE.AdditiveBlending }));
        halo.scale.set(1.9, 0.42, 1); halo.position.set(0, ty - 0.07, tz); R.add(halo); room.tubeHalo = halo;
        const cg = flat(2.6, 1.4, B({ map: tGlow, color: 0xcff6e2, transparent: true, depthWrite: false, opacity: 0.3, blending: THREE.AdditiveBlending }));
        cg.rotation.x = Math.PI / 2; cg.position.set(0, ty - 0.004, tz); room.tubeCeil = cg;
        const fz = 0.55, mFan = M({ color: 0xd6c8b2, roughness: 0.55 });
        cyl(0.012, 0.012, 0.32, mWhiteP, 0, ty - 0.16, fz, 8);
        cyl(0.06, 0.06, 0.03, mWhiteP, 0, ty - 0.012, fz, 16);
        cyl(0.1, 0.085, 0.09, mFan, 0, ty - 0.36, fz, 18);
        for (let k = 0; k < 3; k++) {
          const a = k / 3 * Math.PI * 2 + 0.4, bl = bx(0.56, 0.008, 0.115, mFan, Math.cos(a) * 0.38, ty - 0.385, fz + Math.sin(a) * 0.38);
          bl.rotation.y = -a; bl.rotation.x = 0.1;
          bx(0.16, 0.01, 0.03, mSilver, Math.cos(a) * 0.12, ty - 0.38, fz + Math.sin(a) * 0.12).rotation.y = -a;
        }
        bx(0.08, 0.12, 0.022, mWhiteP, 1.5, 1.3, z0 + 0.011);
        for (const sx2 of [-0.016, 0.016]) bx(0.014, 0.024, 0.008, M({ color: 0x3a3a38, roughness: 0.5 }), 1.5 + sx2, 1.31, z0 + 0.025);
        bx(0.018, H - 1.36, 0.012, mConduit, 1.5, (H + 1.36) / 2, z0 + 0.008);
        bx(0.018, 0.012, Math.abs(tz - z0), mConduit, 1.5, H - 0.008, (tz + z0) / 2);
        bx(1.5 - 0.62, 0.012, 0.018, mConduit, (1.5 + 0.62) / 2, H - 0.008, tz);
      }

      /* ---- the glass cabinets of amulets on the side walls: teak carcass, a cupboard below, three glass shelves, red
         velvet boards of amulets behind them, and on the shelves takrut, bottles of oil, small wrapped bundles */
      const cabs = [];
      /* (v24.36) the carcass in teak with its grain (the reviewer: "a dark box with no grain, next to a bench that has grain"),
         and the glass shelves' green front edges */
      const tCab = tex(makePlanks(THREE, cnv, 4519, [70, 44, 25])), tCabD = tex(makePlanks(THREE, cnv, 4521, [46, 28, 16]));
      const mCab = M({ map: tCab, roughness: 0.68 }), mCabD = M({ map: tCabD, roughness: 0.72 });
      const mGlassEdge = M({ color: 0x86ae9c, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.6 });
      const cabinet = (side, zA, zB, seed) => {
        const xw = side < 0 ? x0 : x1, dep = 0.42, xc = xw - side * dep / 2, zl = zB - zA, zc = (zA + zB) / 2, Hc = 1.95;
        const G = new THREE.Group(); R.add(G); const C9 = new THREE.Group(); was.add(C9);      // (C9: its wood)
        bx(dep, 0.06, zl, mCabD, xc, 0.03, zc, C9);
        bx(dep, 0.04, zl, mCab, xc, Hc - 0.02, zc, C9);
        bx(dep + 0.03, 0.035, zl + 0.04, mCabD, xc - side * 0.015, Hc + 0.017, zc, C9);
        for (const zz of [zA, zB]) bx(dep, Hc, 0.03, mCab, xc, Hc / 2, zz + (zz === zA ? 0.015 : -0.015), C9);
        bx(0.03, 0.7, zl - 0.06, mCab, xc - side * (dep / 2 - 0.015), 0.38, zc, C9);                         // the cupboard's doors
        bx(0.006, 0.6, 0.004, mTeakD, xc - side * (dep / 2 - 0.0), 0.38, zc, C9);
        for (const zz of [zc - 0.06, zc + 0.06]) bx(0.02, 0.06, 0.012, mBrass, xc - side * (dep / 2 + 0.005), 0.45, zz, C9);
        /* (v24.36) the velvet from the cupboard's top to the carcass's (0.735-1.91): an independent reviewer saw the green
           wall in a band over the old board (0.75-1.86) and a line under it */
        const board = flat(zl - 0.03, 1.175, M({ map: tex(makeAmuletBoard(THREE, cnv, seed)), roughness: 0.85 }), G);
        board.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; board.position.set(xw - side * 0.02, 0.735 + 1.175 / 2, zc);
        for (const yy of [0.74, 1.14, 1.54]) {
          bx(dep - 0.06, 0.008, zl - 0.06, mGlass, xc + side * 0.01, yy, zc, G);
          bx(0.006, 0.0085, zl - 0.06, mGlassEdge, xc - side * 0.17, yy, zc, G);   // (v24.36) its front edge, green as thick glass is: the shelf a piece stands on is seen
        }
        bx(dep - 0.01, 0.02, zl - 0.04, mCabD, xc, 0.725, zc, C9);          // (v24.36) the cupboard's top under the lowest glass: the wall no longer shows through it
        const gf = flat(zl - 0.06, Hc - 0.8, mGlass, G); gf.rotation.y = board.rotation.y; gf.position.set(xc - side * (dep / 2 - 0.01), 0.72 + (Hc - 0.8) / 2, zc);
        bx(0.025, Hc - 0.8, 0.025, mTeak, xc - side * (dep / 2 - 0.012), 0.72 + (Hc - 0.8) / 2, zc, C9);
        cabs.push({ side, xw, xc, dep, zA, zB, zc, zl, G, board, seed });
        const body = hidBox(dep, Hc, zl, xc, Hc / 2, zc, R); solids.push(body);
      };
      cabinet(-1, -2.5, -1.15, 4511); cabinet(1, -1.6, -0.45, 4513);
      {
        const bottles = new THREE.InstancedMesh(new THREE.LatheGeometry([[0, 0], [0.016, 0], [0.017, 0.045], [0.008, 0.06], [0.007, 0.075], [0.009, 0.078]].map(q => new THREE.Vector2(q[0], q[1])), 10),
                                                M({ color: 0x9a5a18, roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.86 }), 24);
        const tak = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.006, 0.006, 0.07, 8), M({ color: 0xb88a4a, roughness: 0.3, metalness: 0.8 }), 40);
        const bun = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.035, 0.04), M({ color: 0xd8c08a, roughness: 0.9 }), 12);
        const r = rng(4521); let nb = 0, nt = 0, nu = 0; const q = new THREE.Quaternion(), e = new THREE.Euler(), s1 = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
        for (const cb of cabs) for (const yy of [0.748, 1.148, 1.548]) {
          let z = cb.zA + 0.07;
          while (z < cb.zB - 0.07) {
            const x = cb.xc + cb.side * 0.02 + (r() - 0.5) * 0.12, k = r();
            if (k < 0.34 && nb < 24) { m4.makeTranslation(x, yy, z); bottles.setMatrixAt(nb++, m4); z += 0.06; }
            else if (k < 0.82 && nt < 40) { e.set(0, r() * 0.6, Math.PI / 2); q.setFromEuler(e); m4.compose(v.set(x, yy + 0.006, z), q, s1); tak.setMatrixAt(nt++, m4); z += 0.03; }
            else if (nu < 12) { e.set(0, r(), 0); q.setFromEuler(e); m4.compose(v.set(x, yy + 0.018, z), q, s1); bun.setMatrixAt(nu++, m4); z += 0.08; }
            else z += 0.05;
          }
        }
        bottles.count = nb; tak.count = nt; bun.count = nu; R.add(bottles); R.add(tak); R.add(bun);
        shake(bottles, 0.5); shake(tak, 0.4); shake(bun, 0.3);   // (v24.24: the cabinets' glass and brass rattle with it)
        /* (v24.36, Chad, 2 Nov 2026: "in the ajahn samnak, the amulet display shelf can have real amulets instead of
           generated ones, but it should look more like the yin, barang, ghost based kind of amulets. But base the model
           generation off real yin amulets when you generate more models.") THE CABINETS' STOCK, MODELLED — each kind
           made from photographs of real pieces (docs/research/V24.36-YIN-STOCK.md: every name, its sources, its
           photographs; masters/v24.36/make.sh: the pictures, the Meshy jobs, the prep). On each glass shelf the figures
           stand facing the room (a Kuman Thong, a Phra Ngang Ta Daeng, a Nang Tani), dealt in turn, with a bottle of nam man phrai or a pair of Chad's takrut lying between
           them; on the velvet behind, a row of phrai tablets to a bay, clear of the figures in front. Near and far levels
           as the shop's stock (manyOf, stockLod — the room's frame asks too), each kind shaking with the room as the
           stand-ins did, near and far in one phase. A stand-in above goes only once its model has landed (v4.7): the
           bundles with the figures, the bottles with the oil, the brass tubes with the takrut, the board's painted
           amulets with the tablets */
        const YIN = { figs: ['e4kuman', 'e4ngang', 'e4tani'], oil: 'e4phraioil', tabs: ['e4phraitab', 'e4praicase', 'e4tanitab'], tak: 'e4takrutsm' };   // (v24.36, Chad: "Why so many rounded amulets?" — three shapes on the velvet: the brown oval, the black bell in its case, the green standing figure)
        const YH = { e4kuman: 0.085, e4ngang: 0.08, e4tani: 0.085, e4phraioil: 0.05, e4phraitab: 0.045, e4praicase: 0.045, e4tanitab: 0.055, e4takrutsm: 1.0 };   // (the takrut's file is 1 m, stood at s 0.07: the shop's KIND_H)
        const yr = rng(4529), SH3 = [0.748, 1.148, 1.548], slots = { fig: [], oil: [], tak: [], tab: [] };
        for (const cb of cabs) {
          const ry0 = -cb.side * Math.PI / 2, xs = cb.xc - cb.side * 0.03, xb = cb.xw - cb.side * 0.03;
          SH3.forEach((yy, si) => {
            /* (v24.36, the reviewer: "the same five pieces repeat in nearly the same order on every shelf") each shelf deals
               its own seeded order — a figure half the time, never the same kind twice running, a phial or a takrut between —
               each piece a little larger or smaller than the last (no two real pieces are one size), and nothing stands
               behind the doors' middle post */
            let z = cb.zA + 0.08, lastF = -1, lastW = '';
            const clearOfPost = (zz, w) => Math.abs(zz - cb.zc) > 0.045 + w / 2;
            while (z < cb.zB - 0.08) {
              const u = yr(); let what = lastW !== 'fig' && u < 0.55 ? 'fig' : u < 0.78 ? 'oil' : 'tak';
              if (what === lastW) what = what === 'oil' ? 'tak' : 'oil';      // (v24.37, the reviewer: "three identical bottles at even spacing") never one thing twice running
              if (what === 'fig') { if (z + 0.12 > cb.zB - 0.04) break;
                if (!clearOfPost(z + 0.05, 0.05)) { z += 0.04; continue; }
                let kf = Math.floor(yr() * YIN.figs.length); if (kf === lastF) kf = (kf + 1) % YIN.figs.length; lastF = kf;
                slots.fig.push({ c: cb, kind: kf, x: xs + (yr() - 0.5) * 0.05, y: yy, z: z + 0.05, ry: ry0 + (yr() - 0.5) * 0.4, s: 0.86 + yr() * 0.26 }); z += 0.095 + yr() * 0.06; }
              else if (what === 'oil') { if (!clearOfPost(z + 0.03, 0.03)) { z += 0.04; continue; }
                slots.oil.push({ c: cb, x: xs + (yr() - 0.5) * 0.08, y: yy, z: z + 0.03, ry: ry0 + (yr() - 0.5) * 0.5, s: 0.8 + yr() * 0.35 }); z += 0.05 + yr() * 0.045; }   // (its front to the room: Meshy's glass is opaque, its takrut and figure lie on the phial's face)
              else { if (!clearOfPost(z + 0.04, 0.08)) { z += 0.04; continue; }
                slots.tak.push({ c: cb, x: xs + (yr() - 0.5) * 0.06, y: yy + 0.0185, z: z + 0.04, ry: ry0 + (yr() - 0.5) * 0.7, rz: Math.PI / 2, s: 0.065 + yr() * 0.012 }); z += 0.08 + yr() * 0.03; }   // (one at a slant: a pair one behind the other read as stacked)
              lastW = what;
            }
            /* the bay's tablets in two rows, as pieces are pinned on a dealer's velvet, the lower row's foot over the figures'
               heads — (v24.37, the reviewer: "the same three amulets repeat in a perfect grid, in strict order, on every row",
               and "the gold seated figure looks like it is standing on a round medallion") each row dealt by the seeded stream
               (never one kind twice running, a gap where a piece has gone, each pinned a little off its neighbours' line), and
               the rows held low in their bay: a row high under the next shelf showed THROUGH that glass shelf, from the glass,
               at the feet of the figures standing on it */
            for (const [r2, yT] of (si < 2 ? [[0, yy + 0.11], [1, yy + 0.168]] : [[0, yy + 0.12], [1, yy + 0.205]]))
              { let lastK = -1;
                for (let zt = cb.zA + 0.07 + r2 * 0.05 + yr() * 0.03; zt < cb.zB - 0.06; zt += 0.085 + yr() * 0.035) {
                  if (Math.abs(zt - cb.zc) <= 0.035 || yr() < 0.14) continue;
                  let kk = Math.floor(yr() * YIN.tabs.length); if (kk === lastK) kk = (kk + 1 + Math.floor(yr() * 2)) % YIN.tabs.length; lastK = kk;
                  slots.tab.push({ c: cb, kind: kk, x: xb, y: yT + (yr() - 0.5) * 0.008, z: zt, ry: ry0 + (yr() - 0.5) * 0.06 }); } }
          });
        }
        /* (v24.36, the reviewer: "Nothing has a shelf lip, glass edge or contact shadow under it") a soft dark patch on the
           glass under each piece, painted (v9.3: a phone casts no shadows), one InstancedMesh a cabinet; it stays where the
           piece rests while the piece rattles */
        { const gs = new THREE.PlaneGeometry(1, 1); gs.rotateX(-Math.PI / 2);
          const msh = new THREE.MeshBasicMaterial({ map: tGlow, color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false });
          const dq = new THREE.Quaternion(), de = new THREE.Euler(), dv = new THREE.Vector3(), ds = new THREE.Vector3(), dm = new THREE.Matrix4();
          for (const cb of cabs) {
            const all = [...slots.fig.map(sl => [sl, 0.06 * (sl.s || 1), 0.05 * (sl.s || 1)]), ...slots.oil.map(sl => [sl, 0.032 * (sl.s || 1), 0.032 * (sl.s || 1)]),
                         ...slots.tak.map(sl => [sl, 0.085, 0.03])].filter(([sl]) => sl.c === cb);
            if (!all.length) continue;
            const im = new THREE.InstancedMesh(gs, msh, all.length);
            all.forEach(([sl, w, d], i) => { de.set(0, sl.ry || 0, 0); dq.setFromEuler(de);
              dm.compose(dv.set(sl.x, sl.y - (sl.rz ? 0.0185 : 0) + 0.0015, sl.z), dq, ds.set(w, 1, d)); im.setMatrixAt(i, dm); });
            im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.userData.dyn = true; R.add(im);
          }
        }
        /* (v24.37, the reviewer: "the hanging amulets ... no hooks, pins or cords and no shadows, so they look like they
           hover") each tablet pinned to the velvet — a brass pin at its top — with its soft shadow on the velvet behind it,
           painted (v9.3), one InstancedMesh of each a cabinet */
        { const gv = new THREE.PlaneGeometry(1, 1), gp = new THREE.BoxGeometry(1, 1, 1);
          const msv = new THREE.MeshBasicMaterial({ map: tGlow, color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false });
          const mpin = M({ color: 0xc8a050, roughness: 0.35, metalness: 0.8 });
          const pq = new THREE.Quaternion(), pe = new THREE.Euler(), pv = new THREE.Vector3(), ps = new THREE.Vector3(), pm = new THREE.Matrix4();
          for (const cb of cabs) {
            const mine = slots.tab.filter(sl => sl.c === cb); if (!mine.length) continue;
            const sh = new THREE.InstancedMesh(gv, msv, mine.length), pn = new THREE.InstancedMesh(gp, mpin, mine.length);
            mine.forEach((sl, i) => {
              const h = YH[YIN.tabs[sl.kind]];
              pe.set(0, sl.ry, 0); pq.setFromEuler(pe);
              pm.compose(pv.set(cb.xw - cb.side * 0.0222, sl.y + h * 0.5 - 0.006, sl.z + 0.003), pq, ps.set(0.052, h + 0.018, 1)); sh.setMatrixAt(i, pm);
              pm.compose(pv.set(sl.x + cb.side * 0.003, sl.y + h + 0.004, sl.z), pq, ps.set(0.005, 0.006, 0.005)); pn.setMatrixAt(i, pm);
            });
            for (const im of [sh, pn]) { im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.userData.dyn = true; R.add(im); }
          }
        }
        const stood = (amp, then) => (ims) => { const ph = 0.7 + room.shakers.length * 1.913; for (const im of ims) shake(im, amp, ph); then(); };
        for (const cb of cabs) {
          const mine = (list) => list.filter(sl => sl.c === cb);
          YIN.figs.forEach((key, ki) => manyOf(key, mine(slots.fig).filter(sl => sl.kind === ki), R, YH[key], stood(0.3, () => { bun.visible = false; })));
          manyOf(YIN.oil, mine(slots.oil), R, YH[YIN.oil], stood(0.5, () => { bottles.visible = false; }));
          manyOf(YIN.tak, mine(slots.tak), R, YH[YIN.tak], stood(0.4, () => { tak.visible = false; }));
          YIN.tabs.forEach((key, ti) => manyOf(key, mine(slots.tab).filter(sl => sl.kind === ti), R, YH[key], stood(0.12, () => {
            if (cb.plain) return; cb.plain = true;                          // (the first kind to hang takes the painted ones down)
            cb.board.material.map = tex(makeAmuletBoard(THREE, cnv, cb.seed, true)); cb.board.material.needsUpdate = true; })));
        }
      }

      /* ---- the yant cloths on the wall either side of the altar, and the gold shop's calendar */
      {
        const hang = (kind, x, y) => {
          /* (v24.24) hung on a pivot at its rod, so the chant can swing it out from the wall (roomFrame) */
          const pv = new THREE.Group(); pv.position.set(x, y + 0.245, z0 + 0.012); pv.userData.dyn = true; R.add(pv);
          const c2 = flat(0.36, 0.48, M({ map: tex(makeYantCloth(THREE, cnv, kind)), roughness: 0.9, side: THREE.DoubleSide }), pv); c2.position.set(0, -0.245, -0.004);
          room.hangs.push({ g: pv, ph: 0.4 + room.hangs.length * 2.3 });
          cyl(0.005, 0.005, 0.42, M({ color: 0x9a8a5a, roughness: 0.7 }), x, y + 0.245, z0 + 0.012, 6).rotation.z = Math.PI / 2;
          bx(0.002, 0.07, 0.002, M({ color: 0xd8d0b8, roughness: 0.8 }), x - 0.12, y + 0.28, z0 + 0.012).rotation.z = 0.8;
          bx(0.002, 0.07, 0.002, M({ color: 0xd8d0b8, roughness: 0.8 }), x + 0.12, y + 0.28, z0 + 0.012).rotation.z = -0.8;
        };
        hang('grid', -1.12, 1.62); hang('wheel', 1.22, 1.62);
        const cal = flat(0.36, 0.59, M({ map: tex(makeGoldCalendar(THREE, cnv)), roughness: 0.75 })); cal.position.set(-2.2, 1.5, z0 + 0.006);
      }

      /* ---- along the walls: the fridge by the door with a kettle on it; a bench under the left window; red plastic
         stools stacked in the corner; a bucket under the leak (it drips in the storm); the client's mat and the one the
         translator kneels on */
      {
        const F = { x: 1.62, z: 1.7 };
        const fr = bx(0.56, 0.86, 0.56, mCream, F.x, 0.43, F.z); solids.push(fr);
        bx(0.004, 0.8, 0.5, M({ color: 0x8a8678, roughness: 0.5 }), F.x - 0.282, 0.43, F.z - 0.0);
        bx(0.02, 0.22, 0.03, mSilver, F.x - 0.29, 0.6, F.z - 0.2);
        bx(0.2, 0.04, 0.004, mSilver, F.x - 0.283, 0.8, F.z + 0.1).rotation.y = Math.PI / 2;
        lathe([[0, 0], [0.075, 0], [0.085, 0.13], [0.07, 0.17], [0.04, 0.19], [0.04, 0.2]], mSilver, F.x + 0.06, 0.86, F.z - 0.02, 18);
        bx(0.012, 0.08, 0.012, mSilver, F.x - 0.04, 0.98, F.z - 0.02).rotation.z = 0.7;
        for (const ox of [-0.16, -0.08]) lathe([[0, 0], [0.026, 0], [0.03, 0.09], [0.031, 0.092]], mGlass, F.x + ox, 0.86, F.z + 0.12, 12);
        cyl(0.07, 0.07, 0.1, M({ color: 0xa81a1a, roughness: 0.35, metalness: 0.4 }), F.x + 0.12, 0.91, F.z + 0.15, 18);
        at9 = was;
        const bench = bx(0.36, 0.045, 1.2, M({ map: tex(makePlanks(THREE, cnv, 4531)), roughness: 0.62 }), x0 + 0.24, 0.42, 0.2); solids.push(bench);
        for (const [lx, lz] of [[x0 + 0.1, -0.35], [x0 + 0.38, -0.35], [x0 + 0.1, 0.75], [x0 + 0.38, 0.75]]) bx(0.04, 0.4, 0.04, mTeakD, lx, 0.2, lz);
        at9 = R;
        bx(0.3, 0.12, 0.22, M({ color: 0x3a5a7a, roughness: 0.9 }), x0 + 0.24, 0.5, 0.45).rotation.y = 0.2;
        const mRed = M({ color: 0xc41c1c, roughness: 0.48 });
        const stool = lathe([[0, 0], [0.17, 0], [0.165, 0.005], [0.145, 0.29], [0.155, 0.3], [0.15, 0.31], [0, 0.31]], mRed, -2.28, 0, 1.62, 22);
        for (let k = 1; k < 4; k++) lathe([[0, 0], [0.17, 0], [0.165, 0.005], [0.145, 0.29], [0.155, 0.3], [0.15, 0.31], [0, 0.31]], mRed, -2.28, k * 0.055, 1.62, 22);
        solids.push(hidBox(0.36, 0.5, 0.36, -2.28, 0.25, 1.62, R));
        const bk = lathe([[0, 0], [0.13, 0], [0.155, 0.3], [0.16, 0.31], [0.15, 0.31], [0.125, 0.012]], M({ color: 0x2a6ab4, roughness: 0.4, side: THREE.DoubleSide }), 2.22, 0, 1.58, 22);
        void bk;
        const wtr = new THREE.Mesh(new THREE.CircleGeometry(0.14, 22), M({ color: 0x4a5a6a, roughness: 0.04, metalness: 0.3 })); wtr.rotation.x = -Math.PI / 2; wtr.position.set(2.22, 0.18, 1.58); R.add(wtr);
        solids.push(hidBox(0.34, 0.4, 0.34, 2.22, 0.2, 1.58, R));
        const drip = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 5), M({ color: 0xbcd0e0, roughness: 0.05, transparent: true, opacity: 0.8 }));
        drip.position.set(2.22, H - 0.01, 1.58); drip.visible = false; R.add(drip); room.drip = drip;
        const rip = new THREE.Mesh(new THREE.RingGeometry(0.01, 0.014, 20), B({ color: 0xd8e4f0, transparent: true, opacity: 0, depthWrite: false })); rip.rotation.x = -Math.PI / 2; rip.position.set(2.22, 0.182, 1.58); R.add(rip); room.ripple = rip;
        const mat = flat(0.9, 1.3, M({ map: tMat, roughness: 0.9 })); mat.rotation.x = -Math.PI / 2; mat.position.set(CMAT.x, 0.004, CMAT.z); mat.receiveShadow = true;
        const mat2 = flat(0.72, 1.12, M({ map: tMat2, roughness: 0.9 })); mat2.rotation.set(-Math.PI / 2, 0, 0.12); mat2.position.set(-0.98, 0.004, -0.2); mat2.receiveShadow = true;
      }

      /* ---- the painted candlelight: a pool on the table, a wash on the wall behind him (where his shadow will be, §7.4) */
      {
        const pool = flat(1.1, 0.6, B({ map: tGlow, color: 0xffa250, transparent: true, depthWrite: false, opacity: 0.2, blending: THREE.AdditiveBlending }));
        pool.rotation.x = -Math.PI / 2; pool.position.set(0, LOWT.top + 0.002, -1.18); room.pools.push(pool);
        const wash = flat(2.4, 1.7, B({ map: tGlow, color: 0xff9a48, transparent: true, depthWrite: false, opacity: 0.1, blending: THREE.AdditiveBlending }));
        wash.position.set(0, 1.35, z0 + 0.01); room.wash = wash;
      }
      /* THE MODELLED ROOM: two lights worked out by themselves, the tube's (the day's picture) and the candles' (the night's); roomFrame says how much of each there is, at every moment of the storm */
      if (ctx.props && ctx.props.place) ctx.props.place(R, 'ph_sam', { back: 0.5, paints: { tabd: [0.92, 0.72, 0.42], tabb: [0.92, 0.72, 0.42], teaka: [0.60, 0.44, 0.34], teakb: [0.55, 0.48, 0.24], teakc: [0.52, 0.35, 0.24], teakd: [0.60, 0.44, 0.32], tile9: [1.85, 1.70, 1.60], dado: [1.35, 1.46, 1.56], mint: [0.58, 0.75, 0.70] }      /* (by his own pictures of 26 December, paint by paint: dark brown wood with an orange grain, never pink; his tiles nearly white, 2 Jan 2027: R360) */, light: ['ph_sama'], night: ['ph_saman'], top: 2.2, nightTop: 2.2, nightTint: [0.76, 1, 1.1], shade: 'ph_sams', env: 'ph_samenv', sun: [0, 1, 0], power: 0.0001, gain: 1, film: 1.25, lamp: 1, fog: false, who: 0.62, boxes: [[[x0, 0, z0], [x1, H, z1], [0, 1.3, 0.2]]], with: () => [was], then: (g, U) => { room.u9 = U; U.follow = roomHour9; } });
    }

    /* ITS HOUR, asked once his lamps stand for this picture (the engine's U.follow): the tube's light follows the chapter's own sky light, in its colour and its strength (the room, the power cut, the lightning, the hush: look.js), and flickers and dies with the tube; the candles' burns with the candles, and alone when the tube is out */
    const LEVEL9 = [[0.26, 3.0], [0.52, 1.0], [0.78, 1.25], [1.0, 1.28]], level9 = (h) => { let i = 0; while (i < 2 && LEVEL9[i + 1][0] < h) i++; const [a, u] = LEVEL9[i], [b, v] = LEVEL9[i + 1]; return u + (v - u) * Math.max(0, Math.min(1, (h - a) / (b - a))); };      // (how bright his own picture of the room is in each of them: the power cut, the hush, the tube, the lightning; read beside his)
    function roomHour9() {
      const U = room.u9, n = room.now9; if (!U || !n) return; let h = room.hemi9; if (!h || !h.parent) { let r = worldR; while (r.parent) r = r.parent; h = null; r.traverse(q => { if (q.isHemisphereLight && !h) h = q; }); room.hemi9 = h; } if (!h) return;
      /* (f: the tube's own flicker, in the tube's own light alone, which is green-white: the lightning's is blue, and with the tube dead the flash had been cut to a third) */ const { tk, ck, dark, t } = n, fl = kit && kit.flashNow ? kit.flashNow() : n.fl, lv = h.intensity / 0.325 * level9(h.intensity), C = h.color, f = (tk < 0.99 && h.intensity > 0.6 && C.g > C.b && fl < 0.01 ? 0.35 + 0.65 * tk : 1), g = fl * 0.9, flick = 0.94 + 0.06 * Math.sin(t * 21) * Math.sin(t * 8.1);
      const A9 = [C.r / 0.686 * lv * f + g * 0.66, C.g / 0.871 * lv * f + g * 0.78, C.b / 0.775 * lv * f + g], n9 = ck * (0.12 + 0.88 * dark) * flick, key = A9.map(v => v.toFixed(3)).join() + n9.toFixed(3);
      if (key !== room.key9) { room.key9 = key; U.hour({ amb: A9, sun: 0, night: n9 }); }
    }

    /* a candle: wax, wick, a flame (a sprite pivoting on the wick, leaned by the fan's air in the frame) and its glow */
    function candle(x, y, z, h) {
      const R = worldR;
      const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, h, 12), room._wax || (room._wax = M({ color: 0xf2eee2, roughness: 0.6, emissive: 0x3a240e, emissiveIntensity: 0.35 })));
      wax.position.set(x, y + h / 2, z); R.add(wax);
      const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: room._flameT || (room._flameT = tex(makeFlame(THREE, cnv))), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      fl.center.set(0.5, 0.06); fl.scale.set(0.024, 0.05, 1); fl.position.set(x, y + h + 0.004, z); R.add(fl);
      const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: room._glowT || (room._glowT = tex(makeGlow(THREE, cnv))), color: 0xffa456, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
      gl.scale.set(0.3, 0.3, 1); gl.position.set(x, y + h + 0.025, z); R.add(gl);
      return { x, y: y + h, z, fl, gl, ph: Math.random() * 10 };
    }
    /* a smoke column: puffs carried along a path, growing and thinning, each on its own phase — ONE draw a column (a
       point each, sized in metres by the lens; a sprite a puff was fifty draws for two thin columns) */
    function smokePath(pts, n, secs, op) {
      const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
      const puffT = room._puffT || (room._puffT = tex(makePuff(THREE, cnv)));
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute('aA', new THREE.BufferAttribute(new Float32Array(n), 1));
      g.setAttribute('aS', new THREE.BufferAttribute(new Float32Array(n), 1));
      g.setAttribute('aR', new THREE.BufferAttribute(new Float32Array(n), 1));
      const mat = new THREE.ShaderMaterial({
        uniforms: { map: { value: puffT }, uScale: { value: 500 }, uColor: { value: new THREE.Color(0xd8d8d4) } },
        vertexShader: 'attribute float aA; attribute float aS; attribute float aR; varying float vA; varying float vR; uniform float uScale;\n' +
          'void main() { vA = aA; vR = aR; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aS * uScale / max(0.05, -mv.z); gl_Position = projectionMatrix * mv; }',
        fragmentShader: 'uniform sampler2D map; uniform vec3 uColor; varying float vA; varying float vR;\n' +
          'void main() { vec2 p = gl_PointCoord - 0.5; float c = cos(vR), s = sin(vR); vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + 0.5;\n' +
          '  vec4 t = texture2D(map, q); gl_FragColor = vec4(uColor * t.rgb, t.a * vA);\n#include <colorspace_fragment>\n}',
        transparent: true, depthWrite: false
      });
      mats.push(mat);
      const pp = new THREE.Points(g, mat); pp.frustumCulled = false; pp.userData.dyn = true; worldR.add(pp);
      const list = [];
      for (let i = 0; i < n; i++) list.push({ ph: i / n + Math.random() * 0.4 / n, rot: Math.random() * 6 });
      return { curve, list, secs, op, g, mat };
    }
    buildRoom();
    /* what moves in the room is never merged (the cup, the clock's pendulum and hands, the fan's blades and ribbons,
       the curtain, the cloth, the storm's planes, the drip) */
    for (const o of [room.cup, room.pendulum, room.hands.hh, room.hands.mh, room.fanBlades, room.fanRibbon.m, room.curtain, room.cloth,
                     room.drip, room.ripple, ...room.ribbons.map(r => r.m), ...room.views, ...room.rains, ...room.floorBands]) if (o) o.userData.dyn = true;
    if (room.was) mergeStatic(room.was, new Set([...walls, ...solids]));      // (v35.0: what the modelled room stands for, by itself, so that it can step aside whole)
    mergeStatic(worldR, new Set([...walls, ...solids]));

    /* ONE DRAW A MATERIAL (CP4): a room built of a few hundred small boxes and lathes asks the GPU for a few hundred
       draws, and a phone pays for each one. Every mesh that never moves is baked, by its own matrix, into one geometry
       per material it shares (the room's 31 materials), so the measured 250–380 draws a frame become a few dozen. The
       light, the maps and every vertex are the same; what moves (`userData.dyn`, or under a parent that does), what is
       a blocker (its box is read from the mesh), a skinned or instanced mesh and a mesh of several materials are left
       as they are. */
    function mergeStatic(root, skip) {
      root.updateMatrixWorld(true);
      const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
      const byMat = new Map();
      root.traverse(o => {
        if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || !o.visible || skip.has(o) || Array.isArray(o.material)) return;
        for (let q = o; q && q !== root; q = q.parent) if (q.userData.dyn) return;
        const g = o.geometry;
        if (!g.attributes.position || !g.attributes.normal || !g.attributes.uv) return;
        if (!byMat.has(o.material)) byMat.set(o.material, []);
        byMat.get(o.material).push(o);
      });
      const m = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3();
      let merged = 0, made = 0;
      for (const [mat, list] of byMat) {
        if (list.length < 2) continue;
        let nv = 0, ni = 0;
        for (const o of list) { const g = o.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
        const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
        let vo = 0, io = 0, cast = false, recv = false;
        for (const o of list) {
          const g = o.geometry, pa = g.attributes.position, na = g.attributes.normal, ua = g.attributes.uv;
          m.multiplyMatrices(inv, o.matrixWorld); nm.getNormalMatrix(m);
          for (let i = 0; i < pa.count; i++) {
            v.fromBufferAttribute(pa, i).applyMatrix4(m); P[(vo + i) * 3] = v.x; P[(vo + i) * 3 + 1] = v.y; P[(vo + i) * 3 + 2] = v.z;
            v.fromBufferAttribute(na, i).applyMatrix3(nm).normalize(); N[(vo + i) * 3] = v.x; N[(vo + i) * 3 + 1] = v.y; N[(vo + i) * 3 + 2] = v.z;
            U[(vo + i) * 2] = ua.getX(i); U[(vo + i) * 2 + 1] = ua.getY(i);
          }
          if (g.index) for (let i = 0; i < g.index.count; i++) I[io++] = g.index.getX(i) + vo;
          else for (let i = 0; i < pa.count; i++) I[io++] = i + vo;
          vo += pa.count; cast = cast || o.castShadow; recv = recv || o.receiveShadow;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
        geo.setAttribute('uv', new THREE.BufferAttribute(U, 2)); geo.setIndex(new THREE.BufferAttribute(I, 1)); geo.computeBoundingSphere();
        const mm = new THREE.Mesh(geo, mat); mm.castShadow = cast; mm.receiveShadow = recv; mm.name = 'merged'; root.add(mm);
        for (const o of list) { o.parent.remove(o); o.geometry.dispose(); }
        merged += list.length; made++;
      }
      return { merged, made };
    }

