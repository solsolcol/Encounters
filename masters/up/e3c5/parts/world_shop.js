    /* ============================================== WORLD S · THE OWNER'S SHOP, AT CLOSING TIME (CP5)
       Since rev 4 the three come from the Golden Mile owner (§4.1b): his shop — chapter 3's World A as chapter 4 copied
       it for its World H (e3c4.js, buildWorldH, at v22.5) — COPIED again by its own code (a chapter never imports
       another), under World S's group at x +250, at CLOSING TIME: no staff and no customers (nobody is built), the
       radio off, the candles unlit, the Luang Phu Tim's stand on his counter empty, half the shop's panels and the
       corridor's tubes off, every neighbour's shutter down, the clock at ten past seven. Everything between here and
       the return is chapter 4's, line for line and with its own comments, unless a comment says (World S: ...). */
    function buildShop() {
      const world = worldS;                                // (chapter 3's World A stood at the origin; chapter 4's World H and this one at x +250)
      /* ------------------------------------------------------------- the map
         WORLD A, THE SHOP: inner faces x -4.5…4.5, z -7 (the altar's wall) … 0
         (the glass front onto the mall), a 2.9 m T-bar ceiling. Glass counters
         down both sides — the staff's on the left, the OWNER's on the right
         with the LP Tim in its own case on top — wall cabinets of framed
         amulets behind the left, the old masters' photographs behind the
         right, the altar against the back wall. The mall's corridor runs past
         the glass, z 0…5. (World S: the shrine's origin, the celebration's mats,
         the monk's and the staff man's places are chapter 4's and are not here.) */
      const SHOP = { x0: -4.5, x1: 4.5, z0: -7.0, z1: 0.0, H: 2.9 };
      const MALL = { x0: -14, x1: 14, z0: 0.0, z1: 5.0, H: 3.6 };
      const DOOR = { x0: -0.62, x1: 0.62, h: 2.25 };       // the glass double door (shut in play)
      const LCNT = { x0: -3.5, x1: -2.9, z0: -0.9, z1: -4.1, top: 1.0 };   // the staff's counter, its glass face to +x
      const RCNT = { x0: 2.9, x1: 3.5, z0: -1.0, z1: -3.9, top: 1.0 };     // the OWNER's counter, its face to -x
      const ALTAR = { x: 0, z: -6.65, w: 2.3, d: 0.70, h: 0.92 };         // the altar cabinet, its back to the wall (v21.8: 0.70 deep, the statue row's own depth)
      const STEP = { w: 1.5, d: 0.24, h: 0.6, z: ALTAR.z + ALTAR.d / 2 + 0.12 };   // v21.8: the offerings' step before the cabinet
      const OWN = { x: 3.98, z: -2.45 };                   // the owner, behind his counter
      const LPT = { x: 3.1, z: -2.0 };                     // the LP Tim's case on the owner's counter
      const MSTR = { y0: 1.90, h: 0.50, z: -2.5 };           // v21.9: the old masters' one row on the owner's wall (its lowest edge, its height, its middle)
      const CLOCK = { x: 0, y: 2.56, z: -0.06 };           // over the door, inside, facing the shop

      /* ----------------------------------------------------------- materials */
      const tileTex = tex(makeShopTiles(THREE, cnv)); tileTex.repeat.set((SHOP.x1 - SHOP.x0) / 1.2, (SHOP.z1 - SHOP.z0) / 1.2);
      const terrTex = tex(makeTerrazzo(THREE, cnv)); terrTex.repeat.set((MALL.x1 - MALL.x0) / 1.2, (MALL.z1 - MALL.z0) / 1.2);
      const ceilTex = tex(makeCeilGrid(THREE, cnv)); ceilTex.repeat.set((SHOP.x1 - SHOP.x0) / 1.2, (SHOP.z1 - SHOP.z0) / 1.2);
      const mallCeilTex = tex(makeCeilGrid(THREE, cnv)); mallCeilTex.repeat.set((MALL.x1 - MALL.x0) / 1.2, (MALL.z1 - MALL.z0) / 1.2);
      const matFloor  = new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.32, metalness: 0.05 });
      const matTerr   = new THREE.MeshStandardMaterial({ map: terrTex, roughness: 0.45, metalness: 0.04 });
      const matCeil   = new THREE.MeshStandardMaterial({ map: ceilTex, roughness: 0.95 });
      const matMallCeil = new THREE.MeshStandardMaterial({ map: mallCeilTex, roughness: 0.95 });
      const matWall   = new THREE.MeshStandardMaterial({ color: 0xf1ece2, roughness: 0.92 });
      const matWallB  = new THREE.MeshStandardMaterial({ color: 0xe6dccb, roughness: 0.92 });   // the mall's
      const matDark   = new THREE.MeshStandardMaterial({ color: 0x15100e, roughness: 0.8 });
      const matRed    = new THREE.MeshStandardMaterial({ color: 0x8e1d14, roughness: 0.42 });
      const matRedD   = new THREE.MeshStandardMaterial({ color: 0x5a1009, roughness: 0.55 });
      const matGold   = new THREE.MeshStandardMaterial({ color: 0xd9a63c, roughness: 0.3, metalness: 0.55, emissive: 0x3a2406, emissiveIntensity: 0.6 });
      const matWood   = new THREE.MeshStandardMaterial({ color: 0x3e2414, roughness: 0.5 });
      const matWoodL  = new THREE.MeshStandardMaterial({ color: 0x8a5a34, roughness: 0.55 });
      const matSteel  = new THREE.MeshStandardMaterial({ color: 0xb8bcc2, roughness: 0.3, metalness: 0.7 });
      /* the shutters' roller boxes, painted steel: in polished steel they mirrored the sky's environment and read as a
         glowing lavender strip across the top of every shutter (VB-7) */
      const matBoxSteel = new THREE.MeshStandardMaterial({ color: 0x5c6066, roughness: 0.62, metalness: 0.3 });
      const matAlu    = new THREE.MeshStandardMaterial({ color: 0xc9ccd0, roughness: 0.35, metalness: 0.6 });
      const matChrome = new THREE.MeshStandardMaterial({ color: 0xe8ecf0, roughness: 0.12, metalness: 0.9 });
      const matCream  = new THREE.MeshStandardMaterial({ color: 0xe9dfc8, roughness: 0.9 });
      const matBlack  = new THREE.MeshStandardMaterial({ color: 0x1a1a1c, roughness: 0.45 });
      const matWhite  = new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.6 });
      const matProxy  = new THREE.MeshStandardMaterial({ color: 0x8d7a66, roughness: 0.9 });
      const matGlass  = new THREE.MeshStandardMaterial({ color: 0xd8e6ee, roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.13,
                                                          depthWrite: false, side: THREE.DoubleSide });
      const matGlassS = new THREE.MeshStandardMaterial({ color: 0xe8f0f4, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.22,
                                                          depthWrite: false, side: THREE.DoubleSide });   // a shelf's, seen edge-on
      const matPanel  = new THREE.MeshBasicMaterial({ color: 0xf6f8ff });                                 // an LED ceiling panel
      const matTube   = new THREE.MeshBasicMaterial({ color: 0xeef4ff });
      const matLED    = new THREE.MeshBasicMaterial({ color: 0xfff4e0 });
      const matFlame  = new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending });

      const shopG = new THREE.Group(); world.add(shopG);      // WORLD A
      const doorLeaves = [];                                  // (World H: the shop door's two leaves, which open)
      let grocerShutter = null;                               // (CP9: the grocer's own roller shutter, which the opening film rolls down)
      const mallG = new THREE.Group(); world.add(mallG);      // the corridor past the glass
      const box = (w, h, d, x, y, z, mat, parent = world, cast = true) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        m.position.set(x, y, z); m.castShadow = cast && !LOW; m.receiveShadow = true;
        parent.add(m); return m;
      };
      const cyl = (r0, r1, h, x, y, z, mat, seg = 14, parent = world) => {
        const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat);
        m.position.set(x, y, z); m.castShadow = !LOW; m.receiveShadow = true;
        parent.add(m); return m;
      };
      const plane = (w, h, mat, x, y, z, ry = 0, parent = world) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
        m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true;
        parent.add(m); return m;
      };
      const texMat = (t, o = {}) => new THREE.MeshStandardMaterial({ map: tex(t), roughness: 0.8, ...o });
      /* an invisible box that is only a blocker (collision reads it whether it
         is drawn or not) */
      const hidBox = (w, h, d, x, y, z, parent = shopG) => { const m = box(w, h, d, x, y, z, matProxy, parent, false); m.visible = false; return m; };

      /* ============================================== WORLD A · THE SHOP
         ------------------------------------------------- floor, ceiling, walls */
      const shellAt = [];      // (where the old room's own pieces begin and end among the shop's: insideAsItWas lays them aside for the modelled one)
      {
        const W = SHOP.x1 - SHOP.x0, D = SHOP.z1 - SHOP.z0; shellAt.push(shopG.children.length);
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), matFloor);
        fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, (SHOP.z0 + SHOP.z1) / 2); fl.receiveShadow = true; shopG.add(fl);
        const ce = new THREE.Mesh(new THREE.PlaneGeometry(W, D), matCeil);
        ce.rotation.x = Math.PI / 2; ce.position.set(0, SHOP.H, (SHOP.z0 + SHOP.z1) / 2); shopG.add(ce);
        walls.push(box(W + 0.4, SHOP.H, 0.2, 0, SHOP.H / 2, SHOP.z0 - 0.1, matWall, shopG, false));
        walls.push(box(0.2, SHOP.H, D, SHOP.x0 - 0.1, SHOP.H / 2, (SHOP.z0 + SHOP.z1) / 2, matWall, shopG, false));
        walls.push(box(0.2, SHOP.H, D, SHOP.x1 + 0.1, SHOP.H / 2, (SHOP.z0 + SHOP.z1) / 2, matWall, shopG, false));
        // a skirting all round, dark wood
        box(W, 0.1, 0.02, 0, 0.05, SHOP.z0 + 0.01, matWood, shopG, false);
        box(0.02, 0.1, D, SHOP.x0 + 0.01, 0.05, (SHOP.z0 + SHOP.z1) / 2, matWood, shopG, false);
        box(0.02, 0.1, D, SHOP.x1 - 0.01, 0.05, (SHOP.z0 + SHOP.z1) / 2, matWood, shopG, false);
        // six LED panels in the grid and a downlight over each counter's run
        const matPanelOff = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, roughness: 0.6 });   // (World S: closing — half of them off)
        for (const px of [-1.5, 1.5]) for (const pz of [-1.2, -3.0, -4.8]) {
          const p = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 1.2), (px < 0) !== (pz < -2) ? matPanelOff : matPanel);
          p.rotation.x = Math.PI / 2; p.position.set(px, SHOP.H - 0.005, pz); shopG.add(p);
        }
        for (const [dx, dz] of [[-3.2, -1.4], [-3.2, -2.6], [-3.2, -3.8], [3.2, -1.5], [3.2, -2.6], [3.2, -3.6], [0, -6.2]]) {
          const d = new THREE.Mesh(new THREE.CircleGeometry(0.07, 16), matLED);
          d.rotation.x = Math.PI / 2; d.position.set(dx, SHOP.H - 0.006, dz); shopG.add(d);
        }
        // the split air-conditioner over the staff's side, and its trunking
        box(0.95, 0.3, 0.24, -4.36, 2.55, -5.2, matWhite, shopG, false).rotation.y = Math.PI / 2;
        box(0.02, 0.04, 0.6, -4.245, 2.4, -5.2, matDark, shopG, false);   // (v22.3: 5 mm proud of the unit's face, which it fought)
        shellAt.push(shopG.children.length);
      }

      /* ---------------------------------------------------- the glass front
         Aluminium mullions, a transom at the door's head, a solid bulkhead over
         it (the clock hangs there), the door's long chrome pulls and its brass
         bell, the shop's name in gold leaf on the glass. The front is ONE
         blocker the whole width: the door is shut in play. */
      {
        const yT = DOOR.h, bulk = SHOP.H - yT;
        /* (World H: the door OPENS — he runs out through it, the run-out film — so the glass is two side panes and the
           doorway's two leaves, each hung on its outer stile, glass in an aluminium frame with its pull inside and out,
           swinging OUT into the corridor; in play the doorway is shut by an invisible blocker across the whole front, as
           chapter 3's one glass box was) */
        for (const s of [-1, 1]) box(SHOP.x1 - DOOR.x1, SHOP.H, 0.12, s * (DOOR.x1 + SHOP.x1) / 2, SHOP.H / 2, 0.06, matGlass, shopG, false);
        walls.push(hidBox(SHOP.x1 - SHOP.x0, SHOP.H, 0.12, 0, SHOP.H / 2, 0.06));
        for (const s of [-1, 1]) {
          const hinge = new THREE.Group(); hinge.position.set(s * DOOR.x1, 0, 0.06); shopG.add(hinge);
          const w = DOOR.x1 - 0.01, cx = -s * w / 2;                     // from its hinge to the middle, where the two meet
          box(w - 0.08, yT - 0.24, 0.012, cx, 0.18 + (yT - 0.24) / 2, 0, matGlass, hinge, false);
          for (const ex of [0.025, w - 0.025]) box(0.05, yT - 0.02, 0.05, -s * ex, (yT - 0.02) / 2, 0, matAlu, hinge, false);   // the stiles
          box(w, 0.06, 0.05, cx, yT - 0.05, 0, matAlu, hinge, false);   // the head rail
          box(w, 0.18, 0.05, cx, 0.09, 0, matAlu, hinge, false);        // the kick rail
          // its long chrome pull, inside and out, 0.1 m from where the two leaves meet (chapter 3's pulls, carried on the leaf)
          for (const fz of [-0.06, 0.06]) {
            const p = cyl(0.014, 0.014, 0.9, -s * (w - 0.1), 1.05, fz, matChrome, 8, hinge); p.castShadow = false;
            for (const py of [1.48, 0.62]) cyl(0.01, 0.01, 0.06, -s * (w - 0.1), py, fz / 2, matChrome, 6, hinge).rotation.x = Math.PI / 2;
          }
          doorLeaves.push({ hinge, s });
          if (s < 0) {                                                 // the OPEN sign hangs in the left leaf, on its cord
            /* (World S: closing time — he has turned it, so the corridor reads CLOSED and the shop's side OPEN) */
            const openM = texMat(makeSignTxt(THREE, cnv, 'CLOSED  休息', '#8a1a14', '#fff6d0', 3.2), { emissive: 0xffffff, emissiveIntensity: 0.12 });
            openM.emissiveMap = openM.map; plane(0.36, 0.12, openM, 0.62 - 0.3, 1.72, -0.08, 0, hinge);
            plane(0.36, 0.12, texMat(makeSignTxt(THREE, cnv, 'OPEN  营业中', '#1f6a3a', '#fff6d0', 3.2)), 0.62 - 0.3, 1.72, -0.082, Math.PI, hinge);
            for (const sx of [-1, 1]) box(0.003, yT - 1.78, 0.003, 0.62 - 0.3 + sx * 0.15, (yT + 1.78) / 2, -0.081, matBlack, hinge, false);
          }
        }
        shellAt.push(shopG.children.length);
        box(SHOP.x1 - SHOP.x0, bulk, 0.16, 0, yT + bulk / 2, 0.02, matWall, shopG, false);           // the bulkhead
        box(SHOP.x1 - SHOP.x0, 0.06, 0.1, 0, yT, 0.03, matAlu, shopG, false);                         // the transom
        box(SHOP.x1 - SHOP.x0, 0.06, 0.1, 0, 0.03, 0.03, matAlu, shopG, false);                       // the sill
        for (const mx of [SHOP.x0 + 0.04, -2.6, DOOR.x0, DOOR.x1, 2.6, SHOP.x1 - 0.04]) box(0.06, yT, 0.1, mx, yT / 2, 0.03, matAlu, shopG, false);
        shellAt.push(shopG.children.length);
        // (World H: the middle mullion and the door's pulls are the leaves' own now, above) its bell
        const bell = cyl(0.02, 0.045, 0.07, DOOR.x1 - 0.12, yT - 0.08, -0.05, matGold, 12, shopG); bell.castShadow = false;
        // the name in gold leaf, twice: on the left pane and the right (it reads backwards from inside, as it should)
        const nameM = new THREE.MeshBasicMaterial({ map: tex(makeGlassName(THREE, cnv)), transparent: true, depthWrite: false, side: THREE.DoubleSide });
        for (const sx of [-1.6, 1.6]) plane(1.8, 0.675, nameM, sx, 1.62, 0.005, 0, shopG);
        // (World H: the OPEN sign hangs in the left leaf now, above)
      }

      /* -------------------------------------- CHAD'S AMULET DISPLAY TRAY (v21.8)
         (Chad: "Use these 2 models to replace all of your generated rows of
         amulet displays in the shop, both the horizontal ones and vertical
         ones, as well as the standing shelves at the wall" — and then: "you
         removed too much detail from the amulet display trays and shelf. I
         wanted it as real 3d, not just texture".) Every tray in the shop is his
         scan, REAL 3D, at three levels picked by how far it is from the eye:
         within 1.25 m his scan cut to 6 % with its own maps (47.5k triangles —
         photographed at the closest a player can stand over a counter it reads
         as the full 792k scan); out to 2.4 m, and beyond it, the same geometry
         at 6k and 1.6k, its UV seams taken away by projecting the tray's own
         front view onto it (a scan's atlas will not cut that far with its
         seams in, and a cut across them smears one amulet's colour into the
         next — photographed). Two trays to a level-of-detail group, so the
         ones under the player's hands are full and the ones across the room
         are light. The drawn velvet and framed rows each group replaces stay
         drawn until both files have landed: a failed download costs the nicer
         prop, never the shop (the v4.7 rule). */
      const TRAY = { w: 1.9036, h: 1.0973, d: 0.0973 };          // the scan's own board, in its units: x centred, y 0..h, face +z
      const TRAY_ENV = 0.3;                                       // the room's reflection on its gilt frames (bracketed by photograph)
      const TRAY_NEAR = 1.25, TRAY_MID = 2.4;                      // where a pair goes to its next lighter level (m, from the pair's middle)
      const trayGroups = [];                                      // { lists: [tray placements], standIns, parent }
      let trayLevels = null;                                      // [{ geo, mat, node }] near, mid, far, once both files have landed
      const _trayMat = new Map();
      const trayMat = (m) => { let c = _trayMat.get(m); if (!c) { c = m.clone(); c.envMap = scene.environment || null; c.envMapIntensity = TRAY_ENV; _trayMat.set(m, c); owned.push({ dispose: () => c.dispose() }); } return c; };
      /* one group of trays: `list` is [x, y, z, euler, scale] per tray (the tray's middle), in pairs; `standIns` are the
         drawn things it replaces */
      function trayGroup(list, standIns, parent = shopG) {
        const g = { list, standIns, parent };
        trayGroups.push(g);
        if (trayLevels) trayBuild(g);
      }
      function trayBuild(g) {
        const q = new THREE.Quaternion(), v = new THREE.Vector3(), sv = new THREE.Vector3(), m4 = new THREE.Matrix4();
        const lift = new THREE.Matrix4().makeTranslation(0, -TRAY.h / 2, 0);   // the file stands on its base: its middle to the origin
        for (let k = 0; k < g.list.length; k += 2) {
          const pair = g.list.slice(k, k + 2), c = new THREE.Vector3();
          for (const [x, y, z] of pair) c.add(v.set(x, y, z));
          c.multiplyScalar(1 / pair.length);
          const lod = new THREE.LOD(); lod.position.copy(c); g.parent.add(lod);
          trayLevels.forEach((L, li) => {
            const I = new THREE.InstancedMesh(L.geo, L.mat, pair.length);
            pair.forEach(([x, y, z, e, sc], i) => {
              q.setFromEuler(e);
              m4.compose(v.set(x - c.x, y - c.y, z - c.z), q, sv.set(sc, sc, sc)).multiply(lift).multiply(L.node);
              I.setMatrixAt(i, m4);
            });
            I.instanceMatrix.needsUpdate = true; I.computeBoundingSphere();
            I.castShadow = false; I.receiveShadow = true;
            lod.addLevel(I, [0, TRAY_NEAR, TRAY_MID][li]);
          });
        }
        for (const o of g.standIns) o.visible = false;
      }
      Promise.all([parseOnce('traynear'), parseOnce('trayfar')]).then(([nearG, farG]) => {
        if (!alive) return;
        /* each level's geometry, material and the matrix of its node (the quantization's own scale and offset live on
           the node, and an instanced copy must carry them) */
        const level = (root, name) => {
          root.updateMatrixWorld(true);
          let mesh = null; root.traverse(o => { if (o.isMesh && (!name || o.name === name) && !mesh) mesh = o; });
          if (!mesh) throw new Error('tray file has no ' + (name || 'mesh'));
          return { geo: mesh.geometry, mat: trayMat(mesh.material), node: mesh.matrixWorld.clone() };
        };
        trayLevels = [level(nearG.scene), level(farG.scene, 'tray_mid'), level(farG.scene, 'tray_far')];
        for (const g of trayGroups) trayBuild(g);
      }).catch(err => { console.warn('the amulet trays failed to load', err); ctx.loadFail && ctx.loadFail('traynear', err); });

      /* ------------------------------------------------- a glass counter
         A dark-wood plinth, a glass box over velvet trays (two levels), chrome
         edges, an LED strip under the top's customer edge. `face` is the side
         the customer stands on (+1 = +x, -1 = -x).
         v21.8: the trays are Chad's — two rows across and as many as fit along,
         at both levels, each one's amulets standing up the right way for the
         customer (their tops away from him). */
      const trayTex = [0, 1, 2, 3].map(i => tex(makeVelvetTray(THREE, cnv, 11 + i * 7)));
      function counter(c, face, seed) {
        const g = new THREE.Group(); shopG.add(g);
        const w = c.x1 - c.x0, L = c.z0 - c.z1, cx = (c.x0 + c.x1) / 2, cz = (c.z0 + c.z1) / 2;
        box(w, 0.36, L, cx, 0.18, cz, matWood, g);
        box(w + 0.02, 0.03, L + 0.02, cx, 0.375, cz, matChrome, g, false);
        const vel = new THREE.MeshStandardMaterial({ map: trayTex[seed % 4], roughness: 0.9 });
        const vel2 = new THREE.MeshStandardMaterial({ map: trayTex[(seed + 1) % 4], roughness: 0.9 });
        const t1 = new THREE.Mesh(new THREE.PlaneGeometry(L - 0.06, w - 0.08), vel); t1.rotation.set(-Math.PI / 2, 0, face > 0 ? Math.PI / 2 : -Math.PI / 2);
        t1.position.set(cx, 0.4, cz); g.add(t1);
        box(w - 0.04, 0.012, L - 0.04, cx, 0.68, cz, matGlassS, g, false);                               // the glass shelf
        const t2 = t1.clone(); t2.material = vel2; t2.position.y = 0.69; g.add(t2);
        {
          /* Chad's trays at real size (an amulet ~4 cm across): two rows across the counter, `n` along it, lying on the
             velvet at both levels; the drawn amulets on the velvet go when they land, and the velvet stays as the floor
             they lie on */
          const S = 0.225, tw = TRAY.w * S, th = TRAY.h * S, tt = TRAY.d * S, gap = 0.012;
          const n = Math.floor((L - 0.05 + gap) / (tw + gap)), e = new THREE.Euler(-Math.PI / 2, face > 0 ? Math.PI / 2 : -Math.PI / 2, 0, 'YXZ');
          const list = [];
          for (const y0 of [0.401, 0.691]) for (let i = 0; i < n; i++) for (const a of [-1, 1])         // in pairs, across
            list.push([cx + a * (th / 2 + 0.012), y0 + tt / 2, cz + (i - (n - 1) / 2) * (tw + gap), e, S]);
          const plain = new THREE.MeshStandardMaterial({ color: 0x4e0a0d, roughness: 0.92 });
          owned.push({ dispose: () => plain.dispose() });
          /* the stand-in here is the drawn amulets, not the velvet: "hiding" it gives both levels the plain velvet (and
             hands the drawn materials to dispose(), which no longer meets them on a mesh) */
          const swap = { set visible(v) { if (!v && t1.material !== plain) { owned.push({ dispose: () => { vel.dispose(); vel2.dispose(); } }); t1.material = plain; t2.material = plain; } }, get visible() { return true; } };
          trayGroup(list, [swap], g);
        }
        // the glass: front, back, ends, top — the top a touch thicker, with a chrome rim
        box(0.012, 0.62, L, face > 0 ? c.x1 : c.x0, 0.69, cz, matGlass, g, false);
        box(0.012, 0.62, L, face > 0 ? c.x0 : c.x1, 0.69, cz, matGlass, g, false);
        for (const zz of [c.z0, c.z1]) box(w, 0.62, 0.012, cx, 0.69, zz, matGlass, g, false);
        box(w, 0.016, L, cx, c.top, cz, matGlassS, g, false);
        for (const zz of [c.z0, c.z1]) box(w + 0.02, 0.022, 0.02, cx, c.top, zz, matChrome, g, false);
        for (const xx of [c.x0, c.x1]) box(0.02, 0.022, L + 0.02, xx, c.top, cz, matChrome, g, false);
        for (const zz of [c.z0, c.z1]) for (const xx of [c.x0, c.x1]) box(0.022, 0.62, 0.022, xx, 0.69, zz, matChrome, g, false);
        const led = box(0.01, 0.012, L - 0.08, face > 0 ? c.x1 - 0.03 : c.x0 + 0.03, c.top - 0.03, cz, matLED, g, false);
        led.castShadow = false;
        solids.push(box(w, c.top, L, cx, c.top / 2, cz, matProxy, g, false)); g.children[g.children.length - 1].visible = false;
        return g;
      }
      counter(LCNT, 1, 0);
      counter(RCNT, -1, 2);
      /* the strips behind the counters are the staff's: between a counter's
         padded back and the cabinets' (0.30 m, open at both ends) the lens could
         walk in and stand inside the man there — a thin box fills each */
      solids.push(hidBox(0.58, 1.4, 3.2, -3.79, 0.7, (LCNT.z0 + LCNT.z1) / 2));   // (v22.3: the whole gap, counter to cabinets — a 2 cm strip left a slot either side)
      solids.push(hidBox(0.6, 1.4, 3.0, 3.80, 0.7, (RCNT.z0 + RCNT.z1) / 2));     // (v22.3: a 1 cm slot either side let a diagonal push behind the counter, through the owner)

      /* -------------------------------------------- the owner's working end
         A wooden top at the back of his counter: the loupe, the lamp, the till,
         a receipt book, a calculator, his phone, his tea. */
      {
        const z = RCNT.z1 + 0.42, x = (RCNT.x0 + RCNT.x1) / 2, y = RCNT.top + 0.008;
        box(0.64, 0.02, 0.8, x, y, z, matWoodL, shopG);   // (v22.3: 1 cm over the chrome rims either side — its sides were their outer faces)
        box(0.3, 0.16, 0.26, x + 0.08, y + 0.09, z - 0.2, matBlack, shopG);                   // the till
        box(0.22, 0.02, 0.18, x + 0.08, y + 0.18, z - 0.2, matDark, shopG).rotation.x = -0.4;
        box(0.12, 0.012, 0.16, x - 0.12, y + 0.016, z + 0.12, matDark, shopG);                 // the calculator
        box(0.16, 0.012, 0.22, x - 0.1, y + 0.014, z - 0.1, matCream, shopG);                  // the receipt book
        box(0.075, 0.008, 0.15, x + 0.14, y + 0.012, z + 0.22, matBlack, shopG).rotation.y = 0.3;   // his phone
        cyl(0.035, 0.03, 0.07, x + 0.18, y + 0.045, z + 0.04, matWhite, 12, shopG);            // his tea
        const lamp = new THREE.Group(); lamp.position.set(x + 0.2, y, z + 0.34); shopG.add(lamp);
        cyl(0.06, 0.07, 0.02, 0, 0.01, 0, matBlack, 14, lamp); cyl(0.008, 0.008, 0.34, 0, 0.18, 0, matChrome, 6, lamp);
        const sh = cyl(0.03, 0.07, 0.08, -0.06, 0.34, 0, matBlack, 14, lamp); sh.rotation.z = 0.7;
        const loupe = new THREE.Group(); loupe.position.set(x - 0.18, y + 0.01, z + 0.32); shopG.add(loupe);
        cyl(0.02, 0.02, 0.018, 0, 0.009, 0, matBlack, 14, loupe);
        cyl(0.018, 0.018, 0.004, 0, 0.02, 0, matGlassS, 14, loupe);
      }

      /* ----------------------------------- THE LP TIM's stand (World S: EMPTY, as chapter 4 left it before the owner
         set the Hanuman on it — he gave the Luang Phu Tim away in chapter 3 and the Hanuman went home in chapter 4, so
         the stand, its cushion and its easel are all there is, and nothing is loaded for it) */
      const lpCase = new THREE.Group(); lpCase.position.set(LPT.x, RCNT.top + 0.01, LPT.z); shopG.add(lpCase);
      box(0.13, 0.03, 0.13, 0, 0.015, 0, matWood, lpCase);
      box(0.11, 0.012, 0.11, 0, 0.036, 0, new THREE.MeshStandardMaterial({ color: 0x7a0c12, roughness: 0.95 }), lpCase);
      const lpTilt = new THREE.Group(); lpTilt.position.set(0, 0.042, 0); lpTilt.rotation.set(-0.2, -Math.PI / 2, 0, 'YXZ'); lpCase.add(lpTilt);
      box(0.026, 0.05, 0.005, 0, 0.025, -0.014, matWood, lpTilt, false);                       // the easel

      /* ----------------------------------------------- CHAD'S DISPLAY SHELF (v21.8)
         His shelf of images — twenty on five shelves, Buddhas, monks, deities
         and hermits, 1.082 x 1.899 x 0.32 m, baked on its base centre facing +z
         — stands on the staff's wall behind the staff man (Chad: "the shelf
         behind the man was supposed to be the shelf i provided you") — three
         of them (the back-left corner's pair went for the lersi masks, later in
         v21.8). THREE levels in the one file, three index lists
         over one set of vertices (tools/lodpair.mjs LEVELS): EVERY triangle of
         his scan (594k) within 1.5 m of a shelf's middle (Chad: "you removed
         too much detail from the amulet display trays and shelf"), a 178k cut
         to 2.6 m, a 40k cut beyond — the same images across the shop. The
         images' gilt takes the room's reflection as the Buddha's does. */
      const SHELF = { w: 1.082, d: 0.32, mid: 0.95 };
      /* (CP8: `parent` — the tray shop stands two of them against its own wall, in World T) */
      function displayShelf(x, z, ry, standIn, parent = shopG) {
        parseOnce('amushelf').then(g => {
          if (!alive) return;
          const src = g.scene.clone(true), lod = new THREE.LOD();
          lod.position.set(x, SHELF.mid, z); lod.rotation.y = ry;
          for (const [name, d] of [['amushelf_near', 0], ['amushelf_mid', 1.5], ['amushelf_far', 2.6]]) {
            const n = src.getObjectByName(name);
            if (!n) throw new Error('amushelf has no ' + name);
            const w = new THREE.Group(); w.position.y = -SHELF.mid; w.add(n);
            w.traverse(q => { if (!q.isMesh) return; q.castShadow = false; q.receiveShadow = true; q.material = buddhaMat(q.material); });
            lod.addLevel(w, d);
          }
          parent.add(lod);
          if (standIn) standIn.visible = false;
        }).catch(err => { console.warn('the display shelf failed to load', err); ctx.loadFail && ctx.loadFail('amushelf', err); });
      }

      /* ------------------------------------------------ the staff's wall
         Three of his shelves, their backs to the wall, facing into the shop
         where three tall glass cabinets of framed amulets stood; the cabinets
         stand in until the shelf lands (a failed download costs the nicer
         prop, never the shop — v4.7). */
      const atlas = tex(makeAmuletAtlas(THREE, cnv));
      const kindMats = Array.from({ length: 8 }, (_, k) => {
        const t = atlas.clone(); t.needsUpdate = true; t.repeat.set(0.25, 0.5); t.offset.set((k % 4) * 0.25, k < 4 ? 0.5 : 0); madeTex.push(t);
        return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 });
      });
      {
        const CAB = { x: SHOP.x0 + 0.22, d: 0.4, h: 2.1, zs: [-0.95, -2.25, -3.55], w: 1.2 };
        const cabG = new THREE.Group(); shopG.add(cabG);                  // the stand-in: the old cabinets and their rows
        const frames = [], faces = Array.from({ length: 8 }, () => []);
        let n = 0;
        for (const cz of CAB.zs) {
          box(CAB.d, 0.24, CAB.w, CAB.x, 0.12, cz, matWood, cabG);                                    // plinth
          box(CAB.d, 0.06, CAB.w, CAB.x, CAB.h, cz, matWood, cabG);                                   // crown
          box(0.02, CAB.h - 0.24, CAB.w, CAB.x - CAB.d / 2 + 0.01, 0.24 + (CAB.h - 0.24) / 2, cz, matRedD, cabG, false);   // back
          for (const s of [-1, 1]) box(CAB.d, CAB.h - 0.24, 0.03, CAB.x, 0.24 + (CAB.h - 0.24) / 2, cz + s * CAB.w / 2, matWood, cabG, false);
          box(0.012, CAB.h - 0.3, CAB.w - 0.04, CAB.x + CAB.d / 2, 0.24 + (CAB.h - 0.24) / 2, cz, matGlass, cabG, false);   // the glass doors
          box(0.012, CAB.h - 0.3, 0.012, CAB.x + CAB.d / 2 + 0.006, 0.24 + (CAB.h - 0.24) / 2, cz, matChrome, cabG, false);
          for (let sh = 0; sh < 5; sh++) {
            const y = 0.32 + sh * 0.34;
            box(CAB.d - 0.04, 0.012, CAB.w - 0.06, CAB.x, y, cz, matGlassS, cabG, false);
            box(0.008, 0.01, CAB.w - 0.1, CAB.x + CAB.d / 2 - 0.03, y + 0.31, cz, matLED, cabG, false);
            for (let i = 0; i < 8; i++) {
              const zz = cz - CAB.w / 2 + 0.1 + i * 0.143, k = (i * 3 + sh * 5 + n) % 8;
              frames.push([CAB.x - 0.08, y + 0.075, zz]);
              faces[k].push([CAB.x - 0.0715, y + 0.075, zz]);
            }
          }
          solids.push(hidBox(CAB.d, CAB.h, CAB.w, CAB.x, CAB.h / 2, cz));
          n++;
        }
        const fG = new THREE.BoxGeometry(0.016, 0.12, 0.095), m4 = new THREE.Matrix4();
        const fI = new THREE.InstancedMesh(fG, matGold, frames.length); frames.forEach((p, i) => fI.setMatrixAt(i, m4.makeTranslation(...p)));
        fI.castShadow = false; cabG.add(fI);
        const pG = new THREE.PlaneGeometry(0.08, 0.105), rot = new THREE.Matrix4().makeRotationY(Math.PI / 2);
        faces.forEach((list, k) => {
          if (!list.length) return;
          const I = new THREE.InstancedMesh(pG, kindMats[k], list.length);
          list.forEach((p, i) => I.setMatrixAt(i, new THREE.Matrix4().makeTranslation(...p).multiply(rot)));
          I.castShadow = false; cabG.add(I);
        });
        /* his shelves on the cabinets' own spots: the back 1 cm off the wall, the front (+z in the file) turned to +x */
        for (const cz of CAB.zs) displayShelf(SHOP.x0 + SHELF.d / 2 + 0.012, cz, Math.PI / 2, cabG);
      }

      /* ------------------------------------------- the owner's wall: THE OLD MASTERS
         Over a low cabinet behind his counter, the shop's Thai calendar beside
         them, a shelf of boxed cases under.
         v21.8 · CHAD'S FIVE (Chad: "For the monk portraits in the amulet shop,
         replace all your generated ones with these 5. Credits are the URLs
         provided. Please use them cleanly in the game, with no alterations.
         This is important in respect to these masters"). The nine drawn
         likenesses are gone. Each photograph is its source's own bytes
         (masters/v21.8/portraits/SOURCES.md: the page, the file, its sha1),
         drawn UNLIT and outside tone mapping, so the screen shows each one's
         own colour; never cropped, scaled only as a whole, at its own aspect.
         Luang Phu Tim's two — the master of the shop's prized amulet — in
         plain gilt frames built ROUND the photographs; Luang Pu Thuad, Somdej
         Toh and Ajahn Mun, whose pictures carry their own gold frames, hang as
         they are (their corners are the file's own transparency). Since v21.9
         all five hang in ONE ROW high on the wall, over the owner's head (the
         row's own note, below). Credited in the panel, one row a page.
         v21.10 · A SIXTH (Chad: "Please add lp phiboon attached image here as
         one additional monk portrait to be on the same row as existing monk
         portraits on the wall in the amulet shop. Frame it nicely"): LP
         Phiboon, the photograph Chad attached, byte for byte, in a FINE frame —
         a two-step gilt moulding, a crimson velvet liner, gilt corner blocks
         with a rosette each — at the row's door end. */
      {
        const wx = SHOP.x1 - 0.012;
        /* v21.10: the fine frame's border (moulding + liner) and its liner, and its two materials */
        const FINE_B = 0.062, FINE_L = 0.028;
        const matVelvet = new THREE.MeshStandardMaterial({ color: 0x6a0e14, roughness: 0.96 });
        const matGoldHi = new THREE.MeshStandardMaterial({ color: 0xf2c86e, roughness: 0.24, metalness: 0.6, emissive: 0x4a3008, emissiveIntensity: 0.65 });
        /* an ImageBitmap upload ignores UNPACK_FLIP_Y (the WebGL rule), so the photograph's first row arrives at v = 0:
           the plane's own v is turned round to stand it upright — the picture itself is never touched */
        const portrait = (key, mime, w, h, y, z, frame) => {
          const g = new THREE.Group(); g.position.set(wx - 0.004, y, z); g.rotation.y = -Math.PI / 2; shopG.add(g);
          const fine = frame === 'fine';
          // a soft shadow on the wall, a little under it, so it hangs ON the wall rather than being painted into it
          const sw = fine ? (w + 2 * FINE_B) * 1.06 : w * 1.12, shh = fine ? (h + 2 * FINE_B) * 1.06 : h * 1.1;
          const sh = new THREE.Mesh(new THREE.PlaneGeometry(sw, shh), new THREE.MeshBasicMaterial({
            map: (() => { const t = makeSoftDot('rgba(0,0,0,0.55)', 'rgba(0,0,0,0)'); madeTex.push(t); return t; })(),
            transparent: true, depthWrite: false, fog: false }));
          sh.position.set(0.006, -0.018, -0.002); g.add(sh);
          if (fine) {
            /* v21.10 · THE FINE FRAME (LP Phiboon's — "Frame it nicely"): from the back, a dark board, a crimson velvet
               liner FINE_L wide round the photograph with a thin gilt slip at its inner edge, then a gilt moulding
               FINE_M wide in two steps — a broad flat and a raised bead along its inner edge, so the light catches a
               line round the picture — and a gilt block at each corner carrying a small rosette. The photograph itself
               is never touched: it lies on the velvet, inside the slip. */
            const L = FINE_L, M = FINE_B - FINE_L, W = w + 2 * FINE_B, H = h + 2 * FINE_B;
            box(W, H, 0.008, 0, 0, 0.004, matDark, g, false);                                   // the board
            box(w + 2 * L, h + 2 * L, 0.004, 0, 0, 0.010, matVelvet, g, false);                // the liner
            const sl = 0.006;                                                                    // the slip
            box(w + 2 * sl, sl, 0.006, 0, h / 2 + sl / 2, 0.013, matGoldHi, g, false);
            box(w + 2 * sl, sl, 0.006, 0, -h / 2 - sl / 2, 0.013, matGoldHi, g, false);
            box(sl, h, 0.006, -w / 2 - sl / 2, 0, 0.013, matGoldHi, g, false);
            box(sl, h, 0.006, w / 2 + sl / 2, 0, 0.013, matGoldHi, g, false);
            const iw = w + 2 * L, ih = h + 2 * L;                                              // the moulding's inner edge
            box(W, M, 0.026, 0, ih / 2 + M / 2, 0.013, matGold, g, false);                      // the broad flat, round
            box(W, M, 0.026, 0, -ih / 2 - M / 2, 0.013, matGold, g, false);
            box(M, ih, 0.026, -iw / 2 - M / 2, 0, 0.013, matGold, g, false);
            box(M, ih, 0.026, iw / 2 + M / 2, 0, 0.013, matGold, g, false);
            const bd = 0.009;                                                                    // the bead along it
            box(iw + 2 * bd, bd, 0.034, 0, ih / 2 + bd / 2, 0.017, matGoldHi, g, false);
            box(iw + 2 * bd, bd, 0.034, 0, -ih / 2 - bd / 2, 0.017, matGoldHi, g, false);
            box(bd, ih, 0.034, -iw / 2 - bd / 2, 0, 0.017, matGoldHi, g, false);
            box(bd, ih, 0.034, iw / 2 + bd / 2, 0, 0.017, matGoldHi, g, false);
            const cb = M + 0.012, rG = new THREE.CylinderGeometry(0.011, 0.013, 0.008, 16);   // the corner blocks
            for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
              const cx = sx * (W / 2 - cb / 2 + 0.004), cy = sy * (H / 2 - cb / 2 + 0.004);
              box(cb, cb, 0.036, cx, cy, 0.018, matGold, g, false);
              const ro = new THREE.Mesh(rG, matGoldHi); ro.rotation.x = Math.PI / 2; ro.position.set(cx, cy, 0.039); g.add(ro);
            }
          } else if (frame) {                                  // a gilt moulding round it, standing proud of the picture, and a dark board behind
            const fw = 0.032, fd = 0.026;
            box(w + 2 * fw, fw, fd, 0, h / 2 + fw / 2, fd / 2, matGold, g, false);
            box(w + 2 * fw, fw, fd, 0, -h / 2 - fw / 2, fd / 2, matGold, g, false);
            box(fw, h, fd, -w / 2 - fw / 2, 0, fd / 2, matGold, g, false);
            box(fw, h, fd, w / 2 + fw / 2, 0, fd / 2, matGold, g, false);
            box(w, h, 0.006, 0, 0, 0.003, matDark, g, false);
          }
          const geo = new THREE.PlaneGeometry(w, h), uv = geo.attributes.uv;
          for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
          const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: !frame, alphaTest: frame ? 0 : 0.02, toneMapped: false, fog: false });
          const m = new THREE.Mesh(geo, mat); m.position.z = fine ? 0.0125 : frame ? 0.0075 : 0.004; m.visible = false; g.add(m);
          loadImageTexture(key, mime).then(t => {
            if (!alive || !t) return;
            madeTex.push(t); mat.map = t; mat.needsUpdate = true; m.visible = true;
          }).catch(() => {});
          return g;
        };
        /* Luang Phu Tim at prayer (250 x 333) and on his bench (450 x 600), both 3:4; the three mybuddha108 portraits
           320 x 418. Left to right as seen from the shop floor (+z is the viewer's right on this wall).
           v21.9 · ONE ROW, AT THE TOP (Chad: "the shop owner standing is covering the monk portraits behind. I want the
           monk portraits to all be in a single row at the top so that they are not covered"). Until v21.9 Luang Phu
           Tim's two hung over the other three, and those three (1.0–1.4 m) were behind the owner's back. He is 1.66 m
           tall, 0.51 m off this wall, and from anywhere the counter lets the player stand his head covers nothing on
           it above 1.70 m — the row's lowest edge is MSTR.y0, 1.90. All five the same height on the wall (MSTR.h, the
           gilt mouldings included), each at its own aspect, never cropped; in the order the two rows had: Luang Pu
           Thuad, Luang Phu Tim at prayer, Somdej Toh in the middle under the shelf-shrine, Luang Phu Tim on his bench,
           Ajahn Mun.
           v21.10: and LP Phiboon at the door end (+z) — his photograph 318 x 500, in the fine frame (FINE_B a side), so
           the row keeps its rhythm of framed portraits and photographs; six, recentred on the shelf-shrine, whose
           middle now falls in the gap between Somdej Toh and Luang Phu Tim on his bench */
        const FWD = 0.032, GAP = 0.12, RH = MSTR.h, RY = MSTR.y0 + MSTR.h / 2;   // (FWD: the moulding portrait() builds round a photograph)
        const border = fr => fr === 'fine' ? FINE_B : fr ? FWD : 0;
        const row = [
          ['mstr_lpthuad', 'image/png', RH * 320 / 418, RH, false],
          ['mstr_lptimpray', 'image/jpeg', (RH - 2 * FWD) * 250 / 333, RH - 2 * FWD, true],
          ['mstr_somdejtoh', 'image/png', RH * 320 / 418, RH, false],
          ['mstr_lptimbench', 'image/jpeg', (RH - 2 * FWD) * 450 / 600, RH - 2 * FWD, true],
          ['mstr_achanmun', 'image/png', RH * 320 / 418, RH, false],
          ['mstr_lpphiboon', 'image/jpeg', (RH - 2 * FINE_B) * 318 / 500, RH - 2 * FINE_B, 'fine']
        ];
        const outer = row.map(([, , w, , fr]) => w + 2 * border(fr));
        const rowLen = outer.reduce((a, b) => a + b, 0) + GAP * (row.length - 1);
        MSTR.half = rowLen / 2;                                // (the row's half-length: its tap box, lkMasters)
        let rz = MSTR.z - rowLen / 2;
        row.forEach(([key, mime, w, h, fr], i) => { portrait(key, mime, w, h, RY, rz + outer[i] / 2, fr); rz += outer[i] + GAP; });
        /* the shelf-shrine's brackets, a quarter-metre either side of its middle. Until v21.10 they stood down the gaps
           either side of Somdej Toh, the row's middle; with six the middle is a gap, so they stand OVER the two
           portraits beside it, their struts stopping 4 cm above the frames' tops (MSTR.y0 + MSTR.h) */
        const BRZ = 0.25, BRY0 = MSTR.y0 + MSTR.h + 0.04;
        box(0.4, 0.86, 2.8, SHOP.x1 - 0.2, 0.43, -2.45, matWood, shopG);                             // the low cabinet
        box(0.42, 0.03, 2.82, SHOP.x1 - 0.2, 0.875, -2.45, matWoodL, shopG);
        const br = texMat(makeBoxRow(THREE, cnv));
        /* v21.8: the low cabinet's front shows Chad's trays — two to a panel in a gilt frame, where the drawn boxes stood
           (they stay, standing in, until the trays land) */
        const boxRows = [], lowTrays = [], LS = 0.24, lw = TRAY.w * LS, lh = TRAY.h * LS, lt = TRAY.d * LS, le = new THREE.Euler(0, -Math.PI / 2, 0);
        for (const zz of [-1.6, -3.3]) {
          boxRows.push(plane(1.1, 0.27, br, SHOP.x1 - 0.405, 0.6, zz, -Math.PI / 2, shopG));
          for (const a of [-1, 1]) lowTrays.push([SHOP.x1 - 0.4 - lt / 2 - 0.002, 0.6, zz + a * (lw / 2 + 0.008), le, LS]);
          const fx = SHOP.x1 - 0.4 - 0.011, fw = 0.018, W2 = lw * 2 + 0.016 + 2 * fw, H2 = lh + 2 * fw;
          const rim = new THREE.Group(); rim.visible = false; shopG.add(rim);
          box(0.022, fw, W2, fx, 0.6 + H2 / 2 - fw / 2, zz, matGold, rim, false);
          box(0.022, fw, W2, fx, 0.6 - H2 / 2 + fw / 2, zz, matGold, rim, false);
          for (const a of [-1, 1]) box(0.022, H2, fw, fx, 0.6, zz + a * (W2 / 2 - fw / 2), matGold, rim, false);
          boxRows.push({ set visible(v) { rim.visible = !v; }, get visible() { return !rim.visible; } });
        }
        trayGroup(lowTrays, boxRows);
        plane(0.42, 0.63, texMat(makeCalendar(THREE, cnv)), wx - 0.002, 1.55, -4.45, -Math.PI / 2, shopG);   // (v21.10: 0.3 m back, clear of the longer row's end)
        solids.push(hidBox(0.4, 0.9, 2.8, SHOP.x1 - 0.2, 0.45, -2.45));
        // a small shelf-shrine over the photographs: a Buddha, a garland, two candles
        /* (on two gilt brackets, with a gold lip along its front: seen from the counter it was a dark-red slab floating
           on nothing behind the SANITY row — VP-9) */
        box(0.28, 0.03, 0.7, SHOP.x1 - 0.14, 2.62, -2.5, matRed, shopG);
        box(0.012, 0.045, 0.7, SHOP.x1 - 0.282, 2.62, -2.5, matGold, shopG, false);
        for (const dz of [-BRZ, BRZ]) {
          box(0.2, 0.025, 0.03, SHOP.x1 - 0.1, 2.59, -2.5 + dz, matGold, shopG, false);
          const st = box(0.02, 2.6 - BRY0, 0.03, SHOP.x1 - 0.02, (2.6 + BRY0) / 2, -2.5 + dz, matGold, shopG, false);
          const dg = box(0.018, 0.24, 0.025, SHOP.x1 - 0.09, 2.52, -2.5 + dz, matGold, shopG, false); dg.rotation.z = 0.78;
          st.castShadow = dg.castShadow = false;
        }
        thai('buddha', SHOP.x1 - 0.15, 2.635, -2.5, { s: 0.42, ry: -Math.PI / 2, parent: shopG, cast: false });
      }

      /* ---------------------------------------------------- the clock
         Over the door, inside. Its hands are meshes, so the trance's fifteen
         minutes can pass on it (stage.clockTo). */
      const clockG = new THREE.Group(); clockG.position.set(CLOCK.x, CLOCK.y, CLOCK.z); clockG.rotation.y = Math.PI; shopG.add(clockG);
      {
        const face = new THREE.Mesh(new THREE.CircleGeometry(0.17, 32), texMat(makeClockFace(THREE, cnv), { roughness: 0.6 }));
        face.position.z = 0.012; clockG.add(face);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.012, 8, 32), matBlack); rim.position.z = 0.012; clockG.add(rim);
      }
      const hourHand = new THREE.Group(), minHand = new THREE.Group();
      for (const [hand, L, wd] of [[hourHand, 0.09, 0.012], [minHand, 0.13, 0.008]]) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(wd, L, 0.004), matBlack); b.position.set(0, L / 2 - 0.015, 0); hand.add(b);
        hand.position.z = 0.02; clockG.add(hand);
      }
      function clockTo(h, m) {
        minHand.rotation.z = -(m / 60) * Math.PI * 2;
        hourHand.rotation.z = -((h % 12) + m / 60) / 12 * Math.PI * 2;
      }
      clockTo(19, 10);                                      // (World S: ten past seven, closing time)

      /* ------------------------------------------------------- THE ALTAR
         A red-lacquer cabinet with gilt rims against the back wall, the red
         board of gilt lattice behind; candles, fruit and orchids on the
         cabinet's two ends; lilies in tall vases either side, a red valance over
         the whole, and a strip of warm light washing the board.
         v21.8 (Chad: "For the altar area, use the row of altar statues that was
         used in the sakyant ajahn room in ep 3 chp 1, so it looks more like a
         real amulet shop"): the three tiers and their three Buddhas are gone,
         and CHAD'S ROW OF ALTAR STATUES stands on the cabinet — the Buddha in
         his gilt arch at its middle, the hermits, the old masters and the
         guardians round him (e3c1's `altarrow`, its own facing, its base cloth
         a few mm off the gilt top, the v19.3 law). The cabinet is 0.70 deep now,
         the row's own depth at its scale. Before it a LOW STEP carries the
         incense pot and the offering trays (the tiers' front used to), and the
         monk who leads the chant sits before the step on his cushion (MONK). */
      const altarG = new THREE.Group(); shopG.add(altarG);
      const flames = [];                                     // lit at the celebration: the staff man the left, the owner the right (v21.8)
      const flameGlowTex = tex(makeGlowTex(THREE, cnv, [255, 196, 120]));
      let radioLed = null;
      const ALT_TOP = ALTAR.h, ALT_TOPY = ALT_TOP + 0.02;     // the gilt slab's top: what things stand ON
      /* the row at 0.74: its base 1.904 x 0.889 and 1.111 tall at 1 (measured, dbg-rowgrid), so 1.41 x 0.66, 0.82 tall;
         its back 3 cm off the red board. The Buddha at its middle has his face 0.74 up the scan and 0.13 in front of
         its centre (the grid photographs, front and side) */
      const ROW_S = 0.74, ROW_D = 0.889 * ROW_S, ROW_Z = SHOP.z0 + 0.042 + ROW_D / 2;
      const ROW_FACE = { x: ALTAR.x, y: ALT_TOPY + 0.003 + 0.74 * ROW_S, z: ROW_Z - 0.13 * ROW_S };
      {
        const { x, z, w, d, h } = ALTAR;
        box(w, h, d, x, h / 2, z, matRed, altarG);
        box(w + 0.04, 0.04, d + 0.04, x, h, z, matGold, altarG);
        box(w + 0.04, 0.08, d + 0.04, x, 0.04, z, matGold, altarG);
        for (const s of [-1, 1]) {                                     // drawer and cupboard fronts with gilt pulls
          box(w * 0.42, 0.2, 0.012, x + s * w * 0.23, h - 0.16, z + d / 2 + 0.006, matRedD, altarG, false);
          box(w * 0.42, 0.5, 0.012, x + s * w * 0.23, 0.38, z + d / 2 + 0.006, matRedD, altarG, false);
          cyl(0.012, 0.012, 0.04, x + s * w * 0.23, h - 0.16, z + d / 2 + 0.02, matGold, 8, altarG).rotation.x = Math.PI / 2;
        }
        solids.push(hidBox(w, 1.4, d, x, 0.7, z));
        // the board behind
        plane(2.5, 1.9, texMat(makeAltarScreen(THREE, cnv), { roughness: 0.5, emissive: 0x3a0804, emissiveIntensity: 0.3 }), x, 1.92, SHOP.z0 + 0.012, 0, altarG);
        // a red valance with a gilt fringe across the ceiling over it
        box(2.9, 0.22, 0.04, x, SHOP.H - 0.11, z + 0.1, matRed, altarG, false);
        box(2.9, 0.03, 0.05, x, SHOP.H - 0.225, z + 0.1, matGold, altarG, false);
        /* THE ROW. A gold Buddha stands in for it until the scan lands (a failed download costs the row, never the
           altar — v4.7) */
        const standIn = thai('buddha', x, ALT_TOPY, ROW_Z - 0.05, { s: 1.4, parent: altarG, cast: false });
        /* TWO LEVELS (the shop is seen across a room): the full row (419k triangles) within 2.6 m of its middle, and
           beyond it a permissive cut of 126k that wears the full row's own maps (tools/permcut.mjs NOTEX=1) —
           photographed side by side at 1.3 m only the steps under the principal image differ, and from the mats on.
           (Chad: "why is the row of altar statues all in gold colour? what happened to the original texture and
           colours?" — the cut had lost its UVs: prune() drops a vertex attribute no texture reads, and NOTEX had taken
           the textures, so beyond 2.6 m the whole row sampled one gilt texel. permcut keeps them now, and the file
           was cut again: the same 125,622 triangles, with their UVs) */
        Promise.all([parseOnce('altarrow'), parseOnce('altarrowfar')]).then(([gltf, farG]) => {
          if (!alive) return;
          const RH = 1.111 * ROW_S, lod = new THREE.LOD();
          lod.position.set(x, ALT_TOPY + 0.003 + RH / 2, ROW_Z); altarG.add(lod);
          let mat = null;
          const level = (src, d) => {
            const m = src.clone(true); m.scale.setScalar(ROW_S); m.position.y = -RH / 2;
            m.traverse(o => { if (!o.isMesh) return; o.castShadow = false; o.receiveShadow = true;
              if (!mat) mat = o.material; else o.material = mat; });
            lod.addLevel(m, d);
          };
          level(gltf.scene, 0); level(farG.scene, 2.6);
          standIn.visible = false;
        }).catch(err => { console.warn('altarrow failed to load', err); ctx.loadFail && ctx.loadFail('altarrow', err); });
        /* the cabinet's two ends (the row leaves 0.45 m each side): a candle at the front corner, the fruit behind it,
           an orchid at the back */
        const orange = new THREE.MeshStandardMaterial({ color: 0xf08a1e, roughness: 0.6 }), apple = new THREE.MeshStandardMaterial({ color: 0xb8241a, roughness: 0.4 });
        for (const s of [-1, 1]) {
          const ex = x + s * 0.93;
          thai('candle', ex, ALT_TOPY, z + 0.23, { s: 0.55, cast: false, parent: altarG });
          thai('orchid', x + s * 1.0, ALT_TOPY, z - 0.25, { s: 0.38, cast: false, parent: altarG });
          cyl(0.11, 0.095, 0.02, ex, ALT_TOPY + 0.01, z - 0.02, matGold, 18, altarG);
          for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2;
            const f = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 10), i % 2 ? apple : orange);
            f.position.set(ex + Math.cos(a) * 0.058, ALT_TOPY + 0.054, z - 0.02 + Math.sin(a) * 0.058); altarG.add(f); }
          const top = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), orange); top.position.set(ex, ALT_TOPY + 0.1, z - 0.02); altarG.add(top);
        }
        // the candle flames (painted light), over the candles' wicks
        for (const s of [-1, 1]) {
          const g = new THREE.Group(); g.position.set(x + s * 0.93, ALT_TOPY + 0.25, z + 0.23); g.visible = false; altarG.add(g);
          const f = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), matFlame); f.scale.set(1, 2.2, 1); g.add(f);
          const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), new THREE.MeshBasicMaterial({ map: flameGlowTex, transparent: true, depthWrite: false,
            blending: THREE.AdditiveBlending, opacity: 0.75 }));
          g.add(glow); g.userData = { core: f, glow };
          flames.push(g);
        }
        /* THE STEP before the cabinet: red lacquer under a gilt slab, the incense pot at its middle, two trays of
           offerings, the shop's small bell (v21.8: what the tiers' front carried) */
        box(STEP.w, STEP.h, STEP.d, x, STEP.h / 2, STEP.z, matRed, altarG);
        box(STEP.w + 0.03, 0.025, STEP.d + 0.03, x, STEP.h, STEP.z, matGold, altarG);
        box(STEP.w + 0.03, 0.06, STEP.d + 0.03, x, 0.03, STEP.z, matGold, altarG);
        solids.push(hidBox(STEP.w, STEP.h, STEP.d, x, STEP.h / 2, STEP.z));
        const STY = STEP.h + 0.0125;
        thai('incense', x, STY, STEP.z, { s: 0.42, cast: false, parent: altarG });
        for (const s of [-1, 1]) thai('phan', x + s * 0.42, STY, STEP.z, { s: 0.42, cast: false, parent: altarG });
        const bellM = cyl(0.03, 0.05, 0.07, x - 0.66, STY + 0.035, STEP.z, matGold, 14, altarG); bellM.castShadow = false;
        /* lilies either side (the two lotus bowls that stood in front of them are
           gone: the staff man lit the candles and switched on the radio standing
           IN them, and the owner's stool stood against one) */
        for (const s of [-1, 1]) { thai('lily', x + s * 1.48, 0, z + 0.05, { s: 0.8, parent: altarG }); solids.push(hidBox(0.3, 1.0, 0.3, x + s * 1.48, 0.5, z + 0.05)); }   // (walked through until v21.1 — GF-7)
        // the warm wash on the board (painted: no light)
        const wash = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.6), new THREE.MeshBasicMaterial({ map: tex(makeGlowTex(THREE, cnv, [255, 190, 110])),
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.32 }));
        wash.position.set(x, 1.95, SHOP.z0 + 0.03); altarG.add(wash);
        /* the radio on its own little table (v21.2: Thai traditional music, not a chant). v21.8: it plays while he
           browses, and the OWNER turns it off on his way to his stool — a monk leads the chant now, and nobody chants
           over the radio */
        box(0.42, 0.62, 0.36, x + 1.95, 0.31, z + 0.02, matWood, altarG);
        const radio = box(0.32, 0.16, 0.14, x + 1.95, 0.7, z + 0.02, matBlack, altarG);
        for (const s of [-1, 1]) { const sp = new THREE.Mesh(new THREE.CircleGeometry(0.045, 16), matDark); sp.position.set(x + 1.95 + s * 0.1, 0.7, z + 0.095); altarG.add(sp); }
        radioLed = new THREE.Mesh(new THREE.CircleGeometry(0.007, 10), new THREE.MeshBasicMaterial({ color: 0x6aff8a }));
        radioLed.position.set(x + 1.95, 0.755, z + 0.093); radioLed.visible = false; altarG.add(radioLed);   // (World S: off)
        solids.push(hidBox(0.42, 0.8, 0.36, x + 1.95, 0.4, z + 0.02));
        void radio;
      }

      /* ------------------------------------------ the back corners
         Left: the lersi masks over their cabinet. Right: the water dispenser, a
         standing fan, and the curtained way to the back room. */
      {
        /* v21.8 (Chad: "why are there the shelves right next to the altar? Replace them with row of lersi masks instead,
           those from the sakyant ajahn room. Make sure all the original colours and textures make it through
           correctly"): the corner beside the altar is CHAD'S ROW OF LERSI MASKS — e3c1's `lersimask`, as it hangs over
           Ajahn Krukai: its own two shelves on their brackets, its back on the back wall, every mask in its own paint
           (the scan drawn exactly as it comes: its maps, its material, untouched; no cut, no LOD). Its lower shelf at
           1.25 m, its spires 0.25 m under the ceiling; under it a low cabinet in the altar's red lacquer and gilt, its
           candles and incense pot before the masks (e3c1's ledge carried the same). Two red boards stand in until it
           lands (a failed download costs the masks, never the corner — v4.7) */
        const sx = -3.0, MS = 1.0, MY = 1.25, CAB_H = 0.9, cz = SHOP.z0 + 0.24;
        const maskStand = [box(2.0, 0.05, 0.32, sx, MY + 0.05, SHOP.z0 + 0.17, matRed, shopG, false),
                           box(2.0, 0.05, 0.32, sx, MY + 0.75, SHOP.z0 + 0.17, matRed, shopG, false)];
        parseOnce('lersimask').then(gltf => {
          if (!alive) return;
          const m = gltf.scene.clone(true);
          m.scale.setScalar(MS); m.position.set(sx, MY, SHOP.z0 + 0.012 + 0.308 * MS);   // (its back, z −0.308 at 1, on the wall)
          m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
          shopG.add(m);
          for (const h of maskStand) h.visible = false;
        }).catch(err => { console.warn('lersimask failed to load', err); ctx.loadFail && ctx.loadFail('lersimask', err); });
        box(2.0, CAB_H, 0.46, sx, CAB_H / 2, cz, matRed, shopG);
        box(2.04, 0.04, 0.5, sx, CAB_H, cz, matGold, shopG);
        box(2.04, 0.08, 0.5, sx, 0.04, cz, matGold, shopG);
        for (const s of [-1, 1]) {
          box(0.86, 0.6, 0.012, sx + s * 0.46, 0.44, cz + 0.236, matRedD, shopG, false);
          cyl(0.012, 0.012, 0.04, sx + s * 0.08, 0.5, cz + 0.25, matGold, 8, shopG).rotation.x = Math.PI / 2;
          thai('candle', sx + s * 0.78, CAB_H + 0.02, cz + 0.05, { s: 0.55, cast: false, parent: shopG });
        }
        thai('incense', sx, CAB_H + 0.02, cz + 0.06, { s: 0.42, cast: false, parent: shopG });
        solids.push(hidBox(2.0, 1.4, 0.56, sx, 0.7, SHOP.z0 + 0.28));
        // the water dispenser, its blue bottle, the cups
        box(0.32, 1.0, 0.32, 3.95, 0.5, -6.6, matWhite, shopG);
        cyl(0.13, 0.13, 0.42, 3.95, 1.21, -6.6, new THREE.MeshStandardMaterial({ color: 0x7ab4e6, roughness: 0.15, transparent: true, opacity: 0.75 }), 16, shopG);
        solids.push(hidBox(0.36, 1.4, 0.36, 3.95, 0.7, -6.6));
        thai('standfan', 3.2, 0, -6.55, { s: 0.9, ry: -0.6, parent: shopG }); solids.push(hidBox(0.4, 1.2, 0.4, 3.2, 0.6, -6.55));   // (GF-7)
        // the back room's doorway on the right wall, a maroon curtain in it
        box(0.04, 2.15, 1.0, SHOP.x1 - 0.02, 1.075, -5.6, matWood, shopG, false);
        plane(0.92, 2.0, new THREE.MeshStandardMaterial({ color: 0x6a1420, roughness: 0.95, side: THREE.DoubleSide }), SHOP.x1 - 0.05, 1.0, -5.6, -Math.PI / 2, shopG);
      }


      /* v21.18 · GOLDEN MILE'S SHOPS, BUILT (Chad: "Now for the row of shops inside golden mile itself, these shops now
         look too basic, and they can all be improved much further with more detail"). Each neighbour was ONE painted
         plane — a band, a name, a few rectangles for goods — flat from every angle the shop's glass and the film's walk
         see it from. Each is a SHOP now: a recess 2.4 m deep with its back and side walls, a ceiling with its lit
         panels, a floor of its own; an aluminium front with glass and its doors folded open; a lightbox on a fascia
         over it; and inside and out what that kind of shop holds — a grocer's shelves, fridge and crates of fruit at the
         door, a travel agent's desk, brochures and A-board, a kitchen's counter, tables and menu, a massage parlour's
         recliners and curtain, a goldsmith's lit cases, a phone shop's counter and wall of cases, a money changer's
         rates, a coach agency's departures and luggage, a snack shop, a unit shuttered TO LET. Lit by World A's own
         light and by painted glows (no lamp: the v15.1 law); nothing casts or takes a shadow; and MERGED — a batch a
         material and the goods instanced, a dozen draws for the corridor. A bay is built in its own frame (x across it
         to the viewer's right, z out toward the corridor, its front at z 0) and the frame turns it to face its row's
         way. The film's podium on Beach Road takes the same builder (v21.19). */
      const SHOP_SIGNS = tex(makeMallSigns(THREE, cnv)), SHOP_POSTERS = tex(makeMallPosters(THREE, cnv));
      const SHOP_SEATED = [];      // the diners a row lists: seated further down, once the baked stills exist (sitterStill)
      const SIGN_CELL = (i) => [0.004, 1 - (i + 1) * 128 / 1280 + 0.004, 0.996, 1 - i * 128 / 1280 - 0.004];
      const POST_CELL = (i) => { const cx = i % 4, cy = Math.floor(i / 4); return [cx / 4 + 0.004, 1 - (cy + 1) / 4 + 0.004, (cx + 1) / 4 - 0.004, 1 - cy / 4 - 0.004]; };
      const PC = (k) => POST_CELL(MALL_POSTER[k]);
      /* a kind: its sign (a row of the signs' atlas), its walls, floor and light, how it is dressed, its goods' colours */
      const SHOP_KINDS = {
        travel:  { sign: 0, wall: 0xe6edf4, floor: 0xb9c0c8, lamp: 0xf4f8ff, dress: 'travel' },
        grocery: { sign: 1, wall: 0xf0efe6, floor: 0xc4c2b4, lamp: 0xf6fbff, dress: 'grocery', pal: [0xd8261c, 0xf2b81c, 0x2a8a3a, 0x1e5aa8, 0xe86a1a, 0xf4f0e6, 0x8a2ad8, 0xc8a46a] },
        snack:   { sign: 9, wall: 0xf6eedc, floor: 0xc8bca4, lamp: 0xfff6e6, dress: 'grocery', pal: [0xf2b81c, 0xe84a8a, 0xd8261c, 0x7ac83a, 0xf2783a, 0x8a4a2a, 0xfff2c8, 0x3ab4d8], noFridge: true },
        food:    { sign: 2, wall: 0xf4e6d0, floor: 0xa89a86, lamp: 0xfff2dc, dress: 'food' },
        massage: { sign: 3, wall: 0xf0d6c8, floor: 0x8a6a56, lamp: 0xffe6cc, dress: 'massage' },
        gold:    { sign: 4, wall: 0x8a1610, floor: 0xd8cfc0, lamp: 0xfff2d8, dress: 'gold' },
        phone:   { sign: 5, wall: 0xeef0f2, floor: 0xb4b8bc, lamp: 0xf0f6ff, dress: 'phone', pal: [0x1a1a1a, 0xe8e8e8, 0xd8261c, 0x1e5aa8, 0xf2b81c, 0x2a8a3a, 0xe84a8a, 0x8a2ad8] },
        money:   { sign: 7, wall: 0xe4ece6, floor: 0xb0b4ae, lamp: 0xf2fff6, dress: 'money' },
        tickets: { sign: 8, wall: 0xf4ecd8, floor: 0xb8b0a0, lamp: 0xfff8e8, dress: 'tickets' },
        shut:    { sign: 6, dress: 'shut' } };
      const _sm4 = new THREE.Matrix4(), _sq4 = new THREE.Quaternion(), _se4 = new THREE.Euler(0, 0, 0, 'YXZ'), _sv4 = new THREE.Vector3(), _ss4 = new THREE.Vector3(), _sn3 = new THREE.Matrix3(), _sc4 = new THREE.Color();
      /* a batch, World A's (buildStreet's shape): every piece posed in the current bay's frame, merged into one mesh */
      function shopBatch(parent) {
        const P = [], N = [], C = [], U = [], I = []; let FR = null;
        const B = {
          frame(m) { FR = m; return B; },
          add(geo, x, y, z, col, o = {}) {
            _se4.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ'); _sq4.setFromEuler(_se4);
            _sm4.compose(_sv4.set(x, y, z), _sq4, _ss4.set(1, 1, 1)).premultiply(FR); _sn3.getNormalMatrix(_sm4);
            _sc4.set(col);
            const pa = geo.attributes.position, na = geo.attributes.normal, ua = geo.attributes.uv, base = P.length / 3;
            for (let i = 0; i < pa.count; i++) {
              _sv4.fromBufferAttribute(pa, i).applyMatrix4(_sm4); P.push(_sv4.x, _sv4.y, _sv4.z);
              _sv4.fromBufferAttribute(na, i).applyMatrix3(_sn3).normalize(); N.push(_sv4.x, _sv4.y, _sv4.z);
              C.push(_sc4.r, _sc4.g, _sc4.b);
              if (o.cell) { const q = o.cell; U.push(q[0] + ua.getX(i) * (q[2] - q[0]), q[1] + ua.getY(i) * (q[3] - q[1])); }
              else U.push(ua.getX(i), ua.getY(i));
            }
            if (geo.index) for (let i = 0; i < geo.index.count; i++) I.push(base + geo.index.getX(i));
            else for (let i = 0; i < pa.count; i++) I.push(base + i);
            geo.dispose();
            return B;
          },
          box(w, h, d, x, y, z, col, o) { return B.add(new THREE.BoxGeometry(w, h, d), x, y, z, col, o); },
          quad(w, h, x, y, z, col, o) { return B.add(new THREE.PlaneGeometry(w, h), x, y, z, col, o); },
          cyl(r, h, x, y, z, col, o = {}) { return B.add(new THREE.CylinderGeometry(o.r1 ?? r, r, h, o.seg || 12), x, y, z, col, o); },
          build(mat) {
            if (!I.length) return null;
            const g = new THREE.BufferGeometry();
            g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
            g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
            g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
            g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
            g.setIndex(P.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(I, 1) : new THREE.Uint16BufferAttribute(I, 1));
            g.computeBoundingSphere();
            const m = new THREE.Mesh(g, mat); m.castShadow = false; m.receiveShadow = false;
            parent.add(m); return m;
          },
        };
        return B;
      }
      /* a row of bays: [{ x, z, ry, kind, seed }], each a whole shop; o.H the ceiling it stands under (the fascia
         reaches it), o.fascia its colour, o.mats to share one set of materials between rows */
      function shopRow(parent, bays, o = {}) {
        const lit = shopBatch(parent), metal = shopBatch(parent), glow = shopBatch(parent), post = shopBatch(parent),
              bright = shopBatch(parent), sign = shopBatch(parent), glass = shopBatch(parent), shut = shopBatch(parent);
        const goods = [], cans = [], fruit = [], gold = [];
        const FR = new THREE.Matrix4(); let BAY = null;
        const HW = 1.94, D = 2.4, CH = 2.75, MH = o.H || 3.6, ALU = 0xc4c8cc, STEEL = 0x9aa0a6;
        const put = (list, x, y, z, sx, sy, sz, col, ry = 0, rx = 0) => {
          _se4.set(rx, ry, 0, 'YXZ'); _sq4.setFromEuler(_se4);
          list.push({ m: new THREE.Matrix4().compose(_sv4.set(x, y, z), _sq4, _ss4.set(sx, sy, sz)).premultiply(FR), col });
        };
        /* goods along a shelf board from u0 to u1 (x when along x, z when along z), standing on height y, against `back`
           (the wall side's coordinate): packets, cans and bottles, a little gap between, dealt from the bay's own stream */
        const stock = (rnd, pal, along, u0, u1, y, back, depth, face, maxH = 0.32) => {
          let u = u0 + 0.02;
          while (u < u1 - 0.06) {
            const kind = rnd(), col = pal[Math.floor(rnd() * pal.length)];
            if (kind < 0.55) {                                         // a packet or a box
              const w = 0.07 + rnd() * 0.1, h = Math.min(maxH, 0.1 + rnd() * 0.24), d = Math.min(depth - 0.04, 0.1 + rnd() * 0.12);
              if (u + w > u1) break;
              const c = back + face * (d / 2 + 0.02);
              if (along === 'x') put(goods, u + w / 2, y + h / 2, c, w, h, d, col); else put(goods, c, y + h / 2, u + w / 2, d, h, w, col);
              u += w + 0.012;
            } else {                                                   // a row of cans or bottles, front to back
              const tall = rnd() < 0.4, r = tall ? 0.034 : 0.032, h = tall ? Math.min(maxH, 0.26) : 0.12;
              for (let k = 0; k < 2; k++) {
                const c = back + face * (0.06 + k * 0.08);
                if (along === 'x') put(cans, u + r, y + h / 2, c, r * 2, h, r * 2, col); else put(cans, c, y + h / 2, u + r, r * 2, h, r * 2, col);
              }
              u += r * 2 + 0.01;
            }
          }
        };
        /* an open steel shelf unit against a wall: uprights, boards, stock on every board */
        const shelfX = (rnd, pal, x0, x1, zBack, depth, tiers) => {
          for (const x of [x0, x1]) metal.box(0.04, tiers[tiers.length - 1] + 0.1, depth, x, (tiers[tiers.length - 1] + 0.1) / 2, zBack + depth / 2, STEEL);
          tiers.forEach((y, i) => { metal.box(x1 - x0, 0.025, depth, (x0 + x1) / 2, y, zBack + depth / 2, i % 2 ? 0xd8dadc : 0xcfd2d6);
            if (i < tiers.length - 1) stock(rnd, pal, 'x', x0 + 0.03, x1 - 0.03, y + 0.013, zBack, depth, 1, Math.min(0.32, tiers[i + 1] - y - 0.06)); });
          lit.quad(x1 - x0, tiers[tiers.length - 1], (x0 + x1) / 2, tiers[tiers.length - 1] / 2, zBack + 0.004, 0xdedcd4);   // its back panel
        };
        const shelfZ = (rnd, pal, z0, z1, xBack, depth, tiers, face) => {     // face −1: against the right wall, facing −x
          for (const z of [z0, z1]) metal.box(depth, tiers[tiers.length - 1] + 0.1, 0.04, xBack + face * depth / 2, (tiers[tiers.length - 1] + 0.1) / 2, z, STEEL);
          tiers.forEach((y, i) => { metal.box(depth, 0.025, z1 - z0, xBack + face * depth / 2, y, (z0 + z1) / 2, i % 2 ? 0xd8dadc : 0xcfd2d6);
            if (i < tiers.length - 1) stock(rnd, pal, 'z', z0 + 0.03, z1 - 0.03, y + 0.013, xBack, depth, face, Math.min(0.32, tiers[i + 1] - y - 0.06)); });
        };
        const chair = (x, z, col, ry = 0) => {                           // a plastic chair: seat, back, four legs
          const c = Math.cos(ry), s = Math.sin(ry), at = (dx, dz) => [x + dx * c + dz * s, z - dx * s + dz * c];
          let p = at(0, 0); lit.box(0.42, 0.05, 0.42, p[0], 0.45, p[1], col, { ry });
          p = at(0, 0.2); lit.box(0.42, 0.4, 0.04, p[0], 0.68, p[1], col, { ry, rx: 0.12 });
          for (const [dx, dz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) { p = at(dx, dz); metal.box(0.025, 0.44, 0.025, p[0], 0.22, p[1], 0x444444); }
        };
        const aBoard = (x, z, cell, frame = 0x2a2a2a) => {                  // an A-board on the corridor's floor
          lit.box(0.54, 0.86, 0.03, x, 0.44, z, frame, { rx: -0.16 });
          post.quad(0.48, 0.48, x, 0.56, z, 0xffffff, { rx: -0.16, cell });
          lit.box(0.54, 0.86, 0.03, x, 0.44, z - 0.14, frame, { rx: 0.16 });
        };
        const pot = (x, z, h = 0.34) => {                                  // a potted palm: a pot, a fan of leaves
          lit.cyl(0.15, h, x, h / 2, z, 0xa8582a, { r1: 0.19, seg: 12 });
          for (let k = 0; k < 7; k++) put(goods, x + Math.cos(k * 0.9) * 0.12, h + 0.32, z + Math.sin(k * 0.9) * 0.12, 0.05, 0.62, 0.16, 0x2f7a32, k * 0.9, 0.35);
        };
        const DRESS = {
          grocery(K, rnd) {
            shelfX(rnd, K.pal, -1.86, 1.86, -D + 0.02, 0.42, [0.1, 0.5, 0.9, 1.3, 1.7, 2.06]);
            shelfZ(rnd, K.pal, -1.92, -0.62, HW - 0.02, 0.36, [0.1, 0.48, 0.86, 1.24, 1.62], -1);
            if (!K.noFridge) {                                             // the drinks fridge on the left: open-fronted behind glass, lit inside
              const fx = -HW + 0.36, fz = -1.25;
              lit.box(0.05, 2.0, 0.64, -HW + 0.035, 1.0, fz, 0xe6e6e8);
              for (const s of [-1, 1]) lit.box(0.7, 2.0, 0.04, fx, 1.0, fz + s * 0.3, 0xe6e6e8);
              lit.box(0.7, 0.16, 0.64, fx, 0.08, fz, 0xe6e6e8); lit.box(0.72, 0.24, 0.66, fx, 2.12, fz, 0xc8201a);
              glow.quad(0.56, 1.72, -HW + 0.062, 1.02, fz, 0xdcecff, { ry: Math.PI / 2 });
              for (let r = 0; r < 4; r++) {
                metal.box(0.6, 0.02, 0.56, fx + 0.02, 0.28 + r * 0.43, fz, 0xd0d4d8);
                for (let k = 0; k < 6; k++) for (let j = 0; j < 2; j++) put(cans, -HW + 0.34 + j * 0.16, 0.42 + r * 0.43, fz - 0.22 + k * 0.088, 0.062, 0.25, 0.062, K.pal[(r * 3 + k + j) % K.pal.length]);
              }
              glass.quad(0.6, 1.76, -HW + 0.712, 1.02, fz, 0xffffff, { ry: Math.PI / 2 });
            } else shelfZ(rnd, K.pal, -1.92, -0.62, -HW + 0.02, 0.36, [0.1, 0.48, 0.86, 1.24, 1.62], 1);
            // the till by the door
            lit.box(0.86, 0.95, 0.46, 1.25, 0.475, -0.5, 0xd8d0c0); lit.box(0.92, 0.04, 0.52, 1.25, 0.97, -0.5, 0x3a3a3a);
            lit.box(0.3, 0.16, 0.22, 1.2, 1.07, -0.55, 0x1a1a1a); glow.quad(0.2, 0.1, 1.2, 1.12, -0.437, 0x7ad8ff);
            // at the door: produce in crates on a stepped stand, sacks of rice
            lit.box(1.5, 0.42, 0.5, -1.0, 0.21, 0.4, 0x6a4a2a); lit.box(1.5, 0.3, 0.32, -1.0, 0.57, 0.3, 0x6a4a2a);
            const cr = [[-1.37, 0.47, 0.5, 0xf2b81c], [-0.63, 0.47, 0.5, 0x6ab42a], [-1.37, 0.77, 0.3, 0xd8201a], [-0.63, 0.77, 0.3, 0xf28a1c]];
            for (const [x, y, z, col] of cr) {
              lit.box(0.66, 0.14, 0.32, x, y, z, rnd() < 0.5 ? 0x2a6a3a : 0x9a6a3a);
              for (let k = 0; k < 18; k++) put(fruit, x - 0.27 + (k % 6) * 0.11 + rnd() * 0.02, y + 0.08 + (k > 11 ? 0.06 : 0), z - 0.1 + Math.floor(k / 6) % 2 * 0.1, 0.1, 0.09, 0.1, col);
            }
            for (let k = 0; k < 3; k++) { lit.box(0.44, 0.22, 0.62, 1.32, 0.11 + k * 0.22, 0.36, 0xf4f0e2, { ry: k * 0.08 }); }
            post.quad(0.4, 0.3, 1.32, 0.55, 0.672, 0xffffff, { cell: PC('rice') });
            post.quad(0.5, 0.5, -1.3, 1.5, -0.025, 0xffffff, { cell: PC('noodles') });
          },
          travel(K, rnd) {
            lit.box(2.3, 0.75, 0.6, -0.15, 0.375, -1.78, 0xe8eef4); lit.box(2.4, 0.04, 0.66, -0.15, 0.77, -1.78, 0x2a4a7a);
            for (const x of [-0.75, 0.45]) { lit.box(0.5, 0.33, 0.04, x, 1.04, -1.9, 0x121214); glow.quad(0.46, 0.29, x, 1.04, -1.878, 0x9ad0ff); metal.box(0.04, 0.12, 0.04, x, 0.85, -1.9, 0x333333); }
            chair(-0.75, -2.15, 0x2a2a2e, Math.PI); chair(-0.6, -1.12, 0x1e5aa8); chair(0.45, -1.12, 0x1e5aa8);
            [['bangkok', -1.2], ['phuket', 0], ['hatyai', 1.2]].forEach(([k, x]) => { lit.box(0.68, 0.68, 0.02, x, 1.78, -D + 0.012, 0xf2f2f2); post.quad(0.62, 0.62, x, 1.78, -D + 0.024, 0xffffff, { cell: PC(k) }); });
            // the brochure rack on the right wall, the departures on the left
            lit.box(0.04, 1.2, 1.1, HW - 0.04, 1.3, -1.0, 0xd8d8d8);
            for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) put(goods, HW - 0.09, 0.86 + r * 0.29, -1.38 + k * 0.25, 0.03, 0.22, 0.16, [0x1e5aa8, 0xf2b81c, 0xd8261c, 0x2a8a3a, 0xe84a8a][(r + k * 2) % 5], 0, 0.18);
            bright.quad(0.9, 0.9, -HW + 0.02, 1.6, -1.2, 0xffffff, { ry: Math.PI / 2, cell: PC('timetable') });
            aBoard(1.3, 0.55, PC('coach'));
            // a brochure stand at the door
            metal.box(0.04, 1.2, 0.04, -1.35, 0.6, 0.42, 0x555555); metal.box(0.4, 0.03, 0.3, -1.35, 0.02, 0.42, 0x555555);
            for (let k = 0; k < 3; k++) put(goods, -1.35, 0.55 + k * 0.28, 0.5, 0.36, 0.22, 0.03, [0x2a8a3a, 0x1e5aa8, 0xe86a1a][k], 0, -0.2);
            post.quad(0.48, 0.48, 1.32, 1.45, -0.025, 0xffffff, { cell: PC('phuket') });
          },
          food(K, rnd) {
            metal.box(3.72, 0.92, 0.62, 0, 0.46, -D + 0.33, 0xc0c4c8); metal.box(3.76, 0.04, 0.66, 0, 0.94, -D + 0.33, 0xdadde0);
            for (let k = 0; k < 4; k++) put(cans, -1.3 + k * 0.85, 1.08, -D + 0.3, 0.32, 0.26, 0.32, 0xb8bcc0);         // the pots
            glass.quad(3.6, 0.3, 0, 1.12, -D + 0.66, 0xffffff);
            for (let k = 0; k < 6; k++) put(goods, -1.5 + k * 0.6, 0.985, -D + 0.52, 0.42, 0.05, 0.22, [0xd8501c, 0xe8c040, 0x3a8a2a, 0x7a3a1a, 0xc8642a, 0xf0e0b0][k]);
            bright.quad(1.5, 0.75, -0.55, 1.88, -D + 0.012, 0xffffff, { cell: PC('menu') });
            post.quad(0.8, 0.8, 1.15, 1.85, -D + 0.012, 0xffffff, { cell: PC('tomyum') });
            for (const x of [-0.95, 0.85]) {                               // two tables, stools round them
              lit.box(0.64, 0.03, 0.64, x, 0.74, -1.05, 0xe6dcc8); metal.box(0.05, 0.72, 0.05, x, 0.37, -1.05, 0x6a6a6a); metal.box(0.4, 0.02, 0.4, x, 0.01, -1.05, 0x6a6a6a);
              for (const [dx, dz] of [[-0.45, 0], [0.45, 0], [0, 0.42]]) lit.cyl(0.15, 0.45, x + dx, 0.225, -1.05 + dz, (dx + dz) > 0 ? 0xd8261c : 0x1e5aa8, { r1: 0.13 });
            }
            /* two at lunch, one at each table, turned to it (real seated people baked to a still — the v21.16 rule; a
               phone seats the one) */
            const dine = (who, lx, lz, fx, fz, low) => {
              const v = new THREE.Vector3(lx, 0.45, lz).applyMatrix4(FR);
              SHOP_SEATED.push({ who, parent, x: v.x, y: v.y, z: v.z, ry: (BAY.ry || 0) + Math.atan2(fx, fz), low });
            };
            dine('sitman', -1.4, -1.05, 1, 0, true);
            dine('sitwoman', 1.3, -1.05, -1, 0, false);
            // outside: a table for two and the menu on an easel
            lit.box(0.6, 0.03, 0.6, -1.25, 0.74, 0.5, 0xe6dcc8); metal.box(0.05, 0.72, 0.05, -1.25, 0.37, 0.5, 0x6a6a6a);
            for (const dx of [-0.42, 0.42]) lit.cyl(0.15, 0.45, -1.25 + dx, 0.225, 0.5, 0x1e5aa8, { r1: 0.13 });
            aBoard(1.32, 0.5, PC('menu'), 0x5a2a0a);
            post.quad(0.46, 0.46, 1.32, 1.5, -0.025, 0xffffff, { cell: PC('tomyum') });
          },
          massage(K, rnd) {
            lit.box(1.0, 0.95, 0.46, 1.28, 0.475, -0.62, 0x6a2a3a); lit.box(1.06, 0.04, 0.52, 1.28, 0.97, -0.62, 0xe8d8c8);
            lit.cyl(0.07, 0.14, 1.45, 1.06, -0.62, 0xf4f2ee);                                                                    // an orchid on the desk
            for (let k = 0; k < 6; k++) put(fruit, 1.45 + Math.sin(k) * 0.08, 1.25 + k * 0.05, -0.62 + Math.cos(k) * 0.05, 0.07, 0.05, 0.07, k % 2 ? 0xd85aa8 : 0xf4e6f4);
            for (const x of [-1.25, -0.12]) {                               // two foot-massage recliners
              lit.box(0.64, 0.36, 1.0, x, 0.18, -1.72, 0x4a1414); lit.box(0.62, 0.12, 0.6, x, 0.42, -1.82, 0x7a2424);
              lit.box(0.62, 0.78, 0.14, x, 0.78, -2.18, 0x7a2424, { rx: -0.34 });
              for (const s of [-1, 1]) lit.box(0.1, 0.2, 0.62, x + s * 0.33, 0.56, -1.86, 0x4a1414);
              lit.box(0.4, 0.3, 0.4, x, 0.15, -0.92, 0x7a2424); put(goods, x, 0.31, -0.92, 0.36, 0.02, 0.36, 0xf2f0ea);
            }
            metal.box(1.5, 0.03, 0.03, 1.15, 2.28, -1.45, 0xc8b89a);        // the curtain on its rail
            for (let k = 0; k < 8; k++) lit.box(0.19, 2.04, 0.02, 0.48 + k * 0.19, 1.24, -1.45 + (k % 2) * 0.05, 0xd8b88a, { ry: k % 2 ? 0.32 : -0.32 });
            post.quad(0.7, 0.7, -0.7, 1.72, -D + 0.012, 0xffffff, { cell: PC('massage') });
            lit.box(0.66, 0.66, 0.02, 0.62, 1.78, -D + 0.012, 0xc89a3a); post.quad(0.6, 0.6, 0.62, 1.78, -D + 0.024, 0xffffff, { cell: PC('elephant') });
            // outside: the price list on an easel, a palm
            for (const s of [-1, 1]) metal.box(0.03, 1.3, 0.03, -1.3 + s * 0.22, 0.62, 0.52, 0x5a3a1a, { rz: s * -0.12 });
            post.quad(0.52, 0.52, -1.3, 1.02, 0.56, 0xffffff, { rx: -0.12, cell: PC('massage') });
            pot(1.55, 0.38);
          },
          gold(K, rnd) {
            const cases = [[0, -1.98, 3.5, 0.55], [-1.58, -1.12, 0.5, 1.0], [1.58, -1.12, 0.5, 1.0]];
            for (const [x, z, w, d] of cases) {                              // the lit glass cases: a red base, a bright bed, gold on it, glass over
              lit.box(w, 0.86, d, x, 0.43, z, 0x5a0a08); glow.quad(w - 0.06, d - 0.06, x, 0.865, z, 0xfff0c8, { rx: -Math.PI / 2 });
              glass.box(w, 0.3, d, x, 1.02, z, 0xffffff);
              metal.box(w + 0.02, 0.025, d + 0.02, x, 1.18, z, 0xd8b04a);
              const n = Math.round(w * d * 26);
              for (let k = 0; k < n; k++) {
                const gx = x + (rnd() - 0.5) * (w - 0.12), gz = z + (rnd() - 0.5) * (d - 0.12);
                if (rnd() < 0.5) put(gold, gx, 0.885, gz, 0.11, 0.015, 0.11, 0xffc84a, rnd() * 3); else put(gold, gx, 0.9, gz, 0.04, 0.05, 0.16, 0xffd86a, rnd() * 3);
              }
            }
            lit.box(1.0, 1.0, 0.02, 0, 1.78, -D + 0.012, 0xd8a83a); bright.quad(0.92, 0.92, 0, 1.78, -D + 0.024, 0xffffff, { cell: PC('goldrate') });
            lit.box(0.6, 0.9, 0.55, -1.5, 0.45, -2.05, 0x3a3a3c); metal.box(0.08, 0.08, 0.04, -1.45, 0.6, -1.76, 0xd8b04a);   // the safe
            for (const x of [-1.2, 1.2]) put(fruit, x, 2.35, -1.2, 0.26, 0.32, 0.26, 0xd8201a);                                // two red lanterns
            for (const s of [-1, 1]) for (let k = 0; k < 6; k++) metal.box(0.025, 2.2, 0.025, s * (HW - 0.12 - k * 0.06), 1.1, -0.06, 0x8a8e92);   // the grille, folded back
          },
          phone(K, rnd) {
            lit.box(2.6, 0.95, 0.5, -0.4, 0.475, -1.22, 0x2a2a2e); glass.box(2.6, 0.04, 0.5, -0.4, 0.97, -1.22, 0xffffff);
            for (let k = 0; k < 9; k++) { const x = -1.55 + k * 0.29; put(goods, x, 0.93, -1.22, 0.075, 0.012, 0.15, 0x111111, 0.1); glow.quad(0.06, 0.12, x, 0.937, -1.22, [0x3a9ae8, 0xe84a8a, 0x3ad88a][k % 3], { rx: -Math.PI / 2, rz: 0.1 }); }
            lit.box(3.6, 1.62, 0.03, 0, 1.46, -D + 0.016, 0xdcdcd4);                                                          // the wall of cases
            for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) put(goods, -1.47 + c * 0.42, 0.86 + r * 0.25, -D + 0.05, 0.13, 0.2, 0.025, K.pal[(r * 5 + c * 3) % K.pal.length]);
            lit.box(0.04, 0.52, 0.88, HW - 0.04, 1.95, -1.4, 0x111111); glow.quad(0.82, 0.46, HW - 0.065, 1.95, -1.4, 0x3a8ae8, { ry: -Math.PI / 2 });
            chair(-0.4, -1.9, 0x2a2a2e, Math.PI);
            aBoard(1.32, 0.5, PC('sim'), 0x0a1a4a);
            post.quad(0.46, 0.46, -1.32, 1.45, -0.025, 0xffffff, { cell: PC('sim') });
          },
          money(K, rnd) {
            lit.box(3.8, 1.02, 0.5, 0, 0.51, -0.95, 0x1e3a2e); lit.box(3.84, 0.04, 0.56, 0, 1.04, -0.95, 0xc8ccc4);
            glass.quad(3.8, 1.2, 0, 1.66, -0.95, 0xffffff); metal.box(3.84, 0.04, 0.04, 0, 2.27, -0.95, ALU);
            for (const x of [-1.0, 1.0]) { lit.box(0.4, 0.06, 0.24, x, 1.07, -0.85, 0x2a2a2a); metal.box(0.03, 1.2, 0.03, x * 0.5, 1.66, -0.95, ALU); }
            bright.quad(1.5, 1.5, 0.3, 1.55, -D + 0.012, 0xffffff, { cell: PC('rates') });
            lit.box(0.6, 0.9, 0.55, -1.45, 0.45, -2.05, 0x3a3a3c);
            post.quad(0.4, 0.4, -1.35, 1.6, -0.025, 0xffffff, { cell: PC('rates') });     // (on the left pane: on the right it stood over the big board)
          },
          tickets(K, rnd) {
            lit.box(1.9, 0.95, 0.56, -0.7, 0.475, -1.6, 0xd8261c); lit.box(1.96, 0.04, 0.6, -0.7, 0.97, -1.6, 0xf4f0e6);
            lit.box(0.48, 0.32, 0.04, -0.9, 1.12, -1.75, 0x121214); glow.quad(0.44, 0.28, -0.9, 1.12, -1.728, 0x9ad0ff);
            chair(-0.7, -2.05, 0x2a2a2e, Math.PI); chair(-0.9, -0.95, 0xd8261c);
            bright.quad(1.2, 1.2, 0.95, 1.7, -D + 0.012, 0xffffff, { cell: PC('timetable') });
            post.quad(0.7, 0.7, -0.8, 1.85, -D + 0.012, 0xffffff, { cell: PC('coach') });
            post.quad(0.6, 0.6, -HW + 0.012, 1.7, -0.9, 0xffffff, { ry: Math.PI / 2, cell: PC('hatyai') });
            lit.box(0.42, 0.62, 0.24, 1.3, 0.31, -0.55, 0x2a4a8a); metal.box(0.2, 0.2, 0.02, 1.3, 0.72, -0.55, 0x333333);        // luggage, waiting
            lit.box(0.38, 0.55, 0.22, 1.62, 0.275, -0.85, 0x8a2a2a);
            for (let k = 0; k < 3; k++) lit.box(0.5, 0.36, 0.4, -1.55 + (k % 2) * 0.06, 0.18 + k * 0.36, -0.45, 0xb88a5a, { ry: k * 0.1 });
            aBoard(-1.3, 0.55, PC('hatyai'), 0x8e0e08);
            post.quad(0.46, 0.46, 1.32, 1.5, -0.025, 0xffffff, { cell: PC('coach') });
          },
        };
        for (const bay of bays) {
          FR.makeRotationY(bay.ry || 0).setPosition(bay.x, 0, bay.z); BAY = bay;
          for (const b of [lit, metal, glow, post, bright, sign, glass, shut]) b.frame(FR);
          const K = SHOP_KINDS[bay.kind], rnd = rng(bay.seed || 2118);
          // the fascia over the front and its lightbox (every bay, the shut one's long dark)
          lit.quad(2 * HW + 0.24, MH - CH, 0, CH + (MH - CH) / 2, 0.004, o.fascia || 0xe2d8c6);
          lit.box(3.74, 0.64, 0.12, 0, CH + 0.43, 0.064, 0x1c1c1e);
          sign.quad(3.64, 0.56, 0, CH + 0.43, 0.126, K.dress === 'shut' || bay.closed ? 0x8a8a8a : 0xffffff, { cell: SIGN_CELL(K.sign) });
          if (K.dress === 'shut' || bay.closed) {                          // a roller shutter down, a poster on it
            shut.quad(2 * HW, CH, 0, CH / 2, -0.02, 0xcfd2d0);
            lit.box(2 * HW, 0.2, 0.24, 0, CH - 0.1, -0.06, 0x5c6066);
            if (K.dress === 'shut') {                                      // (World S: a shop only closed for the night has no TO LET)
              post.quad(0.62, 0.62, 0.7, 1.45, -0.012, 0xffffff, { cell: PC('tolet') });
              post.quad(0.5, 0.5, -0.9, 1.3, -0.012, 0xf0e8e0, { cell: PC('calendar'), rz: 0.04 });
            }
            continue;
          }
          // the shell: floor, back and side walls, ceiling and its lit panels, the skirting
          lit.quad(2 * HW, D, 0, 0.006, -D / 2, K.floor, { rx: -Math.PI / 2 });
          lit.quad(2 * HW, CH, 0, CH / 2, -D, K.wall);
          lit.quad(D, CH, -HW, CH / 2, -D / 2, K.wall, { ry: Math.PI / 2 });
          lit.quad(D, CH, HW, CH / 2, -D / 2, K.wall, { ry: -Math.PI / 2 });
          lit.quad(2 * HW, D, 0, CH, -D / 2, 0xeeece6, { rx: Math.PI / 2 });
          for (const sx of [-0.95, 0.95]) glow.quad(0.56, 1.12, sx, CH - 0.008, -D * 0.52, K.lamp, { rx: Math.PI / 2 });
          lit.box(2 * HW, 0.09, 0.012, 0, 0.045, -D + 0.006, 0x5a5450);
          // the front: aluminium posts, the door's mullions, a transom, a sill; glass in the sides and over the door
          for (const s of [-1, 1]) metal.box(0.07, CH, 0.09, s * (HW - 0.035), CH / 2, 0, ALU);
          for (const s of [-1, 1]) metal.box(0.05, 2.25, 0.08, s * 0.6, 1.125, 0, ALU);
          metal.box(2 * HW, 0.06, 0.09, 0, 2.25, 0, ALU); metal.box(2 * HW, 0.05, 0.1, 0, 0.025, 0, ALU);
          for (const s of [-1, 1]) glass.quad(HW - 0.66, 2.16, s * (0.6 + (HW - 0.6) / 2), 1.13, -0.012, 0xffffff);
          glass.quad(2 * HW - 0.1, 0.42, 0, 2.5, -0.012, 0xffffff);
          /* the two door leaves folded back into the shop: glass in an aluminium FRAME — two stiles, a head rail, a kick
             rail and a pull bar on each face (the first build drew each leaf as one solid aluminium slab, and every front
             read as two grey boards standing in its doorway) */
          for (const s of [-1, 1]) {
            const lx = s * 0.57;
            for (const z of [-0.06, -0.56]) metal.box(0.035, 2.18, 0.045, lx, 1.11, z, ALU);
            metal.box(0.035, 0.07, 0.54, lx, 2.165, -0.31, ALU); metal.box(0.035, 0.18, 0.54, lx, 0.11, -0.31, ALU);
            for (const f of [-1, 1]) {
              metal.box(0.018, 0.46, 0.018, lx + f * 0.05, 1.08, -0.47, 0xdfe2e4);
              for (const y of [0.88, 1.28]) metal.box(0.04, 0.014, 0.014, lx + f * 0.03, y, -0.47, 0xdfe2e4);
            }
            glass.quad(0.5, 2.1, lx, 1.11, -0.31, 0xffffff, { ry: s * Math.PI / 2 });
          }
          lit.box(1.1, 0.012, 0.56, 0, 0.012, -0.34, 0x34302e);          // the doormat
          DRESS[K.dress](K, rnd);
        }
        // built: one mesh a material, the goods instanced (a material nothing ended up using is let go at once)
        const M = {
          lit: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78 }),
          metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.55 }),
          glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
          post: new THREE.MeshStandardMaterial({ map: SHOP_POSTERS, vertexColors: true, roughness: 0.55, emissive: 0xffffff, emissiveMap: SHOP_POSTERS, emissiveIntensity: 0.22 }),
          bright: new THREE.MeshBasicMaterial({ map: SHOP_POSTERS, vertexColors: true }),
          sign: new THREE.MeshBasicMaterial({ map: SHOP_SIGNS, vertexColors: true }),
          glass: new THREE.MeshStandardMaterial({ color: 0xdfeaf0, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide }),
          shut: (() => { const t = tex(makeShutter(THREE, cnv)); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 2.6); return new THREE.MeshStandardMaterial({ map: t, vertexColors: true, roughness: 0.6, metalness: 0.3 }); })(),
          goods: new THREE.MeshStandardMaterial({ roughness: 0.55 }),
          gold: new THREE.MeshStandardMaterial({ roughness: 0.25, metalness: 0.6, emissive: 0x5a3a08, emissiveIntensity: 0.55 }) };
        const out = [lit.build(M.lit), metal.build(M.metal), glow.build(M.glow), post.build(M.post),
                     bright.build(M.bright), sign.build(M.sign), glass.build(M.glass), shut.build(M.shut)];
        const inst = (list, geo, mat) => {
          if (!list.length) { geo.dispose(); return null; }
          const im = new THREE.InstancedMesh(geo, mat, list.length);
          list.forEach((g, i) => { im.setMatrixAt(i, g.m); im.setColorAt(i, _sc4.set(g.col)); });
          im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true;
          im.computeBoundingSphere(); im.castShadow = false; im.receiveShadow = false; parent.add(im); return im;
        };
        out.push(inst(goods, new THREE.BoxGeometry(1, 1, 1), M.goods),
                 inst(cans, new THREE.CylinderGeometry(0.5, 0.5, 1, 10), M.goods),
                 inst(fruit, new THREE.SphereGeometry(0.5, 10, 8), M.goods),
                 inst(gold, new THREE.BoxGeometry(1, 1, 1), M.gold));
        const used = new Set(out.filter(Boolean).map(m => m.material));
        for (const m of Object.values(M)) if (!used.has(m)) m.dispose();
        return out.filter(Boolean);
      }

      /* ============================================== THE MALL, past the glass
         Golden Mile Complex's corridor (v21.2: Chad names the mall): terrazzo, a
         low ceiling of fluorescent troughs, square columns clad in tile, the
         neighbours' fronts on both sides. Nothing out here is walkable in
         play — it is what the glass looks onto, and the film's way in. */
      {
        const W = MALL.x1 - MALL.x0, D = MALL.z1 - MALL.z0, mz = (MALL.z0 + MALL.z1) / 2;
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), matTerr); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, mz); fl.receiveShadow = true; mallG.add(fl);
        /* the ceiling runs 0.3 m into both walls, and a solid wall stands behind the far side's shopfronts: the fronts
           are 2.95 m planes under a 3.6 m ceiling, and the first film's walk showed the SKY over every one of them */
        const ce = new THREE.Mesh(new THREE.PlaneGeometry(W, D + 0.6), matMallCeil); ce.rotation.x = Math.PI / 2; ce.position.set(0, MALL.H, mz); mallG.add(ce);
        box(W, MALL.H, 0.2, 0, MALL.H / 2, MALL.z1 + 2.55, matWallB, mallG, false);   // (v21.18: behind the far side's shops, which are built now)
        const matTubeOff = new THREE.MeshStandardMaterial({ color: 0x8a8e92, roughness: 0.5 });       // (World S: after hours, every other one off)
        for (let i = 0; i < 7; i++) { const t = box(2.4, 0.04, 0.12, -12 + i * 4, MALL.H - 0.02, mz, i % 2 ? matTubeOff : matTube, mallG, false); t.castShadow = false; }
        /* the neighbours (v21.18: BUILT, shopRow above — they were one painted plane each): across the corridor
           facing it (−z), the shop's glass looking onto the kitchen, the massage parlour and the goldsmith; and on our
           side facing +z, the film's walk passing the coach agency and the money changer */
        shopRow(mallG, [                                                   // (World S: `closed` — every one shut for the night)
          { x: -12, z: MALL.z1, ry: Math.PI, kind: 'travel', seed: 11, closed: true }, { x: -8, z: MALL.z1, ry: Math.PI, kind: 'grocery', seed: 12 },   // (CP9: open, behind its own shutter below)
          { x: -4, z: MALL.z1, ry: Math.PI, kind: 'food', seed: 13, closed: true },    { x: 0, z: MALL.z1, ry: Math.PI, kind: 'massage', seed: 14, closed: true },
          { x: 4, z: MALL.z1, ry: Math.PI, kind: 'gold', seed: 15, closed: true },     { x: 8, z: MALL.z1, ry: Math.PI, kind: 'phone', seed: 16, closed: true },
          { x: 12, z: MALL.z1, ry: Math.PI, kind: 'shut', seed: 17 },
          { x: -11.5, z: MALL.z0, ry: 0, kind: 'shut', seed: 21 },                     { x: -7.5, z: MALL.z0, ry: 0, kind: 'snack', seed: 22, closed: true },
          { x: 7.5, z: MALL.z0, ry: 0, kind: 'money', seed: 23, closed: true },        { x: 11.5, z: MALL.z0, ry: 0, kind: 'tickets', seed: 24, closed: true }]);
        /* (CP9) the GROCER'S, open behind a roller shutter of its own — down in play like every neighbour's, and rolled down
           on the opening film's walk as he passes: the one neighbour still closing up. The neighbours' own shutter, by its
           numbers (the texture's repeat, the colour, the roller box); rolled by its height, the slats riding its foot */
        { const tS = tex(makeShutter(THREE, cnv)); tS.wrapS = tS.wrapT = THREE.RepeatWrapping; tS.repeat.set(4, 2.6);
          grocerShutter = new THREE.Mesh(new THREE.PlaneGeometry(3.88, 2.75), new THREE.MeshStandardMaterial({ map: tS, color: 0xcfd2d0, roughness: 0.6, metalness: 0.3 }));
          grocerShutter.rotation.y = Math.PI; grocerShutter.position.set(-8, 2.75 / 2, MALL.z1 + 0.02); grocerShutter.userData.stay = 1; mallG.add(grocerShutter);
          box(3.88, 0.2, 0.24, -8, 2.75 - 0.1, MALL.z1 + 0.06, new THREE.MeshStandardMaterial({ color: 0x5c6066, roughness: 0.5 }), mallG, false); }
        // the piers between the far side's shops, and on our side the wall where no shop is
        for (let i = 1; i < 7; i++) box(0.2, MALL.H, 0.3, MALL.x0 + i * 4, MALL.H / 2, MALL.z1 + 0.06, matWallB, mallG, false);
        for (const s of [-1, 1]) {
          box(1.05, MALL.H, 0.2, s * 5.035, MALL.H / 2, -0.14, matWallB, mallG, false);   // (v22.3: its end 1 cm inside the shop's side wall, whose face it shared)
          box(0.2, MALL.H, 0.3, s * 9.5, MALL.H / 2, -0.1, matWallB, mallG, false);
          box(0.56, MALL.H, 0.2, s * 13.72, MALL.H / 2, -0.14, matWallB, mallG, false);
        }
        box(SHOP.x1 - SHOP.x0, MALL.H - SHOP.H, 0.2, 0, SHOP.H + (MALL.H - SHOP.H) / 2, 0.04, matWallB, mallG, false);
        for (const s of [-1, 1]) box(0.2, MALL.H, D + 0.4, s * MALL.x1, MALL.H / 2, mz, matWallB, mallG, false);
        /* v21.18 · THE CORRIDOR'S END, where the film's walk looks (on a phone, the middle of the picture: it was a bare
           wall): a lift lobby — two lift doors in steel frames, a floor lamp over each, the call buttons — the mall's
           directory between them, and the green EXIT hung from the ceiling before it */
        /* (CP13, the films' second vision review: chapter 5's walk goes the OTHER way, out of this lobby toward +x, and
           for its first five seconds a phone's frame held the far end — a bare wall. A second lobby stands there now, the
           first one mirrored: a mall has lifts at both ends of a corridor) */
        { const steel = new THREE.MeshStandardMaterial({ color: 0xc2c8ce, roughness: 0.26, metalness: 0.55 }),
                frameS = new THREE.MeshStandardMaterial({ color: 0x8c9298, roughness: 0.35, metalness: 0.5 }),
                lamp = new THREE.MeshBasicMaterial({ color: 0xffb648 }), dark = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.5 }),
                dirM = new THREE.MeshBasicMaterial({ map: tex(makeMallDirectory(THREE, cnv)), color: 0xe6e6e6 }),
                exitM = new THREE.MeshBasicMaterial({ map: tex(makeExitSign(THREE, cnv)) }),
                exitBox = new THREE.MeshStandardMaterial({ color: 0xe8e8e2, roughness: 0.5 });
          for (const e of [1, -1]) {                                    // e: the way into the corridor from that end's wall
            const ex = -e * (MALL.x1 - 0.1);                            // the end wall's inner face
            for (const z of [1.05, 3.95]) {
              box(0.06, 2.42, 1.3, ex + e * 0.03, 1.21, z, frameS, mallG, false);
              for (const sd of [-1, 1]) box(0.04, 2.24, 0.56, ex + e * 0.08, 1.12, z + sd * 0.285, steel, mallG, false);
              box(0.05, 0.02, 0.012, ex + e * 0.1, 1.12, z, dark, mallG, false);
              box(0.04, 0.18, 0.52, ex + e * 0.05, 2.62, z, dark, mallG, false); plane(0.16, 0.08, lamp, ex + e * 0.075, 2.62, z, e * Math.PI / 2, mallG);
              box(0.03, 0.26, 0.11, ex + e * 0.05, 1.12, z + (z < 2.5 ? 0.82 : -0.82), frameS, mallG, false);
              for (const y of [1.07, 1.17]) plane(0.034, 0.034, lamp, ex + e * 0.068, y, z + (z < 2.5 ? 0.82 : -0.82), e * Math.PI / 2, mallG);
            }
            box(0.05, 1.5, 1.0, ex + e * 0.025, 1.5, 2.5, dark, mallG, false);
            plane(0.92, 1.38, dirM, ex + e * 0.055, 1.5, 2.5, e * Math.PI / 2, mallG);
            box(0.08, 0.3, 0.7, ex + e * 1.6, MALL.H - 0.42, 2.5, exitBox, mallG, false);
            for (const sd of [-1, 1]) plane(0.64, 0.24, exitM, ex + e * 1.6 + sd * 0.041, MALL.H - 0.42, 2.5, sd * Math.PI / 2, mallG);
            for (const sd of [-0.25, 0.25]) box(0.012, 0.27, 0.012, ex + e * 1.6, MALL.H - 0.135, 2.5 + sd, frameS, mallG, false);
          }
        }
        // the shop's own lightbox over its front
        const lbM = new THREE.MeshBasicMaterial({ map: tex(makeLightbox(THREE, cnv)) });
        plane(4.2, 0.6, lbM, 0, SHOP.H + 0.36, 0.15, 0, mallG).userData.stay = 1;
        // two columns clad in small tiles
        for (const s of [-1, 1]) box(0.6, MALL.H, 0.6, s * 7.0, MALL.H / 2, 3.2, new THREE.MeshStandardMaterial({ color: 0xcfc6b4, roughness: 0.6 }), mallG);
        /* (v21.2: the HAPPY VESAK DAY banner that hung across the corridor is gone — Buddha Day is an uposatha day) */
      }

      insideAsItWas(ctx, THREE, { mallG, shopG, shell: shellAt.length === 4 ? [...shopG.children.slice(shellAt[0], shellAt[1]), ...shopG.children.slice(shellAt[2], shellAt[3])] : [] });
      return { shopG, mallG, SHOP, MALL, DOOR, LCNT, RCNT, ALTAR, OWN, LPT, MSTR, CLOCK, lpCase, clockTo, flames, doorLeaves, grocerShutter };
    }
    const SH = buildShop();

    /* ============================================== THE COUNTER (CP5, §4.0b)
       On the owner's glass between him and the player: the red bundle and — once he has opened it — its cloth with the
       three on it, the old auntie's music box, his card and pen, then the paper bag. Each is SET DOWN the way chapter 4's
       owner set the Hanuman on its stand (e3c4's standShow): a beat into his line it rises the last 5 cm into its place
       and grows from 0.6 to its size in about a fifth of a second. His takes never bring his hands to the glass, so a
       thing he puts down arrives on his words; nothing is ever seen to slide across the counter by itself. */
    function mkSet(obj, s0 = 1) {
      const S = { obj, to: 0, k: 0, y0: obj ? obj.position.y : 0, s0 };
      cntLive.sets.push(S);
      if (obj) setDraw(S);
      return S;
    }
    function setDraw(S) {
      if (!S || !S.obj) return;
      const e = smooth(S.k);
      S.obj.visible = S.k > 0.002;
      S.obj.position.y = S.y0 - 0.05 * (1 - e);
      S.obj.scale.setScalar(S.s0 * (0.6 + 0.4 * e));
    }
    function setShow(S, on, now) { if (!S) return; S.to = on ? 1 : 0; if (now) S.k = S.to; setDraw(S); }
    function setsTick(wdt) {
      for (const S of cntLive.sets) {
        if (S.k === S.to) continue;
        S.k += (S.to - S.k) * (1 - Math.exp(-wdt / 0.16));
        if (Math.abs(S.to - S.k) < 0.003) S.k = S.to;
        setDraw(S);
      }
    }
    function buildCounter() {
      const G = SH.shopG, T = CNT.y;
      const mCloth = M({ map: tex(makeRedClothT(THREE, cnv)), roughness: 0.5 });
      const mSilk = M({ map: tex(makeRedClothT(THREE, cnv, false)), roughness: 0.45 });   // (the bundle's: by photograph, the border wrapped round a ball read as a striped sack)
      /* THE BUNDLE: the red silk drawn up round the three and knotted on top — a squashed sphere flattened where it sits
         on the glass, its folds gathered toward the knot, two ears of the knot standing up */
      {
        const g = new THREE.Group(); g.position.set(CNT.x, T, CNT.z); G.add(g);
        const geo = new THREE.SphereGeometry(1, 30, 20), p = geo.attributes.position, v = new THREE.Vector3();
        for (let i = 0; i < p.count; i++) {
          v.fromBufferAttribute(p, i);
          /* (CP13, the counter's vision review: with folds of 6 % it read as a smooth red balloon — deeper folds, and the
             cloth GATHERED toward the knot, narrowing over its top third, so it is silk drawn up and tied) */
          const th = Math.atan2(v.z, v.x), up = cl01((v.y + 1) / 2);
          const fold = 1 + (0.13 * Math.sin(7 * th + 1.3) + 0.06 * Math.sin(13 * th + 0.4)) * up * up;
          const gather = 1 - 0.5 * smooth(cl01((up - 0.62) / 0.38));
          v.x *= fold * gather; v.z *= fold * gather;
          if (v.y < -0.45) v.y = -0.45 - (v.y + 0.45) * 0.08;
          p.setXYZ(i, v.x * 0.12, (v.y + 0.45) * 0.09, v.z * 0.17);
        }
        geo.computeVertexNormals();
        const body = new THREE.Mesh(geo, mSilk); body.castShadow = !LOW; body.receiveShadow = true; g.add(body);
        const knot = new THREE.Mesh(new THREE.SphereGeometry(0.021, 14, 10), mSilk); knot.position.y = 0.13; knot.scale.set(1, 0.8, 1.1); g.add(knot);
        for (const s of [-1, 1]) {
          const ear = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.058, 10), mSilk);
          ear.position.set(0.004, 0.152, s * 0.025); ear.rotation.set(s * 0.9, 0, 0); g.add(ear);
        }
        if (ctx.props) ctx.props.swap(body, 'bundle', { with: g.children.filter(o => o !== body), paint: { cloth: mSilk } });      // (v35.0, seam 128: it was a ball of thirty sides: silk drawn up to its knot, the ends standing out of it)
        cntLive.bundleSet = mkSet(g);
        setShow(cntLive.bundleSet, true, true);            // there before the opening film, as the film shows it through the glass
      }
      /* THE CLOTH, opened out on the glass under them: the silk square, its gold border, a few soft creases where it was
         knotted, its edges lifting a little off the glass */
      {
        const geo = new THREE.PlaneGeometry(CNT.w, CNT.l, 14, 26); geo.rotateX(-Math.PI / 2);
        const p = geo.attributes.position;
        /* (where his card will lie, the cloth lies flat — pressed under it — so the card rests on it: laid at the cloth's
           base, its creases and its lifted edge stood up to 8 mm through the card, and film K read a card nobody could see) */
        const ccx = CNT_CARD.x - CNT.x, ccz = CNT_CARD.z - CNT.z;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), z = p.getZ(i), ex = Math.abs(x) / (CNT.w / 2), ez = Math.abs(z) / (CNT.l / 2);
          const crease = 0.0018 * Math.sin(z * 38 + x * 9) * Math.sin(x * 24) + 0.0012 * Math.sin(z * 71 - x * 17);
          /* (CP13, the counter's vision review: flat only to the card's own edge, the cloth's 2.5 cm grid had triangles that
             climbed out of the flat INSIDE the card's edge — a stepped notch bit its corner in film K's macro; flat for
             2.5 cm past it, a grid cell, before the creases begin) */
          const under = cl01((Math.max(Math.abs(x - ccx) - CARD_HX, Math.abs(z - ccz) - CARD_HZ, 0) - 0.025) / 0.02);
          p.setY(i, 0.0015 + Math.max(0, crease * under + 0.0015) + 0.004 * Math.pow(Math.max(ex, ez), 6) * under);
        }
        geo.computeVertexNormals();
        const cl = new THREE.Mesh(geo, mCloth); cl.position.set(CNT.x, T, CNT.z); cl.receiveShadow = true; G.add(cl);
        cntLive.clothSet = mkSet(cl);
      }
      for (let i = 0; i < 3; i++) if (!cntLive.kidSet[i]) cntLive.kidSet[i] = mkSet(null);   // the three land async (their loader fills these)
      /* THE OLD AUNTIE'S MUSIC BOX, brought out as the shy one's story is told: past the little one, its front to him */
      {
        const MB = makeMusicBox(G); MB.group.position.set(CNT_BOX.x, T, CNT_BOX.z); MB.group.rotation.y = -Math.PI / 2;
        cntLive.box = MB; cntLive.boxSet = mkSet(MB.group);
      }
      /* HIS CARD, laid on the cloth before the three, its words the right way up for the player (film K reads it), and his
         pen on the wood of his working end */
      {
        const g = new THREE.Group(); g.position.set(CNT_CARD.x, T + 0.0036, CNT_CARD.z); G.add(g);   // on the cloth's pressed-flat 3 mm
        const cd = new THREE.Mesh(new THREE.PlaneGeometry(CARD_HZ * 2, CARD_HX * 2), M({ map: tCard(), roughness: 0.9 }));
        cd.rotation.set(-Math.PI / 2, -Math.PI / 2, 0, 'YXZ'); cd.receiveShadow = true; g.add(cd);
        cntLive.card = cd; cntLive.cardSet = mkSet(g);
        const pen = new THREE.Group(); pen.position.set(CNT_PEN.x, T + 0.0145, CNT_PEN.z); pen.rotation.y = 0.12; G.add(pen);
        const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.13, 12), M({ color: 0x14161c, roughness: 0.35, metalness: 0.2 }));
        barrel.rotation.z = Math.PI / 2; pen.add(barrel);
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.0045, 0.014, 12), M({ color: 0xc8c8cc, roughness: 0.25, metalness: 0.85 }));
        tip.rotation.z = -Math.PI / 2; tip.position.x = 0.072; pen.add(tip);
        const clip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.0015, 0.003), M({ color: 0xd2a84a, roughness: 0.3, metalness: 0.8 }));
        clip.position.set(-0.04, 0.005, 0); pen.add(clip);
        cntLive.pen = pen; cntLive.penSet = mkSet(pen);
      }
      /* THE PAPER BAG he packs them into: kraft paper, its wide face to the player, its top open with the red knot over
         the rim, a twisted paper handle on each wide face */
      {
        const g = new THREE.Group(); g.position.set(CNT.x, T, CNT.z); G.add(g);
        const mK = M({ map: tex(makeKraftT(THREE, cnv)), roughness: 0.92, side: THREE.DoubleSide });
        const BD = 0.15, BW = 0.25, BH = 0.27;                    // its depth (x), its width (z, to the player), its height
        for (const [w, x, z, ry] of [[BW, BD / 2, 0, Math.PI / 2], [BW, -BD / 2, 0, -Math.PI / 2], [BD, 0, BW / 2, 0], [BD, 0, -BW / 2, Math.PI]]) {
          const s = new THREE.Mesh(new THREE.PlaneGeometry(w, BH), mK); s.position.set(x, BH / 2, z); s.rotation.y = ry; s.castShadow = !LOW; s.receiveShadow = true; g.add(s);
        }
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(BD, BW), mK); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.002; g.add(fl);
        const knot = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), mSilk); knot.position.y = BH - 0.03; knot.scale.set(0.95, 0.62, 1.5); g.add(knot);   // (CP13: lower in its mouth — at BH − 0.012 it sat on the rim like a cushion)
        const mH = M({ color: 0xa8865a, roughness: 0.9 });
        for (const s of [-1, 1]) {
          const x = s * (BD / 2 + 0.002);
          const c = new THREE.CatmullRomCurve3([new THREE.Vector3(x, BH - 0.03, -0.055), new THREE.Vector3(x, BH + 0.06, -0.02), new THREE.Vector3(x, BH + 0.06, 0.02), new THREE.Vector3(x, BH - 0.03, 0.055)]);
          g.add(new THREE.Mesh(new THREE.TubeGeometry(c, 18, 0.0045, 6, false), mH));
        }
        cntLive.bag = g; cntLive.bagSet = mkSet(g);
      }
    }
    buildCounter();

    /* THE OFFERINGS' THINGS (CP6, §4.2): a short glass bottle of red drink with its label, a screw cap on a ratchet ring;
       a striped bendy straw in a paper sleeve; a disposable lighter; a packet of joss sticks and three sticks; the bag he
       carried home, on the desk. One builder each, so the bottle in his hand (drawn in the hands' pass, kit.hold) and the
       three he sets down at the altar are the same thing. Sizes in metres: the bottle 0.175 tall, 0.03 round; the straw
       0.21. */
    const tFlame = tex(makeYinFlame(THREE, cnv));
    const mGlassB = M({ color: 0xe8f0ec, roughness: 0.06, metalness: 0.05, transparent: true, opacity: 0.32, depthWrite: false });
    const mDrink  = M({ color: 0xb8101a, roughness: 0.18, emissive: 0x2a0204, emissiveIntensity: 0.6 });
    const mLabel  = M({ map: tex(makeSodaLabelT(THREE, cnv)), roughness: 0.55 });
    const mCapB   = M({ color: 0xc8141e, roughness: 0.35, metalness: 0.2 });
    const tStraw  = tex(makeStrawT(THREE, cnv)); tStraw.wrapS = tStraw.wrapT = THREE.RepeatWrapping; tStraw.repeat.set(1, 14);
    const mStraw  = M({ map: tStraw, roughness: 0.4 });
    const mFlex   = M({ color: 0xf0eee8, roughness: 0.5 });
    const mSleeve = M({ map: tex(makeSleeveT(THREE, cnv)), roughness: 0.9, side: THREE.DoubleSide });
    const BOTTLE_PROF = [[0, 0], [0.026, 0], [0.03, 0.006], [0.03, 0.104], [0.027, 0.12], [0.017, 0.136], [0.0128, 0.146], [0.0128, 0.161]];
    const BOTTLE_CAP_Y = 0.1625;                         // the ring's top: the cap sits on it, 13 mm tall
    function makeBottle() {
      const g = new THREE.Group();
      const glass = new THREE.Mesh(new THREE.LatheGeometry(BOTTLE_PROF.map(([a, b]) => new THREE.Vector2(a, b)), 26), mGlassB);
      glass.renderOrder = 3; g.add(glass);
      const liq = new THREE.Mesh(new THREE.LatheGeometry([[0, 0.004], [0.0272, 0.004], [0.0272, 0.103], [0.0242, 0.119], [0.0148, 0.134], [0, 0.134]]
        .map(([a, b]) => new THREE.Vector2(a, b)), 22), mDrink); g.add(liq);
      const lab = new THREE.Mesh(new THREE.CylinderGeometry(0.0304, 0.0304, 0.058, 30, 1, true), mLabel); lab.position.y = 0.064; lab.renderOrder = 2; g.add(lab);
      /* the tamper ring left on the neck when the cap comes off: an open band round the glass just under its mouth (CP13,
         the films' second vision review: a closed disc over the mouth, wider than the neck, read in the inserts as a flat
         red lid with the straw pushed through it); the cap's skirt reaches down over the mouth to meet it */
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.0134, 0.0134, 0.004, 18, 1, true), mCapB); ring.position.y = 0.157; g.add(ring);
      const cap = new THREE.Group(); cap.position.y = BOTTLE_CAP_Y; g.add(cap);
      const cm = cyl(0.0144, 0.0144, 0.016, 0, 0.005, 0, mCapB, 22, cap);
      for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; const rb = box(0.0014, 0.011, 0.0016, Math.cos(a) * 0.0146, 0.0065, Math.sin(a) * 0.0146, mCapB, cap, false); rb.rotation.y = -a; }
      void cm; void ring;
      for (const o of [glass, liq, lab]) o.castShadow = false;
      return { g, cap, liq, lab };
    }
    /* the straw: its foot at y 0, along +y; the bendy neck 0.172 up, and the short top above it on a hinge (bend = the
       top's turn toward the child) */
    function makeStraw() {
      const g = new THREE.Group();
      cyl(0.0028, 0.0028, 0.17, 0, 0.085, 0, mStraw, 8, g);
      const flex = cyl(0.0031, 0.0031, 0.012, 0, 0.176, 0, mFlex, 8, g); void flex;
      const top = new THREE.Group(); top.position.y = 0.182; g.add(top);
      cyl(0.0028, 0.0028, 0.034, 0, 0.017, 0, mStraw, 8, top);
      return { g, top };
    }
    /* the sleeve, a paper tube the straw slides out of; torn open at its top */
    function makeSleeve() {
      const s = new THREE.Mesh(new THREE.CylinderGeometry(0.0036, 0.0036, 0.2, 8, 1, true), mSleeve); s.castShadow = false;
      return s;
    }
    /* a disposable lighter: a green plastic body, a steel hood and its wheel; its flame a painted sprite (hidden until lit) */
    function makeLighter() {
      const g = new THREE.Group();
      box(0.024, 0.07, 0.012, 0, 0.035, 0, M({ color: 0x2a8a4a, roughness: 0.25, transparent: true, opacity: 0.85 }), g, false);
      box(0.024, 0.013, 0.012, 0, 0.0765, 0, M({ color: 0xb8bcc4, roughness: 0.3, metalness: 0.8 }), g, false);
      const w = cyl(0.0045, 0.0045, 0.008, 0.004, 0.083, 0, M({ color: 0x6a6c70, roughness: 0.4, metalness: 0.8 }), 12, g); w.rotation.x = Math.PI / 2;
      const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: tFlame, color: 0xffc070, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
      mats.push(fl.material); fl.scale.set(0.014, 0.034, 1); fl.position.set(-0.004, 0.103, 0); fl.visible = false; g.add(fl);
      return { g, flame: fl };
    }
    /* three joss sticks, fanned a little, their tips (a glowing ember and a small flame each) at +y */
    function makeSticks() {
      const g = new THREE.Group(), tips = [];
      const mS = M({ color: 0x9a2418, roughness: 0.8 }), mH = M({ color: 0xd8a868, roughness: 0.7 });
      for (let i = 0; i < 3; i++) {
        const s = new THREE.Group(); s.rotation.z = (i - 1) * 0.07; g.add(s);
        cyl(0.0013, 0.0013, 0.06, 0, 0.03, 0, mH, 5, s);               // its bare handle
        cyl(0.0018, 0.0018, 0.16, 0, 0.14, 0, mS, 5, s);               // the incense on it
        const tip = new THREE.Group(); tip.position.y = 0.221; s.add(tip);
        const em = new THREE.Mesh(new THREE.SphereGeometry(0.0022, 6, 4), B({ color: 0xff7a2a, toneMapped: false })); em.visible = false; tip.add(em);
        const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: tFlame, color: 0xffb060, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
        mats.push(fl.material); fl.scale.set(0.008, 0.018, 1); fl.position.y = 0.008; fl.visible = false; tip.add(fl);
        tips.push({ em, fl });
      }
      return { g, tips };
    }
