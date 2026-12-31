  /* --------------- the offering: the object of the encounter --------------- */
  const offering = new THREE.Group();
  offering.position.copy(SHRINE);
  world.add(offering);

  // paving square the offering sits on
  const mat = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.04, 1.8),
    new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.9 }));
  mat.position.y = 0.02; mat.receiveShadow = true;
  offering.add(mat);

  // metal burner drum
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.9, 16, 1, true), matMetal);
  drum.position.set(-0.2, 0.45, 0.0);
  drum.castShadow = true; drum.receiveShadow = true;
  drum.material.side = THREE.DoubleSide;
  drum.material = matMetal.clone(); drum.material.userData.placeOff = true;      /* (its inside is lit by the fire that burns in it, as he had it: by the place's own light, which knows that fire in steps of half a metre, it was a dark hole over the flames. 31 Dec 2026, R386) */
  offering.add(drum);
  // glowing ash inside
  const ash = new THREE.Mesh(new THREE.CircleGeometry(0.36, 16),
    new THREE.MeshBasicMaterial({ color: 0xff5a12 }));
  ash.rotation.x = -Math.PI / 2; ash.position.set(-0.2, 0.72, 0);
  offering.add(ash);

  // offering sets: a lacquer plate of oranges with joss sticks planted beside it.
  // Three of them, spaced around the drum at different angles, so the shrine
  // reads as something several people have added to rather than one tidy display.
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xd06a12, roughness: 0.72 });
  const jossTips = [];

  function offeringSet(px, pz, spin, scale = 1) {
    const set = new THREE.Group();
    set.position.set(px, 0, pz);
    set.rotation.y = spin;
    set.scale.setScalar(scale);
    offering.add(set);

    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.05, 18), matLacquer);
    plate.position.y = 0.045;
    plate.castShadow = plate.receiveShadow = true;
    set.add(plate);

    for (const [ox, oz] of [[-0.07, -0.06], [0.07, 0.02], [0.0, 0.10]]) {
      const o = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), orangeMat);
      o.position.set(ox, 0.15, oz);
      o.castShadow = true;
      set.add(o);
    }

    for (let i = 0; i < 3; i++) {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.52, 5), matDarkWood);
      st.position.set(-0.17 + i * 0.09, 0.3, -0.30);
      st.rotation.z = (i - 1) * 0.06;
      set.add(st);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 5),
        new THREE.MeshBasicMaterial({ color: 0xff6a1f }));
      tip.position.set(st.position.x + (i - 1) * 0.015, 0.56, -0.30);
      set.add(tip);
      jossTips.push(tip);
    }
    return set;
  }

  offeringSet(0.58, 0.30, -0.22);
  offeringSet(-0.80, 0.34, 0.55, 0.94);
  offeringSet(0.04, -0.58, 2.7, 0.88);

  // hell notes: hundreds of them, so one InstancedMesh rather than hundreds of
  // objects — the whole drift is a single draw call either way.
  /* The real note is 1.667 wide to 1 tall — banknote proportions, not the
     2:1 the drawn placeholder happened to be. The plane follows the ART, or
     every one of the five hundred is squashed by a sixth.

     `color` above 1 and a little emissive is not a cheat: a saturated print
     under this much darkness collapses to a dark tile, and the note ends up
     LESS readable than the flat card it replaced. Paper this bright catches
     firelight, and these are meant to be seen. */
  const noteMat = new THREE.MeshStandardMaterial({
    map: noteTex, roughness: 0.88, side: THREE.DoubleSide });
  const noteGeo = new THREE.PlaneGeometry(0.30, 0.18);

  const OFFER_X = SHRINE.x, OFFER_Z = SHRINE.z;   // the burner everything blew away from
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion();
  const _v = new THREE.Vector3(), _one = new THREE.Vector3(1, 1, 1), _ax = new THREE.Vector3();

  // --- settled on the ground, thickest near the drum and thinning outward.
  // The pile around the burner stays as dense as it was; past NEAR_R the
  // scatter is thinned out, so the eye still reads a source rather than
  // wallpaper. Positions are built first so the mesh is sized to what survives.
  const NEAR_R = 3.2;                        // "at the burner" ends here
  const FAR_KEEP = 0.6;                      // keep 60% of everything past it
  const GROUND_TRIES = LOW ? 300 : 525;
  const groundXforms = [];
  for (let i = 0; i < GROUND_TRIES; i++) {
    const r = 0.7 + 19 * Math.pow(Math.random(), 1.7);   // clustered near the source
    if (r > NEAR_R && Math.random() > FAR_KEEP) continue;
    const a = Math.random() * Math.PI * 2;
    groundXforms.push(new THREE.Matrix4().compose(
      new THREE.Vector3(
        THREE.MathUtils.clamp(OFFER_X + Math.cos(a) * r, -20.5, 20.5),
        0.004 + Math.random() * 0.012,                   // stacked a hair off the floor
        THREE.MathUtils.clamp(OFFER_Z + Math.sin(a) * r * 0.9, -18.5, 18)),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(
        -Math.PI / 2 + (Math.random() - 0.5) * 0.16,     // not perfectly flat
        Math.random() * Math.PI * 2,
        (Math.random() - 0.5) * 0.2)),
      _one));
  }
  const grounded = new THREE.InstancedMesh(noteGeo, noteMat, groundXforms.length);
  grounded.receiveShadow = true;
  grounded.frustumCulled = false;
  groundXforms.forEach((m, i) => grounded.setMatrixAt(i, m));
  grounded.instanceMatrix.needsUpdate = true;
  world.add(grounded);

  // --- airborne, turning slowly on the updraft and drifting round the deck
  const FLY_N = LOW ? 54 : 115;
  const flying = new THREE.InstancedMesh(noteGeo, noteMat, FLY_N);
  flying.frustumCulled = false;
  world.add(flying);

  const airborne = [];
  const FAR_SHARE = 0.30;                              // how many drift out over the grass

  function seedNote(f, firstRun) {
    // Roughly a third of them ride out past the block, so the air is already
    // moving where you spawn instead of only around the burner.
    f.far = Math.random() < FAR_SHARE;
    do {                                               // distance from the burner,
      f.r = f.far ? 17 + Math.random() * 15            // thinned past NEAR_R to match
                  : 1.5 + Math.random() * 16;          // the ground scatter
    } while (!f.far && f.r > NEAR_R && Math.random() > FAR_KEEP);
    // the far ones keep to the open side — swung the other way they would just
    // orbit inside the block, where nothing can see them
    f.a = f.far ? Math.random() * Math.PI : Math.random() * Math.PI * 2;
    f.y = firstRun ? 0.2 + Math.random() * 7 : 0.15 + Math.random() * 0.5;
    f.top = 5.5 + Math.random() * 7;                     // height it fades out at
    f.rise = 0.16 + Math.random() * 0.62;              // updraft speed
    f.swirl = (0.05 + Math.random() * 0.22) * (Math.random() < 0.25 ? -1 : 1);
    f.wob = Math.random() * Math.PI * 2;               // per-note phase offset
    f.spin = 0.5 + Math.random() * 2.4;                // tumble rate
    f.axis = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
      .normalize();
    return f;
  }
  for (let i = 0; i < FLY_N; i++) airborne.push(seedNote({}, true));

  // 1 is the everyday drift; a cutscene can spin it up to a storm and back
  let noteStorm = 1;
  /* v6.4: and slow the WHOLE air down — the prologue's last beat is a note
     passing his face in slow motion, and a drift crawling while its tumble
     and wobble ran at full speed read as a glitch, not as time. `slowMo`
     scales the clock the notes, the smoke and the embers read; `noteT` is
     that clock. In play it is 1 and the chapter is exactly what it was. */
  let slowMo = 1, noteT = 0;
  let pocketTick = null;    // v6.6: the prologue set's own motion (the sea, a kite), only while it is shown

  function updateNotes(dt, t) {
    const sdt = dt * slowMo;
    noteT += sdt;
    if (pocketTick && memRoot.visible) pocketTick(sdt, t);
    for (let i = 0; i < FLY_N; i++) {
      const f = airborne[i];
      f.a += f.swirl * sdt * noteStorm * (3 / Math.max(f.r, 2));  // tighter orbits move faster
      f.y += f.rise * sdt * noteStorm;
      if (f.y > f.top) seedNote(f, false);             // recycle back to the ground
      const r = f.r + Math.sin(noteT * 0.45 + f.wob) * 0.9;
      _v.set(OFFER_X + Math.cos(f.a) * r,
             f.y + Math.sin(noteT * 1.1 + f.wob) * 0.18,
             OFFER_Z + Math.sin(f.a) * r);
      _q.setFromAxisAngle(_ax.copy(f.axis), noteT * f.spin + f.wob);
      flying.setMatrixAt(i, _m.compose(_v, _q, _one));
    }
    flying.instanceMatrix.needsUpdate = true;
  }

  // the note this chapter is actually about, lit and lying apart from the rest
  const heroNote = new THREE.Mesh(noteGeo, noteMat.clone());
  heroNote.rotation.x = -Math.PI / 2; heroNote.rotation.z = 0.4;
  heroNote.position.set(1.35, 0.05, 1.15);
  heroNote.receiveShadow = true;
  offering.add(heroNote);

