  /* ================================================================ THE WORLD'S PLAN (WORLD, the tracker's M5; the plan's 3,
     5, 8 and 10). Read before build(): the numbers the chapter's data and every other part take from the places.
     TODO-WORLD: TODAY A STAND-IN of plain shells (WORDS, M1), so the play and the films have somewhere to stand; WORLD
     replaces every piece of it with the café itself (masters/v30.0/WORLD.md will write every number out).
     TWO POCKET WORLDS, each past the lens's far plane (160 m) from the other (v8.9):
       THE CAFÉ at the origin: a shophouse unit, its glass front on +z (z 3.0) onto the five-foot way (z 3.0..5.0), the
                 road beyond (z 5.5..13.5) and the row opposite (its front at z 14); its back wall at z -4.0, the back door
                 to the back lane (z -4.0..-7.0) at its +x end; the bus stop down the road at x 36 (ending D)
       THAILAND 300 m along +x: Grandmaster Pho's small teak room at night, one warm lamp, an altar soft behind him (no
                 sacred figure guessed: none is drawn), the garden dark through a window (the plan's 10) */
  const HX = 300.0;                                    // Thailand's pocket: Grandmaster Pho's room's middle on x
  const WORLD_AT = {
    stand: { x: 1.6, z: -0.2, ry: -1.09 },             // where he stands as play begins: by the one table, looking at Darren on the bench
    table: { x: 2.3, z: -1.0 }                         // the one table still down (the cups, the amulet set down): the decision's anchor
  };
  Object.assign(DATA.spawn, { x: WORLD_AT.stand.x, z: WORLD_AT.stand.z, rot: WORLD_AT.stand.ry });
  Object.assign(DATA.shrine, { x: WORLD_AT.table.x, z: WORLD_AT.table.z });
  Object.assign(DATA.ghostHome, { x: WORLD_AT.table.x, z: WORLD_AT.table.z });
  Object.assign(DATA.bounds, { minX: -8.0, maxX: HX + 4.0, minZ: -7.5, maxZ: 6.0 });

  function build(ctx) {
    /* ================================================================ THE MACHINERY, COPIED (masters/v30.0/assemble.py
       pins episode 5 chapter 1's file by its sha1; chapters are copied, not bundled: v6.11). Its build's head: the engine's
       kit taken from ctx, the TDZ law's declarations, the speed-ups' switches (v26.11), the small helpers */
//@@COPY 481-623 :: const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,

    /* ================================================================ THE PLACES (TODO-WORLD: the stand-in; units metres,
       y up; a Mixamo body at a turn of 0 faces +z, the lens at 0 looks -z)
       THE CAFÉ: inside x -3.5..3.5, z -4.0..3.0, the ceiling 3.2; the counter along the back wall's -x half (its front at
         z -2.6, its top 1.0), the till and the owner's shelf at its +x end, the tap behind it; the bench seat along the +x
         wall (its seat 0.45 high), the one table still down in front of it with a chair across; the glass front with its
         door at x 2.4..3.3; the back door at x 2.4..3.3 in the back wall; the wall clock over the bench on the back wall
       THAILAND: x HX-1.8..HX+1.8, z -1.8..1.8, the ceiling 2.6; Grandmaster Pho on his cushion at (HX, -0.8) facing +z */
    const CAFE_IN = { x0: -3.5, x1: 3.5, z0: -4.0, z1: 3.0, ceil: 3.2 };
    const COUNTER = { x0: -3.4, x1: -0.6, z0: -3.4, z1: -2.6, top: 1.0 };
    const BENCH = { x0: 2.95, x1: 3.5, z0: -2.6, z1: 0.6, seat: 0.45 };
    const TABLE = { x: WORLD_AT.table.x, z: WORLD_AT.table.z, top: 0.74, r: 0.38 };
    const DOOR_FRONT = { x0: 2.4, x1: 3.3 }, DOOR_BACK = { x0: 2.4, x1: 3.3 };
    const STREET = { z0: 3.0, way: 5.0, kerb: 5.5, road: [5.5, 13.5], across: 14.0, x0: -60, x1: 60 };
    const LANE = { x0: -3.5, x1: 6.0, z0: -7.0, z1: -4.0 };
    const BUS = { x: 36.0, z: 4.6 };
    const THAIRM = { x0: HX - 1.8, x1: HX + 1.8, z0: -1.8, z1: 1.8, ceil: 2.6 };
    const EYE = 1.62;
    const world = new THREE.Group(); world.name = 'e5c2'; scene.add(world);
    const solids = [];
    const matProxy = M({ color: 0x8d7a66, roughness: 0.9 });
    /* a thing he cannot walk through: a box, never drawn (collision is a column from the floor: v5.03) */
    const solidBox = (w, h, d, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matProxy);
      m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; world.add(m); solids.push(m); return m;
    };
    /* a solid by its two corners on the floor */
    const solidXZ = (x0, z0, x1, z1, h = 2.2) => solidBox(Math.abs(x1 - x0), h, Math.abs(z1 - z0), (x0 + x1) / 2, h / 2, (z0 + z1) / 2);

    /* ------------------------------------------------- one parse per asset, many of one, a model stood (chapter 3's own,
       as episode 4 and episode 5 chapter 1 copied them), and the merged pieces of what never moves */
//@@COPY 678-1055 :: function parseOnce(key) {

    /* ================================================================ THE PEOPLE: chapter 3's machinery, as episode 4 copied
       it and mended it and episode 5 chapter 1 carries it (one skeleton and several skins a person, the takes at weights, the
       films' poses by the clock, the feet set down by their own lowest contact, the head's and the shoulders' restraint, the
       levels by the lens, a Meshy rig's spine read as a Mixamo rig's), and its posture laws for a body sat or stood up
       straight. Every one of its laws was learned on those chapters' bodies; see its own notes. The one change
       (assemble.py EDITS): the bodies drawn without mipmaps are this chapter's (p52) and the stand-ins' as their own
       chapters drew them. */
//@@COPY 1064-3188 :: /* ================================================================ THE PEOPLE (the plan's §3.3, §6.1; the tracker's §5)

    /* ---------------------------------------------- the ground: the café, its street and the back lane are one level (the
       five-foot way's step is TODO-WORLD), and Thailand's room another, each floor at y 0 (the walk test floods them) */
    function flatGround(x, z) { return 0; }

    /* ================================================================ THE STAND-IN SHELLS (TODO-WORLD: every piece here goes
       when the café is built; painted plain, never a figure). Floors, walls with their openings, the glass front, the
       counter, the bench, the table, the street and the row opposite as slabs, the back lane, Thailand's room */
    const things = {};
    const cafeG = new THREE.Group(); cafeG.name = 'the café (stand-in)'; world.add(cafeG);
    const thaiG = new THREE.Group(); thaiG.name = 'Thailand (stand-in)'; world.add(thaiG);
    const mFloor = M({ color: 0x5a4a3e, roughness: 0.85 }), mWall = M({ color: 0xb8ad9c, roughness: 0.9 }), mCeil = M({ color: 0x9a9286, roughness: 0.95 });
    const mWood = M({ color: 0x6e5038, roughness: 0.7 }), mTop = M({ color: 0x3a3430, roughness: 0.5 }), mSeat = M({ color: 0x5c3a30, roughness: 0.8 });
    const mRoad = M({ color: 0x2a2a2e, roughness: 0.95 }), mWay = M({ color: 0x77706a, roughness: 0.9 }), mRow = M({ color: 0x6a6460, roughness: 0.9 });
    const mGlass = M({ color: 0x9fb8c8, roughness: 0.1, transparent: true, opacity: 0.18, depthWrite: false });
    const mTeak = M({ color: 0x5a3a22, roughness: 0.75 }), mWhite = M({ color: 0xe8e4da, roughness: 0.8 }), mGold = M({ color: 0xc8a24a, roughness: 0.45, metalness: 0.6 });
    const mLamp = B({ color: 0xffd9a0 });
    function slab(g, mat, w, h, d, x, y, z, ry = 0) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); owned.push(m.geometry); return m;
    }
    /* the café's room */
    { const C = CAFE_IN, w = C.x1 - C.x0, d = C.z1 - C.z0, cx = (C.x0 + C.x1) / 2, cz = (C.z0 + C.z1) / 2;
      slab(cafeG, mFloor, w, 0.04, d, cx, -0.02, cz);
      slab(cafeG, mCeil, w, 0.04, d, cx, C.ceil + 0.02, cz);
      slab(cafeG, mWall, 0.1, C.ceil, d, C.x0 - 0.05, C.ceil / 2, cz); solidXZ(C.x0 - 0.2, C.z0, C.x0, C.z1);
      slab(cafeG, mWall, 0.1, C.ceil, d, C.x1 + 0.05, C.ceil / 2, cz); solidXZ(C.x1, C.z0, C.x1 + 0.2, C.z1);
      /* the back wall, the back door's gap at its +x end */
      slab(cafeG, mWall, DOOR_BACK.x0 - C.x0, C.ceil, 0.1, (C.x0 + DOOR_BACK.x0) / 2, C.ceil / 2, C.z0 - 0.05); solidXZ(C.x0, C.z0 - 0.2, DOOR_BACK.x0, C.z0);
      slab(cafeG, mWall, C.x1 - DOOR_BACK.x1, C.ceil, 0.1, (C.x1 + DOOR_BACK.x1) / 2, C.ceil / 2, C.z0 - 0.05); solidXZ(DOOR_BACK.x1, C.z0 - 0.2, C.x1, C.z0);
      slab(cafeG, mWall, DOOR_BACK.x1 - DOOR_BACK.x0, C.ceil - 2.1, 0.1, (DOOR_BACK.x0 + DOOR_BACK.x1) / 2, 2.1 + (C.ceil - 2.1) / 2, C.z0 - 0.05);
      things.backDoorSolid = solidXZ(DOOR_BACK.x0, C.z0 - 0.2, DOOR_BACK.x1, C.z0);   // (shut: the back lane is ending C's, opened by its film)
      /* the glass front, its door's gap at +x */
      slab(cafeG, mGlass, DOOR_FRONT.x0 - C.x0, C.ceil, 0.02, (C.x0 + DOOR_FRONT.x0) / 2, C.ceil / 2, C.z1); solidXZ(C.x0, C.z1, DOOR_FRONT.x0, C.z1 + 0.2);
      slab(cafeG, mGlass, C.x1 - DOOR_FRONT.x1, C.ceil, 0.02, (C.x1 + DOOR_FRONT.x1) / 2, C.ceil / 2, C.z1); solidXZ(DOOR_FRONT.x1, C.z1, C.x1, C.z1 + 0.2);
      things.frontDoorSolid = solidXZ(DOOR_FRONT.x0, C.z1, DOOR_FRONT.x1, C.z1 + 0.2);   // (shut after closing: the films open it)
    }
    /* the counter, its till and the shelf beside it; the tap behind it */
    { const K = COUNTER;
      slab(cafeG, mWood, K.x1 - K.x0, K.top, K.z1 - K.z0, (K.x0 + K.x1) / 2, K.top / 2, (K.z0 + K.z1) / 2); solidXZ(K.x0, K.z0, K.x1, K.z1, K.top);
      things.till = slab(cafeG, mTop, 0.36, 0.2, 0.3, K.x1 - 0.35, K.top + 0.1, (K.z0 + K.z1) / 2);
      things.shelf = slab(cafeG, mWood, 0.5, 0.04, 0.22, K.x1 - 0.3, 1.55, CAFE_IN.z0 + 0.12);
      things.tap = slab(cafeG, mTop, 0.06, 0.25, 0.06, -2.6, K.top + 0.12, CAFE_IN.z0 + 0.25); }
    /* the bench seat along the +x wall, the one table still down before it, his chair across */
    { const Bn = BENCH;
      slab(cafeG, mSeat, Bn.x1 - Bn.x0, Bn.seat, Bn.z1 - Bn.z0, (Bn.x0 + Bn.x1) / 2, Bn.seat / 2, (Bn.z0 + Bn.z1) / 2); solidXZ(Bn.x0, Bn.z0, Bn.x1, Bn.z1, Bn.seat);
      things.table = new THREE.Group(); things.table.position.set(TABLE.x, 0, TABLE.z); cafeG.add(things.table);
      slab(things.table, mTop, TABLE.r * 2, 0.04, TABLE.r * 2, 0, TABLE.top, 0); slab(things.table, mWood, 0.08, TABLE.top, 0.08, 0, TABLE.top / 2, 0);
      things.tableSolid = solidBox(TABLE.r * 2, TABLE.top, TABLE.r * 2, TABLE.x, TABLE.top / 2, TABLE.z);
      things.chair = slab(cafeG, mWood, 0.42, 0.45, 0.42, TABLE.x - 0.8, 0.225, TABLE.z); solidBox(0.42, 0.45, 0.42, TABLE.x - 0.8, 0.225, TABLE.z);
      /* the other tables, their chairs up on them (the plan's 3: chairs up on half the tables) */
      for (const [x, z] of [[-1.6, 0.6], [0.2, 0.6], [-1.6, -1.2], [0.2, -1.2]]) {
        slab(cafeG, mTop, 0.7, 0.04, 0.7, x, 0.74, z); slab(cafeG, mWood, 0.08, 0.74, 0.08, x, 0.37, z); solidBox(0.7, 0.74, 0.7, x, 0.37, z); } }
    /* the wall clock over the bench on the back wall (it reads 10:12 to 10:57: TODO-WORLD paints its hands) */
    things.clock = new THREE.Mesh(new THREE.CircleGeometry(0.16, 24), mWhite); things.clock.position.set(2.6, 2.3, CAFE_IN.z0 + 0.02); cafeG.add(things.clock); owned.push(things.clock.geometry);
    /* the service lights: two warm panels over the counter and the table (painted light: v9.4) */
    for (const x of [-2.0, 2.3]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), mLamp); q.rotation.x = Math.PI / 2; q.position.set(x, CAFE_IN.ceil - 0.01, x > 0 ? TABLE.z : -2.0); cafeG.add(q); owned.push(q.geometry); }
    /* the five-foot way, the road, the row opposite (slabs), the back lane (TODO-WORLD) */
    slab(cafeG, mWay, STREET.x1 - STREET.x0, 0.04, STREET.way - STREET.z0, 0, -0.02, (STREET.z0 + STREET.way) / 2);
    slab(cafeG, mRoad, STREET.x1 - STREET.x0, 0.04, STREET.road[1] - STREET.road[0] + 0.5, 0, -0.17, (STREET.way + STREET.road[1]) / 2);
    slab(cafeG, mRow, STREET.x1 - STREET.x0, 9, 2, 0, 4.5, STREET.across + 1);
    slab(cafeG, mRow, STREET.x1 - STREET.x0, 9, 1, 0, 4.5 + CAFE_IN.ceil, STREET.z0 - 3.5);
    slab(cafeG, mWay, LANE.x1 - LANE.x0, 0.04, LANE.z1 - LANE.z0, (LANE.x0 + LANE.x1) / 2, -0.02, (LANE.z0 + LANE.z1) / 2);
    things.bin = slab(cafeG, mTop, 0.6, 1.0, 0.6, 4.6, 0.5, -5.6);
    things.busStop = slab(cafeG, mWay, 3.0, 0.08, 1.4, BUS.x, 2.4, BUS.z);
    /* THAILAND: a small teak room, the lamp beside him, the altar soft behind (white and gold, no figure), the window */
    { const T = THAIRM, w = T.x1 - T.x0, d = T.z1 - T.z0;
      slab(thaiG, mTeak, w, 0.04, d, HX, -0.02, 0); slab(thaiG, mTeak, w, 0.04, d, HX, T.ceil + 0.02, 0);
      slab(thaiG, mTeak, 0.1, T.ceil, d, T.x0 - 0.05, T.ceil / 2, 0); slab(thaiG, mTeak, 0.1, T.ceil, d, T.x1 + 0.05, T.ceil / 2, 0);
      slab(thaiG, mTeak, w, T.ceil, 0.1, HX, T.ceil / 2, T.z0 - 0.05); slab(thaiG, mTeak, w, T.ceil, 0.1, HX, T.ceil / 2, T.z1 + 0.05);
      slab(thaiG, mWhite, 1.0, 0.9, 0.35, HX + 0.2, 0.45, T.z0 + 0.25); slab(thaiG, mGold, 0.9, 0.03, 0.3, HX + 0.2, 0.92, T.z0 + 0.25);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), mLamp); lamp.position.set(HX - 0.7, 0.75, -0.6); thaiG.add(lamp); owned.push(lamp.geometry); }

    /* ---------------------------------------------- the looks (the chapter's presets: a_head.js), set by name */
    let lookNameW = 'CAFE';
    function worldLook(name) { lookNameW = name; }
    /* the wall clock's time (TODO-WORLD: its hands; the tug of war runs it 10:14 to 10:57) */
    let clockText = '10:12';
    function wallClockAt(text) { clockText = text; }

    /* ================================================================ WHERE EACH PHASE PUTS HIM AND THE PEOPLE (the
       plan's 5: each phase a save, a Continue lands at its start). `at` is where he stands at the phase's start; a person's
       station is where that person is while the phase is played (y: a seat's height; `lie`: lying on his side on the bench;
       null: not in the place) */
    const STATION = {
      safe:  { at: { x: WORLD_AT.stand.x, z: WORLD_AT.stand.z, ry: WORLD_AT.stand.ry },
               darren: { x: 3.2, z: -1.0, ry: -Math.PI / 2, sit: true } },
      tug:   { at: { x: 2.45, z: -0.25, ry: -0.8 }, darren: { x: 3.2, z: -1.2, ry: -Math.PI / 2, lie: true } },
      sit:   { at: { x: WORLD_AT.stand.x, z: WORLD_AT.stand.z, ry: WORLD_AT.stand.ry }, darren: { x: 3.2, z: -1.0, ry: -Math.PI / 2, sit: true } },
      ask:   { at: { x: TABLE.x - 0.8, z: TABLE.z, ry: -Math.PI / 2 }, darren: { x: 3.2, z: -1.0, ry: -Math.PI / 2, sit: true } },
      open:  { at: { x: TABLE.x - 0.8, z: TABLE.z, ry: -Math.PI / 2 }, darren: { x: 3.2, z: -1.0, ry: -Math.PI / 2, sit: true } },
      /* (Thailand: Grandmaster Pho on his cushion, facing +z; the call's phone sees him from 1.2 m) */
      thai:  { pho: { x: HX, z: -0.8, ry: 0 } }
    };
    /* the films' places (TODO-WORLD, TODO-FILM: the plan's 10) */
    const FILMPLACE = {
      outside: { eye: [1.2, 1.6, 9.0], at: [1.6, 1.4, 1.0] },          // the opening: the café's last lights from across the five-foot way
      inside:  { eye: [TABLE.x - 0.8, 1.2, TABLE.z], at: [3.2, 1.0, TABLE.z] },   // his eyes in his chair, on Darren across the table
      floor:   { eye: [-0.4, 0.95, -2.2], at: [3.2, 0.6, -1.2] },      // the call: his eye height on the floor by the counter
      phone:   { eye: [HX, 0.95, 0.4], at: [HX, 0.9, -0.8] },          // Thailand: what the phone sees of Grandmaster Pho
      window:  { eye: [1.0, 1.25, 2.4], at: [1.0, 1.4, 12.0] },        // ending A: at the window toward first light
      lane:    { eye: [3.6, 1.6, -4.6], at: [4.6, 0.6, -5.6] },        // ending C: the back lane, the bin
      bus:     { eye: [BUS.x - 2.0, 1.62, BUS.z - 0.5], at: [BUS.x + 6, 1.5, BUS.z] },   // ending D: the bus stop
      glass:   { eye: [1.2, 1.62, 4.2], at: [-1.0, 0.5, -2.8] }        // ending D: back through the glass, Darren by the till
    };
    /* where the walk test starts from (each phase's own place), what he may walk in (the café: stage.keepIn), the grounds */
    const ARRIVALS = [{ x: STATION.safe.at.x, z: STATION.safe.at.z }];
    const KEEP = { x0: CAFE_IN.x0, x1: CAFE_IN.x1, z0: CAFE_IN.z0, z1: CAFE_IN.z1 };
    const GROUNDS = [];
    function worldSkyAt() { return yaw.position.x > 100 ? { x: HX, z: 0 } : null; }
    /* (the world's hotspots are the play's: c_play.js hotspots; a mark the world adds would join them here) */
    function worldHotspots(list) { return list; }
    const WORLD = { things, look: worldLook, clock: wallClockAt, state: () => ({ look: lookNameW, clock: clockText, waiting: [...waiting] }) };

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as episode 4 and
       episode 5 chapter 1 have them) */
//@@COPY 5050-5056 :: function rng(seed)
