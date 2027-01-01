
    /* ---------------------------------------------------- (v25.0) WHAT THIS CHAPTER ADDS TO HIS SHOP (§6.2)
       Each built in code from the shop's own materials and canvases, sized to the real thing, lit by the presets (no
       lamp, v15.1); the moving parts eased on wall time in shopFrame. Lersi Chin's things stand hidden until he brings
       them (the visit film shows them). */
    const props = { till: null, tillK: 0, tillTo: 0, bag: null, bagFlap: null, bagK: 0, bagTo: 0, jacket: null, jacketK: 0, jacketTo: 0,
                    fridge: null, fridgeDoor: null, fridgeLight: null, fridgeK: 0, fridgeTo: 0, wallet: null, note: null, sw: null, swDot: null,
                    shelf: null, piece: null, pieces: {}, pieceGlow: null, glowHalo: null, glowWash: null, glowPool: null, glowSmoke: [], mat: null, matK: 1, matTo: 1, bowl: null, water: null,
                    cloth: null, khan: null, flames: [], yaam: null, envelope: null, stand: null, ribbons: [], sway: 0, lcThings: null,
                    ceil: null, ceilS: null, ceilK: 1, ceilFrom: 1, ceilTo: 1, c0: 0, c1: 0, night: false, nightShut: [], signs: [], corSky: null, corCeil: null };
    function buildProps() {
      const S0 = worldS, top = COUNTER.h + 0.046;
      const mesh = (g, m, x, y, z, p = S0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.receiveShadow = true; p.add(o); return o; };
      const mBlackP = M({ color: 0x161618, roughness: 0.45 }), mAluP = M({ color: 0xc8ccd0, roughness: 0.3, metalness: 0.85 });
      /* THE TILL: a black cash drawer in the cupboard's back, his side, its notes and coins in their trays */
      { const g = new THREE.Group(); g.position.set(TILL.x, TILL.y, TILL.z); S0.add(g); props.till = g;
        const W = 0.42, H = 0.1, D = 0.36;
        mesh(new THREE.BoxGeometry(W, 0.012, D), mBlackP, 0, -H / 2 + 0.006, D / 2, g);                       // its floor
        for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.012, H, D), mBlackP, sx * (W / 2 - 0.006), 0, D / 2, g);
        mesh(new THREE.BoxGeometry(W, H, 0.012), mBlackP, 0, 0, D - 0.006, g);
        const front = mesh(new THREE.BoxGeometry(W + 0.01, H + 0.012, 0.014), M({ color: 0x232326, roughness: 0.35 }), 0, 0, -0.004, g); void front;
        mesh(new THREE.BoxGeometry(0.12, 0.014, 0.01), mAluP, 0, 0.02, -0.014, g);                             // its handle
        const cols = ['#c9a8d6', '#8cc2a2', '#e8b48a', '#a6bfe0'];                                                // the notes, by colour
        cols.forEach((c2, i) => mesh(new THREE.BoxGeometry(0.075, 0.022, 0.15), M({ color: c2, roughness: 0.8 }), -0.15 + i * 0.09, -H / 2 + 0.024, 0.2, g));
        for (let i = 0; i < 4; i++) mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 14), M({ color: i % 2 ? 0xc8b070 : 0xb8bcc0, roughness: 0.35, metalness: 0.8 }), -0.15 + i * 0.09, -H / 2 + 0.018, 0.06, g);
        /* (v25.2, Chad: "why are there such badly drawn models like the wallet which is just a block of colour ... You
           already have meshy connected, why are you not using it properly") the drawer itself, a checked picture on white
           then Meshy (masters/v25.2/make.sh): its lock to him, its front a few millimetres proud of the cupboard's back as
           the boxes' was, its depth into the cupboard. The boxes above stand in only until it lands */
        { const standIn = [...g.children];
          fitModel('e4till', g, 0.42, 'x', Math.PI, 0).then(m => { if (!m || !alive) return; for (const o of standIn) o.visible = false;
            m.position.y -= m.userData.fit.y / 2; m.position.z += m.userData.fit.z / 2 - 0.004; }); }
      }
      /* HIS BAG on the floor at the counter's end: a grey sling bag, its flap that lifts */
      { const g = new THREE.Group(); g.position.set(BAG.x, 0, BAG.z); g.rotation.y = 0.5; S0.add(g); props.bag = g;
        const mBag = M({ map: tex(makeCanvasCloth(THREE, cnv, '#3a3d44', 7101)), roughness: 0.92 });
        const body = mesh(new THREE.BoxGeometry(0.34, 0.24, 0.13), mBag, 0, 0.12, 0, g); void body;
        for (const sx of [-1, 1]) mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.13, 12, 1, false, sx < 0 ? Math.PI : 0, Math.PI), mBag, sx * 0.17, 0.12, 0, g).rotation.x = Math.PI / 2;
        const flapG = new THREE.Group(); flapG.position.set(0, 0.24, -0.065); g.add(flapG); props.bagFlap = flapG;
        mesh(new THREE.BoxGeometry(0.36, 0.012, 0.15), mBag, 0, 0, 0.075, flapG);
        mesh(new THREE.BoxGeometry(0.06, 0.014, 0.03), mBlackP, 0, -0.004, 0.15, flapG);                     // its buckle
        const strap = mesh(new THREE.TorusGeometry(0.24, 0.012, 6, 28, Math.PI * 0.9), mBag, 0, 0.13, 0.02, g); strap.rotation.set(-Math.PI / 2 + 0.2, 0, Math.PI * 0.05);
        solids.push(hidBox(0.4, 0.3, 0.22, BAG.x, 0.15, BAG.z, S0));
        /* (v25.2, Chad: "the jacket and bag dont even look like one") his bag itself (a checked picture on white, then
           Meshy): its buckle turned to the room behind the counter, where he searches from (BAG.face); the boxes above
           stand in until it lands. Searched, it is drawn toward him and tipped to be looked into (props.bagMove,
           shopFrame), as the stand-in's flap lifted */
        { const mv = new THREE.Group(); mv.position.set(BAG.x, 0, BAG.z); mv.rotation.y = BAG.face; S0.add(mv);
          fitModel('e4bag', mv, 0.25, 'y', 0, 0).then(m => { if (!m || !alive) return; g.visible = false; props.bagMove = mv; }); }
      }
      /* HIS JACKET over his stool: a navy zip jacket, its body draped across the seat and down both sides, a sleeve
         hanging (the cloth bent over the seat's round top by its own vertices — a drape, never a box) */
      { const g = new THREE.Group(); g.position.set(STOOL.x, 0.685, STOOL.z); g.rotation.y = -0.3; S0.add(g); props.jacket = g;
        const mJ = M({ map: tex(makeJacketCloth(THREE, cnv)), roughness: 0.85, side: THREE.DoubleSide });
        const geo = new THREE.PlaneGeometry(0.62, 0.5, 24, 20); geo.rotateX(-Math.PI / 2);
        const p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x * 0.9, z), over = Math.max(0, r - 0.16);
          p.setY(i, 0.012 + 0.008 * Math.cos(x * 30) * Math.cos(z * 22) - over * over * 6.5 - over * 0.9);
        }
        geo.computeVertexNormals();
        const drape = new THREE.Mesh(geo, mJ); g.add(drape);
        /* (v25.1 F12) the sleeve closed at its ends and hung a little lower: its open top stood 9 cm over the drape, a dark
           ring on top of the jacket from where he stands (measured, then photographed) */
        const slv = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.42, 12, 6, false), mJ); slv.position.set(0.25, -0.26, 0.08); slv.rotation.set(0.25, 0, 0.18); g.add(slv);
        const zip = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.004, 0.36), mAluP); zip.position.set(-0.04, 0.02, 0); g.add(zip);
        /* (v25.2, Chad: "the jacket and bag dont even look like one") his jacket itself (a checked picture on white, then
           Meshy), folded on the seat (folded once it is wider than the seat, and a loose sleeve would stand out flat in
           the air); the drape above stands in until it lands. The search lifts and tips the whole group, as before */
        { const standIn = [...g.children];
          fitModel('e4jacket', g, 0.33, 'x', 0, 0).then(m => { if (!m || !alive) return; for (const o of standIn) o.visible = false; }); }
      }
      /* THE DRINKS FRIDGE set into the cupboard's back, his side: a glass door in a black frame, lit inside, two
         shelves of water and canned drinks — and the wallet beside the water */
      { const C = COUNTER, W = FRIDGE.x1 - FRIDGE.x0, H = FRIDGE.h, cx = (FRIDGE.x0 + FRIDGE.x1) / 2, D = 0.44, zf = FRIDGE.z - 0.002;
        const g = new THREE.Group(); g.position.set(cx, 0, zf); S0.add(g); props.fridge = g;
        const mIn = B({ color: 0xbfd2e0 }); props.fridgeLight = mIn;                                            // the cabinet inside, lit by its own lamp (painted)
        mesh(new THREE.PlaneGeometry(W - 0.03, H - 0.05), mIn, 0, H / 2 + 0.01, D - 0.01, g).rotation.y = Math.PI;   // its back wall
        for (const sx of [-1, 1]) mesh(new THREE.PlaneGeometry(D - 0.02, H - 0.05), mIn, sx * (W / 2 - 0.015), H / 2 + 0.01, D / 2, g).rotation.y = sx * Math.PI / 2;
        mesh(new THREE.PlaneGeometry(W - 0.03, D - 0.02), mIn, 0, H - 0.015, D / 2, g).rotation.x = Math.PI / 2;
        mesh(new THREE.PlaneGeometry(W - 0.03, D - 0.02), mIn, 0, 0.035, D / 2, g).rotation.x = -Math.PI / 2;
        const mWire = M({ color: 0xd8dde0, roughness: 0.35, metalness: 0.7 });
        for (const y of [0.2]) for (let k = 0; k < 7; k++) mesh(new THREE.BoxGeometry(W - 0.04, 0.004, 0.004), mWire, 0, y, 0.05 + k * 0.06, g);
        /* the bottles of water (clear, a blue cap and a blue label) and the cans, by a fixed seed */
        const mPet = M({ color: 0xd6e8f2, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.5, depthWrite: false });
        const mCap = M({ color: 0x2a6ac8, roughness: 0.4 }), mLab = M({ color: 0x4a8ad8, roughness: 0.6 });
        const canCols = [0xc81e24, 0x2a8a3a, 0xe8b21a, 0x1e4aa8, 0xc81e24];
        const nB0 = g.children.length;
        for (let k = 0; k < 5; k++) { const x = -W / 2 + 0.07 + k * 0.075;
          const b = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.15, 14), mPet, x, 0.04 + 0.075, 0.12, g); b.renderOrder = 2;
          mesh(new THREE.CylinderGeometry(0.0305, 0.0305, 0.045, 14), mLab, x, 0.04 + 0.07, 0.12, g);
          mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.02, 10), mCap, x, 0.04 + 0.16, 0.12, g); }
        const nB1 = g.children.length;
        for (let k = 0; k < 5; k++) mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.115, 16), M({ color: canCols[k], roughness: 0.3, metalness: 0.75 }), -W / 2 + 0.07 + k * 0.08, 0.2 + 0.06, 0.13, g);
        /* (v25.2) the water and the drinks themselves (a checked picture on white each, then Meshy): five small bottles on
           the floor beside the wallet, a row of cans and bottles on the wire shelf; the cylinders above stand in until
           each lands */
        { const bottles = g.children.slice(nB0, nB1), cans = g.children.slice(nB1);
          const wg = new THREE.Group(); wg.position.set(-W / 2 + 0.154, 0.036, 0.11); g.add(wg);
          fitModel('e4water', wg, 0.16, 'y', Math.PI, 0).then(m => { if (!m || !alive) return; for (const o of bottles) o.visible = false; });
          const kg = new THREE.Group(); kg.position.set(0, 0.203, 0.12); g.add(kg);
          fitModel('e4drinks', kg, 0.47, 'x', Math.PI, 0).then(m => { if (!m || !alive) return; for (const o of cans) o.visible = false; }); }
        /* the wallet: brown leather, folded, lying beside the bottles at the front of the floor */
        const wl = new THREE.Group(); wl.position.set(W / 2 - 0.075, 0.046, 0.07); wl.rotation.y = 0.35; g.add(wl); props.wallet = wl;
        mesh(new THREE.BoxGeometry(0.11, 0.018, 0.09), M({ map: tex(makeLeather(THREE, cnv)), roughness: 0.6 }), 0, 0.009, 0, wl);
        /* (v25.2, Chad: "the wallet which is just a block of colour") the wallet itself (a checked picture on white, then
           Meshy), worn brown leather folded, lying on the fridge's floor; the box above stands in until it lands */
        { const standIn = [...wl.children];
          fitModel('e4wallet', wl, 0.11, 'x', 0, 0).then(m => { if (!m || !alive) return; for (const o of standIn) o.visible = false; m.position.y -= 0.01; }); }
        /* the door: a black frame and its glass, hinged at its right edge, swinging open toward him */
        const hinge = new THREE.Group(); hinge.position.set(W / 2, 0, 0); g.add(hinge); props.fridgeDoor = hinge;
        const fr = (w, h, x, y) => mesh(new THREE.BoxGeometry(w, h, 0.03), mBlackP, x, y, -0.015, hinge);
        fr(W, 0.045, -W / 2, 0.022); fr(W, 0.045, -W / 2, H - 0.022); fr(0.04, H, -W + 0.02, H / 2); fr(0.04, H, -0.02, H / 2);
        const gl = mesh(new THREE.PlaneGeometry(W - 0.07, H - 0.08), M({ color: 0xcfe2ee, roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false }), -W / 2, H / 2, -0.016, hinge);
        gl.rotation.y = Math.PI; gl.renderOrder = 2;
        mesh(new THREE.BoxGeometry(0.014, 0.16, 0.02), mAluP, -W + 0.05, H / 2, -0.04, hinge);                 // its handle, at the opening edge
      }
      /* THE NOTE in his own hand on the glass beside his phone: CALL PONG */
      { const n = mesh(new THREE.PlaneGeometry(0.076, 0.076), M({ map: tex(makeSticky(THREE, cnv, DATA.words.noteText || 'CALL PONG')), roughness: 0.85 }), NOTE.x, top + 0.0012, NOTE.z);
        n.rotation.set(-Math.PI / 2, 0, NOTE.ry + Math.PI); props.note = n; }
      /* THE LIGHT SWITCH on the left wall inside the door: a white plate, two rockers, the small orange neon of a
         Singapore switch — the one point of light by the door in the dark */
      { const g = new THREE.Group(); g.position.set(SWITCH.x, SWITCH.y, SWITCH.z); g.rotation.y = Math.PI / 2; S0.add(g); props.sw = g;
        mesh(new THREE.BoxGeometry(0.086, 0.086, 0.008), M({ color: 0xf2f2ee, roughness: 0.45 }), 0, 0, 0.004, g);
        for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.03, 0.05, 0.008), M({ color: 0xe8e8e4, roughness: 0.4 }), sx * 0.018, 0, 0.011, g);
        props.swDot = mesh(new THREE.CircleGeometry(0.0035, 10), B({ color: 0xff8a2a }), 0.018, -0.032, 0.0155, g);
        /* (v25.2) the switch itself (a checked picture on white, then Meshy): its back on the wall, centred where the plate
           was; its two neon windows lit as the stand-in's dot was (one material, so the night's colour lights both), where
           the model's own colour sheet has them: 10.4 mm either side of its middle, 55.1 mm up, 1.1 mm out (masters/v25.2/make.sh) */
        { const standIn = [...g.children];
          fitModel('e4switch', g, 0.086, 'x', 0, 0).then(m => { if (!m || !alive) return; for (const o of standIn) o.visible = false;
            m.position.y -= m.userData.fit.y / 2; m.position.z += m.userData.fit.z / 2;
            for (const sx of [-1, 1]) { const d = new THREE.Mesh(new THREE.PlaneGeometry(0.0042, 0.0014), props.swDot.material);
              d.position.set(m.position.x + sx * 0.0104, m.position.y + 0.0551, m.position.z + 0.0018); g.add(d); } }); }
      }
      /* THE SHELF beside the door, and on it the piece he took in chapter 1, facing the door as he was told — each of the
         three made ready (which one is his, play decides), its light cut (v25.0: a few centimetres at a shelf; v25.4:
         bigger, 19 to 21 cm, and still the light cut — photographed from the nearest a player can stand, a hand's length
         off, its 1024 sheet holds) */
      { const g = new THREE.Group(); g.position.set(SHELF.x, SHELF.y, SHELF.z); S0.add(g); props.shelf = g;
        mesh(new THREE.BoxGeometry(0.2, 0.02, 0.3), M({ color: 0x5a3a24, roughness: 0.6 }), 0, -0.01, 0, g);
        for (const dz of [-0.11, 0.11]) mesh(new THREE.BoxGeometry(0.02, 0.07, 0.02), mBlackP, -0.08, -0.045, dz, g);
        /* (v25.2) the shelf itself (a checked picture on white, then Meshy): a dark stained board on two black brackets,
           its back on the wall and its top where the board's was (the cloth and the piece stand on it as before); the
           boxes above stand in until it lands */
        { const standIn = [...g.children];
          fitModel('e4shelf', g, 0.3, 'z', Math.PI / 2, 0).then(m => { if (!m || !alive) return; for (const o of standIn) o.visible = false;
            m.position.y -= m.userData.fit.y; m.position.x += (SHOP.x0 + 0.008 + m.userData.fit.x / 2) - SHELF.x; }); }
        /* a red cloth under it ((v25.4) 26 cm along the 30 cm board, from 20: the piece stands toward its door end now) */
        mesh(new THREE.PlaneGeometry(0.16, 0.26), M({ color: 0x9a1418, roughness: 0.85 }), 0.005, 0.0012, 0, g).rotation.x = -Math.PI / 2;
        /* (v25.4) each at its new size (PIECE_FIT), at its own place and turn on the shelf; its height kept as a number
           (the glow stands by it, pieceGlowTick) */
        for (const id in PIECE_FIT) { const F = PIECE_FIT[id];
          const pg = new THREE.Group(); pg.visible = false; g.add(pg); props.pieces[id] = pg; pg.userData.dyn = true;
          pg.position.set(F.at[0], 0, F.at[1]); pg.rotation.y = F.turn; pg.userData.fit = F;
          fitModel(F.key, pg, F.size, F.axis, F.ry, F.rz).then(m => { if (!m || !alive) return;
            pg.userData.fitY = m.userData.fit.y; pg.userData.fitX = m.userData.fit.x; pg.userData.fitZ = m.userData.fit.z; });
        }
        /* (v25.4) THE RED GLOW, on while the piece stands here (pieceGlowTick): the halo, the wall's wash and the pool on
           the shelf's top. The wall's face is 13 cm behind the shelf's middle; the board is 30 cm along it and 21 cm deep */
        { const gl = new THREE.Group(); gl.visible = false; gl.userData.dyn = true; g.add(gl); props.pieceGlow = gl;
          const tG = tex(makeGlow(THREE, cnv));
          const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tG, color: PGLOW.tint, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
          halo.scale.set(PGLOW.haloD, PGLOW.haloD, 1); halo.userData.dyn = true; gl.add(halo); mats.push(halo.material);
          const wash = new THREE.Mesh(new THREE.PlaneGeometry(PGLOW.washD, PGLOW.washD), B({ map: tG, color: PGLOW.wall, transparent: true, opacity: 0, depthWrite: false }));
          wash.rotation.y = Math.PI / 2; wash.userData.dyn = true; g.add(wash);
          const pool = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.29), B({ map: tG, color: PGLOW.tint, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
          pool.rotation.x = -Math.PI / 2; pool.position.set(-0.017, 0.004, 0); pool.userData.dyn = true; g.add(pool);
          props.glowHalo = halo; props.glowWash = wash; props.glowPool = pool; wash.visible = pool.visible = false;
          /* (v25.4) THE BLACK SMOKE: thin dark streams that leave the piece's own surface and lengthen upward before the
             red, each drawn over what is behind it (smoke darkens; it is never added) and after the red halo (renderOrder:
             a stream behind the halo's middle was drawn first and came out red). A stream's whole path is a function of
             the wall clock and its own fixed numbers (thrown once, here), so play, a film and a seek draw the same smoke.
             They stand evenly along the piece (`a`, from one end of its length to the other) on alternate sides of it
             (`c`), two pictures of a stream dealt alternately */
          const tS = [tex(makeDarkPuff(THREE, cnv, 7741)), tex(makeDarkPuff(THREE, cnv, 5153))], sr = rng(8813);
          props.glowSmoke = [];
          for (let i = 0; i < PGLOW.wisps; i++) {
            const sm = new THREE.SpriteMaterial({ map: tS[i % 2], color: 0x0a0607, transparent: true, opacity: 0, depthWrite: false, fog: false });
            const sp = new THREE.Sprite(sm); sp.userData.dyn = true; sp.renderOrder = 1; gl.add(sp); mats.push(sm);
            sp.userData.w = { T: 3.4 + sr() * 2.2, ph: sr(), a: ((i * 5) % PGLOW.wisps + 0.15 + sr() * 0.7) / PGLOW.wisps * 2 - 1, c: i % 2 ? 1 : -1,
                              dx: 0.004 + sr() * 0.03, dz: (sr() - 0.5) * 0.06,
                              h0: 0.45 + sr() * 0.55, s: 0.07 + sr() * 0.04, rot: (sr() - 0.5) * 0.24, cw: sr() < 0.5 ? -1 : 1 };
            props.glowSmoke.push(sp);
          }
        }
      }
      /* LERSI CHIN'S THINGS (§2.2 #7), hidden until the visit: his woven mat on the floor (rolled up in the film until he
         lays it), the holy-water bowl, a clean white cloth, the homage tray (a footed brass phan of marigolds and
         jasmine, two candles, three sticks of incense) and his woven cloth bag. (v25.3) The seven-leaf mayom bundle and
         the skein of white thread are gone with the two things they were for (Chad, 10 Nov 2026: "no need for lersi chin
         to sprinkle water with the leaf thing and no need for the tieing of string"; a prop serves the story or goes,
         v9.5); the bundle's model and its recipe are kept in masters/v25.0 */
      { const g = new THREE.Group(); g.visible = false; S0.add(g); props.lcThings = g;
        const mat = new THREE.Group(); mat.position.set(MAT.x, 0.004, MAT.z - MAT.d / 2); g.add(mat); props.mat = mat;
        const mt = tex(makeReedMat(THREE, cnv, 5207)); mt.repeat.set(2, 3);
        const mp = new THREE.Mesh(new THREE.PlaneGeometry(MAT.w, MAT.d), M({ map: mt, roughness: 0.92 })); mp.rotation.x = -Math.PI / 2; mp.position.z = MAT.d / 2; mat.add(mp);
        const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, MAT.w, 16), M({ map: mt, roughness: 0.92 })); roll.rotation.z = Math.PI / 2; roll.position.y = 0.05; mat.add(roll);
        mat.userData.plane = mp; mat.userData.roll = roll;
        const at = (dx, dz) => [LC.x + dx, LC.z + dz];
        /* the bowl: a turned silver bowl on its foot, water in it */
        /* (v25.2) before him, between his feet and the tray, in his hands' reach as he bends to it (at his left, v25.0's
           place, it was out of his right hand's reach: Lersi Chin's movement, docs/V25.2-E4C2-PHONE-MOTION-MODELS.md) */
        { const [x, z] = at(0, 0.3); const bg = new THREE.Group(); bg.position.set(x, 0.006, z); g.add(bg); props.bowl = bg;
          const prof = [[0, 0], [0.05, 0], [0.055, 0.012], [0.045, 0.02], [0.07, 0.03], [0.1, 0.06], [0.112, 0.095], [0.108, 0.1], [0.098, 0.064], [0.07, 0.036], [0, 0.032]]
            .map(([r, y]) => new THREE.Vector2(r, y));
          const lathe = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), M({ color: 0xd8dadc, roughness: 0.22, metalness: 0.9, envMapIntensity: 3, side: THREE.DoubleSide })); bg.add(lathe);
          /* (v25.0 CP7) the water: still, a little dull (at roughness 0.04 it mirrored the environment's cloudy sky inside a
             shop at night, by photograph) */
          /* (v25.0 CP13) and barely reflecting at all: at 0.35 the same sky still lay on it, clouds and all, brought up to his
             face (by photograph); the bowl's dark inside seen through it, the room's lamps its only shine */
          const wtr = new THREE.Mesh(new THREE.CircleGeometry(0.1, 36), M({ color: 0x6a8490, roughness: 0.2, metalness: 0, envMapIntensity: 0.04, transparent: true, opacity: 0.62 })); wtr.rotation.x = -Math.PI / 2; wtr.position.y = 0.082; bg.add(wtr); props.water = wtr;
          /* (v25.0 CP6) the bowl itself (masters/v25.0/models: a checked picture on white, then Meshy): the turned stand-in
             hidden the moment it lands, the water laid inside it at its own height */
          fitModel('e4khannam', bg, BOWL_W, 'x', 0, 0).then(m => { if (!m || !alive) return; lathe.visible = false;
            wtr.position.y = m.userData.fit.y * BOWL_WATER[0]; wtr.scale.setScalar(m.userData.fit.x * BOWL_WATER[1] / 0.1); }); }
        /* the clean white cloth, folded, where the piece will be set */
        /* (v25.2) the cloth itself (a checked picture on white, then Meshy: a cotton cloth folded flat), pressed to a cloth's
           thickness (Meshy folded it 3.6 cm thick), lying where the box lay; the piece is set on its top (props.clothTop,
           clothPiece); the box stands in until it lands */
        props.clothTop = 0.012;
        { const [x, z] = at(-0.36, 0.08); const cg = new THREE.Group(); cg.position.set(x, 0.008, z); g.add(cg); props.cloth = cg;
          const cl = mesh(new THREE.BoxGeometry(0.26, 0.008, 0.22), M({ color: 0xf6f4ee, roughness: 0.9 }), 0, 0, 0, cg);
          fitModel('e4cloth', cg, 0.26, 'x', 0, 0).then(m => { if (!m || !alive) return; cl.visible = false;
            m.scale.y *= 0.42; m.position.y = -0.004; props.clothTop = 0.004 + m.userData.fit.y * 0.42; }); }
        /* the homage tray between them: a footed brass phan, marigolds and jasmine on it, two candles, three sticks */
        /* (v25.2) a little further out, so the bowl stands between it and his feet */
        { const [x, z] = at(0, 0.62); const kg = new THREE.Group(); kg.position.set(x, 0.004, z); g.add(kg); props.khan = kg;
          /* (v25.0 CP6) the tray and its flowers (`stand`, a stand-in until the model lands) apart from the candles and the
             incense (`top`), which stand in the flowers whichever tray is drawn */
          const stand = new THREE.Group(), topG = new THREE.Group(); kg.add(stand, topG);
          const mBrass = M({ color: 0xc89a3a, roughness: 0.3, metalness: 0.9, envMapIntensity: 3 });
          stand.add(new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.06, 0], [0.04, 0.02], [0.03, 0.07], [0.12, 0.085], [0.13, 0.095], [0, 0.095]].map(([r, y]) => new THREE.Vector2(r, y)), 32), mBrass));
          const mMari = M({ color: 0xf0901a, roughness: 0.7 }), mJas = M({ color: 0xf6f2e6, roughness: 0.75 }), r = rng(5231);
          for (let k = 0; k < 18; k++) { const a = r() * 6.28, d = 0.02 + r() * 0.08; const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.018 + r() * 0.006, 8, 6), k % 3 ? mMari : mJas);
            s2.position.set(Math.cos(a) * d, 0.11 + r() * 0.02, Math.sin(a) * d); stand.add(s2); }
          const mCand = M({ color: 0xf2e6c0, roughness: 0.5 }), mFlame = B({ color: 0xffc070, transparent: true, opacity: 0, depthWrite: false });
          for (const sx of [-1, 1]) { const cd = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.008, 0.09, 10), mCand); cd.position.set(sx * 0.07, 0.14, -0.04); topG.add(cd);
            const fl = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), mFlame); fl.scale.y = 2; fl.position.set(sx * 0.07, 0.195, -0.04); topG.add(fl); props.flames.push(fl); }
          const mStk = M({ color: 0x9a2a1a, roughness: 0.7 });
          /* (v25.5, Chad: "the 3 joss sticks in front of lersi chin, why are they not standing straight up?") upright, a
             finger's width apart (they were fanned, the outer two leaning 7 degrees) */
          for (let k = 0; k < 3; k++) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.22, 5), mStk); st.position.set((k - 1) * 0.016, 0.2, 0.03); topG.add(st);
            const em = new THREE.Mesh(new THREE.SphereGeometry(0.003, 6, 4), mFlame); em.position.set((k - 1) * 0.016, 0.31, 0.03); topG.add(em); props.flames.push(em); }
          /* the tray (a checked picture on white, then Meshy): the stand-in hidden when it lands, the candles and the incense
             raised to stand in its flowers (their feet were on the stand-in's top, 0.095) */
          fitModel('e4phan', kg, PHAN_W, 'x', 0, 0).then(m => { if (!m || !alive) return; stand.visible = false;
            topG.position.y = m.userData.fit.y * PHAN_TOP - 0.095; }); }
        /* his woven bag beside him: a yaam, its stripes, its long strap */
        /* (v25.2) beside him and a little back: the real bag (its strap looped) is larger than the box, and at (-0.56, -0.16)
           its body lay over the clean cloth, by a photograph from above */
        { const [x, z] = at(-0.62, -0.42); const yg = new THREE.Group(); yg.position.set(x, 0, z); yg.rotation.set(0, 0.4, 0); g.add(yg); props.yaam = yg;
          const mY = M({ map: tex(makeYaamCloth(THREE, cnv)), roughness: 0.95, side: THREE.DoubleSide });
          const bd = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 0.34), mY); bd.position.y = 0.025; yg.add(bd);
          const sp = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.01, 5, 24, Math.PI), mY); sp.rotation.x = -Math.PI / 2; sp.position.set(0, 0.012, -0.17); yg.add(sp);
          /* (v25.2) his yaam itself (a checked picture on white, then Meshy): striped handwoven cotton lying on the mat, its
             strap looped beside it; the box and the ring stand in until it lands */
          fitModel('e4yaam', yg, 0.6, 'z', 0, 0).then(m => { if (!m || !alive) return; bd.visible = false; sp.visible = false; m.position.y += 0.004; }); }
        /* the envelope for the temple (ending D): white, the piece in it, his hand's words on it */
        { const ev = mesh(new THREE.PlaneGeometry(0.17, 0.11), M({ map: tex(makeEnvelope(THREE, cnv, DATA.words.envelope || 'For the temple')), roughness: 0.85 }), -0.82, top + 0.0012, COUNTER.z - 0.02);
          ev.rotation.set(-Math.PI / 2, 0, Math.PI - 0.08); ev.visible = false; props.envelope = ev; }
      }
    }
    /* a model sized by its own box to `size` along `axis`, stood on its group's floor, centred (chapter 1's tray rule) */
    function fitModel(key, grp, size, axis, ry, rz) {
      return parseOnce(key).then(({ scene: sc }) => {
        if (!alive) return;
        const m = sc.clone(true); m.rotation.set(0, ry, rz);
        m.updateMatrixWorld(true);
        const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3());
        m.scale.setScalar(size / sz[axis]); m.updateMatrixWorld(true); bb.setFromObject(m);
        m.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
        m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; if (key === 'e4nangkwak' || key === 'e4phrangan') bronzeLift(o); } });
        /* (v25.0) its size as placed */
        m.userData.fit = { x: bb.max.x - bb.min.x, y: bb.max.y - bb.min.y, z: bb.max.z - bb.min.z };
        grp.add(m);
        return m;
      }).catch(err => { console.warn(key + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(key, err); });
    }

    /* ---------------------------------------------------- his phone and his laptop: what their screens show
       (drawn only when what they show changes; the screens are always mapped and only their colour lights them, v15.1) */
    /* (v25.5, Chad: "in the scene where he calls pong, why does the phone fly away to the corner of the screen and
       disappear? ... can you improve the presentation?") THE CALL IS ON THE SPEAKER, the phone lying on the glass with its
       screen in the picture: so the screen is drawn to be read close — the hour and the battery, Pong's round picture
       with a ring that breathes while it calls, his name, "Calling" and its dots or the call's own clock, the six
       buttons of a call (the speaker's lit once he answers) and the red one. Drawn at twice v25.2's sharpness (the
       canvas is 512 x 1114: an edit in the assembler), in v25.2's own 256 x 557 measures */
    function phoneDraw(mode, secs) {
      const P = shop.phone; if (!P) return;
      const s = Math.max(0, secs || 0), live = mode === 'call';
      const sig = mode + ':' + (live ? Math.floor(s) : Math.floor(s * 2.5) % 4);
      if (P.drawn === sig) return; P.drawn = sig;
      const x = P.x, Wd = DATA.words, K = x.canvas.width / 256, F = (px, w = '') => `${w} ${px}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
      x.setTransform(K, 0, 0, K, 0, 0);
      const g = x.createLinearGradient(0, 0, 0, 557); g.addColorStop(0, '#1d2c48'); g.addColorStop(0.55, '#121a2c'); g.addColorStop(1, '#070a12');
      x.fillStyle = g; x.fillRect(0, 0, 256, 557);
      const gl = x.createRadialGradient(128, 168, 10, 128, 168, 170); gl.addColorStop(0, live ? 'rgba(60,170,120,0.34)' : 'rgba(70,140,200,0.30)'); gl.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = gl; x.fillRect(0, 0, 256, 380);
      /* the status bar: the hour, the signal's four bars, the battery */
      x.fillStyle = 'rgba(255,255,255,0.9)'; x.textBaseline = 'alphabetic'; x.textAlign = 'left'; x.font = F(13, '600'); x.fillText(mode === 'ringing' ? '14:26' : '22:07', 22, 30);   // (art, v14.5: the afternoon Pong rings him in ending A; the night he calls Pong)
      for (let i = 0; i < 4; i++) x.fillRect(176 + i * 5, 29 - (4 + i * 2.2), 3.2, 4 + i * 2.2);
      x.strokeStyle = 'rgba(255,255,255,0.9)'; x.lineWidth = 1.1; x.strokeRect(206, 19.5, 22, 10.5); x.fillRect(229, 22.5, 1.8, 4.5); x.fillRect(207.6, 21.1, 13, 7.3);
      /* his contact's round picture, and its ring */
      const pulse = live ? 0 : (Math.floor(s * 2.5) % 4) / 3;
      x.strokeStyle = `rgba(120,200,255,${0.5 * (1 - pulse)})`; x.lineWidth = 2; x.beginPath(); x.arc(128, 168, 56 + 16 * pulse, 0, Math.PI * 2); x.stroke();
      const ag = x.createLinearGradient(80, 120, 176, 216); ag.addColorStop(0, '#3fa37a'); ag.addColorStop(1, '#1f6b54');
      x.fillStyle = ag; x.beginPath(); x.arc(128, 168, 50, 0, Math.PI * 2); x.fill();
      x.strokeStyle = 'rgba(255,255,255,0.22)'; x.lineWidth = 1.5; x.beginPath(); x.arc(128, 168, 50, 0, Math.PI * 2); x.stroke();
      x.textAlign = 'center'; x.fillStyle = '#ffffff'; x.font = F(50, '600'); x.fillText(String(Wd.phonePong || 'P').charAt(0), 128, 186);
      x.font = F(32, '600'); x.fillText(Wd.phonePong || 'Pong', 128, 262);
      x.fillStyle = 'rgba(255,255,255,0.74)'; x.font = F(17);
      const sec = Math.floor(s);
      const status = mode === 'ringing' ? (Wd.phoneIncoming || 'Incoming call') : !live ? (Wd.phoneCalling || 'Calling') + '.'.repeat(1 + Math.floor(s * 2.5) % 3)
        : `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
      x.fillText(status, 128, 290);
      const ring = (cx, cy, r, fill) => { x.fillStyle = fill; x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill(); };
      /* a telephone's handset: its bar arched over, an ear and a mouth piece at its ends; lying level it is "end the
         call", tipped up on its end "answer" (a bare arc turned over read as a smile, by photograph) */
      const handset = (cx, cy, turn, col) => { x.save(); x.translate(cx, cy); x.rotate(turn); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 4.6; x.lineCap = 'round';
        x.beginPath(); x.arc(0, 12, 17, Math.PI * 1.25, Math.PI * 1.75); x.stroke();
        for (const sx of [-1, 1]) { x.save(); x.translate(sx * 12.2, 1.8); x.rotate(sx * 0.62); x.beginPath(); x.rect(-4.6, -3.2, 9.2, 8.4); x.fill(); x.restore(); }
        x.restore(); };
      if (mode === 'ringing') {
        ring(72, 468, 31, '#e0433a'); handset(72, 466, 0, '#fff');
        ring(184, 468, 31, '#2fae5a'); handset(184, 468, -2.35, '#fff');
        x.fillStyle = 'rgba(255,255,255,0.7)'; x.font = F(12); x.fillText(Wd.phoneDecline || 'Decline', 72, 517); x.fillText(Wd.phoneAccept || 'Accept', 184, 517);
      } else {
        /* the call's six buttons: mute, keypad, speaker / add, video, contacts — the speaker's lit once the call is live */
        const labels = String(Wd.phoneKeys || 'mute|keypad|speaker').split('|');
        for (let i = 0; i < 3; i++) {
          const cx = 56 + i * 72, cy = 352, on = live && i === 2;
          ring(cx, cy, 25, on ? 'rgba(255,255,255,0.94)' : 'rgba(255,255,255,0.14)');
          x.strokeStyle = on ? '#1a2436' : 'rgba(255,255,255,0.92)'; x.fillStyle = x.strokeStyle; x.lineWidth = 2; x.lineCap = 'round'; x.lineJoin = 'round';
          if (i === 0) { x.beginPath(); x.moveTo(cx - 3.5, cy - 9); x.lineTo(cx - 3.5, cy + 1); x.arc(cx, cy + 1, 3.5, Math.PI, 0, true); x.lineTo(cx + 3.5, cy - 9); x.arc(cx, cy - 9, 3.5, 0, Math.PI, true); x.stroke();
            x.beginPath(); x.arc(cx, cy + 1, 7.5, 0, Math.PI); x.moveTo(cx, cy + 8.5); x.lineTo(cx, cy + 12); x.stroke(); }
          else if (i === 1) { for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { x.beginPath(); x.arc(cx - 8 + a * 8, cy - 8 + b * 8, 2, 0, Math.PI * 2); x.fill(); } }
          else { x.beginPath(); x.moveTo(cx - 11, cy - 4); x.lineTo(cx - 6, cy - 4); x.lineTo(cx, cy - 10); x.lineTo(cx, cy + 10); x.lineTo(cx - 6, cy + 4); x.lineTo(cx - 11, cy + 4); x.closePath(); x.fill();
            x.beginPath(); x.arc(cx + 1, cy, 6, -0.9, 0.9); x.stroke(); x.beginPath(); x.arc(cx + 1, cy, 11, -0.9, 0.9); x.stroke(); }
          x.fillStyle = 'rgba(255,255,255,0.66)'; x.font = F(11.5); x.fillText(labels[i] || '', cx, cy + 43);
        }
        ring(128, 468, 31, '#e0433a'); handset(128, 466, 0, '#fff');
      }
      /* (v25.2) its corners rounded as the phone's glass is (the drawn screen is a square plane laid on it) */
      if (x.roundRect) { x.fillStyle = '#000'; x.beginPath(); x.rect(0, 0, 256, 557); x.roundRect(0, 0, 256, 557, 26); x.fill('evenodd'); }
      x.setTransform(1, 0, 0, 1, 0, 0);
      P.scr.map.needsUpdate = true;
    }
    const shopCtl = {
      shutter(u, secs = 0) { shop.uFrom = shop.u; shop.uTo = Math.max(0, Math.min(1, u)); shop.t0 = wallNow(); shop.t1 = shop.t0 + Math.max(0.001, secs); if (!secs) shop.u = shop.uTo; },
      lights(k, secs = 0) { shop.ledFrom = shop.ledK; shop.ledTo = k; shop.l0 = wallNow(); shop.l1 = shop.l0 + Math.max(0.001, secs); if (!secs) shop.ledK = k; },
      ceiling(k, secs = 0) { props.ceilFrom = props.ceilK; props.ceilTo = k; props.c0 = wallNow(); props.c1 = props.c0 + Math.max(0.001, secs); if (!secs) props.ceilK = k; },
      /* the mall shut for the night: the open units' own shutters down, their signs and the corridor's skylight dimmed */
      night(on) { props.night = !!on; for (const s2 of props.nightShut) s2.visible = !!on;
        for (const m of props.signs) m.color.setScalar(on ? 0.22 : 1);
        if (props.corSky) props.corSky.color.setHex(on ? 0x2a3038 : 0xdfe6ec);
        if (props.corCeil) props.corCeil.emissive.setHex(on ? 0x0e0e10 : 0x4a4844); },
      till(open) { props.tillTo = open ? 1 : 0; }, bag(open) { props.bagTo = open ? 1 : 0; }, jacket(on) { props.jacketTo = on ? 1 : 0; },
      fridge(open) { props.fridgeTo = open ? 1 : 0; },
      phone(mode) { shop.phoneMode = mode || ''; shop.phoneOn = mode ? wallNow() : 0; },
      lap(mode, o = {}) { shop.lapMode = mode || ''; shop.lapOn = mode ? 1 : 0; shop.lapO = o; }
    };
    const _swV = new THREE.Vector3();
    /* (v25.4) THE PIECE'S TWO LOOKS: as his file has it, and lit red from within while it stands on the shelf. The lit
       twin is the same material with a red emissive (no map: the same shader, so nothing is compiled when the looks
       change, v15.1); his file's own material is never changed (v12.4). A clone made for a hand takes the file's look */
    const pieceLitOf = new Map(), pieceBaseOf = new Map();
    function pieceLit(root, on) {
      root.traverse(o => {
        if (!o.isMesh || Array.isArray(o.material) || !o.material || !o.material.emissive) return;
        const base = pieceBaseOf.get(o.material) || o.material;
        if (!on) { o.material = base; return; }
        let lit = pieceLitOf.get(base);
        if (!lit) { lit = base.clone(); mats.push(lit); lit.emissive.setHex(PGLOW.tint); lit.emissiveIntensity = PGLOW.self;
                    pieceLitOf.set(base, lit); pieceBaseOf.set(lit, base); }
        o.material = lit;
      });
    }
    /* (v25.4) THE RED GLOW, derived on the frame from where the piece is (v11.6): on while it stands on its shelf, off the
       frame it is taken down, never on the cloth or in a hand ("as it sits on the shelf"). It breathes on the wall clock,
       in play and in films alike (as the cast's own clocks do, v5.19) */
    function pieceGlowTick(now) {
      const gl = props.pieceGlow; if (!gl) return;
      let on = null;
      for (const id in props.pieces) { const p = props.pieces[id]; if (!p.userData.fitY) continue;
        const here = p.visible && p.parent === props.shelf;
        if (here) on = p;
        if (p.userData.lit !== here) { pieceLit(p, here); p.userData.lit = here; } }
      gl.visible = props.glowWash.visible = props.glowPool.visible = !!on;
      if (!on) return;
      const br = (1 - PGLOW.breath * (0.5 - 0.5 * Math.cos(now * 2 * Math.PI / PGLOW.period))) * (props.night ? PGLOW.night : 1);
      const h = on.userData.fitY;
      gl.position.set(on.position.x, h * PGLOW.at, on.position.z);
      props.glowWash.position.set(-0.128, h * PGLOW.at, on.position.z);                 // 2 mm off the wall's face
      props.glowHalo.material.opacity = PGLOW.halo * br; props.glowWash.material.opacity = PGLOW.wash * br; props.glowPool.material.opacity = PGLOW.pool * br;
      for (const lit of pieceLitOf.values()) lit.emissiveIntensity = PGLOW.self * br;
      /* the smoke: each stream's foot is ROOTED on the piece's own surface for its whole life (lifted off it, a stream
         hung in the air beside the two that lie: photographed), on the outline its height has there (the seated figure
         narrowing by `taper` to her head; a tube or a roll widest at half its height), a finger outside it so that
         some rise before the piece and some from behind it. It lengthens upward from that foot, leans a little into the
         room (never into the wall), widens and thins.
         The piece's own length and width: its box is measured after its model's turn (PIECE_FIT.ry), so they are taken
         back out of it, and the streams stand along the piece as it lies, not along its box */
      const F = on.userData.fit, ry = F.ry || 0, th = on.rotation.y + ry, cs = Math.cos(th), sn = Math.sin(th);
      const bx = on.userData.fitX || 0.1, bz = on.userData.fitZ || 0.1, c0 = Math.abs(Math.cos(ry)), s0 = Math.abs(Math.sin(ry)), den = c0 * c0 - s0 * s0;
      const rx = (bx * c0 - bz * s0) / den / 2 + 0.006, rz = (bz * c0 - bx * s0) / den / 2 + 0.006;
      for (const sp of props.glowSmoke) { const w = sp.userData.w, u = (now / w.T + w.ph) % 1;
        const kx = F.round ? 1 : 1 - (F.taper || 0) * w.h0, kz = F.round ? Math.sqrt(Math.max(0, 1 - (2 * w.h0 - 1) * (2 * w.h0 - 1))) : kx;
        const lx = w.a * rx * kx, lz = w.c * rz * kz * Math.sqrt(1 - w.a * w.a);            // in the piece's own frame, along its length
        const sway = Math.sin((u * 1.3 + w.ph) * Math.PI * 2) * 0.02 * u;
        const tall = w.s * 2.4 * (0.5 + 1.5 * u), wide = w.s * (0.7 + 0.9 * u);
        sp.position.set(lx * cs + lz * sn + w.dx * u + sway,
                        h * (w.h0 - PGLOW.at) + tall * 0.4375,                             // the picture's foot is 0.4375 of its height under its middle
                        -lx * sn + lz * cs + w.dz * u + sway * 0.6 * w.cw);
        sp.scale.set(wide, tall, 1);
        sp.material.rotation = w.rot * (0.3 + 0.7 * u);
        sp.material.opacity = PGLOW.smoke * Math.min(1, u / 0.12) * Math.min(1, (1 - u) / 0.5);  // in at once, whole for half its climb, then thinning away
      }
    }
    function shopFrame(now) {
      stockLod();                                                                       // (v24.22) near or far, place by place
      pieceGlowTick(now);
      const k = Math.min(1, Math.max(0, (now - shop.t0) / Math.max(0.001, shop.t1 - shop.t0)));
      if (shop.t1 > 0 && k < 1) shop.u = shop.uFrom + (shop.uTo - shop.uFrom) * k * k * (3 - 2 * k); else if (shop.t1 > 0) shop.u = shop.uTo;
      if (shop.curtain) {
        const h = Math.max(0.02, shop.top * (1 - shop.u));
        shop.curtain.scale.y = h; shop.curTex.repeat.set(1, h / 0.6);
        shop.bar.position.set(0, shop.top - h, SHOP.z1); shop.bar.visible = shop.u < 0.995;
        const dep = 0.3 + 2.8 * shop.u; shop.spill.scale.y = dep; shop.spill.position.z = SHOP.z1 - dep / 2 + 0.2;
        /* by day the morning's warm grey on the floor; by night the corridor's cold light lying under the shutter's edge */
        shop.spillMat.color.setHex(props.night ? 0x9ab0d0 : 0xffe2c0);
        shop.spillMat.opacity = (props.night ? 0.16 : 0.2) * Math.min(1, shop.u * 2.5);
      }
      const kl = Math.min(1, Math.max(0, (now - shop.l0) / Math.max(0.001, shop.l1 - shop.l0)));
      if (shop.l1 > 0) shop.ledK = kl < 1 ? shop.ledFrom + (shop.ledTo - shop.ledFrom) * kl : shop.ledTo;
      for (const m of shop.leds) if (m) m.color.setRGB(0.12 + 0.88 * shop.ledK, 0.12 + 0.88 * shop.ledK, 0.13 + 0.87 * shop.ledK);
      const kc = Math.min(1, Math.max(0, (now - props.c0) / Math.max(0.001, props.c1 - props.c0)));
      if (props.c1 > 0) props.ceilK = kc < 1 ? props.ceilFrom + (props.ceilTo - props.ceilFrom) * kc : props.ceilTo;
      if (props.ceil) props.ceil.color.setRGB(0.1 + 0.9 * props.ceilK, 0.1 + 0.9 * props.ceilK, 0.11 + 0.89 * props.ceilK);
      /* the ceiling's own glow (its painted light, 0x4a4844 by day) goes with its lights */
      if (props.ceilS) props.ceilS.emissive.setRGB(0.29 * props.ceilK, 0.282 * props.ceilK, 0.267 * props.ceilK);
      /* the moving parts, eased on the wall clock (a drawer is pulled, a flap lifts, a door swings) */
      const dt = Math.min(0.1, Math.max(0, now - (shop.lastNow || now))); shop.lastNow = now;
      const ez = (v, to, r) => v + (to - v) * (1 - Math.exp(-dt * r));
      props.tillK = ez(props.tillK, props.tillTo, 6); props.bagK = ez(props.bagK, props.bagTo, 5);
      props.jacketK = ez(props.jacketK, props.jacketTo, 5); props.fridgeK = ez(props.fridgeK, props.fridgeTo, 4.5);
      if (props.till) props.till.position.z = TILL.z - 0.24 * props.tillK;
      if (props.bagFlap) props.bagFlap.rotation.x = -1.9 * props.bagK;
      if (props.bagMove) { props.bagMove.rotation.x = 0.32 * props.bagK; props.bagMove.position.y = 0.045 * props.bagK; }
      if (props.jacket) { props.jacket.position.y = 0.685 + 0.12 * props.jacketK; props.jacket.rotation.z = 0.2 * props.jacketK; }
      if (props.fridgeDoor) props.fridgeDoor.rotation.y = -1.75 * props.fridgeK;
      if (props.fridgeLight) props.fridgeLight.color.setRGB(0.55 + 0.4 * props.fridgeK, 0.62 + 0.36 * props.fridgeK, 0.7 + 0.3 * props.fridgeK);
      /* the stand's ribbons in the air-con's draft: a slow swing, its own rhythm, more when `sway` is up */
      if (props.ribbons.length) {
        const sw = 0.05 + 0.2 * props.sway;
        props.ribbons.forEach((rb, i) => { rb.rotation.z = rb.userData.rz0 + Math.sin(now * (0.9 + i * 0.23) + i * 1.7) * sw;
                                           rb.rotation.x = Math.sin(now * (0.7 + i * 0.31) + i) * sw * 0.6; });
      }
      /* the mat laid out (matK 0 rolled at the counter's foot, 1 flat) */
      if (props.mat) { const mk = props.matK, P2 = props.mat.userData.plane, R = props.mat.userData.roll;
        P2.scale.y = Math.max(0.001, mk); P2.position.z = MAT.d * mk / 2; R.position.z = MAT.d * mk; R.visible = mk < 0.995; }
      /* the switch's neon: brighter in the dark */
      if (props.swDot) { const lit = props.ceilK; props.swDot.material.color.setRGB(1, 0.55 - 0.2 * lit, 0.16); }
      /* his laptop: the sales page by day (chapter 1's), the forum in ending A and the coda */
      if (shop.lap) {
        const L = shop.lap, on = !!shop.lapOn, o = shop.lapO || {};
        /* (v25.0 CP9) the list's scroll and the cursor are in the signature too (the coda's list never moved without them);
           (v25.5) it is every value the film gave the screen, numbers to a 250th (a scroll is redrawn on every frame it
           moves, in fractions of a pixel: it stepped four whole pixels a second), and nothing of the wall clock (the
           typing's caret is the film's too) */
        const sig = on ? shop.lapMode + '|' + (shop.lapMode === 'sales' ? shop.stockCount : '') + '|' + Object.keys(o).sort().map(k => k + ':' + (typeof o[k] === 'number' ? Math.round(o[k] * 250) / 250 : o[k] ? 1 : 0)).join(',') : 'off';
        if (sig !== L.sig) { L.sig = sig;
          if (on) { if (shop.lapMode === 'sales') drawSalesApp(L.x, { wed: 1, bar: 1, blink: true, stock: shop.stockCount });
                    /* (v25.0 CP9) its screen named: compose, thread, list or post (without it, always the list) */
                    else drawForum(L.x, Object.assign({ words: DATA.words, mode: shop.lapMode }, o));
                    L.t.needsUpdate = true; }
          L.m.color.setRGB(on ? 0.56 : 0.02, on ? 0.56 : 0.024, on ? 0.56 : 0.03); }      /* (1 Jan 2027, R392: at its full white the page's words burnt away) */
      }
      if (shop.phone) {
        const P = shop.phone, on = shop.phoneOn ? now - shop.phoneOn : -1;
        if (on >= 0 && shop.phoneMode) { phoneDraw(shop.phoneMode, shop.phoneSecs != null ? shop.phoneSecs : on); P.scr.color.setRGB(1, 1, 1);
          const buzz = shop.phoneMode === 'ringing' ? Math.sin(on * 90) * 0.0012 * (Math.sin(on * 6) > 0 ? 1 : 0) : 0; P.g.position.x = P.base.x + buzz; }
        else { P.scr.color.setRGB(0, 0, 0); P.g.position.x = P.base.x; }   // (v25.5: black, not a fiftieth of the last call's picture, which showed after one)
      }
    }
