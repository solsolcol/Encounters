    /* ---------------------------------------------------- fans and tubes */
    const fans = [];
    let fanSpeed = 1;
    for (const fz of [-2.4, 0, 2.4]) {
      const f = new THREE.Group(); f.position.set(0, R.h - 0.16, fz);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 12), matMetal);
      f.add(hub);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.16, 8), matMetal);
      rod.position.y = 0.12; f.add(rod);
      for (let i = 0; i < 3; i++) {
        const bl = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.012, 0.11), matBlade);
        bl.position.set(Math.cos(i * 2.094) * 0.36, -0.02, Math.sin(i * 2.094) * 0.36);
        bl.rotation.y = -i * 2.094; bl.rotation.z = 0.12;
        f.add(bl);
      }
      world.add(f); fans.push(f); if (ctx.props) ctx.props.put(f, [1.36, 0.23, 1.36], [[0, 0.045, 0]], 'fan', { with: f.children.slice(), paint: { hub: matMetal, blade3: 0x8d908b } });      // (v35.0, seam 128: pressed blades on a motor)
    }
    /* v7.9: PAIRED tubes, as in Chad's photograph — two lamps in one fitting
       under a backing plate, not four lonely singles. The `tubes` array is
       still every glowing lamp, so setLights and the flicker are untouched. */
    const tubes = [];
    const tubeGeo = new THREE.BoxGeometry(1.2, 0.05, 0.09);
    const trayGeo = new THREE.BoxGeometry(1.3, 0.035, 0.30);
    const matTray = new THREE.MeshStandardMaterial({ color: 0xdedad0, roughness: 0.8 });
    for (const [tx, tz] of [[-2.6, -2.4], [2.6, -2.4], [-2.6, 2.0], [2.6, 2.0]]) {
      const tray = new THREE.Mesh(trayGeo, matTray);
      tray.position.set(tx, R.h - 0.012, tz); world.add(tray); const T9 = [tray];
      for (const dz of [-0.075, 0.075]) {
        const t = new THREE.Mesh(tubeGeo, matTube);
        t.position.set(tx, R.h - 0.055, tz + dz); world.add(t); tubes.push(t); T9.push(t);
      }
      if (ctx.props) ctx.props.put(world, [1.3, 0.085, 0.3], [[tx, R.h - 0.0425, tz]], 'batten', { tubes: 2, with: T9, paint: { glow: matTube, trough: matTray } });
    }
    /* the room's light: two points along the aisle (the phone gets one), a
       warm-white the tubes give; `setLights(k)` is the switch */
    const tubeLights = [];
    for (const lz of (LOW ? [0] : [-2.2, 2.0])) {
      const L = new THREE.PointLight(0xfff3df, 0, 15, 1.6);
      L.position.set(0, R.h - 0.35, lz);
      scene.add(L); owned.push(L); tubeLights.push(L);
    }
    const TUBE_I = LOW ? 22 : 13;
    let lightK = 1;
    function setLights(k) {
      lightK = k;
      for (const L of tubeLights) L.intensity = TUBE_I * k;
      matTube.emissiveIntensity = 1.6 * k;
      matTube.color.setScalar(0.55 + 0.45 * k);
    }
    setLights(1);
    // the block's own tube, always on (the tiles read under it in scene A)
    let blockBase = LOW ? 12 : 8, blockFlicker = false, flickT = 0;
    const blockLight = new THREE.PointLight(0xe9f0ff, blockBase, 9, 1.7);
    blockLight.position.set(-3.2, R.h - 0.3, 5.6);
    scene.add(blockLight); owned.push(blockLight);
    const blockTube = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.05, 0.10), matTube.clone());
    blockTube.position.set(-3.2, R.h - 0.05, 5.6); world.add(blockTube);
    // the clock's red on the wall at night, and the balcony's sodium spill
    /* v7.2: 0.55 at 2.2 m — at 1.3 over 3.2 m it painted the whole door
       wall and the block's doorway red in every night frame; the digits
       are unlit and stay bright on their own */
    /* v8.6: 0, and the light with it. Chad: "why is there a light shining at
       the analog clock? I dont think that one is needed." He is right, and it
       is a leftover: it was the RED of a digital display, and when v7.9 made
       the clock analog the light was kept on as "the small warm practical
       over the toilet door" — but there is no lamp fitting there, and a wall
       clock is not one. Held at zero rather than deleted, because ten call
       sites save, restore and cue it; `darkLights()` then drops it from the
       shader entirely, so it costs nothing at all. */
    const CLOCK_GLOW = 0;
    /* v7.9: was the red of a digital display; the clock is analog now, so
       this is the small warm practical over the toilet door instead */
    const clockGlow = new THREE.PointLight(0xffd9a8, 0, 2.2, 2.4);
    clockGlow.position.set(DOOR_WC.x, 2.35, R.z - 0.3);
    scene.add(clockGlow); owned.push(clockGlow);
    const balcLight = new THREE.PointLight(0xffb060, 5, 14, 1.5);      // (25 Dec 2026, waystest: built dark, it was dark again after the opening for whoever came by Continue, for the film gives back what stood as it began; reset() and the film's own last step both say 5, and whoever came by the list or from chapter 5 had it so)
    balcLight.position.set(BALC.x1 - 0.4, 2.6, 0);
    scene.add(balcLight); owned.push(balcLight);
    // and what the night leaves in the room: a cold spill over his end of it
    const nightLight = new THREE.PointLight(0x7f94c4, 0, 11, 1.6);
    nightLight.position.set(-2.4, 2.6, 1.6);
    scene.add(nightLight); owned.push(nightLight);
    // v7.2: a light over the NEXT bed for scene C — he was a dark shape beside a white pillow
    const nbLight = new THREE.PointLight(0x9fb2d8, 0, 4.2, 1.8);
    nbLight.position.set(HIS.x + 0.55, 2.3, 1.5);
    scene.add(nbLight); owned.push(nbLight);
    /* THE BUNK AND ITS WASHROOM, AS SUCH A BUNK REALLY IS (2 Jan 2027, Chad's R319, R344, R346, R391, R392, R454): masters/up/e2c1/bunk/bunk.py, on these very numbers and in these paints: ground stone poured in bays, gloss paint to the shoulder with its line, deep painted beams, conduit with its boxes, black window frames set into the wall's thickness, a
       pressed steel door frame; the washroom tiled to the slab, louvres under it, screens with their edges in metal, a steel trough and its mirror. What his were is laid aside, never taken out; the beds, lockers, tables, lamps' fittings, fans, boards, doors and taps stay his. Its light was followed once for each lamp apart (the battens', the washroom's tube, what comes from
       outside, the balcony's lamp), and the chapter's own numbers turn them on every frame */
    const BUNK9 = { tubes: 1.7, day: [1, 0.95, 0.86], night: [0.090, 0.129, 0.248], cold: 0.075, balc: 1.4, block: 1.2 };
    const nb9 = nbLight.clone();
    function bunkReal() {
      const P9 = ctx.props, K9 = 'ph_bunk'; if (!(P9 && P9.place && P9.has && P9.has(K9))) return; const both = (c) => ['a', 'b'].map(q => K9 + q + c), v9 = new THREE.Vector3(), his = new Set([matWall, matCeil, matFloor, matTile, matTileFloor, matFrame]), c = (k) => [k, k, k];
      const inside = (o) => { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); v9.copy(o.geometry.boundingSphere.center).applyMatrix4(o.matrixWorld); return v9.x > -R.x - 0.3 && v9.x < R.x + 0.3 && v9.z > -R.z - 0.3 && v9.z < BLOCK.z1 + 0.3 && v9.y > -0.1 && v9.y < R.h + 0.2; };
      P9.place(world, K9, { paints: { wall: [0.23, 0.205, 0.157], dado: [0.77, 0.70, 0.65], ceil: [0.72, 0.69, 0.68], beam: [0.78, 0.78, 0.75], terr: [1.60, 1.58, 1.60], blade: 0.55 }      /* (his walls are a darker, browner paint than such a block's today: held against his own pictures, four ways round) */, light: both(''), mix: both('m'), shade: K9 + 's', env: K9 + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.6, film: 1.25, who: 0.62, lamp: 1, fog: false, fire: () => { if (!(nbLight.intensity > 0.01)) return showerLight; nb9.position.copy(nbLight.position); nb9.intensity = nbLight.intensity * 3.4; return nb9; }      /* (his little lamp by the beds of ending C, or the shower's. As strong as his own floor shows it: his polished stone gives a lamp back as a shine beside its light, which a worked-out floor has from its own lamps alone) */, boxes: [[[-R.x, -0.01, -R.z], [R.x, R.h, R.z], [0, 1.5, 0]], [[BLOCK.x0, -0.01, BLOCK.z0 + R.wall], [BLOCK.x1, R.h, BLOCK.z1], [-3.2, 1.5, 5.6]]],
        with: () => { const L = []; world.updateMatrixWorld(true); world.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || /^(place|dress|fill):/.test(o.name)) return; const m = o.material, jamb = m && m.color && m.color.getHex() === 0x7f8a84; if ((his.has(m) || jamb || ['dado', 'post', 'conduit', 'plate', 'trunk'].includes(o.userData.piece)) && inside(o)) L.push(o); }); return L; },
        then: (g, U) => { world.traverse(o => { if (o.isMesh && o.material === matGlass && Math.abs(o.position.x + R.x) < 0.05) o.position.x = -R.x - 0.082; });      /* (the panes stand in their frames, a hand's breadth into the wall) */
          let was = ''; U.follow = () => { const F = BUNK9, t = lightK * F.tubes, d = 1 - winK, n = nightLight.intensity * F.cold, o = F.day.map((v, i) => v * d + F.night[i] * winK + n * [0.5, 0.58, 0.77][i]), b = balcLight.intensity / 5 * F.balc, k = blockBase > 0 ? F.block * Math.pow(blockBase / (LOW ? 12 : 8), 0.1) * blockLight.intensity / blockBase : 0      /* (the washroom's tube burns at a fifth by his night, and lights white tiles all the same: held against his own pictures of it; how it stutters is his) */, sig = [t, d, n, b, k].map(v => v.toFixed(3)).join(); if (sig === was) return; was = sig;
            U.lamps({ pages: [[c(t), o, c(Math.max(b, 0.5 * k))], [c(k), c(t), o]], back: [o.map((v, i) => 0.85 * t + 0.4 * v + [0.05, 0.03, 0.02][i] * b + 0.015), c(0.85 * k + 0.05 * t + 0.01)], lit: {} }); }; U.again = () => { was = ''; U.follow(); }; U.follow(); } });
    }
    bunkReal();

