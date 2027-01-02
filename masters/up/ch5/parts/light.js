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

    /* THE FLAT, MODELLED WHOLE (2 Jan 2027, Chad's R391, R392, R344, R346): masters/up/ch4/flat/flat4.py. His walls, ceiling, floor, skirting, window, kitchen, passage and the corridor outside the door were flat boxes with one picture of concrete on all of them; the same flat stands in their place as such a flat is: terrazzo poured in one piece and polished, plaster, the plaster
       box round the ceiling with its strip of light, aluminium casements with their bars, the trunking painted over with the wall, a cream fridge in a tiled kitchen, cement and a plastered parapet outside. Every wall, opening and lamp where his stood; his doors, glass, furniture, altar, fan, television, telephone and the blocks across are his, and what stood for the rest is
       laid aside, never taken out. Its light was followed once for each of its five lamps apart; the chapter's own numbers turn them, every frame, right before the drawing (`U.follow`), so a dip, a switch, a burning altar is the same dip, switch and flame on the walls. The television's stays a lamp of the chapter's that falls on it (`fire`) */
    const FLAT9 = { ceil: 1, lamp: 0.42, alt: 3.3, sky: [1.2, 1.45, 1.5], out: [1.65, 1.68, 1.68], low: 0.42, corr: [5.6, 6.1, 7.2], paints: { wallw: [0.48, 0.66, 0.70], walll: [0.82, 0.84, 0.74], wallr: [0.32, 0.34, 0.31], walln: [0.20, 0.20, 0.17], wallp: [0.20, 0.20, 0.16], ceilm: [0.66, 0.60, 0.53], box: [0.92, 0.70, 0.62], terr: [2.3, 2.6, 2.9] }, was: { ceil: 3.2, lamp: 1.7, alt: 2.2, dusk: 0.15, out: 0.85 } };      // (lamp by lamp and paint by paint from his own pictures of 26 December: tools/place/flatfit.js, paintfit.py) (how strong each of them lies on the walls where the chapter has its lamp at `was`; `low`: what is left of the sky when his scenes take the evening's fill away)
    function flatReal() {
      const P = ctx.props, K = 'ph_flat4'; if (!P || !P.place || !(P.has && P.has(K))) return; const both = (c) => ['a', 'b'].map(q => K + q + c);
      const his = new Set([floor, ceil, hallFloor, hallCeil, lampPole, lampShade, ...walls, ...kit.children, ...outCorr.children, ...gate.children, ...winGroup.children.filter(o => o !== glass)]), v9 = new THREE.Vector3();
      P.place(world, K, { light: both(''), mix: both('m'), night: both('n'), nightTop: [1.2, 0.6], shade: K + 's', env: K + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.4, film: 1.25, who: 0.62, lamp: 1, paints: FLAT9.paints, fire: () => tvLight, boxes: [[[-R.x, -0.01, -R.z], [R.x, R.h, R.zNear], [0.3, 1.25, 0.1]], [[1.31, -0.01, R.zNear + R.wall], [2.79, 2.45, 5.86], [2.05, 1.3, 4.4]]],
        with: () => { const L = [...his]; scene.traverse(o => { if (!o.isMesh || his.has(o)) return; if (o.material === skirtMat || o.userData.frame9) { L.push(o); return; } if (!/^props:(lbox|dome|plate|trunk|sash)\b/.test(o.name)) return; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); v9.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld); if (Math.abs(v9.x) < R.x + 0.3 && v9.z > -R.z - 0.3 && v9.z < 6.1 && v9.y > -0.2 && v9.y < 2.8) L.push(o); }); return L; },
        then: (g, U) => { U.follow = () => { const F = FLAT9, W = F.was, c = ceilLight.intensity / W.ceil * F.ceil, l = lampLight.intensity / W.lamp * F.lamp, a = altLight.intensity / W.alt * F.alt * (1 + 0.6 * Math.max(0, Math.min(1, altLight.intensity / W.alt - 0.6)))      /* (when his altar flares, in the last ending, the whole room goes red: as his own) */, d = Math.min(1.6, F.low + (1 - F.low) * duskFill.intensity / W.dusk)      /* (when his evening is filled in for the altar's burning, the walls are not) */, o = F.low + (1 - F.low) * outLight.intensity / W.out, S = F.sky.map(v => v * d), O = F.out.map(v => v * o), k = F.corr.map(v => v * corrLight.intensity / 1.4), m = (S[0] + S[1] + S[2]) / 3;
            U.lamps({ pages: [[[c, c, c], [l, l, l], S], [k, [c, c, c], O]], back: [[c * 0.5 + l * 0.2 + S[0] * 0.35, c * 0.48 + l * 0.18 + S[1] * 0.35, c * 0.44 + l * 0.15 + S[2] * 0.35], [c * 0.4 + k[0] * 0.6 + m * 0.1, c * 0.38 + k[1] * 0.58 + m * 0.1, c * 0.35 + k[2] * 0.55 + m * 0.1]], lit: { ceil: [0.011, 0.024, 0.077].map(v => Math.min(1, c) + v * Math.max(0, 1 - c)), lamp: Math.max(0.03, Math.min(1.3, l)), corr: Math.max(0.03, Math.min(1, k[1])) } }); U.hour({ amb: [1, 1, 1], sun: 0, night: a }); }; U.follow(); } });
    }
    flatReal();

