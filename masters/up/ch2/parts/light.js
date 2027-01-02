    /* (how strong each of his four lamps lies on the modelled room, held against his own pictures of 26 December: masters/up/ch2/room/room2.py) */
    const ROOM9 = { street: 1.1, streetOut: 1.6, altar: 0.72, hallIn: 2.8, hall: 0.85, living: 1.5, tube: [1.05, 0.73, 0.54] };
    /* ------------------------------------------------------------ lighting */
    /* The sodium streetlight, well outside and low, so it comes through the
       louvres almost flat and lays the room out in bars. It is the only
       reason you can see anything, and it is the wrong colour for comfort. */
    const street = new THREE.SpotLight(0xffb267, LOW ? 26 : 44, 18, 0.68, 0.5, 1.1);
    street.position.set(WIN.x - 0.5, 3.0, -6.2);
    street.target.position.set(WIN.x + 0.6, 0.3, 1.2);
    street.castShadow = !LOW;
    if (street.shadow) {
      street.shadow.mapSize.set(LOW ? 512 : 1024, LOW ? 512 : 1024);
      street.shadow.camera.near = 1; street.shadow.camera.far = 22;
      street.shadow.bias = -0.0016;
    }
    scene.add(street); scene.add(street.target);
    owned.push(street, street.target);

    // the altar's red electric candle: small, warm, and the only kind light
    const fireLight = new THREE.PointLight(0xff5a30, 3.4, 4.0, 1.7);
    fireLight.position.set(ALTAR.x - 0.06, 1.80, ALTAR.z);
    scene.add(fireLight); owned.push(fireLight);

    // a floor bounce so the shadows are not pure black
    /* A room lit by one streetlight through louvres is nearly black in the
       corners, and nearly black is not the same as atmospheric: you have to
       be able to read the room you are trapped in. This lifts the shadows
       just enough to see furniture in, and stays cold so the altar's candle
       is still the only warm thing in here. */
    const bounce = new THREE.HemisphereLight(0x36435c, 0x121722, 0.62);
    scene.add(bounce); owned.push(bounce);

    // the strip of hallway past the door, which scene B floods and scene C
    // walks into. Off until a scene wants it.
    const hallLight = new THREE.PointLight(0xffd9a2, 0, 4.2, 1.6);
    hallLight.position.set(DOOR.x, 1.9, R.z + 0.75);
    scene.add(hallLight); owned.push(hallLight);

