  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, plantTrees,
            assetBytes, rescueTextures, redoShadows, cnv, makeHellNote,
            getState, startDecision, worldSfx, soundOff, warmSounds } = ctx;

    const owned = [];
    let alive = true;
    const parsedGlb = new Map();
    const madeTex = [];
    const tex = (t) => { madeTex.push(t); return t; };

    /* ------------------------------------------------------------- the map */
    const HALL = { x0: -6.5, x1: 6.5, z0: -22.0, z1: 2.0, H: 7.2, T: 0.45 };
    const DOOR = { hw: 1.15, h: 3.75 };
    const COLX = 3.7, COLZ = [-1.2, -3.8, -6.4, -9.0, -11.6, -14.2, -16.8], COLW = 0.62;
    const WINZ = [-2.5, -5.1, -7.7, -10.3, -12.9, -15.5];
    const WIN = { w: 1.15, h: 2.7, sill: 1.55 };
    const PED = { z: -20.4 };                         // the Buddha's pedestal
    const ALT = { x: 0, z: -18.15 };                  // the altar table before it
    const MPLAT = { x0: 4.45, x1: 6.5, z0: -16.2, z1: -5.6, h: 0.45 };    // the monks' platform, east wall
    const MONKS = Array.from({ length: 9 }, (_, i) => ({ x: 5.4, z: -15.4 + i * 1.15 }));
    const ROWZ = [-10.2, -9.0, -7.8, -6.6];
    const ROWX = [-2.9, -1.9, -0.9, 0.9, 1.9, 2.9];
    const PLACE = { x: -2.9, z: -7.8 };               // his mat: the west end of the third row
    const NEIGH = { x: -1.9, z: -7.8 };               // the woman beside him
    const YAI = { x: -1.9, z: -9.0 }, KID = { x: -0.9, z: -9.0 }, FRONT = { x: -2.9, z: -9.0 };
    const SHELF = { x: -3.6, z: 1.72 };               // the chant books, by the door
    const LEAF = { x: -6.05, z: -3.8 };               // the gold-leaf table, west wall
    const CANDLES = { z: -5.45, x0: -2.7, x1: 2.7 };  // the candle stand behind the rows (his shadow falls forward from it)

    /* ----------------------------------------------------------- materials */
    const noteTex = makeHellNote();
    madeTex.push(noteTex);
    const floorTex = tex(makeStoneFloor(THREE, cnv)); floorTex.repeat.set(6, 11);
    const lacTex = tex(makeLacquerCol(THREE, cnv));
    /* v19.2: the coffers ON the beams — a 3.25 × 3 m tile ignored them (a beam
       ran a third into a coffer, another 10 cm from a rosette): three coffers
       between the long beams, one bay of 2.6 m between cross beams, the grid
       offset so its lines fall on the beams at x ±COLX and on COLZ */
    const cofTex = tex(makeCoffers(THREE, cnv)), cofU = (HALL.x1 - HALL.x0) / (2 * COLX / 3);
    cofTex.repeat.set(cofU, (HALL.z1 - HALL.z0) / (COLZ[0] - COLZ[1]));
    cofTex.offset.set(1 - ((-COLX - HALL.x0) / (HALL.x1 - HALL.x0)) * cofU, -(((COLZ[0] - HALL.z0) / (COLZ[0] - COLZ[1])) % 1));
    const dadoTex = tex(makeDado(THREE, cnv));   // v19.2: tiled per box (uvScale, DADO_TILE), not repeat 8 on every length
    const blueTex = tex(makeBlueGold(THREE, cnv)); blueTex.repeat.set(8, 5);   // v19.2: a fine glass mosaic (at 3 × 2 the cells were a metre wide: bathroom tiles)
    const wallTex = tex(makeCreamWall(THREE, cnv)); wallTex.repeat.set(6, 3);
    const goldTex = tex(makeGoldBand(THREE, cnv)); goldTex.repeat.set(10, 1);
    const tileTex = tex(makeRoofTiles(THREE, cnv, '#c96a2e', '#5e2a10')); tileTex.repeat.set(6, 4);
    const matFloor = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55, metalness: 0.05 });   // v19.2: 0.55 (at 0.42 the Buddha lamp still made a blown-out pool mid-frame in every ending)   // (0.32 put a hot spot of the Buddha lamp on the stone in front of every row)
    const matCol   = new THREE.MeshStandardMaterial({ map: lacTex, roughness: 0.32, metalness: 0.2 });
    // v19.2: the columns get a sheet drawn at THEIR proportions (0.62 × 7.2 m): the square one was stretched 11.6:1 up them, its flowers gold dashes
    const matColumn = new THREE.MeshStandardMaterial({ map: tex(makeLacquerColumn(THREE, cnv)), roughness: 0.32, metalness: 0.2 });
    /* v19.2: a box's UVs are 0..1 on every face whatever its size, so a fixed
       texture repeat came out a different size on every box (the dado's gold
       zigzag 3.6 cm under a window, 40 cm behind the Buddha): scale a box's
       u (and v) by its own length */
    const uvScale = (m, su, sv = 1) => { const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv); uv.needsUpdate = true; return m; };
    const DADO_TILE = 0.64;
    const matCoffer = new THREE.MeshStandardMaterial({ map: cofTex, roughness: 0.7, side: THREE.DoubleSide,
                                                       emissive: 0xffffff, emissiveMap: cofTex, emissiveIntensity: 0.10 });
    const matDado  = new THREE.MeshStandardMaterial({ map: dadoTex, roughness: 0.55 });
    const matBlue  = new THREE.MeshStandardMaterial({ map: blueTex, roughness: 0.35, metalness: 0.25,
                                                      emissive: 0xffffff, emissiveMap: blueTex, emissiveIntensity: 0.16 });
    const matWall  = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.9 });
    const matGoldB = new THREE.MeshStandardMaterial({ map: goldTex, roughness: 0.35, metalness: 0.5, emissive: 0x2a1a04, emissiveIntensity: 0.6 });
    const matGold  = new THREE.MeshStandardMaterial({ color: 0xd9a63c, roughness: 0.3, metalness: 0.55, emissive: 0x3a2406, emissiveIntensity: 0.6 });
    const matGoldHot = new THREE.MeshStandardMaterial({ color: 0xffd27a, roughness: 0.25, metalness: 0.6, emissive: 0x6a4410, emissiveIntensity: 0.9 });
    const matRed   = new THREE.MeshStandardMaterial({ color: 0x8e1d14, roughness: 0.5 });
    const matRedD  = new THREE.MeshStandardMaterial({ color: 0x5a1009, roughness: 0.6 });
    const matWood  = new THREE.MeshStandardMaterial({ color: 0x4a2a18, roughness: 0.55 });
    const matWoodL = new THREE.MeshStandardMaterial({ color: 0x8a5a34, roughness: 0.6 });
    const matWhite = new THREE.MeshStandardMaterial({ color: 0xf2eee4, roughness: 0.85 });
    const matCream = new THREE.MeshStandardMaterial({ color: 0xe9dfc8, roughness: 0.9 });
    const matDark  = new THREE.MeshStandardMaterial({ color: 0x15100e, roughness: 0.8 });
    const matTile  = new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.6, side: THREE.DoubleSide });
    const matMat   = new THREE.MeshStandardMaterial({ map: tex(makeReedMat(THREE, cnv)), roughness: 0.95 });
    const matProxy = new THREE.MeshStandardMaterial({ color: 0x8d7a66, roughness: 0.9 });
    const matTube  = new THREE.MeshBasicMaterial({ color: 0xf2f6ff });
    const matBulb  = new THREE.MeshBasicMaterial({ color: 0xffe2a8 });
    const matFlame = new THREE.MeshBasicMaterial({ color: 0xffc46a, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending });

    const world = new THREE.Group();
    scene.add(world);

    const walls = [], solids = [];
    const box = (w, h, d, x, y, z, mat, parent = world, cast = true) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.castShadow = cast && !LOW; m.receiveShadow = true;
      parent.add(m); return m;
    };
    const hid = (m) => { m.visible = false; return m; };
    const cyl = (r0, r1, h, x, y, z, mat, seg = 14, parent = world) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat);
      m.position.set(x, y, z); m.castShadow = !LOW; m.receiveShadow = true;
      parent.add(m); return m;
    };

    /* THE THAI KIT (v16.6's file, shared with chapter 1): one parse, every
       piece a clone; a primitive it replaces stays drawn until it lands */
    const GOLD_T = 0xffd88c;
    /* v18.8 · CHAD'S BUDDHA (his Phra Buddha Chinnarat scan, every map kept —
       "make sure all instances of buddha statues in the entire game, across
       episode 3 all chapters, are all using this new buddha statue model ...
       It needs to have its metallic sheen, texture, etc. It needs to look
       perfect"). It takes the kit Buddha's place at the kit's footprint: its
       base on the group's origin and 0.527 m tall before the group's own scale,
       so every placement keeps its size, and no tint (its gold is its own).
       One THREE.LOD per image. A PRINCIPAL image (`hd: true`) carries EVERY
       triangle (588,799, buddhahd) while it is big on screen — under 4 x its
       height away — the smoothed 123k cut further out, and a 30k cut sharing
       that cut's vertices once it is small (12 x). Every other image (under a
       metre tall) is the smoothed cut — no facet on its face, proven by close
       render — and the 30k cut beyond 4 x its height. Its
       metal reflects the room environment at its own strength (the world's is
       0.05, kept low for everything else); the materials are shared clones,
       and the dispose sweep never frees an envMap. */
    const BUDDHA_H = 0.527, BUDDHA_ENV = 0.15, _bMat = new Map();   // 0.15: bracketed in the hall at 0 / 0.15 / 0.3 / 0.5 — 0 left the unlit images bronze-dark, 0.3 up washed the gold pale
    function buddhaMat(m) {
      let c = _bMat.get(m);
      if (!c) { c = m.clone(); c.envMap = scene.environment || null; c.envMapIntensity = BUDDHA_ENV; _bMat.set(m, c); }
      return c;
    }
    function chadBuddha(g, o) {
      Promise.all([parseOnce('buddhahd'), parseOnce('buddhalod')]).then(([hd, lo]) => {
        if (!alive) return;
        const bb = new THREE.Box3().setFromObject(hd.scene), k = BUDDHA_H / (bb.max.y - bb.min.y), h = BUDDHA_H * (o.s || 1);
        const lod = new THREE.LOD();
        const level = (src, d) => {
          const w = new THREE.Group(); w.scale.setScalar(k); w.position.y = -bb.min.y * k;
          const m = src.clone(true); w.add(m);
          m.traverse(q => { if (!q.isMesh) return; q.castShadow = o.cast !== false && !LOW; q.receiveShadow = true; q.material = buddhaMat(q.material); });
          lod.addLevel(w, d);
        };
        /* only the PRINCIPAL images (`hd: true` — the ones the player stands
           before) carry the full statue; at 589k a level, three of them drawn
           at once at e3c1's altar was 2.6M triangles a frame */
        /* v19.2: `hdAt` (× height) — the hall's principal at 4.7 m tall drew
           every one of its 589k triangles from anywhere within 19 m, the whole
           nave: three quarters of the kneeling frame's triangles for ~390
           device pixels of statue on a phone, through the chant and the fight,
           where a hot phone drops taps. A phone draws the smoothed 123k cut
           there (the same shape at that size); a desktop is unchanged. */
        if (o.hd) { level(hd.scene, 0); level(lo.scene.getObjectByName('buddha_mid'), (o.hdAt || 4) * h); }
        else level(lo.scene.getObjectByName('buddha_mid'), 0);
        level(lo.scene.getObjectByName('buddha_far'), (o.hd ? 12 : 4) * h);
        g.add(lod);
        for (const x of (o.hide || [])) if (x) x.visible = false;
        if (o.then) o.then(g, lod);
      }).catch(err => { console.warn('buddha failed to load', err); ctx.loadFail && ctx.loadFail('buddhahd', err); });
      return g;
    }
    function thai(name, x, y, z, o = {}) {
      const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = o.ry || 0;
      if (o.s) g.scale.setScalar(o.s);
      (o.parent || world).add(g);
      if (name === 'buddha') return chadBuddha(g, o);   // v18.8: Chad's statue, not the kit's
      parseOnce('thaikit').then(gltf => {
        if (!alive) return;
        const src = gltf.scene.getObjectByName('thai_' + name);
        if (!src) throw new Error('thaikit has no thai_' + name);
        const m = src.clone(true);
        m.position.set(0, 0, 0);
        m.traverse(q => {
          if (!q.isMesh) return;
          q.castShadow = o.cast !== false && !LOW; q.receiveShadow = true;
          if (o.tint) { q.material = q.material.clone(); q.material.color.multiply(new THREE.Color(o.tint));
                        if (o.glow) { q.material.emissive = new THREE.Color(o.tint); q.material.emissiveIntensity = o.glow; if (q.material.map) q.material.emissiveMap = q.material.map; } }
        });
        g.add(m);
        for (const h of (o.hide || [])) if (h) h.visible = false;
        if (o.then) o.then(g, m);
      }).catch(err => { console.warn('thaikit failed to load', err); ctx.loadFail && ctx.loadFail('thaikit', err); });
      return g;
    }

    /* ------------------------------------------------------------ the floor */
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(HALL.x1 - HALL.x0, HALL.z1 - HALL.z0), matFloor);
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, (HALL.z0 + HALL.z1) / 2); floor.receiveShadow = true;
    world.add(floor);
    // a red runner down the middle aisle to the Buddha
    const runner = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 17.6), new THREE.MeshStandardMaterial({ map: tex(makeRunner(THREE, cnv)), roughness: 0.9 }));
    runner.material.map.repeat.set(1, 7);
    runner.rotation.x = -Math.PI / 2; runner.position.set(0, 0.006, -8.9); runner.receiveShadow = true; world.add(runner);

    /* ------------------------------------------------------------ the walls
       Each long wall is built round its windows (piers between the openings,
       a sill under and a lintel over each), so the windows are real openings
       onto the dusk, with a gold frame and a pointed crown. */
    const T = HALL.T, H = HALL.H;
    function longWall(x, sgn) {
      const xc = x + sgn * T / 2;
      const edges = [HALL.z1];
      for (const z of WINZ) edges.push(z + WIN.w / 2, z - WIN.w / 2);
      edges.push(HALL.z0);
      for (let i = 0; i < edges.length; i += 2) {
        const za = edges[i], zb = edges[i + 1], len = za - zb;
        walls.push(box(T, H, len, xc, H / 2, (za + zb) / 2, matWall));
        // the dado: a dark red skirting band with a gold rule along its top
        /* v18.4: `sgn` points OUTWARD, so every trim sits at x − sgn·d: at
           x + sgn·d the dado was coplanar with the wall's face (z-fighting
           down both long walls) and the frames, crowns and shutters were
           buried in the masonry */
        const d = uvScale(box(0.04, 1.15, len, x - sgn * 0.02, 0.575, (za + zb) / 2, matDado, world, false), len / DADO_TILE); d.castShadow = false;
      }
      for (const z of WINZ) {
        walls.push(box(T, WIN.sill, WIN.w, xc, WIN.sill / 2, z, matWall));
        uvScale(box(0.04, 1.15, WIN.w, x - sgn * 0.02, 0.575, z, matDado, world, false), WIN.w / DADO_TILE);
        const top = WIN.sill + WIN.h;
        walls.push(box(T, H - top, WIN.w, xc, top + (H - top) / 2, z, matWall));
        // the gold frame, inside face: two jambs, a sill, and the pointed crown
        const fx = x - sgn * 0.035;
        box(0.07, WIN.h + 0.1, 0.09, fx, WIN.sill + WIN.h / 2, z - WIN.w / 2 - 0.02, matGold, world, false);
        box(0.07, WIN.h + 0.1, 0.09, fx, WIN.sill + WIN.h / 2, z + WIN.w / 2 + 0.02, matGold, world, false);
        box(0.12, 0.09, WIN.w + 0.24, fx, WIN.sill - 0.03, z, matGold, world, false);
        const crown = new THREE.Mesh(new THREE.ShapeGeometry(crownShape(THREE, WIN.w + 0.34, 0.95)), matGold);   // v19.2: solid gilt (the band texture, repeated by the shape's metre UVs, shimmered as red pinstripes)
        crown.position.set(x - sgn * 0.075, top, z); crown.rotation.y = sgn > 0 ? -Math.PI / 2 : Math.PI / 2; world.add(crown);
        // the open shutters, lacquer and gold, folded back against the inner wall
        for (const s of [-1, 1]) {
          const sh = box(0.04, WIN.h, WIN.w / 2, x - sgn * 0.03, WIN.sill + WIN.h / 2, z + s * (WIN.w / 2 + WIN.w / 4 + 0.05), matCol, world, false);
          sh.rotation.y = 0;
        }
      }
    }
    longWall(HALL.x0, -1);
    longWall(HALL.x1, 1);
    // the back wall, behind the Buddha: deep blue glass and gold
    walls.push(box(HALL.x1 - HALL.x0 + 2 * T, H, T, 0, H / 2, HALL.z0 - T / 2, matBlue));
    uvScale(box(HALL.x1 - HALL.x0, 1.15, 0.04, 0, 0.575, HALL.z0 + 0.03, matDado, world, false), (HALL.x1 - HALL.x0) / DADO_TILE).castShadow = false;   // v19.2: the dado along it too (it ran bare into the floor)
    // the front wall, with the doorway
    for (const s of [-1, 1]) {
      const w = (HALL.x1 - HALL.x0) / 2 - DOOR.hw + T;
      walls.push(box(w, H, T, s * (DOOR.hw + w / 2), H / 2, HALL.z1 + T / 2, matWall));
      uvScale(box(w, 1.15, 0.04, s * (DOOR.hw + w / 2), 0.575, HALL.z1 - 0.02, matDado, world, false), w / DADO_TILE);
    }
    walls.push(box(DOOR.hw * 2, H - DOOR.h, T, 0, DOOR.h + (H - DOOR.h) / 2, HALL.z1 + T / 2, matWall));
    // the door frame, gilded, and the two leaves open into the hall against the wall
    box(0.14, DOOR.h + 0.14, 0.2, -DOOR.hw - 0.05, DOOR.h / 2, HALL.z1 - 0.06, matGold, world, false);
    box(0.14, DOOR.h + 0.14, 0.2, DOOR.hw + 0.05, DOOR.h / 2, HALL.z1 - 0.06, matGold, world, false);
    box(DOOR.hw * 2 + 0.38, 0.16, 0.22, 0, DOOR.h + 0.06, HALL.z1 - 0.06, matGold, world, false);
    const dcrown = new THREE.Mesh(new THREE.ShapeGeometry(crownShape(THREE, DOOR.hw * 2 + 0.7, 1.4)), matGold);
    dcrown.position.set(0, DOOR.h + 0.12, HALL.z1 - 0.05); dcrown.rotation.y = Math.PI; world.add(dcrown);   // v18.5: facing INTO the hall (it faced the wall and was culled)
    uvScale(box(DOOR.hw * 2, 0.05, 0.45, 0, -0.025, HALL.z1 + 0.225, matFloor, world, false), DOOR.hw * 2 / (HALL.x1 - HALL.x0), 0.45 / (HALL.z1 - HALL.z0));   // v19.2: at the floor's own scale (its 6 × 11 repeat drew grout every 2 cm here)   // v18.5: the threshold — the doorway had no floor between the hall and the porch
    const leaves = [];
    for (const s of [-1, 1]) {
      const pivot = new THREE.Group(); pivot.position.set(s * DOOR.hw, 0, HALL.z1 - 0.05); world.add(pivot);
      const leaf = box(DOOR.hw, DOOR.h - 0.05, 0.08, -s * DOOR.hw / 2, (DOOR.h - 0.05) / 2, 0, matCol, pivot, false);
      // a gold panel on each leaf (a guardian's painted outline would be here)
      box(DOOR.hw * 0.8, DOOR.h * 0.78, 0.01, -s * DOOR.hw / 2, DOOR.h * 0.48, 0.045, matGold, pivot, false);   // v19.2: solid gilt (the beam band at 10× drew forty pinstripes on it)
      /* v18.4: −s·(π − 0.12) — INTO the hall and folded back along the
         front wall, as this comment always said. s·1.45 swung both leaves
         OUT onto the porch, while their colliders stood inside the hall
         beside the spawn, invisible walls on the way to the shelf */
      pivot.rotation.y = -s * (Math.PI - 0.12);
      leaves.push(pivot);
      solids.push(hid(box(DOOR.hw, 2, 0.2, s * (DOOR.hw * 1.5), 1, HALL.z1 - 0.14, matProxy)));
    }
    // the doorway itself is closed to the player (the endings use it)
    walls.push(hid(box(DOOR.hw * 2, 3, 0.3, 0, 1.5, HALL.z1 + 0.35, matProxy)));

    /* ----------------------------------------------------------- the columns
       Black lacquer, gold stencilled lotus bands, a gilt lotus capital; a
       fluorescent tube on the inner face of every second one (Thai halls
       have them) and a small loudspeaker on one. */
    const tubes = [];
    const tubeGlowM = new THREE.MeshBasicMaterial({ map: tex(makeGlow(THREE, cnv, '200,225,255')), transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending });
    for (const sx of [-COLX, COLX]) for (let i = 0; i < COLZ.length; i++) {
      const z = COLZ[i];
      solids.push(box(COLW, H, COLW, sx, H / 2, z, matColumn));
      /* v19.2: the capital FLARES under the beam (radiusTop is cyl's first
         number — 0.31 over 0.527 was a funnel the column's corners broke
         out of), in solid gilt */
      const cap = cyl(COLW * 0.98, COLW * 0.80, 0.55, sx, H - 0.28, z, matGold, 8);
      cap.rotation.y = Math.PI / 4;
      box(COLW + 0.06, 0.16, COLW + 0.06, sx, 0.08, z, matGold, world, false);
      if (i % 2 === 1) {
        const tb = box(0.05, 1.2, 0.05, sx - Math.sign(sx) * (COLW / 2 + 0.03), 3.6, z, matTube, world, false);
        tb.castShadow = false; tubes.push(tb);
        // v19.2: its glow on the lacquer (a bare tube read as a scratch on the screen)
        const tg = new THREE.Mesh(new THREE.PlaneGeometry(0.30, 1.5), tubeGlowM); tg.position.set(sx - Math.sign(sx) * (COLW / 2 + 0.004), 3.6, z); tg.rotation.y = -Math.sign(sx) * Math.PI / 2; world.add(tg);
      }
    }
    // one loudspeaker on the west column nearest the rows, for the monks' microphone
    box(0.26, 0.42, 0.22, -COLX + 0.42, 4.6, -6.4, matDark, world, false);

    /* ----------------------------------------------------------- the ceiling
       Dark red coffers with gold rosettes — chapter 1's ceiling is plain pale
       teak; this one is deliberately the other thing — on beams. */
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(HALL.x1 - HALL.x0, HALL.z1 - HALL.z0), matCoffer);
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, H, (HALL.z0 + HALL.z1) / 2); world.add(ceil);
    for (const sx of [-COLX, COLX]) box(0.36, 0.42, HALL.z1 - HALL.z0, sx, H - 0.21, (HALL.z0 + HALL.z1) / 2, matWood, world, false);
    for (const z of COLZ) box(HALL.x1 - HALL.x0, 0.32, 0.3, 0, H - 0.16, z, matWood, world, false);
    // the beams' gold stencil band along both long beams
    for (const sx of [-COLX, COLX]) for (const s of [-1, 1]) {
      const b = new THREE.Mesh(new THREE.PlaneGeometry(HALL.z1 - HALL.z0, 0.3), matGoldB);
      b.position.set(sx + s * 0.181, H - 0.24, (HALL.z0 + HALL.z1) / 2); b.rotation.y = s * Math.PI / 2; world.add(b);
    }

    /* the light fittings: three glass chandeliers down the nave, ceiling fans
       in the aisles (from the kit, turning), a lamp on a long rod over each
       aisle bay */
    /* v19.2: a FITTING, not two rings in the air — a ceiling canopy, a rod
       you can see, a gilt bowl at the hub and spokes out to both rings, the
       crystal drops hanging FROM the rings. Bulbs, drops and spokes are one
       instanced draw each (they were 78 meshes, each its own geometry). */
    const chand = [];
    const bulbG = new THREE.SphereGeometry(0.045, 8, 6), dropG = new THREE.OctahedronGeometry(0.03), spokeG = new THREE.CylinderGeometry(0.008, 0.008, 1, 4);
    const _cm = new THREE.Matrix4(), _cq = new THREE.Quaternion(), _cs = new THREE.Vector3(), _cp = new THREE.Vector3(), _cup = new THREE.Vector3(0, 1, 0);
    for (const z of [-4.6, -10.4, -15.8]) {
      const g = new THREE.Group(); g.position.set(0, H - 2.2, z); world.add(g);
      cyl(0.13, 0.09, 0.06, 0, 2.17, 0, matGold, 12, g);                // the ceiling canopy
      cyl(0.018, 0.018, 2.0, 0, 1.15, 0, matGold, 6, g);                // the rod
      cyl(0.11, 0.045, 0.17, 0, 0.0, 0, matGold, 12, g);                // the hub's bowl
      const fin = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), matGold); fin.position.y = -0.38; g.add(fin);
      cyl(0.012, 0.012, 0.3, 0, -0.23, 0, matGold, 4, g);               // the stem to the finial
      const bulbs = new THREE.InstancedMesh(bulbG, matBulb, 13), drops = new THREE.InstancedMesh(dropG, matGoldHot, 13), spokes = new THREE.InstancedMesh(spokeG, matGold, 13);
      let nb = 0;
      for (let ring = 0; ring < 2; ring++) {
        const R = 0.55 - ring * 0.22, y = -ring * 0.28, n = 8 - ring * 3;
        const tor = new THREE.Mesh(new THREE.TorusGeometry(R, 0.02, 6, 28), matGold); tor.rotation.x = Math.PI / 2; tor.position.y = y; g.add(tor);
        for (let i = 0; i < n; i++, nb++) {
          const a = i / n * Math.PI * 2;
          bulbs.setMatrixAt(nb, _cm.makeTranslation(Math.cos(a) * R, y + 0.06, Math.sin(a) * R));
          _cs.set(1, 2.4, 1); _cp.set(Math.cos(a + 0.3) * R, y - 0.092, Math.sin(a + 0.3) * R);
          drops.setMatrixAt(nb, _cm.compose(_cp, _cq.identity(), _cs));
          // a spoke from the hub out to this bulb's place on the ring
          const h0 = new THREE.Vector3(0, ring ? -0.07 : 0.05, 0), h1 = new THREE.Vector3(Math.cos(a) * R, y, Math.sin(a) * R);
          const d = h1.clone().sub(h0), L = d.length();
          _cq.setFromUnitVectors(_cup, d.normalize()); _cs.set(1, L, 1); _cp.copy(h0).add(h1).multiplyScalar(0.5);
          spokes.setMatrixAt(nb, _cm.compose(_cp, _cq, _cs));
        }
      }
      for (const im of [bulbs, drops, spokes]) { im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.castShadow = false; g.add(im); }
      chand.push(g);
    }
    const fans = [];
    for (const sx of [-5.1, 5.1]) for (const z of [-3.8, -9.0, -14.2]) {
      if (sx > 0 && z < -5) continue;            // not over the monks
      const pivot = new THREE.Group(); pivot.position.set(sx, H - 1.6, z); world.add(pivot);
      cyl(0.015, 0.015, 1.63, sx, H - 0.815, z, matDark, 4);   // v18.4: down to the kit fan's top (H − 1.63), not 0.63 m short of it
      const g = box(1.5, 0.02, 0.18, 0, 0, 0, matWood, pivot, false);
      const g2 = box(0.18, 0.02, 1.5, 0, 0, 0, matWood, pivot, false);
      thai('ceilfan', 0, -0.7, 0, { s: 0.55, cast: false, parent: pivot, hide: [g, g2] });
      fans.push(pivot);
    }

