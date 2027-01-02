    /* ============================================== THE ENDINGS (CP9 · docs/V22.0-E3C4-PLAN.md §4.6)
       Four whole stories (v21.30), four different KINDS of answer — A surrenders to the piece, B takes it home to try
       alone, C puts it down and goes, D asks for a teacher — and in every one the owner is kind: he only collects them,
       and says so (no practice and no practitioner is ever the villain). Every picture is a function of its scene's own
       clock (endFrame(k, t)), so a seek, a skip and a one-frame-a-second phone land on the same frame (the merit and
       run-out films' shape); the scenes themselves (scOpen … scTeacher, below build) hold only their cues, their fades
       and the one track that draws them. The light, his room, the street lamps and the presences are DECIDED on the frame
       from the clock; the owner is posed on it; every prop is put where the clock says. Nothing here adds a light
       (v15.1): the dusk, the evening and his room at night are daylight presets, their lamps painted. reset() puts all of
       it back (endReset — the v8.1 law). */
    const E_TK = bundleG.children.filter(m => m.geometry && (m.geometry.type === 'CylinderGeometry' || m.geometry.type === 'TorusGeometry'));
    // his own copy of the fourth piece, for his hands (A, B): the bundle's takrut and its strings, its roll stood up the clasp
    const heldTk = new THREE.Group(); heldTk.visible = false;
    { const inner = new THREE.Group(); inner.rotation.z = Math.PI / 2; heldTk.add(inner);
      for (const m of E_TK) { const q = m.clone(); q.position.y -= 0.0125; inner.add(q); } }
    owned.push({ dispose: () => { if (kit && kit.holding && kit.holding() === heldTk) kit.hold(null); } });
    // A: the takrut on the tiles where it fell with him, the tea spilled, the stool over, the glass of water he is given
    const floorTk = new THREE.Group(); floorTk.visible = false; worldT.add(floorTk);
    for (const m of E_TK) floorTk.add(m.clone());
    const puddle = new THREE.Mesh(new THREE.CircleGeometry(0.15, 28), M({ color: 0x3a1c08, roughness: 0.06, transparent: true, opacity: 0.8, depthWrite: false }));
    /* (31 Dec 2026, Chad's R386: it lay there as a perfect ellipse with a cut edge. Tea on tiles: a crooked rim, thinner where it runs out, a tongue or two, drops thrown clear of it) */
    { const [c, x] = cnv(256), im = x.createImageData(256, 256), ph = [0, 1.9, 4.1, 0.7, 5.2, 3.3, 2.4, 5.9, 1.1], drops = [[0.66, -0.30, 0.07], [-0.50, 0.62, 0.05], [-0.78, -0.12, 0.04], [0.34, 0.76, 0.055], [0.84, 0.22, 0.03], [0.10, -0.80, 0.035]];
      for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { const u = (i + 0.5) / 128 - 1, v = (j + 0.5) / 128 - 1, r = Math.hypot(u, v), a = Math.atan2(v, u); let e = 0.60; for (let k = 1; k <= 8; k++) e += Math.cos(a * k + ph[k]) * [0, 0.09, 0.08, 0.07, 0.05, 0.045, 0.03, 0.022, 0.018][k]; let w = Math.max(0, Math.min(1, (e - r) / 0.09)); w = w * w * (3 - 2 * w); for (const [fx, fy, fr] of drops) w = Math.max(w, 0.85 * Math.max(0, Math.min(1, (fr - Math.hypot(u - fx, v - fy)) / 0.03))); const q = (j * 256 + i) * 4; im.data[q] = im.data[q + 1] = im.data[q + 2] = Math.round(w * 255); im.data[q + 3] = 255; }
      x.putImageData(im, 0, 0); puddle.material.alphaMap = new THREE.CanvasTexture(c); owned.push(puddle.material.alphaMap); puddle.material.needsUpdate = true; }
    puddle.rotation.x = -Math.PI / 2; puddle.scale.set(1.85, 1.0, 1); puddle.position.set(0.22, 0.004, -4.62); puddle.visible = false; worldT.add(puddle);
    const glassW = new THREE.Group(); glassW.visible = false; worldT.add(glassW);
    { const gm = M({ color: 0xe2ecef, roughness: 0.04, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
      const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.029, 0.11, 20, 1, true), gm); wall.position.y = 0.055; glassW.add(wall);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.029, 0.029, 0.007, 20), gm); base.position.y = 0.0035; glassW.add(base);
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.0315, 0.0285, 0.078, 20), M({ color: 0xa8ccd6, roughness: 0.02, transparent: true, opacity: 0.42, depthWrite: false }));
      water.position.y = 0.046; glassW.add(water);
      // a lit rim and the water's surface catching the light: on the tiles the plain glass all but vanished
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.0335, 0.0018, 6, 28), M({ color: 0xffffff, roughness: 0.05, emissive: 0xc8d4d8, emissiveIntensity: 0.5, transparent: true, opacity: 0.8 }));
      rim.rotation.x = Math.PI / 2; rim.position.y = 0.11; glassW.add(rim);
      const top = new THREE.Mesh(new THREE.CircleGeometry(0.031, 24), M({ color: 0xdaf0f6, roughness: 0.02, emissive: 0x6a8c96, emissiveIntensity: 0.35, transparent: true, opacity: 0.7, depthWrite: false }));
      top.rotation.x = -Math.PI / 2; top.position.y = 0.086; glassW.add(top); }

    /* ---- A · HIS EYES CLOSING: two lids in front of the lens (children of the camera, 0.1 m out), each a black field
       with a soft curved edge, drawn before the presences' clearer (renderOrder 878) so what he sees with his eyes shut
       is drawn over them; and a red wash and red rings for the thing that is not one of them. IT HAS NO FIGURE (CP11):
       the first build drew it as the red Thao Wessuwan scan turned upside down and blackened — a revered guardian made
       the evil thing by inversion, under "this isn't one of them", minutes after the towkay named him "guardian of the
       north" (the v21.30 rule; the plan only ever asked for whispers and the black rippling red). A figure is the scan
       or nothing, and here it is nothing: the dark, the red, the whispers and his body under it */
    const lidMat = new THREE.MeshBasicMaterial({ map: tex(makeLidT(THREE, cnv)), transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false });
    mats.push(lidMat);
    const lidTop = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), lidMat), lidBot = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), lidMat);
    lidBot.rotation.z = Math.PI;
    const ripple = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: tex(makeRippleT(THREE, cnv)), color: 0xff3018,
      transparent: true, opacity: 0, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
    const redWash = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.6), new THREE.MeshBasicMaterial({ color: 0x3c0206, transparent: true, opacity: 0,
      depthTest: false, depthWrite: false, toneMapped: false, fog: false }));
    mats.push(ripple.material, redWash.material);
    lidTop.renderOrder = lidBot.renderOrder = 878; redWash.renderOrder = 885; ripple.renderOrder = 886;
    ripple.position.set(0, 0, -0.15); redWash.position.set(0, 0, -0.16);
    for (const m of [lidTop, lidBot, ripple, redWash]) { m.frustumCulled = false; m.visible = false; camera.add(m); owned.push(m); }
    owned.push({ dispose: () => { for (const m of [lidTop, lidBot, ripple, redWash]) m.geometry.dispose(); } });
    function eLids(kTop, kBot) {                                  // 0 open … 1 shut
      const show = kTop > 0.002 || kBot > 0.002;
      lidTop.visible = lidBot.visible = show;
      if (!show) return;
      // shut, the two edges cross by 5 cm at the middle (and still by 3 at a desktop's sides, where the curve rises)
      const eT = 0.105 + (-0.03 - 0.105) * kTop, eB = -0.105 + (0.02 + 0.105) * kBot;
      /* the drawn lid's edge (makeLidT: a quadratic from half-height at the corners through 0.92 of it at the middle)
         reaches only 0.71 of the plane's 0.25 below its top at the middle, so the plane stands 0.0525 above the edge it
         is asked for (below, for the lower lid). The first build put it 0.105 above: on a phone, "shut" left the middle
         two thirds of the frame open */
      lidTop.position.set(0, eT + 0.0525, -0.1); lidBot.position.set(0, eB - 0.0525, -0.1);
    }

    /* ---- B · THE PAPER BAG the owner puts it in, and HIS ROOM AT NIGHT: a pocket 250 m under World T (local z −250,
       past the far plane from every world), a 3.2 × 3.6 m HDB bedroom — the desk under the window wall with his lamp, his
       laptop still on the search he keeps making, the talisman from the medium pinned over it, his bed, the clock by it,
       the window onto the blocks at night. Lit by nothing: the night is a daylight preset, the lamp is painted */
    const bagG = new THREE.Group(); bagG.visible = false; worldT.add(bagG);            // its origin at the top of the fold
    { const bm = M({ map: tex(makeBagT(THREE, cnv)), roughness: 0.93 });
      /* (CP11: 0.2 × 0.25 × 0.1 stood 0.66 m from his eyes on the counter and filled a phone's frame — a box the size of
         the owner's chest. A small paper bag for one wrapped piece, and it stands on HIS side of the counter now) */
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.2, 0.075), bm); body.position.y = -0.125; body.castShadow = false; bagG.add(body);
      const fold = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.03, 0.078), bm); fold.position.set(0, -0.03, 0.002); fold.rotation.x = 0.22; bagG.add(fold); }
    const BAG_H = 0.225;                                                              // the fold's top over the bag's bottom
    const RMZ = -250;
    const eRoom = new THREE.Group(); eRoom.position.set(0, 0, RMZ); eRoom.visible = false; eRoom.userData.w9 = 'keep'; worldT.add(eRoom);      // (his bedroom is no part of the shop: what the modelled shop lays aside never reaches in here. It had taken his lit page, his lamp, his mug and his clock, 2 Jan 2027)
   
    const roomLive = { lamp: 1, glow: [], bulb: null, clockTex: null, clockC: null, clockX: null, clockShown: '', drawer: null, screen: null, analog: null };
    buildRoom();
    function buildRoom() {
      const R = eRoom, W = 3.2, D = 3.6, H = 2.7, x0 = -1.6, x1 = 1.6, z0 = -1.8, z1 = 1.8;
      const mWall = M({ map: tex(makeRoomWallT(THREE, cnv)), color: 0xc4ccd2, roughness: 0.94 });
      const mFloor = M({ map: tex(makeTeak(THREE, cnv, 5101)), color: 0xa88a6a, roughness: 0.6 });
      const mCeil = M({ color: 0xe4e6e2, roughness: 0.95 });
      const mWood = M({ map: tex(makeTeak(THREE, cnv, 5107)), color: 0x9a7452, roughness: 0.55 });
      const mWhite = M({ color: 0xeceae4, roughness: 0.6 });
      const mDark = M({ color: 0x1e1e22, roughness: 0.5, metalness: 0.2 });
      const mSheet = M({ color: 0x5a6a8a, roughness: 0.95 }), mPillow = M({ color: 0xd8dcd6, roughness: 0.95 }), mBlanket = M({ color: 0x3a4a6a, roughness: 0.96 });
      /* (2 Jan 2027, hisRoom below: what the modelled room stands for, gathered as it is made: `since(n)`: all that was added to the room from there on) */
      const was = [], here = () => R.children.length, since = (n) => { for (const o of R.children.slice(n)) was.push(o); }; let n0 = here();
      const tiled = (w, h, mat, per, x, y, z, ry = 0, rx = 0) => {
        const geo = new THREE.PlaneGeometry(w, h), uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / per, uv.getY(i) * h / per);
        const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); m.receiveShadow = false; R.add(m); return m;
      };
      tiled(W, D, mFloor, 1.0, 0, 0, 0, 0, -Math.PI / 2);
      tiled(W, D, mCeil, 3.6, 0, H, 0, 0, Math.PI / 2);
      tiled(W, H, mWall, 1.6, 0, H / 2, z0, 0);                                      // the back wall (the desk's)
      tiled(W, H, mWall, 1.6, 0, H / 2, z1, Math.PI);                                // the front wall (the door's)
      tiled(D, H, mWall, 1.6, x0, H / 2, 0, Math.PI / 2);                            // the left (the bed's)
      // the right wall, round its window (z −0.2 … 1.0, y 0.9 … 2.1)
      const WZ0 = -0.2, WZ1 = 1.0, WY0 = 0.9, WY1 = 2.1;
      tiled(D, WY0, mWall, 1.6, x1, WY0 / 2, 0, -Math.PI / 2);
      tiled(D, H - WY1, mWall, 1.6, x1, (H + WY1) / 2, 0, -Math.PI / 2);
      tiled(WZ0 - z0, WY1 - WY0, mWall, 1.6, x1, (WY0 + WY1) / 2, (z0 + WZ0) / 2, -Math.PI / 2);
      tiled(z1 - WZ1, WY1 - WY0, mWall, 1.6, x1, (WY0 + WY1) / 2, (WZ1 + z1) / 2, -Math.PI / 2);
      for (const [w, d, x, z] of [[W, 0.02, 0, z0 + 0.01], [W, 0.02, 0, z1 - 0.01], [0.02, D, x0 + 0.01, 0], [0.02, D, x1 - 0.01, 0]]) box(w, 0.09, d, x, 0.045, z, mWhite, R, false);
      // the window: its frame, a mullion, dark glass, the night beyond (the blocks across, painted, unlit so their windows glow)
      const fr = M({ color: 0xd8dad6, roughness: 0.4, metalness: 0.3 });
      for (const [w, h, y, z] of [[0.06, WY1 - WY0 + 0.06, (WY0 + WY1) / 2, WZ0], [0.06, WY1 - WY0 + 0.06, (WY0 + WY1) / 2, WZ1], [0.06, 0.05, WY0, (WZ0 + WZ1) / 2],
                                  [0.06, 0.05, WY1, (WZ0 + WZ1) / 2], [0.05, WY1 - WY0, (WY0 + WY1) / 2, (WZ0 + WZ1) / 2]]) box(0.06, h, w === 0.06 && h === 0.05 ? WZ1 - WZ0 : w === 0.05 ? 0.04 : 0.06, x1, y, z, fr, R, false);
      since(n0);
      { const g = new THREE.Mesh(new THREE.PlaneGeometry(WZ1 - WZ0, WY1 - WY0), new THREE.MeshBasicMaterial({ color: 0x0a1220, transparent: true, opacity: 0.32, depthWrite: false }));
        mats.push(g.material); g.position.set(x1 + 0.01, (WY0 + WY1) / 2, (WZ0 + WZ1) / 2); g.rotation.y = -Math.PI / 2; g.renderOrder = 6; R.add(g);
        const real = !!(ctx.props && ctx.props.blocks && ctx.props.has && ctx.props.has('ph_e5blk'));
        const v = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), new THREE.MeshBasicMaterial({ map: tex(makeNightBlocksT(THREE, cnv, real)), toneMapped: false, fog: false }));
        mats.push(v.material); v.position.set(x1 + 6.5, 2.4, 0.4); v.rotation.y = -Math.PI / 2; R.add(v);
        /* THE BLOCKS ACROSS AS OURS ARE (2 Jan 2027, Chad's R344, R391), where his painting had them, the very ones of chapter 5 (src/props/blocks.mjs, 'his room'): his painting keeps its sky and its stars behind them */
        const B = real ? ctx.props.blocks(R, 'his room', { hour: { sky: [0.028, 0.034, 0.05], lamps: 0.5, rooms: 0.85, glass: [0.012, 0.016, 0.026], lit: 0.22 }, fail: () => { v.material.map = tex(makeNightBlocksT(THREE, cnv)); v.material.needsUpdate = true; } }) : null;
        if (B) B.behind(v); }
      // its curtains, drawn half across, in folds
      { const cm = M({ color: 0x8a96a8, roughness: 0.96, side: THREE.DoubleSide });
        for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, k = i % 3;
          const p = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 1.5), cm); p.position.set(x1 - 0.12 - 0.03 * (k % 2), 1.48, s < 0 ? WZ0 - 0.05 + k * 0.13 : WZ1 + 0.05 - k * 0.13);
          p.rotation.y = -Math.PI / 2 + (k % 2 ? 0.45 : -0.45); R.add(p); }
        was.push(box(0.03, 0.03, WZ1 - WZ0 + 0.7, x1 - 0.12, 2.25, (WZ0 + WZ1) / 2, mDark, R, false)); }
      // the moon through the glass, on the floor and the bed (painted)
      const glowP = (w, h, color, op, x, y, z, rx, ry) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tLive.tGlow, color, transparent: true, opacity: op, depthWrite: false,
          blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
        mats.push(m.material); m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, 0, 'YXZ'); m.renderOrder = 4; m.userData.op = op; R.add(m); return m;
      };
      was.push(glowP(1.4, 1.8, 0x8aa4d8, 0.16, 0.7, 0.012, 0.45, -Math.PI / 2));
      // THE DESK under the back wall, a pedestal of drawers at its right end, the top one his to open and shut
      const DT = 0.74, DX0 = -1.0, DX1 = 0.3, DZ = -1.49; n0 = here();
      box(DX1 - DX0, 0.035, 0.62, (DX0 + DX1) / 2, DT, DZ, mWood, R, false);
      box(0.03, DT, 0.58, DX0 + 0.03, DT / 2, DZ, mWood, R, false);
      box(0.42, DT - 0.04, 0.58, DX1 - 0.21, (DT - 0.04) / 2, DZ, mWood, R, false);
      // its back panel, between the leg and the pedestal (CP11: without it the white skirting under the desk read, on a
      // phone, as a lit bar floating across the bottom of every desk shot)
      box(DX1 - 0.42 - (DX0 + 0.045), 0.72, 0.015, (DX1 - 0.42 + DX0 + 0.045) / 2, 0.36, DZ - 0.27, mWood, R, false);   // (v22.3, L5-6: to the floor — the skirting still showed under it)
      for (const y of [0.42, 0.22]) box(0.38, 0.17, 0.012, DX1 - 0.21, y, DZ + 0.296, mWood, R, false);
      since(n0);
      { const dr = new THREE.Group(); dr.position.set(DX1 - 0.21, 0.6, DZ); R.add(dr);
        box(0.38, 0.14, 0.012, 0, 0, 0.296, mWood, dr, false);                       // its front
        box(0.34, 0.1, 0.5, 0, -0.005, 0.03, M({ color: 0x6a5038, roughness: 0.7 }), dr, false);
        box(0.08, 0.012, 0.02, 0, 0.0, 0.31, M({ color: 0xb8b4a8, roughness: 0.3, metalness: 0.8 }), dr, false);
        roomLive.drawer = dr; }
      // the lamp at the desk's left: a weighted foot, two arms, a green shade over a bulb; its pool on the desk, its glow
      // up the wall (both painted), a halo round the bulb
      { const L = new THREE.Group(); L.position.set(-0.82, DT + 0.018, -1.62); R.add(L);
        const mg = M({ color: 0x24402e, roughness: 0.35, metalness: 0.4, side: THREE.DoubleSide });
        cyl(0.07, 0.08, 0.025, 0, 0.012, 0, mg, 20, L);
        const a1 = cyl(0.009, 0.009, 0.36, 0.02, 0.19, 0.02, mDark, 8, L); a1.rotation.z = -0.12;
        const a2 = cyl(0.008, 0.008, 0.3, 0.13, 0.38, 0.1, mDark, 8, L); a2.rotation.set(0.6, 0, -0.9);
        const sh = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.13, 20, 1, true), mg); sh.position.set(0.25, 0.37, 0.2); sh.rotation.set(-0.55, 0, 0.35); L.add(sh);
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfff0c8, toneMapped: false })); mats.push(b.material);
        b.position.set(0.24, 0.33, 0.21); was.push(...L.children); L.add(b); roomLive.bulb = b; }
      roomLive.glow.push(glowP(1.25, 1.0, 0xffcc80, 0.55, -0.42, DT + 0.022, -1.38, -Math.PI / 2));
      roomLive.glow.push(glowP(1.9, 1.6, 0xffc070, 0.32, -0.55, 1.15, z0 + 0.012));
      was.push(...roomLive.glow);      // (his lamp's two painted pools: its light is followed now)
      roomLive.glow.push(glowP(0.42, 0.42, 0xfff0c8, 0.6, -0.58, DT + 0.33, -1.42));
      // his laptop, open, the screen on the page he keeps coming back to
      { const lp = new THREE.Group(); lp.position.set(-0.08, DT + 0.018, -1.43); lp.rotation.y = -0.08; R.add(lp);
        box(0.33, 0.014, 0.23, 0, 0.007, 0, M({ color: 0x3a3c40, roughness: 0.4, metalness: 0.5 }), lp, false);
        const hinge = new THREE.Group(); hinge.position.set(0, 0.014, -0.112); hinge.rotation.x = -0.3; lp.add(hinge);
        box(0.33, 0.215, 0.008, 0, 0.108, 0, M({ color: 0x2a2c30, roughness: 0.4, metalness: 0.5 }), hinge, false);
        was.push(lp.children[0], hinge.children[0]);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.195), new THREE.MeshBasicMaterial({ map: tex(makeSearchT(THREE, cnv)), toneMapped: false })); mats.push(scr.material);
        scr.position.set(0, 0.108, 0.0045); hinge.add(scr); roomLive.screen = scr;
        roomLive.glow.push(glowP(0.7, 0.5, 0xb8d0ff, 0.12, -0.08, DT + 0.021, -1.2, -Math.PI / 2)); }
      // the paper bag's place on the desk, a mug, his phone, a small clock that ticks
      { const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.095, 18), M({ color: 0xe8e2d6, roughness: 0.5 })); mug.position.set(0.17, DT + 0.066, -1.33); R.add(mug);
        box(0.075, 0.008, 0.15, 0.08, DT + 0.022, -1.24, M({ color: 0x14161a, roughness: 0.3, metalness: 0.4 }), R, false);
        const ac = new THREE.Group(); ac.position.set(0.2, DT + 0.018, -1.66); ac.rotation.y = -0.35; R.add(ac);
        cyl(0.05, 0.05, 0.03, 0, 0.065, 0, M({ color: 0xa83a2a, roughness: 0.4, metalness: 0.3 }), 20, ac).rotation.x = Math.PI / 2;
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.042, 24), M({ map: tex(makeAlarmFaceT(THREE, cnv)), roughness: 0.5 })); face.position.set(0, 0.065, 0.016); ac.add(face);
        for (const s of [-1, 1]) { const l = cyl(0.005, 0.005, 0.03, s * 0.03, 0.012, 0, mDark, 6, ac); l.rotation.z = s * 0.4; }
        roomLive.analog = ac; }
      // the talisman from the medium, pinned over the desk
      { const tm = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.33), M({ map: tex(makeFuT(THREE, cnv)), roughness: 0.9 })); tm.position.set(-0.32, 1.6, z0 + 0.008); tm.rotation.z = 0.03; R.add(tm);
        const pin = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), M({ color: 0xc82a20, roughness: 0.4 })); pin.position.set(-0.32, 1.75, z0 + 0.012); R.add(pin); }
      // THE BED along the left wall, its head to the back; the clock by it; a shelf over it with books and a small Buddha
      n0 = here();
      box(0.96, 0.3, 2.0, x0 + 0.48, 0.15, 0.4, mWood, R, false);
      box(0.92, 0.18, 1.96, x0 + 0.48, 0.39, 0.4, mSheet, R, false);
      { const p = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 10), mPillow); p.scale.set(1.3, 0.32, 0.8); p.position.set(x0 + 0.48, 0.52, -0.42); R.add(p); }
      { const bl = box(0.94, 0.06, 1.25, x0 + 0.48, 0.5, 0.7, mBlanket, R, false); bl.rotation.z = 0.02;
        const fold = box(0.94, 0.07, 0.22, x0 + 0.48, 0.53, 0.1, mBlanket, R, false); fold.rotation.x = -0.15; }
      box(0.4, 0.5, 0.38, x0 + 0.24, 0.25, -1.18, mWood, R, false); since(n0);
      { const ck = new THREE.Group(); ck.position.set(x0 + 0.3, 0.5, -1.1); ck.rotation.y = 0.5; R.add(ck);
        box(0.15, 0.065, 0.06, 0, 0.033, 0, mDark, ck, false);
        const [c, x] = sized(cnv, 256, 112); roomLive.clockC = c; roomLive.clockX = x;
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; tex(t); roomLive.clockTex = t;
        const f = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.055), new THREE.MeshBasicMaterial({ map: t, toneMapped: false })); mats.push(f.material);
        f.position.set(0, 0.034, 0.031); ck.add(f); roomClock('23:47'); }
      n0 = here();
      box(1.1, 0.025, 0.22, x0 + 0.13, 1.62, 0.3, mWood, R, false).rotation.y = Math.PI / 2;
      { const r = rng(5113); let z = -0.15;
        for (let i = 0; i < 9; i++) { const h = 0.16 + r() * 0.08, w = 0.025 + r() * 0.02;
          box(0.16, h, w, x0 + 0.12, 1.633 + h / 2, z, M({ color: [0x7a2a24, 0x2a4a6a, 0xd8c8a0, 0x3a5a3a, 0x6a4a2a][i % 5], roughness: 0.8 }), R, false); z += w + 0.004; } }
      since(n0);
      thai('buddha', x0 + 0.14, 1.633, 0.6, { s: 0.22, parent: R, cast: false, ry: Math.PI / 2 });
      // the door, shut, on the front wall
      box(0.86, 2.05, 0.04, 0.9, 1.025, z1 - 0.025, mWood, R, false);
      box(0.1, 0.02, 0.03, 0.55, 1.0, z1 - 0.06, M({ color: 0xb8b4a8, roughness: 0.3, metalness: 0.8 }), R, false);
      // the ceiling's lamp, off
      cyl(0.18, 0.2, 0.06, 0, H - 0.03, 0.1, mWhite, 24, R);
      hisRoom(was);
    }
    /* HIS ROOM AS SUCH A BEDROOM OF OURS REALLY IS (2 Jan 2027, Chad's R391, R392, R344, R346), modelled whole from photographs: chapter 5's own room a month before (masters/up/e3c5/room/room.py, FOUR=1). Every wall, opening, pane, bed, desk and shelf stands where his stood; what stood for each is laid aside, never taken out, and comes back if the file
       never lands. The desk's top drawer, the lamp's bulb and its glow, the clocks, the mug, his phone, the talisman, the curtains and the door stay his. Its light was followed once for each of its lamps apart; his lamp turns it (roomLive.lampK, the ending's own clock) */
    function hisRoom(was) {
      const P = ctx.props; if (!P || !P.place || !(P.has && P.has('ph_hisr4'))) return;
      const K = 'ph_hisr4', all = (c) => ['a', 'b'].map(q => K + q + c), SKY = [1.95, 2.25, 3.05], DESK = [0.062, 0.051, 0.042];      // (worked out from his own pictures of this film, moment by moment: tools/place/hourfit.js; the lamp less than half of what it first was, 2 Jan 2027: at 3 in the morning his wall is navy blue and mine stood lit and beige)
      P.place(eRoom, K, { paints: { wall: [1.05, 1.07, 1.06], ceil: [0.62, 0.66, 0.66], beam: [0.80, 0.84, 0.86], wood: [0.56, 0.36, 0.30], woodk: [0.56, 0.38, 0.30], floor: [1.0, 0.74, 0.52] }      /* (each paint brought to his own pictures of this room, 49 moments of them, tools/place/paintfit.py: his walls are blue-grey, his wood nearly black, his floor red-brown; R360) */, light: all(''), mix: all('m'), shade: K + 's', env: K + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.4, film: 1.25, even: 0.82, who: 0.62, lamp: 1, boxes: [[[-1.6, -0.01, -1.8], [1.6, 2.7, 1.8], [0.35, 1.25, 0.25]]], with: () => was, then: (g, U) => {
        let on = -1; roomLive.real = (k) => { if (k === on) return; on = k; const pg = [DESK.map(v => v * k), SKY, SKY.map(v => v * 0.022)], lum = (SKY[0] + SKY[1] + SKY[2]) / 3 * 0.25 + k * 0.05;
          U.lamps({ pages: [pg, pg], back: [[lum + SKY[0] * 0.1, lum + SKY[1] * 0.1, lum + SKY[2] * 0.1]], lit: { desk: Math.max(0.02, k), ceil: 0.02 } }); };
        roomLive.real(roomLive.lampK == null ? 1 : roomLive.lampK); roomLive.realU = U; } });
    }
    function roomClock(s) {
      if (roomLive.clockShown === s) return;
      roomLive.clockShown = s;
      const x = roomLive.clockX, c = roomLive.clockC;
      x.fillStyle = '#060404'; x.fillRect(0, 0, c.width, c.height);
      x.font = 'bold 84px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = 'rgba(255,40,30,0.12)'; x.fillText('88:88', 128, 58);
      x.fillStyle = '#ff3a24'; x.shadowColor = '#ff2a10'; x.shadowBlur = 14; x.fillText(s, 128, 58); x.shadowBlur = 0;
      roomLive.clockTex.needsUpdate = true;
    }

    /* ---- D · THE CARD the owner writes on: his shop's name card, its back filled as the pen goes (a canvas redrawn only
       when another letter is due), and the pen */
    const cardG = new THREE.Group(); cardG.visible = false; worldT.add(cardG);
    const cardBack = { c: null, x: null, tex: null, n: -1 };
    const CARD_LINES = ['Temple · Sun 8 am', 'meditation class', 'ask for the monk'];
    const CARD_N = CARD_LINES.reduce((a, l) => a + l.length, 0);
    { const [c, x] = sized(cnv, 512, 304); cardBack.c = c; cardBack.x = x;
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; tex(t); cardBack.tex = t;
      const back = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.054), M({ map: t, roughness: 0.92 })); cardG.add(back);
      const front = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.054), M({ map: tex(makeCardFrontT(THREE, cnv)), roughness: 0.85 }));
      front.rotation.y = Math.PI; front.position.z = -0.0004; cardG.add(front);
      cardWrite(0); }
    function cardWrite(n) {
      n = Math.max(0, Math.min(CARD_N, Math.floor(n)));
      if (n === cardBack.n) return;
      cardBack.n = n;
      const x = cardBack.x, r = rng(5131);
      x.fillStyle = '#f4f0e6'; x.fillRect(0, 0, 512, 304);
      x.fillStyle = 'rgba(120,110,90,0.08)'; for (let i = 0; i < 140; i++) x.fillRect(r() * 512, r() * 304, 2, 2);
      x.fillStyle = '#1c2a6a'; x.textBaseline = 'alphabetic';
      let left = n;
      CARD_LINES.forEach((line, li) => {
        let cx = 44 + li * 10, cy = 92 + li * 82;
        for (let i = 0; i < line.length; i++) {
          const ch = line[i], jit = r() - 0.5, rot = (r() - 0.5) * 0.12, sz = 46 + (r() - 0.5) * 6;
          x.font = `italic 600 ${sz.toFixed(0)}px "Segoe Print", "Bradley Hand", "Noteworthy", "Comic Sans MS", cursive`;
          const w = x.measureText(ch).width;
          if (left > 0) { x.save(); x.translate(cx, cy + jit * 4); x.rotate(rot - 0.04); x.fillText(ch, 0, 0); x.restore(); left--; }
          cx += w * 0.96;
        }
        if (li === 2 && n >= CARD_N) { x.strokeStyle = '#1c2a6a'; x.lineWidth = 3; x.beginPath(); x.moveTo(60, cy + 14); x.quadraticCurveTo(250, cy + 24, 440, cy + 10); x.stroke(); }
      });
      cardBack.tex.needsUpdate = true;
    }
    const penG = new THREE.Group(); penG.visible = false; worldT.add(penG);           // its origin at the nib
    { const body = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0042, 0.12, 12), M({ color: 0x14141a, roughness: 0.3, metalness: 0.4 })); body.position.y = 0.072; penG.add(body);
      const nib = new THREE.Mesh(new THREE.ConeGeometry(0.0042, 0.014, 12), M({ color: 0xc8c4b8, roughness: 0.25, metalness: 0.9 })); nib.rotation.x = Math.PI; nib.position.y = 0.007; penG.add(nib);
      const clip = box(0.002, 0.04, 0.004, 0.0048, 0.11, 0, M({ color: 0xd4a840, roughness: 0.3, metalness: 0.9 }), penG, false); void clip; }

    /* ---- A and D · THE STREET AT DUSK AND IN THE EVENING: tubes under the five-foot way's ceiling and lamps on poles
       along the far verge, each painted with its pool (an unlit head, an additive pool — no lamp is a light, v15.1);
       `endLive.lampK` brings them up, each at its own moment (D: the lamps coming on down the street) */
    const lampsG = new THREE.Group(); lampsG.visible = false; worldT.add(lampsG);
    const lampUnits = [];
    { const tube = new THREE.MeshBasicMaterial({ color: 0x7a7c80, toneMapped: false }); mats.push(tube);
      const head = new THREE.MeshBasicMaterial({ color: 0x6a5a40, toneMapped: false }); mats.push(head);
      const pole = M({ color: 0x4a4e52, roughness: 0.6, metalness: 0.5 });
      const pool = (w, h, color, op, x, y, z) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tLive.tGlow, color, transparent: true, opacity: 0, depthWrite: false,
          blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
        mats.push(m.material); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.renderOrder = 3; m.userData.op = op; lampsG.add(m); return m;
      };
      let i = 0;
      for (let x = -51; x <= 51; x += 6, i++) {
        if (Math.abs(x) < 3.2) continue;                                            // not under the shop's own front
        const t = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.035, 0.07), tube.clone()); mats.push(t.material); t.position.set(x, TFRONT.way - 0.03, 1.15); lampsG.add(t);
        lampUnits.push({ x, at: 0.15 * Math.abs(x) / 51 + 0.08 * hash(i, 501), mesh: t, on: 0xe6f2ff, off: 0x7a7c80,
                         pools: [pool(2.6, 2.4, 0xd8ecff, 0.16, x, 0.012, 1.1)] });
      }
      i = 0;
      for (let x = -56; x <= 56; x += 16, i++) {
        cyl(0.06, 0.085, 7.2, x, 3.6, 15.35, pole, 10, lampsG);
        box(1.5, 0.07, 0.07, x, 7.15, 14.7, pole, lampsG, false).rotation.y = Math.PI / 2;
        const h = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.09, 0.5), head.clone()); mats.push(h.material); h.position.set(x, 7.08, 14.0); lampsG.add(h);
        lampUnits.push({ x, at: 0.3 + 0.55 * ((x + 56) / 112) + 0.1 * hash(i, 503), mesh: h, on: 0xffd08a, off: 0x6a5a40,
                         pools: [pool(6.5, 8.5, 0xffb060, 0.2, x, 0.008, 12.6), pool(1.1, 1.1, 0xffe0a8, 0.0, x, 7.0, 14.0)] });
      }
    }
    let streetK = 1;
    function eLamps(k, stagger) {
      streetK = k;                                                   // k 0..1; stagger: each its own moment
      lampsG.visible = k > 0.001;
      if (!lampsG.visible) return;
      for (const u of lampUnits) {
        const kk = stagger ? cl01((k - u.at) / 0.12) : k, flick = stagger && kk > 0 && kk < 1 ? (hash(Math.floor(k * 90 + u.x), 7) < 0.5 ? 0.25 : 1) : 1;
        const on = kk * flick;
        u.mesh.material.color.setHex(u.off).lerp(_ecol.setHex(u.on), on);
        for (const p of u.pools) p.material.opacity = p.userData.op * on;
      }
    }
    const _ecol = new THREE.Color();

    /* ---- A · THE DARK WINDOW down the five-foot way: a shop shut for the night two doors west, its glass over a dark
       room, the street behind him painted in it — and for a moment, a step behind where he stands, someone in it (a real
       figure, the staff man's scan in the dark, mirrored in where the glass would put what is behind him) */
    const REFL = { x: REFL_X, z: 0.07 };
    const reflG = new THREE.Group(); reflG.visible = false; worldT.add(reflG);
    { const inner = new THREE.Mesh(new THREE.BoxGeometry(2.8, 2.5, 3.4), new THREE.MeshBasicMaterial({ color: 0x07080b, side: THREE.BackSide })); mats.push(inner.material);
      inner.position.set(REFL.x, 1.3, REFL.z - 1.72); reflG.add(inner);
      const g = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 2.45), new THREE.MeshBasicMaterial({ map: tex(makeReflT(THREE, cnv)), transparent: true, opacity: 0.62,
        depthWrite: false, toneMapped: false })); mats.push(g.material);
      g.position.set(REFL.x, 1.28, REFL.z); g.renderOrder = 70; reflG.add(g);
      const al = M({ color: 0x8a8e92, roughness: 0.35, metalness: 0.7 });
      for (const [w, h, x, y] of [[2.9, 0.06, REFL.x, 2.53], [2.9, 0.06, REFL.x, 0.04], [0.06, 2.5, REFL.x - 1.43, 1.28], [0.06, 2.5, REFL.x + 1.43, 1.28], [0.05, 2.45, REFL.x + 0.2, 1.28]])
        box(w, h, 0.05, x, y, REFL.z + 0.01, al, reflG, false); }
    // (v22.3 P-1: a reflection ADDS light to dark glass. Slate-grey 0x2a2e38 with no glow against the 0x07080b room,
    // under the painted street at 0.62, reached the screen ~4/255 apart, so he whipped round at nothing the player was
    // shown. Pale and faintly self-lit, he reads as a man in the glass, seen through the reflection; a black silhouette
    // was photographed too and reads as someone standing inside the shop, which the turn to the street would contradict)
    /* (v23.1, Chad: "when a guy model appears in the window reflection, change that to the female ghost model instead" —
       CHAD'S ghost, World Y's own scan, still, under the same reflection's treatment) */
    /* (v23.1, photographed on a phone: she is narrower than the man was, and at + 0.42 the window's middle bar, 1.05 m
       from his eyes at + 0.2, split her down the shoulder; at + 0.6 she stands whole in the right-hand pane — her edges
       about 8° and 16° off his line, a phone's half-frame 18.6°) */
    const eShade = mkPerson('yinghost', { parent: worldT, x: REFL.x + 0.6, z: REFL.z - 1.95, ry: 0, height: 1.6, still: true, hidden: true,
      then: (P) => { P.model.traverse(m => { if (!m.isMesh) return; m.material = m.material.clone(); m.material.color.setHex(0x6e7484);
                                                 if (m.material.emissive) m.material.emissive.setHex(0x2a2d36); mats.push(m.material); m.castShadow = false; }); } });

    /* ---- the light of the endings (five stops each, as every World T preset has, so the sky tweens) */
    const T_DUSK = { stops: [[0.00, '#e89a64'], [0.12, '#b8786a'], [0.35, '#6a6488'], [0.65, '#2e3a62'], [1.00, '#141c3a']],
      bg: 0x4a4a62, fog: [0x5a5268, 0.012], hemi: [0x8a94c8, 0x3a2a22, 0.5], key: [0xffa070, 0.38, -8, 3, 2], fill: [0x6a7ab8, 0.24],
      stars: 0, moon: 0, sun: 0, clouds: 0, vmHemi: [0x9aa4d0, 0x3a2a22, 0.6], vmKey: [0xffa878, 0.42] };
    const T_EVE = { stops: [[0.00, '#7a6a8a'], [0.12, '#5a5a82'], [0.35, '#34407a'], [0.65, '#1c2856'], [1.00, '#0c1230']],
      bg: 0x26304e, fog: [0x2a3252, 0.01], hemi: [0x7a88c8, 0x1e1a1c, 0.42], key: [0xb8c4ff, 0.18, -6, 6, 2], fill: [0x4a5a9a, 0.24],
      stars: 0.35, moon: 0, sun: 0, clouds: 0, vmHemi: [0x8a98d0, 0x241e1c, 0.55], vmKey: [0xffc890, 0.3] };
    const T_ROOM = { stops: [[0.00, '#141c30'], [0.12, '#10182a'], [0.35, '#0c1222'], [0.65, '#080c18'], [1.00, '#04060e']],
      bg: 0x060a14, fog: [0x060a14, 0.0004], hemi: [0x6a7ab0, 0x141016, 0.3], key: [0x9ab0e8, 0.16, 6, 3, 1], fill: [0xffb070, 0.12],
      stars: 0, moon: 0, sun: 0, clouds: 0, vmHemi: [0xb8a088, 0x141016, 0.55], vmKey: [0xffc888, 0.5] };

    /* ---- the controller */
    /* (endLive, the endings' own state, is declared beside tLive: bundlePlace, presTick and mixBedsT read it, and the first
       two are called while build() runs — a later `const` would be in its dead zone then, the v21.1 trap) */
    const _eV = new THREE.Vector3(), _eQ = new THREE.Quaternion(), _eQ2 = new THREE.Quaternion(), _eF = new THREE.Vector3(), _eR = new THREE.Vector3(), _eU = new THREE.Vector3();
    const eS = (a, b, t) => smooth(cl01((t - a) / (b - a)));                         // eased 0 → 1 between a and b
    function eCam(x, y, z, ry, px, roll) { yaw.position.set(x, y, z); yaw.rotation.y = ry; pitch.rotation.x = px; camera.rotation.z = roll || 0; }
    function eAim(x, y, z, tx, ty, tz, roll) { const dx = tx - x, dy = ty - y, dz = tz - z; eCam(x, y, z, Math.atan2(-dx, -dz), Math.atan2(dy, Math.hypot(dx, dz)), roll); }
    const eYaw = (x, z, tx, tz) => Math.atan2(-(tx - x), -(tz - z));
    const ePitch = (x, y, z, tx, ty, tz) => Math.atan2(ty - y, Math.hypot(tx - x, tz - z));
    const eMix = (a, b, k) => a + angTo(a, b) * k;
    function eDay(p) { if (endLive.day !== p && kit) { endLive.day = p; kit.daylight(p, 0); } streetHour(); }
    /* (the modelled street at his hours: how much of the afternoon lies on it, of what colour, whether its sun stands, how far its lamps and windows burn; read beside his own pictures of each) */
    function streetHour() { const U = tLive.street9; if (!U || !U.hour) return; const d = endLive.day, H9 = d === T_DUSK ? { amb: [0.66, 0.38, 0.34], sun: 0, night: 0.21 * Math.max(0.35, streetK), sky: [0.32, 0.23, 0.30], lit: 0.5 } : d === T_EVE ? { amb: [0.24, 0.27, 0.46], sun: 0, night: 0.37 * Math.max(0.36, streetK), sky: [0.10, 0.12, 0.22], lit: 0.75 } : { amb: [1, 1, 1], sun: 1, night: 0, sky: [0.86, 0.82, 0.74], lit: 0 }, key = H9.amb.join() + H9.night.toFixed(2); if (tLive.hour9 === key) return; tLive.hour9 = key; U.hour({ amb: H9.amb, sun: H9.sun, night: H9.night }); for (const [u, up, low] of tLive.cars9 || []) { const A9 = H9.amb, n = H9.night; u.up.value.set(up.x * A9[0] + 0.05 * n, up.y * A9[1] + 0.047 * n, up.z * A9[2] + 0.04 * n); u.low.value.set(low.x * A9[0] + 0.03 * n, low.y * A9[1] + 0.027 * n, low.z * A9[2] + 0.022 * n); u.vis.value = H9.sun; }      /* (the parked cars with it) */
      if (tLive.blocks9) tLive.blocks9.hour({ sky: H9.sky, lamps: H9.lit * 0.9, lit: H9.lit * 0.3, rooms: H9.lit, glass: H9.sky.map(v => v * 0.4) }); }
    function eLens(f) { if (Math.abs(camera.fov - f) > 1e-3) { camera.fov = f; camera.updateProjectionMatrix(); } }
    // where the camera is looking, for a thing put in front of it
    function eBasis() {
      const ry = yaw.rotation.y, px = pitch.rotation.x;
      _eF.set(-Math.sin(ry) * Math.cos(px), Math.sin(px), -Math.cos(ry) * Math.cos(px));
      _eR.set(Math.cos(ry), 0, -Math.sin(ry));
      _eU.crossVectors(_eR, _eF);
    }
    function eFront(d, x, y, out) { return out.copy(yaw.position).addScaledVector(_eF, d).addScaledVector(_eR, x).addScaledVector(_eU, y); }
    // THE PRESENCES, while an ending owns them: drawn at k (0..1), each where the ending puts it; presTick stands aside
    function ePres(k, a) {
      const P = PRES[k]; if (!P.ready) return;
      a = Math.max(0, a);
      P.k = P.to = a; P.frozen = true;
      const vis = a > 0.003;
      P.g.visible = vis; if (P.halo) P.halo.visible = vis && endLive.halos;
      for (const m of P.mats) m.opacity = m.userData.peak * a;
      if (P.halo && vis) { P.halo.material.opacity = P.haloPeak * a; P.halo.quaternion.copy(yaw.quaternion).multiply(pitch.quaternion); }
      if (vis) endLive.presVis = true;
    }
    function ePresHome() {                                                          // each where it formed
      const H0 = endLive.pres0; if (!H0) return;
      for (const k of ORDER) { const P = PRES[k], h = H0[k]; P.g.position.copy(h.p); P.g.rotation.copy(h.r); P.g.scale.copy(h.s); }
      if (PRES.naga.halo) PRES.naga.halo.position.set(PRES.naga.g.position.x, 1.5, PRES.naga.g.position.z + 0.6);
    }
    // THE OWNER, posed by the ending: where he stands, which way he faces, how far he leans over (about his feet)
    function eOwner(x, z, ry, lean) {
      const P = tLive.owner; if (!P || !P.group) return;
      P.group.rotation.order = 'YXZ';
      P.group.position.set(x - TX, 0, z); P.group.rotation.set(lean || 0, ry, 0);
    }
    function eTalk(secs) { personTalk(tLive.owner, secs); }
    /* a thing HELD UP in his right hand — the index fingertip's leaf, the thing hanging from it and turned to the lens,
       the hand risen from below the frame by `up`, slid in until the fingertip stands a little left of the middle on a
       narrow screen (e3c3's holdUp, as a function of the clock rather than a track) */
    function eHoldUp(api, obj, up, o = {}) {
      const hand = api.rightHand && api.rightHand();
      if (hand && !endLive.holdBone) hand.traverse(q => { if (!endLive.holdBone && /f_index03R?_end$|f_index\.?03\.?R_end$/i.test(q.name)) endLive.holdBone = q; });
      const bone = endLive.holdBone;
      api.handsRoot.visible = true; api.armR.visible = true;
      api.handsPose(0, 0, { from: 'rest', relax: o.relax === undefined ? 0.15 : o.relax });
      const lift = o.lift === undefined ? 0.33 : o.lift;
      api.armR.position.y += -0.2 + lift * up - 0.25 * (1 - up); api.armR.position.x -= (o.x === undefined ? 0.05 : o.x) * up; api.armR.position.z += (o.z === undefined ? 0.11 : o.z) * up;
      if (!bone) return;
      if (!endLive.holdPend) endLive.holdPend = new THREE.Group();
      const pend = endLive.holdPend;
      if (pend.parent !== bone) bone.add(pend);
      if (obj.parent !== pend) { pend.add(obj); obj.position.set(0, 0, 0); obj.rotation.set(0, 0, 0); }
      obj.visible = up > 0.01;
      if (api.vmCam && up > 0) {
        api.armR.updateMatrixWorld(true); bone.getWorldPosition(_eV);
        const hw = Math.tan(api.vmCam.fov * Math.PI / 360) * api.vmCam.aspect * Math.max(0.05, -_eV.z);
        const need = Math.max(0, -0.1 * hw - _eV.x) * up;
        if (need > 0) { api.armR.parent.getWorldQuaternion(_eQ); api.armR.position.add(_eV.set(need, 0, 0).applyQuaternion(_eQ.invert())); }
      }
      bone.updateWorldMatrix(true, false); bone.getWorldQuaternion(_eQ);
      _eQ2.setFromAxisAngle(_eV.set(1, 0, 0), -api.pitch.rotation.x + (o.tilt || 0));
      pend.quaternion.copy(_eQ.invert().multiply(_eQ2));
      bone.getWorldScale(_eV); pend.scale.setScalar(1 / (_eV.x || 1));
    }
    function eDrop() {                                                              // what eHoldUp hung, put back in the world
      const pend = endLive.holdPend;
      if (pend) { for (const c of [...pend.children]) { pend.remove(c); worldT.add(c); c.visible = false; } if (pend.parent) pend.parent.remove(pend); }
    }
    // the clasp: the hands joined (kit.pray's own pose), risen from below the frame by `up`, the takrut between them
    function eClasp(api, up, withTk) {
      api.handsRoot.visible = true; api.armR.visible = true;
      api.handsPose(0, 0, { y: CLASP.y });
      const off = 0.2 * (1 - up), L = api.prayerArm && api.prayerArm();
      api.armR.position.y -= off; if (L) L.position.y -= off;
      if (withTk && kit && kit.holding && kit.holding() !== heldTk) { heldTk.visible = true; kit.hold(heldTk, { clasp: true, lift: 0.05 }); }
      if (!withTk && kit && kit.holding && kit.holding() === heldTk) { kit.hold(null); heldTk.visible = false; }
    }
    function eHandsAway(api) {
      if (kit && kit.holding && kit.holding() === heldTk) { kit.hold(null); heldTk.visible = false; }
      api.handsRoot.visible = false;
    }
    // the clock: running again (C, D, B's morning) or not; its minute hand put on (A: twenty minutes gone)
    function eClock(run, minutes, hour = 4) {
      tLive.clockOn = run; tLive.frozen = !run;
      if (run) { tX.silentTo = 0; tX.fanTo = 1; tX.tickTo = 1; } else tLive.fanK = 0;
      const H2 = tLive.clockHands; if (!H2) return;
      const m = minutes === undefined ? 25 : minutes;
      H2.mG.rotation.z = -m / 60 * Math.PI * 2; H2.hG.rotation.z = -((hour % 12) + m / 60) / 12 * Math.PI * 2;
    }
    function eBundle(o) { endLive.bundleAt = o; }
    /* the five-foot way's potted plants (buildStreetT records them, in World T's own numbers): a walk along it bends
       round one, toward the shop fronts, rather than through it (the phone's photographs walked ending A into one) */
    function ePotZ(x, z) {
      let zz = z;
      for (const p of tLive.pots || []) {
        if (p.z < 0.2 || p.z > TWAY.z1) continue;                   // our own five-foot way's, not the far row's
        const dx = Math.abs(x - (TX + p.x)); if (dx > 1.2) continue;
        const clear = p.z - 0.68, w = 1 - eS(0.55, 1.2, dx);
        if (zz > clear) zz += (clear - zz) * w;
      }
      return zz;
    }
    const _ehd = new THREE.Vector3();
    /* on his back on the tiles: the lens on the owner's face as he bends over him (his head bone, a frame old — the
       first build aimed at a fixed point and the phone's frame cut his face at its top edge) */
    function eFloorAim() {
      const P = tLive.owner, H = P && P.ready && P.head ? P.head.getWorldPosition(_ehd) : null;
      if (!H) return { y: 0, p: 1.2 };
      return { y: eYaw(A_FLOOR.x, A_FLOOR.z, H.x, H.z), p: Math.min(1.5, ePitch(A_FLOOR.x, A_FLOOR.y, A_FLOOR.z, H.x, H.y - 0.12, H.z)) };
    }
    function eTk(onCounter) { for (const m of E_TK) m.visible = onCounter; }

    function endBegin(k, api) {
      endLive.on = k; endLive.where = 'shop'; endLive.day = null; endLive.presOwn = true; endLive.halos = true;
      endLive.tension = 0.45; endLive.bundleAt = null; endLive.dusk = endLive.room = 0;
      /* (v22.3, L5-3: the shop half is shot at the owner — the seat's own heading, 0 — never along wherever the decision
         found his free look: a player who had turned to the three behind him had B's answer, C's and D's framed on a wall
         or the door, and C's turn, which starts from 0, jumped by that much in one frame. A turned view cuts to the
         counter as the panel closes.) */
      endLive.t0 = { x: yaw.position.x, y: yaw.position.y, z: yaw.position.z, ry: 0, p: pitch.rotation.x };
      endLive.spilt = false;
      for (const c of tLive.cups) if (!c.home) c.home = { p: c.cup.position.clone(), r: c.cup.rotation.clone() };
      const P = tLive.owner; endLive.owner0 = P && P.group ? { p: P.group.position.clone(), r: P.group.rotation.clone() } : null;
      endLive.pres0 = {}; for (const kk of ORDER) { const Q = PRES[kk]; endLive.pres0[kk] = { p: Q.g.position.clone(), r: Q.g.rotation.clone(), s: Q.g.scale.clone() }; }
      if (tTurn) tTurn = null;
      if (tX.shakeWas.p || tX.shakeWas.r) { pitch.rotation.x -= tX.shakeWas.p; camera.rotation.z -= tX.shakeWas.r; tX.shakeWas.p = tX.shakeWas.r = 0; }
      tX.shake = 0;
    }
    function endFrame(k, t, api) {
      if (endLive.on !== k) endBegin(k, api);
      endLive.presVis = false;
      eBasis();
      if (k === 'A') endA(t, api); else if (k === 'B') endB(t, api); else if (k === 'C') endC(t, api); else endD(t, api);
      presOver.visible = endLive.presVis;
      if (tLive.reflShut) tLive.reflShut.visible = !reflG.visible;   // (v22.3: the shutter behind ending A's window, up while it shows)
    }
    function endReset() {
      eDrop();
      if (kit && kit.holding && kit.holding() === heldTk) kit.hold(null);
      heldTk.visible = false;
      eLids(0, 0); ripple.visible = redWash.visible = false;
      floorTk.visible = puddle.visible = glassW.visible = bagG.visible = cardG.visible = penG.visible = false;
      eRoom.visible = false; reflG.visible = false; eLamps(0); roomClock('23:47');
      if (tLive.reflShut) tLive.reflShut.visible = true;
      if (roomLive.drawer) roomLive.drawer.position.z = -1.49;
      if (eShade) { eShade.group.visible = false; }
      if (tLive.stool) { tLive.stool.position.set(TSTOOL.x - TX, 0, TSTOOL.z); tLive.stool.rotation.set(0, 0, 0); }
      const cup = tLive.cups[0];
      if (cup && cup.home) { cup.cup.position.copy(cup.home.p); cup.cup.rotation.copy(cup.home.r); }
      eTk(true);
      const P = tLive.owner, O = endLive.owner0;
      if (P && P.group && O) { P.group.position.copy(O.p); P.group.rotation.set(0, O.r.y, 0); P.group.rotation.order = 'XYZ'; }
      ePresHome();
      if (tLive.clockHands) eClock(true, 25);
      if (camera.fov !== BASE_FOV) { camera.fov = BASE_FOV; camera.updateProjectionMatrix(); }
      Object.assign(endLive, { on: '', where: 'shop', tension: 0, presOwn: false, presVis: false, day: null, bundleAt: null, holdBone: null, dusk: 0, room: 0, spilt: false });
      if (kit && kit.chill) kit.chill(0, { secs: 0 });
    }

    /* ---------------------------------------------------------------- A · OPEN (worst)
       He takes it between his palms and opens himself to it, all the way; his eyes close. In the dark, the three that
       answered him rush in — and then something that is not one of them, out of the piece, cold and wrong: whispers,
       the black rippling red, his body jerking. Black. The ceiling fan from the floor, the owner bent over him; twenty
       minutes gone on the clock; the stool over, the tea spilled, the piece on the tiles; a glass of water. Then the
       five-foot way at dusk, his hand still shaking — and in a dark shop window, for a moment, someone a step behind
       where he stands. */
    const EA = { take0: 0.2, take1: 1.5, shut0: 5.7, shut1: 6.9, rush0: 8.2, wrong0: 10.4, convulse: 13.2, cut: 17.1, open0: 19.9, open1: 22.9,
                 sit0: 24.4, sit1: 26.7, clock0: 30.5, clock1: 31.7, floor0: 34.7, floor1: 36.0, glass0: 37.4, bend0: 39.7, glassAt: 40.6, bend1: 41.4,
                 out: 42.6, dusk: 43.5, walk0: 43.8, stop: 50.2, look1: 50.9, shade0: 51.0, shade1: 51.95, turn0: 52.0, turn1: 52.8, back0: 53.4,
                 back1: 54.3, walk2: 54.4, end: 64.6 };
    const A_FLOOR = { x: TX + 0.5, y: 0.17, z: -4.2 };              // his eyes on the tiles, where he fell back off the stool
    const A_SIT = { x: TX + 0.5, y: 0.86, z: -4.3 };                 // sat up on the floor
    const A_OWN = { x: TX + 1.2, z: -4.95 };                         // the owner, stepped back from him
    const RUSH = { lersi: { at: 0, x0: -2.4, y0: 0.7, x1: -0.25, y1: 0.12, s: 0.5 }, wess: { at: 0.4, x0: 2.8, y0: -1.6, x1: 0.35, y1: -0.9, s: 0.2 },
                   naga: { at: 0.8, x0: 0.2, y0: -2.2, x1: 0.0, y1: -0.5, s: 0.42 } };
    function endA(t, api) {
      const S0 = endLive.t0;
      if (t < EA.cut) {
        endLive.where = 'shop';
        eDay(T_STILL);
        eClock(false, 25);
        eTk(t < 0.95);
        // THE TAKING, and the opening: the clasp up into the frame with it, his eyes on it, the three behind him brighter
        const up = eS(EA.take0, EA.take1, t), shut = eS(EA.shut0, EA.shut1, t);
        const breathe = 0.006 * Math.sin(t * 1.7);
        eCam(S0.x, S0.y + breathe, S0.z, S0.ry, S0.p + (-0.34 - S0.p) * up - 0.06 * shut, 0);
        if (t < EA.shut1) eClasp(api, up, true); else eHandsAway(api);
        eLids(shut, 0.9 * eS(EA.shut0 + 0.1, EA.shut1, t));
        // in his mind's eye: the three rush at him out of the dark — each from its own side, faster as it comes
        endLive.halos = t < EA.shut1;
        for (const k of ORDER) {
          const P = PRES[k], R = RUSH[k];
          if (t < EA.shut1) { ePresHome(); ePres(k, 0.62 + 0.23 * eS(2.0, 5.6, t)); continue; }
          const u = (t - EA.rush0 - R.at) / 1.3;
          if (u <= 0 || u >= 1) { ePres(k, 0); continue; }
          const d = 9.5 - 9.0 * u * u, x = R.x0 + (R.x1 - R.x0) * u * u, y = R.y0 + (R.y1 - R.y0) * u * u;
          eFront(d, x, y, _eV); P.g.position.set(_eV.x - TX, _eV.y, _eV.z);
          P.g.rotation.set(0, yaw.rotation.y + (k === 'naga' ? Math.PI : 0), 0); P.g.scale.setScalar(R.s);
          if (k === 'lersi' && P.inner) P.g.position.y -= P.inner.position.y * R.s;
          ePres(k, 0.95 * eS(0, 0.18, u) * (1 - eS(0.82, 1, u)));
        }
        // IT: the black rippling red, coming up out of the piece at him (no figure — see the lids' note), his body
        // jerking under it
        const rk = eS(EA.wrong0 - 0.2, 16.8, t);
        ripple.visible = redWash.visible = rk > 0.002;
        if (ripple.visible) {
          ripple.material.opacity = (0.25 + 0.6 * rk) * (0.75 + 0.25 * Math.sin(t * 7.3));
          const sc = 1 + 0.35 * ((t * 0.9) % 1); ripple.scale.setScalar(sc); ripple.rotation.z = t * 0.4;
          redWash.material.opacity = 0.6 * rk;
        }
        const cv = eS(EA.convulse, 16.95, t);
        if (cv > 0) {
          const jerk = Math.pow(Math.max(0, Math.sin(t * 6.1) * Math.sin(t * 3.7 + 1)), 2);
          yaw.rotation.y += cv * (0.05 * Math.sin(t * 37) + 0.08 * jerk);
          pitch.rotation.x += cv * (0.04 * Math.sin(t * 29 + 1) - 0.07 * jerk);
          camera.rotation.z = cv * (0.09 * Math.sin(t * 23) + 0.12 * jerk);
        }
        return;
      }
      // ---- after: everything that was in the dark gone; the shop as twenty minutes have left it
      ripple.visible = redWash.visible = false;
      for (const k of ORDER) ePres(k, 0);
      eTk(false);
      floorTk.visible = t < EA.out + 0.85; floorTk.position.set(0.74, 0, -4.52); floorTk.rotation.set(0, 0.6, 0);
      puddle.visible = floorTk.visible;
      if (tLive.stool) { tLive.stool.position.set(TSTOOL.x - TX - 0.05, 0.17, -4.68); tLive.stool.rotation.set(0, 0.4, Math.PI / 2); }
      const cup = tLive.cups[0];
      // (the stool, the cup and the piece lie where the lens finds them from the floor: the phone's photographs had the
      // cup out of the frame and the piece at its edge)
      if (cup) { endLive.spilt = true; cup.cup.position.set(0.55, 0.033, -4.8); cup.cup.rotation.set(0, 0.3, Math.PI / 2); cup.tea.visible = false; }
      puddle.position.set(0.6, 0.004, -4.71);
      glassW.visible = t >= EA.glassAt && t < EA.out + 0.85; glassW.position.set(0.95, 0, -3.95);
      // (the street comes in at full black: the fade runs out..out+0.8 and back from dusk — CP11 cut at 62 %)
      if (t < EA.out + 0.85) {
        endLive.where = 'shop'; endLive.tension = 0;
        eDay(T_DAY); eClock(true, 45); eLamps(0); reflG.visible = false;
        // the lids: open, shut, open — coming round
        const lo = t < 20.7 ? 1 - 0.45 * eS(EA.open0, 20.6, t) : t < 21.2 ? 0.55 + 0.4 * eS(20.7, 21.15, t) : t < 22.0 ? 0.95 - 0.75 * eS(21.2, 21.9, t) : 0.2 - 0.2 * eS(22.0, EA.open1, t);
        eLids(lo, lo * 0.85);
        eHandsAway(api);
        // the owner: bent over him, then stepped back and standing, then bending to set the water down by him
        if (t < EA.sit0) eOwner(TX + 0.85, -4.65, -0.66, 0.42);
        else if (t < EA.glass0 + 1.4) { const k = eS(EA.sit0, EA.sit1, t); eOwner(TX + 0.85 + (A_OWN.x - TX - 0.85) * k, -4.65 + (A_OWN.z + 4.65) * k, eMix(-0.66, eYaw(A_OWN.x, A_OWN.z, A_SIT.x, A_SIT.z) + Math.PI, k), 0.42 * (1 - k)); }
        else { const k = eS(EA.glass0 + 1.4, EA.bend0, t), bend = eS(EA.bend0, EA.glassAt, t) * (1 - eS(EA.glassAt + 0.1, EA.bend1, t));
               const ox = A_OWN.x + (TX + 1.3 - A_OWN.x) * k, oz = A_OWN.z + (-4.15 - A_OWN.z) * k;
               eOwner(ox, oz, eYaw(ox, oz, TX + 0.95, -3.95) + Math.PI, 0.55 * bend); }
        // the camera: on his back (looking up past the owner's face to the ceiling), sitting up, the clock, the floor,
        // the owner, the glass
        if (t < EA.sit0) {
          const shakeK = eS(20.8, 21.1, t) * (1 - eS(23.4, 23.8, t)), jolt = shakeK * Math.sin(t * 9.5);
          const fa = eFloorAim();
          eCam(A_FLOOR.x + 0.006 * jolt, A_FLOOR.y, A_FLOOR.z, fa.y + 0.04 * Math.sin(t * 0.4), fa.p + 0.03 * Math.sin(t * 0.6) + 0.025 * jolt, 0.04 * jolt);
        } else if (t < EA.clock0) {
          const k = eS(EA.sit0, EA.sit1, t), fa = eFloorAim();
          const ox = A_OWN.x, oz = A_OWN.z, yo = eYaw(A_SIT.x, A_SIT.z, ox, oz), po = ePitch(A_SIT.x, A_SIT.y, A_SIT.z, ox, 1.52, oz);
          eCam(A_FLOOR.x + (A_SIT.x - A_FLOOR.x) * k, A_FLOOR.y + (A_SIT.y - A_FLOOR.y) * k + 0.004 * Math.sin(t * 1.3), A_FLOOR.z + (A_SIT.z - A_FLOOR.z) * k,
               eMix(fa.y, yo, k), fa.p + (po - fa.p) * k, 0);
        } else if (t < EA.floor0) {
          const k = eS(EA.clock0, EA.clock1, t), yo = eYaw(A_SIT.x, A_SIT.z, A_OWN.x, A_OWN.z), po = ePitch(A_SIT.x, A_SIT.y, A_SIT.z, A_OWN.x, 1.52, A_OWN.z);
          const yc = eYaw(A_SIT.x, A_SIT.z, TX + TCLOCK.x, TCLOCK.z), pc = ePitch(A_SIT.x, A_SIT.y, A_SIT.z, TX + TCLOCK.x, TCLOCK.y + 0.2, TCLOCK.z);
          eCam(A_SIT.x, A_SIT.y, A_SIT.z, eMix(yo, yc, k), po + (pc - po) * k, 0);
        } else if (t < EA.glass0) {
          const k = eS(EA.floor0, EA.floor1, t), yc = eYaw(A_SIT.x, A_SIT.z, TX + TCLOCK.x, TCLOCK.z), pc = ePitch(A_SIT.x, A_SIT.y, A_SIT.z, TX + TCLOCK.x, TCLOCK.y + 0.2, TCLOCK.z);
          const yf = eYaw(A_SIT.x, A_SIT.z, TX + 0.62, -4.62), pf = ePitch(A_SIT.x, A_SIT.y, A_SIT.z, TX + 0.62, 0.02, -4.62);
          eCam(A_SIT.x, A_SIT.y, A_SIT.z, eMix(yc, yf + 0.04 * Math.sin(t * 0.5), k), pc + (pf - pc) * k, 0);
        } else {
          // up to the owner as he speaks; down with him to the glass he sets by him
          const k = eS(EA.glass0, EA.glass0 + 1.0, t), g = eS(EA.bend0 + 0.2, EA.glassAt + 0.2, t);
          const yf = eYaw(A_SIT.x, A_SIT.z, TX + 0.62, -4.62), pf = ePitch(A_SIT.x, A_SIT.y, A_SIT.z, TX + 0.62, 0.02, -4.62);
          const P = tLive.owner && tLive.owner.group ? tLive.owner.group.position : null, ox = P ? P.x + TX : A_OWN.x, oz = P ? P.z : A_OWN.z;
          const yo = eYaw(A_SIT.x, A_SIT.z, ox, oz), po = ePitch(A_SIT.x, A_SIT.y, A_SIT.z, ox, 1.45, oz);
          const yg = eYaw(A_SIT.x, A_SIT.z, TX + 0.95, -3.95), pg = ePitch(A_SIT.x, A_SIT.y, A_SIT.z, TX + 0.95, 0.06, -3.95);
          eCam(A_SIT.x, A_SIT.y, A_SIT.z, eMix(eMix(yf, yo, k), yg, g), (pf + (po - pf) * k) * (1 - g) + pg * g, 0);
        }
        // in on the clock, and back out over the pan to the floor (CP11: it snapped from 56° to 72° on the pan's first frame)
        eLens(BASE_FOV - 16 * eS(EA.clock1 - 0.4, EA.clock1 + 1.6, t) * (1 - eS(EA.floor0, EA.floor1, t)));
        return;
      }
      // ---- the five-foot way at dusk, walking home
      eLens(BASE_FOV);
      endLive.where = 'dusk'; endLive.tension = 0;
      eDay(T_DUSK); eLamps(0.85, false); reflG.visible = true;
      eLids(0, 0);
      eOwner(TX + 0.55, -6.85, 0, 0);
      const flick = t > 52.5 && t < 55.5 ? (hash(Math.floor(t * 14), 33) < 0.42 ? 0.15 : 1) : 1;
      for (const u of lampUnits) if (Math.abs(u.x - REFL.x) < 3.1 && u.mesh.position.y < 5) { u.mesh.material.color.setHex(u.off).lerp(_ecol.setHex(u.on), 0.85 * flick); for (const p of u.pools) p.material.opacity = p.userData.op * 0.85 * flick; }
      const X0 = TX - 4.6, XS = TX + REFL.x + 0.15, Z = 1.12;
      let x, ry, py = -0.04, bobA = 1, walkT;
      // (the slowing curve reaches 0.925 at k = 1 — divided by it, so he stops where he stands next; CP11: 0.42 m in a frame)
      if (t < EA.stop) { const k = cl01((t - EA.walk0) / (EA.stop - EA.walk0)); x = X0 + (XS - X0) * (k < 0.85 ? k : 0.85 + (k - 0.85) * (1 - (k - 0.85) / 0.3)) / 0.925; ry = Math.PI / 2 + 0.03 * Math.sin(t * 0.8); walkT = t; bobA = 1 - eS(EA.stop - 0.6, EA.stop, t); }
      else if (t < EA.walk2) {
        x = XS; walkT = EA.stop; bobA = 0;
        ry = t < EA.turn0 ? eMix(Math.PI / 2, 0.06, eS(EA.stop, EA.look1, t)) : t < EA.back0 ? eMix(0.06, Math.PI - 0.15, eS(EA.turn0, EA.turn1, t)) : eMix(Math.PI - 0.15, Math.PI / 2, eS(EA.back0, EA.back1, t));
        py = -0.04 - 0.04 * eS(EA.turn0, EA.turn1, t) * (1 - eS(EA.back0, EA.back1, t));
      } else { const k = (t - EA.walk2); x = XS - 1.2 * k + 0.25 * Math.min(1, k); ry = Math.PI / 2 + (t > 58.0 && t < 59.4 ? 0.7 * Math.sin(Math.PI * (t - 58.0) / 1.4) : 0.02 * Math.sin(t)); walkT = t; bobA = eS(EA.walk2, EA.walk2 + 0.7, t); }
      const ph = (walkT - EA.walk0) * Math.PI * 2.1;
      eCam(x, 1.6 + bobA * 0.026 * Math.abs(Math.sin(ph)), ePotZ(x, Z), ry, py, bobA * 0.012 * Math.sin(ph * 0.5));
      // the shape in the glass, for a moment, then nothing behind him at all
      if (eShade && eShade.group) eShade.group.visible = t >= EA.shade0 && t < EA.shade1;
      // his hand, at his side and shaking
      api.handsRoot.visible = true; api.armR.visible = true;
      api.handsPose(0, 0, { from: 'rest', relax: 0.9 });
      const tr = 1 - 0.5 * eS(57, 62, t);
      api.armR.position.y -= 0.07; api.armR.position.x += tr * (0.004 * Math.sin(t * 41) + 0.003 * Math.sin(t * 67)); api.armR.rotation.z += tr * 0.03 * Math.sin(t * 53);
    }

    /* ---------------------------------------------------------- B · TAKE IT HOME (bad)
       "How much, Uncle? I'll try it at home." The owner hesitates, then wraps it and puts it in a paper bag: treat it
       with respect, and bring it back if anything happens. His room at night: he unwraps it on his desk and opens himself
       to it. Nothing — the clock ticks. Then the lamp flickers, the cold comes in at the edges of his sight, and a woman
       is humming the old song, very faint: the promise he made her, broken. He wraps it, shuts it in the drawer. Three in
       the morning; every sound in the room is it, or him. In the morning he takes it back, and the owner takes it without
       a word about the money. */
    const EB = { ask: 0.5, wrap0: 4.3, wrap1: 5.8, bag: 6.6, bagIn: 7.6, take0: 9.5, take1: 10.6, out: 10.8, room: 11.6, unwrap0: 12.4, unwrap1: 13.8,
                 clasp0: 15.0, clasp1: 16.4, flick0: 20.5, flick1: 23.0, cold0: 21.0, look0: 25.2, look1: 27.4, back0: 28.6, drop0: 30.2, drop1: 31.0,
                 drawer0: 31.0, drawer1: 31.5, dark: 32.6, bed: 33.4, clockLook0: 35.4, clockLook1: 36.6, knock: 38.0, deskLook0: 38.3, deskLook1: 39.4,
                 night1: 41.5, morning: 42.3, walk0: 43.0, walk1: 47.5, put: 48.6, turn0: 52.3, turn1: 53.2, walkOut: 53.2, end: 60.6 };
    const B_DESK = { x: TX - 0.3, y: 1.18, z: RMZ - 0.74 };          // his eye at his desk
    const B_BED = { x: TX - 1.12, y: 0.66, z: RMZ - 0.33 };          // his eye on the pillow
    const B_DOOR = { x: TX + 0.4, z: 1.5 }, B_CNT = { x: TX + 0.55, z: -4.75 };
    function endB(t, api) {
      const S0 = endLive.t0;
      eLens(BASE_FOV);
      if (t < EB.room) {
        endLive.where = 'shop'; eDay(T_STILL); eClock(false, 25);
        // on the owner for the asking and his answer — in a little while he answers, his lean over the counter as he
        // wraps it — down to the bag, the bag taken
        // (CP11: the lens came down onto the pile itself and a phone's frame was all bag; it settles on a two-shot of
        // the counter's far half now — his face at the top, the bundle and the bag on the wood under it)
        const yo = S0.ry, po = T_OWN, pb = eyePitch(PILE_POS.x, TCNT.top + 0.22, TCNT.z - 0.15);
        const k1 = eS(0, 0.9, t), k2 = eS(EB.bag - 0.4, EB.bag + 0.6, t);
        eLens(BASE_FOV - 7 * eS(3.2, 5.8, t) * (1 - k2));
        eCam(S0.x, S0.y + 0.005 * Math.sin(t * 1.5), S0.z, yo, (S0.p + (po - S0.p) * k1) * (1 - k2) + pb * k2, 0);
        eOwner(TX + 0.55, -6.85, 0, 0.15 * eS(EB.wrap0 - 0.3, EB.wrap0 + 0.3, t) * (1 - eS(EB.wrap1, EB.wrap1 + 0.7, t)));
        // the bundle closed; a paper bag stood open on HIS side of the counter; the bundle drawn across the wood to it,
        // stood on its edge and let down in; the bag folded over and pushed across to him (CP11: the bag stood ON the
        // bundle at the lens)
        const shut = eS(EB.wrap0, EB.wrap1, t);
        const BGX = PILE_POS.x - TX + 0.04, BGZ = TCNT.z - 0.13, PX = PILE_POS.x - TX;
        const slide = eS(EB.bag + 0.1, EB.bag + 0.7, t), up = eS(EB.bag + 0.65, EB.bag + 0.85, t), dn = eS(EB.bag + 0.85, EB.bagIn, t);
        eBundle(t < EB.bagIn ? { x: PX + (BGX - PX) * slide, y: TCNT.top + 0.28 * up - 0.185 * dn, z: PILE_POS.z + (BGZ + 0.125 - PILE_POS.z) * slide - 0.125 * up,
                                 rx: -Math.PI / 2 * up, open: 1 - shut, vis: true } : { vis: false });
        /* (v22.3, L5-4: it popped onto the counter at 6.6 and vanished from it at 9.5 into a hand below the frame — an
           empty counter. Now the owner brings it up from under the counter on his side, over its back edge, and it is
           pushed across to him and stays there until the black; the morning carries it in.) */
        tX.tea = tX.teaTo = 1;
        // (up behind the counter's back edge first, clear of the wood, then over it and down: z −6.40 is past the edge at −6.31)
        const bagShown = t >= EB.bag - 0.45, up1 = eS(EB.bag - 0.45, EB.bag - 0.2, t), over = eS(EB.bag - 0.2, EB.bag, t);
        if (bagG.parent !== worldT) eDrop();
        bagG.visible = bagShown;
        bagG.position.set(BGX, TCNT.top + BAG_H - 0.42 * (1 - up1) + 0.05 * up1 * (1 - over),
                          -6.40 + (BGZ + 6.40) * over + 0.26 * eS(EB.bagIn + 0.6, EB.take0 - 0.2, t));
        bagG.rotation.set(0, 0.15, 0); bagG.scale.setScalar(1);
        bagG.children[1].rotation.x = 0.22 + 1.2 * (1 - eS(EB.bagIn, EB.bagIn + 0.35, t));
        eHandsAway(api);
        for (const k of ORDER) { ePresHome(); ePres(k, 0.62); }
        return;
      }
      // ---- his room
      if (t < EB.morning) {
        eDrop();
        for (const k of ORDER) ePres(k, 0);
        eRoom.visible = true; endLive.where = 'room'; eDay(T_ROOM);
        const lampOn = t < EB.dark + 0.5;
        // the lamp: on, flickering with the sound, steady again; off for the night
        let lk = lampOn ? 1 : 0;
        if (t > EB.flick0 && t < EB.flick1) lk = hash(Math.floor(t * 17), 77) < 0.38 ? 0.12 : 0.85 + 0.15 * Math.sin(t * 60);
        for (const g of roomLive.glow) g.material.opacity = g.userData.op * lk;
        if (roomLive.bulb) roomLive.bulb.material.color.setHex(0x2a2418).lerp(_ecol.setHex(0xfff0c8), lk);
        if (roomLive.screen) roomLive.screen.visible = lampOn;
        roomLive.lampK = lk; if (roomLive.real) roomLive.real(lk);
        roomClock(t < EB.bed ? '23:47' : t < 40.2 ? '3:00' : '3:01');
        // the bundle on the desk, the bag beside it; opened; the takrut taken up; put back, wrapped, into the drawer
        const open = eS(EB.unwrap0, EB.unwrap1, t) * (1 - eS(EB.drop0, EB.drop1, t));
        const inDrawer = t >= EB.drawer0;
        const DR = roomLive.drawer, out = eS(EB.drop0 - 0.4, EB.drop0, t) * (1 - eS(EB.drawer0, EB.drawer1, t));
        if (DR) DR.position.z = -1.49 + 0.3 * out;
        // carried from the desk into the open drawer as it is wrapped, then shut in (CP11: it jumped 0.47 m on the drawer's frame)
        void inDrawer;
        const mv = eS(EB.drop1 - 0.25, EB.drawer0 + 0.1, t), DZ0 = RMZ - 1.36, DZ1 = RMZ - 1.49 + 0.3 * out + 0.1;
        eBundle(t >= EB.drawer1 ? { vis: false } : { x: -0.38 + 0.47 * mv, y: 0.758 + (0.6 - 0.758) * mv + 0.1 * Math.sin(Math.PI * mv), z: DZ0 + (DZ1 - DZ0) * mv, open, vis: true });
        eTk(!(t >= EB.clasp0 && t < EB.drop0));
        // (the bag goes under the black, not as it starts: CP11)
        bagG.visible = t < EB.bed; bagG.position.set(-0.68, 0.758 + BAG_H, RMZ - 1.3); bagG.rotation.set(0, 0.5, 0.0); bagG.scale.setScalar(1);
        if (bagG.visible) { bagG.children[1].rotation.x = 0.22 + 1.2 * eS(EB.room, EB.unwrap0, t); }
        // the hands: the clasp with it, from "let's see what you are" until he puts it back
        if (t >= EB.clasp0 - 0.3 && t < EB.drop0 + 0.2) eClasp(api, eS(EB.clasp0 - 0.3, EB.clasp1, t) * (1 - eS(EB.drop0 - 0.2, EB.drop0 + 0.2, t)), t < EB.drop0);
        else eHandsAway(api);
        // the cold: the edges of his sight blue and blurred, the room dimmed — never frost (CP5d)
        if (kit && kit.chill) kit.chill(t >= EB.cold0 && t < EB.drawer1 ? 0.8 : 0, { secs: t >= EB.drawer1 ? 1.4 : 2.4, cine: true });
        // the camera: at the desk, down at it; a look round to the window where the humming is; back; down to the drawer;
        // then on his back on the bed, the ceiling, the clock by him, the desk across the dark
        if (t < EB.bed) {
          const yDesk = 0.0, pDesk = -0.5, yWin = eYaw(B_DESK.x, B_DESK.z, TX + 1.6, RMZ + 0.4), pWin = -0.02;
          const wk = eS(EB.look0, EB.look1, t) * (1 - eS(EB.back0, EB.back0 + 1.2, t)), dk = eS(EB.drop0 - 0.3, EB.drop0 + 0.3, t);
          const freeze = t > 22.6 ? 0.25 : 1;
          // (down to the drawer is to the RIGHT, yaw about −0.5: CP11 turned left, and a phone lost the drawer off its edge)
          eCam(B_DESK.x, B_DESK.y + 0.006 * freeze * Math.sin(t * 1.4), B_DESK.z, eMix(yDesk, yWin, wk) - 0.5 * dk, pDesk + (pWin - pDesk) * wk - 0.22 * dk, 0);
        } else {
          // on the pillow, his head on its side: the clock by it first (three in the morning, red in the dark), then a slow
          // turn across the room to the desk where the drawer is — the knock from it, a flinch — held there until the black
          // (CP9 opened on the ceiling: on a phone, grey and nothing)
          const yC = eYaw(B_BED.x, B_BED.z, TX - 1.3, RMZ - 1.1), pC = ePitch(B_BED.x, B_BED.y, B_BED.z, TX - 1.3, 0.53, RMZ - 1.1);
          const yD = eYaw(B_BED.x, B_BED.z, TX + 0.1, RMZ - 1.45), pD = ePitch(B_BED.x, B_BED.y, B_BED.z, TX + 0.1, 0.62, RMZ - 1.45);
          const dk = eS(EB.clockLook1, EB.knock - 0.3, t), fl = t > EB.knock ? Math.exp(-(t - EB.knock) * 5) * Math.sin((t - EB.knock) * 30) : 0;
          eCam(B_BED.x, B_BED.y, B_BED.z + 0.003 * Math.sin(t * 0.7), eMix(yC, yD, dk) + 0.012 * fl, pC + (pD - pC) * dk + 0.03 * fl, 0.14);
        }
        return;
      }
      // ---- the morning, the shop's door: the bag back
      // (v22.3, L5-7: the next MORNING — ten past ten, the shop just open; it read 4:10, before yesterday's 4:25 — and
      // yesterday's tea gone from the cups)
      eRoom.visible = false; endLive.where = 'shop'; eDay(T_DAY); eClock(true, 10, 10); endLive.tension = 0;
      tX.tea = tX.teaTo = 0;
      if (kit && kit.chill) kit.chill(0, { secs: 0 });
      for (const k of ORDER) ePres(k, 0);
      eBundle({ vis: false }); eTk(true);
      tX.trayIn = false; tX.tray.k = tX.tray.to = 0;
      eOwner(TX + 0.55, -6.85, 0, 0);
      const k = eS(EB.walk0, EB.walk1, t), x = B_DOOR.x + (B_CNT.x - B_DOOR.x) * k, z = B_DOOR.z + (B_CNT.z - B_DOOR.z) * k;
      const ph = (t - EB.walk0) * Math.PI * 2.0, bob = (k > 0 && k < 1) ? 1 : 0;
      if (t < EB.turn0) {
        const po = ePitch(x, 1.62, z, TX + 0.55, 1.5, -6.85), pd = eyePitch(PILE_POS.x, TCNT.top + 0.1, PILE_POS.z) + 0.05;
        const pk = eS(EB.put - 0.5, EB.put + 0.2, t) * (1 - eS(EB.put + 1.0, EB.put + 1.8, t));
        eCam(x, 1.62 + bob * 0.022 * Math.abs(Math.sin(ph)), z, eYaw(x, z, TX + 0.55, -6.85), po + (pd - po) * pk, 0);
      } else {
        const kk = eS(EB.turn0, EB.turn1, t), w = Math.max(0, t - EB.walkOut), zz = B_CNT.z + 1.2 * w, ph2 = w * Math.PI * 2.0;
        const bw = w > 0 ? 1 - eS(1.25, 1.6, zz) : 0;              // the steps stop where the walk does (CP11)
        eCam(B_CNT.x, 1.62 + bw * 0.022 * Math.abs(Math.sin(ph2)), Math.min(1.6, zz), eMix(0, Math.PI, kk), -0.03, 0);
      }
      // the bag in his hand coming in, then on the counter by the owner (folded shut: the room left it open)
      bagG.children[1].rotation.x = 0.22;
      // (v22.3, L5-4: carried where it can be seen — up into the frame as he says he is bringing it back, down to the
      // counter as he sets it there; held at lift 0.04 it hung under a hand below the frame, never on screen)
      // (v22.3, P-2: and low enough to leave the owner's face above it — at 0.42 a phone's frame was all bag for the whole
      // of "Uncle... I'm bringing it back", the CP11 "all bag" frame again)
      if (t < EB.put) eHoldUp(api, bagG, eS(EB.walk0 + 0.4, EB.walk0 + 1.4, t) * (1 - eS(EB.put - 0.7, EB.put - 0.1, t)), { lift: 0.27, tilt: 0.1, relax: 0.6 });
      else { if (bagG.parent !== worldT) eDrop(); eHandsAway(api); bagG.visible = true; bagG.position.set(PILE_POS.x - TX - 0.12, TCNT.top + BAG_H, PILE_POS.z - 0.12); bagG.rotation.set(0, -0.3, 0); }
    }

    /* ---------------------------------------------------------- C · PUT IT DOWN (good)
       "Thank you, Uncle... but I think that's enough for today." The owner, kindly: don't force; some things are better
       left wrapped. As he wraps it the clock starts again and the fans turn; he stands, and the three fade one by one as
       he turns to the door — the hermit's eyes going into the dark, the serpent into the floor, the giant into the
       afternoon. Out onto the five-foot way; the street floods back. He put it down. He still did not understand. */
    const EC = { lift0: 0.1, lift1: 0.7, set0: 1.15, set1: 1.6, wai0: 1.75, wai1: 3.6, wrap0: 5.3, wrap1: 6.9, clock: 7.2, stand0: 8.6, stand1: 9.5, turn0: 12.6, turn1: 14.0,
                 fadeL: 13.2, fadeN: 14.2, fadeG: 15.2, walk0: 14.6, door: 19.2, back0: 18.0, back1: 20.2, step: 20.4, ffw: 22.0, window0: 28.4,
                 window1: 31.6, end: 40.2 };
    const C_STAND = { x: TX + 0.55, y: 1.62, z: -4.62 };
    function endC(t, api) {
      const S0 = endLive.t0;
      endLive.where = 'shop';
      const running = t >= EC.clock;
      eClock(running, 25);
      eDay(running ? T_DAY : T_STILL);
      endLive.tension = running ? 0 : 0.4;
      // the owner wraps it and puts it away under the counter
      const shut = eS(EC.wrap0, EC.wrap1, t), away = eS(EC.back0 + 0.3, EC.back0 + 1.0, t);
      eBundle(away < 1 ? { x: PILE_POS.x - TX, y: TCNT.top - 0.25 * away, z: PILE_POS.z - 0.25 * away, open: 1 - shut, vis: true } : { vis: false });
      // the three, still and bright; then each goes: the hermit's face down into the dark, the serpent into the floor,
      // the giant into the light of the afternoon
      ePresHome();
      for (const k of ORDER) {
        const at = k === 'lersi' ? EC.fadeL : k === 'naga' ? EC.fadeN : EC.fadeG, u = eS(at, at + 1.6, t);
        const P = PRES[k];
        if (k === 'lersi') { P.g.position.y = LFACE.y - 0.35 * u; P.g.scale.setScalar(1 - 0.15 * u); }
        if (k === 'naga') { P.g.position.y = -1.2 * u * u; }
        if (k === 'wess') { P.g.scale.setScalar(1 + 0.05 * u); }
        ePres(k, (running ? 0.62 - 0.2 * eS(EC.clock, EC.clock + 2, t) : 0.62) * (1 - u));
      }
      // the camera: the wai at the counter; in a little as he answers; up; stood; turned to the door; out; a look back in;
      // the street
      eLens(BASE_FOV - 8 * eS(3.2, 7.4, t) * (1 - eS(EC.stand0 - 0.4, EC.stand0 + 0.5, t)));
      if (t < EC.stand0) {
        const k = eS(0, 0.9, t);
        eCam(S0.x, S0.y + 0.005 * Math.sin(t * 1.5), S0.z, S0.ry, S0.p + (T_OWN - S0.p) * k - 0.12 * eS(EC.wai0 + 0.5, EC.wai0 + 1.1, t) * (1 - eS(EC.wai1 - 0.9, EC.wai1 - 0.3, t)), 0);
      } else if (t < EC.turn0) {
        const k = eS(EC.stand0, EC.stand1, t);
        eCam(S0.x + (C_STAND.x - S0.x) * k, S0.y + (C_STAND.y - S0.y) * k, S0.z + (C_STAND.z - S0.z) * k, S0.ry, T_OWN + (ePitch(C_STAND.x, C_STAND.y, C_STAND.z, TOWN.x, 1.5, TOWN.z) - T_OWN) * k, 0);
      } else if (t < EC.walk0) {
        const k = eS(EC.turn0, EC.turn1, t), po = ePitch(C_STAND.x, C_STAND.y, C_STAND.z, TOWN.x, 1.5, TOWN.z);
        eCam(C_STAND.x, C_STAND.y, C_STAND.z, eMix(0, Math.PI + 0.06, k), po + (0.03 - po) * k, 0);   // (onto the walk's own heading and pitch: CP11)
      } else if (t < EC.door) {
        const k = cl01((t - EC.walk0) / (EC.door - EC.walk0)), z = C_STAND.z + (0.9 - C_STAND.z) * k, x = C_STAND.x + (TX + 0.25 - C_STAND.x) * k, ph = (t - EC.walk0) * Math.PI * 2.1;
        const bk = eS(EC.back0, EC.back0 + 0.8, t) * (1 - eS(EC.back1 - 0.6, EC.back1, t));
        eCam(x, 1.62 + 0.024 * Math.abs(Math.sin(ph)) * (1 - bk), z, eMix(Math.PI + 0.06, 0.08, bk), 0.03 - 0.05 * bk, 0);
      } else {
        // out onto the five-foot way, along it to the west; a slow look at another shop's window full of pieces
        const w = Math.max(0, t - EC.step), x = TX + 0.25 - 1.05 * Math.max(0, t - EC.ffw), z = Math.min(1.15, 0.9 + 0.25 * eS(EC.step, EC.ffw, t)), ph = w * Math.PI * 2.1;
        const yaw0 = eMix(0.08, Math.PI / 2, eS(EC.step, EC.ffw + 0.4, t)), wk = eS(EC.window0, EC.window0 + 1.2, t) * (1 - eS(EC.window1 - 0.8, EC.window1, t));
        // (the look is ACROSS the road, at the far row's open fronts: the neighbours along this side are shuttered, and the
        // phone's photographs of a look at them were a roller shutter filling the frame)
        eCam(x, 1.62 + 0.024 * Math.abs(Math.sin(ph)) * (1 - 0.6 * wk), ePotZ(x, z), eMix(yaw0, Math.PI - 0.45, wk), -0.02 + 0.03 * wk, 0);
      }
      // his hands: the piece taken up in the clasp, looked at, and set back down on its cloth — then the wai, empty, and
      // down (CP11: the option says he puts it down, and the first build never had him pick it up)
      eTk(!(t >= EC.lift0 + 0.35 && t < EC.set1));
      if (t < EC.set1) eClasp(api, eS(EC.lift0, EC.lift1, t) * (1 - eS(EC.set0, EC.set1, t)), true);
      else if (t < EC.wai1) { const up = eS(EC.wai0, EC.wai0 + 0.5, t) * (1 - eS(EC.wai1 - 0.5, EC.wai1, t)); eClasp(api, up, false); if (up <= 0.001) eHandsAway(api); }
      else eHandsAway(api);
      eOwner(TX + 0.55, -6.85, 0, 0.15 * eS(EC.wrap0 - 0.3, EC.wrap0 + 0.3, t) * (1 - eS(EC.wrap1, EC.wrap1 + 0.7, t)));
    }

    /* ---------------------------------------------------------- D · ASK FOR A TEACHER (best)
       He pushes the tray gently back: he doesn't want to test them any more; he doesn't know what he is letting in. The
       owner is still a moment, then — almost relieved — agrees: he only collects them; he doesn't really know what is
       inside either. "Do you know anyone who can teach me properly?" The owner writes on the back of his card: go and
       see this temple, there is a monk there who teaches meditation, not like me, play-play. The card changes hands; the
       three fade; the clock ticks again. Outside, evening, the street lamps coming on, the card in his hand. */
    const ED = { push0: 0.3, push1: 1.8, wrap0: 11.0, wrap1: 12.6, write0: 25.3, pen0: 25.6, pen1: 26.9, insert0: 27.0, slide0: 27.9, slide1: 28.7,
                 take0: 29.0, take1: 29.6, bow0: 30.6, bow1: 31.6, away0: 33.6, away1: 34.4, turn0: 33.0, turn1: 34.6, fadeL: 33.6, fadeN: 34.3, fadeG: 35.0,
                 clock: 34.0, out: 35.8, street: 36.8, lamps0: 41.5, lamps1: 44.5, pocket0: 46.6, pocket1: 47.4, walk0: 47.6, end: 56.2 };
    const D_KERB = { x: TX + 0.7, y: 1.62, z: 2.05 };
    /* (v22.3) the card was written to the bundle's right, clear of the tray where it stood — but by the endings the tray is
       SET ASIDE, to x 0.73–1.17, and the card slid in under it (v23.1, Chad: "it slides under the tray of amulets"). It is
       written to the bundle's LEFT now, where the counter is clear from the tea set (to x −0.4) to the bundle (from 0.43),
       and slides across to him there. (Photographed: at −0.3 the end of the slide ran its corner 11 mm into the near tea
       cup at x 0.19; at −0.25 it stops 32 mm clear of that cup's rim, 40 mm short of the far cup, and 12 cm short of the
       bundle, wrapped again by then) */
    const D_CARD_DX = -0.25, D_CARD_Z = -6.08;
    function endD(t, api) {
      const S0 = endLive.t0;
      if (t < ED.street) {
        endLive.where = 'shop';
        const running = t >= ED.clock;
        eClock(running, 25); eDay(running ? T_DAY : T_STILL); endLive.tension = running ? 0 : 0.38;
        // the bundle pushed gently back, wrapped, and put away
        const push = eS(ED.push0, ED.push1, t), shut = eS(ED.wrap0, ED.wrap1, t), away = eS(ED.away0, ED.away1, t);
        eBundle(away < 1 ? { x: PILE_POS.x - TX, y: TCNT.top - 0.25 * away, z: PILE_POS.z - 0.16 * push - 0.15 * away, open: 1 - shut, vis: true } : { vis: false });
        ePresHome();
        for (const k of ORDER) {
          const at = k === 'lersi' ? ED.fadeL : k === 'naga' ? ED.fadeN : ED.fadeG, u = eS(at, at + 1.6, t), P = PRES[k];
          if (k === 'lersi') { P.g.position.y = LFACE.y - 0.3 * u; }
          if (k === 'naga') { P.g.position.y = -1.2 * u * u; }
          ePres(k, 0.62 * (1 - u));
        }
        /* THE CARD (v22.3, L5-2): written by the owner, bent over the counter to the RIGHT of the wrapped bundle — it was
           written behind it and slid through it, and the insert hung over the bundle, so the cloth filled a phone's frame
           and hid two of its three lines; the insert comes once it is written (no pen writing by itself with no hand in
           it): the card on the glass, his pen set down beside it, the card pushed across to him, taken up in his fingers */
        const cardX = PILE_POS.x - TX + D_CARD_DX;
        const writing = t >= ED.write0 - 0.3 && t < ED.take0;
        if (writing) {
          if (cardG.parent !== worldT) eDrop();
          cardG.visible = true;
          const sl = eS(ED.slide0, ED.slide1, t);
          cardG.position.set(cardX, TCNT.top + 0.0035, D_CARD_Z + 0.3 * sl); cardG.rotation.set(-Math.PI / 2, 0, 0.08 - 0.1 * sl);
          cardWrite(cl01((t - ED.pen0) / (ED.pen1 - ED.pen0)) * CARD_N);
          penG.visible = t >= ED.insert0;                   // set down beside it, past the card's far edge, once it is written
          if (penG.visible) { penG.position.set(cardX - 0.07, TCNT.top + 0.0045, D_CARD_Z - 0.07); penG.rotation.set(0, -0.15, Math.PI / 2); }   // (v23.1: on the card's far side from the bundle)
        } else if (t >= ED.take0) {                     // held until the black (CP11: dropped at a third of the fade)
          cardWrite(CARD_N); penG.visible = false;
          eHoldUp(api, cardG, eS(ED.take0, ED.take1, t), { lift: 0.36, tilt: -0.05 });
        } else { if (cardG.parent !== worldT) eDrop(); cardG.visible = false; penG.visible = false; }
        if (t < ED.take0) {
          // his hand pushing the bundle back, at the start
          const ph = eS(ED.push0 - 0.2, ED.push0 + 0.3, t) * (1 - eS(ED.push1, ED.push1 + 0.5, t));
          if (ph > 0.001) { api.handsRoot.visible = true; api.armR.visible = true; api.handsPose(0, 0, { from: 'rest', relax: 0.2 });
            api.armR.position.y -= 0.22 * (1 - ph) + 0.02; api.armR.position.z -= 0.08 * eS(ED.push0, ED.push1, t) * ph; }
          else eHandsAway(api);
        }
        // the camera: the bundle and his hand, the owner, the insert on the counter, the card in his fingers, the bow,
        // the three going
        const pBundle = eyePitch(PILE_POS.x, TCNT.top + 0.05, PILE_POS.z);
        let yy = S0.ry, pp, xx = S0.x, yh = S0.y, zz = S0.z, roll = 0;
        if (t < ED.insert0) {
          // on the owner: in a little as he asks (the lens, and his own lean toward the counter); down to the cloth as the
          // owner leans over to wrap it; closer again on the question; held for the answer (CP9 held one frame for 22 s)
          const k = eS(ED.push1 - 0.2, ED.push1 + 0.8, t), wrapK = eS(ED.wrap0 - 0.3, ED.wrap0 + 0.4, t) * (1 - eS(ED.wrap1, ED.wrap1 + 0.8, t));
          pp = (S0.p + (pBundle + 0.06 - S0.p) * eS(0, 0.4, t)) * (1 - k) + T_OWN * k;
          pp += (pBundle + 0.1 - pp) * wrapK * 0.7;
          // (and down to his hands as he writes: v22.3)
          pp += (eyePitch(TX + cardX, TCNT.top + 0.12, D_CARD_Z) - pp) * eS(ED.write0 - 0.3, ED.write0 + 0.4, t) * 0.55;
          const lean = 0.05 * eS(2.6, 8.6, t) + 0.05 * eS(17.0, 21.0, t);
          xx = S0.x - Math.sin(S0.ry) * lean; zz = S0.z - Math.cos(S0.ry) * lean;
          eLens(BASE_FOV - 7 * eS(2.6, 8.6, t) - 7 * eS(17.0, 21.0, t) + 6 * wrapK);
        } else if (t < ED.take0) {
          // the insert: low over the counter, the card written, the pen beside it, the card coming across to him
          const cx = TX + cardX, cz = D_CARD_Z + 0.3 * eS(ED.slide0, ED.slide1, t);
          xx = cx + 0.02; yh = TCNT.top + 0.3; zz = cz + 0.24; yy = eYaw(xx, zz, cx, cz); pp = ePitch(xx, yh, zz, cx, TCNT.top, cz);
          eLens(46);
        } else {
          const bow = eS(ED.bow0, ED.bow0 + 0.4, t) * (1 - eS(ED.bow1 - 0.4, ED.bow1, t)), tk = eS(ED.turn0, ED.turn1, t);
          pp = T_OWN - 0.04 - 0.22 * bow + (0.12 - T_OWN) * tk; yy = eMix(S0.ry, Math.PI + 0.1, tk);
          eLens(BASE_FOV);
        }
        eCam(xx, yh + 0.004 * Math.sin(t * 1.5), zz, yy, pp, roll);
        eOwner(TX + 0.55, -6.85, 0, 0.16 * eS(ED.wrap0 - 0.3, ED.wrap0 + 0.3, t) * (1 - eS(ED.wrap1, ED.wrap1 + 0.7, t))
                                    + 0.2 * eS(ED.write0 - 0.4, ED.write0 + 0.2, t) * (1 - eS(ED.insert0 - 0.2, ED.insert0 + 0.6, t)));   // (bent to write)
        eLamps(0);
        return;
      }
      // ---- outside, evening: the lamps coming on down the street, the card in his hand
      eLens(BASE_FOV);
      endLive.where = 'dusk'; endLive.tension = 0;
      eDay(T_EVE); eClock(true, 25);
      for (const k of ORDER) ePres(k, 0);
      eBundle({ vis: false }); penG.visible = false;
      eLamps(cl01((t - ED.lamps0) / (ED.lamps1 - ED.lamps0)) * 1.0 + (t >= ED.lamps1 ? 1 : 0) * 0, true);
      const up = 1 - eS(ED.pocket0, ED.pocket1, t);
      if (up > 0.001) eHoldUp(api, cardG, up * eS(ED.street, ED.street + 0.4, t), { lift: 0.3, tilt: -0.05 });
      else { if (cardG.parent !== worldT) eDrop(); eHandsAway(api); }
      const w = Math.max(0, t - ED.walk0), ph = w * Math.PI * 2.0;
      const lk = eS(ED.lamps0 - 0.5, ED.lamps0 + 1.2, t) * (1 - eS(ED.pocket0 - 0.4, ED.pocket0 + 0.4, t));
      const look = eMix(Math.PI + 0.25, Math.PI + 0.7, lk), walkYaw = eMix(look, Math.PI / 2, eS(ED.pocket0, ED.walk0 + 0.8, t));
      eCam(D_KERB.x - 1.0 * w, D_KERB.y + (w > 0 ? 0.022 * Math.abs(Math.sin(ph)) : 0.004 * Math.sin(t * 1.3)), ePotZ(D_KERB.x - 1.0 * w, D_KERB.z - 0.9 * eS(ED.pocket0, ED.walk0 + 1.5, t)),
           walkYaw, -0.06 + 0.1 * lk - 0.05 * (1 - eS(ED.street, ED.lamps0, t)), 0);
    }

    const END_T = { A: EA.end, B: EB.end, C: EC.end, D: ED.end };
    const endCtl = { begin: endBegin, frame: endFrame, end: (k) => {}, T: END_T, EA, EB, EC, ED, talk: eTalk };

