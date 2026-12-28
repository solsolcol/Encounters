    /* ================================================================== */
    /* v5.17 · THE BEDROOM MODELS                                          */
    /* ================================================================== */
    /* Chad's five Sketchfab pieces — the bed, the wardrobe, the study
       table, the chair and the curtain — on the same contract every bought
       model in this game loads under: async, over a primitive that stays
       visible until the real bytes land, and sized from the model's OWN
       measured geometry to the box the primitive already occupies. That
       last part is what keeps this a dressing change and not a re-staging:
       blockers() was computed from the primitives at build time, the gap
       is measured off BED, and five scenes drive cameras to fixed points
       in this room. Nothing here moves any of them.                     */
    const loadGLB = (key, fn) => {
      assetBytes(key).then(BUF => new GLTFLoader().parse(BUF, '', (gltf) => {
        if (!alive) return;                    // disposed while the bytes flew
        rescueTextures(gltf, BUF);
        fn(gltf);
        redoShadows();
      }, (err) => console.warn(key + ' failed to load', err)))
        .catch(err => console.warn(key + ' failed to load', err));
    };
    // the box of one object, in the frame of whatever it is about to hang in
    const boxOf = (o) => { o.updateMatrixWorld(true); return new THREE.Box3().setFromObject(o); };
    const shade = (g) => g.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = !LOW; o.receiveShadow = true;
    });

    /* THE BED. Scaled by WIDTH, never by length: the gap beside it is the
       chapter, and the bed's left edge is one wall of that gap. Its
       headboard is at its own low z — measured, not assumed — which is the
       end this room's pillow is at, so it needs no turning.             */
    let bedModel = null, bedRestY = 0;
    loadGLB('bed', (gltf) => {
      const g = gltf.scene;
      const b = boxOf(g);
      const w = b.max.x - b.min.x;
      if (!(w > 0)) return;
      const sc = BED.w / w;
      g.scale.setScalar(sc);
      const b2 = boxOf(g);
      bedRestY = -b2.min.y;
      g.position.set(-(b2.min.x + b2.max.x) / 2, bedRestY, -(b2.min.z + b2.max.z) / 2);
      shade(g);
      bed.add(g);
      bedModel = g;
      /* the primitives go only now, and the mattress and blanket stay in
         the group as INVISIBLE PROXIES: scene D drives their y to make the
         bed take someone's weight beside your head, and updateNotes lays
         that movement onto the model, which is one mesh and cannot dip a
         corner of itself. */
      for (const o of [frame, mattress, blanket, pillow, headboard]) o.visible = false;
    });

    /* THE WARDROBE. Its doors are at its own +z (measured off the knob
       mesh), and in this room the wardrobe stands against the right wall
       with its doors facing the room, which is -x: a quarter turn.      */
    loadGLB('wardrobe', (gltf) => {
      const g = gltf.scene;
      g.rotation.y = -Math.PI / 2;
      const b = boxOf(g);
      const h = b.max.y - b.min.y;
      if (!(h > 0)) return;
      const sc = WARD.h / h;
      g.scale.setScalar(sc);
      const b2 = boxOf(g);
      g.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      shade(g);
      wardrobe.add(g);
      for (const o of [wardBody, wardDoorL, wardDoorR, wardGapMesh]) o.visible = false;
    });

    /* THE STUDY TABLE. Scaled by the DESK BODY's own height, not by the
       model's box — the box includes a lamp and a water bottle, and a desk
       scaled by those would stand at a child's knee. The body is found as
       the mesh with the largest footprint, and its top surface becomes
       DESK.top, which is the height the hell note has always been laid at.
       The model brings its own lamp, so ours goes with the primitives. */
    loadGLB('table', (gltf) => {
      const g = gltf.scene;
      let body = null, bodyBox = null, bestArea = 0;
      g.updateMatrixWorld(true);
      g.traverse(o => {
        if (!o.isMesh) return;
        const bb = new THREE.Box3().setFromObject(o);
        const area = (bb.max.x - bb.min.x) * (bb.max.z - bb.min.z);
        if (area > bestArea) { bestArea = area; body = o; bodyBox = bb; }
      });
      if (!body) return;
      const h = bodyBox.max.y - bodyBox.min.y;
      if (!(h > 0)) return;
      const sc = DESK.top / h;
      g.scale.setScalar(sc);
      g.updateMatrixWorld(true);
      const bb2 = new THREE.Box3().setFromObject(body);
      g.position.set(-(bb2.min.x + bb2.max.x) / 2, -bb2.min.y, -(bb2.min.z + bb2.max.z) / 2);
      shade(g);
      desk.add(g);
      for (const o of [deskTop, ...deskLegs, ...books, lampBase, lampArm, lampHead]) o.visible = false;
    });

    /* THE CHAIR. Its backrest is at its own -z (measured: everything above
       the seat has a mean z of -128 in its own millimetres), and a chair at
       a desk faces the desk — which from where it stands is -z. So it is
       turned half round, inside a group that already carries the small
       angle it was never quite square at.                               */
    loadGLB('chair', (gltf) => {
      const g = gltf.scene;
      g.rotation.y = Math.PI;
      const b = boxOf(g);
      const h = b.max.y - b.min.y;
      if (!(h > 0)) return;
      const sc = 0.885 / h;                    // a folding chair, floor to back
      g.scale.setScalar(sc);
      const b2 = boxOf(g);
      g.position.set(-(b2.min.x + b2.max.x) / 2, -b2.min.y, -(b2.min.z + b2.max.z) / 2);
      shade(g);
      chair.add(g);
      for (const o of chair.children) if (o !== g) o.visible = false;
    });

    /* THE CURTAIN. Its folds run along its own z and its drop along its own
       x, so it hangs by a quarter turn about Z inside a group turned a
       quarter about Y. Scaled per axis, which for cloth is not a distortion
       but a width: 0.60 across, 1.55 down, and the folds kept deep enough
       to read from the bed. It arrived with the cloth baked as TWO HUNDRED
       morph targets and a 200x200 weight matrix — five megabytes for a
       curtain, and a morph texture in every frame — so the targets are
       gone and it moves the way the primitive did, from this chapter's own
       clock. */
    let curtainSwing = null;
    loadGLB('curtain', (gltf) => {
      const g = gltf.scene;
      const b = boxOf(g);
      const drop = b.max.x - b.min.x, wide = b.max.z - b.min.z;
      if (!(drop > 0 && wide > 0)) return;
      g.rotation.z = Math.PI / 2;               // its x is the drop: stand it up
      g.scale.set(1.42 / drop, 0.42, 0.72 / wide);   // hem clear of the desk below
      /* it ships with no texture at all — one untextured material — so the
         cloth is coloured here, to the same washed cotton the primitive
         sheet used rather than the flat white it arrives as */
      g.traverse(o => {
        if (!o.isMesh || !o.material) return;
        for (const m of (Array.isArray(o.material) ? o.material : [o.material])) {
          m.color.setHex(0xcfc7bb); m.roughness = 0.94; m.metalness = 0;
          m.side = THREE.DoubleSide;
        }
      });
      const inner = new THREE.Group();
      inner.rotation.y = Math.PI / 2;           // and its z is the width: face the room
      inner.add(g);
      inner.updateMatrixWorld(true);
      /* hang it from a RAIL POINT: the cloth's top edge at the group's own
         origin, centred across it, so swinging the group swings the curtain
         from the rod the way cloth actually moves */
      const bi = new THREE.Box3().setFromObject(inner);
      inner.position.set(-(bi.min.x + bi.max.x) / 2, -bi.max.y, -(bi.min.z + bi.max.z) / 2);
      curtainSwing = new THREE.Group();
      /* v5.24 — HUNG CLEAR OF THE WINDOW. Chad: "the curtain is colliding
         with the window." It was, and by a measured amount: the cloth's
         folds reach 4.9 cm BEHIND its rail point, so at the primitive's
         z of 0.10 its back face sat at 0.051 — inside the grille bars,
         which occupy 0.039 to 0.061, and inside the louvres behind them.
         Its own swing then drove the hem another 3 cm each way, so it
         sliced through the bars every few seconds.

         0.21 puts the back face at 0.16, and MEASURED over a whole swing
         cycle the cloth's nearest point to the bars is 4.9 cm in play and
         2.9 cm at the height of scene A's storm. (0.175 was tried first
         and measured at 2 mm in the storm — right, but not a gap you can
         trust on a phone.) It hangs over the back edge of the desk now
         rather than tucking behind it, which is what a curtain over a desk
         under a window actually does, and the hem (0.82) stays clear above
         the desktop (0.76) — a swing about the rail only ever lifts it. */
      curtainSwing.position.set(curtain.position.x, WIN.top + 0.14, 0.21);
      curtainSwing.add(inner);
      shade(g);
      winGroup.add(curtainSwing);
      curtain.visible = false;
    });

    return (S = {
      world, noteTex, blockers: blockers(),
      ready: () => hdbReady,
      pile: {
        pos: PILE_POS, radius: INTERACT_R, group: gap,
        dist: pileDist, screen: pileScreen, inView: pileInView,
        hits: pointerHitsPile, interact: interactPile,
        glow: () => gapRing.material.opacity
      },

      /* The props the scenes borrow. The first row is the contract's own
         names — chapter 1 called them drum, ash, smoke and embers; here
         they are the door, the candle tip and the dust — and the second is
         this chapter's own cast.                                          */
      drum: door, ash: candleTip, embers, heroNote, smoke, flying,
      jossTips, fireLight,
      bed, mattress, blanket, pillow, gap, gapDark, wardrobe, wardDoorL,
      desk, chair, door, doorLeaf, curtain, fan, altar, candleTip,
      street, hallLight, hallTube, dust, mother,
      DOOR, BED, GAP, R, WIN, DOOR_AJAR, DOOR_OPEN, HALL, MUM,
      get fanSpeed() { return fanSpeed; },
      set fanSpeed(v) { fanSpeed = v; },
      get noteStorm() { return noteStorm; },
      set noteStorm(v) { noteStorm = v; },

      get mumTalk() { return mumTalk; },
      set mumTalk(v) { mumTalk = v; },
      mumPlay,
      get mumClip() { return mumCur ? mumCur.getClip().name : null; },
      updateNotes, updatePile, updateFire, updateSlow,
      setNoteTexture(tex) {
        if (!tex) return;
        noteMat.map = tex;
        noteMat.color.setScalar(1.75);
        noteMat.emissive.setScalar(0.20);
        noteMat.emissiveMap = tex;
        noteMat.needsUpdate = true;
      },
      snap, restore, reset, dispose
    });
  }

