  function build(ctx) {
    const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, plantTrees,
            assetBytes, rescueTextures, redoShadows,
            cnv, makeSoftDot, makeGrass, makeConcrete,
            makeHellNote, getState, startDecision, worldSfx, soundOff, warmSounds, HEAD_RE } = ctx;

    const SHRINE = new THREE.Vector3(DATA.shrine.x, 0, DATA.shrine.z);
    const owned = [];
    let alive = true;

    /* ------------------------------------------------------------- the map */
    const R = { x: 6.0, z: 4.0, h: 3.0, wall: 0.16 };
    const DOOR_IN = { x: 0, w: 1.0, h: 2.1 };                 // v9.1: the wall is solid; this is kept as the landmark the −z dressing is placed from
    const DOOR_WC = { x: -3.3, w: 0.9, h: 2.05 };              // the toilet-block door, +z wall
    const OPEN = { z0: -1.2, z1: 1.2, h: 2.2 };                // the balcony opening, +x wall
    const BLOCK = { x0: -6.0, x1: -0.5, z0: 4.0, z1: 7.5 };    // the shower block
    const BALC = { x0: 6.0, x1: 8.4, z0: -6.0, z1: 6.0, line: 7.6, parapet: 1.0 };
    const SQUARE = { x0: 8.4, x1: 46, z0: -25, z1: 25 };
    /* v9.2 · WHERE THE FALL-IN HAPPENS. Chad picked the distance: "go with
       x14". The line is 5.6 m past the balcony's edge and 19 m short of the
       other block; the two seniors stand in front of it, facing back down it
       at the section and at the bunk they all came out of. `slot` is the
       spacing of a single rank — eight men across 8.4 m. */
    const SQ = { line: 14.0, sgt: 18.8, enc: 17.6, slot: 1.2 };
    const BED = { len: 1.9, wid: 0.9, low: 0.55, high: 1.55, post: 1.9 };
    const ROW_X = [-4.6, 4.6], ROW_Z = [-3.0, -1.5, 0, 1.5, 3.0];
    /* v7.4: THE BALCONY-SIDE ROW IS NOT THE WALL-SIDE ROW. The +x wall
       carries the door to the balcony, and until now a bed and two lockers
       stood across it: the fall-in line was UNREACHABLE ON FOOT. Measured on
       the shipped build, the furthest a player could walk was x 5.74 and the
       line is at 7.25 — 4274 walkable cells out there, none of them reached.
       A bunk with a door in it has a GANGWAY to that door. The +x row is
       four beds and two lockers, all clear of z ±1.10, so 2.2 m of open
       floor leads from the middle aisle straight out onto the balcony. The
       −x row (and HIS bed, at −4.6, 3.0) is untouched. */
    const ROW_Z_BALC = [-3.35, -2.2, 2.2, 3.35];
    const LOCK_Z = [-2.25, -0.75, 0.75, 2.25], LOCK_Z_BALC = [-1.5, 1.5];
    const bedZs  = rx => (rx < 0 ? ROW_Z : ROW_Z_BALC);
    const lockZs = rx => (rx < 0 ? LOCK_Z : LOCK_Z_BALC);
    const HIS = { x: -4.6, z: 3.0 };

    /* ----------------------------------------------------------- textures */
    const cTex = makeConcrete();
    const grassTex = makeGrass();
    const noteTex = makeHellNote();            // the contract wants one; nothing here uses it
    const dotTex = makeSoftDot('rgba(255,244,220,0.9)', 'rgba(255,244,220,0)');

    const wallMap = cTex.map.clone(); wallMap.needsUpdate = true;
    wallMap.repeat.set(4.0, 1.5);
    const tileTex = makeTiles(THREE, cnv);
    const tarmacTex = makeTarmac(THREE, cnv);
    const boardTex = makeBoard(THREE, cnv);
    const clock = makeClock(THREE, cnv);       // { tex, set(text) }
    const terrazzoTex = makeTerrazzo(THREE, cnv);

    const matWall = new THREE.MeshStandardMaterial({ map: wallMap, color: 0xd9d1bc, roughness: 0.96 });
    const matCeil = new THREE.MeshStandardMaterial({ color: 0xd6d2c8, roughness: 0.99 });
    const matFloor = new THREE.MeshStandardMaterial({ map: terrazzoTex, roughness: 0.55, metalness: 0.02 });
    const matTile = new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.35, metalness: 0.04 });
    const matTileFloor = new THREE.MeshStandardMaterial({ map: tileTex.clone(), color: 0xb9bcb8, roughness: 0.5 });
    matTileFloor.map.needsUpdate = true; matTileFloor.map.repeat.set(8, 6);
    const matTarmac = new THREE.MeshStandardMaterial({ map: tarmacTex, roughness: 0.95 });
    const matGrass = new THREE.MeshStandardMaterial({ map: grassTex.map, roughnessMap: grassTex.rough, color: 0x9fb37a, roughness: 1 });
    const matMetal = new THREE.MeshStandardMaterial({ color: 0x5a6068, roughness: 0.45, metalness: 0.75 });
    const matLocker = new THREE.MeshStandardMaterial({ color: 0x8a8f8a, roughness: 0.6, metalness: 0.5 });
    const matMattress = new THREE.MeshStandardMaterial({ color: 0x2f4a3c, roughness: 0.95 });
    const matBlanket = new THREE.MeshStandardMaterial({ color: 0x3a5a48, roughness: 0.98 });
    const matPillow = new THREE.MeshStandardMaterial({ color: 0xe8e2d2, roughness: 0.95 });
    const matBlade = new THREE.MeshStandardMaterial({ color: 0xe0dccf, roughness: 0.7 });
    const matTube = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff6e6, emissiveIntensity: 1.6, roughness: 0.4 });
    const matBoard = new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.9 });
    /* v7.9: the dial is a lit object, not a lamp — the map lights normally
       and a low emissive copy of it keeps the face readable after lights
       out without turning a wall clock into a light source. */
    const matClock = new THREE.MeshStandardMaterial({ map: clock.tex, emissiveMap: clock.tex,
      emissive: 0xffffff, emissiveIntensity: 0.30, roughness: 0.85, transparent: true, fog: false });
    const matLine = new THREE.MeshStandardMaterial({ color: 0xe6c53a, roughness: 0.8 });
    const matWhite = new THREE.MeshStandardMaterial({ color: 0xe8e8e2, roughness: 0.85 });
    const matDrain = new THREE.MeshStandardMaterial({ color: 0x1a1c1e, roughness: 0.4, metalness: 0.6 });
    const matDoor = new THREE.MeshStandardMaterial({ color: 0x6f7a72, roughness: 0.7 });
    const matProxy = new THREE.MeshStandardMaterial({ color: 0x3b4238, roughness: 0.9 });

    const world = new THREE.Group();
    scene.add(world);

    /* ---------------------------------------------------------- the shell */
    const walls = [];
    function wall(w, h, d, x, y, z, mat = matWall) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = !LOW; m.receiveShadow = true;
      world.add(m); walls.push(m);
      return m;
    }
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(R.x * 2, R.z * 2), matFloor);
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
    world.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(R.x * 2 + 0.4, R.z * 2), matCeil);
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, R.h, 0);
    world.add(ceil);

    /* −z wall, SOLID (v9.1). Chad: "remove the dark red corridor and the
       corridor interaction since it looks useless and pointless. Make that a
       normal wall and fill it up." It was a doorway into a dark box with a
       hotspot that said "The corridor. Not tonight." and did nothing — a way
       out the chapter never lets you take, which is exactly what makes it
       read as pointless rather than as atmosphere. The doorway, the box, its
       doormat floor and the `out` hotspot are all gone; the wall runs the
       full width, so `blockers()` boxes one wall instead of three and the
       8 cm floor gap the doormat was covering cannot exist. The bunk's own
       fittings against it — the extinguisher, the bin, the notice board —
       stay where they were, and it is dressed below so a blank 12 m² of
       wall does not read as a missing room. */
    {
      const z = -R.z - R.wall / 2;
      wall(R.x * 2, R.h, R.wall, 0, R.h / 2, z);
    }
    // +z wall with the toilet-block door
    {
      const z = R.z + R.wall / 2, l = DOOR_WC.x - DOOR_WC.w / 2, r = DOOR_WC.x + DOOR_WC.w / 2;
      wall(l + R.x, R.h, R.wall, (-R.x + l) / 2, R.h / 2, z);
      wall(R.x - r, R.h, R.wall, (r + R.x) / 2, R.h / 2, z);
      wall(DOOR_WC.w, R.h - DOOR_WC.h, R.wall, DOOR_WC.x, (R.h + DOOR_WC.h) / 2, z);
    }
    // −x wall, solid
    wall(R.wall, R.h, R.z * 2, -R.x - R.wall / 2, R.h / 2, 0);
    // +x wall with the balcony opening (a lintel above it)
    {
      const x = R.x + R.wall / 2;
      wall(R.wall, R.h, OPEN.z0 + R.z, x, R.h / 2, (-R.z + OPEN.z0) / 2);
      wall(R.wall, R.h, R.z - OPEN.z1, x, R.h / 2, (OPEN.z1 + R.z) / 2);
      wall(R.wall, R.h - OPEN.h, OPEN.z1 - OPEN.z0, x, (R.h + OPEN.h) / 2, (OPEN.z0 + OPEN.z1) / 2);
    }

    /* the toilet-block door leaf, hinged on the −x side, swinging INTO the
       block (+z). A named swing contract, the v4.6 lesson.

       v9.1 (Chad): "can you also make the toilet door open the other way? It
       is colliding with the bed, and also affects the check the toilet
       cutscene." He was right and the comment above was WRONG — a POSITIVE
       rotation about y takes the leaf's +x arm toward −z, which is the BUNK,
       not the block. Measured on the shipped v9.0 build, the open leaf ran
       from its hinge at (−3.750, 4.080) to (−3.686, 3.182); his bed's frame
       spans x −5.55…−3.65 and z 2.55…3.45, so the last 27 cm of the door
       stood inside the bed. The angles are negative now, which swings it the
       other way — into the block, where the nearest thing is a cubicle
       partition 2.4 m further on — and AJAR goes with it, so the film's
       almost-shut door and scene A's swing are one motion in one direction
       rather than a door that opens through its own frame. */
    const doorPivot = new THREE.Group();
    doorPivot.position.set(DOOR_WC.x - DOOR_WC.w / 2, 0, R.z + R.wall / 2);
    world.add(doorPivot);
    const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(DOOR_WC.w, DOOR_WC.h, 0.05), matDoor);
    doorLeaf.position.set(DOOR_WC.w / 2, DOOR_WC.h / 2, 0);
    doorLeaf.castShadow = !LOW; doorLeaf.receiveShadow = true;
    doorPivot.add(doorLeaf); if (ctx.props) ctx.props.swap(doorLeaf, 'leaf', { kind: 'louvre', paint: { leaf: matDoor } });      // (v35.0, seam 128)
    const DOOR_SHUT = 0, DOOR_AJAR = -0.35, DOOR_OPEN = -1.5;    // rotation.y, NEGATIVE swings into the block (measured, v9.1)
    /* v8.9 (Chad): "the toilet is very buggy. When i go in, i cannot find my
       way out. Why not just keep the toilet door open at all times so i can
       freely walk in and out without interacting with the toilet door?"
       The block was never sealed — measured at v7.5, every cell of it
       reachable, and `walktest` has asserted it since — so what trapped him
       was not collision but the LEAF: at 0.35 rad it hung across most of a
       0.9 m opening in an unlit block, and a doorway you cannot see is a
       wall. It stands fully open in play now (`DOOR_PLAY`), and the hotspot
       that used to swing it and step the player through is gone with it.
       The two cutscene beats that move the door are untouched: the film
       shuts it to AJAR at step(0) and scene A swings it open on `dooropen2`,
       both of which set the angle themselves. */
    const DOOR_PLAY = DOOR_OPEN;
    doorPivot.rotation.y = DOOR_PLAY;

    /* ------------------------------------------------------------ the beds */
    const beds = [];                 // { x, z, group, low, high, his, sleeperAt }
    const bedGeo = {
      post: new THREE.BoxGeometry(0.05, BED.post, 0.05),
      rail: new THREE.BoxGeometry(BED.len, 0.05, 0.05),
      railEnd: new THREE.BoxGeometry(0.05, 0.05, BED.wid),
      mat: new THREE.BoxGeometry(BED.len - 0.04, 0.14, BED.wid - 0.04),
      pillow: new THREE.BoxGeometry(0.42, 0.09, 0.62),
      blanketFold: new THREE.BoxGeometry(0.50, 0.12, 0.62),
      /* v7.2: the blanket over a SLEEPER covers him from the chest to the
         foot of the bed at a body's height — the flat slab it was lay
         hidden under the statue, and eight men slept uncovered */
      blanketOn: new THREE.BoxGeometry(BED.len - 0.62, 0.20, BED.wid - 0.06),
      sheet: new THREE.BoxGeometry(BED.len - 0.16, 0.012, BED.wid - 0.12),
      mesh: new THREE.PlaneGeometry(BED.len - 0.06, BED.wid - 0.06)
    };
    const meshTex = makeMesh(THREE, cnv);
    /* v9.0: painted at about half what it should read at, because the
       renderer is ACESFilmic at exposure 1.42 (v8.9's law). Against the
       model's olive mattress the old 0xe9e6dc came out as a sheet of light. */
    const matSheet = new THREE.MeshStandardMaterial({ color: 0xc2beb3, roughness: 0.92 });
    const matMesh = new THREE.MeshStandardMaterial({ map: meshTex, transparent: true, alphaTest: 0.35,
      color: 0x9aa0a8, roughness: 0.5, metalness: 0.6, side: THREE.DoubleSide });
    function mkBed(x, z, headTowardWall) {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      world.add(g);
      const hx = BED.len / 2, hz = BED.wid / 2;
      for (const [px, pz] of [[-hx, -hz], [hx, -hz], [-hx, hz], [hx, hz]]) {
        const p = new THREE.Mesh(bedGeo.post, matMetal); p.position.set(px, BED.post / 2, pz); p.castShadow = !LOW; g.add(p);
      }
      const decks = {};
      for (const [name, y] of [['low', BED.low], ['high', BED.high]]) {
        for (const pz of [-hz, hz]) { const r = new THREE.Mesh(bedGeo.rail, matMetal); r.position.set(0, y - 0.1, pz); g.add(r); }
        for (const px of [-hx, hx]) { const r = new THREE.Mesh(bedGeo.railEnd, matMetal); r.position.set(px, y - 0.1, 0); g.add(r); }
        const m = new THREE.Mesh(bedGeo.mat, matMattress); m.position.set(0, y - 0.07, 0);
        m.castShadow = !LOW; m.receiveShadow = true; g.add(m);
        // v7.2: the bedsheet on the mattress (one of the standby bed's eight items, never seen before)
        const sh = new THREE.Mesh(bedGeo.sheet, matSheet); sh.position.set(0, y + 0.006, 0); sh.receiveShadow = true; g.add(sh);
        // and the wire mesh under the top deck — what the film's last shot and two scenes look up at
        if (name === 'high') {
          const wm = new THREE.Mesh(bedGeo.mesh, matMesh); wm.rotation.x = Math.PI / 2; wm.position.set(0, y - 0.155, 0); g.add(wm);
          decks.highMesh = wm;
        }
        // the pillow at the wall end
        const pw = new THREE.Mesh(bedGeo.pillow, matPillow);
        pw.position.set(headTowardWall * (hx - 0.28), y + 0.045, 0); g.add(pw);
        // a blanket folded at the foot (the standby bed's shape)
        const bl = new THREE.Mesh(bedGeo.blanketFold, matBlanket);
        bl.position.set(-headTowardWall * (hx - 0.32), y + 0.06, 0); g.add(bl);
        // and one pulled over a sleeper, hidden by day
        const on = new THREE.Mesh(bedGeo.blanketOn, matBlanket);
        on.position.set(-headTowardWall * 0.29, y + 0.115, 0); on.visible = false; on.castShadow = !LOW; g.add(on);
        decks[name] = { mattress: m, pillow: pw, fold: bl, on, y };
      }
      // v13.0: the boots under each bed are gone at Chad's ask
      const b = { x, z, group: g, low: decks.low, high: decks.high, head: headTowardWall,
                  mesh: decks.highMesh, his: (x === HIS.x && z === HIS.z) };
      /* THE PARTS CHAD'S MODEL SUPERSEDES, named here where they are made
         rather than found later by a traverse.

         v9.0 hid the frame, the mattresses and the pillows and LEFT the
         bedding standing — and v9.1 is Chad looking at the result: "why is
         the old bed/mattress/pillow colliding and floating above the new 3d
         bed model? Remove the old ones." Photographed from his own eye at
         the foot of bed one, he is right: the primitive BEDSHEET is a pale
         slab 1.2 cm proud of an olive mattress that already has its own
         cover, the folded blanket is a green box standing on the guard rail
         at the end nearest the lens, and the WIRE BASE is a plane hanging
         1.5 cm under a mattress whose frame carries its own. All three are
         things the model brings, drawn twice.

         v9.2 takes the LAST piece of it — Chad: "why are there still green
         blocks floating on some of the beds?" The blanket pulled over a
         sleeper is a 1.28 x 0.20 x 0.84 BOX in blanket green, and measured on
         the shipped build its underside sat 1.6 cm clear of the model's
         mattress on exactly the four beds a breathing rig sleeps in — "some
         of the beds", precisely. A box floating over a man is not a blanket,
         and the sleeping models are clothed figures that read perfectly well
         without one, so it goes the way the sheet and the fold went.

         What stays is what the model does NOT carry and what does not pretend
         to be cloth: the BOOTS under the bed.

         The meshes are HIDDEN, never removed — `blockers()` boxes
         `low.mattress` and the bed's tap test raycasts it, and three.js does
         both to an invisible mesh exactly as it does to a visible one
         (checked, not assumed). They are the proxies the room is built on. */
      b.supersede = [...g.children.filter(o => o.geometry === bedGeo.post
                       || o.geometry === bedGeo.rail || o.geometry === bedGeo.railEnd
                       || o.geometry === bedGeo.mat || o.geometry === bedGeo.pillow
                       || o.geometry === bedGeo.sheet || o.geometry === bedGeo.blanketFold
                       || o.geometry === bedGeo.mesh || o.geometry === bedGeo.blanketOn)];
      /* v9.2: WHERE A MAN LIES. Everything that rests on the bottom bunk is
         placed from `deckTop` rather than from `BED.low`, and the bunk loader
         MEASURES that off Chad's model when it lands. The two are 1 mm apart
         by construction — what actually floated a sleeper was the `+ 0.02`
         each placement carried, which put every man in this room 2.0 cm off
         his mattress (measured, all eight). A thing registers itself with the
         offset it wants from the deck, and `settle()` re-places it, because
         the bunk model and the two sleeper files land in whatever order the
         network gives them. */
      b.deckTop = BED.low;
      b.restOn = [];
      beds.push(b);
      return b;
    }
    for (const rx of ROW_X) for (const rz of bedZs(rx)) mkBed(rx, rz, rx < 0 ? -1 : 1);
    const hisBed = beds.find(b => b.his);
    /* v9.2: everything that LIES on a bottom bunk registers itself here with
       the offset it wants from the deck, and this puts it there. It is called
       twice for the same man in the ordinary case — once when his own file
       lands, once when the bunk model lands and the deck is measured — and
       the order of those two is whatever the network gives, which is exactly
       why the offset is stored rather than baked into a position. */
    function restOnDeck(b, obj, dy) { b.restOn.push({ obj, dy }); obj.position.y = b.deckTop + dy; }
    function settleBed(b) { for (const r of b.restOn) r.obj.position.y = (r.lie && b.lieTop || b.deckTop) + r.dy; }
    /* (v35.0) WHERE A BACK LIES. Chad, three times: "the bunkmates are still floating on top of the bed". He was right and the measure was wrong: the box of the bunk's lower
       deck tops out at its own PILLOW, 17 cm above the mattress, so every man, and the shade painted under him, was laid at the pillow's height. The mattress is read by a ray
       down its middle now; a man sinks 3 cm into it, as v9.3 meant, lies LIE_DOWN further down the bed, so that the pillow is under his head and not in his shoulder, and his back
       bends up to it, a little at each joint. */
    const LIE_SINK = 0.03, LIE_DOWN = 0.09;
    let lieDeck = 0;
    function lieOn(b, obj, dy) { b.restOn.push({ obj, dy, lie: true }); obj.position.y = (b.lieTop || b.deckTop) + dy; }
    function lieMeasure(b, m) {
      if (!lieDeck) { const at = b.group.getWorldPosition(new THREE.Vector3()); at.y = 1.1; const hit = new THREE.Raycaster(at, new THREE.Vector3(0, -1, 0)).intersectObject(m, true)[0]; lieDeck = hit && hit.point.y > 0.2 && hit.point.y <= b.deckTop ? hit.point.y : b.deckTop - 0.168; }
      b.lieTop = lieDeck;
    }
    const PROP = [[/Spine$/, 3.5], [/Spine1$/, 4], [/Spine2$/, 5], [/Neck$/, 7], [/Head$/, -5], [/UpLeg$/, 0]].map(([re, d]) => [re, d * Math.PI / 180]);
    const _pa = new THREE.Vector3(), _pz = new THREE.Vector3(), _px = new THREE.Vector3(), _pq = new THREE.Quaternion(), _pr = new THREE.Quaternion();
    /* after his take has moved him; and the joints put back as the take left them before it moves him again (an unchanged joint is not written, and the bend would add up) */
    function propOff(rig) { if (rig.prop) for (const p of rig.prop) p.b.quaternion.copy(p.q); }
    function propUp(rig) {
      if (!rig.prop) { rig.prop = []; rig.group.traverse(o => { if (o.isBone) for (const [re, a] of PROP) if (re.test(o.name)) rig.prop.push({ b: o, a, q: new THREE.Quaternion() }); }); }
      _pz.set(0, 0, 1).applyQuaternion(rig.group.getWorldQuaternion(_pq)); _px.set(1, 0, 0).applyQuaternion(_pq);   // across him, and along him; his head is toward the group's own +x
      for (const p of rig.prop) {
        p.q.copy(p.b.quaternion); const a = p.a || -(rig.turned || 0); if (!a) continue;     // `turned`: how far a scene has rolled him over; his legs stay down on the mattress
        p.b.parent.getWorldQuaternion(_pq).invert(); p.b.quaternion.premultiply(_pr.setFromAxisAngle(_pa.copy(p.a ? _pz : _px).applyQuaternion(_pq), a));
      }
    }

    /* ---- WHY A SLEEPER MEASURES PERFECT AND STILL LOOKS LIKE HE FLOATS

       Chad, twice: "the bunkmates are still floating on top of the bed."
       Measured on the shipped build, every one of the eight has his lowest
       skinned vertex at y 0.548-0.549 against a mattress top of 0.550 — ON
       it, to a millimetre, each on his own bed. The numbers were never going
       to find this, and two releases of re-measuring the same way is the
       tell that the measure is the wrong one.

       What he is seeing is the absence of a CONTACT SHADOW. Every rig in
       this chapter is built `castShadow = !LOW`, and `LOW = IS_PHONE` —
       so on the only device Chad plays on, nothing under a sleeping man is
       darkened at all, and a body touching a surface with no shadow under it
       reads as hovering over it. It is the oldest cue in the book and the
       one the phone throws away.

       Two fixes, neither of which costs a light:
         SLEEP_SINK  a body SINKS into a mattress. Resting exactly on the
                     undeformed surface is geometrically right and looks
                     wrong; 3.5 cm of penetration is what a shoulder does to
                     a bunk mattress and it removes the hairline of daylight.
         sleepShade  a painted soft ellipse laid on the mattress under him,
                     sized from his own world box. A drawn shadow, so it is
                     there on LOW exactly as on desktop. */
    const SLEEP_SINK = 0.085;   // v9.6, Chad's third ask on this: 0.035 (v9.3) -> 0.060 (v9.4) -> 0.085
    let shadeTex = null;
    /* One soft ellipse per sleeper, laid on the mattress and sized from HIS
       OWN world box once he is placed — so it fits the man rather than a
       guess, and a curled sleeper gets a shorter patch than a flat one. */
    function sleepShade(parent, obj, bed) {
      if (!shadeTex) {
        shadeTex = paint(128, (ctx, S) => {
          const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
          g.addColorStop(0, 'rgba(0,0,0,0.85)');
          g.addColorStop(0.5, 'rgba(0,0,0,0.42)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
        });
        filmTex.push(shadeTex);
      }
      obj.updateWorldMatrix(true, true);
      /* MEASURED FROM THE POSED SKIN, never from Box3.setFromObject: on a
         SkinnedMesh that reports the BIND pose, and this rig's bind pose is a
         Mixamo T-POSE STANDING UP. The first version of this used
         setFromObject and put every rig's shadow a metre off the bed, sized
         to a standing man — the v5.21/v8.4 law, met a third time. A statue
         has no skin, so for it the box IS the body. */
      const bb = new THREE.Box3();
      let skinned = false;
      const vv = new THREE.Vector3();
      obj.traverse(o => {
        if (!o.isSkinnedMesh) return;
        skinned = true;
        const pa = o.geometry.attributes.position;
        for (let k = 0; k < pa.count; k += 7) {
          o.getVertexPosition(k, vv); vv.applyMatrix4(o.matrixWorld); bb.expandByPoint(vv);
        }
      });
      if (!skinned) bb.setFromObject(obj);
      const w = Math.max(0.5, bb.max.x - bb.min.x) * 1.06;
      const d = Math.max(0.4, bb.max.z - bb.min.z) * 1.30;
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(w, d),
        new THREE.MeshBasicMaterial({ map: shadeTex, transparent: true, opacity: 0.62,
                                      depthWrite: false })); 
      sh.rotation.x = -Math.PI / 2;
      sh.position.set((bb.min.x + bb.max.x) / 2, 0, (bb.min.z + bb.max.z) / 2);
      sh.renderOrder = 2;
      parent.add(sh);
      /* ON THE SETTLE LIST, not at a height copied once: Chad's bunk model
         arrives long after build() and `settleBed` re-seats everything that
         rests on that deck. A shadow left at the old deckTop would hang in
         the air the moment the real mattress landed — the v9.2 trap, one
         object later. */
      lieOn(bed, sh, 0.004);
      return sh;
    }

