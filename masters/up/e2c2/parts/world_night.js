    /* ------------------------------------------------ THE NIGHT POCKET
       v10.1: THE WHOLE BUNK. Chad, on v10.0: "The intro cutscene of ep2 chp2
       flashback scenes must look exactly to how it was built in ep2 chp1
       with the bunkmates sleeping on the beds, right now it looks completely
       different." v10.0 had built a corner — one bed, two walls, a door —
       and shot it from four angles, and from the pillow a corner is a
       different room. So the room is chapter 1's, TO ITS OWN NUMBERS
       (`R`, `DOOR_WC`, `OPEN`, `BLOCK`, `BED`, the two bed rows, the locker
       rows, `HIS`), rebuilt eighty metres off the cookhouse and outside the
       bounds: nine of Chad's bunks with the pillows to their walls, the
       lockers with the packs on top, the long table with the chairs stacked
       on it, the five windows, the three fans, the paired tubes (dark), the
       board, the clock over the block door, the dressing on the −z wall,
       the tiled block with its cubicles and the far shower — and the eight
       men asleep in it, four statues and four who breathe, dealt exactly as
       chapter 1 deals them. Every material is fog-free (the memory-bubble
       recipe), because the film shoots it under NIGHT fog from eighty
       metres out. What is NOT here is what nobody sleeping can see: the
       parade square outside the balcony, and the day cast. */
    const pocket = new THREE.Group();
    pocket.position.set(PK.x, 0, PK.z);
    pocket.visible = false;
    world.add(pocket);
    const nf = (o) => new THREE.MeshStandardMaterial(Object.assign({ fog: false }, o));
    const R = { x: 6.0, z: 4.0, h: 3.0, wall: 0.16 };
    const DOOR_WC = { x: -3.3, w: 0.9, h: 2.05 };
    const OPEN = { z0: -1.2, z1: 1.2, h: 2.2 };
    const BLOCK = { x0: -6.0, x1: -0.5, z0: 4.0, z1: 7.5 };
    const BALC = { x0: 6.0, x1: 8.4, z0: -6.0, z1: 6.0 };
    const BED = { len: 1.9, wid: 0.9, low: 0.55, high: 1.55, post: 1.9 };
    const ROW_X = [-4.6, 4.6], ROW_Z_W = [-3.0, -1.5, 0, 1.5, 3.0], ROW_Z_BALC = [-3.35, -2.2, 2.2, 3.35];
    const LOCK_Z = [-2.25, -0.75, 0.75, 2.25], LOCK_Z_BALC = [-1.5, 1.5];
    const bedZs = rx => (rx < 0 ? ROW_Z_W : ROW_Z_BALC);
    const lockZs = rx => (rx < 0 ? LOCK_Z : LOCK_Z_BALC);
    const HIS = { x: -4.6, z: 3.0 };
    const wallMap = cTex ? cTex.map.clone() : null; if (wallMap) { wallMap.needsUpdate = true; wallMap.repeat.set(4.0, 1.5); }
    const pWall = nf(wallMap ? { map: wallMap, color: 0xd9d1bc, roughness: 0.96 } : { color: 0xbdb6a4, roughness: 0.96 });
    const pCeil = nf({ color: 0xd6d2c8, roughness: 0.99 });
    const pFloor = nf({ map: terrazzo, color: 0x8a8a86, roughness: 0.6 });
    const pTile = nf({ map: tileTex, roughness: 0.35, metalness: 0.04 });
    const pTileFloor = nf({ map: tileTex.clone(), color: 0xb9bcb8, roughness: 0.5 }); pTileFloor.map.needsUpdate = true; pTileFloor.map.repeat.set(8, 6); madeTex.push(pTileFloor.map);
    const pMetal = nf({ color: 0x5a6068, roughness: 0.45, metalness: 0.75 });
    const pLocker = nf({ color: 0x8a8f8a, roughness: 0.6, metalness: 0.5 });
    const pMattress = nf({ color: 0x2f4a3c, roughness: 0.95 });
    const pBlanket = nf({ color: 0x3a5a48, roughness: 0.98 });
    const pPillow = nf({ color: 0xe8e2d2, roughness: 0.95 });
    const pBlade = nf({ color: 0xe0dccf, roughness: 0.7 });
    const pTube = nf({ color: 0xffffff, emissive: 0xfff6e6, emissiveIntensity: 0, roughness: 0.4 });
    const pDoor = nf({ color: 0x6f7a72, roughness: 0.7 });
    const pDrain = nf({ color: 0x1a1c1e, roughness: 0.4, metalness: 0.6 });
    const pClock = nf({ map: clock.tex, emissiveMap: clock.tex, emissive: 0xffffff, emissiveIntensity: 0.30, roughness: 0.85, transparent: true });
    const pBoard = nf({ map: boardTex, roughness: 0.9 });
    const pGlass = nf({ map: winView, emissiveMap: winView, color: 0x0b1220, emissive: 0x14203a, emissiveIntensity: 0.35, roughness: 0.3 });
    const pFrame = nf({ color: 0x22262a, roughness: 0.55, metalness: 0.35 });
    const pbox = (w, h, d, x, y, z, mat, parent = pocket) => box(w, h, d, x, y, z, mat, parent);
    // floor, ceiling, the four walls
    const pf = new THREE.Mesh(new THREE.PlaneGeometry(R.x * 2, R.z * 2), pFloor); pf.rotation.x = -Math.PI / 2; pf.receiveShadow = true; pocket.add(pf);
    const pc = new THREE.Mesh(new THREE.PlaneGeometry(R.x * 2 + 0.4, R.z * 2), pCeil); pc.rotation.x = Math.PI / 2; pc.position.y = R.h; pocket.add(pc);
    pbox(R.x * 2, R.h, R.wall, 0, R.h / 2, -R.z - R.wall / 2, pWall);                                     // −z, solid
    { const z = R.z + R.wall / 2, l = DOOR_WC.x - DOOR_WC.w / 2, r = DOOR_WC.x + DOOR_WC.w / 2;             // +z with the block door
      pbox(l + R.x, R.h, R.wall, (-R.x + l) / 2, R.h / 2, z, pWall);
      pbox(R.x - r, R.h, R.wall, (r + R.x) / 2, R.h / 2, z, pWall);
      pbox(DOOR_WC.w, R.h - DOOR_WC.h, R.wall, DOOR_WC.x, (R.h + DOOR_WC.h) / 2, z, pWall); }
    pbox(R.wall, R.h, R.z * 2, -R.x - R.wall / 2, R.h / 2, 0, pWall);                                     // −x, solid
    { const x = R.x + R.wall / 2;                                                                          // +x with the balcony opening
      pbox(R.wall, R.h, OPEN.z0 + R.z, x, R.h / 2, (-R.z + OPEN.z0) / 2, pWall);
      pbox(R.wall, R.h, R.z - OPEN.z1, x, R.h / 2, (OPEN.z1 + R.z) / 2, pWall);
      pbox(R.wall, R.h - OPEN.h, OPEN.z1 - OPEN.z0, x, (R.h + OPEN.h) / 2, (OPEN.z0 + OPEN.z1) / 2, pWall); }
    // the block door, hinged on the −x side; NEGATIVE swings into the block (v9.1's measurement)
    const doorPivot = new THREE.Group();
    doorPivot.position.set(DOOR_WC.x - DOOR_WC.w / 2, 0, R.z + R.wall / 2); pocket.add(doorPivot);
    pbox(DOOR_WC.w, DOOR_WC.h, 0.05, DOOR_WC.w / 2, DOOR_WC.h / 2, 0, pDoor, doorPivot); if (ctx.props) ctx.props.swap(doorPivot.children[doorPivot.children.length - 1], 'leaf', { kind: 'louvre', fog: false, paint: { leaf: pDoor } });      // (v35.0, seam 128)
   
    const DOOR_AJAR = -0.14, DOOR_OPEN = -0.62;
    doorPivot.rotation.y = DOOR_AJAR;
    /* THE BEDS — chapter 1's mkBed, primitives hidden the moment the model
       lands, `deckTop` measured off the model, everything that lies on a
       deck registered on `restOn` so the loaders may land in any order. */
    const beds = [];
    const bedGeo = { post: new THREE.BoxGeometry(0.05, BED.post, 0.05), rail: new THREE.BoxGeometry(BED.len, 0.05, 0.05), railEnd: new THREE.BoxGeometry(0.05, 0.05, BED.wid),
                     mat: new THREE.BoxGeometry(BED.len - 0.04, 0.14, BED.wid - 0.04), pillow: new THREE.BoxGeometry(0.42, 0.09, 0.62) };
    function mkBed(x, z, head) {
      const g = new THREE.Group(); g.position.set(x, 0, z); pocket.add(g);
      const hx = BED.len / 2, hz = BED.wid / 2;
      const sup = [];
      for (const [px, pz] of [[-hx, -hz], [hx, -hz], [-hx, hz], [hx, hz]]) { const p = new THREE.Mesh(bedGeo.post, pMetal); p.position.set(px, BED.post / 2, pz); g.add(p); sup.push(p); }
      const decks = {};
      for (const [name, y] of [['low', BED.low], ['high', BED.high]]) {
        for (const pz of [-hz, hz]) { const r = new THREE.Mesh(bedGeo.rail, pMetal); r.position.set(0, y - 0.1, pz); g.add(r); sup.push(r); }
        for (const px of [-hx, hx]) { const r = new THREE.Mesh(bedGeo.railEnd, pMetal); r.position.set(px, y - 0.1, 0); g.add(r); sup.push(r); }
        const m = new THREE.Mesh(bedGeo.mat, pMattress); m.position.set(0, y - 0.07, 0); m.receiveShadow = true; g.add(m); sup.push(m);
        const pw = new THREE.Mesh(bedGeo.pillow, pPillow); pw.position.set(head * (hx - 0.28), y + 0.045, 0); g.add(pw); sup.push(pw);
        decks[name] = { mattress: m, pillow: pw, y };
      }
      // v13.0: no boots under the beds — the room this pocket copies has none
      const b = { x, z, group: g, low: decks.low, high: decks.high, head, his: (x === HIS.x && z === HIS.z), supersede: sup, deckTop: BED.low, restOn: [], model: null };
      beds.push(b); return b;
    }
    for (const rx of ROW_X) for (const rz of bedZs(rx)) mkBed(rx, rz, rx < 0 ? -1 : 1);
    const hisBed = beds.find(b => b.his);
    function restOnDeck(b, obj, dy) { b.restOn.push({ obj, dy }); obj.position.y = b.deckTop + dy; }
    function settleBed(b) { for (const r of b.restOn) r.obj.position.y = (r.lie && b.lieTop || b.deckTop) + r.dy; }
    /* (v35.0) WHERE A BACK LIES. Chad, three times: "the bunkmates are still floating on top of the bed". He was right and the measure was wrong: the box of the bunk's lower
       deck tops out at its own PILLOW, 17 cm above the mattress, so every man, and the shade painted under him, was laid at the pillow's height. The mattress is read by a ray
       down its middle now; a man sinks 3 cm into it, as v9.3 meant, lies LIE_DOWN further down the bed, so that the pillow is under his head and not in his shoulder, and his back
       bends up to it, a little at each joint. */
    const LIE_SINK = 0.03, LIE_DOWN = 0.09;
    let lieDeck = 0;
    function lieOn(b, obj, dy) { b.restOn.push({ obj, dy, lie: true }); obj.position.y = (b.lieTop || b.deckTop) + dy; }
    function lieMeasure(b, m) {
      if (!lieDeck) { const at = b.group.getWorldPosition(new THREE.Vector3()); at.y = 1.1; const hit = new THREE.Raycaster(at, new THREE.Vector3(0, -1, 0)).intersectObject(m, true)[0]; lieDeck = hit && hit.point.y > 0.2 && hit.point.y <= b.deckTop ? hit.point.y : b.deckTop - 0.168; }
      b.lieTop = lieDeck;
    }
    const PROP = [[/Spine$/, 3.5], [/Spine1$/, 4], [/Spine2$/, 5], [/Neck$/, 7], [/Head$/, -5], [/UpLeg$/, 0]].map(([re, d]) => [re, d * Math.PI / 180]);
    const _pa = new THREE.Vector3(), _pz = new THREE.Vector3(), _px = new THREE.Vector3(), _pq = new THREE.Quaternion(), _pr = new THREE.Quaternion();
    /* after his take has moved him; and the joints put back as the take left them before it moves him again (an unchanged joint is not written, and the bend would add up) */
    function propOff(rig) { if (rig.prop) for (const p of rig.prop) p.b.quaternion.copy(p.q); }
    function propUp(rig) {
      if (!rig.prop) { rig.prop = []; rig.group.traverse(o => { if (o.isBone) for (const [re, a] of PROP) if (re.test(o.name)) rig.prop.push({ b: o, a, q: new THREE.Quaternion() }); }); }
      _pz.set(0, 0, 1).applyQuaternion(rig.group.getWorldQuaternion(_pq)); _px.set(1, 0, 0).applyQuaternion(_pq);   // across him, and along him; his head is toward the group's own +x
      for (const p of rig.prop) {
        p.q.copy(p.b.quaternion); const a = p.a || -(rig.turned || 0); if (!a) continue;     // `turned`: how far a scene has rolled him over; his legs stay down on the mattress
        p.b.parent.getWorldQuaternion(_pq).invert(); p.b.quaternion.premultiply(_pr.setFromAxisAngle(_pa.copy(p.a ? _pz : _px).applyQuaternion(_pq), a));
      }
    }
    // the blanket over HIM, from the pillow, for the shots from his pillow
    const blanket = pbox(0.95, 0.06, BED.wid - 0.06, -hisBed.head * 0.32, 0, 0, pBlanket, hisBed.group);
    blanket.visible = false; restOnDeck(hisBed, blanket, 0.07);
    /* v14.9 HIM, ASLEEP IN BED ONE — for the FILM only (Chad: "all the
       various camera angles, should also have a sleeping admin tee model on
       bed one. This is to illustrate the player being bothered by it every
       night"). The admin tee, one more clone of the cookhouse's parse (made
       in its loader, `dressHim`), parked on its standing idle and laid on his
       back, head on the pillow, and NO blanket (Chad: "No need for blanket,
       it looks weird") — the flat one hides while he shows. `himRoot`
       is at the pocket's origin so the painted shadow can share it; nothing
       but the film shows it — scene C's cut back to three in the morning is
       shot FROM his pillow, where a body would be around the lens. */
    const HIM_TILT = 0.06, HIM_CROWN = 0.10, HIM_SINK = 0.04;   // head a touch up the pillow; crown 10 cm off the bed's end
    const himRoot = new THREE.Group(); himRoot.visible = false; pocket.add(himRoot);
    const himBody = new THREE.Group(); himBody.position.set(HIS.x, 0, HIS.z); himRoot.add(himBody);
    lieOn(hisBed, himBody, 0);      // (v35.0) he as well: he hung at the pillow's height, his own shade under him on the mattress
    const him = { model: null, mixer: null, body: himBody };
    function showHim(on) { himRoot.visible = !!on; blanket.visible = !on && pocket.visible; }   // the flat blanket would lie through him
    function dressHim(gltf, s) {
      if (!alive) return;
      const m = cloneSkinned(gltf.scene);
      wideBounds(m, 'admintee');
      m.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = !LOW; o.receiveShadow = false;
        o.material = Array.isArray(o.material) ? o.material.map(mm => { const c = mm.clone(); c.fog = false; return c; })
                                               : Object.assign(o.material.clone(), { fog: false });
      });
      const turn = new THREE.Group(); turn.rotation.y = -hisBed.head * Math.PI / 2; turn.scale.setScalar(s);
      turn.add(m); himBody.add(turn);
      /* the standing idle's first frame, applied ONCE and never ticked again */
      const idle = gltf.animations.find(a => a.name === 'Idle_9');
      if (idle) { him.mixer = new THREE.AnimationMixer(m); him.mixer.clipAction(idle).play(); him.mixer.update(0); }
      /* laid down BY THE HIPS: a skinned body is drawn from its bones, so the
         turn goes on the root bone, never on a group above the mesh. A
         Mixamo rig stands on +y facing +z; −π/2 about the turn's own x puts
         his face to the ceiling and his head toward −z, and the turn about y
         takes that end to the pillow (−x on this row). */
      himBody.updateWorldMatrix(true, true);
      let hips = null; m.traverse(o => { if (!hips && o.isBone && /Hips/.test(o.name)) hips = o; });
      if (hips) {
        const Q = THREE.Quaternion;
        const axis = new THREE.Vector3(1, 0, 0).applyQuaternion(turn.getWorldQuaternion(new Q()));
        const qLie = new Q().setFromAxisAngle(axis, -Math.PI / 2 + HIM_TILT);
        const qw = hips.getWorldQuaternion(new Q());
        const pq = hips.parent.getWorldQuaternion(new Q()).invert();
        hips.quaternion.copy(pq.multiply(qLie.multiply(qw)));
        /* (v35.0) and his back bends up to the pillow, as the others' do: from the spine to the head, each joint once, for he is laid down once and never moves */
        const at = new THREE.Vector3(), iq = new Q(), dq = new Q();
        m.traverse(o => { if (o.isBone) for (const [re, a] of PROP) if (a && re.test(o.name)) { o.parent.getWorldQuaternion(iq).invert(); o.quaternion.premultiply(dq.setFromAxisAngle(at.copy(axis).applyQuaternion(iq), a)); } });
        /* and his arms, which hang behind him as he stands, are lifted at the shoulder until they lie beside him: laid down as he stood he rested on his two hands, all the rest of him in the air */
        const lowOf = (want, p) => { let y = 9; const pv = new THREE.Vector3(); himBody.updateMatrixWorld(true); m.traverse(o => { if (!o.isSkinnedMesh) return; const si = o.geometry.attributes.skinIndex, sw = o.geometry.attributes.skinWeight;
          for (let k = 0; k < si.count; k += 5) { let b = 0, w = -1; for (let j = 0; j < 4; j++) if (sw.getComponent(k, j) > w) { w = sw.getComponent(k, j); b = si.getComponent(k, j); } if (!want(o.skeleton.bones[b].name)) continue; o.getVertexPosition(k, pv).applyMatrix4(o.matrixWorld); if (pv.y < y) { y = pv.y; if (p) p.copy(pv); } } }); return y; };
        const back = lowOf(n => !/Arm|Hand/.test(n)), sp = new THREE.Vector3();
        for (const sd of ['Left', 'Right']) { let sh = null; m.traverse(o => { if (!sh && o.isBone && o.name.endsWith(sd + 'Arm')) sh = o; }); for (let i = 0; sh && i < 3; i++) {
          const low = lowOf(n => n.includes(sd) && /Arm|Hand/.test(n), at); if (low > back - 0.004) break; sh.getWorldPosition(sp); at.sub(sp).setY(0); const reach = Math.max(0.1, at.length()); at.normalize().cross(sp.set(0, 1, 0));
          sh.parent.getWorldQuaternion(iq).invert(); sh.quaternion.premultiply(dq.setFromAxisAngle(at.applyQuaternion(iq), Math.asin(Math.min(0.6, (back - low) / reach)))); } }
      }
      /* measured on the POSED skin (never a box — v5.21), in the bed's frame.
         `updateMatrixWorld`, NOT `updateWorldMatrix`: only the former reaches
         SkinnedMesh's override that refreshes `bindMatrixInverse`, and with it
         stale `getVertexPosition` answers in the frame the clone was MADE in —
         the first placement put him eighty metres off, at the cookhouse. */
      himBody.updateWorldMatrix(true, false); himBody.updateMatrixWorld(true);
      const v = new THREE.Vector3(), bb = new THREE.Box3();
      m.traverse(o => { if (!o.isSkinnedMesh) return; const pa = o.geometry.attributes.position; for (let k = 0; k < pa.count; k += 5) { o.getVertexPosition(k, v); v.applyMatrix4(o.matrixWorld); himBody.worldToLocal(v); bb.expandByPoint(v); } });
      const crown = hisBed.head < 0 ? bb.min.x : bb.max.x;
      turn.position.set(hisBed.head * (BED.len / 2 - HIM_CROWN) - crown, -bb.min.y - HIM_SINK, -(bb.min.z + bb.max.z) / 2);
      him.model = m; him.box = { len: +(bb.max.x - bb.min.x).toFixed(3), wid: +(bb.max.z - bb.min.z).toFixed(3), thick: +(bb.max.y - bb.min.y).toFixed(3) };
      himBody.updateMatrixWorld(true);
      sleepShade(himRoot, himBody, hisBed);
      redoShadows();
    }
    const BUNK = { len: 2.004, wid: 1.313, deckLo: 0.592, deckHi: 1.575 };
    const BUNK_SX = BED.len / BUNK.len, BUNK_SZ = BED.wid / BUNK.wid;
    const BUNK_SY = (BED.high - BED.low) / (BUNK.deckHi - BUNK.deckLo);
    const BUNK_DY = BED.low - BUNK.deckLo * BUNK_SY;
    assetBytes('bunkbed').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const src = gltf.scene;
      src.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; for (const mm of (Array.isArray(o.material) ? o.material : [o.material])) mm.fog = false; } });
      beds.forEach((b, i) => {
        const m = i === 0 ? src : src.clone(true);
        m.scale.set(BUNK_SX, BUNK_SY, BUNK_SZ); m.position.set(0, BUNK_DY, 0); m.rotation.y = b.head > 0 ? Math.PI : 0;
        b.group.add(m); b.model = m;
        for (const o of b.supersede) o.visible = false;
        m.updateWorldMatrix(true, true);                 // v9.2: the matrices first, or the child reads a stale parent
        const bb = new THREE.Box3();
        m.traverse(o => { if (!o.isMesh) return; const ob = new THREE.Box3().setFromObject(o); if (ob.max.y < 1.0 && ob.max.y > 0.3) bb.union(ob); });   // the pocket sits at y 0, so world y IS local y
        if (!bb.isEmpty()) b.deckTop = bb.max.y;
        lieMeasure(b, m);
        settleBed(b);
      });
      redoShadows();
    })).catch(() => {});
    // lockers between the beds (v13.0: no pack on top — see e2c1)
    for (const rx of ROW_X) for (const lz of lockZs(rx)) {
      const lx = rx < 0 ? -R.x + 0.27 : R.x - 0.27;
      const lk = pbox(0.5, 1.8, 0.5, lx, 0.9, lz, pLocker);
      const seam = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 1.7), nf({ color: 0x2a2d2a, roughness: 0.9 }));
      seam.position.set(rx < 0 ? -R.x + 0.53 : R.x - 0.53, 0.9, lz); seam.rotation.y = rx < 0 ? Math.PI / 2 : -Math.PI / 2; pocket.add(seam); if (ctx.props) ctx.props.swap(lk, 'locker', { face: rx < 0 ? '+x' : '-x', fog: false, with: seam, paint: { leaf: pLocker } });
    }
    // the long table down the middle with three stacks of chairs (v7.9)
    { const TAB = { x: 0, z: 2.55, len: 3.60, dep: 0.75, top: 0.735 };
      const pTable = nf({ color: 0xd7cfbb, roughness: 0.7 }), pChair = nf({ color: 0xb08a52, roughness: 0.8 });
      const c0 = pocket.children.length; pbox(TAB.len, 0.05, TAB.dep, TAB.x, TAB.top, TAB.z, pTable);
      for (const lx of [-TAB.len / 2 + 0.18, TAB.len / 2 - 0.18]) for (const lz of [-0.27, 0.27]) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.71, 8), pMetal); lg.position.set(TAB.x + lx, 0.355, TAB.z + lz); pocket.add(lg); }
      for (const sx of [-1.15, 0, 1.15]) {
        for (const cx of [-0.17, 0.17]) for (const cz of [-0.17, 0.17]) pbox(0.035, 0.42, 0.035, TAB.x + sx + cx, 0.97, TAB.z + cz, pMetal);
        for (let i = 0; i < 3; i++) {
          const st = pbox(0.40, 0.035, 0.40, TAB.x + sx + 0.012 * i, 1.18 + i * 0.085, TAB.z, pChair); st.rotation.y = 0.025 * i;
          const bk = pbox(0.40, 0.36, 0.035, TAB.x + sx + 0.012 * i, 1.38 + i * 0.085, TAB.z + 0.185, pChair); bk.rotation.y = 0.025 * i; bk.rotation.x = 0.12;
        }
      }
      if (ctx.props) { const old = pocket.children.slice(c0); ctx.props.put(pocket, [TAB.len, 0.76, TAB.dep], [[TAB.x, 0.38, TAB.z]], 'table', { with: old, inset: 0.18, fog: false, paint: { top: pTable, tube: pMetal } }); ctx.props.put(pocket, [0.42, 0.9, 0.42], [-1.15, 0, 1.15].map(sx => [TAB.x + sx, 1.21, TAB.z, Math.PI]), 'plychair', { stack: 3, legs: 0, fog: false, paint: { ply: pChair, tube: pMetal } }); }      // (v35.0, seam 128)
    }
    // the five windows on the −x wall, dark glass with the night's blue in it
    { const WIN = { w: 1.30, h: 1.30, y: 1.72 };
      for (const wz of ROW_Z_W) {
        const gl = new THREE.Mesh(new THREE.PlaneGeometry(WIN.w, WIN.h), pGlass); gl.position.set(-R.x + 0.012, WIN.y, wz); gl.rotation.y = Math.PI / 2; pocket.add(gl);
        for (const dy of [-WIN.h / 2, WIN.h / 2]) pbox(0.04, 0.06, WIN.w + 0.09, -R.x + 0.02, WIN.y + dy, wz, pFrame);
        for (const dz of [-WIN.w / 2, WIN.w / 2]) pbox(0.04, WIN.h + 0.09, 0.06, -R.x + 0.02, WIN.y, wz + dz, pFrame);
        pbox(0.03, 0.045, WIN.w, -R.x + 0.02, WIN.y + 0.10, wz, pFrame);
        pbox(0.03, WIN.h, 0.045, -R.x + 0.02, WIN.y, wz, pFrame);
      }
    }
    // the −z wall's dressing (v9.1): a rail of hooks, two towels, a first-aid box; the extinguisher and the bin
    { const pRail = nf({ color: 0x8d949a, roughness: 0.5, metalness: 0.5 });
      pbox(1.5, 0.035, 0.035, 0, 1.72, -R.z + 0.07, pRail);
      for (const hx of [-0.6, -0.3, 0, 0.3, 0.6]) pbox(0.022, 0.09, 0.022, hx, 1.67, -R.z + 0.10, pRail);
      [[-0.3, 0x9fb0a4], [0.3, 0x6f7f92]].forEach(([tx, c], i) => { const tw = pbox(0.30, 0.62, 0.045, tx, 1.35, -R.z + 0.10, nf({ color: c, roughness: 0.95 })); tw.rotation.z = i ? 0.03 : -0.04; });
      pbox(0.34, 0.30, 0.13, 1.05, 1.62, -R.z + 0.08, nf({ color: 0xe6e2d6, roughness: 0.7 }));
      pbox(0.16, 0.045, 0.01, 1.05, 1.62, -R.z + 0.145, nf({ color: 0xb8241c, roughness: 0.6 }));
      pbox(0.045, 0.16, 0.01, 1.05, 1.62, -R.z + 0.145, nf({ color: 0xb8241c, roughness: 0.6 }));
      const ext = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.5, 12), nf({ color: 0xb8241c, roughness: 0.45, metalness: 0.3 })); ext.position.set(-0.85, 0.95, -R.z + 0.14); pocket.add(ext);
      const bin = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.56, 14), nf({ color: 0x4a5a4e, roughness: 0.7 })); bin.position.set(-1.4, 0.28, -R.z + 0.36); pocket.add(bin);
      const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.28, 12), nf({ color: 0xd9b23a, roughness: 0.6 })); bucket.position.set(DOOR_WC.x + 0.85, 0.14, R.z - 0.3); pocket.add(bucket);
      const brd = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.95), pBoard); brd.position.set(2.0, 1.55, -R.z + 0.01); pocket.add(brd);
    }
    // three fans, the paired tubes (off — it is three in the morning), the clock over the block door
    const fanBlades = [];
    for (const fz of [-2.4, 0, 2.4]) {
      const f = new THREE.Group(); f.position.set(0, R.h - 0.16, fz); pocket.add(f);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 12), pMetal); f.add(hub);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.16, 8), pMetal); rod.position.y = 0.12; f.add(rod);
      const bl = new THREE.Group(); f.add(bl); bl.userData.moves = true;
      for (let i = 0; i < 3; i++) { const b = pbox(0.62, 0.012, 0.11, Math.cos(i * 2.094) * 0.36, -0.02, Math.sin(i * 2.094) * 0.36, pBlade, bl); b.rotation.y = -i * 2.094; b.rotation.z = 0.12; }
      if (ctx.props) ctx.props.put(bl, [1.36, 0.23, 1.36], [[0, 0.045, 0]], 'fan', { with: [hub, rod, ...bl.children], fog: false, paint: { hub: pMetal, blade3: pBlade } });      // (v35.0, seam 128)
      fanBlades.push(bl);
    }
    for (const [tx, tz] of [[-2.6, -2.4], [2.6, -2.4], [-2.6, 2.0], [2.6, 2.0]]) {
      const b9 = [pbox(1.3, 0.035, 0.30, tx, R.h - 0.012, tz, nf({ color: 0xdedad0, roughness: 0.8 }))];
      for (const dz of [-0.075, 0.075]) b9.push(pbox(1.2, 0.05, 0.09, tx, R.h - 0.055, tz + dz, pTube));
      if (ctx.props) ctx.props.put(pocket, [1.3, 0.085, 0.3], [[tx, R.h - 0.0425, tz]], 'batten', { tubes: 2, fog: false, with: b9, paint: { glow: pTube, trough: 0xdedad0 } });
    }
    const clockFace = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 0.30), pClock);
    clockFace.position.set(DOOR_WC.x, 2.55, R.z - 0.01); clockFace.rotation.y = Math.PI; pocket.add(clockFace);
    // the balcony beyond the +x opening: a slab, a roof, the columns, dark beyond it
    { const bfl = new THREE.Mesh(new THREE.PlaneGeometry(BALC.x1 - BALC.x0, BALC.z1 - BALC.z0), nf({ map: terrazzo, color: 0x6a6862, roughness: 0.7 }));
      bfl.rotation.x = -Math.PI / 2; bfl.position.set((BALC.x0 + BALC.x1) / 2, 0.001, 0); pocket.add(bfl);
      pbox(BALC.x1 - BALC.x0 + 0.2, 0.25, BALC.z1 - BALC.z0, (BALC.x0 + BALC.x1) / 2, R.h + 0.12, 0, pCeil);
      for (const cz of [BALC.z0 + 0.3, BALC.z1 - 0.3]) pbox(0.3, R.h, 0.3, BALC.x1 - 0.15, R.h / 2, cz, pWall);
      for (const ez of [BALC.z0, BALC.z1]) pbox(BALC.x1 - BALC.x0, R.h, 0.2, (BALC.x0 + BALC.x1) / 2, R.h / 2, ez, pWall);
      pbox(0.2, 8, 30, BALC.x1 + 6, 3, 0, nf({ color: 0x05070c, roughness: 1 }));   // the night past the balcony
    }
    /* THE BLOCK: tile floor and walls, the doorway cut through the shared
       wall (v9.1), three partitions, four shower heads, the drain, and the
       far cubicle's WATER — drops, a streak sheet, a puddle — hidden until
       the night turns it on. */
    const WATER_AT = { x: BLOCK.x0 + 0.65 + 1.35 * 3, z: BLOCK.z1 - 0.18 };
    { const bx = (BLOCK.x0 + BLOCK.x1) / 2, bw = BLOCK.x1 - BLOCK.x0, bd = BLOCK.z1 - BLOCK.z0, bz2 = (BLOCK.z0 + BLOCK.z1) / 2;
      const wz0 = BLOCK.z0 + R.wall, wd = BLOCK.z1 - wz0, wz = (wz0 + BLOCK.z1) / 2;
      const f = new THREE.Mesh(new THREE.PlaneGeometry(bw, bd), pTileFloor); f.rotation.x = -Math.PI / 2; f.position.set(bx, 0.002, bz2); f.receiveShadow = true; pocket.add(f);
      const c = new THREE.Mesh(new THREE.PlaneGeometry(bw, bd), pCeil); c.rotation.x = Math.PI / 2; c.position.set(bx, R.h, bz2); pocket.add(c);
      pbox(R.wall, R.h, wd, BLOCK.x0 - R.wall / 2, R.h / 2, wz, pTile);
      pbox(R.wall, R.h, wd, BLOCK.x1 + R.wall / 2, R.h / 2, wz, pTile);
      pbox(bw + R.wall * 2, R.h, R.wall, bx, R.h / 2, BLOCK.z1 + R.wall / 2, pTile);
      const tz = BLOCK.z0 + R.wall + 0.01, dl = DOOR_WC.x - DOOR_WC.w / 2, dr = DOOR_WC.x + DOOR_WC.w / 2;
      const piece = (w, h, x, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), pTile); m.position.set(x, y, tz); pocket.add(m); };
      piece(dl - BLOCK.x0, R.h, (BLOCK.x0 + dl) / 2, R.h / 2); piece(BLOCK.x1 - dr, R.h, (dr + BLOCK.x1) / 2, R.h / 2); piece(DOOR_WC.w, R.h - DOOR_WC.h, DOOR_WC.x, (R.h + DOOR_WC.h) / 2);
      for (let i = 0; i < 3; i++) pbox(0.06, 2.0, 1.1, BLOCK.x0 + 1.35 * (i + 1) - 0.02, 1.0, BLOCK.z1 - 0.55, pTile);
      for (let i = 0; i < 4; i++) {
        const hx = BLOCK.x0 + 0.65 + 1.35 * i;
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.9, 6), pMetal); pipe.position.set(hx, 1.7, BLOCK.z1 - 0.06); pocket.add(pipe);
        const head = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.03, 0.06, 10), pMetal); head.position.set(hx, 2.15, BLOCK.z1 - 0.14); head.rotation.x = 0.9; pocket.add(head);
      }
      const drain = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), pDrain); drain.rotation.x = -Math.PI / 2; drain.position.set(-3.2, 0.004, 5.2); pocket.add(drain);
      pbox(1.2, 0.05, 0.10, -3.2, R.h - 0.05, 5.6, pTube);
    }
    const WATER_N = LOW ? 60 : 140;
    const waterGeo = new THREE.BufferGeometry();
    const waterPos = new Float32Array(WATER_N * 3);
    for (let i = 0; i < WATER_N; i++) { waterPos[i * 3] = WATER_AT.x + (hash(i, 31) - 0.5) * 0.22; waterPos[i * 3 + 1] = hash(i, 32) * 2.1; waterPos[i * 3 + 2] = WATER_AT.z + (hash(i, 33) - 0.5) * 0.18; }
    waterGeo.setAttribute('position', new THREE.BufferAttribute(waterPos, 3));
    const water = new THREE.Points(waterGeo, new THREE.PointsMaterial({ map: dotTex || undefined, color: 0xdde8ff, size: 0.085, transparent: true, opacity: 0.8, depthWrite: false, fog: false }));
    water.visible = false; pocket.add(water);
    const streak = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 2.1), new THREE.MeshBasicMaterial({ map: streakTex, color: 0x9fb6d0, transparent: true, opacity: 0.7, side: THREE.DoubleSide, depthWrite: false, fog: false }));
    streak.position.set(WATER_AT.x, 1.05, WATER_AT.z + 0.02); streak.visible = false; pocket.add(streak);
    const puddle = new THREE.Mesh(new THREE.CircleGeometry(0.3, 16), nf({ color: 0x6f7c86, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.55 }));
    puddle.rotation.x = -Math.PI / 2; puddle.position.set(WATER_AT.x, 0.006, WATER_AT.z - 0.1); puddle.visible = false; pocket.add(puddle);
    // the night's lights, all children of the pocket so they go with it
    const showerLight = new THREE.PointLight(0xa8bce0, 0, 3.4, 2.0); showerLight.position.set(WATER_AT.x, 1.6, WATER_AT.z - 0.4); pocket.add(showerLight);
    const blockLight = new THREE.PointLight(0xe9f0ff, 0, 9, 1.7); blockLight.position.set(-3.2, R.h - 0.3, 5.6); pocket.add(blockLight);
    const nightLight = new THREE.PointLight(0x7f94c4, 0, 11, 1.6); nightLight.position.set(-2.4, 2.6, 1.6); pocket.add(nightLight);
    const nbLight = new THREE.PointLight(0x9fb2d8, 0, 4.2, 1.8); nbLight.position.set(HIS.x + 0.55, 2.3, 1.5); pocket.add(nbLight);
    const balcLight = new THREE.PointLight(0xffb060, 0, 14, 1.5); balcLight.position.set(BALC.x1 - 0.4, 2.6, 0); pocket.add(balcLight);
    const doorLight = blockLight;                        // the light under the door IS the block's tube
    /* THE BUNK AND ITS WASHROOM, AS SUCH A BUNK REALLY IS (2 Jan 2027, Chad's R319, R344, R346, R391, R392, R454): masters/up/e2c1/bunk/bunk.py, on these very numbers and in these paints: ground stone poured in bays, gloss paint to the shoulder with its line, deep painted beams, conduit with its boxes, black window frames set into the wall's thickness, a
       pressed steel door frame; the washroom tiled to the slab, louvres under it, screens with their edges in metal, a steel trough and its mirror. What his were is laid aside, never taken out; the beds, lockers, tables, lamps' fittings, fans, boards, doors and taps stay his. Its light was followed once for each lamp apart (the battens', the washroom's tube, what comes from
       outside, the balcony's lamp), and the chapter's own numbers turn them on every frame */
    const BUNK9 = { out: [0.025, 0.035, 0.062], cold: 0.05, balc: 1, block: 1 };
    { const P9 = ctx.props, K9 = 'ph_bunk'; if (P9 && P9.place && P9.has && P9.has(K9)) { const both = (c) => ['a', 'b'].map(q => K9 + q + c), v9 = new THREE.Vector3(), his = new Set([pWall, pCeil, pFloor, pTile, pTileFloor, pFrame]), c = (k) => [k, k, k];
      const inside = (o) => { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); v9.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld); pocket.worldToLocal(v9); return v9.x > -R.x - 0.3 && v9.x < R.x + 0.3 && v9.z > -R.z - 0.3 && v9.z < BLOCK.z1 + 0.3 && v9.y > -0.1 && v9.y < R.h + 0.2; };
      P9.place(pocket, K9, { paints: { wall: [0.36, 0.33, 0.36], terr: [1.00, 1.00, 1.25], beam: [1.25, 1.55, 2.35], jamb: [1.3, 1.2, 1.4] }      /* (his walls are a darker, browner paint than such a block's today: as in chapter 1's bunk) */, light: both(''), mix: both('m'), shade: K9 + 's', env: K9 + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.6, film: 1.25, who: 0.62, lamp: 1, fog: false, fire: () => showerLight, boxes: [[[-R.x, -0.01, -R.z], [R.x, R.h, R.z], [0, 1.5, 0]], [[BLOCK.x0, -0.01, BLOCK.z0 + R.wall], [BLOCK.x1, R.h, BLOCK.z1], [-3.2, 1.5, 5.6]]],
        with: () => { const L = []; pocket.updateMatrixWorld(true); pocket.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || /^(place|dress|fill):/.test(o.name)) return; const m = o.material, jamb = m && m.color && m.color.getHex() === 0x7f8a84; if ((his.has(m) || jamb || ['dado', 'post', 'conduit', 'plate', 'trunk'].includes(o.userData.piece)) && inside(o)) L.push(o); }); return L; },
        then: (g, U) => { pocket.traverse(o => { if (o.isMesh && o.material === pGlass && Math.abs(o.position.x + R.x) < 0.05) o.position.x = -R.x - 0.082; });
          let was = ''; U.follow = () => { const F = BUNK9, n = nightLight.intensity * F.cold, o = F.out.map((v, i) => v + n * [0.5, 0.58, 0.77][i]), b = balcLight.intensity / 5 * F.balc, k = blockLight.intensity / (LOW ? 12 : 8) * F.block, sig = [n, b, k].map(v => v.toFixed(3)).join(); if (sig === was) return; was = sig;
            U.lamps({ pages: [[c(0), o, c(Math.max(b, 0.5 * k))], [c(k), c(0), o]], back: [o.map((v, i) => 0.4 * v + [0.05, 0.03, 0.02][i] * b + 0.015), c(0.85 * k + 0.01)], lit: {} }); }; U.again = () => { was = ''; U.follow(); }; U.follow(); } }); } }
    let showerOn = false, blockFlicker = 0;
    function setShowerFx(on) { showerOn = !!on; water.visible = streak.visible = puddle.visible = showerOn; showerLight.intensity = showerOn ? 2.4 : 0; }

