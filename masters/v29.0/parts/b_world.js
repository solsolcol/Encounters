  /* ================================================================ THE WORLD'S PLAN (WORLD, the tracker's M5; the plan's
     4.3, 5, 8, 9 and 12). Read before build(): the numbers the chapter's data and every other part take from the places.
     masters/v29.0/WORLD.md writes every one of them out for PLAY and FILMS.
     TWO POCKET WORLDS, each past the lens's far plane (160 m) from the other (v8.9):
       HER PLACE at the origin: the shophouse row at blue hour, its street and the row opposite (the opening's crane), the
                 five-foot way and the coffee shop closing below her, the narrow stair from the street door to the landing,
                 and her rented flat on the upper floor, its floor at y 0, the street 3.85 m below it (the plan's 5.1 to 5.3)
       HIS HOME 300 m along +x: a high-floor condominium flat (its floor at y 0, the ground 78 m below), its corridor, the
                 city outside his glass as built towers with lit and dark windows, the expressway's lights and the pool
                 far below (the plan's 5.4)
     ONE CHANGE TO THE SKELETON'S DATA, made here because the places decide it (said in WORLD.md): the spawn is where the
     opening film leaves him, kneeling at his place by her windows; the decision's anchor (the engine's pile) is his phone
     on his dining table; the bounds hold the two flats he walks in; and the models the places stand are declared with
     the chapter's own (every reuse with its reason: v17.4). */
  const HX = 300.0;                                    // his flat's pocket: its living room's middle on x
  const WORLD_AT = {
    kneel: { x: 1.45, z: 1.9, ry: 0.41 },               // his place by her windows, at Grandmaster Pho's right (looking at Grace)
    phone: { x: HX + 0.15, y: 0.698, z: -0.2 }          // his phone on its charger, on his dining table's near end
  };
  Object.assign(DATA.spawn, { x: WORLD_AT.kneel.x, z: WORLD_AT.kneel.z, rot: WORLD_AT.kneel.ry });
  Object.assign(DATA.shrine, { x: WORLD_AT.phone.x, z: WORLD_AT.phone.z });
  Object.assign(DATA.ghostHome, { x: WORLD_AT.phone.x, z: WORLD_AT.phone.z });
  Object.assign(DATA.bounds, { minX: -6.2, maxX: HX + 8.6, minZ: -4.6, maxZ: 4.4 });
  /* the models the places stand that the game already has (each met before in episode 4; none of episodes 1 to 3), and
     why each is the thing itself: props/RECORD.md's survey, and the places' own */
  const WORLD_REUSE = {
    w5ceilfan: "the ceiling fan over her front room: episode 4 chapter 5's (Mr Koh's living room), a plain white fan",
    w4tubelight: "the stair's one fluorescent tube, and the coffee shop's: episode 4 chapter 4's batten",
    w4gate: "her door's metal gate, folded back on the landing: episode 4 chapter 4's grille gate",
    w4doorleaf: "her timber front door, the street door to her stair and her bedroom door: episode 4 chapter 4's timber leaf",
    w5frontdoor: "his front door and his neighbours' on the corridor, tinted a dark veneer here: episode 4 chapter 5's door",
    w5slippers: "her shoes by her door on the landing: episode 4 chapter 5's slippers",
    w4stool: "the stool his bedside clock and glass stand on: episode 4 chapter 4's",
    w4dintable: "her small dining table in the back room: episode 4 chapter 4's",
    w4dinechair: "her two dining chairs: episode 4 chapter 4's",
    w4streetlamp: "the street lamps of the shophouse row: episode 4 chapter 4's",
    e4sedan: "the taxi that brings them (tinted a taxi's blue, no name on it: v9.3): episode 4 chapter 1's sedan",
    e4sedanfar: "a car parked across the street (its light level): episode 4 chapter 1's",
    e4suvfar: "a car parked up the street (its light level): episode 4 chapter 1's",
    e4moto: "a motorbike parked at the kerb: episode 4 chapter 1's",
    w3pchair: "the coffee shop's chairs stacked for the night: episode 4 chapter 3's plastic chair (his balcony's are w51bchair, THINGS-3)",
    w3t_hpicpho: "his teacher's photograph in the frame on his altar: Grandmaster Pho on his bench, the picture episode 4 chapter 3 took in the game for the hall (the same man, the same photograph)",
    e4buddha: "the small Buddha image on his altar: Chad's own (props/RECORD.md)",
    e4bag: "his own grey canvas bag by his front door, the white thread in it (the plan's 9.7): episode 4 chapter 2's, his",
    e4phone: "his own phone on his dining table: episode 4 chapter 2's, the same man's (props/RECORD.md)",
    w4bigbowl: "Grandmaster Pho's own bowl for the holy water (props/RECORD.md)",
    w5shoecab: "a shoe cabinet by a neighbour's door on his corridor (R98): episode 4 chapter 5's, at its size there",
    w5slippers: "a pair of slippers by his other neighbour's door (R98): episode 4 chapter 5's slippers by the door",
    w5frame: "the two pictures in his passage that tap the wall at three o'clock: episode 4 chapter 5's wall frame"
  };
  for (const k of Object.keys(WORLD_REUSE)) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  Object.assign(DATA.reuseInEpisode, WORLD_REUSE);
  /* the new things of the plan's 7 the places stand, by the keys they land under (props/TABLE.txt): each placed now with
     an invisible stand-in for its collision, drawn the moment its file is in the build (keys.py adds it to `assets`),
     so nothing moves when it lands (v4.7) */
  const WORLD_NEW = ['w51clock', 'w51aircon', 'w51kettle', 'w51jasmine', 'w51incense', 'w51plate', 'w51lighter', 'w51jug', 'w51glass', 'w51ctable', 'w51gsofa', 'w51rattan', 'w51shelf', 'w51laptop', 'w51takeaway', 'w51sofa', 'w51dintable',
                     'w51dinchair', 'w51bed', 'w51altarcab', 'w51bag', 'w51keepsake', 'w51bottle', 'w51threadreel'];

  function build(ctx) {
    /* ================================================================ THE MACHINERY, COPIED (masters/v29.0/assemble.py
       pins episode 4 chapter 5's file by its sha1; chapters are copied, not bundled: v6.11). Its build's head: the engine's
       kit taken from ctx, the TDZ law's declarations, the speed-ups' switches (v26.11), the small helpers */
//@@COPY 617-759 :: const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,

    /* ================================================================ THE PLACES (WORLD, M5: the plan's 5; masters/v29.0/
       WORLD.md every number below). Units metres, y up; a Mixamo body at a turn of 0 faces +z, the lens at 0 looks -z.
       HER PLACE (the origin). Her flat is the upper floor of a shophouse unit whose front is on the street at +x:
         FRONT  her front room, x -2.75..2.75 (her front wall's inside face at 2.75, the street beyond), z -3.0..3.0, the
                ceiling at 3.4; two tall timber windows in the front wall (A z -2.2..-0.6, B z 0.6..2.2), louvred shutters
                inside them; her front door in the back wall (x -2.75) at z -2.85..-1.9, off the landing
         BACK   past a half wall (x -2.75, z -1.6..1.9; open above it and beside it), her back room x -5.6..-2.9,
                z -1.6..3.0: a small dining table, the kitchenette along the +z wall, the fridge, the bedroom door (shut)
         LOBBY  the landing outside her door, x -4.1..-2.9, z -3.0..-1.75, and the stair's top (z -4.3..-3.15)
         STAIR  the stair bay beside her flat, z -4.3..-3.15: nineteen risers from the street door (in the shop front's
                line, x 1.15) up to the landing at x -3.28
         STREET the five-foot way (x 1.15..3.0) at y -3.85 under her floor, the drain and the kerb, the road (x 3.55..13.55),
                the row opposite (its front at x 14.1), both rows along z -40..40; the coffee shop below her (x -4..1.15)
       HIS HOME (x 300 + the numbers here): living and dining room x -4.6..3.0, z -2.5..2.5, the ceiling 2.8, his glass on
         +z with the balcony beyond (z 2.62..4.1), his front door in the -z wall at x -4.2..-3.4 off the corridor
         (z -4.3..-2.62); the kitchen counter along the -z wall; the passage x 3.0..4.4, z 0.2..1.8; the bedroom x 4.4..8.2,
         z -1.0..2.5 (its glass on +z); the bathroom x 4.4..6.4, z -2.5..-1.12; the ground 78 m below */
    const ROOM = { x0: -5.6, x1: 2.75, z0: -3.0, z1: 3.0, ceil: 3.4, cx: 0, cz: 0 };      // her whole flat (keepIn), its front wall's inside face at x1
    const FRONT = { x0: -2.75, x1: 2.75, z0: -3.0, z1: 3.0, ceil: 3.4 };                  // her front room
    const BACKR = { x0: -5.6, x1: -2.9, z0: -1.6, z1: 3.0 };                              // her back room
    const LOBBY = { x0: -4.1, x1: -2.9, z0: -3.0, z1: -1.75 };                            // the landing outside her door
    const STAIR = { z0: -4.3, z1: -3.15, x0: -3.28, x1: 0.95, door: 1.15, risers: 19, top: -4.1 };   // the stair bay
    const GY = -3.85;                                                                      // the five-foot way's floor (the street's level)
    const STREET = { x0: -6, x1: 24, z0: -40, z1: 40, cx: 6.0, cz: 0, y: GY, kerb: 3.55, road: [3.55, 13.55], across: 14.1, shop: 1.15, face: 3.0 };
    const FLAT = { x0: HX - 4.6, x1: HX + 8.2, z0: -2.5, z1: 2.5, ceil: 2.8, cx: HX, cz: 0 };   // his flat (keepIn)
    const LIV = { x0: HX - 4.6, x1: HX + 3.0, z0: -2.5, z1: 2.5 };                        // his living and dining room
    const BEDDOOR_OPEN = 90;                                                                // his bedroom door open in play: square to its wall (R15)
    const BED = { x0: HX + 4.4, x1: HX + 8.2, z0: -1.0, z1: 2.5 };                        // his bedroom
    const BATH = { x0: HX + 4.4, x1: HX + 6.4, z0: -2.5, z1: -1.12 };                     // his bathroom
    /* (R103: his shower, the bathroom's -x end behind its glass: 0.85 m wide, a man's width; its rain head over the middle of it,
       0.14 m round, on an arm from the side wall) */
    const SHOWER = { x0: HX + 4.4, x1: HX + 5.25, z0: -2.5, z1: -1.5, head: [HX + 4.84, 2.16, -1.98], r: 0.14 };
    const PASS = { x0: HX + 3.0, x1: HX + 4.4, z0: 0.2, z1: 1.8 };                        // the passage to his bedroom
    const CORR = { x0: HX - 9.5, x1: HX + 3.0, z0: -4.3, z1: -2.62 };                     // his corridor
    /* (R98: its ceiling light bars: where, how long, the batten's section, the ceiling's height, the diffuser and the light) */
    const CORRBAR = { xs: [HX - 8.3, HX - 5.7, HX - 3.1, HX - 0.5, HX + 2.1], len: 1.2, w: 0.075, h: 0.045, r: 0.014, y: 2.6, glow: 0xf4f8ff, light: 0xe4eeff };
    const BALC = { x0: HX - 4.6, x1: HX + 3.0, z0: 2.62, z1: 4.1, rail: 1.1 };            // his balcony
    const GH = -78.0;                                                                      // the ground under his block
    const EYE = 1.62;
    const KNEEL_EYE = 1.12;                                                                // his eye kneeling at her table (the reflection is measured from it)
    const world = new THREE.Group(); world.name = 'e5c1'; scene.add(world);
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
       as chapters 4 and 5 copied them), and the merged pieces of what never moves */
//@@COPY 808-1186 :: function parseOnce(key) {

    /* ================================================================ THE PEOPLE: chapter 3's machinery, as chapters 4 and
       5 copied it and mended it (one skeleton and several skins a person, the takes at weights, the films' poses by the
       clock, the feet set down by their own lowest contact, the head's and the shoulders' restraint, the hands laid by
       numbers, the levels by the lens), and its posture laws for a body sat or stood up straight. Every one of its laws
       was learned on those chapters' bodies; see its own notes. The one change (assemble.py EDITS): the bodies drawn
       without mipmaps are this chapter's (p51) and its stand-ins' as their own chapters drew them. */
//@@COPY 2355-4477 :: /* ================================================================ THE PEOPLE (the plan's §3.3, §6.1; the tracker's §5)

    /* ---------------------------------------------- the ground: her flat and his flat are each one level (the walk test
       floods them whole); the street below her is 3.85 m down (the five-foot way under her floor reads as her floor: give a
       body there its y, GY) and his city's ground 78 m down (nobody walks there in play:
       a film's lens and a probe stand there) */
    function flatGround(x, z) {
      if (x > 100) return 0;
      /* (her flat stands over the five-foot way: under her floor's footprint the ground is hers, 0, so the walk test and
         collision read her flat; a film on the five-foot way gives its people and its lens their height, GY, itself) */
      if (x > STREET.face && x < STREET.x1) return x > STREET.kerb ? GY - 0.15 : GY;
      if (x > STREET.shop && x < STREET.x1 && (z > FRONT.z1 + 0.2 || z < STAIR.z0 - 0.2)) return GY;
      if (z < STAIR.z1 && z > STAIR.z0 && x > STAIR.x0 && x < STREET.shop) return GY + Math.max(0, Math.min(STAIR.risers, Math.floor((STAIR.x1 - x) / 0.235) + 1)) * (-GY / STAIR.risers);
      return 0;
    }

    /* ================================================================ THE SURFACES (painted, each at its real size: a metre
       of wall is a metre of its picture; the merged pieces' UVs are metres). No lamp is added (v15.1): a surface a lamp
       warms carries that warmth as its own emissive light (v9.4) */
    const wCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
    const wPic = (c, tu, tv, aniso = 8) => { const t = tex(done(THREE, c, true)); t.repeat.set(1 / tu, 1 / tv); t.anisotropy = aniso; return t; };
    /* plaster painted: an even colour with a few soft spots, repeating with no seam (chapter 5's) */
    function wPaint(hex, seed, spots = 110, k = 0.01) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
      for (let s = 0; s < spots; s++) { const cx0 = r() * 256, cy0 = r() * 256, q = 8 + r() * 26, dark = r() < 0.5;
        for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const cx = cx0 + ox, cy = cy0 + oy;
          if (cx + q < 0 || cx - q > 256 || cy + q < 0 || cy - q > 256) continue;
          const g = x.createRadialGradient(cx, cy, 0, cx, cy, q); g.addColorStop(0, dark ? `rgba(0,0,0,${k})` : `rgba(255,255,255,${k * 1.2})`); g.addColorStop(1, 'rgba(0,0,0,0)');
          x.fillStyle = g; x.fillRect(cx - q, cy - q, q * 2, q * 2); } }
      return c;
    }
    /* square tiles, `n` a side in the picture, each a little varied, their grout */
    function wTiles(W, n, base, grout, seed, vary = 0.08, speck = 0) {
      const [c, x] = wCanvas(W, W), r = rng(seed), T = W / n, [R, G, Bl] = base;
      x.fillStyle = grout; x.fillRect(0, 0, W, W);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const k = 1 - vary / 2 + r() * vary;
        x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(i * T + 1.5, j * T + 1.5, T - 3, T - 3);
        for (let s = 0; s < speck; s++) { x.fillStyle = r() < 0.5 ? 'rgba(50,48,44,0.25)' : 'rgba(255,255,250,0.22)';
          x.fillRect(i * T + 2 + r() * (T - 4), j * T + 2 + r() * (T - 4), 1 + r() * 1.6, 1 + r() * 1.6); }
      }
      return c;
    }
    /* floorboards along u: old timber, each board its own shade, a dark joint between, the grain drawn with each */
    function wBoards(seed, base, bw = 32, wrapW = 512) {
      const [c, x] = wCanvas(wrapW, 512), r = rng(seed), [R, G, Bl] = base;
      x.fillStyle = '#2a1c12'; x.fillRect(0, 0, wrapW, 512);
      for (let j = 0; j * bw < 512; j++) { let px = -r() * 200; const px0 = px;
        while (px < px0 + wrapW) { const L = Math.min(150 + r() * 260, px0 + wrapW - px), k = 0.86 + r() * 0.2, gr = [];
          for (let s = 0; s < 5; s++) gr.push([j * bw + 3 + r() * (bw - 6), (r() - 0.5) * 3, 0.08 + r() * 0.1]);
          for (const off of [0, wrapW, -wrapW]) { const qx = px + off;
            x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(qx + 1, j * bw + 1, L - 2, bw - 2);
            for (const [yy, dy, a] of gr) { x.strokeStyle = `rgba(40,24,12,${a})`; x.lineWidth = 1; x.beginPath(); x.moveTo(qx + 2, yy); x.lineTo(qx + L - 2, yy + dy); x.stroke(); } }
          px += L; } }
      return c;
    }
    /* terrazzo: chips of marble in a cement ground */
    function wTerrazzo(seed, ground, chips) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = ground; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 1400; i++) { const s = 1 + r() * 3.2, col = chips[(r() * chips.length) | 0];
        const cx = r() * 256, cy = r() * 256;
        for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { if (cx + ox + s < 0 || cx + ox - s > 256 || cy + oy + s < 0 || cy + oy - s > 256) continue;
          x.fillStyle = col; x.beginPath(); x.ellipse(cx + ox, cy + oy, s, s * (0.6 + r() * 0.5), r() * 3, 0, Math.PI * 2); x.fill(); } }
      return c;
    }
    /* THE FIVE-FOOT WAY'S TILES: 150 mm encaustic tiles in a plain four-part geometric pattern of the kind laid in old
       shophouse walkways (none copied from a real one), worn */
    function wEncaustic(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed), T = 64;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        const ox = i * T, oy = j * T, w = 0.9 + r() * 0.1;
        x.fillStyle = `rgb(${(214 * w) | 0},${(204 * w) | 0},${(184 * w) | 0})`; x.fillRect(ox, oy, T, T);
        x.fillStyle = `rgb(${(122 * w) | 0},${(58 * w) | 0},${(44 * w) | 0})`;
        x.beginPath(); x.moveTo(ox + T / 2, oy + 6); x.lineTo(ox + T - 6, oy + T / 2); x.lineTo(ox + T / 2, oy + T - 6); x.lineTo(ox + 6, oy + T / 2); x.closePath(); x.fill();
        x.fillStyle = `rgb(${(46 * w) | 0},${(70 * w) | 0},${(78 * w) | 0})`;
        for (const [a, b] of [[0, 0], [T, 0], [0, T], [T, T]]) { x.beginPath(); x.arc(ox + a, oy + b, 13, 0, Math.PI * 2); x.fill(); }
        x.fillStyle = `rgb(${(214 * w) | 0},${(204 * w) | 0},${(184 * w) | 0})`; x.beginPath(); x.arc(ox + T / 2, oy + T / 2, 9, 0, Math.PI * 2); x.fill();
        x.strokeStyle = 'rgba(40,36,30,0.55)'; x.lineWidth = 1.4; x.strokeRect(ox + 0.7, oy + 0.7, T - 1.4, T - 1.4);
      }
      for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(30,26,22,${0.05 + r() * 0.1})`; x.fillRect(r() * 256, r() * 256, 1 + r() * 3, 1 + r() * 2); }
      return c;
    }
    /* asphalt, with its patches */
    function wAsphalt(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#34363a'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 4200; i++) { const v = 30 + r() * 50; x.fillStyle = `rgba(${v},${v},${v + 4},${0.25 + r() * 0.3})`; x.fillRect(r() * 256, r() * 256, 1, 1); }
      return c;
    }
    /* clay roof tiles in courses, seen from below the eaves and from the crane */
    function wRoofTiles(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#5a2e22'; x.fillRect(0, 0, 256, 256);
      for (let j = 0; j < 16; j++) for (let i = 0; i < 12; i++) { const k = 0.8 + r() * 0.3, ox = (j % 2) * 10.7;
        x.fillStyle = `rgb(${(150 * k) | 0},${(74 * k) | 0},${(52 * k) | 0})`; x.fillRect(i * 21.3 + ox - 21.3, j * 16 + 1, 19, 13);
        x.fillStyle = `rgb(${(150 * k) | 0},${(74 * k) | 0},${(52 * k) | 0})`; x.fillRect(i * 21.3 + ox + 234, j * 16 + 1, 19, 13);
        x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(i * 21.3 + ox - 21.3, j * 16 + 12, 19, 2); }
      return c;
    }
    /* corrugated steel: a roller shutter, a coffee shop's back */
    function wCorrugate(base) {
      const [c, x] = wCanvas(64, 256);
      for (let j = 0; j < 256; j++) { const k = 0.72 + 0.28 * Math.sin(j / 256 * Math.PI * 2 * 16); const [R, G, Bl] = base;
        x.fillStyle = `rgb(${(R * k) | 0},${(G * k) | 0},${(Bl * k) | 0})`; x.fillRect(0, j, 64, 1); }
      return c;
    }
    /* louvres: a timber shutter's slats, each lit along its top, dark in its gap */
    function wLouvre(base) {
      const [c, x] = wCanvas(64, 256), [R, G, Bl] = base;
      for (let j = 0; j < 256; j++) { const u = (j % 16) / 16, k = u < 0.12 ? 0.35 : 0.8 + 0.35 * (1 - u);
        x.fillStyle = `rgb(${Math.min(255, R * k) | 0},${Math.min(255, G * k) | 0},${Math.min(255, Bl * k) | 0})`; x.fillRect(0, j, 64, 1); }
      return c;
    }
    /* (the corridor's carpet, wCarpet, retired with R98: the corridor is tiled) */
    /* a radial pool of light (a lamp's on a ceiling, a street lamp's on the road): drawn as a picture, never a light */
    const poolTex = (() => { const [c, x] = wCanvas(128, 128);
      const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 128); return tex(done(THREE, c, false)); })();
    const rectTex = (() => { const [c, x] = wCanvas(64, 128); x.fillStyle = 'rgba(255,255,255,0)'; x.fillRect(0, 0, 64, 128);
      x.filter = 'blur(3px)'; x.fillStyle = '#ffffff'; x.fillRect(6, 6, 52, 116); return tex(done(THREE, c, false)); })();
    const glowTex = (() => { const [c, x] = wCanvas(64, 64);
      const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })();

    /* her place's surfaces */
    const mBoards = M({ map: wPic(wBoards(51001, [124, 82, 52]), 2.4, 1.2), roughness: 0.62, emissive: 0x140c06 });
    const mHerWall = M({ map: wPic(wPaint('#e6dcc6', 51002), 1.4, 1.4), roughness: 0.94, emissive: 0x2a1e12 });
    const mHerCeil = M({ color: 0xeee6d8, roughness: 0.96, emissive: 0x2e2416 });
    const mSkirtTimber = M({ color: 0x4a3222, roughness: 0.6 });
    const mTimber = M({ color: 0x5a3a26, roughness: 0.58 });                        // her windows' frames and the half wall's cap
    const mTimberDark = M({ color: 0x3a2618, roughness: 0.6 });
    const mLouvre = M({ map: wPic(wLouvre([150, 104, 70]), 0.5, 0.55), roughness: 0.7 });
    const mTerrazzoGreen = M({ map: wPic(wTerrazzo(51003, '#9a9c90', ['#f0eee6', '#e4e2d8', '#7a8074', '#c4c0b0', '#b0b8a0', '#4a4e48']), 0.45, 0.45), roughness: 0.5, emissive: 0x0c0e10 });
    const mStairGreen = M({ map: wPic(wPaint('#5f7e68', 51004, 140, 0.02), 1.2, 1.2), roughness: 0.6, emissive: 0x0a120e });     // old green gloss to the dado
    const mStairWhite = M({ map: wPic(wPaint('#d8d6c8', 51005, 160, 0.025), 1.4, 1.4), roughness: 0.92, emissive: 0x16181a });
    const mKitchen = M({ color: 0xe8e4da, roughness: 0.45 });                        // her kitchenette's cabinet fronts
    const mWorktop = M({ map: wPic(wTerrazzo(51006, '#6a6660', ['#d8d4ca', '#3a3834', '#a09a90']), 0.5, 0.5), roughness: 0.35 });
    const mSteelSink = M({ color: 0xaab0b4, roughness: 0.3, metalness: 0.6 });
    /* the shophouse row's faces: plaster in the row's pastels, white mouldings, the five-foot way */
    const facade = (hex, seed) => M({ map: wPic(wPaint(hex, seed, 150, 0.03), 1.6, 1.6), roughness: 0.92 });
    const mFacades = [facade('#c8d8c0', 51010), facade('#e8d6b4', 51011), facade('#d8c0b8', 51012), facade('#c4ccd8', 51013), facade('#e6e0c8', 51014)];
    const mMoulding = M({ color: 0xece8dc, roughness: 0.85 });
    const mFiveFoot = M({ map: wPic(wEncaustic(51015), 0.6, 0.6), roughness: 0.6 });
    const mSoffit = M({ color: 0xcfcabb, roughness: 0.95 });
    const mAsphalt = M({ map: wPic(wAsphalt(51016), 3, 3), roughness: 0.92 });
    const mKerb = M({ color: 0x8a8a84, roughness: 0.9 });
    const mGrate = M({ map: wPic((() => { const [c, x] = wCanvas(64, 64); x.fillStyle = '#2a2c2e'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#0c0d0e'; for (let i = 0; i < 8; i++) x.fillRect(i * 8 + 2, 0, 4, 64); return c; })(), 0.25, 0.25), roughness: 0.7, metalness: 0.3 });
    const mRoof = M({ map: wPic(wRoofTiles(51017), 1.6, 1.2), roughness: 0.85 });
    const mShutter = M({ map: wPic(wCorrugate([150, 152, 150]), 0.5, 1.0), roughness: 0.55, metalness: 0.25 });
    const mShopFloor = M({ map: wPic(wTiles(256, 4, [176, 170, 160], '#6a6660', 51018, 0.08, 120), 1.2, 1.2), roughness: 0.55 });
    const mShopWall = M({ map: wPic(wPaint('#e8e6dc', 51019), 1.4, 1.4), roughness: 0.9, emissive: 0x161616 });
    const mLine = B({ color: 0xd8d2a0 });                                            // the road's painted lines
    const mYellow = B({ color: 0xb8902a });
    const mDarkRoom = B({ color: 0x1c1e24 });                                        // a room behind a window, in shadow (R108: nothing painted)
    const mLitRoom = B({ map: wPic(wLouvre([255, 214, 160]), 0.5, 0.55), color: 0xb08050 });   // closed louvres with a room's lamp behind them, the light through the slats
    const mSign = (() => { const [c, x] = wCanvas(512, 96);
      x.fillStyle = '#7a1e18'; x.fillRect(0, 0, 512, 96); x.strokeStyle = '#d8b86a'; x.lineWidth = 4; x.strokeRect(6, 6, 500, 84);
      x.fillStyle = '#f0dca0'; x.font = 'bold 50px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('咖 啡 店   KOPI', 256, 50);
      const t = tex(done(THREE, c, false)); return M({ map: t, roughness: 0.8, emissive: 0x1a0a06 }); })();
    /* glass: her windows' panes, dark at night (what they reflect is built behind them: the reflection below); a shop's */
    const sheenTex = (() => { const [c, x] = wCanvas(128, 256);
      const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgb(150,158,176)'); g.addColorStop(0.5, 'rgb(118,124,140)'); g.addColorStop(1, 'rgb(104,108,120)');
      x.fillStyle = g; x.fillRect(0, 0, 128, 256);
      const s2 = x.createLinearGradient(0, 30, 128, 160); s2.addColorStop(0, 'rgba(255,255,255,0)'); s2.addColorStop(0.5, 'rgba(255,255,255,0.35)'); s2.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = s2; x.beginPath(); x.moveTo(10, 0); x.lineTo(60, 0); x.lineTo(128, 130); x.lineTo(128, 200); x.closePath(); x.fill();
      return tex(done(THREE, c, false)); })();
    const mPaneNight = M({ map: sheenTex, color: 0x0c1220, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.58, depthWrite: false, side: THREE.DoubleSide });
    const mPaneOut = M({ color: 0x1a2236, roughness: 0.08, metalness: 0.3, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
    /* his place's surfaces */
    const mPorcelain = M({ map: wPic(wTiles(512, 2, [196, 190, 180], '#8a847a', 51020, 0.05, 60), 1.2, 1.2), roughness: 0.38 });
    const mHisWall = M({ map: wPic(wPaint('#ecebe6', 51021), 1.4, 1.4), roughness: 0.93 });
    const mHisCeil = M({ color: 0xeeeeea, roughness: 0.96 });
    const mHisSkirt = M({ color: 0xd8d6d0, roughness: 0.6 });
    const mVeneer = M({ color: 0x6a4a34, roughness: 0.5 });
    const mGloss = M({ color: 0xf2f0ea, roughness: 0.25 });                          // his kitchen's fronts
    const mStoneTop = M({ color: 0x3a3a3c, roughness: 0.28 });
    const mAlu = M({ color: 0x9ea2a6, roughness: 0.4, metalness: 0.5 });
    const mGlassHis = M({ color: 0x9fb2c8, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide });
    /* (R98: his corridor's floor tiled, as a Singapore block's corridors are: homogeneous 600 mm tiles, a cooler grey than his
       flat's own porcelain, fine specks through them; it was carpet) */
    const mCorrTile = M({ map: wPic(wTiles(512, 2, [178, 176, 168], '#77736b', 51031, 0.04, 90), 1.2, 1.2), roughness: 0.35 });
    const mCorrWall = M({ map: wPic(wPaint('#d8cdb8', 51023), 1.4, 1.4), roughness: 0.92, emissive: 0x161208 });
    const mCorrCeil = M({ map: wPic(wPaint('#efeee8', 51042, 60, 0.008), 1.4, 1.4), roughness: 0.95, emissive: 0x242422 });   // (R103: its ceiling white)
    const mBathTile = M({ map: wPic(wTiles(256, 4, [232, 232, 228], '#b8b8b0', 51024, 0.03), 0.6, 0.6), roughness: 0.25, emissive: 0x3a3a36 });
    const mSlab = M({ color: 0x9a9890, roughness: 0.9 });                              // his block's own concrete
    const mTower = [M({ color: 0x3c4048, roughness: 0.9 }), M({ color: 0x4a4a46, roughness: 0.9 }), M({ color: 0x34383e, roughness: 0.9 }), M({ color: 0x504c48, roughness: 0.9 })];
    const mGround = M({ color: 0x1c2024, roughness: 1.0 });
    const mRoadFar = M({ color: 0x24262a, roughness: 1.0 });
    const mDeck = M({ color: 0x8a8478, roughness: 0.9 });
    const mPool = B({ color: 0x3ad0d8 });                                            // the pool's water, lit from inside (painted)

    /* ---------------------------------------------- a wall's piece with its picture laid by the world's own metres on every
       face (chapter 5's boxW): `faces` 1 +z, 2 -z, 4 +x, 8 -x, 16 top, 32 bottom */
    function boxW(mat, cx, cy, cz, w, h, d, faces = 63) {
      const hw = w / 2, hh = h / 2, hd = d / 2, y0 = cy - hh, y1 = cy + hh;
      if (faces & 1) quad(mat, [cx - hw, y0, cz + hd], [cx + hw, y0, cz + hd], [cx + hw, y1, cz + hd], [cx - hw, y1, cz + hd], cx - hw, y0);
      if (faces & 2) quad(mat, [cx + hw, y0, cz - hd], [cx - hw, y0, cz - hd], [cx - hw, y1, cz - hd], [cx + hw, y1, cz - hd], -(cx + hw), y0);
      if (faces & 4) quad(mat, [cx + hw, y0, cz + hd], [cx + hw, y0, cz - hd], [cx + hw, y1, cz - hd], [cx + hw, y1, cz + hd], -(cz + hd), y0);
      if (faces & 8) quad(mat, [cx - hw, y0, cz - hd], [cx - hw, y0, cz + hd], [cx - hw, y1, cz + hd], [cx - hw, y1, cz - hd], cz - hd, y0);
      if (faces & 16) quad(mat, [cx - hw, y1, cz + hd], [cx + hw, y1, cz + hd], [cx + hw, y1, cz - hd], [cx - hw, y1, cz - hd], cx - hw, -(cz + hd));
      if (faces & 32) quad(mat, [cx - hw, y0, cz - hd], [cx + hw, y0, cz - hd], [cx + hw, y0, cz + hd], [cx - hw, y0, cz + hd], cx - hw, cz - hd);
    }
    /* A VERTICAL QUAD in the plane x = X (from z0 to z1, y0 to y1) facing +x (f 1) or -x (f -1), or in the plane z = Z
       (x0 to x1) facing +z or -z; its picture in metres (u along it, v up), or laid once whole (`once`); a CEILING quad
       facing down */
    function vquadX(mat, X, z0, z1, y0, y1, f, once = false) {
      const a = f > 0 ? [X, y0, z1] : [X, y0, z0], b = f > 0 ? [X, y0, z0] : [X, y0, z1], c = f > 0 ? [X, y1, z0] : [X, y1, z1], d = f > 0 ? [X, y1, z1] : [X, y1, z0];
      if (once) quadUV(mat, a, b, c, d); else quad(mat, a, b, c, d, f > 0 ? -z1 : z0, y0);
    }
    function vquadZ(mat, Z, x0, x1, y0, y1, f, once = false) {
      const a = f > 0 ? [x0, y0, Z] : [x1, y0, Z], b = f > 0 ? [x1, y0, Z] : [x0, y0, Z], c = f > 0 ? [x1, y1, Z] : [x0, y1, Z], d = f > 0 ? [x0, y1, Z] : [x1, y1, Z];
      if (once) quadUV(mat, a, b, c, d); else quad(mat, a, b, c, d, f > 0 ? x0 : -x1, y0);
    }
    const ceilQ = (mat, x0, z0, x1, z1, y) => quad(mat, [x0, y, z1], [x0, y, z0], [x1, y, z0], [x1, y, z1], z0, x0);
    /* a quad whose picture is laid on it once, whole (a sign, a clock's face): UVs 0..1 */
    function quadUV(mat, a, b, c, d) {
      const Bt = batchOf(mat); let nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
      const nl = Math.hypot(nx, ny, nz) || 1, P = [a, b, c, a, c, d], U = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
      for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx / nl, ny / nl, nz / nl); Bt.u.push(U[i][0], U[i][1]); }
    }
    /* A WALL along x (its middle at z = mid, `d` thick) or along z (at x = mid), from a0 to a1, y0 to y1, with openings
       [{ a0, a1, y0, y1 }] cut through it, each with its reveals; every piece solid where it stands on the floor he walks
       (v5.03). o: solid (true), sides (3: 1 the +z / +x face, 2 the -z / -x face), mat2 (the second side's paint),
       reveals (true) */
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
      /* a reveal faces into its opening: +along at the opening's low end, -along at its high end */
      const reveal = (a, ya, yb, f) => { if (!reveals || yb - ya < 0.005) return;
        if (along === 'x') vquadX(mat, a, mid - hd, mid + hd, ya, yb, f); else vquadZ(mat, a, mid - hd, mid + hd, ya, yb, f); };
      for (const op of cuts) {
        piece(at, op.a0, y0, y1, true); piece(op.a0, op.a1, y0, op.y0, op.y0 > 0.3); piece(op.a0, op.a1, op.y1, y1, false);
        const ya = Math.max(y0, op.y0), yb = Math.min(y1, op.y1); reveal(op.a0, ya, yb, 1); reveal(op.a1, ya, yb, -1);
        at = op.a1; }
      piece(at, a1, y0, y1, true);
    }
    /* a flat card of painted light lying on a surface or standing in the air (never a light: v9.4) */
    const pools = [];
    function pool(x, y, z, w, h, color, opacity, o = {}) {
      const m = new THREE.MeshBasicMaterial({ map: o.map || poolTex, color, transparent: true, opacity, depthWrite: false, blending: o.add === false ? THREE.NormalBlending : THREE.AdditiveBlending, fog: o.fog !== false });
      if (ONEPASS) m.forceSinglePass = true; mats.push(m);
      const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); owned.push(q.geometry);
      q.position.set(x, y, z);
      if (o.rx != null) q.rotation.x = o.rx; else q.rotation.x = -Math.PI / 2;
      if (o.ry != null) q.rotation.y = o.ry; if (o.rz != null) q.rotation.z = o.rz;
      q.renderOrder = 2; (o.parent || sideOf(x)).add(q);
      const rec = { q, m, o0: opacity, look: o.look || null }; pools.push(rec); return rec;
    }
    /* a glow round a bulb or a flame, always facing the lens */
    function glow(x, y, z, s, color, opacity, parent = null, look = null) {
      const m = new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending });
      mats.push(m); const sp = new THREE.Sprite(m); sp.position.set(x, y, z); sp.scale.set(s, s, 1); (parent || sideOf(x)).add(sp);
      const rec = { q: sp, m, o0: opacity, look }; pools.push(rec); return rec;
    }

    /* ---------------------------------------------- the groups: what the reflection copies (her flat's fabric and its
       things), what it must not (her front wall, which IS the mirror's plane), and each place's own */
    const herFlatG = new THREE.Group(); herFlatG.name = 'her flat'; world.add(herFlatG);
    const herThingsG = new THREE.Group(); herThingsG.name = 'her things'; world.add(herThingsG);
    const frontWallG = new THREE.Group(); frontWallG.name = 'her front wall'; world.add(frontWallG);
    const streetG = new THREE.Group(), STREETPOOLS = []; streetG.name = 'the shophouse row'; world.add(streetG);
    const hisG = new THREE.Group(); hisG.name = 'his flat'; world.add(hisG);
    const cityG = new THREE.Group(); cityG.name = 'his city'; world.add(cityG);
    /* EACH POCKET DRAWN ONLY WHILE THE LENS IS IN IT (the world's tick): a merged piece or an instanced city spans so far
       that its bounding sphere reaches the other pocket, and the lens's far plane alone would still hand its triangles to
       the GPU. Every thing stood in the world goes to its own pocket's group by where it stands */
    const herSideG = new THREE.Group(); herSideG.name = 'her side'; world.add(herSideG);
    const hisSideG = new THREE.Group(); hisSideG.name = 'his side'; world.add(hisSideG);
    const sideOf = (x) => (x > 100 ? hisSideG : herSideG);

    /* ================================================================ HER FLAT (the plan's 5.3) */
    const FLOOR_T = 0.3;                                   // her floor slab (the five-foot way's ceiling under it at -0.3)
    {
      const F = FRONT, H = F.ceil;
      /* the floors: old timber boards through the front room and the back room, terrazzo on the landing */
      floor(mBoards, F.x0 - 0.15, F.z0, F.x1, F.z1, 0);
      floor(mBoards, BACKR.x0, BACKR.z0, BACKR.x1 + 0.15, BACKR.z1, 0);
      floor(mTerrazzoGreen, LOBBY.x0, LOBBY.z0, LOBBY.x1, LOBBY.z1, 0);
      floor(mTerrazzoGreen, STAIR.top, STAIR.z0, STAIR.x0, STAIR.z1, 0);
      floor(mTerrazzoGreen, LOBBY.x0, STAIR.z1, STAIR.x0, LOBBY.z0, 0);                    // the landing's step through the party wall
      /* the ceilings (seen from inside) */
      ceilQ(mHerCeil, F.x0 - 0.15, F.z0, F.x1, F.z1, H);
      ceilQ(mHerCeil, BACKR.x0, BACKR.z0, BACKR.x1 + 0.15, BACKR.z1, H);
      ceilQ(mStairWhite, LOBBY.x0, STAIR.z1, LOBBY.x1, LOBBY.z1, H);
      /* her side walls (party walls: plain, their insides painted) */
      wallRun(mHerWall, 'x', F.z1 + 0.075, 0.15, BACKR.x0 - 0.15, F.x1, 0, H, [], { sides: 2 });          // +z (shared with the next unit)
      wallRun(mHerWall, 'x', F.z0 - 0.075, 0.15, LOBBY.x1, F.x1, 0, H, [], { sides: 3, mat2: mStairWhite });                  // -z (the stair bay beyond)
      /* THE BACK WALL of the front room (x -2.75..-2.9): her front door (z -2.85..-1.9), then the half wall (z -1.6..1.9,
         1.05 high, a timber cap), then the way through to the back room (z 1.9..3.0) */
      wallRun(mHerWall, 'z', F.x0 - 0.075, 0.15, F.z0, -1.6, 0, H, [{ a0: -2.85, a1: -1.9, y0: 0, y1: 2.12 }], { sides: 3, mat2: mStairWhite });
      wallRun(mHerWall, 'z', F.x0 - 0.075, 0.15, -1.6, 1.4, 0, 1.05, []);
      boxW(mTimber, F.x0 - 0.075, 1.07, -0.1, 0.22, 0.04, 3.0);
      wallRun(mHerWall, 'z', F.x0 - 0.075, 0.15, -1.6, 3.0, 2.55, H, [], { solid: false });                    // the bulkhead over the half wall and the way through
      /* the back room's walls: the back (x -5.6, the bedroom door at z -1.3..-0.36), its -z wall to the lobby and the
         bedroom beyond */
      wallRun(mHerWall, 'z', BACKR.x0 - 0.075, 0.15, BACKR.z0 - 0.15, BACKR.z1 + 0.15, 0, H, [{ a0: -1.3, a1: -0.36, y0: 0, y1: 2.12 }], { sides: 1 });
      wallRun(mHerWall, 'x', BACKR.z0 - 0.075, 0.15, BACKR.x0, BACKR.x1 + 0.15, 0, H, [], { sides: 3, mat2: mStairWhite });
      /* the lobby: its far end (x -4.1) and its wall to the stair bay (z -3.0..-3.15), open where the stair arrives */
      wallRun(mStairWhite, 'z', LOBBY.x0 - 0.075, 0.15, STAIR.z0 - 0.15, BACKR.z0 - 0.15, 0, H, [], { sides: 1 });
      wallRun(mStairWhite, 'x', F.z0 - 0.075, 0.15, STAIR.x0, LOBBY.x1, 0, H, []);
      /* the dado: the lobby's and the stair's old green gloss to 1.2 m, the white above (a band laid over the plain wall) */
      boxW(mStairGreen, LOBBY.x0 + 0.002, 0.6, (LOBBY.z0 + LOBBY.z1) / 2 - 0.6, 0.004, 1.2, LOBBY.z1 - LOBBY.z0 + 1.2, 4);
      boxW(mStairGreen, (LOBBY.x0 + LOBBY.x1) / 2, 0.6, BACKR.z0 - 0.152, LOBBY.x1 - LOBBY.x0, 1.2, 0.004, 2);
      boxW(mStairGreen, F.x0 - 0.152, 0.6, (LOBBY.z0 - 2.88) / 2, 0.004, 1.2, -2.88 - LOBBY.z0, 8);   // (either side of her door)
      boxW(mStairGreen, F.x0 - 0.152, 0.6, (-1.87 + LOBBY.z1) / 2, 0.004, 1.2, LOBBY.z1 + 1.87, 8);
      /* the skirting round the front room and the back room */
      boxW(mSkirtTimber, (F.x0 + F.x1) / 2, 0.05, F.z1 - 0.006, F.x1 - F.x0, 0.1, 0.012, 2);
      boxW(mSkirtTimber, (F.x0 + F.x1) / 2, 0.05, F.z0 + 0.006, F.x1 - F.x0, 0.1, 0.012, 1);
      /* her kitchenette along the back room's +z wall: base cabinets, a terrazzo worktop with a steel sink and a two-ring
         hob (the cabinet doors' lines drawn as their own thin pieces), wall cabinets over it */
      const KX0 = -4.74, KX1 = -3.3;
      boxW(mKitchen, (KX0 + KX1) / 2, 0.43, BACKR.z1 - 0.3, KX1 - KX0, 0.86, 0.58, 1 | 4 | 8);
      boxW(mWorktop, (KX0 + KX1) / 2, 0.88, BACKR.z1 - 0.31, KX1 - KX0 + 0.04, 0.04, 0.62, 63);
      for (let x = KX0 + 0.46; x < KX1 - 0.1; x += 0.46) boxW(mTimberDark, x, 0.43, BACKR.z1 - 0.008 - 0.58, 0.008, 0.8, 0.006, 1);
      boxW(mSteelSink, -3.75, 0.895, BACKR.z1 - 0.32, 0.6, 0.012, 0.42, 16);
      boxW(mKitchen, (KX0 + KX1) / 2, 1.85, BACKR.z1 - 0.18, KX1 - KX0, 0.7, 0.34, 1 | 4 | 8 | 32);
      solidXZ(KX0 - 0.05, BACKR.z1 - 0.62, KX1 + 0.02, BACKR.z1, 1.4);
      flush(herFlatG);
    }
    /* HER FRONT WALL: the façade's inside, its two tall timber windows (casements of glass, a fanlight over each) and their
       louvred shutters inside them; drawn apart from the rest (the reflection is built behind its glass, so a copy of it
       would lie on its own face). The shutters are the reflection's measure: the one nearest him, half closed, keeps the
       glass from ever having to show him, Grandmaster Pho, the cloth's candles or the lamp (the plan's 12) */
    const WIN = { A: { z0: -2.2, z1: -0.6 }, B: { z0: 0.6, z1: 2.2 }, sill: 0.42, head: 2.95, fan: 0.45 };
    const shutterLeaves = [];
    {
      const X = FRONT.x1, H = FRONT.ceil, T = 0.25;
      const opens = [WIN.A, WIN.B].map(w => ({ a0: w.z0, a1: w.z1, y0: WIN.sill, y1: WIN.head }));
      /* the wall, its inside painted, its outside the row's plaster (the façade is built in the street below) */
      wallRun(mHerWall, 'z', X + T / 2, T, FRONT.z0 - 0.15, FRONT.z1 + 0.15, 0, H, opens, { sides: 2 });
      for (const w of [WIN.A, WIN.B]) {
        const zm = (w.z0 + w.z1) / 2, fw = w.z1 - w.z0, fr = 0.06, xm = X + 0.12;
        /* the frame, the casements' meeting stile, the transom under the fanlight, and a sill board inside */
        boxW(mTimber, xm, WIN.sill + fr / 2 - 0.002, zm, 0.1, fr, fw, 63); boxW(mTimber, xm, WIN.head - fr / 2, zm, 0.1, fr, fw, 63);   // (R23: the frame's foot 2 mm into the wall, off the reveal's plane)
        boxW(mTimber, xm, (WIN.sill + WIN.head) / 2, w.z0 + fr / 2, 0.1, WIN.head - WIN.sill, fr, 63); boxW(mTimber, xm, (WIN.sill + WIN.head) / 2, w.z1 - fr / 2, 0.1, WIN.head - WIN.sill, fr, 63);
        boxW(mTimber, xm, (WIN.sill + WIN.head - WIN.fan) / 2 + 0.0, zm, 0.09, WIN.head - WIN.fan - WIN.sill, 0.05, 63);
        boxW(mTimber, xm, WIN.head - WIN.fan, zm, 0.1, 0.06, fw, 63);
        /* (R42, 1 Dec 2026: "the window side in the house, has a flickering texture": the sill board's top lay in the white
           reveal's own plane at 0.42 for its last 2 cm into the wall, white and brown fighting there (coplanar.mjs); it
           stands 3 mm proud of the reveal now, v19.3's law) */
        boxW(mTimber, X - 0.03, WIN.sill - 0.02 + 0.003, zm, 0.1, 0.04, fw + 0.1, 63);
        /* the panes: the casements' glass (night: dark, the reflection behind), the fanlight's */
        quad(mPaneNight, [xm - 0.01, WIN.sill + fr, w.z1 - fr], [xm - 0.01, WIN.sill + fr, w.z0 + fr], [xm - 0.01, WIN.head - fr, w.z0 + fr], [xm - 0.01, WIN.head - fr, w.z1 - fr]);
        solidBox(0.12, 2.4, fw, xm, 1.2, zm);
      }
      flush(frontWallG);
      /* THE SHUTTERS: four louvred timber leaves (each 0.8 wide, hinged at the window's sides, folding into the room).
         A's two stand open (its -z leaf against the corner wall, its +z one at 75 degrees); B's -z leaf against the pier;
         B's +z leaf HALF CLOSED at 48 degrees: from where he kneels it covers B from z 1.4 to its end, so his reflection
         (it would fall at z 1.9 on the glass), Grandmaster Pho's (1.75..2.05) and the cloth's (1.5..1.7) are behind it,
         and the open glass from 0.6 to 1.4 holds the door corner, Marcus and Grace on the sofa (WORLD.md, the measure) */
      const leaf = (hz, sign, deg, name) => {
        const piv = new THREE.Group(); piv.position.set(X - 0.035, 0, hz); piv.name = 'shutter ' + name; frontWallG.add(piv);
        const g = new THREE.Group(); piv.add(g);
        const L = 0.8, h0 = WIN.sill + 0.02, h1 = WIN.head - WIN.fan - 0.02;
        const fr = new THREE.Mesh(new THREE.BoxGeometry(0.03, h1 - h0, L), mTimber); fr.position.set(-0.015, (h0 + h1) / 2, sign * L / 2); g.add(fr); owned.push(fr.geometry);
        const sl = new THREE.Mesh(new THREE.PlaneGeometry(L - 0.08, h1 - h0 - 0.12), mLouvre); sl.rotation.y = -Math.PI / 2; sl.position.set(-0.032, (h0 + h1) / 2, sign * L / 2); g.add(sl); owned.push(sl.geometry);
        const sl2 = sl.clone(); sl2.rotation.y = Math.PI / 2; sl2.position.x = 0.002; g.add(sl2);
        piv.rotation.y = sign * deg * Math.PI / 180;
        shutterLeaves.push({ name, piv, sign, deg });
        return piv;
      };
      leaf(WIN.A.z0, 1, 172, 'A-');  leaf(WIN.A.z1, -1, 75, 'A+');
      leaf(WIN.B.z0, 1, 172, 'B-');  leaf(WIN.B.z1, -1, 48, 'B+');
    }

    /* ================================================================ THE STAIR AND THE LANDING (the plan's 5.2): a narrow
       straight terrazzo stair from the street door up to her landing, one fluorescent tube, old green paint */
    const STAIR_RISE = -GY / STAIR.risers, STAIR_RUN = 0.235, F_Z0 = FRONT.z0;
    {
      const Z0 = STAIR.z0, Z1 = STAIR.z1;
      for (let i = 1; i < STAIR.risers; i++) {
        const xa = STAIR.x1 - (i - 1) * STAIR_RUN, xb = STAIR.x1 - i * STAIR_RUN, y = GY + i * STAIR_RISE;
        boxW(mTerrazzoGreen, (xa + xb) / 2 - 0.01, y - 0.02, (Z0 + Z1) / 2, STAIR_RUN + 0.02, 0.04, Z1 - Z0, 16);
        quad(mTerrazzoGreen, [xa, y - STAIR_RISE, Z1], [xa, y - STAIR_RISE, Z0], [xa, y, Z0], [xa, y, Z1], Z0, y - STAIR_RISE);   // the riser (faces +x, down the stair)
        boxW(mTerrazzoGreen, (xa + xb) / 2, y - 0.04, Z1 - 0.002, STAIR_RUN, 0.08, 0.004, 2);
      }
      quad(mTerrazzoGreen, [STAIR.x0, -STAIR_RISE, Z1], [STAIR.x0, -STAIR_RISE, Z0], [STAIR.x0, 0, Z0], [STAIR.x0, 0, Z1]);
      /* the underside of the flight (seen from the street door) */
      quad(mStairWhite, [STAIR.x1, GY, Z0], [STAIR.x1, GY, Z1], [STAIR.x0, -0.25, Z1], [STAIR.x0, -0.25, Z0]);
      /* the bay's two walls, green to the dado and white above, from the street's level to her ceiling */
      wallRun(mStairWhite, 'x', Z0 - 0.075, 0.15, STAIR.top - 0.15, STREET.shop, GY, FRONT.ceil, [], { solid: false, sides: 1 });
      wallRun(mStairWhite, 'x', Z0 - 0.075, 0.15, STREET.shop, FRONT.x1, -0.3, FRONT.ceil, [], { solid: false, sides: 1 });   // (over the five-foot way, the bay's upper floor only)
      floor(mTerrazzoGreen, STAIR.x0 - 0.1, Z0 - 0.15, STREET.shop, F_Z0, GY);                    // the bay's ground: the entry and under the flight
      wallRun(mStairWhite, 'x', Z1 + 0.075, 0.15, STAIR.x0, STREET.shop, GY, 0, [], { solid: false, sides: 2 });
      for (let i = 0; i < 4; i++) { const xa = STREET.shop - i * 1.1, xb = Math.max(STAIR.x0 - 0.8, xa - 1.1), ya = GY + Math.max(0, (STAIR.x1 - xa) / STAIR_RUN) * STAIR_RISE, yb = GY + Math.max(0, (STAIR.x1 - xb) / STAIR_RUN) * STAIR_RISE;
        quad(mStairGreen, [xb, yb, Z0 + 0.003], [xa, ya, Z0 + 0.003], [xa, ya + 1.2, Z0 + 0.003], [xb, yb + 1.2, Z0 + 0.003]);   // (faces +z: into the bay)
        quad(mStairGreen, [xa, ya, Z1 - 0.003], [xb, yb, Z1 - 0.003], [xb, yb + 1.2, Z1 - 0.003], [xa, ya + 1.2, Z1 - 0.003]); }
      boxW(mStairGreen, STAIR.top + 0.003, 0.6, (Z0 + Z1) / 2, 0.006, 1.2, Z1 - Z0, 4);

      /* the stairwell's front over the shop front's line: a wall with a small window onto the street, and the slab over the
         flight's foot (the five-foot way's ceiling beyond it) */
      wallRun(mStairWhite, 'z', FRONT.x1 + 0.125, 0.25, Z0 - 0.15, Z1, 0, FRONT.ceil, [{ a0: Z0 + 0.25, a1: Z1 - 0.25, y0: 0.9, y1: 2.3 }], { solid: false, sides: 2 });
      quad(mPaneOut, [FRONT.x1 + 0.12, 0.9, Z0 + 0.25], [FRONT.x1 + 0.12, 0.9, Z1 - 0.25], [FRONT.x1 + 0.12, 2.3, Z1 - 0.25], [FRONT.x1 + 0.12, 2.3, Z0 + 0.25]);
      floor(mTerrazzoGreen, STREET.shop, Z0, FRONT.x1, Z1, 0);                                  // the bay's floor over the five-foot way, behind its window
      vquadX(mStairWhite, STREET.shop, Z0, Z1, -0.3, 0, 1);                                        // the slab's edge over the flight's foot
      ceilQ(mStairWhite, STAIR.top, Z0, FRONT.x1, Z1, FRONT.ceil);
      /* the street door's frame in the shop front's line (its leaf is a model: below) */
      boxW(mTimberDark, STREET.shop, GY + 1.07, STAIR.z0 + 0.03, 0.14, 2.14, 0.06); boxW(mTimberDark, STREET.shop, GY + 1.07, STAIR.z1 - 0.03, 0.14, 2.14, 0.06);
      boxW(mTimberDark, STREET.shop, GY + 2.17, (Z0 + Z1) / 2, 0.14, 0.08, Z1 - Z0);
      boxW(mStairWhite, STREET.shop, (GY + 2.21 - 0.3) / 2, (Z0 + Z1) / 2, 0.15, -0.3 - (GY + 2.21), Z1 - Z0, 1 | 2 | 4 | 8 | 32);
      /* (R22, Chad, 30 Nov: "the camera as it moves, reveals the stairway from the outside through a slit from the door
         opening". The party walls either side of the bay end at the shop front's line with no face of their own there (each
         draws only its inner side), so from the five-foot way the stair and its green dado were seen through the 25 cm
         beside the door's hinge post (z -3.15 to the shutter's edge at -2.9) and the 15 cm beyond its latch post (z -4.45 to
         -4.3). Two piers close them, white as the wall over the door, from the five-foot way's floor to its ceiling) */
      boxW(mStairWhite, STREET.shop, (GY - 0.3) / 2, (Z1 - 2.9) / 2, 0.15, -0.3 - GY, -2.9 - Z1, 63);
      boxW(mStairWhite, STREET.shop, (GY - 0.3) / 2, (Z0 - 0.15 + Z0) / 2, 0.15, -0.3 - GY, 0.15, 63);
      /* her door's frame on the landing side */
      /* (R23, 30 Nov: coplanar.mjs found her door's frame flush with the wall opening's white reveals, dark and white
         fighting at both jambs and the head through 149 of 223 moments: each piece now stands 2 mm proud into the opening) */
      boxW(mTimberDark, FRONT.x0 - 0.16, 1.06, -2.878, 0.04, 2.14, 0.06); boxW(mTimberDark, FRONT.x0 - 0.16, 1.06, -1.872, 0.04, 2.14, 0.06);
      boxW(mTimberDark, FRONT.x0 - 0.16, 2.148, -2.375, 0.04, 0.06, 1.07);
      boxW(mTimberDark, FRONT.x0 + 0.005, 1.06, -2.878, 0.02, 2.14, 0.06); boxW(mTimberDark, FRONT.x0 + 0.005, 1.06, -1.872, 0.02, 2.14, 0.06);
      boxW(mTimberDark, FRONT.x0 + 0.005, 2.148, -2.375, 0.02, 0.06, 1.07);
      flush(herFlatG);
    }

    /* ================================================================ THE SHOPHOUSE ROW AND ITS STREET AT BLUE HOUR (the
       plan's 5.1): built deep enough for the opening's one crane shot (9.1: from 7 m up and 6 m out down to the five-foot
       way at Marcus). Generic signs only (v9.3); every window real: glass, a frame, and behind it either closed louvres
       or a plain dark room (R108) */
    const UNIT = 6.0;                                                    // a unit's frontage up and down the row
    const UNITS = [];                                                    // [{ z0, z1, her }] her unit -4.45..3.15
    { let z = -4.45; while (z > -40) { UNITS.unshift({ z0: z - UNIT, z1: z }); z -= UNIT; }
      UNITS.push({ z0: -4.45, z1: 3.15, her: true });
      z = 3.15; while (z + UNIT < 41) { UNITS.push({ z0: z, z1: z + UNIT }); z += UNIT; } }
    const SIDE = { near: { face: STREET.face, n: 1, shop: STREET.shop, back: -12 }, far: { face: STREET.across, n: -1, shop: STREET.across + 1.85, back: 24 } };
    const UP_TOP = FRONT.ceil + 0.5;                                     // the façade's cornice over the upper floor
    {
      const rr = rng(51040);
      const ZE = 40.6;                                                   // the row's two ends
      /* THE ROAD: asphalt between the kerbs, its lines (a broken centre line, double yellow kerb lines: no stopping) */
      floor(mAsphalt, STREET.kerb, -ZE, STREET.across - 0.55, ZE, GY - 0.15);
      for (let z = -ZE; z < ZE; z += 6) boxW(mLine, (STREET.road[0] + STREET.road[1]) / 2, GY - 0.148, z + 1.5, 0.12, 0.004, 3.0, 16);
      for (const xo of [0.25, 0.4]) { boxW(mYellow, STREET.kerb + xo, GY - 0.148, 0, 0.08, 0.004, 2 * ZE, 16); boxW(mYellow, STREET.road[1] - xo, GY - 0.148, 0, 0.08, 0.004, 2 * ZE, 16); }
      for (const S0 of [SIDE.near, SIDE.far]) {
        const n = S0.n, F0 = S0.face;
        /* the drain and the kerb in front of the five-foot way (a grating over the drain), the five-foot way, its soffit */
        const kx0 = n > 0 ? F0 : STREET.road[1], kx1 = n > 0 ? STREET.kerb : F0;
        floor(mGrate, kx0, -ZE, kx1, ZE, GY - 0.03);
        vquadX(mKerb, n > 0 ? kx1 : kx0, -ZE, ZE, GY - 0.15, GY - 0.03, n);
        const fx0 = n > 0 ? S0.shop : F0, fx1 = n > 0 ? F0 : S0.shop;
        floor(mFiveFoot, fx0, -ZE, fx1, ZE, GY);
        /* (R23, Chad, 30 Nov: "some glitching texture probably due to how the surfaces are aligned". tools/probes/coplanar.mjs
           over the opening: the soffit at -0.3 shared its plane with the bottoms of the upper façade, its string course and
           the stair bay's wall over the five-foot way (11 m² at the worst, fighting in 56 of 243 moments). It hangs 2 mm lower,
           in front of them all) */
        ceilQ(mSoffit, fx0, -ZE, fx1, ZE, -0.302);
        for (const U of UNITS) {
          const mat = U.her && n > 0 ? mFacades[0] : mFacades[(rr() * mFacades.length) | 0];
          const zc = (U.z0 + U.z1) / 2, wz = U.z1 - U.z0;
          /* the pillar at each unit's end, from the five-foot way up to the cornice */
          const px = F0 - n * 0.225;
          boxW(mat, px, (GY + UP_TOP) / 2, U.z0, 0.45, UP_TOP - GY, 0.5, n > 0 ? (4 | 1 | 2) : (8 | 1 | 2));
          /* the upper façade (its outside), with its windows' openings; the cornice and a string course */
          if (!(U.her && n > 0)) {
            const wins = [{ a0: zc - wz * 0.36, a1: zc - wz * 0.1 }, { a0: zc + wz * 0.1, a1: zc + wz * 0.36 }];
            const opens = wins.map(w => ({ a0: w.a0, a1: w.a1, y0: WIN.sill, y1: WIN.head }));
            const xmid = F0 - n * 0.125;
            /* the face toward the street only (the inside of a neighbour's room is never seen) */
            wallRun(mat, 'z', xmid, 0.25, U.z0 + 0.25, U.z1 - 0.25, -0.3, UP_TOP, opens, { solid: false, sides: n > 0 ? 1 : 2 });
            for (const w of wins) {
              const zm = (w.a0 + w.a1) / 2, ww = w.a1 - w.a0, inX = F0 - n * 0.2, kind = rr();
              vquadX(mPaneOut, inX, w.a0, w.a1, WIN.sill, WIN.head, n);
              const backX = F0 - n * (kind < 0.55 ? 0.24 : 0.55);
              const m2 = kind < 0.55 ? (kind < 0.12 ? mLitRoom : mLouvre) : mDarkRoom;
              vquadX(m2, backX, w.a0, w.a1, WIN.sill, WIN.head, n);
              boxW(mMoulding, F0 + n * 0.03, WIN.sill - 0.05, zm, 0.06, 0.1, ww + 0.2, 63);
              boxW(mMoulding, F0 + n * 0.03, WIN.head + 0.08, zm, 0.06, 0.16, ww + 0.2, 63);
            }
          }
          boxW(mMoulding, F0 + n * 0.08, UP_TOP - 0.2 + 0.0015, zc, 0.22, 0.403, wz, 63);   // (R23: its top 3 mm over the façade's, which it shared)
          boxW(mMoulding, F0 + n * 0.04, -0.15, zc, 0.12, 0.3, wz, 63);
          /* the shop front under it: a roller shutter down (closed for the night), its box over it; her coffee shop has its
             own front, below */
          if (!(U.her && n > 0)) {
            const sx = S0.shop, a = U.z0 + 0.25, b = U.z1 - 0.25;
            vquadX(mShutter, sx, a, b, GY, -0.55, n);
            boxW(mFacades[(rr() * 5) | 0], sx + n * 0.12, -0.42, zc, 0.24, 0.26, wz - 0.5, 63);
            vquadX(mat, sx, a, b, -0.55, -0.3, n);
          }
          /* the pier between two shop fronts, under the pillar's line */
          boxW(mat, S0.shop - n * 0.12, (GY - 0.3) / 2, U.z0, 0.24, -0.3 - GY, 0.5, 63);
        }
        /* the roof: clay tiles from the cornice back to the ridge, a parapet's top */
        const rx0 = F0 - n * 0.3, rx1 = F0 - n * 6.5, ridge = UP_TOP + 2.6;
        quad(mRoof, [rx0, UP_TOP - 0.05, n > 0 ? ZE : -ZE], [rx0, UP_TOP - 0.05, n > 0 ? -ZE : ZE], [rx1, ridge, n > 0 ? -ZE : ZE], [rx1, ridge, n > 0 ? ZE : -ZE]);
        quad(mRoof, [rx1, ridge, n > 0 ? ZE : -ZE], [rx1, ridge, n > 0 ? -ZE : ZE], [F0 - n * 13, UP_TOP - 0.6, n > 0 ? -ZE : ZE], [F0 - n * 13, UP_TOP - 0.6, n > 0 ? ZE : -ZE]);
      }
      /* HER UNIT'S UPPER FAÇADE, outside: its plaster round her two windows (their frames and panes are her front wall's,
         above), the stair bay's small window, the mouldings */
      {
        const F0 = STREET.face, mat = mFacades[0];
        wallRun(mat, 'z', F0 - 0.01, 0.02, -4.2, 2.9, -0.3, UP_TOP, [WIN.A, WIN.B].map(w => ({ a0: w.z0, a1: w.z1, y0: WIN.sill, y1: WIN.head })).concat([{ a0: STAIR.z0 + 0.25, a1: STAIR.z1 - 0.25, y0: 0.9, y1: 2.3 }]), { solid: false, sides: 1, reveals: false });
        for (const w of [WIN.A, WIN.B, { z0: STAIR.z0 + 0.25, z1: STAIR.z1 - 0.25 }]) {
          const zm = (w.z0 + w.z1) / 2, ww = w.z1 - w.z0, top = w === WIN.A || w === WIN.B ? WIN.head : 2.3, bot = w === WIN.A || w === WIN.B ? WIN.sill : 0.9;
          boxW(mMoulding, F0 + 0.03, bot - 0.05, zm, 0.06, 0.1, ww + 0.2, 63);
          boxW(mMoulding, F0 + 0.03, top + 0.08, zm, 0.06, 0.16, ww + 0.2, 63);
        }
        /* the stair bay's window from outside: a dark stairwell behind it (lit by the tube when it is on: painted) */
        /* (the bay behind it is built: its floor, its walls, its ceiling, the tube's light on them) */
      }
      /* THE COFFEE SHOP BELOW HER (x -4.0..1.15, z -3.0..3.0), CLOSING: its roller shutter half down, the floor tiles, a
         plain counter at the back, its walls; its chairs stacked for the night and its tube light (models, below); the sign
         over the five-foot way */
      {
        const X0 = -4.0, X1 = STREET.shop, Z0 = -3.0, Z1 = 3.0, Y = GY;
        floor(mShopFloor, X0, Z0, X1, Z1, Y);
        ceilQ(mShopWall, X0, Z0, X1, Z1, -0.3);
        wallRun(mShopWall, 'z', X0 - 0.075, 0.15, Z0, Z1, Y, -0.3, [], { solid: false, sides: 1 });
        wallRun(mShopWall, 'x', Z0 - 0.075, 0.15, X0, X1, Y, -0.3, [], { solid: false, sides: 1 });
        wallRun(mShopWall, 'x', Z1 + 0.075, 0.15, X0, X1, Y, -0.3, [], { solid: false, sides: 2 });
        boxW(mKitchen, X0 + 0.45, Y + 0.5, 0.2, 0.6, 1.0, 3.6, 63);                       // the drinks counter
        boxW(mWorktop, X0 + 0.45, Y + 1.02, 0.2, 0.66, 0.04, 3.66, 63);
        /* the roller shutter: half down over the open front, its box */
        vquadX(mShutter, X1 + 0.02, Z0 + 0.1, Z1 - 0.1, Y + 1.55, -0.55, 1);
        boxW(mShutter, X1 + 0.02, Y + 1.53, 0, 0.05, 0.05, Z1 - Z0 - 0.2, 63);
        boxW(mFacades[0], X1 + 0.14, -0.42, 0, 0.24, 0.26, Z1 - Z0, 63);
        boxW(mMoulding, STREET.face + 0.11, 0.0, 0, 0.2, 0.62, Z1 - Z0 - 0.56, 2 | 1 | 16 | 32);   // the signboard over the five-foot way, its edges
        vquadX(mSign, STREET.face + 0.212, Z0 + 0.3, Z1 - 0.3, -0.3, 0.3, 1, true);
      }
      /* the blocks that close the street's two ends (a cross street's corner), their windows real */
      for (const zE of [UNITS[0].z0 - 0.05, UNITS[UNITS.length - 1].z1 + 0.05]) { const f = zE < 0 ? 1 : -1, mat = mFacades[zE < 0 ? 3 : 1];
        boxW(mat, 8.6, GY + 7.5, zE - f * 3.8, 30, 15, 7.6, 63);
        for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { const x0 = -5.5 + i * 4.2, y0 = GY + 4.2 + j * 3.4;
          vquadZ(rr() < 0.25 ? mLitRoom : mDarkRoom, zE + f * 0.02, x0, x0 + 1.6, y0, y0 + 1.9, f);
          boxW(mMoulding, x0 + 0.8, y0 - 0.06, zE + f * 0.05, 1.8, 0.1, 0.1, 63); } }
      flush(streetG);
      /* THE ROW AS SUCH A ROW REALLY IS (1 Jan 2027, Chad's R363, R391, R392: "buildings, floor, wall, environments, objects, props"): the shophouses, the five-foot way, the road and the terrace across it, modelled from photographs of ours (masters/up/e5c1/row/row.py): arched windows under fanlights with louvred shutters, moulded pilasters with tiles set in them, eaves of clay on their brackets, painted
         signboards, roller shutters, the coffee shop half shut with its light on, the drain and its covers; its light followed once, at his hour. It stands where the old one stood, metre for metre; that stays behind it, undrawn. At her window at night it is as dim as a street is from a lit room */
      if (ctx.props && ctx.props.place) ctx.props.place(streetG, 'ph_row', { paints: { slat: [0.20, 0.27, 0.38], slat2: [0.14, 0.17, 0.26], five: [2.2, 2.1, 1.95] }, light: ['ph_rowa', 'ph_rowb'], shade: 'ph_rows', env: 'ph_rowenv', film: 1.25, shine: 1, sun: [0, 1, 0], gain: 3, power: 0.0001, top: 2.2, lamp: 1, fog: false,
        with: () => [...streetG.children.filter(o => o !== things.streetDoorPivot && !/^place:/.test(o.name)), ...STREETPOOLS.map(r => r.q)], then: (g, U) => { things.row = { g, U, top: U.top.value, k: 1 }; } });
    }

    /* ================================================================ HIS HOME (the plan's 5.4): a high-floor condominium
       flat at night and at dawn. New on purpose: episode 3 chapter 5's night was his HDB bedroom, and this must not look
       like it */
    /* (flush() for some paints only, what is laid so far: a piece that a modelled place will stand for is merged apart from what stays) */
    function flushOnly(parent, list) {
      const keep = new Map(batches); batches.clear(); for (const m of list) if (keep.has(m)) { batches.set(m, keep.get(m)); keep.delete(m); }
      flush(parent); for (const [m, b] of keep) batches.set(m, b);
    }
    /* HIS FLAT AS SUCH A CONDOMINIUM FLAT REALLY IS (2 Jan 2027, Chad's R391 and R392, R363: "even in buildings, floor, wall, environments, objects, props"). Modelled whole from photographs (masters/up/e5c1/flat/flat.py): the living room under its plaster box with the curtains drawn back to the ends of the glass, the kitchen's
       shadow-gapped fronts, its stone top, sink, hob and hood, the glass wall on its flush track, the balcony's tiles and its glass rail between steel posts, the passage, the bedroom, and the neighbours' balconies round his. Every wall, opening, pane and counter stands where his stood; what stood for each is merged apart (hisWas), laid
       aside, never taken out, and comes back if the file never lands. His doors, furniture, altar, bag, kettle, the oven's clock, the bathroom with its shower and the corridor stay as he gave them */
    const HISREAL = !!(ctx.props && ctx.props.has && ctx.props.has('ph_e5flat')), hisWas = HISREAL ? new THREE.Group() : hisG; if (HISREAL) { hisWas.name = 'flatWas'; hisG.add(hisWas); }
    {
      const H = FLAT.ceil;
      /* the floors: large porcelain tiles through the flat, the bathroom's own tiles, the corridor's carpet, the balcony */
      floor(mPorcelain, LIV.x0, LIV.z0, LIV.x1, LIV.z1, 0);
      floor(mPorcelain, PASS.x0, PASS.z0, PASS.x1, PASS.z1, 0);
      floor(mPorcelain, BED.x0, BED.z0, BED.x1, BED.z1, 0);
      floor(mBathTile, BATH.x0, BATH.z0, BATH.x1, BATH.z1, 0);
      floor(mCorrTile, CORR.x0, CORR.z0, CORR.x1, CORR.z1, 0);
      floor(mPorcelain, BALC.x0, BALC.z0, BALC.x1, BALC.z1, -0.05);
      /* THE DOORWAYS' FLOORS (R84, Chad: "Yes fix the doorways"): each room's floor stopped at its wall, so where a doorway
         is cut through the wall its thickness had no floor under it, the night's navy showing through
         (tools/probes/floorgap.mjs found three strips: the front door's 12 cm, the bathroom door's 12 cm, and 6 cm under the
         balcony's glass the whole width of the room). Each is the room's own tiles carried through the doorway (laid by
         the world's metres, so the joints run on), edge to edge with the floors beside it, never over them (no shared
         plane): his tiles to the corridor's carpet, the bathroom's tiles to the bedroom's, and his tiles to the balcony's
         edge, its 5 cm drop to the balcony faced down to under the balcony's floor. (A dark granite threshold was tried
         first: at night it read as the same black gap, photographed from the bedroom and the balcony) */
      floor(mPorcelain, HX - 4.2, CORR.z1, HX - 3.4, LIV.z0, 0);
      floor(mBathTile, HX + 5.1, BATH.z1, HX + 5.8, BED.z0, 0);
      boxW(mPorcelain, (BALC.x0 + BALC.x1) / 2, -0.1, (LIV.z1 + BALC.z0) / 2, BALC.x1 - BALC.x0, 0.2, BALC.z0 - LIV.z1, 1 | 16);
      /* the ceilings */
      for (const R of [LIV, PASS, BED]) ceilQ(mHisCeil, R.x0, R.z0, R.x1, R.z1, H);
      ceilQ(mBathTile, BATH.x0, BATH.z0, BATH.x1, BATH.z1, 2.4);
      ceilQ(mCorrCeil, CORR.x0, CORR.z0, CORR.x1, CORR.z1, 2.6);
      ceilQ(mSlab, BALC.x0, BALC.z0, BALC.x1, BALC.z1, H);
      /* THE LIVING ROOM'S WALLS: -x (the altar's), -z with his front door (x -4.2..-3.4) and the kitchen along it, +x with
         the passage's opening (z 0.2..1.8); the glass on +z is below */
      wallRun(mHisWall, 'z', LIV.x0 - 0.075, 0.15, LIV.z0 - 0.15, LIV.z1, 0, H, [], { sides: 1 });
      wallRun(mHisWall, 'x', LIV.z0 - 0.075, 0.15, LIV.x0 - 0.15, LIV.x1 + 0.15, 0, H, [{ a0: HX - 4.2, a1: HX - 3.4, y0: 0, y1: 2.12 }], { sides: 3, mat2: mCorrWall });
      wallRun(mHisWall, 'z', LIV.x1 + 0.075, 0.15, LIV.z0 - 0.15, LIV.z1, 0, H, [{ a0: PASS.z0, a1: PASS.z1, y0: 0, y1: 2.3 }], { sides: 2 });
      /* the passage's walls, the bedroom's: -x with its door (z 0.75..1.65), -z to the bathroom (its door x 5.1..5.8,
         open on the light), +x the bed's wall */
      wallRun(mHisWall, 'x', PASS.z0 - 0.075, 0.15, PASS.x0, PASS.x1, 0, H, [], { sides: 1 });
      wallRun(mHisWall, 'x', PASS.z1 + 0.075, 0.15, PASS.x0, PASS.x1, 0, H, [], { sides: 2 });
      wallRun(mHisWall, 'z', BED.x0 - 0.075, 0.15, BED.z0 - 0.15, BED.z1, 0, H, [{ a0: 0.75, a1: 1.65, y0: 0, y1: 2.12 }], { sides: 3 });
      wallRun(mHisWall, 'x', BED.z0 - 0.075, 0.15, BED.x0 - 0.15, BED.x1 + 0.15, 0, H, [{ a0: HX + 5.1, a1: HX + 5.8, y0: 0, y1: 2.12 }], { sides: 3, mat2: mBathTile });
      wallRun(mHisWall, 'z', BED.x1 + 0.075, 0.15, BED.z0 - 0.15, BED.z1, 0, H, [], { sides: 2 });
      wallRun(mBathTile, 'z', BATH.x0 - 0.075, 0.15, BATH.z0, BATH.z1, 0, H, [], { sides: 1 });
      wallRun(mBathTile, 'z', BATH.x1 + 0.075, 0.15, BATH.z0, BATH.z1, 0, H, [], { sides: 2 });
      wallRun(mBathTile, 'x', BATH.z0 - 0.075, 0.15, BATH.x0, BATH.x1, 0, H, [], { sides: 1 });
      if (HISREAL) flushOnly(hisWas, [mPorcelain, mHisWall, mHisCeil, mSlab]);
      /* THE SHOWER (R103, Chad, 2 Dec 2026: "improve the shower scene to actually look like he is taking a shower"): its glass
         screen (moved from x 5.0, which left a stall 0.6 m wide, to SHOWER.x1), on a chrome channel at its foot and a bar to the
         wall at its top; a chrome RAIN HEAD on its arm from the side wall, its face of nozzles; the MIXER on the side wall
         under it; a LINEAR DRAIN along the back wall's foot; a chrome shelf in the back corner with his two bottles. Each made
         in code (R13: a few clean shapes, their own surfaces) */
      boxW(mGlassHis, SHOWER.x1, 1.0, (SHOWER.z0 + SHOWER.z1) / 2, 0.01, 2.0, SHOWER.z1 - SHOWER.z0, 4 | 8);              // the shower's glass
      { const mChr = M({ color: 0xe0e4e6, roughness: 0.16, metalness: 0.35, emissive: 0x1c1e20 }), [hx, hy, hz] = SHOWER.head;
        const disc = (mat, x, y, z, r, h, n = 32) => geo(mat, new THREE.CylinderGeometry(r, r, h, n, 1, false), _gm.makeTranslation(x, y, z));
        boxW(mChr, SHOWER.x1, 0.012, (SHOWER.z0 + SHOWER.z1) / 2, 0.03, 0.024, SHOWER.z1 - SHOWER.z0, 63);           // its foot's channel
        bar(mChr, [SHOWER.x1, 2.0, SHOWER.z1 - 0.02], [SHOWER.x0, 2.0, SHOWER.z1 - 0.02], 0.009, 10);               // its stay to the wall
        /* the rain head: its arm out of the side wall, the drop to the head, the head's chrome rim and its face of nozzles */
        geo(mChr, new THREE.CylinderGeometry(0.032, 0.032, 0.012, 24, 1, false), new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(SHOWER.x0 + 0.006, 2.24, hz));   // (its wall flange)
        bar(mChr, [SHOWER.x0, 2.24, hz], [hx, 2.24, hz], 0.011, 12); bar(mChr, [hx, 2.24, hz], [hx, hy + 0.008, hz], 0.009, 10);
        disc(mChr, hx, hy, hz, SHOWER.r, 0.014, 48);
        const tN = (() => { const [c, x] = wCanvas(256, 256); x.fillStyle = '#b8bcbe'; x.fillRect(0, 0, 256, 256);
          x.fillStyle = '#2c3034'; for (let r = 18; r < 118; r += 13) { const n = Math.round(2 * Math.PI * r / 15); for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + r;
            x.beginPath(); x.arc(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, 2.6, 0, Math.PI * 2); x.fill(); } }
          return tex(done(THREE, c, false)); })();
        const mFace = M({ map: tN, roughness: 0.3, metalness: 0.3, emissive: 0x151617 });
        const face = new THREE.Mesh(new THREE.CircleGeometry(SHOWER.r * 0.93, 48), mFace); face.rotation.x = Math.PI / 2; face.position.set(hx, hy - 0.0075, hz); hisG.add(face); owned.push(face.geometry);
        /* the mixer on the side wall under it: its round plate and its lever */
        geo(mChr, new THREE.CylinderGeometry(0.072, 0.072, 0.012, 32, 1, false), new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(SHOWER.x0 + 0.006, 1.1, hz));
        disc(mChr, SHOWER.x0 + 0.03, 1.1, hz, 0.02, 0.03, 16); boxW(mChr, SHOWER.x0 + 0.05, 1.1, hz + 0.05, 0.022, 0.02, 0.11, 63);
        /* the linear drain along the back wall's foot: its stainless frame and its slotted grate */
        boxW(mChr, (SHOWER.x0 + SHOWER.x1) / 2, 0.002, SHOWER.z0 + 0.07, 0.7, 0.004, 0.07, 16);
        const tG = (() => { const [c, x] = wCanvas(256, 32); x.fillStyle = '#a8acae'; x.fillRect(0, 0, 256, 32); x.fillStyle = '#1c1e20'; for (let i = 6; i < 250; i += 9) x.fillRect(i, 8, 4, 16); return tex(done(THREE, c, false)); })();
        const mGr = M({ map: tG, roughness: 0.3, metalness: 0.3 });
        const gr = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.05), mGr); gr.rotation.x = -Math.PI / 2; gr.position.set((SHOWER.x0 + SHOWER.x1) / 2, 0.0045, SHOWER.z0 + 0.07); hisG.add(gr); owned.push(gr.geometry);
        /* a chrome shelf in the back corner, and his two bottles on it (a white one, a teal one, each its cap) */
        { const mFr = M({ color: 0xdfe6ea, roughness: 0.25, transparent: true, opacity: 0.55, depthWrite: false });
          boxW(mFr, SHOWER.x0 + 0.2, 1.15, SHOWER.z0 + 0.065, 0.32, 0.008, 0.11, 63);
          bar(mChr, [SHOWER.x0 + 0.04, 1.162, SHOWER.z0 + 0.118], [SHOWER.x0 + 0.36, 1.162, SHOWER.z0 + 0.118], 0.005, 8);
          for (const x of [SHOWER.x0 + 0.06, SHOWER.x0 + 0.34]) bar(mChr, [x, 1.145, SHOWER.z0 + 0.004], [x, 1.145, SHOWER.z0 + 0.118], 0.005, 8); }
        const label = (bg, ink, seed) => { const [c, x] = wCanvas(128, 128), r = rng(seed); x.fillStyle = bg; x.fillRect(0, 0, 128, 128);
          x.fillStyle = ink; x.fillRect(14, 22, 60, 12); for (let i = 0; i < 5; i++) x.fillRect(14, 50 + i * 12, 40 + r() * 50, 4); x.fillRect(14, 112, 100, 2); return tex(done(THREE, c, false)); };
        const bottle = (mat, cap, lab, x, z, h) => { const pts = []; for (const [r, y] of [[0, 0], [0.028, 0], [0.031, 0.006], [0.031, h * 0.72], [0.026, h * 0.86], [0.012, h * 0.93], [0.012, h], [0, h]]) pts.push(new THREE.Vector2(r, y));
          geo(mat, new THREE.LatheGeometry(pts, 20), _gm.makeTranslation(x, 1.155, z)); disc(cap, x, 1.155 + h + 0.015, z, 0.016, 0.03, 16);
          geo(lab, new THREE.CylinderGeometry(0.0314, 0.0314, h * 0.42, 20, 1, true, -1.2, 2.4), _gm.makeTranslation(x, 1.155 + h * 0.36, z)); };
        const mB1 = M({ color: 0xeeeeea, roughness: 0.45 }), mB2 = M({ color: 0x2f8f8a, roughness: 0.4 }), mCap = M({ color: 0x1c1c1c, roughness: 0.5 });
        const mL1 = M({ map: label('#f6f4ee', '#3a5a7a', 51094), roughness: 0.4 }), mL2 = M({ map: label('#e8f2ee', '#1e5c58', 51095), roughness: 0.4 });
        bottle(mB1, mCap, mL1, SHOWER.x0 + 0.11, SHOWER.z0 + 0.06, 0.19); bottle(mB2, mB1, mL2, SHOWER.x0 + 0.24, SHOWER.z0 + 0.065, 0.16);
        /* the bathroom's light: its ceiling's downlight, its spill on the shower's walls (look 'bath': on with bathLight) */
        disc(mChr, HX + 5.4, 2.395, -1.8, 0.06, 0.01, 24);
        glow(HX + 5.4, 2.37, -1.8, 0.5, 0xfff1dc, 0.55, hisG, 'bath');
        pool(SHOWER.x0 + 0.004, 1.5, (SHOWER.z0 + SHOWER.z1) / 2, 1.0, 1.6, 0xffeedd, 0.16, { rx: 0, ry: Math.PI / 2, parent: hisG, look: 'bath' });
        pool((SHOWER.x0 + SHOWER.x1) / 2, 1.4, SHOWER.z0 + 0.004, 0.85, 1.8, 0xffeedd, 0.14, { rx: 0, parent: hisG, look: 'bath' });
        pool((SHOWER.x0 + SHOWER.x1) / 2, 0.006, (SHOWER.z0 + SHOWER.z1) / 2, 0.8, 0.95, 0xffeedd, 0.18, { parent: hisG, look: 'bath' }); }
      if (HISREAL) flushOnly(hisG, [mGlassHis]);                                              // (the shower's own glass stays his)
      /* the skirting */
      /* (R84: the -z wall's skirting stops at his front door's jambs, x -4.25 and -3.35: it ran on across the doorway, a
         white board 8 cm high in front of the door's foot, photographed from his living room) */
      for (const [a, b] of [[LIV.x0, HX - 4.25], [HX - 3.35, LIV.x1]]) boxW(mHisSkirt, (a + b) / 2, 0.04, LIV.z0 + 0.006, b - a, 0.08, 0.012, 1);
      boxW(mHisSkirt, LIV.x0 + 0.006, 0.04, 0, 0.012, 0.08, LIV.z1 - LIV.z0, 4);
      /* THE KITCHEN COUNTER along the -z wall (x -0.5..2.9): gloss fronts, a dark stone top, a sink and its tap, a built-in
         oven with its clock (ending B reads 3:41 on it: `ovenClock`), the drawer the pills are in (ending C), the wall
         cabinets; a tall cabinet at its end (the fridge built in) */
      const KX0 = HX - 0.5, KX1 = HX + 2.3, KZ = LIV.z0 + 0.31;
      boxW(mGloss, (KX0 + KX1) / 2, 0.44, KZ, KX1 - KX0, 0.88, 0.6, 1 | 4 | 8);
      boxW(mStoneTop, (KX0 + KX1) / 2, 0.9, KZ, KX1 - KX0 + 0.02, 0.04, 0.64, 63);
      /* the fronts' joints at the doors' own edges: the drawer's front x -0.2..0.4 over its cupboard door, the oven's x 1.45..2.05
         (30 Nov, PLAY: on the old 0.6 m grid a joint ran down through the middle of the drawer's pull, a cross on the front) */
      for (const x of [-0.2, 0.4, 1.0, 1.45, 2.05]) boxW(mAlu, HX + x, 0.44, KZ + 0.302, 0.006, 0.82, 0.004, 1);
      /* the drawer's pull (ending C's drawer, its front x -0.2..0.4, y 0.7..0.86) and the joint under the drawer */
      boxW(mAlu, HX + 0.1, 0.78, KZ + 0.302, 0.4, 0.012, 0.004, 1);
      boxW(mAlu, HX + 0.1, 0.7, KZ + 0.302, 0.6, 0.006, 0.004, 1);
      boxW(mSteelSink, HX + 0.95, 0.925, KZ, 0.55, 0.01, 0.4, 16);
      bar(mAlu, [HX + 0.95, 0.92, KZ - 0.24], [HX + 0.95, 1.2, KZ - 0.24], 0.012);
      bar(mAlu, [HX + 0.95, 1.2, KZ - 0.24], [HX + 0.95, 1.2, KZ - 0.06], 0.012);
      boxW(mStoneTop, HX + 1.75, 0.5, KZ + 0.3, 0.58, 0.58, 0.01, 1);                          // the oven's glass door
      boxW(mGloss, (KX0 + KX1) / 2, 1.95, LIV.z0 + 0.18, KX1 - KX0, 0.7, 0.34, 1 | 4 | 8 | 32);
      boxW(mGloss, HX + 2.62, 1.2, KZ, 0.62, 2.4, 0.6, 1 | 4 | 8 | 16);
      boxW(mAlu, HX + 2.36, 1.2, KZ + 0.302, 0.012, 0.5, 0.004, 1);
      solidXZ(KX0 - 0.02, LIV.z0, HX + 2.95, LIV.z0 + 0.62, 1.4);
      /* HIS GLASS on +z: floor-to-ceiling panes in aluminium, the sliding door to the balcony (x -0.7..0.8, its moving
         panel the -x one: `balconyDoor`), the bedroom's glass the same */
      for (const [x0, x1] of [[LIV.x0, LIV.x1], [BED.x0, BED.x1]]) {
        boxW(mAlu, (x0 + x1) / 2, 0.03, LIV.z1, x1 - x0, 0.06, 0.12, 63); boxW(mAlu, (x0 + x1) / 2, H - 0.03, LIV.z1, x1 - x0, 0.06, 0.12, 63);
        for (let x = x0; x <= x1 + 1e-6; x += (x1 - x0) / Math.round((x1 - x0) / 1.25)) boxW(mAlu, x, H / 2, LIV.z1, 0.06, H, 0.1, 63);
      }
      boxW(mHisWall, (LIV.x1 + BED.x0) / 2, H / 2, LIV.z1 - 0.075 + 0.075, BED.x0 - LIV.x1, H, 0.3, 1 | 16);   // the wall between his two glass walls (the passage's end)
      /* the balcony: its slab's edge, the glass balustrade and its rail, the slab's soffit seen from below by nobody */
      /* (R83: the slab's edge stood with its top in the balcony's tiled floor, y -0.05, along its last 6 cm at the
         balustrade's foot, grey and tile fighting there (coplanar.mjs): it lies 3 mm lower now, under the tiles) */
      boxW(mSlab, (BALC.x0 + BALC.x1) / 2, -0.2 - 0.003, BALC.z1, BALC.x1 - BALC.x0, 0.3, 0.12, 63);
      boxW(mAlu, (BALC.x0 + BALC.x1) / 2, BALC.rail, BALC.z1 - 0.04, BALC.x1 - BALC.x0, 0.05, 0.06, 63);
      boxW(mGlassHis, (BALC.x0 + BALC.x1) / 2, BALC.rail / 2, BALC.z1 - 0.04, BALC.x1 - BALC.x0, BALC.rail - 0.05, 0.01, 1 | 2);
      wallRun(mCorrWall, 'x', LIV.z0 - 0.075, 0.15, CORR.x0, LIV.x0 - 0.15, 0, 2.6, [], { solid: false, sides: 2 });   // the corridor's near wall past his flat
      for (const x of [BALC.x0, BALC.x1]) boxW(mSlab, x, H / 2, (BALC.z0 + BALC.z1) / 2, 0.25, H + 0.3, BALC.z1 - BALC.z0 + 0.12, 63);
      solidXZ(LIV.x0, LIV.z1 - 0.06, BED.x1, LIV.z1 + 0.06, 2.6);                            // the glass is solid in play (ending D's door is a film's)
      if (HISREAL) flushOnly(hisWas, [mHisSkirt, mGloss, mStoneTop, mAlu, mSteelSink, mHisWall, mSlab, mGlassHis, mPorcelain]);
      /* THE CORRIDOR: the carpet, its walls, the window at its end over the city, his neighbours' doors (models) */
      wallRun(mCorrWall, 'x', CORR.z0 - 0.075, 0.15, CORR.x0, CORR.x1, 0, 2.6, [], { solid: false, sides: 1 });
      wallRun(mCorrWall, 'z', CORR.x1 + 0.075, 0.15, CORR.z0, CORR.z1, 0, 2.6, [], { solid: false, sides: 2 });
      wallRun(mCorrWall, 'z', CORR.x0 - 0.075, 0.15, CORR.z0, CORR.z1, 0, 2.6, [{ a0: CORR.z0 + 0.3, a1: CORR.z1 - 0.3, y0: 0.8, y1: 2.3 }], { solid: false, sides: 1 });
      quad(mGlassHis, [CORR.x0 - 0.075, 0.8, CORR.z0 + 0.3], [CORR.x0 - 0.075, 0.8, CORR.z1 - 0.3], [CORR.x0 - 0.075, 2.3, CORR.z1 - 0.3], [CORR.x0 - 0.075, 2.3, CORR.z0 + 0.3]);
      /* (R83: the head's underside lay in the door opening's white soffit, y 2.12, for the 2 cm it reaches into the wall,
         veneer and plaster fighting there seen from the corridor (coplanar.mjs): it sits 3 mm lower now, its underside
         over the soffit and 3 mm down into its jambs' tops, so no gap opens over them) */
      boxW(mVeneer, HX - 3.8, 2.16 - 0.003, LIV.z0 - 0.15, 0.92, 0.08, 0.04, 63);           // his door's head
      /* the keycard reader beside it (R103: a reader, not a block: a slim dark housing, its black glass face with the
         contactless mark and a small green lamp) */
      { const mH = M({ color: 0x24272a, roughness: 0.35, metalness: 0.3 });
        boxW(mH, HX - 3.32, 1.05, LIV.z0 - 0.16, 0.06, 0.12, 0.02, 63);
        const [c, x] = wCanvas(64, 128); x.fillStyle = '#0c0e10'; x.fillRect(0, 0, 64, 128);
        x.strokeStyle = 'rgba(220,230,240,0.85)'; x.lineWidth = 3; for (const r of [8, 15, 22]) { x.beginPath(); x.arc(22, 56, r, -0.75, 0.75); x.stroke(); }
        x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(4, 4, 56, 30);
        const mF = B({ map: tex(done(THREE, c, false)) }), q = new THREE.Mesh(new THREE.PlaneGeometry(0.052, 0.104), mF);
        q.position.set(HX - 3.32, 1.05, LIV.z0 - 0.1705); q.rotation.y = Math.PI; hisG.add(q); owned.push(q.geometry);
        glow(HX - 3.32, 1.09, LIV.z0 - 0.176, 0.016, 0x40ff80, 0.75, hisG, 'corr'); }
      for (const x of [HX - 4.22, HX - 3.38]) boxW(mVeneer, x, 1.06, LIV.z0 - 0.075, 0.06, 2.12, 0.2, 63);   // the door's jambs (its leaf's edges in them)
      boxW(mVeneer, HX - 3.8, 2.15, LIV.z0 + 0.03, 0.9, 0.06, 0.02, 63);
      if (HISREAL) flushOnly(hisG, [mGlassHis]);                                              // (the corridor's window stays his)
      /* HIS BLOCK'S FACE round his windows (the neighbours' balconies beside and over and under his, the tower's walls),
         seen from his balcony and along his glass */
      for (let k = -3; k <= 3; k++) {
        const y = k * 3.0;
        for (const [x0, x1] of [[HX - 16, HX - 4.85], [HX + 8.45, HX + 18], [BALC.x0, BALC.x1]]) {
          if (k === 0 && x0 === BALC.x0) continue;
          boxW(mSlab, (x0 + x1) / 2, y - 0.2, (BALC.z0 + BALC.z1) / 2, x1 - x0, 0.3, BALC.z1 - BALC.z0, 63);
          boxW(mAlu, (x0 + x1) / 2, y + BALC.rail, BALC.z1 - 0.04, x1 - x0, 0.05, 0.06, 63);
          boxW(mGlassHis, (x0 + x1) / 2, y + BALC.rail / 2, BALC.z1 - 0.04, x1 - x0, BALC.rail - 0.05, 0.01, 1);
          if (k !== 0) boxW(mDarkRoom, (x0 + x1) / 2, y + 1.4, LIV.z1 + 0.02, x1 - x0, 2.8, 0.02, 1);
        }
        if (k !== 0) boxW(mDarkRoom, (BED.x0 + BED.x1) / 2, y + 1.4, LIV.z1 + 0.02, BED.x1 - BED.x0, 2.8, 0.02, 1);
      }
      /* (R83, 1 Dec 2026: "There is also a flickering texture back in the player's own room scene". These two walls of his
         block start a metre inside his glass, and each one's room-side face lay in his own wall's face there, z 1.5 to 2.5:
         at x -4.6 in the living room past the altar, and at x 8.2 at his bed's head behind the bedside stool and its clock,
         the concrete's grey and the white paint fighting over 2.8 m² each (coplanar.mjs). Each face stands 3 mm back inside
         his wall now, v19.3's law; its outer face is where it was) */
      boxW(mSlab, HX - 4.75 - 0.0015, 0, 3.0, 0.3 - 0.003, 24, 3.0, 63); boxW(mSlab, HX + 8.35 + 0.0015, 0, 3.0, 0.3 - 0.003, 24, 3.0, 63);
      if (HISREAL) flushOnly(hisWas, [mSlab, mAlu, mGlassHis, mDarkRoom]);
      /* R103 (Chad, 2 Dec 2026: "For the cutscene back at the player's apartment, improve the look of the corridor, its still
         too basic and plain"). A Singapore residential corridor at night, as the real kind of place is (v24.22), every piece
         made in code (R13: a few clean shapes each, never a block of colour: each has its own texture and its proud edges):
         THE WALLS two-toned as such corridors are, a warm grey dado to 1.05 m under a slim aluminium rail, the cream paint
         over it, a dark tile skirting at the foot; each FRONT DOOR set in a timber-laminate surround with its unit number on
         a brushed-steel plate and a coir mat before it; THE STAIR'S FIRE DOOR near the window end, grey enamel, its wired
         vision panel and push bar, a KEEP CLOSED notice, and the green EXIT sign lit over it; a red HOSE REEL cabinet and
         an extinguisher on the far wall; the electrical RISER's louvred steel doors across from his own door; a white
         CEILING with its smoke detectors, sprinkler heads and a camera dome; the WINDOW at the end framed in dark
         aluminium (a mullion, a transom, a stone sill); and the light bars' long reflections on the polished floor (painted,
         look 'corr'). Nothing here is walked into: every piece stands on a wall or lies on the floor */
      {
        const NW = LIV.z0 - 0.15, FW = CORR.z0;                       // the near wall's corridor face (his flat's), the far wall's
        const zc = (CORR.z0 + CORR.z1) / 2;
        const art = (w, h, draw) => { const [c, x] = wCanvas(w, h); draw(x, w, h); return tex(done(THREE, c, false)); };
        const mDado = M({ map: wPic(wPaint('#b4a894', 51041, 120, 0.014), 1.4, 1.4), roughness: 0.82, emissive: 0x100d08 });
        const mSkirtT = M({ map: wPic(wTiles(256, 1, [72, 70, 66], '#3a3936', 51043, 0.06, 30), 0.6, 0.1), roughness: 0.35 });
        const mRail = M({ color: 0xb8bcbf, roughness: 0.35, metalness: 0.55 });
        /* timber laminate, its grain upright: a warm teak, each strip its own shade, the grain's fine lines drawn along it */
        const grain = (() => { const [c, x] = wCanvas(256, 512), r = rng(51044);
          x.fillStyle = '#7a5638'; x.fillRect(0, 0, 256, 512);
          for (let s = 0; s < 8; s++) { const k = 0.9 + r() * 0.18; x.fillStyle = `rgba(${(122 * k) | 0},${(86 * k) | 0},${(56 * k) | 0},0.55)`; x.fillRect(s * 32, 0, 32, 512);
            x.fillStyle = 'rgba(40,24,14,0.35)'; x.fillRect(s * 32, 0, 1, 512); }
          for (let g = 0; g < 260; g++) { const gx = r() * 256, a = 0.05 + r() * 0.12, wv = 1 + r() * 3; x.strokeStyle = `rgba(52,32,18,${a})`; x.lineWidth = 0.6 + r();
            x.beginPath(); x.moveTo(gx, 0); for (let y = 0; y <= 512; y += 32) x.lineTo(gx + Math.sin(y / 70 + g) * wv, y); x.stroke(); }
          return c; })();
        const mLam = M({ map: wPic(grain, 0.64, 1.28), roughness: 0.55 });
        /* a front door's surround (its two sides and its head, 2 mm proud of the wall) and its unit plate; f +1 a wall facing +z */
        const surround = (x, Z, f, half, plate, side) => {
          const zp = Z + f * 0.002, faces = f > 0 ? 1 : 2;
          for (const s of [-1, 1]) boxW(mLam, x + s * (half + 0.16), 1.17, zp - f * 0.001, 0.32, 2.34, 0.002, faces);
          boxW(mLam, x, 2.27, zp - f * 0.001, 2 * half, 0.14, 0.002, faces);
          const tP = art(256, 112, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d6d6d2'); g.addColorStop(1, '#a9aaa6'); c.fillStyle = g; c.fillRect(0, 0, w, h);
            for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,255,255,${0.05 + (i % 3) * 0.03})`; c.fillRect(0, (i * 37) % h, w, 1); }
            c.strokeStyle = '#7a7b78'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4);
            c.fillStyle = '#1b1c1e'; c.font = 'bold 64px Arial, Helvetica, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(plate, w / 2, h / 2 + 3); });
          const mP = M({ map: tP, roughness: 0.4, metalness: 0.3 });
          const px = x + side * (half + 0.16), pz = zp + f * 0.004;
          const q = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.07), mP); q.position.set(px, 1.58, pz); q.rotation.y = f > 0 ? 0 : Math.PI; hisG.add(q); owned.push(q.geometry);
        };
        /* the two neighbours' doors on the far wall (their models stand 4 cm off it), his own on the near wall (its jambs at
           -4.25 and -3.35, the reader at -3.32: its surround starts past the reader) */
        surround(HX - 6.8, FW, 1, 0.56, '#21-06', -1);
        surround(HX + 1.8, FW, 1, 0.56, '#21-04', 1);
        { const zp = NW - 0.002; for (const [a, b] of [[HX - 4.62, HX - 4.28], [HX - 3.26, HX - 2.94]]) boxW(mLam, (a + b) / 2, 1.17, zp + 0.001, b - a, 2.34, 0.002, 2);
          boxW(mLam, HX - 3.8, 2.27, zp + 0.001, 0.94, 0.14, 0.002, 2); }
        { const tP = art(256, 112, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#d6d6d2'); g.addColorStop(1, '#a9aaa6'); c.fillStyle = g; c.fillRect(0, 0, w, h);
            for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,255,255,${0.05 + (i % 3) * 0.03})`; c.fillRect(0, (i * 37) % h, w, 1); }
            c.strokeStyle = '#7a7b78'; c.lineWidth = 4; c.strokeRect(2, 2, w - 4, h - 4);
            c.fillStyle = '#1b1c1e'; c.font = 'bold 64px Arial, Helvetica, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('#21-05', w / 2, h / 2 + 3); });
          const mP = M({ map: tP, roughness: 0.4, metalness: 0.3 });
          const q = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.07), mP); q.position.set(HX - 4.45, 1.58, NW - 0.005); q.rotation.y = Math.PI; hisG.add(q); owned.push(q.geometry); }
        /* THE TWO-TONED WALLS: the dado to 1.05 under its rail, the skirting at the foot; each run broken where a door's
           surround or a door stands (the fire door, his door, the riser, the neighbours') */
        const runs = (Z, f, cuts) => { const faces = f > 0 ? 1 : 2; let a = CORR.x0;
          const piece = (a, b) => { if (b - a < 0.02) return; const cx = (a + b) / 2, w = b - a;
            boxW(mDado, cx, 0.59, Z + f * 0.0015, w, 0.92, 0.002, faces);
            boxW(mSkirtT, cx, 0.065, Z + f * 0.006, w, 0.13, 0.01, faces | 16);
            boxW(mRail, cx, 1.06, Z + f * 0.008, w, 0.024, 0.014, faces | 16 | 32); };
          for (const [c0, c1] of cuts.slice().sort((p, q) => p[0] - q[0])) { piece(a, c0); a = c1; }
          piece(a, CORR.x1); };
        runs(FW, 1, [[HX - 6.8 - 0.88, HX - 6.8 + 0.88], [HX + 1.8 - 0.88, HX + 1.8 + 0.88], [HX - 3.12, HX - 1.88]]);
        runs(NW, -1, [[HX - 4.62, HX - 2.94], [HX - 9.06, HX - 7.94]]);
        /* THE CEILING: white, its detectors (a squat white drum), sprinkler heads (a small chrome rose) and a camera dome */
        const mWhite = M({ color: 0xf2f2ee, roughness: 0.6 });
        const disc = (mat, x, y, z, r, h, n = 20) => geo(mat, new THREE.CylinderGeometry(r, r * 1.04, h, n, 1, false), _gm.makeTranslation(x, y, z));
        for (const x of [HX - 7.0, HX - 4.4, HX - 1.8, HX + 0.8]) { disc(mWhite, x, 2.585, zc + 0.25, 0.055, 0.03); disc(mWhite, x, 2.566, zc + 0.25, 0.045, 0.012); }
        for (const x of [HX - 9.0, HX - 6.4, HX - 3.8, HX - 1.2, HX + 1.4]) { disc(mRail, x, 2.592, zc - 0.3, 0.018, 0.016, 12); disc(mRail, x, 2.578, zc - 0.3, 0.006, 0.014, 8); }
        { const mDome = M({ color: 0x14171a, roughness: 0.12, metalness: 0.5 });
          disc(mWhite, HX - 8.2, 2.582, CORR.z0 + 0.32, 0.085, 0.035);
          geo(mDome, new THREE.SphereGeometry(0.062, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), _gm.makeTranslation(HX - 8.2, 2.565, CORR.z0 + 0.32)); }
        /* THE STAIR'S FIRE DOOR on the near wall, its frame, its vision panel, its push bar and its notice */
        { const x = HX - 8.5, Z = NW, mEn = M({ color: 0x868b8e, roughness: 0.42, metalness: 0.15 }), mFr = M({ color: 0x5a5f62, roughness: 0.5 });
          const mVis = M({ color: 0x16202a, roughness: 0.08, metalness: 0.35 });
          boxW(mEn, x, 1.04, Z - 0.022, 0.92, 2.08, 0.04, 2 | 4 | 8 | 16);
          for (const s of [-1, 1]) boxW(mFr, x + s * 0.5, 1.07, Z - 0.026, 0.07, 2.14, 0.05, 2 | 4 | 8);
          boxW(mFr, x, 2.165, Z - 0.026, 1.07, 0.07, 0.05, 2 | 16 | 32);
          boxW(mFr, x + 0.24, 1.5, Z - 0.0435, 0.19, 0.66, 0.001, 2);              // (the leaf's face at Z - 0.042; its frame 2 mm out,
          boxW(mVis, x + 0.24, 1.5, Z - 0.0455, 0.15, 0.62, 0.001, 2);             //  the wired glass 2 mm out again)
          bar(mRail, [x - 0.36, 1.0, Z - 0.09], [x + 0.36, 1.0, Z - 0.09], 0.017, 10);
          for (const s of [-1, 1]) bar(mRail, [x + s * 0.36, 1.0, Z - 0.09], [x + s * 0.36, 1.0, Z - 0.042], 0.012, 8);
          const tN = art(256, 96, (c, w, h) => { c.fillStyle = '#c8211b'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.textAlign = 'center'; c.textBaseline = 'middle';
            c.font = 'bold 30px Arial, Helvetica, sans-serif'; c.fillText('FIRE DOOR', w / 2, 32); c.font = 'bold 24px Arial, Helvetica, sans-serif'; c.fillText('KEEP CLOSED', w / 2, 68); });
          const mN = M({ map: tN, roughness: 0.5 });
          const qn = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.083), mN); qn.position.set(x - 0.16, 1.5, Z - 0.044); qn.rotation.y = Math.PI; hisG.add(qn); owned.push(qn.geometry);
          /* the EXIT sign over it, lit: a white housing, its green face (a running figure and the word), its glow */
          const tE = art(256, 96, (c, w, h) => { c.fillStyle = '#0f8a3a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8fff0'; c.lineWidth = 5; c.strokeRect(5, 5, w - 10, h - 10);
            c.fillStyle = '#f2fff6'; c.font = 'bold 54px Arial, Helvetica, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('EXIT', 104, h / 2 + 2);
            c.save(); c.translate(56, h / 2); c.lineCap = 'round'; c.strokeStyle = '#f2fff6'; c.lineWidth = 7;
            c.beginPath(); c.arc(6, -26, 7, 0, Math.PI * 2); c.fillStyle = '#f2fff6'; c.fill();
            c.beginPath(); c.moveTo(2, -16); c.lineTo(-4, 6); c.lineTo(10, 26); c.moveTo(-4, 6); c.lineTo(-18, 22); c.moveTo(0, -10); c.lineTo(16, -2); c.moveTo(0, -10); c.lineTo(-16, -6); c.stroke(); c.restore(); });
          const mE = new THREE.MeshBasicMaterial({ map: tE }); mats.push(mE);
          boxW(mWhite, x, 2.33, Z - 0.03, 0.4, 0.16, 0.06, 2 | 4 | 8 | 16 | 32);
          const qe = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.135), mE); qe.position.set(x, 2.33, Z - 0.0612); qe.rotation.y = Math.PI; hisG.add(qe); owned.push(qe.geometry);
          glow(x, 2.33, Z - 0.12, 0.75, 0x33ff88, 0.28, hisG, 'corr');
          pool(x, 2.33, Z - 0.004, 1.3, 0.9, 0x40ff90, 0.08, { rx: 0, ry: Math.PI, parent: hisG, look: 'corr' }); }
        /* THE HOSE REEL cabinet on the far wall, near the window end, the reel seen through its glass; an extinguisher by it */
        { const x = HX - 8.62, Z = FW, mRed = M({ color: 0xb2231b, roughness: 0.4, metalness: 0.1 });
          boxW(mRed, x, 1.42, Z + 0.08, 0.74, 0.96, 0.16, 1 | 4 | 8 | 16 | 32);
          const tR = art(256, 320, (c, w, h) => { c.fillStyle = '#b2231b'; c.fillRect(0, 0, w, h);
            c.fillStyle = '#ffffff'; c.font = 'bold 34px Arial, Helvetica, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('HOSE REEL', w / 2, 30);
            c.fillStyle = '#2a0f0c'; c.fillRect(22, 58, w - 44, h - 80);
            c.save(); c.translate(w / 2, 58 + (h - 80) / 2);
            for (let r = 92; r > 30; r -= 7) { c.strokeStyle = r % 2 ? '#7a1712' : '#a11f17'; c.lineWidth = 6; c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke(); }
            c.fillStyle = '#c8c8c4'; c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill(); c.fillStyle = '#6a6a66'; c.beginPath(); c.arc(0, 0, 9, 0, Math.PI * 2); c.fill(); c.restore();
            const g = c.createLinearGradient(0, 58, w, h); g.addColorStop(0, 'rgba(255,255,255,0.0)'); g.addColorStop(0.45, 'rgba(255,255,255,0.16)'); g.addColorStop(0.55, 'rgba(255,255,255,0.0)');
            c.fillStyle = g; c.fillRect(22, 58, w - 44, h - 80);
            c.strokeStyle = '#7d1812'; c.lineWidth = 6; c.strokeRect(19, 55, w - 38, h - 74); });
          const mRf = M({ map: tR, roughness: 0.35 });
          const qr = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.875), mRf); qr.position.set(x, 1.42, Z + 0.1615); hisG.add(qr); owned.push(qr.geometry);
          const ex = x + 0.58, ez = Z + 0.13, mBlk = M({ color: 0x1a1a1a, roughness: 0.6 });
          geo(mRed, new THREE.CylinderGeometry(0.075, 0.075, 0.44, 20, 1, false), _gm.makeTranslation(ex, 0.25, ez));
          geo(mRed, new THREE.SphereGeometry(0.075, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), _gm.makeTranslation(ex, 0.47, ez));
          disc(mBlk, ex, 0.565, ez, 0.022, 0.05, 12); boxW(mBlk, ex + 0.02, 0.6, ez, 0.12, 0.018, 0.03);
          bar(mBlk, [ex - 0.03, 0.56, ez + 0.02], [ex - 0.09, 0.3, ez + 0.07], 0.009, 8);
          const tL = art(128, 128, (c, w, h) => { c.fillStyle = '#f4f2ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#b2231b'; c.fillRect(0, 0, w, 22);
            c.fillStyle = '#222'; for (let i = 0; i < 6; i++) c.fillRect(12, 34 + i * 14, 70 + ((i * 29) % 34), 5); });
          const mL = M({ map: tL, roughness: 0.6 });
          geo(mL, new THREE.CylinderGeometry(0.0765, 0.0765, 0.16, 20, 1, true, -0.9, 1.8), _gm.makeTranslation(ex, 0.28, ez)); }
        /* THE RISER: louvred steel doors on the far wall, across from his own */
        { const x = HX - 2.5, Z = FW, mSt = M({ color: 0x7c8284, roughness: 0.45, metalness: 0.2 }), mFr = M({ color: 0x5a5f62, roughness: 0.5 });
          const tLv = art(128, 256, (c, w, h) => { c.fillStyle = '#7c8284'; c.fillRect(0, 0, w, h); for (let y = 8; y < h - 8; y += 12) { c.fillStyle = '#4a4f52'; c.fillRect(10, y, w - 20, 5); c.fillStyle = '#9aa0a2'; c.fillRect(10, y + 5, w - 20, 2); } });
          const mLv = M({ map: tLv, roughness: 0.5, metalness: 0.2 });
          for (const s of [-1, 1]) { boxW(mSt, x + s * 0.28, 1.04, Z + 0.02, 0.55, 2.06, 0.03, 1 | 4 | 8 | 16);
            const ql = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.62), mLv); ql.position.set(x + s * 0.28, 0.52, Z + 0.0362); hisG.add(ql); owned.push(ql.geometry);
            const qu = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.4), mLv); qu.position.set(x + s * 0.28, 1.72, Z + 0.0362); hisG.add(qu); owned.push(qu.geometry); }
          for (const s of [-1, 1]) boxW(mFr, x + s * 0.585, 1.07, Z + 0.024, 0.05, 2.14, 0.045, 1 | 4 | 8);
          boxW(mFr, x, 2.165, Z + 0.024, 1.22, 0.06, 0.045, 1 | 16 | 32);
          bar(mRail, [x - 0.05, 0.98, Z + 0.07], [x - 0.05, 1.18, Z + 0.07], 0.01, 8); bar(mRail, [x + 0.05, 0.98, Z + 0.07], [x + 0.05, 1.18, Z + 0.07], 0.01, 8);
          /* (v29.1, R117: on a desktop the plate read "LECTRICAL RISE": at 30 px the words were wider than the plate's 256; the
             size now fitted to nine tenths of it) */
          const tS = art(256, 64, (c, w, h) => { c.fillStyle = '#f2f2ee'; c.fillRect(0, 0, w, h); c.fillStyle = '#1a1a1a'; let fs = 30; c.font = 'bold ' + fs + 'px Arial, Helvetica, sans-serif';
            const tw = c.measureText('ELECTRICAL RISER').width; if (tw > w * 0.9) { fs = Math.floor(fs * w * 0.9 / tw); c.font = 'bold ' + fs + 'px Arial, Helvetica, sans-serif'; }
            c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ELECTRICAL RISER', w / 2, h / 2 + 1); });
          const mS = M({ map: tS, roughness: 0.5 });
          const qs = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.075), mS); qs.position.set(x + 0.28, 1.42, Z + 0.0372); hisG.add(qs); owned.push(qs.geometry); }
        /* COIR MATS at the three doors: a woven brown, a darker border */
        { const tC = art(256, 160, (c, w, h) => { c.fillStyle = '#7d5f3c'; c.fillRect(0, 0, w, h); const r = rng(51045);
            for (let i = 0; i < 2600; i++) { const k = r(); c.fillStyle = k < 0.5 ? 'rgba(48,32,16,0.35)' : 'rgba(176,140,92,0.35)'; c.fillRect(r() * w, r() * h, 1 + r() * 3, 1); }
            c.strokeStyle = '#3f2c18'; c.lineWidth = 16; c.strokeRect(8, 8, w - 16, h - 16); });
          const mC = M({ map: tC, roughness: 1.0 });
          for (const [x, z] of [[HX - 6.8, FW + 0.34], [HX + 1.8, FW + 0.34], [HX - 3.8, NW - 0.3]]) {
            const m = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.012, 0.44), mC); m.position.set(x, 0.006, z); hisG.add(m); owned.push(m.geometry); } }
        /* THE WINDOW AT THE END: dark aluminium round it, a mullion and a transom, a stone sill */
        { const X = CORR.x0 - 0.075, mFr = M({ color: 0x3e4246, roughness: 0.42, metalness: 0.45 }), za = CORR.z0 + 0.3, zb = CORR.z1 - 0.3, zm = (za + zb) / 2;
          boxW(mFr, X, 2.27, zm, 0.08, 0.06, zb - za, 63); boxW(mFr, X, 0.83, zm, 0.08, 0.06, zb - za, 63);
          for (const z of [za + 0.03, zb - 0.03]) boxW(mFr, X, 1.55, z, 0.08, 1.5, 0.06, 63);
          boxW(mFr, X, 1.55, zm, 0.07, 1.38, 0.045, 63); boxW(mFr, X, 1.98, zm, 0.07, 0.04, zb - za - 0.12, 63);
          boxW(mStoneTop, CORR.x0 + 0.06, 0.785, zm, 0.2, 0.03, zb - za + 0.1, 63); }
        /* the light bars' long reflections in the polished tiles */
        for (const x of CORRBAR.xs) pool(x, 0.006, zc, 1.35, 0.16, CORRBAR.light, 0.16, { parent: hisG, look: 'corr' });
      }
      flush(hisG);
      if (HISREAL && ctx.props && ctx.props.place) ctx.props.place(hisG, 'ph_e5flat', { paints: { wall: [0.88, 0.86, 0.84], ceil: 0.62, box: [0.38, 0.36, 0.33], drape: [1.5, 1.65, 1.33], btile: 1.4, splash: 1.4, cab: 1.22 }      /* (paint by paint from his own pictures of these rooms: tools/place/paintfit.py, R360) */, light: ['ph_e5flata', 'ph_e5flatb'], night: ['ph_e5flatan', 'ph_e5flatbn'], nightTop: 2.0, shade: 'ph_e5flats', env: 'ph_e5flatenv', sun: [1.6, 1, 3], warm: [1, 0.8, 0.55], gain: 1, power: 4.45, top: 3.4, film: 1.25, who: 0.62, lamp: 1, fog: false,
        with: () => [hisWas]      /* (his sun's long gold patches on the floor at dawn stay: laid aside with the rest, the morning of his endings had gone grey; found beside his own, 2 Jan 2027, R360) */, then: (g, U) => { things.flat = { U, k: '', tile: null }; g.traverse(q => { if (q.isMesh && q.name === 'place:tile' && !things.flat.tile) things.flat.tile = { m: q.material, c: q.material.color.clone() }; }); } });
    }
    /* how much of the sky's light and of the sun his rooms have at each of his hours: 11:52 pm and three in the morning by a high moon through the glass (sheets of their own, with the frames' shadows in them) and a little of the city's glow, ten past seven by the low sun (read off his own pictures, docs/V35.0-STANDARD.md) */
    const FLATHOUR = { HOME: { amb: [0.115, 0.125, 0.15], sun: 0, night: 1.2 }, NIGHT: { amb: [0.07, 0.076, 0.096], sun: 0, night: 1.35 }, DAWN: { amb: [1.5, 1.46, 1.42], sun: 1.15, night: 0 } };

    /* ================================================================ HIS CITY (the plan's 5.4; R108: no painted windows).
       Towers as built slabs with every window its own pane (one instanced mesh: a pane each, lit warm, lit cool or dark,
       how many lit set by the look), an expressway far below with its lamps and its moving lights, the pool's glow at the
       foot of his block, the ground. All inside 155 m of his glass (the far plane, v8.9) */
    const towerWins = [];                                                // [x, y, z, ry, w, h] of every window pane
    const TOWERS = [];
    let stripMesh = null; const towerMats = []; let mTowerStrip = null, STRIPN = 18; const REALBLK = !!(ctx.props && ctx.props.has) && ['ph_e5blk', 'ph_e5blkn', 'ph_e5win'].every(k => ctx.props.has(k));
    const BLKSHEET = { w: 12.8, h: 61.2667, hn: 26.2, plain: 0.1333, ceil: 12.4, rail: 14.0167, para: 19.4833, face: 24.55, cond: 36.8167, corr: 49.0833, ceilN: 0.1333, condN: 1.75, corrN: 14.0167 };      // (written by masters/up/e5c1/blocks/lay.py: where each row of the sheets begins, in metres from its foot)
    // (R103: the blocks' paints and their corridors' light, set by the look)
    /* R103 (Chad, 2 Dec 2026: "Also improve the look of the blocks opposite his house that can be seen through the windows").
       The blocks as Singapore's are, made in code (R13: each a few clean shapes, with real texture, never a block of colour):
       every face PAINTED by the storey (a pale paint over its slab's band, a pilaster between the bays: one picture a bay,
       3.2 m by a 3 m storey, laid by the world's metres and aligned to the windows), faintly seen at night as the city's
       glow lights it (its own paint as an emissive: no light added); every window FRAMED (its sash, a mullion, a transom, the
       room's light brightest under its ceiling and curtains at its sides); TWO KINDS, by their own proportions: HDB slabs
       (one face their CORRIDOR's, its parapet a band at every storey, its ceiling lit by a row of lamps, its kitchen windows
       small and high; a lift motor room and a water tank on the roof; the BLOCK NUMBER painted high on each end) and condo
       towers (wider glass, a balcony's edge at every storey); a red aviation lamp on the tallest roofs. Their layout, sizes and
       turns are the ones they always had (the same seeded stream: v6.15); what is new draws from a stream of its own */
    const towerStrips = [];                                              // the corridors' lit ceilings, one quad a storey (HDB)
    {
      const r = rng(51050), r2 = rng(51052);
      const sites = [];
      for (let i = 0; i < 26; i++) {
        let x, z, ok = false;
        for (let tries = 0; tries < 30 && !ok; tries++) {
          x = HX + (r() * 2 - 1) * 118; z = 42 + r() * 92;
          /* (nothing close in front of his glass: the view over the city is open, the nearest towers off to the sides) */
          ok = Math.hypot(x - HX, z) < 150 && (Math.abs(x - HX) > 34 || z > 72) && sites.every(s => Math.hypot(s[0] - x, s[1] - z) > 26);
        }
        if (!ok) continue;
        sites.push([x, z]);
      }
      /* (and a few to his corridor's west, seen through its end window; R103: the nearest moved onto the corridor's own line,
         (-60, -18) to (-50, -6), so the window at its end holds a block's lit storeys, not the empty sky; the stream's draws are
         by order, so every block keeps its size) */
      for (const [dx, dz] of [[-50, -6], [-92, 12], [-74, 40]]) sites.push([HX + dx, dz]);
      /* the paints: a bay of a storey each (128 px a 3.2 m bay by a 3 m storey), its slab's band at the foot, a pilaster at
         its left; the corridor's face of an HDB block its own: the parapet (a band to 1 m), the corridor's shadow over it,
         the slab's edge at the top */
      const bay = (hex, kind, seed) => { const [c, x] = wCanvas(128, 120), rr = rng(seed);
        x.fillStyle = hex; x.fillRect(0, 0, 128, 120);
        for (let i = 0; i < 90; i++) { x.fillStyle = rr() < 0.5 ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.05)'; x.fillRect(rr() * 128, rr() * 120, 2 + rr() * 6, 1 + rr() * 3); }
        if (kind === 'corr') {
          x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(0, 80, 128, 40);          // the parapet, to 1 m (v 0..1 is the picture's foot)
          x.fillStyle = 'rgba(0,0,0,0.6)'; x.fillRect(0, 10, 128, 70);                 // the corridor's own shadow, 1 to 2.75 m
          x.fillStyle = 'rgba(255,255,255,0.12)'; x.fillRect(0, 0, 128, 10);           // the next slab's edge
        } else {
          x.fillStyle = 'rgba(255,255,255,0.16)'; x.fillRect(0, 108, 128, 12);         // the slab's band at the storey's foot
          x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(0, 0, 8, 120);                  // a pilaster between the bays
          if (kind === 'condo') { x.fillStyle = 'rgba(190,220,235,0.22)'; x.fillRect(0, 96, 128, 3); }   // a balcony's glass edge
        }
        return c; };
      const PAINT = { hdb: ['#d9d2bc', '#c3ccd2', '#dcc2ab', '#cfd3c4'], condo: ['#a8adb0', '#cbc9c3', '#8f979c'] };
      const towerMat = (hex, kind, seed) => { const c = bay(hex, kind, seed), t = wPic(c, 3.2, 3.0, 4);
        const m = M({ map: t, roughness: 0.92, emissive: 0x5a6070, emissiveMap: t, emissiveIntensity: 0.26 }); return m; };
      const MAT = { hdb: PAINT.hdb.map((h, i) => towerMat(h, 'hdb', 51060 + i)), condo: PAINT.condo.map((h, i) => towerMat(h, 'condo', 51070 + i)),
                    corr: PAINT.hdb.map((h, i) => towerMat(h, 'corr', 51080 + i)) };
      towerMats.push(...MAT.hdb, ...MAT.condo, ...MAT.corr);
      const mRoofBox = M({ color: 0x6c6e70, roughness: 0.95, emissive: 0x2a2c30 });
      /* THE BLOCKS AS OURS ARE (2 Jan 2027, Chad's R391 "I still dont see a big enough visual upgrade you promised", R344 "the actual entire environment … other outside buildings"; they fill his glass through most of every ending). Every block stands where it stood, as wide, as high, as turned; its faces are
         modelled now (masters/up/e5c1/blocks/sheets.py: the corridor's wall with its doors behind their gates, shoe racks, plants, a bicycle, the washing; the parapet and what hangs over it; the ceiling with its lamps; window hoods, air-conditioners on their ledges, pipes; a condominium's balconies and glass rails), each picture taken
         twice, by the sky and by its own lamps alone. And an HDB block's corridor is as DEEP as it is (1.35 m: parapet, floor, back wall, ceiling, storey by storey), a condominium's balconies a metre, so that looking up he sees the lit ceilings and looking down the floors. Where the pictures never land, the old faces stand */
      const BLK = REALBLK ? { p: [], n: [], u: [], c: [] } : null, BLKN = { p: [], n: [], u: [] }, BLKR = { p: [], n: [], u: [] };
      const bq = (T, a, b, c, d, u0, v0, u1, v1, k) => { let nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]); const l = Math.hypot(nx, ny, nz) || 1;
        for (const [P0, U0, V0] of [[a, u0, v0], [b, u1, v0], [c, u1, v1], [a, u0, v0], [c, u1, v1], [d, u0, v1]]) { T.p.push(P0[0], P0[1], P0[2]); T.n.push(nx / l, ny / l, nz / l); T.u.push(U0, V0); if (T.c) T.c.push(k[0], k[1], k[2]); } };
      /* one face of a block. F(u, y, dn): a point of it, `dn` metres in from its plane; `deep`: 0 a flat face with its windows, else how far its corridor or its balconies go in */
      function blkFace(F, span, rows, ya, yb, hdb, corr, deep, tone, sh) {
        const Z = BLKSHEET, cols = Math.max(0, Math.floor((span - 2) / 3.2)), e = span / 2, e0 = -cols * 1.6, yf = ya + 3.0, yt = yf + rows * 3.0, W = [], dim = tone.map(v => v * 0.72);
        const plain = (u0, u1, y0, y1, dn = 0) => { for (let y = y0; y < y1 - 0.01; y += 12) { const h = Math.min(12, y1 - y); bq(BLK, F(u0, y, dn), F(u1, y, dn), F(u1, y + h, dn), F(u0, y + h, dn), u0 + sh * 3.2, Z.plain, u1 + sh * 3.2, Z.plain + h, tone); } };
        const top = deep ? yt - (corr ? 0.15 : 0.2) : yt; plain(-e, e, ya, yf); plain(-e, e, top, yb);
        if (!deep) { const row = hdb ? Z.face : Z.cond; plain(-e, e0, yf, yt); plain(-e0, e, yf, yt);
          for (let j = 0; j < rows; j += 4) { const h = Math.min(4, rows - j) * 3.0, y = yf + j * 3.0; if (cols) bq(BLK, F(e0, y, 0), F(-e0, y, 0), F(-e0, y + h, 0), F(e0, y + h, 0), sh * 3.2, row, sh * 3.2 + cols * 3.2, row + h, tone); }
          for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) W.push([e0 + 1.6 + i * 3.2, yf + j * 3.0 + (hdb ? 1.5 : 1.45), -0.03, hdb ? 2.2 : 2.6, hdb ? 1.45 : 2.0]); return W; }
        plain(-e, e0, yf, top); plain(-e0, e, yf, top);
        for (const q of [e0, -e0]) { const a = q > 0 ? [F(q, yf, deep), F(q, yf, 0), F(q, top, 0), F(q, top, deep)] : [F(q, yf, 0), F(q, yf, deep), F(q, top, deep), F(q, top, 0)]; bq(BLK, ...a, 0.4, Z.plain + 0.4, 0.4 + deep, Z.plain + 11.6, dim); }     // (the recess's two ends)
        const u0 = sh * 3.2, u1 = u0 + cols * 3.2, back = corr ? Z.corr : Z.cond, hb = corr ? 2.85 : 2.8;
        for (let j = 0; j < rows; j++) { const y = yf + j * 3.0, k = ((j + sh) % 4) * 3.0, v = back + k, r = corr ? Z.para + ((j + sh) % 4) * 1.2 : Z.rail + ((j + sh) % 4) * 1.3;
          bq(BLK, F(e0, y, deep), F(-e0, y, deep), F(-e0, y + hb, deep), F(e0, y + hb, deep), u0, v, u1, v + hb, tone);                                                                                   // the wall at the back
          bq(BLK, F(e0, y, 0), F(-e0, y, 0), F(-e0, y, deep), F(e0, y, deep), u0, Z.plain + 1, u1, Z.plain + 1 + deep, dim);                                                                             // the floor
          bq(BLK, F(e0, y + hb, deep), F(-e0, y + hb, deep), F(-e0, y + hb, 0), F(e0, y + hb, 0), u0, Z.ceil, u1, Z.ceil + 1.35, tone);                                                                    // the ceiling
          if (corr) { bq(BLK, F(e0, y - 0.15, 0), F(-e0, y - 0.15, 0), F(-e0, y + 1.05, 0), F(e0, y + 1.05, 0), u0, r, u1, r + 1.2, tone); bq(BLK, F(e0, y + 1.05, 0), F(-e0, y + 1.05, 0), F(-e0, y + 1.05, 0.1), F(e0, y + 1.05, 0.1), u0, r + 1.1, u1, r + 1.19, tone); }      // its parapet
          else { bq(BLK, F(e0, y - 0.2, 0), F(-e0, y - 0.2, 0), F(-e0, y + 0.08, 0), F(e0, y + 0.08, 0), u0, r, u1, r + 0.28, tone); bq(BLKR, F(e0, y + 0.08, 0), F(-e0, y + 0.08, 0), F(-e0, y + 1.1, 0), F(e0, y + 1.1, 0), u0, r + 0.28, u1, r + 1.3); }
          const nb = corr ? Z.corrN : Z.condN; towerStrips.push([F(e0, y, deep - 0.05), F(-e0, y, deep - 0.05), F(-e0, y + hb, deep - 0.05), F(e0, y + hb, deep - 0.05), 0, TOWERS.length - 1]);          // (its lamps' light, a storey at a time: the lights across go out by these)
          bq(BLKN, F(e0, y, deep - 0.05), F(-e0, y, deep - 0.05), F(-e0, y + hb, deep - 0.05), F(e0, y + hb, deep - 0.05), u0, nb + k, u1, nb + k + hb); bq(BLKN, F(e0, y + hb - 0.03, deep), F(-e0, y + hb - 0.03, deep), F(-e0, y + hb - 0.03, 0), F(e0, y + hb - 0.03, 0), u0, corr ? Z.ceilN : 0, u1, corr ? Z.ceilN + 1.35 : 0);
          for (let i = 0; i < cols; i++) { const odd = ((i + sh) % 4) % 2; W.push(corr ? [e0 + i * 3.2 + (odd ? 0.95 : 2.25), y + 1.52, deep - 0.06, 1.3, 1.05] : [e0 + 1.6 + i * 3.2, y + 1.45, deep - 0.06, 2.6, 2.0]); } }
        if (!corr) for (let i = 0; i <= cols; i += 2) { const q = e0 + i * 3.2 - ((i + sh) % 2 ? 3.2 : 0); if (q < e0 + 0.2 || q > -e0 - 0.2) continue;                                                            // (the blade walls between one home's balcony and the next)
          bq(BLK, F(q - 0.09, yf, 0.02), F(q + 0.09, yf, 0.02), F(q + 0.09, top, 0.02), F(q - 0.09, top, 0.02), 0.4, Z.plain + 0.4, 0.58, Z.plain + 11.6, tone); bq(BLK, F(q - 0.09, yf, deep), F(q - 0.09, yf, 0.02), F(q - 0.09, top, 0.02), F(q - 0.09, top, deep), 0.4, Z.plain + 0.4, 0.4 + deep, Z.plain + 11.6, dim); bq(BLK, F(q + 0.09, yf, 0.02), F(q + 0.09, yf, deep), F(q + 0.09, top, deep), F(q + 0.09, top, 0.02), 0.4, Z.plain + 0.4, 0.4 + deep, Z.plain + 11.6, dim); }
        return W; }
      let blockNo = 401 + ((r2() * 300) | 0);
      for (const [x, z] of sites) {
        const w = 18 + r() * 14, d = 16 + r() * 12, top = -10 + r() * 70, ry = (r() - 0.5) * 0.5;
        r();                                                             // (the old single paint's draw, kept so the stream is as it was)
        /* (the kind, from the block's own shape: a long low-ish slab an HDB block, a squarer or taller one a condo; and the
           west blocks seen from his corridor HDB, as the island's are) */
        const hdb = w / d > 1.15 || top < 25 || x < HX - 40;
        const kind = hdb ? 'hdb' : 'condo', pi = (r2() * PAINT[kind].length) | 0;
        const mat = MAT[kind][pi];
        TOWERS.push({ x, z, w, d, top, ry, kind });
        const c = Math.cos(ry), s = Math.sin(ry), hw = w / 2, hd = d / 2, P = (lx, y, lz) => [x + lx * c + lz * s, y, z - lx * s + lz * c];
        const ya = GH, yb = top;
        /* which face is its corridor's (an HDB block's): the one most toward his flat (its outward normal against the way to him) */
        const faces = [[0, hd, 0], [Math.PI / 2, hw, 1], [Math.PI, hd, 0], [-Math.PI / 2, hw, 1]];
        let corrFace = -1;
        if (hdb) { let best = -2; faces.forEach(([fr], i) => { const nx = Math.sin(ry + fr), nz = Math.cos(ry + fr), tx = HX - x, tz = 0 - z, tl = Math.hypot(tx, tz) || 1;
          const dd = (nx * tx + nz * tz) / tl; if (dd > best) { best = dd; corrFace = i; } }); }
        /* the slab's four faces and its roof, each face's paint aligned so a bay's middle is a window's middle and a storey's
           foot a slab (u0, v0: the quad's own metres) */
        const faceQuad = (i, m) => { const [fr, off, side] = faces[i], span = side ? d : w, cols = Math.max(1, Math.floor((span - 2) / 3.2));
          const first = span / 2 - ((cols - 1) * 3.2) / 2, u0 = 1.6 - first;
          if (i === 0) quad(m, P(-hw, ya, hd), P(hw, ya, hd), P(hw, yb, hd), P(-hw, yb, hd), u0, 0);
          if (i === 1) quad(m, P(hw, ya, hd), P(hw, ya, -hd), P(hw, yb, -hd), P(hw, yb, hd), u0, 0);
          if (i === 2) quad(m, P(hw, ya, -hd), P(-hw, ya, -hd), P(-hw, yb, -hd), P(hw, yb, -hd), u0, 0);
          if (i === 3) quad(m, P(-hw, ya, -hd), P(-hw, ya, hd), P(-hw, yb, hd), P(-hw, yb, -hd), u0, 0); };
        if (!REALBLK) for (let i = 0; i < 4; i++) faceQuad(i, i === corrFace ? MAT.corr[pi % MAT.corr.length] : mat);
        quad(mRoofBox, P(-hw, yb, hd), P(hw, yb, hd), P(hw, yb, -hd), P(-hw, yb, -hd));
        /* its windows: on a 3.2 m bay by a 3 m storey, every face, a hair proud of it; a condo's wide and tall, an HDB
           block's a pair's width, its corridor's small and high in the corridor's shadow */
        if (REALBLK) { const tone = new THREE.Color(PAINT[kind][pi]), T3 = [tone.r, tone.g, tone.b].map(v => Math.min(1, v / 0.62)), at = TOWERS.length * 7, rows = Math.max(0, Math.floor((yb - ya - 6) / 3.0));
          for (let fi = 0; fi < 4; fi++) { const [fr, off, side] = faces[fi], nx = Math.sin(ry + fr), nz = Math.cos(ry + fr), sees = (nx * (HX - x - nx * off) + nz * (0 - z - nz * off)) > 4;
            const F = (u, y, dn) => { const o = off - dn; return P(fr === 0 ? u : fr === Math.PI ? -u : fr > 0 ? o : -o, y, fr === 0 ? o : fr === Math.PI ? -o : fr > 0 ? -u : u); };
            for (const [u, y, dn, ww, wh] of blkFace(F, side ? d : w, rows, ya, yb, hdb, fi === corrFace, fi === corrFace ? 1.35 : !hdb && sees ? 1.0 : 0, T3, (at + fi) % 4)) { const p = F(u, y, dn); towerWins.push([p[0], p[1], p[2], ry + fr, ww, wh, TOWERS.length - 1, hdb ? 0 : 4]); } } }
        else for (let fi = 0; fi < 4; fi++) {
          const [fr, off, side] = faces[fi];
          const span = side ? d : w, cols = Math.floor((span - 2) / 3.2), rows = Math.floor((yb - ya - 6) / 3.0);
          const isCorr = fi === corrFace, ww = isCorr ? 1.3 : hdb ? 2.2 : 2.6, wh = isCorr ? 0.75 : hdb ? 1.45 : 2.0, wy = isCorr ? 1.95 : hdb ? 1.5 : 1.45;
          for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
            const u = -((cols - 1) * 3.2) / 2 + i * 3.2, y = ya + 3.0 + wy + j * 3.0;
            const lx = fr === 0 ? u : fr === Math.PI ? -u : (fr > 0 ? off + 0.03 : -off - 0.03), lz = fr === 0 ? off + 0.03 : fr === Math.PI ? -off - 0.03 : (fr > 0 ? -u : u);
            const p = P(lx, y, lz); towerWins.push([p[0], p[1], p[2], ry + fr, ww, wh, TOWERS.length - 1]);
          }
          /* the corridor's lit ceiling, a storey at a time (laid 5 cm proud of the face, its lamps every bay) */
          if (isCorr) for (let j = 0; j < rows; j++) {
            const y0 = ya + 3.0 + 2.45 + j * 3.0, y1 = y0 + 0.35, e = span / 2 - 0.6;
            const at = (u, y) => { const lx = fr === 0 ? u : fr === Math.PI ? -u : (fr > 0 ? off + 0.05 : -off - 0.05), lz = fr === 0 ? off + 0.05 : fr === Math.PI ? -off - 0.05 : (fr > 0 ? -u : u); return P(lx, y, lz); };
            towerStrips.push([at(-e, y0), at(e, y0), at(e, y1), at(-e, y1), 1.6 - (span / 2 - ((cols - 1) * 3.2) / 2) + 0.6, TOWERS.length - 1]);
          }
        }
        /* on an HDB block's roof its lift motor room and its water tank; its number high on each end */
        if (hdb) {
          const [mx, mz] = [(r2() - 0.5) * (w - 8), (r2() - 0.5) * (d - 7)], q = P(mx, yb, mz);
          boxW(mRoofBox, q[0], yb + 1.75, q[2], 6, 3.5, 5, 63);
          const q2 = P(mx + (mx > 0 ? -5 : 5), yb, mz);
          boxW(mat, q2[0], yb + 2.6, q2[2], 4, 2.2, 4, 63); for (const [ox, oz] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) boxW(mRoofBox, q2[0] + ox, yb + 0.75, q2[2] + oz, 0.25, 1.5, 0.25, 63);
          const no = String(blockNo); blockNo += 1 + ((r2() * 7) | 0);
          const [cn, xn] = wCanvas(256, 128); xn.clearRect(0, 0, 256, 128); xn.fillStyle = '#efe9d6'; xn.font = 'bold 104px Arial, Helvetica, sans-serif'; xn.textAlign = 'center'; xn.textBaseline = 'middle'; xn.fillText(no, 128, 70);
          const tn = tex(done(THREE, cn, false)), mn = B({ map: tn, transparent: true, color: 0x8c8880 });
          for (const fi of [1, 3]) { if (fi === corrFace) continue; const [fr, off] = faces[fi], H0 = yb - 7, H1 = yb - 2.6, half = Math.min(3.6, d / 2 - 1.5);
            const at = (u, y) => P(fr > 0 ? off + 0.06 : -off - 0.06, y, fr > 0 ? -u : u);
            quadUV(mn, at(-half, H0), at(half, H0), at(half, H1), at(-half, H1)); }
        }
        /* a red aviation lamp on the tallest roofs (painted) */
        if (top > 30) glow(x, top + (hdb ? 4.8 : 1.2), z, 2.2, 0xff2a20, 0.9, cityG, 'city');
      }
      /* the corridors' lit ceilings: one picture a bay (its lamp's hot spot over the bay's middle, the ceiling's glow along
         it), cool white, added over the dark corridor */
      { const [c, x] = wCanvas(128, 32), g = x.createLinearGradient(0, 0, 0, 32); g.addColorStop(0, 'rgba(210,228,240,0.9)'); g.addColorStop(0.55, 'rgba(160,190,210,0.45)'); g.addColorStop(1, 'rgba(120,150,170,0.0)');
        x.fillStyle = g; x.fillRect(0, 0, 128, 32);
        const h = x.createRadialGradient(64, 4, 1, 64, 4, 22); h.addColorStop(0, 'rgba(255,255,255,1)'); h.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = h; x.fillRect(30, 0, 68, 32);
        const t = wPic(c, 3.2, 0.35, 4); t.wrapT = THREE.ClampToEdgeWrapping;
        mTowerStrip = B({ map: t, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xe8f2f8 });
        if (REALBLK) { const geoOf = (T) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(T.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(T.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T.u, 2)); if (T.c) g.setAttribute('color', new THREE.Float32BufferAttribute(T.c, 3)); g.computeBoundingSphere(); g.computeBoundingBox(); owned.push(g); return g; };
          const mBlk = M({ color: 0xffffff, vertexColors: true, roughness: 0.92, emissive: 0x5a6070, emissiveIntensity: 0.26 }), mRail = M({ color: 0xffffff, roughness: 0.3, emissive: 0x5a6070, emissiveIntensity: 0.26, transparent: true, opacity: 0.7, depthWrite: false }); towerMats.push(mBlk, mRail);
          mTowerStrip = B({ transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xe8f2f8 });
          for (const [T, m, n] of [[BLK, mBlk, 'the blocks across'], [BLKN, mTowerStrip, 'their lamps'], [BLKR, mRail, 'their glass rails']]) { if (!T.p.length) continue; const q = new THREE.Mesh(geoOf(T), m); q.name = n; q.matrixAutoUpdate = false; q.updateMatrix(); cityG.add(q); owned.push(q); }
          const lay = (key, H, done2) => { parsePend++; loadImageTexture(key, 'image/webp').then(t => { parsePend--; if (!t || !alive) return; madeTex.push(t); t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.repeat.set(1 / BLKSHEET.w, -1 / H); t.offset.set(0, 1); t.anisotropy = 8; t.needsUpdate = true; done2(t); }, () => { parsePend--; }); };
          lay('ph_e5blk', BLKSHEET.h, t => { for (const m of [mBlk, mRail]) { m.map = m.emissiveMap = t; m.needsUpdate = true; } }); lay('ph_e5blkn', BLKSHEET.hn, t => { mTowerStrip.map = t; mTowerStrip.needsUpdate = true; }); STRIPN = 36; }
        else for (const [a, b, cc, dd, u0] of towerStrips) quad(mTowerStrip, a, b, cc, dd, u0, 0); }
      /* the ground under the city, and his block's own foot: the pool (lit from inside), its deck, a path */
      floor(mGround, HX - 160, -20, HX + 160, 160, GH);
      floor(mDeck, HX - 9, 9, HX + 13, 27, GH + 0.02);
      /* THE EXPRESSWAY far below: a raised deck crossing the view (z 72..90), its parapets */
      const EZ = 78, EY = GH + 7.5;
      floor(mRoadFar, HX - 150, EZ - 9, HX + 150, EZ + 9, EY);
      boxW(mSlab, HX, EY - 0.6, EZ - 9, 300, 1.2, 0.4, 63); boxW(mSlab, HX, EY - 0.6, EZ + 9, 300, 1.2, 0.4, 63);
      for (let x = HX - 140; x <= HX + 140; x += 28) boxW(mSlab, x, (GH + EY) / 2, EZ, 3, EY - GH, 8, 63);
      flush(cityG);
      { const sm = cityG.children.find(q => q.isMesh && q.material === mTowerStrip); if (sm) { sm.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(sm.geometry.attributes.position.count * 3).fill(1), 3)); mTowerStrip.vertexColors = true; stripMesh = sm; } }      // (v35.0: each floor's corridor its own light, all of them on: cityOut, below)
      const pg = new THREE.Mesh(new THREE.PlaneGeometry(18, 8), mPool); pg.rotation.x = -Math.PI / 2; pg.position.set(HX + 2, GH + 0.05, 18); cityG.add(pg); owned.push(pg.geometry);
      pool(HX + 2, GH + 0.08, 18, 26, 14, 0x5ae0e8, 0.5, { parent: cityG, look: 'night' });
      /* the expressway's lamps (orange, both edges, every 30 m) */
      for (let x = HX - 140; x <= HX + 140; x += 30) for (const z of [EZ - 8.6, EZ + 8.6]) glow(x, EY + 9, z, 5.0, 0xffa040, 0.85, cityG, 'night');
    }
    /* THE TOWERS' WINDOWS: every pane one instance (two triangles a window, one draw for the whole city) */
    const winGeo = new THREE.PlaneGeometry(1, 1); owned.push(winGeo);
    /* (R103: each pane framed: its sash, a mullion and a transom; the room's light brightest under its ceiling, curtains at
       its sides; the instance's colour lights it or leaves it dark) */
    const winTex = (() => { const [c, x] = wCanvas(64, 64);
      const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#b4b4b4'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
      const sg = x.createLinearGradient(0, 0, 64, 0); sg.addColorStop(0, 'rgba(0,0,0,0.38)'); sg.addColorStop(0.2, 'rgba(0,0,0,0)'); sg.addColorStop(0.8, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(0,0,0,0.38)');
      x.fillStyle = sg; x.fillRect(0, 0, 64, 64);
      x.fillStyle = '#23272b'; x.fillRect(0, 0, 64, 4); x.fillRect(0, 60, 64, 4); x.fillRect(0, 0, 4, 64); x.fillRect(60, 0, 4, 64); x.fillRect(30, 0, 4, 64); x.fillRect(0, 17, 64, 3);
      return tex(done(THREE, c, false)); })();
    const winMat = B({ color: 0xffffff, map: winTex });
    /* (2 Jan 2027: eight rooms of ours seen in through their windows, modelled and lit by their own ceiling lamp: a kitchen, a bedroom, a shelf of books, curtains that glow, grilles; which one a pane has is its own, never by the draw of anything else. By day the glass is pale and the room behind it hardly seen) */
    const winDay = { value: 0 };
    if (REALBLK) { const cell = new Float32Array(towerWins.length); for (let i = 0; i < cell.length; i++) cell[i] = (towerWins[i][7] || 0) + (((i * 2246822519) >>> 0) >>> 7) % 4; winGeo.setAttribute('aCell', new THREE.InstancedBufferAttribute(cell, 1));
      winMat.onBeforeCompile = (sh) => { sh.uniforms.uWinDay = winDay; sh.vertexShader = 'attribute float aCell;\n' + sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n  vMapUv = vec2( ( mod( aCell, 4.0 ) + 0.012 + uv.x * 0.976 ) * 0.25, 1.0 - ( floor( aCell / 4.0 ) + 0.016 + uv.y * 0.968 ) * 0.5 );');
        sh.fragmentShader = 'uniform float uWinDay;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n  diffuseColor.rgb = mix( diffuseColor.rgb, diffuse * vec3( 0.62 + 0.3 * dot( sampledDiffuseColor.rgb, vec3( 0.333 ) ) ), uWinDay );'); };
      winMat.customProgramCacheKey = () => 'e5c1-rooms';
      parsePend++; loadImageTexture('ph_e5win', 'image/webp').then(t => { parsePend--; if (!t || !alive) return; madeTex.push(t); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 8; t.needsUpdate = true; winMat.map = t; winMat.needsUpdate = true; }, () => { parsePend--; }); }
    const winIM = new THREE.InstancedMesh(winGeo, winMat, towerWins.length); winIM.name = 'the city windows'; owned.push(winIM);
    {
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), sc = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
      towerWins.forEach(([x, y, z, ry, w, h], i) => { q.setFromAxisAngle(up, ry); m4.compose(p.set(x, y, z), q, sc.set(w, h, 1)); winIM.setMatrixAt(i, m4); });
      winIM.instanceMatrix.needsUpdate = true; winIM.frustumCulled = false; cityG.add(winIM);
    }
    const winSeed = towerWins.map((_, i) => { let s = (i * 2654435761) >>> 0; s ^= s >>> 13; s = (s * 1274126177) >>> 0; return (s >>> 8) / 16777216; });
    const winKind = towerWins.map((_, i) => ((i * 40503) >>> 0) % 7);
    const _wc = new THREE.Color();
    /* how many of the city's windows are lit, and in which colours, by the look: a quarter at 11:52, one in nine at three,
       none at dawn (the glass then the morning's pale) */
    function cityWindows(look) {
      const lit = look === 'HOME' ? 0.27 : look === 'NIGHT' ? 0.11 : look === 'DAWN' ? 0 : 0.22;
      for (let i = 0; i < towerWins.length; i++) {
        const on = winSeed[i] < lit;
        if (look === 'DAWN') _wc.setHex(winKind[i] < 3 ? 0x9cb0c4 : 0x8496aa);
        else if (on) _wc.setHex(winKind[i] < 4 ? 0xe8b878 : winKind[i] < 6 ? 0xd8dcd8 : 0x9fc0e8).multiplyScalar(0.55 + 0.45 * winSeed[(i * 7) % towerWins.length]);
        else _wc.setHex(0x14181f);
        winIM.setColorAt(i, _wc);
      }
      if (winIM.instanceColor) winIM.instanceColor.needsUpdate = true;
      /* (R103: the blocks' own paint seen by the city's glow at night, by the day at dawn; the corridors lit at night only) */
      for (const m of towerMats) m.emissiveIntensity = look === 'DAWN' ? 0.05 : 0.26;
      if (mTowerStrip) mTowerStrip.opacity = look === 'DAWN' ? 0 : look === 'NIGHT' ? 0.75 : 0.85; winDay.value = look === 'DAWN' ? 1 : 0;
    }
    cityWindows('HOME');
    /* THE WINDOWS ACROSS GO OUT (v35.0, R238 to R242: an addition; docs/V35.0-E5C1.md, "its picture is glass"). While his teacher talks to him at three in the morning the blocks opposite go dark. First as windows do at that hour, one here, one there; then the rest in an order, block after block toward him, in each block
       floor after floor toward his own height, each floor's corridor with it, the road's lamps and its cars, and last the one pane straight across. `cityOut(u, lone)`: u 0 as the look has it, 1 all out; `lone` 0 to 1 the one window that is lit again when it is over, somebody standing in it, up for a glass of water; null gives
       the look back. A pure function of its two numbers (v6.4: a seek and a skip land on the same picture), written to the page ten times a second at the most; no light is added or taken from the scene */
    const CITYOUT = { u: null, lone: 0, dirty: false, W: null, S: null, P: null, last: -1, back: -1, who: null };
    function cityOutPlan() {
      const D = TOWERS.map(b => Math.hypot(b.x - HX, b.z)), front = D.map((d, i) => i).filter(i => TOWERS[i].z > 20).sort((a, b) => D[b] - D[a]), rk = D.map((d, i) => Math.max(0, front.indexOf(i)) / Math.max(1, front.length - 1));
      const fl = (i, y) => 1 - Math.min(1, y > EYE ? (y - EYE) / Math.max(6, TOWERS[i].top - EYE) : (EYE - y) / (EYE - GH)), at = (i, y) => 0.40 + 0.57 * (0.66 * rk[i] + 0.34 * fl(i, y)), n = winSeed.length;
      CITYOUT.W = Float32Array.from(towerWins, (w, i) => (winSeed[(i * 13 + 5) % n] < 0.36 ? 0.02 + 0.40 * winSeed[(i * 29 + 11) % n] : at(w[6], w[1]) + 0.012 * winSeed[(i * 7 + 3) % n]));
      CITYOUT.S = Float32Array.from(towerStrips, s => at(s[5], (s[0][1] + s[2][1]) / 2) + 0.006);
      CITYOUT.P = new Map(); for (const p of pools) if (p.q.parent === cityG && (p.look === 'night' || p.look === 'city')) { let T = 0.60 + 0.34 * (1 - Math.min(1, Math.abs(p.q.position.x - HX) / 140));
        if (p.look === 'city') { let j = 0; TOWERS.forEach((b, i) => { if (Math.hypot(b.x - p.q.position.x, b.z - p.q.position.z) < Math.hypot(TOWERS[j].x - p.q.position.x, TOWERS[j].z - p.q.position.z)) j = i; }); T = at(j, TOWERS[j].top); } CITYOUT.P.set(p, T); }
    }
    /* the pane he sees straight across along `d` from `e`: facing him, nothing before it, the nearest to that line (`lit`: of those lit at three) */
    function paneAt(e, d, lit) {
      const L = Math.hypot(d[0], d[1], d[2]); let best = -1, bs = Infinity;
      towerWins.forEach((w, i) => { if (w[4] < 2 || (lit && !(winSeed[i] < 0.11))) return; const v = [w[0] - e[0], w[1] - e[1], w[2] - e[2]], q = Math.hypot(v[0], v[1], v[2]), c = (v[0] * d[0] + v[1] * d[1] + v[2] * d[2]) / (q * L), f = -(Math.sin(w[3]) * v[0] + Math.cos(w[3]) * v[2]) / q;
        if (c < 0.9 || f < 0.35) return; const s = Math.acos(Math.min(1, c)) + q * 0.0008; if (s >= bs) return;
        for (let k = 1; k < 40; k++) { const x = e[0] + v[0] * k / 40.5, y = e[1] + v[1] * k / 40.5, z = e[2] + v[2] * k / 40.5; if (z > 20 && TOWERS.some((b, j) => { if (j === w[6] || y > b.top) return false; const dx = x - b.x, dz = z - b.z, co = Math.cos(b.ry), si = Math.sin(b.ry); return Math.abs(dx * co - dz * si) < b.w / 2 && Math.abs(dx * si + dz * co) < b.d / 2; })) return; }
        bs = s; best = i; });
      return best;
    }
    function cityAim(e, d, e2, d2) { CITYOUT.last = paneAt(e, d, true); CITYOUT.back = paneAt(e2, d2, false); CITYOUT.dirty = true;
      if (CITYOUT.who && CITYOUT.back >= 0) { const w = towerWins[CITYOUT.back], k = 0.35, g = CITYOUT.who; g.position.set(w[0] + Math.sin(w[3]) * 0.06 + Math.cos(w[3]) * k, w[1] - 1.5 + 0.16, w[2] + Math.cos(w[3]) * 0.06 - Math.sin(w[3]) * k); g.rotation.y = w[3] + 0.5; } }
    function cityOut(u, lone = 0) {
      if (u == null) { if (CITYOUT.u == null) return; CITYOUT.u = null; CITYOUT.lone = 0; cityWindows(lookNameW); for (const m of towerMats) if (m.userData.day0) m.color.copy(m.userData.day0); if (stripMesh) { stripMesh.geometry.attributes.color.array.fill(1); stripMesh.geometry.attributes.color.needsUpdate = true; } carIM.count = CARS; if (CITYOUT.who) CITYOUT.who.visible = false; worldLook(lookNameW); return; }
      u = Math.round(Math.max(0, Math.min(1, u)) * 110) / 110; if (!CITYOUT.W) cityOutPlan();
      if (u === CITYOUT.u && lone === CITYOUT.lone && !CITYOUT.dirty) return; CITYOUT.u = u; CITYOUT.lone = lone; CITYOUT.dirty = false;
      const dk = Math.max(0, Math.min(1, (u - 0.45) / 0.55)), sm = dk * dk * (3 - 2 * dk), off = _wo.setHex(0x14181f).multiplyScalar(1 - 0.72 * sm), all = u >= 1;
      for (let i = 0; i < towerWins.length; i++) { const on = winSeed[i] < 0.11 && (i === CITYOUT.last ? !all : u < CITYOUT.W[i]);
        if (i === CITYOUT.back && lone > 0) _wc.setHex(0xffc27c).multiplyScalar(lone * 1.15);
        else if (on) _wc.setHex(winKind[i] < 4 ? 0xe8b878 : winKind[i] < 6 ? 0xd8dcd8 : 0x9fc0e8).multiplyScalar(0.55 + 0.45 * winSeed[(i * 7) % towerWins.length]);
        else _wc.copy(off);
        winIM.setColorAt(i, _wc); }
      winIM.instanceColor.needsUpdate = true;
      for (const m of towerMats) { m.emissiveIntensity = 0.26 * (1 - 0.9 * sm); m.color.copy(m.userData.day0 || (m.userData.day0 = m.color.clone())).multiplyScalar(1 - 0.8 * sm); }
      if (stripMesh) { const a = stripMesh.geometry.attributes.color, A = a.array; for (let i = 0; i < towerStrips.length; i++) { const on = u < CITYOUT.S[i] ? 1 : 0; if (A[i * STRIPN] !== on) A.fill(on, i * STRIPN, i * STRIPN + STRIPN); } a.needsUpdate = true; }
      for (const [p, T] of CITYOUT.P) { const k = u < T ? 1 : 0; p.m.opacity = p.o0 * k; p.q.visible = k > 0; }
      for (const p of pools) if (p.look === 'cityglow') { const k = (lookOver.cityglow != null ? lookOver.cityglow : 1) * (1 - Math.min(1, 1.05 * u * u)); p.m.opacity = p.o0 * k; p.q.visible = k > 0.001; }      // (and the city's light on his own floor and ceiling)
      carIM.count = Math.round(CARS * (1 - Math.max(0, Math.min(1, (u - 0.2) / 0.7))));
      if (CITYOUT.who) CITYOUT.who.visible = lone > 0.3 && CITYOUT.back >= 0;
    }
    const _wo = new THREE.Color();
    /* A REAL BODY'S OWN SHAPE, standing still: its lightest file once, in one moment of its own standing take, as a plain mesh (black in the glass, black against a lit window). `lo`: nothing of it below that height */
    function stillOf(key, at, lo) {
      return parseOnce(key).then(({ scene: src, animations }) => { if (!alive) return null;
        const m = cloneSkinned(src), mx = new THREE.AnimationMixer(m), c = animations.find(q => q.name === 'Idle'); if (c) { mx.clipAction(c).play(); mx.setTime(at); } m.updateMatrixWorld(true);
        const P = [], v = new THREE.Vector3(); let x0 = 0, z0 = 0, n0 = 0, y0 = Infinity;
        m.traverse(q => { if (!q.isSkinnedMesh) return; const p = q.geometry.attributes.position, ix = q.geometry.index, B = new Float32Array(p.count * 3);
          for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); q.applyBoneTransform(i, v); v.applyMatrix4(q.matrixWorld); v.toArray(B, i * 3); x0 += v.x; z0 += v.z; n0++; if (v.y < y0) y0 = v.y; }
          const n = ix ? ix.count : p.count; for (let i = 0; i < n; i++) { const j = (ix ? ix.getX(i) : i) * 3; P.push(B[j], B[j + 1], B[j + 2]); } });
        if (!n0) return null; x0 /= n0; z0 /= n0; const F = []; for (let i = 0; i < P.length; i += 9) { if (lo && Math.min(P[i + 1], P[i + 4], P[i + 7]) - y0 < lo) continue; for (let j = 0; j < 9; j += 3) F.push(P[i + j] - x0, P[i + j + 1] - y0, P[i + j + 2] - z0); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(F, 3)); owned.push(g); return g; }).catch(e => { console.warn('e5c1: a still shape', e); return null; });
    }
    const mShape = new THREE.MeshBasicMaterial({ color: 0x000000, fog: false, side: THREE.DoubleSide }), mHole = new THREE.MeshBasicMaterial({ color: 0x000000, opacity: 0, blending: THREE.NoBlending, depthTest: false, fog: false, side: THREE.DoubleSide }); mats.push(mShape, mHole);      // (mHole: in the glass it leaves nothing at all where it stands, and the glass shows black there; the sofa before it is as dark as it is, so it is drawn whole over it, to its feet)
    /* AND THEN THE GLASS IS A MIRROR, as any window is with no light behind it: of his own dark room next to nothing, its one small lamp, a table's edge; and where nobody should stand, a shape, black, whole, in what little light his phone throws behind him. The night outside stays the night and the windows that still burn stay as bright. It
       does not move, and nobody speaks of it. (He is not in it himself: v24.56; it stands aside from him, further back in the room, and holds nothing.) A true reflection, as his friend's lift has one (e5c3): the room drawn once more from behind the glass into a small picture, laid on the glass; only while `nightGlass(k)` is over nothing,
       only in the call at three */
    const NGLASS = { k: 0, busy: false, mesh: null, cam: null, rt: null, shape: null, seen: null, at: [HX - 0.6, -0.5], r: [0.5, 0.95] };
    const _ngE = new THREE.Vector3(), _ngF = new THREE.Vector3(), _ngU = new THREE.Vector3(), _ngC = new THREE.Vector4(), _ngQ = new THREE.Vector4(), _ngN = new THREE.Plane(), _ngB = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    { const rt = NGLASS.rt = new THREE.WebGLRenderTarget(640, 640, { type: THREE.HalfFloatType, depthBuffer: true, stencilBuffer: false, samples: 4 }); rt.texture.colorSpace = THREE.LinearSRGBColorSpace; madeTex.push(rt);
      NGLASS.cam = new THREE.PerspectiveCamera(60, 1, 0.05, 20);
      const m = new THREE.ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, fog: false, toneMapped: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
        uniforms: { tR: { value: rt.texture }, uM: { value: new THREE.Matrix4() }, uK: { value: 0 }, uP: { value: new THREE.Vector4(0.5, 0.5, 1, 1) }, uH: { value: new THREE.Vector3(0.036, 0.050, 0.074) }, uC: { value: new THREE.Vector2(0.42, 1.0) }, uL: { value: 0 } },
        vertexShader: 'uniform mat4 uM; varying vec4 vR;\nvoid main() { vec4 w = modelMatrix * vec4(position, 1.0); vR = uM * w; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: ['uniform sampler2D tR; uniform float uK; uniform vec4 uP; uniform vec3 uH; uniform vec2 uC; uniform float uL; varying vec4 vR;',
          'void main() {',
          '  vec2 u = vR.xy / vR.w, q = (u - uP.xy) / uP.zw; vec4 s = texture2D(tR, u); float f = (1.0 - clamp(s.a, 0.0, 1.0)) * mix(1.0, smoothstep(-0.98, -0.40, q.y), uL), l = dot(s.rgb, vec3(0.2126, 0.7152, 0.0722));',
          '  vec3 c = (s.rgb * (uC.x * l * l / (l * l + uC.y)) + uH * exp(-dot(q, q))) * (1.0 - f);',      // (what is lit in the room, next to nothing of its grey walls; the phone's light about the shape)
          '#ifdef TONE_MAPPING',
          '  c = toneMapping(c);',
          '#endif',
          '  gl_FragColor = vec4(c * uK, 0.96 * f * uK);',
          '  #include <colorspace_fragment>',
          '}'].join('\n') });
      mats.push(m); const q = NGLASS.mesh = new THREE.Mesh(new THREE.PlaneGeometry(LIV.x1 - LIV.x0, FLAT.ceil), m); owned.push(q.geometry); q.name = 'his window at three'; q.position.set((LIV.x0 + LIV.x1) / 2, FLAT.ceil / 2, LIV.z1 - 0.012); q.rotation.y = Math.PI; q.frustumCulled = false; q.visible = false; q.renderOrder = 3; hisSideG.add(q);
      q.onBeforeRender = (r, sc, cam) => {
        if (!(NGLASS.k > 0) || NGLASS.busy || cam === NGLASS.cam || !cam.isPerspectiveCamera) return;
        cam.getWorldPosition(_ngE); cam.getWorldDirection(_ngF); const Z = LIV.z1; if (_ngE.z >= Z - 0.1) return; m.uniforms.uK.value = NGLASS.k;
        /* (the room in it stands still: it is drawn again only when his eye has gone two millimetres, or his look a quarter of a degree; between two of them the last one lies on the glass where it belongs) */
        const O = NGLASS.seen, p0 = cam.projectionMatrix.elements[5]; if (O && O.e.distanceToSquared(_ngE) < 4e-6 && O.f.dot(_ngF) > 0.9999905 && Math.abs(O.p / p0 - 1) < 0.002 && O.x === NGLASS.at[0] && O.z === NGLASS.at[1] && O.s === !!NGLASS.shape) return;
        NGLASS.seen = { e: _ngE.clone(), f: _ngF.clone(), p: p0, x: NGLASS.at[0], z: NGLASS.at[1], s: !!NGLASS.shape }; NGLASS.busy = true;
        const V = NGLASS.cam, prevT = r.getRenderTarget(), ar = r.info.autoReset, su = r.shadowMap.autoUpdate, sn = r.shadowMap.needsUpdate, mwa = sc.matrixWorldAutoUpdate, two = 2 * Z, bg = sc.background, cv = cityG.visible, ca = r.getClearAlpha();
        _ngU.set(0, 1, 0).transformDirection(cam.matrixWorld);
        V.position.set(_ngE.x, _ngE.y, two - _ngE.z); V.up.set(_ngU.x, _ngU.y, -_ngU.z); V.lookAt(_ngE.x + _ngF.x, _ngE.y + _ngF.y, two - _ngE.z - _ngF.z); V.projectionMatrix.copy(cam.projectionMatrix); V.updateMatrixWorld(true);
        m.uniforms.uM.value.copy(_ngB).multiply(V.projectionMatrix).multiply(V.matrixWorldInverse);
        /* (nothing outside the glass is in it: the near plane laid along it, as three's Reflector lays it; the room is on the low side) */
        _ngN.normal.set(0, 0, -1); _ngN.constant = Z - 0.07; _ngN.applyMatrix4(V.matrixWorldInverse); _ngC.set(_ngN.normal.x, _ngN.normal.y, _ngN.normal.z, _ngN.constant);
        const e = V.projectionMatrix.elements; _ngQ.set((Math.sign(_ngC.x) + e[8]) / e[0], (Math.sign(_ngC.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); _ngC.multiplyScalar(2 / _ngC.dot(_ngQ)); e[2] = _ngC.x; e[6] = _ngC.y; e[10] = _ngC.z + 1; e[14] = _ngC.w;
        const hid = NGLASS.hide ? NGLASS.hide().filter(o => o && o.visible) : [], S = NGLASS.shape;
        try {
          for (const o of hid) o.visible = false; q.visible = false; cityG.visible = false; sc.background = null;
          const sz = NGLASS.at[2] || 1; m.uniforms.uL.value = NGLASS.at[2] ? 1 : 0;
          if (S) { S.scale.setScalar(sz); S.position.set(NGLASS.at[0], 0, NGLASS.at[1]); S.rotation.y = 0.8 * Math.atan2(_ngE.x - NGLASS.at[0], _ngE.z - NGLASS.at[1]); S.visible = true; S.updateMatrixWorld(true); }
          /* (the light about it: where it stands in this picture, two thirds of a metre round it and a metre up and down) */
          { const U = m.uniforms.uP.value; _ngU.set(NGLASS.at[0], 1.05 * sz, NGLASS.at[1]).applyMatrix4(V.matrixWorldInverse); const d = Math.max(0.3, -_ngU.z), P = cam.projectionMatrix.elements; U.set(0.5 + 0.5 * _ngU.x * P[0] / d, 0.5 + 0.5 * _ngU.y * P[5] / d, 0.5 * sz * NGLASS.r[0] * P[0] / d, 0.5 * sz * NGLASS.r[1] * P[5] / d); }
          r.info.autoReset = false; r.shadowMap.autoUpdate = false; r.shadowMap.needsUpdate = false; sc.matrixWorldAutoUpdate = false;
          r.setClearAlpha(1); r.setRenderTarget(NGLASS.rt); r.clear(); r.render(sc, V);
        } catch (x) { console.warn('e5c1: his window at three', x); }
        finally { r.setRenderTarget(prevT); r.setClearAlpha(ca); for (const o of hid) o.visible = true; q.visible = true; cityG.visible = cv; sc.background = bg; if (S) S.visible = false; r.info.autoReset = ar; r.shadowMap.autoUpdate = su; r.shadowMap.needsUpdate = sn; sc.matrixWorldAutoUpdate = mwa; NGLASS.busy = false; }
      }; }
    function nightGlass(k, at, hide) { if (!(k > 0.003)) NGLASS.seen = null; NGLASS.k = k; if (at) NGLASS.at = at; if (hide) NGLASS.hide = hide; NGLASS.mesh.visible = k > 0.003; }
    if (have('p51marcus')) stillOf('p51marcus', 1.0).then(g => { if (!g || !alive) return; const s = NGLASS.shape = new THREE.Mesh(g, mHole); s.name = 'the shape in the glass'; s.renderOrder = 999; s.frustumCulled = false; s.visible = false; hisSideG.add(s); });
    if (have('p51grace')) stillOf('p51grace', 1.0, 0.86).then(g => { if (!g || !alive) return; const s = CITYOUT.who = new THREE.Mesh(g, mShape); s.name = 'somebody up for a glass of water'; s.frustumCulled = false; s.visible = false; cityG.add(s); });
    /* THE EXPRESSWAY'S LIGHTS moving: heads (white, toward -x) on its near side, tails (red, toward +x) on its far side,
       each a small card; their places a function of the wall clock (an ambient thing: no story waits on them) */
    const carGeo = new THREE.PlaneGeometry(1.4, 0.5); owned.push(carGeo);
    const carMat = B({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    const CARS = 56, carIM = new THREE.InstancedMesh(carGeo, carMat, CARS); carIM.frustumCulled = false; owned.push(carIM); cityG.add(carIM);
    const carLane = [], carRng = rng(51060);
    for (let i = 0; i < CARS; i++) { const dir = i % 2 ? 1 : -1; carLane.push({ dir, x0: carRng() * 300, v: 18 + carRng() * 10, z: 78 + (dir > 0 ? 3 + carRng() * 4 : -3 - carRng() * 4) });
      carIM.setColorAt(i, _wc.setHex(dir > 0 ? 0xff3020 : 0xfff2d8)); }
    if (carIM.instanceColor) carIM.instanceColor.needsUpdate = true;
    const _cm = new THREE.Matrix4(), _cq = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.6, 0, 0)), _cp = new THREE.Vector3(), _cs = new THREE.Vector3(1, 1, 1);
    function carsTick(t) {
      for (let i = 0; i < CARS; i++) { const L = carLane[i], u = ((L.x0 + L.dir * L.v * t) % 300 + 300) % 300;
        _cm.compose(_cp.set(HX - 150 + u, -78 + 7.6, L.z), _cq, _cs); carIM.setMatrixAt(i, _cm); }
      carIM.instanceMatrix.needsUpdate = true;
    }
    carsTick(0);

    /* ================================================================ THE THINGS (the plan's 7; props/RECORD.md): every one a
       real model, stood by its key; a new one not landed yet stands as an invisible stand-in for its collision only, and is
       drawn the moment its file is in the build (v4.7) */
    const DEG = Math.PI / 180;
    const things = {};
    /* a model at a place, its collision a stand-in box from the floor (w on its own x, d on its own z) that stays whether
       the model has landed or not, so nothing moves when it does */
    function place(name, key, x, y, z, ry, o = {}) {
      const g = stand(key, x, y, z, ry, Object.assign({ parent: o.parent || sideOf(x) }, o));
      g.name = name; things[name] = g;
      if (o.solid) { const [w, d, h] = o.solid; solidBox(w, h || 1.2, d, x, (h || 1.2) / 2, z, ry); }
      return g;
    }
    /* a reused model's paint darkened, warmed or turned (its file untouched: v12.4), the moment it lands */
    const tint = (hex, k = 1) => (m) => m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) { if (!mt || !mt.color) continue;
      mt.color.multiply(new THREE.Color(hex)).multiplyScalar(k); } });
    const matteOf = (m) => m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) if (mt && 'roughness' in mt) { mt.roughness = Math.max(mt.roughness, 0.6); mt.metalness = Math.min(mt.metalness, 0.1); } });

    /* ---------------------------------------------- HER FRONT ROOM, set for the evening (the plan's 5.3 and 8.1) */
    /* HER SOFA DRAWN LOWER (PLAY, 27 Nov; Chad's R16: "Look at how the female legs in sinking into the sofa"). MEASURED on her
       (tools/probes/e5c1lab.mjs, stage.dbg.legScan): her thigh 0.355 m and her shin 0.335 from the joint, her ankle 0.11 over
       the floor with her foot flat, so her knee can stand at most 0.445 m up with her feet on the floor; the sofa's seat is
       0.51 m up and its rounded front 0.45 to 0.49, so whatever was laid, the underside of her thighs went into it (1,549
       points of her right leg and 810 of her left deeper than 1 cm, 0.20 and 0.25 m at the deepest, 321 and 228 at the front
       roll). A real cushion gives under her; this one cannot. So the sofa (`w51gsofa`, its file untouched) is drawn 0.78 of
       its height: the seat 0.40 m up, its front roll about 0.37, a low sofa, as many are; its footprint is as it was */
    const SOFA_LOW = 0.78;
    const HER = {
      table:  { x: 0.5, z: 1.15, w: 1.0, d: 0.54, h: 0.40 },          // the coffee table under the white cloth
      pho:    { x: 0.5, z: 1.87, ry: Math.PI },                       // Grandmaster Pho on his cushion, facing the door across the room
      him:    { x: WORLD_AT.kneel.x, z: WORLD_AT.kneel.z, ry: WORLD_AT.kneel.ry },   // he kneels at Pho's right, by her windows
      sofa:   { x: 0.5, z: -0.35, w: 1.5, d: 0.87, seat: 0.51 * SOFA_LOW, ry: 0 },   // (seat: its cushions' top, measured 0.51 at the file's height; drawn at SOFA_LOW of it)   // her two-seat sofa, its back to the door
      grace:  { x: 0.42, z: -0.25, ry: 0 },   // (PLAY, 27 Nov: from z -0.32, with the sofa made lower, R16: her knees past its front face)                           // where she sits on it (her right-hand seat, facing him and Pho)
      /* (R91, 2 Dec 2026: "Reposition marcus and marcus's chair so that the red cord dont look like its going to him, move him
         to the left slightly away from the door area." From his kneeling eye (1.45, 1.9) the chair at (-1.55, -0.95) stood
         219 to 228 degrees round and the door 222 to 229, so the red line's end at the door was behind Marcus. Moved along
         the same distance to 237 degrees, to the left of the door and 2 m from it; still turned to the table) */
      rattan: { x: -2.02, z: -0.36, ry: 1.03, seat: 0.42 },   // (seat: its cushion's top, measured)           // the rattan chair by the door, turned to the table: Marcus
      door:   { x: FRONT.x0, z: -2.375, w: 0.95, hingeZ: -2.85 },     // her front door, in the back wall off the landing
      shelf:  { x: -1.6, z: 2.78, ry: Math.PI },                      // the bookshelf against the +z wall
      fan:    { x: 0.45, z: 0.75 },                                   // the ceiling fan over the table
      bag:    { x: 0.86, y: 0.50, z: -0.31 },                         // her open bag on the sofa beside her, the packet in it (PLAY, 27 Nov: z from -0.36, its back was in the back cushion, clipscan; its height is read off the cushion as it lands, c_play.js sofaRest)
      plant:  { x: 2.25, z: -2.55 }
    };
    /* on the cloth when play begins (the plan's 8.1): the bowl, two candles, the jug and the lighter beside his knee (the
       jug, the lighter, the incense and the small white plate have no model yet: their spots are kept for them) */
    const CLOTH_Y = HER.table.h + 0.011;
    /* THE HOLY-WATER BOWL'S ONE SIZE (PLAY, 27 Nov; CLAUDE.md v25.4, a thing is one size wherever one shot follows another).
       MEASURED (tools/probes/e5c1lab.mjs, the breaking): in his hands at 0.62 it is 0.198 m across in the hands' pass, which is
       drawn at the lens's own angle with its rig at scale 1, so 0.198 m is what it reads as; on the cloth at the file's own size
       it was 0.32 m. A bowl held before him in both hands is the smaller (props/RECORD.md: "0.32 m is big for a bowl held before
       him"), so it is 0.62 of the file everywhere: on the cloth, in his hands (c_play.js BOWLHELD.s) and in every film */
    const BOWL_S = 0.62;
    const ON_CLOTH = {
      bowl:     { x: 0.78, y: CLOTH_Y, z: 1.22 },
      candle1:  { x: 0.18, y: CLOTH_Y, z: 1.34 },
      candle2:  { x: 0.30, y: CLOTH_Y, z: 0.98 },
      plate:    { x: 0.22, y: CLOTH_Y, z: 1.18 },                     // the small white plate, apart from the rest (9.2). (PLAY, 27 Nov, from 0.08, 0.96: 1.0 m from Grandmaster Pho's cushion, out of his seated reach, measured by FILMS-1; here 0.75 m, its middle 0.16 m from candle1, 0.21 from candle2, 0.36 from the incense, 0.5 from the cord's bottle spot, which FILMS-1 moved to 0.70, 1.36 at abdc234)
      lighter:  { x: 0.95, y: CLOTH_Y, z: 1.36 },
      incense:  { x: 0.52, y: CLOTH_Y, z: 1.38 },
      jug:      { x: 1.12, y: 0, z: 1.36 }                            // on the floor at his knee, by the table's end (PLAY, M6: from 1.18, 1.58, under his own knees and out of his sight)
    };
    {
      const T = HER.table;
      place('ctable', 'w51ctable', T.x, 0, T.z, 0, { solid: [T.w, T.d, 0.6] });
      place('gsofa', 'w51gsofa', HER.sofa.x, 0, HER.sofa.z, HER.sofa.ry, { solid: [HER.sofa.w, HER.sofa.d, 0.9], done: (m) => { m.scale.y *= SOFA_LOW; } });
      place('rattan', 'w51rattan', HER.rattan.x, 0, HER.rattan.z, HER.rattan.ry, { solid: [0.66, 0.66, 0.9] });
      place('shelf', 'w51shelf', HER.shelf.x, 0, HER.shelf.z, HER.shelf.ry, { solid: [0.82, 0.34, 1.4],
        done: (m, g) => { g.updateWorldMatrix(true, true); const bb = new THREE.Box3().setFromObject(m); if (things.herLamp) things.herLamp.position.y = Math.max(0.5, bb.max.y - g.position.y); } });
      things.herLamp = place('herLamp', 'w51lamp', 0.18, 1.39, 0, 0, { parent: things.shelf });
      place('phoCushion', 'w51cushion', HER.pho.x, 0, HER.pho.z, 0);
      place('hisCushion', 'w51cushion', HER.him.x, 0, HER.him.z - 0.05, 0.2);
      /* (cushion B on A, not over its edge: photographed 30 Nov, laid 15 cm aside it stood out flat over the floor) */
      place('cushionA', 'w51cushion', -0.7, 0, 2.3, 0.4); place('cushionB', 'w51cushion', -0.66, 0.119, 2.35, 0.9);
      place('plant', 'w51fig', HER.plant.x, 0, HER.plant.z, 0.6, { solid: [0.6, 0.6, 1.5] });
      place('ceilFan', 'w5ceilfan', HER.fan.x, FRONT.ceil - 0.52, HER.fan.z, 0);
      place('bag', 'w51bag', HER.bag.x, HER.bag.y, HER.bag.z, -0.25);
      place('keepsake', 'w51keepsake', HER.bag.x + 0.02, HER.bag.y + 0.07, HER.bag.z, 0.4);
      place('holyBowl', 'w4bigbowl', ON_CLOTH.bowl.x, ON_CLOTH.bowl.y, ON_CLOTH.bowl.z, 0, { lift: 3, s: BOWL_S, done: tint(0xffd9a0, 1.0) });   // (a warm tint: the plan's brass, its silver file untouched)
      place('candle1', 'w51candle', ON_CLOTH.candle1.x, ON_CLOTH.candle1.y, ON_CLOTH.candle1.z, 0);
      place('candle2', 'w51candle', ON_CLOTH.candle2.x, ON_CLOTH.candle2.y, ON_CLOTH.candle2.z, 0);
      /* the ritual's small things (props: made by THINGS, drawn when keyed): the white plate, the lighter, the jug */
      place('plate', 'w51plate', ON_CLOTH.plate.x, ON_CLOTH.plate.y, ON_CLOTH.plate.z, 0);
      place('lighter', 'w51lighter', ON_CLOTH.lighter.x, ON_CLOTH.lighter.y, ON_CLOTH.lighter.z, 0.6);
      place('jug', 'w51jug', ON_CLOTH.jug.x, ON_CLOTH.jug.y, ON_CLOTH.jug.z, -0.4);
      place('incense', 'w51incense', ON_CLOTH.incense.x, ON_CLOTH.incense.y, ON_CLOTH.incense.z, 0.3);
      /* the back room: her small table (its laptop closed on it), two chairs, the fridge, her takeaway boxes on the counter */
      place('dintable', 'w4dintable', -4.25, 0, 0.6, Math.PI / 2, { solid: [1.52, 1.08, 0.8], h: 0.72, done: matteOf });   // (her table fitted to a dining table's height: 1.52 x 1.07)
      place('dinchairA', 'w4dinechair', -3.42, 0, 0.75, -Math.PI / 2, { solid: [0.48, 0.6, 0.9] });
      place('dinchairB', 'w4dinechair', -5.08, 0, 0.45, Math.PI / 2, { solid: [0.48, 0.6, 0.9] });
      place('laptop', 'w51laptop', -4.3, 0.722, 0.35, 0.3);
      place('fridge', 'w51fridge', -5.18, 0, 2.6, Math.PI, { solid: [0.76, 0.76, 1.7] });
      place('takeaway', 'w51takeaway', -3.3, 0.9, 2.72, 0.4);
      /* her doors: the front door (open in the opening film, shut in play: `herDoor`), the bedroom's, the street's */
      const hp = new THREE.Group(); hp.position.set(FRONT.x0 - 0.075, 0, HER.door.hingeZ); hp.name = 'her front door'; herFlatG.add(hp); things.herDoorPivot = hp;
      stand('w4doorleaf', 0, 0, 0.47, Math.PI / 2, { parent: hp, done: matteOf });
      things.herDoorSolid = solidBox(0.1, 2.1, 0.95, FRONT.x0 - 0.075, 1.05, HER.door.z);
      stand('w4doorleaf', BACKR.x0 - 0.075, 0, -0.83, Math.PI / 2, { parent: herFlatG, done: matteOf });       // the bedroom door, shut
      solidBox(0.1, 2.1, 0.94, BACKR.x0 - 0.075, 1.05, -0.83);
      const sp = new THREE.Group(); sp.position.set(STREET.shop, GY, STAIR.z1); sp.name = 'the street door'; streetG.add(sp); things.streetDoorPivot = sp;
      /* (R22, Chad, 30 Nov: "the camera as it moves, reveals the stairway from the outside through a slit from the door
         opening". Her door's leaf, 0.938 m wide, hung here left a 12 cm slit between its edge and the latch post (z -4.119 to
         -4.24), the stair seen through it. It is made 1.14 times as wide across, from its hinge into the latch post's rebate
         (z -3.181 to -4.25), its middle 0.5655 m from the hinge. And 1.019 times as tall: at 2.1 m its top stood 3 cm under
         the frame's head (2.13 m up), a sliver of the stair's light seen over it at the hinge's corner (photographed at 18 s
         of the opening, 30 Nov); at 2.14 m it ends inside the head) */
      const streetLeaf = stand('w4doorleaf', 0, 0, -0.5655, Math.PI / 2, { parent: sp, done: matteOf }); streetLeaf.scale.x = 1.14;
      streetLeaf.scale.y = 1.019;
      /* on the landing: the metal gate folded back against the lobby's wall, her shoes by the door, a plant */
      const gp = new THREE.Group(); gp.position.set(FRONT.x0 - 0.2, 0, -1.86); gp.name = 'her gate'; herFlatG.add(gp); things.gatePivot = gp;
      stand('w4gate', -0.48, 0, 0.0, 0, { parent: gp, lift: 1.5 });
      place('shoes1', 'w5slippers', -3.2, 0, -2.66, 1.4, { parent: herFlatG }); place('shoes2', 'w5slippers', -3.52, 0, -2.46, 1.75, { parent: herFlatG });
      place('landingPlant', 'w51snake', -3.94, 0, -2.25, Math.PI / 2, { parent: herFlatG });
      /* the stair's one tube, on the bay's far wall over the flight; the coffee shop's, inside its shutter */
      place('stairTube', 'w4tubelight', -1.6, 1.75, STAIR.z0 + 0.11, 0, { lift: 1.5 }); things.stairTube.rotation.x = -Math.PI / 2;
      place('shopTube', 'w4tubelight', -1.2, -0.42, 0.2, Math.PI / 2, { lift: 1.5 });
      /* the coffee shop's chairs, stacked four high in three stacks for the night */
      const stacks = []; for (const [x, z] of [[-1.6, -1.6], [-2.3, 1.4]]) for (let k = 0; k < 4; k++) stacks.push({ x, y: GY + k * 0.09, z, ry: 0.2 * k });
      many('w3pchair', stacks, herSideG, 0.5);
      /* the street: lamps on both kerbs (sodium, painted), the taxi at her kerb (the opening's: `taxi`), a car parked across
         the street and one up it, a motorbike at the kerb */
      for (const z of [-24, 9.5, 30]) { place('lampN' + z, 'w4streetlamp', STREET.kerb + 0.25, GY - 0.03, z, -Math.PI / 2, { lift: 1.5 }); }
      for (const z of [-10, 15]) { place('lampF' + z, 'w4streetlamp', STREET.road[1] - 0.25, GY - 0.03, z, Math.PI / 2, { lift: 1.5 }); }
      place('taxi', 'e4sedan', 4.55, GY - 0.15, -1.6, Math.PI, { lift: 2, done: tint(0x6a8cc8, 1.0) });
      place('parkedA', 'e4sedanfar', 12.4, GY - 0.15, 9.5, 0, { lift: 2 });
      place('parkedB', 'e4suvfar', 4.6, GY - 0.15, 16.0, Math.PI, { lift: 2 });
      place('moto', 'e4moto', 3.95, GY - 0.15, -9.0, Math.PI + 0.25, { lift: 2 });
    }

    /* ---------------------------------------------- HIS HOME's things (the plan's 5.4, 9.4, 9.8, 9.9) */
    const HIS = {
      door:    { x: HX - 3.8, z: LIV.z0, w: 0.8, hingeX: HX - 4.2 },     // his front door (the corridor's side at -z)
      altar:   { x: HX - 4.29 + 0.015, z: 0.35, ry: Math.PI / 2, top: 1.0 },   // (+0.015: THINGS-3's cabinet, its knobs 3 cm proud, its back off the wall)   // (top: its surface, measured 0.99 to 1.03 along it)    // the altar cabinet on the living room's left wall
      sofa:    { x: HX - 2.3, z: -0.95, ry: 0, seat: 0.443 },            // his sofa, facing his glass
      circle:  { x: HX - 2.2, z: 1.0, r: 0.75 },                         // the middle of the room's floor: the thread's circle (9.7)
      dining:  { x: HX + 0.75, z: -0.25, w: 1.6, d: 0.98, h: 0.69, ry: 0 },   // his dining table
      chair1:  { x: HX + 0.75, z: 0.55, ry: Math.PI },                  // his chair (the +z side, his back to his glass)
      chair2:  { x: HX + 0.75, z: -1.05, ry: 0 },                       // the other chair (the kitchen's side: Pho's at dawn)
      bed:     { x: HX + 7.265, z: 0.8, ry: -Math.PI / 2, w: 1.7, l: 1.87, top: 0.567 },   // his bed, its head on the +x wall
      bedside: { x: HX + 7.95, z: 2.05 },
      getUp:   { x: HX + 6.7, z: -0.48 },                                // where he stands up from it (the bed's -z side)
      bedDoor: { x: BED.x0, z: 1.2, hingeZ: 1.65 },                      // the bedroom door, ajar
      clock:   { x: HX + 7.9, y: 0.45, z: 2.12, ry: -Math.PI / 2 - 0.5 },   // the alarm clock on his bedside stool, turned to the bed
      aircon:  { x: BED.x1 - 0.12, y: 2.25, z: 0.8, ry: -Math.PI / 2 },   // the wall unit over his bed's head, on the +x wall
      kettle:  { x: HX + 2.0, z: LIV.z0 + 0.3 },                       // on the kitchen counter
      bag:     { x: HX - 3.0, z: LIV.z0 + 0.3, ry: 0.2 },              // his bag on the floor inside his front door
      balcony: { x: HX + 0.05, z: LIV.z1, w: 1.5 },                      // the sliding door (x -0.7..0.8)
      frames:  [{ x: PASS.x0 + 0.45, y: 1.45, z: PASS.z1 - 0.035 }, { x: PASS.x0 + 1.05, y: 1.55, z: PASS.z1 - 0.035 }],   // (PLAY, 27 Nov: off the wall by 0.035 from 0.01: clipscan, their backs 420+ crossings into it, and they tap it with each wave)
      oven:    { x: HX + 1.75, y: 0.86, z: LIV.z0 + 0.62 }
    };
    {
      place('altarcab', 'w51altarcab2', HIS.altar.x, 0, HIS.altar.z, HIS.altar.ry, { solid: [0.9, 0.64, 1.1] });
      /* on the altar: the Buddha image, his teacher's photograph, a candle, the flowers, and where the bottle goes */
      place('buddha', 'e4buddha', HIS.altar.x + 0.02, HIS.altar.top, HIS.altar.z, HIS.altar.ry, { lift: 3 });
      /* (THINGS-3's frame, portrait: his teacher's photograph laid on its own `picture` material, cut to the picture's shape
         from its middle and never stretched) */
      place('photo', 'w51frame', HIS.altar.x - 0.05, HIS.altar.top, HIS.altar.z + 0.3, HIS.altar.ry + 0.25, { done: (m) => {
        let pic = null; m.traverse(q => { if (q.isMesh) for (const mt of [].concat(q.material)) if (mt && mt.name === 'picture') pic = { q, mt }; });
        /* (no `have()` here: it reads only this chapter's own keys, and the photograph is a reused one, declared in `reuseInEpisode`; a
           missing file reads as null and the frame keeps its plain picture) */
        if (!pic) return;
        /* (v29.1, R117: the desktop's pictures of the film of home showed the frame empty, a flat blue-grey: the model's
           picture face came with NO texture coordinates, so the photograph was drawn as the one pixel at its corner, the
           light grey behind him darkened by the room. Coordinates laid across the face here, as glTF lays them: from its
           top left as he who faces it sees it, the face's own up the model's up laid into its plane) */
        if (!pic.q.geometry.attributes.uv) {
          const g = pic.q.geometry, P = g.attributes.position, N = g.attributes.normal, n = new THREE.Vector3(), t = new THREE.Vector3();
          if (N) for (let i = 0; i < N.count; i++) n.add(t.fromBufferAttribute(N, i));
          if (n.lengthSq() < 1e-10) n.set(0, 0, 1);
          n.normalize();
          const up = new THREE.Vector3(0, 1, 0).addScaledVector(n, -n.y).normalize(), right = new THREE.Vector3().crossVectors(up, n).normalize();
          const uv = new Float32Array(P.count * 2); let u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
          for (let i = 0; i < P.count; i++) { t.fromBufferAttribute(P, i); const u = t.dot(right), v = t.dot(up); uv[2 * i] = u; uv[2 * i + 1] = v;
            u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
          for (let i = 0; i < P.count; i++) { uv[2 * i] = (uv[2 * i] - u0) / Math.max(1e-6, u1 - u0); uv[2 * i + 1] = 1 - (uv[2 * i + 1] - v0) / Math.max(1e-6, v1 - v0); }
          g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
        }
        pic.q.geometry.computeBoundingBox(); const bb = pic.q.geometry.boundingBox, d = [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z].sort((a, b) => b - a), qa = d[1] / Math.max(1e-4, d[0]);   // (portrait: width over height)
        loadImageTexture('w3t_hpicpho', 'image/jpeg').then(t => { if (!t || !alive) return; madeTex.push(t);
          const ia = t.image.width / t.image.height; if (ia > qa) { t.repeat.set(qa / ia, 1); t.offset.set((1 - qa / ia) / 2, 0); } else { t.repeat.set(1, ia / qa); t.offset.set(0, (1 - ia / qa) / 2); }
          pic.mt.map = t; pic.mt.color.setHex(0xffffff); pic.mt.needsUpdate = true; }).catch(() => {}); } });
      place('altarCandle', 'w51candle', HIS.altar.x + 0.12, HIS.altar.top, HIS.altar.z - 0.24, 0);
      place('jasmine', 'w51jasmine', HIS.altar.x - 0.04, HIS.altar.top, HIS.altar.z - 0.34, 0);
      place('bottle', 'w51bottle', HIS.altar.x + 0.14, HIS.altar.top, HIS.altar.z - 0.08, 0, { done: (m) => bottleWater(m) }); things.bottle.visible = false;   // set down by the film of home (9.4); its water R97
      place('hisSofa', 'w51sofa', HIS.sofa.x, 0, HIS.sofa.z, HIS.sofa.ry, { solid: [2.1, 0.9, 0.9] });
      place('dining', 'w51dintable', HIS.dining.x, 0, HIS.dining.z, HIS.dining.ry, { solid: [HIS.dining.w, HIS.dining.d, 0.9] });
      place('chair1', 'w51dinchair', HIS.chair1.x, 0, HIS.chair1.z, HIS.chair1.ry, { solid: [0.56, 0.6, 0.9] });
      place('chair2', 'w51dinchair', HIS.chair2.x, 0, HIS.chair2.z, HIS.chair2.ry, { solid: [0.56, 0.6, 0.9] });
      place('hisPhone', 'e4phone', WORLD_AT.phone.x, WORLD_AT.phone.y, WORLD_AT.phone.z, 0.2);
      place('bed', 'w51bed', HIS.bed.x, 0, HIS.bed.z, HIS.bed.ry, { solid: [HIS.bed.w, HIS.bed.l, 0.7] });
      /* his bedside: a stool for a table (a real model: episode 4 chapter 4's), the alarm clock and a glass of water on it */
      /* (its red plastic painted a plain white at runtime: red is the spell's colour alone in this chapter, the plan's 4.5) */
      place('bedside', 'w4stool', HIS.bedside.x, 0, HIS.bedside.z, 0.3, { solid: [0.4, 0.4, 0.6],
        done: (m) => m.traverse(q => { if (!q.isMesh) return; for (const mt of [].concat(q.material)) if (mt && mt.color) { mt.map = null; mt.color.setHex(0xd6d4cc); mt.roughness = 0.55; mt.needsUpdate = true; } }) });
      place('bedGlass', 'w51glass', HIS.bedside.x + 0.07, 0.45, HIS.bedside.z - 0.06, 0);           // the glass of water that trembles (8.3)
      place('altarGlass', 'w51glass', HIS.altar.x + 0.1, HIS.altar.top, HIS.altar.z + 0.12, 0);
      place('bedClock', 'w51clock', HIS.clock.x, HIS.clock.y, HIS.clock.z, HIS.clock.ry);            // the alarm clock on his bedside (9.4's insert: 11:58, 3:00)
      place('aircon', 'w51aircon', HIS.aircon.x, HIS.aircon.y, HIS.aircon.z, HIS.aircon.ry);
      place('kettle', 'w51kettle', HIS.kettle.x, 0.92, HIS.kettle.z, 0.4);
      place('hisBag', 'e4bag', HIS.bag.x, 0, HIS.bag.z, HIS.bag.ry);                                // his grey canvas bag by the door, the white thread in it (9.7)
      /* (v29.1, R117: on a desktop at three o'clock the two frames in his passage hung EMPTY, their white card bare: the
         frame is episode 4 chapter 5's, whose card is the chapter's to fill (e4c5 laid its ink landscapes on it). Two prints
         of his own, painted here and nobody in them: a sea at first light and hills in mist, each laid on the card where
         e4c5 laid its own, in the frame's own measure, so it hangs and taps with the frame) */
      const framePics = [
        (c, w, h) => { const sky = c.createLinearGradient(0, 0, 0, h * 0.58); sky.addColorStop(0, '#7f9fc4'); sky.addColorStop(0.65, '#e7c9a8'); sky.addColorStop(1, '#f3dcc0');
          c.fillStyle = sky; c.fillRect(0, 0, w, h * 0.58);
          c.fillStyle = 'rgba(255,240,215,0.9)'; c.beginPath(); c.arc(w * 0.66, h * 0.55, 18, 0, Math.PI * 2); c.fill();
          const sea = c.createLinearGradient(0, h * 0.58, 0, h); sea.addColorStop(0, '#9fb3c6'); sea.addColorStop(1, '#4f6a86'); c.fillStyle = sea; c.fillRect(0, h * 0.58, w, h * 0.42);
          c.fillStyle = 'rgba(255,236,205,0.5)'; for (let k = 0; k < 14; k++) { const ww = 70 - k * 4; c.fillRect(w * 0.66 - ww / 2, h * 0.6 + k * 8, ww, 2); }
          c.fillStyle = 'rgba(60,70,90,0.35)'; c.fillRect(0, h * 0.575, w, 2); },
        (c, w, h) => { const sky = c.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#d9e2e4'); sky.addColorStop(1, '#eef0ea'); c.fillStyle = sky; c.fillRect(0, 0, w, h);
          const ridge = (base, amp, col, seed) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h);
            for (let x = 0; x <= w; x += 8) c.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin(x * 0.012 + seed) * Math.cos(x * 0.005 + seed * 2))); c.lineTo(w, h); c.fill(); };
          ridge(h * 0.55, 60, 'rgba(120,140,150,0.55)', 1); ridge(h * 0.7, 50, 'rgba(80,100,110,0.7)', 2.3); ridge(h * 0.85, 40, 'rgba(50,66,72,0.85)', 4.1);
          c.fillStyle = 'rgba(240,242,238,0.35)'; c.fillRect(0, h * 0.62, w, 22); }];
      HIS.frames.forEach((f, i) => place('frame' + i, 'w5frame', f.x, f.y, f.z, Math.PI, { s: 0.55, done: (m) => {
        const [pc, px] = wCanvas(512, 320); framePics[i % 2](px, 512, 320);
        const pm = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.33), M({ map: tex(done(THREE, pc, false)), roughness: 0.6 }));
        pm.position.set(0, 0.2305, 0.0255); m.add(pm); owned.push(pm.geometry); } }));
      /* the balcony: two plastic chairs, his clothes rack, a plant */
      place('bchair1', 'w51bchair', HX - 3.4, -0.05, 3.3, 0.3); place('bchair2', 'w51bchair', HX - 2.6, -0.05, 3.4, -0.2);
      place('rack', 'w51rack', HX + 1.9, -0.05, 3.35, 0);
      /* (the palm off the rack: its right wing reaches HX + 2.575 and the balcony ends at HX + 3.0, less than the palm's
         fronds' 0.49 from its middle; so it stands between the chairs and the sliding door, x HX - 1.6, its fronds clear of
         the door's frame at HX - 0.7 and of the rail) */
      place('bplant', 'w51palm', HX - 1.6, -0.05, 3.6, 1.2);
      /* his doors: the front door (shut in play, `hisDoor`), the bedroom's (ajar at bedtime, open in play), the sliding glass */
      const dp = new THREE.Group(); dp.position.set(HIS.door.hingeX, 0, LIV.z0 - 0.075); dp.name = 'his front door'; hisG.add(dp); things.hisDoorPivot = dp;
      stand('w5frontdoor', 0.4, 0, 0, 0, { parent: dp, done: tint(0x5a4a40, 0.55) });
      things.hisDoorSolid = solidBox(0.8, 2.1, 0.1, HIS.door.x, 1.05, LIV.z0 - 0.075);
      const bp = new THREE.Group(); bp.position.set(BED.x0 - 0.075, 0, HIS.bedDoor.hingeZ); bp.name = 'his bedroom door'; hisG.add(bp); things.bedDoorPivot = bp;
      /* R110 (2 Dec 2026, Chad's pick of idea 9, "the bedroom door's ragged edge by its hinge"): his bedroom door was episode 4
         chapter 4's timber leaf (w4doorleaf), and it stands open square in his films and his play with its hinge edge to the
         lens; that edge is the generated model's own, torn, its hinges in broken pieces (photographed, run r110door: the home
         film at 31.5 and 32.5 s, the leaf filling a phone's picture). A door leaf is a few clean shapes, so it is made in code
         (R13, his word, held to the v25.2 bar): codeDoorLeaf. Her own doors keep the timber leaf: seen from the front only */
      bp.add(codeDoorLeaf(0.9, 2.04, 0.04));
      bp.rotation.y = -BEDDOOR_OPEN * DEG;                                         // open into the bedroom, square to its wall
      /* (R15, 30 Nov, CLIP's lensclip: at -82 degrees the leaf ran out across the walkway at a slant past its blocker, a thin box
         set square at the hinge, and walking along it his eye came within 2 mm of it, the near plane cutting it open. Opened
         square, the blocker IS the leaf, and it stands 0.15 m out from each of its faces, so the eye stays that far off it) */
      solidBox(0.9 + 0.15, 2.0, 0.04 + 0.3, BED.x0 - 0.075 + (0.9 + 0.15) / 2, 1.0, HIS.bedDoor.hingeZ);
      /* the sliding panel of his balcony door (glass in an aluminium frame): `balconyDoor(k)` slides it open */
      const sd = new THREE.Group(); sd.name = 'the balcony door'; hisG.add(sd); things.balconySlide = sd;
      { const fr = 0.05, w = 0.78, h = FLAT.ceil - 0.08, x0 = HX - 0.7;
        for (const [cx, cy, bw, bh] of [[x0 + w / 2, 0.06, w, fr], [x0 + w / 2, h, w, fr], [x0 + fr / 2, h / 2, fr, h], [x0 + w - fr / 2, h / 2, fr, h]]) {
          const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, 0.05), mAlu); m.position.set(cx, cy, LIV.z1 - 0.035); sd.add(m); owned.push(m.geometry); }
        const gm = new THREE.Mesh(new THREE.PlaneGeometry(w - 2 * fr, h - fr), mGlassHis); gm.position.set(x0 + w / 2, h / 2 + 0.03, LIV.z1 - 0.035); sd.add(gm); owned.push(gm.geometry); }
      /* the corridor: its ceiling light bars, his neighbours' doors (R98, 2 Dec 2026: "The corridor of the player going back
         to his house can be improved. And those lights mounted on the corridors dont look like singapore. It should ve overhead
         light bars instead mounted on the ceiling"; the wall lamps gone). A Singapore block's corridor is lit by LIGHT BARS on
         its ceiling: a long white batten, its opal diffuser a cool white. Made here (a few clean shapes, R13): the batten a
         rounded section drawn out along the corridor, its diffuser under it, down the corridor's middle; their light painted
         (below, look 'corr'). By one neighbour's door a shoe cabinet, by the other's a pair of slippers (both episode 4
         chapter 5's, declared) */
      { const B = CORRBAR, sh = new THREE.Shape(), w = B.w / 2, h = B.h, r = B.r;
        sh.moveTo(-w, 0); sh.lineTo(w, 0); sh.lineTo(w, -h + r); sh.quadraticCurveTo(w, -h, w - r, -h); sh.lineTo(-w + r, -h); sh.quadraticCurveTo(-w, -h, -w, -h + r); sh.lineTo(-w, 0);
        const gB = new THREE.ExtrudeGeometry(sh, { depth: B.len, bevelEnabled: false, curveSegments: 6 }); gB.translate(0, 0, -B.len / 2); gB.rotateY(Math.PI / 2); owned.push(gB);
        const gD = new THREE.BoxGeometry(B.len - 0.03, 0.004, B.w - 0.016); owned.push(gD);
        const mB = M({ color: 0xe8e8e4, roughness: 0.55 }), mD = new THREE.MeshBasicMaterial({ color: B.glow }); mats.push(mD);
        const zc = (CORR.z0 + CORR.z1) / 2;
        for (const x of B.xs) {
          const q = new THREE.Mesh(gB, mB); q.position.set(x, B.y, zc); hisG.add(q);
          const d = new THREE.Mesh(gD, mD); d.position.set(x, B.y - B.h - 0.0015, zc); hisG.add(d);
        } }
      /* (its own paint is a red lacquer, rosewooded in episode 4 chapter 5; photographed here, it stood out of his corridor as
         a red chest: a dark wood, as the neighbours' doors are tinted) */
      place('corrShoes', 'w5shoecab', HX - 5.95, 0, CORR.z0 + 0.185, 0, { parent: hisG, s: 0.35 / 0.53, solid: [0.62, 0.38, 0.75], done: tint(0x7a6656, 0.7) });
      place('corrSlippers', 'w5slippers', HX + 1.55, 0, CORR.z0 + 0.42, 12 * Math.PI / 180, { parent: hisG });
      stand('w5frontdoor', HX - 6.8, 0, CORR.z0 + 0.04, 0, { parent: hisG, done: tint(0x5a4a40, 0.55) });
      stand('w5frontdoor', HX + 1.8, 0, CORR.z0 + 0.04, 0, { parent: hisG, done: tint(0x5a4a40, 0.55) });
    }

    /* ================================================================ HER WHITE CLOTH over the coffee table (the plan's
       5.3 and 9.1: Grandmaster Pho spreads it in the opening film; `cloth(k)` lays it, 0 folded away, 1 laid): a sheet of
       plain cotton that hangs a hand's breadth over the table's edges in soft folds, drawn as its own surface */
    const mCloth = M({ map: wPic((() => { const [c, x] = wCanvas(128, 128), r = rng(51070); x.fillStyle = '#f2efe6'; x.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 1800; i++) { x.fillStyle = r() < 0.5 ? 'rgba(200,196,184,0.25)' : 'rgba(255,255,255,0.3)'; x.fillRect(r() * 128, r() * 128, 1, 1); } return c; })(), 0.3, 0.3), roughness: 0.95, side: THREE.DoubleSide });
    const clothG = new THREE.Group(); clothG.name = 'the white cloth'; herThingsG.add(clothG);
    {
      /* (its top lies 3 cm past the table's edges before it falls, and 9 mm over the top: the table's rounded rim never shows
         through it, clipscan's find) */
      const T = HER.table, OV = 0.03, W = T.w + 0.4, D = T.d + 0.4, NX = 32, NZ = 22, hw = T.w / 2 + OV, hd = T.d / 2 + OV;
      const g = new THREE.PlaneGeometry(W, D, NX, NZ); g.rotateX(-Math.PI / 2); const pa = g.attributes.position;
      for (let i = 0; i < pa.count; i++) {
        const x = pa.getX(i), z = pa.getZ(i), ox = Math.max(0, Math.abs(x) - hw), oz = Math.max(0, Math.abs(z) - hd), o = Math.max(ox, oz);
        const fold = 0.01 * Math.sin(x * 23 + z * 17) * Math.min(1, o / 0.06);
        pa.setY(i, o > 0 ? -o * 0.95 : 0);
        if (ox > 0) pa.setX(i, Math.sign(x) * (hw + ox * 0.22 + fold)); if (oz > 0) pa.setZ(i, Math.sign(z) * (hd + oz * 0.22 + fold));
      }
      g.computeVertexNormals(); owned.push(g);
      const cm = new THREE.Mesh(g, mCloth); cm.position.set(T.x, T.h + 0.009, T.z); clothG.add(cm);
    }
    function cloth(k) { clothG.visible = k > 0.001; clothG.scale.set(1, 1, Math.max(0.02, Math.min(1, k))); }

    /* ================================================================ THE REFLECTION (the plan's 12): her window at night
       shows a faint mirror of the room's door corner. It is BUILT BEHIND THE GLASS: a mirrored copy of her flat (its
       fabric, its door, its things) and of whoever stands or sits in it, each drawn through the mirror about her front wall's
       inside face (x 2.75), every frame where its original is, dimmed; the dark pane laid over it. Measured from his
       kneeling eye (WORLD.md): the half-closed shutter keeps his own reflection, Pho's, the cloth's candles and the lamp's
       off the open glass, so the mirror never has to hold what has no body (he is never seen: v24.56).
       It is drawn only while the lens is inside her flat (from the street, the copy would stand in the air over it).
       THE HOOK for the films and the play (WORLD.reflect, ROOMTHINGS.reflect):
         reflect.add(id, P, o)    a person P (a mkPerson body) mirrored into the glass: o.face (a turn the reflection faces in
                                  the room, radians, Mixamo's: 0 faces +z; null follows the real one) or o.turn (radians
                                  added to the real one's), o.k (0..1, how strongly it shows; 1)
         reflect.set(id, o)       change those at any time (a film sets them from its clock: a pure function, v6.4)
         reflect.remove(id)
         reflect.strength(k)      the whole reflection's strength 0..1 (the glass's; 1 by default)
         reflect.state()          { on, k, people: { id: { face, turn, k, twins } } } (a probe's) */
    const MIRROR_X = FRONT.x1;
    /* (R42: the copy is laid 3 mm low, so no surface of it shares a plane with the street's (her flat's floor, copied out
       past the glass, lay in the shophouse row's ledge at 0 from x 2.98 to 3.1) or with her flat's own near the glass
       (the ceiling at 3.4): coplanar.mjs's pairs; 3 mm in a faint copy behind dark glass is never seen) */
    const MIRROR = new THREE.Matrix4().set(-1, 0, 0, 2 * MIRROR_X, 0, 1, 0, -0.003, 0, 0, 1, 0, 0, 0, 0, 1);
    const mirrorG = new THREE.Group(); mirrorG.name = 'the reflection'; mirrorG.visible = false; world.add(mirrorG);
    const REFL_K = 0.36;                                                // how bright the room is in the glass, before the pane
    const reflMats = new Map();
    function reflMat(mt) {
      if (!mt) return mt;
      let r = reflMats.get(mt); if (r) return r;
      r = mt.clone(); mats.push(r);
      if (r.color) r.color.multiplyScalar(REFL_K);
      if (r.emissive) r.emissive.multiplyScalar(REFL_K);
      if ('envMapIntensity' in r) r.envMapIntensity = (r.envMapIntensity || 1) * REFL_K;
      r.userData.reflOf = mt; reflMats.set(mt, r); return r;
    }
    const reflRoots = [];                                               // { root, twins: Map(src -> twin), people: P|null, o }
    function twinOf(src) {
      let t;
      if (src.isInstancedMesh) { t = new THREE.InstancedMesh(src.geometry, Array.isArray(src.material) ? src.material.map(reflMat) : reflMat(src.material), src.count); t.instanceMatrix = src.instanceMatrix; }
      else if (src.isSkinnedMesh) { t = new THREE.SkinnedMesh(src.geometry, Array.isArray(src.material) ? src.material.map(reflMat) : reflMat(src.material));
        t.bindMode = 'detached'; t.bind(src.skeleton, src.bindMatrix); }
      else t = new THREE.Mesh(src.geometry, Array.isArray(src.material) ? src.material.map(reflMat) : reflMat(src.material));
      /* (a still copy is culled by its own sphere like anything else: drawn only while the glass is in the lens; a body's
         copy rides bones the sphere cannot follow, so it is not) */
      t.matrixAutoUpdate = false; t.matrixWorldAutoUpdate = false; t.frustumCulled = !src.isSkinnedMesh; t.castShadow = t.receiveShadow = false;
      t.renderOrder = src.renderOrder; t.name = 'refl:' + (src.name || src.type);
      mirrorG.add(t); return t;
    }
    function reflTrack(root, o = {}) { const R = { root, twins: new Map(), person: o.person || null, o, n: -1 }; reflRoots.push(R); return R; }
    const _rT = new THREE.Matrix4(), _rR = new THREE.Matrix4(), _rM = new THREE.Matrix4(), _rP = new THREE.Vector3();
    const drawnUp = (o) => { for (let a = o; a; a = a.parent) { if (!a.visible) return false; if (a === world) return true; } return true; };
    function reflScan(R) {
      const list = [];
      /* A BODY IN THE GLASS is its lightest level (it is faint and a few metres off in the glass, and a full body twice
         would cost a phone its share of triangles: WORLD.md, the budget): the level drawn whenever the body is */
      const P = R.person, lv = P && P.lv ? (P.lv[3] || P.lv[2] || P.lv[1]) : null;
      if (P) { if (lv) for (const q of lv) list.push(q); }
      else R.root.traverse(q => { if ((q.isMesh || q.isInstancedMesh) && !q.isSprite && !(q.userData && q.userData.noRefl)) list.push(q); });
      if (list.length === R.n) return; R.n = list.length;
      for (const q of list) if (!R.twins.has(q)) {
        const mt = [].concat(q.material)[0];
        if (!mt || mt.visible === false || (mt.transparent && mt.blending === THREE.AdditiveBlending) || mt === matProxy) continue;
        R.twins.set(q, twinOf(q));
      }
    }
    let reflScanAt = 0, reflAuto = false;
    function reflTick(now) {
      /* (Grace and Marcus are in the glass from the first frame, following their bodies: the films and the play turn them) */
      if (!reflAuto && typeof cast === 'object' && cast) { reflAuto = true; if (cast.grace) reflect.add('grace', cast.grace); if (cast.marcus) reflect.add('marcus', cast.marcus); }
      const rescan = now - reflScanAt > 0.5; if (rescan) reflScanAt = now;
      for (const R of reflRoots) {
        if (rescan) reflScan(R);
        const P = R.person, o = R.o;
        let turn = 0;
        if (P) { const ry = P.group.rotation.y; turn = o.face != null ? angTo(ry, o.face) : (o.turn || 0); P.group.getWorldPosition(_rP); }
        const kOn = P ? (o.k == null ? 1 : o.k) > 0.02 : true;
        for (const [src, tw] of R.twins) {
          tw.visible = kOn && (P ? drawnUp(P.group) : drawnUp(src));
          if (!tw.visible) continue;
          if (src.isSkinnedMesh) _rM.copy(src.bindMatrix); else { src.updateWorldMatrix(true, false); _rM.copy(src.matrixWorld); }
          if (turn) { _rT.makeTranslation(_rP.x, 0, _rP.z); _rR.makeRotationY(turn); _rM.premultiply(_rT.clone().invert()).premultiply(_rR).premultiply(_rT); }
          tw.matrix.copy(MIRROR).multiply(_rM); tw.matrixWorld.copy(tw.matrix);
        }
      }
    }
    /* what is mirrored from the first frame: her flat's fabric, its things, the cloth and her door's leaf */
    /* (only what the open glass can show from his place: the room's fabric, her door, the landing behind it, the sofa,
       the rattan chair, her bag, the back room past the half wall; the cloth, the table, the cushions by the window, the
       shelf and the fan fall behind the shutter or off the glass: WORLD.md, the measure) */
    reflTrack(herFlatG);
    const herThingNames = ['gsofa', 'rattan', 'bag', 'keepsake', 'dintable', 'dinchairA', 'dinchairB', 'laptop', 'fridge', 'takeaway'];
    for (const n of herThingNames) if (things[n]) reflTrack(things[n]);
    let reflStrength = 1;
    const reflPeople = new Map();
    const reflect = {
      add(id, P, o = {}) { if (!P || !P.group) return false; this.remove(id); const R = reflTrack(P.group, Object.assign({ face: null, turn: 0, k: 1 }, o, { person: P })); R.person = P; reflPeople.set(id, R); return true; },
      set(id, o) { const R = reflPeople.get(id); if (!R) return false; Object.assign(R.o, o); return true; },
      remove(id) { const R = reflPeople.get(id); if (!R) return false; for (const tw of R.twins.values()) mirrorG.remove(tw); reflRoots.splice(reflRoots.indexOf(R), 1); reflPeople.delete(id); return true; },
      strength(k) { reflStrength = Math.max(0, Math.min(1, k)); return reflStrength; },
      state() { const people = {}; for (const [id, R] of reflPeople) people[id] = { face: R.o.face, turn: R.o.turn, k: R.o.k, twins: R.twins.size };
        return { on: mirrorG.visible, k: reflStrength, roots: reflRoots.length, twins: mirrorG.children.length, people }; }
    };
    /* the pane's darkness carries the strength: at 1 the room shows at about a quarter of its brightness through it */
    const PANE_O = mPaneNight.opacity;
    function insideHer(p) { return p.x < FRONT.x1 - 0.02 && p.x > ROOM.x0 - 0.2 && p.z > FRONT.z0 - 0.02 && p.z < FRONT.z1 + 0.02 && p.y > -0.5 && p.y < FRONT.ceil + 0.1; }

    /* ================================================================ THE PAINTED LIGHT (v9.4: no lamp is added): each a
       picture of light where a lamp, a candle, a tube or the sun would lay it, shown by the look it belongs to */
    {
      /* her table lamp on the bookshelf: its glow, the warmth it throws on the ceiling and the wall behind it */
      const L = HER.shelf;
      glow(L.x - 0.18, 1.72, L.z - 0.02, 0.9, 0xffc88a, 0.55, herThingsG, 'lamp');
      pool(L.x, FRONT.ceil - 0.01, L.z - 0.5, 3.4, 3.0, 0xffb874, 0.22, { rx: Math.PI / 2, parent: herThingsG, look: 'lamp' });
      pool(L.x, 1.6, FRONT.z1 - 0.01, 2.6, 2.2, 0xffb874, 0.2, { rx: 0, ry: Math.PI, parent: herThingsG, look: 'lamp' });
      /* THE FAN'S SHADOW turning on the ceiling (the plan's 4.3 and 9.1): the lamp throws the blades up onto the plaster,
         offset from the fan away from the lamp; drawn as a soft dark picture of four blades turned with the fan */
      const sh = (() => { const [c, x] = wCanvas(256, 256); x.translate(128, 128);
        for (let i = 0; i < 4; i++) { x.rotate(Math.PI / 2); const g = x.createLinearGradient(0, 0, 118, 0); g.addColorStop(0, 'rgba(0,0,0,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0.18)');
          x.fillStyle = g; x.beginPath(); x.moveTo(10, -8); x.quadraticCurveTo(70, -26, 120, -16); x.quadraticCurveTo(126, 0, 120, 16); x.quadraticCurveTo(70, 26, 10, 8); x.closePath(); x.fill(); }
        x.filter = 'blur(6px)'; return tex(done(THREE, c, false)); })();
      const fs = pool(HER.fan.x + 0.62, FRONT.ceil - 0.012, HER.fan.z - 0.7, 1.85, 1.85, 0xffffff, 0.3, { map: sh, add: false, rx: Math.PI / 2, parent: herThingsG, look: 'lamp' });
      things.fanShadow = fs.q;
      /* the two candles' warmth on the cloth (their flames are the films' and the play's: `candleLit`) */
      const flameTex = (() => { const [c, x] = wCanvas(32, 64);
        const g = x.createRadialGradient(16, 44, 1, 16, 40, 22); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(0.35, 'rgba(255,190,90,0.95)'); g.addColorStop(1, 'rgba(255,120,30,0)');
        x.fillStyle = g; x.beginPath(); x.moveTo(16, 2); x.quadraticCurveTo(30, 40, 16, 62); x.quadraticCurveTo(2, 40, 16, 2); x.fill(); return tex(done(THREE, c, false)); })();
      for (const n of ['candle1', 'candle2']) { const c = ON_CLOTH[n];
        const fm = new THREE.SpriteMaterial({ map: flameTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(fm);
        /* (v35.0: held by its foot, on the wick (its tip 0.24 up, 1.7 mm aside, measured in the file): held by its middle a hand over the plate saw it burn beside the candle. From the side it stands where it stood, to a millimetre) */
        const fl = new THREE.Sprite(fm); fl.center.set(0.5, 0.06); fl.position.set(c.x + 0.0017, c.y + 0.2352, c.z); fl.scale.set(0.022, 0.045, 1); herThingsG.add(fl);
        pools.push({ q: fl, m: fm, o0: 1, look: n }); things[n + 'Flame'] = fl;
        things[n + 'Glow'] = glow(c.x, c.y + 0.255, c.z, 0.28, 0xffb060, 0.9, herThingsG, n);
        things[n + 'Pool'] = pool(c.x, c.y + 0.003, c.z, 0.7, 0.7, 0xffa050, 0.3, { parent: herThingsG, look: n }); }
      /* WHAT STANDS ON THE CLOTH DARKENS IT WHERE IT TOUCHES (v35.0): nothing there had a shadow under it (no lamp here casts one), and in the one shot from over the plate the plate, the packet and the candles lay on the cloth as if cut out and put there. A soft shade under each, drawn out a finger's breadth to the side
         away from the candle that burns; under the packet only while it lies on the plate (worldTick) */
      { const shadeTex = (() => { const [c, x] = wCanvas(64, 64), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.62, 'rgba(255,255,255,0.92)'); g.addColorStop(0.82, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
          x.fillStyle = g; x.fillRect(0, 0, 64, 64); return tex(done(THREE, c, false)); })(), F = ON_CLOTH.candle1;
        const shade = (P, y, w, d, k, out, rz) => { const l = Math.hypot(P.x - F.x, P.z - F.z) || 1; return pool(P.x + (P.x - F.x) / l * out, CLOTH_Y + y, P.z + (P.z - F.z) / l * out, w, d, 0x140c06, k, { map: shadeTex, add: false, parent: clothG, rz }); };
        shade(ON_CLOTH.plate, 0.0018, 0.198, 0.198, 0.5, 0.016); shade(ON_CLOTH.candle1, 0.0018, 0.076, 0.076, 0.5, 0); shade(ON_CLOTH.candle2, 0.0018, 0.078, 0.078, 0.5, 0.005);
        things.packetShade = shade(ON_CLOTH.plate, 0.0168, 0.104, 0.094, 0.46, 0.0165, 0.6).q; things.packetShade.visible = false; }
      /* the stair's tube: its own glow and the light it lays on the treads and the walls (`stairTube(k)` dims it, flickers it) */
      things.tubeGlow = glow(-1.6, 1.74, STAIR.z0 + 0.12, 1.4, 0xe8f4ff, 0.6, null, 'tube');
      things.tubePool = [pool(-1.6, GY + (STAIR.x1 + 1.6) / STAIR_RUN * STAIR_RISE + 0.03, (STAIR.z0 + STAIR.z1) / 2, 3.2, 1.1, 0xdfeeff, 0.18, { look: 'tube', rx: -Math.PI / 2, ry: Math.atan2(STAIR_RISE, STAIR_RUN) }),
                         pool(-1.6, 1.4, STAIR.z1 - 0.004, 3.2, 2.6, 0xdfeeff, 0.12, { rx: 0, ry: Math.PI, look: 'tube' })];
      /* the coffee shop's tube inside its half-shut shutter, and the light it spills under it onto the five-foot way */
      /* (v35.0: her living room is over the shop, and the top of this tube's glow, a card 1.6 m across, came up through her floor: from over her table a pale patch lay on the boards by the rattan chair, cut off along a dead straight line. Whoever looks from above her floor has the floor between: it is not drawn for him) */
      { const G0 = glow(-1.2, -0.45, 0.2, 1.6, 0xe8f4ff, 0.45, null, 'street'), e0 = new THREE.Vector3(); let o = G0.m.opacity; G0.q.onBeforeRender = (r, sc, cam, g, m) => { if (m.opacity > 0) o = m.opacity; m.opacity = cam.getWorldPosition(e0).y > -0.15 ? 0 : o; }; }
      STREETPOOLS.push(pool(0.0, GY + 0.004, 0.0, 4.4, 6.6, 0xd8e8ff, 0.12, { look: 'street' }), pool(STREET.shop + 0.9, GY + 0.006, 0.0, 1.8, 5.6, 0xd8e8ff, 0.1, { look: 'street' }));
      /* the street lamps' sodium on the road and the five-foot way's edge */
      for (const z of [-24, 9.5, 30]) { glow(STREET.kerb + 1.9, GY + 6.6, z, 1.8, 0xffa040, 0.9, null, 'street'); STREETPOOLS.push(pool(STREET.kerb + 2.2, GY - 0.145, z, 9, 9, 0xff9030, 0.32, { look: 'street' })); }
      for (const z of [-10, 15]) { glow(STREET.road[1] - 1.9, GY + 6.6, z, 1.8, 0xffa040, 0.9, null, 'street'); STREETPOOLS.push(pool(STREET.road[1] - 2.2, GY - 0.145, z, 9, 9, 0xff9030, 0.32, { look: 'street' })); }
      /* his altar's candle: a small warm point in his dark flat, and its light on the wall behind */
      things.altarGlow = glow(HIS.altar.x + 0.12, HIS.altar.top + 0.255, HIS.altar.z - 0.24, 0.32, 0xffb060, 0.85, hisG, 'altar');
      { const fm = new THREE.SpriteMaterial({ map: things.candle1Flame.material.map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(fm);
        const fl = new THREE.Sprite(fm); fl.position.set(HIS.altar.x + 0.12, HIS.altar.top + 0.255, HIS.altar.z - 0.24); fl.scale.set(0.022, 0.045, 1); hisG.add(fl);
        pools.push({ q: fl, m: fm, o0: 1, look: 'altar' }); things.altarFlame = fl; }
      things.altarPool = pool(LIV.x0 + 0.01, 1.3, HIS.altar.z, 1.6, 1.4, 0xffa050, 0.16, { rx: 0, ry: Math.PI / 2, parent: hisG, look: 'altar' });
      /* the corridor's light bars' light (R98): a soft glow along each bar, and its cool white laid on the floor under it, on
         the ceiling round it and on both walls beside it */
      { const B = CORRBAR, zc = (CORR.z0 + CORR.z1) / 2;
        for (const x of B.xs) {
          for (const dx of [-0.4, 0, 0.4]) glow(x + dx, B.y - B.h - 0.02, zc, 0.42, B.light, 0.3, hisG, 'corr');
          pool(x, 0.004, zc, 2.3, 1.55, B.light, 0.2, { parent: hisG, look: 'corr' });
          pool(x, B.y - 0.002, zc, 2.0, 1.2, B.light, 0.12, { rx: Math.PI / 2, parent: hisG, look: 'corr' });
          pool(x, 1.75, CORR.z0 + 0.004, 2.3, 2.1, B.light, 0.09, { rx: 0, parent: hisG, look: 'corr' });
          pool(x, 1.75, CORR.z1 - 0.004, 2.3, 2.1, B.light, 0.09, { rx: 0, ry: Math.PI, parent: hisG, look: 'corr' });
        } }
      /* the bathroom's light, spilling out of its open door into the bedroom (9.4: the shower; `bathLight(k)`) */
      things.bathPool = pool(HX + 5.45, 0.004, -0.4, 1.4, 1.6, 0xfff2e0, 0.35, { parent: hisG, look: 'bath' });
      /* DAWN's sun through his glass: long warm patches across his floor (their mullions' gaps between) */
      things.sunPatches = [];
      for (let x = LIV.x0 + 0.1; x < LIV.x1 - 0.5; x += 1.25) things.sunPatches.push(pool(x + 0.62, 0.005, 1.0, 1.05, 3.0, 0xffc070, 0.5, { map: rectTex, parent: hisG, look: 'dawn', rz: 0.32 }));
      /* R110 (2 Dec 2026, Chad's idea 1, "the city's cold glow ... at 3 AM"): THE CITY'S LIGHT THROUGH HIS GLASS AT NIGHT, cold
         and soft, laid on his floor in the glass's panes (their mullions' gaps between) and washed up his ceiling by the glass;
         shown in his night looks (HOME, NIGHT: the look 'cityglow') */
      for (let x = LIV.x0 + 0.1; x < LIV.x1 - 0.5; x += 1.25) pool(x + 0.62, 0.0047, LIV.z1 - 1.05, 1.05, 2.1, 0x8faad8, 0.12, { map: rectTex, parent: hisG, look: 'cityglow' });
      pool((LIV.x0 + LIV.x1) / 2, FLAT.ceil - 0.012, LIV.z1 - 0.9, LIV.x1 - LIV.x0 - 0.4, 1.8, 0x8faad8, 0.07, { rx: Math.PI / 2, parent: hisG, look: 'cityglow' });
    }
    /* R110 (idea 9): HIS BEDROOM DOOR'S LEAF, made in code: a slab of the door's own width, height and thickness with a real
       bevel round every edge (a rounded rectangle extruded, its edges bevelled 3.5 mm), dark red-brown wood with its grain
       running up it (painted on a canvas from a seeded stream: the timber leaf's own colour, which the films were lit for),
       a satin brass lever and rose on each face at the latch side with a keyhole under, and three hinges along the hinge edge.
       Laid in the door's pivot (its hinge at the pivot, its width along the pivot's -z, its faces square to x) */
    function codeDoorLeaf(w, h, t) {
      const G = new THREE.Group(); G.name = 'his bedroom door (made in code, R110)';
      const [c, x] = wCanvas(256, 1024), R = rng(51110);
      x.fillStyle = '#682a1f'; x.fillRect(0, 0, 256, 1024);                     // (r110door2: at #4a1b15 it read near black beside the old leaf's maroon)
      for (let i = 0; i < 150; i++) { const a = 0.05 + R() * 0.12, dark = R() < 0.55;
        x.strokeStyle = dark ? 'rgba(36,9,6,' + a.toFixed(3) + ')' : 'rgba(156,78,56,' + a.toFixed(3) + ')'; x.lineWidth = 0.6 + R() * 2.2; x.beginPath();
        let px = R() * 256; x.moveTo(px, 0); for (let y = 32; y <= 1024; y += 32) { px += (R() - 0.5) * 2.4; x.lineTo(px, y); } x.stroke(); }
      for (let i = 0; i < 7; i++) { const cy = R() * 1024, cx = R() * 256, gr = x.createRadialGradient(cx, cy, 2, cx, cy, 40 + R() * 70);
        gr.addColorStop(0, 'rgba(112,48,34,0.16)'); gr.addColorStop(1, 'rgba(112,48,34,0)'); x.fillStyle = gr; x.fillRect(0, 0, 256, 1024); }
      const woodTex = tex(done(THREE, c, true));
      const mWood = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.55, metalness: 0 }); mats.push(mWood);
      const mBrass = new THREE.MeshStandardMaterial({ color: 0xd6bd86, roughness: 0.42, metalness: 0.3 }); mats.push(mBrass);
      const mHole = new THREE.MeshBasicMaterial({ color: 0x0c0806 }); mats.push(mHole);
      /* the slab */
      const r = 0.004, sh = new THREE.Shape();
      sh.moveTo(-w / 2 + r, 0); sh.lineTo(w / 2 - r, 0); sh.quadraticCurveTo(w / 2, 0, w / 2, r); sh.lineTo(w / 2, h - r); sh.quadraticCurveTo(w / 2, h, w / 2 - r, h);
      sh.lineTo(-w / 2 + r, h); sh.quadraticCurveTo(-w / 2, h, -w / 2, h - r); sh.lineTo(-w / 2, r); sh.quadraticCurveTo(-w / 2, 0, -w / 2 + r, 0);
      const bev = 0.0035, sg = new THREE.ExtrudeGeometry(sh, { depth: t - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, curveSegments: 3 });
      sg.translate(0, 0, -(t - 2 * bev) / 2);
      { const uv = sg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / w + 0.5, uv.getY(i) / h); uv.needsUpdate = true; }
      owned.push(sg); G.add(new THREE.Mesh(sg, mWood));
      /* the lever, its rose and its keyhole, on each face, 6.5 cm in from the latch edge (+x), the lever toward the hinge */
      const rose = new THREE.CylinderGeometry(0.026, 0.026, 0.008, 24); rose.rotateX(Math.PI / 2);
      const neck = new THREE.CylinderGeometry(0.008, 0.009, 0.05, 12); neck.rotateX(Math.PI / 2);
      const lever = new THREE.BoxGeometry(0.12, 0.016, 0.016), esc = new THREE.CylinderGeometry(0.016, 0.016, 0.006, 20); esc.rotateX(Math.PI / 2);
      const hole = new THREE.BoxGeometry(0.005, 0.016, 0.002); owned.push(rose, neck, lever, esc, hole);
      for (const sd of [1, -1]) {
        const fz = sd * (t / 2), hx = w / 2 - 0.065;
        const a = new THREE.Mesh(rose, mBrass); a.position.set(hx, 1.0, fz + sd * 0.004); G.add(a);
        const n = new THREE.Mesh(neck, mBrass); n.position.set(hx, 1.0, fz + sd * 0.029); G.add(n);
        const l = new THREE.Mesh(lever, mBrass); l.position.set(hx - 0.055, 1.0, fz + sd * 0.054); G.add(l);
        const e = new THREE.Mesh(esc, mBrass); e.position.set(hx, 0.9, fz + sd * 0.003); G.add(e);
        const k = new THREE.Mesh(hole, mHole); k.position.set(hx, 0.9, fz + sd * 0.0065); G.add(k);
      }
      /* the three hinges on the hinge edge (-x): a leaf on the edge and its knuckle */
      const knuckle = new THREE.CylinderGeometry(0.0075, 0.0075, 0.09, 14), plate = new THREE.BoxGeometry(0.0025, 0.09, 0.026); owned.push(knuckle, plate);
      for (const y of [0.24, 1.0, 1.78]) {
        const p = new THREE.Mesh(plate, mBrass); p.position.set(-w / 2 - 0.0012, y, t / 2 - 0.016); G.add(p);
        const kn = new THREE.Mesh(knuckle, mBrass); kn.position.set(-w / 2 - 0.006, y, t / 2 - 0.002); G.add(kn);
      }
      G.traverse(q => { if (q.isMesh) { q.castShadow = false; q.receiveShadow = false; } });
      /* (its width along the pivot's -z from the hinge, its faces square to the pivot's x: turned a quarter about up) */
      G.rotation.y = Math.PI / 2; G.position.set(0, 0.008, -w / 2 - 0.003);
      return G;
    }
    /* R110 (his idea 1, "sunbeams with dust in the air at dawn"): THE MORNING SUN'S BEAMS through his glass, a soft shaft of
       light from each pane down onto its patch of sun on his floor (the key light's own way in: DAWN's key from +x, +y, +z),
       each a long card of light turned about its own length to face the lens every frame, brightest at the glass and fading
       as it reaches the floor; the look 'dawn's. The dust in them is the films' (c_yfilm2.js F2DUST), lit where it is in a beam */
    const SUNBEAMS = { list: [], dir: new THREE.Vector3(-1.6, -1.0, -3.0).normalize() };
    {
      const [c, x] = wCanvas(64, 256);
      const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.08, 'rgba(255,255,255,0.9)'); g.addColorStop(0.55, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 256);
      const im = x.getImageData(0, 0, 64, 256); for (let i = 0; i < 64; i++) { const w = Math.pow(Math.sin(Math.PI * (i + 0.5) / 64), 1.6); for (let j = 0; j < 256; j++) im.data[(j * 64 + i) * 4 + 3] *= w; }
      x.putImageData(im, 0, 0);
      const beamTex = tex(done(THREE, c, false));
      for (let px = LIV.x0 + 0.1; px < LIV.x1 - 0.5; px += 1.25) {
        /* (from the pane's top half, at the glass, down the sun's way until it meets the floor: its patch's middle) */
        const top = new THREE.Vector3(px + 0.62 + 0.55, 2.1, LIV.z1 - 0.02), len = (top.y - 0.02) / -SUNBEAMS.dir.y;
        const bottom = top.clone().addScaledVector(SUNBEAMS.dir, len), mid = top.clone().add(bottom).multiplyScalar(0.5);
        const m = new THREE.MeshBasicMaterial({ map: beamTex, color: 0xffd9a0, transparent: true, opacity: 0.1, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
        if (ONEPASS) m.forceSinglePass = true; mats.push(m);
        const q = new THREE.Mesh(new THREE.PlaneGeometry(0.9, len), m); owned.push(q.geometry); q.name = 'a beam of the morning sun (R110)'; q.renderOrder = 2; q.frustumCulled = false;
        q.position.copy(mid); hisG.add(q);
        pools.push({ q, m, o0: 0.1, look: 'dawn' });
        SUNBEAMS.list.push({ q, mid, top, bottom, len });
      }
    }
    const _sbA = new THREE.Vector3(), _sbT = new THREE.Vector3(), _sbN = new THREE.Vector3(), _sbM = new THREE.Matrix4();
    /* each beam turned about its own length to face the lens (its long side along the sun's way) */
    function sunBeamsFace(camW) {
      for (const B of SUNBEAMS.list) { if (!B.q.visible) continue;
        _sbA.copy(SUNBEAMS.dir).negate();                                            // (the card's +y: up the beam, toward the glass)
        _sbT.subVectors(camW, B.mid); _sbT.addScaledVector(_sbA, -_sbT.dot(_sbA)); if (_sbT.lengthSq() < 1e-8) continue; _sbT.normalize();   // (its face toward the lens, square to its length)
        _sbN.crossVectors(_sbA, _sbT).normalize();                                   // (its +x)
        _sbM.makeBasis(_sbN, _sbA, _sbT); B.q.quaternion.setFromRotationMatrix(_sbM); }
    }
    /* R110 (his idea 1, "warmer lamp and candle glow on faces at Grace's"): THE LIGHT OF HER LAMP AND HIS TEACHER'S CANDLE ON
       THEIR SKIN, painted into the people's own shading (no lamp added: v9.4; a light costs the phone a shadow pass and builds
       shaders on screen, v15.1). Each of their materials is given two warm lights of its own: the lamp on her bookshelf,
       steady, and the lit candle on the cloth, flickering; each falling off with distance and lighting the side turned to it,
       with a little wrap round as a flame's light has. Their strengths follow the look (her lamp in the blue and lamp looks, the
       candle while it is lit) and are nothing on his side of the city. Grandmaster Pho is not given it: his look is unlit but
       for his robe (v24.52, Chad's own) */
    const SKINLIGHT = { lamp: new THREE.Vector3(HER.shelf.x - 0.18, 1.72, HER.shelf.z - 0.02), cand: new THREE.Vector3(ON_CLOTH.candle1.x, ON_CLOTH.candle1.y + 0.26, ON_CLOTH.candle1.z),
      cand2: new THREE.Vector3(ON_CLOTH.candle2.x, ON_CLOTH.candle2.y + 0.26, ON_CLOTH.candle2.z),
      U: { uW5Lamp: { value: new THREE.Vector3() }, uW5Cand: { value: new THREE.Vector3() }, uW5LampC: { value: new THREE.Color(0xffb070) }, uW5CandC: { value: new THREE.Color(0xff9440) },
           uW5LampK: { value: 0 }, uW5CandK: { value: 0 } },
      mats: new Set(), roots: [], swept: 0 };
    SKINLIGHT.U.uW5Lamp.value.copy(SKINLIGHT.lamp); SKINLIGHT.U.uW5Cand.value.copy(SKINLIGHT.cand);
    function skinLight(obj) {
      if (!obj) return;
      obj.traverse(o => { if (!o.isMesh) return; for (const mm of [].concat(o.material)) {
        if (!mm || SKINLIGHT.mats.has(mm) || !(mm.isMeshStandardMaterial || mm.isMeshLambertMaterial || mm.isMeshPhongMaterial)) continue;
        SKINLIGHT.mats.add(mm);
        const prev = mm.onBeforeCompile, prevKey = mm.customProgramCacheKey;
        mm.onBeforeCompile = function (sh, r) {
          if (prev) prev.call(this, sh, r);
          Object.assign(sh.uniforms, SKINLIGHT.U);
          sh.vertexShader = 'varying vec3 vW5P;\nvarying vec3 vW5N;\n' + sh.vertexShader
            .replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\n  vW5N = normalize(mat3(modelMatrix) * objectNormal);')
            .replace('#include <skinning_vertex>', '#include <skinning_vertex>\n  vW5P = (modelMatrix * vec4(transformed, 1.0)).xyz;');
          sh.fragmentShader = 'varying vec3 vW5P;\nvarying vec3 vW5N;\nuniform vec3 uW5Lamp, uW5Cand, uW5LampC, uW5CandC;\nuniform float uW5LampK, uW5CandK;\n' + sh.fragmentShader
            .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n'
              + '  { vec3 n5 = normalize(vW5N); vec3 l1 = uW5Lamp - vW5P; float d1 = length(l1); l1 /= max(d1, 1e-4); vec3 l2 = uW5Cand - vW5P; float d2 = length(l2); l2 /= max(d2, 1e-4);\n'
              + '    float w1 = clamp(dot(n5, l1) * 0.8 + 0.2, 0.0, 1.0) / (1.0 + d1 * d1 / 4.0); float w2 = clamp(dot(n5, l2) * 0.75 + 0.25, 0.0, 1.0) / (1.0 + d2 * d2 / 1.2);\n'
              + '    reflectedLight.directDiffuse += diffuseColor.rgb * (uW5LampC * (w1 * uW5LampK) + uW5CandC * (w2 * uW5CandK)); }');
        };
        mm.customProgramCacheKey = function () { return (prevKey ? prevKey.call(this) : '') + '|e5c1skin'; };
        mm.needsUpdate = true;
      } });
    }
    /* a person's root kept lit as it gains its other bodies (the near and far skins land later): swept four times a second */
    function skinLightOn(root) { if (!root) return; if (!SKINLIGHT.roots.includes(root)) SKINLIGHT.roots.push(root); skinLight(root); }
    /* CONTACT SHADOWS, painted (CLAUDE.md v9.3: on a phone nothing casts shadows, so where a thing meets what it stands on a
       soft dark is laid under it): every piece of furniture on its floor and every small thing on its surface */
    {
      const sh = (x, y, z, w, d, k = 0.38, ry = 0) => pool(x, y + 0.003, z, w, d, 0x000000, k, { add: false, rz: -ry, look: null });
      sh(HER.table.x, 0, HER.table.z, 1.25, 0.8); sh(HER.sofa.x, 0, HER.sofa.z, 1.75, 1.05); sh(HER.rattan.x, 0, HER.rattan.z, 0.8, 0.8, 0.34, HER.rattan.ry);
      sh(HER.shelf.x, 0, HER.shelf.z - 0.02, 1.0, 0.5); sh(HER.plant.x, 0, HER.plant.z, 0.7, 0.7); sh(-4.25, 0, 0.6, 1.3, 1.8, 0.32); sh(-5.18, 0, 2.6, 0.9, 0.9);
      for (const [c, r] of [[ON_CLOTH.bowl, 0.42 * BOWL_S], [ON_CLOTH.candle1, 0.11], [ON_CLOTH.candle2, 0.11], [ON_CLOTH.incense, 0.13], [ON_CLOTH.plate, 0.2]]) sh(c.x, c.y, c.z, r, r, 0.3);
      sh(ON_CLOTH.jug.x, 0, ON_CLOTH.jug.z, 0.22, 0.22, 0.3);
      sh(HIS.sofa.x, 0, HIS.sofa.z, 2.35, 1.05); sh(HIS.dining.x, 0, HIS.dining.z, 1.85, 1.25, 0.32); sh(HIS.bed.x, 0, HIS.bed.z, 2.1, 1.95, 0.4);
      sh(HIS.altar.x + 0.03, 0, HIS.altar.z, 0.75, 1.05); sh(HIS.bedside.x, 0, HIS.bedside.z, 0.5, 0.5);
      for (const [dx, dz, r] of [[0.02, 0, 0.26], [-0.05, 0.3, 0.2], [0.12, -0.24, 0.08], [-0.04, -0.34, 0.2], [0.1, 0.12, 0.1]]) sh(HIS.altar.x + dx, HIS.altar.top, HIS.altar.z + dz, r, r, 0.32);
    }
    /* THE LOOKS of the world (the head's PRESETS, by name): what each shows of the painted light. `worldLook(name)` sets
       it; the world's own tick follows the sky on its own when the scene's background is a preset's (the play and the
       films ask kit.daylight; nothing else is needed) */
    const LOOKS_ON = {
      BLUE:  { lamp: 1, candle1: 0, candle2: 0, tube: 1, street: 1, altar: 0, corr: 0, bath: 0, dawn: 0, city: 1, night: 1, cityglow: 0 },
      LAMP:  { lamp: 1, candle1: 1, candle2: 0, tube: 1, street: 1, altar: 0, corr: 0, bath: 0, dawn: 0, city: 1, night: 1, cityglow: 0 },
      HOME:  { lamp: 0, candle1: 0, candle2: 0, tube: 0, street: 0, altar: 1, corr: 1, bath: 0, dawn: 0, city: 1, night: 1, cityglow: 1 },
      NIGHT: { lamp: 0, candle1: 0, candle2: 0, tube: 0, street: 0, altar: 1, corr: 1, bath: 0, dawn: 0, city: 1, night: 1, cityglow: 1 },
      DAWN:  { lamp: 0, candle1: 0, candle2: 0, tube: 0, street: 0, altar: 0, corr: 1, bath: 0, dawn: 1, city: 0, night: 0, cityglow: 0 }
    };
    let lookNameW = 'LAMP';
    const lookOver = {};                                                // a film's or the play's own setting of one light: { candle: 0 }
    function worldLook(name) {
      if (!LOOKS_ON[name]) return false;
      if (name !== lookNameW) { lookNameW = name; cityWindows(name); } if (CITYOUT.u != null) CITYOUT.dirty = true;
      const L = LOOKS_ON[name];
      for (const p of pools) if (p.look) { const k = lookOver[p.look] != null ? lookOver[p.look] : (L[p.look] != null ? L[p.look] : 1);
        p.m.opacity = p.o0 * k; p.q.visible = k > 0.001; }
      return true;
    }
    /* a light of the world set by a film or the play (0..1; null gives it back to the look): candle, tube, bath, altar, ... */
    function worldLight(what, k) { if (k == null) delete lookOver[what]; else lookOver[what] = k; worldLook(lookNameW); }
    const BG_OF = Object.fromEntries(Object.entries(PRESETS).map(([n, P]) => [P.bg, n]));

    /* ================================================================ THE OPENING'S SKY (R58, 1 Dec 2026: "improve the sky
       above the shophouse in the opening cutscene, maybe have some clouds and a sunset look in the sky box"). A REAL SKY:
       Poly Haven's Table Mountain 2 (Pure Sky), Greg Zaal with Jarod Guest's sky edits, CC0 (credited), its upper half graded
       here to a sunset (masters/v29.0/sky/make.py: two stops down, the sun's own colour laid round it and along the
       horizon, the sun's core softened), 4096 x 1024. Drawn on a dome round the lens in the street's blue look only, in front
       of the engine's gradient (which it hides by depth), fog-free and at its own colour. From the street the sky shows
       only ABOVE the row's roofline, high up, where any photograph of a sunset is its deepest blue: so the photograph's own
       horizon is LIFTED to `e0` (the rows under it carry its horizon's colour down), and its sun stands off to one side of the
       row (`az`, 0 toward -z, -90 degrees the row's side of the street, -x), its glow and its lit clouds over the roofs */
    /* (photographed, build 11's first: with its horizon at 22 degrees and its sun straight behind the row, the sun's disc stood
       over the roofs in the first shots and the whole sky read yellow: now the horizon at 14 degrees, under the roofs from the
       street, and the sun 50 degrees round toward the street's far end (-z), its glow at the left of the shots up the row) */
    const SUNSKY = { key: 'w51sky', r: 140, e0: 14 * DEG, sunU: 0.638, az: -40 * DEG, g: null, tried: false };
    function sunSkyGeom(e0, az0) {
      const NA = 96, NE = 48, elMin = -14 * DEG, pos = [], uv = [], idx = [];
      for (let j = 0; j <= NE; j++) {
        const el = elMin + (90 * DEG - elMin) * j / NE, v = Math.max(0, Math.min(1, (el - e0) / (90 * DEG - e0)));
        for (let i = 0; i <= NA; i++) {
          const u = i / NA, a = az0 + (u - 0.5) * 2 * Math.PI;               // turning right is a larger u, as a panorama reads
          pos.push(SUNSKY.r * Math.sin(a) * Math.cos(el), SUNSKY.r * Math.sin(el), -SUNSKY.r * Math.cos(a) * Math.cos(el));
          uv.push(u, 1 - v);                                                    // (a bitmap's first row, the zenith, is v 0)
        }
      }
      for (let j = 0; j < NE; j++) for (let i = 0; i < NA; i++) { const p = j * (NA + 1) + i, q = p + NA + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      g.computeBoundingSphere(); return g;
    }
    function sunSkyMake() {
      if (SUNSKY.tried) return; SUNSKY.tried = true;
      loadImageTexture(SUNSKY.key, 'image/jpeg').then(t => {
        if (!t || !alive) return; madeTex.push(t);
        t.wrapS = THREE.RepeatWrapping; t.anisotropy = 1; t.needsUpdate = true;
        const m = new THREE.MeshBasicMaterial({ map: t, fog: false, toneMapped: false, side: THREE.DoubleSide, depthWrite: true });
        const az0 = SUNSKY.az - (SUNSKY.sunU - 0.5) * 2 * Math.PI;              // the photograph's sun to the row's side
        const g = new THREE.Mesh(sunSkyGeom(SUNSKY.e0, az0), m); g.name = 'the opening\'s sky'; g.frustumCulled = false; g.visible = false;
        g.userData.noRefl = true; world.add(g); SUNSKY.g = g;
      }).catch(() => {});
    }
    sunSkyMake();

    /* ================================================================ THE WORLD'S OWN TICK: run by the renderer before each
       drawing of the scene (the scene's onBeforeRender, chained to whatever stood there and given back when the chapter is
       left), so it sees the lens the frame is drawn from, in play and in a film alike. It holds: the reflection (on only
       with the lens inside her flat; each copy where its original is), the fan turning, the expressway's lights, and the
       look following the sky */
    let fanAng = 0, lastTick = 0;
    const _camW = new THREE.Vector3();
    function worldTick(cam) {
      const now = performance.now() / 1000, dt = lastTick ? Math.min(0.1, Math.max(0, now - lastTick)) : 0; lastTick = now;
      cam.getWorldPosition(_camW);
      const inside = insideHer(_camW);
      mirrorG.visible = inside && reflStrength > 0.001;
      if (mirrorG.visible) { reflTick(now); mPaneNight.opacity = 1 - (1 - PANE_O) * reflStrength; } else mPaneNight.opacity = PANE_O;
      /* (v35.0: the packet's shade, while the packet, red or wrapped in white, lies on the plate; and a flame seen from high over it leans as its candle does and is seen shorter) */
      if (things.packetShade) things.packetShade.visible = [things.keepsake, things.packetWhite].some(o => o && o.visible && Math.abs(o.position.x - ON_CLOTH.plate.x) < 0.01 && Math.abs(o.position.z - ON_CLOTH.plate.z) < 0.01 && Math.abs(o.position.y - CLOTH_Y - 0.018) < 0.006);
      { const e = cam.matrixWorld.elements, hi = Math.max(0, Math.min(1, (e[9] - 0.5) / 0.25));
        for (const n of ['candle1Flame', 'candle2Flame']) { const f = things[n]; if (!f || !f.visible) continue; let r = 0;
          if (hi > 0) { _rP.copy(f.position).project(cam); const ax = _rP.x, ay = _rP.y; _rP.copy(f.position); _rP.y += 0.03; _rP.project(cam); r = -hi * Math.atan2((_rP.x - ax) * (cam.aspect || 1), _rP.y - ay); }
          f.material.rotation = r; f.scale.y = 0.045 * (1 - 0.2 * hi); } }
      fanAng += dt * 7.2;                                               // (about 1.15 turns a second: her fan on its middle setting)
      if (things.ceilFan) things.ceilFan.rotation.y = fanAng;
      if (things.fanShadow) things.fanShadow.rotation.z = fanAng;
      const his = _camW.x > 100;
      hisSideG.visible = hisG.visible = cityG.visible = his; herSideG.visible = streetG.visible = herFlatG.visible = herThingsG.visible = frontWallG.visible = !his;
      if (his) carsTick(now);
      if (things.flat && things.flat.k !== lookNameW) { const h = FLATHOUR[lookNameW] || FLATHOUR.HOME; things.flat.k = lookNameW; things.flat.U.hour({ amb: h.amb, sun: h.sun, night: h.night, lamps: 1 }); const T9 = things.flat.tile, d9 = lookNameW === 'DAWN'; if (T9) T9.m.color.setRGB(T9.c.r * (d9 ? 0.78 : 1), T9.c.g * (d9 ? 0.70 : 1), T9.c.b * (d9 ? 0.44 : 1)); }      /* (at dawn his floor is gold, not white: the tiles under his sun's patches a little warmer and a little darker then) */
      if (things.row) { const R = things.row, k = lookNameW === 'BLUE' ? 1 : 0.3; if (R.k !== k) { R.k = k; R.U.top.value = R.top * k; for (const m of R.U.lit) m.color.copy(m.userData.full).multiplyScalar(Math.sqrt(k)); } }
      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
      /* (the opening's sky: in the blue look, outside her flat and off his side of the city, round the lens: R58) */
      if (SUNSKY.g) { const on = lookNameW === 'BLUE' && !inside && !his; SUNSKY.g.visible = on; if (on) SUNSKY.g.position.copy(_camW); }
      /* (R110: the lamp's and the candle's light on their skin, by the look and the candle; the morning's beams to the lens) */
      { const L = LOOKS_ON[lookNameW] || {}, lampK = lookOver.lamp != null ? lookOver.lamp : (L.lamp || 0), candK = lookOver.candle1 != null ? lookOver.candle1 : (L.candle1 || 0);
        const cand2 = lookOver.candle2 != null ? lookOver.candle2 : (L.candle2 || 0);      // (the second, lit by his own hand: the light grows as it catches)
        const fl = 0.86 + 0.08 * Math.sin(now * 9.1) + 0.06 * Math.sin(now * 23.7 + 1.3);
        SKINLIGHT.U.uW5Cand.value.copy(SKINLIGHT.cand); if (cand2 > 0.01) SKINLIGHT.U.uW5Cand.value.lerp(SKINLIGHT.cand2, 0.5 * cand2 / Math.max(0.01, candK + cand2));
        SKINLIGHT.U.uW5LampK.value = his ? 0 : 0.5 * lampK; SKINLIGHT.U.uW5CandK.value = his ? 0 : 0.9 * (candK + 0.8 * cand2) * fl;
        if (now - SKINLIGHT.swept > 0.25) { SKINLIGHT.swept = now; for (const r of SKINLIGHT.roots) skinLight(r); } }
      if (his && lookNameW === 'DAWN') sunBeamsFace(_camW);
    }
    const prevBR = scene.onBeforeRender;
    scene.onBeforeRender = function worldBR(r, s, cam, rt) {
      if (!alive) { if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR; return prevBR.call(this, r, s, cam, rt); }
      try { worldTick(cam); } catch (e) { console.warn('e5c1 worldTick', e); }
      return prevBR.call(this, r, s, cam, rt);
    };
    worldLook('LAMP');

    /* ---------------------------------------------- the things the films and the play turn (each a pure setting of its
       argument, so a film's track can drive it from its own clock: v6.4) */
    const doorTo = (piv, deg) => { if (piv) piv.rotation.y = deg * DEG; };
    function herDoor(k) { doorTo(things.herDoorPivot, k * 92); things.herDoorSolid.position.y = k > 0.05 ? -5 : 1.05; }   // open into her room, toward its -z wall
    function streetDoor(k) { doorTo(things.streetDoorPivot, k * 95); }
    function hisDoor(k) { doorTo(things.hisDoorPivot, -k * 95); things.hisDoorSolid.position.y = k > 0.05 ? -5 : 1.05; }    // open into his flat
    function bedDoor(k) { doorTo(things.bedDoorPivot, -k * BEDDOOR_OPEN); }                                                         // 0 shut, 1 against the wall (play), 0.15 ajar
    function balconyDoor(k) { things.balconySlide.position.x = -Math.max(0, Math.min(1, k)) * 0.72; }                     // slides behind the fixed pane
    function shutter(name, deg) { const L = shutterLeaves.find(l => l.name === name); if (L) L.piv.rotation.y = L.sign * deg * DEG; }
    function stairTube(k) { worldLight('tube', k); }
    function bathLight(k) { worldLight('bath', k); }
    function candleLit(n, on) { worldLight(n, on == null ? null : on ? 1 : 0); }
    /* the oven's clock, the digits a picture (ending B: 3:41) */
    const ovenC = wCanvas(128, 48); const ovenTex = tex(done(THREE, ovenC[0], false));
    const ovenMat = B({ map: ovenTex, color: 0xffffff }); const ovenQ = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.06), ovenMat); owned.push(ovenQ.geometry);
    ovenQ.position.set(HIS.oven.x, HIS.oven.y, HIS.oven.z - 0.005); hisG.add(ovenQ);
    function ovenClock(text) { const x = ovenC[1]; x.fillStyle = '#060808'; x.fillRect(0, 0, 128, 48); x.fillStyle = '#58e0a0'; x.font = 'bold 34px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 64, 26); ovenTex.needsUpdate = true; }
    ovenClock('11:52');
    cloth(1); herDoor(0); streetDoor(0); hisDoor(0); bedDoor(1); balconyDoor(0);

    /* ================================================================ WHERE EACH PHASE PUTS HIM AND THE PEOPLE (the
       plan's 8: each phase a save, a Continue lands at its start). `at` is where he stands at the phase's start (the play
       kneels him or lays him down); a person's station is where that person is while the phase is played */
    const STATION = {
      room:  { at: { x: HER.him.x, z: HER.him.z, ry: HER.him.ry },
               pho: { x: HER.pho.x, z: HER.pho.z, ry: HER.pho.ry }, grace: { x: HER.grace.x, z: HER.grace.z, ry: HER.grace.ry, y: HER.sofa.seat },
               marcus: { x: HER.rattan.x, z: HER.rattan.z, ry: HER.rattan.ry, y: HER.rattan.seat } },
      night: { at: { x: HIS.getUp.x, z: HIS.getUp.z, ry: 2.17 },
               /* (PLAY, M6) where he LIES in bed when three o'clock begins (the film of home ends here: PLAY.md): on his back on
                  the mattress, his head toward its head on the +x wall, the eye 0.82 m up, his head turned toward the side he
                  gets up on (yaw 0.8: the getting-up spot in view on a phone), a little up (pitch 0.12) */
               bed: { x: HIS.bed.x + 0.2, z: HIS.bed.z, ry: 0.8, y: 0.82, pitch: 0.12 } }
    };
    /* (PLAY, M6) THE BREAKING: the room's places, but Marcus STANDING behind the sofa at her right shoulder, where the
       keepsake's film leaves him (c_yfilm.js: KEEP1.mkStand + (0.02, 0.17), as of c433770), so a Continue into the breaking
       lands as play does (PLAY.md 2) */
    /* (clipscan of the breaking, 27 Nov: at z -0.85 his front stood 5 cm into the sofa's back, 705 crossings from 0.37 to 0.76 m
       up, z -0.79 to -0.74; so 0.08 m further back) */
    STATION.breaking = Object.assign({}, STATION.room, { marcus: { x: 0.14, z: -0.93, ry: 0.12, stand: true } });
    STATION.ask = { at: { x: WORLD_AT.phone.x + 0.25, z: WORLD_AT.phone.z + 0.85, ry: 0.3 } };
    /* the opening's and the films' places (WORLD.md, the plan's 9) */
    const FILMPLACE = {
      crane:    { from: { x: 9.6, y: GY + 7.0, z: -6.2 }, to: { x: 4.2, y: GY + 1.6, z: -3.6 }, look: { x: 1.6, y: GY + 1.2, z: -3.3 } },   // 9.1: 7 m up, 6 m out, down to 1.6 m
      marcus0:  { x: 1.75, z: -3.0, ry: Math.PI / 2 + 0.3 },        // Marcus waiting by the stair door on the five-foot way
      taxi:     { x: 4.55, z: -1.6, ry: Math.PI, door: { x: 3.7, z: -1.15 } },   // the taxi's stop at her kerb; its kerbside rear door
      out:      { x: 3.05, z: -1.4 },                              // where he steps onto the five-foot way
      stairFoot: { x: 1.3, y: GY, z: -3.72 }, stairTop: { x: STAIR.x0, y: 0, z: -3.72 },
      landing:  { x: -3.55, z: -2.7, ry: -Math.PI / 2 },            // the top of the stair, turned toward her door
      herDoorOut: { x: -3.35, z: -2.375 }, herDoorIn: { x: -2.35, z: -2.375 },
      glass:    { x: MIRROR_X, y: 1.45, z: 1.0 },                   // the point of her window where the door corner is reflected from his place
      corridor: { from: { x: HX - 8.6, z: -3.45 }, to: { x: HX - 3.8, z: -3.2 } },   // 9.4: his walk to his door
      hisDoorIn: { x: HX - 3.8, z: -1.9 },
      altarFront: { x: HX - 3.55, z: HIS.altar.z, ry: Math.PI / 2 }, // standing at his altar
      phoneAt:  { x: WORLD_AT.phone.x, y: WORLD_AT.phone.y, z: WORLD_AT.phone.z },
      bedEdge:  { x: HX + 6.55, y: 0.55, z: 0.15 }, bedHead: { x: HX + 7.85, y: 0.62, z: 0.8 },
      sofaSeat: { x: HIS.sofa.x, y: HIS.sofa.seat, z: HIS.sofa.z + 0.1 },
      kitchen:  { x: HX + 0.1, z: LIV.z0 + 0.95 },                   // at the drawer and the tap (ending C)
      balconyAt: { x: HIS.balcony.x - 0.2, z: LIV.z1 - 0.35 },       // ending D: the doorway's frame, never past it
      circle:   { x: HIS.circle.x, z: HIS.circle.z, r: HIS.circle.r },
      dawnSeat: { him: { x: HIS.chair1.x, z: HIS.chair1.z }, pho: { x: HIS.chair2.x, z: HIS.chair2.z } },
      /* his footsteps from his front door to his bed, as the film of home walked them (8.3: lit red in Spirit Vision) */
      steps:    [[HX - 3.8, -2.2], [HX - 3.6, -1.3], [HX - 3.55, -0.2], [HX - 3.1, 0.2], [HX - 2.0, -0.05], [HX - 0.8, 0.1], [HX + 0.2, 0.55],
                 [HX + 1.4, 0.75], [HX + 2.6, 0.95], [HX + 3.7, 1.05], [HX + 4.6, 1.15], [HX + 5.6, 0.6], [HX + 6.4, 0.05]]
    };
    const ROOMTHINGS = Object.assign({ ON_CLOTH, CLOTH_Y, WIN, MIRROR_X, KNEEL_EYE, GY, STAIR, LOBBY, FRONT, BACKR, UNITS, FILMPLACE, reflect, things }, HER);
    const FLATTHINGS = Object.assign({ LIV, BED, BATH, PASS, CORR, BALC, GH, TOWERS: TOWERS.length, windows: towerWins.length }, HIS);
    /* THE WORLD'S HANDLES for the films and the play (ROOMTHINGS.api, d_play's stage.plan): each a setting, never a timer */
    /* (R97, 2 Dec 2026: "When grandmaster passes the holy water for the player's altar once the blessing was done, that bottle is
       empty. It should be filled with water."): THE WATER IN THE BOTTLE, wherever the bottle is seen (on the cloth, floating up
       to him, carried home, on his altar through the night and the endings). Turned from the glass's own outline: its
       widest reach at each of `bands` heights, less the glass's `wall`, from its thick `foot` up to its shoulder (the first
       height whose reach falls under `fill` of the body's), flat on top. Its material is the glass's own, copied (the same
       program: nothing new built on screen), pale water-blue and clearer, drawn before the glass so the glass lies over it */
    const BOTTLEWATER = { bands: 40, wall: 0.06, foot: 0.1, fill: 0.86, color: 0x9ec3cb, opacity: 0.5 };
    function bottleWater(m) {
      let glass = null; m.traverse(q => { if (!glass && q.isMesh && [].concat(q.material).some(mt => mt && /glass/i.test(mt.name || ''))) glass = q; });
      if (!glass || glass.userData.water || !glass.geometry.attributes.position) return;
      const P = glass.geometry.attributes.position, B = BOTTLEWATER, n = B.bands;
      let y0 = Infinity, y1 = -Infinity; for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y < y0) y0 = y; if (y > y1) y1 = y; }
      const dy = (y1 - y0) / n, rad = new Float32Array(n);
      for (let i = 0; i < P.count; i++) { const k = Math.min(n - 1, Math.floor((P.getY(i) - y0) / dy)); rad[k] = Math.max(rad[k], Math.hypot(P.getX(i), P.getZ(i))); }
      for (let k = 0; k < n; k++) if (!(rad[k] > 0)) rad[k] = Math.max(rad[k - 1] || 0, rad[k + 1] || 0);   // (a band with no point takes its neighbours')
      let body = 0; for (let k = 0; k < n; k++) body = Math.max(body, rad[k]);
      let top = n - 1; for (let k = Math.floor(n * 0.3); k < n; k++) if (rad[k] < B.fill * body) { top = k - 1; break; }
      const pts = [new THREE.Vector2(0, y0 + B.foot)];
      for (let k = 0; k <= top; k++) { const y = y0 + (k + 0.5) * dy; if (y > y0 + B.foot) pts.push(new THREE.Vector2(Math.max(0.001, rad[k] - B.wall), y)); }
      pts.push(new THREE.Vector2(0, y0 + (top + 0.5) * dy));
      const gm = [].concat(glass.material).find(mt => mt && /glass/i.test(mt.name || ''));
      const mat = gm.clone(); mat.name = 'holy water'; mat.color.set(B.color); mat.opacity = B.opacity; mat.transparent = true; mat.depthWrite = false;
      const geo = new THREE.LatheGeometry(pts, 32); mats.push(mat); owned.push(geo);
      const w = new THREE.Mesh(geo, mat); w.name = 'the holy water in the bottle'; w.renderOrder = (glass.renderOrder || 0) - 1;
      glass.add(w); glass.userData.water = true;
    }
    const WORLD = { things, reflect, look: worldLook, light: worldLight, cloth, herDoor, streetDoor, hisDoor, bedDoor, balconyDoor, shutter,
                    stairTube, bathLight, candleLit, ovenClock, cityWindows, cityOut, cityAim, nightGlass, insideHer, state: () => ({ look: lookNameW, over: Object.assign({}, lookOver), refl: reflect.state(), waiting: [...waiting] }),
                    /* (R110: the warm skin light given to a person, and where the morning's beams stand, for the dust in them) */
                    skinLightOn, sunBeams: SUNBEAMS, skinLightU: SKINLIGHT.U };
    ROOMTHINGS.api = WORLD; FLATTHINGS.api = WORLD;

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as chapters 4
       and 5 have them) */
//@@COPY 4604-4610 :: function rng(seed)
