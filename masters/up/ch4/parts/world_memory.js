    /* ================================================================== */
    /* THE MEMORY SETS — scene A's flashbacks, offstage at x -40           */
    /* Three small dressed stages in the dark: a patch of the void deck, a
       corner of the bedroom, one red chair from the tent. Each owns its
       lights, all at zero until the montage raises them; between films
       they are forty metres of night and fog away and never seen.       */
    /* ================================================================== */
    const memRoot = new THREE.Group();
    memRoot.position.set(-40, 0, 0);
    memRoot.visible = false;   // only scene A's flashbacks may show these —
                               // at any liveable fog the sets read from the flat
    world.add(memRoot);
    /* each memory floats inside its own black-box theatre: a dark bubble
       that swallows the dusk skydome, the flat forty metres off, and the
       NEIGHBOURING memories — without these, every flashback frame has a
       purple horizon and someone else's set floating in it */
    for (const bz of [0, -14, -28]) {
      const bubble = new THREE.Mesh(
        new THREE.SphereGeometry(6.5, 20, 12),
        new THREE.MeshBasicMaterial({ color: 0x0d0b16, side: THREE.BackSide, fog: false }));
      bubble.position.set(0, 0, bz);
      memRoot.add(bubble);
    }

    /* MEM1 · CHAPTER 1's shrine, rebuilt to its own recipe (v4.91 — Chad:
       the flashbacks "must look exactly like back in chapter 1, 2 and 3").
       The metal drum, the glowing ash, the lacquer plate of oranges, the
       joss sticks with lit tips, the drifted hell notes, the void deck
       pillars: every dimension and colour is chapter 1's own. */
    const mem1 = new THREE.Group();
    memRoot.add(mem1);
    const m1Floor = new THREE.Mesh(laid(7, 7), matFloor);
    m1Floor.rotation.x = -Math.PI / 2;
    mem1.add(m1Floor);
    const m1Ceil = new THREE.Mesh(new THREE.PlaneGeometry(7, 7),
      new THREE.MeshStandardMaterial({ color: 0x4e4a42, roughness: 0.95 }));
    m1Ceil.rotation.x = Math.PI / 2;
    m1Ceil.position.y = 2.9;
    mem1.add(m1Ceil);
    for (const [px, pz] of [[-1.5, -0.9], [1.8, -1.1]]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.9, 0.55), matWall);
      p.position.set(px, 1.45, pz);
      mem1.add(p);
    }
    const m1MatMetal = new THREE.MeshStandardMaterial({
      color: 0x39332c, roughness: 0.62, metalness: 0.85, side: THREE.DoubleSide });
    const m1Mat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.04, 1.8),
      new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.9 }));
    m1Mat.position.set(0.2, 0.02, 0.2);
    mem1.add(m1Mat);
    const m1Drum = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.9, 16, 1, true), m1MatMetal);
    m1Drum.position.set(0.0, 0.45, 0.2);
    mem1.add(m1Drum);
    const m1Ash = new THREE.Mesh(new THREE.CircleGeometry(0.36, 16),
      new THREE.MeshBasicMaterial({ color: 0xff5a12, fog: false }));
    m1Ash.rotation.x = -Math.PI / 2;
    m1Ash.position.set(0.0, 0.72, 0.2);
    mem1.add(m1Ash);
    {  // one of chapter 1's offering sets, to its own recipe
      const set = new THREE.Group();
      set.position.set(0.85, 0, 0.55);
      set.rotation.y = 0.6;
      mem1.add(set);
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.05, 18), matLacquer);
      plate.position.y = 0.045;
      set.add(plate);
      const orangeMat = new THREE.MeshStandardMaterial({ color: 0xd06a12, roughness: 0.72 });
      for (const [ox, oz] of [[-0.07, -0.06], [0.07, 0.02], [0.0, 0.10]]) {
        const o = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), orangeMat);
        o.position.set(ox, 0.15, oz);
        set.add(o);
      }
      const m1Stick = new THREE.MeshStandardMaterial({ color: 0x2a1c14, roughness: 0.78 });
      for (let i = 0; i < 3; i++) {
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.52, 5), m1Stick);
        st.position.set(-0.17 + i * 0.09, 0.3, -0.30);
        st.rotation.z = (i - 1) * 0.06;
        set.add(st);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 5),
          new THREE.MeshBasicMaterial({ color: 0xff6a1f, fog: false }));
        tip.position.set(st.position.x + (i - 1) * 0.015, 0.56, -0.30);
        set.add(tip);
      }
    }
    {  /* the drifted notes. v5.25: the REAL photographed art, the same
          file chapter 1 puts under your feet — this memory is chapter 1,
          and a drawn placeholder in it is the one thing in the frame that
          was never in that room. It builds with the drawn note and swaps
          when the bytes land, so a slow download costs the photograph and
          never the notes. The brightening is chapter 1's own (v3.8): a
          saturated print at this light collapses into a dark tile unless
          the paper is lifted and given a little glow of its own.       */
      const noteMat = new THREE.MeshStandardMaterial({
        map: noteTex, roughness: 0.85, side: THREE.DoubleSide });
      loadImageTexture('hellnote').then(tex => {
        if (!alive || !tex) return;
        noteMat.map = tex;
        noteMat.color.setScalar(1.75);
        noteMat.emissive.setScalar(0.20);
        noteMat.emissiveMap = tex;
        noteMat.needsUpdate = true;
      }).catch(() => {});
      /* v5.30 — MORE OF THEM, to chapter 1's own recipe (Chad: "the
         flashback should have more hellnotes scattered in that flashback,
         just like the pile of hell notes back in chapter 1"). Five notes at
         half size was a memory of a tidier void deck than the one he was
         in. Now: chapter 1's full-size note (0.30 x 0.18), sixty of them
         settled on the floor thickest at the drum and thinning outward
         (its ground scatter, clustered by the same r^1.7), and its HEAP —
         two dozen thin boxes mounded at the drum's side, where the one he
         took came from. Seeded, so the memory is the same memory on every
         replay. */
      const noteGeo = new THREE.PlaneGeometry(0.30, 0.18);
      let seed = 0x2545F491 >>> 0;
      const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
      const N_SCATTER = LOW ? 36 : 60;
      const xf = [];
      const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _one = new THREE.Vector3(1, 1, 1);
      for (let i = 0; i < N_SCATTER; i++) {
        const r = 0.55 + 2.6 * Math.pow(rnd(), 1.7);       // clustered at the drum
        const a = rnd() * Math.PI * 2;
        const px = THREE.MathUtils.clamp(Math.cos(a) * r, -3.2, 3.2);
        const pz = THREE.MathUtils.clamp(0.2 + Math.sin(a) * r * 0.9, -3.0, 3.2);
        _e.set(-Math.PI / 2 + (rnd() - 0.5) * 0.16, rnd() * Math.PI * 2, (rnd() - 0.5) * 0.2);
        xf.push(new THREE.Matrix4().compose(
          new THREE.Vector3(px, 0.006 + rnd() * 0.012, pz), _q.setFromEuler(_e), _one));
      }
      const scatter = new THREE.InstancedMesh(noteGeo, noteMat, xf.length);
      scatter.frustumCulled = false;
      xf.forEach((m, i) => scatter.setMatrixAt(i, m));
      mem1.add(scatter); scatter.userData.stays = 1;
      // the heap: chapter 1 puts it a step to the burner's side
      const heap = new THREE.Group();
      heap.position.set(0.95, 0, 1.25);
      mem1.add(heap); heap.userData.stays = 1;
      const heapGeo = new THREE.BoxGeometry(0.30, 0.009, 0.18);
      const HEAP_R = 0.40;
      for (let i = 0; i < 24; i++) {
        const r = Math.sqrt(rnd()) * HEAP_R, a = rnd() * Math.PI * 2;
        const n = new THREE.Mesh(heapGeo, noteMat);
        n.position.set(Math.cos(a) * r, 0.008 + (1 - r / HEAP_R) * 0.20 * rnd(), Math.sin(a) * r * 0.88);
        n.rotation.set((rnd() - 0.5) * 0.55, rnd() * Math.PI * 2, (rnd() - 0.5) * 0.55);
        heap.add(n);
      }
    }
    const mem1Light = new THREE.PointLight(0xff7a26, 0, 7.5, 1.5);
    mem1Light.position.set(0.0, 1.1, 0.2);
    mem1.add(mem1Light);
    /* THE SAME NIGHT AS CHAPTER 1 HAS IT NOW (1 Jan 2027, Chad's R396: "During the later flashbacks to this scene, make sure those flashbacks are also updated to this new look as well, for the burner and the offerings"): what stands within seven metres of the burner there (masters/up/ch1/deck, NEAR=1), the same drum, the same fire, where the drum of this memory stands; the notes on the floor and their heap are his.
       All of it lives by the light the film turns up and down; what stood for it is laid aside, and drawn again if a file does not come */
    if (ctx.props && ctx.props.told.on && ctx.props.place) { const PR = ctx.props, deck = new THREE.Group(), pot = new THREE.Group(), LIT = [], was = mem1.children.filter(o => !o.isLight && !o.userData.stays); deck.position.set(1.2, -0.008, 7.7); pot.position.set(0, 0, 0.2); mem1.add(deck, pot);
      const how = { sun: [0, 1, 0], gain: 0.95, power: 0, top: 1.0, fog: false }, lit = (U) => { U.hour({ amb: [0.30, 0.31, 0.34], sun: 0, night: NIGHT1, lamps: 1 }); U.full = U.nk.value; U.nk.value = 0; LIT.push(U); }, NIGHT1 = 0.9;
      PR.place(deck, 'ph_mem1', { ...how, glint: { at: [-40, 1.05, 0.2], col: [1, 0.26, 0.04] }, dark: { at: [-40, 0.8, 0.0], from: 3.4, to: 6.2, col: 0x0d0b16 }, nightTop: [0.38, 2.8], nightTint: [1.06, 0.94, 0.62], light: ['ph_mem1a', 'ph_mem1b'], night: ['ph_mem1an', 'ph_mem1bn'], shade: 'ph_mem1s', env: 'ph_mem1env', with: () => was, then: (g, U) => { lit(U); for (const o of mem1.children) if (o.userData.stays) { o.position.y += 0.008; o.updateMatrixWorld(true); } } });
      PR.place(pot, 'ph_burner', { ...how, nightTop: [8.0], light: ['ph_burnera'], night: ['ph_burneran'], shade: 'ph_burners', env: 'ph_burnerenv', then: (g, U) => lit(U) });
      if (PR.fire) PR.fire(pot, { at: [0, 0.72, 0], h: 1.9, gain: 0.66, light: mem1Light, full: 3.0, follow: (k) => { for (const U of LIT) { U.nk.value = U.full * k; if (U.glint) U.glint.p.value.w = 1.0 * k; } } }); }

    /* MEM2 · CHAPTER 2's bedroom, rebuilt to its own recipe: the bed with
       its dark frame, pale mattress, slate blanket and pillow; the wall a
       hand-span away with THE GAP between; the louvred window glowing the
       streetlight's amber; the ceiling fan overhead. */
    const mem2 = new THREE.Group();
    mem2.position.set(0, 0, -14);
    memRoot.add(mem2);
    const m2MatWood = new THREE.MeshStandardMaterial({ color: 0x2e1f13, roughness: 0.8, metalness: 0.03 });
    const m2MatSheet = new THREE.MeshStandardMaterial({ color: 0xb9b3a4, roughness: 0.94 });
    const m2MatBlanket = new THREE.MeshStandardMaterial({ color: 0x4a5a6b, roughness: 0.95 });
    const m2Floor = new THREE.Mesh(laid(5, 5), matFloor);
    m2Floor.rotation.x = -Math.PI / 2;
    mem2.add(m2Floor);
    const m2Wall = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.6, 4.2), matWall);
    m2Wall.position.set(-1.0, 1.3, 0);
    mem2.add(m2Wall);
    const m2Bed = new THREE.Group();
    m2Bed.position.set(-0.42, 0, 0);
    mem2.add(m2Bed);
    const m2Frame = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.30, 1.90), m2MatWood);
    m2Frame.position.y = 0.20;
    m2Bed.add(m2Frame);
    const m2Mattress = new THREE.Mesh(new THREE.BoxGeometry(0.91, 0.18, 1.84), m2MatSheet);
    m2Mattress.position.y = 0.44;
    m2Bed.add(m2Mattress);
    const m2Blanket = new THREE.Mesh(new THREE.BoxGeometry(0.93, 0.07, 1.18), m2MatBlanket);
    m2Blanket.position.set(0, 0.56, 0.30);
    m2Bed.add(m2Blanket);
    const m2Pillow = new THREE.Mesh(new THREE.BoxGeometry(0.73, 0.11, 0.34), m2MatSheet);
    m2Pillow.position.set(0, 0.58, -0.68);
    m2Bed.add(m2Pillow);
    const m2Head = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.62, 0.05), m2MatWood);
    m2Head.position.set(0, 0.55, -0.93);
    m2Bed.add(m2Head);
    /* v5.25 — and it is CHAD'S BED, the one chapter 2 actually has. The
       memory is that bedroom; five boxes standing in for the bed was the
       last thing in this set that did not match the room it remembers.
       Scaled by WIDTH to 0.95, which is ch2's own BED.w and the width of
       the boxes above — never by length, because the bed's left edge is
       one wall of the GAP, and the gap is what this memory is about (the
       dark strip at x -0.87 is right beside it). The primitives go only
       when the bytes land. */
    assetBytes('bed').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      const g = gltf.scene;
      g.updateMatrixWorld(true);
      let b = new THREE.Box3().setFromObject(g);
      const w = b.max.x - b.min.x;
      if (!(w > 0)) return;
      g.scale.setScalar(0.95 / w);
      g.updateMatrixWorld(true);
      b = new THREE.Box3().setFromObject(g);
      g.position.set(-(b.min.x + b.max.x) / 2, -b.min.y, -(b.min.z + b.max.z) / 2);
      g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      for (const o of [m2Frame, m2Mattress, m2Blanket, m2Pillow, m2Head]) o.visible = false;
      m2Bed.add(g);
      redoShadows();
    }, () => {})).catch(() => {});
    const m2GapDark = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 2.0), matVoid);
    m2GapDark.rotation.x = -Math.PI / 2;
    m2GapDark.position.set(-0.87, 0.012, 0);
    mem2.add(m2GapDark);
    {  // the louvred window, glowing the streetlight's amber (ch2's louvres)
      const wFrame = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.25, 0.06), m2MatWood);
      wFrame.position.set(0.7, 1.55, -2.05);
      mem2.add(wFrame);
      const louvreMat = new THREE.MeshStandardMaterial({
        color: 0x8a6a3a, roughness: 0.3, metalness: 0.1,
        emissive: 0xffb267, emissiveIntensity: 0.55 });
      const louvreGeo = new THREE.BoxGeometry(1.18, 0.075, 0.02);
      for (let i = 0; i < 9; i++) {
        const l = new THREE.Mesh(louvreGeo, louvreMat);
        l.position.set(0.7, 1.02 + 0.09 + i * 0.125, -2.01);
        l.rotation.x = -0.42;
        mem2.add(l);
      }
    }
    {  // chapter 2's ceiling fan, to its own recipe
      const m2Fan = new THREE.Group();
      m2Fan.position.set(0.3, 2.36, -0.2);
      mem2.add(m2Fan);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8), m1MatMetal);
      rod.position.y = 0.13;
      m2Fan.add(rod);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.07, 14), m1MatMetal);
      m2Fan.add(hub);
      const bladeGeo = new THREE.BoxGeometry(0.72, 0.012, 0.17);
      for (let i = 0; i < 3; i++) {
        const b = new THREE.Mesh(bladeGeo, m2MatWood);
        const a = (i / 3) * Math.PI * 2;
        b.position.set(Math.cos(a) * 0.42, -0.015, Math.sin(a) * 0.42);
        b.rotation.y = -a;
        b.rotation.z = 0.09;
        m2Fan.add(b);
      }
      mem2.userData.fan = m2Fan;      // scene A spins it while the memory holds
    }
    // the streetlight: chapter 2's amber, low and sideways through the window
    const mem2Light = new THREE.SpotLight(0xffb267, 0, 9, 0.5, 0.55, 1.2);
    mem2Light.position.set(2.4, 2.1, -2.6);
    mem2Light.target.position.set(-0.6, 0.4, 0.2);
    mem2.add(mem2Light); mem2.add(mem2Light.target);
    // the fan's sweep: a slow shadow bar that crosses the light
    const m2Blade = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.02, 0.24),
      new THREE.MeshBasicMaterial({ color: 0x000000, fog: false }));
    m2Blade.position.set(0.6, 2.25, 0.5);
    m2Blade.visible = false;
    mem2.add(m2Blade);

    /* MEM3 · CHAPTER 3's tentage: a ROW of the real red plastic chairs
       under the white canvas glow, three of them facing the altar the way
       everyone sat — and ONE turned the wrong way, facing you. That single
       image is the whole of chapter 3's dread, replayed. */
    const mem3 = new THREE.Group();
    mem3.position.set(0, 0, -28);
    memRoot.add(mem3);
    const m3Floor = new THREE.Mesh(new THREE.PlaneGeometry(6, 6),
      new THREE.MeshStandardMaterial({ color: 0x6b6f74, roughness: 0.9 }));
    m3Floor.rotation.x = -Math.PI / 2;
    mem3.add(m3Floor);
    const m3Canvas = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6),
      new THREE.MeshStandardMaterial({
        color: 0xf3efe6, roughness: 0.95, side: THREE.DoubleSide,
        emissive: 0xfff6e2, emissiveIntensity: 0.28 }));
    m3Canvas.rotation.x = Math.PI / 2;
    m3Canvas.position.y = 2.7;
    mem3.add(m3Canvas);
    /* (v35.0) AND IT IS CHAPTER 3'S OWN CANVAS (Chad, v4.91: the flashbacks "must look exactly like back in chapter 1, 2 and 3"): the red and white stripe drawn to
       makeStripe's own recipe there, a skirt hanging off each side, four steel poles and one of its tubes. It was one plain white sheet over the chairs in the dark. */
    {
      const s = 256, c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d');
      let seed = 0x1f3a77 >>> 0; const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
      x.fillStyle = '#b0a99b'; x.fillRect(0, 0, s, s); x.fillStyle = '#8c2a25'; for (let i = 0; i < 4; i++) x.fillRect(i * (s / 4) + s / 8, 0, s / 8, s);
      x.globalAlpha = 0.16; for (let i = 0; i < 1600; i++) { x.fillStyle = rnd() < 0.5 ? '#000' : '#5a5348'; x.fillRect(rnd() * s, rnd() * s, 2 + rnd() * 7, 1.5); }
      x.globalAlpha = 0.13; x.fillStyle = '#2a2620'; for (let i = 0; i < 40; i++) x.fillRect(rnd() * s, 0, 1 + rnd() * 3, s);
      x.globalAlpha = 0.20; x.fillStyle = '#22211d'; for (let y = 0; y < s; y += 3) x.fillRect(0, y, s, 1);
      const stripe = new THREE.CanvasTexture(c); stripe.colorSpace = THREE.SRGBColorSpace; stripe.wrapS = stripe.wrapT = THREE.RepeatWrapping; stripe.anisotropy = 4; stripe.repeat.set(1.53, 1.79);
      const m = m3Canvas.material; m.color.set(0xffffff); m.map = stripe; m.emissive.set(0xffffff); m.emissiveMap = stripe; m.emissiveIntensity = 0.5; m.needsUpdate = true;
      const hem = stripe.clone(); hem.repeat.set(1.53, 0.35); hem.needsUpdate = true;
      const matHem = m.clone(); matHem.map = matHem.emissiveMap = hem; matHem.emissiveIntensity = 0.32;
      const matPole = new THREE.MeshStandardMaterial({ color: 0x8b9096, roughness: 0.45, metalness: 0.6 });
      for (const sx of [-1, 1]) {
        const skirt = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.9), matHem); skirt.rotation.y = Math.PI / 2; skirt.position.set(sx * 2.3, 2.25, 0); mem3.add(skirt);
        for (const sz of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 2.7, 10), matPole); p.position.set(sx * 2.24, 1.35, sz * 2.24); mem3.add(p); }
      }
      const tube = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.055, 0.055), new THREE.MeshBasicMaterial({ color: 0xeef3f6, fog: false })); tube.position.set(0, 2.6, 1.5); mem3.add(tube);
    }
    const matRed = new THREE.MeshStandardMaterial({ color: 0xb01a12, roughness: 0.5 });
    /* four chair anchors in one row; index 2 is the wrong-way one. The
       geometry faces -z at rotation 0, chapter 3's own convention. */
    const m3Chairs = [];
    for (let i = 0; i < 4; i++) {
      const g = new THREE.Group();
      g.position.set(-0.95 + i * 0.62, 0, 0);
      g.rotation.y = (i === 2) ? 0 : Math.PI;    // 2 faces the camera; the rest, the altar
      mem3.add(g);
      m3Chairs.push(g);
      const cSeat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.4), matRed);
      cSeat.position.y = 0.44;
      g.add(cSeat);
      const cBack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.44, 0.05), matRed);
      cBack.position.set(0, 0.68, 0.19);
      g.add(cBack);
      for (const [lx, lz] of [[-0.17, -0.15], [0.17, -0.15], [-0.17, 0.15], [0.17, 0.15]]) {
        const l = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.44, 0.04), matRed);
        l.position.set(lx, 0.22, lz);
        g.add(l);
      }
    }
    const m3Chair = m3Chairs[2];                 // the cast name the scene aims at
    assetBytes('seat').then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
      if (!alive) return;
      rescueTextures(gltf, BUF);
      let src = null;
      gltf.scene.updateMatrixWorld(true);
      gltf.scene.traverse(o => { if (o.isMesh && !src) src = o; });
      if (!src) return;
      const geo = src.geometry.clone();
      geo.applyMatrix4(src.matrixWorld);
      geo.computeBoundingBox();
      const bb = geo.boundingBox;
      const sc = 0.88 / (bb.max.y - bb.min.y);
      geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
      geo.scale(sc, sc, sc);
      geo.rotateY(Math.PI);                      // face -z, like chapter 3's
      for (const g of m3Chairs) {
        for (const c of [...g.children]) c.visible = false;
        g.add(new THREE.Mesh(geo, src.material));
      }
    }, () => {})).catch(() => {});
    const mem3Light = new THREE.SpotLight(0xffffff, 0, 8, 0.62, 0.5, 1.1);
    mem3Light.position.set(0, 4.4, -1.2);
    mem3Light.target.position.set(0, 0.4, 0);
    mem3.add(mem3Light); mem3.add(mem3Light.target);
    const mem3Wash = new THREE.PointLight(0xd23a28, 0, 6, 1.8);
    mem3Wash.position.set(0, 0.4, 1.6);
    mem3.add(mem3Wash);

