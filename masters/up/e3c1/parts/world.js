  function build(ctx) {
    /* (the road outside the gate: how its light is laid: the chapter's own dawn, its sun's way and colour) */
    const ROADLIT = { sun: [16, 6.5, 18], warm: [1, 0.72, 0.46], gain: 1, power: 1.5, top: 1.9, film: 1.25 }, ROADOUT = { on: false }, INHOUSE = (x, z) => ROADOUT.on && z > 21 && ((x < 7 && x > -19 && z > 24) || (x > 5 && x < 31 && z < 67) || z > 64);
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, plantTrees,
            assetBytes, rescueTextures, redoShadows, cnv, makeHellNote, makeGrass, makeSoftDot,
            getState, startDecision, worldSfx, soundOff, warmSounds, HEAD_RE } = ctx;

    const owned = [];
    let alive = true;
    const parsedGlb = new Map();
    const madeTex = [];
    const tex = (t) => { madeTex.push(t); return t; };

    /* ------------------------------------------------------------- the map */
    /* v16.4: THE SALA ON A HIGH BASE (Chad: "elevate the temple grounds, with
       stairs at the front leading up to the temple"). The floor was 0.16 — a
       low plinth and three treads; it is 1.10 now, six risers up a staircase
       between the two nagas. Everything built at `SALA.floor + …` rose with
       it (the walkway, the kuti, the private room); LIFT is what the few
       heights that were typed as numbers gained. STAIR is the flight. */
    /* v16.9 · THE TEMPLE (Chad: "replace the main temple you built, with this
       new temple model"). SALA is the HALL now — the inner faces of the Lanna
       temple's four walls, in world metres (tools/preptemple.mjs: x = mx·0.2,
       y = (my − 21.15)·0.2, z = (mz + 9.5)·0.2) — and its floor, 2.456 m up
       on the model's own base. Everything built at `SALA.floor + …` rose
       with it again (the walkway, the kuti, the private room). */
    const SALA = { x0: -5.374, x1: 5.228, z0: -14.078, z1: -2.776, floor: 2.456 };
    const FDOOR = { x0: -0.7, x1: 1.0, z0: -2.776, z1: -2.1 };          // the front door, and its threshold
    const WDOOR = { x: -5.62, z0: -9.08, z1: -7.72 };                   // the west door, cut where the middle window pair was
    const TBASE = { x0: -7.0, x1: 7.1, z0: -18.2 };                     // the temple's base (its front edge is the landing's, z 0)
    const LIFT = SALA.floor - 0.16;
    /* v16.7: eight gentler risers over 3.0 m (were six over 1.92) and a 1.25 m
       pedestal at the foot, so Chad's naga can lie at ×2.3 — "make the naga
       much bigger, adjust the stairs to match" */
    /* v16.9: the model's own stair (four giant blocks) is cut from the mesh;
       this is a real one in its opening — fourteen risers of 17.5 cm over
       3.9 m, and 0.8 m cheek walls carrying Chad's naga at ×2.8 (re-baked,
       BEND=-0.93,0.463,0.877), its head rearing off a 1.45 m pedestal */
    const STAIR = { top: 0.0, foot: 3.9, hw: 2.4, n: 14, ped: 1.45, cw: 0.8 };
    /* v16.1 · THE PRIVATE ROOM is a pocket 250 m west of the wat: the far plane
       is 160 m, so neither is ever drawn from the other (v8.9's law: distance
       does the hiding). Its floor stands at the sala's height, so every
       `SALA.floor + …` in the yant's code is as true in here as it was on the
       sala's planks. The Ajarn's dais, his seat, the stool and the waiting mat
       are ROOM places now, with the offsets v16.0 measured between them. */
    const ROOM = { x: -250, z: 0, hw: 3.4, z0: -3.2, z1: 2.9, h: 3.0 };
    const DAIS = { x: ROOM.x + 0.9, z: ROOM.z - 1.9, w: 2.6, d: 2.2, h: 0.42 };
    const AJ   = { x: DAIS.x, z: DAIS.z - 0.25 };       // the Ajarn's seat on the dais
    /* the yant stool is ON the dais, right in front of him: a Sak Yant master
       works at arm's length behind you (photographed at v16.0 CP2 with the
       stool on the floor 2.4 m out, the rod could not have reached) */
    const CUSH = { x: DAIS.x, z: DAIS.z + 0.84 };       // flush with the dais's front edge, 1.1 m in front of him
    const WAIT = { x: ROOM.x - 1.9, z: ROOM.z + 0.2 };  // the waiting mat
    const RDOOR = { x: ROOM.x - 1.6, z: ROOM.z + ROOM.z1 };   // the room's door, in its front wall
    const RIN = { x: RDOOR.x, z: RDOOR.z - 0.8 };             // where he stands when the black lifts
    /* the MONK's dais, v16.9: on the EAST wall, facing into the hall (Chad:
       "the monk sitting area should not be right beside the buddha on the
       same wall, it should be on the side wall instead, for respect towards
       the principal buddha image"). Built as it always was, facing its own
       +z, and TURNED (ry): mdW(lx, lz) is a point on it in the world. MONL is
       his seat on it; MON the same in the world. */
    const MD  = { x: 4.1, z: -10.2, w: 2.6, d: 2.2, h: 0.42, ry: -Math.PI / 2 };
    const mdW = (lx, lz) => ({ x: MD.x + lx * Math.cos(MD.ry) + lz * Math.sin(MD.ry), z: MD.z - lx * Math.sin(MD.ry) + lz * Math.cos(MD.ry) });
    const MONL = { x: 0, z: -0.25 };
    const MON = mdW(MONL.x, MONL.z);                    // the monk's seat
    const BLESS = mdW(0, MD.d / 2 + 0.62);              // kneel before him, under the raised seat (CP6: at 0.95 he was small in the frame)
    /* the covered walkway: out of the sala's west side between its two back
       pillars, to the kuti against the west wall, whose door is the room's */
    const WALK = { z: -8.4, x0: -5.85, x1: -12.6, hw: 0.9 };              // v16.9: out of the west door
    const KUTI = { x0: -14.8, x1: -12.6, z0: WALK.z - 2.9, z1: WALK.z + 2.9, h: 3.2 };
    const KDOOR = { x: KUTI.x1, z: WALK.z };
    const HELP = { x: -4.55, z: -9.75 };                // the man by the west door, inside the hall
    const WAI  = { x: 0.15, z: SALA.z0 + 3.45 };        // kneel before the altar, 1.6 m off its front step (CP3: at 0.6 m the lens was in the steps)
    const RACK = { x: -4.9, z: 4.6 };                   // the shoe rack by the foot of the steps (v16.9: the old spot is under the temple)
    const STALL = { x: -9.6, z: 4.4 };                  // the offering stall, facing +x
    const BODHI = { x: 6.2, z: 4.6 };
    const GATE = { z: 15.0, hw: 2.2 };
    const UBO = { x0: 10.6, x1: 21.0, z0: -9.0, z1: 6.0 };             // v16.9: 0.4 m east, clear of the temple's eaves
    const CHEDI = { x: -22, z: -16 };                    // v16.4: outside the west wall, left of the sala from the gate
    const GAL = { x0: -14.82, x1: -13.9, z0: -3.4, z1: 1.8 };   // v16.4: the Buddha gallery on the west wall

    /* ----------------------------------------------------------- materials */
    const noteTex = makeHellNote();                     // the contract wants one
    madeTex.push(noteTex);
    const grassTex = makeGrass ? makeGrass() : null;
    const paveTex = tex(makePaving(THREE, cnv));
    const woodTex = tex(makePlanks(THREE, cnv));
    const goldTex = tex(makeGoldCarve(THREE, cnv));
    const tileTex = tex(makeRoofTiles(THREE, cnv, '#dc7b34', '#6e3a16'));   // v16.3: Thai orange terracotta, not a Chinese red
    const tileTex2 = tex(makeRoofTiles(THREE, cnv, '#8e2a1a', '#5a160d'));   // v17.3: deep red, not green
    const wallTex = tex(makeLimewash(THREE, cnv));
    const matGrass = new THREE.MeshStandardMaterial(grassTex ? { map: grassTex.map, roughnessMap: grassTex.rough, color: 0xa7b27c, roughness: 1 } : { color: 0x7d9a5c, roughness: 1 });
    const matPave  = new THREE.MeshStandardMaterial({ map: paveTex, roughness: 0.92 });
    const matWood  = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.42, color: 0xffffff });
    const matWoodD = new THREE.MeshStandardMaterial({ color: 0x5b3522, roughness: 0.6 });
    const matWoodL = new THREE.MeshStandardMaterial({ color: 0x9a6a42, roughness: 0.7 });
    const matWall  = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.95 });
    const matWhite = new THREE.MeshStandardMaterial({ color: 0xf1ece0, roughness: 0.9 });
    const matRed   = new THREE.MeshStandardMaterial({ color: 0x9c1f16, roughness: 0.45 });
    const matRedD  = new THREE.MeshStandardMaterial({ color: 0x6d140e, roughness: 0.55 });
    const matGold  = new THREE.MeshStandardMaterial({ color: 0xd9a63c, roughness: 0.32, metalness: 0.45,
                                                      emissive: 0x3a2406, emissiveIntensity: 0.55 });
    const matGoldC = new THREE.MeshStandardMaterial({ map: goldTex, roughness: 0.4, metalness: 0.35,
                                                      emissive: 0x2a1a04, emissiveIntensity: 0.5 });
    const matTile  = new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.6, side: THREE.DoubleSide });
    const matTile2 = new THREE.MeshStandardMaterial({ map: tileTex2, roughness: 0.6, side: THREE.DoubleSide });
    const matCeil  = new THREE.MeshStandardMaterial({ color: 0x4a2a1a, roughness: 0.8, side: THREE.DoubleSide });
    /* v16.4: the sala's ceiling — plain pale teak boards, faintly self-lit,
       where there was a black void over the pillars (the gold stars of the
       first pass were "too much": Chad) */
    const ceilTex = tex(makeCeilPlain(THREE, cnv));
    const matCeilP = new THREE.MeshStandardMaterial({ map: ceilTex, roughness: 0.75, side: THREE.DoubleSide,
                                                      emissive: 0xffffff, emissiveMap: ceilTex, emissiveIntensity: 0.18 });
    /* the bai raka: the gold blades along every bargeboard that give a Thai
       gable its saw-toothed outline. Gathered here, drawn as ONE instanced
       mesh per roof (a phone pays one draw for all of them) */
    const finGeo = new THREE.ConeGeometry(0.075, 0.24, 3); finGeo.translate(0, 0.12, 0);
    const finDummy = new THREE.Object3D();
    function nagaEdge(fins, x0, y0, x1, y1, z, s) {
      // x0,y0: the eave end; x1,y1: the apex; s: which side (+1 right)
      const L = Math.hypot(x1 - x0, y1 - y0), nx = (y1 - y0) / L * s, ny = Math.abs(x1 - x0) / L;
      const th = Math.atan2(-nx, ny);
      for (let d = 0.35; d < L - 0.2; d += 0.3) {
        const k = d / L;
        finDummy.position.set(x0 + (x1 - x0) * k + nx * 0.1, y0 + (y1 - y0) * k + ny * 0.1, z);
        finDummy.rotation.set(0, 0, th + s * 0.35); finDummy.scale.set(1, 1, 0.35);
        finDummy.updateMatrix(); fins.push(finDummy.matrix.clone());
      }
      /* the naga's head at the eave end, rearing up and out: the hang hong */
      const g = new THREE.Group(); g.position.set(x0 + s * 0.05, y0 + 0.02, z); world.add(g);
      const neck = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0), new THREE.Vector3(s * 0.16, 0.06, 0), new THREE.Vector3(s * 0.24, 0.26, 0), new THREE.Vector3(s * 0.2, 0.44, 0)]), 10, 0.05, 6, false), matGold);
      g.add(neck);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), matGold); head.scale.set(1.3, 0.85, 0.8);
      head.position.set(s * 0.25, 0.47, 0); g.add(head);
      const sn = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 6), matGold);
      sn.rotation.z = -s * Math.PI / 2; sn.position.set(s * 0.36, 0.46, 0); g.add(sn);
      for (let c = 0; c < 3; c++) {
        const cr = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.14 - c * 0.02, 5), matGold);
        cr.position.set(s * (0.2 - c * 0.05), 0.56 - c * 0.02, 0); cr.rotation.z = s * (0.3 + c * 0.25); g.add(cr);
      }
    }
    function finMesh(fins) {
      const im = new THREE.InstancedMesh(finGeo, matGold, fins.length);
      fins.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true;
      im.castShadow = !LOW; im.computeBoundingSphere(); world.add(im); return im;
    }
    const matStone = new THREE.MeshStandardMaterial({ color: 0xcfc6b3, roughness: 0.95 });
    const matGreen = new THREE.MeshStandardMaterial({ color: 0x2f6a45, roughness: 0.6 });
    const matDark  = new THREE.MeshStandardMaterial({ color: 0x1f1a16, roughness: 0.9 });
    const matSteel = new THREE.MeshStandardMaterial({ color: 0xb8bcc0, roughness: 0.3, metalness: 0.7 });
    const matProxy = new THREE.MeshStandardMaterial({ color: 0x8d7a66, roughness: 0.9 });
    const matMat   = new THREE.MeshStandardMaterial({ map: tex(makeReedMat(THREE, cnv)), roughness: 0.95 });
    /* v16.4: the naga in green-and-gold glass mosaic, glinting in the sun */
    const mosTex = tex(makeMosaicGreen(THREE, cnv)); mosTex.repeat.set(26, 3);
    const matMosaic = new THREE.MeshStandardMaterial({ map: mosTex, roughness: 0.28, metalness: 0.35, emissive: 0x1a120a, emissiveIntensity: 0.4 });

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

    /* v16.6 · THE THAI KIT — Chad's two "Tailandia" Sketchfab packs, made into
       one file of forty-two pieces by tools/prepthai.mjs: each a node named
       `thai_<name>`, its origin on its base centre, in metres. thai() stands a
       clone of one at (x, y, z) and ONLY WHEN IT HAS LANDED hides `o.hide` —
       the primitive it replaces stays drawn until then, so a failed download
       costs a nicer prop and never the chapter (v4.7). Collision never moves:
       blockers are the primitives' boxes, and a new piece that stands where
       the player walks brings its own (`o.block`). */
    const GOLD_T = 0xffd88c;          // the pack's Buddha, warmed from a stone-pale gilt to the altar's gold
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
        if (o.hd) { level(hd.scene, 0); level(lo.scene.getObjectByName('buddha_mid'), 4 * h); }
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
      if (o.block) solids.push(hid(cyl(o.block[0], o.block[0], o.block[1], x, (y || 0) + o.block[1] / 2, z, matProxy, o.parent || world)));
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
          /* a tint is a per-piece material (the kit's own are shared by
             every clone); the sweep in dispose() frees it with the rest */
          if (o.tint) { q.material = q.material.clone(); q.material.color.multiply(new THREE.Color(o.tint)); if (o.glow) { q.material.emissive = new THREE.Color(o.tint); q.material.emissiveIntensity = o.glow; if (q.material.map) q.material.emissiveMap = q.material.map; } }
        });
        g.add(m);
        for (const h of (o.hide || [])) if (h) h.visible = false;
        if (o.then) o.then(g, m);
      }).catch(err => { console.warn('thaikit failed to load', err); ctx.loadFail && ctx.loadFail('thaikit', err); });
      return g;
    }

    /* v16.9 · CHAD'S SLIPPERS (Sketchfab "slipper", tools/prepslipper.mjs:
       `one` a single flip-flop, toe +z, `pair` the pair kicked off as his
       file lays it). Every pair at the wat is his model now — "Replace all
       your generated slippers, with this slipper model, but change the
       colour to vary it on the shelf". A spot is recorded with its parent,
       and drawn as a box pair until the file lands (v4.7); then each parent
       gets instanced meshes, one colour per pair (instanceColor): a left
       foot, a right foot (the left mirrored, its winding turned so it is
       not culled inside out) and the kicked-off pairs. */
    const SLIP = [];
    const SLIP_PAL = [0x1f2a4a, 0x1d1d1f, 0xb3261e, 0x2d6fb0, 0xd97aa5, 0x3f7a4c, 0xe8b830, 0x7a4a2a, 0xe6e1d6, 0xe0762a, 0x6a3aa0, 0x2a8a8a];
    const slipBoxM = new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.8 });
    function slipperPair(parent, x, y, z, ry, col, kicked) {
      const boxes = [];
      for (const d of [-0.055, 0.055]) {
        const sh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.27), slipBoxM);
        sh.position.set(x + d * Math.cos(ry), y + 0.015, z - d * Math.sin(ry)); sh.rotation.y = ry; parent.add(sh); boxes.push(sh);
      }
      SLIP.push({ parent, x, y, z, ry, col, kicked, boxes });
    }
    function plantSlippers() {
      parseOnce('slipper').then(gltf => {
        if (!alive) return;
        const geo = {};
        gltf.scene.traverse(o => { if (o.isMesh) { const g = o.geometry.clone(); o.updateWorldMatrix(true, false); g.applyMatrix4(o.matrixWorld); g.computeVertexNormals(); geo[o.name] = g; } });
        if (!geo.one || !geo.pair) throw new Error('slipper file has no one/pair');
        const right = geo.one.clone(); right.scale(-1, 1, 1);
        const ix = right.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
        right.index.needsUpdate = true; right.computeVertexNormals();
        const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.62 });
        const byParent = new Map();
        for (const sp of SLIP) { if (!byParent.has(sp.parent)) byParent.set(sp.parent, []); byParent.get(sp.parent).push(sp); }
        const d = new THREE.Object3D(), col = new THREE.Color();
        for (const [parent, list] of byParent) {
          const parts = [['L', geo.one, list.filter(q => !q.kicked), -0.056], ['R', right, list.filter(q => !q.kicked), 0.056], ['P', geo.pair, list.filter(q => q.kicked), 0]];
          for (const [, g, items, off] of parts) {
            if (!items.length) continue;
            const im = new THREE.InstancedMesh(g, mat, items.length);
            items.forEach((q, i) => {
              d.position.set(q.x + off * Math.cos(q.ry), q.y + 0.002, q.z - off * Math.sin(q.ry)); d.rotation.set(0, q.ry, 0); d.updateMatrix();
              im.setMatrixAt(i, d.matrix); im.setColorAt(i, col.setHex(q.col));
            });
            im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; im.computeBoundingSphere();
            im.castShadow = !LOW; im.receiveShadow = true; parent.add(im);
          }
          for (const q of list) for (const b of q.boxes) b.visible = false;
        }
        redoShadows();
      }).catch(err => { console.warn('slipper failed to load', err); ctx.loadFail && ctx.loadFail('slipper', err); });
    }

    /* ------------------------------------------------------------ the ground */
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), matGrass);
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; ground.receiveShadow = true; world.add(ground);
    {
      const W = 36, D = 38.5;                         // x -15…21, z -23.5…15 (v16.9: the north wall moved back)
      const pv = new THREE.Mesh(new THREE.PlaneGeometry(W, D), matPave);
      pv.rotation.x = -Math.PI / 2; pv.position.set(3, 0.004, -4.25); pv.receiveShadow = true; world.add(pv);
      paveTex.repeat.set(W / 2.4, D / 2.4);
      // the road outside the gate, where the film walks in
      const road = new THREE.Mesh(new THREE.PlaneGeometry(10, 60), new THREE.MeshStandardMaterial({ color: 0x8a7e6c, roughness: 1 }));
      road.rotation.x = -Math.PI / 2; road.position.set(0, 0.003, 45); road.receiveShadow = true; world.add(road);
      /* THE ROAD OUTSIDE THE GATE (2 Jan 2027, Chad's R391 "I still dont see a big enough visual upgrade you promised", R344, R346 "where it is very plain and flat and empty"): whoever turned round inside the gate saw this one brown strip on a bare plain. Modelled whole from photographs of a southern temple's road (masters/up/e3c1/road/road.py): the concrete before the wall with its alms
         stall and its breakfast cart, red and white kerbs, two rows of shophouses, a garden wall of pierced blocks and the old house behind it, poles and bundled wires, a cross street, the town's hills in the haze. Nothing stands before the gate, so that his walk in is shot as he shot it. His strip is laid aside when it lands, and is drawn if it never does */
      const PR = ctx.props; if (PR && PR.place && PR.has && PR.has('ph_wroad')) { ROADOUT.on = true;
        PR.place(world, 'ph_wroad', { paints: { apron: [0.88, 0.62, 0.42], slab: [1.1, 0.82, 0.56] }      /* (the ground before his gate is brown: brought to his own pictures, R360) */, light: ['ph_wroada', 'ph_wroadb'], shade: 'ph_wroads', env: 'ph_wroadenv', ...ROADLIT, lamp: 1, fog: true, who: 0.6, with: () => [road] });
        for (const T of ROAD_THINGS) { const q = PR.dress(world, [[T[0], T[1], T[2], T[3], T[4], { ...T[5], soft: false }]]); if (q) q.then(R => { for (const m of (R || []).flat()) if (m) PR.stood(m, { sun: ROADLIT.sun, gain: ROADLIT.gain, power: ROADLIT.power, warm: ROADLIT.warm, film: ROADLIT.film, env: 'ph_wroadenv', up: T[6], low: T[7], vis: T[8] }); }); } }
    }

    /* ------------------------------------------------------ the compound wall
       White limewash, a red tiled coping, 2.4 m. The gate in the south wall. */
    function wallRun(x0, z0, x1, z1) {
      const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(z1 - z0, x1 - x0);
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const w = box(L, 2.4, 0.36, cx, 1.2, cz, matWall); w.rotation.y = -a; walls.push(w);
      const cap = box(L + 0.1, 0.16, 0.62, cx, 2.48, cz, matStone); cap.rotation.y = -a;
      // a pier every 4.5 m, the wall's rhythm
      for (let s = 0; s <= L; s += 4.5) {
        const px = x0 + Math.cos(a) * s, pz = z0 + Math.sin(a) * s;
        const p = box(0.56, 2.7, 0.56, px, 1.35, pz, matWhite);
        const cp = box(0.66, 0.14, 0.66, px, 2.77, pz, matGold);
        void p; void cp;
        budM.push(new THREE.Matrix4().makeTranslation(px, 2.84, pz));   // v16.4: a gold lotus bud on every pier
      }
    }
    const budM = [];
    wallRun(-15, 15, -GATE.hw - 0.6, 15);
    wallRun(GATE.hw + 0.6, 15, 21.5, 15);
    /* v16.9: the north wall 10.5 m further back — the temple is 20.6 m deep
       behind its landing (it stood at z −13, through the new hall) */
    wallRun(-15, -23.5, -15, 15);
    wallRun(-15, -23.5, 21.5, -23.5);
    wallRun(21.5, -23.5, 21.5, 15);
    {
      const pts = [[0, 0], [0.22, 0.02], [0.26, 0.12], [0.2, 0.32], [0.1, 0.5], [0.02, 0.62], [0, 0.66]].map(([a, b]) => new THREE.Vector2(a, b));
      const im = new THREE.InstancedMesh(new THREE.LatheGeometry(pts, 12), matGold, budM.length);
      budM.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere();
      im.castShadow = !LOW; world.add(im);
    }

    /* THE GATE: two white pillars, a small tiered roof on a gilded lintel, and
       two guardian giants (yak) either side, green and red, with clubs. */
    {
      for (const s of [-1, 1]) {
        const px = s * (GATE.hw + 0.3);
        walls.push(box(0.9, 4.2, 0.9, px, 2.1, GATE.z, matWhite));
        box(1.1, 0.25, 1.1, px, 4.3, GATE.z, matGold);
        const fin = cyl(0.02, 0.26, 0.9, px, 4.9, GATE.z, matGold, 8);
        void fin;
      }
      box(GATE.hw * 2 + 1.9, 0.5, 1.0, 0, 4.2, GATE.z, matWhite);              // the lintel (v16.3: white, gold under it)
      box(GATE.hw * 2 + 1.7, 0.18, 1.05, 0, 3.9, GATE.z, matGoldC);
      // a two-tier little roof over it
      for (let i = 0; i < 2; i++) {
        const w = GATE.hw * 2 + 2.6 - i * 1.4, y = 4.6 + i * 0.7;
        for (const s of [-1, 1]) {
          const r = box(w, 0.08, 1.35, 0, y + 0.25, GATE.z + s * 0.45, matTile);
          r.rotation.x = s * 0.62;
        }
        box(w * 0.6, 0.1, 0.12, 0, y + 0.62, GATE.z, matGold);
      }
      tileTex.repeat.set(3, 1);
      /* v16.4: a tiered spire crowning the gate — a white base, five gilded
         tiers stepping in, and a tall gold point */
      {
        const y0 = 6.05;
        box(1.3, 0.5, 1.3, 0, y0 + 0.25, GATE.z, matWhite);
        box(1.4, 0.06, 1.4, 0, y0 + 0.52, GATE.z, matGold);
        for (let i = 0; i < 5; i++) {
          const w = 1.05 - i * 0.17, y = y0 + 0.62 + i * 0.36;
          const t = cyl(w * 0.7, w * 0.72, 0.3, 0, y, GATE.z, i % 2 ? matGold : matWhite, 4); t.rotation.y = Math.PI / 4;
          cyl(w * 0.74, w * 0.74, 0.04, 0, y + 0.16, GATE.z, matGold, 4).rotation.y = Math.PI / 4;
        }
        const pt = new THREE.Mesh(new THREE.ConeGeometry(0.12, 1.5, 8), matGold);
        pt.position.set(0, y0 + 2.9, GATE.z); pt.castShadow = !LOW; world.add(pt);
      }
      // the guardians, just inside the gate, facing the road
      for (const s of [-1, 1]) mkYak(s * 3.9, GATE.z - 1.3, s < 0 ? 0x3f7a4c : 0xa2352a, s < 0 ? 'wessgreen' : 'wessred');
    }
    function mkYak(x, z, col, key) {
      const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.PI; world.add(g);
      const skin = new THREE.MeshStandardMaterial({ color: col, roughness: 0.5 });
      box(1.3, 0.7, 1.3, 0, 0.35, 0, matWhite, g);                           // the plinth
      box(1.4, 0.1, 1.4, 0, 0.72, 0, matGold, g);
      // legs, a skirt, a torso, a crowned head — a stylised giant, 3.4 m
      for (const s of [-1, 1]) cyl(0.13, 0.16, 0.95, s * 0.2, 1.25, 0, skin, 10, g);
      const skirt = cyl(0.42, 0.55, 0.62, 0, 1.55, 0, matGoldC, 14, g); void skirt;
      cyl(0.36, 0.42, 0.9, 0, 2.3, 0, skin, 14, g);
      box(0.88, 0.14, 0.4, 0, 2.72, 0, matGold, g);                         // the collar
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 12), skin);
      head.position.set(0, 3.03, 0); head.scale.set(1, 1.12, 0.95); g.add(head);
      // the eyes and the fangs, the thing a child remembers
      for (const s of [-1, 1]) {
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), matWhite);
        e.position.set(s * 0.1, 3.08, 0.23); g.add(e);
        const f = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.09, 6), matWhite);
        f.position.set(s * 0.07, 2.9, 0.24); f.rotation.x = Math.PI; g.add(f);
      }
      // the stacked crown (chada), gold
      for (let i = 0; i < 5; i++) cyl(0.2 - i * 0.035, 0.24 - i * 0.035, 0.14, 0, 3.32 + i * 0.13, 0, matGold, 12, g);
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.55, 10), matGold);
      spire.position.set(0, 4.25, 0); g.add(spire);
      // arms resting on a club planted in front
      for (const s of [-1, 1]) {
        const a = cyl(0.09, 0.1, 0.9, s * 0.42, 2.3, 0.12, skin, 8, g);
        a.rotation.z = s * 0.25; a.rotation.x = -0.35;
      }
      cyl(0.07, 0.12, 2.2, 0, 1.85, 0.42, matGold, 10, g);
      for (const o of g.children.slice(2)) o.visible = false;   // (v21.16: the giant built of cylinders is never drawn — the plinth waits for the scan)
      solids.push(hid(box(1.3, 0.7, 1.3, x, 0.35, z, matWhite, world, false)));
      /* v16.6: Chad's Thao Wessuwan scan (tools/prepwess.mjs) takes the
         giant's place on the same plinth, the same height to the spire tip
         (3.75 m over the gold), facing the same way; the primitive giant is
         drawn until the scan has landed (v4.7), the plinth stays */
      const giant = g.children.slice(2);
      parseOnce(key).then(gltf => {
        if (!alive) return;
        const m = gltf.scene.clone(true);
        const bb = new THREE.Box3().setFromObject(m), k = 3.75 / (bb.max.y - bb.min.y);
        m.scale.setScalar(k); m.position.y = 0.77 - bb.min.y * k;
        m.traverse(o => { if (o.isMesh) { o.castShadow = !LOW; o.receiveShadow = true; } });
        g.add(m);
        for (const o of giant) o.visible = false;
      }).catch(err => { console.warn(key + ' failed to load', err); ctx.loadFail && ctx.loadFail(key, err); });
    }

