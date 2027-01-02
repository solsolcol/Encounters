    /* ----------------------------------------------------------- THE BUDDHA
       A great gilded Buddha in the earth-touching posture on a three-tier
       red-and-gold pedestal, a flame aureole behind him on the blue wall, two
       seven-tier umbrellas either side, the altar table before him with
       candles, incense, lotus and offerings. Lit from below by his candles —
       the brightest thing in the hall. (Stand-in: the kit's Buddha at scale;
       Chad's model takes its place.) */
    const PT = [[6.2, 0.95, 3.2, matRed], [4.8, 0.7, 2.6, matGoldB], [3.6, 0.45, 2.1, matRedD]];
    let py = 0;
    for (const [w, h, d, m] of PT) {
      const b = box(w, h, d, 0, py + h / 2, PED.z, m); solids.push(b);
      box(w + 0.06, 0.07, d + 0.06, 0, py + h - 0.02, PED.z, matGold, world, false);
      py += h;
    }
    const PED_TOP = py;                                   // 2.10
    // the aureole: concentric gold flame rings on the blue
    const aureole = new THREE.Group(); aureole.position.set(0, PED_TOP + 2.4, HALL.z0 + 0.06); world.add(aureole);
    /* v19.2: not shown — Chad's statue carries its own flame arch, so these
       made two halos one inside the other: the doubling he had taken out of
       chapter 1 at v19.1 ("remove the half circle thing behind the main
       buddha statue") */
    aureole.visible = false;
    for (let i = 0; i < 3; i++) {
      const r0 = 1.55 + i * 0.32;
      const ring = new THREE.Mesh(new THREE.RingGeometry(r0, r0 + 0.12, 48, 1, 0, Math.PI), i === 1 ? matGoldHot : matGold);
      ring.position.y = -0.4; aureole.add(ring);
    }
    const flames = new THREE.InstancedMesh(new THREE.ConeGeometry(0.07, 0.34, 4), matGoldHot, 26);
    { const d = new THREE.Object3D();
      for (let i = 0; i < 26; i++) { const a = (i + 0.5) / 26 * Math.PI, r = 2.32;
        d.position.set(Math.cos(a) * r, -0.4 + Math.sin(a) * r, 0); d.rotation.set(0, 0, a - Math.PI / 2); d.updateMatrix(); flames.setMatrixAt(i, d.matrix); }
      flames.instanceMatrix.needsUpdate = true; flames.computeBoundingSphere(); aureole.add(flames); }
    const buddhaProxy = new THREE.Group(); world.add(buddhaProxy);
    buddhaProxy.visible = false;   // (v21.16: never drawn — a Buddha of three balls is a block figure; the pedestal waits for his statue)
    { // a stand-in that stood until the kit's Buddha landed
      const base = cyl(1.3, 1.45, 0.8, 0, PED_TOP + 0.4, PED.z, matGold, 20, buddhaProxy);
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.9, 18, 14), matGold); body.scale.set(1, 1.35, 0.8);
      body.position.set(0, PED_TOP + 1.8, PED.z); buddhaProxy.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), matGold); head.position.set(0, PED_TOP + 3.3, PED.z); buddhaProxy.add(head);
      void base;
    }
    /* v18.8 (Chad: "The principal buddha statue in the main hall should also
       use this as a large statue"): his statue at x9.0 — 4.74 m to the tip of
       its own flame arch (6.84 m, under the 7.2 m ceiling; the nearest
       cross-beam is at z -16.8), 3.2 m wide on the pedestal's 3.6 m top tier
       and 1.85 m deep on its 2.1, so it sits the tier rather than overhanging
       it; the hall's gold flame rings stand round its arch on the blue */
    thai('buddha', 0, PED_TOP, PED.z + 0.1, { s: 9.0, hd: true, hdAt: LOW ? 1.9 : 4, tint: GOLD_T, glow: 0.22, hide: [buddhaProxy] });
    // the seven-tier umbrellas
    for (const s of [-1, 1]) {
      const x = s * 2.75, g = new THREE.Group(); g.position.set(x, 0, PED.z + 1.2); world.add(g);
      cyl(0.035, 0.035, 5.2, 0, 2.6, 0, matGold, 6, g);
      for (let i = 0; i < 7; i++) {
        const r = 0.62 - i * 0.07, y = 2.4 + i * 0.42;
        const tier = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.92, r * 1.06, 0.2, 18, 1, false), i % 2 ? matGoldHot : matWhite);   // v19.2: closed and a little flared (open, from below, they were hoops)
        tier.position.y = y; g.add(tier);
        const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.018, 4, 24), matGold); rim.rotation.x = Math.PI / 2; rim.position.y = y - 0.08; g.add(rim);
      }
      solids.push(hid(box(0.3, 2, 0.3, x, 1, PED.z + 1.2, matProxy)));
    }
    // the altar table, its candles, incense, lotus, offerings
    solids.push(box(3.0, 0.8, 0.85, ALT.x, 0.4, ALT.z, matRedD));
    box(3.06, 0.05, 0.9, ALT.x, 0.82, ALT.z, matGold, world, false);
    box(2.0, 0.35, 0.6, ALT.x, 1.02, ALT.z - 0.12, matRed);           // a riser for the images
    for (let i = -2; i <= 2; i++) {
      if (i === 0) continue;
      thai('buddha', ALT.x + i * 0.42, 1.2, ALT.z - 0.14, { s: 0.85, tint: GOLD_T, glow: 0.15 });   // v18.5: 0.42 apart, on the riser (at 0.55 the outer two hung off its ends)
    }
    const candleFl = [];
    for (let i = 0; i < 12; i++) {
      const cx = ALT.x - 1.32 + i * 0.24, cz = ALT.z + 0.38;   // v18.5: along the front edge, clear of the pot and the phans
      cyl(0.018, 0.018, 0.22, cx, 0.96, cz, matCream, 6);
      const f = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.05, 6), matFlame); f.position.set(cx, 1.1, cz); world.add(f); candleFl.push(f);
    }
    thai('incense', ALT.x, 0.845, ALT.z + 0.27, { s: 0.6, cast: false });   // v18.5: in front of the riser (it stood half inside it)
    for (const s of [-1, 1]) {
      thai('orchid', ALT.x + s * 1.25, 0.845, ALT.z - 0.1, { s: 0.45, cast: false });   // v18.5: on the table beyond the riser (it floated half a metre up, inside an image)
      thai('phan', ALT.x + s * 0.7, 0.845, ALT.z + 0.30, { s: 0.75, cast: false });     // v18.5: clear of the riser's face
      thai('lotusbowl', ALT.x + s * 2.15, 0, ALT.z + 0.3, { s: 0.7, cast: false });
      solids.push(hid(box(0.6, 0.7, 0.6, ALT.x + s * 2.15, 0.35, ALT.z + 0.3, matProxy)));   // v18.5: and it stops a walker
    }
    // incense smoke over the altar
    const smokeN = LOW ? 18 : 36;
    const smokeG = new THREE.BufferGeometry();
    smokeG.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(smokeN * 3), 3));
    // v19.2: soft round puffs (a Points material with no map draws hard grey SQUARES) from the sticks' tips, not from inside the pot
    const smoke = new THREE.Points(smokeG, new THREE.PointsMaterial({ map: tex(makeGlow(THREE, cnv, '226,220,212')), color: 0xffffff, size: 0.17, transparent: true, opacity: 0.2, depthWrite: false }));
    smoke.userData.seed = Array.from({ length: smokeN }, (_, i) => hash(i, 3));
    smoke.frustumCulled = false; world.add(smoke);

    // the warm light of the Buddha's candles, and the one over his rows
    const buddhaLight = new THREE.PointLight(0xffc06e, LOW ? 18 : 26, 16, 1.6);
    buddhaLight.position.set(0, 2.2, PED.z + 2.8); world.add(buddhaLight);
    const rowLight = new THREE.PointLight(0xffb871, 5.5, 7, 1.8);
    rowLight.position.set(-1.2, 1.3, CANDLES.z + 0.4); world.add(rowLight);

    /* -------------------------------------------- THE MONKS' PLATFORM (east)
       A raised platform along the side wall, a red carpet edged in gold, a
       low back screen, nine monks seated cross-legged facing across the
       hall, a ceremonial fan before each. */
    solids.push(box(MPLAT.x1 - MPLAT.x0, MPLAT.h, MPLAT.z1 - MPLAT.z0, (MPLAT.x0 + MPLAT.x1) / 2, MPLAT.h / 2, (MPLAT.z0 + MPLAT.z1) / 2, matWood));
    box(MPLAT.x1 - MPLAT.x0 - 0.1, 0.02, MPLAT.z1 - MPLAT.z0 - 0.1, (MPLAT.x0 + MPLAT.x1) / 2, MPLAT.h + 0.01, (MPLAT.z0 + MPLAT.z1) / 2, matRed, world, false);
    box(0.05, 0.06, MPLAT.z1 - MPLAT.z0, MPLAT.x0 + 0.03, MPLAT.h + 0.01, (MPLAT.z0 + MPLAT.z1) / 2, matGold, world, false);
    for (let mi = 0; mi < MONKS.length; mi++) {
      const m = MONKS[mi];
      if (LOW && mi % 2) continue;      // v19.2: a phone builds every other monk — and so every other cushion and fan (they stood before nobody)
      thai('cushflat', m.x + 0.05, MPLAT.h + 0.012, m.z, { s: 1.25, ry: Math.PI / 2, cast: false });
      // the talapat: an oval fan on a stick, planted before him
      // v19.2: BESIDE him, leaning on its stick — planted 0.55 m in front it hid every monk's face behind a brown disc
      const fan = new THREE.Group(); fan.position.set(m.x - 0.22, MPLAT.h, m.z + 0.42); fan.rotation.set(0, Math.PI / 2, 0.12); world.add(fan);
      cyl(0.008, 0.008, 0.7, 0, 0.35, 0, matWoodL, 4, fan);
      const leaf = new THREE.Mesh(new THREE.CircleGeometry(0.17, 18), new THREE.MeshStandardMaterial({ color: 0x8a5420, roughness: 0.7, side: THREE.DoubleSide }));
      leaf.scale.set(0.8, 1.15, 1); leaf.position.y = 0.82; fan.add(leaf);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.008, 4, 22), matGold); rim.scale.set(0.8, 1.15, 1); rim.position.y = 0.82; fan.add(rim);
    }
    // v20.0: the senior monk's microphone stand is gone (Chad), and he prays with the row

    /* --------------------------------------------- BY THE DOOR, AND THE ROWS */
    // the chant-book shelf: a low lacquered cabinet with open shelves of red books
    // (turned a half-turn so its OPEN face, local +z, faces into the hall;
    // the solid that blocks is an invisible box of the same footprint)
    const shelf = new THREE.Group(); shelf.position.set(SHELF.x, 0, SHELF.z - 0.22); shelf.rotation.y = Math.PI; world.add(shelf);
    { const c = box(1.5, 1.15, 0.4, 0, 0.575, 0, matWood, shelf); c.visible = false; solids.push(c); }
    box(1.5, 1.15, 0.03, 0, 0.575, -0.185, matWood, shelf);                         // the back
    for (const sx of [-1, 1]) box(0.04, 1.15, 0.4, sx * 0.73, 0.575, 0, matWood, shelf);   // the sides
    for (const y of [0.12, 0.45, 0.78, 1.13]) box(1.5, 0.035, 0.4, 0, y, 0, matWood, shelf);   // the boards and the top
    const bookMats = [0x8c1b14, 0xa3241a, 0x7a1610, 0x99301e].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75 }));
    const books = [];
    for (let row = 0; row < 3; row++) for (let i = 0; i < 18; i++) {
      const b = box(0.06, 0.2, 0.15, -0.66 + i * 0.077, 0.24 + row * 0.33, 0.02, bookMats[(i + row) % 4], shelf, false);
      b.rotation.z = (hash(i, row) - 0.5) * 0.08;
      if (row === 2 && i === 7) books.push(b);           // the one he takes
    }
    { const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.28), new THREE.MeshBasicMaterial({ map: tex(makeSignTex(THREE, cnv, 'บทสวดมนต์ · CHANT BOOKS', '#3a0d08', '#f1d38a', 0.9 / 0.28)), toneMapped: false }));
      sign.position.set(0, 1.30, 0.12); shelf.add(sign); }   // v18.5: standing on the shelf's top (it floated 16 cm over it)

    // the gold-leaf table: a small seated Buddha patched with leaf, a tray of
    // leaf in paper squares, a candle, a donation box
    const leafT = new THREE.Group(); leafT.position.set(LEAF.x, 0, LEAF.z); leafT.rotation.y = Math.PI / 2; world.add(leafT);
    solids.push(box(1.3, 0.85, 0.65, 0, 0.425, 0, matRedD, leafT));
    box(1.36, 0.04, 0.7, 0, 0.87, 0, matGold, leafT, false);
    const smallBuddha = new THREE.Group(); smallBuddha.position.set(0, 0.89, -0.05); leafT.add(smallBuddha);
    const leafPatches = [];
    /* v18.8: Chad's statue is not the kit's shape (a flame-arch halo stands
       behind the body), so once it lands every patch is cast along its own
       line onto the real surface — the front ones onto the chest and base,
       the back ones onto the statue's back — against the 123k level (close
       to the surface to a millimetre, and a ninth of the triangles to test) */
    thai('buddha', 0, 0, 0, { s: 1.15, hd: true, tint: GOLD_T, glow: 0.18, parent: smallBuddha, then: (g, lod) => {
      if (!lod || !lod.levels || !lod.levels[1]) return;
      smallBuddha.updateMatrixWorld(true);
      const target = lod.levels[1].object, rc = new THREE.Raycaster(), o = new THREE.Vector3(), dir = new THREE.Vector3();
      const was = target.visible; target.visible = true;
      for (const p of leafPatches) {
        const back = p.userData.back;
        o.set(p.position.x, p.position.y, back ? -0.6 : 0.6); smallBuddha.localToWorld(o);
        dir.set(0, 0, back ? 1 : -1).transformDirection(smallBuddha.matrixWorld);
        rc.set(o, dir);
        const hit = rc.intersectObject(target, true)[0];
        if (hit) p.position.z = smallBuddha.worldToLocal(hit.point.clone()).z + (back ? -0.003 : 0.003);
      }
      target.visible = was;
    } });
    // patches of leaf already on him, and the ones he will add (on his BACK)
    const patchMat = new THREE.MeshStandardMaterial({ color: 0xe9c46a, roughness: 0.35, metalness: 0.7, emissive: 0xc8962a, emissiveIntensity: 0.14, side: THREE.DoubleSide });   // v19.2: 0.55 self-light read as yellow sticky notes
    const myLeaf = [];
    for (let i = 0; i < 9; i++) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 0.018), patchMat);
      const back = i >= 6;
      const py = 0.12 + hash(i, 2) * (i >= 6 ? 0.36 : 0.18);   // v19.2: the front ones below the neck (one sat across his eye)
      // v18.5: ON him — at ±0.15 (his box's extreme) they hung 14 cm in front of the chest and 7 cm off the back
      p.position.set((hash(i, 1) - 0.5) * 0.12, py, back ? -0.085 : (py < 0.24 ? 0.08 : 0.02));
      p.rotation.set(0, back ? Math.PI : 0, hash(i, 3) * 1.2);
      p.userData.back = back; leafPatches.push(p);
      smallBuddha.add(p); if (back) { p.visible = false; myLeaf.push(p); }
    }
    const leafTray = box(0.3, 0.03, 0.22, 0.42, 0.9, 0.12, matWoodL, leafT, false);
    for (let i = 0; i < 6; i++) box(0.06, 0.003, 0.06, 0.32 + (i % 3) * 0.08, 0.918, 0.07 + Math.floor(i / 3) * 0.09, new THREE.MeshStandardMaterial({ color: i % 2 ? 0xf3e7cf : 0xe6cf90, roughness: 0.8 }), leafT, false);
    void leafTray;
    const leafFl = (() => { cyl(0.02, 0.02, 0.2, -0.45, 0.97, 0.15, matCream, 6, leafT);
                           const f = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.05, 6), matFlame); f.position.set(-0.45, 1.1, 0.15); leafT.add(f); return f; })();
    { const db = box(0.3, 0.42, 0.3, 0.8, 0.21, 0.5, matCol, leafT); solids.push(db);
      box(0.18, 0.01, 0.03, 0.8, 0.425, 0.5, matDark, leafT, false); }

    // the candle stand behind the rows: a long low gilt rack of lit candles
    // (his shadow, and the crowned one, fall forward from it)
    /* v19.2: two OPEN gilt racks either side of the runner — one solid
       5.4 × 0.75 m red box was the first thing play showed: a wall across a
       phone's whole frame at chest height, the runner running into its face.
       The collider stays one piece (nothing about where he can walk moves). */
    /* v19.4 (Chad: "Allow the player to walk in by the middle too, instead of
       blocking the access"): a collider per rack, so the runner between them
       is open — the one-piece collider and v19.2's rope across the gap made
       the west aisle the only way to the rows */
    for (const [xa, xb] of [[CANDLES.x0, -0.78], [0.78, CANDLES.x1]]) {
      const w = xb - xa, cx = (xa + xb) / 2;
      solids.push(hid(box(w, 0.75, 0.4, cx, 0.375, CANDLES.z, matRedD)));
      box(w + 0.06, 0.04, 0.46, cx, 0.77, CANDLES.z, matGold, world, false);          // the tray
      box(w, 0.03, 0.40, cx, 0.22, CANDLES.z, matRedD, world, false);                 // a low shelf
      for (const lx of [xa + 0.04, xb - 0.04]) for (const lz of [-0.18, 0.18]) box(0.03, 0.75, 0.03, lx, 0.375, CANDLES.z + lz, matGold, world, false);
    }
    /* v19.2: the rack's candles and flames, the mats, the stands and the books
       on them are INSTANCED, one draw each — they were ~200 meshes, each its
       own geometry, the heaviest thing in a phone's view down the nave */
    const _im = new THREE.Matrix4(), _iq = new THREE.Quaternion(), _ie = new THREE.Euler(), _ip = new THREE.Vector3(), _is = new THREE.Vector3(1, 1, 1);
    const inst = (geo, mat, list, place, o = {}) => {
      if (!list.length) return null;
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((it, i) => { _ie.set(0, 0, 0); _is.set(1, 1, 1); place(it, _ip, _ie, _is); im.setMatrixAt(i, _im.compose(_ip, _iq.setFromEuler(_ie), _is)); if (o.col) im.setColorAt(i, o.col(it)); });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere(); im.castShadow = false; im.receiveShadow = !!o.recv; world.add(im); return im;
    };
    const rackSpots = [];
    for (let i = 0; i < 22; i++) {
      const cx = CANDLES.x0 + 0.12 + i * 0.25, h = 0.12 + hash(i, 7) * 0.12;
      if (Math.abs(cx) < 0.85) continue;          // (the aisle: no tray there now)
      rackSpots.push([cx, h]);
    }
    inst(new THREE.CylinderGeometry(0.016, 0.016, 1, 6), matCream, rackSpots, ([cx, h], p, e, sc) => { p.set(cx, 0.79 + h / 2, CANDLES.z); sc.set(1, h, 1); });
    const rackF = inst(new THREE.ConeGeometry(0.013, 0.045, 6), matFlame, rackSpots, ([cx, h], p) => { p.set(cx, 0.81 + h, CANDLES.z); });
    const rackFlicker = (t) => {
      if (!rackF) return;
      rackSpots.forEach(([cx, h], i) => rackF.setMatrixAt(i, _im.compose(_ip.set(cx, 0.81 + h, CANDLES.z), _iq.identity(), _is.set(1, 1 + Math.sin(t * 9 + i * 2.3) * 0.2, 1))));
      rackF.instanceMatrix.needsUpdate = true;
    };

    // the mats: a reed mat under every place in the rows, a book stand before each
    const myStand = new THREE.Group(); world.add(myStand);
    const matPage = new THREE.MeshStandardMaterial({ color: 0xf1e8d4, roughness: 0.9 });
    const matSpots = [], standSpots = [];
    for (let r = 0; r < ROWZ.length; r++) for (let c = 0; c < ROWX.length; c++) {
      const x = ROWX[c], z = ROWZ[r], mine = x === PLACE.x && z === PLACE.z;
      // v19.2: a phone lays no mat where it seats nobody (a back row of empty mats and stands read as a congregation that never came)
      if (LOW && r > 2 && !mine) continue;
      matSpots.push([x, z]);
      if (mine) {
        const st = new THREE.Group(); st.position.set(x, 0, z - 0.52); myStand.add(st);
        box(0.3, 0.012, 0.2, 0, 0.17, 0, matWood, st, false).rotation.x = 0.6;   // v18.5: tilted to the READER (−0.6 faced the Buddha)
        // (v19.2: legs to the board's underside — at 0.17 they stood 2 cm through it — and two at the high edge)
        box(0.02, 0.135, 0.02, -0.12, 0.0675, 0.04, matWood, st, false); box(0.02, 0.135, 0.02, 0.12, 0.0675, 0.04, matWood, st, false);
        box(0.02, 0.19, 0.02, -0.12, 0.095, -0.05, matWood, st, false); box(0.02, 0.19, 0.02, 0.12, 0.095, -0.05, matWood, st, false);
      } else if (hash(c, r) < 0.6) {
        // v19.2: and a chant book open on it, where someone kneels (every stand was a bare board, against "like everyone else")
        standSpots.push([x, z - 0.52, (!LOW || r <= 2) ? (r + c) % bookMats.length : -1]);
      }
    }
    inst(new THREE.PlaneGeometry(0.85, 0.95), matMat, matSpots, ([x, z], p, e) => { p.set(x, 0.008, z + 0.05); e.set(-Math.PI / 2, 0, 0); }, { recv: true });
    inst(new THREE.BoxGeometry(0.3, 0.012, 0.2), matWood, standSpots, ([x, z], p, e) => { p.set(x, 0.17, z); e.set(0.6, 0, 0); }, { recv: true });
    const legSpots = [];
    for (const [x, z] of standSpots) for (const sx of [-0.12, 0.12]) { legSpots.push([x + sx, z + 0.04, 0.135]); legSpots.push([x + sx, z - 0.05, 0.19]); }
    inst(new THREE.BoxGeometry(0.02, 1, 0.02), matWood, legSpots, ([x, z, h], p, e, sc) => { p.set(x, h / 2, z); sc.set(1, h, 1); }, { recv: true });
    const bookSpots = standSpots.filter(it => it[2] >= 0), bookCol = bookMats.map(m => m.color.clone());
    inst(new THREE.BoxGeometry(0.15, 0.012, 0.2), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.75 }), bookSpots,
         ([x, z], p, e) => { p.set(x, 0.185, z - 0.015); e.set(0.6, 0, 0); }, { col: (it) => bookCol[it[2]] });
    // their open pages (v19.2 — the stand books were closed red slabs)
    inst(new THREE.BoxGeometry(0.13, 0.004, 0.17), matPage, bookSpots,
         ([x, z], p, e) => { p.set(x, 0.185 + 0.008 * Math.cos(0.6), z - 0.015 + 0.008 * Math.sin(0.6)); e.set(0.6, 0, 0); });
    // his book, on his stand once he kneels
    // (v19.2: at HIS stand — myStand sits at the world's origin, so (0, 0.185, −0.015) put the book on the floor by the doors)
    const myBook = box(0.15, 0.012, 0.2, PLACE.x, 0.185, PLACE.z - 0.52 - 0.015, bookMats[0], myStand, false);
    myBook.rotation.x = 0.6; myBook.visible = false;
    box(0.13, 0.004, 0.17, 0, 0.008, 0, matPage, myBook, false);
    myStand.position.set(0, 0, 0);
    // the book in his hand while he walks (on the lens, like chapter 1's tray)
    const handBook = new THREE.Group(); camera.add(handBook); handBook.position.set(-0.16, -0.2, -0.38); handBook.rotation.set(-0.9, -0.25, -0.1);   // v18.5: the LEFT side — at +0.17 the right hand (drawn after the world) painted over it
    /* v19.2: drawn OVER the world, as the hands are (its own materials) — at
       0.38 m it sank into the shelf's sign the moment he took it, and into
       any column he walked up to (collision keeps the eye 0.14–0.20 m off) */
    const hbM = [bookMats[0].clone(), new THREE.MeshStandardMaterial({ color: 0xf1e8d4, roughness: 0.9 })];
    for (const m of hbM) { m.depthTest = false; m.depthWrite = false; }
    box(0.1, 0.014, 0.14, 0, 0, 0, hbM[0], handBook, false).renderOrder = 10;
    box(0.098, 0.012, 0.135, 0, 0.008, 0, hbM[1], handBook, false).renderOrder = 11;
    handBook.visible = false;

    // the glowing place to kneel (chapter 1's zone, in gold)
    const zone = mkZone(PLACE.x, PLACE.z);
    /* v19.4 (Chad: "make it more obvious where the player had to go to pick up
       the chant book. Maybe add the circular ground glowing effect"): the mat's
       glow, on the floor in front of the shelf; stepping into it takes a book */
    const BOOKZ = { x: SHELF.x, z: SHELF.z - 1.17 };
    const bookZone = mkZone(BOOKZ.x, BOOKZ.z);   // v19.2: on the point the kneel tests (it was drawn 5 cm off it)

    /* -------------------------------------- outside: the porch and the dusk
       The film's last shot and scene B look at the hall from its steps, so
       the front of the building is built: the facade with its gilded doorway
       and gables, a tiled roof, the porch, steps down to the courtyard, the
       slippers on the steps, two lamps, the trees beyond. */
    const outside = new THREE.Group(); world.add(outside);
    /* (1 Jan 2027: what the modelled forecourt stands for, gathered as it is made: `cwNew` everything since the last mark, `cwStay` what was made since then stays as it is) */
    const courtWas = []; let cw0 = 0, courtOn = false; const cwStay = () => { cw0 = outside.children.length; }, cwNew = () => { courtWas.push(...outside.children.slice(cw0).filter(o => o.isMesh)); cwStay(); }, courtTidy = () => { if (courtOn) ctx.props.aside(courtWas); };
    // the porch, paved in the courtyard's slabs (flat cream filled the frame in scene B)
    const matPorch = new THREE.MeshStandardMaterial({ map: tex(makeSlabs(THREE, cnv)), roughness: 0.85, color: 0xf2e6d2 });
    matPorch.map.repeat.set(5, 1.3);
    box(HALL.x1 - HALL.x0 + 3, 0.2, 4.0, 0, -0.1, HALL.z1 + 2.45, matPorch, outside);
    // the steps, each one SOLID to the courtyard, and the base the hall and its
    // porch stand on (the first film frames showed thin slabs over blue void)
    /* v19.2: OUTSIDE is dusk — the hall's warm key light lit the paving beige
       as if in sun under a navy sky; the steps, the base and the yard take
       darker, cooler copies of their colours (the hall keeps its own) */
    const matCreamOut = matCream.clone(); matCreamOut.color.setHex(0x8f8a92); owned.push({ dispose: () => matCreamOut.dispose() });
    for (let i = 0; i < 6; i++) { const top = -0.2 - i * 0.2; box(5.0, top + 1.4, 0.36, 0, (top - 1.4) / 2, HALL.z1 + 4.6 + i * 0.36, matCreamOut, outside);
      box(5.0, 0.03, 0.05, 0, top + 0.012, HALL.z1 + 4.6 + i * 0.36 + 0.155, matGold, outside, false); }   // v19.2: a gilt nosing, so the flight reads as steps, not cream stripes
    cwNew();
    box(HALL.x1 - HALL.x0 + 3, 1.2, HALL.z1 - HALL.z0 + 4.3, 0, -0.8, (HALL.z0 + HALL.z1 + 4.4) / 2, matCreamOut, outside, false);   // the base
    cwStay();
    box(HALL.x1 - HALL.x0 + 3.3, 0.08, 0.1, 0, -0.04, HALL.z1 + 4.47, matGold, outside, false);                                        // its gold lip
    // the facade's face: the door framed and crowned in gold OUTSIDE too, two
    // tall shuttered windows with their crowns, and a red-and-gold dado (the
    // first photographs of the doors at dusk showed a blank cream wall)
    { const zf = HALL.z1 + T + 0.03;
      for (const s2 of [-1, 1]) box(0.16, DOOR.h + 0.16, 0.08, s2 * (DOOR.hw + 0.08), DOOR.h / 2, zf, matGold, outside, false);
      box(DOOR.hw * 2 + 0.48, 0.18, 0.08, 0, DOOR.h + 0.09, zf, matGold, outside, false);
      const oc = new THREE.Mesh(new THREE.ShapeGeometry(crownShape(THREE, DOOR.hw * 2 + 0.8, 1.6)), matGold);
      oc.position.set(0, DOOR.h + 0.18, zf + 0.01); outside.add(oc);
      for (const s2 of [-1, 1]) {
        const wx = s2 * 2.35;
        box(0.86, 1.9, 0.05, wx, 1.95, zf, matCol, outside, false);                                   // the shutter, lacquer
        box(0.64, 1.6, 0.02, wx, 1.95, zf + 0.03, matGold, outside, false);                           // its gilt panel
        for (const s3 of [-1, 1]) box(0.09, 2.06, 0.07, wx + s3 * 0.47, 1.95, zf + 0.01, matGold, outside, false);
        box(1.04, 0.1, 0.07, wx, 0.92, zf + 0.01, matGold, outside, false);
        const wc = new THREE.Mesh(new THREE.ShapeGeometry(crownShape(THREE, 1.2, 0.95)), matGold);
        wc.position.set(wx, 2.96, zf + 0.01); outside.add(wc);
      }
      /* v19.2: the dado stops at the door's jambs — one 13.9 m board ran
         straight across the open doorway, a knee-high red wall the film's
         walkers waded through and the camera looked over */
      { const xo = (HALL.x1 - HALL.x0 + 0.9) / 2, xi = DOOR.hw + 0.16, dw = xo - xi;
        for (const s2 of [-1, 1]) {
          box(dw, 0.5, 0.04, s2 * (xi + dw / 2), 0.25, zf, matRedD, outside, false);
          box(dw, 0.05, 0.05, s2 * (xi + dw / 2), 0.52, zf + 0.005, matGold, outside, false);
        } } }
    cwNew();
    const lampHaloM = new THREE.SpriteMaterial({ map: tex(makeGlow(THREE, cnv, '255,214,150')), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.85 });
    const lampPoolM = new THREE.MeshBasicMaterial({ map: tex(makeGlow(THREE, cnv, '255,190,120')), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.32 });
    const yard = new THREE.Mesh(new THREE.PlaneGeometry(70, 80), new THREE.MeshStandardMaterial({ map: tex(makeSlabs(THREE, cnv)), roughness: 0.9, color: 0x6c6878 }));
    yard.material.map.repeat.set(19, 22);
    yard.rotation.x = -Math.PI / 2; yard.position.set(0, -1.4, HALL.z1 + 8); yard.receiveShadow = true; outside.add(yard);
    /* v19.5 · THE EXTERIOR, RAISED TO CHAPTER 1'S (Chad: "the temple
       entrance, surrounding, the outer look of the temple, all needs to be
       improved. It is simply not at the level of detail i expect and saw in
       the previous chapter"). Chapter 1's recipes, copied — a chapter imports
       nothing: the roofs in three steps (the porch's, then the hall's two
       tiers), each slope a SLAB with tiles on top, a wooden soffit under and
       a gilt edge round it, the lower tier's eave solved so the slope sits on
       the wall top (v17.5), the upper on a white band; a gold ridge; gilt
       gables; a naga bargeboard up every gable edge with its gold blades and
       its rearing head at the eave (the bai raka and hang hong), and the
       chofa curling off every apex; square white pillars on plinths with
       gold bands and lotus capitals under a lacquered beam and a porch
       ceiling; the flight between white cheek walls with CHAD'S NAGA on
       each; bells along the eaves; and the courtyard — a slab path with
       kerbs, lawns and the kit's clipped hedges, lotus bowls, the eight
       boundary stones that mark an ordination hall, lamps along the path
       (painted light, no PointLight: v15.1), a white chedi on the skyline,
       piers with gold lotus buds on the wall and a spire over the gate. No
       green anywhere (Chad, v17.3), no new light. Dusk-cooled colours
       outside (v19.2: the warm key lit the paving as if in sun). */
    const outM = (m, hex) => { const c = m.clone(); c.color.setHex(hex); owned.push({ dispose: () => c.dispose() }); return c; };
    const matWhiteOut = outM(matWhite, 0xd6d2d8);
    const soffitM = new THREE.MeshStandardMaterial({ color: 0x4a2c1a, roughness: 0.85 });
    const tileZ = (a, b) => tex(makeRoofTilesZ(THREE, cnv, a, b));
    const tileFor = (src, slope, len) => { const t = tex(src.clone()); t.repeat.set(slope / 2.8, len / 2.8); t.needsUpdate = true;
      return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }); };
    const tileSrc1 = tileZ('#c96a2e', '#5e2a10'), tileSrc2 = tileZ('#8e2a1a', '#5a160d');
    // the naga blades (one instanced mesh for every edge) and the rearing heads at the eaves
    const finGeo = new THREE.ConeGeometry(0.075, 0.24, 3); finGeo.translate(0, 0.12, 0);
    const finDummy = new THREE.Object3D(), fins = [];
    function nagaEdge(x0, y0, x1, y1, z, s) {
      // x0,y0: the eave end; x1,y1: the apex; s: which side (+1 right)
      const L = Math.hypot(x1 - x0, y1 - y0), nx = (y1 - y0) / L * s, ny = Math.abs(x1 - x0) / L;
      const th = Math.atan2(-nx, ny);
      for (let d = 0.35; d < L - 0.2; d += 0.3) {
        const k = d / L;
        finDummy.position.set(x0 + (x1 - x0) * k + nx * 0.1, y0 + (y1 - y0) * k + ny * 0.1, z);
        finDummy.rotation.set(0, 0, th + s * 0.35); finDummy.scale.set(1, 1, 0.35);
        finDummy.updateMatrix(); fins.push(finDummy.matrix.clone());
      }
      const g = new THREE.Group(); g.position.set(x0 + s * 0.05, y0 + 0.02, z); outside.add(g);
      const neck = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0), new THREE.Vector3(s * 0.16, 0.06, 0), new THREE.Vector3(s * 0.24, 0.26, 0), new THREE.Vector3(s * 0.2, 0.44, 0)]), 10, 0.05, 6, false), matGold);
      g.add(neck);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), matGold); head.scale.set(1.3, 0.85, 0.8); head.position.set(s * 0.25, 0.47, 0); g.add(head);
      const sn = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 6), matGold); sn.rotation.z = -s * Math.PI / 2; sn.position.set(s * 0.36, 0.46, 0); g.add(sn);
      for (let c = 0; c < 3; c++) {
        const cr = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.14 - c * 0.02, 5), matGold);
        cr.position.set(s * (0.2 - c * 0.05), 0.56 - c * 0.02, 0); cr.rotation.z = s * (0.3 + c * 0.25); g.add(cr);
      }
      g.scale.setScalar(1.6);                    // (chapter 1's heads are for a 6 m eave; these hang 4.9 – 8 m up)
    }
    // a gilt, carved gable triangle with its bargeboards, the naga up each edge, and the chofa off its apex
    function gableFront(z, hw, eave, ridge, carve) {
      const rise = ridge - eave, ang = Math.atan2(rise, hw), slope = Math.hypot(rise, hw);
      const tg = new THREE.ShapeGeometry(triShape(THREE, hw * 1.9, rise * 0.95)), tu = tg.attributes.uv, tp = tg.attributes.position;
      for (let i = 0; i < tu.count; i++) tu.setXY(i, tp.getX(i) / (hw * 1.9) + 0.5, tp.getY(i) / (rise * 0.95));
      carve.side = THREE.DoubleSide;
      const tri = new THREE.Mesh(tg, carve); tri.position.set(0, eave, z); outside.add(tri);
      box(hw * 1.9, 0.26, 0.14, 0, eave + 0.05, z + 0.05, matGold, outside, false);         // the gilt valance along its foot
      box(hw * 1.9, 0.12, 0.16, 0, eave + 0.24, z + 0.06, matRedD, outside, false);
      for (const s of [-1, 1]) {
        const b = box(slope + 0.35, 0.22, 0.12, s * hw / 2, (eave + ridge) / 2 + 0.1, z + 0.06, matGold, outside, false);
        b.rotation.z = -s * ang;
        nagaEdge(s * (hw + 0.1), eave + 0.05, 0, ridge + 0.15, z + 0.08, s);
      }
      const cf = [];
      for (let i = 0; i <= 10; i++) { const k = i / 10; cf.push(new THREE.Vector3(0, ridge + k * 1.3, z + k * k * 0.75)); }
      outside.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cf), 16, 0.08, 6, false), matGold));
    }
    // a roof pair over z0 … z1 (front), ridge along z
    function roofPair(z0, z1, hw, eave, ridge, src) {
      const rise = ridge - eave, slope = Math.hypot(rise, hw), ang = Math.atan2(rise, hw), len = z1 - z0;
      const tile = tileFor(src, slope, len);
      for (const s of [-1, 1]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(slope, 0.14, len), [matGold, matGold, tile, soffitM, matGold, matGold]);
        p.rotation.z = -s * ang;
        p.position.set(s * hw / 2, (eave + ridge) / 2 - 0.07 / Math.cos(ang), (z0 + z1) / 2);
        p.castShadow = !LOW; p.receiveShadow = true; outside.add(p);
      }
      box(0.22, 0.24, len, 0, ridge + 0.06, (z0 + z1) / 2, matGold, outside, false);          // the ridge
      return { rise, slope, ang };
    }
    const RW = HALL.x1 - HALL.x0 + 2 * T, WALLTOP = H;
    /* the hall's two tiers — steep, and high enough over the porch's gable that
       the three stack from the path (at 11.6 / 13.0 they were all on one line
       from the eye and the porch hid both) */
    const tierA = { hw: RW / 2 + 1.2, ridge: 12.8, z0: HALL.z0 - T - 0.9, z1: HALL.z1 + T + 0.9 };
    tierA.eave = (WALLTOP + 0.08 - 1.2 * tierA.ridge / tierA.hw) / (1 - 1.2 / tierA.hw);
    const lowerY = (d) => tierA.eave + (tierA.hw - d) * (tierA.ridge - tierA.eave) / tierA.hw;
    const tierB = { hw: tierA.hw - 1.5, ridge: 15.2, z0: tierA.z0 + 1.6, z1: tierA.z1 - 1.6 };
    tierB.eave = lowerY(tierB.hw) + 0.6;
    roofPair(tierA.z0, tierA.z1, tierA.hw, tierA.eave, tierA.ridge, tileSrc1);
    const rB = roofPair(tierB.z0, tierB.z1, tierB.hw, tierB.eave, tierB.ridge, tileSrc2);
    for (const s of [-1, 1]) {                    // the white band the upper tier stands on
      const dx = tierB.hw - 0.45, y0 = lowerY(dx) - 0.15, y1 = tierB.eave + 0.45 * Math.tan(rB.ang) - 0.1;
      box(0.12, y1 - y0, tierB.z1 - tierB.z0 - 0.4, s * dx, (y0 + y1) / 2, (tierB.z0 + tierB.z1) / 2, matWhiteOut, outside, false);
    }
    gableFront(tierA.z1, tierA.hw, tierA.eave, tierA.ridge, new THREE.MeshStandardMaterial({ map: tex(makeGableCarve(THREE, cnv, tierA.hw * 2, tierA.ridge - tierA.eave)), roughness: 0.5, metalness: 0.2 }));
    gableFront(tierB.z1, tierB.hw, tierB.eave, tierB.ridge, new THREE.MeshStandardMaterial({ map: tex(makeGableCarve(THREE, cnv, tierB.hw * 2, tierB.ridge - tierB.eave)), roughness: 0.5, metalness: 0.2 }));
    // the back gables, plain gilt (seen only from the side, at a distance)
    for (const tr2 of [tierA, tierB]) {
      const tri = new THREE.Mesh(new THREE.ShapeGeometry(triShape(THREE, tr2.hw * 1.9, (tr2.ridge - tr2.eave) * 0.95)), matGoldB);
      tri.position.set(0, tr2.eave, tr2.z0); tri.rotation.y = Math.PI; outside.add(tri);
    }
    // the porch: its own lower roof stepping forward, on four pillars and a lacquered beam
    const PZ = HALL.z1 + 4.0, porchRoof = { hw: 7.5, eave: 5.6, ridge: 8.2, z0: HALL.z1 + T + 0.95, z1: HALL.z1 + 4.9 };
    roofPair(porchRoof.z0, porchRoof.z1, porchRoof.hw, porchRoof.eave, porchRoof.ridge, tileSrc1);
    cwStay();
    gableFront(porchRoof.z1, porchRoof.hw, porchRoof.eave, porchRoof.ridge, new THREE.MeshStandardMaterial({ map: tex(makeGableCarve(THREE, cnv, porchRoof.hw * 2, porchRoof.ridge - porchRoof.eave)), roughness: 0.5, metalness: 0.2 }));
    courtWas.push(...outside.children.slice(cw0).filter(o => o.geometry && o.geometry.type === 'ShapeGeometry')); cwStay();      // (its painted gable alone: the boards, the naga and the horn round it stay)
    {
      const capPts = [[0.26, 0], [0.3, 0.06], [0.36, 0.16], [0.42, 0.26], [0.44, 0.3]].map(([a, b]) => new THREE.Vector2(a, b));
      const capG = new THREE.LatheGeometry(capPts, 4);           // square in plan, like the pillar
      for (const s of [-1, 1]) for (const x of [3.2, 6.6]) {
        const px = s * x;
        box(0.8, 0.36, 0.8, px, 0.18, PZ, matWhiteOut, outside);                  // the plinth
        box(0.86, 0.05, 0.86, px, 0.385, PZ, matGold, outside, false);
        box(0.5, 4.3, 0.5, px, 0.41 + 2.15, PZ, matWhiteOut, outside);            // the shaft
        for (const by of [0.85, 2.7, 4.35]) box(0.53, 0.08, 0.53, px, by, PZ, matGold, outside, false);
        const cap = new THREE.Mesh(capG, matGold); cap.rotation.y = Math.PI / 4; cap.position.set(px, 4.71, PZ); outside.add(cap);
        box(0.92, 0.1, 0.92, px, 5.06, PZ, matGold, outside, false);              // the abacus
      }
      // the beam over them, and its returns to the facade
      box(14.0, 0.36, 0.44, 0, 5.29, PZ, matRedD, outside);                       // (inside the roof's slope at its ends)
      for (const y of [5.12, 5.46]) box(14.04, 0.04, 0.46, 0, y, PZ, matGold, outside, false);
      for (const s of [-1, 1]) for (const x of [3.2, 6.6]) box(0.44, 0.36, PZ - (HALL.z1 + T), s * x, 5.29, (PZ + HALL.z1 + T) / 2, matRedD, outside, false);
      // the porch ceiling: dark lacquer coffers, gold rules
      box(13.8, 0.06, PZ + 0.22 - (HALL.z1 + T), 0, 5.5, (PZ + 0.22 + HALL.z1 + T) / 2, matRedD, outside, false);
      for (const x of [-4.9, 0, 4.9]) box(0.06, 0.02, PZ - (HALL.z1 + T), x, 5.46, (PZ + HALL.z1 + T) / 2, matGold, outside, false);
      // two lanterns hanging over the threshold
      for (const s of [-1, 1]) {
        const lx = s * 1.9, lz = HALL.z1 + 2.2;
        cyl(0.008, 0.008, 0.9, lx, 5.02, lz, matGold, 4, outside);
        cyl(0.12, 0.09, 0.3, lx, 4.42, lz, matBulb, 8, outside);
        cyl(0.16, 0.13, 0.05, lx, 4.6, lz, matGold, 8, outside); cyl(0.11, 0.13, 0.05, lx, 4.25, lz, matGold, 8, outside);
        const hl = new THREE.Sprite(lampHaloM); hl.scale.set(0.9, 0.9, 1); hl.position.set(lx, 4.42, lz); outside.add(hl);
      }
    }
    cwNew();
    // the side walls' windows from OUTSIDE: gilt jambs, a sill and the pointed crown
    for (const sgn of [-1, 1]) {
      const xo = (sgn < 0 ? HALL.x0 : HALL.x1) + sgn * (T + 0.03);
      for (const z of WINZ) {
        for (const dz of [-1, 1]) box(0.07, WIN.h + 0.1, 0.09, xo, WIN.sill + WIN.h / 2, z + dz * (WIN.w / 2 + 0.02), matGold, outside, false);
        box(0.12, 0.09, WIN.w + 0.24, xo, WIN.sill - 0.03, z, matGold, outside, false);
        const crown = new THREE.Mesh(new THREE.ShapeGeometry(crownShape(THREE, WIN.w + 0.34, 0.95)), matGold);
        crown.position.set(xo + sgn * 0.02, WIN.sill + WIN.h, z); crown.rotation.y = sgn > 0 ? Math.PI / 2 : -Math.PI / 2; outside.add(crown);
      }
    }
    // the bells under the eaves, each with its gold leaf
    {
      const hang = [];
      for (const s of [-1, 1]) for (let z = tierA.z1 - 0.6; z > tierA.z0 + 0.5; z -= 1.6) hang.push([s * (tierA.hw - 0.05), tierA.eave - 0.08, z]);
      for (const s of [-1, 1]) for (const x of [porchRoof.hw - 0.05, 4.9]) hang.push([s * x, x > 6 ? porchRoof.eave - 0.08 : porchRoof.eave + (porchRoof.hw - x) * (porchRoof.ridge - porchRoof.eave) / porchRoof.hw - 0.1, porchRoof.z1 - 0.1]);
      const bellG = new THREE.LatheGeometry([[0, 0.09], [0.005, 0.09], [0.005, 0.0], [0.03, -0.005], [0.045, -0.04], [0.06, -0.1], [0.064, -0.11], [0, -0.11]].map(([a, b2]) => new THREE.Vector2(a, b2)), 10);
      const leafG = new THREE.PlaneGeometry(0.09, 0.13); leafG.translate(0, -0.22, 0);
      const bIM = new THREE.InstancedMesh(bellG, matGold, hang.length), lIM = new THREE.InstancedMesh(leafG, matGold, hang.length);
      const d = new THREE.Object3D();
      hang.forEach(([x, y, z], i) => { d.position.set(x, y, z); d.rotation.set(0, i * 0.7, (hash(i, 77) - 0.5) * 0.12); d.scale.setScalar(1.6); d.updateMatrix(); bIM.setMatrixAt(i, d.matrix); lIM.setMatrixAt(i, d.matrix); });
      for (const im of [bIM, lIM]) { im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.castShadow = false; outside.add(im); }
    }
    // a marigold swag over the door, and a strand down each jamb
    {
      const beads = [], bcol = [], O = new THREE.Color(0xf2a11a), Yc = new THREE.Color(0xf6c228), Wc = new THREE.Color(0xf5f0de);
      const string = (pts, n, pal) => { const cv = new THREE.CatmullRomCurve3(pts); for (let k = 0; k <= n; k++) { beads.push(cv.getPoint(k / n)); bcol.push(pal[k % pal.length]); } };
      const zf = HALL.z1 + T + 0.07;
      string([new THREE.Vector3(-DOOR.hw - 0.1, DOOR.h + 0.05, zf), new THREE.Vector3(0, DOOR.h - 0.32, zf + 0.03), new THREE.Vector3(DOOR.hw + 0.1, DOOR.h + 0.05, zf)], 48, [O, Yc, O, Wc]);
      for (const sx of [-1, 1]) string([new THREE.Vector3(sx * (DOOR.hw + 0.1), DOOR.h + 0.05, zf), new THREE.Vector3(sx * (DOOR.hw + 0.12), DOOR.h - 0.5, zf + 0.01), new THREE.Vector3(sx * (DOOR.hw + 0.1), DOOR.h - 1.0, zf)], 24, [O, Yc, Wc]);
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 6, 5), new THREE.MeshStandardMaterial({ roughness: 0.85 }), beads.length);
      const d = new THREE.Object3D();
      beads.forEach((p, i) => { d.position.copy(p); d.updateMatrix(); im.setMatrixAt(i, d.matrix); im.setColorAt(i, bcol[i]); });
      im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; im.computeBoundingSphere(); im.castShadow = false; outside.add(im);
    }
    // lotus bowls either side of the door, and clay urns at the porch's corners
    for (const s of [-1, 1]) { thai('lotusbowl', s * 1.9, 0, HALL.z1 + 1.9, { s: 0.8, ry: s, parent: outside }); thai('urnclay', s * 7.4, 0, HALL.z1 + 4.1, { s: 1.0, ry: s * 0.6, parent: outside }); }   // (clear of the slippers' rows and of the doorway)
    /* THE FLIGHT between white cheek walls, and CHAD'S NAGA on each (his
       file, baked for chapter 1 with its body sheared down a flight — the
       shear's slope 0.877 / 1.393 is within 3 % of this flight's 1.4 / 2.16,
       so at ×1.6 it lies along the wall's top as it was made to) */
    const ST = { top: HALL.z1 + 4.42, foot: HALL.z1 + 6.58, hw: 2.5, cw: 0.55, ped: 0.95, y0: -1.4, rise: 1.4 };
    const nagas = [], cheeks = [];
    for (const sx of [-1, 1]) {
      const sh = new THREE.Shape();
      sh.moveTo(ST.top - 0.2, ST.y0); sh.lineTo(ST.foot + ST.ped, ST.y0); sh.lineTo(ST.foot + ST.ped, ST.y0 + 0.5);
      sh.lineTo(ST.foot, ST.y0 + 0.5); sh.lineTo(ST.top, ST.y0 + ST.rise + 0.5); sh.lineTo(ST.top - 0.2, ST.y0 + ST.rise + 0.5); sh.closePath();
      const cw = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: ST.cw, bevelEnabled: false }), matWhiteOut);
      const cx = sx * (ST.hw + ST.cw / 2);
      cheeks.push(cw); cw.rotation.y = -Math.PI / 2; cw.position.set(cx + ST.cw / 2, 0, 0); cw.castShadow = !LOW; cw.receiveShadow = true; outside.add(cw);
      // a gold rule down its top edge
      const rl = box(Math.hypot(ST.foot - ST.top, ST.rise) + 0.02, 0.05, ST.cw + 0.04, cx, ST.y0 + 0.5 + ST.rise / 2 + 0.02, (ST.top + ST.foot) / 2, matGold, outside, false);
      rl.rotation.set(0, -Math.PI / 2, 0); rl.rotateZ(-Math.atan2(ST.rise, ST.foot - ST.top));
      parseOnce('naga').then(gltf => {
        if (!alive) return;
        const m = gltf.scene.clone(true);
        m.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); ungreen(o.material); o.castShadow = !LOW; o.receiveShadow = true; } });
        m.scale.setScalar(1.6); m.position.set(cx, ST.y0 + 0.5, ST.foot - 0.463 * 1.6);
        outside.add(m); nagas.push(m);
      }).catch(err => { console.warn('naga failed to load', err); ctx.loadFail && ctx.loadFail('naga', err); });
    }
    /* THE COURTYARD: the slab path from the gate to the flight, stone kerbs,
       lawns either side edged in stone with the kit's clipped hedge along the
       path, lotus bowls at the foot of the flight, and the lamps */
    const YD = -1.4;
    const matGrassOut = (() => { const gt = ctx.makeGrass ? ctx.makeGrass() : null; if (gt) { tex(gt.map); if (gt.rough) tex(gt.rough); }
      return new THREE.MeshStandardMaterial(gt ? { map: gt.map, roughnessMap: gt.rough, color: 0x6f7a62, roughness: 1 } : { color: 0x46523e, roughness: 1 }); })();
    {
      cwStay();
      const pathTex = tex(makeSlabs(THREE, cnv)); pathTex.repeat.set(2, 14);
      const L0 = ST.foot + ST.ped - 0.95, L1 = HALL.z1 + 25, PL = L1 - L0;
      const pm = new THREE.Mesh(new THREE.PlaneGeometry(2.4, PL), new THREE.MeshStandardMaterial({ map: pathTex, roughness: 0.85, color: 0xc2b9b0 }));
      pm.rotation.x = -Math.PI / 2; pm.position.set(0, YD + 0.008, (L0 + L1) / 2); pm.receiveShadow = true; outside.add(pm);
      for (const sx of [-1.26, 1.26]) box(0.12, 0.06, PL, sx, YD + 0.03, (L0 + L1) / 2, matCreamOut, outside, false);
      for (const s of [-1, 1]) {
        const x0 = 1.5, x1 = 15.6, z0 = ST.foot + ST.ped + 0.6, z1 = HALL.z1 + 24.4, w = x1 - x0, d = z1 - z0;
        const geo = new THREE.PlaneGeometry(w, d), uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 260, uv.getY(i) * d / 260);
        const lawn = new THREE.Mesh(geo, matGrassOut); lawn.rotation.x = -Math.PI / 2; lawn.position.set(s * (x0 + w / 2), YD + 0.01, (z0 + z1) / 2); lawn.receiveShadow = true; outside.add(lawn);
        box(0.1, 0.07, d, s * (x0 - 0.05), YD + 0.035, (z0 + z1) / 2, matCreamOut, outside, false);
        box(w, 0.07, 0.1, s * (x0 + w / 2), YD + 0.035, z0 - 0.05, matCreamOut, outside, false);
        // the clipped hedge along the path, its long side along it (2.2 m along its own z)
        for (let z = z0 + 1.4; z < z1 - 1; z += (LOW ? 4.8 : 2.4)) courtWas.push(thai('hedge', s * 2.1, YD, z, { s: 0.75, ry: 0, parent: outside, cast: false, then: () => courtTidy() }));
        thai('lotusbowl', s * 3.7, YD, ST.foot + 0.7, { s: 1.0, ry: s * 1.3, parent: outside });
      }
      // lamps down the path (the two at the foot of the flight, moved off the path, and two more pairs)
      /* (the pair at the foot of the flight stands out on the lawn's corner: on the path's edge its post
         stood in front of the naga the walk-in looks down at; the two pairs down the path are what ending B
         sees glowing from the head of the flight) */
      for (const [lx, z] of [[3.4, HALL.z1 + 9.4], [1.5, HALL.z1 + 13.5], [1.5, HALL.z1 + 18.5]]) for (const s of [-1, 1]) {
        const lamp = new THREE.Group(); lamp.position.set(s * lx, YD, z); outside.add(lamp);
        cyl(0.05, 0.07, 3.2, 0, 1.6, 0, matDark, 6, lamp);
        const glow = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), matBulb); glow.position.y = 3.3; lamp.add(glow);
        const halo = new THREE.Sprite(lampHaloM); halo.scale.set(1.2, 1.2, 1); halo.position.y = 3.3; lamp.add(halo);
        const pool = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), lampPoolM); pool.rotation.x = -Math.PI / 2; pool.position.y = 0.012; lamp.add(pool);
        lamp.traverse(o => { o.castShadow = false; }); courtWas.push(...lamp.children.filter(o => o.isMesh));
      }
      cwNew();
    }
    /* THE BAI SEMA: the eight boundary stones round the hall, each a carved
       stone leaf on a small gilt-edged pedestal — what tells you this hall is
       an ordination hall */
    {
      const leaf = new THREE.Shape();
      leaf.moveTo(-0.24, 0); leaf.lineTo(0.24, 0); leaf.quadraticCurveTo(0.3, 0.42, 0.13, 0.66); leaf.quadraticCurveTo(0.03, 0.8, 0, 0.92);
      leaf.quadraticCurveTo(-0.03, 0.8, -0.13, 0.66); leaf.quadraticCurveTo(-0.3, 0.42, -0.24, 0); leaf.closePath();
      const leafGeo = new THREE.ExtrudeGeometry(leaf, { depth: 0.1, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }); leafGeo.translate(0, 0, -0.05);
      const bx = RW / 2 + 2.6, bz0 = HALL.z0 - T - 2.2, bzF = HALL.z1 + 7.6;
      for (const [x, z, ry] of [[-bx, bzF - 0.4, 0], [bx, bzF - 0.4, 0], [-bx, (bz0 + HALL.z1) / 2, Math.PI / 2], [bx, (bz0 + HALL.z1) / 2, Math.PI / 2],
                                [-bx, bz0, 0], [bx, bz0, 0], [-4.6, bzF + 1.3, 0], [4.6, bzF + 1.3, 0]]) {
        box(0.7, 0.42, 0.7, x, YD + 0.21, z, matWhiteOut, outside);
        box(0.76, 0.05, 0.76, x, YD + 0.445, z, matGold, outside, false);
        const sm = new THREE.Mesh(leafGeo, matCreamOut); sm.position.set(x, YD + 0.47, z); sm.rotation.y = ry; sm.castShadow = !LOW; outside.add(sm);
      }
    }
    cwNew();
    /* THE CHEDI on the skyline: chapter 1's white bell on its stepped
       terraces and gold rings, at four fifths, east of the hall */
    const CHEDI = { x: 15.5, z: -9.5 };
    {
      const g = new THREE.Group(); g.position.set(CHEDI.x, YD, CHEDI.z); g.scale.setScalar(0.8); outside.add(g);
      let y = 0;
      for (const [w, h] of [[12, 1.0], [10, 1.0], [8, 1.0]]) { box(w, h, w, 0, y + h / 2, 0, matWhiteOut, g, false); box(w + 0.1, 0.08, w + 0.1, 0, y + h, 0, matGold, g, false); y += h; }
      for (const [r0, h] of [[3.5, 0.6], [3.15, 0.55], [2.85, 0.5]]) { cyl(r0, r0 + 0.1, h, 0, y + h / 2, 0, matWhiteOut, 32, g); cyl(r0 + 0.12, r0 + 0.12, 0.08, 0, y + h, 0, matGold, 32, g); y += h; }
      const bellPts = [[3.2, 0], [3.25, 0.4], [3.1, 1.6], [2.8, 2.8], [2.3, 3.9], [1.6, 4.8], [1.05, 5.4], [0.75, 5.8], [0, 5.9]].map(([a, b2]) => new THREE.Vector2(a, b2));
      const bell = new THREE.Mesh(new THREE.LatheGeometry(bellPts, 40), matWhiteOut); bell.position.y = y; g.add(bell);
      box(3.5, 0.12, 3.5, 0, y + 0.06, 0, matGold, g, false);
      y += 5.6;
      box(1.9, 1.0, 1.9, 0, y + 0.5, 0, matWhiteOut, g, false); box(2.1, 0.1, 2.1, 0, y + 1.0, 0, matGold, g, false); y += 1.05;
      for (let i = 0; i < 9; i++) { const rr = 0.85 - i * 0.07; cyl(rr, rr + 0.05, 0.4, 0, y + 0.2, 0, matGold, 20, g); y += 0.42; }
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.22, 5.2, 16), matGold); spire.position.y = y + 2.6; g.add(spire);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), matGold); ball.position.y = y + 5.35; g.add(ball);
      g.traverse(o => { o.castShadow = false; });
    }
    // the slippers on the porch, Chad's model (v16.9), people's pairs left at the door
    const slipCols = [0x2b5fa6, 0x1d1d1d, 0xa33a2c, 0xd9d2c3, 0x3d6b3c, 0x8a5a2b, 0x5a3f8f, 0xc28d1f, 0x222f4a, 0x7a1f1f];
    parseOnce('slipper').then(gltf => {
      if (!alive) return;
      /* v18.5: the geometry WITH its node's own transform baked in, as
         chapter 1 does (plantSlippers) — the raw quantized geometry is ±1, so
         every slipper here was drawn 2 m long, a band of giant straps across
         the porch reaching into the doorway */
      const one = gltf.scene.getObjectByName('one') || gltf.scene;
      let mesh = null; one.traverse(o => { if (o.isMesh && !mesh) mesh = o; });
      if (!mesh) return;
      mesh.updateWorldMatrix(true, false);
      const left = mesh.geometry.clone(); left.applyMatrix4(mesh.matrixWorld); left.computeVertexNormals();
      const right = left.clone(); right.scale(-1, 1, 1);
      if (right.index) { const ix = right.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } right.index.needsUpdate = true; }
      right.computeVertexNormals();
      const smat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62 });
      const N = 26, ims = [new THREE.InstancedMesh(left, smat, N), new THREE.InstancedMesh(right, smat, N)];
      const d = new THREE.Object3D(), col = new THREE.Color();
      for (let i = 0; i < N; i++) {
        const row = i % 2;
        let x = -4.6 + Math.floor(i / 2) * 0.72 + (hash(i, 4) - 0.5) * 0.2;
        if (Math.abs(x) < 0.95) x = x < 0 ? -5.32 : 4.76;   // v19.2: to the rows' ends — the doorway's path stays clear (pairs lay across it, and the walk out went through them)
        const z = HALL.z1 + 0.6 + row * 0.55 + (hash(i, 5) - 0.5) * 0.15;
        const ry = (hash(i, 6) - 0.5) * 0.9 + (row ? Math.PI : 0);
        [-1, 1].forEach((side, j) => {
          const off = side * 0.056;
          d.position.set(x + off * Math.cos(ry), 0.002, z - off * Math.sin(ry)); d.rotation.set(0, ry + side * 0.05, 0); d.updateMatrix();
          ims[j].setMatrixAt(i, d.matrix); ims[j].setColorAt(i, col.setHex(slipCols[i % slipCols.length]));
        });
      }
      for (const im of ims) {
        im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
        im.computeBoundingSphere(); im.castShadow = false; outside.add(im);
      }
    }).catch(err => { console.warn('slipper failed to load', err); ctx.loadFail && ctx.loadFail('slipper', err); });
    // trees beyond the courtyard (the kit, v6.15), seen through the windows and in the film
    /* v19.2: the compound's low white wall with its gold coping, and a gate on
       the axis — the yard ran to the horizon like the edge of a level */
    cwStay();
    { const wy = -1.4, wh = 1.3, zw = HALL.z1 + 25, xw = 16;
      for (const [w, d, x, z] of [[xw - 1.5, 0.3, -(xw + 1.5) / 2, zw], [xw - 1.5, 0.3, (xw + 1.5) / 2, zw],
                                  [0.3, zw - HALL.z1 - 4, -xw, (zw + HALL.z1 + 4) / 2], [0.3, zw - HALL.z1 - 4, xw, (zw + HALL.z1 + 4) / 2]]) {
        box(w, wh, d, x, wy + wh / 2, z, matWhite, outside, false);
        box(w + (d > 1 ? 0.1 : 0.12), 0.08, d + (d > 1 ? 0.12 : 0.1), x, wy + wh + 0.04, z, matGold, outside, false);
      }
      for (const sx of [-1, 1]) { box(0.6, 3.4, 0.6, sx * 1.8, wy + 1.7, zw, matWhite, outside, false); cyl(0.36, 0.48, 0.5, sx * 1.8, wy + 3.65, zw, matGold, 8, outside); }
      box(4.4, 0.3, 1.0, 0, wy + 3.55, zw, matRed, outside, false);
      box(4.6, 0.06, 1.1, 0, wy + 3.73, zw, matGold, outside, false); }
    cwNew();
    const treeSpots = [];
    for (let i = 0; i < 18; i++) {
      const side = i % 2 ? 1 : -1, a = hash(i, 9);
      treeSpots.push({ x: side * (11 + a * 9), z: -24 + i * 2.6 + hash(i, 10) * 2, h: 7 + hash(i, 11) * 5 });
    }
    for (let i = 0; i < 6; i++) { const tx = -14 + i * 5.6; treeSpots.push({ x: Math.abs(tx) < 4 ? Math.sign(tx) * 5.6 : tx, z: HALL.z1 + 17 + hash(i, 12) * 5, h: 8 + hash(i, 13) * 4 }); }   // v19.5: off the path's hedges
    for (let i = treeSpots.length - 1; i >= 0; i--) if (Math.hypot(treeSpots[i].x - CHEDI.x, treeSpots[i].z - CHEDI.z) < 7.5) treeSpots.splice(i, 1);   // and clear of the chedi
    let treeStand = null;
    if (plantTrees) treeStand = plantTrees(outside, treeSpots.map(p => ({ x: p.x, y: -1.4, z: p.z, h: p.h })), { seed: 22, tint: 0x4c5270, lowKeep: 0.6 });   // (v19.2: darker — they stood olive in full light at dusk)
    /* THE TEMPLE'S FRONT AND ITS FORECOURT BY NIGHT, AS THEY REALLY ARE (1 Jan 2027, Chad's R391 to R392: "I still dont see a big enough visual upgrade you promised"; "Many chapters still look bad"; R363). Modelled from photographs of Thai temples (masters/up/e3c2/court/court.py; Anandajoti Bhikkhu's, photodharma.net): the porch of
       polished slabs on its moulded white base, the gilded doorway, its shutters and the carved gable, four stepped pillars with lotus heads, the flight, the granite path between clipped hedges and clipped trees in pots, six cast lamp posts, the boundary stones on their thrones, the low wall, the gate under its own small roof, the lane
       and the monks' houses beyond it with a window lit. Every wall, step, lamp, pillar and pier stands where his stood; what stood for each is laid aside, never taken out, and comes back if the file never lands. His roofs, his two naga, the chedi, the trees, the bowls and the slippers are his own. The light of its lamps was followed once */
    if (ctx.props && ctx.props.place) ctx.props.place(outside, 'ph_court', { paints: { path: [0.82, 0.74, 0.62], grass: [1.30, 1.12, 1.80] }, light: ['ph_courta'], shade: 'ph_courts', env: 'ph_courtenv', sun: [0, 1, 0], power: 0, gain: 1, top: 0.13, tone: [4.3, 4.0, 3.6, 0.22]      /* (his night path is dim and blue-grey under its two lamps: brought two thirds of the way back to his own pictures, 2 Jan 2027, R360) */, lamp: 1, with: () => courtWas, then: (g) => { courtOn = true; courtTidy(); yard.position.y = -1.43;
      let gl = null; g.traverse(o => { if (o.name === 'place:globe') gl = o; });
      if (gl) { gl.visible = false; const M9 = new THREE.Matrix4(), I = new THREE.InstancedMesh(new THREE.SphereGeometry(0.182, 40, 26), gl.material, 6); [[3.4, 11.4], [1.78, 15.5], [1.78, 20.5]].forEach(([x, z], i) => [-1, 1].forEach((s, j) => I.setMatrixAt(i * 2 + j, M9.makeTranslation(s * x, 1.9, z)))); I.name = 'place:globes'; I.computeBoundingSphere(); outside.add(I); }      // (round ones: a lens goes by them at a metre)
      for (const c of cheeks) ctx.props.stood(c, { sun: [0, 1, 0], gain: 1, power: 0, env: 'ph_courtenv', up: [0.40, 0.30, 0.20], low: [0.16, 0.115, 0.075], vis: 0 });      // (his own walls either side of the flight, in the light of the same lamps)
    } });      // (`tone`: his own warm level at the door, on the steps and down the path, by measure: R360)

    /* ------------------------------------------------------------ the zones */
    function mkZone(x, z) {
      const g = new THREE.Group(); g.position.set(x, 0.02, z); g.visible = false; world.add(g);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.5, 32),
        new THREE.MeshBasicMaterial({ color: 0xf2c46a, transparent: true, opacity: 0.22, depthWrite: false, fog: false }));
      disc.rotation.x = -Math.PI / 2; g.add(disc);
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.54, 40),
        new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.8, depthWrite: false, fog: false,
                                      blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; g.add(ring);
      const wave = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.54, 40), ring.material.clone());
      wave.rotation.x = -Math.PI / 2; wave.position.y = 0.006; wave.userData.moves = true; g.add(wave);
      g.userData = { disc, ring, wave };
      return g;
    }
    function zoneTick(g, t) {
      if (!g.visible) return;
      const { disc, ring, wave } = g.userData;
      const k = (t % 2.0) / 2.0;
      wave.scale.setScalar(1 + k * 0.9); wave.material.opacity = 0.7 * (1 - k);
      ring.material.opacity = 0.6 + 0.3 * Math.sin(t * 3.1);
      disc.material.opacity = 0.18 + 0.08 * Math.sin(t * 3.1);
    }

