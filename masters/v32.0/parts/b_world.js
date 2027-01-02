  /* ================================================================ THE WORLD'S PLAN (the tracker's M5; the plan's 6). Read
     before build(): the numbers the chapter's data and every other part take from the place. Units metres, y up; a body at
     a turn of 0 faces +z; the lens at a yaw of 0 looks -z.
     ONE ROAD: Netheravon Road in Changi, its things in their real order (plan 6.1): the village's edge, the road past the
     chalets (shortened: the real 700 m in about 120), bus stop 99109 "Opp Govt Chalets", THE TREE beside it (where the
     real road's great trees are), then the stretch to the foot of the old hospital's hill AT ABOUT ITS REAL LENGTH (150 m
     here; the map has about 115 from the stop to the hospital's north approach), the bend, the hill. It is laid along a
     CURVE, the road's own line as the map has it (straight, bearing a little to the right, then round to the left at
     the hill).
     THE ROAD GROWN (14 Dec 2026; the plan's 9.3.0: the way back's game is three minutes of walking): 84 m were laid in
     between THE TREE and the bend (ROAD_ADD: four new points on the line; the points past them are the old ones, moved
     whole, so the bend and the hill keep their shape), and THE TREE came down to the bus stop. What stood at the
     hospital's end before is still written as it was, through HE(): its old place and the 84 m.
     EVERYTHING ON IT IS PLACED BY TWO NUMBERS: s, its metres along the footway from the village's end, and d, its metres to
     the RIGHT of the footway's middle as he walks IN (the road is on his right: he walks the hospital's side; the slope
     and the old trees are on his left). The play, the films, the people's line and the walls all read the same two
     numbers through roadAt / roadPos / roadNear, so what is drawn and what is tested are the same function (v8.7).
     HIS FLAT, the next morning, is a pocket world 300 m out along +x that only the endings see.
     WHAT b_world.js SETS IN THE HEAD'S DATA (the place decides it): the spawn (the village's last lamp, looking down the
     road), the decision's anchor (where Ryan stops), the bounds, and the models of the game the place stands, declared */
  /* (its last three points, CP5.2: past the stair it bends left behind the hill and its trees, as the real one goes round
     the hill's west side, so the road is never seen to stop; he is kept to s 226, RS.end) */
  /* (measured: masters/v32.0/props/roadlen.mjs lays both lines as this file does and reads each old point's metres along:
     every point of the old tail stands exactly 84.00 m further along the new line) */
  const ROAD_ADD = 84, HE = (s) => s + ROAD_ADD;
  const ROAD_PTS = [[0, 106], [0, 82], [1.5, 52], [7, 22], [11.5, -8], [10, -38], [11, -66], [17, -93], [20, -120],
                    [15, -147.5], [2, -168.5], [-12, -183.5], [-24, -193.5], [-38, -200.5], [-54, -200.5], [-68, -191.5]];
  const RD = (() => {
    const P = ROAD_PTS, pts = [];
    const cr = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); };
    for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)];
      for (let k = 0; k < 48; k++) { const t = k / 48; pts.push([cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t)]); } }
    pts.push(P[P.length - 1].slice());
    const A = [0]; for (let i = 1; i < pts.length; i++) A.push(A[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const STEP = 0.5, N = Math.floor(A[A.length - 1] / STEP), X = new Float32Array(N + 1), Z = new Float32Array(N + 1);
    let j = 0;
    for (let i = 0; i <= N; i++) { const s = i * STEP; while (j < A.length - 2 && A[j + 1] < s) j++;
      const u = (s - A[j]) / Math.max(1e-6, A[j + 1] - A[j]); X[i] = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * u; Z[i] = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u; }
    return { L: N * STEP, STEP, N, X, Z };
  })();
  /* the footway's middle at s, and the way the road runs there (tx, tz: a unit, toward the hospital; read over 3 m so it turns
     smoothly) */
  function roadAt(s) {
    const u = Math.max(0, Math.min(RD.L, s)) / RD.STEP, i = Math.min(RD.N - 1, Math.floor(u)), k = u - i;
    const x = RD.X[i] + (RD.X[i + 1] - RD.X[i]) * k, z = RD.Z[i] + (RD.Z[i + 1] - RD.Z[i]) * k;
    const a = Math.max(0, i - 3), b = Math.min(RD.N, i + 4);
    let tx = RD.X[b] - RD.X[a], tz = RD.Z[b] - RD.Z[a]; const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
    return { x, z, tx, tz };
  }
  /* the point d metres to the right of the footway's middle at s, as [x, z] */
  function roadPos(s, d = 0) { const R = roadAt(s); return [R.x - R.tz * d, R.z + R.tx * d]; }
  /* where a point is on the road: its s (searched round `hint`, his last s, when given) and its d */
  function roadNear(x, z, hint) {
    let i0 = 0, i1 = RD.N;
    if (hint != null) { i0 = Math.max(0, Math.floor((hint - 16) / RD.STEP)); i1 = Math.min(RD.N, Math.ceil((hint + 16) / RD.STEP)); }
    let bi = i0, bd = Infinity;
    for (let i = i0; i <= i1; i++) { const dx = x - RD.X[i], dz = z - RD.Z[i], q = dx * dx + dz * dz; if (q < bd) { bd = q; bi = i; } }
    const R = roadAt(bi * RD.STEP), s = Math.max(0, Math.min(RD.L, bi * RD.STEP + (x - R.x) * R.tx + (z - R.z) * R.tz)), Q = roadAt(s);
    return { s, d: (x - Q.x) * -Q.tz + (z - Q.z) * Q.tx };
  }
  /* the lens's yaw looking along the road toward the hospital (`out`: back toward the village), and a body's turn facing
     the same way */
  const yawIn = (s) => { const R = roadAt(s); return Math.atan2(-R.tx, -R.tz); };
  const yawOut = (s) => yawIn(s) + Math.PI;
  const faceIn = (s) => { const R = roadAt(s); return Math.atan2(R.tx, R.tz); };
  const faceOut = (s) => faceIn(s) + Math.PI;
  /* WHERE THINGS ARE ALONG IT (s). The lamps about thirty-six metres apart, the tree's stretch the darkest (plan 4.4):
     lamp A on the village's side of the tree, lamp B on the hospital's side, 36 m between them, THE TREE midway. Past
     lamp B the long stretch to the hill has three more: one dead, one that flickers (and dies on the way back), and the
     last one burning 26 m short of the stair's foot */
  const RS = {
    front: 1.5,                               // the hawker centre's front, across the footway's start
    ring: 9,                                  // where the nine stand after dinner (the opening)
    spawn: 23,                                // the village's last lamp: play begins here
    lamps: [24, 56, 88, 118, 154, 190, 226, 262],   // every street lamp; [3] is lamp A, [4] lamp B, [5] dead, [6] flickers, [7] the last
    lampDead: 190, lampFlick: 226, lampLast: 262,
    chant: 56,                                // the second lamp: his chant begins
    heavy: [[70, 78], [100, 110], [HE(182), HE(190)]],// the stretches the three heavy places fall in (their spots seeded: c_play.js)
    plane: 90,                                // the plane comes in low
    bus: 124,                                 // bus stop 99109, "Opp Govt Chalets"
    lampA: 118, ryan: 126.5, tree: 136, treeD: -5.0, limb: [128, 145], lampB: 154,
    bend: HE(172),
    hill: HE(198),                            // the hill's foot comes to the footway: THE FENCE's film begins as he reaches it
    stair: HE(206),                           // the long stair's foot
    end: HE(226)                              // as far as he walks: the road itself goes on round the bend, out of sight
  };
  /* ACROSS IT (d): the footway 2.4 m wide; a grass verge on each side of it; the kerb; two lanes; the far kerb and verge;
     the chalets' fence and hedge. He may walk from the left verge's edge to the far verge (the road is a quiet one) */
  const XS = { foot: 1.2, left: -3.0, kerb: 2.8, road: 7.0, far: 9.8, fence: 11.2 };
  /* THE VILLAGE'S EDGE (b_zvillage.js, CP5.3): the forecourt's pavers run from the hall's front to `fore`, where the
     footway's slabs and the verges begin; across the road the car park runs to `park`, where the chalets' fence begins */
  const VIL54 = { fore: 12, park: 34 };
  const WORLD_AT = {
    spawn: { s: RS.spawn, d: 0 },
    ask: { s: RS.ryan, d: -0.2 },
    flat: { x: 300, z: 0 },                   // his flat, the next morning (the endings only)
    phone: { x: 300.15, y: 0.698, z: -0.2 }   // his phone on its charger on his dining table's near end: chapter 1's own place
                                              // (its HX + 0.15), read by his flat's things as they are copied from it
  };
  { const [x, z] = roadPos(WORLD_AT.spawn.s, WORLD_AT.spawn.d); Object.assign(DATA.spawn, { x, z, rot: yawIn(WORLD_AT.spawn.s) }); }
  { const [x, z] = roadPos(WORLD_AT.ask.s, WORLD_AT.ask.d); Object.assign(DATA.shrine, { x, z }); Object.assign(DATA.ghostHome, { x, z }); }
  Object.assign(DATA.bounds, (() => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let i = 0; i <= RD.N; i++) { x0 = Math.min(x0, RD.X[i]); x1 = Math.max(x1, RD.X[i]); z0 = Math.min(z0, RD.Z[i]); z1 = Math.max(z1, RD.Z[i]); }
    return { minX: x0 - 16, maxX: x1 + 16, minZ: z0 - 16, maxZ: z1 + 16 }; })());
  /* the models of the game the place stands, and why each is the thing itself (each of episodes 4 and 5: `reuse` stays
     empty). A tree and a lamp are real models (v24.20), never built in code */
  const WORLD_REUSE = {
    w4streetlamp: "the road's street lamps, a grey pole and a head on its arm: episode 4 chapter 4's estate lamp, a Singapore street lamp there and here",
    w52busstop: "the bus stop's shelter at stop 99109: episode 5 chapter 2's Singapore bus shelter, its pole and panel this stop's own",
    w52bin: "the wheeled bin behind the bus stop: episode 5 chapter 2's back-lane bin, a generic 240-litre one with no crest or words",
    w5shrub: "the car park's clipped hedge and the bushes at the hospital's stair (and the bank's, should its own bush not land): episode 4 chapter 5's ixora (its estate's beds), a clipped shrub of this island",
    e4banana: "the banana clumps on the hospital's bank: episode 4 chapter 1's banana tree (his own model, credited there)",
    e4palm2far: "the palms at the top of the bank under the forest's edge: episode 4 chapter 1's second palm, its lighter form",
    e4sedanfar: "the taxi waiting at the village's stand (and, made lighter by tools/farbody.cjs as w54carfar, the cars in the car park's far row): episode 4 chapter 1's sedan, its lighter file, as episode 5 chapter 2's taxis were",
    e4moto: "the two motorbikes parked on the hawker centre's forecourt: episode 4 chapter 1's motorbike (and episode 5 chapter 2's coffee shop's), a small commuter bike with no maker's mark",
    w51altarcab2: "his altar cabinet, the next morning (SET D, CP5.5): episode 5 chapter 1's, in his own flat, where the player met it",
    e4buddha: "the small Buddha image on his altar: Chad's own (props/RECORD.md), on his altar in episode 5 chapter 1, the same altar here",
    w51frame: "the frame of his teacher's photograph on his altar: episode 5 chapter 1's",
    w3t_hpicpho: "his teacher's photograph in that frame: Grandmaster Pho on his bench, the picture episode 4 chapter 3 took in the game (as episode 5 chapter 1 hangs it)",
    w51candle: "the candle on his altar: episode 5 chapter 1's",
    w51jasmine: "the jasmine on his altar: episode 5 chapter 1's",
    w51bottle: "the bottle of holy water on his altar: episode 5 chapter 1's (its water: bottleWater, copied with it)",
    w51glass: "the glasses of water on his altar and his bedside: episode 5 chapter 1's",
    w4bigbowl: "the brass bowl of holy water on his altar the next morning, poured over Ryan: Grandmaster Pho's larger bowl of episode 4 chapter 4 (masters/v29.0/props/RECORD.md), the bowl of water he held for his teacher in episode 5 chapter 1",
    w51sofa: "his sofa: episode 5 chapter 1's",
    w51dintable: "his dining table: episode 5 chapter 1's",
    w51dinchair: "his dining chairs: episode 5 chapter 1's",
    e4phone: "his phone on its charger on his dining table: episode 4's phone, as episode 5 chapter 1 lays it",
    w51bed: "his bed (behind his bedroom door): episode 5 chapter 1's",
    w4stool: "his bedside stool: episode 4 chapter 4's, as episode 5 chapter 1 paints it",
    w51clock: "the alarm clock on his bedside: episode 5 chapter 1's",
    w51aircon: "the wall unit over his bed: episode 5 chapter 1's",
    w51kettle: "the kettle on his kitchen counter: episode 5 chapter 1's",
    e4bag: "his grey canvas bag inside his front door: episode 4's, as episode 5 chapter 1 sets it",
    w5frame: "the two prints in his passage: episode 4 chapter 5's frame, as episode 5 chapter 1 fills it",
    w51bchair: "his balcony's two plastic chairs: episode 5 chapter 1's",
    w51rack: "his balcony's clothes rack: episode 5 chapter 1's",
    w51palm: "his balcony's potted palm: episode 5 chapter 1's",
    w5frontdoor: "his front door and his neighbours': episode 4 chapter 5's door, as episode 5 chapter 1 tints it",
    w5shoecab: "a neighbour's shoe cabinet in his corridor: episode 4 chapter 5's, as episode 5 chapter 1 tints it",
    w5slippers: "a neighbour's slippers in his corridor: episode 4 chapter 5's"
  };
  /* WHAT STANDS IN UNTIL ITS OWN MODEL LANDS (the tracker's M4): THE TREE is episode 4 chapter 1's yard rain tree drawn
     large, a real tree (never one built in code: v24.20), until the old fig made for this chapter is in the build */
  const WORLD_STANDINS = {
  };
  /* (THE TREE's own model is in the build since 14 Dec 2026, w54tree, and the road's trees are this chapter's own since
     the same day (w54rain, w54ang, each in three bodies: b_xroad.js): episode 4's rain tree, its yard's fuller one and
     episode 4 chapter 4's angsana are no longer loaded by this chapter. If the fig's file failed to land, the road's own
     rain tree would stand large at its place: v4.7, a failed download costs a nicer prop, never the chapter) */
  for (const k of Object.keys(WORLD_REUSE).concat(Object.keys(WORLD_STANDINS))) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  Object.assign(DATA.reuseInEpisode, WORLD_REUSE, WORLD_STANDINS);
  Object.assign(DATA.placeholders, WORLD_STANDINS);
  /* THE CHAPTER'S OWN THINGS (the tracker's M4 and M5), by the keys they land under (masters/v32.0/props/keys.json; keys.py
     adds a landed one to `assets`): each stood at its place now, drawn the moment its file is in the build, so nothing
     moves when it lands (v4.7). A key not made yet is simply never drawn (v21.16) */
  const WK = { tree: 'w54tree', treeFar: 'w54treefar' };

  function build(ctx) {
    /* ================================================================ THE MACHINERY, COPIED (masters/v32.0/assemble.py
       pins episode 5 chapter 1's file by its sha1; chapters are copied, not bundled: v6.11). Its build's head: the engine's
       kit taken from ctx, the TDZ law's declarations, the speed-ups' switches (v26.11), the small helpers */
//@@COPY 481-623 :: const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,

    const EYE = 1.62;
    const DEG = Math.PI / 180;
    const world = new THREE.Group(); world.name = 'e5c4'; scene.add(world);
    const solids = [];
    const matProxy = M({ color: 0x8d7a66, roughness: 0.9 });
    /* a thing he cannot walk through: a box, never drawn (collision is a column from the floor: v5.03) */
    const solidBox = (w, h, d, x, y, z, ry = 0) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matProxy);
      m.position.set(x, y, z); m.rotation.y = ry; m.visible = false; world.add(m); solids.push(m); return m;
    };
    /* THE ROAD'S EDGES are a curve, and the engine's solids are boxes square to the world: an edge is a row of small
       columns along it, each a box of its own in the list the engine reads (d_play.js blockers), never a mesh: [x, z, half] */
    const edgeCols = [];
    function edgeRun(s0, s1, d, half = 0.3, step = 0.45) { for (let s = s0; s <= s1 + 1e-6; s += step) { const [x, z] = roadPos(s, d); edgeCols.push([x, z, half]); } }
    function edgeAcross(s, d0, d1, half = 0.3, step = 0.45) { for (let d = d0; d <= d1 + 1e-6; d += step) { const [x, z] = roadPos(s, d); edgeCols.push([x, z, half]); } }

    /* ------------------------------------------------- one parse per asset, many of one, a model stood (chapter 3's own,
       as episode 4 and episode 5's chapters copied them), and the merged pieces of what never moves */
//@@COPY 678-1055 :: function parseOnce(key) {

    /* ================================================================ THE PEOPLE: chapter 3's machinery, as episode 4 copied
       it and mended it and episode 5's chapters carry it (one skeleton and several skins a person, the takes at weights, the
       films' poses by the clock, the feet set down by their own lowest contact, the head's and the shoulders' restraint, the
       levels by the lens, a Meshy rig's spine read as a Mixamo rig's), and its posture laws for a body sat or stood up
       straight. Every one of its laws was learned on those chapters' bodies; see its own notes. The one change
       (assemble.py EDITS): the bodies drawn without mipmaps are this chapter's (p54), the last chapter's two (p53) and the
       stand-ins' as their own chapters drew them. */
//@@COPY 1064-3188 :: /* ================================================================ THE PEOPLE (the plan's §3.3, §6.1; the tracker's §5)

    /* ---------------------------------------------- THE GROUND: the road, its footway and its verges are y 0 from the
       village to the hill's foot (the slope and its stair are outside what he walks); his flat's floor is y 0 too */
    function flatGround(x, z) { return 0; }

    /* ---------------------------------------------- THE PAINTED SURFACES' HELPERS (episode 5 chapter 2's own, as chapter 3
       carried them: masters/v31.0/parts/b_world.js, copied as they stand) */
    /* ================================================================ THE SURFACES (painted here, each at its real size: a
       metre of wall is a metre of its picture; the merged pieces' UVs are metres). No lamp is added (v15.1): a surface a lamp
       warms carries that warmth as its own emissive light, and every lamp's light is a painted pool (v9.4) */
    const wCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
    const wPic = (c, tu, tv, aniso = 8) => { const t = tex(done(THREE, c, true)); t.repeat.set(1 / tu, 1 / tv); t.anisotropy = aniso; if (c.later54) c.later54.push(t); return t; };
    /* THE HEAVIEST OF THESE SHEETS ARE PAINTED BESIDE THE PAGE (28 Dec 2026, the wait before the film). Asphalt grain by grain, grass blade by blade, the far trees leaf by leaf: fourteen painters were eight of the forty-four seconds a phone at a quarter of a desk's speed waits for this chapter, and while they painted nothing else went on. A second core paints
       them now, in these very words (each painter's own source handed over: they ask for a canvas, a stream of numbers and one another, nothing of the page), while the page goes on building. What the world is given is the page's own canvas, as it always was, blank until its picture is laid on it point for point, and the curtain waits for every one (`parsePend`).
       Where no second core will have them, or it falls silent, the page paints them itself, as before; and so it does with any sheet asked for once the curtain has risen (c_zzface.js facesStand): nothing blank is ever on screen. `?opt=paintAside:0`: it paints them all */
    const PAINT54 = { wRoad54, wGrass54, wLeaves54, wTreeWall54, wTreeClump54, wConcrete, wFoot54, wShoots54, wLitter54, wKerb54, wPaint54, wWeather, wAsphalt, wLeafData54 }, ASIDE54 = { w: null, n: 0, wait: new Map(), quiet: 0, tick: 0, made: 0, all: null, off: /[?&]opt=[^&]*paintAside:0/.test(location.search) || typeof Worker !== 'function' || typeof OffscreenCanvas !== 'function' || typeof URL.createObjectURL !== 'function' };
    function asideStop54(off) { const L = [...ASIDE54.wait.values()], w = ASIDE54.w; ASIDE54.wait.clear(); ASIDE54.w = null; clearInterval(ASIDE54.tick); if (off) ASIDE54.off = true; if (ASIDE54.all) { ASIDE54.all(); ASIDE54.all = null; } try { if (w) w.terminate(); } catch { /* gone already */ } for (const q of L) q.own(); }
    function asideCore54() {
      if (ASIDE54.off) return null; if (ASIDE54.w) return ASIDE54.w;
      try {
        const at = URL.createObjectURL(new Blob(['const wCanvas=(w,h)=>{const c=new OffscreenCanvas(w,h);return[c,c.getContext("2d")];};\n' + [rng, wSpots, leafEdge54, ...Object.values(PAINT54)].join('\n') + '\nconst F={' + Object.keys(PAINT54).join() + '};onmessage=(e)=>{const [i,n,a]=e.data;try{const r=F[n](...a),b=r.transferToImageBitmap?r.transferToImageBitmap():r;postMessage([i,b],[b.buffer||b]);}catch(x){postMessage([i,null,String(x&&x.message||x)]);}};'], { type: 'text/javascript' })), w = ASIDE54.w = new Worker(at);
        w.onmessage = (e) => { URL.revokeObjectURL(at); ASIDE54.quiet = 0; const q = ASIDE54.wait.get(e.data[0]); if (!q) return; ASIDE54.wait.delete(e.data[0]); if (e.data[1]) { ASIDE54.made++; q.res(e.data[1]); } else { console.warn('e5c4: a sheet painted by the page after all: ' + e.data[2]); q.own(); } if (!ASIDE54.wait.size) asideStop54(false); };
        w.onerror = (e) => { if (e && e.preventDefault) e.preventDefault(); asideStop54(true); };
        if (ctx.loadBeside) ctx.loadBeside('sheets painted beside the page', new Promise(r => { ASIDE54.all = r; }));      // (awaited by the curtain as a file is)
        ASIDE54.quiet = 0; ASIDE54.tick = setInterval(() => { if (++ASIDE54.quiet > 8) asideStop54(true); }, 1500);      // (told by its silence while the page itself is awake: a tick is one turn of the page's, and whatever it had sent is read before the next)
      } catch { asideStop54(true); }
      return ASIDE54.w;
    }
    /* (a painter's picture, or its numbers, handed to `lay`: at once by the page where there is no second core, else when it comes) */
    function aside54(name, a, lay) { const w = asideCore54(); if (!w) { lay(PAINT54[name](...a)); return false; } const i = ++ASIDE54.n; parsePend++; const once = (r) => { parsePend--; if (alive) lay(r); if (r && r.close) r.close(); }; ASIDE54.wait.set(i, { res: once, own: () => once(alive ? PAINT54[name](...a) : null) }); w.postMessage([i, name, a]); return true; }
    const painter54 = (name, W, H) => (...a) => { if (!asideCore54()) return PAINT54[name](...a); const [c, x] = wCanvas(W, H), L = c.later54 = [];
      aside54(name, a, (b) => { if (b.width !== W || b.height !== H) throw new Error(name + ' is not ' + W + ' by ' + H); x.globalCompositeOperation = 'copy'; x.drawImage(b, 0, 0); c.later54 = null; for (const t of L) t.needsUpdate = true; }); return c; };
    wRoad54 = painter54('wRoad54', 512, 1024); wGrass54 = painter54('wGrass54', 512, 512); wLeaves54 = painter54('wLeaves54', 512, 512); wTreeWall54 = painter54('wTreeWall54', 1024, 512); wTreeClump54 = painter54('wTreeClump54', 512, 512); wConcrete = painter54('wConcrete', 512, 512); wFoot54 = painter54('wFoot54', 512, 512);
    wShoots54 = painter54('wShoots54', 512, 128); wLitter54 = painter54('wLitter54', 512, 512); wKerb54 = painter54('wKerb54', 64, 256); wPaint54 = painter54('wPaint54', 64, 256); wWeather = painter54('wWeather', 256, 512); wAsphalt = painter54('wAsphalt', 256, 256);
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
    /* the lobby sofa's faux leather (an old provincial hotel's dark brown PU): a fine pebbled grain, each pebble lit from
       above and shaded under, soft creases where people have sat for years, paler worn patches; wraps with no seam, laid at
       half a metre a picture */
    function wLeather(hex, seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = hex; x.fillRect(0, 0, 256, 256);
      wSpots(x, 256, 256, r, 70, 0.035, 12, 46);
      for (let i = 0; i < 2600; i++) { const px = r() * 256, py = r() * 256, q = 0.9 + r() * 1.8;
        for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const cx = px + ox, cy = py + oy;
          if (cx < -4 || cx > 260 || cy < -4 || cy > 260) continue;
          x.fillStyle = 'rgba(0,0,0,0.16)'; x.beginPath(); x.ellipse(cx, cy + 0.7, q, q * 0.8, 0, 0, Math.PI * 2); x.fill();
          x.fillStyle = 'rgba(255,236,210,0.07)'; x.beginPath(); x.ellipse(cx, cy - 0.6, q * 0.7, q * 0.5, 0, 0, Math.PI * 2); x.fill(); } }
      for (let i = 0; i < 16; i++) { const x0 = 24 + r() * 208, y0 = 24 + r() * 208, a = r() * Math.PI, L = 18 + r() * 46;
        const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L, mx = (x0 + x1) / 2 + (r() - 0.5) * 16, my = (y0 + y1) / 2 + (r() - 0.5) * 16;
        x.lineCap = 'round'; x.lineWidth = 1.2 + r() * 1.4; x.strokeStyle = `rgba(0,0,0,${0.10 + r() * 0.08})`;
        x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo(mx, my, x1, y1); x.stroke();
        x.lineWidth = 0.8; x.strokeStyle = 'rgba(255,230,200,0.06)';
        x.beginPath(); x.moveTo(x0, y0 - 1.2); x.quadraticCurveTo(mx, my - 1.2, x1, y1 - 1.2); x.stroke(); }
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

    /* ---------------------------------------------- THIS ROAD'S OWN SURFACES (each painted at its real size). STAND-INS
       of the tracker's M1: the real surfaces (the footway's slabs and its joints, the road's patched asphalt and its
       lines, the kerb's worn black and white, the grass, the hedge, the slope) are M5's, made beside the photographs */
    const mAsphalt = M({ map: wPic(wAsphalt(54001), 3.0, 3.0), roughness: 0.92 });
    const mFoot = M({ map: wPic(wConcrete(54002), 2.4, 2.4), roughness: 0.9 });
    const mKerb = M({ color: 0x8a8880, roughness: 0.85 });
    const mGrass = M({ map: wPic(wPaint('#3c4a2c', 54003, 200, 0.03), 2.0, 2.0), roughness: 1 });
    const mHedge = M({ map: wPic(wPaint('#243020', 54004, 220, 0.05), 1.4, 1.4), roughness: 1 });
    const mPave = M({ map: wPic(wTiles(256, 256, 4, 4, [128, 124, 116], '#4c4a46', 54005, 0.1, 8), 1.0, 1.0), roughness: 0.85 });
    const mWallWhite = M({ map: wPic(wWeather('#cfc8b8', 54006), 3.0, 3.0), roughness: 0.9 });
    const mRust = M({ color: 0x5a3a26, roughness: 0.8, metalness: 0.3 });
    const mStep = M({ map: wPic(wConcrete(54007), 1.2, 1.2), roughness: 0.92 });
    const mFenceWire = M({ color: 0x4a4e4c, roughness: 0.7, metalness: 0.4 });
    const mBoardBlue = M({ color: 0x1c3e8a, roughness: 0.5, emissive: 0x040a18 });
    const mNightWin = B({ color: 0x05060a });
    /* the road at night is painted darker than a day's (the scene's light is one for the whole chapter: a film set painted
       at half the brightness wanted, CLAUDE.md) */
    for (const m of [mAsphalt, mFoot, mKerb, mPave, mStep]) m.color.multiplyScalar(0.6);

    /* ---------------------------------------------- THE GEOMETRY'S HELPERS (episode 5 chapter 2's own, as chapter 3 carried them, copied as they stand) */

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
    /* (R50) a turned piece laid on its side: its axis along x, its profile's y running toward `ax` (1: +x, -1: -x): a door's
       peephole stands out of the door's face, never up from it */
    const _rz = new THREE.Vector3(0, 0, 1);
    function latheX(mat, prof, x, y, z, ax, n = 24) {
      const pts = prof.map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr), yy));
      const g = new THREE.LatheGeometry(pts, n);
      _rq.setFromAxisAngle(_rz, ax > 0 ? -Math.PI / 2 : Math.PI / 2); _rm.compose(_rv.set(x, y, z), _rq, _rs); geo(mat, g, _rm);
    }
    /* A WALL along x (its middle at z = mid, `d` thick) or along z (at x = mid), from a0 to a1, y0 to y1, with openings
       [{ a0, a1, y0, y1 }] cut through it, each with its reveals; every piece solid where it stands on the floor he walks
       (v5.03). o: solid, sides (1 the +z / +x face, 2 the -z / -x face), mat2 (the second side's paint), reveals */
    function wallRun(mat, along, mid, d, a0, a1, y0, y1, opens = [], o = {}) {
      /* (R37: `caps: false` draws no piece's top or underside: a room's own face of a wall the corridor already builds (the
         same box) drew the underside over every door a second time, in the corridor's own plane) */
      const solid = o.solid !== false, sides = o.sides || 3, mat2 = o.mat2 || mat, reveals = o.reveals !== false, caps = o.caps !== false;
      const cuts = opens.slice().sort((p, q) => p.a0 - q.a0); let at = a0; const hd = d / 2;
      const piece = (a, b, ya, yb, sol) => { if (b - a < 0.005 || yb - ya < 0.005) return;
        const c = (a + b) / 2, h = yb - ya, yc = (ya + yb) / 2;
        if (along === 'x') {
          if (sides & 1) boxW(mat, c, yc, mid, b - a, h, d, 1); if (sides & 2) boxW(mat2, c, yc, mid, b - a, h, d, 2); if (caps) boxW(mat, c, yc, mid, b - a, h, d, 16 | 32);
          if (sol && solid) solidBox(b - a, Math.max(1.2, h), d, c, Math.max(0.6, yc), mid); }
        else {
          if (sides & 1) boxW(mat, mid, yc, c, d, h, b - a, 4); if (sides & 2) boxW(mat2, mid, yc, c, d, h, b - a, 8); if (caps) boxW(mat, mid, yc, c, d, h, b - a, 16 | 32);
          if (sol && solid) solidBox(d, Math.max(1.2, h), b - a, mid, Math.max(0.6, yc), c); } };
      const reveal = (a, ya, yb, f) => { if (!reveals || yb - ya < 0.005) return;
        if (along === 'x') vquadX(mat, a, mid - hd, mid + hd, ya, yb, f); else vquadZ(mat, a, mid - hd, mid + hd, ya, yb, f); };
      for (const op of cuts) {
        piece(at, op.a0, y0, y1, true); piece(op.a0, op.a1, y0, op.y0, op.y0 > 0.3); piece(op.a0, op.a1, op.y1, y1, false);
        const ya = Math.max(y0, op.y0), yb = Math.min(y1, op.y1); reveal(op.a0, ya, yb, 1); reveal(op.a1, ya, yb, -1);
        at = op.a1; }
      piece(at, a1, y0, y1, true);
      /* (R48, Chad, 12 Dec 2026: "Look at this gap": a run's two ends were never drawn, as every run ended in another wall; the
         bathroom's front wall ends in the room, and through its open end a slit 10 cm wide ran floor to ceiling at the
         corner, into the wall's inside. `ends` draws an end that stands free: 1 the a0 end, 2 the a1 end) */
      const ends = o.ends || 0;
      if (along === 'x') { if (ends & 1) vquadX(mat, a0, mid - hd, mid + hd, y0, y1, -1); if (ends & 2) vquadX(mat, a1, mid - hd, mid + hd, y0, y1, 1); }
      else { if (ends & 1) vquadZ(mat, a0, mid - hd, mid + hd, y0, y1, -1); if (ends & 2) vquadZ(mat, a1, mid - hd, mid + hd, y0, y1, 1); }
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

    /* ---------------------------------------------- the groups, each place's own (the world's tick draws each only while the
       lens stands in it: worldTick) */
    const gR = new THREE.Group(); gR.name = 'the road'; world.add(gR);
    const gD = new THREE.Group(); gD.name = 'his flat, the next morning'; world.add(gD);
    const sideOf = (x) => (x > 150 ? gD : gR);
    const groupAt = (x, z) => sideOf(x);
    const things = {};
    /* a model at a place, its collision a stand-in box from the floor (w along its own x, d along its own z) that stays
       whether the model has landed or not */
    function place(name, key, x, y, z, ry, o = {}) {
      const g = stand(key, x, y, z, ry, Object.assign({ parent: o.parent || groupAt(x, z) }, o));
      g.name = name; things[name] = g;
      if (o.solid) { const [w, d, h] = o.solid; things[name + 'Solid'] = solidBox(w, h || 1.2, d, x, (h || 1.2) / 2, z, ry); }
      return g;
    }
    /* a strip of ground along the road between two lateral lines (d0 to d1), from s0 to s1, in pieces short enough to
       follow the curve; its picture laid by the world's metres */
    function strip(mat, s0, s1, d0, d1, y = 0, step = 2) {
      for (let s = s0; s < s1 - 1e-6; s += step) { const e = Math.min(s1, s + step);
        const a = roadPos(s, d0), b = roadPos(s, d1), c = roadPos(e, d1), d = roadPos(e, d0);
        quad(mat, [a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], s, d0); }
    }
    /* a low wall or band standing along the road at lateral d, from s0 to s1, y0 to y1, both faces */
    function band(mat, s0, s1, d, y0, y1, step = 2) {
      for (let s = s0; s < s1 - 1e-6; s += step) { const e = Math.min(s1, s + step), a = roadPos(s, d), b = roadPos(e, d);
        quad(mat, [a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], s, y0);
        quad(mat, [b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], -e, y0); }
    }

    /* ================================================================ THE ROAD (set B) is BUILT in b_xroad.js (the tracker's
       CP5.1: `roadBuild()`, called at that part's foot once everything it uses is made). Here: its two ends' numbers, the
       lamps' list and their dimming, the walls that keep him on it. SETS A AND D below are still M1's STAND-IN SHELLS
       (CP5.3, CP5.5), never a block figure, every tree and lamp a real model of the game's; set C is b_yhill.js */
    const L0 = -4, L1 = RD.L;
    /* THE WALLS THAT KEEP HIM ON IT: the left verge's edge, the far verge's edge, the hawker centre's front behind the
       opening, the road's end past the stair */
    edgeRun(0, RD.L, XS.left - 0.2); edgeRun(0, RD.L, XS.fence - 0.2);
    edgeAcross(RS.front, XS.left - 0.2, XS.fence - 0.2); edgeAcross(RS.end, XS.left - 0.2, XS.fence - 0.2);
    /* THE LAMPS: filled by roadBuild; `lampK(i, k)` burns one low (the heavy places, the walk back) */
    const LAMPS = [];
    function lampK(i, k) { const Lp = LAMPS[i]; if (!Lp) return; Lp.k = k; const on = lightK('lamps'), dead = Lp.st === 'dead', f = dead ? 0 : (Lp.st === 'flick' ? Lp.fk : 1);
      Lp.pool.m.opacity = Lp.pool.o0 * k * on * f; Lp.head.m.opacity = dead ? 0 : Lp.head.o0 * (0.25 + 0.75 * k) * on * (0.3 + 0.7 * f);
      for (const r of Lp.more || []) r.m.opacity = r.o0 * k * on * f;
      if (Lp.tuft) Lp.tuft.emissiveIntensity = 0.55 * k * on * f;
      if (Lp.lit) Lp.lit.w = k * on * f; }                                                          // (what it throws on trees, grass, posts: b_worldz_light.js)
    /* A LAMP'S STATE: 'on', 'dead' (nothing of it lit: its pole stands dark), or 'flick' (it burns, and every few seconds
       stutters: lampFlick, on the wall's clock; a film's seek shows whichever instant it lands on: it is weather, not story).
       The road grown stands one dead and one flickering down the long stretch; the way back's game puts others out */
    function lampSet(i, st) { const Lp = LAMPS[i]; if (!Lp) return; Lp.st = st; Lp.fk = 1; lampK(i, Lp.k); }
    const lampAt = (s) => LAMPS.findIndex(Lp => Lp.s === s);
    const lampHash = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
    function lampFlick(t, i) { const w = 3.7 + (i % 3) * 0.6, n = Math.floor(t / w), u = t - n * w, c = Math.floor(t / 0.07);
      if (lampHash(n * 7.3 + i * 31) < 0.42 || u > 0.85) return 0.94 + 0.06 * lampHash(c * 1.7 + i);      // burning steadily
      return lampHash(c * 3.1 + i * 13) > 0.52 ? 0.06 + 0.3 * lampHash(c * 5.3 + i) : 1; }                 // a stutter: out, on, out
    function lampsTick() { const t = performance.now() / 1000;
      for (const Lp of LAMPS) if (Lp.st === 'flick') { const f = lampFlick(t, Lp.i); if (Math.abs(f - Lp.fk) > 0.01) { Lp.fk = f; lampK(Lp.i, Lp.k); } } }

    /* SET A, THE VILLAGE'S EDGE: built in its own part, b_zvillage.js (CP5.3: the hawker centre's hall, its forecourt, the
       road on to the village's street, the car park and the taxi stand). M1's stand-in stood here until 14 Dec 2026: a lit
       quad, a roof's edge, a strip of paving and one pool of light */
    /* SET C, THE HILL'S FOOT: built in its own part, b_yhill.js (CP5.2); its two measures are kept here, where the films
       and the stage's plan read them (the fence is at the TOP: docs/research/V32.0-CHANGI.md 5) */
    /* (R7, 17 Dec 2026: `blk`, how far before the stair along the road the main block's middle stands: his photograph from the
       stair's foot has the stair meeting the crest under the block's right part, not its middle) */
    const HILLTOP = { rise: 11, run: 24, blk: 6 };
    /* SET D, HIS FLAT THE NEXT MORNING (the tracker's CP5.5; the plan's D: "His flat from chapter 1 (declared reuse: it is
       his home), seen for the first time in full morning sun"; his R53 and R54 of 15 Dec 2026, of the stand-in shell that
       stood here: "What the hell is this scene why is it so empty"). EPISODE 5 CHAPTER 1'S OWN FLAT, copied from this
       chapter's frozen copy of that chapter (pinned/e5c1.js) by the assembler's //@@COPY, each piece by its own lines: its
       measures (HX 300, the very pocket this chapter keeps for it), its surfaces, the home itself (the floors, the walls,
       the glass and the balcony, the kitchen, the bedroom and bathroom behind their doors, his corridor and his neighbours'
       doors) and his things in it (the altar with his Buddha and his teacher's photograph, the sofa, the dining table, the
       balcony's chairs, rack and palm). Built into this chapter's own group for it (gD, drawn only while the lens stands
       there: hisG is its name in the copied code). Not copied: chapter 1's city at night, its reflection, its looks and
       their switches; the morning's view and light are this chapter's own (below). Where a name of chapter 1's is also
       this chapter's (DEG), this chapter's is used; its mAlu and mSlab are its own (this chapter's of those names live inside the road's and the
       hospital's own blocks) */
//@@COPY 433-433 :: const HX = 300.0;
//@@COPY 649-662 :: const FLAT = { x0: HX - 4.6
//@@COPY 3327-3327 :: const mSteelSink
//@@COPY 3343-3343 :: const mDarkRoom
    /* (CP5.5, 15 Dec 2026: his flat's own paint and tiles as chapter 1 drew them, under names of their own: this chapter's
       wPaint and wTiles take other inputs, and the copied flat called them with chapter 1's, so build 69's world stopped
       building at the first tile, "base is not iterable", and every ending's picture after it was empty) */
//@@COPY 3210-3219 :: function wPaint(hex, seed, spots = 110, k = 0.01) {
//@@COPY 3221-3231 :: function wTiles(W, n, base, grout, seed, vary = 0.08, speck = 0) {
//@@COPY 3358-3365 :: /* his place's surfaces */
//@@COPY 3367-3373 :: const mGlassHis
//@@COPY 3366-3366 :: const mAlu
//@@COPY 3374-3374 :: const mSlab
//@@COPY 674-674 :: const solidXZ
    const hisG = gD;
//@@COPY 4264-4265 :: const tint = (hex, k = 1)
//@@COPY 4713-4762 :: /* R110 (idea 9): HIS BEDROOM DOOR'S LEAF
//@@COPY 5016-5041 :: /* (R97, 2 Dec 2026: "When grandmaster passes the holy water
//@@COPY 3729-3731 :: /* ================================================================ HI
    /* (flush() for some paints only, what is laid so far: a piece that a modelled place will stand for is merged apart from what stays) */
    function flushOnly(parent, list) {
      const keep = new Map(batches); batches.clear(); for (const m of list) if (keep.has(m)) { batches.set(m, keep.get(m)); keep.delete(m); }
      flush(parent); for (const [m, b] of keep) batches.set(m, b);
    }
    /* HIS FLAT AS SUCH A CONDOMINIUM FLAT REALLY IS, the very model chapter 1 of this episode stands in, by morning here (2 Jan 2027, Chad's R391 and R392, R363: "even in buildings, floor, wall, environments, objects, props"). Modelled whole from photographs (masters/up/e5c1/flat/flat.py): the living room under its plaster box with the curtains drawn back to the ends of the glass, the kitchen's
       shadow-gapped fronts, its stone top, sink, hob and hood, the glass wall on its flush track, the balcony's tiles and its glass rail between steel posts, the passage, the bedroom, and the neighbours' balconies round his. Every wall, opening, pane and counter stands where his stood; what stood for each is merged apart (hisWas), laid
       aside, never taken out, and comes back if the file never lands. His doors, furniture, altar, bag, kettle, the oven's clock, the bathroom with its shower and the corridor stay as he gave them */
    const HISREAL = !!(ctx.props && ctx.props.has && ctx.props.has('ph_e5flat')), hisWas = HISREAL ? new THREE.Group() : hisG; if (HISREAL) { hisWas.name = 'flatWas'; hisG.add(hisWas); }
//@@COPY 3732-3771 :: {
      if (HISREAL) flushOnly(hisWas, [mPorcelain, mHisWall, mHisCeil, mSlab]);
//@@COPY 3772-3818 :: /* THE SHOWER (R103, Chad, 2 Dec 2026: "improve the shower scene to ac
      if (HISREAL) flushOnly(hisG, [mGlassHis]);                                              // (the shower's own glass stays his)
//@@COPY 3819-3859 :: /* the skirting */
      if (HISREAL) flushOnly(hisWas, [mHisSkirt, mGloss, mStoneTop, mAlu, mSteelSink, mHisWall, mSlab, mGlassHis, mPorcelain]);
//@@COPY 3860-3880 :: /* THE CORRIDOR: the carpet, its walls, the window at its end over the
      if (HISREAL) flushOnly(hisG, [mGlassHis]);                                              // (the corridor's window stays his)
//@@COPY 3881-3899 :: /* HIS BLOCK'S FACE round his windows (the neighbours' balconies besid
      if (HISREAL) flushOnly(hisWas, [mSlab, mAlu, mGlassHis, mDarkRoom]);
//@@COPY 3900-4052 :: /* R103 (Chad, 2 Dec 2026: "For the cutscene back at the player's apar
      if (HISREAL && ctx.props && ctx.props.place) ctx.props.place(hisG, 'ph_e5flat', { paints: { wall: [1.56, 1.65, 1.66], ceil: [0.34, 0.30, 0.27], outl: [0.42, 0.39, 0.33], out: [0.14, 0.12, 0.10], steel: [0.36, 0.40, 0.46], alu: [1.25, 1.35, 1.5] }, /* (held against his own, paint by paint, in his films and four ways round while one walks: tools/place/paintfit.sh, 2 Jan 2027; its light evened by tools/stage/evenlight.py) */ hours: true, light: ['ph_e5flata', 'ph_e5flatb'], shade: 'ph_e5flats', env: 'ph_e5flatenv', sun: [1.6, 1, 3], warm: [1, 0.8, 0.55], gain: 1, power: 4.45, top: 3.4, film: 1.25, who: 0.62, lamp: 1, fog: false,
        with: () => [hisWas], then: (g, U) => { U.hour({ amb: FLATMORNING.amb, sun: FLATMORNING.sun, night: 0, lamps: 1 }); } });
//@@COPY 4053-4053 :: }
    /* the morning's light in his rooms, read off his own pictures of it (docs/V35.0-STANDARD.md): he is at home in this chapter at that hour alone */
    const FLATMORNING = { amb: [0.70, 0.70, 0.70], sun: 0.70 };      // (the film's last picture of it: at one it stood a fifth brighter than his own, 2 Jan 2027)
//@@COPY 4379-4522 :: /* ---------------------------------------------- HIS HOME's things

    /* ================================================================ THE LOOKS of the world (the head's PRESETS, by name):
       what each shows of the painted light; `worldLight(what, k)` sets one light from a film or the play (null gives it back) */
    const LOOKS_ON = {
      VILLAGE: { lamps: 1, tubes: 1 }, ROAD: { lamps: 1, tubes: 1 }, TREE: { lamps: 1, tubes: 1 }, HILL: { lamps: 1, tubes: 1 },
      MORNING: { lamps: 0, tubes: 0 }
    };
    let lookNameW = 'ROAD';
    const lookOver = {};
    function lightK(what) { const L = LOOKS_ON[lookNameW] || {}; return lookOver[what] != null ? lookOver[what] : (L[what] != null ? L[what] : 1); }
    function worldLook(name) {
      if (!LOOKS_ON[name]) return false;
      lookNameW = name;
      for (const p of pools) if (p.look) { const k = lightK(p.look); p.m.opacity = p.o0 * k; p.q.visible = k > 0.001; }
      for (const Lp of LAMPS) lampK(Lp.i, Lp.k);
      return true;
    }
    function worldLight(what, k) { if (k == null) delete lookOver[what]; else lookOver[what] = k; worldLook(lookNameW); }
    const BG_OF = Object.fromEntries(Object.entries(PRESETS).map(([n, P]) => [P.bg, n]));

    /* ================================================================ THE WORLD'S OWN TICK: run by the renderer before each
       drawing of the scene, so it sees the lens the frame is drawn from, in play and in a film alike: each place drawn only
       while the lens stands in it, and the look following the sky */
    const _camW = new THREE.Vector3();
    let pocketW = '';
    function worldTick(cam) {
      cam.getWorldPosition(_camW);
      const at = _camW.x > 150 ? 'D' : 'R';
      /* (the place the lens stands in is never rightly hidden: when it is (the engine's warm-up shows every hidden thing
         for a frame and turns each back), every place is put right again: episode 5 chapter 3's build 15) */
      const own = at === 'D' ? gD : gR;
      if (at !== pocketW || !own.visible) { pocketW = at; gD.visible = at === 'D'; gR.visible = at === 'R'; }
      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
      if (at === 'R') roadCull(_camW);                              // the road's far trees left undrawn (b_xroad.js)
      if (at === 'R') lampsTick();                                  // the lamp that flickers
      if (typeof nightTick === 'function') nightTick();             // the lamps' light on the nine (c_cast.js: the night on the living)
      if (typeof spiritKeep === 'function') spiritKeep();           // a ghost's later body given its look as it lands (c_zgame.js)
      skyTick(_camW, at);                                           // the night's sky stands where the lens is (b_zzsky.js)
      if (at === 'R') hillTick(cam);                                // the board on the hill's fence answers his torch (b_yhill.js)
      if (at === 'R') villageTick(_camW);                           // the village's fans and its crossing's beacons (b_zvillage.js)
    }
    /* (a hook let go only while it is the HEAD of the chain; dispose gives it back while it is the head: d_play.js; R50's
       code review of chapter 2, F1) */
    const prevBR = scene.onBeforeRender;
    const worldBR = function (r, s, cam, rt) {
      if (!alive) { if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR; return prevBR.call(this, r, s, cam, rt); }
      try { worldTick(cam); } catch (e) { console.warn('e5c4 worldTick', e); }
      return prevBR.call(this, r, s, cam, rt);
    };
    scene.onBeforeRender = worldBR;
    worldLook('ROAD');

    /* the world as a run begins (and as reset() puts it back): every lamp at its full light */
    function worldRest() {
      for (const Lp of LAMPS) Lp.k = 1;
      for (const k of Object.keys(lookOver)) delete lookOver[k];
      worldLook('ROAD');
    }
    worldRest();

    /* ================================================================ WHERE EACH PHASE PUTS HIM AND THE NINE (the plan's 8
       and 9: each phase a save, a Continue lands at its start). `at` is where he stands at the phase's start (s, d and
       whether he faces `out`, back toward the village); `line` is where the nine stand behind him then: the s of the head
       of their line and which way it runs (c_cast.js lays them two by two from it) */
    const STATION = {
      /* THE WALK IN: he at the village's last lamp looking down the road, the nine behind him toward the village */
      in:    { at: { s: RS.spawn, d: 0, out: false }, line: { s: RS.spawn - 2.4, dir: -1 } },
      /* AFTER THE FENCE: he at the stair's foot turned back toward the village, the nine loose behind him toward the hill */
      fence: { at: { s: RS.stair - 5, d: 0, out: true }, line: { s: RS.stair - 2.6, dir: 1 } },
      /* THE WAY BACK'S GAME: it begins where THE FENCE's film leaves him, at the stair's foot turned toward the village,
         the nine behind him (the road grown, 14 Dec 2026: the whole stretch to the tree is the game's) */
      back:  { at: { s: RS.stair - 5, d: 0, out: true }, line: { s: RS.stair - 2.6, dir: 1 } },
      /* THE TURN: he at lamp A turned back to Ryan; the eight ahead of him toward the village, turned back too */
      turn:  { at: { s: RS.lampA - 0.5, d: 0.2, out: false }, line: { s: RS.lampA - 3.0, dir: -1 }, ryan: { s: RS.ryan, d: -0.2 } }
    };
    const stationAt = (A) => { const [x, z] = roadPos(A.s, A.d); return { x, z, ry: A.out ? yawOut(A.s) : yawIn(A.s) }; };
    /* where the walk test starts from besides the spawn, what he may walk in, and the grounds a phase changes */
    const ARRIVALS = [{ what: "the stair's foot (THE FENCE's film carries him there)", x: stationAt(STATION.fence.at).x, z: stationAt(STATION.fence.at).z },
                      { what: "the stair's foot again (the way back's game begins again there)", x: stationAt(STATION.back.at).x, z: stationAt(STATION.back.at).z }];
    const PILE_VIA = null;
    const KEEP = { what: 'the road from the village to the foot of the hill', minX: DATA.bounds.minX, maxX: DATA.bounds.maxX, minZ: DATA.bounds.minZ, maxZ: DATA.bounds.maxZ };
    /* (the later grounds: c_play.js fills `enter`, as the play's phases put the world there) */
    const GROUNDS = [];
    /* the sky stands where the lens is (each pocket its own) */
    function worldSkyAt() { return { x: yaw.position.x, z: yaw.position.z }; }
    /* (the world's hotspots are the play's: c_play.js hotspots) */
    function worldHotspots(list) { return list; }
    const WORLD = { things, look: worldLook, light: worldLight, rest: worldRest, lampK, lampSet, lampAt, LAMPS,
                    place: { RD, RS, XS, WORLD_AT, roadAt, roadPos, roadNear, yawIn, yawOut, faceIn, faceOut },
                    state: () => ({ look: lookNameW, over: Object.assign({}, lookOver), pocket: pocketW, waiting: [...waiting], lamps: LAMPS.map(l => +l.k.toFixed(2)) }) };

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as episode 4 and
       episode 5's chapters have them) */
//@@COPY 5050-5056 :: function rng(seed)
