    /* ================================================ WORLD R · HIS ROOM (CP4)
       Chapter 4's room, by its own code and numbers (its `buildRoom`: the walls round the window, the desk and its
       drawer, the lamp and its painted pool, the laptop, the clocks, the medium's talisman, the bed, the shelf and the
       small Buddha, the door), BUILT OUT for a night of care (§4.1): the altar under the window and the three on it,
       the window's four states, the bed and the desk made real, his DRIVORA cartons, the wardrobe, a ceiling fan, the
       aircon, the calendar and the cork board, the shelf's books, the floor's things, the door onto the dark flat.
       Every light here is painted (v15.1: the light count never changes on screen) — the lamp's pool and its glow up
       the wall, the window's on the floor, the three embers, the screens, the LEDs. The walls are chapter 4's tiled
       planes; what a player walks against is an invisible box behind each (`hidBox`, collision reads it drawn or
       not). */
    const cyl = (r0, r1, h, x, y, z, mat, seg = 14, parent = world) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat);
      m.position.set(x, y, z); m.castShadow = !LOW; m.receiveShadow = true;
      parent.add(m); return m;
    };
    const hidBox = (w, h, d, x, y, z, parent) => { const m = box(w, h, d, x, y, z, matProxy, parent, false); m.visible = false; return m; };
    /* a multi-material box draws once per face; adjacent faces that share a material are made one draw (CP13, the
       geometry lens: the twelve cartons and nine books were 126 draws) */
    function mergeGroups(geo, mats) {
      const out = [];
      for (const gr of geo.groups) {
        const last = out[out.length - 1];
        if (last && mats[last.materialIndex] === mats[gr.materialIndex] && last.start + last.count === gr.start) last.count += gr.count;
        else out.push({ start: gr.start, count: gr.count, materialIndex: gr.materialIndex });
      }
      geo.groups = out; return geo;
    }
    /* the old auntie's music box: a walnut box, its lid inlaid, a brass comb and drum inside, its key at the side (its
       front is its local +z, the hinge at the back) — {group, lid, key, drum} */
    function makeMusicBox(parent, keySide = 1) {           // keySide: which end its key is on (−1 the other; the room's: CP13)
      const mb = new THREE.Group(); parent.add(mb);
      /* (CP13, the geometry lens: the body was a SOLID block — the comb lay buried in it and an 8 mm sliver of the drum was
         all an open lid showed. Now a base, four walls and a red lining, the works inside it) */
      box(0.16, 0.03, 0.11, 0, 0.015, 0, mBoxW, mb, false);
      for (const sz of [-1, 1]) { box(0.16, 0.04, 0.008, 0, 0.05, sz * 0.051, mBoxW, mb, false); box(0.008, 0.04, 0.094, sz * 0.076, 0.05, 0, mBoxW, mb, false); }
      box(0.144, 0.002, 0.094, 0, 0.031, 0, mBoxFelt, mb, false);                         // the lining
      box(0.1, 0.004, 0.03, 0.01, 0.036, -0.02, mBoxBrass, mb, false);                  // the comb
      const drum = cyl(0.012, 0.012, 0.06, 0.01, 0.046, 0.015, mBoxBrass, 14, mb); drum.rotation.z = Math.PI / 2;
      const lid = new THREE.Group(); lid.position.set(0, 0.07, -0.055); mb.add(lid);
      box(0.162, 0.018, 0.112, 0, 0.009, 0.055, mBoxW, lid, false);
      if (!tInlayT) tInlayT = tex(makeInlayT(THREE, cnv));
      const inl = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.085), M({ map: tInlayT, roughness: 0.5 })); inl.rotation.x = -Math.PI / 2; inl.position.set(0, 0.0185, 0.055); lid.add(inl);
      const key = new THREE.Group(); key.position.set(0.085 * keySide, 0.035, 0); mb.add(key);
      const sh = cyl(0.003, 0.003, 0.02, 0.01 * keySide, 0, 0, mBoxBrass, 6, key); sh.rotation.z = Math.PI / 2;
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.009, 0.0025, 6, 14), mBoxBrass); bow.position.x = 0.024 * keySide; bow.rotation.y = Math.PI / 2; key.add(bow);
      return { group: mb, lid, key, drum };
    }
    const tGlow = tex(makeGlowT(THREE, cnv));
    function glowP(w, h, color, op, x, y, z, rx, ry, parent = worldR) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), B({ map: tGlow, color, transparent: true, opacity: op, depthWrite: false,
        blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
      m.position.set(x, y, z); m.rotation.set(rx || 0, ry || 0, 0, 'YXZ'); m.renderOrder = 4; m.userData.op = op; parent.add(m); return m;
    }
    function roomClock(str) {
      if (!roomLive.clockC || roomLive.clockShown === str) return;
      roomLive.clockShown = str;
      const x = roomLive.clockX, c = roomLive.clockC;
      x.fillStyle = '#060404'; x.fillRect(0, 0, c.width, c.height);
      x.font = 'bold 84px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = 'rgba(255,40,30,0.12)'; x.fillText('88:88', 128, 58);
      x.fillStyle = '#ff3a24'; x.shadowColor = '#ff2a10'; x.shadowBlur = 14; x.fillText(str, 128, 58); x.shadowBlur = 0;
      roomLive.clockTex.needsUpdate = true;
    }
    /* the window's view: four painted states (and the day's), one plane, its map swapped (§4.1 2, V12); behind it the
       state's own sky and ground, so a look up or down through the glass never finds the edge of the painting */
    function setWindow(state) {
      if (!roomLive.view || roomLive.viewState === state) return;
      if (!roomLive.viewTex[state]) roomLive.viewTex[state] = tex(makeWindowT(THREE, cnv, state, !!roomLive.blocks));
      roomLive.view.material.map = roomLive.viewTex[state]; roomLive.view.material.needsUpdate = true;
      roomLive.viewState = state;
      const S = WIN_STATES[state] || WIN_STATES.night;
      if (roomLive.viewSky) roomLive.viewSky.material.color.set(S.sky[0][1]);
      if (roomLive.viewGround) roomLive.viewGround.material.color.set(S.ground);
      if (roomLive.blocks) roomLive.blocks.hour({ ...BLOCKHOUR[state] || BLOCKHOUR.night, lit: S.lit });
      const FG = { dusk: [0xffb27a, 0.12], night: [0x8aa4d8, 0.16], late: [0x6a80b8, 0.10], dawn: [0xd8c8e8, 0.20], day: [0xfff4e0, 0.30], grey: [0xd8dce0, 0.16] }[state] || [0x8aa4d8, 0.16];
      if (roomLive.floorGlow) { roomLive.floorGlow.material.color.setHex(FG[0]); roomLive.floorGlow.userData.op = FG[1]; }
    }
    /* THE ROOM'S LOOKS (§10.2): a preset of the light, the window's state, the desk lamp (its bulb and its three painted
       glows), the screens and the ceiling lamp, set as one, so the picture and its light change together. The glows ease
       on wall time over the same seconds as the light (the frame, `lookFrame`). */
    /* (the modelled room, hisRoom: how the sky in the window lies on it at each of these, its strength and its colour, read beside his own pictures of them; how strong the desk's lamp and the ceiling's are against it) */
    /* (worked out from his own pictures of 26 December, moment by moment: tools/place/hourfit.js) */ const ROOMK = { desk: 0.24, ceil: 1 }, ROOMSKY = { NIGHT: [0.96, 1.0, 1.24], DEEP: [0.92, 0.94, 1.38], DUSK: [0.95, 0.92, 1.12], DUSKLIT: [0.98, 1.0, 1.24], DAWN: [1.25, 1.22, 1.5], MORNING: [1.6, 1.6, 1.85], AFTERNOON: [1.1, 1.1, 1.3], DRAINED: [1.15, 1.18, 1.35], HARSH: [0.9, 0.94, 1.15], RED: [0.9, 0.40, 0.42], AMBER: [0.95, 0.70, 0.42], BLUE: [0.42, 0.60, 1.15], SURFACE: [0.34, 0.66, 0.8] };
    const LOOKS = {
      NIGHT:     { win: 'night', lamp: 1,    screens: 1,    ceil: 0 },
      DEEP:      { win: 'late',  lamp: 0,    screens: 0,    ceil: 0 },
      DUSK:      { win: 'dusk',  lamp: 0,    screens: 0,    ceil: 0 },
      DUSKLIT:   { win: 'dusk',  lamp: 1,    screens: 0,    ceil: 0 },      // (CP9: the home film's first evening, the desk lamp switched on)
      DAWN:      { win: 'dawn',  lamp: 0,    screens: 0,    ceil: 0 },
      MORNING:   { win: 'day',   lamp: 0,    screens: 0,    ceil: 0 },
      AFTERNOON: { win: 'day',   lamp: 0,    screens: 0.7,  ceil: 0 },
      DRAINED:   { win: 'grey',  lamp: 0,    screens: 0.7,  ceil: 0 },
      HARSH:     { win: 'late',  lamp: 1,    screens: 1,    ceil: 1 },
      RED:       { win: 'night', lamp: 0.25, screens: 0.3,  ceil: 0 },
      AMBER:     { win: 'night', lamp: 0.25, screens: 0.3,  ceil: 0 },
      BLUE:      { win: 'late',  lamp: 0.15, screens: 0.2,  ceil: 0 },
      SURFACE:   { win: 'late',  lamp: 0,    screens: 0,    ceil: 0 }
    };
    function look(name, secs = 0) {
      const L = LOOKS[name];
      if (!L) return;
      if (kit) kit.daylight(PRESETS[name === 'DUSKLIT' ? 'DUSK' : name], secs);
      setWindow(L.win);
      const k = roomLive.lookK, sky0 = k.sky || ROOMSKY[name];
      roomLive.look = { name, from: { lamp: k.lamp, screens: k.screens, ceil: k.ceil, sky: sky0.slice() }, to: L, t0: wallNow(), secs: Math.max(0, secs) };
      roomLive.wallUp = 1; roomLive.lookName = name;      // (CP12: kept after the ease is done — roomLive.look goes null then)
      if (!(secs > 0)) lookFrame(true);
    }
    /* (2 Jan 2027: the desk wall near by, at his calendar: his own picture of it is a good deal brighter than the corner it hangs in; a little more of the sky's light on the whole room while the lens stands at that wall, and back at the cut) */
    function wallUp(v) { if ((roomLive.wallUp || 1) === v) return; roomLive.wallUp = v; if (roomLive.real) roomLive.real(roomLive.lookK); }
    function lookFrame(snapNow) {
      const L = roomLive.look;
      if (!L) return;
      const u = snapNow || !(L.secs > 0) ? 1 : smooth(cl01((wallNow() - L.t0) / L.secs)), k = roomLive.lookK;
      for (const key of ['lamp', 'screens', 'ceil']) k[key] = L.from[key] + (L.to[key] - L.from[key]) * u;
      { const to = ROOMSKY[L.name] || ROOMSKY.NIGHT; k.sky = L.from.sky.map((v, i) => v + (to[i] - v) * u); } if (roomLive.real) roomLive.real(k);
      for (const g of roomLive.glow) g.material.opacity = g.userData.op * k.lamp;
      if (roomLive.bulb) { roomLive.bulb.visible = k.lamp > 0.04; roomLive.bulb.material.color.setRGB(0.05 + 0.95 * k.lamp, 0.05 + 0.89 * k.lamp, 0.05 + 0.73 * k.lamp); }
      for (const s of roomLive.screenGlow) s.material.opacity = s.userData.op * k.screens;
      for (const s of [roomLive.screen, roomLive.monitor]) if (s) s.material.color.setScalar(0.06 + 0.94 * k.screens);
      if (roomLive.ceilLamp) { roomLive.ceilLamp.material.color.setScalar(0.9 + 0.1 * k.ceil); roomLive.ceilLamp.material.emissiveIntensity = 1.4 * k.ceil; }
      for (const g of roomLive.ceilGlow) { g.visible = k.ceil > 0.02; g.material.opacity = g.userData.op * k.ceil; }
      if (roomLive.floorGlow) roomLive.floorGlow.material.opacity = roomLive.floorGlow.userData.op;
      if (u >= 1) roomLive.look = null;
    }
    /* THE THAI KIT (v16.6's file) and CHAD'S BUDDHA (v18.8), chapter 4's own helpers, copied: one parse, every piece a
       clone; `fit` scales a piece so its longest level side spans that many metres */
    const BUDDHA_H = 0.527, BUDDHA_ENV = 0.15, _bMat = new Map();
    function buddhaMat(m) {
      let c = _bMat.get(m);
      if (!c) { c = m.clone(); c.envMap = scene.environment || null; c.envMapIntensity = BUDDHA_ENV; _bMat.set(m, c); owned.push({ dispose: () => c.dispose() }); }
      return c;
    }
    function chadBuddha(g, o) {
      Promise.all([parseOnce('buddhahd'), parseOnce('buddhalod')]).then(([hd, lo]) => {
        if (!alive) return;
        const bb = new THREE.Box3().setFromObject(hd.scene), k = BUDDHA_H / (bb.max.y - bb.min.y), h = BUDDHA_H * (o.s || 1);
        const lod = new THREE.LOD();
        const level = (src, d) => {
          const w = new THREE.Group(); w.scale.setScalar(k); w.position.y = -bb.min.y * k;
          const m = src.clone(true); w.add(m);
          m.traverse(q => { if (!q.isMesh) return; q.castShadow = o.cast !== false && !LOW; q.receiveShadow = true; q.material = buddhaMat(q.material); });
          lod.addLevel(w, d);
        };
        /* (CP5: chapter 4's `hd` — every triangle of his statue while it is big on screen, the shop's and the temple's
           altars — and `then`, both as chapter 4 has them) */
        if (o.hd) { level(hd.scene, 0); level(lo.scene.getObjectByName('buddha_mid'), (o.hdAt || 4) * h); }
        else level(lo.scene.getObjectByName('buddha_mid'), 0);
        level(lo.scene.getObjectByName('buddha_far'), (o.hd ? 12 : 4) * h);
        g.add(lod);
        if (o.then) o.then(g, lod);
      }).catch(err => { console.warn('buddha failed to load', err); ctx.loadFail && ctx.loadFail('buddhahd', err); });
      return g;
    }
    function thai(name, x, y, z, o = {}) {
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = o.ry || 0;
      if (o.s) g.scale.setScalar(o.s);
      (o.parent || world).add(g);
      if (name === 'buddha') return chadBuddha(g, o);
      parseOnce('thaikit').then(gltf => {
        if (!alive) return;
        const src = gltf.scene.getObjectByName('thai_' + name);
        if (!src) throw new Error('thaikit has no thai_' + name);
        const m = src.clone(true);
        m.position.set(0, 0, 0);
        m.traverse(q => {
          if (!q.isMesh) return;
          q.castShadow = o.cast !== false && !LOW; q.receiveShadow = true;
          if (o.tint) { q.material = q.material.clone(); q.material.color.multiply(new THREE.Color(o.tint)); owned.push({ dispose: () => q.material.dispose() }); }
        });
        if (o.fit) {
          m.updateMatrixWorld(true);
          const bb = new THREE.Box3().setFromObject(m), sz = bb.getSize(new THREE.Vector3());
          m.scale.setScalar(o.fit / Math.max(1e-4, Math.max(sz.x, sz.z)));
        }
        g.add(m);
        if (o.then) o.then(g, m);
      }).catch(err => { console.warn('thaikit failed to load', err); ctx.loadFail && ctx.loadFail('thaikit', err); });
      return g;
    }

    function buildRoomR() {
      const R = worldR, W = ROOM.x1 - ROOM.x0, D = ROOM.z1 - ROOM.z0, H = ROOM.H, x0 = ROOM.x0, x1 = ROOM.x1, z0 = ROOM.z0, z1 = ROOM.z1;
      const mWall = M({ map: tex(makeRoomWallT(THREE, cnv)), color: 0xc4ccd2, roughness: 0.94 });
      const mFloor = M({ map: tex(makeTeak(THREE, cnv, 5101)), color: 0xa88a6a, roughness: 0.6 });
      const mCeil = M({ color: 0xe4e6e2, roughness: 0.95 });
      const mWood = M({ map: tex(makeTeak(THREE, cnv, 5107)), color: 0x9a7452, roughness: 0.55 });
      const mWhite = M({ color: 0xeceae4, roughness: 0.6 });
      const mDark = M({ color: 0x1e1e22, roughness: 0.5, metalness: 0.2 });
      const mSteel = M({ color: 0x8a8e94, roughness: 0.35, metalness: 0.7 });
      const mBrass = M({ color: 0xc8a050, roughness: 0.3, metalness: 0.85 });
      const tiled = (w, h, mat, per, x, y, z, ry = 0, rx = 0) => {
        const geo = new THREE.PlaneGeometry(w, h), uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / per, uv.getY(i) * h / per);
        const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); m.receiveShadow = false; R.add(m); return m;
      };
      /* (2 Jan 2027, hisRoom below: what the modelled room stands for, gathered as it is made: `since(n)` all that was added to the room from there on, but for the boxes he walks against) */
      const was = [], here = () => R.children.length, since = (n) => { for (const o of R.children.slice(n)) if (o.visible) was.push(o); }; let n0 = here();
      /* ---- the shell (chapter 4's), and behind each wall the box a player walks against */
      tiled(W, D, mFloor, 1.0, 0, 0, 0, 0, -Math.PI / 2);
      tiled(W, D, mCeil, 3.6, 0, H, 0, 0, Math.PI / 2);
      tiled(W, H, mWall, 1.6, 0, H / 2, z0, 0);                                      // the back wall (the desk's)
      tiled(D, H, mWall, 1.6, x0, H / 2, 0, Math.PI / 2);                            // the left (the bed's)
      const WZ0 = WIN.z0, WZ1 = WIN.z1, WY0 = WIN.y0, WY1 = WIN.y1;
      tiled(D, WY0, mWall, 1.6, x1, WY0 / 2, 0, -Math.PI / 2);                       // the right, round its window
      tiled(D, H - WY1, mWall, 1.6, x1, (H + WY1) / 2, 0, -Math.PI / 2);
      tiled(WZ0 - z0, WY1 - WY0, mWall, 1.6, x1, (WY0 + WY1) / 2, (z0 + WZ0) / 2, -Math.PI / 2);
      tiled(z1 - WZ1, WY1 - WY0, mWall, 1.6, x1, (WY0 + WY1) / 2, (WZ1 + z1) / 2, -Math.PI / 2);
      // the front wall, round its door (the door hangs in it, and opens onto the flat's corridor)
      const dL = DOOR.x - DOOR.w / 2, dR = DOOR.x + DOOR.w / 2;
      tiled(dL - x0, H, mWall, 1.6, (x0 + dL) / 2, H / 2, z1, Math.PI);
      tiled(x1 - dR, H, mWall, 1.6, (dR + x1) / 2, H / 2, z1, Math.PI);
      tiled(DOOR.w, H - DOOR.h, mWall, 1.6, DOOR.x, DOOR.h + (H - DOOR.h) / 2, z1, Math.PI);
      for (const [w, d, x, z] of [[W, 0.02, 0, z0 + 0.01], [dL - x0, 0.02, (x0 + dL) / 2, z1 - 0.01], [x1 - dR, 0.02, (dR + x1) / 2, z1 - 0.01],
                                  [0.02, D, x0 + 0.01, 0], [0.02, D, x1 - 0.01, 0]]) box(w, 0.09, d, x, 0.045, z, mWhite, R, false);   // the skirting
      since(n0);
      const T = 0.1;
      walls.push(hidBox(W + 2 * T, H, T, 0, H / 2, z0 - T / 2, R));
      walls.push(hidBox(T, H, D, x0 - T / 2, H / 2, 0, R));
      walls.push(hidBox(T, H, D, x1 + T / 2, H / 2, 0, R));
      walls.push(hidBox(dL - x0, H, T, (x0 + dL) / 2, H / 2, z1 + T / 2, R));
      walls.push(hidBox(x1 - dR, H, T, (dR + x1) / 2, H / 2, z1 + T / 2, R));
      walls.push(hidBox(DOOR.w, H, T, DOOR.x, H / 2, z1 + T / 2 + 0.06, R));         // the doorway: he never walks out of it in play
      /* ---- the window: frame, mullion, the grille outside it, the glass, the view (four states), the curtains half
         drawn and tied back, the fern on the sill */
      n0 = here(); const fr = M({ color: 0xd8dad6, roughness: 0.4, metalness: 0.3 });
      for (const [w, h, y, z] of [[0.06, WY1 - WY0 + 0.06, (WY0 + WY1) / 2, WZ0], [0.06, WY1 - WY0 + 0.06, (WY0 + WY1) / 2, WZ1], [0.06, 0.05, WY0, (WZ0 + WZ1) / 2],
                                  [0.06, 0.05, WY1, (WZ0 + WZ1) / 2],
                                  // (three panes, not chapter 4's two: its one mullion stood straight behind the shy one, in the
                                  // middle of the altar; these two fall between the three, so each stands in his own pane)
                                  [0.05, WY1 - WY0, (WY0 + WY1) / 2, WZ0 + (WZ1 - WZ0) / 3], [0.05, WY1 - WY0, (WY0 + WY1) / 2, WZ0 + 2 * (WZ1 - WZ0) / 3]]) box(0.06, h, w === 0.06 && h === 0.05 ? WZ1 - WZ0 : w === 0.05 ? 0.04 : 0.06, x1, y, z, fr, R, false);
      box(0.05, 0.025, WZ1 - WZ0 + 0.1, x1 - 0.025, WY0 - 0.012, (WZ0 + WZ1) / 2, M({ color: 0x9a968e, roughness: 0.7 }), R, false);    // the sill (painted concrete; shallow, the three stand in front of it)
      { const gr = M({ color: 0x3a3e44, roughness: 0.5, metalness: 0.6 });                              // the HDB grille, outside the glass
        for (let k = 1; k < 8; k++) box(0.012, WY1 - WY0, 0.012, x1 + 0.05, (WY0 + WY1) / 2, WZ0 + (WZ1 - WZ0) * k / 8, gr, R, false);
        for (const y of [WY0 + 0.03, (WY0 + WY1) / 2, WY1 - 0.03]) box(0.012, 0.012, WZ1 - WZ0, x1 + 0.05, y, (WZ0 + WZ1) / 2, gr, R, false); }
      since(n0);
      { const g = new THREE.Mesh(new THREE.PlaneGeometry(WZ1 - WZ0, WY1 - WY0), B({ color: 0x0a1220, transparent: true, opacity: 0.30, depthWrite: false }));
        g.position.set(x1 + 0.01, (WY0 + WY1) / 2, (WZ0 + WZ1) / 2); g.rotation.y = -Math.PI / 2; g.renderOrder = 6; R.add(g);
        const v = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), B({ toneMapped: false, fog: false }));
        v.position.set(x1 + 6.5, 2.4, 0.4); v.rotation.y = -Math.PI / 2; R.add(v); roomLive.view = v;
        // the state's sky above the painting and its ground below it (a glance up or down through the glass from the mat
        // reaches past the painting's edges)
        const sk = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), B({ color: 0x05070f, toneMapped: false, fog: false }));
        sk.position.set(x1 + 6.7, 2.4, 0.4); sk.rotation.y = -Math.PI / 2; R.add(sk); roomLive.viewSky = sk;
        const gd = new THREE.Mesh(new THREE.PlaneGeometry(60, 20), B({ color: 0x06070a, toneMapped: false, fog: false }));
        gd.position.set(x1 + 6.6, -2.1 - 10 + 0.04, 0.4); gd.rotation.y = -Math.PI / 2; R.add(gd); roomLive.viewGround = gd;
        /* THE BLOCKS ACROSS AS OURS ARE (2 Jan 2027, Chad's R344 "other outside buildings, basically everything", R391): the painting had three of them, a storey 2.6 degrees high: that is a block sixty metres off. There they stand now, each as wide and as high and as far from the next as he had it, every corridor as deep as it is with its doors, its lamps and
           its rooms (src/props/blocks.mjs); the painting keeps its sky and its stars and goes behind them, as large as it was to the eye. Their windows are lit and go out as his did, hour by hour (WIN_STATES, cityOut) */
        roomLive.blocks = ctx.props && ctx.props.blocks ? ctx.props.blocks(R, 'his room', { fail: () => { const s0 = roomLive.viewState; roomLive.blocks = null; roomLive.viewTex = {}; roomLive.viewState = ''; setWindow(s0); } }) : null;      // (the pictures never landed: his painting whole, where it stands now)
        if (roomLive.blocks) roomLive.blocks.behind(v, sk, gd); }
      /* the curtains, tied back at the window's sides and hanging only to the sill: the altar stands under the window
         and the three in front of its lower edge (chapter 4's curtains reached 0.61 m and were drawn half across, which
         here put a curtain in front of the red one and through the altar's top) */
      { const cm = M({ color: 0x7a8aa0, roughness: 0.96, side: THREE.DoubleSide });
        const CY0 = WY0 + 0.03, CY1 = 2.24, CL = CY1 - CY0;
        /* (the right-hand drape hangs from its own hinge at the window's edge: the red one sweeps it aside, CP7) */
        const cr = new THREE.Group(); cr.position.set(x1 - 0.12, 0, WZ1 + 0.1); R.add(cr); roomLive.curtain = cr;
        for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, k = i % 3;
          const p = new THREE.Mesh(new THREE.PlaneGeometry(0.13, CL), cm);
          p.position.set(x1 - 0.12 - 0.022 * (k % 2), (CY0 + CY1) / 2, s < 0 ? WZ0 - 0.1 + k * 0.05 : WZ1 + 0.1 - k * 0.05);
          p.rotation.y = -Math.PI / 2 + (k % 2 ? 0.5 : -0.5);
          if (s > 0) { p.position.x -= cr.position.x; p.position.z -= cr.position.z; cr.add(p); } else R.add(p); }
        for (const z of [WZ0 - 0.06, WZ1 + 0.06]) { const tb = cyl(0.012, 0.012, 0.16, x1 - 0.1, 1.25, z, M({ color: 0xc8b07a, roughness: 0.6 }), 8, R); tb.rotation.x = Math.PI / 2; }   // the tie-backs
        was.push(box(0.03, 0.03, WZ1 - WZ0 + 0.8, x1 - 0.12, 2.25, (WZ0 + WZ1) / 2, mDark, R, false)); }
      thai('fern', 1.40, 0, 1.46, { parent: R, fit: 0.36, cast: false });             // a potted fern in the corner past the altar's end
      solids.push(hidBox(0.34, 0.6, 0.34, 1.40, 0.3, 1.46, R));
      was.push(roomLive.floorGlow = glowP(1.4, 1.8, 0x8aa4d8, 0.16, 0.7, 0.012, 0.45, -Math.PI / 2));
      setWindow('night');
      /* every other state painted now, under the curtain, each on a hidden scrap the curtain's warm uploads (CP13, the
         geometry lens: painted on first use, the home film's weeks painted and uploaded three in 1.5 s on screen) */
      for (const st of Object.keys(WIN_STATES)) {
        if (!roomLive.viewTex[st]) roomLive.viewTex[st] = tex(makeWindowT(THREE, cnv, st, !!roomLive.blocks));
        const hp = new THREE.Mesh(new THREE.PlaneGeometry(0.01, 0.01), B({ map: roomLive.viewTex[st] }));
        hp.visible = false; hp.position.set(x1 + 0.5, 1.5, 0); R.add(hp);
      }
      /* ---- THE DESK (chapter 4's), made real: its drawer, the lamp and its pool, the laptop, the second monitor on an
         arm with his dashboard, a dashcam on its stand, a notebook and pen, a mug on a coaster, the alarm clock, a
         charging cable; the office chair before it */
      const DT = DESK.top, DX0 = DESK.x0, DX1 = DESK.x1, DZ = -1.49; n0 = here();
      box(DX1 - DX0, 0.035, 0.62, (DX0 + DX1) / 2, DT, DZ, mWood, R, false);
      box(0.03, DT, 0.58, DX0 + 0.03, DT / 2, DZ, mWood, R, false);
      box(0.42, DT - 0.04, 0.58, DX1 - 0.21, (DT - 0.04) / 2, DZ, mWood, R, false);
      box(DX1 - 0.42 - (DX0 + 0.045), 0.72, 0.015, (DX1 - 0.42 + DX0 + 0.045) / 2, 0.36, DZ - 0.27, mWood, R, false);
      for (const y of [0.42, 0.22]) box(0.38, 0.17, 0.012, DX1 - 0.21, y, DZ + 0.296, mWood, R, false);
      since(n0);
      { const dr = new THREE.Group(); dr.position.set(DX1 - 0.21, 0.6, DZ); R.add(dr); DESK_DRAWER_Z = DZ;
        box(0.38, 0.14, 0.012, 0, 0, 0.296, mWood, dr, false);
        box(0.34, 0.1, 0.5, 0, -0.005, 0.03, M({ color: 0x6a5038, roughness: 0.7 }), dr, false);
        box(0.08, 0.012, 0.02, 0, 0.0, 0.31, M({ color: 0xb8b4a8, roughness: 0.3, metalness: 0.8 }), dr, false);
        roomLive.drawer = dr; }
      solids.push(hidBox(DX1 - DX0, DT, 0.62, (DX0 + DX1) / 2, DT / 2, DZ, R));
      { const L = new THREE.Group(); L.position.set(-0.82, DT + 0.018, -1.62); R.add(L);
        const mg = M({ color: 0x24402e, roughness: 0.35, metalness: 0.4, side: THREE.DoubleSide });
        cyl(0.07, 0.08, 0.025, 0, 0.012, 0, mg, 20, L);
        const a1 = cyl(0.009, 0.009, 0.36, 0.02, 0.19, 0.02, mDark, 8, L); a1.rotation.z = -0.12;
        const a2 = cyl(0.008, 0.008, 0.3, 0.13, 0.38, 0.1, mDark, 8, L); a2.rotation.set(0.6, 0, -0.9);
        const sh = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.13, 20, 1, true), mg); sh.position.set(0.25, 0.37, 0.2); sh.rotation.set(-0.55, 0, 0.35); L.add(sh);
        const bl = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 8), B({ color: 0xfff0c8, toneMapped: false }));
        bl.position.set(0.24, 0.33, 0.21); was.push(...L.children); L.add(bl); roomLive.bulb = bl; }
      /* (CP13, the geometry lens: the pool ran 0.30 m past the desk's front edge and the laptop's 0.23 m, painted light
         hanging in the air over the chair; drawn back onto the desk, only their faint rims past its edge) */
      roomLive.glow.push(glowP(1.25, 0.84, 0xffcc80, 0.55, -0.42, DT + 0.022, -1.50, -Math.PI / 2));
      roomLive.glow.push(glowP(1.9, 1.6, 0xffc070, 0.32, -0.55, 1.15, z0 + 0.03));     // (in front of the board and the papers, so it lights them too)
      was.push(...roomLive.glow);      // (his lamp's two painted pools: its light is followed now)
      roomLive.glow.push(glowP(0.42, 0.42, 0xfff0c8, 0.6, -0.58, DT + 0.33, -1.42));
      { const lp = new THREE.Group(); lp.position.set(-0.2, DT + 0.018, -1.43); lp.rotation.y = -0.08; R.add(lp);
        box(0.33, 0.014, 0.23, 0, 0.007, 0, M({ color: 0x3a3c40, roughness: 0.4, metalness: 0.5 }), lp, false);
        const hinge = new THREE.Group(); hinge.position.set(0, 0.014, -0.112); hinge.rotation.x = -0.3; lp.add(hinge);
        box(0.33, 0.215, 0.008, 0, 0.108, 0, M({ color: 0x2a2c30, roughness: 0.4, metalness: 0.5 }), hinge, false);
        was.push(lp.children[0], hinge.children[0]);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.195), B({ map: tex(makeLaptopT(THREE, cnv)), toneMapped: false }));
        scr.position.set(0, 0.108, 0.0045); hinge.add(scr); roomLive.screen = scr;
        roomLive.screenGlow.push(glowP(0.7, 0.4, 0xb8d0ff, 0.12, -0.2, DT + 0.021, -1.30, -Math.PI / 2)); }
      { const mon = new THREE.Group(); mon.position.set(0.12, DT + 0.018, -1.68); mon.rotation.y = -0.18; R.add(mon);   // the second monitor, on its arm
        cyl(0.05, 0.06, 0.02, 0, 0.01, 0, mDark, 16, mon);
        cyl(0.012, 0.012, 0.3, 0, 0.16, 0, mDark, 8, mon);
        box(0.44, 0.27, 0.02, 0, 0.42, 0.03, mDark, mon, false); was.push(...mon.children);
        const ms = new THREE.Mesh(new THREE.PlaneGeometry(0.41, 0.24), B({ map: tex(makeDashboardT(THREE, cnv)), toneMapped: false }));
        ms.position.set(0, 0.42, 0.041); mon.add(ms); roomLive.monitor = ms;
        roomLive.screenGlow.push(glowP(0.8, 0.6, 0x8ab0d8, 0.10, 0.08, 1.1, z0 + 0.014)); }
      { const dc = new THREE.Group(); dc.position.set(-0.55, DT + 0.018, -1.25); dc.rotation.y = 0.5; R.add(dc);   // his product sample on its little stand
        cyl(0.012, 0.016, 0.05, 0, 0.025, 0, mDark, 10, dc);
        box(0.07, 0.035, 0.04, 0, 0.068, 0, M({ color: 0x14161a, roughness: 0.3, metalness: 0.5 }), dc, false);
        const lens = cyl(0.012, 0.012, 0.012, 0, 0.068, 0.024, M({ color: 0x0a0c10, roughness: 0.05, metalness: 0.8 }), 14, dc); lens.rotation.x = Math.PI / 2; }
      { const nb = box(0.15, 0.012, 0.21, -0.50, DT + 0.024, -1.42, M({ color: 0x2a3a5a, roughness: 0.8 }), R, false); nb.rotation.y = 0.18;   // a notebook and its pen
        const pen = cyl(0.004, 0.004, 0.14, -0.49, DT + 0.034, -1.42, M({ color: 0x14141a, roughness: 0.3 }), 8, R); pen.rotation.set(Math.PI / 2, 0, 0.6); }   // (on the notebook, set back: at its old place the pen's end stood behind the bottle he opens, a black line across it, and the incense packet lies where the notebook's front edge was — by photograph)
      { const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.095, 18), M({ color: 0xe8e2d6, roughness: 0.5 })); mug.position.set(0.17, DT + 0.07, -1.33); R.add(mug);
        cyl(0.05, 0.05, 0.005, 0.17, DT + 0.02, -1.33, M({ color: 0x6a4a2a, roughness: 0.8 }), 20, R);                                   // its coaster
        // (his phone is in his pocket, not on the desk: it slides out onto the floor beside him after the little one — CP7)
        { const y = DT + 0.0205, cv = new THREE.CatmullRomCurve3([[0.08, -1.66], [0.04, -1.55], [-0.04, -1.47], [-0.02, -1.36], [0.05, -1.29], [0.03, -1.215]].map(([x, z]) => new THREE.Vector3(x, y, z)));
          R.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 40, 0.0028, 6, false), mWhite));                                                  // the charger's cable, loose on the desk (CP8: a straight rod read as a stick)
          box(0.011, 0.007, 0.024, 0.03, y, -1.205, mWhite, R, false); }
        const ac = new THREE.Group(); ac.position.set(0.24, DT + 0.018, -1.62); ac.rotation.y = -0.35; R.add(ac);
        cyl(0.05, 0.05, 0.03, 0, 0.065, 0, M({ color: 0xa83a2a, roughness: 0.4, metalness: 0.3 }), 20, ac).rotation.x = Math.PI / 2;
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.042, 24), M({ map: tex(makeAlarmFaceT(THREE, cnv)), roughness: 0.5 })); face.position.set(0, 0.065, 0.016); ac.add(face);
        for (const s of [-1, 1]) { const l = cyl(0.005, 0.005, 0.03, s * 0.03, 0.012, 0, mDark, 6, ac); l.rotation.z = s * 0.4; } }
      { const ch = new THREE.Group(); ch.position.set(-0.32, 0, -0.98); ch.rotation.y = 0.25; R.add(ch); roomLive.chair = ch;   // the office chair: base, lift, seat, back
        for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; const leg = box(0.28, 0.025, 0.04, Math.cos(a) * 0.13, 0.05, Math.sin(a) * 0.13, mDark, ch, false); leg.rotation.y = -a;
          const w = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), mDark); w.position.set(Math.cos(a) * 0.26, 0.025, Math.sin(a) * 0.26); ch.add(w); }
        cyl(0.025, 0.025, 0.38, 0, 0.25, 0, mSteel, 10, ch);
        box(0.46, 0.07, 0.44, 0, 0.47, 0, M({ color: 0x2a2c30, roughness: 0.85 }), ch, false);
        box(0.42, 0.5, 0.06, 0, 0.8, 0.22, M({ color: 0x2a2c30, roughness: 0.85 }), ch, false);
        solids.push(hidBox(0.5, 0.95, 0.5, 0, 0.475, 0, ch)); }
      /* ---- the medium's talisman over the desk (chapter 4's), and beside it a cloth yant; the CORK BOARD (its sticker,
         an order slip, the row of merit receipts, the printed Sak Yant he chose — placed on the first frame in the room,
         when the bag can be read); the CALENDAR */
      { const tm = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.33), M({ map: tex(makeFuT(THREE, cnv)), roughness: 0.9 })); tm.position.set(0.02, 1.62, z0 + 0.008); tm.rotation.z = 0.03; R.add(tm);
        const pin = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), M({ color: 0xc82a20, roughness: 0.4 })); pin.position.set(0.02, 1.77, z0 + 0.012); R.add(pin);
        const yc = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.24), M({ map: tex(makeYantCloth(THREE, cnv, 'gao', 1.2)), roughness: 0.95 })); yc.position.set(0.22, 1.6, z0 + 0.006); yc.rotation.z = -0.02; R.add(yc); }
      { const cb = new THREE.Group(); cb.position.set(-0.52, 1.42, z0 + 0.02); R.add(cb);
        const board = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.44), M({ map: tex(makeCorkT(THREE, cnv)), roughness: 0.95 })); cb.add(board);
        const card = (w, h, t, x, y, rz) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M({ map: t, roughness: 0.9 })); m.position.set(x, y, 0.003 + Math.abs(x) * 0.001); m.rotation.z = rz; cb.add(m);
          const pn = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), M({ color: [0xc82a20, 0x2a6ac8, 0x2a9a4a][(Math.abs(x * 100) | 0) % 3], roughness: 0.4 })); pn.position.set(x, y + h / 2 - 0.012, 0.008); cb.add(pn); return m; };
        card(0.13, 0.05, tex(makeStickerT(THREE, cnv)), -0.25, 0.16, 0.04);
        card(0.08, 0.104, tex(makeOrderSlipT(THREE, cnv)), -0.25, 0.02, -0.06);
        // the receipts: the first (chapter 4's, for the young woman), then one for every Buddha Day since he took them in
        for (let i = 0; i < 7; i++) roomLive.receipts.push(card(0.06, 0.09, tex(makeReceiptT(THREE, cnv, i)), -0.13 + i * 0.065, -0.11 + (i % 2) * 0.012, (i % 3 - 1) * 0.04));
        roomLive.yantBoard = cb; }
      { const cal = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.36), M({ map: tex(makeCalendarT(THREE, cnv)), roughness: 0.85 })); cal.position.set(0.85, 1.5, z0 + 0.008); R.add(cal); roomLive.calendar = cal; }
      /* ---- THE DRIVORA CORNER by the desk: twelve of his cartons, a tape dispenser, a roll of bubble wrap */
      { const tBox = tex(makeDashBox(THREE, cnv)), mBoxF = M({ map: tBox, roughness: 0.85 }), mBoxS = M({ color: 0xb48c5c, roughness: 0.85 });
        const mats6 = [mBoxS, mBoxS, mBoxS, mBoxS, mBoxF, mBoxS];
        const r = rng(5211), cGeo = mergeGroups(new THREE.BoxGeometry(0.2, 0.13, 0.16), mats6);   // (one shape for all twelve: three draws each)
        for (let k = 0; k < 12; k++) {
          const col = k % 3, row = Math.floor(k / 3) % 2, lay = Math.floor(k / 6);
          const b = new THREE.Mesh(cGeo, mats6);
          b.position.set(0.5 + col * 0.205 + (r() - 0.5) * 0.01, 0.065 + row * 0.13, -1.66 + lay * 0.17); b.rotation.y = (r() - 0.5) * 0.06;
          b.castShadow = !LOW; b.receiveShadow = true; R.add(b); (roomLive.cartons = roomLive.cartons || []).push(b);   // (C sends them out, CP8)
          if (k === 10) { roomLive.cartonTop = b; b.userData.home = { x: b.position.x, y: b.position.y, z: b.position.z, ry: b.rotation.y }; }   // (the red one swipes it off, CP7)
        }
        solids.push(hidBox(0.62, 0.26, 0.34, 0.705, 0.13, -1.58, R));
        const td = box(0.12, 0.06, 0.05, 0.62, 0.29, -1.62, M({ color: 0xc8241c, roughness: 0.5 }), R, false); td.rotation.y = 0.3;           // the tape dispenser, on top
        { const roll = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.01, 8, 22), M({ color: 0xd8c08a, roughness: 0.25, transparent: true, opacity: 0.85 }));
          roll.position.set(-0.012, 0.034, 0); td.add(roll);                                                                                 // its roll of tape (CP8: a bare red block, by photograph)
          box(0.008, 0.016, 0.044, 0.058, 0.036, 0, mDark, td, false); }                                                                    // and its blade
        roomLive.tapeDisp = td;
        const tW = tex(makeWrapT(THREE, cnv)); tW.repeat.set(19, 9);                                                              // (CP8: plain, it read as a pale blob)
        /* (CP13, the films' second vision review: see-through at 0.85, it still read from the door as a glass capsule or a
           ghostly blob on the floor — in this chapter of all chapters. Opaque now, its two ends the darker grey of a sheet
           rolled on itself) */
        const bw = cyl(0.12, 0.12, 0.38, 1.02, 0.12, -1.6, M({ color: 0xd4dee6, map: tW, roughness: 0.3 }), 20, R); bw.rotation.x = Math.PI / 2;
        const bwEnd = M({ color: 0x9aa9b4, roughness: 0.4 }); bw.material = [bw.material, bwEnd, bwEnd]; }
      /* a coin lost under the desk, that the shy one finds (CP7): hidden until his film, by the desk after it */
      { const coin = cyl(0.011, 0.011, 0.0018, -0.30, 0.0009, -1.47, M({ color: 0xd4a84a, roughness: 0.3, metalness: 0.9 }), 16, R);
        coin.visible = false; coin.userData.home = coin.position.clone(); roomLive.coin = coin; }
      /* ---- THE BED (chapter 4's place), made real: a slatted frame on legs, a mattress in a fitted sheet, two pillows,
         a rumpled blanket, a T-shirt folded at its foot; the bedside table and its red LED clock; the shelf over it with
         its books and the small Buddha */
      n0 = here();
      { const BX = (BED.x0 + BED.x1) / 2, BZ = (BED.z0 + BED.z1) / 2, mSheet = M({ map: tex(makeWeaveT(THREE, cnv, '#5a6a8a', 5221)), roughness: 0.95 });
        box(0.96, 0.12, 2.0, BX, 0.24, BZ, mWood, R, false);                                                        // the frame
        for (const [dx, dz] of [[-0.44, -0.96], [0.44, -0.96], [-0.44, 0.96], [0.44, 0.96]]) box(0.05, 0.18, 0.05, BX + dx, 0.09, BZ + dz, mWood, R, false);
        box(0.96, 0.5, 0.04, BX, 0.43, BZ - 1.0, mWood, R, false);                                                  // its head
        for (let k = 0; k < 9; k++) box(0.92, 0.012, 0.07, BX, 0.305, BZ - 0.9 + k * 0.225, mWood, R, false);       // the slats, at its sides
        box(0.92, 0.17, 1.96, BX, 0.395, BZ, mSheet, R, false);                                                     // the mattress in its sheet
        const mPil = M({ map: tex(makeWeaveT(THREE, cnv, '#d8dcd6', 5223)), roughness: 0.95 });
        /* (CP13, the films' vision review: a squashed sphere read as a plate — a cushion now, its middle puffed and its
           seams thin, as a pillow is) */
        const pilGeo = new THREE.BoxGeometry(0.42, 0.12, 0.3, 12, 2, 10), pp = pilGeo.attributes.position;
        for (let k = 0; k < pp.count; k++) {
          const fx = Math.min(1, Math.abs(pp.getX(k)) / 0.21), fz = Math.min(1, Math.abs(pp.getZ(k)) / 0.15);
          const puff = Math.sqrt(Math.max(0, (1 - fx ** 4) * (1 - fz ** 4)));
          pp.setY(k, pp.getY(k) * (0.12 + 0.88 * puff)); pp.setX(k, pp.getX(k) * (1 - 0.06 * fz * fz)); pp.setZ(k, pp.getZ(k) * (1 - 0.06 * fx * fx));
        }
        pilGeo.computeVertexNormals();
        for (const dx of [-0.2, 0.2]) { const pl = new THREE.Mesh(pilGeo, mPil); pl.position.set(BX + dx, 0.53, BZ - 0.82); pl.rotation.y = dx * 0.4; R.add(pl); }
        const mBl = M({ map: tex(makeWeaveT(THREE, cnv, '#3a4a6a', 5227)), roughness: 0.96 });
        /* (CP13, the films' vision review: a slab and three boxes read as a stack of blue boxes — ONE cloth now, turned back
           at its head in soft folds, rumpled, and hanging over the mattress's sides; it stops short of the foot, where the
           T-shirt lies on the bare sheet — the geometry lens found it 1 cm UNDER the old blanket's top) */
        { const BLW = 1.04, BLL = 0.94, blGeo = new THREE.PlaneGeometry(BLW, BLL, 30, 28); blGeo.rotateX(-Math.PI / 2);
          const bp = blGeo.attributes.position;
          for (let k = 0; k < bp.count; k++) {
            const x = bp.getX(k), z = bp.getZ(k), u = (z + BLL / 2) / BLL;          // u: 0 at its head, 1 at its foot
            let y = 0.012 + 0.006 * Math.sin(x * 13 + z * 7) * Math.sin(z * 9 - x * 3)    // the rumple
                  + 0.045 * Math.exp(-(((u - 0.07) / 0.06) ** 2)) + 0.03 * Math.exp(-(((u - 0.2) / 0.05) ** 2));   // the turned-back folds at its head
            const over = Math.abs(x) - 0.46; if (over > 0) y -= over * 1.6 + over * over * 6;   // and over the sides
            bp.setY(k, y);
          }
          blGeo.computeVertexNormals();
          const bl = new THREE.Mesh(blGeo, M({ map: mBl.map, roughness: 0.96, side: THREE.DoubleSide })); bl.position.set(BX, 0.48, BZ + 0.24); bl.receiveShadow = true; R.add(bl); }
        box(0.3, 0.03, 0.24, BX + 0.12, 0.495, BZ + 0.84, M({ map: tex(makeWeaveT(THREE, cnv, '#c8ccd2', 5229)), roughness: 0.95 }), R, false).rotation.y = 0.15;   // a T-shirt, folded
        solids.push(hidBox(0.96, 0.5, 2.0, BX, 0.25, BZ, R)); }
      box(0.4, 0.5, 0.38, x0 + 0.24, 0.25, -1.18, mWood, R, false);
      since(n0);
      solids.push(hidBox(0.4, 0.5, 0.38, x0 + 0.24, 0.25, -1.18, R));
      { const ck = new THREE.Group(); ck.position.set(x0 + 0.3, 0.5, -1.1); ck.rotation.y = 0.5; R.add(ck);
        box(0.15, 0.065, 0.06, 0, 0.033, 0, mDark, ck, false);
        const [c, x] = sized(cnv, 256, 112); roomLive.clockC = c; roomLive.clockX = x;
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; tex(t); roomLive.clockTex = t;
        const f = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.055), B({ map: t, toneMapped: false }));
        f.position.set(0, 0.034, 0.031); ck.add(f); roomClock('22:50'); }
      n0 = here();
      box(1.1, 0.025, 0.22, x0 + 0.13, 1.6, 0.3, mWood, R, false).rotation.y = Math.PI / 2;
      { const titles = [['Amulets of Siam', '#7a2a24', '#e8d8b0'], ['A Handbook of Meditation', '#2a4a6a', '#e8e0c8'], ['Dhamma for Everyone', '#d8c8a0', '#3a2a1a'],
                        ['Starting a Small Business', '#3a5a3a', '#f0e8d0'], ['The Buddha\'s Words', '#6a4a2a', '#f0dca0'], ['Singapore Street Directory', '#c8a83a', '#2a2a2a'],
                        ['Night Market Recipes', '#5a2a4a', '#f0d8e0'], ['Teach Yourself Thai', '#2a6a7a', '#f0f0e0'], ['Kindness', '#8a6a3a', '#f8f0d8']];
        let z = -0.15;
        const mPages = M({ color: 0xe8e0cc, roughness: 0.9 });
        titles.forEach(([tt, bg, fg], i) => { const h = 0.17 + (i % 4) * 0.018, w = 0.028 + (i % 3) * 0.008;
          /* (CP13, the geometry lens: the spine is the box's +x face, the one toward the room — at −x it faced the wall; and
             its cover and pages one material each, so a book is four draws, not six) */
          const mCov = M({ color: bg, roughness: 0.8 });
          const mats6 = [M({ map: tex(makeSpineT(THREE, cnv, tt, bg, fg)), roughness: 0.8 }), mCov, mPages, mPages, mCov, mCov];
          const bk = new THREE.Mesh(mergeGroups(new THREE.BoxGeometry(0.16, h, w), mats6), mats6); bk.position.set(x0 + 0.12, 1.613 + h / 2, z + w / 2); R.add(bk);
          z += w + 0.004; }); }
      since(n0);
      thai('buddha', x0 + 0.14, 1.613, 0.6, { s: 0.22, parent: R, cast: false, ry: Math.PI / 2 });
      /* ---- the WARDROBE against the front wall, between the bed's foot and the door, a backpack leaning on it */
      { const wd = new THREE.Group(); wd.position.set(-0.08, 0, z1 - 0.28); R.add(wd);
        const mW = M({ color: 0xd6cec0, roughness: 0.55 });   // (a light laminate, as HDB wardrobes are: in walnut it was a black slab by night)
        box(0.9, 1.9, 0.54, 0, 0.95, 0, mW, wd, false);
        for (const s of [-1, 1]) { box(0.43, 1.78, 0.012, s * 0.222, 0.97, -0.276, mW, wd, false); box(0.012, 0.14, 0.02, s * 0.02, 1.0, -0.29, mBrass, wd, false); }
        was.push(...wd.children); solids.push(hidBox(0.9, 1.9, 0.54, 0, 0.95, 0, wd));
        /* (v24.2, L5-9: against its FRONT now, at its right end — leant on its side it stood 10 cm into the wardrobe and in the
           door's swing, the leaf passing through its corner; here it is 1.1 m from the hinge) */
        const bp = new THREE.Group(); bp.position.set(0.25, 0, -0.40); bp.rotation.set(0.12, 0.15, 0); wd.add(bp);
        box(0.3, 0.42, 0.16, 0, 0.21, 0, M({ color: 0x2a3a2e, roughness: 0.85 }), bp, false);
        box(0.24, 0.18, 0.05, 0, 0.16, -0.1, M({ color: 0x24302a, roughness: 0.85 }), bp, false); }
      /* ---- the CEILING FAN (the kit's), turning; the AIRCON high over the door, its louvre swinging, its blue LED */
      /* (the kit's fan is 2.40 m across and 1.22 m from its blades to the top of its rod, its origin under the blades —
         measured off the file; at 0.5 it spans 1.2 m, a bedroom's size, and its pivot stands 0.42 m under the ceiling so
         the blades turn at 2.28 m, the rest of its rod going up through the ceiling's canopy) */
      { const fp = new THREE.Group(); fp.position.set(0, H - 0.42, 0.1); R.add(fp);
        thai('ceilfan', 0, 0, 0, { parent: fp, s: 0.5, cast: false, then: (g, m) => { roomLive.fan = m; } });
        cyl(0.07, 0.08, 0.05, 0, H - 0.025, 0.1, mWhite, 16, R); }
      { const acu = new THREE.Group(); acu.position.set(DOOR.x, 2.42, z1 - 0.12); acu.rotation.y = Math.PI; R.add(acu);
        was.push(box(0.84, 0.27, 0.2, 0, 0, 0, mWhite, acu, false));
        /* (CP13, the geometry lens: the group is turned π to face the room, so its FRONT is local +z — the louvre and the
           LED were at local −z, swinging and glowing inside the unit at its back, against the wall) */
        const lv = new THREE.Group(); lv.position.set(0, -0.12, 0.09); acu.add(lv);
        box(0.74, 0.008, 0.06, 0, 0, 0.03, M({ color: 0xd8d8d2, roughness: 0.5 }), lv, false); roomLive.louvre = lv;
        const led = new THREE.Mesh(new THREE.CircleGeometry(0.005, 10), B({ color: 0x4aa8ff, toneMapped: false })); led.position.set(0.34, -0.06, 0.101); acu.add(led);
        glowP(0.05, 0.05, 0x4aa8ff, 0.5, DOOR.x - 0.34, 2.36, z1 - 0.225, 0, Math.PI); }
      /* ---- by the door: a switch and a power socket; the slippers; the laundry basket in the bed's foot corner; a
         small bin under the desk; a cable along the skirting */
      n0 = here();
      { const pl = M({ color: 0xf2f0ea, roughness: 0.5 });
        /* (v24.2, L5-9: in the 11 cm of wall between the wardrobe's side, x 0.37, and the door's opening, 0.48 — at dL − 0.12
           five of the switch's 8 cm and its toggle were inside the wardrobe) */
        box(0.08, 0.12, 0.012, dL - 0.055, 1.3, z1 - 0.006, pl, R, false); box(0.02, 0.04, 0.006, dL - 0.055, 1.3, z1 - 0.014, mWhite, R, false);
        box(0.09, 0.09, 0.012, dL - 0.055, 0.3, z1 - 0.006, pl, R, false);
        box(0.09, 0.09, 0.012, 0.32, 0.3, z0 + 0.006, pl, R, false);
        since(n0); const cab = cyl(0.004, 0.004, 1.1, -0.25, 0.012, z0 + 0.03, mDark, 6, R); cab.rotation.z = Math.PI / 2; }
      parseOnce('slipper').then(({ scene: sc }) => {
        if (!alive) return;
        let src = null; sc.traverse(o => { if (o.isMesh && !src) src = o; });
        if (!src) return;
        src.geometry.computeBoundingBox();
        const bb = src.geometry.boundingBox, len = Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z), k = 0.27 / len;
        for (const [dx, ry] of [[-0.07, 0.15], [0.07, -0.1]]) {
          const m = new THREE.Mesh(src.geometry, src.material.clone()); m.material.color.multiply(new THREE.Color(0x3a4a7a)); owned.push({ dispose: () => m.material.dispose() });
          m.scale.setScalar(k); m.position.set(-0.24 + dx, -bb.min.y * k, z1 - 0.70); m.rotation.y = Math.PI + ry; R.add(m);   // (v24.2, L5-9: before the wardrobe's left door — at z1 − 0.3 both were INSIDE it, never seen)
        }
      }).catch(e => { console.warn('e3c5: slippers not placed', e); ctx.loadFail && ctx.loadFail('slipper', e); });
      // (tucked in the corner past the bed's foot, which ends at z 1.4: the corner is 0.4 deep)
      { const lb = new THREE.Group(); lb.position.set(x0 + 0.22, 0, z1 - 0.2); R.add(lb);
        const mb = M({ color: 0xc8b890, roughness: 0.9 });
        cyl(0.17, 0.15, 0.38, 0, 0.19, 0, mb, 16, lb);
        box(0.26, 0.05, 0.2, 0, 0.395, 0, M({ map: tex(makeWeaveT(THREE, cnv, '#8a3a2a', 5233)), roughness: 0.95 }), lb, false).rotation.y = 0.5;
        was.push(...lb.children); solids.push(hidBox(0.36, 0.42, 0.36, 0, 0.21, 0, lb)); }
      cyl(0.11, 0.09, 0.26, -0.78, 0.13, -1.58, M({ color: 0x3a3e46, roughness: 0.6 }), 14, R);
      /* ---- THE DOOR, shut, on its hinge (it opens in the home film), its towel and cap on the hook; behind it the flat's
         dark corridor and, far off, the living room's TV */
      { const hg = new THREE.Group(); hg.position.set(dR - 0.01, 0, z1 - 0.025); R.add(hg); roomLive.door = hg;
        box(DOOR.w - 0.02, DOOR.h, 0.04, -(DOOR.w - 0.02) / 2, DOOR.h / 2, 0, mWood, hg, false);
        box(0.1, 0.02, 0.03, -(DOOR.w - 0.06), 1.0, -0.035, M({ color: 0xb8b4a8, roughness: 0.3, metalness: 0.8 }), hg, false);
        box(0.04, 0.03, 0.04, -0.42, 1.78, -0.04, mSteel, hg, false);
        const tw = box(0.26, 0.5, 0.025, -0.42, 1.52, -0.05, M({ map: tex(makeWeaveT(THREE, cnv, '#c87a3a', 5237)), roughness: 0.95 }), hg, false); tw.rotation.z = 0.04;
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M({ color: 0x1e2a4a, roughness: 0.8 }));
        cap.position.set(-0.42, 1.74, -0.12); cap.scale.set(1, 0.6, 1); cap.rotation.x = -1.2; hg.add(cap);
        const cg = new THREE.Group(); cg.position.set(DOOR.x, 0, z1); R.add(cg); roomLive.corridor = cg;
        const mC = M({ color: 0x3a3c40, roughness: 0.9 });
        /* (CP13, the geometry lens: begun 6 mm behind the door wall — at 0 their ends lay IN the room's wall plane, facing
           the room, and the left wall's and the ceiling's ends flickered through it as dark stripes) */
        box(1.6, 0.01, 4.194, 0, 0.005, 2.103, mC, cg, false); box(0.05, 2.6, 4.194, -0.8, 1.3, 2.103, mC, cg, false); box(0.05, 2.6, 4.194, 0.8, 1.3, 2.103, mC, cg, false);
        box(1.6, 0.05, 4.194, 0, 2.6, 2.103, mC, cg, false); box(1.6, 2.6, 0.05, 0, 1.3, 4.2, mC, cg, false);
        /* the wall round his door seen FROM the corridor (CP13, by photograph: the front wall's pieces face into the room
           only, so the home film's two shots from the corridor saw through them — the room's fan over the door, the
           wardrobe's back and the light switch floating beside it): its outer face across the corridor's width, either
           side of the doorway and over it up to the corridor's ceiling, 3 mm out on the corridor's side */
        for (const [w, h, x, y] of [[0.8 - DOOR.w / 2, 2.6, -(0.8 + DOOR.w / 2) / 2, 1.3], [0.8 - DOOR.w / 2, 2.6, (0.8 + DOOR.w / 2) / 2, 1.3],
                                    [DOOR.w, 2.6 - DOOR.h, 0, (DOOR.h + 2.6) / 2]]) {
          const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mC); o.position.set(x, y, 0.003); cg.add(o);
        }
        roomLive.tvGlow = glowP(1.2, 1.4, 0x6a8ad8, 0.25, DOOR.x + 0.2, 1.2, z1 + 4.15, 0, Math.PI); }
      /* ---- the ceiling's lamp (chapter 4's), off but for HARSH; its light painted on the ceiling and the floor */
      roomLive.ceilLamp = cyl(0.18, 0.2, 0.06, 0, H - 0.03, 0.1, M({ color: 0xeceae4, roughness: 0.6, emissive: 0xfff8ec, emissiveIntensity: 0 }), 24, R);
      roomLive.ceilGlow.push(glowP(2.6, 2.6, 0xf4f6ff, 0.35, 0, H - 0.012, 0.1, Math.PI / 2));
      roomLive.ceilGlow.push(glowP(3.0, 3.2, 0xf4f6ff, 0.22, 0, 0.014, 0.1, -Math.PI / 2));
      for (const g of roomLive.ceilGlow) g.visible = false;
      buildAltar();
      hisRoom(was);
    }
    /* HIS ROOM AS SUCH A BEDROOM OF OURS REALLY IS (2 Jan 2027, Chad's R391 "I still dont see a big enough visual upgrade you promised", R392, R344, R346). Modelled whole from photographs (masters/up/e3c5/room/room.py), one model for chapter 4's end and for this chapter: its walls under the beam, the boards of its floor, the window's three casements behind their bars,
       the desk with its drawers, his laptop and his lamp, the bed half thrown back, the shelf with his nine books, the wardrobe, the air-conditioner and its trunking. Every wall, opening, pane, bed and desk stands where his stood; what stood for each is laid aside, never taken out, and comes back if the file never lands. What moves in his films stays his: the
       desk's top drawer, the chair, the cartons, the door, the curtain, the clocks, his board and its papers, the altar and the three. Its light was followed once for each of its three lamps apart: his desk lamp, the sky in the window, the lamp on the ceiling; each hour of his (LOOKS) turns them, and they ease as his do */
    const CORK = { dusk: 1, night: 0.4 };      // (how bright the living room's lamp leaves the corridor in his film's two evenings)
    function hisRoom(was) {
      const P = ctx.props; if (!P || !P.place || !(P.has && P.has('ph_hisrm'))) return;
      const K = 'ph_hisrm', all = (c) => ['a', 'b'].map(q => K + q + c);
      P.place(worldR, K, { paints: { wall: [1.0, 1.17, 1.32], ceil: [0.50, 0.60, 0.68], beam: [0.72, 0.80, 0.95], wood: [0.58, 0.38, 0.32], woodk: [0.56, 0.38, 0.30], floor: [1.30, 0.94, 0.46], 'bds:sheet001': [2.2, 1.7, 1.3], 'bdd:duvet': [6.0, 5.0, 2.4] }      /* (each paint brought to his own pictures of this room, 49 moments of them, tools/place/paintfit.py: his walls are blue-grey, his wood nearly black, his floor red-brown; R360) */, light: all(''), mix: all('m'), shade: K + 's', env: K + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.4, film: 1.25, who: 0.62, lamp: 1, even: 0.82, boxes: [[[ROOM.x0, -0.01, ROOM.z0], [ROOM.x1, ROOM.H, ROOM.z1], [0.35, 1.25, 0.25]]], with: () => was, then: (g, U) => {
        roomLive.ceilGlow.length = 0;
        roomLive.real = (k) => { const pw = roomLive.playW || 0, S = (k.sky || ROOMSKY.NIGHT).map(v => v * (1 - 0.56 * pw))      /* (playW, 2 Jan 2027: his films were measured shot by shot and none of them stands before the bed's wall, which faces the window; he who walks about the room does, and it stood there at twice the brightness of his own picture of it. In play the window gives less and his lamp more, and it eases over as the film hands the room to the player) */, d = [0.94, 0.80, 0.70].map(v => v * k.lamp * ROOMK.desk * (1 + 0.55 * pw))      /* (his lamp's own white: at a bulb's yellow the whole evening had gone warm, and his room is blue and grey: measured at 26 moments beside his own, R360) */, c = [1, 0.97, 0.9].map((v, i) => v * k.ceil * ROOMK.ceil + S[i] * 0.07 * (roomLive.wallUp || 1)), pg = [d, S, c], lum = (S[0] + S[1] + S[2]) / 3 * 0.25 + k.lamp * 0.10 + k.ceil * 0.35;
          U.lamps({ pages: [pg, pg], back: [[lum + S[0] * 0.1, lum + S[1] * 0.1, lum + S[2] * 0.1]], lit: { desk: Math.max(0.02, k.lamp), ceil: Math.max(0.02, k.ceil) } }); };
        roomLive.real(roomLive.lookK); roomLive.realU = U; } });
      /* THE CORRIDOR OUTSIDE HIS DOOR (2 Jan 2027, Chad's R440, with two shots of this film circled: "What's with the black missing things"): he comes in from there twice, and the wall beside the door and the outside of the door itself were as good as black in his own game and wholly black in mine. Both are there now as in such a flat: the painted wall with its skirting, the
         lining, the switch, the floor's boards, and his door's own outside, flush wood with its two panels and its lever, which hangs on his leaf and turns with it; what lights them is the living room's lamp behind the lens, full at dusk, turned down at ten at night. His own corridor is laid aside, never taken out */
      if (P.has('ph_hiscor')) P.place(worldR, 'ph_hiscor', { light: ['ph_hiscora'], shade: 'ph_hiscors', env: 'ph_hiscorenv', hours: true, sun: [0, 1, 0], power: 0.0001, top: 2.4, film: 1.25, who: 0.62, lamp: 1, boxes: [[[DOOR.x - 0.775, -0.01, ROOM.z1], [DOOR.x + 0.775, 2.575, ROOM.z1 + 4.2], [DOOR.x, 1.3, 3.4]]], with: () => [...roomLive.corridor.children], then: (g, U) => {
        const hg = roomLive.door, y = hg.rotation.y, leaf = []; g.traverse(q => { if (q.isMesh && /^place:(cdoor|cdoorm|steel)$/.test(q.name)) leaf.push(q); }); hg.rotation.y = 0; hg.updateMatrixWorld(true); for (const q of leaf) { hg.attach(q); q.matrixAutoUpdate = false; } hg.rotation.y = y; hg.updateMatrixWorld(true);
        roomLive.corHour = () => { const c = /^DUSK/.test(roomLive.lookName || '') ? CORK.dusk : CORK.night; if (c !== roomLive.corK) { roomLive.corK = c; U.hour({ amb: [c, c, c], sun: 0 }); } }; U.follow = roomLive.corHour; roomLive.corHour(); } });
    }

    /* THE ALTAR under the window (§4.1 1): a low cabinet in dark lacquer with two doors and their brass pulls, a carved
       apron (a drawn kanok, gold on red); a red runner with a gold border falling over its front edge; a single
       red-and-gold riser at the back, where the three stand (placed with their scans). Before each of them on the
       runner: a small cup of plain water, his drink's place (empty until play fills it), a small bowl of sand for his
       one stick, a saucer of sweets, and his toy on the riser beside him; a jasmine-and-marigold garland across the
       three; a water jug at the near end; at the far end the MUSIC BOX (a wooden box, a brass key, a hinged lid on a
       comb and a drum, a drawn inlay) and the owner's CARD propped against it. Before it on the floor, the mat. No
       candles. No lamp. */
    function buildAltar() {
      const R = worldR, A = ALTAR, cx = (A.x0 + A.x1) / 2, cz = (A.z0 + A.z1) / 2, L = A.z1 - A.z0, Dp = A.x1 - A.x0;
      const mL = M({ color: 0x4a1a10, roughness: 0.32, metalness: 0.1 });
      box(Dp, A.top - 0.06, L, cx, (A.top - 0.06) / 2 + 0.06, cz, mL, R, false);
      box(Dp - 0.04, 0.06, L - 0.04, cx, 0.03, cz, M({ color: 0x1a0805, roughness: 0.5 }), R, false);                         // its plinth
      solids.push(hidBox(Dp, A.top, L, cx, A.top / 2, cz, R));
      const mBrass = M({ color: 0xc8a050, roughness: 0.3, metalness: 0.85 });
      /* its front, top to bottom: the runner's fall over the edge (0.58–0.70), the carved apron under it (0.47–0.56), the
         two doors (0.08–0.45) — three bands at three heights, so no two are drawn on one plane (the first had the fall
         and the apron sharing it, the kanok flickering through the cloth) */
      for (const s of [-1, 1]) {                                                                                              // two doors and their pulls
        box(0.012, 0.37, L / 2 - 0.06, A.x0 - 0.004, 0.265, cz + s * (L / 4), M({ color: 0x5a1c10, roughness: 0.3 }), R, false);
        box(0.02, 0.06, 0.012, A.x0 - 0.014, 0.36, cz + s * 0.05, mBrass, R, false);
      }
      { const ap = new THREE.Mesh(new THREE.PlaneGeometry(L, 0.09), M({ map: tex(makeKanokT(THREE, cnv)), roughness: 0.5 }));   // the carved apron
        ap.material.map.repeat.set(L / 1.0, 1); ap.position.set(A.x0 - 0.006, 0.515, cz); ap.rotation.y = -Math.PI / 2; R.add(ap); }
      { const tR = tex(makeRunnerT(THREE, cnv)), mR = M({ map: tR, roughness: 0.75 });                                         // the runner, over the front edge
        box(Dp - 0.05, 0.004, L * 0.72, cx + 0.02, A.top + 0.002, cz, mR, R, false);
        const fall = new THREE.Mesh(new THREE.PlaneGeometry(L * 0.72, 0.12), mR); fall.position.set(A.x0 - 0.008, A.top - 0.06, cz); fall.rotation.y = -Math.PI / 2; fall.renderOrder = 1; R.add(fall); }
      const RX = RISER.x, RY = A.top + 0.006, RL = RISER.z1 - RISER.z0, RZ = (RISER.z0 + RISER.z1) / 2;                       // the riser
      box(RISER.d, A.riser, RL, RX, RY + A.riser / 2, RZ, M({ color: 0x8e1d14, roughness: 0.5 }), R, false);
      box(RISER.d + 0.005, 0.012, RL + 0.01, RX, RY + A.riser - 0.004, RZ, M({ color: 0xd4a23c, roughness: 0.3, metalness: 0.6 }), R, false);
      const top = RY + A.riser;
      const mCup = M({ color: 0xe8eef2, roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.55 });
      const mWater = B({ color: 0x8ab0c8, transparent: true, opacity: 0.55 });
      const mSand = M({ color: 0xcab48a, roughness: 0.95 }), mBowl = M({ color: 0x7a4a2a, roughness: 0.6, side: THREE.DoubleSide });
      let BOWL_GEO = null;
      const mSaucer = M({ color: 0xf2eee4, roughness: 0.3 });
      const SWEET = [0xd83a3a, 0xf2c23a, 0x3ab06a, 0xe87ab0];
      for (let i = 0; i < 3; i++) {
        const z = ALTAR_Z[i];
        // his cup of plain water (§2.2 10): the jug fills it every night
        const cup = cyl(0.022, 0.019, 0.05, ROW.back, A.top + 0.03, z - 0.06, mCup, 14, R); cup.castShadow = false;
        const wt = new THREE.Mesh(new THREE.CircleGeometry(0.02, 14), mWater); wt.rotation.x = -Math.PI / 2; wt.position.set(ROW.back, A.top + 0.047, z - 0.06); R.add(wt);
        roomLive.cups.push({ cup, water: wt });
        // his drink's place (empty until play fills it, CP6)
        roomLive.drinkAt.push(new THREE.Vector3(ROW.back, A.top + 0.005, z + 0.06));
        // his bowl of sand, for ONE stick
        /* (CP13, the films' vision review: a tapered cylinder read as a cupcake case in the close inserts — a turned bowl,
           its belly round and its lip rolled; its origin at its foot, so the rattle's y0 is the altar's top) */
        const bw = new THREE.Mesh(BOWL_GEO || (BOWL_GEO = new THREE.LatheGeometry([[0, 0.002], [0.017, 0.002], [0.02, 0.004], [0.026, 0.011], [0.0305, 0.021],
          [0.0325, 0.03], [0.033, 0.0355], [0.0315, 0.037], [0.0295, 0.0355], [0.029, 0.033]].map(([a, b]) => new THREE.Vector2(a, b)), 28)), mBowl);
        bw.position.set(ROW.mid, A.top, z); bw.castShadow = !LOW; bw.receiveShadow = true; R.add(bw);
        cyl(0.029, 0.029, 0.004, ROW.mid, A.top + 0.034, z, mSand, 16, R);
        roomLive.bowls.push(bw);
        /* a saucer of sweets, at the front, and his toy beside it — the little one's the other way round (CP13, the play's
           photographs: from the mat his pinwheel stood exactly on the line to the music box's key, its stick through the
           wind's ring; the low saucer there hides nothing — and 2 cm further over, where its blades clear ending C's last
           toy packet, z 0.705–0.775) */
        const side = i === 2 ? -1 : 1;
        cyl(0.035, 0.03, 0.008, ROW.front, A.top + 0.004, z - 0.075 * side, mSaucer, 18, R);
        for (let k = 0; k < 3; k++) { const sw = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), M({ color: SWEET[(i + k) % 4], roughness: 0.3 }));
          sw.position.set(ROW.front + (k - 1) * 0.012, A.top + 0.014, z - 0.075 * side + (k % 2) * 0.01); R.add(sw); }
        const toy = new THREE.Group(); toy.position.set(ROW.front, A.top + 0.002, z + (side > 0 ? 0.075 : -0.095)); R.add(toy); roomLive.toys.push(toy);
        if (i === 0) {           // the tin car, red
          /* (CP13, the films' vision review: two boxes on four discs read as a blockout beside the scans — a little car's
             side, its hood, cabin and boot, extruded with a rounded edge, its windows, its wheels with bright hubs; its
             length along z, as the box's was) */
          const sh = new THREE.Shape();
          sh.moveTo(-0.032, 0.008); sh.lineTo(-0.032, 0.021); sh.quadraticCurveTo(-0.031, 0.024, -0.025, 0.025); sh.lineTo(-0.018, 0.026);
          sh.quadraticCurveTo(-0.014, 0.037, -0.006, 0.0375); sh.lineTo(0.006, 0.0375); sh.quadraticCurveTo(0.012, 0.036, 0.016, 0.026);
          sh.lineTo(0.028, 0.024); sh.quadraticCurveTo(0.032, 0.023, 0.032, 0.019); sh.lineTo(0.032, 0.008); sh.lineTo(-0.032, 0.008);
          const cg = new THREE.ExtrudeGeometry(sh, { depth: 0.024, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.0015, bevelSegments: 2, curveSegments: 6 });
          cg.translate(0, 0, -0.012);
          const body = new THREE.Mesh(cg, M({ color: 0xc8281c, roughness: 0.3, metalness: 0.6 })); body.rotation.y = Math.PI / 2; toy.add(body);
          const win = new THREE.Shape(); win.moveTo(-0.0165, 0.0265); win.quadraticCurveTo(-0.013, 0.035, -0.006, 0.0355); win.lineTo(0.006, 0.0355);
          win.quadraticCurveTo(0.011, 0.034, 0.0145, 0.0265); win.lineTo(-0.0165, 0.0265);
          const wg = new THREE.ShapeGeometry(win), mWin = M({ color: 0x9ac8e8, roughness: 0.15, metalness: 0.3, side: THREE.DoubleSide });
          for (const sx of [-1, 1]) { const wm = new THREE.Mesh(wg, mWin); wm.rotation.y = Math.PI / 2; wm.position.x = sx * 0.0141; toy.add(wm); }
          const mHub = M({ color: 0xd8d8d0, roughness: 0.25, metalness: 0.85 });
          for (const [dz, dx] of [[-0.02, -0.0145], [-0.02, 0.0145], [0.02, -0.0145], [0.02, 0.0145]]) {
            const w = cyl(0.0085, 0.0085, 0.006, dx, 0.0085, dz, mL, 16, toy); w.rotation.z = Math.PI / 2;
            const hb = cyl(0.0042, 0.0042, 0.0065, dx + Math.sign(dx) * 0.0004, 0.0085, dz, mHub, 12, toy); hb.rotation.z = Math.PI / 2; }
        } else if (i === 1) {    // the rubber ball, a stripe round it
          const b = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), M({ color: 0x2a7ac8, roughness: 0.6 })); b.position.y = 0.022; toy.add(b);
          const st = new THREE.Mesh(new THREE.TorusGeometry(0.0222, 0.004, 6, 24), M({ color: 0xf2d23a, roughness: 0.6 })); st.position.y = 0.022; st.rotation.x = 0.4; toy.add(st);
        } else {                 // the paper pinwheel
          cyl(0.0025, 0.0025, 0.12, 0, 0.06, 0, M({ color: 0xd8c8a0, roughness: 0.8 }), 6, toy);
          const pw = new THREE.Group(); pw.position.set(-0.004, 0.115, 0); pw.rotation.y = -Math.PI / 2; toy.add(pw); roomLive.pinwheel = pw;
          const cols = [0xd83a5a, 0x3a8ad8, 0xf2c23a, 0x5ab06a];
          for (let k = 0; k < 4; k++) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.03, 0.002); sh.lineTo(0.004, 0.026); sh.lineTo(0, 0);
            const bl = new THREE.Mesh(new THREE.ShapeGeometry(sh), M({ color: cols[k], roughness: 0.8, side: THREE.DoubleSide })); bl.rotation.z = k * Math.PI / 2; pw.add(bl); }
        }
        // his EMBER (the stick's glowing tip, CP6 lights it): an emissive point and its glow, hidden until then
        const em = new THREE.Group(); em.position.set(ROW.mid, A.top + 0.19, z); em.visible = false; R.add(em);   // (the stick's tip: CP13 lowered it 1 cm into its sand)
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 8, 6), B({ color: 0xff8a3a, toneMapped: false })); em.add(dot);
        const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: tGlow, color: 0xff7a2a, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
        mats.push(gl.material); gl.scale.setScalar(0.05); em.add(gl);
        roomLive.embers.push(em);
      }
      /* THE GARLANDS. Across the three, a festoon of jasmine and marigold along the riser's face, pinned between them and
         dipping in front of their bases (drawn: a chain of small buds, two instanced meshes); and the kit's hanging
         phuang malai at the cabinet's two front corners. (The kit's garland is a hanging strand, 1.56 m from its tassel to
         its loop — measured off the file — so it hangs; laid across the riser it would stand 20 cm tall in front of
         their faces.) */
      { const pins = [RISER.z0 + 0.02, (ALTAR_Z[0] + ALTAR_Z[1]) / 2, (ALTAR_Z[1] + ALTAR_Z[2]) / 2, RISER.z1 - 0.02], fx = RX - RISER.d / 2 - 0.005, fy = top - 0.012;
        const pts = [];
        for (let s = 0; s < pins.length - 1; s++) {
          const z0 = pins[s], z1 = pins[s + 1], n = Math.round((z1 - z0) / 0.024);
          for (let k = 0; k < n; k++) { const u = k / n, z = z0 + (z1 - z0) * u, dip = 0.034 * Math.sin(Math.PI * u);
            pts.push([fx - 0.004 * Math.sin(Math.PI * u), fy - dip, z, k % 3 === 1]); }
        }
        pts.push([fx, fy, pins[pins.length - 1], true]);
        const jas = pts.filter(q => !q[3]), mar = pts.filter(q => q[3]);
        const mJas = M({ color: 0xf4f0e2, roughness: 0.7 }), mMar = M({ color: 0xf08a1a, roughness: 0.75 });
        const gJ = new THREE.SphereGeometry(0.0075, 8, 6), gM = new THREE.SphereGeometry(0.0125, 10, 8);
        const iJ = new THREE.InstancedMesh(gJ, mJas, jas.length), iM = new THREE.InstancedMesh(gM, mMar, mar.length);
        const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(1, 0.8, 1), _p = new THREE.Vector3();
        jas.forEach((q, i) => iJ.setMatrixAt(i, _m.compose(_p.set(q[0], q[1], q[2]), _q, _s.set(1, 1.25, 1))));
        mar.forEach((q, i) => iM.setMatrixAt(i, _m.compose(_p.set(q[0], q[1], q[2]), _q, _s.set(1, 0.8, 1))));
        for (const im of [iJ, iM]) { im.castShadow = false; im.receiveShadow = true; im.computeBoundingSphere(); R.add(im); }
        // a tassel of three marigolds at each pin
        for (const z of pins) for (let k = 0; k < 3; k++) { const t = new THREE.Mesh(gM, mMar); t.position.set(fx + 0.004, fy - 0.022 - k * 0.022, z); t.scale.set(0.8, 0.7, 0.8); R.add(t); } }
      // (on the cabinet's two END faces, where they frame it from the door and the bed and stay out of the mat's view)
      for (const s of [-1, 1]) thai('garland', A.x0 + 0.16, A.top - 1.556 * 0.32, s < 0 ? A.z0 - 0.052 : A.z1 + 0.052, { parent: R, s: 0.32, cast: false });
      // the water jug, at the near end
      { const j = new THREE.Group(); j.position.set(ROW.mid, A.top, A.z0 + 0.08); R.add(j); roomLive.jug = j;
        const mJ = M({ color: 0xa8c4cc, roughness: 0.1, metalness: 0.05, transparent: true, opacity: 0.6 });
        /* (CP13, the films' vision review: 18 sides and six points read as a faceted cone — a smooth pitcher now, its belly,
           its waist and its flared lip, and a fuller handle) */
        const body = new THREE.Mesh(new THREE.LatheGeometry([[0.0, 0], [0.03, 0], [0.035, 0.003], [0.039, 0.016], [0.041, 0.034], [0.04, 0.052],
          [0.035, 0.07], [0.027, 0.088], [0.0235, 0.1], [0.0245, 0.109], [0.028, 0.116], [0.0295, 0.118]].map(([a, b]) => new THREE.Vector2(a, b)), 36), mJ);
        j.add(body);
        const hd = new THREE.Mesh(new THREE.TorusGeometry(0.026, 0.0045, 8, 20, Math.PI), mJ); hd.position.set(0, 0.07, -0.04); hd.rotation.set(0, Math.PI / 2, Math.PI / 2); j.add(hd);
        const wl = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.033, 0.05, 16), B({ color: 0x8ab0c8, transparent: true, opacity: 0.4 })); wl.position.y = 0.03; j.add(wl); }
      // THE MUSIC BOX at the far end, its lid shut; the card against it
      /* (its key on the end toward the mat — CP13, the play's vision review: on the far end it was hidden behind the box from
         the mat, and the wind's ring was drawn over the owner's card) */
      { const MB = makeMusicBox(R, -1), mb = MB.group;                   // (CP5: one builder for this box and the owner's)
        mb.position.set(1.30, A.top, (RISER.z1 + A.z1) / 2); mb.rotation.y = -Math.PI / 2;   // past the riser's end, its front to the mat
        roomLive.box = mb; roomLive.boxLid = MB.lid; roomLive.boxKey = MB.key; roomLive.boxDrum = MB.drum; }
      { const cd = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.098), M({ map: tCard(), roughness: 0.9 }));
        cd.position.set(1.23, A.top + 0.048, (RISER.z1 + A.z1) / 2); cd.rotation.set(0, -Math.PI / 2, 0, 'YXZ'); cd.rotateX(-0.22); R.add(cd); roomLive.card = cd; }
      // the mat before it, where he sits (the kit's rug)
      roomLive.mat = thai('rug', MAT.x, 0.002, MAT.z, { parent: R, fit: 0.95, cast: false, ry: Math.PI / 2 });
    }

