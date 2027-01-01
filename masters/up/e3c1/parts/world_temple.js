    /* ------------------------------------------------------------ THE TEMPLE
       v16.9: Chad's Lanna temple where the open sala stood (Chad: "replace
       the main temple you built, with this new temple model, and move
       everything interior that you built for the old temple model into this
       new temple model"). masters/v16.8/temple/bake.mjs turned every face
       outward, classed it and baked its ambient occlusion; tools/preptemple
       .mjs cut out the model's own stair (the staircase below and Chad's
       nagas are in its opening) and a door in the west wall (the walkway to
       the Ajarn's room leaves from it — the model has no veranda to walk
       round), and placed it in metres. EVERY TRIANGLE of the model ships
       (Chad: "why did u cut the temple down? now it loses all its details").
       Until it lands a plain shell of its size stands in (v4.7). Its
       collision is TEMPLE_BLOCK, derived from the mesh itself
       (masters/v16.9/blockgrid.mjs). The old sala's pillars, rails, three
       roofs, porch, back wall and ceiling are gone with it. */
    const SW = SALA.x1 - SALA.x0, SD = SALA.z1 - SALA.z0, SCX = (SALA.x0 + SALA.x1) / 2, SCZ = (SALA.z0 + SALA.z1) / 2;
    const templeProxy = new THREE.Group(); world.add(templeProxy);
    {
      const P = templeProxy, T = 0.3, wh = 4.6, Y = SALA.floor + wh / 2;
      box(TBASE.x1 - TBASE.x0, SALA.floor, -TBASE.z0, (TBASE.x0 + TBASE.x1) / 2, SALA.floor / 2, TBASE.z0 / 2, matWhite, P, false);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(SW, SD), matWood);
      fl.rotation.x = -Math.PI / 2; fl.position.set(SCX, SALA.floor + 0.004, SCZ); P.add(fl);
      woodTex.repeat.set(SW / 1.6, SD / 1.6);
      box(SW + 2 * T, wh, T, SCX, Y, SALA.z0 - T / 2, matWall, P);
      box(T, wh, SD, SALA.x1 + T / 2, Y, SCZ, matWall, P);
      box(T, wh, SALA.z1 - WDOOR.z1, SALA.x0 - T / 2, Y, (SALA.z1 + WDOOR.z1) / 2, matWall, P);
      box(T, wh, WDOOR.z0 - SALA.z0, SALA.x0 - T / 2, Y, (WDOOR.z0 + SALA.z0) / 2, matWall, P);
      box(FDOOR.x0 - SALA.x0 + T, wh, T, (SALA.x0 - T + FDOOR.x0) / 2, Y, SALA.z1 + T / 2, matWall, P);
      box(SALA.x1 + T - FDOOR.x1, wh, T, (SALA.x1 + T + FDOOR.x1) / 2, Y, SALA.z1 + T / 2, matWall, P);
      const rise = 5.0, run = SW / 2 + 1.6, slope = Math.hypot(rise, run), ang = Math.atan2(rise, run);
      for (const sd of [-1, 1]) {
        const r = new THREE.Mesh(new THREE.PlaneGeometry(slope, SD + 4.0), matTile);
        r.rotation.order = 'ZYX'; r.rotation.x = -Math.PI / 2; r.rotation.z = -sd * ang;
        r.position.set(SCX + sd * run / 2, SALA.floor + wh + rise / 2, SCZ); P.add(r);
      }
    }
    /* (the old sala set these two repeats; the bell tower's and the ubosot's
       green tiers and the gallery's underside still use them) */
    tileTex2.repeat.set(3, 2);
    ceilTex.repeat.set(6, 4);
    const templeMat = templeMats(THREE);
    parseOnce('temple').then(gltf => {
      if (!alive) return;
      const m = gltf.scene, flat9 = [];
      m.traverse(o => {
        if (!o.isMesh) return;
        const k = (o.name || '').replace(/^temple_/, '').replace(/_\d+$/, '');
        o.material = templeMat[k] || templeMat.wall;
        /* (its white walls are flat, and some of their points look a little aside, as the file shares them between two planes: one great triangle over the door stood a shade darker than the wall it is part of, a wedge pointing up, 31 Dec 2026. Each plane looks its own way; the file is as it came) */
        if (k === 'wall') { const g = o.geometry.toNonIndexed(), n = g.attributes.position.count, I = new Uint32Array(n); for (let i = 0; i < n; i++) I[i] = i; const N0 = g.attributes.normal.clone(), N = (g.computeVertexNormals(), g.attributes.normal), a9 = new THREE.Vector3(), b9 = new THREE.Vector3(), q9 = new THREE.Vector3(); for (let i = 0; i + 2 < n; i += 3) { a9.fromBufferAttribute(N, i); b9.set(0, 0, 0); for (let j = 0; j < 3; j++) b9.add(q9.fromBufferAttribute(N0, i + j)); if (a9.dot(b9) < 0) for (let j = 0; j < 3; j++) N.setXYZ(i + j, -a9.x, -a9.y, -a9.z); }      /* (and some of its triangles are wound the other way about: they look where the file says they look) */ g.setIndex(new THREE.BufferAttribute(I, 1)); owned.push(g); flat9.push([o, g]); }
        o.castShadow = !LOW; o.receiveShadow = true;
      });
      for (const [o, g] of flat9) { if (!ctx.props) { o.geometry = g; continue; } const w = new THREE.Mesh(g, o.material); w.name = o.name + ' flat'; w.castShadow = o.castShadow; w.receiveShadow = o.receiveShadow; w.position.copy(o.position); w.quaternion.copy(o.quaternion); w.scale.copy(o.scale); o.parent.add(w); ctx.props.aside([o]); }      /* (1 Jan 2027: the wall as the file has it stays behind the mended one, as everything replaced does) */
      world.add(m);
      templeProxy.visible = false;
      redoShadows();                                     // the shadows are drawn on demand: a new caster asks
    }).catch(err => { console.warn('temple failed to load', err); ctx.loadFail && ctx.loadFail('temple', err); });

    /* THE STAIRCASE in the model's own opening: pale stone treads with a gold
       nosing, and a white cheek wall each side 0.8 m thick (as broad as the
       model's own were) — Chad's naga lies along its top and rears up off the
       pedestal at its foot */
    {
      const rh = SALA.floor / STAIR.n, td = (STAIR.foot - STAIR.top) / STAIR.n;
      for (let k = 0; k < STAIR.n; k++) {
        const zf = STAIR.foot - k * td, d = zf - STAIR.top;
        box(STAIR.hw * 2, (k + 1) * rh, d, 0, (k + 1) * rh / 2, STAIR.top + d / 2, matStone, world, false);
        box(STAIR.hw * 2, 0.025, 0.05, 0, (k + 1) * rh + 0.0125, zf - 0.025, matGold, world, false);
      }
      for (const sx of [-1, 1]) {
        const sh = new THREE.Shape();
        sh.moveTo(STAIR.top, 0); sh.lineTo(STAIR.foot + STAIR.ped, 0); sh.lineTo(STAIR.foot + STAIR.ped, 0.5);
        sh.lineTo(STAIR.foot, 0.5); sh.lineTo(STAIR.top, SALA.floor + 0.5); sh.lineTo(STAIR.top - 1.1, SALA.floor + 0.5); sh.lineTo(STAIR.top - 1.1, 0);   // back along the landing's side, where the model's own cheek walls were cut sh.closePath();
        const cw = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: STAIR.cw, bevelEnabled: false }), matWhite);
        cw.rotation.y = -Math.PI / 2; cw.position.set(sx * (STAIR.hw + STAIR.cw / 2) + STAIR.cw / 2, 0, 0); cw.castShadow = !LOW; cw.receiveShadow = true; world.add(cw);
      }
    }
    /* the NAGA balustrades either side of the steps: a serpent's body running
       down to the paving and rearing up at the foot, hood fanned, green and
       gold. A tube along a curve, a hood of cones. (The stand-in until
       Chad's naga lands.) */
    for (const s of [-1, 1]) {
      const x = s * (STAIR.hw + STAIR.cw / 2);
      const pts = [];
      /* v16.4: down the cheek wall of the staircase, the way a Thai temple's
         nagas run: the tail on the temple's floor at the rail, the body along
         the flight, the head rearing up at its foot */
      pts.push(new THREE.Vector3(x, SALA.floor + 0.64, STAIR.top - 0.2));
      for (let i = 0; i <= 20; i++) {
        const k = i / 20, z = STAIR.top + k * (STAIR.foot - STAIR.top);
        pts.push(new THREE.Vector3(x, 0.5 + SALA.floor * (1 - k) + 0.14 + Math.sin(k * Math.PI * 4) * 0.035, z));
      }
      pts.push(new THREE.Vector3(x, 0.66, STAIR.foot + 0.26), new THREE.Vector3(x, 1.1, STAIR.foot + 0.42), new THREE.Vector3(x, 1.62, STAIR.foot + 0.48));
      const body = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.11, 10, false), matMosaic);   // v16.4: glass mosaic
      body.castShadow = !LOW; world.add(body);
      // a gold spine along its back
      const spine = pts.map(v => new THREE.Vector3(v.x, v.y + 0.1, v.z));
      const spineM = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spine), 48, 0.03, 6, false), matGold); world.add(spineM);
      /* THE HOOD: a fan standing up and facing out at the courtyard — green
         scales ringed in gold — with five heads along its crown, the middle
         one tallest, each a snout, two gold eyes and a gold crest */
      const hood = new THREE.Group(); hood.position.set(x, 1.6, STAIR.foot + 0.52); hood.scale.setScalar(1.3); world.add(hood);
      const fan = new THREE.Mesh(new THREE.CircleGeometry(0.34, 20, 0, Math.PI), new THREE.MeshStandardMaterial({ map: tex(makeNagaScales(THREE, cnv)), roughness: 0.5, side: THREE.DoubleSide }));
      hood.add(fan);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.022, 6, 20, Math.PI), matGold); hood.add(rim);
      for (let h = -2; h <= 2; h++) {
        const a = Math.PI / 2 - h * 0.5, hr = 0.34;
        const head = new THREE.Group(); head.position.set(Math.cos(a) * hr, Math.sin(a) * hr, 0.02);
        head.rotation.z = -h * 0.35; hood.add(head);
        const sk = new THREE.Mesh(new THREE.SphereGeometry(0.07 - Math.abs(h) * 0.008, 10, 8), matMosaic);
        sk.scale.set(0.85, 1.1, 1.0); head.add(sk);
        const sn = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.12, 8), matMosaic);
        sn.rotation.x = Math.PI / 2; sn.position.set(0, -0.01, 0.08); head.add(sn);
        for (const e of [-1, 1]) { const ey = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 4), matGold); ey.position.set(e * 0.035, 0.02, 0.06); head.add(ey); }
        const cr = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.11 + (h === 0 ? 0.06 : 0), 6), matGold); cr.position.set(0, 0.1, -0.01); head.add(cr);
      }
      hood.traverse(o => { if (o.isMesh) o.castShadow = !LOW; });
      solids.push(hid(box(STAIR.cw, 1.8, STAIR.foot + STAIR.ped - STAIR.top, x, 0.9, (STAIR.top + STAIR.foot + STAIR.ped) / 2, matStone, world, false)));
      solids.push(hid(box(STAIR.cw, 0.6, 1.1, x, SALA.floor + 0.3, STAIR.top - 0.55, matStone, world, false)));   // its parapet along the landing
      /* Chad's naga (tools/prepwess.mjs with BEND): lying along the cheek
         wall, the body sheared down the flight in the file itself and the
         head rearing upright off the pedestal at its foot. v16.9: at ×2.8 for
         the temple's 2.46 m flight (v16.7's ×2.3 was for a 1.1 m one) — the
         file is re-baked with BEND=-0.93,0.463,0.877, so its ramp starts on
         the landing's edge (z 0) and ends on the stair's foot (3.9), exactly
         the wall's slope, and the head (1.4 m) rears off the pedestal. */
      parseOnce('naga').then(gltf => {
        if (!alive) return;
        const m = gltf.scene.clone(true);
        /* v17.3: its green scales gold (Chad: "there is no green at thai
           temples") — the file's own gold trim stays brighter than them */
        m.traverse(o => { if (o.isMesh && o.material && !o.material.userData.ungreen) ungreen(o.material); });
        m.scale.setScalar(2.8); m.position.set(x, 0.5, STAIR.foot - 0.463 * 2.8);
        m.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; } });
        world.add(m);
        for (const o of [body, spineM, hood]) o.visible = false;
        redoShadows();
      }).catch(err => { console.warn('naga failed to load', err); ctx.loadFail && ctx.loadFail('naga', err); });
    }
    /* v16.4 · THE LIGHT THROUGH THE SMOKE: painted shafts of the low sun
       (no light — v9.4). v16.9: in through the temple's front door and its
       first east window, onto the runner before the altar */
    {
      const sd = new THREE.Vector3(16, 6.5, 18).normalize();
      const shTex = tex(makeShaftTex(THREE, cnv));
      const shm = new THREE.MeshBasicMaterial({ map: shTex, color: 0xffd6a0, transparent: true, opacity: 0.15, blending: THREE.AdditiveBlending,
                                                depthWrite: false, fog: false, side: THREE.DoubleSide });
      for (const [fx, fz, w, L] of [[-2.3, -5.3, 0.7, 6.0], [-3.2, -6.6, 0.45, 6.4], [0.74, -9.85, 0.8, 8.6]]) {
        const mid = new THREE.Vector3(fx, SALA.floor, fz).addScaledVector(sd, L / 2);
        for (const turn of [0, Math.PI / 2]) {
          const sh = new THREE.Mesh(new THREE.PlaneGeometry(w, L), shm);
          sh.position.copy(mid);
          sh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), sd);
          sh.rotateY(turn); sh.renderOrder = 3; world.add(sh);
        }
      }
    }
    // two ceiling fans, turning, and pendant lamps (off: it is light)
    /* v16.9: in the temple's hall, over the runner, hung on long rods from
       the ceiling's ridge (9.7 m up; the hall is 7.3 m to its ridge) */
    const fans = [];
    const CEIL = 9.7;
    for (const z of [-5.2, -9.4]) {
      cyl(0.012, 0.012, CEIL - (SALA.floor + 3.3), 0.15, (CEIL + SALA.floor + 3.3) / 2, z, matDark, 6);
      const g = new THREE.Group(); g.position.set(0.15, SALA.floor + 3.62, z); world.add(g);
      cyl(0.015, 0.015, 0.36, 0, 0.2, 0, matDark, 6, g);
      cyl(0.09, 0.09, 0.08, 0, 0, 0, matWhite, 10, g);
      const blades = new THREE.Group(); g.add(blades);
      for (let i = 0; i < 3; i++) {
        const b = box(0.62, 0.012, 0.11, 0.38, 0, 0, matWoodL, blades, false);
        b.position.set(Math.cos(i * 2.094) * 0.38, 0, Math.sin(i * 2.094) * 0.38); b.rotation.y = -i * 2.094;
      }
      fans.push(blades);
      // v16.6: the kit's five-blade fan, hung from the ceiling (0.73 m of rod
      // and hub at 0.6), turning in the primitive's place once it lands
      const kf = thai('ceilfan', 0.15, SALA.floor + 4.0 - 0.73, z, { s: 0.6, cast: false, hide: [g],
                               then: () => { fans[fans.indexOf(blades)] = kf; } });
    }
    for (const [x, z] of [[-2.6, -4.6], [2.6, -4.6], [-2.6, -8.2], [2.6, -8.2], [-2.6, -11.6], [2.6, -11.6]]) {
      cyl(0.006, 0.006, 9.0 - (SALA.floor + 3.35), x, (9.0 + SALA.floor + 3.35) / 2, z, matDark, 4);
      const sh = cyl(0.16, 0.24, 0.2, x, SALA.floor + 3.25, z, matGold, 12); void sh;
    }

    /* THE ALTAR against the back wall: a stepped red-and-gold throne, the
       seated golden Buddha on top under a gilded screen with a halo, smaller
       images either side, lotus in vases, candles, an incense pot with smoke
       rising, jasmine garlands, and a framed photograph of the old abbot. */
    const ALT = { x: 0.15, z: SALA.z0 + 0.95 };          // v16.9: on the front door's axis, against the temple's back wall
    const candles = [];
    let smokeP = null;
    {
      for (let i = 0; i < 3; i++) {
        const w = 3.8 - i * 0.9, h = 0.38, y = SALA.floor + h / 2 + i * h;
        box(w, h, 1.6 - i * 0.3, ALT.x, y, ALT.z + 0.1 - i * 0.12, i % 2 ? matGoldC : matRed);
        box(w + 0.04, 0.04, 1.62 - i * 0.3, ALT.x, y + h / 2, ALT.z + 0.1 - i * 0.12, matGold);
      }
      solids.push(hid(box(3.8, 1.2, 1.7, ALT.x, 0.6, ALT.z + 0.1, matRed, world, false)));
      /* the screen behind the Buddha. v19.1 (Chad: "remove the half circle
         thing behind the main buddha statue. also remove the circle thing
         behind the half circle thing. add some motif pattern on the red board
         behind the main buddha statue"): the gilded arch and the halo are
         gone, and the board's FRONT carries a lai thai — a gold kanok border
         round a diamond lattice of four-petal flowers, on the same red
         (makeAltarScreen); its edges and back stay plain lacquer */
      const scrMat = new THREE.MeshStandardMaterial({ map: tex(makeAltarScreen(THREE, cnv)), roughness: 0.5, metalness: 0.12 });
      const scr = box(3.2, 3.3, 0.08, ALT.x, SALA.floor + 2.8, SALA.z0 + 0.25, [matRedD, matRedD, matRedD, matRedD, scrMat, matRedD]);
      void scr;
      // the Buddha (a stand-in until Chad's model lands: a lathe-built seated
      // figure in gold, in the earth-touching pose's silhouette)
      /* v16.6: the pack's seated gold Buddha (0.53 m in the file) in the
         primitive's place and at its height, 1.85 m to the flame */
      /* v18.8: the principal image is Chad's statue, LARGE (x4.5 — 2.37 m to its arch's tip, 1.62 m wide: it
         clears the flanking images at +/-1.25 and is 0.92 m deep, the kit image's own depth at x3.5) */
      thai('buddha', ALT.x, SALA.floor + 1.14, SALA.z0 + 0.78, { s: 4.5, hd: true, tint: GOLD_T, glow: 0.12, hide: [mkBuddha(ALT.x, SALA.floor + 1.14, SALA.z0 + 0.72, 1.0)] });
      for (const s of [-1, 1]) thai('buddha', ALT.x + s * 1.25, SALA.floor + 0.76, SALA.z0 + 1.02, { s: 1.5, tint: GOLD_T, glow: 0.12, hide: [mkBuddha(ALT.x + s * 1.25, SALA.floor + 0.76, SALA.z0 + 1.02, 0.42)] });
      // vases of lotus, candles, the incense pot, garlands
      for (const s of [-1, 1]) {
        const vx = ALT.x + s * 1.55, vy = SALA.floor + 0.76, vz = ALT.z + 0.55;
        const vase = [cyl(0.09, 0.07, 0.3, vx, vy + 0.15, vz, matGold, 12)];
        for (let k = 0; k < 3; k++) {
          const st = cyl(0.008, 0.008, 0.42, vx + (k - 1) * 0.05, vy + 0.5, vz, matGreen, 4); st.rotation.z = (k - 1) * 0.18;
          const bud = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), new THREE.MeshStandardMaterial({ color: 0xf2b6c6, roughness: 0.6 }));
          bud.scale.set(1, 1.5, 1); bud.position.set(vx + (k - 1) * 0.12, vy + 0.74, vz); world.add(bud);
          vase.push(st, bud);
        }
        thai('orchid', vx, vy, vz, { s: 0.55, hide: vase });          // v16.6: orchids in a white vase
        const cz = ALT.z + 0.62;
        for (const dx of [0.35, 0.55]) {
          const cx = ALT.x + s * dx;
          // v16.6: the pack's candle on its turned stand; the flame stays ours
          thai('candle', cx, SALA.floor + 0.76, cz, { s: 0.6, hide: [cyl(0.025, 0.025, 0.24, cx, SALA.floor + 0.88, cz, new THREE.MeshStandardMaterial({ color: 0xf3e4b0, roughness: 0.6 }), 8)] });
          const fl = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6),
            new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: 0.95, fog: false }));
          fl.scale.set(1, 1.8, 1); fl.position.set(cx, SALA.floor + 1.03, cz); world.add(fl);
          candles.push(fl);
        }
      }
      // the incense pot, front and centre, and its smoke
      {
        const pot = [cyl(0.16, 0.12, 0.16, ALT.x, SALA.floor + 0.84, ALT.z + 0.72, matGold, 16)];
        for (let k = 0; k < 5; k++) {
          const st = cyl(0.004, 0.004, 0.3, ALT.x - 0.06 + k * 0.03, SALA.floor + 1.02, ALT.z + 0.72, matRedD, 3);
          st.rotation.z = (k - 2) * 0.06; pot.push(st);
        }
        thai('incense', ALT.x, SALA.floor + 0.76, ALT.z + 0.72, { s: 0.6, hide: pot });   // v16.6
        // two pedestal trays on the lowest tier, and marigold strings on the screen's edges
        for (const sx of [-1, 1]) {
          thai('phan', ALT.x + sx * 0.95, SALA.floor + 0.38, ALT.z + 0.77, { s: 0.8 });
          thai('garland', ALT.x + sx * 1.66, SALA.floor + 1.72, SALA.z0 + 0.34, { s: 0.75, cast: false });
        }
      }
      if (makeSoftDot) {
        const dot = makeSoftDot(); madeTex.push(dot);
        const N = 18, geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 3), 3));
        const pm = new THREE.PointsMaterial({ map: dot, size: 0.16, transparent: true, opacity: 0.32, depthWrite: false,
                                              color: 0xd8d0c4, sizeAttenuation: true });
        smokeP = new THREE.Points(geo, pm); smokeP.frustumCulled = false; world.add(smokeP);
        smokeP.userData.seed = Array.from({ length: N }, (_, i) => hash(i, 3));
      }
      // garlands: a loop of white-and-yellow along the front of each tier
      for (let i = 0; i < 2; i++) {
        const pts = [];
        const w = 3.6 - i * 0.9, y = SALA.floor + 0.34 + i * 0.38, z = ALT.z + 0.92 - i * 0.12;
        for (let k = 0; k <= 16; k++) { const t = k / 16; pts.push(new THREE.Vector3(ALT.x - w / 2 + t * w, y - Math.sin(t * Math.PI) * 0.16, z)); }
        const gm = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.028, 6, false),
          new THREE.MeshStandardMaterial({ color: 0xf5f0de, roughness: 0.7 }));
        world.add(gm);
      }
      /* v19.1: the abbot's photograph that stood framed on the second tier is
         gone (Chad: "remove the monk portrait in the main temple hall, as it
         looks really bad") */
    }
    /* THE RUESI — the hermit sage who is the patron of the Sak Yant masters,
       whose head sits on every Ajarn's shrine: a bronze-dark face, a long
       white beard, the tall tiered crown, on a small red plinth */
    function mkRuesi(x, y, z, parent) {
      const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g);
      box(0.2, 0.08, 0.18, 0, 0.04, 0, matRed, g, false);
      const skin = new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: 0.45, metalness: 0.3 });
      const face = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), skin); face.scale.set(0.9, 1.15, 0.9); face.position.y = 0.2; g.add(face);
      const beard = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 12), new THREE.MeshStandardMaterial({ color: 0xece8de, roughness: 0.9 }));
      beard.rotation.x = Math.PI; beard.position.set(0, 0.1, 0.03); g.add(beard);
      for (let i = 0; i < 4; i++) cyl(0.06 - i * 0.012, 0.07 - i * 0.012, 0.06, 0, 0.3 + i * 0.055, 0, matGold, 12, g);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.12, 10), matGold); tip.position.y = 0.58; g.add(tip);
      for (const sd of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 4), matGold); e.position.set(sd * 0.024, 0.215, 0.06); g.add(e); }
      const tiger = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.1), new THREE.MeshStandardMaterial({ color: 0xc8782a, roughness: 0.8 }));
      tiger.position.set(0, 0.105, 0.0); g.add(tiger);
      g.traverse(o => { if (o.isMesh) o.castShadow = !LOW; });
      return g;
    }
    function mkBuddha(x, y, z, s, parent = world) {
      const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); parent.add(g);
      // the lotus throne
      cyl(0.62, 0.52, 0.2, 0, 0.1, 0, matGold, 24, g);
      for (let i = 0; i < 16; i++) {
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), matGold);
        const a = i / 16 * Math.PI * 2; p.scale.set(0.6, 1.2, 0.35);
        p.position.set(Math.cos(a) * 0.56, 0.22, Math.sin(a) * 0.56); p.rotation.y = -a; g.add(p);
      }
      // the crossed legs, the robe's fall, the torso, the shoulders
      const legs = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 12), matGold);
      legs.scale.set(1.0, 0.32, 0.62); legs.position.set(0, 0.36, 0.05); g.add(legs);
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.68, 18), matGold);
      torso.position.set(0, 0.78, -0.02); g.add(torso);
      const chest = new THREE.Mesh(new THREE.SphereGeometry(0.27, 18, 12), matGold);
      chest.scale.set(1.12, 0.9, 0.78); chest.position.set(0, 1.0, -0.02); g.add(chest);
      for (const sd of [-1, 1]) {
        const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.42, 4, 8), matGold);
        arm.position.set(sd * 0.3, 0.78, 0.02); arm.rotation.z = sd * 0.18; g.add(arm);
        const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.3, 4, 8), matGold);
        fore.position.set(sd * 0.2, 0.52, 0.2); fore.rotation.x = 1.3; fore.rotation.z = sd * 0.5; g.add(fore);
      }
      // the right hand reaching down over the knee (the earth-touching pose)
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), matGold);
      hand.scale.set(0.8, 1.2, 0.6); hand.position.set(0.38, 0.42, 0.34); g.add(hand);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.12, 12), matGold);
      neck.position.set(0, 1.23, -0.02); g.add(neck);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 16), matGold);
      head.scale.set(0.95, 1.12, 1.0); head.position.set(0, 1.42, 0); g.add(head);
      for (const sd of [-1, 1]) {                         // the long ears
        const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.16, 4, 6), matGold);
        ear.position.set(sd * 0.165, 1.38, -0.01); g.add(ear);
      }
      // the curls and the flame of the ushnisha
      const crown = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), matGold);
      crown.position.set(0, 1.56, 0); g.add(crown);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.24, 10), matGold);
      flame.position.set(0, 1.76, 0); g.add(flame);
      g.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; } });
      /* (v21.16: never drawn. Every one of these stands in for Chad's Buddha until it lands and was hidden then; a
         Buddha built of balls and capsules is a block figure, and Chad's rule is none anywhere — a failed download
         leaves the place bare) */
      g.visible = false;
      return g;
    }

    /* THE TWO DAISES (v16.1). v16.0 had one, the Ajarn's, in the sala's
       north-east corner; Chad: Sak Yant is "done in a private room ... and
       definitely not at the temple area where monks sit". So the dais in the
       sala is the MONK's now, dressed with a monk's things, and the Ajarn's —
       with every tool of the work, the stool and the rod — stands in the
       private room. One recipe builds both: a raised lacquered platform, a
       woven mat, the raised block the seated man sits on (the seat itself is
       sized to his hips when he lands, `seatUnder`), and the day's offerings
       piled at its front edge. */
    function mkDais(D, SEAT, parent) {
      const g = new THREE.Group(); g.position.set(D.x - parent.position.x, SALA.floor, D.z - parent.position.z); g.rotation.y = D.ry || 0; parent.add(g);
      const pile = new THREE.Group(); pile.position.set(-0.85, D.h + 0.01, 0.82); g.add(pile);
      box(D.w, D.h, D.d, 0, D.h / 2, 0, matWood, g);
      box(D.w + 0.05, 0.05, D.d + 0.05, 0, D.h, 0, matGold, g);
      box(D.w + 0.05, 0.08, D.d + 0.05, 0, 0.04, 0, matGold, g);
      const pm = new THREE.Mesh(new THREE.PlaneGeometry(D.w - 0.2, D.d - 0.2), matMat);
      pm.rotation.x = -Math.PI / 2; pm.position.y = D.h + 0.005; g.add(pm);
      const seat = box(0.62, 0.34, 0.52, SEAT.x - D.x, D.h + 0.17, SEAT.z - D.z - 0.06, matWoodD, g);
      const riser = box(1.0, 0.36, 0.95, SEAT.x - D.x, D.h + 0.18, SEAT.z - D.z + 0.05, matRed, g);
      const riserTop = box(1.04, 0.04, 0.99, SEAT.x - D.x, D.h + 0.36, SEAT.z - D.z + 0.05, matGold, g);
      const cushion = box(0.66, 0.06, 0.56, SEAT.x - D.x, D.h + 0.37, SEAT.z - D.z - 0.06, new THREE.MeshStandardMaterial({ color: 0xc7a24e, roughness: 0.8 }), g);
      /* v17.1: the seat's gilt lip and its back — a low throne, sized to the
         man who sits on it once he has landed (seatOnSkin) */
      const seatLip = box(0.64, 0.03, 0.54, SEAT.x - D.x, D.h + 0.35, SEAT.z - D.z - 0.06, matGold, g);
      const back = box(0.66, 0.6, 0.06, SEAT.x - D.x, D.h + 0.7, SEAT.z - D.z - 0.36, matRed, g);
      const backTop = box(0.7, 0.04, 0.09, SEAT.x - D.x, D.h + 1.0, SEAT.z - D.z - 0.36, matGold, g);
      back.visible = backTop.visible = false;
      seat.userData.base = D.h; seat.userData.cushion = cushion;
      Object.assign(seat.userData, { riser, riserTop, seatLip, back, backTop });
      for (let i = 0; i < 4; i++) {
        const t = mkTray(); t.position.set((i % 2) * 0.42, 0, Math.floor(i / 2) * -0.34);
        t.rotation.y = hash(i + D.x, 9) * 0.6 - 0.3; pile.add(t);
      }
      return { g, pile, seat, cushion };
    }

    /* THE MONK'S DAIS, where the Ajarn's stood: the alms bowl on its stand,
       the silver bowl of lustral water with its whisk of grass stalks (what he
       blesses you with), the ceremonial fan leaning at his side, a spool of
       white string, his thermos and glass */
    /* v16.9: the dais is TURNED to face the hall from the east wall, so the
       seat is given in its own frame (MONL) and everything on it is placed
       in that frame too (L); bowlPos is the world point, through mdW */
    const monkD = mkDais(MD, { x: MD.x + MONL.x, z: MD.z + MONL.z }, world);
    const offerPile = monkD.pile;
    const bowlL = { x: MONL.x + 0.42, z: MONL.z + 0.62 };      // the silver bowl, in the dais's own frame (v19.1: placeBowl moves it)
    const bowlW = mdW(bowlL.x, bowlL.z);
    const bowlPos = new THREE.Vector3(bowlW.x, SALA.floor + MD.h + 0.04, bowlW.z);
    let whisk = null, bowlG = null, almsG = null;
    {
      const g = monkD.g, L = (x, z) => [x, z];
      /* v19.1: each bowl is ONE group, so placeBowl() can move it once the
         throne has been built round him */
      const [ax, az] = L(MONL.x - 0.72, MONL.z + 0.35);
      almsG = new THREE.Group(); almsG.position.set(ax, 0, az); g.add(almsG);
      cyl(0.09, 0.07, 0.12, 0, MD.h + 0.06, 0, matGold, 14, almsG);                     // the alms bowl's stand
      const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), new THREE.MeshStandardMaterial({ color: 0x141210, roughness: 0.35 }));
      bowl.rotation.x = Math.PI; bowl.position.set(0, MD.h + 0.24, 0); bowl.castShadow = !LOW; almsG.add(bowl);
      const lid = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 8, 0, Math.PI * 2, 0, Math.PI * 0.35), bowl.material);
      lid.position.set(0, MD.h + 0.2, 0); almsG.add(lid);
      // the lustral water: a silver bowl, the water in it, the whisk resting across it
      const [bx, bz] = L(bowlL.x, bowlL.z);
      bowlG = new THREE.Group(); bowlG.position.set(bx, 0, bz); g.add(bowlG);
      const silver = new THREE.MeshStandardMaterial({ color: 0xd4d6d8, roughness: 0.25, metalness: 0.85 });
      const kb = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.09, 0.09, 22, 1, true), silver);
      kb.material.side = THREE.DoubleSide; kb.position.set(0, MD.h + 0.05, 0); bowlG.add(kb);
      cyl(0.09, 0.09, 0.012, 0, MD.h + 0.006, 0, silver, 22, bowlG);
      const water = new THREE.Mesh(new THREE.CircleGeometry(0.125, 22), new THREE.MeshStandardMaterial({ color: 0x9fb8c0, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.8 }));
      water.rotation.x = -Math.PI / 2; water.position.set(0, MD.h + 0.07, 0); bowlG.add(water);
      /* the whisk is a WORLD object the frame puts in his hand while he
         blesses (monkArm), and back across the bowl when he is done */
      whisk = new THREE.Group(); world.add(whisk);
      const stalk = new THREE.MeshStandardMaterial({ color: 0xc9b77a, roughness: 0.8 });
      for (let k = 0; k < 9; k++) {
        const a = k / 9 * Math.PI * 2, r = 0.012 + (k % 3) * 0.004;
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0035, 0.34, 4), stalk);
        st.position.set(Math.cos(a) * r, 0, 0.17 + Math.sin(a) * r * 0.2);
        st.rotation.x = Math.PI / 2; st.rotation.z = (hash(k, 5) - 0.5) * 0.25; whisk.add(st);
      }
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.05, 10), new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.7 }));
      band.rotation.x = Math.PI / 2; band.position.z = 0.03; whisk.add(band);
      whisk.userData.tip = new THREE.Vector3(0, 0, 0.34);
      // the ceremonial fan (talapat): a disc on a long handle, leaning on the seat
      const fan = new THREE.Group(); const [fx, fz] = L(MONL.x + 0.62, MONL.z - 0.05);
      fan.position.set(fx, MD.h, fz); fan.rotation.z = -0.28; g.add(fan);
      cyl(0.012, 0.012, 1.1, 0, 0.55, 0, matWoodD, 6, fan);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), new THREE.MeshStandardMaterial({ color: 0xa8541c, roughness: 0.6, side: THREE.DoubleSide }));
      disc.position.set(0, 1.18, 0.01); fan.add(disc);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.012, 6, 24), matGold); rim.position.copy(disc.position); fan.add(rim);
      // the white string, the thermos and the glass
      const [sx, sz] = L(MONL.x - 0.45, MONL.z + 0.72);
      cyl(0.035, 0.035, 0.05, sx, MD.h + 0.025, sz, new THREE.MeshStandardMaterial({ color: 0xf6f3ea, roughness: 0.9 }), 12, g);
      const [tx, tz] = L(MONL.x + 0.9, MONL.z - 0.25);
      cyl(0.05, 0.05, 0.3, tx, MD.h + 0.15, tz, new THREE.MeshStandardMaterial({ color: 0x8a2a24, roughness: 0.4, metalness: 0.3 }), 12, g);
      cyl(0.03, 0.028, 0.09, tx - 0.12, MD.h + 0.045, tz + 0.08, new THREE.MeshStandardMaterial({ color: 0xc8dce0, roughness: 0.1, transparent: true, opacity: 0.6 }), 10, g);
    }

    /* ======================================================= THE PRIVATE ROOM
       A kuti's back room, plain and full: limewashed walls with a dark
       wainscot, a plank floor, a shelf-shrine on the back wall behind the
       Ajarn's dais (Buddha images, the hermit Ruesi who is the patron of the
       craft, photographs of old masters, candles, garlands, incense), cloths
       printed with yants on the walls, a shuttered window with the dawn coming
       through it, a ceiling fan and a standing fan, the waiting mat with a
       water jug and cups, and the door he came in by. Lit WITHOUT A LIGHT
       (v9.4): the lamps are emissive and their pools are painted; the room's
       own look is a daylight preset applied in the black (ROOMLIGHT). */
    const roomG = new THREE.Group(); roomG.position.set(ROOM.x, 0, ROOM.z); world.add(roomG);
    const roomFans = [];
    let roomLeaf = null, standHead = null, roomSmoke = null;
    const roomLamps = [];
    {
      const F = SALA.floor, W = ROOM.hw * 2, D = ROOM.z1 - ROOM.z0, CZ = (ROOM.z0 + ROOM.z1) / 2, H = ROOM.h;
      const Z0 = ROOM.z0, Z1 = ROOM.z1, HW = ROOM.hw;
      box(W + 0.6, F, D + 0.6, 0, F / 2, CZ, matStone, roomG, false);
      const wood2 = woodTex.clone(); wood2.needsUpdate = true; wood2.repeat.set(W / 1.6, D / 1.6); madeTex.push(wood2);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ map: wood2, roughness: 0.5, color: 0xd8c0a0 }));
      fl.rotation.x = -Math.PI / 2; fl.position.set(0, F + 0.004, CZ); fl.receiveShadow = true; roomG.add(fl);
      const mRW = new THREE.MeshStandardMaterial({ map: wallTex, color: 0xeedcc2, roughness: 0.95 });
      const mWain = new THREE.MeshStandardMaterial({ color: 0x4a2c1c, roughness: 0.7 });
      const wall = (w, d, x, z) => { const m = box(w, H, d, x, F + H / 2, z, mRW, roomG, false); walls.push(m); return m; };
      wall(W + 0.4, 0.2, 0, Z0 - 0.1);                           // back
      wall(0.2, D, -HW - 0.1, CZ);                               // left (west)
      wall(0.2, D, HW + 0.1, CZ);                                // right (east), the window on it
      // the front wall, round the door
      const dx = RDOOR.x - ROOM.x, dw = 0.95, dh = 2.1;
      const lw = (dx - dw / 2) + HW, rw = HW - (dx + dw / 2);
      wall(lw + 0.2, 0.2, -HW - 0.1 + (lw + 0.2) / 2, Z1 + 0.1);
      wall(rw + 0.2, 0.2, HW + 0.1 - (rw + 0.2) / 2, Z1 + 0.1);
      box(dw, H - dh, 0.2, dx, F + dh + (H - dh) / 2, Z1 + 0.1, mRW, roomG, false);
      // the wainscot, a dark band round the room, and a skirting rail
      box(W, 0.9, 0.03, 0, F + 0.45, Z0 + 0.015, mWain, roomG, false);
      box(0.03, 0.9, D, -HW + 0.015, F + 0.45, CZ, mWain, roomG, false);
      box(0.03, 0.9, D, HW - 0.015, F + 0.45, CZ, mWain, roomG, false);
      box(lw, 0.9, 0.03, -HW + lw / 2, F + 0.45, Z1 - 0.015, mWain, roomG, false);
      box(rw, 0.9, 0.03, HW - rw / 2, F + 0.45, Z1 - 0.015, mWain, roomG, false);
      // the ceiling, dark boards, and a beam across
      box(W, 0.08, D, 0, F + H + 0.04, CZ, new THREE.MeshStandardMaterial({ color: 0x8a6446, roughness: 0.85 }), roomG, false);
      box(0.18, 0.2, D, -0.9, F + H - 0.1, CZ, matWoodD, roomG, false);
      // the door, from inside: its frame, and the leaf on a hinge at its left
      const fr = new THREE.MeshStandardMaterial({ color: 0x3a2416, roughness: 0.6 });
      box(0.08, dh + 0.08, 0.26, dx - dw / 2 - 0.04, F + (dh + 0.08) / 2, Z1, fr, roomG, false);
      box(0.08, dh + 0.08, 0.26, dx + dw / 2 + 0.04, F + (dh + 0.08) / 2, Z1, fr, roomG, false);
      box(dw + 0.16, 0.08, 0.26, dx, F + dh + 0.04, Z1, fr, roomG, false);
      roomLeaf = new THREE.Group(); roomLeaf.position.set(dx - dw / 2, F, Z1 - 0.02); roomG.add(roomLeaf);
      const leafM = new THREE.MeshStandardMaterial({ color: 0x6a3e22, roughness: 0.55 });
      box(dw, dh, 0.045, dw / 2, dh / 2, 0, leafM, roomLeaf, false);
      for (const y of [0.55, 1.45]) box(dw - 0.16, 0.6, 0.02, dw / 2, y, -0.03, matWoodD, roomLeaf, false);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), matGold); knob.position.set(dw - 0.1, 1.0, -0.05); roomLeaf.add(knob);
      /* the dark passage behind it (never shown lit): a box seen from inside,
         deep enough that the leaf, which opens OUTWARD (CP6: opening inward it
         swung into the face of a man walking up to it), stays inside it */
      const beyond = new THREE.Mesh(new THREE.BoxGeometry(1.6, dh + 0.1, 1.4), new THREE.MeshBasicMaterial({ color: 0x0a0806, side: THREE.BackSide }));
      beyond.position.set(dx, F + dh / 2, Z1 + 0.2 + 0.7); roomG.add(beyond);

      /* v18.7 · THE BACK WALL IS THE MASKS, THE EAST WALL THE ALTAR (Chad:
         "use this row of lersi masks model to completely replace the existing
         ones ... mounted on the wall prominently, instead of on the floor. The
         row of masks must be behind the AJ Krukai, instead of the buddha
         statues" — and "'row of altar statues', this replaces the rows of
         buddha statues completely ... move this to the sidewall, but it still
         must be easily seen by the player the moment he enters the room").
         v16.1's shelf-shrine — its two boards, the pack's Buddhas, the two
         standing deities and the Ruesi — is gone with v16.9's Khon stand. What
         stood on the shrine and was not a statue MOVED with the altar: the
         four candles, the incense pot and its smoke, the two garlands, and
         the old masters' three photographs, hung over it. Both rows are
         Chad's scans (tools/prepwess.mjs), on their base centre, facing +z. */
      const sx = DAIS.x - ROOM.x;
      const MASK_S = 1.15, MASK_Y = F + 1.30;                 // 2.19 m wide, F+1.30..F+2.91 (the ceiling is F+3.0)
      const ALT_S = 1.1, ALT_W = 1.904 * ALT_S, ALT_D = 0.889 * ALT_S;
      /* v19.1 · THE ALTAR ROW ON THE BACK WALL, BESIDE THE MASKS (Chad: "the
         row of altar statues with the buddha statues should be right next to
         the row of lersi masks, also mounted on the same wall at the same
         height, if not slightly higher. But keep it some distance away from
         the masks"). v18.7 stood it on a floor plinth against the east wall;
         it is a WALL SHELF now, on the back wall to the masks' left (to their
         right there is 1.4 m of wall, and the row is 2.09 m wide), 0.40 m
         clear of them, its top board at F+1.40 — the masks' scan starts at
         F+1.30, so the row stands a hand higher. The ledge in front of the
         row carries what the plinth carried: the candles, the incense pot and
         its smoke, the garlands. Nobody walks under a shrine: a blocker fills
         the space below it.
         v19.3 (Chad: "the altar of buddha statues need to be moved higher, it
         should not be below the row of lersi masks"): at F+1.40 the row stood
         1.22 m tall and its top was 0.29 m under the masks' top (F+2.91), so it
         read as hanging below them. The shelf is at F+1.70 now: the row's top
         at F+2.92, level with the masks' and a little over (the ceiling is
         F+3.0, its centre spire 8 cm under it), its foot 0.40 m above theirs.
         The ceiling beam at x −0.9 crosses the row's right end, where the
         statues are 0.84–0.91 m tall — measured off the scan, F+2.62 at most
         against the beam's F+2.80. */
      const MASK_X0 = sx - 1.903 * MASK_S / 2;                // the masks' left edge
      const SH_Y = F + 1.70, SH_T = 0.07, PL_D = ALT_D + 0.2; // the shelf's top, its board, its depth (the row and a ledge)
      const ALT_CX = MASK_X0 - 0.40 - ALT_W / 2;              // the row's centre, 0.40 m left of the masks
      const ALT_CZ = Z0 + 0.02 + ALT_D / 2, LEDGE_Z = Z0 + PL_D - 0.09, SH_CZ = Z0 + PL_D / 2;
      function wallScan(key, x, y, z, ry, sc, stand) {
        parseOnce(key).then(gltf => {
          if (!alive) return;
          const m = gltf.scene.clone(true);
          m.scale.setScalar(sc); m.position.set(x, y, z); m.rotation.y = ry;
          m.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } });
          roomG.add(m);
          for (const h of stand) h.visible = false;
        }).catch(err => { console.warn(key + ' failed to load', err); ctx.loadFail && ctx.loadFail(key, err); });
      }
      // the masks: the scan's back (its brackets) flush on the back wall, centred over him
      {
        const stand = [box(2.1, 0.05, 0.36, sx, MASK_Y + 0.05, Z0 + 0.19, matRed, roomG, false),
                       box(2.1, 0.05, 0.36, sx, MASK_Y + 0.75, Z0 + 0.19, matRed, roomG, false)];
        wallScan('lersimask', sx, MASK_Y, Z0 + 0.012 + 0.308 * MASK_S, 0, MASK_S, stand);
      }
      // the altar row on its wall shelf, to the masks' left, facing the room
      {
        const SW = ALT_W + 0.16;
        box(SW, SH_T, PL_D, ALT_CX, SH_Y - SH_T / 2, SH_CZ, matRed, roomG, false);             // the board
        /* v19.3: the gilt edge's top 5 mm UNDER the board's (Chad: "when player
           is moving near to the altar of buddha statues, there is a flickering
           glitchy red texture on the shelf"). Both tops were at SH_Y exactly,
           so the red board and the gold band fought over every pixel of the
           shelf's top — a flicker that moves as the eye moves. */
        box(SW + 0.04, 0.035, PL_D + 0.02, ALT_CX, SH_Y - 0.005 - 0.0175, SH_CZ + 0.01, matGold, roomG, false);
        box(SW + 0.04, 0.05, 0.03, ALT_CX, SH_Y - SH_T - 0.02, Z0 + PL_D + 0.005, matGold, roomG, false);   // its gilt lip, hanging under the front
        // three brackets under it, red with a gilt edge, from the wall
        const brk = new THREE.Shape(); brk.moveTo(0, 0); brk.lineTo(0, -0.46); brk.quadraticCurveTo(0.12, -0.12, PL_D - 0.18, 0); brk.closePath();
        const brkG = new THREE.ExtrudeGeometry(brk, { depth: 0.05, bevelEnabled: false });
        for (const bx of [-SW / 2 + 0.16, 0, SW / 2 - 0.16]) {
          const b = new THREE.Mesh(brkG, matRed); b.rotation.y = -Math.PI / 2;
          b.position.set(ALT_CX + bx - 0.025, SH_Y - SH_T, Z0); roomG.add(b);
          const e = new THREE.Mesh(brkG, matGold); e.rotation.y = -Math.PI / 2; e.scale.set(1, 1, 0.3);
          e.position.set(ALT_CX + bx + 0.012, SH_Y - SH_T - 0.004, Z0); roomG.add(e);
        }
        solids.push(hid(box(SW, SH_Y - SH_T - F, PL_D, ALT_CX, F + (SH_Y - SH_T - F) / 2, SH_CZ, matProxy, roomG, false)));
        const stand = [mkBuddha(ALT_CX, SH_Y, ALT_CZ, 0.36, roomG)];
        /* v19.3: 3 mm off the board — the scan's base cloth is flat at its
           y = 0, and sat on SH_Y it was a second coplanar face on the shelf */
        wallScan('altarrow', ALT_CX, SH_Y + 0.003, ALT_CZ, 0, ALT_S, stand);
      }
      /* v19.1: the old masters' three photographs that hung over the altar
         are gone (Chad: "also remove all the generated monk portraits that
         look bad") */
      // candles on the shelf's ledge, the incense pot at its far end, and the smoke
      const LY = SH_Y;
      for (const ex of [-0.95, -0.8, 0.8, 0.95]) {
        thai('candle', ALT_CX + ex, LY, LEDGE_Z, { s: 0.4, parent: roomG, cast: false,
          hide: [cyl(0.018, 0.018, 0.16, ALT_CX + ex, LY + 0.08, LEDGE_Z, new THREE.MeshStandardMaterial({ color: 0xf3e4b0, roughness: 0.6 }), 8, roomG)] });
        const f = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: 0.95, fog: false }));
        f.scale.set(1, 1.8, 1); f.position.set(ALT_CX + ex, LY + 0.18, LEDGE_Z); roomG.add(f); candles.push(f);
      }
      {
        const ix = ALT_CX - ALT_W / 2 + 0.02;                 // the end away from the masks: its smoke rises clear of them
        const pot = [cyl(0.1, 0.08, 0.1, ix, LY + 0.05, LEDGE_Z, matGold, 14, roomG)];
        for (let k = 0; k < 4; k++) {
          const st = cyl(0.004, 0.004, 0.26, ix - 0.03 + k * 0.02, LY + 0.2, LEDGE_Z, matRedD, 3, roomG);
          st.rotation.z = (k - 1.5) * 0.08; pot.push(st);
        }
        thai('incense', ix, LY, LEDGE_Z, { s: 0.42, parent: roomG, cast: false, hide: pot });   // v16.6
        if (makeSoftDot) {
          const dot = makeSoftDot(); madeTex.push(dot);
          const N = 12, geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 3), 3));
          roomSmoke = new THREE.Points(geo, new THREE.PointsMaterial({ map: dot, size: 0.13, transparent: true, opacity: 0.28, depthWrite: false, color: 0xd8d0c4 }));
          roomSmoke.frustumCulled = false; roomSmoke.userData.seed = Array.from({ length: N }, (_, i) => hash(i, 11));
          roomSmoke.userData.at = new THREE.Vector3(ROOM.x + ix, LY + 0.29, ROOM.z + LEDGE_Z);
          world.add(roomSmoke);
        }
      }
      // the garlands, swagged across the shelf's front, under its lip
      for (let i = 0; i < 2; i++) {
        const pts = [], w = ALT_W + 0.1, y = SH_Y - SH_T - 0.06 - i * 0.14, z = Z0 + PL_D + 0.03 + i * 0.005;
        for (let k = 0; k <= 16; k++) { const t = k / 16; pts.push(new THREE.Vector3(ALT_CX - w / 2 + t * w, y - Math.sin(t * Math.PI) * 0.1, z)); }
        roomG.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.022, 6, false), new THREE.MeshStandardMaterial({ color: i ? 0xf6c228 : 0xf5f0de, roughness: 0.7 })));
      }

      /* the yant cloths on the walls, framed — drawn, not downloaded. v19.1:
         the three designs Chad gave (makeYantCloth), each painted ONCE and
         shared by every cloth of it, each hung at its own proportions, and
         one more where v18.7's altar stood on the east wall */
      const YANT_A = { gao: 0.84, hah: 1.6, sroi: 0.66 }, yantMat = {};
      const cloth = (k, x, y, z, ry, w) => {
        const h = w * YANT_A[k];
        const mat = yantMat[k] || (yantMat[k] = new THREE.MeshStandardMaterial({ map: tex(makeYantCloth(THREE, cnv, k)), roughness: 0.9 }));
        const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; roomG.add(g);
        box(w + 0.06, h + 0.06, 0.025, 0, 0, 0, matWoodD, g, false);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
        m.position.z = 0.014; g.add(m);
      };
      cloth('gao', -HW + 0.02, F + 1.75, -1.6, Math.PI / 2, 0.80);
      cloth('sroi', -HW + 0.02, F + 1.75, -0.3, Math.PI / 2, 0.92);
      cloth('hah', -HW + 0.02, F + 1.75, 1.0, Math.PI / 2, 0.50);
      cloth('gao', HW - 0.02, F + 1.8, -2.05, -Math.PI / 2, 0.80);
      cloth('hah', HW - 0.02, F + 1.8, 0.95, -Math.PI / 2, 0.50);
      cloth('sroi', HW - 0.02, F + 1.8, 1.8, -Math.PI / 2, 0.80);
      cloth('gao', 0.9, F + 1.7, Z1 - 0.02, Math.PI, 0.95);
      cloth('hah', 2.4, F + 1.7, Z1 - 0.02, Math.PI, 0.50);

      /* THE WINDOW on the east wall: a wooden frame, two shutters half open,
         and the dawn beyond them — a bright panel with the slats' shadows in
         it — throwing a painted shaft of light across the planks */
      const wz = -0.3, wy = F + 1.55;
      const win = new THREE.Group(); win.position.set(HW - 0.01, wy, wz); win.rotation.y = -Math.PI / 2; roomG.add(win);
      const glowM = new THREE.MeshBasicMaterial({ map: tex(makeDawnSlats(THREE, cnv)), fog: false });
      const gw = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), glowM); gw.position.z = -0.005; win.add(gw);
      for (const [w, h, x, y] of [[1.16, 0.08, 0, 0.54], [1.16, 0.08, 0, -0.54], [0.08, 1.16, 0.54, 0], [0.08, 1.16, -0.54, 0], [0.05, 1.0, 0, 0]])
        box(w, h, 0.08, x, y, 0.02, fr, win, false);
      for (const sd of [-1, 1]) {
        const hinge = new THREE.Group(); hinge.position.set(sd * 0.54, 0, 0.04); hinge.rotation.y = sd * 1.9; win.add(hinge);
        box(0.5, 1.0, 0.03, sd * 0.25, 0, 0, leafM, hinge, false);
        for (let k = 0; k < 6; k++) box(0.44, 0.02, 0.01, sd * 0.25, -0.4 + k * 0.16, 0.02, matWoodD, hinge, false);
      }
      const shaft = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 3.2), new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.04, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
      shaft.position.set(HW - 1.3, F + 0.95, wz); shaft.rotation.set(0, Math.PI / 2, -0.62); roomG.add(shaft);
      const pool = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.0), new THREE.MeshBasicMaterial({ color: 0xffc98a, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      pool.rotation.x = -Math.PI / 2; pool.position.set(HW - 2.3, F + 0.008, wz); roomG.add(pool);

      /* the tube light on the ceiling (off at dawn but for a dim glow) and a
         warm pool under the shrine's candles */
      box(1.22, 0.05, 0.1, 0.2, F + H - 0.03, 0.6, new THREE.MeshStandardMaterial({ color: 0xe8e6e0, roughness: 0.4 }), roomG, false);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.12, 8), new THREE.MeshBasicMaterial({ color: 0xfff6e8, fog: false }));
      tube.rotation.z = Math.PI / 2; tube.position.set(0.2, F + H - 0.08, 0.6); roomG.add(tube); roomLamps.push(tube);
      const cpool = new THREE.Mesh(new THREE.CircleGeometry(1.1, 28), new THREE.MeshBasicMaterial({ color: 0xffb870, transparent: true, opacity: 0.10, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      cpool.rotation.x = -Math.PI / 2; cpool.position.set(ALT_CX, F + 0.012, LEDGE_Z + 0.45); roomG.add(cpool);   // v19.1: on the floor in front of the altar's shelf, under its candles' light
      // the ceiling fan
      {
        const g = new THREE.Group(); g.position.set(-0.9, F + H - 0.42, 0.9); roomG.add(g);
        cyl(0.015, 0.015, 0.4, 0, 0.22, 0, matDark, 6, g);
        cyl(0.09, 0.09, 0.08, 0, 0, 0, matWhite, 10, g);
        const blades = new THREE.Group(); g.add(blades);
        for (let i = 0; i < 3; i++) {
          const b = box(0.6, 0.012, 0.11, 0.37, 0, 0, matWoodL, blades, false);
          b.position.set(Math.cos(i * 2.094) * 0.37, 0, Math.sin(i * 2.094) * 0.37); b.rotation.y = -i * 2.094;
        }
        roomFans.push(blades);
        // v16.6: the kit's fan, hung from the beam, turning in roomFans[0]'s place
        const kf = thai('ceilfan', -0.9, F + H - 0.66, 0.9, { s: 0.55, parent: roomG, cast: false, hide: [g],
                                 then: () => { roomFans[0] = kf; } });
      }
      // the standing fan in the corner by the door, its head turning
      {
        const g = new THREE.Group(); g.position.set(-HW + 0.45, F, Z1 - 0.5); roomG.add(g);
        cyl(0.18, 0.2, 0.04, 0, 0.02, 0, matWhite, 16, g);
        cyl(0.02, 0.02, 1.1, 0, 0.57, 0, matSteel, 8, g);
        standHead = new THREE.Group(); standHead.position.y = 1.15; g.add(standHead);
        cyl(0.07, 0.07, 0.14, 0, 0, -0.06, matWhite, 12, standHead).rotation.x = Math.PI / 2;
        const cage = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.008, 6, 28), matSteel); cage.position.z = 0.06; standHead.add(cage);
        const bl = new THREE.Group(); bl.position.z = 0.05; standHead.add(bl);
        for (let i = 0; i < 3; i++) { const b = box(0.07, 0.17, 0.01, 0, 0.09, 0, new THREE.MeshStandardMaterial({ color: 0x5c8fc0, roughness: 0.5, transparent: true, opacity: 0.8 }), bl, false); b.position.set(Math.sin(i * 2.094) * 0.09, Math.cos(i * 2.094) * 0.09, 0); b.rotation.z = -i * 2.094; }
        roomFans.push(bl); standHead.userData.blades = bl;
        solids.push(hid(box(0.4, 1.2, 0.4, -HW + 0.45, 0.6, Z1 - 0.5, matProxy, roomG, false)));
        /* v16.6: the pack's fan is an old DESK fan, so it stands on the
           cabinet and turns there (standHead is whatever turns); the corner
           it leaves keeps its blocker and gets a tall vase of papyrus */
        const pivot = new THREE.Group(); pivot.position.set(-HW + 0.3, F + 1.1, -2.35); roomG.add(pivot);
        thai('standfan', 0, 0, 0, { s: 0.6, ry: Math.PI / 2, parent: pivot, cast: false, hide: [g], then: () => { standHead = pivot; } });
        thai('vasereed', -HW + 0.45, F, Z1 - 0.5, { s: 0.75, parent: roomG, cast: false });
        thai('oillamp', -HW + 0.3, F + 1.1, -2.82, { s: 0.55, parent: roomG, cast: false });
      }
      /* (v16.9's Khon mask stand — two tiers and five masks against the back
         wall west of the shrine — removed at v18.7, Chad's word: his row of
         lersi masks on the wall behind the Ajarn replaces it.) */
      // the waiting mat, a cushion, a low table with a jug and two cups
      {
        const mx = WAIT.x - ROOM.x, mz = WAIT.z - ROOM.z;
        const mat = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.6), matMat);
        mat.rotation.x = -Math.PI / 2; mat.rotation.z = 0.5; mat.position.set(mx, F + 0.01, mz); mat.receiveShadow = true; roomG.add(mat);
        const cu = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.46), new THREE.MeshStandardMaterial({ color: 0x7a2a22, roughness: 0.85 }));
        cu.position.set(mx - 0.1, F + 0.05, mz + 0.35); roomG.add(cu);
        thai('cushflat', mx - 0.1, F + 0.01, mz + 0.35, { s: 1.0, parent: roomG, ry: 0.5, hide: [cu] });   // v16.6
        const tb = new THREE.Group(); tb.position.set(-HW + 0.55, F, -0.9); roomG.add(tb);
        box(0.62, 0.05, 0.42, 0, 0.3, 0, matWoodD, tb, false);
        for (const a of [-1, 1]) for (const c of [-1, 1]) box(0.04, 0.3, 0.04, a * 0.27, 0.15, c * 0.17, matWoodD, tb, false);
        const tea = [cyl(0.06, 0.05, 0.2, -0.12, 0.43, 0, new THREE.MeshStandardMaterial({ color: 0xb8d0d8, roughness: 0.1, transparent: true, opacity: 0.6 }), 12, tb)];
        for (const cx of [0.1, 0.2]) tea.push(cyl(0.03, 0.025, 0.07, cx, 0.36, 0.05, new THREE.MeshStandardMaterial({ color: 0xece6d8, roughness: 0.5 }), 10, tb));
        const t2 = mkTray(); t2.scale.setScalar(0.8); t2.position.set(0.12, 0.33, -0.12); tb.add(t2); tea.push(t2);
        thai('teaset', 0, 0.325, 0, { s: 0.6, parent: tb, cast: false, hide: tea });   // v16.6: a brass tea set in place of the jug and cups
        solids.push(hid(box(0.62, 0.35, 0.42, -HW + 0.55, 0.18, -0.9, matProxy, roomG, false)));
      }
      // a cabinet on the west wall, and a calendar by the door
      {
        box(1.2, 1.1, 0.42, -HW + 0.21 + 0.0, F + 0.55, -2.35, matWoodD, roomG, false).rotation.y = Math.PI / 2;
        solids.push(hid(box(0.42, 1.1, 1.2, -HW + 0.21, 0.55, -2.35, matProxy, roomG, false)));
        for (let k = 0; k < 3; k++) box(0.02, 0.3, 1.1, -HW + 0.43, F + 0.25 + k * 0.33, -2.35, fr, roomG, false);
        const cal = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.5), new THREE.MeshStandardMaterial({ map: tex(makeSignTex(THREE, cnv, '2567', '#f4efe2', '#8a1c14', 0.68)), roughness: 0.8 }));
        cal.position.set(dx + 0.95, F + 1.6, Z1 - 0.02); cal.rotation.y = Math.PI; roomG.add(cal);
      }
    }
    /* the room's own look, applied in the black when he comes in and handed
       back when he leaves (a daylight PRESET: the sky, fog and three lights,
       the viewmodel's rig too — so his hands are lit like the room) */
    const ROOMLIGHT = { bg: 0x241a12, fog: [0x2a1e16, 0.004], hemi: [0xffdcb4, 0x5a4232, 0.92],
                        key: [0xffc98a, 0.42, 16, 9, 18], fill: [0xcdbba2, 0.32], sun: 0, clouds: 0,
                        vmHemi: [0xffe6c8, 0x806a54, 0.82], vmKey: [0xffd0a0, 0.52] };

    /* THE AJARN'S DAIS, in the room: the recipe above, and every tool of the
       work — the lacquer tray of rods (the long mai sak), the ink pots, the
       cotton, the spirit lamp, his water — and in front of it the yant stool,
       facing out: you sit with your back to him. */
    const dais = mkDais(DAIS, AJ, roomG).g;
    /* v18.7 · A FRONT STEP for the customer's feet: Chad's customer sits on
       Sit_Dodge, whose toes reach ~0.6 m ahead of his hips — past the dais's
       edge, into the air. The step is the dais's own wood and gilt, as wide as
       a pair of feet needs; it has a blocker of its own (blockers()). */
    const STEP = { x: DAIS.x, z: DAIS.z + DAIS.d / 2 + 0.13, w: 1.1, d: 0.26 };
    {
      const sx0 = STEP.x - ROOM.x, sz0 = STEP.z - ROOM.z, F0 = SALA.floor;
      box(STEP.w, DAIS.h, STEP.d, sx0, F0 + DAIS.h / 2, sz0, matWood, roomG);
      box(STEP.w + 0.05, 0.05, STEP.d + 0.03, sx0, F0 + DAIS.h, sz0 + 0.012, matGold, roomG);
      box(STEP.w + 0.05, 0.08, STEP.d + 0.03, sx0, F0 + 0.04, sz0 + 0.012, matGold, roomG);
    }
    let rodG = null, stool = null, stoolTop = null;
    {
      const trayX = 0.78, trayZ = -0.2;
      box(0.46, 0.05, 0.32, trayX, DAIS.h + 0.03, trayZ, matRedD, dais);
      for (let k = 0; k < 4; k++) {
        const r = cyl(0.007, 0.007, 0.62, trayX - 0.12 + k * 0.08, DAIS.h + 0.075, trayZ, matSteel, 5, dais);
        r.rotation.x = Math.PI / 2;
      }
      for (const [dx, col] of [[0.66, 0x111111], [0.9, 0x7a5a20]]) {
        const pot = cyl(0.04, 0.035, 0.06, dx, DAIS.h + 0.06, 0.1, new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 }), 10, dais);
        void pot;
      }
      cyl(0.05, 0.06, 0.1, 1.05, DAIS.h + 0.08, -0.35, new THREE.MeshStandardMaterial({ color: 0x8ab0c0, roughness: 0.15, transparent: true, opacity: 0.6 }), 10, dais);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffb060, fog: false }));
      lamp.scale.set(1, 1.8, 1); lamp.position.set(1.08, DAIS.h + 0.2, 0.05); dais.add(lamp); candles.push(lamp);
      cyl(0.035, 0.045, 0.1, 1.08, DAIS.h + 0.1, 0.05, matGold, 10, dais);
      const cot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), matWhite); cot.scale.set(1, 0.5, 1);
      cot.position.set(0.55, DAIS.h + 0.04, 0.32); dais.add(cot);
      // the rod he is working with: a world object the frame animates
      rodG = new THREE.Group(); world.add(rodG);
      const rod = cyl(0.008, 0.012, 0.66, 0, 0, 0.33, matSteel, 6, rodG); rod.rotation.x = Math.PI / 2;
      const tip = cyl(0.002, 0.006, 0.08, 0, 0, 0.7, matDark, 4, rodG); tip.rotation.x = Math.PI / 2;
      // the stool for the yant, on the dais
      stool = box(0.5, 0.42, 0.4, CUSH.x, SALA.floor + DAIS.h + 0.21, CUSH.z, matWoodD);
      stoolTop = box(0.54, 0.05, 0.44, CUSH.x, SALA.floor + DAIS.h + 0.44, CUSH.z, new THREE.MeshStandardMaterial({ color: 0x7a2a22, roughness: 0.85 }));
    }

