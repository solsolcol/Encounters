  /* ================================================================ THE WORLD'S PLAN (WORLD, the tracker's M5; the plan's 3,
     5, 8 and 10). Read before build(): the numbers the chapter's data and every other part take from the places.
     masters/v30.0/WORLD.md writes every one of them out for PLAY and FILMS. Units metres, y up; a Mixamo body at a turn of
     0 faces +z; the lens at a yaw of 0 looks -z.
     TWO POCKET WORLDS, each past the lens's far plane (160 m) from the other (v8.9):
       THE CAFÉ at the origin: a small modern café in an old shophouse unit (inside x -2.5..2.5, z -6.5..3.0, its ceiling
                 3.6), its glass front in black steel on +z (z 3.0) onto the five-foot way (z 3.06..5.0) under the upper
                 floors; THE REAL PLACE since R52 (6 Dec 2026): No. 84 Lorong 25A Geylang, the third unit from Aljunied
                 station's side, its block a 1970s three-storey row (red brick-tile spandrels, louvred vents, cream ledges),
                 the coffee shop at its end; Lorong 25A beyond (z 5.6..15.2), the open field across it, the station's long
                 ribbed roof running across the view to the right; the back lane behind the row (z -8.2..-12.2), reached
                 through the café's store; the bus stop 81011 round the corner on Sims Avenue (docs/research/V30.0-ALJUNIED.md)
       THAILAND 300 m along +x: Grandmaster Pho's small teak room at night, one warm lamp, an altar of white and gold soft
                 behind him (no sacred figure guessed: none is drawn), the garden dark through a window (the plan's 10)
     WHAT b_world.js CHANGES IN THE SKELETON'S DATA (said in WORLD.md, because the places decide it): the spawn, the
     decision's anchor (Darren's table, the one still down), the bounds of what he walks, and the models of the game the
     places stand, declared with their reasons (v17.4) */
  const HX = 300.0;                                    // Thailand's pocket: Grandmaster Pho's room's middle on x
  const WORLD_AT = {
    stand: { x: 0.6, z: -0.85, ry: -1.24 },            // where he stands as KEEP HIM SAFE begins: up from his chair, looking at Darren on the bench
    /* (build 13, R43: play now begins at the door, closing up: inside it, looking down the café to Darren behind his counter) */
    door: { x: 1.55, z: 2.2, ry: 0.33 },
    /* (x 1.42, not 1.5: its X-shaped foot reached his shoes where he sits, 1.75 against 1.68; R20, measured) */
    table: { x: 1.42, z: -1.45 }                       // Darren's table, the one still down (the cups, the amulet set down): the decision's anchor
  };
  Object.assign(DATA.spawn, { x: WORLD_AT.door.x, z: WORLD_AT.door.z, rot: WORLD_AT.door.ry });
  Object.assign(DATA.shrine, { x: WORLD_AT.table.x, z: WORLD_AT.table.z });
  Object.assign(DATA.ghostHome, { x: WORLD_AT.table.x, z: WORLD_AT.table.z });
  Object.assign(DATA.bounds, { minX: -2.6, maxX: HX + 2.0, minZ: -6.6, maxZ: 3.1 });
  /* the models of the game the places stand (each of episode 4; none of episodes 1 to 3: `reuse` stays empty), and why
     each is the thing itself */
  const WORLD_REUSE = {
    w4angsana: "the angsana trees on the grass by the bus stop and along the far pavement (a Singapore road's shade tree): episode 4 chapter 4's estate tree, never seen in episode 5",
    e4banana: "the banana plants in Grandmaster Pho's garden in Thailand, dark through his window: episode 4 chapter 1's (his Thailand)",
    /* (R49: the people outside, each from its lighter body, its takes read from its near file: b_world.js THE PEOPLE OUTSIDE) */
    p5koh: "Mr Koh's body (episode 4 chapter 5, the devotee in the red polo): only its takes are read, for a man walking the far pavement and one on the station's platform (R49: people outside, no new model)",
    p5kohm: "Mr Koh's lighter body (episode 4 chapter 5), drawn for those two, far from the café and from each other",
    p4ravi: "Ravi's body (episode 4 chapter 4, Amma's son in the navy polo): only its takes are read, for a man waiting at the bus stop (seen only from across the road), one on the platform and one at a stall at first light (R49)",
    p4ravim: "Ravi's lighter body (episode 4 chapter 4), drawn for those three",
    p4mala: "Mala's body (episode 4 chapter 4, Amma's daughter in the yellow kurta): only its takes are read, for a woman walking the far pavement, one on the platform and one at a stall at first light (R49)",
    p4malam: "Mala's lighter body (episode 4 chapter 4), drawn for those three",
    p5jun: "Jun's body (episode 4 chapter 5, the second follower in the white tee): only its takes are read, for a young man walking along the café's side and down the five-foot way past its glass, and one on the platform (R49)",
    p5junm: "Jun's lighter body (episode 4 chapter 5), drawn for those two",
    /* (R52: the real street's parked cars and the station's bicycle park) */
    e4sedanfar: "the cars parked along Lorong 25A's far kerb and in the car park (the satellite pictures' cars), the two taxis at the stand and the sedans in the night's traffic (R53): episode 4 chapter 1's sedan, its lighter file, each its own paint, never seen in episode 5",
    w4bicycle: "the bicycles in the station's bicycle park at the Lorong 25A end (its photograph): episode 4 chapter 4's bicycle against a corridor wall, never seen in episode 5",
    /* (R53, "The outside still feels and looks very empty": the night's traffic, the coffee shop's people, more passers-by) */
    e4suvfar: "the SUVs in the night's traffic on Lorong 25A and Sims Avenue (black, dark grey, blue): episode 4 chapter 1's night-traffic SUV, its lighter file, its own paint each, never seen in episode 5",
    /* (the people: eight of the Wai Kru's crowd, nobody the story turns on (build 16's first cast had Amma, Ton, the woman at
       Grandmaster Pho's bench and a master in red there: people the player knows by name, never passers-by; recast before it
       went live). Each was made for the temple's ground, barefoot: every one stands 12 m and more from any lens that sees
       it (the taxi stand from ending D's run, the nearest), where a foot is a few pixels) */
    e4devg: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the young man in the white polo with orange trim): only its takes are read, for the coffee shop's man at its drinks stall, his polo its staff's",
    e4devgm: "his lighter body (episode 4 chapter 3), behind the coffee shop's drinks stall",
    e4devb: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the woman in the same white polo with orange trim): only its takes are read, for the coffee shop's other hand, among its tables",
    e4devbm: "her lighter body (episode 4 chapter 3), among the coffee shop's tables",
    e4devh: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the old man in glasses, his white shirt): only its takes are read, for a man at the drinks stall's counter waiting for his drink",
    e4devhm: "his lighter body (episode 4 chapter 3), at the coffee shop's counter",
    e4devd: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the old man in the pale lilac shirt and trousers): only its takes are read, for an uncle standing at the coffee shop's front by the road",
    e4devdm: "his lighter body (episode 4 chapter 3), at the coffee shop's front",
    e4devc: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the young man with the sling bag, his white tee and khaki trousers): only its takes are read, for a man waiting at the taxi stand",
    e4devcm: "his lighter body (episode 4 chapter 3), at the taxi stand across the road",
    e4deve: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the auntie with grey curls): only its takes are read, for a woman waiting at the taxi stand",
    e4devem: "her lighter body (episode 4 chapter 3), at the taxi stand across the road",
    e4devf: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the young woman in the white blouse): only its takes are read, for a woman by the station's footpath waiting for her lift",
    e4devfm: "her lighter body (episode 4 chapter 3), at the turning area across the road",
    e4deva: "a devotee in the Wai Kru's crowd (episode 4 chapter 3, the young woman with long hair, her white tee): only its takes are read, for one more on the station's platform, waiting for a late train",
    e4devam: "her lighter body (episode 4 chapter 3), on the platform, 7 m up and 30 m off",
    e4moto: "two motorbikes parked on the coffee shop's forecourt: episode 4 chapter 1's underbone with its front basket, never seen in episode 5"
  };
  for (const k of Object.keys(WORLD_REUSE)) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  Object.assign(DATA.reuseInEpisode, WORLD_REUSE);
  /* THE CAFÉ'S THINGS, by the keys THINGS lands them under (masters/v30.0/props/keys.json; keys.py adds a landed one to
     `assets`): each stood now at its place with an invisible stand-in for its collision, drawn the moment its file is in
     the build, so nothing moves when it lands (v4.7). The ones not made yet (Meshy's, after the top-up) are named here
     by the keys this part expects; a different key is one line here */
  const WK = {
    counter: 'w52counter', till: 'w52till', table: 'w52table', bench: 'w52bench', shelf: 'w52shelf', menu: 'w52menu',
    clock: 'w52clock', sign: 'w52sign', hook: 'w52hook', bin: 'w52bin', busstop: 'w52busstop', cup: 'w52cup',
    kopi: 'w52kopi', saucer: 'w52saucer', glass: 'w52glass',
    espresso: 'w52espresso', chair: 'w52chair', jacket: 'w52jacket',
    grinder: 'w52grinder', monstera: 'w52monstera', pothos: 'w52pothos', rubber: 'w52rubber',
    mrtlead: 'w52mrtlead', mrtmid: 'w52mrtmid'
  };

  function build(ctx) {
    /* ================================================================ THE MACHINERY, COPIED (masters/v30.0/assemble.py
       pins episode 5 chapter 1's file by its sha1; chapters are copied, not bundled: v6.11). Its build's head: the engine's
       kit taken from ctx, the TDZ law's declarations, the speed-ups' switches (v26.11), the small helpers */
//@@COPY 481-623 :: const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,

    /* ================================================================ THE PLACES (WORLD, M5; masters/v30.0/WORLD.md)
       THE CAFÉ: inside x -2.5..2.5 (5 m between its party walls), z -6.5..3.0, the ceiling 3.6 (an old shophouse's ground
         floor). The glass front at z 3.0, its door at x 1.15..2.05; the seating in its front half (the bench seat along the
         +x wall, Darren's table before it, five more tables, three with their chairs up); the counter across its back half
         (x -2.45..-0.05, its customers' face at z -4.225), the till at its -x end and the owner's shelf on the -x wall
         beside it; behind the counter the back bar along the partition (its sink and tap), the fridge; the store behind the
         partition (z -8.0..-6.62, its door at x 1.1..1.95, shut), the back door in its back wall onto the back lane
       THAILAND: x HX-1.8..HX+1.8, z -1.8..1.8, the ceiling 2.6; Grandmaster Pho on his cushion at (HX, -0.8) facing +z */
    const CAFE_IN = { x0: -2.5, x1: 2.5, z0: -6.5, z1: 3.0, ceil: 3.6 };
    const STORE = { x0: -2.5, x1: 2.5, z0: -8.0, z1: -6.62, ceil: 3.0 };
    const COUNTER = { x0: -2.48, x1: -0.02, z0: -4.902, z1: -4.198, top: 1.05, cx: -1.25, cz: -4.55 };   // (w52counter's own: 2.46 x 0.704)
    const BACKBAR = { x0: -2.5, x1: 0.1, z0: -6.5, z1: -5.9, top: 0.9, sink: -1.55 };
    const FRIDGE = { x0: 0.22, x1: 0.92, z0: -6.5, z1: -5.82, h: 1.95 };
    const BENCH = { x0: 2.0, x1: 2.5, z0: -2.35, z1: -0.55, seat: 0.45, cz: -1.45, head: -2.15, foot: -0.75 };
    const TABLE = { x: WORLD_AT.table.x, z: WORLD_AT.table.z, top: 0.75, r: 0.35, away: { x: 1.15, z: 0.45 } };
    const HIS_CHAIR = { x: 0.88, z: -1.45, ry: Math.PI / 2, seat: 0.46 };
    const TABLES = [   // the five other tables: [x, z, chairs up?]
      { x: -1.5, z: 2.25, up: false, name: 'window' }, { x: 0.35, z: 2.25, up: true, name: 't3' },
      { x: -1.8, z: 0.35, up: true, name: 't4' }, { x: -1.8, z: -1.35, up: true, name: 't5' }, { x: 0.05, z: -0.15, up: false, name: 't6' }];
    const WINDOW_SEAT = { x: -1.5, z: 1.6, ry: 0, seat: 0.46 };   // ending A: the chair at the window table, facing the glass
    /* A CHAIR UP ON A TABLE (R48's debug, build 13): its SEAT flat on the top and its back hanging over the edge, as a café puts
       them up. The chair's seat top measured from its own points (assets/w52chair.glb: the whole seat's last slice at 0.453 m,
       its back above from 0.455, its uprights' inner face 0.09 m behind the model's middle); set from its lowest point, as before,
       every chair up stood on the tip of its back with its seat 0.39 m over the marble. UP_OFF: the chair's middle from the
       table's, so its back's uprights clear the top's edge (0.35) by 6.5 cm and two seats on one table meet with 1 cm between */
    const CHAIR_SEAT = 0.455, UP_OFF = 0.325;
    const DOOR_FRONT = { x0: 1.15, x1: 2.05, h: 2.25 }, DOOR_STORE = { x0: 1.1, x1: 1.95, h: 2.1 }, DOOR_BACK = { x0: 1.1, x1: 2.0, h: 2.1 };
    const CLOCK = { x: 2.5, y: 1.6, z: -2.3 };                     // its base on the +x wall over the bench's head end (its face's centre 0.15 higher)
    const TILL = { x: -1.95, y: 1.05, z: -4.6 };
    const SHELF = { x: -2.4, y: 1.22, z: -4.6 };                    // the owner's shelf on the -x wall beside the till (its brackets' foot; its back on the wall at x -2.5)
    const TAP = { x: BACKBAR.sink, y: 1.18, z: -6.33 };
    /* THE STREET (R52, 6 Dec 2026: the real one, Lorong 25A Geylang, measured: docs/research/V30.0-ALJUNIED.md, "R52"). x along
       the row (+x south, toward Sims Avenue), z out of the café's front (+z across the road, west-north-west). The café is No. 84,
       the unit x -2.6..2.6 of the station end's block (Nos. 90 to 82, x -18.2..7.8); the driveway to the back lane x 7.8..15.6;
       block B (Nos. 80 to 64) and the corner block (62 to 56) on to Sims Avenue's kerb near x 101. The road: two lanes z 5.6..12.8,
       the far side's parking bays 12.8..15.2, its kerb, its footpath to 17.0, the open field beyond */
    const GY_WAY = -0.02, GY_KERB = -0.30, GY_ROAD = -0.45, GY_LANE = -0.10;
    const STREET = { z0: 3.06, way: 5.0, drain: 5.45, kerb: 5.6, road: [5.6, 12.8], park: [12.8, 15.2], far: 15.2, path: 17.0,
                     x0: -18.2, x1: 7.8, side: [7.8, 15.6], b0: 15.6, end: 97.0, sims: 101.3,
                     soffit: 3.5, up1: 7.1, up2: 10.5, top: 11.3, unit: 5.2, y: GY_WAY };
    const LANE = { x0: -18.2, x1: 15.6, z0: -12.2, z1: -8.2, y: GY_LANE, lamp: { x: 1.55, y: 2.55, z: -8.32 } };
    /* SIMS AVENUE (ending D): one way, four lanes going east (toward -z here), its middle line through the junction with Lorong 25A
       (traffic lights) at `o`, running along `d`, its north side (the row's) along `n`; its carriageway `half` either side of the
       middle, its pavements `kerbW` wide. THE BUS STOP 81011, "After Aljunied Station", on its north kerb 51 m east of the junction
       (the map's node, the satellite pictures' shelter): the shelter's middle 8 m off the middle line, its open front to the road */
    const SIMS = { o: [110.5, 7.9], d: [-0.3634, -0.9317], n: [-0.9317, 0.3634], half: 6.6, kerbW: 3.4 };
    const BUS = { x: SIMS.o[0] + 51 * SIMS.d[0] + 8.0 * SIMS.n[0], z: SIMS.o[1] + 51 * SIMS.d[1] + 8.0 * SIMS.n[1], y: GY_KERB, seat: 0.42, ry: Math.atan2(-SIMS.n[0], -SIMS.n[1]) };
    const THAIRM = { x0: HX - 1.8, x1: HX + 1.8, z0: -1.8, z1: 1.8, ceil: 2.6 };
    const CUSHION = { x: HX, z: -0.8, top: 0.12 };
    const EYE = 1.62;
    const DEG = Math.PI / 180;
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

    /* ---------------------------------------------- THE GROUND. Play stands only on the café's floor (y 0: the walk test
       floods it, stage.keepIn holds it). Outside, each surface's own height, for a film's lens and its people: the five-foot
       way a step down, the drain and the kerbs, the road, the back lane, the bus stop's pavement; Thailand's room y 0 */
    /* (R52) a point inside an outline [[x, z], ...] */
    function inPoly(P, x, z) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, zi] = P[i], [xj, zj] = P[j];
      if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; }
    function flatGround(x, z) {
      if (x > 150) return 0;
      if (x > CAFE_IN.x0 - 0.01 && x < CAFE_IN.x1 + 0.01 && z > STORE.z0 - 0.01 && z < CAFE_IN.z1 + 0.01) return 0;
      /* (R52) Sims Avenue: its carriageway, then its pavements, along its stretch */
      const so = (x - SIMS.o[0]) * SIMS.n[0] + (z - SIMS.o[1]) * SIMS.n[1], st = (x - SIMS.o[0]) * SIMS.d[0] + (z - SIMS.o[1]) * SIMS.d[1];
      if (st > -45 && st < 115) { if (Math.abs(so) < SIMS.half) return GY_ROAD; if (Math.abs(so) < SIMS.half + SIMS.kerbW + 0.5 && (so < 0 || st > 6 || st < -6)) return GY_KERB; }
      if (z < STREET.z0 && z > LANE.z0 - 0.5 && z < LANE.z1 && x > LANE.x0 && x < STREET.side[0]) return GY_LANE;
      /* the driveway to the back lane, from the road back past the lane */
      if (x > STREET.side[0] && x < STREET.side[1] && z < STREET.road[0] && z > LANE.z0 - 4) return GY_ROAD;
      /* the five-foot way (and the coffee shop's forecourt by the row's end), then the kerb strip */
      if (z >= STREET.z0 && z < STREET.way && x > -27 && x < STREET.end) return GY_WAY;
      if (x > -27 && x < -18.2 && z > -6 && z < STREET.kerb) return GY_WAY;
      if (z >= STREET.way && z < STREET.road[0] && x > -18.2 && x < STREET.end) return GY_KERB;
      /* Lorong 25A, its parking bays, its turning area under the station's side */
      if (inPoly(TURN, x, z)) return GY_ROAD;
      if (z >= STREET.road[0] && z < STREET.far && x > -8 && x < 108) return GY_ROAD;
      return GY_KERB;
    }

    /* ================================================================ THE SURFACES (painted here, each at its real size: a
       metre of wall is a metre of its picture; the merged pieces' UVs are metres). No lamp is added (v15.1): a surface a lamp
       warms carries that warmth as its own emissive light, and every lamp's light is a painted pool (v9.4) */
    const wCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
    const wPic = (c, tu, tv, aniso = 8) => { const t = tex(done(THREE, c, true)); t.repeat.set(1 / tu, 1 / tv); t.anisotropy = aniso; return t; };
    /* soft spots over a ground, wrapping with no seam */
    function wSpots(x, W, H, r, n, k, lo = 8, hi = 34) {
      for (let s = 0; s < n; s++) { const cx0 = r() * W, cy0 = r() * H, q = lo + r() * (hi - lo), dark = r() < 0.55;
        for (const ox of [-W, 0, W]) for (const oy of [-H, 0, H]) { const cx = cx0 + ox, cy = cy0 + oy;
          if (cx + q < 0 || cx - q > W || cy + q < 0 || cy - q > H) continue;
          const g = x.createRadialGradient(cx, cy, 0, cx, cy, q); g.addColorStop(0, dark ? `rgba(0,0,0,${k})` : `rgba(255,255,255,${k * 1.2})`); g.addColorStop(1, 'rgba(0,0,0,0)');
          x.fillStyle = g; x.fillRect(cx - q, cy - q, q * 2, q * 2); } }
    }
    /* plaster painted: an even colour with soft spots */
    function wPaint(hex, seed, spots = 110, k = 0.012) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256); wSpots(x, 256, 256, r, spots, k); return c;
    }
    /* a weathered face: the paint, and the dark streaks rain leaves running down from every ledge (the picture is one
       storey tall: its top is the ledge's underside) */
    function wWeather(hex, seed) {
      const [c, x] = wCanvas(256, 512), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 512); wSpots(x, 256, 512, r, 160, 0.025, 10, 50);
      for (let i = 0; i < 26; i++) { const sx = r() * 256, w = 2 + r() * 9, L = 60 + r() * 300, a = 0.04 + r() * 0.08;
        const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(40,36,30,${a})`); g.addColorStop(1, 'rgba(40,36,30,0)');
        x.fillStyle = g; for (const ox of [-256, 0, 256]) x.fillRect(sx + ox, 0, w, L); }
      const g2 = x.createLinearGradient(0, 380, 0, 512); g2.addColorStop(0, 'rgba(30,28,24,0)'); g2.addColorStop(1, 'rgba(30,28,24,0.12)'); x.fillStyle = g2; x.fillRect(0, 380, 256, 132);
      return c;
    }
    /* rectangular tiles (`nu` across, `nv` up), each a little varied, their grout, a few specks */
    function wTiles(W, H, nu, nv, base, grout, seed, vary = 0.08, speck = 0, bond = 0) {
      const [c, x] = wCanvas(W, H), r = rng(seed), TU = W / nu, TV = H / nv, [R, G, Bl] = base;
      x.fillStyle = grout; x.fillRect(0, 0, W, H);
      for (let j = 0; j < nv; j++) for (let i = -1; i < nu; i++) {
        const k = 1 - vary / 2 + r() * vary, ox = (j % 2) * bond * TU;
        x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(i * TU + ox + 1.5, j * TV + 1.5, TU - 3, TV - 3);
        if (i === -1 && ox > 0) x.fillRect(i * TU + ox + W + 1.5, j * TV + 1.5, TU - 3, TV - 3);
        for (let s = 0; s < speck; s++) { x.fillStyle = r() < 0.5 ? 'rgba(40,36,30,0.22)' : 'rgba(255,255,250,0.2)';
          x.fillRect(i * TU + ox + 2 + r() * (TU - 4), j * TV + 2 + r() * (TV - 4), 1 + r() * 1.6, 1 + r() * 1.6); }
      }
      return c;
    }
    /* boards along u: timber, each board its own shade, a dark joint between, the grain drawn with each */
    function wBoards(seed, base, bw = 32, wrapW = 512, joint = '#2a1c12') {
      const [c, x] = wCanvas(wrapW, 512), r = rng(seed), [R, G, Bl] = base;
      x.fillStyle = joint; x.fillRect(0, 0, wrapW, 512);
      for (let j = 0; j * bw < 512; j++) { let px = -r() * 200; const px0 = px;
        while (px < px0 + wrapW) { const L = Math.min(150 + r() * 260, px0 + wrapW - px), k = 0.86 + r() * 0.2, gr = [];
          for (let s = 0; s < 5; s++) gr.push([j * bw + 3 + r() * (bw - 6), (r() - 0.5) * 3, 0.08 + r() * 0.1]);
          for (const off of [0, wrapW, -wrapW]) { const qx = px + off;
            x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(qx + 1, j * bw + 1, L - 2, bw - 2);
            for (const [yy, dy, a] of gr) { x.strokeStyle = `rgba(40,24,12,${a})`; x.lineWidth = 1; x.beginPath(); x.moveTo(qx + 2, yy); x.lineTo(qx + L - 2, yy + dy); x.stroke(); } }
          px += L; } }
      return c;
    }
    /* the same boards standing upright (a teak wall's) */
    function wBoardsUp(seed, base, bw) { const s = wBoards(seed, base, bw), [c, x] = wCanvas(512, 512); x.translate(256, 256); x.rotate(Math.PI / 2); x.drawImage(s, -256, -256); return c; }
    /* POLISHED CONCRETE: a grey screed, clouded where it was troweled, fine aggregate showing, two hairline cracks, scuffs */
    function wConcrete(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed);
      x.fillStyle = '#8c8982'; x.fillRect(0, 0, 512, 512); wSpots(x, 512, 512, r, 90, 0.06, 30, 120); wSpots(x, 512, 512, r, 220, 0.04, 4, 16);
      for (let i = 0; i < 5000; i++) { const v = 90 + r() * 90; x.fillStyle = `rgba(${v},${v - 2},${v - 6},${0.15 + r() * 0.25})`; x.fillRect(r() * 512, r() * 512, 1 + r(), 1 + r()); }
      /* two hairline cracks, wandering little from their line; the trowel's faint sweeps */
      for (let k = 0; k < 2; k++) { let px = r() * 512, py = r() * 512; const a0 = r() * Math.PI; x.strokeStyle = 'rgba(46,44,40,0.28)'; x.lineWidth = 0.7; x.beginPath(); x.moveTo(px, py);
        for (let i = 0; i < 26; i++) { const a = a0 + (r() - 0.5) * 0.7; px += Math.cos(a) * 7; py += Math.sin(a) * 7; x.lineTo(px, py); } x.stroke(); }
      for (let i = 0; i < 18; i++) { x.strokeStyle = `rgba(255,255,250,${0.012 + r() * 0.018})`; x.lineWidth = 6 + r() * 10; x.beginPath(); const a = r() * 512, b = r() * 512; x.arc(a, b, 40 + r() * 80, r() * 6, r() * 6 + 0.8); x.stroke(); }
      return c;
    }
    /* OLD BRICK (the café's party wall, its plaster taken back to the brick): 230 x 76 mm bricks in stretcher bond, worn
       lime mortar, each brick its own red, a few soot-dark and a few pale, the last of an old whitewash in patches */
    function wBrick(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed), CH = 512 / 14, BW = 512 / 5;
      /* the mortar: old lime, greyed and recessed (in its own shadow) */
      x.fillStyle = '#6e665a'; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 6000; i++) { const v = 80 + r() * 70; x.fillStyle = `rgba(${v},${v - 6},${v - 14},0.35)`; x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1); }
      const PAL = [[132, 64, 44], [118, 58, 42], [144, 82, 58], [104, 52, 40], [126, 74, 54], [96, 48, 38]];
      for (let j = 0; j < 14; j++) for (let i = -1; i <= 5; i++) {
        const ox = (j % 2) * BW / 2, kind = r(), k = 0.86 + r() * 0.22;
        const [R, G, Bl] = kind < 0.06 ? [70, 42, 34] : PAL[(r() * PAL.length) | 0];
        /* each brick a hand-made one: its edges a little off true, a corner or two knocked */
        const bx = i * BW + ox + 2 + r() * 1.5, by = j * CH + 2 + r() * 1.2, bw = BW - 4 - r() * 2.5, bh = CH - 4 - r() * 1.6;
        for (const wx of [0, 512]) { const X0 = bx - wx; if (X0 + bw < 0 || X0 > 512) continue;
          x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`;
          x.beginPath(); x.moveTo(X0 + (r() < 0.3 ? 3 : 0), by); x.lineTo(X0 + bw, by + (r() < 0.2 ? 2 : 0)); x.lineTo(X0 + bw - (r() < 0.3 ? 3 : 0), by + bh); x.lineTo(X0, by + bh - (r() < 0.2 ? 2 : 0)); x.closePath(); x.fill();
          /* its face: fired unevenly (a darker end, a lighter patch), pitted, a little lime left on it */
          const g = x.createLinearGradient(X0, 0, X0 + bw, 0); const e = r() < 0.5; g.addColorStop(0, `rgba(30,14,8,${e ? 0.22 : 0})`); g.addColorStop(1, `rgba(30,14,8,${e ? 0 : 0.18})`);
          x.fillStyle = g; x.fillRect(X0, by, bw, bh);
          for (let s2 = 0; s2 < 26; s2++) { x.fillStyle = `rgba(${r() < 0.6 ? '30,14,8' : '200,160,130'},${0.06 + r() * 0.12})`; x.fillRect(X0 + r() * bw, by + r() * bh, 1 + r() * 2.5, 1 + r() * 1.5); }
          if (r() < 0.12) { x.fillStyle = `rgba(214,206,190,${0.18 + r() * 0.2})`; x.fillRect(X0 + r() * bw * 0.6, by + r() * bh * 0.5, 6 + r() * 20, 3 + r() * 6); }
          x.strokeStyle = 'rgba(20,10,6,0.25)'; x.lineWidth = 1; x.strokeRect(X0 + 0.5, by + 0.5, bw - 1, bh - 1); }
      }
      return c;
    }
    /* RED QUARRY TILES (the five-foot way): 200 mm squares, terracotta, each its own, worn pale along the walking line,
       dark grout, chips at the corners */
    function wQuarry(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed), T = 64;
      x.fillStyle = '#3e2a22'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const k = 0.8 + r() * 0.3;
        x.fillStyle = `rgb(${(152 * k) | 0},${(72 * k) | 0},${(50 * k) | 0})`; x.fillRect(i * T + 2, j * T + 2, T - 4, T - 4);
        for (let s = 0; s < 30; s++) { x.fillStyle = `rgba(${r() < 0.5 ? '40,20,14' : '220,170,140'},${0.05 + r() * 0.12})`; x.fillRect(i * T + 2 + r() * (T - 6), j * T + 2 + r() * (T - 6), 1 + r() * 3, 1 + r() * 3); }
        if (r() < 0.3) { x.fillStyle = '#4a3026'; x.beginPath(); x.moveTo(i * T + 2, j * T + 2); x.lineTo(i * T + 8 + r() * 6, j * T + 2); x.lineTo(i * T + 2, j * T + 8 + r() * 6); x.fill(); } }
      wSpots(x, 256, 256, r, 40, 0.06, 20, 60);
      return c;
    }
    /* asphalt, with its patches and its stones */
    function wAsphalt(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#34363a'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4200; i++) { const v = 30 + r() * 50; x.fillStyle = `rgba(${v},${v},${v + 4},${0.25 + r() * 0.3})`; x.fillRect(r() * 256, r() * 256, 1, 1); }
      wSpots(x, 256, 256, r, 30, 0.05, 20, 70);
      return c;
    }
    /* a roller shutter's slats (painted steel, its paint rubbed back to grey along the slats' edges) */
    function wShutter(base, seed) {
      const [c, x] = wCanvas(64, 256), r = rng(seed), [R, G, Bl] = base;
      for (let j = 0; j < 256; j++) { const u = (j % 16) / 16, k = u < 0.12 ? 0.45 : 0.78 + 0.3 * Math.sin(u * Math.PI);
        x.fillStyle = `rgb(${Math.min(255, R * k) | 0},${Math.min(255, G * k) | 0},${Math.min(255, Bl * k) | 0})`; x.fillRect(0, j, 64, 1); }
      for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(${r() < 0.6 ? '120,72,40' : '200,200,196'},${0.1 + r() * 0.2})`; x.fillRect(r() * 64, r() * 256, 1 + r() * 4, 1 + r() * 2); }
      return c;
    }
    /* a folding steel gate's lattice (cut out of its picture: alpha) */
    function wGrille(seed) {
      const [c, x] = wCanvas(128, 256); x.clearRect(0, 0, 128, 256);
      x.strokeStyle = '#3a3c3e'; x.lineCap = 'butt';
      for (const px of [6, 64, 122]) { x.lineWidth = 7; x.beginPath(); x.moveTo(px, 0); x.lineTo(px, 256); x.stroke(); }
      x.lineWidth = 4;
      for (let y = -64; y < 320; y += 64) { x.beginPath(); x.moveTo(6, y); x.lineTo(64, y + 32); x.lineTo(122, y); x.moveTo(6, y + 64); x.lineTo(64, y + 32); x.lineTo(122, y + 64); x.stroke(); }
      return c;
    }
    /* a sign's board: its ground, its words (drawn into the world: art, v14.5; generic, never a real name: v9.3) */
    function wSignBoard(ground, ink, words, sub, seed, font = 'bold 54px Georgia, serif') {
      const [c, x] = wCanvas(512, 96), r = rng(seed);
      x.fillStyle = ground; x.fillRect(0, 0, 512, 96); wSpots(x, 512, 96, r, 30, 0.05, 6, 30);
      x.fillStyle = ink; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = font; x.fillText(words, 256, sub ? 40 : 50);
      if (sub) { x.font = 'bold 20px Arial, Helvetica, sans-serif'; x.fillText(sub, 256, 78); }
      x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 3; x.strokeRect(3, 3, 506, 90);
      return c;
    }
    /* a window's curtain, drawn from behind (lit: a room's lamp behind it) */
    function wCurtain(hex, seed) {
      const [c, x] = wCanvas(128, 128), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 128; i += 2) { const k = 0.6 + 0.4 * Math.abs(Math.sin(i / 128 * Math.PI * (5 + r() * 0.2))); x.fillStyle = `rgba(0,0,0,${0.45 * (1 - k)})`; x.fillRect(i, 0, 2, 128); }
      return c;
    }
    /* an air-conditioner's outdoor unit, its face: white casing, the round fan grille, its louvred side */
    function wACFace(seed) {
      const [c, x] = wCanvas(256, 192), r = rng(seed);
      x.fillStyle = '#d8d8d2'; x.fillRect(0, 0, 256, 192); wSpots(x, 256, 192, r, 40, 0.06, 6, 30);
      x.fillStyle = '#1c1d1e'; x.beginPath(); x.arc(96, 96, 78, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#a8a8a2'; x.lineWidth = 2; for (let q = 14; q < 80; q += 9) { x.beginPath(); x.arc(96, 96, q, 0, Math.PI * 2); x.stroke(); }
      for (let a = 0; a < 8; a++) { x.beginPath(); x.moveTo(96, 96); x.lineTo(96 + 78 * Math.cos(a * Math.PI / 4), 96 + 78 * Math.sin(a * Math.PI / 4)); x.stroke(); }
      x.fillStyle = '#b8b8b2'; for (let y = 24; y < 170; y += 8) x.fillRect(190, y, 50, 3);
      const g = x.createLinearGradient(0, 120, 0, 192); g.addColorStop(0, 'rgba(70,60,40,0)'); g.addColorStop(1, 'rgba(70,60,40,0.3)'); x.fillStyle = g; x.fillRect(0, 120, 256, 72);
      return c;
    }
    /* a woven reed mat (Grandmaster Pho's floor): a two-over-two weave, the reeds pale gold, worn */
    function wReedMat(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) { const k = 0.82 + r() * 0.22, along = ((i >> 1) + (j >> 1)) % 2;
        x.fillStyle = `rgb(${(196 * k) | 0},${(164 * k) | 0},${(104 * k) | 0})`; x.fillRect(i * 8, j * 8, 8, 8);
        x.fillStyle = 'rgba(60,40,10,0.25)'; if (along) x.fillRect(i * 8, j * 8, 8, 1); else x.fillRect(i * 8, j * 8, 1, 8); }
      x.strokeStyle = 'rgba(120,30,24,0.8)'; x.lineWidth = 6; x.strokeRect(10, 10, 236, 236);
      return c;
    }
    /* a cushion's cloth: deep red, a gold band near its edge, a fine weave */
    function wCushion(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#6a1e1a'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.06 + r() * 0.05})`; x.fillRect(i, 0, 1, 256); x.fillRect(0, i, 256, 1); }
      x.strokeStyle = '#b8903a'; x.lineWidth = 10; x.strokeRect(22, 22, 212, 212); x.lineWidth = 2; x.strokeRect(36, 36, 184, 184);
      return c;
    }
    /* a radial pool of light, a soft-edged rectangle, a glow: pictures of light, never a light */
    const poolTex = (() => { const [c, x] = wCanvas(128, 128);
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
    const rectTex = (() => { const [c, x] = wCanvas(64, 128); x.clearRect(0, 0, 64, 128);
      x.filter = 'blur(4px)'; x.fillStyle = '#ffffff'; x.fillRect(8, 8, 48, 112); return tex(done(THREE, c, false)); })();
    const glowTex = (() => { const [c, x] = wCanvas(64, 64);
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();

    /* the café's surfaces (a night look: each warmed a little by its own emissive, as the service lights would) */
    const mConcrete = M({ map: wPic(wConcrete(52001), 2.4, 2.4), roughness: 0.42, metalness: 0.05, emissive: 0x0e0c0a });
    const mBrick = M({ map: wPic(wBrick(52002), 1.2, 1.2), roughness: 0.92, emissive: 0x1a0e08 });
    const mLime = M({ map: wPic(wPaint('#e4dfd2', 52003, 130, 0.02), 1.4, 1.4), roughness: 0.94, emissive: 0x1c1812 });
    const mDado = M({ map: wPic(wPaint('#2f4a3e', 52004, 90, 0.03), 1.2, 1.2), roughness: 0.5, emissive: 0x060a08 });   // the bench wall's deep green to the dado
    const mSubway = M({ map: wPic(wTiles(512, 512, 4, 8, [236, 234, 226], '#a8a49a', 52005, 0.04, 6, 0.5), 0.6, 0.6), roughness: 0.22, emissive: 0x141412 });
    const mCeil = M({ map: wPic(wBoards(52006, [222, 218, 206], 40, 512, '#b4b0a6'), 2.0, 2.0), roughness: 0.9, emissive: 0x3a362e });   // the upper floor's boards from below, painted
    const mJoist = M({ color: 0xdcd8cc, roughness: 0.85, emissive: 0x141210 });
    const mJoistDark = M({ color: 0x4a3020, roughness: 0.45 });          // the dado's timber rail, oiled
    const mSteel = M({ color: 0x1c1d1e, roughness: 0.45, metalness: 0.5 });             // the glass front's black steel
    const mSteelBr = M({ color: 0xa8acb0, roughness: 0.32, metalness: 0.75 });          // brushed stainless (the back bar's top, the fridge, the sink)
    const mWhiteCab = M({ color: 0xeae8e2, roughness: 0.4 });
    const mOakDark = M({ map: wPic(wBoards(52007, [104, 72, 44], 24), 1.0, 1.0), roughness: 0.5 });
    const mDoorGreen = M({ map: wPic(wPaint('#2c463c', 52008, 60, 0.04), 1.0, 1.0), roughness: 0.55 });
    const mDoorSteel = M({ map: wPic(wPaint('#5a6066', 52009, 90, 0.06), 1.0, 1.0), roughness: 0.55, metalness: 0.3 });
    const mCarton = M({ map: wPic(wPaint('#a88a5c', 52010, 60, 0.05), 0.6, 0.6), roughness: 0.95 });
    const mGlassFront = M({ color: 0x9cb0c0, roughness: 0.06, metalness: 0.3, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
    const mGlassCase = M({ color: 0xd8e4ea, roughness: 0.04, metalness: 0.4, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide, emissive: 0x101418 });
    const mShadeBlack = M({ color: 0x18191a, roughness: 0.35, metalness: 0.4 });
    const mShadeIn = M({ color: 0xf2eee4, roughness: 0.6, emissive: 0x3a3428 });
    const mBrass = M({ color: 0xa88850, roughness: 0.35, metalness: 0.8 });
    const mCord = M({ color: 0x141414, roughness: 0.8 });
    const mBulbOn = B({ color: 0xffe6b8 }), mBulbOff = M({ color: 0x8a847a, roughness: 0.2, emissive: 0x0a0806 });
    const mRubber = M({ color: 0x1a1a1a, roughness: 0.9 });
    /* the street's surfaces */
    const mQuarry = M({ map: wPic(wQuarry(52020), 0.8, 0.8), roughness: 0.62 });
    const mFaces = ['#e8e2d2', '#cfd2cc', '#d9c9a8', '#c6cfc6', '#e2d6c6', '#b9bdb8'].map((h, i) => M({ map: wPic(wWeather(h, 52021 + i), 2.4, 3.4), roughness: 0.92 }));
    const mMould = M({ map: wPic(wPaint('#efece2', 52030, 60, 0.03), 1.0, 1.0), roughness: 0.85 });
    const mSoffit = M({ map: wPic(wPaint('#d4d0c4', 52031, 80, 0.03), 1.6, 1.6), roughness: 0.95, emissive: 0x0e0c0a });
    const mAsphalt = M({ map: wPic(wAsphalt(52032), 3, 3), roughness: 0.92 });
    const mKerb = M({ map: wPic(wPaint('#8e8c86', 52033, 80, 0.05), 0.8, 0.8), roughness: 0.9 });
    const mGrate = M({ map: wPic((() => { const [c, x] = wCanvas(64, 64); x.fillStyle = '#2a2c2e'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#0c0d0e'; for (let i = 0; i < 8; i++) x.fillRect(i * 8 + 2, 0, 4, 64); return c; })(), 0.25, 0.25), roughness: 0.7, metalness: 0.3 });
    const mPave = M({ map: wPic(wTiles(256, 256, 4, 4, [150, 146, 138], '#5e5b55', 52034, 0.1, 30), 1.2, 1.2), roughness: 0.85 });
    const mGrass = M({ map: wPic((() => { const [c, x] = wCanvas(128, 128), r = rng(52035); x.fillStyle = '#26381e'; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 3000; i++) { const g = 40 + r() * 60; x.fillStyle = `rgba(${g * 0.6 | 0},${g | 0},${g * 0.4 | 0},0.5)`; x.fillRect(r() * 128, r() * 128, 1, 2 + r() * 3); } return c; })(), 1.0, 1.0), roughness: 1.0 });
    const mLineW = B({ color: 0xcfcfc6 }), mLineY = B({ color: 0xb8922c });
    const mShutters = [[118, 132, 140], [90, 110, 96], [150, 150, 146], [132, 96, 78]].map((b, i) => M({ map: wPic(wShutter(b, 52040 + i), 0.6, 1.2), roughness: 0.6, metalness: 0.25 }));
    const mGrille = M({ map: wPic(wGrille(52045), 0.5, 1.0), roughness: 0.5, metalness: 0.5, alphaTest: 0.5, side: THREE.DoubleSide });
    const mDarkShop = B({ color: 0x0c0e12 });                                         // a shut shop behind its glass, unlit
    const mPaneOut = M({ color: 0x1a2232, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
    const mDarkRoom = B({ color: 0x141820 });
    const mLitCurt = [B({ map: wPic(wCurtain('#e8b878', 52046), 1, 1), color: 0xc08a50 }), B({ map: wPic(wCurtain('#d8dce8', 52047), 1, 1), color: 0x8a94a8 })];
    const mDarkCurt = M({ map: wPic(wCurtain('#5a5048', 52048), 1, 1), roughness: 0.95 });
    /* a block's window from outside: its frame, its two panes, behind them a curtain (lit or not) */
    function wWindow(cur, seed) { const [c, x] = wCanvas(128, 96), r = rng(seed); x.fillStyle = '#3a3c3e'; x.fillRect(0, 0, 128, 96);
      x.drawImage(wCurtain(cur, seed), 6, 6, 116, 84); x.fillStyle = '#3a3c3e'; x.fillRect(62, 0, 4, 96); x.fillRect(0, 44, 128, 3);
      x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(8, 8, 50, 30); return c; }
    const mLitWin = [B({ map: tex(done(THREE, wWindow('#e8b878', 52057), false)), color: 0xb07a48 }), B({ map: tex(done(THREE, wWindow('#d8dce8', 52058), false)), color: 0x7a8498 })];
    const mDarkWin = B({ map: tex(done(THREE, wWindow('#2a2a30', 52059), false)), color: 0x606068 });
    const mBreeze = M({ map: wPic((() => { const [c, x] = wCanvas(128, 128); x.fillStyle = '#d8d4c8'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#1e1c1a';
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(i * 32 + 16, j * 32 + 16, 11, 0, Math.PI * 2); x.fill(); } return c; })(), 0.6, 0.6), roughness: 0.9 });
    const mRoofTile = M({ map: wPic((() => { const [c, x] = wCanvas(256, 256), r = rng(52049); x.fillStyle = '#4a2a20'; x.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 16; j++) for (let i = -1; i < 13; i++) { const k = 0.75 + r() * 0.3, ox = (j % 2) * 10.7; x.fillStyle = `rgb(${(130 * k) | 0},${(66 * k) | 0},${(48 * k) | 0})`; x.fillRect(i * 21.3 + ox, j * 16 + 1, 19, 13); } return c; })(), 1.6, 1.2), roughness: 0.85 });
    /* (R52) THE REAL PLACE'S SURFACES: block A's face (its red brick-tile spandrels, its louvred vents, its cream concrete, its
       aluminium frames, its flat roof), the coffee shop's inside (white tiles, its floor, its lit ceiling), its red awnings, the
       minimart's lit shelves, the footpaths' concrete paving, the field's worn paths, the church's white walls, the bollards */
    function wBrickTile(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed), TW = 64, TH = 16;
      x.fillStyle = '#b9ad9c'; x.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 16; j++) for (let i = -1; i <= 4; i++) { const ox = (j % 2) * TW / 2, k = 0.82 + r() * 0.3;
        x.fillStyle = `rgb(${(150 * k) | 0},${(62 * k) | 0},${(48 * k) | 0})`; x.fillRect(i * TW + ox + 1.5, j * TH + 1.5, TW - 3, TH - 3); }
      wSpots(x, 256, 256, r, 40, 0.06, 10, 40);
      return c;
    }
    function wLouvre(base, seed) {
      const [c, x] = wCanvas(64, 128), r = rng(seed), [R, G, Bl] = base;
      for (let j = 0; j < 128; j++) { const u = (j % 16) / 16, k = u < 0.3 ? 0.35 : 0.85 + 0.15 * Math.sin(u * Math.PI);
        x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(0, j, 64, 1); }
      wSpots(x, 64, 128, r, 10, 0.05, 4, 16); return c;
    }
    const mCreamA = M({ map: wPic(wWeather('#e4d9c2', 52110), 2.4, 3.4), roughness: 0.9 });
    const mFacesA = M({ map: wPic(wWeather('#d6cbb4', 52111), 2.4, 3.4), roughness: 0.92 });
    const mTileA = M({ map: wPic(wBrickTile(52112), 1.0, 1.0), roughness: 0.8 });
    const mLouvreA = M({ map: wPic(wLouvre([226, 218, 198], 52113), 0.6, 0.52), roughness: 0.85 });
    const mAlu = M({ color: 0xb8bcc0, roughness: 0.4, metalness: 0.6 });
    const mRoofFlat = M({ map: wPic(wConcrete(52114), 3.0, 3.0), roughness: 0.95 });
    const mKopiFloor = M({ map: wPic(wTiles(256, 256, 4, 4, [170, 160, 146], '#6a6258', 52115, 0.06, 20), 1.2, 1.2), roughness: 0.5, emissive: 0x1a1a18 });
    const mKopiTile = M({ map: wPic(wTiles(512, 512, 8, 8, [236, 236, 228], '#a8a49a', 52116, 0.04, 4), 1.2, 1.2), roughness: 0.25, emissive: 0x2a2a28 });
    const mKopiWall = M({ map: wPic(wPaint('#e8e4d6', 52117, 80, 0.03), 1.4, 1.4), roughness: 0.9, emissive: 0x262420 });
    const mKopiCeil = M({ map: wPic(wPaint('#ecebe4', 52118, 60, 0.02), 1.6, 1.6), roughness: 0.9, emissive: 0x2c2c2a });
    const mAwning = M({ map: wPic(wPaint('#8e2a22', 52119, 60, 0.05), 1.2, 1.2), roughness: 0.8, side: THREE.DoubleSide });
    const mMiniLit = B({ map: wPic((() => { const [c, x] = wCanvas(256, 256), r = rng(52120); x.fillStyle = '#e8eef2'; x.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 5; j++) { x.fillStyle = '#9aa2aa'; x.fillRect(0, j * 52 + 44, 256, 6);
        for (let i = 0; i < 22; i++) { const h = 18 + r() * 22; x.fillStyle = `hsl(${(r() * 360) | 0},${(40 + r() * 40) | 0}%,${(40 + r() * 25) | 0}%)`; x.fillRect(i * 11.6 + 1, j * 52 + 44 - h, 9, h); } }
      return c; })(), 2.4, 2.8), color: 0xc8d0d8 });
    const mPaveC = M({ map: wPic(wTiles(256, 256, 2, 2, [150, 148, 142], '#6e6c66', 52121, 0.06, 20), 1.0, 1.0), roughness: 0.9 });
    const mDirt = M({ map: wPic(wPaint('#6a573e', 52122, 120, 0.08), 1.6, 1.6), roughness: 1.0 });
    const mDirtEdge = M({ map: wPic(wPaint('#4e4a32', 52123, 120, 0.08), 1.6, 1.6), roughness: 1.0 });
    const mChurch = M({ map: wPic(wWeather('#e8e6e0', 52124), 3.0, 3.0), roughness: 0.9 });
    /* (R52) the ground beyond the built street, under the far plane; the school's floors (one storey, 3.6 m, tiled along: the
       parapet of its corridor, the dark of the corridor behind it, the slab's edge); its corridors' lights */
    const mFarGround = M({ map: wPic(wPaint('#202a1c', 52441, 160, 0.06), 6.0, 6.0), roughness: 1.0 });
    const mSchoolFace = M({ map: wPic((() => { const [c, x] = wCanvas(128, 128), r = rng(52442); x.fillStyle = '#d8d6cc'; x.fillRect(0, 0, 128, 128);
      x.fillStyle = '#3a3f46'; x.fillRect(0, 10, 128, 62); for (let i = 0; i < 4; i++) { x.fillStyle = '#20252c'; x.fillRect(6 + i * 32, 20, 22, 48); }
      x.fillStyle = '#ebe9e0'; x.fillRect(0, 72, 128, 34); x.fillStyle = '#b8b6ae'; x.fillRect(0, 104, 128, 4); x.fillRect(0, 6, 128, 4);
      wSpots(x, 128, 128, r, 30, 0.05, 6, 20); return c; })(), 4.0, 3.6), roughness: 0.92 });
    const mSchoolLamp = B({ color: 0xe8ecd8 });
    const mBollard = M({ map: wPic((() => { const [c, x] = wCanvas(64, 128); x.fillStyle = '#8e9294'; x.fillRect(0, 0, 64, 128);
      x.fillStyle = '#e07a1c'; x.fillRect(0, 18, 64, 34); x.fillStyle = '#8e9294'; for (let i = -2; i < 6; i++) { x.beginPath(); x.moveTo(i * 16, 52); x.lineTo(i * 16 + 8, 52); x.lineTo(i * 16 + 24, 18); x.lineTo(i * 16 + 16, 18); x.fill(); }
      return c; })(), 0.48, 0.95), roughness: 0.6 });
    const mBollardTop = M({ color: 0x8a8e90, roughness: 0.5 });
    /* THE STREET'S SIGNS AS ONE PICTURE (R49, 5 Dec 2026: "What the hell is even kemuning? Use a real station name, make it look
       more singapore. And the street outside dont even look like singapore"): every board that carries Chinese or Tamil, the
       station's (Aljunied, EW9: R52, its entrance board and its platform boards as its photographs show them), and the shops',
       the coffee shop's, the food court's and the taxi stand's, each in English and Chinese as Singapore's
       are, drawn once by masters/v30.0/props/signs/make.py with the fonts of the machine that drew it (a phone's canvas may have
       no Chinese or Tamil font, and would draw boxes): assets/w52signs.webp, 2048 x 1024. SIGNCELL is its layout, make.py's
       numbers; each board a rectangle of it laid on its quad (signQ), turned the right way up (the picture is an image bitmap,
       never flipped: v 0 its top row). Each material stays unseen until the picture has landed (no blank board is drawn) */
    const SIGNTEX = { W: 2048, H: 1024, tx: null, mats: [] };
    /* (R52: the station's own boards as its photographs show them: its entrance board over Exit A, its two platform boards; the
       boards 0..17 the row's shops, 12 the coffee shop, 18 the corner's food court, 19 the taxi stand's, 20 the pylon's strip) */
    const SIGNCELL = { entrance: [0, 0, 1024, 200], platZh: [1024, 0, 1536, 224], platTa: [1536, 0, 2048, 224],
                       board: (i) => [(i % 4) * 512, 368 + ((i / 4) | 0) * 80, (i % 4) * 512 + 512, 368 + ((i / 4) | 0) * 80 + 80] };
    function signMat(lit, k, emissive = 0x080604) {
      const m = lit ? B({ color: 0xffffff }) : M({ color: 0xffffff, roughness: 0.72, emissive });
      m.color.multiplyScalar(k); m.visible = !!SIGNTEX.tx; if (SIGNTEX.tx) m.map = SIGNTEX.tx; SIGNTEX.mats.push(m); return m;
    }
    if (have('w52signs')) { parsePend++;
      loadImageTexture('w52signs', 'image/webp').then(tx => { parsePend--; if (!alive) return;
        if (!tx) { console.warn('e5c2 world: the street\'s signs (w52signs) did not load: their boards stay unseen'); return; }
        tx.flipY = false; tx.needsUpdate = true; madeTex.push(tx); SIGNTEX.tx = tx;
        for (const m of SIGNTEX.mats) { m.map = tx; m.visible = true; m.needsUpdate = true; } }); }
    /* a board of the sheet on a quad (a, b, c, d: its corners from the bottom left, anticlockwise as seen) */
    function signQ(mat, a, b, c, d, cell) {
      const [x0, y0, x1, y1] = cell, u0 = x0 / SIGNTEX.W, u1 = x1 / SIGNTEX.W, vT = y0 / SIGNTEX.H, vB = y1 / SIGNTEX.H, Bt = batchOf(mat);
      const nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1, P = [a, b, c, a, c, d], U = [[u0, vB], [u1, vB], [u1, vT], [u0, vB], [u1, vT], [u0, vT]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx / nl, ny / nl, nz / nl); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* a board standing in the plane z = Z (x0..x1, y0..y1), facing +z (f 1) or -z (f -1), as vquadZ lays a picture once */
    function signZ(mat, Z, x0, x1, y0, y1, f, cell) {
      signQ(mat, f > 0 ? [x0, y0, Z] : [x1, y0, Z], f > 0 ? [x1, y0, Z] : [x0, y0, Z], f > 0 ? [x1, y1, Z] : [x0, y1, Z], f > 0 ? [x0, y1, Z] : [x1, y1, Z], cell);
    }
    /* (the boards' looks: the shops' at night as the street's paint is painted, half; a lit box left on; the station's own boards
       lit) */
    const mSignRow = signMat(false, 0.5), mSignLit = signMat(true, 0.85), mSignStation = signMat(true, 0.86);
    /* the café's own board over its door: its name (a plain word, no brand) and a cup, white on black */
    const mCafeSign = (() => { const [c, x] = wCanvas(512, 96), r = rng(52056); x.fillStyle = '#141414'; x.fillRect(0, 0, 512, 96); wSpots(x, 512, 96, r, 20, 0.04);
      /* (R52: its words fitted to the board, measured: at 44 px they ran past its edge, "BAKES" cut to "BAKI") */
      x.fillStyle = '#efeae0'; x.font = '600 44px Helvetica, Arial, sans-serif'; const cw = x.measureText('COFFEE  &  BAKES').width;
      x.font = `600 ${Math.min(44, Math.floor(44 * 336 / Math.max(1, cw)))}px Helvetica, Arial, sans-serif`; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('COFFEE  &  BAKES', 150, 50);
      x.strokeStyle = '#efeae0'; x.lineWidth = 4; x.beginPath(); x.moveTo(70, 34); x.lineTo(74, 70); x.lineTo(108, 70); x.lineTo(112, 34); x.stroke(); x.beginPath(); x.arc(118, 48, 9, -Math.PI / 2, Math.PI / 2); x.stroke();
      x.beginPath(); x.moveTo(62, 76); x.lineTo(120, 76); x.stroke();
      return M({ map: tex(done(THREE, c, false)), roughness: 0.5, emissive: 0x101010 }); })();
    /* (R52) the coffee shop's tables and stools, its tubes; the taxi stand's shelter roof (profiled sheet) */
    const mRoofUnder = M({ map: wPic(wShutter([190, 192, 190], 52061), 0.4, 1.6), roughness: 0.7, metalness: 0.2 });
    const mTableTop = M({ map: wPic(wPaint('#e8e6de', 52065, 50, 0.04), 0.8, 0.8), roughness: 0.3 });
    const mStoolTop = M({ color: 0xe4e2d8, roughness: 0.35 });
    const mPedestal = M({ color: 0x4a4c4e, roughness: 0.5, metalness: 0.4 });
    const mTubeOn = B({ color: 0xf2f8ff }), mTubeOff = M({ color: 0xbcc0c4, roughness: 0.3, emissive: 0x060606 });
    /* the back lane's */
    const mLaneFloor = M({ map: wPic((() => { const [c, x] = wCanvas(256, 256), r = rng(52080); x.fillStyle = '#6e6c66'; x.fillRect(0, 0, 256, 256); wSpots(x, 256, 256, r, 70, 0.08, 10, 60);
      for (let i = 0; i < 2600; i++) { const v = 70 + r() * 60; x.fillStyle = `rgba(${v},${v},${v - 4},0.3)`; x.fillRect(r() * 256, r() * 256, 1, 1); } return c; })(), 1.8, 1.8), roughness: 0.9 });
    const mRearWall = M({ map: wPic(wWeather('#c8c0b0', 52081), 2.4, 3.0), roughness: 0.93 });
    const mPipe = M({ color: 0x8c8e8a, roughness: 0.6 }), mPipeBlack = M({ color: 0x232426, roughness: 0.55, metalness: 0.3 });
    const mAC = M({ map: tex(done(THREE, wACFace(52082), false)), roughness: 0.55 });
    const mACside = M({ color: 0xcfcfc8, roughness: 0.55 });
    const mMeter = M({ color: 0x9a9c98, roughness: 0.6, metalness: 0.2 });
    /* Thailand's (teak, his mat, his cushion, the altar's white lacquer and gold, brass) */
    const mTeakWall = M({ map: wPic(wBoardsUp(52090, [112, 70, 40], 42), 1.4, 1.4), roughness: 0.6, emissive: 0x120a04 });
    const mTeakFloor = M({ map: wPic(wBoards(52091, [104, 64, 36], 44), 1.6, 1.6), roughness: 0.45, emissive: 0x0c0703 });
    const mTeakDark = M({ map: wPic(wBoards(52092, [72, 44, 24], 30), 1.0, 1.0), roughness: 0.5 });
    const mMat = M({ map: tex(done(THREE, wReedMat(52093), false)), roughness: 0.9 });
    const mCushion = M({ map: tex(done(THREE, wCushion(52094), false)), roughness: 0.85 });
    const mLacquer = M({ color: 0xeeeae0, roughness: 0.3, emissive: 0x2a2618 });
    const mGold = M({ color: 0xc8a050, roughness: 0.3, metalness: 0.85, emissive: 0x2a1e08 });
    const mCloth = M({ color: 0xf4f0e6, roughness: 0.9, emissive: 0x302a20 });
    const mShade = M({ color: 0xf0dcb0, roughness: 0.9, emissive: 0x806030, side: THREE.DoubleSide });
    const mGarden = M({ color: 0x141a10, roughness: 1.0 });
    const mNightOut = B({ color: 0x0a0e16 });

    /* AT NIGHT THE OUTSIDE IS PAINTED DARKER than the café (the scene's light is one for the whole chapter, and the café's
       look is the one it is set for: CLAUDE.md, a film set painted at half the brightness wanted): the street and the lane
       at 0.5 (R52: the row's real face, the footpaths, the bollards with it), the field and its worn paths at 0.45, the church
       far off at 0.4; the coffee shop's tables under its own tubes a little under its light */
    for (const m of [mQuarry, ...mFaces, mMould, mSoffit, mAsphalt, mKerb, mPave, mGrass, ...mShutters, mBreeze, mRoofTile, mPipe, mPipeBlack,
                     mLaneFloor, mRearWall, mAC, mACside, mMeter, mDoorSteel, mCreamA, mFacesA, mTileA, mLouvreA, mAlu, mRoofFlat, mAwning, mPaveC,
                     mBollard, mBollardTop, mRoofUnder]) m.color.multiplyScalar(0.5);
    for (const m of [mDirt, mDirtEdge]) m.color.multiplyScalar(0.45);
    mChurch.color.multiplyScalar(0.4);
    mSchoolFace.color.multiplyScalar(0.4);                  // (R52: the school's floors, as far off as the church)
    for (const m of [mTableTop, mStoolTop, mPedestal]) m.color.multiplyScalar(0.85);

    /* ---------------------------------------------- a wall's piece with its picture laid by the world's own metres on every
       face: `faces` 1 +z, 2 -z, 4 +x, 8 -x, 16 top, 32 bottom */
    function boxW(mat, cx, cy, cz, w, h, d, faces = 63) {
      const hw = w / 2, hh = h / 2, hd = d / 2, y0 = cy - hh, y1 = cy + hh;
      if (faces & 1) quad(mat, [cx - hw, y0, cz + hd], [cx + hw, y0, cz + hd], [cx + hw, y1, cz + hd], [cx - hw, y1, cz + hd], cx - hw, y0);
      if (faces & 2) quad(mat, [cx + hw, y0, cz - hd], [cx - hw, y0, cz - hd], [cx - hw, y1, cz - hd], [cx + hw, y1, cz - hd], -(cx + hw), y0);
      if (faces & 4) quad(mat, [cx + hw, y0, cz + hd], [cx + hw, y0, cz - hd], [cx + hw, y1, cz - hd], [cx + hw, y1, cz + hd], -(cz + hd), y0);
      if (faces & 8) quad(mat, [cx - hw, y0, cz - hd], [cx - hw, y0, cz + hd], [cx - hw, y1, cz + hd], [cx - hw, y1, cz - hd], cz - hd, y0);
      if (faces & 16) quad(mat, [cx - hw, y1, cz + hd], [cx + hw, y1, cz + hd], [cx + hw, y1, cz - hd], [cx - hw, y1, cz - hd], cx - hw, -(cz + hd));
      if (faces & 32) quad(mat, [cx - hw, y0, cz - hd], [cx + hw, y0, cz - hd], [cx + hw, y0, cz + hd], [cx - hw, y0, cz + hd], cx - hw, cz - hd);
    }
    /* A VERTICAL QUAD in the plane x = X (z0 to z1, y0 to y1) facing +x (f 1) or -x (f -1), or in the plane z = Z facing
       +z or -z; its picture in metres, or laid once whole (`once`); a CEILING quad facing down */
    function vquadX(mat, X, z0, z1, y0, y1, f, once = false) {
      const a = f > 0 ? [X, y0, z1] : [X, y0, z0], b = f > 0 ? [X, y0, z0] : [X, y0, z1], c = f > 0 ? [X, y1, z0] : [X, y1, z1], d = f > 0 ? [X, y1, z1] : [X, y1, z0];
      if (once) quadUV(mat, a, b, c, d); else quad(mat, a, b, c, d, f > 0 ? -z1 : z0, y0);
    }
    function vquadZ(mat, Z, x0, x1, y0, y1, f, once = false) {
      const a = f > 0 ? [x0, y0, Z] : [x1, y0, Z], b = f > 0 ? [x1, y0, Z] : [x0, y0, Z], c = f > 0 ? [x1, y1, Z] : [x0, y1, Z], d = f > 0 ? [x0, y1, Z] : [x1, y1, Z];
      if (once) quadUV(mat, a, b, c, d); else quad(mat, a, b, c, d, f > 0 ? x0 : -x1, y0);
    }
    const ceilQ = (mat, x0, z0, x1, z1, y) => quad(mat, [x0, y, z1], [x0, y, z0], [x1, y, z0], [x1, y, z1], z0, x0);
    /* a quad whose picture is laid on it once, whole (a sign, a face): UVs 0..1 */
    function quadUV(mat, a, b, c, d) {
      const Bt = batchOf(mat); let nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1, P = [a, b, c, a, c, d], U = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx / nl, ny / nl, nz / nl); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* a quad turned to face up (or down): a roof's top or its underside, whichever way its corners were given */
    function orientQ(mat, a, b, c, d, up) {
      const ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]);
      if ((ny > 0) === up) quad(mat, a, b, c, d); else quad(mat, a, d, c, b);
    }
    /* A BOX WITH ITS EDGES ROUNDED (a cabinet, a fridge, a door: R13's bevel, never a sharp block): a rounded rectangle
       extruded and bevelled by `r`; its pictures in metres; turned ry about y */
    const _rm = new THREE.Matrix4(), _rq = new THREE.Quaternion(), _rv = new THREE.Vector3(), _rs = new THREE.Vector3(1, 1, 1), _ry = new THREE.Vector3(0, 1, 0);
    function rbox(mat, cx, cy, cz, w, h, d, r = 0.01, ry = 0) {
      r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4);
      const sh = new THREE.Shape(), x0 = -w / 2 + r, x1 = w / 2 - r, y0 = -h / 2 + r, y1 = h / 2 - r;
      sh.moveTo(x0, y0); sh.lineTo(x1, y0); sh.lineTo(x1, y1); sh.lineTo(x0, y1); sh.lineTo(x0, y0);
      const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(1e-4, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 2 });
      g.translate(0, 0, -(d - 2 * r) / 2);
      g.computeVertexNormals();
      _rq.setFromAxisAngle(_ry, ry); _rm.compose(_rv.set(cx, cy, cz), _rq, _rs);
      geo(mat, g, _rm);
    }
    /* A TURNED PIECE (a lamp's shade, a stool, a candlestick, a column): a profile [[radius, y], ...] spun about y, its
       picture wrapped once round it; `inside` turns its faces in (a shade's inside) */
    function lathe(mat, prof, x, y, z, n = 24, inside = false, s = 1) {
      const pts = (inside ? prof.slice().reverse() : prof).map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr * s), yy * s));
      const g = new THREE.LatheGeometry(pts, n);
      _rm.makeTranslation(x, y, z); geo(mat, g, _rm);
    }
    /* A WALL along x (its middle at z = mid, `d` thick) or along z (at x = mid), from a0 to a1, y0 to y1, with openings
       [{ a0, a1, y0, y1 }] cut through it, each with its reveals; every piece solid where it stands on the floor he walks
       (v5.03). o: solid, sides (1 the +z / +x face, 2 the -z / -x face), mat2 (the second side's paint), reveals */
    function wallRun(mat, along, mid, d, a0, a1, y0, y1, opens = [], o = {}) {
      const solid = o.solid !== false, sides = o.sides || 3, mat2 = o.mat2 || mat, reveals = o.reveals !== false;
      const cuts = opens.slice().sort((p, q) => p.a0 - q.a0); let at = a0; const hd = d / 2;
      const piece = (a, b, ya, yb, sol) => { if (b - a < 0.005 || yb - ya < 0.005) return;
        const c = (a + b) / 2, h = yb - ya, yc = (ya + yb) / 2;
        if (along === 'x') {
          if (sides & 1) boxW(mat, c, yc, mid, b - a, h, d, 1); if (sides & 2) boxW(mat2, c, yc, mid, b - a, h, d, 2); boxW(mat, c, yc, mid, b - a, h, d, 16 | 32);
          if (sol && solid) solidBox(b - a, Math.max(1.2, h), d, c, Math.max(0.6, yc), mid); }
        else {
          if (sides & 1) boxW(mat, mid, yc, c, d, h, b - a, 4); if (sides & 2) boxW(mat2, mid, yc, c, d, h, b - a, 8); boxW(mat, mid, yc, c, d, h, b - a, 16 | 32);
          if (sol && solid) solidBox(d, Math.max(1.2, h), b - a, mid, Math.max(0.6, yc), c); } };
      const reveal = (a, ya, yb, f) => { if (!reveals || yb - ya < 0.005) return;
        if (along === 'x') vquadX(mat, a, mid - hd, mid + hd, ya, yb, f); else vquadZ(mat, a, mid - hd, mid + hd, ya, yb, f); };
      for (const op of cuts) {
        piece(at, op.a0, y0, y1, true); piece(op.a0, op.a1, y0, op.y0, op.y0 > 0.3); piece(op.a0, op.a1, op.y1, y1, false);
        const ya = Math.max(y0, op.y0), yb = Math.min(y1, op.y1); reveal(op.a0, ya, yb, 1); reveal(op.a1, ya, yb, -1);
        at = op.a1; }
      piece(at, a1, y0, y1, true);
    }
    /* a flat card of painted light lying on a surface or standing in the air (never a light: v9.4); a glow round a bulb */
    const pools = [];
    function pool(x, y, z, w, h, color, opacity, o = {}) {
      const m = new THREE.MeshBasicMaterial({ map: o.map || poolTex, color, transparent: true, opacity, depthWrite: false, blending: o.add === false ? THREE.NormalBlending : THREE.AdditiveBlending, fog: o.fog !== false });
      if (ONEPASS) m.forceSinglePass = true; mats.push(m);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); owned.push(q.geometry);
      q.position.set(x, y, z);
      q.rotation.order = 'YXZ';
      if (o.ry != null) q.rotation.y = o.ry;
      q.rotation.x = o.rx != null ? o.rx : -Math.PI / 2;
      if (o.rz != null) q.rotation.z = o.rz;
      q.renderOrder = 2; (o.parent || sideOf(x)).add(q);
      const rec = { q, m, o0: opacity, look: o.look || null }; pools.push(rec); return rec;
    }
    function glow(x, y, z, s, color, opacity, look = null, parent = null) {
      const m = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
      mats.push(m); const sp = new THREE.Sprite(m); sp.position.set(x, y, z); sp.scale.set(s, s, 1); (parent || sideOf(x)).add(sp);
      const rec = { q: sp, m, o0: opacity, look }; pools.push(rec); return rec;
    }
    /* a mesh switched by a look (a lit tube, a lit window): shown and hidden with it */
    const looked = [];

    /* ---------------------------------------------- the groups, each place's own (the world's tick draws each only while the
       lens can see it: Thailand only from inside its pocket; the back lane only from behind the row) */
    const cafeG = new THREE.Group(); cafeG.name = 'the café'; world.add(cafeG);
    const streetG = new THREE.Group(); streetG.name = 'the street'; world.add(streetG);
    const laneG = new THREE.Group(); laneG.name = 'the back lane'; world.add(laneG);
    const thaiG = new THREE.Group(); thaiG.name = 'Thailand'; world.add(thaiG);
    const sideOf = (x) => (x > 150 ? thaiG : cafeG);
    const things = {};

    /* ================================================================ THE CAFÉ (the plan's 3 A): a small modern café in an
       old shophouse unit, after closing. Its floor polished concrete; its -x party wall the old brick laid bare; its +x wall
       lime-washed, a deep green to the dado behind the bench; the partition at the back white tiles behind the back bar;
       the ceiling the upper floor's boards and joists, painted */
    {
      const C = CAFE_IN, H = C.ceil;
      floor(mConcrete, C.x0, C.z0, C.x1, C.z1, 0);
      ceilQ(mCeil, C.x0, STORE.z1, C.x1, C.z1, H);
      for (let z = C.z1 - 0.55; z > STORE.z1 + 0.2; z -= 0.9) boxW(mJoist, 0, H - 0.11, z, C.x1 - C.x0, 0.22, 0.08, 1 | 2 | 32);
      /* the party walls (0.2 thick), their insides */
      vquadX(mBrick, C.x0, STORE.z0, C.z1, 0, H, 1); solidXZ(C.x0 - 0.2, STORE.z0, C.x0, C.z1);
      vquadX(mDado, C.x1, C.z0, C.z1, 0, 1.12, -1); vquadX(mLime, C.x1, C.z0, C.z1, 1.12, H, -1); solidXZ(C.x1, STORE.z0, C.x1 + 0.2, C.z1);
      boxW(mJoistDark, C.x1 - 0.012, 1.13, (C.z0 + C.z1) / 2, 0.024, 0.04, C.z1 - C.z0 - 0.02, 8 | 16 | 32);   // the dado's rail
      /* THE PARTITION (z -6.62..-6.5): the store's door in it at x 1.1..1.95, white tiles to 1.6 behind the back bar */
      wallRun(mLime, 'x', (STORE.z1 + C.z0) / 2, 0.12, C.x0, C.x1, 0, H, [{ a0: DOOR_STORE.x0, a1: DOOR_STORE.x1, y0: 0, y1: DOOR_STORE.h }], { sides: 3 });
      vquadZ(mSubway, C.z0 + 0.003, C.x0, BACKBAR.x1 + 0.1, BACKBAR.top, 1.62, 1);
      things.storeSolid = solidXZ(DOOR_STORE.x0, STORE.z1, DOOR_STORE.x1, C.z0);
      /* the door frame's architrave on the café side */
      for (const xx of [DOOR_STORE.x0 - 0.035, DOOR_STORE.x1 + 0.035]) boxW(mJoist, xx, DOOR_STORE.h / 2, C.z0 + 0.012, 0.07, DOOR_STORE.h, 0.024, 63);
      boxW(mJoist, (DOOR_STORE.x0 + DOOR_STORE.x1) / 2, DOOR_STORE.h + 0.035, C.z0 + 0.012, DOOR_STORE.x1 - DOOR_STORE.x0 + 0.14, 0.07, 0.024, 63);
      /* the skirting along the lime wall */
      boxW(mSteel, C.x1 - 0.008, 0.05, (C.z0 + C.z1) / 2, 0.016, 0.1, C.z1 - C.z0, 8 | 16);
      flush(cafeG);
    }
    /* ---------------------------------------------- THE GLASS FRONT (z 3.0): black steel frames, a black kick panel, the
       door at x 1.15..2.05 (a push bar, a pull handle, the CLOSED sign hung on its glass inside), the transom over the door
       head, the steel fascia to the ceiling; on its outside the café's board over the five-foot way */
    const FZ = CAFE_IN.z1;
    {
      const X0 = CAFE_IN.x0, X1 = CAFE_IN.x1, Hd = DOOR_FRONT.h, Hg = 3.0;
      for (const [a, b] of [[X0, DOOR_FRONT.x0], [DOOR_FRONT.x1, X1]]) {
        vquadZ(mGlassFront, FZ + 0.02, a, b, 0.18, Hd, 1);                          // the fixed panes, sill to door head
        boxW(mSteel, (a + b) / 2, 0.09, FZ + 0.02, b - a, 0.18, 0.05, 63);          // the kick panel
      }
      vquadZ(mGlassFront, FZ + 0.02, X0, X1, Hd + 0.05, Hg, 1);                     // the transom's glass
      boxW(mSteel, 0, Hd + 0.025, FZ + 0.02, X1 - X0, 0.05, 0.08, 63);              // the transom bar
      boxW(mSteel, 0, Hg + 0.02, FZ + 0.02, X1 - X0, 0.04, 0.08, 63);
      boxW(mSteel, 0, (Hg + CAFE_IN.ceil) / 2 + 0.02, FZ + 0.02, X1 - X0, CAFE_IN.ceil - Hg - 0.04, 0.06, 1 | 2);   // the fascia
      for (const xx of [X0 + 0.03, -0.65, DOOR_FRONT.x0 - 0.025, DOOR_FRONT.x1 + 0.025, X1 - 0.03]) boxW(mSteel, xx, Hg / 2, FZ + 0.02, 0.05, Hg, 0.08, 63);
      boxW(mSteel, (X0 - 0.65) / 2, 1.05, FZ + 0.02, -0.65 - X0, 0.035, 0.05, 63);   // a mid rail in the wide pane
      vquadZ(mSteel, FZ + 0.06, X0 - 0.2, X1 + 0.2, GY_WAY - 0.005, 0.0, 1);   // the threshold's edge, down to the five-foot way
      solidXZ(X0, FZ, DOOR_FRONT.x0, FZ + 0.1, 2.4); solidXZ(DOOR_FRONT.x1, FZ, X1, FZ + 0.1, 2.4);
      flush(cafeG);
    }
    /* THE FRONT DOOR'S LEAF on its own pivot (hinge at x 2.05, it opens outward onto the five-foot way: `frontDoor(k)`):
       black steel stiles and rails round one tall pane, a long steel pull outside, a push bar inside */
    {
      const w = DOOR_FRONT.x1 - DOOR_FRONT.x0 - 0.01, h = DOOR_FRONT.h - 0.01;
      const piv = new THREE.Group(); piv.position.set(DOOR_FRONT.x1 - 0.005, 0, FZ + 0.02); cafeG.add(piv); things.frontDoorPivot = piv;
      const g = new THREE.Group(); piv.add(g);
      rbox(mSteel, -w / 2, h - 0.04, 0, w, 0.08, 0.045, 0.006); rbox(mSteel, -w / 2, 0.11, 0, w, 0.22, 0.045, 0.006);
      rbox(mSteel, -0.035, h / 2, 0, 0.07, h, 0.045, 0.006); rbox(mSteel, -w + 0.035, h / 2, 0, 0.07, h, 0.045, 0.006);
      vquadZ(mGlassFront, 0, -w + 0.07, -0.07, 0.22, h - 0.08, 1);
      bar(mSteelBr, [-w + 0.1, 0.7, 0.06], [-w + 0.1, 1.5, 0.06], 0.014, 10);             // the pull outside (by the latch edge)
      bar(mSteelBr, [-w + 0.1, 0.7, 0.035], [-w + 0.1, 0.7, 0.06], 0.01, 8); bar(mSteelBr, [-w + 0.1, 1.5, 0.035], [-w + 0.1, 1.5, 0.06], 0.01, 8);
      bar(mSteelBr, [-w + 0.1, 1.05, -0.06], [-0.12, 1.05, -0.06], 0.014, 10);            // the push bar inside
      flush(g);
      things.frontDoorSolid = solidXZ(DOOR_FRONT.x0, FZ, DOOR_FRONT.x1, FZ + 0.1, 2.4);
    }

    /* ================================================================ THE COUNTER'S SIDE (the back half): the counter
       (w52counter), the till on it at its -x end (w52till), the espresso machine (Meshy's, later), the cake case (made
       here: a glass case on a steel plinth, empty for the night), the owner's shelf on the wall beside the till (w52shelf);
       behind it the back bar along the partition (made here: white cabinets, a brushed steel top, the sink sunk in it and a
       gooseneck tap), the cups' shelf over it, the menu board (w52menu), the fridge (made here); the pendants over the
       counter; the coat hook by the store's door (w52hook) and the jacket on it */
    /* a model at a place, its collision a stand-in box from the floor (w along its own x, d along its own z) that stays
       whether the model has landed or not */
    function place(name, key, x, y, z, ry, o = {}) {
      const g = stand(key, x, y, z, ry, Object.assign({ parent: o.parent || sideOf(x) }, o));
      g.name = name; things[name] = g;
      if (o.solid) { const [w, d, h] = o.solid; things[name + 'Solid'] = solidBox(w, h || 1.2, d, x, (h || 1.2) / 2, z, ry); }
      return g;
    }
    place('counter', WK.counter, COUNTER.cx, 0, COUNTER.cz, 0, { solid: [COUNTER.x1 - COUNTER.x0, COUNTER.z1 - COUNTER.z0, COUNTER.top] });
    /* (the till faces the staff: its screen to -z) */
    place('till', WK.till, TILL.x, TILL.y, TILL.z, Math.PI, { done: (m) => m.traverse(q => { if (!q.isMesh) return;
      for (const mt of [].concat(q.material)) if (mt && /screen/i.test(mt.name || '')) { mt.emissive = new THREE.Color(0x6a90c8); mt.emissiveIntensity = 0.9; things.tillScreen = mt; } }) });
    /* (the machine's body 0.65 deep to its drip tray's front, the group handles 10 cm more: its back 3 cm in from the customers'
       edge, its drip tray 3 cm in from the staff's, the handles out over the staff's side as a real machine's; build 6, measured
       slice by slice) */
    place('espresso', WK.espresso, -1.2, COUNTER.top, -4.60, Math.PI);
    place('shelf', WK.shelf, SHELF.x, SHELF.y, SHELF.z, Math.PI / 2);
    place('menu', WK.menu, -0.55, 1.72, CAFE_IN.z0 + 0.017, 0);
    place('hook', WK.hook, 2.25, 1.6, CAFE_IN.z0 + 0.042, 0);
    /* (its own footprint solid, 0.46 wide and 0.28 out from the wall, 5 cm clear of the store door's frame: build 9's lens
       measure, tools/probes/lensclip.mjs, walked the eye 6 cm into it from the corner beside it, and looking up into the hook) */
    place('jacket', WK.jacket, 2.25, 0.98, CAFE_IN.z0 + 0.145, 0, { solid: [0.46, 0.28, 1.7] });   // (hung on the hook's tip: its top at 1.68)
    {
      /* THE CAKE CASE (empty, its light off for the night): a steel plinth, glass on four sides and its top, two glass shelves */
      const x = -0.45, z = COUNTER.cz, y0 = COUNTER.top, w = 0.62, d = 0.46, h = 0.42;
      rbox(mSteelBr, x, y0 + 0.03, z, w, 0.06, d, 0.006);
      for (const [a, b, c2, dd] of [[x - w / 2 + 0.005, z, 0.01, d], [x + w / 2 - 0.005, z, 0.01, d]]) rbox(mSteel, a, y0 + 0.06 + h / 2, b, c2, h, dd, 0.003);
      vquadZ(mGlassCase, z + d / 2 - 0.005, x - w / 2 + 0.01, x + w / 2 - 0.01, y0 + 0.06, y0 + 0.06 + h, 1);
      vquadZ(mGlassCase, z - d / 2 + 0.005, x - w / 2 + 0.01, x + w / 2 - 0.01, y0 + 0.06, y0 + 0.06 + h, -1);
      quad(mGlassCase, [x - w / 2, y0 + 0.06 + h, z + d / 2], [x + w / 2, y0 + 0.06 + h, z + d / 2], [x + w / 2, y0 + 0.06 + h, z - d / 2], [x - w / 2, y0 + 0.06 + h, z - d / 2]);
      quad(mGlassCase, [x - w / 2 + 0.01, y0 + 0.26, z + d / 2 - 0.01], [x + w / 2 - 0.01, y0 + 0.26, z + d / 2 - 0.01], [x + w / 2 - 0.01, y0 + 0.26, z - d / 2 + 0.01], [x - w / 2 + 0.01, y0 + 0.26, z - d / 2 + 0.01]);
      rbox(mSteel, x, y0 + 0.06 + h + 0.012, z, w, 0.024, d, 0.004);
      /* THE BACK BAR along the partition: white cabinets on a black plinth, a brushed steel top with its upstand, the sink
         sunk in it, a gooseneck tap; a timber shelf over it with the cups (w52cup, w52glass) */
      const B0 = BACKBAR;
      rbox(mSteel, (B0.x0 + B0.x1) / 2, 0.05, (B0.z0 + B0.z1) / 2 + 0.03, B0.x1 - B0.x0 - 0.02, 0.1, B0.z1 - B0.z0 - 0.08, 0.004);
      rbox(mWhiteCab, (B0.x0 + B0.x1) / 2, 0.1 + (B0.top - 0.14) / 2, (B0.z0 + B0.z1) / 2, B0.x1 - B0.x0 - 0.01, B0.top - 0.14, B0.z1 - B0.z0 - 0.02, 0.008);
      for (let xx = B0.x0 + 0.33; xx < B0.x1 - 0.1; xx += 0.6) boxW(mSteelBr, xx, B0.top - 0.12, B0.z1 + 0.003, 0.12, 0.012, 0.012, 63);   // the doors' pulls
      for (let xx = B0.x0 + 0.6; xx < B0.x1 - 0.1; xx += 0.6) boxW(mSteel, xx, 0.1 + (B0.top - 0.14) / 2, B0.z1 + 0.001, 0.004, B0.top - 0.16, 0.004, 1);
      const s0 = B0.sink - 0.24, s1 = B0.sink + 0.24, sz0 = B0.z0 + 0.1, sz1 = B0.z1 - 0.1, ty = B0.top - 0.02;
      boxW(mSteelBr, (B0.x0 + s0) / 2, ty, (B0.z0 + B0.z1) / 2, s0 - B0.x0, 0.04, B0.z1 - B0.z0, 63);
      boxW(mSteelBr, (s1 + B0.x1) / 2, ty, (B0.z0 + B0.z1) / 2, B0.x1 - s1, 0.04, B0.z1 - B0.z0, 63);
      boxW(mSteelBr, B0.sink, ty, (B0.z0 + sz0) / 2, s1 - s0, 0.04, sz0 - B0.z0, 63); boxW(mSteelBr, B0.sink, ty, (sz1 + B0.z1) / 2, s1 - s0, 0.04, B0.z1 - sz1, 63);
      /* the basin: its four sides and its floor, 0.18 deep, a drain */
      const by = ty - 0.2;
      vquadX(mSteelBr, s0, sz0, sz1, by, ty, 1); vquadX(mSteelBr, s1, sz0, sz1, by, ty, -1);
      vquadZ(mSteelBr, sz0, s0, s1, by, ty, 1); vquadZ(mSteelBr, sz1, s0, s1, by, ty, -1); floor(mSteelBr, s0, sz0, s1, sz1, by);
      lathe(mRubber, [[0.0, 0], [0.03, 0], [0.03, 0.002], [0, 0.002]], B0.sink, by + 0.001, (sz0 + sz1) / 2, 16);
      boxW(mSteelBr, (B0.x0 + B0.x1) / 2, B0.top + 0.06, B0.z0 + 0.01, B0.x1 - B0.x0, 0.12, 0.02, 1 | 16);   // the upstand
      /* the tap: a round foot, a gooseneck swung over the basin, its lever */
      lathe(mSteelBr, [[0, 0], [0.028, 0], [0.028, 0.012], [0.018, 0.02], [0.016, 0.2], [0, 0.2]], TAP.x, B0.top, TAP.z - 0.02, 20);
      { const pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI; pts.push([TAP.x, B0.top + 0.2 + Math.sin(a) * 0.09, TAP.z - 0.02 + (1 - Math.cos(a)) * 0.08]); }
        for (let i = 0; i < pts.length - 1; i++) bar(mSteelBr, pts[i], pts[i + 1], 0.011, 10);
        lathe(mSteelBr, [[0, 0], [0.013, 0], [0.013, 0.03], [0, 0.03]], TAP.x, B0.top + 0.17, TAP.z + 0.14, 12);
        bar(mSteelBr, [TAP.x + 0.02, B0.top + 0.16, TAP.z - 0.02], [TAP.x + 0.1, B0.top + 0.2, TAP.z - 0.02], 0.007, 8); }
      /* the cups' shelf: a timber board on two hidden pins, the cups on it upside down in a row */
      rbox(mOakDark, -1.8, 1.82, B0.z0 + 0.13, 1.2, 0.035, 0.24, 0.004);
      /* THE FRIDGE: an upright stainless chiller, a solid door, a recessed handle, its kick grille, a small blue light */
      const F = FRIDGE, fx = (F.x0 + F.x1) / 2, fz = (F.z0 + F.z1) / 2;
      rbox(mSteelBr, fx, F.h / 2 + 0.06, fz, F.x1 - F.x0, F.h - 0.12, F.z1 - F.z0, 0.012);
      rbox(mSteel, fx, 0.04, fz + 0.03, F.x1 - F.x0 - 0.04, 0.08, F.z1 - F.z0 - 0.06, 0.004);
      boxW(mSteel, fx, F.h - 0.1, F.z1 + 0.002, F.x1 - F.x0 - 0.06, 0.004, 0.004, 1);
      rbox(mSteel, F.x0 + 0.06, 1.15, F.z1 + 0.012, 0.03, 0.5, 0.02, 0.008);
      /* the pendants over the counter (three: on) */
      flush(cafeG);
      solidXZ(B0.x0, B0.z0, B0.x1, B0.z1, B0.top); solidXZ(F.x0, F.z0, F.x1, F.z1, F.h);
    }
    /* the tap's spout, where the glass is filled (c_play.js SPOT.tap reads its place) */
    things.tap = new THREE.Object3D(); things.tap.name = 'the tap'; things.tap.position.set(TAP.x, TAP.y, TAP.z); cafeG.add(things.tap);
    /* the cups on their shelf, upside down (THINGS' w52cup), and the glasses (w52glass); the cake case's glass is above */
    { const L = []; for (let i = 0; i < 6; i++) L.push({ x: -2.3 + i * 0.12, y: 1.838 + 0.068, z: BACKBAR.z0 + 0.13, ry: 0.3 * i, rx: Math.PI });
      many(WK.cup, L, cafeG, 0.02);
      const G = []; for (let i = 0; i < 5; i++) G.push({ x: -1.62 + i * 0.09, y: 1.838, z: BACKBAR.z0 + 0.12, ry: 0 });
      many(WK.glass, G, cafeG, 0.02); }
    /* ON THE BACK BAR (build 6): the grinder at its +x end, its fork to the staff (+z), its back 2 cm off the upstand, seen from
       the room in the gap past the counter's end (at x -0.6 the room saw it through the empty cake case's glass, a grinder in
       the case); a pothos at its -x end under the cups' shelf (0.35 tall: its top 0.57 under the shelf) */
    place('grinder', WK.grinder, -0.08, BACKBAR.top, BACKBAR.z0 + 0.04 + 0.2, 0);
    place('pothos', WK.pothos, -2.22, BACKBAR.top, BACKBAR.z0 + 0.05 + 0.17, 0);

    /* ================================================================ THE SEATING (the front half): the bench seat along the
       +x wall (w52bench), Darren's table before it (w52table) with the two cups of kopi on it and his chair across
       (w52chair), five more tables, three with their chairs up for the night, the window table's chair down (ending A);
       the wall clock over the bench's head end (w52clock); plants by the glass (Meshy's, later) */
    place('bench', WK.bench, (BENCH.x0 + BENCH.x1) / 2, 0, BENCH.cz, -Math.PI / 2, { solid: [BENCH.z1 - BENCH.z0, BENCH.x1 - BENCH.x0, BENCH.seat] });
    /* DARREN'S TABLE moves (the first order: "Move the table away from him"): its group, its model, its two cups, its
       collision move together (`WORLD.tableAt(k)`: 0 where it stands, 1 slid clear toward the window) */
    {
      const g = new THREE.Group(); g.name = 'Darren\'s table'; g.position.set(TABLE.x, 0, TABLE.z); cafeG.add(g); things.table = g;
      const m = stand(WK.table, 0, 0, 0, 0, { parent: g }); m.name = 'the table';
      /* (his cup on his left, 22 cm along the table from its middle: where it stood, 0.2 toward him, his hands went into it as he
         talked with his forearms on the table, 6.5 cm in; here his hands keep 12 cm and more from it over every take he sits in:
         tools/probes/e5c2talk.mjs, build 4) */
      things.cupDarren = stand(WK.saucer, 0.0, TABLE.top + 0.001, 0.22, 0, { parent: g });
      stand(WK.kopi, 0, 0.0085, 0, 0.6, { parent: things.cupDarren });
      things.cupHis = stand(WK.saucer, -0.18, TABLE.top + 0.001, -0.1, 0, { parent: g });
      stand(WK.kopi, 0, 0.0085, 0, 2.4, { parent: things.cupHis });
      things.tableSolid = solidBox(TABLE.r * 2, TABLE.top, TABLE.r * 2, TABLE.x, TABLE.top / 2, TABLE.z);
    }
    place('hisChair', WK.chair, HIS_CHAIR.x, 0, HIS_CHAIR.z, HIS_CHAIR.ry, { solid: [0.44, 0.46, 0.9] });
    for (const T of TABLES) {
      place('table_' + T.name, WK.table, T.x, 0, T.z, 0, { solid: [0.7, 0.7, 0.75] });
      if (T.up) for (const s of [-1, 1]) {
        /* a chair upturned on the table: its seat flat on the top (2 mm over it: v19.3), its legs up, its back over the edge */
        const g = place('chairUp_' + T.name + (s > 0 ? 'b' : 'a'), WK.chair, T.x, TABLE.top, T.z + s * UP_OFF, s > 0 ? 0 : Math.PI, {
          done: (m) => { m.rotation.x = Math.PI; m.position.y = CHAIR_SEAT + 0.002; } });
        g.userData.up = true;
      }
    }
    /* (build 13: these two are the chairs he puts up as the café closes: `moves`, so their level is read from where they are) */
    place('windowChair', WK.chair, WINDOW_SEAT.x, 0, WINDOW_SEAT.z, WINDOW_SEAT.ry, { solid: [0.44, 0.46, 0.9], moves: true });
    place('t6chair', WK.chair, 0.05, 0, -0.8, 0, { solid: [0.44, 0.46, 0.9], moves: true });
    place('wallclock', WK.clock, CLOCK.x - 0.02, CLOCK.y, CLOCK.z, -Math.PI / 2, { done: (m) => clockHands(m) });
    place('sign', WK.sign, 0, 1.42, -0.03, 0, { parent: things.frontDoorPivot });
    things.sign.position.set(-(DOOR_FRONT.x1 - DOOR_FRONT.x0) / 2, 1.42, -0.03);   // (in the door's frame: on its glass, inside, CLOSED to the street)
    /* THE PLANTS (build 6): a monstera in the corner by the glass (0.78 by 0.56 by 0.9 tall: turned its narrow way to the -x wall,
       2 cm off it and the glass, 7 cm clear of the window table), a rubber plant by the bench's head end (0.4 by 0.3 by 0.7, 15 cm
       off the bench, clear of Darren's arms where he lies); their collision their pots (measured: 0.3 and 0.22 across) */
    place('monstera', WK.monstera, -2.2, 0, 2.58, Math.PI / 2, { solid: [0.36, 0.36, 0.9] });
    place('rubber', WK.rubber, 2.25, 0, -2.7, Math.PI / 2, { solid: [0.26, 0.26, 0.7] });
    /* THE PENDANTS: black enamel domes on cords from small ceiling roses; three over the counter and the one over Darren's
       table lit (the service lights left on), the four over the other tables off */
    const PENDANTS = [{ x: -2.0, z: COUNTER.cz, y: 2.05, on: 'counter' }, { x: -1.25, z: COUNTER.cz, y: 2.05, on: 'counter' }, { x: -0.5, z: COUNTER.cz, y: 2.05, on: 'counter' },
      { x: TABLE.x, z: TABLE.z, y: 2.1, on: 'seat' }, ...TABLES.slice(0, 4).map(T => ({ x: T.x, z: T.z, y: 2.1, on: null }))];
    for (const P of PENDANTS) {
      const H = CAFE_IN.ceil;
      lathe(mShadeBlack, [[0.02, 0.2], [0.04, 0.19], [0.1, 0.13], [0.15, 0.04], [0.16, 0.0]], P.x, P.y, P.z, 28, true);
      lathe(mShadeIn, [[0.02, 0.198], [0.04, 0.188], [0.1, 0.128], [0.15, 0.038], [0.158, 0.002]], P.x, P.y, P.z, 28);
      lathe(mBrass, [[0.0, 0.2], [0.022, 0.2], [0.022, 0.24], [0.0, 0.24]], P.x, P.y, P.z, 14);
      lathe(P.on ? mBulbOn : mBulbOff, [[0.0, 0.07], [0.03, 0.08], [0.035, 0.11], [0.02, 0.15], [0.0, 0.15]], P.x, P.y, P.z, 14);
      bar(mCord, [P.x, P.y + 0.24, P.z], [P.x, H - 0.03, P.z], 0.004, 6);
      lathe(mShadeBlack, [[0.0, 0], [0.05, 0], [0.05, 0.03], [0.0, 0.03]], P.x, H - 0.03, P.z, 16);
    }
    flush(cafeG);

    /* ================================================================ THE STORE (behind the partition, seen only through its
       doors in ending C's film): a steel rack of cartons, a mop sink, the back door onto the lane */
    {
      const S0 = STORE;
      floor(mConcrete, S0.x0, S0.z0, S0.x1, S0.z1, 0);
      vquadX(mLime, S0.x1, S0.z0, S0.z1, 0, S0.ceil, -1);
      ceilQ(mLime, S0.x0, S0.z0, S0.x1, S0.z1, S0.ceil);
      for (let i = 0; i < 4; i++) { const y = 0.15 + i * 0.5; boxW(mSteelBr, -1.4, y, -7.65, 1.8, 0.025, 0.5, 63);
        for (let k = 0; k < 4; k++) if ((i + k) % 3) rbox(mCarton, -2.1 + k * 0.45, y + 0.16, -7.65, 0.38, 0.28, 0.4, 0.008); }
      for (const xx of [-2.28, -0.52]) for (const zz of [-7.88, -7.42]) bar(mSteelBr, [xx, 0, zz], [xx, 1.9, zz], 0.012, 6);
      rbox(mSteelBr, 0.3, 0.3, -7.7, 0.55, 0.6, 0.5, 0.01);
      /* the back wall (0.2 thick) with its door at x 1.1..2.0: the lane's side is the lane's */
      wallRun(mLime, 'x', S0.z0 - 0.1, 0.2, S0.x0, S0.x1, 0, S0.ceil, [{ a0: DOOR_BACK.x0, a1: DOOR_BACK.x1, y0: 0, y1: DOOR_BACK.h }], { sides: 1, solid: false });
      flush(cafeG);
    }
    /* THE STORE'S DOOR and THE BACK DOOR, each a leaf made here on its own pivot (`storeDoor(k)`, `backDoor(k)`, 1 open):
       the store's a painted timber door with a round vision window and a steel kick plate; the back door a steel door */
    function doorLeaf(mat, w, h, porthole) {
      const g = new THREE.Group();
      rbox(mat, -w / 2, h / 2, 0, w, h, 0.045, 0.008);
      if (porthole) { lathe(mSteelBr, [[0.13, -0.026], [0.15, -0.026], [0.15, 0.026], [0.13, 0.026]], 0, 0, 0, 24); }
      boxW(mSteelBr, -w / 2, 0.12, 0.025, w - 0.04, 0.22, 0.003, 1); boxW(mSteelBr, -w / 2, 0.12, -0.025, w - 0.04, 0.22, 0.003, 2);
      bar(mSteelBr, [-w + 0.08, 1.02, 0.04], [-w + 0.08, 1.02, -0.04], 0.009, 8);
      for (const s of [1, -1]) bar(mSteelBr, [-w + 0.08, 1.02, s * 0.04], [-w + 0.16, 1.02, s * 0.05], 0.009, 8);
      flush(g);
      return g;
    }
    {
      const ws = DOOR_STORE.x1 - DOOR_STORE.x0 - 0.01;
      const piv = new THREE.Group(); piv.position.set(DOOR_STORE.x1 - 0.005, 0, (STORE.z1 + CAFE_IN.z0) / 2); cafeG.add(piv); things.storeDoorPivot = piv;
      piv.add(doorLeaf(mDoorGreen, ws, DOOR_STORE.h - 0.01, false));
      /* (its round window: a ring of steel and its glass, in the leaf's own frame) */
      const ring = new THREE.Group(); ring.position.set(-ws / 2, 1.5, 0); ring.rotation.x = Math.PI / 2; piv.add(ring);
      lathe(mSteelBr, [[0.12, -0.03], [0.145, -0.03], [0.145, 0.03], [0.12, 0.03]], 0, 0, 0, 28); flush(ring);
      const gl = new THREE.Mesh(new THREE.CircleGeometry(0.12, 28), mGlassCase); gl.position.set(-ws / 2, 1.5, 0); piv.add(gl); owned.push(gl.geometry);
      const wb = DOOR_BACK.x1 - DOOR_BACK.x0 - 0.01;
      const pb = new THREE.Group(); pb.position.set(DOOR_BACK.x1 - 0.005, 0, STORE.z0 - 0.1); cafeG.add(pb); things.backDoorPivot = pb;
      pb.add(doorLeaf(mDoorSteel, wb, DOOR_BACK.h - 0.01, false));
    }

    /* DARREN'S CAFÉ AS SUCH A CAFÉ REALLY IS (2 Jan 2027, Chad's R391, R392 "Many chapters still look bad", R346 "Many of them lack proper textures and details and geometry", R363, R454). Modelled whole from photographs of shophouse cafés of this very quarter and of two others (masters/up/e5c2/cafe/cafe.py), on these very numbers: his brick, his lime wash over its green, his joists
       and boards, his glass front's steel, the back bar, the chiller, the shades, each where it stands here, its light followed once for each of its lamps apart (the one over the seat, the three over the counter, the street's white through the glass), so that a lamp that dips takes its own light with it. What is his and is moved, sat on or read stays his: the tables, the chairs, the
       bench, the counter, the till, the doors, the glass, the plants. What the new one stands for stays behind it, undrawn, and is drawn if its file never lands */
    { const P9 = ctx.props, K9 = 'ph_cafe'; if (P9 && P9.place && P9.has && P9.has(K9)) { const OLD9 = new Set([mConcrete, mCeil, mJoist, mBrick, mDado, mLime, mJoistDark, mSubway, mSteel, mSteelBr, mWhiteCab, mOakDark, mRubber, mShadeBlack, mShadeIn, mBrass, mBulbOn, mBulbOff, mCord]);
      /* (its three lamps as strong as his own pictures of 26 December have them, and as white: eight moments held against his, paint by paint, tools/place/paintfit.py; his brick and his boards are greyer than the real ones, his ceiling lighter) */
      const CAFE9 = [2.4, 2.5, 2.9], CAFE9S = [5.0, 4.0, 2.8];      /* (the second: what comes in from the street at night, warm as its lamps are: where he walks about with the cafe's own lamps low it lights the walls alone, and they stood blue there; his are warm and beige) */
      P9.place(cafeG, K9, { paints: { lime5: [0.65, 0.66, 0.68], brick5: [0.45, 0.62, 0.92], dado5: [0.47, 0.45, 0.80], joist5: [1.8, 2.2, 2.6], board5: [0.80, 0.97, 1.15], floor5: [0.85, 0.83, 0.85], tile5: 1.2, ss5: [0.26, 0.19, 0.13], rail5: [0.32, 0.55, 0.35], plinth5: [0.6, 0.4, 0.35] }, light: [K9 + 'a', K9 + 'b'], mix: [K9 + 'am', K9 + 'bm'], shade: K9 + 's', env: K9 + 'env', sun: [0, 1, 0], power: 0.0001, top: 2.4, film: 1.25, who: 0.62, lamp: 1, fog: false,
        with: () => { const L = [], b = new THREE.Box3(), c = new THREE.Vector3();
          for (const o of cafeG.children) if (o.isMesh && !o.isSkinnedMesh && OLD9.has(o.material) && !/^(place|dress|fill|props):/.test(o.name)) { o.updateWorldMatrix(true, false); b.setFromObject(o).getCenter(c); if (c.z > STORE.z1 - 0.3) L.push(o); }      /* (the store behind, its rack and cartons, stays as it is) */
          for (const q of pools) if (q.q.parent === cafeG && /^(seat|counter|street)$/.test(q.look || '')) { const v = q.q.position; if (Math.abs(v.x) < 2.6 && v.z > -6.6 && v.z < 3 && (v.y < 0.02 || v.y > 3.5 || q.q.rotation.x === 0)) L.push(q.q); }      /* (the light once painted on the floor, the boards and the walls: it is worked out now; what lies on his counter, table and bench stays) */
          return L; },
        then: (g, U) => { let was = ''; const c = (k) => CAFE9.map(v => v * k), follow = () => { const a = lightK('seat'), b = lightK('counter'), t = lightK('street'), sig = [a, b, t].map(v => v.toFixed(3)).join(); if (sig === was) return; was = sig;
          const s9 = CAFE9S.map(v => v * t); U.lamps({ pages: [[c(a), c(b), s9], [c(a), c(b), s9]], back: [c(0.4 * a + 0.5 * b + 0.1 * t), c(0.4 * a + 0.5 * b + 0.1 * t)], lit: { seat: [1, 1, 1].map(v => v * Math.max(0.03, a)), counter: [1, 1, 1].map(v => v * Math.max(0.03, b)), street: [0, 0, 0] } }); }; U.follow = follow; U.again = () => { was = ''; follow(); }; follow(); } }); } }

    /* ================================================================ THE STREET AND ALL ROUND IT AT NIGHT (R52, 6 Dec 2026: "Match
       the real aljunied, do your research , get photos, and do it properly and accurately"). The real place, measured from the
       map (OpenStreetMap), two satellite pictures, the 2021 street map and forty photographs (docs/research/V30.0-ALJUNIED.md,
       "R52"; the photographs kept on the working machine only): Lorong 25A Geylang, the café its row's No. 84, the third unit
       from Aljunied station's side. Its frame: x along the row (+x south, toward Sims Avenue), z out of the café's front.
         THE ROW (Lorong 25A's east side): the station end's block, Nos. 90 to 82 (x -18.2..7.8), a 1970s row of three storeys
           under a flat roof (red brick-tile spandrels under bands of windows, louvred vents over them, cream ledges, the
           air-conditioners, a cream parapet), its end cut on the station's line, Nos. 88 and 90 the coffee shop; the driveway to
           the back lane (x 7.8..15.6); block B, two-storey shophouses under red clay tiles (Nos. 80 to 64) and the corner block
           (62 to 56, its corner a food court) down to Sims Avenue
         LORONG 25A: two lanes and the far side's parking bays (z 5.6..15.2), double yellow lines at its kerbs, the far footpath
           (z 15.2..17.0); at its north end the turning area under the station's side, hatched in white; the taxi stand
         ACROSS IT: the open field (grass, its worn dirt paths, its clump of trees), the path along the station's foot, Lorong 25
           and the car park toward Sims Avenue, the church far off
         ALJUNIED STATION on its own line (STN, below): from behind the row on the right to straight ahead out of the door
         SIMS AVENUE (ending D): its stretch past the junction, the bus stop 81011 round the corner
       Generic words only on every sign (v9.3); the place's real names kept (R49) */
    const UNITS = [];                        // block A (Nos. 90 to 82): its units' fronts and their backs on the lane
    for (let k = -3; k <= 1; k++) UNITS.push({ cx: k * STREET.unit, x0: k * STREET.unit - 2.6, x1: k * STREET.unit + 2.6, cafe: k === 0, k, no: 84 - 2 * k });
    const ROWB = [];                         // block B (Nos. 80 to 64) and the corner block's units on Lorong 25A (62 to 58)
    for (let i = 0; i < 12; i++) ROWB.push({ x0: STREET.b0 + i * STREET.unit, x1: STREET.b0 + (i + 1) * STREET.unit, cx: STREET.b0 + (i + 0.5) * STREET.unit, i, no: 80 - 2 * i });
    /* where a point is off Sims Avenue's middle line (+ toward its north side, the row's), and how far along it from the junction */
    const simsOff = (x, z) => (x - SIMS.o[0]) * SIMS.n[0] + (z - SIMS.o[1]) * SIMS.n[1];
    const simsAlong = (x, z) => (x - SIMS.o[0]) * SIMS.d[0] + (z - SIMS.o[1]) * SIMS.d[1];
    const simsAt = (t, off) => [SIMS.o[0] + t * SIMS.d[0] + off * SIMS.n[0], SIMS.o[1] + t * SIMS.d[1] + off * SIMS.n[1]];
    /* a strip laid on the ground between two points (a painted line, a path), `w` wide, at height y */
    function strip(mat, a, b, w, y) {
      const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); if (L < 1e-3) return;
      const nx = -dz / L * w / 2, nz = dx / L * w / 2;
      orientQ(mat, [a[0] - nx, y, a[1] - nz], [b[0] - nx, y, b[1] - nz], [b[0] + nx, y, b[1] + nz], [a[0] + nx, y, a[1] + nz], true);
    }
    /* a flat piece of ground of any convex outline [[x, z], ...], facing up */
    /* a flat piece of ground of any outline, facing up: (R52) its way round read from its whole area, never its first corner,
       and cut into triangles that stay inside it (three's ear-clipping), so an outline with a corner turned in is drawn whole
       (the field's first piece, turned in at its second corner, faced down and was never drawn); its picture in metres (x, -z) */
    function groundPoly(mat, pts, y) {
      const V = pts.map(([x, z]) => new THREE.Vector2(x, z)), tris = THREE.ShapeUtils.triangulateShape(V, []), Bt = batchOf(mat);
      for (const [i0, i1, i2] of tris) {
        const a = pts[i0], b = pts[i1], c = pts[i2], up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0;
        for (const q of up ? [a, b, c] : [a, c, b]) { Bt.p.push(q[0], y, q[1]); Bt.n.push(0, 1, 0); Bt.u.push(q[0], -q[1]); }
      }
    }
    /* an upright wall from (x0, z0) to (x1, z1) seen from the side its outward normal `f` points (±1 flips it) */
    function wallXZ(mat, x0, z0, x1, z1, y0, y1, f = 1) { if (f > 0) wall(mat, x0, z0, x1, z1, y0, y1); else wall(mat, x1, z1, x0, z0, y0, y1); }

    /* ---------------------------------------------- BLOCK A, the station end's row (Nos. 90 to 82), as its photographs show it:
       the five-foot way under the upper floors on its piers; above, two storeys (3.5..7.1, 7.1..10.5) each a cream ledge at its
       floor, a band of red brick tiles, a band of aluminium windows (curtains lit or dark behind them), a hood over them and the
       louvred vents above; cream pilasters at the party walls; the parapet; air-conditioners on brackets; the shops' shutters and
       boards below; the café's own glass and board (built with the café) */
    {
      const rr = rng(52100), S0 = STREET, FACE = S0.way, XA = S0.x0, XB = S0.x1;
      floor(mQuarry, XA, CAFE_IN.z1, XB, FACE, GY_WAY);
      ceilQ(mSoffit, XA, S0.z0, XB, FACE, S0.soffit);
      vquadZ(mKerb, FACE, XA, XB, GY_KERB, GY_WAY, 1);
      floor(mGrate, XA, FACE, XB, S0.drain, GY_KERB);
      floor(mKerb, XA, S0.drain, XB, S0.kerb, GY_KERB);
      for (const U of UNITS) {
        /* the pier at its north party wall (the five-foot way's column) */
        boxW(mCreamA, U.x0, (GY_WAY + S0.soffit) / 2, FACE - 0.22, 0.46, S0.soffit - GY_WAY, 0.44, 63 & ~32);
        for (const [y0, y1] of [[S0.soffit, S0.up1], [S0.up1, S0.up2]]) {
          const a = U.x0 + 0.16, b = U.x1 - 0.16, F = FACE + 0.1;
          boxW(mCreamA, U.cx, y0 + 0.13, F + 0.2, 5.2, 0.26, 0.5, 63);                                    // the floor's ledge
          vquadZ(mTileA, F, a, b, y0 + 0.26, y0 + 1.08, 1);                                                // the brick-tile band
          /* the window band: three aluminium windows, each two sliding panes, a curtain or a dark room behind */
          const wy0 = y0 + 1.08, wy1 = y0 + 2.42;
          vquadZ(mAlu, F + 0.005, a, b, wy0, wy0 + 0.06, 1); vquadZ(mAlu, F + 0.005, a, b, wy1 - 0.06, wy1, 1);
          for (let w = 0; w < 3; w++) { const w0 = a + w * (b - a) / 3, w1 = a + (w + 1) * (b - a) / 3, lit = rr();
            const back = lit < 0.3 ? mLitCurt[lit < 0.16 ? 0 : 1] : lit < 0.62 ? mDarkCurt : mDarkRoom;
            vquadZ(back, F - 0.06, w0, w1, wy0 + 0.06, wy1 - 0.06, 1);
            vquadZ(mPaneOut, F - 0.01, w0, w1, wy0 + 0.06, wy1 - 0.06, 1);
            boxW(mAlu, w0 + 0.025, (wy0 + wy1) / 2, F, 0.05, wy1 - wy0, 0.05, 63);
            boxW(mAlu, (w0 + w1) / 2, (wy0 + wy1) / 2, F - 0.02, 0.035, wy1 - wy0 - 0.1, 0.04, 63); }
          boxW(mAlu, b - 0.025, (wy0 + wy1) / 2, F, 0.05, wy1 - wy0, 0.05, 63);
          boxW(mCreamA, U.cx, wy1 + 0.05, F + 0.22, 5.2, 0.1, 0.44, 63);                                   // the hood over them
          vquadZ(mLouvreA, F, a, b, wy1 + 0.1, wy1 + 0.62, 1);                                            // the louvred vents
          vquadZ(mCreamA, F, a, b, wy1 + 0.62, y1, 1);
          /* an air-conditioner on its bracket in front of the tiles (one a floor in most units) */
          /* (R52: on the first floor it hangs at the windows' foot at one side of the unit, clear of the shop's board on the tiles below,
             as the row's own do; the same draws from the stream, so nothing else on the row moves) */
          if (rr() < 0.8) { const r1 = rr(), first = y0 === S0.soffit, ax = first ? (r1 < 0.5 ? U.x0 + 0.78 : U.x1 - 0.78) : U.cx + (r1 - 0.5) * 3.2, ay = first ? y0 + 1.42 : y0 + 0.66;
            boxW(mACside, ax, ay, F + 0.3, 0.8, 0.55, 0.28, 4 | 8 | 16 | 32); vquadZ(mAC, F + 0.442, ax - 0.4, ax + 0.4, ay - 0.275, ay + 0.275, 1, true);
            for (const s of [-1, 1]) bar(mPipeBlack, [ax + s * 0.35, ay - 0.3, F], [ax + s * 0.35, ay - 0.3, F + 0.44], 0.014, 5); }
        }
        /* the pilaster at the party wall, the parapet and its coping */
        boxW(mCreamA, U.x0, (S0.soffit + S0.top) / 2, FACE + 0.16, 0.34, S0.top - S0.soffit, 0.24, 63 & ~32);
        boxW(mCreamA, U.cx, (S0.up2 + S0.top) / 2, FACE + 0.12, 5.2, S0.top - S0.up2, 0.22, 63 & ~32);
        boxW(mMould, U.cx, S0.top + 0.04, FACE + 0.14, 5.2, 0.08, 0.32, 63);
        /* the shop front under it: a roller shutter down or a grille drawn across dark glass; its board (the coffee shop's own
           below; the café's with the café) */
        if (!U.cafe && U.k > -2) {
          const a = U.x0 + 0.24, b = U.x1 - 0.24;
          if (U.k === -1) vquadZ(mShutters[1], S0.z0, a, b, GY_WAY, 2.85, 1);
          else { vquadZ(mDarkShop, S0.z0 - 0.08, a, b, GY_WAY, 2.85, 1); vquadZ(mPaneOut, S0.z0 - 0.04, a, b, 0.1, 2.85, 1); vquadZ(mGrille, S0.z0 + 0.02, a, b, GY_WAY, 2.6, 1); boxW(mSteel, (a + b) / 2, 2.62, S0.z0 + 0.02, b - a, 0.05, 0.06, 63); }
          boxW(mCreamA, (a + b) / 2, 2.97, S0.z0 + 0.06, b - a, 0.24, 0.12, 1 | 16 | 32);
          vquadZ(mCreamA, S0.z0, a, b, 3.09, S0.soffit, 1);
          boxW(mMould, U.cx, 3.95, FACE + 0.23, 3.6, 0.72, 0.06, 63 & ~1); signZ(mSignRow, FACE + 0.262, U.cx - 1.72, U.cx + 1.72, 3.68, 4.22, 1, SIGNCELL.board(U.k === -1 ? 0 : 1));
        } else if (U.cafe) {
          boxW(mSteel, U.cx, 3.95, FACE + 0.23, 3.6, 0.72, 0.06, 63 & ~1); vquadZ(mCafeSign, FACE + 0.262, U.cx - 1.72, U.cx + 1.72, 3.62, 4.28, 1, true);
        }
      }
      /* the party walls' faces along the five-foot way, and the block's south end (at the driveway) */
      for (const xx of UNITS.map(U => U.x0).concat([XB])) boxW(mCreamA, xx, (GY_WAY + S0.soffit) / 2, S0.z0 + 0.05, 0.48, S0.soffit - GY_WAY, 0.1, 63 & ~32);
      boxW(mCreamA, XB, (GY_WAY + S0.soffit) / 2, FACE - 0.22, 0.46, S0.soffit - GY_WAY, 0.44, 63 & ~32);
      /* (R52: back to the shops' fronts at full height; over the five-foot way only from its soffit up, so the way runs out onto
         the driveway, as a five-foot way does) */
      wallRun(mFacesA, 'z', XB + 0.1, 0.2, LANE.z1, S0.z0, GY_WAY, S0.top, [{ a0: -4.2, a1: -3.0, y0: 4.6, y1: 6.0 }, { a0: -4.2, a1: -3.0, y0: 8.1, y1: 9.5 }, { a0: 0.2, a1: 1.4, y0: 4.6, y1: 6.0 }], { solid: false, sides: 1 });
      wallRun(mFacesA, 'z', XB + 0.1, 0.2, S0.z0, FACE + 0.2, S0.soffit, S0.top, [], { solid: false, sides: 1 });
      for (const [a0, y0] of [[-4.2, 4.6], [-4.2, 8.1], [0.2, 4.6]]) { vquadX(mDarkRoom, XB + 0.02, a0, a0 + 1.2, y0, y0 + 1.4, 1); vquadX(mPaneOut, XB + 0.18, a0, a0 + 1.2, y0, y0 + 1.4, 1); }
      /* the flat roof behind the parapet, back to the lane */
      floor(mRoofFlat, XA, LANE.z1, XB + 0.2, FACE, S0.top - 0.35);
      /* THE BLOCK'S NORTH END, cut on the station's line (the real one's end wall runs back from the corner at 45 degrees, its tip a
         couple of metres from the station's side): a plain wall, its windows small, three storeys */
      const NE = [XA, FACE + 0.2], NT = [-26.6, LANE.z1 + 0.2];
      wallXZ(mFacesA, NE[0], NE[1], NT[0], NT[1], GY_WAY, S0.top, -1);
      { const L = Math.hypot(NT[0] - NE[0], NT[1] - NE[1]), ux = (NT[0] - NE[0]) / L, uz = (NT[1] - NE[1]) / L;
        for (const [s, y] of [[2.5, 4.6], [5.5, 4.6], [2.5, 8.1], [5.5, 8.1], [8.5, 8.1]]) { const x0 = NE[0] + ux * s, z0 = NE[1] + uz * s, x1 = x0 + ux * 1.1, z1 = z0 + uz * 1.1;
          wallXZ(mDarkRoom, x0 + uz * 0.02, z0 - ux * 0.02, x1 + uz * 0.02, z1 - ux * 0.02, y, y + 1.3, -1); } }
      tri(mRoofFlat, [NE[0], S0.top - 0.35, NE[1]], [NE[0], S0.top - 0.35, NT[1]], [NT[0], S0.top - 0.35, NT[1]]);
      /* the coffee shop's forecourt by the row's end (paved), between its corner and the station's footpath */
      groundPoly(mPave, [[XA, FACE], [XA, S0.kerb], [-24.6, S0.kerb], [-26.9, -2.0], [NT[0], NT[1]]], GY_WAY + 0.002);
      flush(streetG);
    }

    /* ---------------------------------------------- THE COFFEE SHOP, Nos. 88 and 90 at the station end (the photographs: an
       "eating house" under red awnings, its tables in the open front): open late, its tubes on (the look `kopi`), its round
       marble tables and stools, a drinks stall at the back and its board across both units (a made-up name: v9.3) */
    const KOPI = { x0: -18.2, x1: -7.8, z0: -9.0, z1: STREET.z0, ceil: 3.35 };
    {
      const K = KOPI, rr = rng(52150);
      floor(mKopiFloor, K.x0, K.z0, K.x1, K.z1, GY_WAY + 0.004);
      ceilQ(mKopiCeil, K.x0, K.z0, K.x1, K.z1, K.ceil);
      vquadZ(mKopiTile, K.z0, K.x0, K.x1, GY_WAY, 1.6, 1); vquadZ(mKopiWall, K.z0, K.x0, K.x1, 1.6, K.ceil, 1);
      for (const [xx, f] of [[K.x0, 1], [K.x1, -1]]) { vquadX(mKopiTile, xx, K.z0, K.z1, GY_WAY, 1.6, f); vquadX(mKopiWall, xx, K.z0, K.z1, 1.6, K.ceil, f); }
      /* the drinks stall along the back: its stainless counter, its glass shelves dark, its board */
      boxW(mSteelBr, (K.x0 + K.x1) / 2 - 1.2, 0.5, K.z0 + 0.55, 4.4, 1.0, 1.1, 63 & ~32);
      boxW(mKopiTile, (K.x0 + K.x1) / 2 + 2.6, 0.5, K.z0 + 0.55, 2.2, 1.0, 1.1, 63 & ~32);
      signZ(mSignLit, K.z0 + 0.012, (K.x0 + K.x1) / 2 - 3.2, (K.x0 + K.x1) / 2 + 0.8, 2.25, 2.95, 1, SIGNCELL.board(12));
      /* the fronts open (the middle pier is the block's own): a fascia from its ceiling up to the five-foot way's soffit */
      vquadZ(mCreamA, STREET.z0, K.x0, K.x1, K.ceil, STREET.soffit, 1);
      /* the red awnings over its front (canvas, sloped out over the five-foot way's edge) and its board across both units */
      quad(mAwning, [K.x0 + 0.3, 2.75, STREET.way + 0.95], [K.x1 - 0.3, 2.75, STREET.way + 0.95], [K.x1 - 0.3, 3.3, STREET.way - 0.05], [K.x0 + 0.3, 3.3, STREET.way - 0.05]);
      boxW(mAwning, (K.x0 + K.x1) / 2, 2.62, STREET.way + 0.95, K.x1 - K.x0 - 0.6, 0.26, 0.02, 63);
      boxW(mMould, (K.x0 + K.x1) / 2, 3.95, STREET.way + 0.23, 9.6, 0.86, 0.06, 63 & ~1);
      signZ(mSignLit, STREET.way + 0.262, (K.x0 + K.x1) / 2 - 4.6, (K.x0 + K.x1) / 2 + 4.6, 3.58, 4.32, 1, SIGNCELL.board(12));
      /* its tubes on the ceiling (each a lit batten: the look `kopi`) */
      const tubes = []; for (const x of [K.x0 + 2.2, (K.x0 + K.x1) / 2, K.x1 - 2.2]) for (const z of [K.z0 + 2.5, K.z0 + 6.5, K.z1 - 1.6]) { boxW(mJoist, x, K.ceil - 0.04, z, 1.24, 0.05, 0.12, 63); tubes.push([x, K.ceil - 0.08, z]); }
      flush(streetG);
      const tube = (mat) => { const g = new THREE.Group(); for (const [x, yy, z] of tubes) { _rm.makeRotationZ(Math.PI / 2); _rm.setPosition(x, yy, z); geo(mat, new THREE.CylinderGeometry(0.016, 0.016, 1.2, 8, 1, true), _rm); } flush(g); streetG.add(g); return g; };
      looked.push({ q: tube(mTubeOn), look: 'kopi', on: true }); looked.push({ q: tube(mTubeOff), look: 'kopi', on: false });
      things.kopiTubes = tubes;
      /* ITS TABLES: round marble tops on pedestals, four stools each (made here, turned), inside, the five-foot way kept clear */
      const tset = new THREE.Group(); streetG.add(tset);
      lathe(mTableTop, [[0, 0.74], [0.42, 0.74], [0.44, 0.73], [0.44, 0.71], [0.42, 0.7], [0, 0.7]], 0, 0, 0, 28);
      lathe(mPedestal, [[0.05, 0], [0.05, 0.7], [0.0, 0.7]], 0, 0, 0, 10);
      lathe(mPedestal, [[0.0, 0.0], [0.14, 0.0], [0.14, 0.02], [0.0, 0.02]], 0, 0, 0, 16);
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4, sx = Math.cos(a) * 0.62, sz2 = Math.sin(a) * 0.62;
        lathe(mStoolTop, [[0, 0.46], [0.15, 0.46], [0.16, 0.45], [0.16, 0.43], [0.15, 0.42], [0, 0.42]], sx, 0, sz2, 20);
        lathe(mPedestal, [[0.03, 0], [0.03, 0.42], [0, 0.42]], sx, 0, sz2, 8); }
      flush(tset); tset.visible = false;
      const insts = [[-16.2, -6.0], [-12.9, -6.2], [-9.8, -5.8], [-16.4, -2.4], [-12.8, -2.6], [-9.7, -2.2], [-16.0, 1.1], [-10.0, 1.2]].map(([x, z]) => [x, z, rr() * 1.6]);
      for (const mesh of tset.children) { const im = new THREE.InstancedMesh(mesh.geometry, mesh.material, insts.length);
        insts.forEach(([x, z, r], i) => { _rq.setFromAxisAngle(_ry, r); _rm.compose(_rv.set(x, GY_WAY, z), _rq, _rs); im.setMatrixAt(i, _rm); });
        im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); streetG.add(im); owned.push(im); }
    }

    /* ---------------------------------------------- THE DRIVEWAY to the back lane between block A and block B (x 7.8..15.6: the
       map's service road from Lorong 25A back to the lane), and BLOCK B AND THE CORNER BLOCK: two-storey shophouses under red
       clay tiles on to Sims Avenue (the satellite pictures' red roofs), their five-foot way, their shutters and boards, a minimart
       open all night (its glass lit), the corner unit a food court facing both roads */
    {
      const rr = rng(52200), S0 = STREET, FACE = S0.way, B0 = S0.b0, BE = S0.end, TOPB = 7.4, RIDGE = 9.6;
      /* the driveway: its asphalt from the road back past the lane, its kerbs */
      floor(mAsphalt, S0.side[0], LANE.z0 - 4, S0.side[1], S0.road[0], GY_ROAD);
      for (const [xx, f] of [[S0.side[0], 1], [S0.side[1], -1]]) vquadX(mKerb, xx, LANE.z1, S0.road[0], GY_ROAD, GY_KERB, f);
      /* (R52) the five-foot ways' raised ends where they run out onto it */
      for (const [xx, f] of [[S0.side[0], 1], [S0.side[1], -1]]) vquadX(mKerb, xx, S0.z0, FACE, GY_KERB, GY_WAY, f);
      /* the five-foot way of block B and the corner block, its soffit, its drain and kerb */
      floor(mQuarry, B0, S0.z0 - 0.06, BE, FACE, GY_WAY);
      ceilQ(mSoffit, B0, S0.z0, BE, FACE, S0.soffit);
      vquadZ(mKerb, FACE, B0, BE, GY_KERB, GY_WAY, 1);
      floor(mGrate, B0, FACE, BE, S0.drain, GY_KERB);
      floor(mKerb, B0, S0.drain, BE, S0.kerb, GY_KERB);
      const MINI = 9;                          // (No. 62: the minimart open all night, its glass lit)
      for (const U of ROWB) {
        const mat = mFaces[(rr() * mFaces.length) | 0];
        boxW(mat, U.x0, (GY_WAY + S0.soffit) / 2, FACE - 0.22, 0.46, S0.soffit - GY_WAY, 0.44, 63 & ~32);
        /* its one upper floor: two windows (timber frames, glass, a curtain lit or dark), a ledge over each, the parapet */
        const y0 = S0.soffit, wy0 = y0 + 0.95, wy1 = y0 + 2.5;
        const wins = [-1.2, 1.2].map(o => ({ a0: U.cx + o - 0.6, a1: U.cx + o + 0.6, y0: wy0, y1: wy1 }));
        wallRun(mat, 'x', FACE + 0.1, 0.2, U.x0, U.x1, y0, TOPB, wins, { solid: false, sides: 1 });
        for (const w of wins) { const lit = rr(), back = lit < 0.3 ? mLitCurt[lit < 0.15 ? 0 : 1] : lit < 0.65 ? mDarkCurt : mDarkRoom;
          vquadZ(mPaneOut, FACE + 0.06, w.a0, w.a1, wy0, wy1, 1); vquadZ(back, FACE - 0.05, w.a0, w.a1, wy0, wy1, 1);
          boxW(mMould, (w.a0 + w.a1) / 2, (wy0 + wy1) / 2, FACE + 0.085, 0.03, wy1 - wy0, 0.03, 63);
          boxW(mMould, (w.a0 + w.a1) / 2, wy1 + 0.09, FACE + 0.38, w.a1 - w.a0 + 0.5, 0.08, 0.56, 63);
          boxW(mMould, (w.a0 + w.a1) / 2, wy0 - 0.04, FACE + 0.24, w.a1 - w.a0 + 0.1, 0.06, 0.12, 63); }
        boxW(mMould, U.cx, TOPB + 0.03, FACE + 0.12, 5.2, 0.06, 0.26, 63);
        boxW(mat, U.x0, (S0.soffit + TOPB) / 2, FACE + 0.12, 0.3, TOPB - S0.soffit, 0.24, 63 & ~32);
        /* its shop front: the minimart's lit glass, else a shutter down or a grille over dark glass; its board */
        const a = U.x0 + 0.24, b = U.x1 - 0.24;
        if (U.i === MINI) { vquadZ(mMiniLit, S0.z0 - 0.1, a, b, GY_WAY, 2.85, 1); vquadZ(mPaneOut, S0.z0 - 0.04, a, b, 0.1, 2.85, 1); boxW(mSteel, (a + b) / 2, 1.4, S0.z0 - 0.02, 0.05, 2.8, 0.05, 63); }
        else if (rr() < 0.66) vquadZ(mShutters[(rr() * mShutters.length) | 0], S0.z0, a, b, GY_WAY, 2.85, 1);
        else { vquadZ(mDarkShop, S0.z0 - 0.08, a, b, GY_WAY, 2.85, 1); vquadZ(mPaneOut, S0.z0 - 0.04, a, b, 0.1, 2.85, 1); vquadZ(mGrille, S0.z0 + 0.02, a, b, GY_WAY, 2.6, 1); boxW(mSteel, (a + b) / 2, 2.62, S0.z0 + 0.02, b - a, 0.05, 0.06, 63); }
        boxW(mat, (a + b) / 2, 2.97, S0.z0 + 0.06, b - a, 0.24, 0.12, 1 | 16 | 32);
        vquadZ(mat, S0.z0, a, b, 3.09, S0.soffit, 1);
        const board = U.i === MINI ? 6 : [2, 3, 4, 5, 7, 8, 9, 10, 11, -1, 13, 14][U.i];
        if (board >= 0) { boxW(mMould, U.cx, 3.95, FACE + 0.23, 3.6, 0.72, 0.06, 63 & ~1); signZ(U.i === MINI ? mSignLit : mSignRow, FACE + 0.262, U.cx - 1.72, U.cx + 1.72, 3.68, 4.22, 1, SIGNCELL.board(board)); }
      }
      /* block B's north end at the driveway: its side wall up to its gable */
      wallRun(mFaces[2], 'z', B0 - 0.1, 0.2, LANE.z1, S0.z0, GY_WAY, TOPB, [{ a0: -3.8, a1: -2.6, y0: 4.4, y1: 5.8 }, { a0: 0.4, a1: 1.6, y0: 4.4, y1: 5.8 }], { solid: false, sides: 2 });
      wallRun(mFaces[2], 'z', B0 - 0.1, 0.2, S0.z0, FACE + 0.2, S0.soffit, TOPB, [], { solid: false, sides: 2 });
      tri(mFaces[2], [B0 - 0.2, TOPB - 0.2, LANE.z1 + 0.2], [B0 - 0.2, TOPB - 0.2, FACE - 0.2], [B0 - 0.2, RIDGE, -2.4]);
      /* the clay-tiled roofs, eaves to the ridge and down to the lane */
      quad(mRoofTile, [B0, TOPB - 0.2, FACE - 0.2], [BE, TOPB - 0.2, FACE - 0.2], [BE, RIDGE, -2.4], [B0, RIDGE, -2.4]);
      quad(mRoofTile, [B0, RIDGE, -2.4], [BE, RIDGE, -2.4], [BE, TOPB - 0.6, LANE.z1 - 3.0], [B0, TOPB - 0.6, LANE.z1 - 3.0]);
      /* THE CORNER UNIT at Sims Avenue (the corner block's food court, facing both roads): its shutters down for the night, its
         board; its side along Sims Avenue's pavement back to the back lane's mouth (its shutters, its upper windows) */
      { const x0 = ROWB[ROWB.length - 1].x1, a = x0 + 0.24, b = BE - 0.3;
        boxW(mFaces[0], x0, (GY_WAY + S0.soffit) / 2, FACE - 0.22, 0.46, S0.soffit - GY_WAY, 0.44, 63 & ~32);
        vquadZ(mShutters[2], S0.z0, a, b, GY_WAY, 2.85, 1);
        vquadZ(mFaces[0], S0.z0, a, b, 2.85, S0.soffit, 1);
        wallRun(mFaces[0], 'x', FACE + 0.1, 0.2, x0, BE, S0.soffit, TOPB, [{ a0: x0 + 2.0, a1: x0 + 3.4, y0: 4.45, y1: 6.0 }, { a0: x0 + 7.4, a1: x0 + 8.8, y0: 4.45, y1: 6.0 }, { a0: x0 + 12.8, a1: x0 + 14.2, y0: 4.45, y1: 6.0 }], { solid: false, sides: 1 });
        for (const o of [2.0, 7.4, 12.8]) { vquadZ(mDarkRoom, FACE - 0.05, x0 + o, x0 + o + 1.4, 4.45, 6.0, 1); vquadZ(mPaneOut, FACE + 0.06, x0 + o, x0 + o + 1.4, 4.45, 6.0, 1); }
        boxW(mMould, (x0 + BE) / 2, 3.95, FACE + 0.23, BE - x0 - 1.2, 0.72, 0.06, 63 & ~1);
        signZ(mSignRow, FACE + 0.262, (x0 + BE) / 2 - 3.8, (x0 + BE) / 2 + 3.8, 3.62, 4.28, 1, SIGNCELL.board(18));
        /* its side along Sims Avenue: the building line (10.2 m off its middle line), 26 m back from the corner */
        const t0 = simsAlong(BE, FACE + 0.2), c0 = simsAt(t0, SIMS.half + SIMS.kerbW + 0.2), c1 = simsAt(t0 + 26, SIMS.half + SIMS.kerbW + 0.2);
        wallXZ(mFaces[0], BE, FACE + 0.2, c0[0], c0[1], GY_WAY, TOPB, 1);
        wallXZ(mFaces[0], c0[0], c0[1], c1[0], c1[1], GY_KERB, TOPB, 1);
        { const ux = SIMS.d[0], uz = SIMS.d[1], nx = -SIMS.n[0] * 0.03, nz = -SIMS.n[1] * 0.03;
          for (let s = 1.2; s < 24; s += 4.4) { const p0 = [c0[0] + ux * s + nx, c0[1] + uz * s + nz], p1 = [p0[0] + ux * 3.4, p0[1] + uz * 3.4];
            wallXZ(mShutters[(rr() * 3) | 0], p0[0], p0[1], p1[0], p1[1], GY_KERB, 2.8, 1);
            wallXZ(rr() < 0.3 ? mLitCurt[1] : mDarkRoom, p0[0] + ux * 0.8, p0[1] + uz * 0.8, p0[0] + ux * 2.4, p0[1] + uz * 2.4, 4.45, 6.0, 1); } }
        const r0 = simsAt(t0, SIMS.half + SIMS.kerbW + 14), r1 = simsAt(t0 + 26, SIMS.half + SIMS.kerbW + 14);
        orientQ(mRoofTile, [c0[0], TOPB - 0.2, c0[1]], [c1[0], TOPB - 0.2, c1[1]], [r1[0], RIDGE, r1[1]], [r0[0], RIDGE, r0[1]], true); }
      flush(streetG);
    }

    /* ---------------------------------------------- LORONG 25A ITSELF: its two lanes and the far side's parking bays (z 5.6..15.2)
       from its north end to Sims Avenue; the broken centre line; the double yellow lines along the café's kerb; the white bays
       along the far kerb, the taxi bay in yellow; the far kerb and its footpath; THE TURNING AREA at the north end under the
       station's side (its asphalt out to the station's footpath, its big white-hatched box); the driveway's mouth */
    const TURN = [[-8, STREET.road[0]], [-8, STREET.far], [-11, 19.8], [-15, 21.9], [-18.6, 22.1], [-23.8, 8.4], [-24.6, STREET.road[0]]];
    const BAYS = { y: GY_ROAD + 0.002, taxi: [13.6, 22.4], lots: [[0.4, 6.0], [6.0, 11.6], [24.2, 29.8], [29.8, 35.4], [35.4, 41.0], [41.0, 46.6], [46.6, 52.2]] };
    {
      const S0 = STREET, y = GY_ROAD, X1 = S0.sims;
      /* (its asphalt to Sims Avenue's north kerb, where Sims Avenue's own begins: never two at one height, v19.3) */
      const kerbX = (z) => SIMS.o[0] + (SIMS.half - (z - SIMS.o[1]) * SIMS.n[1]) / SIMS.n[0];
      groundPoly(mAsphalt, [[-8, S0.road[0]], [kerbX(S0.road[0]), S0.road[0]], [kerbX(S0.far), S0.far], [-8, S0.far]], y);
      groundPoly(mAsphalt, TURN, y);
      /* the centre line, broken (3 m of paint, 6 m bare) */
      for (let x = -6; x < X1 - 6; x += 9) boxW(mLineW, x + 1.5, y + 0.002, (S0.road[0] + S0.road[1]) / 2, 3.0, 0.004, 0.12, 16);
      /* the double yellow lines along the café's side (no stopping), broken at the driveway's mouth */
      for (const zo of [0.25, 0.4]) for (const [a, b] of [[-17.8, S0.side[0]], [S0.side[1], X1 - 1]]) boxW(mLineY, (a + b) / 2, y + 0.002, S0.road[0] + zo, b - a, 0.004, 0.08, 16);
      /* the far side's bays: white lots; the taxi bay in yellow, its word painted in it */
      for (const [a, b] of BAYS.lots) { boxW(mLineW, (a + b) / 2, BAYS.y, S0.park[0] + 0.05, b - a, 0.004, 0.1, 16);
        for (const xx of [a, b]) boxW(mLineW, xx, BAYS.y, (S0.park[0] + S0.park[1]) / 2, 0.1, 0.004, S0.park[1] - S0.park[0], 16); }
      { const [a, b] = BAYS.taxi; boxW(mLineY, (a + b) / 2, BAYS.y, S0.park[0] + 0.05, b - a, 0.004, 0.12, 16);
        for (const xx of [a, b]) boxW(mLineY, xx, BAYS.y, (S0.park[0] + S0.park[1]) / 2, 0.12, 0.004, S0.park[1] - S0.park[0], 16); }
      /* the double yellow lines along the far kerb where no bay is */
      for (const zo of [0.25, 0.4]) for (const [a, b] of [[-7.5, 0.4], [11.6, BAYS.taxi[0]], [BAYS.taxi[1], 24.2], [52.2, X1 - 1]]) boxW(mLineY, (a + b) / 2, y + 0.002, S0.far - zo, b - a, 0.004, 0.08, 16);
      /* THE TURNING AREA's big box hatched in white (the photograph from the road's end; the satellite pictures' white marking) */
      { const bx0 = -19.0, bx1 = -9.2, bz0 = 12.6, bz1 = 19.2, w = 0.14, yy = y + 0.003;
        for (const [a, b] of [[[bx0, bz0], [bx1, bz0]], [[bx1, bz0], [bx1, bz1]], [[bx1, bz1], [bx0, bz1]], [[bx0, bz1], [bx0, bz0]]]) strip(mLineW, a, b, w, yy);
        for (let s = 0.9; s < (bx1 - bx0) + (bz1 - bz0); s += 1.4) {
          const p = [bx0 + Math.min(s, bx1 - bx0), bz0 + Math.max(0, s - (bx1 - bx0))], q = [bx0 + Math.max(0, s - (bz1 - bz0)), bz0 + Math.min(s, bz1 - bz0)];
          strip(mLineW, p, q, 0.12, yy); } }
      /* the far kerb's face and its footpath, from the turning area to Sims Avenue's corner */
      vquadZ(mKerb, S0.far, -8, kerbX(S0.far), GY_ROAD, GY_KERB, -1);
      floor(mPaveC, -8, S0.far, X1 - 4, S0.path, GY_KERB);
      /* the far corner at Sims Avenue, paved up to its pavement */
      { const a = simsAt(-6, SIMS.half), b = simsAt(-6, SIMS.half + SIMS.kerbW); groundPoly(mPaveC, [[X1 - 4, S0.far], [kerbX(S0.far), S0.far], [a[0], a[1]], [b[0], b[1]], [X1 - 4, S0.path]], GY_KERB + 0.002); }
      /* the kerb along the café's side (the road up to the kerb strip; at the forecourt, up to its paving) */
      vquadZ(mKerb, S0.kerb, -18.2, S0.side[0], GY_ROAD, GY_KERB, 1); vquadZ(mKerb, S0.kerb, S0.side[1], STREET.end, GY_ROAD, GY_KERB, 1);
      quad(mKerb, [-8, GY_ROAD, S0.far], [-8, GY_KERB, S0.far], [-11, GY_KERB, 19.8], [-11, GY_ROAD, 19.8]);
      quad(mKerb, [-11, GY_ROAD, 19.8], [-11, GY_KERB, 19.8], [-15, GY_KERB, 21.9], [-15, GY_ROAD, 21.9]);
      quad(mKerb, [-15, GY_ROAD, 21.9], [-15, GY_KERB, 21.9], [-18.6, GY_KERB, 22.1], [-18.6, GY_ROAD, 22.1]);
      /* the kerb at the forecourt's edge, the turning area's side */
      vquadZ(mKerb, S0.kerb, -24.6, -18.2, GY_ROAD, GY_WAY, 1);
      flush(streetG);
    }

    /* ---------------------------------------------- ACROSS THE ROAD: THE FIELD (the map's grass; both satellite pictures) with its
       worn dirt paths (the map's informal paths, each where it is), the footpath along the station's foot, Lorong 25 and its
       footpath at the field's far side, the car park toward Sims Avenue, the clump of trees and the trees along the paths
       (the game's angsana, declared), and far off the church and Aljunied Road */
    const FIELD = { y: GY_KERB,
      paths: [[[47.6, 16.6], [35.8, 27.9], [31.5, 37.9], [29.1, 45.2], [21.4, 58.3], [10.3, 73.1]], [[20.4, 71.7], [26.7, 65.8], [63.6, 42.8]], [[35.8, 27.9], [36.3, 25.4], [38.6, 20.7], [40.6, 16.6]]],
      walk: [[-18.6, 22.1], [-16.8, 26.6], [1.9, 76.2], [14.8, 110.7], [28.3, 146.4]],      // the footpath along the station's foot
      l25: [[47.6, 77.2], [81.1, 76.8], [119.0, 77.5], [136.8, 75.1]],                         // Lorong 25 (its middle)
      park: [[53.0, 17.6], [98.7, 16.7], [116.8, 62.2], [68.4, 62.1]] };
    {
      const y = FIELD.y;
      /* the grass, in pieces that are each convex: from the far footpath to Lorong 25 and on to the church's side */
      groundPoly(mGrass, [[-18.6, 22.1], [-11, 19.8], [-8, STREET.path], [53.0, STREET.path], [53.0, 17.6], [68.4, 62.1], [47.6, 74.8], [1.9, 76.2]], y - 0.005);
      groundPoly(mGrass, [[1.9, 76.2], [47.6, 74.8], [140, 74.2], [160, 128], [30, 150]], y - 0.005);
      groundPoly(mGrass, [[98.7, STREET.path], [STREET.sims - 2, STREET.path], [123, 62], [116.8, 62.2]], y - 0.005);
      /* the worn dirt paths: soil a metre wide, its edges thinning into the grass */
      for (const P of FIELD.paths) for (let i = 0; i < P.length - 1; i++) { strip(mDirt, P[i], P[i + 1], 1.15, y + 0.004); strip(mDirtEdge, P[i], P[i + 1], 1.9, y + 0.002); }
      /* the concrete footpath along the station's foot, and Lorong 25's (its road and its footpath at the field's side) */
      for (let i = 0; i < FIELD.walk.length - 1; i++) strip(mPaveC, FIELD.walk[i], FIELD.walk[i + 1], 2.0, y + 0.006);
      /* (Lorong 25 drawn at the field's own height: the field's grass is one piece over it) */
      for (let i = 0; i < FIELD.l25.length - 1; i++) { strip(mAsphalt, FIELD.l25[i], FIELD.l25[i + 1], 7.0, y + 0.003); strip(mPaveC, [FIELD.l25[i][0], FIELD.l25[i][1] - 4.6], [FIELD.l25[i + 1][0], FIELD.l25[i + 1][1] - 4.6], 1.8, y + 0.006); }
      /* the car park: its asphalt, its bays (perpendicular, white), its way in from Lorong 25A */
      groundPoly(mAsphalt, FIELD.park, y - 0.002);
      strip(mAsphalt, [71.6, STREET.path - 0.2], [76.6, 23.0], 6.0, y - 0.001);
      for (let k = 0; k < 9; k++) { const t = k / 8, a = [lp(55.5, 70.5, t), lp(22.0, 58.5, t)];
        strip(mLineW, a, [a[0] + 4.8, a[1] - 0.2], 0.1, y + 0.004); strip(mLineW, [a[0] + 14.0, a[1] - 0.6], [a[0] + 18.8, a[1] - 0.8], 0.1, y + 0.004); }
      /* THE CHURCH far off on the field's other side (the map's: four storeys, long, white): plain white walls, its windows (a few
         lit), a pitched roof */
      { const C0 = [56, 108], C1 = [126, 108], H = 14.5;
        boxW(mChurch, (C0[0] + C1[0]) / 2, H / 2 + y, 123.5, C1[0] - C0[0], H, 31, 63 & ~32);
        for (let x = C0[0] + 3; x < C1[0] - 3; x += 4.2) for (const yy of [2.2, 6.0, 9.8]) vquadZ(rng(x * 7 + yy)() < 0.2 ? mLitCurt[1] : mDarkRoom, 107.98, x, x + 1.6, yy + y, yy + 1.8 + y, -1);
        orientQ(mRoofTile, [C0[0], H + y, 108], [C1[0], H + y, 108], [C1[0], H + 4 + y, 123.5], [C0[0], H + 4 + y, 123.5], true); }
      /* ALJUNIED ROAD at the field's far edge (its six lanes, seen only as a band of road and its lamps' light at the far plane) */
      strip(mAsphalt, [-30, 176], [140, 142], 22, y + 0.003);
      flush(streetG);
      /* the trees: the clump at the field's south-west side, a few along the station's foot and by Lorong 25 */
      /* (R54: the clump as big and as dense as the satellite picture's, its trees grown to a field's angsana (14 to 17 m across)
         and five more among them, clear of the worn path through it and of the car park; a row along the station's foot between
         its path lamps; each group drawn only while it is in view) */
      const night = (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) mt.color.multiplyScalar(0.42); };
      many('w4angsana', [{ x: 44, y, z: 48, ry: 0.6, s: 1.0 }, { x: 52, y, z: 58, ry: 2.2, s: 1.12 }, { x: 61, y, z: 70, ry: 4.4, s: 1.06 }, { x: 38, y, z: 63, ry: 1.3, s: 0.94 },
        { x: 50, y, z: 86, ry: 5.0, s: 1.16 }, { x: 64, y, z: 90, ry: 0.2, s: 1.1 }, { x: 33, y, z: 84, ry: 3.1, s: 0.98 },
        { x: 47, y, z: 66, ry: 2.9, s: 1.15 }, { x: 58, y, z: 52, ry: 5.6, s: 1.05 }, { x: 63, y, z: 60, ry: 0.9, s: 1.0 }, { x: 56, y, z: 78, ry: 3.8, s: 1.2 },
        { x: 42, y, z: 74, ry: 1.7, s: 1.0 }], streetG, 0.03, night);
      { const W = FIELD.walk, at = (d) => { for (let i = 0; i < W.length - 1; i++) { const a = W[i], b = W[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
            if (d <= L) return [a[0] + (b[0] - a[0]) * d / L + (b[1] - a[1]) / L * 3.2, a[1] + (b[1] - a[1]) * d / L - (b[0] - a[0]) / L * 3.2]; d -= L; } return W[W.length - 1]; };
        many('w4angsana', [27, 57, 87, 117].map((d, i) => { const [x, z] = at(d); return { x, y, z, ry: i * 1.7 + 0.4, s: 0.82 + (i % 2) * 0.1 }; }), streetG, 0.03, night); }
      many('w4angsana', [{ x: -6.5, y, z: 52, ry: 1.9, s: 0.62 }, { x: 4.5, y, z: 92, ry: 4.0, s: 0.7 }, { x: 13, y, z: 120, ry: 2.6, s: 0.74 },
        { x: 92, y, z: 70.5, ry: 3.6, s: 0.7 }, { x: 122, y, z: 81, ry: 0.9, s: 0.76 }], streetG, 0.03, night);
    }

    /* ---------------------------------------------- THE CARS PARKED along the far kerb and in the car park (the satellite
       pictures' cars at the kerb; the game's sedan from episode 4 chapter 1, its lighter file, declared): each its own paint,
       painted for the night as the street is */
    /* (R53: the kerb's cars all face the way its lane runs, north, their noses at -z: the turn PI/2 points the nose up the road) */
    const PARKED = [{ x: 8.8, z: 14.0, ry: Math.PI / 2, tint: [0.55, 0.55, 0.55] }, { x: 32.6, z: 14.0, ry: Math.PI / 2, tint: [0.2, 0.2, 0.22] },
      { x: 43.8, z: 14.05, ry: Math.PI / 2, tint: [0.42, 0.46, 0.56] }, { x: 63.0, z: 31.5, ry: 2.8, tint: [0.5, 0.5, 0.5] }, { x: 72.5, z: 48.5, ry: 2.8, tint: [0.25, 0.26, 0.3] },
      /* (R53: the far kerb's lot across from the café's door and one past the taxi stand taken too, as the street is at night:
         a phone sees through the door only the road straight across) */
      { x: 3.2, z: 14.0, ry: Math.PI / 2, tint: [0.8, 0.8, 0.82] }, { x: 27.0, z: 14.0, ry: Math.PI / 2, tint: [0.16, 0.2, 0.3] }];
    for (const C of PARKED) stand('e4sedanfar', C.x, GY_ROAD + 0.01, C.z, C.ry, { parent: streetG, done: (m) => m.traverse(q => { if (!q.isMesh) return;
      for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.setRGB(C.tint[0], C.tint[1], C.tint[2]); }) });
    /* (R53) TWO TAXIS waiting in the stand's bay for fares from the station, nose up the road: the game's sedan in a taxi's blue
       and in white (two of the city's taxi colours, no operator's name or mark: v9.3; a pale yellow-green came out olive
       through the car's own paint, photographed), each with its roof
       sign lit, TAXI on both its faces; and on the coffee shop's forecourt two motorbikes parked, and the row's bins out */
    {
      const mTaxiSign = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(128, 48); x.fillStyle = '#f2ecd2'; x.fillRect(0, 0, 128, 48);
        x.fillStyle = '#1c1c1c'; x.font = 'bold 30px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('TAXI', 64, 26); return c; })(), false)), color: 0xd8d4c0 });
      for (const [x, tint] of [[15.9, [0.1, 0.24, 0.62]], [20.7, [0.86, 0.86, 0.87]]]) {
        const g = stand('e4sedanfar', x, GY_ROAD + 0.01, 14.0, Math.PI / 2, { parent: streetG, done: (m) => m.traverse(q => { if (!q.isMesh) return;
          for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.setRGB(tint[0], tint[1], tint[2]); }) });
        const sg = new THREE.Group(); sg.position.set(0, 1.39, 0.15); g.add(sg);
        boxW(mPipeBlack, 0, 0.06, 0, 0.62, 0.12, 0.22, 63 & ~32);
        quadUV(mTaxiSign, [-0.29, 0.03, 0.115], [0.29, 0.03, 0.115], [0.29, 0.21, 0.115], [-0.29, 0.21, 0.115]);
        quadUV(mTaxiSign, [0.29, 0.03, -0.115], [-0.29, 0.03, -0.115], [-0.29, 0.21, -0.115], [0.29, 0.21, -0.115]);
        flush(sg);
      }
      stand('e4moto', -23.0, GY_WAY, 3.4, 0.35, { parent: streetG, done: (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.multiplyScalar(0.55); }) });
      stand('e4moto', -24.3, GY_WAY, 2.2, 0.2, { parent: streetG, done: (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.multiplyScalar(0.5); }) });
      /* (the forecourt lies west of the block's cut end wall, from (-18.2, 5.2) to (-26.6, -8.0): every piece set clear of it) */
      /* (the driveway's bin inside its mouth against block A's end, off the five-foot way's line: at 9.2, 4.4 it stood in the
         middle of ending D's look down the way, photographed on a phone) */
      for (const [x, z, ry] of [[-21.0, 2.8, Math.PI / 2], [-21.4, 1.9, Math.PI / 2], [8.45, 1.2, 0.2]])
        stand(WK.bin || 'w52bin', x, x < 0 ? GY_WAY : GY_ROAD, z, ry, { parent: streetG, done: (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.multiplyScalar(0.6); }) });
    }

    /* ---------------------------------------------- THE TAXI STAND (the map's, "Aljunied Station", on the far footpath by its
       bay): its pole and its yellow board (TAXI and its Chinese), a small shelter on two posts */
    {
      const tx = (BAYS.taxi[0] + BAYS.taxi[1]) / 2, z = STREET.far + 0.6;
      bar(mPipe, [tx - 3.4, GY_KERB, z], [tx - 3.4, GY_KERB + 2.9, z], 0.035, 8);
      boxW(mPipe, tx - 3.4, GY_KERB + 2.55, z, 1.12, 0.32, 0.026, 4 | 8 | 16 | 32);
      for (const f of [-1, 1]) signZ(mSignRow, z + f * 0.016, tx - 3.4 - 0.54, tx - 3.4 + 0.54, GY_KERB + 2.41, GY_KERB + 2.69, f, SIGNCELL.board(19));
      for (const xx of [tx - 1.2, tx + 1.2]) bar(mPipe, [xx, GY_KERB, z + 0.9], [xx, GY_KERB + 2.5, z + 0.9], 0.04, 8);
      boxW(mRoofUnder, tx, GY_KERB + 2.56, z + 0.55, 3.2, 0.06, 1.6, 63);
      flush(streetG);
    }

    /* ---------------------------------------------- THE STREET LAMPS (made here: a tall grey pole, its curved arm, an LED head):
       along the far footpath of Lorong 25A, at the turning area, along Lorong 25, along Sims Avenue's kerbs */
    const LAMPS = [{ x: 2.0, z: 16.6, f: -1 }, { x: 30.0, z: 16.6, f: -1 }, { x: 58.0, z: 16.6, f: -1 }, { x: 86.0, z: 16.6, f: -1 }, { x: -14.0, z: 21.0, f: -1 },
      { x: 60.0, z: 72.8, f: 1, along: 'x' }, { x: 100.0, z: 72.6, f: 1, along: 'x' }, { x: 25.0, z: 154.0, f: 1, along: 'x' }, { x: 75.0, z: 145.5, f: 1, along: 'x' },
      /* (R54: the car park's own, along its rows) */
      { x: 66.0, z: 27.0, f: 1, along: 'x' }, { x: 94.0, z: 27.5, f: 1, along: 'x' }, { x: 84.0, z: 52.0, f: -1, along: 'x' },
      /* (R54: Lorong 25's lamps every twenty metres along the field's far side) */
      { x: 80.0, z: 72.7, f: 1, along: 'x' }, { x: 120.0, z: 72.9, f: 1, along: 'x' }]
      .concat([-30, 0, 30, 60, 90].map((t, i) => { const [x, z] = simsAt(t, SIMS.half + 0.6); return { x, z, sims: 1 }; }))
      .concat([-15, 15, 45, 75].map((t) => { const [x, z] = simsAt(t, -SIMS.half - 0.6); return { x, z, sims: -1 }; }))
      .map(L => Object.assign({ kind: 'led' }, L));
    {
      for (const L of LAMPS) {
        const y0 = GY_KERB, H = 9.0;
        /* its arm reaches out over the road: across z on Lorong 25A, across Sims Avenue's lanes there */
        const ax = L.sims ? -L.sims * SIMS.n[0] : 0, az = L.sims ? -L.sims * SIMS.n[1] : L.f;
        lathe(mPipe, [[0.14, 0], [0.14, 0.5], [0.1, 0.6], [0.075, H - 0.3], [0.06, H]], L.x, y0, L.z, 10);
        const pts = []; for (let i = 0; i <= 6; i++) { const a = i / 6; pts.push([L.x + ax * a * 1.9, y0 + H - 0.2 + Math.sin(a * Math.PI / 2) * 0.5, L.z + az * a * 1.9]); }
        for (let i = 0; i < pts.length - 1; i++) bar(mPipe, pts[i], pts[i + 1], 0.045, 8);
        const hx = L.x + ax * 2.1, hz = L.z + az * 2.1, hy = y0 + H + 0.25;
        rbox(mPipe, hx, hy, hz, 0.34, 0.1, 0.62, 0.03, Math.atan2(ax, az));
        boxW(mTubeOn, hx, hy - 0.052, hz, 0.3, 0.003, 0.3, 32);
        L.head = [hx, hy - 0.06, hz]; L.py = L.along ? GY_KERB + 0.01 : GY_ROAD + 0.006;
      }
      flush(streetG);
    }
    /* (R49, R52) THE ROADS' NAMES, as Singapore names its roads at a corner: white on green (the LTA's plate), on a grey pole, each
       read from both sides: "Lor 25A Geylang" and "Sims Ave" at the junction's corner by the food court, "Lor 25A Geylang" again at
       the turning area */
    {
      const plate = (txt) => { const [c, x] = wCanvas(320, 64); x.fillStyle = '#0e6a45'; x.fillRect(0, 0, 320, 64); x.strokeStyle = '#e6efe9'; x.lineWidth = 3; x.strokeRect(5, 5, 310, 54);
        x.fillStyle = '#f2f6f2'; x.font = 'bold 32px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 160, 35);
        const m = M({ map: tex(done(THREE, c, false)), roughness: 0.55 }); m.color.multiplyScalar(0.62); return m; };
      const mL25 = plate('Lor 25A Geylang'), mSims = plate('Sims Ave');
      const corner = simsAt(simsAlong(STREET.end + 1.4, STREET.kerb + 0.3), SIMS.half + 0.8);
      /* (each blade parallel to the road it names: Lor 25A along x, read from Sims Avenue and the turning area; Sims Ave along
         Sims Avenue, read from Lorong 25A) */
      for (const [px, pz, plates] of [[corner[0], corner[1], [[mL25, 'x'], [mSims, 's']]], [-9.0, 5.35, [[mL25, 'x']]]]) {
        bar(mPipe, [px, GY_KERB, pz], [px, GY_KERB + 3.1, pz], 0.03, 8);
        plates.forEach(([m, along], i) => { const yy = GY_KERB + 2.86 - i * 0.36;
          if (along === 'x') { boxW(mPipe, px, yy, pz, 1.46, 0.32, 0.026, 4 | 8 | 16 | 32); for (const f of [-1, 1]) vquadZ(m, pz + f * 0.016, px - 0.7, px + 0.7, yy - 0.14, yy + 0.14, f, true); }
          else { const dx = SIMS.d[0] * 0.7, dz = SIMS.d[1] * 0.7, nx = SIMS.n[0] * 0.016, nz = SIMS.n[1] * 0.016;
            for (const f of [-1, 1]) { const a = [px - dx + f * nx, yy - 0.14, pz - dz + f * nz], b = [px + dx + f * nx, yy - 0.14, pz + dz + f * nz];
              if (f > 0) quadUV(m, b, a, [a[0], yy + 0.14, a[2]], [b[0], yy + 0.14, b[2]]); else quadUV(m, a, b, [b[0], yy + 0.14, b[2]], [a[0], yy + 0.14, a[2]]); } } });
      }
      flush(streetG);
    }

    /* ---------------------------------------------- SIMS AVENUE (ending D): one way, four lanes going east, from west of the
       junction with Lorong 25A past the bus stop and Lorong 27: its lane lines, the double yellow lines at its kerbs, the bus
       stop's yellow zigzag; its pavements; the traffic lights at the junction; the buildings along its far (south) side, two to
       six storeys (the map's); the row facing Lorong 27 at its corner behind the stop and the back lane's mouth between */
    const simsG = new THREE.Group(); simsG.name = 'Sims Avenue'; world.add(simsG);
    {
      const rr = rng(52350), y = GY_ROAD, T0 = -40, T1 = 110, Hh = SIMS.half, KW = SIMS.kerbW;
      const Q = (t, off, yy) => { const [x, z] = simsAt(t, off); return [x, yy, z]; };
      const band = (mat, t0, t1, o0, o1, yy) => orientQ(mat, Q(t0, o0, yy), Q(t1, o0, yy), Q(t1, o1, yy), Q(t0, o1, yy), true);
      band(mAsphalt, T0, T1, -Hh, Hh, y);
      /* the north pavement (the row's side) and the south one, their kerbs */
      band(mPaveC, 6, T1, Hh, Hh + KW, GY_KERB); band(mPaveC, T0, T1, -Hh - KW, -Hh, GY_KERB);
      band(mPaveC, T0, -6, Hh, Hh + KW, GY_KERB);
      for (const [o, f, t0, t1] of [[Hh, 1, 6, T1], [Hh, 1, T0, -6], [-Hh, -1, T0, T1]]) { const a = Q(t0, o, y), b = Q(t1, o, y);
        if (f > 0) quad(mKerb, a, b, [b[0], GY_KERB, b[2]], [a[0], GY_KERB, a[2]]); else quad(mKerb, b, a, [a[0], GY_KERB, a[2]], [b[0], GY_KERB, b[2]]); }
      /* its lanes: three broken white lines between four lanes */
      for (const o of [-Hh / 2, 0, Hh / 2]) for (let t = T0 + 2; t < T1 - 4; t += 9) strip(mLineW, simsAt(t, o), simsAt(t + 3, o), 0.12, y + 0.002);
      /* the double yellow lines at both kerbs, broken for the bus stop's zigzag (no stopping there but buses) */
      const BT = simsAlong(BUS.x, BUS.z);
      for (const zo of [0.25, 0.4]) { for (const [a, b] of [[T0, -7], [7, BT - 9], [BT + 9, T1]]) strip(mLineY, simsAt(a, Hh - zo), simsAt(b, Hh - zo), 0.08, y + 0.002);
        strip(mLineY, simsAt(T0, -Hh + zo), simsAt(T1, -Hh + zo), 0.08, y + 0.002); }
      for (let i = 0; i < 9; i++) { const ta = BT - 9 + i * 2, o0 = Hh - 0.33 + (i % 2 ? 0.22 : -0.22), o1 = Hh - 0.33 + (i % 2 ? -0.22 : 0.22); strip(mLineY, simsAt(ta, o0), simsAt(ta + 2, o1), 0.1, y + 0.003); }
      /* the stop line and the signalled crossing's two lines at the junction, across the road */
      for (const t of [-9.0, -6.2, -3.6]) strip(mLineW, simsAt(t, -Hh + 0.2), simsAt(t, Hh - 0.2), t < -8 ? 0.4 : 0.16, y + 0.003);
      /* THE TRAFFIC LIGHTS at the junction's corners: black poles, their signal heads (green lit, the bottom lamp, the others dark:
         R53's traffic goes through them; red, it ran the red) */
      for (const [t, o] of [[-2.5, Hh + 0.7], [4.0, -Hh - 0.7], [-8.0, -Hh - 0.7]]) { const [x, z] = simsAt(t, o);
        post(mPipeBlack, x, z, 0.07, GY_KERB, GY_KERB + 3.6, 10);
        rbox(mPipeBlack, x, GY_KERB + 3.1, z, 0.32, 0.92, 0.26, 0.04);
        glow(x - SIMS.d[0] * 0.15, GY_KERB + 2.82, z - SIMS.d[1] * 0.15, 0.55, 0x2cff9a, 0.9, 'street', simsG); }
      /* THE BUILDINGS ALONG ITS SOUTH SIDE (the map's: a church hall, a clinic, a Buddhist centre, offices and flats, two to six
         storeys): each a block with its arcade, its shutters, its windows a few lit */
      for (let t = T0; t < T1 - 6; ) { const w = 10 + rr() * 12, h = 3.6 * (1 + ((rr() * 4) | 0)) + 1.2, d = 14, o0 = -Hh - KW - 0.2;
        const a = Q(t, o0, GY_KERB), b = Q(t + w - 1.2, o0, GY_KERB), mat = mFaces[(rr() * mFaces.length) | 0];
        const ca = simsAt(t + (w - 1.2) / 2, o0 - d / 2), ry = Math.atan2(SIMS.d[0], SIMS.d[1]) + Math.PI / 2;
        box(mat, ca[0], GY_KERB + h / 2, ca[1], w - 1.2, h, d, ry);
        quad(mShutters[(rr() * mShutters.length) | 0], [b[0] + SIMS.n[0] * 0.02, GY_KERB, b[2] + SIMS.n[1] * 0.02], [a[0] + SIMS.n[0] * 0.02, GY_KERB, a[2] + SIMS.n[1] * 0.02], [a[0] + SIMS.n[0] * 0.02, GY_KERB + 2.8, a[2] + SIMS.n[1] * 0.02], [b[0] + SIMS.n[0] * 0.02, GY_KERB + 2.8, b[2] + SIMS.n[1] * 0.02]);
        for (let fl = 1; fl * 3.6 + 1.2 < h; fl++) for (let s = 1.0; s < w - 2.4; s += 2.6) { const p = simsAt(t + s, o0 + 0.03), q = simsAt(t + s + 1.4, o0 + 0.03), yy = GY_KERB + fl * 3.6 + 0.6;
          quad(rr() < 0.22 ? mLitCurt[(rr() * 2) | 0] : mDarkRoom, [q[0], yy, q[1]], [p[0], yy, p[1]], [p[0], yy + 1.5, p[1]], [q[0], yy + 1.5, q[1]]); }
        t += w; }
      /* THE ROW FACING LORONG 27 at its corner, behind the bus stop (the map's building there, two storeys under clay tiles): its
         front on Sims Avenue with its arcade, shutters and upper windows; and the BACK LANE'S MOUTH between it and the corner
         block (the lane between the two rows, as the map has it, opening onto Sims Avenue) */
      { const t0 = simsAlong(STREET.end, STREET.way) + 26 + 6.5, t1 = t0 + 24, o0 = Hh + KW + 0.2, TOPB = 7.4;
        const p0 = simsAt(t0, o0), p1 = simsAt(t1, o0);
        wallXZ(mFaces[3], p0[0], p0[1], p1[0], p1[1], GY_KERB, TOPB, 1);
        for (let s = 0.8; s < 23; s += 4.4) { const a = simsAt(t0 + s, o0 - 0.03), b = simsAt(t0 + s + 3.4, o0 - 0.03);
          wallXZ(mShutters[(rr() * 3) | 0], a[0], a[1], b[0], b[1], GY_KERB, 2.8, 1);
          const c = simsAt(t0 + s + 0.8, o0 - 0.03), d2 = simsAt(t0 + s + 2.4, o0 - 0.03); wallXZ(rr() < 0.3 ? mLitCurt[0] : mDarkRoom, c[0], c[1], d2[0], d2[1], 4.45, 6.0, 1); }
        const q0 = simsAt(t0, o0 + 14), q1 = simsAt(t1, o0 + 14);
        quad(mRoofTile, [p0[0], TOPB, p0[1]], [p1[0], TOPB, p1[1]], [q1[0], 9.4, q1[1]], [q0[0], 9.4, q0[1]]);
        /* its side on the lane's mouth, and the corner block's back across the mouth */
        const m0 = simsAt(t0, o0 + 16);
        wallXZ(mRearWall, m0[0], m0[1], p0[0], p0[1], GY_KERB, TOPB, 1);
        const k0 = simsAt(t0 - 6.5, o0), k1 = simsAt(t0 - 6.5, o0 + 16);
        wallXZ(mRearWall, k0[0], k0[1], k1[0], k1[1], GY_KERB, TOPB, 1);
        /* the lane's floor in its mouth, and its far end shut by a gate (the lane goes on behind it) */
        const g0 = simsAt(t0 - 6.5, o0), g1 = simsAt(t0, o0), g2 = simsAt(t0, o0 + 16), g3 = simsAt(t0 - 6.5, o0 + 16);
        orientQ(mLaneFloor, [g0[0], GY_LANE - 0.2, g0[1]], [g1[0], GY_LANE - 0.2, g1[1]], [g2[0], GY_LANE - 0.2, g2[1]], [g3[0], GY_LANE - 0.2, g3[1]], true);
        wallXZ(mGrille, g3[0], g3[1], g2[0], g2[1], GY_LANE - 0.2, 2.4, 1); }
      flush(simsG);
      /* trees along its south pavement (the game's angsana) */
      many('w4angsana', [[-22, -Hh - 2.4], [8, -Hh - 2.4], [38, -Hh - 2.4], [68, -Hh - 2.4], [96, -Hh - 2.4]].map(([t, o], i) => { const [x, z] = simsAt(t, o); return { x, y: GY_KERB, z, ry: i * 1.7, s: 0.66 }; }), simsG, 0.03,
        (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) mt.color.multiplyScalar(0.42); });
      /* (R52: its photographs, a road under big trees on both sides) more of them: on the north pavement between the junction and the
         stop and past it, on the south one between the first; their own set, so it is drawn only where Sims Avenue is seen */
      many('w4angsana', [[17, Hh + 1.1, 0.74], [37, Hh + 1.1, 0.8], [72, Hh + 1.1, 0.76], [23, -Hh - 2.4, 0.7], [53, -Hh - 2.4, 0.72]].map(([t, o, sc], i) => { const [x, z] = simsAt(t, o); return { x, y: GY_KERB, z, ry: 0.9 + i * 2.3, s: sc }; }), simsG, 0.03,
        (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) mt.color.multiplyScalar(0.42); });
    }
    /* ---------------------------------------------- THE BUS STOP 81011, "After Aljunied Station" (ending D), on Sims Avenue's north
       kerb 51 m east of the junction (the map's node; the satellite pictures' shelter): THINGS' shelter (w52busstop, its route
       panel blank: no operator's name, v9.3) open to the road; its pole at the kerb with the stop's number and its name; the
       bollards along the kerb before it, grey with orange chevrons, as the real stops on this road have them */
    place('busstop', WK.busstop, BUS.x, BUS.y, BUS.z, BUS.ry, { parent: simsG });
    { const [c, x] = wCanvas(128, 160); x.fillStyle = '#f2f2ee'; x.fillRect(0, 0, 128, 160); x.fillStyle = '#1e2a36'; x.fillRect(6, 6, 116, 60);
      x.fillStyle = '#f2f2ee'; x.font = 'bold 26px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BUS', 64, 24); x.fillText('STOP', 64, 50);
      x.fillStyle = '#1e2a36'; x.font = 'bold 34px Arial, Helvetica, sans-serif'; x.fillText('81011', 64, 108); x.font = 'bold 17px Arial, Helvetica, sans-serif'; x.fillText('Aft Aljunied Stn', 64, 140);
      const mSign = M({ map: tex(done(THREE, c, false)), roughness: 0.6 }); mSign.color.multiplyScalar(0.5);
      const tB = simsAlong(BUS.x, BUS.z), [px, pz] = simsAt(tB - 2.8, SIMS.half + 0.45);
      bar(mPipe, [px, GY_KERB, pz], [px, GY_KERB + 2.75, pz], 0.035, 8);
      const nx = SIMS.n[0], nz = SIMS.n[1], dx = SIMS.d[0], dz = SIMS.d[1];
      for (const f of [-1, 1]) { const ox = px + f * dx * 0.014, oz = pz + f * dz * 0.014, a = [ox - nx * 0.25, GY_KERB + 1.96, oz - nz * 0.25], b = [ox + nx * 0.25, GY_KERB + 1.96, oz + nz * 0.25];
        if (f > 0) quadUV(mSign, a, b, [b[0], GY_KERB + 2.58, b[2]], [a[0], GY_KERB + 2.58, a[2]]); else quadUV(mSign, b, a, [a[0], GY_KERB + 2.58, a[2]], [b[0], GY_KERB + 2.58, b[2]]); }
      /* the bollards before the shelter, grey, banded orange */
      for (let s = -3.0; s <= 3.0; s += 1.5) { const [bx, bz] = simsAt(tB + s, SIMS.half + 0.35);
        post(mBollard, bx, bz, 0.075, GY_KERB, GY_KERB + 0.95, 10); lathe(mBollardTop, [[0.075, 0], [0.06, 0.04], [0, 0.05]], bx, GY_KERB + 0.95, bz, 10); }
      flush(simsG); }

    /* ================================================================ ALJUNIED STATION (R52, as its photographs and the map have
       it: docs/research/V30.0-ALJUNIED.md). It stands on its own line, across the view out of the café's door: its island
       platform's middle line from behind the row on the right (its east end) to straight ahead about 120 m off (its west end),
       a group (stnG) turned onto that line, so along its length is the group's x (a, -76..76) and across it the group's z (c,
       + its north side, - the café's), its ground the field's. WHAT STANDS IN IT, each as the photographs show it:
         THE CONCOURSE at the ground, 23 m wide: a plain grey rendered wall, a band of grey louvres in framed panels over it, a pale
           band over them, the platform's dark underside sloping out above; Exit A on its south side near the west end (the opening
           under a deep cream canopy, its granite steps with yellow nosings and handrails, its teal board lit, the concourse dim
           inside, the pylon with the name, the bank's machine dark)
         THE PLATFORM, an island 10.7 m wide at 7.4 m up: granite paving, its yellow line and studs, the half-height screen doors
           (black frames, a green band along their top) along both edges, the deep blue light troughs over them with their
           strip lights and the station's boards hung under them ("Aljunied" over its Chinese, or over its Tamil, as the real
           ones alternate), lit for the night; its tracks either side on their beds; the outer walkways, each ending in a grey-blue
           box with a steel railing (three rails) between the knees; a plant room in the arch at each end
         THE ROOF: 24 shells between 25 cream ribs (each rib the thick lip of a shell); each rib rises from a chunky cream knee that
           hangs below the walkway (4.75..8.35 m up, out to 13.35 m from the middle, its foot cut back), upright at first, then
           arching over (16.2 m at its crown's middle), 1.3 m wide narrowing to 1.0, bowed 2.5 m toward the east end in plan, so
           the roof reads as overlapping segments, the "caterpillar"; each shell from its edge 10.9 m up over the top, weathered
           white metal above, cream below lit from the platform, a cream tube along each edge; open at the sides between the
           railing and the shell's edge
         THE BICYCLE PARK along its south side at the Lorong 25A end (two-tier racks under a teal roof, a few bicycles: the
           game's, declared), and the racks along the footpath
         THE VIADUCTS: each track on its own single-track girder out of each end, the two drawing apart (the map's)
       The trains run on its two tracks on its own frame (trainsAt): the timetable as it was, each car laid on its track */
    const STN = { ox: -23.8, oz: 49.7, ry: Math.atan2(-0.9354, 0.3536), end: 74.4, isl: 5.35, track: 7.0, bed: 9.0, edge: 11.85,
                  wall: 11.5, bow: 2.5, bays: 24, plat: 7.4, rail: 6.35, conc: 4.6, flare: 0.06 };
    STN.cos = Math.cos(STN.ry); STN.sin = Math.sin(STN.ry);
    /* a station point (a along, c across) in the world's x, z; and a world point in the station's a, c */
    const stnW = (a, c) => [STN.ox + a * STN.cos + c * STN.sin, STN.oz - a * STN.sin + c * STN.cos];
    const stnL = (x, z) => { const dx = x - STN.ox, dz = z - STN.oz; return [dx * STN.cos - dz * STN.sin, dx * STN.sin + dz * STN.cos]; };
    /* where a track runs across the station's frame at a (its two tracks drawing apart past each end: the map's viaducts) */
    const trackC = (k, a) => { const s = k === 0 ? -1 : 1, out = Math.max(0, Math.abs(a) - STN.end - 2); return s * (STN.track + out * STN.flare); };
    const trackSlope = (k, a) => { const s = k === 0 ? -1 : 1; return Math.abs(a) - STN.end - 2 > 0 ? s * Math.sign(a) * STN.flare : 0; };
    const mrtG = new THREE.Group(); mrtG.name = 'the MRT'; world.add(mrtG);
    const stnG = new THREE.Group(); stnG.name = 'Aljunied station'; stnG.position.set(STN.ox, GY_KERB, STN.oz); stnG.rotation.y = STN.ry; mrtG.add(stnG);
    const MRT = { rail: STN.rail, x0: -200, x1: 200, s0: -STN.end, s1: STN.end, xs: 0, tz: [trackC(0, 0), trackC(1, 0)] };
    {
      const S = STN, E = S.end, rr = rng(52500);
      /* (painted for the night as the street is: its concrete and its cream at under half; its lit parts unlit pictures) */
      const mCreamS = M({ map: wPic(wWeather('#efede6', 52501), 2.4, 3.0), roughness: 0.85 });
      const mRoofTopS = M({ map: wPic(wShutter([236, 236, 232], 52502), 0.4, 1.6), roughness: 0.5, metalness: 0.25 });
      const mRoofUnderS = B({ map: wPic(wPaint('#d8d6d0', 52503, 60, 0.03), 2.0, 2.0), color: 0x8a8c8e });
      const mPanelS = M({ map: wPic(wPaint('#a8bac4', 52504, 70, 0.04), 1.2, 1.2), roughness: 0.6 });
      const mLouvreS = M({ map: wPic(wLouvre([150, 158, 162], 52505), 0.6, 0.8), roughness: 0.7 });
      const mViaS = M({ map: wPic(wWeather('#c9c4b8', 52506), 3.0, 3.0), roughness: 0.9 });
      const mViaUnderS = M({ map: wPic(wWeather('#9a968e', 52507), 3.0, 3.0), roughness: 0.95 });
      const mRailS = M({ color: 0x74767a, roughness: 0.35, metalness: 0.55 });
      const mPlantS = M({ map: wPic(wPaint('#b4c2c8', 52508, 70, 0.06), 1.2, 1.2), roughness: 0.7 });
      const mTealS = M({ map: wPic(wShutter([40, 128, 128], 52509), 0.4, 1.4), roughness: 0.5, metalness: 0.25 });
      const mGraniteS = M({ map: wPic(wTiles(256, 256, 4, 4, [176, 172, 164], '#8a8680', 52510, 0.06, 40), 1.2, 1.2), roughness: 0.6 });
      /* (R52, its photographs) the grey render of its walls, the platform's dark underside, the pylon's light grey */
      const mWallS = M({ map: wPic(wWeather('#bcc1c2', 52513), 2.4, 3.0), roughness: 0.92 });
      const mSoffitS = M({ map: wPic(wPaint('#8a9196', 52514, 70, 0.05), 2.0, 2.0), roughness: 0.9 });
      const mPylonS = M({ map: wPic(wPaint('#cfd4d6', 52515, 40, 0.03), 1.0, 1.0), roughness: 0.5, metalness: 0.2 });
      for (const m of [mRoofTopS, mLouvreS, mViaS, mViaUnderS, mRailS, mPlantS, mTealS, mGraniteS, mWallS, mSoffitS]) m.color.multiplyScalar(0.45);
      /* (the walkway's grey-blue box the brightest band along its side, as in its photographs; the pylon by the lit entrance) */
      mPanelS.color.multiplyScalar(0.65); mPylonS.color.multiplyScalar(0.75);
      /* (its cream a little brighter for the night than the rest: pale concrete catching the street's and the platform's light) */
      mCreamS.color.multiplyScalar(0.72);
      /* lit for the night: painted, unlit (never a light: v9.4) */
      const mPlatS = B({ map: wPic(wTiles(256, 256, 4, 4, [186, 184, 178], '#7a7872', 52511, 0.05, 30), 1.0, 1.0), color: 0x8e9092 });
      const mTactileS = B({ color: 0x9a8a34 });
      const mPsdS = M({ color: 0xa8c0d8, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
      const mPsdTopS = B({ color: 0x1e8a4e });
      const mTroughS = B({ color: 0x173a78 });
      const mStripS = B({ color: 0xf4f8ff });
      /* (R52: the lit glass panels drawn for Exit A's opening and for shops along its sides went: the photographs show the concourse
         dim through its opening, and no shop fronts on its sides) */
      const mDarkS = B({ color: 0x0c0e12 });
      /* (R52) the ribs' undersides and the shells' lit from the platform; the steps' yellow nosings; the pylon's teal square; the
         concourse seen through Exit A (its ceiling's lights, the trains' board, its columns, the fare gates: a picture, laid once) */
      const mRibInS = B({ map: wPic(wPaint('#e6e0d2', 52516, 60, 0.03), 2.0, 2.0), color: 0x8e8a80 });
      const mNoseS = B({ color: 0x6a5a1a });
      const mTealSqS = B({ color: 0x0c4a4c });
      const mConcInS = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(512, 192), r = rng(52517);
        const g = x.createLinearGradient(0, 0, 0, 192); g.addColorStop(0, '#2c3036'); g.addColorStop(0.6, '#20242a'); g.addColorStop(1, '#3a3e44'); x.fillStyle = g; x.fillRect(0, 0, 512, 192);
        x.fillStyle = '#5a6068'; x.fillRect(0, 0, 512, 10);
        for (let i = 0; i < 9; i++) { x.fillStyle = '#eef3f8'; x.fillRect(18 + i * 56, 16, 34, 4); }
        x.fillStyle = '#0d3b3c'; x.fillRect(96, 44, 320, 18); for (let i = 0; i < 12; i++) { x.fillStyle = r() < 0.5 ? '#79c9b8' : '#e0b060'; x.fillRect(104 + i * 26, 50, 14, 5); }
        for (const cx of [60, 250, 450]) { x.fillStyle = '#181b20'; x.fillRect(cx, 24, 18, 168); }
        for (let i = 0; i < 7; i++) { const gx = 70 + i * 58; x.fillStyle = '#464c54'; x.fillRect(gx, 132, 36, 40); x.fillStyle = r() < 0.8 ? '#36e07a' : '#ff4a3a'; x.fillRect(gx + 4, 128, 8, 4); }
        const f = x.createLinearGradient(0, 172, 0, 192); f.addColorStop(0, 'rgba(220,228,236,0)'); f.addColorStop(1, 'rgba(220,228,236,0.25)'); x.fillStyle = f; x.fillRect(0, 172, 512, 20);
        return c; })(), false)), color: 0xb0b4b8 });
      /* ---- THE CONCOURSE at the ground (c -11.5..11.5, a -E..E, y 0..4.75), its sides as the photographs from Lorong 25A's end
         show them (R52): a plain grey rendered wall, a band of grey louvres over it in framed panels, a pale band over them; then
         the platform's underside sloping out and up to the walkway's grey-blue box (y 6.4..7.75) */
      floor(mGraniteS, -E, -S.wall, E, S.wall, 0.9);
      /* a long face along a on one side (`sd` -1 south, 1 north) from the line (c0, y0) to (c1, y1), facing out from the station
         (and down where it slopes out, up where it runs in); a cap across a at `a` of a flat outline [c, y] facing +a (f 1) or -a */
      const sideQ = (mat, sd, a0, a1, c0, y0, c1, y1) => { const A = sd > 0 ? a0 : a1, Bq = sd > 0 ? a1 : a0;
        quad(mat, [A, y0, sd * c0], [Bq, y0, sd * c0], [Bq, y1, sd * c1], [A, y1, sd * c1]); };
      const capX = (mat, a, prof, sd, f) => { const pts = prof.map(([c, y]) => [a, y, sd * c]);
        const n = (pts[1][1] - pts[0][1]) * (pts[2][2] - pts[0][2]) - (pts[1][2] - pts[0][2]) * (pts[2][1] - pts[0][1]);
        planar(mat, n * f > 0 ? pts : pts.slice().reverse()); };
      const XA = { a0: -E + 20 * (2 * E / S.bays) + 0.4, a1: -E + 22 * (2 * E / S.bays) - 0.4 };      // Exit A's opening (south side)
      for (const sd of [-1, 1]) {
        const C = sd * S.wall;
        for (const [a0, a1] of sd < 0 ? [[-E, XA.a0 - 1.2], [XA.a1 + 1.2, E]] : [[-E, E]]) {
          vquadZ(mWallS, C, a0, a1, 0, 2.9, sd);
          vquadZ(mLouvreS, C, a0, a1, 2.9, 4.25, sd);
          for (let a = a0 + 0.04; a <= a1 - 0.04 + 1e-6; a += (a1 - a0 - 0.08) / Math.max(1, Math.round((a1 - a0) / 1.55))) boxW(mWallS, a, 3.575, C + sd * 0.03, 0.08, 1.35, 0.06, (sd > 0 ? 1 : 2) | 4 | 8);
        }
        boxW(mCreamS, 0, 4.5, C + sd * 0.1, 2 * E, 0.5, 0.2, 63 & ~32);                       // the pale band over them
        sideQ(mSoffitS, sd, -E, E, 11.6, 4.75, 12.3, 6.4);                                       // the platform's underside
      }
      for (const a of [-E, E]) { vquadX(mWallS, a, -S.wall, S.wall, 0, 2.9, a > 0 ? 1 : -1); vquadX(mLouvreS, a, -S.wall, S.wall, 2.9, 4.75, a > 0 ? 1 : -1); }
      /* the structure under the platform's level: the slab and its beams, from the band up to the trackbeds */
      boxW(mViaUnderS, 0, (S.conc + S.rail - 0.5) / 2, 0, 2 * E, S.rail - 0.5 - S.conc, 2 * S.wall, 1 | 2 | 4 | 8 | 32);
      /* ---- THE ROOF (R52, its photographs from the road's end and from above): 25 cream ribs, each the thick lip of one shell of
         the roof, rising from a chunky knee that hangs below the walkway, upright at first and arching over (its line a squarish
         arch: |cos| and |sin| to the power 0.77), bowed 2.5 m toward the east end at its crown, 1.3 m wide at its foot narrowing
         to 1.0 at its crown, 0.8 deep, drawn smooth along its length; between each pair a shell from its edge 3.5 m over the
         walkway up over the top (its top weathered white metal, its underside cream lit from the platform), a cream tube along
         each of its edges; the walkway's grey-blue box and its steel railing between the knees */
      const RIB = { p: 0.77, y0: 8.0, hy: 8.2, rc: 12.8, hd: 0.4 };
      const ribA = (i) => -E + i * (2 * E / S.bays);
      /* the rib's middle line at th (0 its south foot, PI its north): [its shift along a, y, c] */
      const ribLine = (th) => { const s = Math.abs(Math.sin(th)), c = Math.cos(th), k = Math.pow(s, RIB.p);
        return [-S.bow * k, RIB.y0 + RIB.hy * k, -RIB.rc * Math.sign(c) * Math.pow(Math.abs(c), RIB.p)]; };
      /* that line laid out by its length: N + 1 points evenly along it from th0 to th1, each with its tangent T, its outward normal N
         (in the arch's own plane, away from its middle) and its width's way W, and its length s from the first */
      function ribRun(th0, th1, N) {
        const D = 720, raw = [], len = [0];
        for (let j = 0; j <= D; j++) raw.push(ribLine(th0 + (th1 - th0) * j / D));
        for (let j = 1; j <= D; j++) len.push(len[j - 1] + Math.hypot(raw[j][0] - raw[j - 1][0], raw[j][1] - raw[j - 1][1], raw[j][2] - raw[j - 1][2]));
        const L = len[D], out = []; let j = 0;
        for (let k = 0; k <= N; k++) { const want = L * k / N; while (j < D - 1 && len[j + 1] < want) j++;
          const f = Math.min(1, (want - len[j]) / Math.max(1e-9, len[j + 1] - len[j])); out.push({ P: [0, 1, 2].map(q => raw[j][q] + (raw[j + 1][q] - raw[j][q]) * f), s: want }); }
        for (let k = 0; k <= N; k++) { const A = out[Math.max(0, k - 1)].P, Bq = out[Math.min(N, k + 1)].P, P = out[k].P;
          let tx = Bq[0] - A[0], ty = Bq[1] - A[1], tz = Bq[2] - A[2]; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
          let ny = -tz, nz = ty; if (ny * (P[1] - RIB.y0) + nz * P[2] < 0) { ny = -ny; nz = -nz; } const nl = Math.hypot(ny, nz) || 1; ny /= nl; nz /= nl;
          out[k].T = [tx, ty, tz]; out[k].N = [0, ny, nz]; out[k].W = [ny * tz - nz * ty, nz * tx, -ny * tx]; }
        return out;
      }
      /* a strip of surface between two long edges (each a function of a laid-out point), its normals shared along it, turned to face
         `want` (a function of the point); its UVs metres: u its width, v along it (`swap`: u along it, v across) */
      function runStrip(pts, edgeA, edgeB, want, swap = false) {
        const pos = [], uv = [], idx = [];
        pts.forEach((q) => { const a = edgeA(q), b = edgeB(q); pos.push(a[0], a[1], a[2], b[0], b[1], b[2]);
          const wd = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (swap) uv.push(q.s, 0, q.s, wd); else uv.push(0, q.s, wd, q.s); });
        for (let k = 0; k < pts.length - 1; k++) { const i0 = 2 * k; idx.push(i0, i0 + 1, i0 + 3, i0, i0 + 3, i0 + 2); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        g.setIndex(idx); g.computeVertexNormals();
        const nA = g.attributes.normal, w = want(pts[1]);
        if (nA.getX(2) * w[0] + nA.getY(2) * w[1] + nA.getZ(2) * w[2] < 0) { for (let t = 0; t < idx.length; t += 3) { const s = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = s; } g.setIndex(idx); g.computeVertexNormals(); }
        return g;
      }
      const add3 = (P, U, k, V, m) => [P[0] + U[0] * k + V[0] * m, P[1] + U[1] * k + V[1] * m, P[2] + U[2] * k + V[2] * m];
      const neg = (V) => [-V[0], -V[1], -V[2]];
      const RN = 44, ribPts = ribRun(0, Math.PI, RN);
      const hwAt = (q) => 0.65 - 0.15 * Math.max(0, Math.min(1, (q.P[1] - RIB.y0) / RIB.hy));
      const RIBG = {
        out: runStrip(ribPts, q => add3(q.P, q.N, RIB.hd, q.W, -hwAt(q)), q => add3(q.P, q.N, RIB.hd, q.W, hwAt(q)), q => q.N),
        inn: runStrip(ribPts, q => add3(q.P, q.N, -RIB.hd, q.W, -hwAt(q)), q => add3(q.P, q.N, -RIB.hd, q.W, hwAt(q)), q => neg(q.N)),
        sA: runStrip(ribPts, q => add3(q.P, q.N, -RIB.hd, q.W, hwAt(q)), q => add3(q.P, q.N, RIB.hd, q.W, hwAt(q)), q => q.W),
        sB: runStrip(ribPts, q => add3(q.P, q.N, -RIB.hd, q.W, -hwAt(q)), q => add3(q.P, q.N, RIB.hd, q.W, -hwAt(q)), q => neg(q.W)) };
      const KNEE = [[11.5, 4.75], [12.45, 4.75], [13.35, 5.65], [13.35, 8.35], [11.5, 8.35]];
      for (let i = 0; i <= S.bays; i++) {
        const ax = ribA(i);
        _rm.makeTranslation(ax, 0, 0);
        geo(mCreamS, RIBG.out.clone(), _rm); geo(mRibInS, RIBG.inn.clone(), _rm); geo(mCreamS, RIBG.sA.clone(), _rm); geo(mCreamS, RIBG.sB.clone(), _rm);
        /* its knees: a block hanging below the walkway on each side, its foot cut back toward the wall */
        for (const sd of [-1, 1]) {
          for (let e = 0; e < KNEE.length - 2; e++) sideQ(mCreamS, sd, ax - 0.8, ax + 0.8, KNEE[e][0], KNEE[e][1], KNEE[e + 1][0], KNEE[e + 1][1]);
          sideQ(mCreamS, sd, ax - 0.8, ax + 0.8, KNEE[3][0], KNEE[3][1], KNEE[4][0], KNEE[4][1]);
          capX(mCreamS, ax - 0.8, KNEE, sd, -1); capX(mCreamS, ax + 0.8, KNEE, sd, 1); }
      }
      for (const g of Object.values(RIBG)) g.dispose();
      /* the shells: on the ribs' middle line, its top 0.12 out from it, its underside on it, from its edge on one side to the other */
      const SY = 10.9, thS = Math.asin(Math.pow((SY - RIB.y0) / RIB.hy, 1 / RIB.p)), shPts = ribRun(thS, Math.PI - thS, 30);
      for (let i = 0; i < S.bays; i++) {
        const aL = ribA(i) + 0.6, aR = ribA(i + 1) - 0.6, X = [1, 0, 0];
        geo(mRoofTopS, runStrip(shPts, q => add3(q.P, q.N, 0.12, X, aL), q => add3(q.P, q.N, 0.12, X, aR), q => q.N, true), _rm.identity());
        geo(mRoofUnderS, runStrip(shPts, q => add3(q.P, q.N, 0.0, X, aL), q => add3(q.P, q.N, 0.0, X, aR), q => neg(q.N), true), _rm.identity());
        /* the tube along each edge, under its lip */
        for (const q of [shPts[0], shPts[shPts.length - 1]]) { const P = add3(q.P, q.N, 0.1, [0, -1, 0], 0.16);
          bar(mCreamS, [aL + P[0] - 0.05, P[1], P[2]], [aR + P[0] + 0.05, P[1], P[2]], 0.19, 10); }
        /* the walkway's box between the knees on each side: its grey-blue face, its top, its steel railing (three rails, posts) */
        for (const sd of [-1, 1]) {
          const bL = ribA(i) + 0.8, bR = ribA(i + 1) - 0.8;
          sideQ(mPanelS, sd, bL, bR, 12.3, 6.4, 12.3, 7.75);
          sideQ(mPanelS, sd, bL, bR, 12.3, 7.75, 11.85, 7.75);
          for (const y of [8.05, 8.45, 8.85]) bar(mSteelBr, [bL, y, sd * 12.1], [bR, y, sd * 12.1], 0.022, 6);
          const n = Math.max(2, Math.round((bR - bL) / 1.6)); for (let k = 0; k <= n; k++) { const a = bL + (bR - bL) * k / n; bar(mSteelBr, [a, 7.75, sd * 12.1], [a, 8.87, sd * 12.1], 0.026, 6); }
        }
      }
      /* ---- THE PLATFORM LEVEL: the island's top (lit), its edges' yellow line and studs, the screen doors, the trackbeds and their
         rails, the outer walkways with their grey-blue panels and rail, the plant rooms at each end */
      boxW(mPlatS, 0, S.plat, 0, 2 * E - 6, 0.0, 2 * S.isl, 16);
      boxW(mViaS, 0, S.plat - 0.55, 0, 2 * E - 6, 1.1, 2 * S.isl, 1 | 2 | 4 | 8);
      for (const sd of [-1, 1]) {
        const ce = sd * S.isl;
        boxW(mTactileS, 0, S.plat + 0.003, ce - sd * 0.45, 2 * E - 6, 0.0, 0.3, 16);
        /* the half-height screen doors: a post every 2 m, the glass between, the green band along their top */
        for (let a = -E + 4; a <= E - 4 + 1e-6; a += 2) boxW(mSteel, a, S.plat + 0.78, ce - sd * 0.14, 0.08, 1.56, 0.14, 63 & ~32);
        vquadZ(mPsdS, ce - sd * 0.14, -E + 4, E - 4, S.plat, S.plat + 1.5, sd);
        boxW(mPsdTopS, 0, S.plat + 1.56, ce - sd * 0.14, 2 * E - 8, 0.09, 0.18, 63);
        /* the trackbed and its rails, the outer walkway, its panels and rail */
        boxW(mViaS, 0, S.rail - 0.45, sd * (S.isl + S.bed) / 2, 2 * E, 0.3, S.bed - S.isl, 16);
        for (const o of [-0.7175, 0.7175]) boxW(mRailS, 0, S.rail - 0.15, sd * S.track + o, 2 * E, 0.3, 0.07, 1 | 2 | 16);
        boxW(mViaS, 0, S.plat - 0.4, sd * (S.bed + S.edge) / 2, 2 * E, 0.8, S.edge - S.bed, 16 | 32);
        /* (R52: the walkway's box, its face and its railing, are built between the knees above; here its inner face, the walkway's side) */
        sideQ(mPanelS, sd, -E, E, S.edge, S.plat + 0.35, S.edge, S.plat);
        /* the blue light troughs over the screen doors, their lit strips under them, and the station's boards hung below */
        boxW(mTroughS, 0, S.plat + 2.85, sd * (S.isl - 0.4), 2 * E - 10, 0.62, 0.86, 1 | 2 | 4 | 8 | 16);
        boxW(mStripS, 0, S.plat + 2.53, sd * (S.isl - 0.4), 2 * E - 12, 0.0, 0.3, 32);
        for (let a = -E + 16, n = 0; a < E - 10; a += 24, n++) {
          const zh = (n + (sd > 0 ? 1 : 0)) % 2 === 0, cell = zh ? SIGNCELL.platZh : SIGNCELL.platTa;
          boxW(mSteel, a, S.plat + 2.42, sd * (S.isl - 0.2), 1.62, 0.04, 0.05, 63);
          signZ(mSignStation, sd * (S.isl - 0.165), a - 0.8, a + 0.8, S.plat + 1.66, S.plat + 2.36, sd, cell);
          signZ(mSignStation, sd * (S.isl - 0.235), a - 0.8, a + 0.8, S.plat + 1.66, S.plat + 2.36, -sd, cell); }
      }
      /* the plant rooms in the arch at each end, light grey-blue, a rail along their tops */
      for (const sd of [-1, 1]) { const a = sd * (E - 1.6);
        boxW(mPlantS, a, S.plat + 2.6, 0, 3.2, 5.2, 2 * S.isl - 1.0, 63 & ~32);
        boxW(mSteelBr, a, S.plat + 5.75, 0, 3.2, 0.05, 2 * S.isl - 1.0, 1 | 2 | 16); }
      /* ---- EXIT A on the south side near the west end, as its photographs show it (R52): the opening under a deep cream canopy that
         runs along the face either side of it, its lit board hung under the canopy's front, six granite steps up to the concourse
         with their yellow nosings and three steel handrails, the concourse dim inside (its lights, its fare gates); the pylon with
         the name (light grey, its square for the network's mark left plain, teal: v9.3; its name on green), the bank's machine dark
         (no bank's name) */
      { const a0 = XA.a0, a1 = XA.a1, am = (a0 + a1) / 2, C = -S.wall, w = a1 - a0;
        /* the opening: its reveals, its ceiling, the concourse inside (a picture of it, 3.6 m in) */
        vquadZ(mConcInS, C + 3.6, a0 - 1.2, a1 + 1.2, 0.9, 4.25, -1, true);
        vquadX(mWallS, a0 - 1.2, C, C + 3.6, 0, 4.25, 1); vquadX(mWallS, a1 + 1.2, C, C + 3.6, 0, 4.25, -1);
        ceilQ(mSoffitS, a0 - 1.2, C, a1 + 1.2, C + 3.6, 4.25);
        /* the steps, each filled to the ground (its front, its sides, its tread), its yellow nosing */
        for (let s = 0; s < 6; s++) { const yt = (s + 1) * 0.15, cf = C - 2.88 + s * 0.48;
          boxW(mGraniteS, am, yt / 2, (cf + C) / 2, w, yt, C - cf, 2 | 4 | 8 | 16);
          boxW(mNoseS, am, yt + 0.003, cf + 0.035, w - 0.06, 0.006, 0.06, 16); }
        /* its handrails: a post at each end, a rail along the steps' slope */
        for (const ra of [a0 + 0.25, am, a1 - 0.25]) {
          bar(mSteelBr, [ra, 0, C - 3.05], [ra, 0.95, C - 3.05], 0.03, 8); bar(mSteelBr, [ra, 0.9, C + 0.2], [ra, 1.85, C + 0.2], 0.03, 8);
          bar(mSteelBr, [ra, 0.95, C - 3.05], [ra, 1.85, C + 0.2], 0.026, 8); }
        /* the canopy: a deep cream band along the face either side of the opening, out over the steps; its downlights; the board */
        boxW(mCreamS, am, 3.95, C - 1.25, w + 9.0, 1.1, 2.7, 63);
        for (let k = 0; k < 5; k++) boxW(mStripS, a0 + 0.6 + k * (w - 1.2) / 4, 3.395, C - 1.9, 0.16, 0.0, 0.16, 32);
        signZ(mSignStation, C - 2.62, am - 2.4, am + 2.4, 2.78, 3.38, -1, SIGNCELL.entrance);
        boxW(mDarkS, am, 3.08, C - 2.6, 4.9, 0.66, 0.03, 63);
        /* the pylon: its teal square near the top, its name strip lit, both faces */
        const pa = a0 - 2.2, pc = C - 3.4;
        boxW(mPylonS, pa, 2.1, pc, 1.1, 4.2, 0.34, 63 & ~32);
        for (const f of [-1, 1]) { vquadZ(mTealSqS, pc + f * 0.172, pa - 0.36, pa + 0.36, 3.15, 3.87, f);
          signZ(mSignStation, pc + f * 0.172, pa - 0.5, pa + 0.5, 2.0, 2.28, f, SIGNCELL.board(20)); }
        boxW(mDarkS, a1 + 1.4, 1.0, C - 0.4, 1.1, 2.0, 0.6, 63 & ~32); }
      flush(stnG);
      /* the platform's light on its floor, and on the tracks' beds either side */
      pool(0, S.plat + 0.012, 0, 2 * E - 8, 2 * S.isl - 0.4, 0xe4ecff, 0.3, { map: rectTex, look: 'mrt', parent: stnG });
      for (const sd of [-1, 1]) pool(0, S.rail - 0.28, sd * (S.isl + S.bed) / 2, 2 * E - 8, S.bed - S.isl, 0xc8d4e8, 0.16, { map: rectTex, look: 'mrt', parent: stnG });
      /* Exit A's light thrown down its steps and out onto the path */
      { const am = -E + 21 * (2 * E / S.bays); pool(am, 0.012, -S.wall - 3.0, 9, 5.5, 0xdce6f0, 0.22, { look: 'mrt', parent: stnG }); }
      /* ---- THE VIADUCTS: each track's single girder out of each end (on its piers every 25 m), drawing apart from the other;
         a parapet along each side, the rails on top */
      for (const k of [0, 1]) for (const sd of [-1, 1]) {
        const segs = 16, A0 = sd * E, A1 = sd * 200;
        for (let j = 0; j < segs; j++) {
          const aA = lp(A0, A1, j / segs), aB = lp(A0, A1, (j + 1) / segs), cA = trackC(k, aA), cB = trackC(k, aB), hw = 2.3, yT = S.rail - 0.45, yB = yT - 1.7;
          const P = (a, c, y) => [a, y, c];
          orientQ(mViaS, P(aA, cA - hw, yT), P(aB, cB - hw, yT), P(aB, cB + hw, yT), P(aA, cA + hw, yT), true);
          orientQ(mViaUnderS, P(aA, cA - hw * 0.8, yB), P(aB, cB - hw * 0.8, yB), P(aB, cB + hw * 0.8, yB), P(aA, cA + hw * 0.8, yB), false);
          for (const s of [-1, 1]) { quad(mViaS, P(aA, cA + s * hw, yT + 0.9), P(aB, cB + s * hw, yT + 0.9), P(aB, cB + s * hw * 0.8, yB), P(aA, cA + s * hw * 0.8, yB));
            quad(mViaS, P(aB, cB + s * hw, yT + 0.9), P(aA, cA + s * hw, yT + 0.9), P(aA, cA + s * hw * 0.8, yB), P(aB, cB + s * hw * 0.8, yB)); }
          for (const o of [-0.7175, 0.7175]) bar(mRailS, [aA, S.rail - 0.1, cA + o], [aB, S.rail - 0.1, cB + o], 0.05, 4);
          if (j % 2 === 1) { const ap = aB, cp = trackC(k, ap); boxW(mViaS, ap, (yB - 0.3) / 2, cp, 1.6, yB + 0.3, 1.8, 63 & ~32); boxW(mViaS, ap, yB - 0.35, cp, 1.8, 0.7, 4.2, 63 & ~16); }
        }
      }
      flush(stnG);
    }
    /* ---------------------------------------------- (R52) BEYOND THE STATION: the ground runs on under the far plane everywhere (a
       dark apron below the roads' own level, so nothing over it is ever hidden, and the view never looks through the world into
       the sky's lower half); grass on the station's north side (the map's open land and the school's fields); and the SCHOOL
       there, as the map has it (Geylang Methodist School's blocks: their outlines, their storeys), pale walls with a corridor
       along each floor, dark for the night but for a few of the corridors' lights */
    {
      floor(mFarGround, -200, -230, 200, 230, GY_ROAD - 0.05);
      groundPoly(mGrass, [stnW(-STN.end - 12, 11.0), stnW(STN.end + 12, 11.0), stnW(STN.end + 12, 125), stnW(-STN.end - 12, 125)], GY_KERB - 0.005);
      /* each block: [its middle x, z, its length, its depth, the way its length runs (its angle), its storeys] (OSM) */
      const SCHOOL = [[-100.5, 89.3, 76.1, 19.8, 0.242, 6], [-120.5, 18.8, 67.2, 23.3, 0.247, 4], [-103.8, 32.2, 26.8, 15.1, -2.897, 3],
        [-135.5, 86.1, 56.0, 9.4, -1.320, 2], [-146.8, 69.9, 37.1, 25.4, -2.893, 2], [-140.9, -42.3, 58.7, 26.7, 0.238, 4],
        [-105.2, -70.9, 37.0, 20.0, -2.926, 4], [-100.7, -33.5, 30.9, 38.2, -1.346, 4], [-82.3, -44.5, 11.0, 21.2, 1.838, 3]];
      const rr = rng(52440);
      for (const [cx, cz, w, d, ang, lv] of SCHOOL) {
        const H = lv * 3.6 + 1.1, ry = ang - Math.PI / 2, c = Math.cos(ry), sn = Math.sin(ry);
        box(mChurch, cx, GY_KERB + H / 2, cz, w, H, d, ry);
        const P = (lx, ly, lz) => [cx + lx * c + lz * sn, GY_KERB + ly, cz - lx * sn + lz * c];
        /* its long faces: the floors' picture laid on them (a corridor's parapet, the dark of the corridor behind it), and a few
           of the corridors' lights */
        for (const f of [-1, 1]) { const z0 = f * (d / 2 + 0.03), A = P(-f * w / 2, 0.4, z0), B2 = P(f * w / 2, 0.4, z0);
          quad(mSchoolFace, A, B2, [B2[0], GY_KERB + H - 0.7, B2[2]], [A[0], GY_KERB + H - 0.7, A[2]], 0, 0.4);
          for (let k = 1; k <= lv; k++) for (let x = -w / 2 + 2.0; x < w / 2 - 2.0; x += 6.5) if (rr() < 0.22) {
            const L0 = P(-f * (x - 0.3), k * 3.6 - 0.75, f * (d / 2 + 0.05)), L1 = P(-f * (x + 0.3), k * 3.6 - 0.75, f * (d / 2 + 0.05));
            quad(mSchoolLamp, L0, L1, [L1[0], L1[1] + 0.12, L1[2]], [L0[0], L0[1] + 0.12, L0[2]]); } }
      }
      flush(streetG);
    }

    /* ---------------------------------------------- (R54) THE CITY ALL ROUND (his R54, 7 Dec 2026: "When i say empty i mean the
       streets and environments itself, not the people. The environment is still not fully built up with many empty space. And
       not properly lit"). Every building of the map round the station (OpenStreetMap, ODbL: masters/v30.0/osm/, credited in the
       credits panel), each a block at its place, its storeys the map's (or its kind's), drawn as the night shows it: a housing
       block's corridors lit floor by floor and its void deck under its tubes, a share of its windows; a car park's decks lit;
       flats, shophouses and houses a share of their windows; the factories and offices mostly dark; the temples warm. One past
       150 m (the engine draws to 160 m from the lens) is PULLED IN along its line from the café and made smaller by the same
       share, so from the café it stands where it does and looks the size it does (masters/v30.0/osm/city.py, which laid the list
       below, leaving out what the chapter builds itself and what would stand in the station, its viaducts, the church, the
       school or Sims Avenue). Its faces are painted pictures in their real metres (a pulled block's windows smaller by its
       share), unlit (the night's own colours: v9.4, no lamp added), under the scene's fog */
    /* each of the city's materials with its own colour, [material, colour] (the looks multiply it) */
    const cityMats = [];
    const cityRing = new THREE.Group(); cityRing.name = 'the city to the horizon';
    {
      /*@@CITY (masters/v30.0/osm/city.py --paste lays the next line from the map: never edit it by hand) */
      const CITY = [[-2.8,-83.4,21.7,15.1,-1.57,12.0,"shop",1.0,7112],[12.7,-83.3,21.7,15.8,-1.571,12.0,"shop",1.0,4400],[-21.4,-82.8,22.6,22.5,-3.127,12.0,"shop",1.0,7182],[11.3,-120.1,54.2,27.8,1.955,33.9,"hdb",0.91,8209],[125.2,-49.3,29.1,22.2,-4.494,11.9,"temple",0.992,9341],[-26.4,-119.4,48.5,32.5,1.98,32.7,"hdb",0.88,7509],[136.1,-22.4,18.0,10.6,-1.385,11.5,"temple",0.955,67],[130.1,-46.1,22.4,10.4,-1.351,10.9,"shop",0.908,397],[116.1,-73.8,17.6,5.8,-2.887,10.8,"shop",0.9,7541],[101.3,-88.4,34.9,9.3,1.932,10.4,"shop",0.866,2661],[130.3,-47.3,25.4,4.5,1.79,10.4,"shop",0.864,5603],[138.4,-18.5,23.6,14.8,0.21,10.1,"shop",0.842,2260],[130.9,-46.8,24.6,4.7,1.782,10.1,"shop",0.84,7316],[131.5,-46.4,24.0,4.2,-1.36,9.8,"shop",0.816,153],[132.2,-46.7,8.9,8.8,1.835,9.3,"temple",0.771,4502],[141.0,11.8,20.8,14.3,-2.965,9.2,"shop",0.766,2762],[109.8,-86.2,21.7,11.7,0.193,9.1,"shop",0.755,4382],[139.1,31.9,9.4,5.4,1.81,8.7,"shop",0.724,5954],[133.7,-46.2,14.9,8.4,0.213,8.4,"shop",0.7,698],[142.5,8.4,16.7,8.6,1.795,8.3,"shop",0.694,9000],[140.4,27.9,13.2,3.5,1.792,5.4,"house",0.695,7681],[-38.1,140.4,15.1,3.8,-1.268,3.3,"ind",0.692,5203],[45.0,138.4,10.5,8.6,1.89,10.7,"ind",0.686,3763],[-41.1,139.8,14.9,3.6,-1.268,3.3,"ind",0.683,297],[140.8,26.7,13.0,3.4,-1.35,5.3,"house",0.681,2614],[-44.1,139.0,14.7,4.0,1.874,3.2,"ind",0.674,7553],[141.3,25.5,12.7,3.3,1.792,5.2,"house",0.667,4855],[141.7,24.3,12.5,3.3,-1.349,5.1,"house",0.654,2232],[143.4,4.7,18.4,9.4,-4.488,7.8,"shop",0.65,418],[-5.3,-140.4,16.1,10.5,-1.564,6.6,"flat",0.648,1578],[136.1,-42.4,13.1,10.6,-1.354,7.8,"shop",0.647,240],[-16.0,-139.7,20.2,8.6,1.584,16.1,"hdb",0.64,2926],[142.2,22.8,11.4,3.2,1.793,5.0,"house",0.642,2885],[142.6,21.4,10.5,3.2,1.792,4.9,"house",0.63,291],[-29.2,143.9,13.7,3.4,-1.268,3.0,"ind",0.627,3529],[-32.1,143.4,13.5,3.2,1.874,3.0,"ind",0.62,4263],[143.0,20.2,9.8,3.1,1.792,4.8,"house",0.619,8760],[144.0,-2.1,9.1,7.5,0.225,7.4,"temple",0.615,9134],[-35.0,142.8,13.4,3.6,1.874,2.9,"ind",0.614,6980],[143.4,18.6,8.4,3.0,1.792,4.7,"house",0.608,5819],[143.7,17.2,7.0,2.3,1.792,4.7,"house",0.599,6560],[-41.4,-123.9,36.4,19.8,-4.343,20.5,"hdb",0.552,6238],[136.7,-41.1,18.2,11.9,-2.925,7.0,"shop",0.586,6456],[144.0,16.0,6.0,2.8,1.793,4.6,"house",0.591,7077],[144.4,14.0,6.3,4.4,-2.511,4.5,"house",0.582,9593],[141.7,32.8,9.0,5.4,0.407,7.0,"shop",0.58,1472],[144.9,-0.3,12.2,7.5,-4.526,6.9,"temple",0.577,5666],[-45.2,139.7,19.1,10.6,-2.842,27.4,"ind",0.572,9375],[19.3,-141.0,7.6,5.6,-0.036,5.7,"flat",0.558,3568],[143.8,24.8,10.6,6.8,-1.134,6.6,"shop",0.552,8707],[145.4,-1.6,16.1,7.5,1.764,6.6,"shop",0.549,4861],[-58.8,136.3,13.9,6.0,-1.305,2.6,"temple",0.543,9333],[144.8,19.8,7.0,3.4,2.029,6.5,"shop",0.538,9814],[18.4,-141.7,6.7,6.5,-1.508,6.4,"shop",0.531,9585],[26.9,-139.4,17.0,7.5,1.619,6.3,"shop",0.526,1907],[117.0,90.5,6.7,5.9,1.845,6.3,"shop",0.522,5858],[131.0,-62.0,13.1,7.2,0.393,6.2,"shop",0.516,6639],[133.9,-55.8,13.1,6.6,0.393,6.2,"shop",0.517,4523],[136.8,-39.3,17.9,13.7,1.966,11.5,"office",0.506,8850],[17.5,-142.3,5.5,4.2,0.011,6.1,"shop",0.512,6458],[32.7,-139.7,13.4,5.8,-1.575,6.1,"shop",0.507,8056],[144.0,14.5,16.0,12.6,-1.172,6.0,"shop",0.499,8109],[113.6,-74.4,31.3,12.4,1.978,10.9,"office",0.476,573],[8.1,-142.3,17.1,8.2,-1.583,6.6,"flat",0.501,5837],[143.3,-21.9,13.3,12.8,0.382,6.0,"shop",0.502,8713],[-66.8,131.2,18.9,6.9,-2.897,16.6,"ind",0.495,3565],[-36.4,-129.7,28.3,16.5,-1.241,17.4,"hdb",0.468,3226],[146.3,-8.3,8.6,6.6,-2.941,6.0,"shop",0.496,9623],[-15.9,-127.8,45.3,5.9,-1.188,5.9,"flat",0.444,5715],[17.5,-142.7,6.1,5.4,1.584,5.9,"shop",0.493,8838],[46.8,142.2,14.3,6.8,2.021,18.2,"ind",0.49,6713],[143.5,29.2,14.2,10.2,0.375,5.8,"shop",0.482,1748],[-113.6,-90.2,7.9,4.3,0.237,2.3,"shop",0.483,5169],[97.9,-98.7,24.5,11.8,1.917,10.4,"office",0.456,7533],[143.2,9.2,19.7,8.8,-1.148,5.5,"shop",0.457,5893],[-44.6,138.3,18.7,16.7,-2.924,13.4,"ind",0.448,2852],[108.7,87.1,31.8,10.9,0.303,9.8,"office",0.429,760],[89.9,-114.1,9.8,7.5,0.315,5.5,"shop",0.455,8742],[134.0,-59.2,10.1,2.0,-2.767,5.4,"shop",0.45,9041],[133.1,-61.0,10.1,2.1,0.375,5.4,"shop",0.45,8135],[139.2,-46.5,10.9,2.2,-2.762,5.4,"shop",0.449,5039],[132.4,-62.7,10.1,1.5,-2.767,5.4,"shop",0.45,8321],[140.0,-44.3,10.9,2.5,-2.762,5.4,"shop",0.449,6731],[138.4,-48.7,10.9,2.5,0.379,5.4,"shop",0.449,8608],[137.5,-51.0,10.9,2.3,0.379,5.4,"shop",0.449,432],[130.8,-65.8,10.1,2.2,0.375,5.4,"shop",0.449,5205],[131.7,-64.1,10.1,1.6,-2.767,5.4,"shop",0.449,6186],[142.2,-37.2,10.8,3.2,0.379,5.4,"shop",0.447,3598],[141.4,-39.8,10.9,2.4,0.379,5.4,"shop",0.448,9601],[140.7,-42.0,10.9,2.2,-2.763,5.4,"shop",0.448,327],[128.9,-69.3,10.1,1.9,-2.767,5.4,"shop",0.447,8075],[129.8,-67.6,10.1,2.0,0.375,5.4,"shop",0.448,7002],[143.1,-34.2,10.8,3.1,-2.762,5.4,"shop",0.446,8268],[127.9,-71.2,10.0,2.4,0.375,5.4,"shop",0.446,314],[143.7,-31.6,10.8,2.3,0.379,5.3,"shop",0.445,5084],[126.8,-73.1,10.0,2.0,-2.767,5.3,"shop",0.445,8889],[125.8,-74.8,10.0,2.0,0.375,5.3,"shop",0.444,7701],[146.2,25.0,8.8,8.7,-1.18,5.3,"shop",0.444,1087],[85.8,-117.4,10.5,7.5,0.201,5.3,"shop",0.444,6970],[21.4,-143.3,9.9,5.5,-1.179,8.5,"shop",0.444,2776],[124.7,-76.6,10.0,2.4,0.375,5.3,"shop",0.443,1786],[123.5,-78.5,9.9,2.2,-2.767,5.3,"shop",0.442,4831],[122.3,-80.2,9.9,2.1,0.375,5.3,"shop",0.441,4372],[121.2,-81.8,9.9,2.0,-2.767,5.3,"shop",0.439,4015],[120.0,-83.6,9.8,2.4,0.375,5.3,"shop",0.438,7242],[26.5,-142.7,9.8,6.8,-1.179,5.2,"shop",0.435,8880],[81.0,-121.1,11.1,7.2,-2.941,5.2,"shop",0.432,7592],[-48.7,142.9,8.4,5.0,-2.915,2.1,"temple",0.431,5821],[145.9,-16.9,10.8,9.6,0.334,5.1,"shop",0.422,5704],[-37.8,144.3,14.8,5.8,-2.915,6.5,"ind",0.42,9417],[138.8,-49.4,9.0,2.2,-1.247,5.1,"shop",0.422,8760],[132.2,-62.2,13.0,3.0,-1.211,5.0,"shop",0.418,9447],[126.5,-74.7,7.2,2.7,0.229,5.0,"shop",0.418,2720],[0.5,-141.5,19.7,6.3,-1.171,4.9,"temple",0.406,2464],[139.0,-49.3,8.9,2.2,1.895,5.0,"shop",0.416,3930],[128.3,-71.8,3.2,3.0,1.797,5.0,"shop",0.416,1483],[125.2,-76.9,7.1,2.8,-2.913,5.0,"shop",0.416,1210],[132.5,-61.9,12.8,2.3,-1.199,4.9,"shop",0.412,1513],[-70.3,131.6,14.6,4.7,0.238,12.3,"ind",0.409,8334],[-33.0,-140.8,11.1,8.7,1.142,17.7,"hdb",0.411,270],[118.7,-86.3,9.7,5.4,0.264,5.0,"shop",0.413,7903],[123.6,-79.4,7.1,3.5,0.229,5.0,"shop",0.413,7163],[148.2,14.8,8.3,4.8,-1.283,4.9,"shop",0.411,3879],[132.8,-61.6,12.6,2.3,1.939,4.9,"shop",0.406,4647],[111.2,-95.7,10.1,7.2,-2.867,9.3,"office",0.408,4607],[-64.2,134.9,14.4,4.2,-2.902,6.3,"ind",0.401,6917],[7.7,-142.5,14.9,9.8,-1.167,4.8,"shop",0.398,4322],[96.9,-107.3,11.2,9.7,-2.9,4.8,"shop",0.398,7549],[106.3,-101.2,8.2,5.2,-1.304,4.8,"shop",0.401,3144],[13.6,-144.4,12.2,4.5,1.975,4.7,"shop",0.392,3633],[123.4,-75.3,15.5,6.4,-1.309,7.3,"flat",0.381,6194],[108.2,-99.6,7.9,5.3,1.838,4.7,"shop",0.39,8497],[109.0,89.4,26.0,15.4,1.904,8.3,"office",0.362,1327],[-62.5,138.5,9.4,5.1,0.232,6.0,"ind",0.385,6859],[101.1,-105.5,11.1,6.9,-2.881,4.5,"shop",0.378,4883],[-43.8,-117.7,49.7,10.5,-1.149,4.2,"flat",0.322,255],[112.2,-91.2,13.0,9.5,1.821,13.6,"hdb",0.365,8905],[-38.6,135.0,32.9,5.6,-2.691,13.7,"hdb",0.342,7096],[104.6,-104.0,7.4,2.6,1.968,4.4,"shop",0.368,1963],[105.6,-103.1,7.6,2.0,-1.148,4.4,"shop",0.364,3585],[-91.1,120.6,9.9,7.5,-1.375,20.9,"hdb",0.359,9142],[106.4,-102.4,7.4,2.5,-1.185,4.3,"shop",0.36,5931],[107.3,-101.6,7.4,2.1,-1.158,4.3,"shop",0.355,4822],[116.0,98.4,7.7,4.6,-2.809,4.1,"shop",0.342,8306],[-103.3,108.0,11.9,6.3,2.155,18.1,"hdb",0.329,6608],[-91.1,120.2,9.5,6.7,0.42,17.9,"hdb",0.325,1762],[-78.0,129.3,8.5,7.8,-1.123,17.7,"hdb",0.321,8259],[-29.0,146.7,16.1,4.4,-2.701,2.6,"office",0.314,1047],[75.5,-127.3,7.6,2.5,1.939,6.2,"flat",0.321,4964],[76.9,-126.5,7.5,1.9,-1.202,6.1,"flat",0.318,51],[114.2,101.3,6.5,2.0,1.917,2.5,"house",0.317,2966],[92.0,-112.6,10.2,9.3,-1.338,11.5,"hdb",0.31,2153],[78.1,-125.9,7.4,1.7,-1.201,6.1,"flat",0.315,7695],[115.4,99.9,6.4,2.0,1.917,2.5,"house",0.315,8917],[-71.4,133.5,9.0,7.6,-1.113,17.1,"hdb",0.311,3634],[116.5,98.6,6.4,2.0,1.917,2.4,"house",0.313,7030],[79.2,-125.3,7.3,1.9,1.94,6.0,"flat",0.313,6961],[-94.4,118.0,9.9,7.5,-2.721,17.0,"hdb",0.307,4961],[117.6,97.3,6.3,2.0,-1.225,2.4,"house",0.311,4803],[80.5,-124.5,7.3,2.4,1.934,5.9,"flat",0.31,1500],[81.8,-123.8,7.1,2.1,1.908,5.9,"flat",0.307,4011],[119.3,95.3,4.0,2.1,-1.226,2.4,"house",0.307,2111],[120.4,94.0,3.9,2.1,1.916,2.4,"house",0.305,5635],[-61.8,136.4,12.5,6.8,2.023,16.1,"hdb",0.291,7882],[117.4,96.6,7.7,4.6,0.353,3.5,"shop",0.29,6868],[118.4,87.1,16.5,7.3,-1.244,6.3,"office",0.278,9523],[-82.0,124.1,14.2,6.7,-0.982,15.4,"hdb",0.278,2249],[114.1,100.9,6.5,4.0,-2.829,5.3,"flat",0.278,1058],[-71.4,132.0,13.5,6.5,-0.999,14.9,"hdb",0.269,2012]];
      /*@@CITY*/
      /* a window's light as Singapore's homes are lit late at night: most a cool white tube, some warm, a few a television's blue */
      const litOf = (r) => { const k = r(); return k < 0.36 ? '#eef3ff' : k < 0.62 ? '#fff0d2' : k < 0.84 ? '#ffd79c' : k < 0.94 ? '#dde4f2' : '#a8b8ff'; };
      /* a soft round light (a lamp, a lantern) on a facade's picture */
      const blob = (x, cx, cy, rad, rgb, a) => { const g = x.createRadialGradient(cx, cy, 0, cx, cy, rad); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(0.35, `rgba(${rgb},${a * 0.4})`); g.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = g; x.fillRect(cx - rad, cy - rad, 2 * rad, 2 * rad); };
      const pic = (c, tw, th) => { const t = tex(done(THREE, c, true)); t.anisotropy = 4; return { t, tw, th }; };
      /* each picture a whole number of storeys high and of bays wide, so it repeats with no seam; tw, th its size in metres */
      const P = {
        /* A HOUSING BLOCK'S CORRIDOR SIDE (eight floors of 3 m, 48 m): the slab's edge, the corridor's ceiling lit by its lamp at
           each unit, the units' gates and kitchen windows behind it, the parapet lit from above */
        hdbC: (() => { const [c, x] = wCanvas(512, 256), r = rng(54101); x.fillStyle = '#3a3c44'; x.fillRect(0, 0, 512, 256);
          for (let f = 0; f < 8; f++) { const y0 = f * 32;
            x.fillStyle = '#58595f'; x.fillRect(0, y0, 512, 3);
            const g = x.createLinearGradient(0, y0 + 3, 0, y0 + 20); g.addColorStop(0, '#8c8e8a'); g.addColorStop(0.3, '#4c4e52'); g.addColorStop(1, '#2a2b30'); x.fillStyle = g; x.fillRect(0, y0 + 3, 512, 17);
            for (let u = 0; u < 8; u++) { const ux = u * 64; x.fillStyle = '#1a1b20'; x.fillRect(ux + 6, y0 + 7, 11, 13);
              x.fillStyle = r() < 0.52 ? litOf(r) : '#202329'; x.fillRect(ux + 40, y0 + 8, 18, 7); }
            for (let u = 0; u < 8; u++) { const lx = u * 64 + 30; blob(x, lx, y0 + 5, 15, '255,255,244', 0.8); x.fillStyle = '#ffffff'; x.fillRect(lx - 3, y0 + 3, 6, 2); }
            const p = x.createLinearGradient(0, y0 + 20, 0, y0 + 32); p.addColorStop(0, '#8e8a80'); p.addColorStop(1, '#5a5a5e'); x.fillStyle = p; x.fillRect(0, y0 + 20, 512, 12); }
          return pic(c, 48, 24); })(),
        /* ITS WINDOWS' SIDE: each unit a bedroom's window with its air-conditioner's ledge, the living room's, the service yard's */
        hdbW: (() => { const [c, x] = wCanvas(512, 256), r = rng(54102); x.fillStyle = '#44464e'; x.fillRect(0, 0, 512, 256);
          for (let f = 0; f < 8; f++) { const y0 = f * 32; x.fillStyle = '#50525a'; x.fillRect(0, y0, 512, 3);
            for (let u = 0; u < 8; u++) { const ux = u * 64, lit = r() < 0.48, col = lit ? litOf(r) : null;
              for (const [wx, ww] of [[6, 14], [24, 20], [48, 10]]) { const on = lit && (ww > 12 || r() < 0.5);
                x.fillStyle = on ? col : '#1c2028'; x.fillRect(ux + wx, y0 + 10, ww, 13); if (on) { x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(ux + wx, y0 + 10, ww, 2); } }
              x.fillStyle = '#5e6066'; x.fillRect(ux + 5, y0 + 24, 16, 2); } }
          return pic(c, 48, 24); })(),
        /* its gable end: a plain wall, a column of small windows */
        hdbE: (() => { const [c, x] = wCanvas(128, 256), r = rng(54103); x.fillStyle = '#3e4048'; x.fillRect(0, 0, 128, 256);
          for (let f = 0; f < 8; f++) { const y0 = f * 32; x.fillStyle = '#484a52'; x.fillRect(0, y0, 128, 2);
            for (const wx of [30, 90]) { x.fillStyle = r() < 0.25 ? litOf(r) : '#1c2028'; x.fillRect(wx, y0 + 12, 8, 9); } }
          return pic(c, 12, 24); })(),
        /* the void deck: the open ground floor under its tubes, seen through to its far side between its columns */
        void: (() => { const [c, x] = wCanvas(128, 32); const g = x.createLinearGradient(0, 0, 0, 32); g.addColorStop(0, '#e8ece4'); g.addColorStop(0.14, '#b2b6b0'); g.addColorStop(0.6, '#7a7c78'); g.addColorStop(1, '#5c5c58');
          x.fillStyle = g; x.fillRect(0, 0, 128, 32); for (const px of [0, 64]) { x.fillStyle = '#3a3a3e'; x.fillRect(px, 0, 8, 32); x.fillStyle = '#58585c'; x.fillRect(px + 8, 0, 2, 32); }
          x.fillStyle = '#ffffff'; for (const tx of [24, 88]) x.fillRect(tx, 1, 16, 2); return pic(c, 12, 3); })(),
        /* flats (six floors of 3 m): balconies' sliding doors and bedroom windows */
        flat: (() => { const [c, x] = wCanvas(256, 192), r = rng(54104); x.fillStyle = '#4a4a50'; x.fillRect(0, 0, 256, 192);
          for (let f = 0; f < 6; f++) { const y0 = f * 32; x.fillStyle = '#5a5a60'; x.fillRect(0, y0, 256, 3);
            for (let u = 0; u < 4; u++) { const ux = u * 64, lit = r() < 0.45, col = lit ? litOf(r) : null;
              x.fillStyle = lit ? col : '#1e222a'; x.fillRect(ux + 8, y0 + 8, 30, 16); x.fillStyle = lit && r() < 0.6 ? col : '#1e222a'; x.fillRect(ux + 46, y0 + 10, 12, 12);
              x.fillStyle = '#6a6a70'; x.fillRect(ux + 4, y0 + 22, 38, 4); } }
          return pic(c, 24, 18); })(),
        /* a shophouse's upper floors (two of 3.6 m, four bays of 4 m), each bay its own paint, two tall windows to each floor */
        shop: (() => { const [c, x] = wCanvas(192, 86), r = rng(54105);
          for (let b = 0; b < 4; b++) { x.fillStyle = `hsl(${(r() * 360) | 0},${(16 + r() * 22) | 0}%,${(24 + r() * 10) | 0}%)`; x.fillRect(b * 48, 0, 48, 86);
            for (let f = 0; f < 2; f++) { const y0 = f * 43; x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(b * 48, y0, 48, 3);
              for (const wx of [8, 28]) { x.fillStyle = r() < 0.42 ? litOf(r) : '#1e2026'; x.fillRect(b * 48 + wx, y0 + 10, 12, 24); x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(b * 48 + wx + 5, y0 + 10, 2, 24); } } }
          return pic(c, 16, 7.2); })(),
        /* its ground floor: the five-foot way's columns, the shops' boards (a colour, no words), most shutters down, a few open */
        shopG: (() => { const [c, x] = wCanvas(192, 43), r = rng(54106); x.fillStyle = '#2a2a2e'; x.fillRect(0, 0, 192, 43);
          for (let b = 0; b < 4; b++) { const bx = b * 48, open = r() < 0.32;
            x.fillStyle = `hsl(${(r() * 360) | 0},${(40 + r() * 40) | 0}%,${open ? 44 : 22}%)`; x.fillRect(bx + 3, 2, 42, 8);
            if (open) { const g = x.createLinearGradient(0, 10, 0, 43); g.addColorStop(0, '#f4f6f0'); g.addColorStop(1, '#aaaca6'); x.fillStyle = g; x.fillRect(bx + 5, 12, 38, 31); }
            else { x.fillStyle = '#4a4c50'; x.fillRect(bx + 5, 12, 38, 31); x.fillStyle = 'rgba(0,0,0,0.25)'; for (let k = 14; k < 43; k += 3) x.fillRect(bx + 5, k, 38, 1); }
            x.fillStyle = '#3a3a3e'; x.fillRect(bx, 10, 4, 33); x.fillStyle = 'rgba(255,250,235,0.95)'; x.fillRect(bx + 20, 10, 8, 2); }
          return pic(c, 16, 3.6); })(),
        /* an office (four floors of 3.6 m): its glass mostly dark, a few lights left on */
        office: (() => { const [c, x] = wCanvas(256, 154), r = rng(54107); x.fillStyle = '#262a32'; x.fillRect(0, 0, 256, 154);
          for (let f = 0; f < 4; f++) { const y0 = Math.round(f * 38.4); x.fillStyle = '#3c4048'; x.fillRect(0, y0, 256, 5);
            for (let k = 0; k < 16; k++) { x.fillStyle = r() < 0.12 ? (r() < 0.7 ? '#e6eefc' : '#fff0d0') : (r() < 0.5 ? '#1a1f28' : '#20262f'); x.fillRect(k * 16 + 1, y0 + 6, 14, 30); } }
          return pic(c, 24, 14.4); })(),
        /* a factory (four floors of 3.6 m): concrete, a strip of windows to each floor, nearly all dark, its security lamps */
        ind: (() => { const [c, x] = wCanvas(256, 154), r = rng(54108); x.fillStyle = '#3c3c40'; x.fillRect(0, 0, 256, 154); wSpots(x, 256, 154, r, 20, 0.05, 6, 20);
          for (let f = 0; f < 4; f++) { const y0 = Math.round(f * 38.4); x.fillStyle = '#48484c'; x.fillRect(0, y0, 256, 4); x.fillStyle = '#1c1e22'; x.fillRect(0, y0 + 14, 256, 10);
            for (let k = 0; k < 8; k++) if (r() < 0.1) { x.fillStyle = '#eef2f8'; x.fillRect(k * 32 + 4, y0 + 14, 24, 10); } }
          for (const lx of [64, 192]) blob(x, lx, 128, 13, '255,248,230', 0.9);
          return pic(c, 24, 14.4); })(),
        /* a temple: warm walls lit from below, its door open and lit, red lanterns, its eave's lights */
        temple: (() => { const [c, x] = wCanvas(128, 77); const g = x.createLinearGradient(0, 0, 0, 77); g.addColorStop(0, '#5e3e2c'); g.addColorStop(1, '#8a5a34'); x.fillStyle = g; x.fillRect(0, 0, 128, 77);
          x.fillStyle = '#ffcf88'; x.fillRect(48, 40, 32, 37); for (const lx of [20, 108]) blob(x, lx, 34, 9, '255,70,36', 1); x.fillStyle = '#ffc070'; x.fillRect(0, 0, 128, 2);
          return pic(c, 12, 7.2); })(),
        /* a multi-storey car park (decks of 3 m): each open deck lit by its tubes, a car's flank here and there, its parapet */
        park: (() => { const [c, x] = wCanvas(256, 128), r = rng(54109); x.fillStyle = '#505256'; x.fillRect(0, 0, 256, 128);
          for (let f = 0; f < 4; f++) { const y0 = f * 32; const g = x.createLinearGradient(0, y0, 0, y0 + 20); g.addColorStop(0, '#dcdfd8'); g.addColorStop(0.3, '#8c8e8a'); g.addColorStop(1, '#5a5c5a');
            x.fillStyle = g; x.fillRect(0, y0, 256, 20); x.fillStyle = '#ffffff'; for (let k = 0; k < 8; k++) x.fillRect(k * 32 + 8, y0 + 1, 16, 2);
            for (let k = 0; k < 6; k++) if (r() < 0.6) { const v = 30 + r() * 60; x.fillStyle = `rgb(${v | 0},${v | 0},${(v + 6) | 0})`; x.fillRect((r() * 230) | 0, y0 + 13, 22, 7); }
            x.fillStyle = '#6a6c6e'; x.fillRect(0, y0 + 20, 256, 12); x.fillStyle = '#3a3c40'; for (let k = 0; k < 4; k++) x.fillRect(k * 64, y0, 4, 32); }
          return pic(c, 24, 12); })(),
        /* a house (two floors of 3 m) */
        house: (() => { const [c, x] = wCanvas(128, 64), r = rng(54110); x.fillStyle = '#58544e'; x.fillRect(0, 0, 128, 64);
          for (let f = 0; f < 2; f++) for (const wx of [14, 54, 94]) { x.fillStyle = r() < 0.5 ? litOf(r) : '#1e2026'; x.fillRect(wx, f * 32 + 9, 20, 14); }
          return pic(c, 12, 6); })()
      };
      const mat = {};
      for (const k of Object.keys(P)) { mat[k] = B({ map: P[k].t }); cityMats.push([mat[k], mat[k].color.clone()]); }
      const mRoof = B({ color: 0x1e1f24 }), mTop = B({ color: 0x2a2b30 }); cityMats.push([mRoof, mRoof.color.clone()], [mTop, mTop.color.clone()]);
      /* the faces each kind wears: its two long sides (the first toward the café), its ends, its ground floor's band and height */
      const KIND = { hdb: ['hdbC', 'hdbW', 'hdbE', 'void', 3.0], flat: ['flat', 'flat', 'flat', null, 0], shop: ['shop', 'shop', 'shop', 'shopG', 3.6],
                     office: ['office', 'office', 'office', null, 0], ind: ['ind', 'ind', 'ind', null, 0], temple: ['temple', 'temple', 'temple', null, 0],
                     park: ['park', 'park', 'park', null, 0], house: ['house', 'house', 'house', null, 0], school: ['office', 'office', 'office', null, 0] };
      /* a quad with its picture's coordinates given (a, b, c, d anticlockwise from its front's bottom left) */
      const quadT = (m, a, b, c2, d2, u0, v0, u1, v1) => { const Bt = batchOf(m), U = [[u0, v0], [u1, v0], [u1, v1], [u0, v0], [u1, v1], [u0, v1]], Q = [a, b, c2, a, c2, d2];
        for (let i = 0; i < 6; i++) { Bt.p.push(Q[i][0], Q[i][1], Q[i][2]); Bt.n.push(0, 1, 0); Bt.u.push(U[i][0], U[i][1]); } };
      const y0 = GY_ROAD - 0.12;
      for (const [cx, cz, w, d, ry, h, kind, s, seed] of CITY) {
        /* (s: the share it was made smaller by, 1 where it stands where it is; its pictures laid in its real metres) */
        const K = KIND[kind] || KIND.shop, c = Math.cos(ry), sn = Math.sin(ry), r = rng(seed + 54000);
        const Pt = (lu, lv, y) => [cx + lu * c + lv * sn, y, cz - lu * sn + lv * c];
        /* its front (+v) the corridor's side when it faces the café */
        const front = (sn * (0 - cx) + c * (3 - cz)) > 0;
        const faces = [[-w / 2, d / 2, w / 2, d / 2, w, front ? K[0] : K[1]], [w / 2, -d / 2, -w / 2, -d / 2, w, front ? K[1] : K[0]],
                       [w / 2, d / 2, w / 2, -d / 2, d, K[2]], [-w / 2, -d / 2, -w / 2, d / 2, d, K[2]]];
        const gb = K[3] && h > (K[4] + 1.5) * s ? K[4] * s : 0, top = y0 + h;
        for (const [au, av, bu, bv, len, key] of faces) {
          const T = P[key], ou = r() * 8, ov = (((r() * 8) | 0) * 3) / T.th;
          if (gb) { const G = P[K[3]]; quadT(mat[K[3]], Pt(au, av, y0), Pt(bu, bv, y0), Pt(bu, bv, y0 + gb), Pt(au, av, y0 + gb), ou, 0, ou + len / s / G.tw, 1); }
          quadT(mat[key], Pt(au, av, y0 + gb), Pt(bu, bv, y0 + gb), Pt(bu, bv, top), Pt(au, av, top), ou, ov, ou + len / s / T.tw, ov + (h - gb) / s / T.th);
        }
        orientQ(mRoof, Pt(-w / 2, -d / 2, top), Pt(w / 2, -d / 2, top), Pt(w / 2, d / 2, top), Pt(-w / 2, d / 2, top), true);
        /* a housing block's roof: its lift's motor room and its water tank */
        if (kind === 'hdb' && w > 8 * s) { const hh = 3.2 * s; box(mTop, cx, top + hh / 2, cz, Math.min(w * 0.14, 7 * s), hh, d * 0.55, ry); }
      }
      flush(streetG);

      /* THE CITY TO THE HORIZON, all round past the map's: a painted band of far housing estates and towers with their corridors'
         and windows' lights, cut out against the sky; a few slim towers to the south-west (the city's) and the north-east, a red
         light on each top. Always 157 m from the lens (the world's tick moves it with the lens, as the engine moves the sky), so it
         stands behind everything drawn and hides where the far plane cuts the ground and the blocks beyond it; under no fog, the
         distance's haze painted in (the farthest rows the palest). Its picture once round (4096 x 256: 30 m of height, from 3 m
         under the ground; a column of it a bearing from the café's door, clockwise toward the south) */
      const RING = { r: 157, h: 30, below: 3 };
      const ringPic = (() => { const W = 4096, H = 256, [c, x] = wCanvas(W, H), r = rng(54120), pxm = H / RING.h, base = H - (RING.below + 0.8) * pxm;
        x.clearRect(0, 0, W, H);
        /* a block drawn whole even where it runs over the picture's end (it wraps round) */
        const rect = (x0, y0, w, h) => { x.fillRect(x0, y0, w, h); if (x0 + w > W) x.fillRect(x0 - W, y0, w, h); if (x0 < 0) x.fillRect(x0 + W, y0, w, h); };
        const lights = (x0, top, w, rowH, colW, share, rgb, a, corridor) => {
          for (let yy = top + 3; yy < base - 2; yy += rowH) {
            if (corridor) { x.fillStyle = `rgba(${rgb},${a * 0.35})`; rect(x0 + 1, yy, w - 2, 1); }
            for (let xx = x0 + 2; xx < x0 + w - 2; xx += colW) if (r() < share) { x.fillStyle = `rgba(${rgb},${a})`; rect(xx, yy, corridor ? 1 : 2, corridor ? 1 : 2); } } };
        /* the far rows (palest), then the nearer estates (darker, their lights brighter) */
        const bearing = (deg) => deg / 360 * W;
        for (let xx = 0; xx < W;) { const w = 18 + r() * 56, hgt = (4 + r() * 9) * pxm, top = base - hgt;
          x.fillStyle = '#322c3c'; rect(xx, top, w, base - top + 2); lights(xx, top, w, 3, 4, 0.32, '255,226,184', 0.5, r() < 0.5); xx += w + (r() < 0.3 ? r() * 24 : 0); }
        const estates = [[8, 30], [52, 26], [96, 34], [150, 40], [205, 30], [250, 22], [292, 36], [330, 24]];
        for (const [b0, span] of estates) { let xx = bearing(b0); const x1 = bearing(b0 + span);
          while (xx < x1) { const slab = r() < 0.55, w = slab ? 50 + r() * 90 : 22 + r() * 26, hgt = (slab ? 7 + r() * 6 : 10 + r() * 7) * pxm, top = base - hgt;
            x.fillStyle = '#242230'; rect(xx, top, w, base - top + 2);
            lights(xx, top, w, slab ? 6 : 5, slab ? 4 : 3, slab ? 0.62 : 0.4, '255,246,226', 0.78, slab);
            xx += w + 6 + r() * 40; } }
        /* the slim towers: the city's to the south-west, a few to the north-east; a red light on each */
        for (const [bd, n] of [[44, 7], [226, 4]]) for (let i = 0; i < n; i++) { const xx = bearing(bd + (r() - 0.5) * 16), w = 12 + r() * 16, hgt = (13 + r() * 9) * pxm, top = base - hgt;
          x.fillStyle = '#1e1e2a'; rect(xx, top, w, base - top + 2); lights(xx, top, w, 4, 3, 0.3, '226,236,255', 0.7, false);
          x.fillStyle = 'rgba(255,40,30,0.95)'; rect(xx + w / 2 - 1, top - 2, 3, 3); }
        /* the ground under them all: the nearer roofs and trees, dark */
        for (let xx = 0; xx < W; xx += 6) { const h2 = (0.6 + r() * 1.6) * pxm; x.fillStyle = '#16151c'; rect(xx, base - h2, 6, H - base + h2); }
        const t = tex(done(THREE, c, false)); t.anisotropy = 4; return t; })();
      const mRing = B({ map: ringPic, side: THREE.BackSide, alphaTest: 0.5, fog: false });
      cityMats.push([mRing, mRing.color.clone()]);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(RING.r, RING.r, RING.h, 160, 1, true), mRing);
      owned.push(ring.geometry); ring.position.y = GY_KERB - RING.below + RING.h / 2; ring.name = 'the city to the horizon';
      cityRing.add(ring); streetG.add(cityRing);
      /* THE NIGHT'S LOW CLOUD over the city, lit from under by it (a Singapore night's sky is seldom clear): soft warm-grey patches
         high round the sky, on the same ring (they go with the lens), above every roof the lens sees; gone at first light */
      const cloudPic = (() => { const [c, x] = wCanvas(256, 128), r = rng(54140); x.clearRect(0, 0, 256, 128);
        for (let i = 0; i < 14; i++) { const bx = 256 * (0.15 + r() * 0.7), by = 128 * (0.35 + r() * 0.3), br = 16 + r() * 34;
          const g = x.createRadialGradient(bx, by, 0, bx, by, br); g.addColorStop(0, 'rgba(255,255,255,0.3)'); g.addColorStop(0.7, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          x.fillStyle = g; x.fillRect(0, 0, 256, 128); }
        return tex(done(THREE, c, false)); })();
      for (let i = 0; i < 11; i++) { const rr = rng(54150 + i), az = i / 11 * Math.PI * 2 + rr() * 0.4, el = (17 + rr() * 22) * Math.PI / 180, R = 135, w = 70 + rr() * 60;
        const m = new THREE.SpriteMaterial({ map: cloudPic, color: 0x7e6c76, transparent: true, opacity: 1, depthWrite: false, fog: false }); mats.push(m);
        const sp = new THREE.Sprite(m); sp.position.set(Math.sin(az) * Math.cos(el) * R, GY_KERB + 1.6 + Math.sin(el) * R, Math.cos(az) * Math.cos(el) * R);
        sp.scale.set(w, w * (0.3 + rr() * 0.12), 1); cityRing.add(sp); pools.push({ q: sp, m, o0: 1, look: 'clouds' }); }
    }

    /* THE BICYCLE PARK along the station's south side at the Lorong 25A end (the photograph from the road's end: two-tier racks
       under a teal roof, bollards banded yellow), and a few bicycles in it (the game's bicycle, declared) */
    {
      const S = STN, a0 = -46, a1 = -20, c = -S.wall - 1.6;
      for (let a = a0; a <= a1; a += 3.25) bar(mPipe, [a, 0, c - 1.1], [a, 2.6, c - 1.1], 0.04, 8);
      /* (R52: its roof drawn from below as the road sees it, a low ridge over the racks, its teal edge along the front) */
      const mTealRoof = M({ map: wPic(wShutter([70, 150, 140], 52520), 0.4, 1.4), roughness: 0.5, metalness: 0.2, color: 0x8a8a8a, side: THREE.DoubleSide });
      const RF = [[c - 1.55, 2.5], [c - 0.2, 2.82], [c + 1.35, 2.7]];
      for (let k = 0; k < 2; k++) quad(mTealRoof, [a0, RF[k][1], RF[k][0]], [a1, RF[k][1], RF[k][0]], [a1, RF[k + 1][1], RF[k + 1][0]], [a0, RF[k + 1][1], RF[k + 1][0]]);
      boxW(M({ color: 0x2c6e66, roughness: 0.5 }), (a0 + a1) / 2, 2.42, c - 1.57, a1 - a0, 0.2, 0.04, 2 | 16 | 32);
      for (let a = a0 + 0.6; a < a1; a += 0.62) { bar(mSteelBr, [a, 0.05, c - 0.6], [a, 0.05, c + 0.9], 0.02, 4); bar(mSteelBr, [a, 1.05, c - 0.4], [a, 1.05, c + 0.9], 0.02, 4); }
      const mBollardY = M({ map: wPic((() => { const [cv, x] = wCanvas(32, 128); x.fillStyle = '#c8a020'; x.fillRect(0, 0, 32, 128); x.fillStyle = '#161616'; for (const y of [8, 44, 80]) x.fillRect(0, y, 32, 16); return cv; })(), 0.44, 0.9), roughness: 0.5 });
      mBollardY.color.multiplyScalar(0.6);
      for (let a = a0; a <= a1; a += 2.6) { post(mBollardY, a, c - 1.7, 0.07, 0, 0.85, 10); }
      flush(stnG);
      for (const [a, cc, ry] of [[-41.2, c + 0.2, Math.PI / 2], [-37.5, c + 0.25, Math.PI / 2], [-29.9, c + 0.2, -Math.PI / 2]]) stand('w4bicycle', a, 0, cc, ry, { parent: stnG,
        done: (m) => m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.multiplyScalar(0.5); }) });
    }

    /* THE TRAINS: two, one on each track, six cars each (a cab car at each end, four between), in the station's own frame (R52:
       its x along the station, a), each car laid every frame where its track runs at its own place along it (the tracks draw
       apart past each end, trackC), turned along it; the train going +a (west) keeps to the south track, the café's, as trains
       keep left here; the other turned half round. Each car its own model (stand():
       nothing drawn if its file never lands), its windows lit (a pane of light laid on each of its windows, both sides, at its
       side's own width there, measured once a model), its cab's two lamps (white at the front, red at the back), its paint
       lit a little by the station's light while it is under the roof. THE TIMETABLE (trainsAt, a pure function of its clock):
       a train every 150 s each way, offset by 75 s: in at 19 m/s, braking at 1 m/s/s to its stop in the station, 24 s there,
       out again the same way; drawn only within 240 m of the station */
    const TT = { period: 150, dwell: 24, vmax: 19, acc: 1.0, hide: 240 };
    const TRAINS = [{ track: 0, d: 1, stopAt: 26 }, { track: 1, d: -1, stopAt: 101 }];
    const CARS = ['mrtlead', 'mrtmid', 'mrtmid', 'mrtmid', 'mrtmid', 'mrtlead'];
    const CARLEN = { mrtlead: 15.058, mrtmid: 13.991 };          // (masters/v30.0/props/prop.sh's contract for each, measured at prep)
    /* each window's pane (its x a share of the car's length from its middle, its height a share of the car's), read from the
       model's own photographs (masters/v30.0/props: shootmodel, front and back at 1100 px): the cab car's cab at -x */
    const PANES = {
      mrtlead: { y: [0.476, 0.724], x: [[-0.436, -0.395], [-0.342, -0.319], [-0.305, -0.281], [-0.238, -0.155], [-0.116, -0.091], [-0.078, -0.054],
                                       [-0.014, 0.054], [0.097, 0.122], [0.135, 0.159], [0.200, 0.275], [0.316, 0.340], [0.353, 0.376], [0.412, 0.450]] },
      mrtmid: { y: [0.483, 0.739], x: [[-0.456, -0.405], [-0.370, -0.347], [-0.331, -0.306], [-0.273, -0.181], [-0.145, -0.123], [-0.108, -0.078],
                                      [-0.047, 0.049], [0.082, 0.102], [0.119, 0.143], [0.181, 0.268], [0.308, 0.331], [0.345, 0.370], [0.403, 0.444]] } };
    const mTrainWin = B({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(32, 64); const g = x.createLinearGradient(0, 0, 0, 64);
      g.addColorStop(0, '#ffffff'); g.addColorStop(0.18, '#f4f8fc'); g.addColorStop(0.55, '#dce4ec'); g.addColorStop(1, '#c4ccd6'); x.fillStyle = g; x.fillRect(0, 0, 32, 64);
      x.fillStyle = 'rgba(70,78,88,0.35)'; x.fillRect(9, 10, 2, 54); x.fillRect(22, 10, 2, 54); return c; })(), false)), color: 0xe2eaf2 });
    const mHeadLamp = new THREE.SpriteMaterial({ map: glowTex, color: 0xf4f8ff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const mTailLamp = new THREE.SpriteMaterial({ map: glowTex, color: 0xff3020, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    mats.push(mHeadLamp, mTailLamp);
    const paneGeo = {}, carHalf = {}, carMats = [];
    function carDress(m, key, end, Tn) {
      const L = CARLEN[key], H = 3.9, P = PANES[key];
      m.updateMatrixWorld(true);
      /* (its side's half-width at the windows' height, between its ends: measured once a model, from its own vertices) */
      if (carHalf[key] == null) {
        const inv = new THREE.Matrix4().copy(m.matrixWorld).invert(), M4 = new THREE.Matrix4(), v = new THREE.Vector3(); let hw = 0;
        m.traverse(q => { if (!q.isMesh) return; const pa = q.geometry.attributes.position; M4.multiplyMatrices(inv, q.matrixWorld);
          for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(M4);
            if (v.y > P.y[0] * H && v.y < P.y[1] * H && Math.abs(v.x) < 0.42 * L) hw = Math.max(hw, Math.abs(v.z)); } });
        carHalf[key] = hw > 0.5 ? hw : 1.1;
      }
      if (!paneGeo[key]) {
        const hw = carHalf[key] + 0.03, pos = [], uv = [], y0 = P.y[0] * H, y1 = P.y[1] * H;
        for (const [a, b] of P.x) { const x0 = a * L, x1 = b * L;
          pos.push(x0, y0, hw, x1, y0, hw, x1, y1, hw, x0, y0, hw, x1, y1, hw, x0, y1, hw); uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
          pos.push(x1, y0, -hw, x0, y0, -hw, x0, y1, -hw, x1, y0, -hw, x0, y1, -hw, x1, y1, -hw); uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        g.computeBoundingSphere(); paneGeo[key] = g; owned.push(g);
      }
      const panes = new THREE.Mesh(paneGeo[key], mTrainWin); panes.name = 'lit windows'; m.add(panes);
      if (end) for (const s of [-1, 1]) { const sp = new THREE.Sprite(end === 'head' ? mHeadLamp : mTailLamp);
        sp.position.set(-L / 2 - 0.06, 0.95, s * 0.62); sp.scale.set(end === 'head' ? 0.9 : 0.55, end === 'head' ? 0.9 : 0.55, 1); m.add(sp); }
      m.traverse(q => { if (!q.isMesh || q === panes) return;
        for (const mt of [].concat(q.material)) if (mt && mt.map && mt.emissive) { mt.emissiveMap = mt.map; mt.emissive.setScalar(0.06); mt.needsUpdate = true; carMats.push({ mt, Tn, g: m.parent }); } });
    }
    for (const Tn of TRAINS) {
      const tg = new THREE.Group(); tg.name = 'a train'; tg.visible = false; stnG.add(tg); Tn.g = tg; Tn.cars = [];
      let at = CARS.reduce((a, k) => a + CARLEN[k], 0) / 2;
      CARS.forEach((key, i) => { const L = CARLEN[key], off = at - L / 2; at -= L;
        const end = i === 0 ? 'head' : i === CARS.length - 1 ? 'tail' : null;
        const cg = new THREE.Group(); cg.name = 'a car'; tg.add(cg); Tn.cars.push({ g: cg, off });
        stand(WK[key], 0, 0, 0, key === 'mrtlead' && i === 0 ? Math.PI : 0, { parent: cg, done: (m) => carDress(m, key, end, Tn) }); });
    }
    function trainRun(tau) { const T1 = TT.vmax / TT.acc; return tau <= T1 ? 0.5 * TT.acc * tau * tau : 0.5 * TT.acc * T1 * T1 + TT.vmax * (tau - T1); }
    /* where a train's middle is at time t (null: out of the world) */
    function trainX(Tn, t) {
      const u = ((t - Tn.stopAt) % TT.period + TT.period) % TT.period;
      if (u <= TT.dwell) return MRT.xs;
      const away = trainRun(u - TT.dwell), near = trainRun(TT.period - u);
      if (away < TT.hide) return MRT.xs + Tn.d * away;
      if (near < TT.hide) return MRT.xs - Tn.d * near;
      return null;
    }
    /* THE TRAINS AT TIME t (null: none drawn): each one placed, its paint lit while it is under the station's roof */
    let trainT = null; const _mrtV = new THREE.Vector3();
    function trainsAt(t) {
      trainT = Number.isFinite(t) ? t : null;
      for (const Tn of TRAINS) { const mid = trainT == null ? null : trainX(Tn, trainT);
        Tn.g.visible = mid != null; if (mid == null) continue;
        for (const C of Tn.cars) { const a = mid + Tn.d * C.off; C.g.position.set(a, STN.rail, trackC(Tn.track, a)); C.g.rotation.y = (Tn.d > 0 ? 0 : Math.PI) - Math.atan(trackSlope(Tn.track, a)); } }
      for (const C of carMats) { if (!C.Tn.g.visible) continue; C.g.getWorldPosition(_mrtV);
        /* (0.06 out on the viaduct to 0.2 under the roof: photographed, 0.32 drew the body as bright as its lit windows) */
        const ca = stnL(_mrtV.x, _mrtV.z)[0], inside = Math.min(ca - (MRT.s0 - 6), (MRT.s1 + 6) - ca), k = 0.06 + 0.14 * Math.max(0, Math.min(1, inside / 6));
        if (Math.abs(C.mt.emissive.r - k) > 0.002) C.mt.emissive.setScalar(k); }
    }
    /* THE SOUNDS THE TIMETABLE ASKS FOR between two times (a train heard from 13 s before it stops, and as it pulls out),
       each with the side it comes from or goes to: the play cues them (c_play.js mrtTick) */
    function trainCues(t0, t1) {
      const out = []; if (!(t1 > t0)) return out;
      for (const Tn of TRAINS) for (const [off, arrive] of [[-13, true], [TT.dwell - 0.3, false]]) {
        const e0 = Tn.stopAt + off; let e = e0 + Math.ceil((t0 - e0) / TT.period) * TT.period; if (e <= t0) e += TT.period;
        for (; e <= t1; e += TT.period) { const a = arrive ? MRT.xs - Tn.d * 60 : MRT.xs + Tn.d * 40, [x, z] = stnW(a, trackC(Tn.track, a)); out.push({ arrive, d: Tn.d, x, z }); }
      }
      return out;
    }
    /* a film's own trains: its clock for them (null, none), set by the film; the play's frame lays them from its own */
    let trainFilmT = null;
    function trainFilm(t) { trainFilmT = Number.isFinite(t) ? t : null; }

    /* ================================================================ THE PEOPLE OUTSIDE (R49, 5 Dec 2026: "why are there totally
       no people outside at all? Dont generate any new person models outside, use existing ones"). Four bodies the game already
       has, each declared (v17.4) with where the player met it (WORLD_REUSE above): Mr Koh in his red polo (episode 4 chapter 5),
       Ravi in his navy polo and Mala in her yellow kurta (episode 4 chapter 4), Jun in his white tee (episode 4 chapter 5).
       Each is drawn from its LIGHTER body (its own `m` file, 8,300 triangles, its sheet 1024), never its near one: the near
       file is read only for its takes (Walking, Idle_3, on the same bones by name) and its sheets let go at once, so no 2048
       sheet is ever sent to a phone's graphics for a passer-by. A walker walks ON THE SPOT, as the people machinery walks
       its people (the take's travel taken out of its hips), carried along its way at the pace its own take covers ground,
       its feet on the ground under it; a stander stands in its Idle_3. Where each is, is a PURE FUNCTION OF A CLOCK
       (extrasAt): the play's own (c_play.js mrtTick: the trains' clock), or a film's, laid by the film's own frame, so a
       seek, a skip and a slow phone land on one picture (v6.4). Nobody is drawn until both of its files have landed (v21.16).
       WHERE (R52, the real street): Mr Koh from Sims Avenue past the bus stop, over Lorong 25A's mouth and up its far footpath to
       the station; Mala the other way down it; Jun along the five-foot way past the café's glass to the coffee shop and on to
       the station's footpath; Ravi waiting at the bus stop on Sims Avenue; four on the station's platform behind its screen
       doors; and at first light two walking to the first train (the station's foot, the field's worn path). The same body
       twice is never near itself: a platform's figure is 7 m up and 30 m off */
    const XT = { list: [], clipOf: {}, t: null };
    const XBODY = { koh: ['p5koh', 'p5kohm'], ravi: ['p4ravi', 'p4ravim'], mala: ['p4mala', 'p4malam'], jun: ['p5jun', 'p5junm'],
      /* (R53: the Wai Kru's crowd from episode 4, each with its lighter body: episodes 1 to 3 stay their own, FRESH) */
      deva: ['e4deva', 'e4devam'], devb: ['e4devb', 'e4devbm'], devc: ['e4devc', 'e4devcm'], devd: ['e4devd', 'e4devdm'],
      deve: ['e4deve', 'e4devem'], devf: ['e4devf', 'e4devfm'], devg: ['e4devg', 'e4devgm'], devh: ['e4devh', 'e4devhm'] };
    const XPT = STN.plat;                                      // (the platform's top, in the station's own frame)
    const XWAYS = {
      /* (R52) Jun: along the five-foot way from block B past the café's glass to the coffee shop, out over its forecourt and the
         turning area to the station's footpath, and along it toward Exit A (started 2 m further than the old way, so he reaches the
         café's door at the same moment of the opening) */
      way: [[66.1, 4.1], [-14.6, 4.1], [-19.6, 8.2], [-17.6, 24.0], [-6.2, 54.0]],
      /* Mr Koh: from Sims Avenue's north pavement, past the bus stop, over Lorong 25A's mouth at the junction, up the far footpath
         to the turning area and along the station's footpath to Exit A (on Sims Avenue 9.45 m off its middle, behind the bus
         stop's shelter, whose back stands at 8.9: at 8.3 he walked through it, measured, build 16) */
      far: [simsAtW(96, 9.45), simsAtW(9, 9.45), [100.6, 16.2], [-7.6, 16.2], [-16.0, 22.8], [-15.6, 26.0], [-2.0, 62.0]],
      /* Mala: from the station's footpath down the far footpath toward Sims Avenue, over Lorong 25A's mouth and east along Sims
         Avenue's north pavement past the bus stop (build 16: her way ended on the far footpath by the junction, where ending D's
         look down the five-foot way saw her vanish, measured; it ends now where Koh's begins, behind the row and the bus
         stop's lens) */
      back: [[-2.4, 62.4], [-16.1, 25.6], [-12.0, 20.4], [-7.5, 16.0], [97.0, 16.0], [100.6, 16.2], simsAtW(9, 9.45), simsAtW(96, 9.45)],
      /* at first light: two walking along the station's foot to its first train, one by the field's worn path */
      dawn1: [[-6.0, 16.1], [-16.0, 22.6], [-15.6, 25.8], [-0.6, 65.0], [2.6, 74.0]],
      dawn2: [[47.6, 16.6], [35.8, 27.9], [31.5, 37.9], [29.1, 45.2], [21.4, 58.3], [10.3, 73.1], [2.4, 76.0]]
    };
    function simsAtW(t, off) { return [SIMS.o[0] + t * SIMS.d[0] + off * SIMS.n[0], SIMS.o[1] + t * SIMS.d[1] + off * SIMS.n[1]]; }
    const XROLES = [
      /* (the nearest role goes to Jun, the one body made in shoes (the others were made barefoot for their homes): the five-foot
         way, which the opening sees from a few metres and the play through the glass, photographed; the barefoot ones stand or
         walk where no foot is read: the far footpath across the road, the bus stop on Sims Avenue, the platform) */
      { who: 'koh', kind: 'walk', path: XWAYS.far, phase: 12, gap: 30, parent: streetG },
      { who: 'mala', kind: 'walk', path: XWAYS.back, phase: 71, gap: 26, parent: streetG },
      { who: 'jun', kind: 'walk', path: XWAYS.way, phase: 18, gap: 38, parent: streetG },
      /* (Ravi waiting at the bus stop on Sims Avenue, before the shelter under its roof, looking up the road for his bus) */
      { who: 'ravi', kind: 'stand', x: BUS.x - SIMS.n[0] * 0.9 + SIMS.d[0] * 0.6, y: GY_KERB, z: BUS.z - SIMS.n[1] * 0.9 + SIMS.d[1] * 0.6, ry: Math.atan2(-SIMS.d[0], -SIMS.d[1]), phase: 2.0, parent: simsG },
      /* (four on the platform, in the station's own frame, waiting back from the screen doors on the café's side) */
      { who: 'koh', kind: 'stand', x: -9.0, y: XPT, z: -2.7, ry: Math.PI, phase: 0.7, parent: stnG },
      { who: 'jun', kind: 'stand', x: -2.4, y: XPT, z: -3.1, ry: Math.PI - 0.3, phase: 3.1, parent: stnG },
      { who: 'ravi', kind: 'stand', x: 3.6, y: XPT, z: -2.6, ry: Math.PI + 0.2, phase: 5.3, parent: stnG },
      { who: 'mala', kind: 'stand', x: 9.4, y: XPT, z: -3.0, ry: Math.PI, phase: 1.6, parent: stnG },
      /* (at first light: two walking to the station's first train, the bodies not otherwise in ending A's window) */
      { who: 'mala', kind: 'walk', path: XWAYS.dawn1, phase: 4.2, gap: 14, when: 'dawn', parent: streetG },
      { who: 'ravi', kind: 'walk', path: XWAYS.dawn2, phase: 30.4, gap: 20, when: 'dawn', parent: streetG },
      /* (R53: THE COFFEE SHOP'S PEOPLE, open late: its two hands in their white polos, one at its drinks stall and one among
         its tables, an old man in glasses at the stall's counter waiting for his drink, an uncle at its front by the road. Nobody
         sits: of the bodies the game has, only people the story turns on (Amma, two of the Wai Kru's masters) were made with a
         seated take, and a take is never laid on another body (R35 to R37)) */
      { who: 'devg', kind: 'stand', x: -14.2, y: GY_WAY, z: -7.6, ry: 0, phase: 1.3, parent: streetG },
      { who: 'devh', kind: 'stand', x: -13.4, y: GY_WAY, z: -6.55, ry: Math.PI + 0.3, phase: 2.6, parent: streetG },
      { who: 'devb', kind: 'stand', x: -11.4, y: GY_WAY, z: -4.1, ry: 1.1, phase: 0.6, parent: streetG },
      { who: 'devd', kind: 'stand', x: -11.7, y: GY_WAY, z: 2.3, ry: 0.35, phase: 2.0, parent: streetG },
      /* (a young woman by the station's footpath waiting for her lift; at the taxi stand an auntie and a young man with his sling
         bag, facing the road and the way the taxis come) */
      { who: 'devf', kind: 'stand', x: -17.6, y: GY_KERB, z: 23.3, ry: 2.2, phase: 0.2, parent: streetG },
      { who: 'deve', kind: 'stand', x: (BAYS.taxi[0] + BAYS.taxi[1]) / 2 - 1.3, y: GY_KERB, z: STREET.far + 1.2, ry: Math.PI - 0.2, phase: 3.4, parent: streetG },
      { who: 'devc', kind: 'stand', x: (BAYS.taxi[0] + BAYS.taxi[1]) / 2 - 2.4, y: GY_KERB, z: STREET.far + 0.9, ry: Math.PI - 0.35, phase: 0.9, parent: streetG },
      /* (one more on the platform, toward Exit A's end, away from the four) */
      { who: 'deva', kind: 'stand', x: 15.2, y: XPT, z: -2.8, ry: Math.PI - 0.15, phase: 2.4, parent: stnG }
    ];
    /* a body's takes, from its near file (its body never stood in the scene, its sheets let go at once) */
    function xtraClips(who) {
      if (!XT.clipOf[who]) XT.clipOf[who] = parseOnce(XBODY[who][0]).then(({ scene: src, animations }) => {
        src.traverse(q => { if (!q.isMesh) return; for (const m of [].concat(q.material)) if (m) for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) {
          const tx = m[k]; if (!tx) continue; if (tx.image && typeof tx.image.close === 'function') tx.image.close(); tx.dispose(); m[k] = null; } });
        return animations || []; });
      return XT.clipOf[who];
    }
    const pathLen = (P) => { let L = 0; for (let i = 0; i < P.length - 1; i++) L += Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]); return L; };
    function xtraAlong(P, d) {
      let acc = 0;
      for (let i = 0; i < P.length - 1; i++) { const A = P[i], B2 = P[i + 1], L = Math.hypot(B2[0] - A[0], B2[1] - A[1]);
        if (d <= acc + L || i === P.length - 2) { const u = c01((d - acc) / Math.max(1e-6, L)); return [lp(A[0], B2[0], u), lp(A[1], B2[1], u), Math.atan2(B2[0] - A[0], B2[1] - A[1])]; }
        acc += L; }
      return [P[0][0], P[0][1], 0];
    }
    function mkExtra(R) {
      const g = new THREE.Group(); g.name = 'outside: ' + R.who + ' (' + R.kind + ')'; g.visible = false; (R.parent || streetG).add(g);
      const X = Object.assign({ g, ready: false, mixer: null, act: null, len: 1, speed: 1.25, L: R.path ? pathLen(R.path) : 0 }, R); XT.list.push(X);
      const [near, mid] = XBODY[R.who];
      if (!have(near) || !have(mid)) { waiting.add(have(near) ? mid : near); return X; }
      Promise.all([parseOnce(mid), xtraClips(R.who)]).then(([body, clips]) => {
        if (!alive) return;
        const m = cloneSkinned(body.scene); let hips = null;
        m.traverse(q => {
          if (q.isSkinnedMesh) { q.castShadow = false; q.receiveShadow = false; q.frustumCulled = false; for (const mm of [].concat(q.material)) if (mm && mm.map) sheetOf(mid, mm.map); }
          if (q.isBone && /^(mixamorig:?)?Hips$/.test(q.name)) hips = q; });
        g.add(m); X.model = m; X.mixer = new THREE.AnimationMixer(m);
        const want = R.kind === 'stand' ? 'Idle_3' : 'Walking', c0 = clips.find(c => c.name === want);
        if (!c0) { console.warn('e5c2 outside: ' + near + ' has no take ' + want + ' (it has: ' + clips.map(c => c.name).join(', ') + ')'); return; }
        let clip = c0;
        if (R.kind !== 'stand') {
          /* (walked on the spot: the hips' travel over the take taken out of its own copy, their sway and rise kept; the pace is
             that travel over the take's length, in metres through the armature's own frame) */
          clip = c0.clone(); const tr = clip.tracks.find(t => /Hips\.position$/.test(t.name));
          if (tr && hips && hips.parent) { const v = tr.values, n = v.length / 3, dx = v[(n - 1) * 3] - v[0], dz = v[(n - 1) * 3 + 2] - v[2];
            for (let i = 0; i < n; i++) { const k = n > 1 ? i / (n - 1) : 0; v[i * 3] -= dx * k; v[i * 3 + 2] -= dz * k; }
            m.updateMatrixWorld(true); const dv = new THREE.Vector3(dx, 0, dz).applyMatrix3(new THREE.Matrix3().setFromMatrix4(hips.parent.matrixWorld));
            const sp = Math.hypot(dv.x, dv.z) / Math.max(0.1, c0.duration); X.speed = sp > 0.6 && sp < 2.2 ? sp : 1.25; X.paceRead = +sp.toFixed(3); }
        }
        const a = X.mixer.clipAction(clip); a.play(); X.act = a; X.len = clip.duration;
        /* (these Walking takes are the library's, walked on the spot already (no travel in their hips: measured, 0): the pace is
           read from the PLANTED FOOT, as the rule for an on-the-spot take has it (v26.0): sampled through one length of the
           take, the lower foot's speed backward under the body while it stays the lower, its median the walking speed, so
           the feet keep their hold on the ground) */
        if (R.kind !== 'stand') {
          const feet = []; m.traverse(q => { if (q.isBone && /^(mixamorig:?)?(Left|Right)Foot$/.test(q.name)) feet.push(q); });
          if (feet.length === 2) { const N = 48, v3 = new THREE.Vector3(), rows = [];
            for (let i = 0; i <= N; i++) { a.time = clip.duration * i / N; X.mixer.update(0); m.updateMatrixWorld(true);
              const ps = feet.map(f => { f.getWorldPosition(v3); g.worldToLocal(v3); return [v3.y, v3.z]; }); rows.push(ps[0][0] < ps[1][0] ? [0, ps[0][1]] : [1, ps[1][1]]); }
            const vs = []; for (let i = 1; i < rows.length; i++) if (rows[i][0] === rows[i - 1][0]) vs.push(-(rows[i][1] - rows[i - 1][1]) / (clip.duration / N));
            vs.sort((p, q) => p - q); const sp = vs.length ? vs[vs.length >> 1] : 0;
            if (sp > 0.6 && sp < 2.2) { X.speed = sp; X.paceRead = +sp.toFixed(3); } else X.paceRead = -(+sp.toFixed(3) || 0.001); }
        }
        X.ready = true;
        if (XT.t != null) extrasAt(XT.t);
      }).catch(err => { console.warn('e5c2 outside: ' + near + ' / ' + mid + ' failed to load', err); if (ctx.loadFail) ctx.loadFail(mid, err); });
      return X;
    }
    for (const R of XROLES) mkExtra(R);
    /* THE PEOPLE OUTSIDE AT TIME t (null: nobody): each placed and posed from t alone */
    function extrasAt(t) {
      XT.t = Number.isFinite(t) ? t : null;
      trafficAt(XT.t);                                         // (R53: the traffic on the people's own clock)
      const dawn = lightK('dawn') > 0.5;
      for (const X of XT.list) {
        if (!X.ready) continue;
        const on = XT.t != null && (X.when === 'dawn' ? dawn : true);
        if (!on) { X.g.visible = false; continue; }
        const T = XT.t + (X.phase || 0);
        if (X.kind === 'stand') { X.g.position.set(X.x, X.y, X.z); X.g.rotation.y = X.ry; X.act.time = ((T % X.len) + X.len) % X.len; }
        else {
          const P = X.L / X.speed + (X.gap || 0), u = ((T % P) + P) % P, d = u * X.speed;
          if (d > X.L) { X.g.visible = false; continue; }
          const [x, z, ry] = xtraAlong(X.path, d), [xa, za] = xtraAlong(X.path, Math.max(0, d - 0.35)), [xb, zb] = xtraAlong(X.path, Math.min(X.L, d + 0.35));
          /* (the ground under him, its steps eased over a stride: a kerb is climbed, never popped) */
          const y = (flatGround(xa, za) + flatGround(x, z) + flatGround(xb, zb)) / 3;
          /* (a turn eased round its corner: the heading a little ahead and behind averaged) */
          const [, , ra] = xtraAlong(X.path, Math.max(0, d - 0.6)), [, , rb] = xtraAlong(X.path, Math.min(X.L, d + 0.6));
          X.g.position.set(x, y, z); X.g.rotation.y = ra + angTo(ra, rb) * 0.5;
          X.act.time = ((u % X.len) + X.len) % X.len;
        }
        X.mixer.update(0); X.g.visible = true;
      }
    }
    const extrasT = () => XT.t;
    /* (a probe's read: who is outside, where, and whether each has landed) */
    function extrasRead() { return XT.list.map(X => ({ who: X.who, kind: X.kind, ready: X.ready, shown: X.g.visible, speed: X.paceRead || null,
      at: X.g.visible ? [+X.g.position.x.toFixed(2), +X.g.position.y.toFixed(2), +X.g.position.z.toFixed(2)] : null })); }

    /* ================================================================ THE TRAFFIC (R53, 6 Dec 2026: "The outside still feels and
       looks very empty"): Lorong 25A at night as the real one is, the station's set-down: cars up its northbound lane from
       Sims Avenue, slowing into the turning area under the station, stopping a few seconds by the station's footpath, round
       the turning area and back down the southbound lane; and Sims Avenue's cars going east past the bus stop. The game's own
       cars (the sedan and the SUV, their lighter files, as episode 4 chapter 1's night traffic: declared), each its own paint,
       its lamps lit (white ahead, red behind, its white thrown on the road before it); their glass is dark at night, as
       episode 4's night traffic's was, so no one inside is drawn. Where each is, A PURE FUNCTION OF THE PEOPLE'S CLOCK
       (extrasAt: play's own, or a film's), so a seek, a skip and a slow phone land on one picture (v6.4); the model's nose at
       -z (measured: episode 4 chapter 1 laid them so) */
    const TRAF = { list: [], t: null };
    /* a way through points, smoothed (Catmull-Rom, a point every half metre), with its lengths along; its long straight runs first
       cut into pieces of 6 m at most (trafDense): a uniform Catmull-Rom through points spaced unevenly overshoots and folds back on
       itself where a short turn meets a long run (measured at the junction's turn, build 16: 176 degrees in a metre; evened, the
       sharpest anywhere is the turning area's 26 degrees a metre, at walking pace) */
    function trafDense(ctrl, step) {
      const out = [ctrl[0]];
      for (let i = 1; i < ctrl.length; i++) { const a = ctrl[i - 1], b = ctrl[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
        for (let k = 1; k <= n; k++) out.push([lp(a[0], b[0], k / n), lp(a[1], b[1], k / n)]); }
      return out;
    }
    function trafWay(ctrl0) {
      const ctrl = trafDense(ctrl0, 6), P = [];
      for (let i = 0; i < ctrl.length - 1; i++) {
        const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
        const n = Math.max(1, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / 0.5));
        for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u;
          const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u2 + (-a + 3 * b - 3 * c + d) * u3);
          P.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); }
      }
      P.push(ctrl[ctrl.length - 1]);
      const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      return { P, S, L: S[S.length - 1] };
    }
    function trafAt(W, s) {
      const S = W.S, P = W.P; s = Math.max(0, Math.min(W.L, s));
      let lo = 0, hi = S.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (S[m] <= s) lo = m; else hi = m; }
      const u = (s - S[lo]) / Math.max(1e-6, S[hi] - S[lo]); return [lp(P[lo][0], P[hi][0], u), lp(P[lo][1], P[hi][1], u)];
    }
    /* the way's clock: distance along it against time, from a speed for each place on it (vOf), braking into a stop (at `stop`,
       for `wait` s) and pulling away from it at 1.6 m/s/s; a table laid once, read by a halving search */
    function trafClock(W, vOf, stop, wait) {
      const ts = [0], ss = [0]; let t = 0, s = 0, held = stop == null;
      while (s < W.L - 1e-6) {
        let v = vOf(s);
        if (!held) { const d = stop - s; if (d <= 0.04) { held = true; t += wait; ts.push(t); ss.push(s); continue; } v = Math.min(v, Math.max(0.45, Math.sqrt(2 * 1.6 * d))); }
        else if (stop != null) v = Math.min(v, Math.max(0.45, Math.sqrt(2 * 1.6 * Math.max(0, s - stop))));
        s = Math.min(W.L, s + v * 0.05); t += 0.05; ts.push(t); ss.push(s);
      }
      return { ts, ss, T: t };
    }
    function trafS(C, u) {
      const ts = C.ts; if (u >= C.T) return null;
      let lo = 0, hi = ts.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ts[m] <= u) lo = m; else hi = m; }
      const k = (u - ts[lo]) / Math.max(1e-6, ts[hi] - ts[lo]); return lp(C.ss[lo], C.ss[hi], k);
    }
    /* LORONG 25A: in from Sims Avenue (its north kerb lane, turning left), up the northbound lane (z 11.0), round the turning
       area under the station (its stop by the station's footpath), back down the southbound lane (z 7.4) and left onto Sims
       Avenue again, east. Every way BEGINS AND ENDS OUT OF SIGHT (build 16's measure of ending D: a car stopped short at the
       junction and one at Sims Avenue's west end, each vanishing on screen): far west on Sims Avenue, past the far plane from
       every lens that looks that way, and far east, behind the row and behind the bus stop's lens */
    const TRAF_LOOP = trafWay([simsAtW(-125, 4.95), simsAtW(-40, 4.95), simsAtW(-14, 4.95), simsAtW(-7, 4.95), [106.2, 12.3], [102.5, 11.0],
                               [99, 11.0], [40, 11.0], [-2, 11.0], [-8.5, 12.2], [-12.8, 16.2], [-16.0, 18.6], [-19.4, 17.0], [-21.2, 12.8],
                               [-19.6, 8.6], [-15.6, 6.9], [-10.5, 7.1], [-4, 7.4], [40, 7.4], [97, 7.4], [101.0, 7.0], [103.4, 4.6],
                               simsAtW(10, 4.95), simsAtW(40, 4.95), simsAtW(190, 4.95)]);
    const TRAF_LOOP_STOP = (() => { let best = 0, bd = 1e9; TRAF_LOOP.P.forEach((p, i) => { const d = Math.hypot(p[0] + 16.0, p[1] - 18.6); if (d < bd) { bd = d; best = TRAF_LOOP.S[i]; } }); return best; })();
    /* (its speed by where it is: on Sims Avenue 11.5 m/s, slowing to 5.5 for the turn at the junction; on Lorong 25A 8.5, slowing
       to 5.5 for the junction's turn and to 4.2 in the turning area; every change spread over 14 m or more) */
    function trafLoopV(s) {
      const [x, z] = trafAt(TRAF_LOOP, s), dx = x - SIMS.o[0], dz = z - SIMS.o[1];
      const st = dx * SIMS.d[0] + dz * SIMS.d[1], so = dx * SIMS.n[0] + dz * SIMS.n[1];
      if (Math.abs(so) < SIMS.half + 1) return lp(5.5, 11.5, c01((Math.abs(st) - 8) / 30));
      return Math.min(lp(4.2, 8.5, c01((x + 3) / 14)), lp(5.5, 8.5, c01((99 - x) / 18)));
    }
    const TRAF_LOOP_CLOCK = trafClock(TRAF_LOOP, trafLoopV, TRAF_LOOP_STOP, 5.5);
    /* SIMS AVENUE: ONE WAY, EAST (along d), four lanes, as the real one is (the map; docs/research/V30.0-ALJUNIED.md: build 16's
       first cut ran two of its lanes west, which the street never does): its three outer lanes the avenue's own traffic, its north
       kerb lane (the bus stop's) the cars turning into and out of Lorong 25A; each lane from far west to far east, out of sight
       at both ends */
    const SIMS_LANES = [-4.95, -1.65, 1.65];
    const TRAF_SIMS = SIMS_LANES.map(o => trafWay([simsAtW(-125, o), simsAtW(-40, o), simsAtW(36, o), simsAtW(110, o), simsAtW(190, o)]));
    const TRAF_SIMS_CLOCK = TRAF_SIMS.map(W => trafClock(W, () => 12.5, null, 0));
    /* (one clock a way and a period a lane, the cars of a lane spaced by their phases alone: two in one lane on one clock never
       meet; Lorong 25A's five 19 s apart, so one is coming or going most of the time, none closer than its stop allows) */
    const TRAF_CARS = [
      { key: 'e4sedanfar', tint: [0.62, 0.62, 0.64], way: 'loop', period: 96, phase: 0, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.1, 0.1, 0.11], way: 'loop', period: 96, phase: 19, half: 2.4, lamp: 0.86 },
      { key: 'e4sedanfar', tint: [0.44, 0.07, 0.06], way: 'loop', period: 96, phase: 38, half: 2.2, lamp: 0.72 },
      { key: 'e4sedanfar', tint: [0.82, 0.82, 0.84], way: 'loop', period: 96, phase: 58, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.26, 0.27, 0.3], way: 'loop', period: 96, phase: 77, half: 2.4, lamp: 0.86 },
      /* (Sims Avenue busier than the lane, as the real one is at eleven: eight in its three lanes, each 25 s on its 315 m, spaced
         11 to 20 s in a lane: about two cars at a time on the stretch the bus stop sees) */
      { key: 'e4sedanfar', tint: [0.8, 0.8, 0.82], way: 0, period: 36, phase: 2, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.1, 0.1, 0.11], way: 0, period: 36, phase: 14, half: 2.4, lamp: 0.86 },
      { key: 'e4sedanfar', tint: [0.88, 0.88, 0.9], way: 0, period: 36, phase: 26, half: 2.2, lamp: 0.72 },
      { key: 'e4sedanfar', tint: [0.42, 0.43, 0.46], way: 1, period: 33, phase: 8, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.18, 0.22, 0.32], way: 1, period: 33, phase: 19, half: 2.4, lamp: 0.86 },
      { key: 'e4sedanfar', tint: [0.55, 0.47, 0.36], way: 1, period: 33, phase: 30, half: 2.2, lamp: 0.72 },
      { key: 'e4sedanfar', tint: [0.3, 0.3, 0.32], way: 2, period: 40, phase: 5, half: 2.2, lamp: 0.72 },
      { key: 'e4suvfar', tint: [0.6, 0.6, 0.62], way: 2, period: 40, phase: 25, half: 2.4, lamp: 0.86 }
    ];
    const mCarHead = new THREE.PointsMaterial({ map: glowTex, color: 0xfff4e4, size: 1.5, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const mCarTail = new THREE.PointsMaterial({ map: glowTex, color: 0xff3424, size: 0.85, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    const mCarBeam = new THREE.MeshBasicMaterial({ map: poolTex, color: 0xdfe8f4, transparent: true, opacity: 0.2, depthWrite: false, blending: THREE.AdditiveBlending });
    mats.push(mCarHead, mCarTail, mCarBeam);
    for (const R of TRAF_CARS) {
      const g = new THREE.Group(); g.name = 'traffic: ' + R.key; g.visible = false; (R.way === 'loop' ? streetG : simsG).add(g);
      const lamps = (z, y, mat) => { const gl = new THREE.BufferGeometry(); gl.setAttribute('position', new THREE.Float32BufferAttribute([-0.62, y, z, 0.62, y, z], 3)); owned.push(gl);
        const p = new THREE.Points(gl, mat); p.frustumCulled = false; g.add(p); };
      lamps(-R.half + 0.06, R.lamp, mCarHead); lamps(R.half - 0.05, R.lamp + 0.1, mCarTail);
      const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 7.5), mCarBeam); owned.push(beam.geometry); beam.rotation.x = -Math.PI / 2; beam.position.set(0, 0.03, -R.half - 3.6); beam.renderOrder = 2; g.add(beam);
      stand(R.key, 0, 0, 0, 0, { parent: g, done: (m) => { m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) if (mt && mt.color) mt.color.setRGB(R.tint[0], R.tint[1], R.tint[2]); }); if (ctx.props) ctx.props.roll(m, R.key); } });      /* (Chad's R387: what drives turns its wheels) */
      TRAF.list.push(Object.assign({ g }, R, { W: R.way === 'loop' ? TRAF_LOOP : TRAF_SIMS[R.way], C: R.way === 'loop' ? TRAF_LOOP_CLOCK : TRAF_SIMS_CLOCK[R.way] }));
    }
    /* THE TRAFFIC AT TIME t (null: none): each car where its way's clock puts it, its nose along the way, on the road */
    function trafficAt(t) {
      TRAF.t = Number.isFinite(t) ? t : null;
      for (const R of TRAF.list) {
        if (TRAF.t == null) { R.g.visible = false; continue; }
        const u = (((TRAF.t + R.phase) % R.period) + R.period) % R.period, s = trafS(R.C, u);
        if (s == null) { R.g.visible = false; continue; }
        const [x, z] = trafAt(R.W, s), [xa, za] = trafAt(R.W, s - 1.2), [xb, zb] = trafAt(R.W, s + 1.2);
        R.g.position.set(x, GY_ROAD, z); R.g.rotation.y = Math.atan2(-(xb - xa), -(zb - za)); R.g.visible = true;
      }
    }
    /* the cars heard passing the café between two times (play's: c_play.js mrtTick): a car on Lorong 25A cued as it comes up the
       northbound lane 20 m short of the café, or pulls out of the turning area southbound 6 m short of it (the sound's own swell
       then falls as it passes the glass), from where it is */
    const TRAF_CUE_S = (() => { const c = [], P = TRAF_LOOP.P;
      for (let i = 1; i < P.length; i++) { if ((P[i - 1][0] - 20) * (P[i][0] - 20) <= 0 && P[i][0] < P[i - 1][0]) c.push(TRAF_LOOP.S[i]);
        if ((P[i - 1][0] + 6) * (P[i][0] + 6) <= 0 && P[i][0] > P[i - 1][0]) c.push(TRAF_LOOP.S[i]); }
      return c; })();
    function trafficCues(t0, t1) {
      const out = []; if (!(t1 > t0) || t1 - t0 > 1) return out;
      for (const R of TRAF.list) { if (R.way !== 'loop') continue;
        const s0 = trafS(R.C, (((t0 + R.phase) % R.period) + R.period) % R.period), s1 = trafS(R.C, (((t1 + R.phase) % R.period) + R.period) % R.period);
        if (s0 == null || s1 == null || s1 <= s0) continue;
        for (const sx of TRAF_CUE_S) if (s0 < sx && sx <= s1) { const [x, z] = trafAt(R.W, sx); out.push({ x, z, key: R.key }); } }
      return out;
    }
    const trafficRead = () => TRAF.list.map(R => ({ key: R.key, way: R.way, shown: R.g.visible, at: R.g.visible ? [+R.g.position.x.toFixed(1), +R.g.position.z.toFixed(1)] : null }));

    /* ================================================================ THE BACK LANE (ending C): narrow and concrete, a drain
       along it, the backs of both rows: grimy plaster, back doors of painted steel, barred windows, downpipes and the
       soil stacks, the air-conditioners' outdoor units on their brackets, meter boxes; the café's back door with ONE lamp
       over it, and the bin under it (w52bin) */
    {
      const L0 = LANE, rr = rng(52400), y = L0.y;
      floor(mLaneFloor, L0.x0, L0.z0, STREET.side[0], L0.z1, y);
      floor(mGrate, L0.x0, L0.z0 + 0.3, STREET.side[0], L0.z0 + 0.65, y + 0.004);
      for (const [face, f, mat0] of [[L0.z1, -1, mRearWall], [L0.z0, 1, mRearWall]]) {
        for (const U of UNITS) {
          const mine = U.cafe && f < 0;
          const opens = [];
          const dx = mine ? (DOOR_BACK.x0 + DOOR_BACK.x1) / 2 : U.cx + (rr() - 0.5) * 2.4;
          opens.push({ a0: dx - 0.45, a1: dx + 0.45, y0: 0, y1: DOOR_BACK.h + y });
          const wx = dx < U.cx ? U.cx + 1.2 : U.cx - 1.6;
          if (!mine) opens.push({ a0: wx, a1: wx + 0.8, y0: 1.3, y1: 2.1 });
          for (const yy of [4.4, 7.8]) opens.push({ a0: U.cx - 1.6, a1: U.cx - 0.6, y0: yy, y1: yy + 1.4 }, { a0: U.cx + 0.6, a1: U.cx + 1.6, y0: yy, y1: yy + 1.4 });
          /* (the café's own: a skin 2 cm thick on its store's back wall, which stands behind it to z -8.0 with its own reveals) */
          const dd = mine ? 0.02 : 0.2;
          wallRun(mat0, 'x', face + (mine ? f * 0.01 : -f * 0.1), dd, U.x0, U.x1, y, STREET.top, opens, { solid: false, sides: f > 0 ? 1 : 2 });
          /* the door (painted steel, set in its opening) and the barred window, a dark room behind each */
          if (!mine) { vquadZ(mDoorSteel, face - f * 0.08, dx - 0.45, dx + 0.45, y, y + DOOR_BACK.h, f); }
          if (!mine) vquadZ(mDarkRoom, face - f * 0.12, wx, wx + 0.8, 1.3, 2.1, f);
          if (!mine) for (let b = 0; b < 6; b++) bar(mPipeBlack, [wx + 0.07 + b * 0.13, 1.3, face + f * 0.04], [wx + 0.07 + b * 0.13, 2.1, face + f * 0.04], 0.008, 5);
          for (const yy of [4.4, 7.8]) for (const xo of [-1.6, 0.6]) { const lit = rr() < 0.15; vquadZ(lit ? mLitCurt[1] : mDarkRoom, face - f * 0.12, U.cx + xo, U.cx + xo + 1.0, yy, yy + 1.4, f); vquadZ(mPaneOut, face - f * 0.04, U.cx + xo, U.cx + xo + 1.0, yy, yy + 1.4, f); }
          /* the pipes: a grey downpipe and a black soil stack, each with its brackets */
          const px = U.x0 + 0.45 + rr() * 0.3;
          post(mPipe, px, face + f * 0.12, 0.05, y, STREET.top, 8); post(mPipeBlack, px + 0.22, face + f * 0.13, 0.06, y, STREET.top - 1, 8);
          lathe(mPipe, [[0.0, 0], [0.09, 0], [0.09, 0.06], [0.0, 0.06]], px, y, face + f * 0.12, 10);
          /* the air-conditioners' outdoor units on their brackets (one to three a unit) */
          const n = 1 + ((rr() * 3) | 0);
          for (let k = 0; k < n; k++) { const ax = U.cx - 1.5 + rr() * 2.8, ay = k === 0 ? 2.5 : 4.0 + rr() * 5;
            if (mine && Math.abs(ax - L0.lamp.x) < 1.0 && ay < 3.2) continue;
            boxW(mACside, ax, ay, face + f * 0.22, 0.8, 0.55, 0.28, 4 | 8 | 16 | 32);
            vquadZ(mAC, face + f * 0.36, ax - 0.4, ax + 0.4, ay - 0.275, ay + 0.275, f, true);
            for (const s of [-1, 1]) bar(mPipeBlack, [ax + s * 0.35, ay - 0.3, face], [ax + s * 0.35, ay - 0.3, face + f * 0.4], 0.015, 5);
            bar(mPipe, [ax + 0.3, ay, face + f * 0.08], [ax + 0.3, y + 0.3, face + f * 0.08], 0.012, 5); }
          /* a meter box by the door */
          rbox(mMeter, dx + 0.75, 1.5, face + f * 0.08, 0.36, 0.5, 0.14, 0.01);
        }
      }
      /* the café's back wall from the lane (its door's opening: the store's back door) */
      flush(laneG);
      /* the lane's west end: a wall and a gate across it */
      boxW(mRearWall, L0.x0, 1.3, (L0.z0 + L0.z1) / 2, 0.2, 2.6, L0.z1 - L0.z0, 63);
    }
    /* (build 4: the bin's LID is its own six pieces in the model (the plate, its four ribs and its front lip, all above the tub's
       rim at 1.02 m): at landing they are drawn as a mesh of their own on a hinge at the lid's back edge, so ending C can stand
       it open for the amulet to go in and come back out; the tub keeps every other piece. Pieces found by what joins them
       (each vertex welded by place, every triangle joining its corners), never by a height that would cut the rim) */
    place('bin', WK.bin, 0.35, LANE.y, LANE.z1 - 0.5, Math.PI, { parent: laneG, done: (m) => binLidSplit(m) });
    function binLidSplit(m) {
      let mesh = null; m.traverse(q => { if (q.isMesh && !mesh) mesh = q; });
      if (!mesh || !mesh.geometry || !mesh.geometry.index) return;
      const G = mesh.geometry, P = G.attributes.position, I = G.index, n = P.count, ids = new Int32Array(n), weld = new Map();
      mesh.updateMatrix(); const v = new THREE.Vector3(), Y = new Float32Array(n);
      for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(mesh.matrix); Y[i] = v.y;
        const k = Math.round(v.x * 2000) + ',' + Math.round(v.y * 2000) + ',' + Math.round(v.z * 2000); if (!weld.has(k)) weld.set(k, weld.size); ids[i] = weld.get(k); }
      const par = new Int32Array(weld.size); for (let i = 0; i < par.length; i++) par[i] = i;
      const f = (a) => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; };
      for (let t = 0; t < I.count; t += 3) { const a = f(ids[I.getX(t)]), b = f(ids[I.getX(t + 1)]), c = f(ids[I.getX(t + 2)]); par[a] = b; par[f(b)] = f(c); }
      const low = new Map(); for (let i = 0; i < n; i++) { const r = f(ids[i]); low.set(r, Math.min(low.has(r) ? low.get(r) : 9, Y[i])); }
      const lidIdx = [], tubIdx = [];
      for (let t = 0; t < I.count; t += 3) { const tri = [I.getX(t), I.getX(t + 1), I.getX(t + 2)]; (low.get(f(ids[tri[0]])) > 1.008 ? lidIdx : tubIdx).push(...tri); }
      if (!lidIdx.length || !tubIdx.length) return;
      const part = (idx) => { const g = new THREE.BufferGeometry(); for (const nm in G.attributes) g.setAttribute(nm, G.attributes[nm]); g.setIndex(idx);
        g.boundingBox = G.boundingBox ? G.boundingBox.clone() : null; g.boundingSphere = G.boundingSphere ? G.boundingSphere.clone() : null; owned.push(g); return g; };
      mesh.geometry = part(tubIdx);
      /* the hinge: the lid's back edge (the model's -z, its lip at +z), at the plate's height */
      const piv = new THREE.Object3D(); piv.name = 'the bin\'s lid (its hinge)'; piv.position.set(0, 1.04, -0.37); mesh.parent.add(piv);
      const lid = new THREE.Mesh(part(lidIdx), mesh.material); lid.name = 'the bin\'s lid';
      lid.position.copy(mesh.position).sub(piv.position); lid.quaternion.copy(mesh.quaternion); lid.scale.copy(mesh.scale); piv.add(lid);
      things.binLid = piv; binLid(binLidK);
    }
    /* the lid open by k (0 shut, 1 stood up on its hinge, 92 degrees: clear of the wall behind) */
    let binLidK = 0;
    function binLid(k) { binLidK = k; if (things.binLid) things.binLid.rotation.x = -k * 92 * DEG; }

    /* ================================================================ THAILAND (the plan's 10): Grandmaster Pho's small teak
       room at night. Teak boards on its walls and floor, a teak ceiling on its beams; his reed mat and his cushion; behind
       him to his left (the phone's right) an altar of white lacquer and gold, two tiers, a white cloth, brass candlesticks
       and a bowl, lit candles soft (NO sacred figure: none is guessed, none is drawn); the window in the same wall to his
       right (the phone's left), its shutters open on the dark garden (banana plants, a fence, the night: built with depth,
       never painted); one warm lamp beside him on a low table */
    const THAI = { lamp: { x: HX - 0.72, y: 0.86, z: -0.62 }, altar: { x: HX + 0.62, z: -1.55, top: 0.98 }, window: { x0: HX - 0.78, x1: HX - 0.16, y0: 1.0, y1: 2.05 } };
    {
      const T = THAIRM, H = T.ceil, W = THAI.window;
      floor(mTeakFloor, T.x0, T.z0, T.x1, T.z1, 0);
      ceilQ(mTeakDark, T.x0, T.z0, T.x1, T.z1, H);
      for (const xx of [HX - 0.9, HX + 0.9]) boxW(mTeakDark, xx, H - 0.09, 0, 0.12, 0.18, T.z1 - T.z0, 4 | 8 | 32);
      vquadX(mTeakWall, T.x0, T.z0, T.z1, 0, H, 1); vquadX(mTeakWall, T.x1, T.z0, T.z1, 0, H, -1); vquadZ(mTeakWall, T.z1, T.x0, T.x1, 0, H, -1);
      wallRun(mTeakWall, 'x', T.z0 - 0.06, 0.12, T.x0, T.x1, 0, H, [{ a0: W.x0, a1: W.x1, y0: W.y0, y1: W.y1 }], { solid: false, sides: 1 });
      for (const [xx, f] of [[T.x0, 1], [T.x1, -1]]) boxW(mTeakDark, xx + f * 0.02, 0.06, 0, 0.04, 0.12, T.z1 - T.z0, f > 0 ? 4 | 16 : 8 | 16);
      /* the window's frame, its sill, its two shutters folded open against the outside wall, its bars */
      boxW(mTeakDark, (W.x0 + W.x1) / 2, W.y0 - 0.03, T.z0 - 0.02, W.x1 - W.x0 + 0.16, 0.06, 0.22, 63);
      boxW(mTeakDark, (W.x0 + W.x1) / 2, W.y1 + 0.04, T.z0 - 0.02, W.x1 - W.x0 + 0.16, 0.08, 0.16, 63);
      for (const xx of [W.x0 - 0.04, W.x1 + 0.04]) boxW(mTeakDark, xx, (W.y0 + W.y1) / 2, T.z0 - 0.02, 0.08, W.y1 - W.y0, 0.16, 63);
      for (let b = 1; b < 5; b++) bar(mTeakDark, [W.x0 + b * (W.x1 - W.x0) / 5, W.y0, T.z0 - 0.06], [W.x0 + b * (W.x1 - W.x0) / 5, W.y1, T.z0 - 0.06], 0.012, 6);
      for (const [xx, s] of [[W.x0, -1], [W.x1, 1]]) rbox(mTeakDark, xx + s * 0.24, (W.y0 + W.y1) / 2, T.z0 - 0.2, 0.44, W.y1 - W.y0, 0.03, 0.006, s * 0.35);
      /* the outside wall round the window (the house's teak, seen from the garden only through the window) and the night */
      vquadZ(mTeakWall, T.z0 - 0.12, T.x0 - 0.4, T.x1 + 0.4, -0.9, H + 0.4, -1);
      floor(mGarden, HX - 16, -24, HX + 16, T.z0 - 0.12, -0.95);
      for (let x = HX - 15; x < HX + 15; x += 1.6) { boxW(mTeakDark, x, -0.35, -9.0, 0.08, 1.2, 0.08, 63); }
      boxW(mTeakDark, HX, -0.2, -9.0, 30, 0.06, 0.05, 63); boxW(mTeakDark, HX, -0.6, -9.0, 30, 0.06, 0.05, 63);
      vquadZ(mNightOut, -24, HX - 16, HX + 16, -0.95, 14, 1);
      /* HIS MAT AND HIS CUSHION (its top 0.12: c_cast seats him on it) */
      quadUV(mMat, [HX - 0.75, 0.004, -0.15], [HX + 0.75, 0.004, -0.15], [HX + 0.75, 0.004, -1.45], [HX - 0.75, 0.004, -1.45]);
      rbox(mCushion, CUSHION.x, CUSHION.top / 2 + 0.004, CUSHION.z, 0.62, CUSHION.top - 0.004, 0.62, 0.035);
      /* the triangle cushion behind him, against the wall (a Thai floor cushion, plain) */
      { const sh = new THREE.Shape(); sh.moveTo(-0.22, 0); sh.lineTo(0.22, 0); sh.lineTo(0, 0.38); sh.lineTo(-0.22, 0);
        const eg = new THREE.ExtrudeGeometry(sh, { depth: 0.36, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 }); eg.translate(0, 0.03, -0.18);
        _rq.setFromAxisAngle(_ry, Math.PI / 2); _rm.compose(_rv.set(HX - 0.35, 0.004, -1.55), _rq, _rs); geo(mCushion, eg, _rm); }
      /* THE ALTAR (white lacquer, gold edging), two tiers, its white cloth, two brass candlesticks with their candles, a
         brass bowl, a small brass vase of jasmine-white flowers; nothing on its top step: no figure is guessed */
      const A = THAI.altar;
      for (const [w, h, d, z] of [[0.95, 0.62, 0.46, A.z], [0.7, 0.36, 0.3, A.z - 0.06]]) {
        const y0 = z === A.z ? 0 : 0.62;
        rbox(mLacquer, A.x, y0 + h / 2, z, w, h, d, 0.012);
        boxW(mGold, A.x, y0 + h - 0.015, z + d / 2 + 0.002, w - 0.02, 0.022, 0.004, 1);
        boxW(mGold, A.x, y0 + 0.04, z + d / 2 + 0.002, w - 0.02, 0.022, 0.004, 1);
      }
      quad(mCloth, [A.x - 0.36, 0.625, A.z + 0.24], [A.x + 0.36, 0.625, A.z + 0.24], [A.x + 0.36, 0.625, A.z - 0.2], [A.x - 0.36, 0.625, A.z - 0.2]);
      quad(mCloth, [A.x - 0.36, 0.42, A.z + 0.245], [A.x + 0.36, 0.42, A.z + 0.245], [A.x + 0.36, 0.625, A.z + 0.245], [A.x - 0.36, 0.625, A.z + 0.245]);
      for (const s of [-1, 1]) {
        lathe(mBrass, [[0, 0], [0.05, 0], [0.05, 0.01], [0.015, 0.03], [0.012, 0.16], [0.03, 0.17], [0.03, 0.18], [0, 0.18]], A.x + s * 0.3, 0.625, A.z + 0.15, 16);
        lathe(mLacquer, [[0, 0], [0.012, 0], [0.012, 0.11], [0, 0.11]], A.x + s * 0.3, 0.805, A.z + 0.15, 10);
      }
      lathe(mBrass, [[0, 0], [0.04, 0], [0.07, 0.03], [0.085, 0.07], [0.08, 0.075], [0, 0.075]], A.x, 0.625, A.z + 0.15, 20);
      lathe(mBrass, [[0, 0], [0.03, 0], [0.035, 0.02], [0.02, 0.1], [0.035, 0.15], [0, 0.15]], A.x + 0.12, 0.98, A.z - 0.06, 14);
      lathe(mCloth, [[0, 0.15], [0.05, 0.16], [0.07, 0.2], [0.04, 0.25], [0, 0.26]], A.x + 0.12, 0.98, A.z - 0.06, 12);
      /* THE LAMP on its low teak table: a turned brass base, a pleated paper shade (lit: the look 'thai') */
      const Lp = THAI.lamp;
      rbox(mTeakDark, Lp.x, 0.21, Lp.z, 0.42, 0.04, 0.42, 0.01);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) rbox(mTeakDark, Lp.x + sx * 0.17, 0.1, Lp.z + sz * 0.17, 0.04, 0.2, 0.04, 0.006);
      lathe(mBrass, [[0, 0], [0.07, 0], [0.07, 0.02], [0.03, 0.05], [0.025, 0.2], [0.04, 0.24], [0.012, 0.3], [0, 0.3]], Lp.x, 0.23, Lp.z, 18);
      lathe(mShade, [[0.11, 0.3], [0.16, 0.5], [0.155, 0.52], [0.105, 0.32]], Lp.x, 0.23, Lp.z, 24);
      /* a low cabinet on the +x wall, closed */
      rbox(mTeakDark, T.x1 - 0.22, 0.4, 0.6, 0.42, 0.8, 1.2, 0.012);
      boxW(mBrass, T.x1 - 0.43, 0.55, 0.45, 0.004, 0.06, 0.02, 8); boxW(mBrass, T.x1 - 0.43, 0.55, 0.75, 0.004, 0.06, 0.02, 8);
      flush(thaiG);
      /* the garden: banana plants dark beyond the fence and nearer the window (the game's own: WORLD_REUSE) */
      /* (e4banana is baked to the one-metre contract, as episode 4 chapter 1 grows its own: s is the plant's height) */
      many('e4banana', [{ x: HX - 2.6, y: -0.95, z: -4.5, ry: 0.3, s: 2.8 }, { x: HX - 0.4, y: -0.95, z: -7.2, ry: 2.2, s: 3.4 }, { x: HX + 2.8, y: -0.95, z: -5.6, ry: 4.1, s: 2.6 },
        { x: HX - 6.5, y: -0.95, z: -12, ry: 1.0, s: 3.6 }, { x: HX + 5.5, y: -0.95, z: -13, ry: 3.3, s: 3.2 }], thaiG, 0.03);
    }

    /* ================================================================ THE PAINTED LIGHT (v9.4: no lamp is added): each a
       picture of light where a lamp, a tube, a screen or the street would lay it, shown by the look it belongs to */
    {
      /* the pendants: a glow under each lit shade, its warm pool on the counter or the table, the floor and the ceiling */
      for (const P of PENDANTS) if (P.on) {
        glow(P.x, P.y + 0.09, P.z, 0.55, 0xffcf90, 0.75, P.on);
        const top = P.on === 'counter' ? COUNTER.top + 0.003 : TABLE.top + 0.004;
        if (P.on === 'counter') pool(P.x, top, COUNTER.cz + 0.05, 0.9, 0.62, 0xffb870, 0.45, { look: P.on });
        pool(P.x, 0.004, P.on === 'counter' ? COUNTER.z1 + 0.6 : P.z, 2.3, 2.3, 0xffb070, 0.22, { look: P.on });
        pool(P.x, CAFE_IN.ceil - 0.012, P.z, 1.0, 1.0, 0xffc890, 0.06, { look: P.on, rx: Math.PI / 2 });
      }
      /* Darren's table's own pool rides the table (it moves with it), and the bench under the lamp */
      things.seatPool = pool(0, TABLE.top + 0.004, 0, 0.9, 0.9, 0xffb070, 0.45, { look: 'seat', parent: things.table });
      pool(BENCH.x0 + 0.27, BENCH.seat + 0.006, BENCH.cz, 0.7, 1.6, 0xffb070, 0.18, { look: 'seat' });
      pool(CAFE_IN.x1 - 0.004, 1.5, BENCH.cz, 2.2, 1.6, 0xffb070, 0.12, { look: 'seat', rx: 0, ry: -Math.PI / 2 });
      /* the counter's light on the wall behind it, the partition */
      pool(-1.25, 1.6, CAFE_IN.z0 + 0.006, 3.4, 1.8, 0xffb070, 0.12, { look: 'counter', rx: 0 });
      /* the till's small screen (its glow, before and after its model lands) */
      things.tillGlow = glow(TILL.x, TILL.y + 0.2, TILL.z - 0.05, 0.4, 0x8ab0ff, 0.35, 'till');
      /* the fridge's small blue light by its handle */
      glow(FRIDGE.x0 + 0.12, 1.75, FRIDGE.z1 + 0.02, 0.07, 0x60a0ff, 0.8, 'counter');
      /* THE STREET THROUGH THE GLASS: the lamps' white laid on the floor inside in the panes' shapes, and the café's own warmth
         thrown out across the five-foot way */
      for (const [x0, x1] of [[CAFE_IN.x0 + 0.1, -0.7], [-0.6, DOOR_FRONT.x0 - 0.05], [DOOR_FRONT.x0 + 0.05, DOOR_FRONT.x1 - 0.05]])
        pool((x0 + x1) / 2, 0.003, FZ - 0.75, x1 - x0, 1.4, 0xb8c8e0, 0.07, { map: rectTex, look: 'street' });
      pool(0, GY_WAY + 0.004, (STREET.z0 + STREET.way) / 2, 5.0, 1.9, 0xffb878, 0.14, { look: 'counter' });
      /* the street lamps: their glows and their pools on the road and the pavements */
      /* (R54: their white strong under each lamp and falling off far round it, as an LED street lamp lays it; the damp air lit round
         its head) */
      for (const L of LAMPS) { const [hx, hy, hz] = L.head, G = L.sims ? simsG : streetG;
        glow(hx, hy, hz, 1.4, 0xe8f0ff, 0.85, 'street', G);
        glow(hx, hy - 0.4, hz, 5.5, 0xc8d6f0, 0.11, 'street', G);
        pool(hx, L.py, hz, 9, 9, 0xdae6f8, 0.42, { look: 'street', parent: G });
        pool(hx, L.py + 0.002, hz, 24, 24, 0xc4d2ea, 0.13, { look: 'street', parent: G }); }
      /* (R54) THE FIVE-FOOT WAY'S OWN TUBES left on along the row at night (the café's, the coffee shop's and the minimart's have
         their own light), each its light on the way's floor, on the shutters and out onto the kerb */
      { const rr = rng(54130);
        for (const x of [-5.2, 5.2].concat(ROWB.filter(U => U.i !== 9).map(U => U.cx))) { if (rr() > 0.74) continue;
          boxW(mTubeOn, x, STREET.soffit - 0.03, 4.1, 1.2, 0.035, 0.05, 63 & ~16);
          glow(x, STREET.soffit - 0.08, 4.1, 0.9, 0xeef4ff, 0.45, 'street', streetG);
          pool(x, GY_WAY + 0.007, 4.03, 4.6, 1.9, 0xe4ecf8, 0.2, { look: 'street', parent: streetG });
          pool(x, 1.6, STREET.z0 + 0.012, 4.6, 3.0, 0xe4ecf8, 0.06, { look: 'street', parent: streetG, rx: 0 });
          pool(x, GY_ROAD + 0.008, 6.4, 5.0, 2.4, 0xd8e2f0, 0.05, { look: 'street', parent: streetG }); }
        flush(streetG); }
      /* (R54) THE FIELD'S PATH LAMPS: park lamps along the footpath at the station's foot every thirty metres, each its lantern's
         warm light on the path and the grass */
      { const W = FIELD.walk, y = FIELD.y; let acc = 12;
        for (let i = 0; i < W.length - 1; i++) { const a = W[i], b = W[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / L, nz = -(b[0] - a[0]) / L;
          for (; acc < L; acc += 30) { const x = a[0] + (b[0] - a[0]) * acc / L + nx * 1.5, z = a[1] + (b[1] - a[1]) * acc / L + nz * 1.5;
            lathe(mPipeBlack, [[0.08, 0], [0.08, 0.3], [0.055, 0.4], [0.05, 3.8], [0.06, 3.84]], x, y, z, 8);
            boxW(mTubeOn, x, y + 4.0, z, 0.26, 0.3, 0.26, 63); rbox(mPipeBlack, x, y + 4.19, z, 0.4, 0.08, 0.4, 0.02);
            glow(x, y + 4.0, z, 1.1, 0xfff0d8, 0.7, 'street', streetG); glow(x, y + 3.6, z, 4.5, 0xffe6c4, 0.1, 'street', streetG);
            pool(x, y + 0.012, z, 11, 11, 0xffe4c0, 0.3, { look: 'street', parent: streetG }); }
          acc -= L; }
        flush(streetG); }
      /* (R54) THE CITY'S GLOW on the field: a Singapore night's sky, lit from under by the city, lays a faint light on open grass */
      pool(62, GY_KERB + 0.008, 84, 170, 140, 0x98a890, 0.05, { look: 'clouds', parent: streetG });
      /* (R54) THE STATION'S LIGHT spilt onto the field along its south side, and onto its footpath */
      pool(0, 0.016, -STN.wall - 7.5, 2 * STN.end + 10, 15, 0xd8e2f0, 0.08, { map: rectTex, look: 'street', parent: stnG });
      /* (R54) THE CHURCH LIT: its face toward the field washed by its floodlights, its cross lit on the gable end */
      pool(91, GY_KERB + 7.0, 107.9, 72, 15, 0xffe4c4, 0.08, { look: 'street', parent: streetG, rx: 0, ry: Math.PI });
      /* (the cross between its windows' columns, under its roof's edge) */
      { const cx = 61.9, cy = GY_KERB + 12.0, Z = 107.86;
        vquadZ(mTubeOn, Z, cx - 0.2, cx + 0.2, cy - 1.9, cy + 1.9, -1, true); vquadZ(mTubeOn, Z - 0.005, cx - 1.0, cx + 1.0, cy + 0.5, cy + 0.9, -1, true);
        glow(cx, cy, Z - 0.3, 6.0, 0xf4f6ff, 0.22, 'street', streetG); flush(streetG); }
      /* (R52) THE COFFEE SHOP's tubes' light on its floor, its white light out over its five-foot way and onto the road; the
         minimart's glass lit onto its five-foot way */
      for (const [x, , z] of things.kopiTubes) pool(x, GY_WAY + 0.008, z, 3.0, 2.6, 0xe8f2ff, 0.18, { look: 'kopi', parent: streetG });
      pool(-13.0, GY_WAY + 0.006, 4.05, 10.4, 1.9, 0xe8f2ff, 0.22, { look: 'kopi', parent: streetG });
      pool(-13.0, GY_ROAD + 0.007, 8.0, 12.0, 6.0, 0xd8e4f0, 0.12, { look: 'kopi', parent: streetG });
      pool(ROWB[9].cx, GY_WAY + 0.006, 4.05, 5.0, 1.9, 0xf0f6ff, 0.2, { look: 'street', parent: streetG });
      /* the back lane's ONE lamp over the café's back door: a caged bulkhead, its glow, its pool on the lane and the bin, and
         on the wall round it */
      { const Lm = LANE.lamp;
        rbox(mACside, Lm.x, Lm.y, Lm.z, 0.26, 0.16, 0.12, 0.03);
        boxW(mBulbOn, Lm.x, Lm.y, Lm.z - 0.062, 0.2, 0.1, 0.002, 2);
        for (let b = 0; b < 4; b++) bar(mPipeBlack, [Lm.x - 0.1 + b * 0.066, Lm.y - 0.06, Lm.z - 0.07], [Lm.x - 0.1 + b * 0.066, Lm.y + 0.06, Lm.z - 0.07], 0.004, 4);
        flush(laneG);
        glow(Lm.x, Lm.y, Lm.z - 0.1, 0.9, 0xdce8ff, 0.8, 'lane', laneG);
        pool(Lm.x - 0.4, LANE.y + 0.008, LANE.z1 - 1.2, 4.6, 3.2, 0xd0dcf0, 0.3, { look: 'lane', parent: laneG });
        pool(Lm.x, 1.6, LANE.z1 - 0.035, 3.6, 3.4, 0xd0dcf0, 0.14, { look: 'lane', parent: laneG, rx: 0, ry: Math.PI }); }
      /* THAILAND: the lamp's glow, its warmth on the floor, the wall behind it and the ceiling; the altar's two candles
         (soft flames, their warmth on the lacquer) */
      { const Lp = THAI.lamp, A = THAI.altar;
        glow(Lp.x, Lp.y - 0.08, Lp.z, 0.9, 0xffc080, 0.7, 'thai', thaiG);
        pool(Lp.x + 0.2, 0.006, Lp.z, 2.6, 2.6, 0xffa860, 0.3, { look: 'thai', parent: thaiG });
        pool(THAIRM.x0 + 0.006, 1.2, Lp.z, 2.4, 2.2, 0xffa860, 0.22, { look: 'thai', parent: thaiG, rx: 0, ry: Math.PI / 2 });
        pool(Lp.x + 0.6, THAIRM.ceil - 0.006, Lp.z, 2.6, 2.6, 0xffa860, 0.14, { look: 'thai', parent: thaiG, rx: Math.PI / 2 });
        pool(HX, 1.3, THAIRM.z0 + 0.006, 3.4, 2.2, 0xffa860, 0.12, { look: 'thai', parent: thaiG, rx: 0 });
        const flameTex = (() => { const [c, x] = wCanvas(32, 64);
          const g = x.createRadialGradient(16, 44, 1, 16, 40, 22); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(0.35, 'rgba(255,190,90,0.95)'); g.addColorStop(1, 'rgba(255,120,30,0)');
          x.fillStyle = g; x.beginPath(); x.moveTo(16, 2); x.quadraticCurveTo(30, 40, 16, 62); x.quadraticCurveTo(2, 40, 16, 2); x.fill(); return tex(done(THREE, c, false)); })();
        for (const s of [-1, 1]) { const fm = new THREE.SpriteMaterial({ map: flameTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(fm);
          const fl = new THREE.Sprite(fm); fl.position.set(A.x + s * 0.3, 0.935, A.z + 0.15); fl.scale.set(0.02, 0.04, 1); thaiG.add(fl); pools.push({ q: fl, m: fm, o0: 1, look: 'thai' });
          glow(A.x + s * 0.3, 0.935, A.z + 0.15, 0.26, 0xffb060, 0.8, 'thai', thaiG); }
        pool(A.x, 1.1, THAIRM.z0 + 0.007, 1.3, 1.0, 0xffa050, 0.16, { look: 'thai', parent: thaiG, rx: 0 }); }
    }

    /* ================================================================ THE LOOKS of the world (the head's PRESETS, by name):
       what each shows of the painted light. The world follows the sky by itself (the scene's background is a preset's
       `bg`); `worldLook(name)` forces one; `worldLight(what, k)` sets one light from a film or the play (null gives it back) */
    const LOOKS_ON = {
      /* (R52: `kopi` the coffee shop at the row's end, open late and open again at first light; `dawn` the first light's own) */
      CAFE:   { counter: 1, seat: 1, till: 1, street: 1, kopi: 1, dawn: 0, lane: 1, thai: 0, city: 1, clouds: 1 },
      STREET: { counter: 1, seat: 1, till: 1, street: 1, kopi: 1, dawn: 0, lane: 1, thai: 0, city: 1, clouds: 1 },
      LANE:   { counter: 1, seat: 1, till: 1, street: 1, kopi: 1, dawn: 0, lane: 1, thai: 0, city: 1, clouds: 1 },
      THAI:   { counter: 0, seat: 0, till: 0, street: 0, kopi: 0, dawn: 0, lane: 0, thai: 1, city: 1, clouds: 0 },
      FIRST:  { counter: 1, seat: 0.6, till: 1, street: 0.35, kopi: 1, dawn: 1, lane: 0.6, thai: 0, city: 1.35, clouds: 0 }
    };
    let lookNameW = 'CAFE';
    const lookOver = {};
    function lightK(what) { const L = LOOKS_ON[lookNameW] || {}; return lookOver[what] != null ? lookOver[what] : (L[what] != null ? L[what] : 1); }
    function worldLook(name) {
      if (!LOOKS_ON[name]) return false;
      lookNameW = name;
      for (const p of pools) if (p.look) { const k = lightK(p.look); p.m.opacity = p.o0 * k; p.q.visible = k > 0.001; }
      for (const L of looked) if (L) { const k = lightK(L.look); L.q.visible = L.on ? k > 0.5 : k <= 0.5; }
      if (things.tillScreen) things.tillScreen.emissiveIntensity = 0.9 * lightK('till');
      /* (R54: the city's painted night, lighter at first light: each material's own colour times the look's, so a plain-coloured
         one (a roof, a lift's room) keeps its colour; a bare setScalar turned them white) */
      for (const [m, c0] of cityMats) m.color.copy(c0).multiplyScalar(lightK('city'));
      return true;
    }
    function worldLight(what, k) { if (k == null) delete lookOver[what]; else lookOver[what] = k; worldLook(lookNameW); }
    const BG_OF = Object.fromEntries(Object.entries(PRESETS).map(([n, P]) => [P.bg, n]));

    /* ================================================================ THE WALL CLOCK (the plan's 3: it reads 10:12 to 10:57
       across the tug of war). THINGS' clock carries its two hands as nodes of their own (`hourHand`, `minuteHand`, each drawn
       pointing at 12); the moment it lands each is hung on a pivot at the face's middle (where its own bounds say the
       centre is), so a turn about the face's axis sweeps it clockwise. `wallClockAt('10:14')` sets them; a time set before
       it lands is kept and laid on as it lands */
    let clockText = '10:12';
    const CLOCKHANDS = { hour: null, minute: null };
    function clockHands(m) {
      m.updateMatrixWorld(true);
      for (const [k, re] of [['hour', /hour/i], ['minute', /minute/i]]) {
        let node = null; m.traverse(q => { if (!node && re.test(q.name || '')) node = q; });
        if (!node) { console.warn('e5c2 world: the clock has no ' + k + ' hand node'); continue; }
        const bb = new THREE.Box3().setFromObject(node), inv = new THREE.Matrix4().copy(m.matrixWorld).invert();
        /* the face's centre in the model's own frame: the hand's width centred on x 0, its pivot at y 0.150 (the script's),
           its depth the hand's own */
        const c = new THREE.Vector3(0, 0.15, 0).applyMatrix4(m.matrixWorld);
        const z = bb.getCenter(new THREE.Vector3()); const piv = new THREE.Group(); piv.name = k + ' pivot';
        const cl = c.clone(); cl.applyMatrix4(inv); const zl = z.clone().applyMatrix4(inv); piv.position.set(cl.x, cl.y, zl.z);
        m.add(piv); piv.updateMatrixWorld(true); piv.attach(node); CLOCKHANDS[k] = piv;
      }
      wallClockAt(clockText);
    }
    function wallClockAt(text) {
      clockText = text;
      const mm = /^(\d+):(\d+)$/.exec(String(text)); if (!mm) return;
      const h = +mm[1], m = +mm[2];
      if (CLOCKHANDS.minute) CLOCKHANDS.minute.rotation.z = -2 * Math.PI * m / 60;
      if (CLOCKHANDS.hour) CLOCKHANDS.hour.rotation.z = -2 * Math.PI * ((h % 12) + m / 60) / 12;
    }

    /* ================================================================ THE WORLD'S OWN TICK: run by the renderer before each
       drawing of the scene, so it sees the lens the frame is drawn from, in play and in a film alike: each place drawn only
       while the lens can see it, and the look following the sky */
    const _camW = new THREE.Vector3();
    function worldTick(cam) {
      cam.getWorldPosition(_camW);
      const thai = _camW.x > 150;
      thaiG.visible = thai; cafeG.visible = streetG.visible = simsG.visible = mrtG.visible = !thai;
      /* (R54: the city to the horizon stands 157 m from the lens, as the sky does) */
      cityRing.position.set(_camW.x, 0, _camW.z);
      laneG.visible = !thai && (_camW.z < CAFE_IN.z0 - 0.05 || _camW.x > STREET.x1 - 0.5);
      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
    }
    /* (R50's code review, F1: a hook let go only while it is the HEAD of the chain. rebuildStage builds the next chapter with no
       frame after the last one's dispose, so the next chapter wraps a dead hook; the old test, `!== prevBR`, then set the
       chain back past the NEW chapter's hook at its first frame: arriving from episode 5 chapter 1, this world stopped
       following its lens after one frame (dbg-hookchain, measured). Episode 4 chapter 5's test, `=== its own`; and dispose
       gives it back while it is the head (d_play.js)) */
    const prevBR = scene.onBeforeRender;
    const worldBR = function (r, s, cam, rt) {
      if (!alive) { if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR; return prevBR.call(this, r, s, cam, rt); }
      try { worldTick(cam); } catch (e) { console.warn('e5c2 worldTick', e); }
      return prevBR.call(this, r, s, cam, rt);
    };
    scene.onBeforeRender = worldBR;
    worldLook('CAFE');

    /* ---------------------------------------------- the things the films and the play turn (each a pure setting of its
       argument, so a film's track can drive it from its own clock: v6.4) */
    const doorTo = (piv, deg) => { if (piv) piv.rotation.y = deg * DEG; };
    function frontDoor(k) { doorTo(things.frontDoorPivot, k * 95); things.frontDoorSolid.position.y = k > 0.05 ? -5 : 1.2; }      // opens out onto the five-foot way
    function storeDoor(k) { doorTo(things.storeDoorPivot, -k * 95); things.storeSolid.position.y = k > 0.05 ? -5 : 1.1; }           // swings into the store
    function backDoor(k) { doorTo(things.backDoorPivot, -k * 100); }                                                               // opens out into the lane
    /* Darren's table, moved by the first order: 0 where it stands before the bench, 1 slid clear toward the window (its
       cups and its pool with it, its collision with it) */
    function worldTableAt(k) {
      const x = lp(TABLE.x, TABLE.away.x, c01(k)), z = lp(TABLE.z, TABLE.away.z, c01(k));
      things.table.position.set(x, 0, z); things.tableSolid.position.set(x, TABLE.top / 2, z);
      /* (his own chair pushed back with it, so the floor before the bench is clear for Darren to lie on: R20, photographed with
         his arm under it) */
      const u = c01(k), cx = HIS_CHAIR.x - 0.30 * u, cz = HIS_CHAIR.z + 0.15 * u, cr = HIS_CHAIR.ry + 0.35 * u;
      if (things.hisChair) { things.hisChair.position.set(cx, 0, cz); things.hisChair.rotation.y = cr; }
      if (things.hisChairSolid) { things.hisChairSolid.position.set(cx, things.hisChairSolid.position.y, cz); things.hisChairSolid.rotation.y = cr; }
    }
    /* ================================================================ CLOSING UP (build 13, R43): THE TWO CHAIRS STILL DOWN put up
       on their tables, as the other three tables' are (seat flat on the top, legs up: their own `done`), and THE TWO COFFEES'
       places. `chairUp(name, k)`: 0 where it stands on the floor, 1 up on its table; between, it rises in an arc and turns over
       (its model about the group's own base: no hand drawn, R17); its collision taken off the floor as it goes up (reblock,
       d_play.js: the engine reads the list in place) and put back as it comes down. The table each goes on, and the side */
    const CHAIRUP = { t6chair: { table: TABLES.find(T => T.name === 't6'), side: -1 }, windowChair: { table: TABLES.find(T => T.name === 'window'), side: -1 } };
    for (const k in CHAIRUP) { const g = things[k]; CHAIRUP[k].home = { x: g.position.x, y: g.position.y, z: g.position.z, ry: g.rotation.y }; CHAIRUP[k].k = 0; }
    function chairUp(name, k) {
      const C = CHAIRUP[name], g = things[name]; if (!C || !g) return;
      const u = c01(k), H = C.home, T = C.table, m = g.userData.model;
      const ux = T.x, uz = T.z + C.side * UP_OFF;
      /* (turned as the café's other chairs up are, `side` > 0 facing 0, else half a turn, so its back hangs over the table's
         edge and never through its top: photographed, the first try left the window chair's back through the marble) */
      const uRy = C.side > 0 ? 0 : Math.PI;
      /* (R48's debug, build 13: put up as a person puts a chair up, its every point measured against its table at each twentieth
         of the lift: drawn out from under the table's edge, raised clear, turned over above the top about its own middle, set
         down on its seat. The old arc turned it about its feet as it came across, and its seat and back went through the
         marble for a fifth of the lift. A chair turned about its middle (PIV) reaches 0.1 m under that middle's height at most) */
      const dx = H.x - T.x, dz = H.z - T.z, dl = Math.hypot(dx, dz) || 1;
      const sA = smo(c01(u / 0.3)), sB = smo(c01((u - 0.1) / 0.35)), sH = smo(c01((u - 0.35) / 0.4)), sF = smo(c01((u - 0.3) / 0.45)), sD = smo(c01((u - 0.75) / 0.25));
      const PIV = 0.43, CLEAR = TABLE.top + 0.12, REST = TABLE.top + CHAIR_SEAT + 0.002 - 2 * PIV;
      const ox = H.x + dx / dl * 0.14 * sA, oz = H.z + dz / dl * 0.14 * sA;
      g.position.set(lp(ox, ux, sH), lp(lp(H.y + 0.06 * sA, CLEAR, sB), REST, sD), lp(oz, uz, sH));
      g.rotation.y = H.ry + angTo(H.ry, uRy) * sH;
      if (m) {
        /* (its seat's top onto the table's at the end, as the others are laid: CHAIR_SEAT; the turn about the middle carries it
           2 PIV up inside its group, so the group stands at REST) */
        const th = Math.PI * sF;
        m.rotation.x = th; m.position.y = PIV - PIV * Math.cos(th); m.position.z = -PIV * Math.sin(th);
      }
      const s = things[name + 'Solid'];
      if (s && (u > 0.5) !== (C.k > 0.5)) { if (typeof reblock === 'function') reblock(s, u > 0.5); }
      C.k = u;
    }
    /* THE TWO COFFEES (things.cupDarren, things.cupHis: each a saucer with its cup): on his table, in its group (where the films
       have always had them); on the counter by the till as play begins (Darren made them: closing up); or carried (hidden: the
       play floats its own two, R17). `cupsAt('table' | 'counter' | 'carried')` */
    const CUPS_HOME = { d: things.cupDarren.position.clone(), h: things.cupHis.position.clone() };
    const CUPS_COUNTER = { d: [-1.635, COUNTER.top + 0.001, -4.36], h: [-1.625, COUNTER.top + 0.001, -4.6] };
    let cupsWhere = 'table';
    function cupsAt(where) {
      const counterG = things.counter.parent || world;
      for (const [c, k] of [[things.cupDarren, 'd'], [things.cupHis, 'h']]) {
        if (where === 'counter') { if (c.parent !== counterG) counterG.add(c); c.position.set(CUPS_COUNTER[k][0], CUPS_COUNTER[k][1], CUPS_COUNTER[k][2]); c.visible = true; }
        else { if (c.parent !== things.table) things.table.add(c); c.position.copy(CUPS_HOME[k]); c.visible = where !== 'carried'; }
      }
      cupsWhere = where;
    }
    /* THE LIGHT OVER THE COUNTER FLICKERING (build 13, R37: the café wrong once it has him): its painted pools dip and catch,
       `secs` long, and are given back (worldLight; the bulbs themselves stay as they are) */
    const flick = { t: -1, secs: 0 };
    function flicker(secs) { flick.t = 0; flick.secs = Math.max(0.3, +secs || 1.2); }
    function flickTick(wdt) {
      if (flick.t < 0) return;
      flick.t += wdt || 0;
      if (flick.t >= flick.secs) { flick.t = -1; worldLight('counter', null); return; }
      const t = flick.t, k = 0.25 + 0.75 * (Math.sin(t * 37) > 0.2 ? 1 : 0.15) * (0.6 + 0.4 * Math.sin(t * 11.3));
      worldLight('counter', Math.max(0.12, Math.min(1, k)));
    }
    frontDoor(0); storeDoor(0); backDoor(0); worldTableAt(0); wallClockAt('10:12'); cupsAt('counter');

    /* ================================================================ THE AMULET, THE GLASS AND THE PARCEL (the plan's 5, beat 6;
       its 8): Darren's Yin amulet (THINGS' w52amulet, 0.105 tall) stands on the lower board of the owner's shelf by the till
       until he brings it to the table; set on the table it lies on its back between them. The glass of water he brings
       (w52glass) on the table by Darren once he sits. Ending A's parcel: the amulet wrapped in a paper napkin, a small white
       bundle made in code (a few rounded shapes, the napkin's paper white). The heights are the boards' and the table's own
       tops, measured (tools/probes/e5c2top.mjs: the shelf's boards 1.415 and 1.775, the table 0.754) */
    const SET = { shelfLow: 1.415, shelfTop: 1.775, table: 0.754 };
    things.amulet = stand('w52amulet', SHELF.x, SET.shelfLow, -4.62, Math.PI / 2, { parent: cafeG });
    things.amulet.name = "Darren's Yin amulet";
    /* THE WATER IN THE GLASS (build 6: the glass on the table was the café's empty tumbler, and the one he carries a plain
       cylinder): a column of clear water inside w52glass, measured (0.10 tall, its thick foot to 0.012, its inside 0.0275 across
       at the foot to 0.033 at 0.072), its top the water's surface; one look for both glasses */
    const mWater = M({ color: 0xd6e9ef, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.38, depthWrite: false });
    function glassWater(g) {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.0325, 0.0272, 0.06, 28, 1, false), mWater);
      w.position.set(0, 0.042, 0); w.renderOrder = 2; w.name = 'the water in the glass'; owned.push(w.geometry); g.add(w); return w;
    }
    /* (build 9, measured: tools/probes/e5c2talk.mjs GLASS: at TABLE.x + 0.16 Darren's talking hand went 3.6 cm into it at 35
       moments of his take, and his own phone in ending B lay 2.8 cm from its foot, under it; on the table's middle line his
       nearest hand is 10.4 cm clear over every take he sits in (talking, resting, dozing), his phone 14 cm off) */
    things.glassT = stand(WK.glass, TABLE.x, SET.table + 0.001, TABLE.z - 0.14, 0, { parent: cafeG, done: (m, g) => glassWater(g) });
    things.glassT.name = 'the glass of water (on the table)'; things.glassT.visible = false;
    /* (R20's pictures: a parcel made in code read as a grey block. The amulet stands instead on a clean paper napkin, THINGS'
       w52napkin folded again to three fifths of its square, which fits the top board's one clear gap between the plates and the
       books, measured: z -4.74 to -4.88) */
    things.parcel = stand('w52napkin', TABLE.x + 0.06, SET.table + 0.001, TABLE.z + 0.04, 0.5, { parent: cafeG, done: (m) => { m.scale.x *= 0.6; m.scale.z *= 0.6; } });
    things.parcel.name = 'the napkin under the amulet'; things.parcel.visible = false;
    /* where the amulet is: 'shelf' (the lower board by the till), 'table' (on its back between them), 'top' (the top board,
       away from everything), 'none' (in the bin, or away); the parcel likewise ('table', 'top', 'none') */
    function amuletAt(where) { const a = things.amulet; if (!a) return;
      a.visible = where !== 'none';
      if (where === 'table') { a.position.set(TABLE.x + 0.06, SET.table + 0.011, TABLE.z + 0.06); a.rotation.set(-Math.PI / 2, 0, 0.5); }
      /* (R127, 10 Dec 2026: "when putting the amulet back on the shelf, it also clips into other objects": at x -2.395 it stood
         flush against the wooden box's side and came down past the box's lid (tools/probes/e5c2shelf.mjs MAP=top: the box
         z -4.96..-4.835, its lid out to x -2.347; the plates from z -4.766); here, 7 cm forward and 1 cm toward the plates,
         4 mm clear of everything at rest and all the way down from 12 cm above) */
      else if (where === 'top') { a.position.set(SHELF.x + 0.07, SET.shelfTop, -4.80); a.rotation.set(0, Math.PI / 2, 0); }
      else { a.position.set(SHELF.x + 0.005, SET.shelfLow, -4.62); a.rotation.set(0, Math.PI / 2, 0); } }
    /* the napkin with the amulet standing on it: on the table, or up on the top board (the amulet's own place set with it) */
    function parcelAt(where) { const g = things.parcel, a = things.amulet; g.visible = where !== 'none'; if (where === 'none') return;
      if (where === 'table') { g.position.set(TABLE.x + 0.06, SET.table + 0.001, TABLE.z + 0.04); g.rotation.set(0, 0.5, 0); g.scale.set(1, 1, 1); }
      /* (R127: on the crowded top board the napkin lay under the wooden box's corner: folded again into a strip, 9 by 5 cm,
         square to the board, in the one clear gap between the box and the plates, the amulet standing on it) */
      else { g.position.set(SHELF.x + 0.05, SET.shelfTop + 0.001, -4.80); g.rotation.set(0, 0, 0); g.scale.set(0.84, 1, 0.463); }
      if (a) { a.visible = true; a.position.set(where === 'table' ? g.position.x : SHELF.x + 0.07, g.position.y + 0.003, g.position.z); a.rotation.set(0, Math.PI / 2, 0); } }
    function glassOn(on) { if (things.glassT) things.glassT.visible = !!on; }
    amuletAt('shelf');

    /* ================================================================ WHERE EACH PHASE PUTS HIM AND THE PEOPLE (the
       plan's 5: each phase a save, a Continue lands at its start). `at` is where he stands at the phase's start; a person's
       station is where that person is while the phase is played (y: a seat's height; `lie`: lying on his side on the bench,
       his head at the bench's -z end, BENCH.head; null: not in the place) */
    /* (4 Dec 2026, R20, measured against the bench, tools/probes/e5c2bench.mjs: at (x0 + x1) / 2 + 0.03 his back stood 7 cm into
       the backrest and his heels 5 to 9 cm into its front. His hips 14 cm forward of that, at 2.14, clear both: the back
       4 to 10 cm off the backrest in every take he sits in, the heels 5 to 9 cm in front of the bench) */
    const DARREN_SIT = { x: (BENCH.x0 + BENCH.x1) / 2 - 0.11, z: BENCH.cz, ry: -Math.PI / 2, y: BENCH.seat, sit: true };
    /* (Meshy's lying take lays both his arms out on the floor, 1.1 m hand to hand: between the bench's front (x 2.0) and his own
       chair (x 0.88, z -1.67..-1.23) his middle at x 1.45, 20 cm further toward the bench's head end than the chair, so his
       left arm passes behind the chair: R20, measured and photographed) */
    const FLOOR_LIE = { x: 1.45, z: -1.68 };
    /* (his body lying is solid to the player: a box over him while he lies on the floor, put away when he does not) */
    things.darrenSolid = solidBox(0.62, 1.2, 1.85, FLOOR_LIE.x, -5, FLOOR_LIE.z + 0.08);
    const STATION = {
      safe:  { at: { x: WORLD_AT.stand.x, z: WORLD_AT.stand.z, ry: WORLD_AT.stand.ry }, darren: DARREN_SIT },
      /* (LYING ON THE FLOOR before the bench, where the table stood (R20, measured: the bench's 32 cm seat holds no lying take of
         Meshy's; each hung off its front or went through its backrest by 9 to 73 cm). FLOOR_LIE his hips' spot */
      /* (he stands at Darren's head, on the side away from the bench, his head at his feet's end of the floor: R20) */
      tug:   { at: { x: 0.8, z: -2.55, ry: -2.0 }, darren: { x: FLOOR_LIE.x, z: FLOOR_LIE.z, ry: -Math.PI / 2, y: 0, lie: true } },
      /* (build 13, closing up: he at the door; Darren behind his counter, between the espresso machine and the cake case,
         facing the café, standing) */
      close: { at: { x: WORLD_AT.door.x, z: WORLD_AT.door.z, ry: WORLD_AT.door.ry }, darren: { x: -1.0, z: -5.3, ry: 0, y: 0 } },
      sit:   { at: { x: WORLD_AT.stand.x, z: WORLD_AT.stand.z, ry: WORLD_AT.stand.ry }, darren: DARREN_SIT },
      ask:   { at: { x: HIS_CHAIR.x - 0.02, z: HIS_CHAIR.z, ry: -Math.PI / 2 }, darren: DARREN_SIT },
      open:  { at: { x: WORLD_AT.stand.x, z: WORLD_AT.stand.z, ry: WORLD_AT.stand.ry }, darren: DARREN_SIT },
      /* (Thailand: Grandmaster Pho on his cushion, facing +z; the call's phone sees him from 1.2 m) */
      thai:  { pho: { x: CUSHION.x, z: CUSHION.z, ry: 0 } }
    };
    /* THE FILMS' PLACES (the plan's 10; WORLD.md names each and what it sees): an eye and the point it looks at */
    const FILMPLACE = {
      outside: { eye: [0.4, GY_ROAD + 1.6, 9.2], at: [1.2, 1.3, 3.0] },             // the opening: the café's last lights from the road
      door:    { eye: [1.6, GY_WAY + 1.55, 6.0], at: [1.6, 1.45, 3.0] },            // the opening: the sign turned to CLOSED, from the five-foot way
      inside:  { eye: [HIS_CHAIR.x, 1.2, HIS_CHAIR.z], at: [2.25, 1.0, BENCH.cz] },  // his eyes in his chair, on Darren across the table
      cups:    { eye: [TABLE.x - 0.65, 1.05, TABLE.z + 0.39], at: [TABLE.x + 0.0, 0.78, TABLE.z + 0.22] },   // the cup rattling on its saucer (Darren's cup; the shot moved with it, build 4)
      floor:   { eye: [-0.45, 0.92, -3.95], at: [2.2, 0.55, BENCH.cz] },             // the call: on the floor, his back to the counter
      tug:     { eye: [1.12, 1.1, -2.05], at: [2.2, 0.62, BENCH.head] },             // kneeling by Darren's head (the clock over him)
      phone:   { eye: [HX, 0.95, 0.4], at: [HX, 0.92, -0.8] },                       // Thailand: what the phone sees of Grandmaster Pho
      tap:     { eye: [TAP.x, EYE, -5.35], at: [TAP.x, 1.0, TAP.z] },                // behind the counter at the sink
      till:    { eye: [-1.1, EYE, -3.2], at: [-2.4, 1.4, -4.6] },                    // the till and the owner's shelf beside it
      window:  { eye: [WINDOW_SEAT.x, 1.2, WINDOW_SEAT.z], at: [-9.0, 6.4, 20.0] },  // ending A: at the window, the station on the right across the field
      lane:    { eye: [3.6, GY_LANE + 1.6, -11.6], at: [1.0, 1.0, LANE.z1] },       // ending C: the back lane, the back door, the bin under the one lamp
      backdoor:{ eye: [1.55, 1.6, -7.2], at: [0.6, 0.5, -9.0] },                      // ending C: through the store to the back door
      bus:     { eye: [BUS.x - SIMS.n[0] * 1.2 + SIMS.d[0] * 3.2, GY_KERB + 1.62, BUS.z - SIMS.n[1] * 1.2 + SIMS.d[1] * 3.2], at: [SIMS.o[0] - SIMS.n[0] * 3, 1.2, SIMS.o[1] - SIMS.n[1] * 3] }, // ending D: at the bus stop on Sims Avenue, looking back to the junction
      glass:   { eye: [-1.15, GY_WAY + 1.6, 4.3], at: [-1.9, 0.35, -3.9] }            // ending D: back through the glass, Darren on the floor by the till
    };
    /* where the walk test starts from (the spawn and each phase's own place), what he may walk in (the café, behind the
       counter included: stage.keepIn), the grounds (one: the café's floor) */
    const ARRIVALS = [{ what: 'the spawn (closing up, inside the door)', x: STATION.close.at.x, z: STATION.close.at.z }, { what: 'keep him safe (up from his chair)', x: STATION.safe.at.x, z: STATION.safe.at.z },
      { what: 'the tug of war (by his head)', x: STATION.tug.at.x, z: STATION.tug.at.z },
      { what: 'the tap (behind the counter)', x: TAP.x, z: -5.35 }, { what: 'the window table', x: WINDOW_SEAT.x + 0.5, z: WINDOW_SEAT.z - 0.3 }];
    const KEEP = { what: 'the café (behind the counter included)', minX: CAFE_IN.x0, maxX: CAFE_IN.x1, minZ: CAFE_IN.z0, maxZ: CAFE_IN.z1 };
    const GROUNDS = [];
    /* (R52: the street now runs 100 m and more from the café, so the sky stands WHERE THE LENS IS, in play and in a film alike: a
       dome of 150 m left at the origin was cut by the far plane at 160 m once the lens was 10 m off it, its cut part drawn as a
       dark disc in every view looking north; Thailand keeps its own) */
    function worldSkyAt() { return yaw.position.x > 150 ? { x: HX, z: 0 } : { x: yaw.position.x, z: yaw.position.z }; }
    /* (the world's hotspots are the play's: c_play.js hotspots) */
    function worldHotspots(list) { return list; }
    const WORLD = { things, look: worldLook, light: worldLight, clock: wallClockAt, frontDoor, storeDoor, backDoor, tableAt: worldTableAt, amuletAt, parcelAt, glassOn, SET, binLid,
                    chairUp, cupsAt, flicker, flickTick, cups: () => cupsWhere,
                    trainsAt, trainCues, trainFilm, trainFilmT: () => trainFilmT, trainT: () => trainT, MRT, STN, stnW, stnL, extrasAt, extrasT, extrasRead,
                    trafficCues, trafficRead,
                    place: { CAFE_IN, STORE, COUNTER, BACKBAR, FRIDGE, BENCH, TABLE, HIS_CHAIR, WINDOW_SEAT, CLOCK, TILL, SHELF, TAP, STREET, SIMS, LANE, BUS, KOPI, THAIRM, CUSHION, THAI },
                    state: () => ({ look: lookNameW, over: Object.assign({}, lookOver), clock: clockText, waiting: [...waiting], hands: !!CLOCKHANDS.minute }) };

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as episode 4 and
       episode 5 chapter 1 have them) */
//@@COPY 5050-5056 :: function rng(seed)
