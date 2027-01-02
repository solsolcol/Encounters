    /* ------------------------------------------------------------ lighting */
    /* The room's own lights carry this chapter: a warm ceiling centre, the
       standing lamp by the sofa, the altar's red point. Evening comes in
       the window as a cool fill so the glass reads as outside.           */
    const ceilLight = new THREE.PointLight(0xffe2b8, LOW ? 2.4 : 3.2, 9.5, 1.35);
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

    /* v35.0 (Chad's R316, 29 Dec 2026: "The graphic improvements are still not significant enough") THE FLAT IS FURNISHED. Seen as he plays, it was eight simple things in an empty room: bare walls, a bare ceiling, a window with nothing at it. It is a family's flat now, with real, scanned things (Poly Haven, CC0; src/props `dress`) and what every such flat has made properly (src/props/home.mjs): curtains, plaster coving, switches and sockets and the
       trunking that feeds them, a rug, a scroll, the day's page on the calendar. NOTHING OF HIS IS MOVED OR GONE: every thing he walks to, sits on or sees move stands where it stood; what is new stands against the walls, on tables, on the floor's edges, off every way he walks and out of every lens. `DRESSED`: what of it is solid */
    const DRESSED = [], COVE = [];
    if (ctx.props) { const PR = ctx.props, H = Math.PI / 2, N = -R.z, P2 = PR.picture, wallAt = (x, z, w, d) => DRESSED.push(new THREE.Box3(new THREE.Vector3(x - w / 2, 0, z - d / 2), new THREE.Vector3(x + w / 2, 1.4, z + d / 2)));
      /* (the floor stays his own terrazzo, poured in one piece, as chapter 5 has it in this same flat: for two builds a scan of square tiles lay here) */
      /* (30 Dec 2026, Chad's R360, "Some chapters look completely off from what i intended": here his wall had been given a paint of mine, two to four times as light as his, and the room was another room. His wall is his again, its colour to the point; the scan gives it its grain and nothing else: skins.json) */
      const damask = P2('ph_damask', { repeat: [1.75, 3.1], both: true, rough: 0.95, wait: 0x7a5a2c, tint: 0xd9cdb8 }), rodM = { color: 0 };
      PR.put(world, [0.62, 2.28, 0.13], [[-2.36, 1.27, N + 0.15]], 'drape', { seed: 3, paint: { drape: damask, rod: 0x3a2417 }, rail: [-0.32, 4.22] });
      PR.put(world, [0.5, 2.28, 0.13], [[1.32, 1.27, N + 0.15]], 'drape', { seed: 8, folds: 5, paint: { drape: damask, rod: 0x3a2417 } });
      /* (Chad's R361, 30 Dec 2026: "The lights you add just appear out of nowhere like this. Might as well install it as cove lights in the ceiling?") A STEPPED CEILING RUNS ROUND THE ROOM AND DOWN THE PASSAGE, ITS LIGHT HIDDEN BEHIND ITS LIP: what light lies on the ceiling and at the head of the walls comes from it, and dips with the room's own lamp */
      const coveM = new THREE.MeshBasicMaterial({ color: 0xffd9a6 }); coveM.name = 'cove light strip'; const CV = { wall: matCeil, led: coveM }, cd = 0.40, ch = 0.135; COVE.push(coveM);
      PR.put(world, [R.x * 2, ch, cd], [[0, R.h - ch / 2, N + cd / 2, 0], [0, R.h - ch / 2, R.zNear - cd / 2, Math.PI]], 'lbox', { paint: CV });
      PR.put(world, [R.z + R.zNear - cd * 2, ch, cd], [[-R.x + cd / 2, R.h - ch / 2, 0.1, H], [R.x - cd / 2, R.h - ch / 2, 0.1, -H]], 'lbox', { paint: CV });
      { const hy = R.h - 0.15, w = 0.24, z0 = R.zNear + R.wall, xl = 1.6 - 0.35 + R.wall / 2, xr = 2.5 + 0.35 - R.wall / 2; PR.put(world, [3.0, 0.12, w], [[xl + w / 2, hy - 0.06, z0 + 1.5, H], [xr - w / 2, hy - 0.06, z0 + 1.5, -H]], 'lbox', { trough: 0.13, paint: CV }); }
      PR.put(world, [0.40, 0.10, 0.40], [[0.5, R.h - 0.052, 0.2]], 'dome', { with: [ceilFix, ceilTube], paint: { glow: ceilTube.material, rim: 0xb9b4a6 } });
      PR.dress(world, [
        ['ph_chinese_console_table', -0.42, 0, N + 0.21, 0], ['ph_boombox', -0.02, 0.63, N + 0.22, -0.12, { w: 0.46 }], ['ph_potted_plant_04', -1.12, 0.63, N + 0.2, 0.5, { h: 0.25 }], ['ph_standing_picture_frame_01', -0.78, 0.63, N + 0.2, -H + 0.25], ['ph_standing_picture_frame_02', -0.52, 0.63, N + 0.17, -H - 0.12], ['ph_alarm_clock_01', 0.34, 0.63, N + 0.2, 0.3],
        ['ph_vintage_cabinet_01', 2.42, 0, N + 0.265, 0, { w: 1.48 }], ['ph_cardboard_box_01', 2.12, 1.63, N + 0.27, 1.4, { h: 0.26 }], ['ph_cardboard_box_01', 2.74, 1.63, N + 0.26, 1.75, { h: 0.31 }],
        ['ph_potted_plant_02', 0.86, 0, N + 0.36, 0.7, { h: 0.86 }],
        ['ph_chinese_cabinet', -R.x + 0.2, 0, 1.78, H, { h: 1.92 }], ['ph_book_encyclopedia_set_01', -R.x + 0.19, 1.0, 1.70, H, { w: 0.5 }], ['ph_ceramic_vase_02', -R.x + 0.19, 1.0, 2.07, 0, { h: 0.24 }], ['ph_modified_thermos', -R.x + 0.19, 1.44, 1.56, 1.2, { h: 0.27 }], ['ph_brass_vase_01', -R.x + 0.19, 1.44, 1.95, 0, { h: 0.33 }], ['ph_cardboard_box_01', -R.x + 0.2, 1.92, 1.78, 0.1, { h: 0.24 }],
        ['ph_fancy_picture_frame_01', R.x - 0.012, 1.36, 1.15, -H, { w: 0.86 }], ['ph_hanging_picture_frame_03', R.x - 0.016, 1.42, 0.30, -H], ['ph_hanging_picture_frame_03', R.x - 0.016, 1.42, 2.02, -H],
        ['ph_plastic_thermos', 0.76, 0.77, -0.86, 0.9, { h: 0.29 }], ['ph_wooden_bowl_01', 1.70, 0.77, -0.62, 0.4], ['ph_food_pears_asian_01', 1.69, 0.795, -0.62, 0.2, { w: 0.2 }], ['ph_binder_notebook', 0.86, 0.77, -0.27, 1.9, { w: 0.4 }],
        ['ph_gaming_console', -2.42, 0, 0.66, H + 0.22], ['ph_gamepad', -2.12, 0, 0.34, 0.5], ['ph_dirty_football', 2.90, 0, -0.62, 0.8],
        ['ph_plastic_broom', -R.x + 0.30, 0, -0.66, -H, { h: 1.25 }],
        ['ph_electric_stove', -4.86, 0, -1.92, H], ['ph_pot_enamel_01', -4.93, 0.86, -2.05, 0.4, { w: 0.27 }], ['ph_vintage_electric_kettle', -4.86, 0.86, -1.78, 1.9, { h: 0.27 }], ['ph_painted_wooden_cabinet_02', -4.05, 0, -2.13, 0, { h: 1.9 }], ['ph_brass_pot_01', -4.05, 0.665, -2.0, 0, { h: 0.2 }], ['ph_plastic_crate_02', -3.52, 0, -2.16, 0.2]
      ]);
      PR.put(world, [1.22, 0.012, 1.86], [[1.52, 0.006, 1.2]], 'rug', { paint: { face: P2('ph_rug', { wait: 0x4a1f1c, rough: 0.96 }), edge: 0x3a1c18, cover: 0xb9a98a } });
      PR.put(world, [0.44, 0.62, 0.03], [[-R.x + 0.016, 1.62, -0.42, H]], 'sheet', { rod: 0.022, curl: 0.006, paint: { face: P2('ph_scroll', { wait: 0x9a8a62 }), rod: 0x2c1a10 } });
      PR.put(world, [0.30, 0.266, 0.02], [[-1.16, 1.56, R.zNear - 0.011, Math.PI]], 'sheet', { curl: 0.01, paint: { face: P2('ph_calendar', { wait: 0xb8b0a0 }) } });
      PR.put(world, [0.146, 0.086, 0.02], [[-1.58, 1.28, R.zNear - 0.011, Math.PI]], 'plate', { n: 3 }); PR.put(world, [0.086, 0.086, 0.02], [[-1.46, 1.28, R.zNear - 0.011, Math.PI], [1.52, 1.28, R.zNear - 0.011, Math.PI]], 'plate', { kind: 'fan' });
      PR.put(world, [0.086, 0.086, 0.03], [[-R.x + 0.016, 0.34, 1.10, H], [0.62, 0.34, N + 0.016, 0], [0.12, 0.34, R.zNear - 0.016, Math.PI], [R.x - 0.016, 0.34, -0.34, -H]], 'plate', { kind: 'socket' });
      PR.put(world, [0.024, 1.17, 0.014], [[-1.56, 1.91, R.zNear - 0.008, Math.PI]], 'trunk', {}); PR.put(world, [0.02, 2.1, 0.013], [[-R.x + 0.007, 1.43, 1.10, H]], 'trunk', {}); PR.put(world, [0.02, 0.21, 0.013], [[0.62, 0.195, N + 0.007, 0], [0.12, 0.195, R.zNear - 0.007, Math.PI], [R.x - 0.007, 0.195, -0.34, -H]], 'trunk', {}); PR.put(world, [2.02, 0.014, 0.024], [[-0.55, R.h - 0.007, 0.2, 0]], 'trunk', {}); PR.put(world, [2.6, 0.014, 0.024], [[-1.56, R.h - 0.007, 1.49, H]], 'trunk', {});
      wallAt(-0.42, N + 0.21, 1.76, 0.42); wallAt(2.42, N + 0.265, 1.56, 0.58); wallAt(0.86, N + 0.36, 0.5, 0.5); wallAt(-R.x + 0.2, 1.78, 0.42, 0.9); wallAt(-4.86, -1.92, 0.7, 0.6); wallAt(-4.05, -2.13, 0.8, 0.6); }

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
    const altLight = new THREE.PointLight(0xff5a30, 2.2, 3.4, 1.7);
    altLight.position.set(-2.85, 1.85, -2.15);
    scene.add(altLight); owned.push(altLight);

    // the evening through the window: a broad cool fill that owns the glass
    const duskFill = new THREE.DirectionalLight(0x7a6ba8, 0.5);
    duskFill.position.set(-2, 4, -10);
    scene.add(duskFill); owned.push(duskFill);

    // the corridor outside the front door, for the film: dusk on concrete
    const outLight = new THREE.PointLight(0xc9a8ff, 0.9, 6.5, 1.6);
    outLight.position.set(DOORM.x + 0.8, 2.1, R.zNear + 1.0);
    scene.add(outLight); owned.push(outLight);

    /* THE FLAT, MODELLED WHOLE (2 Jan 2027, Chad's R391, R392, R344, R346): masters/up/ch4/flat/flat4.py. His walls, ceiling, floor, skirting, window, kitchen, passage and the corridor outside the door were flat boxes with one picture of concrete on all of them; the same flat stands in their place as such a flat is: terrazzo poured in one piece and polished, plaster, the plaster
       box round the ceiling with its strip of light, aluminium casements with their bars, the trunking painted over with the wall, a cream fridge in a tiled kitchen, cement and a plastered parapet outside. Every wall, opening and lamp where his stood; his doors, glass, furniture, altar, fan, television, telephone and the blocks across are his, and what stood for the rest is
       laid aside, never taken out. Its light was followed once for each of its five lamps apart; the chapter's own numbers turn them, every frame, right before the drawing (`U.follow`), so a dip, a switch, a burning altar is the same dip, switch and flame on the walls. The television's stays a lamp of the chapter's that falls on it (`fire`) */
    const FLAT9 = { ceil: 0.6, lamp: 1, alt: 1.9, sky: [0.62, 0.58, 0.72], out: [0.62, 0.58, 0.72], low: 0.5, corr: 0, paints: { walln: 0.24, walll: [0.26, 0.28, 0.26], wallw: [0.82, 1.1, 1.05], box: 0.6, wallr: 0.6, ceilm: [0.92, 0.88, 0.70], terr: [3.6, 3.6, 3.9], skirt: 0.5 }, was: { ceil: 3.2, lamp: 1.7, alt: 2.2, dusk: 0.5, out: 0.9 } };      // (lamp by lamp from his own pictures of 26 December, eighteen moments, tools/place/flatfit.js: the ceiling's lamp half of what it was, the altar's red six tenths) (how strong each of them lies on the walls where the chapter has its lamp at `was`; `low`: what is left of the sky when his scenes take the evening's fill away)
    function flatReal() {
      const P = ctx.props, K = 'ph_flat4'; if (!P || !P.place || !(P.has && P.has(K))) return; const both = (c) => ['a', 'b'].map(q => K + q + c);
      const his = new Set([floor, ceil, hallFloor, hallCeil, lampPole, lampShade, ...walls, ...kit.children, ...outCorr.children, ...gate.children, ...winGroup.children.filter(o => o !== glass)]), v9 = new THREE.Vector3();
      P.place(world, K, { light: both(''), mix: both('m'), night: both('n'), nightTop: [1.2, 0.6], shade: K + 's', env: K + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.4, film: 1.25, who: 0.62, lamp: 1, paints: FLAT9.paints, fire: () => tvLight, boxes: [[[-R.x, -0.01, -R.z], [R.x, R.h, R.zNear], [0.3, 1.25, 0.1]], [[1.31, -0.01, R.zNear + R.wall], [2.79, 2.45, 5.86], [2.05, 1.3, 4.4]]],
        with: () => { const L = [...his]; scene.traverse(o => { if (!o.isMesh || his.has(o)) return; if (o.material === skirtMat || o.userData.frame9) { L.push(o); return; } if (!/^props:(lbox|dome|plate|trunk|sash)\b/.test(o.name)) return; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); v9.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld); if (Math.abs(v9.x) < R.x + 0.3 && v9.z > -R.z - 0.3 && v9.z < 6.1 && v9.y > -0.2 && v9.y < 2.8) L.push(o); }); return L; },
        then: (g, U) => { U.follow = () => { const F = FLAT9, W = F.was, c = ceilLight.intensity / W.ceil * F.ceil, l = lampLight.intensity / W.lamp * F.lamp, a = altLight.intensity / W.alt * F.alt, d = F.low + (1 - F.low) * duskFill.intensity / W.dusk, o = F.low + (1 - F.low) * outLight.intensity / W.out, S = F.sky.map(v => v * d), O = F.out.map(v => v * o), k = F.corr, m = (S[0] + S[1] + S[2]) / 3;
            U.lamps({ pages: [[[c, c, c], [l, l, l], S], [[k, k, k], [c, c, c], O]], back: [[c * 0.5 + l * 0.2 + S[0] * 0.35, c * 0.48 + l * 0.18 + S[1] * 0.35, c * 0.44 + l * 0.15 + S[2] * 0.35], [c * 0.4 + k * 0.6 + m * 0.1, c * 0.38 + k * 0.58 + m * 0.1, c * 0.35 + k * 0.55 + m * 0.1]], lit: { ceil: [0.011, 0.024, 0.077].map(v => Math.min(1, c) + v * Math.max(0, 1 - c)), lamp: Math.max(0.03, Math.min(1.3, l)), corr: Math.max(0.03, Math.min(1, k)) } }); U.hour({ amb: [1, 1, 1], sun: 0, night: a }); }; U.follow(); } });
    }
    flatReal();

