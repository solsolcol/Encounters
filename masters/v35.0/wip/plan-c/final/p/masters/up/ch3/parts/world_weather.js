    /* ================================================================== */
    /* WEATHER — smoke, embers, and the haze this tent is full of          */
    /* ================================================================== */
    /* `flying` is the contract's name for a chapter's InstancedMesh of
       small drifting things. Chapter 1's is a hundred hell notes; this one's
       is embers off the brazier and ash out of the joss. */
    const emberMat = new THREE.MeshBasicMaterial({
      color: 0xff9a3c, transparent: true, opacity: 0.85, fog: false,
      blending: THREE.AdditiveBlending, depthWrite: false });
    const FLY_N = LOW ? 26 : 58;
    const flying = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.022, 0.022), emberMat, FLY_N);
    flying.frustumCulled = false;
    world.add(flying);
    const sparks = [];
    for (let i = 0; i < FLY_N; i++) {
      const fromBraz = i % 3 !== 0;
      sparks.push({
        ox: fromBraz ? BRAZ.x : ALTAR.x + (Math.random() - 0.5) * 3.4,
        oz: fromBraz ? BRAZ.z : ALTAR.z + 0.1,
        x: 0, y: Math.random() * 2.2, z: 0,
        rise: 0.5 + Math.random() * 1.1,
        ph: Math.random() * 10, spread: fromBraz ? 0.30 : 0.10
      });
    }

    /* The haze. A tent with three urns and two giant joss sticks burning in
       it is not clear air, and the shafts under the tubes are most of why
       this place looks like anywhere. */
    const HAZE_N = LOW ? 90 : 220;
    const hazeGeo = new THREE.BufferGeometry();
    const hazePos = new Float32Array(HAZE_N * 3);
    const hazeSeed = new Float32Array(HAZE_N);
    for (let i = 0; i < HAZE_N; i++) {
      hazePos[i * 3] = (Math.random() - 0.5) * T.x * 1.95;
      hazePos[i * 3 + 1] = 0.3 + Math.random() * 3.4;
      hazePos[i * 3 + 2] = (Math.random() - 0.5) * T.z * 1.95;
      hazeSeed[i] = Math.random() * 100;
    }
    hazeGeo.setAttribute('position', new THREE.BufferAttribute(hazePos, 3));
    const haze = new THREE.Points(hazeGeo, new THREE.PointsMaterial({
      map: dotTex, size: 0.030, transparent: true, opacity: 0.34,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    world.add(haze);

    /* A column of smoke standing over the brazier, and one over the altar.
       Chapter 1's trick and it is still the cheapest good smoke there is:
       a stack of soft sprites that turn and never quite line up. */
    const smokeMat = new THREE.SpriteMaterial({
      map: dotTex, color: 0x9aa4b2, transparent: true, opacity: 0.10,
      depthWrite: false, fog: false });
    const smoke = new THREE.Group();
    world.add(smoke);
    const puffs = [];
    for (let i = 0; i < (LOW ? 8 : 16); i++) {
      const sp = new THREE.Sprite(smokeMat);
      const atBraz = i % 2 === 0;
      sp.position.set(atBraz ? BRAZ.x : ALTAR.x, 0.9 + i * 0.17,
                      atBraz ? BRAZ.z : ALTAR.z);
      const size = 0.6 + i * 0.13;
      sp.scale.setScalar(size);
      smoke.add(sp);
      puffs.push({ sp, ph: Math.random() * 10, atBraz, size,
                   base: 0.9 + i * 0.17 });
    }
    const embers = flying;      // the contract's other name for the same cloud

