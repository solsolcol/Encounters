  /* ================================================================ THE WORLD'S PLAN (WORLD, the tracker's M5; the plan's 3,
     5, 8 and 10). Read before build(): the numbers the chapter's data and every other part take from the places.
     masters/v30.0/WORLD.md writes every one of them out for PLAY and FILMS. Units metres, y up; a Mixamo body at a turn of
     0 faces +z; the lens at a yaw of 0 looks -z.
     TWO POCKET WORLDS, each past the lens's far plane (160 m) from the other (v8.9):
       THE CAFÉ at the origin: a small modern café in an old shophouse unit (inside x -2.5..2.5, z -6.5..3.0, its ceiling
                 3.6), its glass front in black steel on +z (z 3.0) onto the five-foot way (z 3.06..5.0) under the upper
                 floors; the road beyond (z 5.6..12.4); across it a hawker centre, shut for the night, and the row opposite
                 either side of it; the back lane behind the row (z -8.2..-12.2), reached through the café's store; a bus stop
                 down the road past the side street (x 38). Its row is a late (Art Deco) shophouse row: flat plastered faces,
                 ledges over the windows, its shops shut behind grilles and shutters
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
    p5junm: "Jun's lighter body (episode 4 chapter 5), drawn for those two"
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
    /* THE STREET (the café's unit is x -2.6..2.6 of a row of 5.2 m units, x -39..23.4; the side street x 23.4..31) */
    const GY_WAY = -0.02, GY_KERB = -0.30, GY_ROAD = -0.45, GY_LANE = -0.10;
    const STREET = { z0: 3.06, way: 5.0, drain: 5.45, kerb: 5.6, road: [5.6, 12.4], far: 12.55, across: 15.2, x0: -39.0, x1: 23.4,
                     side: [23.4, 31.0], soffit: 3.5, up1: 7.1, up2: 10.5, top: 11.3, unit: 5.2, y: GY_WAY };
    const HAWKER = { x0: -21, x1: 21, z0: 16.5, z1: 33.5, y: -0.15, eave: 5.2, ridge: 8.6 };
    const LANE = { x0: -39.0, x1: 23.4, z0: -12.2, z1: -8.2, y: GY_LANE, lamp: { x: 1.55, y: 2.55, z: -8.32 } };
    const BUS = { x: 38.0, z: 4.55, y: GY_KERB, seat: 0.42 };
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
    function flatGround(x, z) {
      if (x > 150) return 0;
      if (x > CAFE_IN.x0 - 0.01 && x < CAFE_IN.x1 + 0.01 && z > STORE.z0 - 0.01 && z < CAFE_IN.z1 + 0.01) return 0;
      if (z < STREET.z0 && z > LANE.z0 - 0.5 && z < LANE.z1) return GY_LANE;
      /* (R50's code review, L8: the side street runs from the main road back past the lane (z -16 to the road's near kerb); read
         at every z, the far pavement over its width was road, 15 cm under the pavement drawn there: the walkers across the road
         sank into it for 7.6 m) */
      if (x > STREET.side[0] && x < STREET.side[1] && z < STREET.road[1]) return GY_ROAD;
      if (z >= STREET.z0 && z < STREET.way && x < STREET.x1) return GY_WAY;
      if (z >= STREET.road[0] && z < STREET.road[1]) return GY_ROAD;
      if (z >= STREET.road[1] && z < HAWKER.z0) return GY_KERB;
      if (x > STREET.side[1] && z < STREET.road[0]) return GY_KERB;
      if (z >= HAWKER.z0 && z < HAWKER.z1 && x > HAWKER.x0 && x < HAWKER.x1) return HAWKER.y;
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
    /* THE STREET'S SIGNS AS ONE PICTURE (R49, 5 Dec 2026: "What the hell is even kemuning? Use a real station name, make it look
       more singapore. And the street outside dont even look like singapore"): every board that carries Chinese or Tamil, the
       station's (Aljunied, EW9), the hawker centre's and thirty shops' and stalls', each in English and Chinese as Singapore's
       are, drawn once by masters/v30.0/props/signs/make.py with the fonts of the machine that drew it (a phone's canvas may have
       no Chinese or Tamil font, and would draw boxes): assets/w52signs.webp, 2048 x 1024. SIGNCELL is its layout, make.py's
       numbers; each board a rectangle of it laid on its quad (signQ), turned the right way up (the picture is an image bitmap,
       never flipped: v 0 its top row). Each material stays unseen until the picture has landed (no blank board is drawn) */
    const SIGNTEX = { W: 2048, H: 1024, tx: null, mats: [] };
    const SIGNCELL = { station: [0, 0, 2048, 224], hawker: [0, 224, 2048, 368],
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
    /* (the boards' looks: the shops' at night as the street's paint is painted, half; a lit box left on; the stalls under the
       hawker centre's dark roof at a third; the station's own board lit) */
    const mSignRow = signMat(false, 0.5), mSignLit = signMat(true, 0.85), mSignStall = signMat(false, 0.32, 0x000000), mSignHawker = signMat(false, 0.5, 0x06080a), mSignStation = signMat(true, 0.86);
    /* the café's own board over its door: its name (a plain word, no brand) and a cup, white on black */
    const mCafeSign = (() => { const [c, x] = wCanvas(512, 96), r = rng(52056); x.fillStyle = '#141414'; x.fillRect(0, 0, 512, 96); wSpots(x, 512, 96, r, 20, 0.04);
      x.fillStyle = '#efeae0'; x.font = '600 44px Helvetica, Arial, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('COFFEE  &  BAKES', 150, 50);
      x.strokeStyle = '#efeae0'; x.lineWidth = 4; x.beginPath(); x.moveTo(70, 34); x.lineTo(74, 70); x.lineTo(108, 70); x.lineTo(112, 34); x.stroke(); x.beginPath(); x.arc(118, 48, 9, -Math.PI / 2, Math.PI / 2); x.stroke();
      x.beginPath(); x.moveTo(62, 76); x.lineTo(120, 76); x.stroke();
      return M({ map: tex(done(THREE, c, false)), roughness: 0.5, emissive: 0x101010 }); })();
    /* the hawker centre's (a big open-sided shed: its columns, its roof's underside, its stalls shut behind their shutters,
       its fixed tables and stools; its fluorescent tubes off at night) */
    const mColumn = M({ map: wPic(wPaint('#d6d0c0', 52060, 80, 0.04), 1.2, 1.2), roughness: 0.9 });
    const mRoofUnder = M({ map: wPic(wShutter([190, 192, 190], 52061), 0.4, 1.6), roughness: 0.7, metalness: 0.2 });
    const mRoofTop = M({ map: wPic(wShutter([86, 96, 104], 52062), 0.4, 1.6), roughness: 0.6, metalness: 0.3 });
    const mHawkerFloor = M({ map: wPic(wTiles(256, 256, 4, 4, [128, 120, 110], '#4a4640', 52063, 0.08, 20), 1.2, 1.2), roughness: 0.6 });
    const mStallWall = M({ map: wPic(wTiles(256, 256, 8, 8, [214, 216, 210], '#9a9c96', 52064, 0.04, 4), 0.8, 0.8), roughness: 0.4 });
    const mTableTop = M({ map: wPic(wPaint('#e8e6de', 52065, 50, 0.04), 0.8, 0.8), roughness: 0.3 });
    const mStoolTop = M({ color: 0xe4e2d8, roughness: 0.35 });
    const mPedestal = M({ color: 0x4a4c4e, roughness: 0.5, metalness: 0.4 });
    const mTubeOn = B({ color: 0xf2f8ff }), mTubeOff = M({ color: 0xbcc0c4, roughness: 0.3, emissive: 0x060606 });
    /* the far blocks (housing board slabs behind the hawker centre and past the bus stop) */
    const mHdb = M({ map: wPic(wWeather('#d8d4cc', 52070), 3.0, 3.0), roughness: 0.92 });
    const mHdbBand = M({ map: wPic(wWeather('#b8846a', 52071), 3.0, 3.0), roughness: 0.92 });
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
       at 0.5, the hawker centre under its unlit roof at 0.32, the far blocks at 0.4 */
    for (const m of [mQuarry, ...mFaces, mMould, mSoffit, mAsphalt, mKerb, mPave, mGrass, ...mShutters, mBreeze, mRoofTile, mPipe, mPipeBlack,
                     mLaneFloor, mRearWall, mAC, mACside, mMeter, mDoorSteel]) m.color.multiplyScalar(0.5);
    for (const m of [mColumn, mRoofUnder, mRoofTop, mStallWall, mTableTop, mStoolTop, mPedestal]) m.color.multiplyScalar(0.32);
    mHawkerFloor.color.multiplyScalar(0.2);
    for (const m of [mHdb, mHdbBand]) m.color.multiplyScalar(0.4);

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
    const hawkerG = new THREE.Group(); hawkerG.name = 'the hawker centre'; world.add(hawkerG);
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

    /* ================================================================ THE STREET AT NIGHT (the plan's 3 A, 10, 11): the row's
       front, its five-foot way of red quarry tiles under the upper floors, its piers, the shops either side shut for the
       night behind roller shutters and folding grilles, their boards; the café's own board; the drain, the kerbs, the two
       lanes of the road; the far pavement and its lamps; the hawker centre across the road; the row opposite either side
       of it; the housing blocks behind; the side street at x 23.4..31; the bus stop past it. Generic words only (v9.3) */
    const UNITS = []; for (let k = -7; k <= 4; k++) UNITS.push({ cx: k * STREET.unit, x0: k * STREET.unit - 2.6, x1: k * STREET.unit + 2.6, cafe: k === 0, k });
    {
      const rr = rng(52100), S0 = STREET, FACE = S0.way, XA = S0.x0, XB = S0.x1;
      /* the five-foot way, its soffit (the upper floor's slab), the step down to the drain, the drain's grating, the kerb */
      floor(mQuarry, XA, CAFE_IN.z1, XB, FACE, GY_WAY);
      ceilQ(mSoffit, XA, S0.z0, XB, FACE, S0.soffit);
      vquadZ(mKerb, FACE, XA, XB, GY_KERB, GY_WAY, 1);
      floor(mGrate, XA, FACE, XB, S0.drain, GY_KERB);
      floor(mKerb, XA, S0.drain, XB, S0.kerb, GY_KERB);
      vquadZ(mKerb, S0.kerb, XA - 30, XB, GY_ROAD, GY_KERB, 1); vquadZ(mKerb, S0.kerb, S0.side[1], XB + 60, GY_ROAD, GY_KERB, 1);
      floor(mPave, XA - 30, FACE, XA, S0.kerb, GY_KERB);
      /* THE ROAD (two lanes; a broken centre line; the double yellow lines along both kerbs: no stopping), across the side
         street too, and its far kerb */
      floor(mAsphalt, XA - 30, S0.road[0], XB + 60, S0.road[1], GY_ROAD);
      for (let x = XA - 30; x < XB + 60; x += 6) boxW(mLineW, x + 1.5, GY_ROAD + 0.002, (S0.road[0] + S0.road[1]) / 2, 3.0, 0.004, 0.12, 16);
      /* (build 13, R41: along the bus stop's kerb, x 31.6..44.4, the double yellow lines give way to the yellow zigzag a Singapore
         bus stop has (no stopping but buses), laid as stripes of the same paint) */
      const ZZ0 = 31.6, ZZ1 = 44.4, LX0 = XA - 30, LX1 = XB + 60;
      for (const zo of [0.25, 0.4]) { for (const [a, b] of [[LX0, ZZ0], [ZZ1, LX1]]) boxW(mLineY, (a + b) / 2, GY_ROAD + 0.002, S0.road[0] + zo, b - a, 0.004, 0.08, 16);
        boxW(mLineY, (XA + XB + 30) / 2, GY_ROAD + 0.002, S0.road[1] - zo, XB - XA + 90, 0.004, 0.08, 16); }
      { const n = 8, zc = S0.road[0] + 0.33, y = GY_ROAD + 0.003;
        for (let i = 0; i < n; i++) { const x0 = ZZ0 + (ZZ1 - ZZ0) * i / n, x1 = ZZ0 + (ZZ1 - ZZ0) * (i + 1) / n, z0 = zc + (i % 2 ? 0.22 : -0.22), z1 = zc + (i % 2 ? -0.22 : 0.22);
          const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), nx = -dz / L * 0.05, nz = dx / L * 0.05;
          orientQ(mLineY, [x0 - nx, y, z0 - nz], [x1 - nx, y, z1 - nz], [x1 + nx, y, z1 + nz], [x0 + nx, y, z0 + nz], true); } }
      vquadZ(mKerb, S0.road[1], XA - 30, XB + 60, GY_ROAD, GY_KERB, -1);
      floor(mPave, XA - 30, S0.road[1], XB + 60, HAWKER.z0, GY_KERB);
      /* the side street (x 23.4..31): its road from the main road back past the lane, its kerbs */
      floor(mAsphalt, S0.side[0], -16, S0.side[1], S0.road[0], GY_ROAD);
      for (const [xx, f] of [[S0.side[0], 1], [S0.side[1], -1]]) vquadX(mKerb, xx, -16, S0.road[0], GY_ROAD, GY_KERB, f);
      floor(mPave, S0.side[1], 0, S0.side[1] + 40, S0.road[0], GY_KERB);     // (the pavement past the side street: the bus stop's)
      vquadX(mKerb, S0.side[0], LANE.z0, LANE.z1, GY_ROAD, GY_LANE, 1);              // (the lane's mouth, a step down to the side street)
      /* THE ROW: a pier at every party wall to the soffit; over the five-foot way the upper floors' faces (z 5.0) with their
         windows (real: glass, a frame, a curtain or a dark room behind), a concrete ledge over each, a band of breeze blocks
         under the parapet, the parapet; behind it the roof's clay tiles back to the lane */
      for (const U of UNITS) {
        const mat = U.cafe ? mFaces[0] : mFaces[(rr() * mFaces.length) | 0];
        /* the piers */
        boxW(mat, U.x0, (GY_WAY + S0.soffit) / 2, FACE - 0.22, 0.46, S0.soffit - GY_WAY, 0.44, 63 & ~32);
        /* the upper face, its three windows a floor */
        const wins = [-1.55, 0, 1.55].map(o => ({ a0: U.cx + o - 0.55, a1: U.cx + o + 0.55 }));
        for (const [y0, y1] of [[S0.soffit, S0.up1], [S0.up1, S0.up2]]) {
          const wy0 = y0 + 0.95, wy1 = y0 + 2.6;
          wallRun(mat, 'x', FACE + 0.1, 0.2, U.x0, U.x1, y0, y1, wins.map(w => ({ a0: w.a0, a1: w.a1, y0: wy0, y1: wy1 })), { solid: false, sides: 1 });
          for (const w of wins) {
            /* (build 13, R41: a third of the flats over the shops lit at ten at night, where a fifth were) */
            const lit = rr(), back = lit < 0.34 ? mLitCurt[lit < 0.17 ? 0 : 1] : lit < 0.66 ? mDarkCurt : mDarkRoom;
            vquadZ(mPaneOut, FACE + 0.06, w.a0, w.a1, wy0, wy1, 1);
            vquadZ(back, FACE - 0.05, w.a0, w.a1, wy0, wy1, 1);
            boxW(mMould, (w.a0 + w.a1) / 2, (wy0 + wy1) / 2, FACE + 0.085, 0.03, wy1 - wy0, 0.03, 63);       // the casement's mullion
            boxW(mMould, (w.a0 + w.a1) / 2, wy1 + 0.09, FACE + 0.38, w.a1 - w.a0 + 0.5, 0.08, 0.56, 63);     // the ledge over it (its shade)
            boxW(mMould, (w.a0 + w.a1) / 2, wy0 - 0.04, FACE + 0.24, w.a1 - w.a0 + 0.1, 0.06, 0.12, 63);     // the sill
          }
          boxW(mMould, U.cx, y1 - 0.06, FACE + 0.23, 5.2, 0.12, 0.06, 1 | 16 | 32);                          // the floor's band
        }
        /* the breeze-block band and the parapet, its middle stepped up */
        vquadZ(mBreeze, FACE + 0.2, U.x0 + 0.3, U.x1 - 0.3, S0.up2, S0.up2 + 0.42, 1);
        boxW(mat, U.cx, S0.up2 + 0.21, FACE + 0.1, 5.2, 0.42, 0.2, 2 | 16);
        boxW(mat, U.cx, (S0.up2 + 0.42 + S0.top) / 2, FACE + 0.1, 5.2, S0.top - S0.up2 - 0.42, 0.2, 63 & ~32);
        boxW(mat, U.cx, S0.top + 0.25, FACE + 0.1, 1.8, 0.5, 0.2, 63 & ~32);
        boxW(mMould, U.cx, S0.top + 0.03, FACE + 0.12, 5.2, 0.06, 0.26, 63);
        boxW(mat, U.x0, (S0.soffit + S0.top) / 2, FACE + 0.12, 0.3, S0.top - S0.soffit, 0.24, 63 & ~32);   // the pilaster at the party wall
        /* THE SHOP FRONT under it (the café's is its glass, above): a roller shutter down, or a folding grille drawn across a
           dark shop's glass; the board over it */
        if (!U.cafe) {
          const kind = rr(), a = U.x0 + 0.24, b = U.x1 - 0.24;
          if (kind < 0.62) vquadZ(mShutters[(rr() * mShutters.length) | 0], S0.z0, a, b, GY_WAY, 2.85, 1);
          else { vquadZ(mDarkShop, S0.z0 - 0.08, a, b, GY_WAY, 2.85, 1); vquadZ(mPaneOut, S0.z0 - 0.04, a, b, 0.1, 2.85, 1); vquadZ(mGrille, S0.z0 + 0.02, a, b, GY_WAY, 2.6, 1); boxW(mSteel, (a + b) / 2, 2.62, S0.z0 + 0.02, b - a, 0.05, 0.06, 63); }
          boxW(mat, (a + b) / 2, 2.97, S0.z0 + 0.06, b - a, 0.24, 0.12, 1 | 16 | 32);                          // the shutter's box
          vquadZ(mat, S0.z0, a, b, 3.09, S0.soffit, 1);
          if (rr() < 0.85) { boxW(mMould, U.cx, 3.95, FACE + 0.23, 3.6, 0.72, 0.06, 63 & ~1); signZ(mSignRow, FACE + 0.262, U.cx - 1.72, U.cx + 1.72, 3.68, 4.22, 1, SIGNCELL.board((U.k + 7) % 6)); }
        } else {
          /* the café's own board on the soffit's edge over the five-foot way, facing the street */
          boxW(mSteel, U.cx, 3.95, FACE + 0.23, 3.6, 0.72, 0.06, 63 & ~1); vquadZ(mCafeSign, FACE + 0.262, U.cx - 1.72, U.cx + 1.72, 3.62, 4.28, 1, true);
        }
      }
      /* the party walls' faces along the five-foot way between piers and shop fronts (inside a pier's depth), and each shop
         front's side reveal */
      for (const xx of UNITS.map(U => U.x0).concat([XB])) {
        boxW(mFaces[1], xx, (GY_WAY + S0.soffit) / 2, S0.z0 + 0.05, 0.48, S0.soffit - GY_WAY, 0.1, 63 & ~32);
        if (xx === XB) boxW(mFaces[1], xx, (GY_WAY + S0.soffit) / 2, FACE - 0.22, 0.46, S0.soffit - GY_WAY, 0.44, 63 & ~32); }
      /* the roof: clay tiles from behind the parapet up to the ridge and down to the lane */
      const ridge = S0.top + 2.4;
      quad(mRoofTile, [XA, S0.top - 0.2, FACE - 0.2], [XB, S0.top - 0.2, FACE - 0.2], [XB, ridge, -1.6], [XA, ridge, -1.6]);
      quad(mRoofTile, [XA, ridge, -1.6], [XB, ridge, -1.6], [XB, S0.top - 0.6, LANE.z1 + 0.2], [XA, S0.top - 0.6, LANE.z1 + 0.2]);
      /* the row's two ends: its gable at the side street (x 23.4, its windows real), and a taller block closing it at -x */
      wallRun(mFaces[2], 'z', XB + 0.1, 0.2, LANE.z1, FACE, GY_WAY, S0.top, [{ a0: -4, a1: -2.8, y0: 4.4, y1: 6.0 }, { a0: -4, a1: -2.8, y0: 7.9, y1: 9.5 }, { a0: 0.4, a1: 1.6, y0: 4.4, y1: 6.0 }], { solid: false, sides: 1 });
      for (const [a0, y0] of [[-4, 4.4], [-4, 7.9], [0.4, 4.4]]) { vquadX(mDarkRoom, XB + 0.02, a0, a0 + 1.2, y0, y0 + 1.6, 1); vquadX(mPaneOut, XB + 0.18, a0, a0 + 1.2, y0, y0 + 1.6, 1); }
      tri(mFaces[2], [XB + 0.2, S0.top - 0.2, FACE - 0.2], [XB + 0.2, S0.top - 0.6, LANE.z1 + 0.2], [XB + 0.2, ridge, -1.6]);
      boxW(mFaces[3], XA - 15, 9, -3.5, 30, 18, 17, 63 & ~32);
      for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) vquadZ(rr() < 0.2 ? mLitCurt[1] : mDarkRoom, 5.012, XA - 29 + i * 2.05, XA - 28 + i * 2.05, 2 + j * 4, 3.6 + j * 4, 1);
      flush(streetG);
    }
    /* ---------------------------------------------- THE HAWKER CENTRE ACROSS THE ROAD (shut for the night: its fluorescent
       tubes off, the look 'hawker' switching them on toward dawn for ending A): a big open-sided shed on round concrete
       columns, a two-tier roof of profiled metal with a raised clerestory, a low wall and planters round it; along its back
       the stalls, their roller shutters down and their blank boards; inside, fixed round tables with their stools */
    {
      const Hc = HAWKER, rr = rng(52200), y = Hc.y;
      floor(mHawkerFloor, Hc.x0, Hc.z0, Hc.x1, Hc.z1, y);
      vquadZ(mKerb, Hc.z0, Hc.x0, Hc.x1, GY_KERB, y, -1); vquadZ(mKerb, Hc.z1, Hc.x0, Hc.x1, GY_KERB, y, 1);
      vquadX(mKerb, Hc.x0, Hc.z0, Hc.z1, GY_KERB, y, -1); vquadX(mKerb, Hc.x1, Hc.z0, Hc.z1, GY_KERB, y, 1);
      floor(mPave, Hc.x0 - 40, Hc.z0, Hc.x0, Hc.z1 + 4, GY_KERB); floor(mPave, Hc.x1, Hc.z0, Hc.x1 + 40, Hc.z1 + 4, GY_KERB);
      floor(mGrass, Hc.x0 - 40, Hc.z1 + 4, Hc.x1 + 40, 48, GY_KERB);
      /* the columns, a grid 6 m by 5.5 */
      const XS = [], ZS = [Hc.z0 + 0.6, Hc.z0 + 6.2, Hc.z0 + 11.4, Hc.z1 - 0.6];
      for (let x = Hc.x0 + 0.6; x <= Hc.x1 - 0.5; x += 6.8) XS.push(x);
      for (const x of XS) for (const z of ZS) { lathe(mColumn, [[0.26, 0], [0.26, 0.25], [0.22, 0.3], [0.22, Hc.eave - 0.4], [0.3, Hc.eave - 0.15], [0.3, Hc.eave]], x, y, z, 16); }
      /* the roof: the lower tier's two slopes from the eaves up to the clerestory, the clerestory's open sides, its own roof;
         seen from below as profiled sheet on its purlins */
      const zc = (Hc.z0 + Hc.z1) / 2, ex = 1.6, cl = 3.4, X0 = Hc.x0 - ex, X1 = Hc.x1 + ex;
      for (const [za, zb] of [[Hc.z0 - ex, zc - cl], [Hc.z1 + ex, zc + cl]]) {
        const ya = Hc.eave, yb = Hc.ridge - 1.4;
        orientQ(mRoofUnder, [X0, ya, za], [X1, ya, za], [X1, yb, zb], [X0, yb, zb], false);
        orientQ(mRoofTop, [X0, ya + 0.12, za], [X1, ya + 0.12, za], [X1, yb + 0.12, zb], [X0, yb + 0.12, zb], true);
        boxW(mMould, (X0 + X1) / 2, ya - 0.2, za, X1 - X0, 0.4, 0.08, 63);                                         // the fascia
      }
      for (const zz of [zc - cl, zc + cl]) { for (let x = X0; x < X1; x += 2.2) boxW(mColumn, x, Hc.ridge - 0.7, zz, 0.12, 1.4, 0.12, 63); }
      for (const zz of [zc - cl - 0.6, zc + cl + 0.6]) {
        orientQ(mRoofTop, [X0, Hc.ridge, zz], [X1, Hc.ridge, zz], [X1, Hc.ridge + 0.9, zc], [X0, Hc.ridge + 0.9, zc], true);
        orientQ(mRoofUnder, [X0, Hc.ridge - 0.02, zz], [X1, Hc.ridge - 0.02, zz], [X1, Hc.ridge + 0.88, zc], [X0, Hc.ridge + 0.88, zc], false); }
      /* the stalls along the back: a tiled back wall, each stall's front a shutter down and a blank board over it */
      const sz = Hc.z1 - 3.2;
      /* (build 13, R41: each stall's board its name and its number, shut for the night, as a real hawker centre's are: dishes,
         never a brand) */
      /* (R49: each its dish in Chinese and English and its unit number, the sign sheet's boards 18 to 29) */
      let si = 0;
      wallRun(mStallWall, 'x', Hc.z1 - 0.1, 0.2, Hc.x0 + 0.4, Hc.x1 - 0.4, y, 3.4, [], { solid: false, sides: 2 });
      for (let x = Hc.x0 + 1.2; x < Hc.x1 - 2.6; x += 3.0) {
        vquadZ(mShutters[(rr() * 3) | 0], sz, x, x + 2.8, y, y + 2.4, -1);
        boxW(mStallWall, x + 2.9, y + 1.7, sz + (Hc.z1 - sz) / 2, 0.2, 3.4, Hc.z1 - sz, 63 & ~32);
        boxW(mMould, x + 1.4, y + 2.75, sz - 0.05, 2.8, 0.6, 0.1, 63 & ~2);
        signZ(mSignStall, sz - 0.102, x + 0.1, x + 2.7, y + 2.545, y + 2.955, -1, SIGNCELL.board(18 + (si++ % 12)));
      }
      /* (build 13, R41) ITS NAME, on a board under the fascia toward the road: a block's market and food centre (generic) */
      { /* (7.2 m: whole in a phone's frame from the café's window, where 11.2 m ran out of it at both sides; R49: its Chinese beside
           its English, the sign sheet's own board) */
        boxW(mMould, 0, Hc.eave - 0.69, Hc.z0 - ex + 0.02, 7.4, 0.58, 0.08, 63);
        signZ(mSignHawker, Hc.z0 - ex - 0.025, -3.6, 3.6, Hc.eave - 0.94, Hc.eave - 0.44, -1, SIGNCELL.hawker); }
      ceilQ(mRoofUnder, Hc.x0 + 0.4, sz, Hc.x1 - 0.4, Hc.z1 - 0.2, y + 3.4);
      /* the low wall round its front with planters on it */
      for (const [a, b] of [[Hc.x0, -2], [2, Hc.x1]]) boxW(mColumn, (a + b) / 2, y + 0.3, Hc.z0 + 0.15, b - a, 0.6, 0.3, 63 & ~32);
      /* the tubes under the roof (each a lit or unlit batten: the look 'hawker') */
      const tubesOn = [], tubesOff = [];
      for (let x = Hc.x0 + 3.2; x < Hc.x1 - 2; x += 6.8) for (const z of [Hc.z0 + 3.4, Hc.z0 + 8.8, Hc.z0 + 13.8]) {
        boxW(mJoist, x, Hc.eave + 0.4, z, 1.24, 0.05, 0.12, 63);
        tubesOn.push([x, Hc.eave + 0.36, z]); }
      flush(hawkerG);
      /* the tubes themselves, lit and unlit in two meshes the look shows one of */
      const tube = (mat) => { const g = new THREE.Group(); for (const [x, yy, z] of tubesOn) { _rm.makeRotationZ(Math.PI / 2); _rm.setPosition(x, yy, z); geo(mat, new THREE.CylinderGeometry(0.016, 0.016, 1.2, 8, 1, true), _rm); } flush(g); hawkerG.add(g); return g; };
      looked.push({ q: tube(mTubeOn), look: 'hawker', on: true }); looked.push({ q: tube(mTubeOff), look: 'hawker', on: false });
      things.hawkerTubes = tubesOn;
      /* THE TABLES: fixed round tops on pedestals, four stools each on their own posts (made here: turned) */
      const tset = new THREE.Group(); hawkerG.add(tset);
      lathe(mTableTop, [[0, 0.74], [0.42, 0.74], [0.44, 0.73], [0.44, 0.71], [0.42, 0.7], [0, 0.7]], 0, 0, 0, 28);
      lathe(mPedestal, [[0.05, 0], [0.05, 0.7], [0.0, 0.7]], 0, 0, 0, 10);
      lathe(mPedestal, [[0.0, 0.0], [0.14, 0.0], [0.14, 0.02], [0.0, 0.02]], 0, 0, 0, 16);
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4, sx = Math.cos(a) * 0.62, sz2 = Math.sin(a) * 0.62;
        lathe(mStoolTop, [[0, 0.46], [0.15, 0.46], [0.16, 0.45], [0.16, 0.43], [0.15, 0.42], [0, 0.42]], sx, 0, sz2, 20);
        lathe(mPedestal, [[0.03, 0], [0.03, 0.42], [0, 0.42]], sx, 0, sz2, 8); }
      flush(tset); tset.visible = false;
      const insts = []; for (let x = Hc.x0 + 2.8; x < Hc.x1 - 2; x += 3.4) for (let z = Hc.z0 + 2.2; z < sz - 1.4; z += 2.6) insts.push([x + (rr() - 0.5) * 0.2, z + (rr() - 0.5) * 0.2, rr() * 1.6]);
      for (const mesh of tset.children) { const im = new THREE.InstancedMesh(mesh.geometry, mesh.material, insts.length);
        insts.forEach(([x, z, r], i) => { _rq.setFromAxisAngle(_ry, r); _rm.compose(_rv.set(x, y, z), _rq, _rs); im.setMatrixAt(i, _rm); });
        im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); hawkerG.add(im); owned.push(im); }
    }
    /* ---------------------------------------------- THE ROW OPPOSITE either side of the hawker centre (x -60..-24, 24..60:
       three-storey blocks with real depth, their shops shut, their windows real), the housing blocks behind the hawker
       centre and past the bus stop (twelve storeys: their corridors' rails, their windows a few lit), the bus stop's side
       of the road past the side street (its pavement, its grass, its trees) */
    {
      const rr = rng(52300), Z = HAWKER.z0;
      for (const [xa, xb] of [[-62, -25], [25, 62]]) {
        for (let x = xa; x < xb - 0.5; x += 5.5) { const mat = mFaces[(rr() * mFaces.length) | 0], w = Math.min(5.5, xb - x);
          boxW(mat, x + w / 2, 5.4, Z + 7, w, 11.4, 14, 1 | 2 | 4 | 8 | 16);
          vquadZ(mShutters[(rr() * mShutters.length) | 0], Z - 0.012, x + 0.3, x + w - 0.3, GY_KERB, 2.8, -1);
          boxW(mMould, x + w / 2, 3.4, Z - 0.3, w, 0.12, 0.6, 63);
          for (const yy of [4.4, 7.9]) for (const o of [0.25, 0.62]) { const wa = x + w * o - 0.55;
            vquadZ(rr() < 0.32 ? mLitCurt[0] : mDarkRoom, Z - 0.014, wa, wa + 1.1, yy, yy + 1.6, -1);
            vquadZ(mPaneOut, Z - 0.06, wa, wa + 1.1, yy, yy + 1.6, -1);
            boxW(mMould, wa + 0.55, yy + 1.72, Z - 0.25, 1.5, 0.07, 0.5, 63); } } }
      /* (build 13, R41) THE ROW OPPOSITE'S SHOP BOARDS over their shutters, on the ledge's face: the shops of a Singapore
         neighbourhood (generic words, no brand: v9.3), one in four lit for the night (its sign box left on) */
      { /* (R49: each in Chinese and English, the sign sheet's boards 6 to 17 in the old order: the minimart, the pharmacy and the
           laundromat lit for the night) */
        const LIT = new Set([0, 5, 7]);
        let n = 0;
        for (const [xa, xb] of [[-62, -25], [25, 62]]) for (let x = xa; x < xb - 0.5; x += 5.5) { const w = Math.min(5.5, xb - x);
          if (w < 3) continue; const i = (n++ * 5 + 3) % 12, h = (w - 1) / 6.4;
          signZ(LIT.has(i) ? mSignLit : mSignRow, Z - 0.61, x + 0.5, x + w - 0.5, 3.8 - h / 2, 3.8 + h / 2, -1, SIGNCELL.board(6 + i)); } }
      /* the housing blocks: a slab of twelve storeys, its corridors' parapets in bands, the flats' windows behind */
      /* (a block's corridor side: each storey a corridor behind its parapet, the flats' windows over the parapet in their
         frames, a few lit: each window a framed picture of its curtain, set back behind the parapet's line) */
      /* (R49: a Singapore housing board block as one is seen at night: its ground floor open on its pillars (the void deck), lit;
         each corridor's ceiling lights left on all night, a row of white strips behind every parapet; its number painted big
         near its top at both ends of its face and on each end wall. None of these draws a random number: the windows' pattern
         (rr) is the one it was) */
      const mVoid = B({ color: 0x0b0d10 }), mCorrLit = B({ color: 0xe8eef4 });
      const numMat = (txt) => { const [c, x] = wCanvas(256, 256); x.clearRect(0, 0, 256, 256); x.fillStyle = '#2a2c30'; x.font = 'bold 190px Arial, Helvetica, sans-serif';
        x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 128, 136);
        const m = M({ map: tex(done(THREE, c, false)), roughness: 0.9, transparent: true, alphaTest: 0.5, depthWrite: true }); m.color.multiplyScalar(0.4); return m; };
      const slab = (x0, x1, z0, z1, face, f, n, num) => {
        const H = n * 2.9 + 1.6;
        /* (R49's code read: the top storey's corridor and windows reached 0.7 m over the roof at H; the block now stands to its
           roof storey, H + 2.7, a plain wall over the last corridor where its number is painted) */
        boxW(mHdb, (x0 + x1) / 2, (H + 3.0) / 2 - 0.3, (z0 + z1) / 2, x1 - x0, H + 3.0, z1 - z0, 63 & ~32);
        for (let k = 1; k <= n; k++) { const yy = k * 2.9 - 0.6;
          boxW(mHdbBand, (x0 + x1) / 2, yy + 0.5, face + f * 1.4, x1 - x0, 1.0, 0.14, 63);
          vquadZ(mDarkRoom, face + f * 0.02, x0 + 0.3, x1 - 0.3, yy + 1.0, yy + 2.6, f);
          /* (build 13, R41: two in five of the flats lit at ten at night, where one in five were) */
          for (let x = x0 + 1.0; x < x1 - 1.6; x += 2.6) { const q = rr(); vquadZ(q < 0.4 ? mLitWin[q < 0.24 ? 0 : 1] : mDarkWin, face + f * 0.04, x, x + 1.2, yy + 1.15, yy + 2.15, f, true); }
          for (let x = x0 + 1.9; x < x1 - 1.0; x += 3.9) vquadZ(mCorrLit, face + f * 1.2, x, x + 0.62, yy + 2.47, yy + 2.53, f); }
        /* the void deck: the ground floor's dark open space behind its pillars, its tubes on */
        vquadZ(mVoid, face + f * 0.03, x0 + 0.3, x1 - 0.3, -0.3, 2.25, f);
        for (let x = x0 + 0.9; x < x1 - 0.5; x += 6.2) boxW(mHdb, x, 0.98, face + f * 1.15, 0.5, 2.56, 0.5, 63 & ~32);
        for (let x = x0 + 3.6; x < x1 - 2.0; x += 6.2) vquadZ(mCorrLit, face + f * 0.6, x, x + 1.1, 2.12, 2.17, f);
        /* its number, on the roof storey's wall at both ends of its face and on each end wall */
        const mN = numMat(num), y0 = H + 0.45, y1 = H + 2.6, hw = (y1 - y0) / 2;
        for (const xc of [x0 + 2.4, x1 - 2.4]) vquadZ(mN, face + f * 0.02, xc - hw, xc + hw, y0, y1, f, true);
        for (const [xx, g] of [[x0 - 0.02, -1], [x1 + 0.02, 1]]) vquadX(mN, xx, (z0 + z1) / 2 - hw, (z0 + z1) / 2 + hw, y0, y1, g, true);
      };
      slab(-40, 40, 66, 78, 66, -1, 10, '44');
      slab(38, 70, -46, -34, -34, 1, 10, '51');
      /* past the side street: the grass behind the pavement */
      floor(mGrass, STREET.side[1], -28, STREET.side[1] + 40, 0, GY_KERB + 0.01);
      vquadZ(mKerb, 0, STREET.side[1], STREET.side[1] + 40, GY_KERB, GY_KERB + 0.12, 1);
      flush(streetG);
      /* trees: two angsanas on the grass by the bus stop, three along the far pavement (the game's own: WORLD_REUSE) */
      many('w4angsana', [{ x: 33.5, y: GY_KERB, z: -4.5, ry: 1.1, s: 0.9 }, { x: 45.5, y: GY_KERB, z: -6.0, ry: 2.6, s: 1.0 },
        { x: -32, y: GY_KERB, z: 14.0, ry: 0.4, s: 0.85 }, { x: 31, y: GY_KERB, z: 14.0, ry: 2.0, s: 0.95 }, { x: 56, y: GY_KERB, z: 14.0, ry: 4.0, s: 0.9 },
        /* (build 13, R41: three more along the far pavement, clear of the view across to the hawker centre and the station) */
        { x: -19.5, y: GY_KERB, z: 14.1, ry: 5.1, s: 0.8 }, { x: -50, y: GY_KERB, z: 14.0, ry: 1.7, s: 0.9 }, { x: 70, y: GY_KERB, z: 14.0, ry: 3.2, s: 0.85 }], streetG, 0.03,
        (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) mt.color.multiplyScalar(0.42); });
    }
    /* ---------------------------------------------- THE STREET LAMPS (made here: a tall grey pole, its curved arm, an LED
       head over the road), on the far pavement and by the bus stop; the junction's older lamp, sodium */
    const LAMPS = [{ x: -30, z: 13.0, f: -1, kind: 'led' }, { x: -4, z: 13.0, f: -1, kind: 'led' }, { x: 22, z: 13.0, f: -1, kind: 'led' }, { x: 48, z: 13.0, f: -1, kind: 'led' },
      { x: 30.6, z: 5.2, f: 1, kind: 'sodium' }, { x: 41.5, z: 5.25, f: 1, kind: 'led' },
      /* (build 13, R41: two more on the café's side of the road, on its kerb, their arms out over the road) */
      { x: -17.0, z: 5.52, f: 1, kind: 'led' }, { x: 11.0, z: 5.52, f: 1, kind: 'led' }];
    {
      for (const L of LAMPS) {
        const y0 = GY_KERB, H = 9.0;
        lathe(mPipe, [[0.14, 0], [0.14, 0.5], [0.1, 0.6], [0.075, H - 0.3], [0.06, H]], L.x, y0, L.z, 10);
        const pts = []; for (let i = 0; i <= 6; i++) { const a = i / 6; pts.push([L.x, y0 + H - 0.2 + Math.sin(a * Math.PI / 2) * 0.5, L.z + L.f * a * 1.9]); }
        for (let i = 0; i < pts.length - 1; i++) bar(mPipe, pts[i], pts[i + 1], 0.045, 8);
        const hx = L.x, hz = L.z + L.f * 2.1, hy = y0 + H + 0.25;
        rbox(L.kind === 'led' ? mPipe : mMeter, hx, hy, hz, 0.34, 0.1, 0.62, 0.03);
        boxW(L.kind === 'led' ? mTubeOn : mBulbOn, hx, hy - 0.052, hz, 0.24, 0.003, 0.46, 32);
        L.head = [hx, hy - 0.06, hz];
      }
      flush(streetG);
    }
    /* (R49) THE ROAD'S NAME, as Singapore names its roads at a corner: Sims Avenue, the road Aljunied station stands over, its
       shophouses along its south side as the café's row is; white on green (LTA's plate since the early 2000s: Wikipedia, "Road
       signs in Singapore"), on a grey pole, at the side street's corner on the café's kerb and across the road by the hawker
       centre's front, each plate read from both sides */
    { const [c, x] = wCanvas(256, 64); x.fillStyle = '#0e6a45'; x.fillRect(0, 0, 256, 64); x.strokeStyle = '#e6efe9'; x.lineWidth = 3; x.strokeRect(5, 5, 246, 54);
      x.fillStyle = '#f2f6f2'; x.font = 'bold 34px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Sims Ave', 128, 35);
      const mRoad = M({ map: tex(done(THREE, c, false)), roughness: 0.55 }); mRoad.color.multiplyScalar(0.62);
      for (const [px, pz] of [[22.75, 5.52], [-12.6, 12.85]]) {
        bar(mPipe, [px, GY_KERB, pz], [px, GY_KERB + 2.86, pz], 0.03, 8);
        boxW(mPipe, px, GY_KERB + 2.56, pz, 1.16, 0.32, 0.026, 4 | 8 | 16 | 32);
        for (const f of [-1, 1]) vquadZ(mRoad, pz + f * 0.016, px - 0.56, px + 0.56, GY_KERB + 2.42, GY_KERB + 2.70, f, true); }
      flush(streetG); }
    /* ---------------------------------------------- THE BUS STOP (ending D): THINGS' shelter (w52busstop, its route panel
       blank: no operator's name, v9.3), open to the road; the stop's pole of the same grey */
    place('busstop', WK.busstop, BUS.x, BUS.y, BUS.z, 0, { parent: streetG, solid: [4.2, 1.7, 2.8] });
    /* (build 13, R41) THE STOP'S POLE at the kerb before the shelter, its sign on both faces along the road: the stop's
       number and the words, no operator's mark (v9.3) */
    { const [c, x] = wCanvas(128, 160); x.fillStyle = '#f2f2ee'; x.fillRect(0, 0, 128, 160); x.fillStyle = '#1e2a36'; x.fillRect(6, 6, 116, 60);
      x.fillStyle = '#f2f2ee'; x.font = 'bold 26px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('BUS', 64, 24); x.fillText('STOP', 64, 50);
      x.fillStyle = '#1e2a36'; x.font = 'bold 34px Arial, Helvetica, sans-serif'; x.fillText('81011', 64, 108); x.font = 'bold 17px Arial, Helvetica, sans-serif'; x.fillText('Aft Aljunied Stn', 64, 140);
      const mSign = M({ map: tex(done(THREE, c, false)), roughness: 0.6 }); mSign.color.multiplyScalar(0.5);
      const px = BUS.x - 2.6, pz = STREET.kerb - 0.35;
      bar(mPipe, [px, GY_KERB, pz], [px, GY_KERB + 2.75, pz], 0.035, 8);
      boxW(mPipe, px, GY_KERB + 2.27, pz, 0.025, 0.66, 0.52, 63);
      for (const f of [-1, 1]) vquadX(mSign, px + f * 0.014, pz - 0.25, pz + 0.25, GY_KERB + 1.96, GY_KERB + 2.58, f, true);
      flush(streetG); }

    /* ================================================================ THE MRT BEHIND THE HAWKER CENTRE (build 13, R41: "the
       outside environment of the cafe, the mrt station and surrounding areas are incomplete and not fully built, it needs to
       be improved much more"; his option A, R47): an elevated line along the road behind the hawker centre (x -170..170, its
       middle at z 45.5) on piers every 30 m; its station behind the hawker centre (x -40..50: two side platforms with their
       half-height screen doors under a long curved roof, lit for the night, its name on a board under the eave toward the
       road: R49, a real station's, ALJUNIED, EW9 on the East West Line, an elevated station of just this kind (an island platform
       under a segmented roof, half-height screen doors), in English, Chinese and Tamil with its line's code, no operator's or
       network's mark, v9.3); its trains (THINGS: w52mrtlead and w52mrtmid, Meshy's,
       six cars a train, their windows lit) on a timetable that is a pure function of its clock (trainsAt).
       THE HEIGHT IS THE SIGHT LINE. From the café's glass (the eye 1.6 m up at z 2.5) over the front edge of the hawker
       centre's clerestory (8.6 m at z 21) the line of sight is 17.1 m up over the near track: the rails stand at 16 m (a
       station three storeys over the street, its concourse under the platforms), so a train's lit windows (17.9 to 18.8) and
       the station's lit roof (21.6 to 24) clear the hawker centre's roof, and the viaduct's body stays behind it, as across a
       real road */
    const MRT = { z: 45.5, rail: 16.0, x0: -170, x1: 170, s0: -40, s1: 50, xs: 5, tz: [40.25, 50.75] };
    const mrtG = new THREE.Group(); mrtG.name = 'the MRT'; world.add(mrtG);
    {
      /* (an ISLAND platform between the two tracks, the tracks on the outside: photographed from the café's glass, a side
         platform toward the road hid the train behind it completely (the eye looks up at the station from below, and the
         near platform's edge, 17 m up at z 38, stood over a train's windows at z 44); on the outside, the near train runs
         along the station's front edge over a low parapet, its windows in full view above the hawker centre's roof) */
      const Z = MRT.z, R = MRT.rail, DT = R - 0.22, GB = DT - 2.1, PT = R + 1.05, EV = R + 5.6, CR = R + 8.0, RW = 8.8, HW = 4.0, OW = 7.0;
      const mVia = M({ map: wPic(wWeather('#cfcbc2', 52500), 3.0, 3.0), roughness: 0.9 });
      const mViaUnder = M({ map: wPic(wWeather('#a29e96', 52501), 3.0, 3.0), roughness: 0.95 });
      const mRailM = M({ color: 0x74767a, roughness: 0.35, metalness: 0.55 });
      const mStRoof = M({ map: wPic(wShutter([172, 176, 180], 52502), 0.4, 1.6), roughness: 0.5, metalness: 0.3 });
      const mStClad = M({ map: wPic(wPaint('#dfe1e3', 52503, 80, 0.03), 1.2, 1.2), roughness: 0.6 });
      const mStSteel = M({ color: 0xb4b8bc, roughness: 0.45, metalness: 0.5 });
      for (const m of [mVia, mViaUnder, mRailM, mStRoof, mStClad, mStSteel]) m.color.multiplyScalar(0.42);
      /* lit for the night: painted, unlit (never a light: v9.4) */
      const mStCeil = B({ map: wPic(wTiles(256, 256, 1, 4, [212, 216, 220], '#8a8e94', 52504, 0.03, 4), 1.2, 1.2), color: 0x868c94 });
      const mStLamp = B({ color: 0xf4f8ff });
      const mPlat = B({ map: wPic(wTiles(256, 256, 4, 4, [186, 184, 178], '#7a7872', 52505, 0.05, 8), 0.6, 0.6), color: 0x8e9092 });
      const mTactile = B({ color: 0x9a8a34 });
      const mPsd = M({ color: 0xa8c0d8, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
      const mConcourse = B({ map: wPic((() => { const [c, x] = wCanvas(128, 64), r = rng(52506); x.fillStyle = '#30343a'; x.fillRect(0, 0, 128, 64);
        for (let i = 0; i < 4; i++) { const k = 0.7 + r() * 0.3; x.fillStyle = `rgb(${(214 * k) | 0},${(222 * k) | 0},${(230 * k) | 0})`; x.fillRect(i * 32 + 3, 5, 26, 54); }
        return c; })(), 3.2, 3.6), color: 0x8a9098 });
      /* (the station's name: R49, a real station's, Aljunied, its board on the sign sheet: mSignStation, signZ below) */
      /* THE GROUND under it: the grass behind the hawker centre on to the housing blocks, and either side past the row opposite */
      floor(mGrass, HAWKER.x0 - 40, 48, HAWKER.x1 + 40, 66, GY_KERB);
      floor(mGrass, MRT.x0 - 5, HAWKER.z0, HAWKER.x0 - 40, 66, GY_KERB);
      floor(mGrass, HAWKER.x1 + 40, HAWKER.z0, MRT.x1 + 5, 66, GY_KERB);
      /* THE VIADUCT either side of the station: a box girder under a deck slab (the two tracks 10.5 m apart, as they run through
         the station), its parapets; a pier every 30 m (a round-cornered column, its crosshead); the rails on their plinths the
         whole length */
      const span = (a, b) => {
        const cx = (a + b) / 2, L = b - a;
        boxW(mVia, cx, DT - 0.175, Z, L, 0.35, 2 * OW + 0.3, 1 | 2 | 16);
        boxW(mViaUnder, cx, DT - 0.35, Z, L, 0.0, 2 * OW + 0.3, 32);
        boxW(mVia, cx, (GB + DT - 0.35) / 2, Z, L, DT - 0.35 - GB, 9.0, 1 | 2);
        boxW(mViaUnder, cx, GB, Z, L, 0.0, 9.0, 32);
        for (const s of [-1, 1]) boxW(mVia, cx, DT + 0.5, Z + s * (OW + 0.05), L, 1.0, 0.2, 1 | 2 | 16);
      };
      span(MRT.x0, MRT.s0); span(MRT.s1, MRT.x1);
      const pier = (x) => {
        rbox(mVia, x, (GY_KERB + GB - 1.4) / 2, Z, 1.8, GB - 1.4 - GY_KERB, 2.6, 0.3);
        boxW(mVia, x, GB - 0.7, Z, 2.0, 1.4, 10.4, 63 & ~16);
      };
      for (let x = MRT.s0 - 14; x > MRT.x0; x -= 30) pier(x);
      for (let x = MRT.s1 + 14; x < MRT.x1; x += 30) pier(x);
      for (const tz of MRT.tz) for (const s of [-0.7175, 0.7175]) {
        boxW(mVia, (MRT.x0 + MRT.x1) / 2, DT + 0.03, tz + s, MRT.x1 - MRT.x0, 0.06, 0.42, 1 | 2 | 16);
        boxW(mRailM, (MRT.x0 + MRT.x1) / 2, (DT + 0.06 + R) / 2, tz + s, MRT.x1 - MRT.x0, R - DT - 0.06, 0.07, 1 | 2 | 16);
      }
      /* THE STATION: the tracks' beds on either side of its island platform, their low parapets on the outside; under them its
         concourse (a clad box, its windows lit) on columns; the platform's top (lit), its body, the yellow strip along each
         edge, its half-height screen doors along both (a post every 2 m, glass between, a rail along their top) */
      const S0 = MRT.s0, S1 = MRT.s1, SC = (S0 + S1) / 2, SL = S1 - S0;
      for (const s of [-1, 1]) { boxW(mVia, SC, DT - 0.5, Z + s * (HW + OW) / 2, SL, 1.0, OW - HW, 16);
        boxW(mVia, SC, DT + 0.5, Z + s * (OW + 0.05), SL, 1.0, 0.2, 1 | 2 | 16);
        boxW(mVia, SC, DT - 0.5, Z + s * (OW + 0.15), SL, 1.0, 0.0, s > 0 ? 1 : 2); }
      boxW(mViaUnder, SC, DT - 1.0, Z, SL, 0.0, 2 * OW + 0.3, 32);
      const CY0 = 7.5, CY1 = DT - 1.0;
      boxW(mStClad, SC, (CY0 + CY1) / 2, Z, SL - 16, CY1 - CY0, 14, 1 | 2 | 4 | 8 | 32);
      for (const s of [-1, 1]) vquadZ(mConcourse, Z + s * 7.012, S0 + 9, S1 - 9, CY0 + 2.2, CY0 + 5.8, s);
      for (let x = S0 + 4; x <= S1 - 4 + 1e-6; x += 12) for (const s of [-1, 1]) rbox(mVia, x, (GY_KERB + CY0) / 2, Z + s * 5.5, 1.0, CY0 - GY_KERB, 1.0, 0.15);
      boxW(mPlat, SC, PT, Z, SL, 0.0, 2 * HW, 16);
      boxW(mStClad, SC, PT - 0.6, Z, SL, 1.2, 2 * HW, 1 | 2 | 4 | 8);
      for (const s of [-1, 1]) {
        const ze = Z + s * HW;
        boxW(mTactile, SC, PT + 0.003, ze - s * 0.45, SL, 0.0, 0.3, 16);
        for (let x = S0 + 1; x <= S1 - 1 + 1e-6; x += 2) boxW(mStSteel, x, PT + 0.78, ze - s * 0.12, 0.08, 1.56, 0.14, 63 & ~32);
        vquadZ(mPsd, ze - s * 0.12, S0 + 1, S1 - 1, PT, PT + 1.5, s);
        boxW(mStSteel, SC, PT + 1.56, ze - s * 0.12, SL - 2, 0.08, 0.16, 63);
      }
      /* THE ROOF: a long barrel from eave to eave (z +-8.8 of the middle, over both tracks), its top in profiled sheet, its
         underside lit, its two ends open; its columns in two rows on the platform; its fascias; the lamps hung in lines
         over the platform and over each track's edge */
      const yAt = (dz) => EV + (CR - EV) * (1 - (dz / RW) * (dz / RW)), N = 12, X0 = S0 - 2, X1 = S1 + 2;
      for (let i = 0; i < N; i++) {
        const za = -RW + 2 * RW * i / N, zb = -RW + 2 * RW * (i + 1) / N, ya = yAt(za), yb = yAt(zb);
        orientQ(mStRoof, [X0, ya + 0.14, Z + za], [X1, ya + 0.14, Z + za], [X1, yb + 0.14, Z + zb], [X0, yb + 0.14, Z + zb], true);
        orientQ(mStCeil, [X0, ya, Z + za], [X1, ya, Z + za], [X1, yb, Z + zb], [X0, yb, Z + zb], false);
        quad(mStClad, [X0, ya, Z + za], [X0, yb, Z + zb], [X0, yb + 0.14, Z + zb], [X0, ya + 0.14, Z + za]);
        quad(mStClad, [X1, yb, Z + zb], [X1, ya, Z + za], [X1, ya + 0.14, Z + za], [X1, yb + 0.14, Z + zb]);
      }
      for (const s of [-1, 1]) {
        boxW(mStClad, (X0 + X1) / 2, EV - 0.3, Z + s * (RW + 0.05), X1 - X0, 0.6, 0.1, 63);
        for (let x = S0 + 2; x <= S1 - 2 + 1e-6; x += 9) bar(mStSteel, [x, PT, Z + s * 2.4], [x, yAt(2.4), Z + s * 2.4], 0.16, 8);
        for (const dz of [1.3, 3.2, 6.4]) boxW(mStLamp, SC, yAt(dz) - 0.35, Z + s * dz, SL - 4, 0.05, 0.16, 1 | 2 | 32);
      }
      /* its name, on a board hung under the eave toward the road (12 m, over the café's own line: whole in ending A's last
         frame on a phone, where 16 m over the station's middle ran out of it) */
      boxW(mStClad, 0, EV - 1.15, Z - RW - 0.12, 12.6, 1.6, 0.14, 63);
      signZ(mSignStation, Z - RW - 0.195, -6, 6, EV - 1.81, EV - 0.5, -1, SIGNCELL.station);
      /* the lift and stair towers near its two ends, behind the near track (clear of the viaduct and of the row opposite's
         backs at z 30.5), down to the street, their windows lit */
      for (const x of [S0 + 3, S1 - 3]) { rbox(mStClad, x, (GY_KERB + PT + 3) / 2, Z - 11, 6, PT + 3.3 - GY_KERB, 7, 0.12);
        vquadZ(mConcourse, Z - 14.512, x - 2.2, x + 2.2, 1.0, PT + 2.4, -1); }
      flush(mrtG);
      /* the platform's light on its floor, and on the tracks' beds either side */
      pool(SC, PT + 0.012, Z, SL - 2, 2 * HW - 0.4, 0xe4ecff, 0.3, { map: rectTex, look: 'mrt', parent: mrtG });
      for (const s of [-1, 1]) pool(SC, DT + 0.07, Z + s * (HW + OW) / 2, SL - 4, OW - HW, 0xc8d4e8, 0.16, { map: rectTex, look: 'mrt', parent: mrtG });
    }
    /* THE TRAINS: two, one on each track, six cars each (a cab car at each end, four between), laid along their group's x with
       their front to +x; the one on the far track turned half round (it runs toward -x). Each car its own model (stand():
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
      const tg = new THREE.Group(); tg.name = 'a train'; tg.position.set(MRT.xs, MRT.rail, MRT.tz[Tn.track]); tg.rotation.y = Tn.d > 0 ? 0 : Math.PI;
      tg.visible = false; mrtG.add(tg); Tn.g = tg;
      let at = CARS.reduce((a, k) => a + CARLEN[k], 0) / 2;
      CARS.forEach((key, i) => { const L = CARLEN[key], x = at - L / 2; at -= L;
        const end = i === 0 ? 'head' : i === CARS.length - 1 ? 'tail' : null;
        stand(WK[key], x, 0, 0, key === 'mrtlead' && i === 0 ? Math.PI : 0, { parent: tg, done: (m) => carDress(m, key, end, Tn) }); });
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
      for (const Tn of TRAINS) { const x = trainT == null ? null : trainX(Tn, trainT);
        Tn.g.visible = x != null; if (x != null) Tn.g.position.x = x; }
      for (const C of carMats) { if (!C.Tn.g.visible) continue; C.g.getWorldPosition(_mrtV);
        /* (0.06 out on the viaduct to 0.2 under the roof: photographed, 0.32 drew the body as bright as its lit windows) */
        const inside = Math.min(_mrtV.x - (MRT.s0 - 6), (MRT.s1 + 6) - _mrtV.x), k = 0.06 + 0.14 * Math.max(0, Math.min(1, inside / 6));
        if (Math.abs(C.mt.emissive.r - k) > 0.002) C.mt.emissive.setScalar(k); }
    }
    /* THE SOUNDS THE TIMETABLE ASKS FOR between two times (a train heard from 13 s before it stops, and as it pulls out),
       each with the side it comes from or goes to: the play cues them (c_play.js mrtTick) */
    function trainCues(t0, t1) {
      const out = []; if (!(t1 > t0)) return out;
      for (const Tn of TRAINS) for (const [off, arrive] of [[-13, true], [TT.dwell - 0.3, false]]) {
        const e0 = Tn.stopAt + off; let e = e0 + Math.ceil((t0 - e0) / TT.period) * TT.period; if (e <= t0) e += TT.period;
        for (; e <= t1; e += TT.period) out.push({ arrive, d: Tn.d, x: arrive ? MRT.xs - Tn.d * 60 : MRT.xs + Tn.d * 40, z: MRT.tz[Tn.track] });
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
       WHERE: two walking the far pavement under the row opposite's ledges, one each way (Mr Koh, Mala); one (Jun) coming along the café's side
       from beyond the bus stop, over the side street's mouth and down the five-foot way past the café's glass, and on past
       the row's end; one (Ravi) waiting at the bus stop; four on the station's platform behind its screen doors; and at first light
       (ending A, the hawker centre's tubes on) two at its stalls. The same body twice is never near itself: a platform's
       figure is 17 m up and 45 m off */
    const XT = { list: [], clipOf: {}, t: null };
    const XBODY = { koh: ['p5koh', 'p5kohm'], ravi: ['p4ravi', 'p4ravim'], mala: ['p4mala', 'p4malam'], jun: ['p5jun', 'p5junm'] };
    const XPT = 16.0 + 1.05;                                   // (the station's platform top: MRT.rail + 1.05, b_world.js's PT)
    const XWAYS = {
      /* (the five-foot way walker's way: from the pavement past the bus stop (behind its shelter), over the side street's mouth
         on the kerb's line clear of the gable's end, up onto the five-foot way, along it 0.9 m off the café's glass, out past
         the row's end onto the pavement before the tall block) */
      way: [[64, 1.6], [33.2, 1.6], [31.6, 4.6], [23.2, 5.3], [21.2, 4.1], [-37.8, 4.1], [-39.6, 5.3], [-66, 5.3]]
    };
    const XROLES = [
      /* (the nearest role goes to Jun, the one body made in shoes (the others were made barefoot for their homes): the five-foot
         way, which the opening sees from a few metres and the play through the glass, photographed; the barefoot ones stand or
         walk where no foot is read: the bus stop, seen only from across the road, and the far pavement) */
      { who: 'koh', kind: 'walk', path: [[-66, 15.25], [66, 15.25]], phase: 12, gap: 34, parent: streetG },
      { who: 'mala', kind: 'walk', path: [[66, 14.85], [-66, 14.85]], phase: 71, gap: 26, parent: streetG },
      { who: 'jun', kind: 'walk', path: XWAYS.way, phase: 18, gap: 38, parent: streetG },
      /* (in front of the shelter's bench under its roof, looking up the road for her bus: at z 3.7 the shelter's back panel hid all
         of her but her feet, photographed) */
      { who: 'ravi', kind: 'stand', x: 39.4, y: GY_KERB, z: 4.95, ry: -1.2, phase: 2.0, parent: streetG },
      { who: 'koh', kind: 'stand', x: -9.0, y: XPT, z: 42.55, ry: Math.PI, phase: 0.7, parent: mrtG },
      { who: 'jun', kind: 'stand', x: -2.4, y: XPT, z: 42.7, ry: Math.PI - 0.3, phase: 3.1, parent: mrtG },
      { who: 'ravi', kind: 'stand', x: 3.6, y: XPT, z: 42.6, ry: Math.PI + 0.2, phase: 5.3, parent: mrtG },
      { who: 'mala', kind: 'stand', x: 9.4, y: XPT, z: 42.8, ry: Math.PI, phase: 1.6, parent: mrtG },
      /* (at first light the two at the stalls are bodies not otherwise in ending A's window: Mr Koh walks past across the road there,
         Jun along the five-foot way under it) */
      { who: 'mala', kind: 'stand', x: -3.4, y: HAWKER.y, z: 29.35, ry: 0, phase: 4.2, when: 'dawn', parent: hawkerG },
      { who: 'ravi', kind: 'stand', x: -18.4, y: HAWKER.y, z: 29.4, ry: 0.15, phase: 0.4, when: 'dawn', parent: hawkerG }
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
      const dawn = lightK('hawker') > 0.5;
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
      /* THE STREET THROUGH THE GLASS: the lamps' white and the junction's sodium laid on the floor inside in the panes'
         shapes, and the café's own warmth thrown out across the five-foot way */
      for (const [x0, x1] of [[CAFE_IN.x0 + 0.1, -0.7], [-0.6, DOOR_FRONT.x0 - 0.05], [DOOR_FRONT.x0 + 0.05, DOOR_FRONT.x1 - 0.05]])
        pool((x0 + x1) / 2, 0.003, FZ - 0.75, x1 - x0, 1.4, 0xb8c8e0, 0.07, { map: rectTex, look: 'street' });
      pool(-1.0, 0.0035, FZ - 1.6, 3.2, 1.6, 0xffa050, 0.035, { look: 'sodium' });
      pool(0, GY_WAY + 0.004, (STREET.z0 + STREET.way) / 2, 5.0, 1.9, 0xffb878, 0.14, { look: 'counter' });
      /* the street lamps: their glows and their pools on the road and the pavements */
      for (const L of LAMPS) { const [hx, hy, hz] = L.head, col = L.kind === 'led' ? 0xe8f0ff : 0xffa040;
        glow(hx, hy, hz, 1.4, col, 0.85, L.kind === 'led' ? 'street' : 'sodium', streetG);
        pool(hx, GY_ROAD + 0.006, hz, 10, 10, L.kind === 'led' ? 0xc8d8f0 : 0xff9030, 0.26, { look: L.kind === 'led' ? 'street' : 'sodium', parent: streetG }); }
      /* the hawker centre's tubes' light on its floor and its tables (toward dawn: the look 'hawker') */
      for (const [x, , z] of things.hawkerTubes) pool(x, HAWKER.y + 0.004, z, 4.5, 3.4, 0xe8f2ff, 0.18, { look: 'hawker', parent: hawkerG });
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
      CAFE:   { counter: 1, seat: 1, till: 1, street: 1, sodium: 1, hawker: 0, lane: 1, thai: 0 },
      STREET: { counter: 1, seat: 1, till: 1, street: 1, sodium: 1, hawker: 0, lane: 1, thai: 0 },
      LANE:   { counter: 1, seat: 1, till: 1, street: 1, sodium: 1, hawker: 0, lane: 1, thai: 0 },
      THAI:   { counter: 0, seat: 0, till: 0, street: 0, sodium: 0, hawker: 0, lane: 0, thai: 1 },
      FIRST:  { counter: 1, seat: 0.6, till: 1, street: 0.35, sodium: 0.3, hawker: 1, lane: 0.6, thai: 0 }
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
      thaiG.visible = thai; cafeG.visible = streetG.visible = hawkerG.visible = mrtG.visible = !thai;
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
      else if (where === 'top') { a.position.set(SHELF.x + 0.005, SET.shelfTop, -4.81); a.rotation.set(0, Math.PI / 2, 0); }
      else { a.position.set(SHELF.x + 0.005, SET.shelfLow, -4.62); a.rotation.set(0, Math.PI / 2, 0); } }
    /* the napkin with the amulet standing on it: on the table, or up on the top board (the amulet's own place set with it) */
    function parcelAt(where) { const g = things.parcel, a = things.amulet; g.visible = where !== 'none'; if (where === 'none') return;
      if (where === 'table') { g.position.set(TABLE.x + 0.06, SET.table + 0.001, TABLE.z + 0.04); g.rotation.set(0, 0.5, 0); }
      else { g.position.set(SHELF.x + 0.01, SET.shelfTop + 0.001, -4.81); g.rotation.set(0, 0.1, 0); }
      if (a) { a.visible = true; a.position.set(g.position.x, g.position.y + 0.003, g.position.z); a.rotation.set(0, Math.PI / 2, 0); } }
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
      window:  { eye: [WINDOW_SEAT.x, 1.2, WINDOW_SEAT.z], at: [-0.6, 1.6, 20.0] },  // ending A: at the window, the hawker centre across the road
      lane:    { eye: [3.6, GY_LANE + 1.6, -11.6], at: [1.0, 1.0, LANE.z1] },       // ending C: the back lane, the back door, the bin under the one lamp
      backdoor:{ eye: [1.55, 1.6, -7.2], at: [0.6, 0.5, -9.0] },                      // ending C: through the store to the back door
      bus:     { eye: [BUS.x - 0.8, GY_KERB + 1.62, BUS.z + 0.2], at: [8, 1.0, 4.5] }, // ending D: at the bus stop, looking back down the road
      busOut:  { eye: [43.0, GY_ROAD + 1.5, 9.6], at: [BUS.x, 1.0, BUS.z] },          // ending D: the stop from across the road
      glass:   { eye: [-1.15, GY_WAY + 1.6, 4.3], at: [-1.9, 0.35, -3.9] }            // ending D: back through the glass, Darren on the floor by the till
    };
    /* where the walk test starts from (the spawn and each phase's own place), what he may walk in (the café, behind the
       counter included: stage.keepIn), the grounds (one: the café's floor) */
    const ARRIVALS = [{ what: 'the spawn (closing up, inside the door)', x: STATION.close.at.x, z: STATION.close.at.z }, { what: 'keep him safe (up from his chair)', x: STATION.safe.at.x, z: STATION.safe.at.z },
      { what: 'the tug of war (by his head)', x: STATION.tug.at.x, z: STATION.tug.at.z },
      { what: 'the tap (behind the counter)', x: TAP.x, z: -5.35 }, { what: 'the window table', x: WINDOW_SEAT.x + 0.5, z: WINDOW_SEAT.z - 0.3 }];
    const KEEP = { what: 'the café (behind the counter included)', minX: CAFE_IN.x0, maxX: CAFE_IN.x1, minZ: CAFE_IN.z0, maxZ: CAFE_IN.z1 };
    const GROUNDS = [];
    function worldSkyAt() { return yaw.position.x > 150 ? { x: HX, z: 0 } : null; }
    /* (the world's hotspots are the play's: c_play.js hotspots) */
    function worldHotspots(list) { return list; }
    const WORLD = { things, look: worldLook, light: worldLight, clock: wallClockAt, frontDoor, storeDoor, backDoor, tableAt: worldTableAt, amuletAt, parcelAt, glassOn, SET, binLid,
                    chairUp, cupsAt, flicker, flickTick, cups: () => cupsWhere,
                    trainsAt, trainCues, trainFilm, trainFilmT: () => trainFilmT, trainT: () => trainT, MRT, extrasAt, extrasT, extrasRead,
                    place: { CAFE_IN, STORE, COUNTER, BACKBAR, FRIDGE, BENCH, TABLE, HIS_CHAIR, WINDOW_SEAT, CLOCK, TILL, SHELF, TAP, STREET, HAWKER, LANE, BUS, THAIRM, CUSHION, THAI },
                    state: () => ({ look: lookNameW, over: Object.assign({}, lookOver), clock: clockText, waiting: [...waiting], hands: !!CLOCKHANDS.minute }) };

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as episode 4 and
       episode 5 chapter 1 have them) */
//@@COPY 5050-5056 :: function rng(seed)
