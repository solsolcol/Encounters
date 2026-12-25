    /* ------------------------------------------------------------ lighting */
    /* Morning: the interior lights are OFF — the declared daylight does the
       work. The fixtures stay (the same flat), the altar's oil lamp still
       burns low, and scene D is the one that raises a light: the burn.  */
    const ceilLight = new THREE.PointLight(0xffe2b8, 0, 9.5, 1.35);
    ceilLight.position.set(0.5, R.h - 0.28, 0.2);
    ceilLight.castShadow = !LOW;
    if (ceilLight.shadow) {
      ceilLight.shadow.mapSize.set(LOW ? 256 : 512, LOW ? 256 : 512);
      ceilLight.shadow.bias = -0.0022;
    }
    scene.add(ceilLight); owned.push(ceilLight);
    // its fixture: a shallow dome and a tube that reads as the source
    const ceilFix = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.20, 0.09, 16),
      new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.6 }));
    ceilFix.position.set(0.5, R.h - 0.06, 0.2);
    world.add(ceilFix);
    const ceilTube = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.185, 0.03, 16),
      new THREE.MeshBasicMaterial({ color: 0xfff2d8, fog: false }));
    ceilTube.position.set(0.5, R.h - 0.105, 0.2);
    world.add(ceilTube);

    const lampLight = new THREE.PointLight(0xffc98a, 1.7, 5.0, 1.6);
    lampLight.position.set(2.55, 1.42, 2.15);
    scene.add(lampLight); owned.push(lampLight);
    const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 1.34, 8), matMetal);
    lampPole.position.set(2.55, 0.67, 2.15);
    world.add(lampPole);
    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.2, 14, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xd9b98a, roughness: 0.8, side: THREE.DoubleSide }));
    lampShade.position.set(2.55, 1.44, 2.15);
    world.add(lampShade);

    // the home altar's red bulb, high in the kitchen corner
    /* 0.9, not ch4's 2.2: at ten in the morning the altar lamp is an ember
       in a bright room, not the room's light source — 2.2 washed the whole
       ceiling corner sunset-orange. Scene D still takes it to 4.5.       */
    const altLight = new THREE.PointLight(0xff5a30, 0.9, 3.4, 1.7);
    altLight.position.set(-2.85, 1.85, -2.15);
    scene.add(altLight); owned.push(altLight);

    // the evening through the window: a broad cool fill that owns the glass
    const duskFill = new THREE.DirectionalLight(0xcfe0ee, 0.15);
    duskFill.position.set(-2, 4, -10);
    scene.add(duskFill); owned.push(duskFill);

    // the corridor outside the front door, for the film: dusk on concrete
    /* lit from build: the film opens this door on a MORNING corridor, and in
       play the door is shut, so a lit corridor costs nothing              */
    const outLight = new THREE.PointLight(0xdfe9f2, 0.85, 6.5, 1.6);
    outLight.position.set(DOORM.x + 0.8, 2.1, R.zNear + 1.0);
    scene.add(outLight); owned.push(outLight);

    /* the internal corridor gets its share of the morning: without this it
       reads as a black mouth in a bright flat, and scene A's line about
       "the sun in it" plays over darkness */
    const corrLight = new THREE.PointLight(0xfff1dc, 1.4, 5.0, 1.5);
    corrLight.position.set(2.05, 1.9, R.zNear + 1.1);
    scene.add(corrLight); owned.push(corrLight);

