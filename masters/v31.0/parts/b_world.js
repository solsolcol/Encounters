  /* ================================================================ THE WORLD'S PLAN (the tracker's M5; the plan's 3, 5, 8
     and 10). Read before build(): the numbers the chapter's data and every other part take from the places. Units metres,
     y up; a Mixamo body at a turn of 0 faces +z; the lens at a yaw of 0 looks -z.
     A SIMPLE TWO-STAR HOTEL IN A SMALL TOWN IN THAILAND (Chad's tap, R3: "Thailand, a small town"), never named (its sign
     says only HOTEL and its Thai word, drawn into a picture). FOUR POCKET WORLDS, each drawn only while the lens is in it
     (worldTick: each place's group shown by where the lens stands), the three where he stands in play 60 m apart along z
     (so the walk test's flood stays small), room 214, which only films see, 200 m out along x:
       THE THIRD FLOOR at the origin: a long tiled corridor (x -0.95..0.95, z 3.2 at the lift's end down to -17.0 at the
                 fire stairs' door), the rooms' doors on both sides (odd on the left, even on the right), the lift at its +z
                 end (its car behind its doors, z 3.26..4.86), tube lights down its middle; HIS ROOM 304 behind the second
                 door on the right (the bay z -6.4..-2.4, x 1.07..6.0): two narrow beds, the lamp between them, the desk and
                 the television, the air conditioner, the window and the town through a gap in its curtains, the far chedi
       THE FIFTH FLOOR 60 m along -z (z0 -60): the same corridor (real hotels' floors are the same: the plan's 13), its doors
                 501 to 508, 508 the last on the right beside the fire stairs' door, the housekeeping trolley left outside
                 506, the water dispenser by the lift; 508 itself the same room as 304, dark
       THE STREET AND THE LOBBY 60 m along +z: the hotel's narrow face of six storeys, its sign, the spirit house at its
                 door, the forecourt, the road, the minimart across it, the power lines; the lobby behind its glass (the
                 counter and Pim's stool, the Buddha's shelf high behind it, the clock, the key board, the television and its
                 sofas, the ceiling fan), the lift in its back wall
       ROOM 214 200 m along +x: the same room, its light on (ending A and B)
     WHAT b_world.js SETS IN THE HEAD'S DATA (the places decide it): the spawn (in 304, looking at the window), the decision's
     anchor (the lobby's lift, where the question opens as its doors do), the bounds of what he walks (the two floors he
     walks), and the models of the game the places stand, declared with their reasons (v17.4) */
  const FL3 = { x: 0, z: 0 }, FL5 = { x: 0, z: -60 }, LOB = { x: 0, z: 60 }, R214 = { x: 200, z: 0 };
  const COR = { x0: -0.95, x1: 0.95, zl: 3.2, ze: -17.0, h: 2.55, wall: 0.12 };   // a floor's corridor, in its own frame (z from the floor's z0)
  const BAYS = [[1.6, -2.4], [-2.4, -6.4], [-6.4, -10.4], [-10.4, -14.4]];            // the rooms' bays along the corridor (z top, z bottom)
  const DOOR_W = 0.9, DOOR_H = 2.1;
  const doorZ = (i) => BAYS[i][1] + 0.8;                                             // each room's door near its bay's far end (the bathroom by the entry)
  const CAR = { x0: -0.8, x1: 0.8, z0: COR.zl + COR.wall, z1: COR.zl + COR.wall + 1.6, h: 2.35 };   // the lift's car behind its doors, in the floor's frame
  const RIN = { x0: COR.x1 + COR.wall, x1: 6.0, h: 2.6 };                            // a room's inside across x (its bay's z inside the walls)
  const WORLD_AT = {
    /* his first place in 304: between the beds' feet and the desk, looking at the window (the town and the far chedi) */
    spawn: { x: 4.0, z: -3.7, ry: -Math.PI / 2 },
    /* the question opens in the lobby's lift as its doors open (the plan's 7): the engine's anchor */
    ask: { x: LOB.x, z: LOB.z - 8.6 }
  };
  Object.assign(DATA.spawn, { x: FL3.x + WORLD_AT.spawn.x, z: FL3.z + WORLD_AT.spawn.z, rot: WORLD_AT.spawn.ry });
  Object.assign(DATA.shrine, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z });
  Object.assign(DATA.ghostHome, { x: WORLD_AT.ask.x, z: WORLD_AT.ask.z });
  /* (the two floors he walks and the lobby's lift, where the question opens: the lobby itself and the films' places stand
     outside them, where nothing walks; its back wall is the bounds' edge, so the decision's anchor is just inside) */
  Object.assign(DATA.bounds, { minX: COR.x0 - 0.3, maxX: RIN.x1 + 0.3, minZ: FL5.z + COR.ze - 0.3, maxZ: LOB.z - 9.0 + 0.6 });
  /* the models of the game the places stand (each of episode 4; none of episodes 1 to 3: `reuse` stays empty), and why each
     is the thing itself */
  const WORLD_REUSE = {
    /* (R10: the street made real: a parked pickup and a sedan at the kerbs, a mango tree on the far pavement, a palm over
       the roofs, each a real model the game has, never one built in code: v24.20) */
    e4truck: "a white double-cab pickup parked at the far kerb by the minimart (every small Thai town's car): episode 4 chapter 1's yard pickup, red dust to its sills, the same model",
    e4sedanfar: "a sedan parked at the near kerb past the hotel's neighbours: episode 4 chapter 1's taxi street sedan, its far level, in a dark paint of its own here",
    e4mango: "a mango tree on the far pavement between the minimart and the next row: episode 4 chapter 1's mango",
    e4palm1: "a coconut palm behind the two-storey row, its crown over the roofs: Chad's palm of episode 4 chapter 1",
    e4moto: "the motorbikes parked along the hotel's forecourt and outside the minimart (a Thai town's street at night): episode 4 chapter 1's underbone with its front basket, its own paint each",
    /* (R6, Chad: "I think inside the spirit house, the statue should not look like the buddha, it should look more like a
       nang kwak or something similar") */
    e4nangkwak: "Chad's own Nang Kwak, seated in the spirit house's niche in place of the figure Meshy made there, which looked like a seated Buddha (a spirit house does not hold one); met before on the first master's altar in episode 4 chapter 1, 12 cm on her base there, 24 cm here"
  };
  for (const k of Object.keys(WORLD_REUSE)) if (!DATA.assets.includes(k)) DATA.assets.push(k);
  Object.assign(DATA.reuseInEpisode, WORLD_REUSE);
  /* THE HOTEL'S THINGS made at Meshy (M4), by the keys THINGS lands them under (masters/v31.0/props/keys.json; keys.py adds a
     landed one to `assets`): each stood now at its place with an invisible stand-in for its collision, drawn the moment its
     file is in the build, so nothing moves when it lands (v4.7). A key not made yet is simply never drawn (v21.16) */
  /* (the two bags are one model, his navy duffel; Desmond's is drawn a dark slate by its own tint in place(): one file, never
     seen together; the key tag is not made: a key not made is never drawn) */
  const WK = { spirit: 'w53spirit', trolley: 'w53trolley', plant: 'w53plant', bag: 'w53bag', dbag: 'w53bag', keytag: 'w53key', bed: 'w53bed' };
  /* (R10) the bed made at Meshy: turned so its headboard is against the beds' far wall (zb), by its photograph */
  const BED_RY = 0;

  function build(ctx) {
    /* ================================================================ THE MACHINERY, COPIED (masters/v31.0/assemble.py
       pins episode 5 chapter 1's file by its sha1; chapters are copied, not bundled: v6.11). Its build's head: the engine's
       kit taken from ctx, the TDZ law's declarations, the speed-ups' switches (v26.11), the small helpers */
//@@COPY 481-623 :: const { THREE, GLTFLoader, cloneSkinned, scene, camera, yaw, pitch, LOW, kit, cnv, loadImageTexture,

    const EYE = 1.62;
    const DEG = Math.PI / 180;
    const world = new THREE.Group(); world.name = 'e5c3'; scene.add(world);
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
       as episode 4 and episode 5's chapters copied them), and the merged pieces of what never moves */
//@@COPY 678-1055 :: function parseOnce(key) {

    /* ================================================================ THE PEOPLE: chapter 3's machinery, as episode 4 copied
       it and mended it and episode 5's chapters carry it (one skeleton and several skins a person, the takes at weights, the
       films' poses by the clock, the feet set down by their own lowest contact, the head's and the shoulders' restraint, the
       levels by the lens, a Meshy rig's spine read as a Mixamo rig's), and its posture laws for a body sat or stood up
       straight. Every one of its laws was learned on those chapters' bodies; see its own notes. The one change
       (assemble.py EDITS): the bodies drawn without mipmaps are this chapter's (p53) and the stand-ins' as their own
       chapters drew them. */
//@@COPY 1064-3188 :: /* ================================================================ THE PEOPLE (the plan's §3.3, §6.1; the tracker's §5)

    /* ---------------------------------------------- THE GROUND: every floor he walks is y 0 (the corridors, the rooms, the
       lift's car); the street's own heights for a film's lens and its people (the forecourt a step up from the road) */
    const GY_ROAD = -0.15;
    function flatGround(x, z) {
      if (z > LOB.z + 5.0 && z < LOB.z + 12.0 && Math.abs(x - LOB.x) < 40) return GY_ROAD;   // the road in front of the hotel
      return 0;
    }

    /* ---------------------------------------------- THE PAINTED SURFACES' HELPERS (episode 5 chapter 2's own, copied as they
       stand: masters/v30.0/parts/b_world.js) */
    /* ================================================================ THE SURFACES (painted here, each at its real size: a
       metre of wall is a metre of its picture; the merged pieces' UVs are metres). No lamp is added (v15.1): a surface a lamp
       warms carries that warmth as its own emissive light, and every lamp's light is a painted pool (v9.4) */
    const wCanvas = (w, h) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return [cv, cv.getContext('2d', { willReadFrequently: true })]; };      // (v35.0: a sheet that is drawn once and sent to the graphics once is drawn by the processor: on the graphics card each had to be fetched back first, a quarter of a second of the wait in all)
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

    /* ---------------------------------------------- THIS HOTEL'S OWN SURFACES (each painted at its real size, as the helpers
       above lay a picture by the world's metres). An old provincial two-star: pale tiles worn along the walking line, cream
       paint with a brown dado, teak-veneer doors with brass number plates, brushed steel at the lift; the rooms peach and
       tiled, white sheets, a brown curtain */
    /* brushed steel: fine vertical strokes, a soft sheen across it, a few fingerprints at hand height */
    /* (v35.0: 2.4 m of it across and 3.2 m up, floor to over the ceiling, at the same 320 dots a metre. It was 80 cm by 160 laid over and over: the same ten marks stood side by side along a wall and again under the ceiling, where no hand comes, and a step ran down the metal at every edge. The marks are where hands are, each once in a
       wall's width; the sheen comes and goes and ends as it began) */
    function wBrushed(seed, base = 168) {
      const W = 768, H = 1024, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = `rgb(${base},${base + 2},${base + 6})`; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 5400; i++) { const v = base - 30 + r() * 60; x.fillStyle = `rgba(${v},${v + 2},${v + 6},${0.12 + r() * 0.2})`; x.fillRect(r() * W, r() * (H + 160) - 160, 1, 20 + r() * 160); }
      const g = x.createLinearGradient(0, 0, W, 0); [[0, 255, 0], [0.16, 255, 0.09], [0.33, 0, 0.05], [0.47, 255, 0.03], [0.62, 255, 0.10], [0.85, 0, 0.06], [1, 255, 0]].forEach(([at, v, a]) => g.addColorStop(at, `rgba(${v},${v},${v},${a})`));
      x.fillStyle = g; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 17; i++) { const px = (i + 0.15 + 0.7 * r()) / 17 * W, py = 560 + r() * 190;      // (1.45 m down to 0.86 m)
        for (const o of [0, -W, W]) { x.fillStyle = `rgba(90,90,90,${0.035 + ((i * 7) % 5) * 0.011})`; x.beginPath(); x.ellipse(px + o, py, 5 + (i * 5) % 9, 8 + (i * 3) % 9, i * 1.9, 0, Math.PI * 2); x.fill(); } }
      return c;
    }
    /* a door's brass number plate: the number engraved, a little worn at its edges */
    function wPlate(text, seed) {
      const [c, x] = wCanvas(128, 64), r = rng(seed);
      const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#e6cc8a'); g.addColorStop(0.5, '#cda95a'); g.addColorStop(1, '#a9863e');
      x.fillStyle = g; x.fillRect(0, 0, 128, 64); wSpots(x, 128, 64, r, 18, 0.06, 3, 12);
      x.strokeStyle = 'rgba(60,40,10,0.7)'; x.lineWidth = 3; x.strokeRect(4, 4, 120, 56);
      x.fillStyle = 'rgba(255,244,212,0.55)'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 56px Arial, Helvetica, sans-serif'; x.fillText(text, 65, 36);
      x.fillStyle = '#140d04'; x.fillText(text, 64, 35);
      return c;
    }
    /* the fire stairs' sign: a green panel, a white running figure and its door, the words generic */
    function wExit() {
      const [c, x] = wCanvas(256, 96);
      x.fillStyle = '#0f8a3c'; x.fillRect(0, 0, 256, 96);
      x.fillStyle = '#f2fff4';
      /* the door, then the running figure (a few strokes: a head, a body leaning, two legs, two arms) */
      x.fillRect(176, 14, 46, 68); x.fillStyle = '#0f8a3c'; x.fillRect(182, 20, 34, 62); x.fillStyle = '#f2fff4';
      x.beginPath(); x.arc(118, 24, 9, 0, Math.PI * 2); x.fill();
      x.lineCap = 'round'; x.strokeStyle = '#f2fff4'; x.lineWidth = 11;
      const ln = (a, b, c2, d) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c2, d); x.stroke(); };
      ln(112, 38, 98, 60); ln(98, 60, 116, 74); ln(116, 74, 112, 88); ln(98, 60, 84, 72); ln(84, 72, 70, 70); ln(110, 44, 126, 54); ln(110, 44, 92, 48);
      x.font = 'bold 22px Arial, Helvetica, sans-serif'; x.textAlign = 'left'; x.fillText('EXIT', 18, 56);
      return c;
    }
    /* a bed's sheet: white cotton, a faint weave, soft creases */
    function wSheet(seed) {
      const [c, x] = wCanvas(256, 256), r = rng(seed);
      x.fillStyle = '#ecebe6'; x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 256; i += 2) { x.fillStyle = `rgba(0,0,0,${0.012 + r() * 0.012})`; x.fillRect(i, 0, 1, 256); x.fillRect(0, i, 256, 1); }
      for (let i = 0; i < 16; i++) { x.strokeStyle = `rgba(120,118,110,${0.05 + r() * 0.06})`; x.lineWidth = 2 + r() * 4; x.beginPath(); const a = r() * 256, b = r() * 256; x.moveTo(a, b); x.quadraticCurveTo(a + (r() - 0.5) * 120, b + (r() - 0.5) * 120, a + (r() - 0.5) * 200, b + (r() - 0.5) * 200); x.stroke(); }
      return c;
    }
    /* a television's picture (the Thai drama on the lobby's set at night: a lit room, two people, its colours shifting:
       only colours and shapes, never a real programme) */
    function wTVPic(seed) {
      const [c, x] = wCanvas(256, 144), r = rng(seed);
      const g = x.createLinearGradient(0, 0, 256, 144); g.addColorStop(0, '#2a4a6a'); g.addColorStop(1, '#6a4a3a'); x.fillStyle = g; x.fillRect(0, 0, 256, 144);
      x.fillStyle = 'rgba(255,220,170,0.5)'; x.fillRect(150, 20, 60, 50);
      x.fillStyle = '#1e1a1e'; x.beginPath(); x.ellipse(80, 70, 22, 26, 0, 0, Math.PI * 2); x.fill(); x.fillRect(52, 92, 56, 52);
      x.fillStyle = '#c8907a'; x.beginPath(); x.ellipse(82, 66, 15, 19, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#2a1e22'; x.beginPath(); x.ellipse(178, 82, 18, 22, 0, 0, Math.PI * 2); x.fill(); x.fillRect(156, 100, 46, 44);
      x.fillStyle = '#d0a088'; x.beginPath(); x.ellipse(178, 80, 12, 16, 0, 0, Math.PI * 2); x.fill();
      wSpots(x, 256, 144, r, 20, 0.05, 10, 40);
      return c;
    }
    /* a lit window of the town at night (or a dark one): a frame, its glass warm or the blue of a television, a curtain */
    function wTownWins(seed, cols = 4, rows = 6) {
      const [c, x] = wCanvas(256, 384), r = rng(seed), CW = 256 / cols, RH = 384 / rows;
      x.fillStyle = '#4a4640'; x.fillRect(0, 0, 256, 384); wSpots(x, 256, 384, r, 40, 0.05, 10, 40);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const lit = r(), wx = i * CW + CW * 0.2, wy = j * RH + RH * 0.25, ww = CW * 0.6, wh = RH * 0.5;
        x.fillStyle = lit < 0.35 ? (r() < 0.3 ? '#8ab0e0' : '#ffd890') : lit < 0.5 ? '#c8b088' : '#151618';
        x.fillRect(wx, wy, ww, wh);
        if (lit < 0.5) { x.fillStyle = 'rgba(80,40,20,0.35)'; x.fillRect(wx, wy, ww * (0.2 + r() * 0.3), wh); }
        x.fillStyle = '#2a2826'; x.fillRect(wx - 2, wy + wh, ww + 4, 3);
      }
      return c;
    }
    /* ONE lit window of the hotel's own face, seen from the street: its room's warm light behind a half-drawn brown curtain,
       the ceiling's glow at its top (the town's grid of windows, wTownWins, is for buildings far off: on the hotel's own
       near window it read as a building in miniature, the opening film's first shot on a phone) */
    function wFaceWin(seed) {
      const [c, x] = wCanvas(128, 192), r = rng(seed);
      const g = x.createLinearGradient(0, 0, 0, 192); g.addColorStop(0, '#ffe4ae'); g.addColorStop(1, '#d09a62');
      x.fillStyle = g; x.fillRect(0, 0, 128, 192);
      const cw = 40 + Math.round(r() * 30);
      for (let i = 0; i < cw; i += 6) { x.fillStyle = (i / 6) % 2 ? '#7a3e22' : '#5e2e1a'; x.fillRect(i, 0, 6, 192); }
      x.fillStyle = 'rgba(255,244,214,0.35)'; x.fillRect(cw, 0, 128 - cw, 16);
      wSpots(x, 128, 192, r, 12, 0.04, 6, 20);
      return c;
    }
    /* the lift's floor number (red figures on black, as an old car's): ONE picture for every display, drawn again when the
       number changes (liftNum) */
    const LIFTNUM = { cv: null, x: null, tx: null, text: '' };
    { const [c, x] = wCanvas(128, 64); LIFTNUM.cv = c; LIFTNUM.x = x; LIFTNUM.tx = tex(new THREE.CanvasTexture(c)); LIFTNUM.tx.colorSpace = THREE.SRGBColorSpace; }
    function liftNum(text, dir = 0, call = '') {
      text = String(text); const key = text + '|' + dir + call; if (key === LIFTNUM.text) return; LIFTNUM.text = key;
      const x = LIFTNUM.x; x.fillStyle = '#080404'; x.fillRect(0, 0, 128, 64);
      x.fillStyle = '#ff3a1e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 46px Arial, Helvetica, sans-serif'; x.fillText(text, 78, 35);
      if (dir) { x.beginPath(); if (dir > 0) { x.moveTo(22, 44); x.lineTo(42, 44); x.lineTo(32, 20); } else { x.moveTo(22, 22); x.lineTo(42, 22); x.lineTo(32, 46); } x.closePath(); x.fill(); }
      LIFTNUM.tx.needsUpdate = true;
      liftRow(text, dir, call);                                              // (v35.0: and the row of floors in the car: b_worldh_hall.js)
      if (LIFTNUM.lit) { LIFTNUM.lit[0].visible = dir > 0; LIFTNUM.lit[1].visible = dir < 0; }      // (v35.0: the pressed floor's button in the car: 5 on the way up, G on the way down)
    }
    liftNum('3');

    /* the materials: a night look, each warmed a little by its own emissive as the service lights would */
    const mCorFloor = M({ map: wPic(wTiles(512, 512, 4, 4, [196, 186, 168], '#8a8070', 53001, 0.07, 6), 2.4, 2.4), roughness: 0.35, emissive: 0x0c0b09 });
    const mRoomFloor = M({ map: wPic(wTiles(512, 512, 4, 4, [204, 194, 178], '#9a8e7c', 53002, 0.06, 4), 1.6, 1.6), roughness: 0.4, emissive: 0x0c0b09 });
    const mCorWall = M({ ...wall53(0xd8cdb4, 2.0), roughness: 0.9, emissive: 0x0e0c08 });
    const mCorDado = M({ map: wPic(wPaint('#6e5440', 53004, 120, 0.02), 1.5, 1.5), roughness: 0.75, emissive: 0x080604 });
    const mCeil = M({ map: wPic(wHung(53005), 1.2, 1.2), roughness: 0.95, emissive: 0x101010 });
    const mDoorWood = M({ ...ven53(0x764e30, 1.0), roughness: 0.55, emissive: 0x0a0604 });
    const mFrame = M({ color: 0x4a3222, roughness: 0.6, emissive: 0x060403 });
    const mSkirt = M({ color: 0x3e2a1c, roughness: 0.6 });
    const mBrass = M({ color: 0xc8a050, roughness: 0.35, metalness: 0.8, emissive: 0x241a08 });
    const mSteel = M({ map: wPic(wBrushed(53007), 2.4, 3.2), roughness: 0.38, metalness: 0.65, emissive: 0x141414 });
    const mSteelDark = M({ color: 0x3a3c40, roughness: 0.45, metalness: 0.6 });
    /* (R20: the room key a card) a card lock's reader glass, and its small lamp as it waits (dim red: no light added, v9.4) */
    const mReader = M({ color: 0x08090b, roughness: 0.12, metalness: 0.3, emissive: 0x020203 });
    const LED53 = { idle: [0x1a0504, 0x3a0806], go: [0x0c3a18, 0x3cff78] };
    const mLedIdle = M({ color: LED53.idle[0], roughness: 0.3, emissive: LED53.idle[1] });
    const mFireDoor = M({ map: wPic(wPaint('#6f7d74', 53008, 90, 0.02), 1.0, 1.0), roughness: 0.6, metalness: 0.2, emissive: 0x060807 });
    const mRoomWall = M({ ...wall53(0xd9bea2, 2.0), roughness: 0.9, emissive: 0x0e0a06 });
    const mBedFrame = M({ ...ven53(0x6e482c, 1.0), roughness: 0.55, emissive: 0x080503 });
    const mSheet = M({ map: wPic(wSheet(53011), 1.2, 1.2), roughness: 0.92, emissive: 0x161614 });
    const mBlanket = M({ color: 0x7c2a28, roughness: 0.95, emissive: 0x0a0302 });
    const mCurtain = M({ map: wPic(wCurtain('#6a4630', 53012), 1.0, 2.0), roughness: 0.95, emissive: 0x080403, side: THREE.DoubleSide });
    const mSheer = M({ color: 0xe8e2d4, roughness: 0.9, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false });
    /* (R13: the window's glass reflected the scene's light as two soft bright blobs floating in the night sky outside; a
       pane at night shows the town through it with only a faint sheen: its reflections taken down to a sixth) */
    const mGlass = M({ color: 0x0c1420, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.28, depthWrite: false, envMapIntensity: 0.15 });
    const mAlu = M({ color: 0x9a9c98, roughness: 0.4, metalness: 0.6 });
    const mWhite = M({ color: 0xe8e6e0, roughness: 0.5, emissive: 0x101010 });
    const mPlastic = M({ color: 0xd6d4cc, roughness: 0.45 });
    const mBlueBottle = M({ color: 0x5a8ab8, roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false });
    const mTVBlack = M({ color: 0x0c0c0e, roughness: 0.3, metalness: 0.2 });
    /* (R49) a set that is off: its glass near black, the room's light lying across it in one soft diagonal band */
    const mTVGlass = M({ map: tex(done(THREE, (() => { const [c, x] = wCanvas(256, 144);
      x.fillStyle = '#050608'; x.fillRect(0, 0, 256, 144);
      const g = x.createLinearGradient(0, 0, 256, 144); g.addColorStop(0, 'rgba(255,236,214,0.0)'); g.addColorStop(0.3, 'rgba(255,236,214,0.05)');
      g.addColorStop(0.42, 'rgba(255,236,214,0.13)'); g.addColorStop(0.5, 'rgba(255,236,214,0.04)'); g.addColorStop(1, 'rgba(255,236,214,0.0)');
      x.fillStyle = g; x.fillRect(0, 0, 256, 144); return c; })(), false)), roughness: 0.12, metalness: 0.25 });
    const mLampShade = M({ color: 0xf0dcb0, roughness: 0.9, emissive: 0x806030, side: THREE.DoubleSide });
    /* (R46) 508's own shade: it glows only while its lamp is lit (worldLook reads r508Lamp), never in the dark room; its
       lamp is seen close in ending C's low shot, so it is turned in 48 facets, not 20 */
    const mLampShade508 = M({ color: 0xf0dcb0, roughness: 0.9, emissive: 0x806030, side: THREE.DoubleSide });
    /* (v35.0: 304's and 214's the same, each on only while its own lamp is; and what glows is a bulb seen through pleated cloth, not one flat colour: b_worldh_hall.js shadePic) */
    const SHADE53 = { r508: mLampShade508, r304: mLampShade, r214: M({ color: 0xf0dcb0, roughness: 0.9, emissive: 0x806030, side: THREE.DoubleSide }) }; for (const n in SHADE53) { SHADE53[n].emissiveMap = shadePic(); SHADE53[n].map = white53(); SHADE53[n].alphaTest = 0.5; SHADE53[n].emissive.setHex(0xfff0dc); }
    const mExit = B({ map: tex(done(THREE, wExit(), false)) });
    const mLiftNum = B({ map: LIFTNUM.tx });
    /* (v35.0, R240 to R242) THE CAR'S PANEL HAS ITS BUTTONS. Its seven were turned pieces standing on their edges in the wall (R50's peephole over again), thin dark lines on a black plate beside Desmond's face: a plate with no buttons. The same seven, at the same heights, face whoever rides: the bell, G and 1 to 5, each a cap in a
       raised ring on brushed steel, the car's load over them; the floor that was pressed glows. The plate itself stands as it stood */
    const PLATE = { w: 0.16, h: 0.5, y0: 0.9, n: ['', 'G', '1', '2', '3', '4', '5'] };
    const mPlate = M({ map: tex(done(THREE, (() => { const W = 256, H = 800, k = W / PLATE.w, [c, x] = wCanvas(W, H), r = rng(53021); x.fillStyle = 'rgb(146,148,152)'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 1500; i++) { const v = 118 + r() * 66; x.fillStyle = `rgba(${v},${v + 2},${v + 5},${0.10 + r() * 0.2})`; x.fillRect(r() * W, r() * H - 80, 1, 40 + r() * 200); }
      x.strokeStyle = 'rgba(30,32,36,0.55)'; x.lineWidth = 2; x.strokeRect(9, 9, W - 18, H - 18); x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 1; x.strokeRect(11.5, 11.5, W - 23, H - 23);
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#26282c'; x.font = 'bold 25px Arial, Helvetica, sans-serif'; x.fillText('10 PERSONS', W / 2, 60); x.font = '23px Arial, Helvetica, sans-serif'; x.fillText('750 KG', W / 2, 92);
      PLATE.n.forEach((t, i) => { const cy = H - (0.96 + i * 0.055 - PLATE.y0) * k, cx = W / 2, R = 0.0152 * k; const g = x.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.75); g.addColorStop(0, 'rgba(10,12,16,0.55)'); g.addColorStop(1, 'rgba(10,12,16,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, R * 1.75, 0, 7); x.fill();
        const f = x.createLinearGradient(0, cy - R, 0, cy + R); f.addColorStop(0, i ? '#f4f3ee' : '#f2cf5a'); f.addColorStop(1, i ? '#c9c8c4' : '#c79a2a'); x.fillStyle = f; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
        x.fillStyle = '#17181b'; if (t) { x.font = 'bold 34px Arial, Helvetica, sans-serif'; x.fillText(t, cx, cy + 2); return; }
        x.beginPath(); x.moveTo(cx - 13, cy + 8); x.quadraticCurveTo(cx - 8, cy + 3, cx - 8, cy - 4); x.arc(cx, cy - 4, 8, Math.PI, 0); x.quadraticCurveTo(cx + 8, cy + 3, cx + 13, cy + 8); x.closePath(); x.fill(); x.beginPath(); x.arc(cx, cy + 11, 3.2, 0, 7); x.fill(); });      // (the bell)
      return c; })(), false)), roughness: 0.42, metalness: 0.3, emissive: 0x1a1a1a });
    const litTex = tex(done(THREE, (() => { const [c, x] = wCanvas(128, 128), g = x.createRadialGradient(64, 64, 22, 64, 64, 62); g.addColorStop(0, 'rgba(255,150,40,0.10)'); g.addColorStop(0.24, 'rgba(255,168,60,0.35)'); g.addColorStop(0.34, 'rgba(255,196,96,1)'); g.addColorStop(0.44, 'rgba(255,196,96,1)'); g.addColorStop(0.56, 'rgba(255,140,40,0.30)'); g.addColorStop(1, 'rgba(255,120,20,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; })(), false));
    LIFTNUM.lit = [0, 1].map(() => { const m = B({ map: litTex, transparent: true, depthWrite: false }); m.visible = false; return m; });
    /* the panel on the car's side wall: `x` its face, `z` its middle, `s` the way it looks (-1: from the +x wall into the car) */
    function carPanel(x, z, s) {
      const q = (mat, d, y0, y1, h) => { const X = x + s * d; quadUV(mat, [X, y0, z + s * h], [X, y0, z - s * h], [X, y1, z - s * h], [X, y1, z + s * h]); };
      q(mPlate, 0.0006, PLATE.y0, PLATE.y0 + PLATE.h, PLATE.w / 2);
      PLATE.n.forEach((t, i) => latheX(mSteel, [[0.0182, 0], [0.0182, 0.0018], [0.0172, 0.0028], [0.0152, 0.0028], [0.0152, 0.0004]], x + s * 0.0008, 0.96 + i * 0.055, z, s, 24));
      q(LIFTNUM.lit[0], 0.0046, 0.96 + 6 * 0.055 - 0.029, 0.96 + 6 * 0.055 + 0.029, 0.029); q(LIFTNUM.lit[1], 0.0046, 0.96 + 0.055 - 0.029, 0.96 + 0.055 + 0.029, 0.029);
    }
    /* THE CAR'S LAMP is a lamp: a pane with its two tubes behind it, brighter along them and dimmer to its frame. It was one flat colour, a white hole in the ceiling */
    const mCarLamp = B({ map: tex(done(THREE, (() => { const N = 256, [c, x] = wCanvas(N, N), d = x.createImageData(N, N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = i / N, v = j / N, e = Math.min(u, 1 - u, v, 1 - v), tube = Math.exp(-(((u - 0.29) / 0.115) ** 2)) + Math.exp(-(((u - 0.71) / 0.115) ** 2)), end = Math.min(1, Math.min(v, 1 - v) / 0.16), k = Math.min(1, 0.60 + 0.44 * tube * (0.55 + 0.45 * end)) * (0.80 + 0.20 * Math.min(1, e / 0.10)), o = (j * N + i) * 4, fr = e < 0.022; d.data[o] = fr ? 122 : 255 * k; d.data[o + 1] = fr ? 122 : 250 * k; d.data[o + 2] = fr ? 118 : 238 * k; d.data[o + 3] = 255; } x.putImageData(d, 0, 0); return c; })(), false)) });
    const carLamp = (x, y, z) => quadUV(mCarLamp, [x - 0.45, y, z - 0.45], [x + 0.45, y, z - 0.45], [x + 0.45, y, z + 0.45], [x - 0.45, y, z + 0.45]);
    const mLobbyFloor = M({ map: wPic(wTiles(512, 512, 2, 2, [168, 160, 150], '#5a554e', 53014, 0.05, 40), 1.2, 1.2), roughness: 0.22, metalness: 0.05, emissive: 0x0c0b0a });
    const mLobbyWall = M({ ...wall53(0xe0d6c2, 2.0), roughness: 0.9, emissive: 0x100e0a });
    const mCounterWood = M({ ...ven53(0x724a2d, 1.2, true), roughness: 0.5, emissive: 0x080503 });
    const mCounterTop = M({ color: 0x2e2a26, roughness: 0.25, metalness: 0.1 });
    const mSofa = M({ map: wPic(wLeather('#4c3527', 53031), 0.5, 0.5), roughness: 0.55, metalness: 0.05, emissive: 0x060403 });
    const mSofaFoot = M({ color: 0x1e1812, roughness: 0.6 });
    const mTV = B({ map: tex(done(THREE, wTVPic(53017), false)) });
    const mFacade = M({ map: wPic(wWeather('#c6bda8', 53018), 3.0, 3.0), roughness: 0.9, emissive: 0x0a0908 });
    const mShopFace = M({ map: wPic(wWeather('#a8a090', 53019), 3.0, 3.0), roughness: 0.9, emissive: 0x080706 });
    const mShutter = M({ map: wPic(wShutter([150, 150, 146], 53020), 1.0, 1.0), roughness: 0.6, metalness: 0.3 });
    const mPave = M({ map: wPic(wTiles(256, 256, 4, 4, [128, 124, 116], '#4c4a46', 53021, 0.1, 8), 1.0, 1.0), roughness: 0.85 });
    const mAsphalt = M({ map: wPic(wTar(53022), 3.0, 3.0), roughness: 0.92 });
    const mKerb = M({ color: 0x8a8880, roughness: 0.85 });
    /* (R10) the hotel's kerb painted red and white, a metre each, worn (Thai kerbs where no one may stop) */
    const mKerbRW = M({ map: wPic(wKerb(53077), 4.0, 0.3), roughness: 0.8 });
    const mPole = M({ color: 0x6e6c66, roughness: 0.8 });
    const mWire = M({ color: 0x141414, roughness: 0.8 });
    const mTown = M({ map: tex(done(THREE, wTownWins(53023), true)), roughness: 0.9, emissive: 0x000000 });
    const mTownLit = B({ map: tex(done(THREE, wTownWins(53024), true)), color: 0x6a6258 });
    const mFaceLit = B({ map: tex(done(THREE, wFaceWin(53302), true)), color: 0x8a7a66 });
    const mChedi = B({ color: 0xf0e0b8 });
    const mChediGold = B({ color: 0xffd070 });
    const mNight = B({ color: 0x0a0d16 });
    const mMart = B({ color: 0xf4f6f0 });
    const mMartIn = B({ color: 0xd8dcd0 });
    const mLine = B({ color: 0xaa9c70 });
    /* the street and the town are painted darker than the inside (the scene's light is one for the whole chapter, and the
       inside's look is the one it is set for: a film set painted at half the brightness wanted, CLAUDE.md) */
    for (const m of [mFacade, mShopFace, mShutter, mPave, mAsphalt, mKerb, mKerbRW, mPole]) m.color.multiplyScalar(0.55);

    /* ---------------------------------------------- THE GEOMETRY'S HELPERS (episode 5 chapter 2's own, copied as they stand) */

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
    /* a mesh switched by a look (a lit tube, a lit window): shown and hidden with it */
    const looked = [];

    /* ---------------------------------------------- the groups, each place's own (the world's tick draws each only while the
       lens stands in it: worldTick) */
    const g3 = new THREE.Group(); g3.name = 'the third floor'; world.add(g3);
    const g5 = new THREE.Group(); g5.name = 'the fifth floor'; world.add(g5);
    const gL = new THREE.Group(); gL.name = 'the street and the lobby'; world.add(gL);
    const g2 = new THREE.Group(); g2.name = 'room 214'; world.add(g2);
    const sideOf = (x) => (x > 100 ? g2 : g3);
    const groupAt = (x, z) => (x > 100 ? g2 : z > 30 ? gL : z < -30 ? g5 : g3);
    const things = {};
    /* (v35.0) WHAT THE NEW DRESSING KEEPS (b_worldh_hall.js, b_worldr_rooms.js, b_worlds_street.js, b_worldl_light.js are functions, called from here on before their own parts have run): whose keys are out, the hall's round lamps by whose light they are (at x, z off its middle), the lamps' panes, the fifth floor's one window, the hall's
       lamps in its glass, the marigolds, the monks, the traced light's volumes */
    const KEYS53 = { gone: [508, 301, 302, 303, 304, 306, 307, 202, 205, 209, 212, 403, 406, 104], look: {} };
    const HALLDOWN = { door: [[0.5, -1.0], [-2.2, -2.0], [-0.9, 1.35], [3.7, 0.4], [-3.9, 0.7]], lift: [[-0.5, -6.0], [-1.55, -7.9], [1.55, -7.9]], sofa: [[2.5, -6.8], [1.2, -4.0], [3.9, -2.4]], desk: [[-3.62, -2.7], [-3.62, -5.3]] };
    const HALLPANE = {}, WIN508 = { lit: null }, GLASS53 = { q: null, m: null }, FLOOD53 = { m: null }, PETAL53 = { q: null }, ALMS53 = { g: null, L: [], t: 0, day: null }, RLNODE = {}, RLVOL = {};
    /* a model at a place, its collision a stand-in box from the floor (w along its own x, d along its own z) that stays
       whether the model has landed or not */
    function place(name, key, x, y, z, ry, o = {}) {
      const g = stand(key, x, y, z, ry, Object.assign({ parent: o.parent || groupAt(x, z) }, o));
      g.name = name; things[name] = g;
      if (o.solid) { const [w, d, h] = o.solid; things[name + 'Solid'] = solidBox(w, h || 1.2, d, x, (h || 1.2) / 2, z, ry); }
      return g;
    }

    /* ================================================================ A DOOR'S LEAF (teak veneer, its brass number at eye
       height, a lever handle, the peephole), built in its pivot's frame: the hinge at the origin, the leaf running along +z,
       its corridor face toward -x (`side` 1, a door in the right-hand wall) or +x (-1, the left). Static leaves are merged
       with their floor; the doors the story opens are their own groups on pivots */
    const plateMats = new Map();
    function plateMat(no) { let m = plateMats.get(no); if (!m) { { const pt = tex(done(THREE, wPlate(String(no), 53100 + no), false)); m = M({ map: pt, roughness: 0.46, metalness: 0.15, emissive: 0xffffff, emissiveMap: pt, emissiveIntensity: 0.045, alphaTest: 0.5, side: THREE.DoubleSide }); }      /* (its own picture faintly its own light: a number is read in a corridor whose tubes are out) */ plateMats.set(no, m); } return m; }
    /* (R20) THE CARD LOCK on a room door's corridor face, as a real hotel's is: a brushed plate round the lever's root, the
       reader's dark glass above the lever, the reader's small lamp over the glass (dim until a card is read: a door the story
       opens has a lamp of its own, `led`, turned green by WORLD.doorLed). Its measures, shared with WORLD.doorReader so a
       film holds a card to the glass drawn here: along the leaf `back` from its latch edge; the plate `ph` tall about `py`,
       `pw` wide, `pt` thick; the glass `gh` by `gw` about `gy`; the lamp at `ly` */
    const LOCK53 = { back: 0.08, py: 1.04, ph: 0.30, pw: 0.066, pt: 0.009, gy: 1.115, gh: 0.085, gw: 0.05, ly: 1.18, leafT: 0.045 };
    function leafAt(side, no, x, z, led) {
      const w = DOOR_W - 0.012, h = DOOR_H - 0.008, t = 0.045, fx = -side * (t / 2 + 0.001);
      rbox(mDoorWood, x, h / 2, z + w / 2, t, h, w, 0.006);
      /* (two shallow panels on each face, a darker line round each) */
      for (const s of [-1, 1]) {
        boxW(mFrame, x + s * (t / 2 + 0.0015), 1.55, z + w / 2, 0.003, 0.012, w - 0.22, s > 0 ? 4 : 8);
        boxW(mFrame, x + s * (t / 2 + 0.0015), 0.92, z + w / 2, 0.003, 0.012, w - 0.22, s > 0 ? 4 : 8);
      }
      /* the number, the peephole, the lever on the corridor side; the lever inside too */
      const pz = z + w / 2, px = x + fx - side * 0.002;
      /* (v35.0: the number on the leaf itself on the two doors the story stands before; the others have theirs on the wall beside them: both on every door read double) */
      if (no === 304 || no === 508) { const pm = plateMat(no); if (side < 0) { const pp = px - side * 0.0035; quadUV(pm, [pp, 1.60, pz + 0.1], [pp, 1.60, pz - 0.1], [pp, 1.70, pz - 0.1], [pp, 1.70, pz + 0.1]); rbox(mBrass, px - side * 0.0005, 1.65, pz, 0.006, 0.104, 0.204, 0.002); }
                 else { const pp = px - side * 0.0035; quadUV(pm, [pp, 1.60, pz - 0.1], [pp, 1.60, pz + 0.1], [pp, 1.70, pz + 0.1], [pp, 1.70, pz - 0.1]); rbox(mBrass, px - side * 0.0005, 1.65, pz, 0.006, 0.104, 0.204, 0.002); } }      // (v35.0: every number had been laid with its face to the wood and was never seen by anybody: turned to the corridor)
      /* (R50, Chad, 12 Dec 2026: "Why is the doorhole mounted like that for every room? It does not make sense": it was a brass
         cylinder standing UP out of the face, its round end to the ceiling, a peg. A real door viewer goes THROUGH the door:
         on the corridor face a low brass rim round a small dark lens, flush with the face; on the room face its eyepiece, a
         wider cap a centimetre proud with the lens in it; both on one line through the leaf at the same height) */
      { const fo = x - side * (t / 2), fi = x + side * (t / 2);
        latheX(mBrass, [[0.0135, 0], [0.0135, 0.0018], [0.0105, 0.0042], [0.0062, 0.0048]], fo, 1.42, pz, -side, 18);
        latheX(mReader, [[0.0062, 0.0047], [0.0001, 0.0049]], fo, 1.42, pz, -side, 18);
        latheX(mBrass, [[0.0165, 0], [0.0165, 0.007], [0.0135, 0.0105], [0.0075, 0.0112]], fi, 1.42, pz, side, 18);
        latheX(mReader, [[0.0075, 0.0111], [0.0001, 0.0114]], fi, 1.42, pz, side, 18); }
      for (const s of [-1, 1]) { const lx = x + s * (t / 2 + 0.03);
        bar(mBrass, [x + s * (t / 2), 1.0, z + w - 0.08], [lx, 1.0, z + w - 0.08], 0.009, 8);
        bar(mBrass, [lx, 1.0, z + w - 0.08], [lx, 1.0, z + w - 0.2], 0.009, 8); }
      { const L = LOCK53, fz = x - side * (t / 2), cz = z + w - L.back;
        rbox(mSteel, fz - side * L.pt / 2, L.py, cz, L.pt, L.ph, L.pw, 0.003);
        rbox(mReader, fz - side * (L.pt + 0.0006), L.gy, cz, 0.0012, L.gh, L.gw, 0.0005);
        rbox(led || mLedIdle, fz - side * (L.pt + 0.0008), L.ly, cz, 0.0016, 0.008, 0.008, 0.0007); }
    }
    /* the architrave round an opening on one face of a wall along z (at x `fx`, `f` the way that face looks: 1 +x, -1 -x) */
    function archZ(fx, f, z0, z1, h) {
      const t = 0.022, xx = fx + f * t / 2;
      boxW(mFrame, xx, h / 2, z0 - 0.035, t, h, 0.07, 63); boxW(mFrame, xx, h / 2, z1 + 0.035, t, h, 0.07, 63);
      boxW(mFrame, xx, h + 0.035, (z0 + z1) / 2, t, 0.07, z1 - z0 + 0.14, 63);
    }
    function archX(fz, f, x0, x1, h, mat = mFrame) {
      const t = 0.022, zz = fz + f * t / 2;
      boxW(mat, x0 - 0.035, h / 2, zz, 0.07, h, t, 63); boxW(mat, x1 + 0.035, h / 2, zz, 0.07, h, t, 63);
      boxW(mat, (x0 + x1) / 2, h + 0.035, zz, x1 - x0 + 0.14, 0.07, t, 63);
    }

    /* ================================================================ A FLOOR (the plan's 3 and 13: real hotels' floors are
       the same, so one kit for the third and the fifth): its corridor, its doors, its lift, its tubes. `P` the floor's
       origin; `no(i, side)` each door's number; `opens` the doors the story opens (their own pivots) */
    const FLOORS = {};
    function floorKit(F, P, G, opens) {
      const X = P.x, Z = P.z, H = COR.h, wd = COR.wall, zl = Z + COR.zl, ze = Z + COR.ze;
      const R = { F, P, G, tubes: [], doors: {}, lift: null };
      floor(mCorFloor, X + COR.x0, ze, X + COR.x1, zl, 0);
      ceilQ(mCeil, X + COR.x0, ze, X + COR.x1, zl, H);
      /* the side walls: a brown dado to 1.0, cream above; each room's door in its opening (odd numbers on the left, even on
         the right, from the lift down: x01 nearest it); a solid in every opening the story never opens */
      const ops = BAYS.map((b, i) => ({ a0: Z + doorZ(i) - DOOR_W / 2, a1: Z + doorZ(i) + DOOR_W / 2, y0: 0, y1: DOOR_H }));
      for (const side of [-1, 1]) {
        const mid = side < 0 ? X + COR.x0 - wd / 2 : X + COR.x1 + wd / 2, sides = side < 0 ? 1 : 2, face = side < 0 ? X + COR.x0 : X + COR.x1;
        wallRun(mCorDado, 'z', mid, wd, ze, zl, 0, 1.0, ops, { sides });
        wallRun(mCorWall, 'z', mid, wd, ze, zl, 1.0, H, ops, { sides, solid: false });
        /* the dado's rail and the skirting, between the doors. (R18, his phone picture: a dark bar straight across 304's open
           doorway at waist height. The doors' openings were walked in the order of the bays, from the lift DOWN the corridor,
           while this walk goes UP it from the far end: the first door's gap ran the rail from the far end to the door nearest
           the lift, and the end ran it back again, so the rail and the skirting crossed EVERY door, twice over most of the
           corridor, in the same place. wallRun sorts its openings; this walk now does too) */
        let at = ze;
        for (const op of ops.slice().sort((p, q) => p.a0 - q.a0).concat([{ a0: zl, a1: zl }])) {
          if (op.a0 - at > 0.05) { boxW(mFrame, face - side * 0.012, 1.0, (at + op.a0) / 2, 0.024, 0.035, op.a0 - at, side < 0 ? 4 | 16 : 8 | 16);
                                   boxW(mSkirt, face - side * 0.008, 0.05, (at + op.a0) / 2, 0.016, 0.1, op.a0 - at, side < 0 ? 4 | 16 : 8 | 16); }
          at = op.a1; }
        BAYS.forEach((b, i) => {
          const no = F * 100 + 2 * i + (side < 0 ? 1 : 2), zc = Z + doorZ(i), key = String(no);
          archZ(face, -side, zc - DOOR_W / 2, zc + DOOR_W / 2, DOOR_H);
          /* (v35.0: the frame's lining through the wall's thickness: it was the corridor's own paint, cream to the ceiling and brown below, and beside a shut leaf it stood as a hairline of light that ended halfway) */
          boxW(mFrame, mid, DOOR_H / 2, zc - DOOR_W / 2 + 0.001, wd, DOOR_H, 0.002, 1); boxW(mFrame, mid, DOOR_H / 2, zc + DOOR_W / 2 - 0.001, wd, DOOR_H, 0.002, 2); boxW(mFrame, mid, DOOR_H - 0.001, zc, wd, 0.002, DOOR_W, 32);
          /* (R14, photographed on a phone: the wall's own thickness under every door had no floor, the sky's colour showing in
             a strip at its foot, 12 cm across under an open door (304's, looked down at from inside it) and 7 in front of a
             shut one: a threshold of the frame's wood laid across it, 4 mm proud of both floors (v19.3: never a plane with
             another) and a centimetre onto each) */
          { const xa = side > 0 ? X + COR.x1 - 0.01 : X + COR.x0 - wd - 0.01, xb = side > 0 ? X + COR.x1 + wd + 0.01 : X + COR.x0 + 0.01;
            boxW(mFrame, (xa + xb) / 2, 0.002, zc, xb - xa, 0.004, DOOR_W, 16); }
          /* (v35.0: the number once more on the wall beside its door, on the lift's side: an open leaf swings in and takes its own with it, and whoever comes down the corridor reads it before he is at the door) */
          { const pm = plateMat(no), xp = face - side * 0.0075, z0 = zc + 0.505, z1 = zc + 0.745; if (side > 0) quadUV(pm, [xp, 1.54, z0], [xp, 1.54, z1], [xp, 1.66, z1], [xp, 1.66, z0]); else quadUV(pm, [xp, 1.54, z1], [xp, 1.54, z0], [xp, 1.66, z0], [xp, 1.66, z1]); rbox(mBrass, face - side * 0.0035, 1.60, zc + 0.625, 0.007, 0.124, 0.244, 0.002); }
          /* the leaf recessed to the room's side of the wall; a door the story opens hangs on its own pivot */
          const lx = side > 0 ? X + COR.x1 + wd - 0.03 : X + COR.x0 - wd + 0.03;
          if (opens.includes(no)) {
            const piv = new THREE.Group(); piv.position.set(lx, 0, zc - DOOR_W / 2 + 0.006); G.add(piv);
            const sol = solidBox(wd, 2.2, DOOR_W, mid, 1.1, zc);
            /* (R14, the clip scan's "things he can walk into": the leaf open against the room's wall had no solid, so he
               walked through it into the corner behind it, the lens inside the door: its own solid once it stands open,
               along where it stands (95 degrees in from its hinge), taken away while it is not) */
            const pz = zc - DOOR_W / 2 + 0.006, leafSol = solidBox(DOOR_W - 0.01, 2.2, 0.1, lx + side * 0.442, -5, pz - 0.039);
            const led = M({ color: LED53.idle[0], roughness: 0.3, emissive: LED53.idle[1] });   // (R20: its own lamp)
            { const xs = lx - side * 0.0315, z0 = zc - DOOR_W / 2, z1 = zc + DOOR_W / 2; for (const [a, b] of [[z0, z0 + 0.016], [z1 - 0.016, z1]]) rbox(mFrame, xs, DOOR_H / 2, (a + b) / 2, 0.014, DOOR_H, b - a, 0.002); rbox(mFrame, xs, DOOR_H - 0.009, zc, 0.014, 0.018, DOOR_W, 0.002); }      // (v35.0: the frame's stops the leaf shuts against: without them a hairline of the corridor ran down beside it, bright to half its height, where the dark dado begins)
            apart(piv, () => { leafAt(side, no, 0, 0, led); leafInside(side, no); });         // (what is batched so far is the floor's, never the door's)
            /* (R20) the reader's glass, where a card is held to it, with the door shut: leafAt's own numbers */
            const reader = new THREE.Vector3(lx - side * (LOCK53.leafT / 2 + LOCK53.pt + 0.0012), LOCK53.gy, pz + (DOOR_W - 0.012) - LOCK53.back);
            R.doors[key] = { piv, sol, leafSol, side, mid, zc, k: 0, led, ledOn: false, reader };
          } else { leafAt(side, no, lx, zc - DOOR_W / 2 + 0.006); solidBox(wd, 2.2, DOOR_W, mid, 1.1, zc); }
        });
      }
      /* THE FAR END (z ze): the fire stairs' door (grey-green steel, its push bar), the green sign over it */
      wallRun(mCorDado, 'x', ze - wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 0, 1.0, [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }], { sides: 1 });
      wallRun(mCorWall, 'x', ze - wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 1.0, H, [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }], { sides: 1, solid: false });
      rbox(mFireDoor, X, DOOR_H / 2, ze - 0.03, 0.89, DOOR_H - 0.01, 0.05, 0.006);
      bar(mSteel, [X - 0.36, 1.0, ze + 0.02], [X + 0.32, 1.0, ze + 0.02], 0.018, 10);
      for (const s of [-1, 1]) bar(mSteel, [X + s * 0.34, 1.0, ze + 0.02], [X + s * 0.34, 1.0, ze - 0.005], 0.012, 8);
      archX(ze, 1, X - 0.45, X + 0.45, DOOR_H, mSteelDark);
      solidBox(0.9, 2.2, wd, X, 1.1, ze - wd / 2);
      quadUV(mExit, [X - 0.22, 2.24, ze + 0.012], [X + 0.22, 2.24, ze + 0.012], [X + 0.22, 2.4, ze + 0.012], [X - 0.22, 2.4, ze + 0.012]);
      rbox(mWhite, X, 2.32, ze + 0.005, 0.47, 0.19, 0.012, 0.004);
      /* THE LIFT'S END (z zl): its opening in a brushed steel surround, the two doors that part from the middle, the floor's
         number over them, the call buttons on the right; the car behind */
      const LO = [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }];
      /* (its -z face the corridor's paint, its +z face the car's steel: wallRun draws face 1 (+z) in its first material) */
      wallRun(mSteel, 'x', zl + wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 0, 1.0, LO, { sides: 3, mat2: mCorDado });
      wallRun(mSteel, 'x', zl + wd / 2, wd, X + COR.x0 - wd, X + COR.x1 + wd, 1.0, H, LO, { sides: 3, mat2: mCorWall, solid: false });
      archX(zl, -1, X - 0.45, X + 0.45, DOOR_H, mSteel);
      archX(zl + wd, 1, X - 0.45, X + 0.45, DOOR_H, mSteel);
      /* (R10: the number 3 mm off its dark bezel's face: it lay in the bezel's own plane) */
      quadUV(mLiftNum, [X + 0.16, 2.2, zl - 0.033], [X - 0.16, 2.2, zl - 0.033], [X - 0.16, 2.36, zl - 0.033], [X + 0.16, 2.36, zl - 0.033]);
      rbox(mSteelDark, X, 2.28, zl - 0.02, 0.38, 0.22, 0.02, 0.004);
      rbox(mSteel, X + 0.66, 1.12, zl - 0.012, 0.1, 0.22, 0.016, 0.003);
      const btn = B({ color: 0x504a40 });
      /* (v35.0: the same two, turned to whoever waits: they lay on their backs in the wall. A ring round each, and which way it calls) */
      for (const y of [1.06, 1.18]) { const face = (mat, prof, n) => { const g = new THREE.LatheGeometry(prof.map(([rr, yy]) => new THREE.Vector2(Math.max(1e-4, rr), yy)), n); _rq.setFromAxisAngle(_rv.set(1, 0, 0), -Math.PI / 2); _rm.compose(_rv.set(X + 0.66, y, zl - 0.0205), _rq, _rs); geo(mat, g, _rm); };
        face(btn, [[0.018, 0], [0.018, 0.003], [0.0, 0.004]], 24); face(mSteelDark, [[0.0225, 0], [0.0225, 0.004], [0.0185, 0.004], [0.0185, 0]], 24);
        const up = y > 1.1 ? 1 : -1, zz = zl - 0.0250, a = [X + 0.66 + up * 0.0085, y - up * 0.0055, zz], b = [X + 0.66 - up * 0.0085, y - up * 0.0055, zz], c = [X + 0.66, y + up * 0.0085, zz]; quadUV(mWhite, a, b, c, c); }
      /* the car: brushed steel all round, a dark stone floor, a handrail at the back, its panel and its own number, its
         ceiling's light and the little fan's grille */
      const cz0 = Z + CAR.z0, cz1 = Z + CAR.z1;
      floor(mSteelDark, X + CAR.x0, cz0, X + CAR.x1, cz1, 0.002);
      /* (R14: and the lift's doorway the same, the wall's thickness between the corridor's tiles and the car's floor: its
         doors' sill, brushed steel, 4 mm proud) */
      boxW(mSteel, X, 0.002, zl + wd / 2, 0.92, 0.004, wd + 0.02, 16);
      ceilQ(mSteel, X + CAR.x0, cz0, X + CAR.x1, cz1, CAR.h);
      vquadX(mSteel, X + CAR.x0, cz0, cz1, 0, CAR.h, 1); vquadX(mSteel, X + CAR.x1, cz0, cz1, 0, CAR.h, -1); vquadZ(mSteel, cz1, X + CAR.x0, X + CAR.x1, 0, CAR.h, -1);
      solidXZ(X + CAR.x0 - 0.1, cz0, X + CAR.x0, cz1); solidXZ(X + CAR.x1, cz0, X + CAR.x1 + 0.1, cz1); solidXZ(X + CAR.x0 - 0.1, cz1, X + CAR.x1 + 0.1, cz1 + 0.1);
      bar(mSteel, [X + CAR.x0 + 0.12, 0.92, cz1 - 0.05], [X + CAR.x1 - 0.12, 0.92, cz1 - 0.05], 0.016, 10);
      for (const s of [-1, 1]) bar(mSteel, [X + s * (CAR.x1 - 0.12), 0.92, cz1 - 0.05], [X + s * (CAR.x1 - 0.12), 0.92, cz1 - 0.002], 0.012, 8);
      rbox(mSteelDark, X + CAR.x1 - 0.008, 1.15, cz0 + 0.35, 0.012, 0.5, 0.16, 0.004);
      carPanel(X + CAR.x1 - 0.014, cz0 + 0.35, -1);
      /* (R10, "in the lift, the floor number display is clipped": at 2.12 to 2.24 m, 1 cm off the wall, its lower half lay
         behind the doorway frame's top bar (archX: 2.10 to 2.17 m, standing 2.2 cm off the wall); raised clear of it on a
         dark bezel of its own, 4 cm under the car's ceiling) */
      carDress(X, zl + wd, 1, 1);                                      // (v35.0: its laminate, its rails, its worn floor, its tired lamp and, where the red figure was, the row of floors with its own lit: b_worldh_hall.js)
      const carLight = B({ color: 0xfff6e8 }); boxW(carLight, X, CAR.h - 0.01, (cz0 + cz1) / 2, 0.9, 0.012, 0.9, 32); carLamp(X, CAR.h - 0.0175, (cz0 + cz1) / 2);
      /* the doors: two brushed leaves on their own groups, sliding into the wall's pocket (liftDoors) */
      const doorsG = new THREE.Group(); G.add(doorsG);
      const lL = new THREE.Group(), lR = new THREE.Group(); doorsG.add(lL, lR);
      for (const [g, s] of [[lL, -1], [lR, 1]]) { apart(g, () => rbox(mSteel, X + s * 0.225, DOOR_H / 2, zl + wd / 2, 0.45, DOOR_H - 0.01, 0.03, 0.004)); g.userData.s = s; }
      const lsol = solidBox(0.9, 2.2, 0.06, X, 1.1, zl + wd / 2);
      R.lift = { lL, lR, sol: lsol, k: -1, btn };
      /* THE WATER DISPENSER by the lift (white, its blue bottle upside down on top) */
      { const wx = X + COR.x0 + 0.2, wz = zl - 0.3;
        rbox(mPlastic, wx, 0.5, wz, 0.3, 1.0, 0.3, 0.02); rbox(mSteelDark, wx, 0.72, wz - 0.152, 0.16, 0.12, 0.01, 0.003);
        lathe(mBlueBottle, [[0.04, 0], [0.13, 0.06], [0.135, 0.3], [0.1, 0.38], [0.0, 0.4]], wx, 1.0, wz, 18);
        solidBox(0.34, 1.2, 0.34, wx, 0.6, wz); }
      /* THE TUBES down its middle, each its own light: the tube, its holder, the painted pools it throws on the floor and the
         walls (tubeK: the rushes put them out one after another toward him) */
      for (let i = 0; i < 8; i++) {
        const tz = zl - 1.4 - i * 2.4, mt = B({ color: 0xeef4ff });
        boxW(mWhite, X, H - 0.025, tz, 0.11, 0.03, 1.26, 1 | 2 | 4 | 8 | 32);
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.2, 10), mt); tube.rotation.x = Math.PI / 2; tube.position.set(X, H - 0.06, tz); G.add(tube); owned.push(tube.geometry);
        /* (R37: at 4 mm it lay in the plane of every door's sill (their tops at 4 mm) and the lift's: the coplanar scan's
           FIGHTS, 14 sills and the lift's; at 6 mm, as the rooms' patches) */
        const pf = pool(X, 0.006, tz, 2.2, 2.9, 0xdfe8ff, 0.2, { parent: G, map: rectTex });
        const pw1 = pool(X + COR.x0 + 0.006, 1.6, tz, 2.6, 1.8, 0xdfe8ff, 0.1, { parent: G, ry: Math.PI / 2, rx: 0, map: rectTex });
        const pw2 = pool(X + COR.x1 - 0.006, 1.6, tz, 2.6, 1.8, 0xdfe8ff, 0.1, { parent: G, ry: -Math.PI / 2, rx: 0, map: rectTex });
        const pc = pool(X, H - 0.004, tz, 1.4, 2.4, 0xf4f8ff, 0.16, { parent: G, rx: Math.PI / 2 });
        R.tubes.push({ mt, pools: [pf, pw1, pw2, pc], z: tz, k: 1 });
      }
      floorDress(F, X, Z, H);                                          // (b_worldr_rooms.js: what a real floor has on its walls and under its ceiling)
      flush(G);
      FLOORS[F] = R;
      return R;
    }

    /* the doors the story opens: `k` 0 shut, 1 wide (95 degrees into the room); its solid gone once it is open */
    /* (R20) a door's card lamp: green as a card is read (`on`), else dim red; and where its reader's glass is (door shut) */
    function doorLed(F, no, on) {
      const R = FLOORS[F], D = R && R.doors[String(no)]; if (!D || !D.led || D.ledOn === !!on) return;
      D.ledOn = !!on; const c = on ? LED53.go : LED53.idle; D.led.color.setHex(c[0]); D.led.emissive.setHex(c[1]);
    }
    function doorReader(F, no) { const R = FLOORS[F], D = R && R.doors[String(no)]; return D ? D.reader.clone() : null; }
    function doorOpen(F, no, k) {
      const R = FLOORS[F], D = R && R.doors[String(no)]; if (!D) return;
      D.k = k; D.piv.rotation.y = D.side * k * 95 * DEG;
      D.sol.position.y = k > 0.08 ? -5 : 1.1;
      if (typeof reblock === 'function') reblock(D.sol, k > 0.08);
      if (D.leafSol) { D.leafSol.position.y = k > 0.95 ? 1.1 : -5; if (typeof reblock === 'function') reblock(D.leafSol, !(k > 0.95)); }
    }
    /* a lift's doors on a floor (3, 5, or 'L' the lobby): `k` 0 shut, 1 open, each leaf 0.44 m into the wall */
    function liftDoors(F, k) {
      const R = FLOORS[F]; if (!R || !R.lift) return;
      const L = R.lift; k = c01(k); if (Math.abs(k - L.k) < 1e-4) return; L.k = k;
      for (const g of [L.lL, L.lR]) g.position.x = g.userData.s * 0.44 * k;
      L.sol.position.y = k > 0.6 ? -5 : 1.1;
      if (typeof reblock === 'function') reblock(L.sol, k > 0.6);
    }
    /* the call button lit (pressed) on a floor */
    function liftCall(F, on) { const R = FLOORS[F]; if (R && R.lift) R.lift.btn.color.setHex(on ? 0xffc860 : 0x504a40); }
    /* a tube's light (0 out, 1 on), its pools with it */
    function tubeK(F, i, k) {
      const R = FLOORS[F], T = R && R.tubes[i]; if (!T) return;
      k = Math.max(0, Math.min(1.4, k)); if (Math.abs(k - T.k) < 1e-3) return; T.k = k;
      const v = 0.022 + 1.18 * Math.pow(Math.min(1, k), 1.25); T.mt.color.setRGB(0.93 * v, 0.96 * v, 1.0 * v);      /* (v35.0: a tube that is out is a grey glass stick, no lamp: it had kept an eighth of its light, and stood there lit in a dark corridor) */
      for (const p of T.pools) { p.m.opacity = p.o0 * k; p.q.visible = k > 0.01; }
    }
    function tubesAll(F, k) { const R = FLOORS[F]; if (R) for (let i = 0; i < R.tubes.length; i++) tubeK(F, i, k); }

    /* ================================================================ A ROOM (304 his, 508 Desmond's, 214 the one they change
       to: the same twin room, as a hotel's rooms are), behind the right-hand door of bay `bi`, in the floor's frame `P`:
       the bathroom in the corner by the entry; two narrow beds with their heads to the far side wall, the lamp between them;
       the desk and the television along the near side; the window in the far wall with its curtains (a gap between them),
       the air conditioner above it. `o.lamp` its lamp lit; `o.look` the name its painted light answers to */
    const ROOMS = {};
    function roomKit(name, P, bi, G, o = {}) {
      const X = P.x, Z = P.z, H = COR.h, x0 = X + RIN.x0, x1 = X + RIN.x1, zt = Z + BAYS[bi][0] - 0.06, zb = Z + BAYS[bi][1] + 0.06;
      const R = { name, P, bi, x0, x1, zt, zb, curtains: [], look: o.look || name };
      floor(mRoomFloor, x0, zb, x1, zt, 0);
      ceilQ(mCeil, x0, zb, x1, zt, H);
      /* the walls' room faces (the corridor's wall holds its own solid; the rest are solid here): the door's wall with its
         opening, the far wall with the window's, the two side walls */
      const dz = Z + doorZ(bi);
      wallRun(mRoomWall, 'z', X + COR.x1 + COR.wall / 2, COR.wall, zb, zt, 0, H, [{ a0: dz - DOOR_W / 2, a1: dz + DOOR_W / 2, y0: 0, y1: DOOR_H }], { sides: 1, solid: false, reveals: false, caps: false });
      archZ(x0, 1, dz - DOOR_W / 2, dz + DOOR_W / 2, DOOR_H);
      const win = { a0: zb + 0.75, a1: zt - 0.75, y0: 0.85, y1: 2.2 };
      wallRun(mRoomWall, 'z', x1 + 0.06, 0.12, zb, zt, 0, H, [win], { sides: 2 });
      wallRun(mRoomWall, 'x', zt + 0.06, 0.12, x0, x1, 0, H, [], { sides: 2 });
      wallRun(mRoomWall, 'x', zb - 0.06, 0.12, x0, x1, 0, H, [], { sides: 1 });
      boxW(mSkirt, (x0 + x1) / 2, 0.04, zt - 0.006, x1 - x0, 0.08, 0.012, 2 | 16); boxW(mSkirt, (x0 + x1) / 2, 0.04, zb + 0.006, x1 - x0, 0.08, 0.012, 1 | 16);
      /* THE WINDOW: an aluminium frame, two panes, the sill; its glass; the curtains (lifted by curtainsAt), their rail */
      const wz0 = win.a0, wz1 = win.a1, wx = x1 - 0.02;
      vquadX(mGlass, wx, wz0, wz1, win.y0, win.y1, -1);
      for (const zz of [wz0 + 0.02, (wz0 + wz1) / 2, wz1 - 0.02]) boxW(mAlu, wx, (win.y0 + win.y1) / 2, zz, 0.05, win.y1 - win.y0, 0.04, 63);
      for (const yy of [win.y0 + 0.02, win.y1 - 0.02]) boxW(mAlu, wx, yy, (wz0 + wz1) / 2, 0.05, 0.04, wz1 - wz0, 63);
      boxW(mWhite, x1 - 0.08, win.y0 - 0.02, (wz0 + wz1) / 2, 0.16, 0.04, wz1 - wz0 + 0.2, 63);
      /* (R14, the first picture of play: the right-hand curtain's top went up into the air conditioner and the sill came out
         through both curtains, each hung 13 cm off the wall where the sill stands 16 cm out and the unit 32: the rail, the
         curtains and the sheer now hang in front of both, the unit 6 cm slimmer (a split unit's own depth)) */
      bar(mAlu, [x1 - 0.32, 2.36, wz0 - 0.35], [x1 - 0.32, 2.36, wz1 + 0.35], 0.012, 8);
      /* (and he stops in front of them, as at a real window: hung out there, the clip scan's "things he can walk into" had the
         right-hand curtain, reached between the bed and the desk) */
      solidXZ(x1 - 0.4, wz0 - 0.62, x1, wz1 + 0.62, 1.2);
      /* THE AIR CONDITIONER over the window's right-hand end (its face its grille), its rattle the room's own bed */
      airUnit(x1, 2.3, zt - 0.55, -1, 0.8);                            // (v35.0: an indoor unit's long white shell: it had an outdoor one's round fan for a face)
      /* THE BATHROOM in the corner by the entry (its door shut, white, a frame): two walls and their solid */
      const bx1 = x0 + 1.3, bz0 = zt - 1.6;   // (1.3 by 1.6: the way from the entry past the beds' feet stays a body wide, measured on the solids)
      wallRun(mRoomWall, 'z', bx1 + 0.05, 0.1, bz0, zt, 0, H, [], { sides: 1 });
      wallRun(mRoomWall, 'x', bz0 - 0.05, 0.1, x0, bx1 + 0.1, 0, H, [{ a0: x0 + 0.32, a1: x0 + 0.98, y0: 0, y1: 2.05 }], { sides: 2, ends: 2 });
      rbox(mWhite, x0 + 0.65, 1.025, bz0 - 0.03, 0.66, 2.04, 0.04, 0.006);
      bar(mSteel, [x0 + 0.92, 1.0, bz0 - 0.06], [x0 + 0.8, 1.0, bz0 - 0.06], 0.009, 8);
      archX(bz0 - 0.1, -1, x0 + 0.32, x0 + 0.98, 2.05);
      solidXZ(x0, bz0 - 0.1, bx1 + 0.1, zt);
      /* THE BEDS: two narrow ones, their heads to the far side wall (zb), a frame, the mattress made up in a white sheet, a
         red blanket folded at the foot, a pillow; the headboard on the wall */
      const beds = [[x0 + 1.85, x0 + 2.8], [x0 + 3.5, x0 + 4.45]];
      R.beds = [];
      /* (R10: the beds drawn in code are the STAND-INS of the bed made at Meshy his way (w53bed): in a group of their own,
         hidden the moment the model has landed in its place (v4.7: a model replaces its stand-in only once landed) */
      const bedsG = new THREE.Group(); bedsG.name = 'the beds drawn in code (stand-ins)'; G.add(bedsG); R.bedsG = bedsG; apart(bedsG, () => {
      for (const [bx0, bxx] of beds) {
        const cx = (bx0 + bxx) / 2, L = 1.95, cz = zb + L / 2 + 0.02;
        rbox(mBedFrame, cx, 0.2, cz, bxx - bx0, 0.28, L, 0.02);
        rbox(mSheet, cx, 0.42, cz + 0.01, bxx - bx0 - 0.03, 0.18, L - 0.04, 0.05);
        rbox(mBlanket, cx, 0.515, cz + L / 2 - 0.32, bxx - bx0 - 0.01, 0.035, 0.5, 0.015);
        rbox(mSheet, cx, 0.56, zb + 0.3, 0.62, 0.11, 0.36, 0.05);
        rbox(mBedFrame, cx, 0.9, zb + 0.025, bxx - bx0 + 0.06, 0.8, 0.05, 0.015);
        solidXZ(bx0, zb, bxx, zb + L + 0.04, 0.6);
        /* (the mattress's top: the bed made at Meshy's, 0.435 m along its length, measured by a height map; the code's was
           0.51) */
        R.beds.push({ cx, cz, top: have(WK.bed) ? 0.435 : 0.51, foot: zb + L + 0.02, w: bxx - bx0, L, zb });
      }
      });
      /* (R10) the real bed in each place, the code's stand-ins hidden the moment it has landed (the solids stay the beds')
         (2.5 cm off the wall: at 1 cm its headboard's back stood in the wall's face and through the skirting, the clip scan's
         two pairs for each bed, build 15) */
      if (have(WK.bed)) R.beds.forEach((b, i) => place(name + 'Bed' + i, WK.bed, b.cx, 0, b.zb + 1.035, BED_RY, { parent: G,
        done: () => { R.bedsG.visible = false; } }));
      /* the bedside table between them, its lamp (a warm pool on the wall and the floor: its light the room's at night) */
      { const nx = (beds[0][1] + beds[1][0]) / 2;
        rbox(mBedFrame, nx, 0.28, zb + 0.24, 0.5, 0.56, 0.42, 0.015); solidXZ(nx - 0.25, zb, nx + 0.25, zb + 0.45, 0.6);
        lathe(mBrass, [[0.06, 0], [0.06, 0.02], [0.012, 0.03], [0.012, 0.3], [0.0, 0.3]], nx, 0.56, zb + 0.22, 14);
        { const sm = SHADE53[name] || mLampShade, sn = 48;
          lathe(sm, [[0.15, 0], [0.1, 0.2], [0.0, 0.2]], nx, 0.78, zb + 0.22, sn);
          lathe(sm, [[0.149, 0.002], [0.099, 0.198]], nx, 0.78, zb + 0.22, sn, true); }
        R.lampAt = [nx, 0.9, zb + 0.22];
        pool(nx, 0.92, zb + 0.004, 1.9, 1.6, 0xffb060, 0.32, { parent: G, rx: 0, look: R.look + 'Lamp' }).rlIn = name;
        pool(nx, 0.006, zb + 0.6, 2.6, 2.0, 0xffb060, 0.22, { parent: G, look: R.look + 'Lamp' }).rlIn = name;
        glow(nx, 0.88, zb + 0.22, 0.5, 0xffc070, 0.26, R.look + 'Lamp', G); }
      /* the desk and its television along the near side wall (zt), clear of the bathroom; the chair pushed in */
      { const dx0 = bx1 + 0.35, dx1 = x1 - 0.55, dzz = zt - 0.27;
        rbox(mBedFrame, (dx0 + dx1) / 2, 0.735, dzz, dx1 - dx0, 0.04, 0.52, 0.01);
        for (const xx of [dx0 + 0.02, dx1 - 0.02]) rbox(mBedFrame, xx, 0.36, dzz, 0.04, 0.72, 0.5, 0.008);
        rbox(mBedFrame, dx1 - 0.35, 0.62, dzz, 0.6, 0.2, 0.48, 0.01);
        solidXZ(dx0, zt - 0.55, dx1, zt, 0.8);
        /* (R49, Chad, 12 Dec 2026: "The tv base is not connected to the tv screen": the screen stood 2.5 cm over its base with
           nothing between them. A flat set as a real one stands: its foot on the desk (0.755), a neck from the foot up into
           the back of the screen, the screen's thin case, its dark glass a millimetre and a half proud of the case's face with
           the room's light lying faintly across it) */
        { const tx = (dx0 + dx1) / 2 - 0.2, top = 0.755, zs = zt - 0.13, zf = zs - 0.02;
          rbox(mTVBlack, tx, top + 0.009, zt - 0.12, 0.26, 0.018, 0.16, 0.006);
          rbox(mTVBlack, tx, (top + 0.018 + 0.88) / 2, zt - 0.1, 0.06, 0.88 - top - 0.018, 0.03, 0.006);
          rbox(mTVBlack, tx, 1.06, zs, 0.74, 0.44, 0.04, 0.008);
          quadUV(mTVGlass, [tx + 0.355, 0.855, zf - 0.0015], [tx - 0.355, 0.855, zf - 0.0015], [tx - 0.355, 1.265, zf - 0.0015], [tx + 0.355, 1.265, zf - 0.0015]); }
        R.tvAt = [(dx0 + dx1) / 2 - 0.2, 1.06, zt - 0.15]; }
      /* the room's ceiling light (painted: its pool on the floor, the ceiling's own glow), lit where `o.light` */
      pool((x0 + x1) / 2, 0.006, (zb + zt) / 2, 4.0, 3.4, 0xfff0d8, 0.18, { parent: G, look: R.look + 'Light' }).rlIn = name;
      pool((x0 + x1) / 2, H - 0.006, (zb + zt) / 2, 1.6, 1.6, 0xfff6e8, 0.3, { parent: G, rx: Math.PI / 2, look: R.look + 'Light' }).rlIn = name;
      /* (R37: its top 1 mm under the ceiling: at the ceiling's own height its disc was in the ceiling's plane, the scan's pair) */
      lathe(mWhite, [[0.0, -0.001], [0.2, -0.001], [0.18, -0.06], [0.0, -0.08]], (x0 + x1) / 2, H, (zb + zt) / 2, 20);
      /* THE CURTAINS (their own groups, so a film can lift them: curtainsAt): two brown panels drawn nearly closed, a
         hand's width open between them, a white sheer behind; each hangs from the rail and turns about it. `o.open`: drawn
         back to the window's sides, each bunched to half a metre (304, his own room: play begins looking at this window,
         the town's lights and the far chedi through it, the plan's 5) */
      const cw = (wz1 - wz0) / 2 + 0.3, pw = o.open ? 0.5 : cw - 0.06;
      for (const s of [-1, 1]) {
        const g = new THREE.Group(); g.position.set(x1 - 0.32, 2.34, s < 0 ? wz0 - 0.3 : wz1 + 0.3); G.add(g);
        const cloth = curtainPanel(g, pw, !!o.open, s);                // (v35.0: pleated cloth of its own points, bent from the rail down: b_worldr_rooms.js)
        cloth.q.rotation.y = Math.PI / 2; cloth.q.position.set(0, -1.15, -s * pw / 2);
        R.curtains.push({ g, s, cloth });
      }
      { const sh = new THREE.Mesh(new THREE.PlaneGeometry(wz1 - wz0 + 0.5, 2.25), mSheer); owned.push(sh.geometry);
        sh.rotation.y = -Math.PI / 2; sh.position.set(x1 - 0.19, 2.34 - 1.125, (wz0 + wz1) / 2); sh.visible = !!o.sheer; G.add(sh); R.sheer = sh; }
      roomDress(name, R, X, Z, H); flush(G);                           // (b_worldr_rooms.js: what the lens inside the room sees round its door, over its beds and on its desk)
      ROOMS[name] = R;
      return R;
    }
    /* the curtains lifted: `k` 0 hanging, 1 blown out into the room (each turned about its rail), `t` a little flutter.
       (R37, Chad, 11 Dec 2026: "the curtains clip into the windows". The window is the room's +x wall (x1) and a curtain
       hangs down its rail; turned by +k about z its foot went toward +x, INTO the window, 0.6 m past the glass at k 1
       (the door film, ending C, ending D). Turned the other way, it blows out into the room, away from the glass) */
    function curtainsAt(name, k, t = 0) {
      const R = ROOMS[name]; if (!R) return;
      for (const C of R.curtains) { C.g.rotation.set(0, C.s * k * 0.12, 0); curtainBend(C.cloth, k, t, C.s * 1.7); }      // (v35.0: each bent as cloth, its foot farthest and last; it had swung as a board does)
    }

    /* ================================================================ THE PICTURES (R10): the street's buildings and the town
       through the windows are photographs laid on their own faces (masters/v31.0/props/town), unlit, unseen until landed */
    const FACADE = new Map();
    function facadeMat(key, o = {}) {
      /* (o.fade: blended by the picture's own alpha, drawn without writing depth: the town whose sky fades into the
         chapter's; o.fog false: a picture standing for what is far beyond the fog's reach, whose own haze is in it) */
      const m = B({ color: 0xffffff, toneMapped: false, alphaTest: o.cut ? 0.5 : 0, transparent: !!o.fade, depthWrite: !o.fade, fog: o.fog !== false });
      m.color.multiplyScalar(o.k == null ? 0.78 : o.k);
      m.visible = false; m.userData.facade = o.k == null ? 0.78 : o.k;
      let F = FACADE.get(key);
      if (!F) { F = { mats: [], tx: null, after: [] }; FACADE.set(key, F);
        if (!have(key)) waiting.add(key);
        else { parsePend++;
          loadImageTexture(key, 'image/webp').then(tx => { parsePend--; if (!alive) return;
            if (!tx) { console.warn('e5c3 world: the street\'s picture ' + key + ' did not load: its face stays unseen'); return; }
            tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.needsUpdate = true; madeTex.push(tx); F.tx = tx;
            for (const q of F.mats) { q.map = tx; q.visible = true; q.needsUpdate = true; }
            for (const fn of F.after) fn(tx); F.after.length = 0; }).catch(() => { parsePend = Math.max(0, parsePend - 1); }); } }
      F.mats.push(m); if (F.tx) { m.map = F.tx; m.visible = true; }
      return m;
    }
    /* something else seen only once a picture has landed (the sky's cap with its band): told then, or at once if it has */
    function facadeAfter(key, fn) { const F = FACADE.get(key); if (!F) return; if (F.tx) fn(F.tx); else F.after.push(fn); }
    /* a picture standing in the plane z = Z (x0..x1, y0..y1), facing +z (f 1) or -z (f -1), its top row at y1 (an image
       bitmap: v 0 its top), read the right way round from the side it faces, or mirrored */
    function photoZ(mat, Z, x0, x1, y0, y1, f, mirror = false, parent = gL) {
      const g = new THREE.BufferGeometry(); owned.push(g);
      const L = f > 0 ? x0 : x1, Rr = f > 0 ? x1 : x0, uL = mirror ? 1 : 0, uR = mirror ? 0 : 1;
      g.setAttribute('position', new THREE.Float32BufferAttribute([L, y0, Z, Rr, y0, Z, Rr, y1, Z, L, y1, Z], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([uL, 1, uR, 1, uR, 0, uL, 0], 2));
      g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, f, 0, 0, f, 0, 0, f, 0, 0, f], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      const q = new THREE.Mesh(g, mat); q.name = 'the street: a building\'s face'; parent.add(q); return q;
    }
    /* the same in the plane x = X (z0..z1), facing +x (f 1) or -x (f -1) */
    /* (R13: a mirrored picture turns its UVs, as photoZ's does, never its corners: turning the corners turned the face
       away, and the three mirrored rows across the lane from the rooms' windows had been drawn facing away from them,
       unseen, the town photograph showing through where they stood) */
    function photoX(mat, Xp, z0, z1, y0, y1, f, parent, mirror = false) {
      const g = new THREE.BufferGeometry(); owned.push(g);
      const L = f > 0 ? z1 : z0, Rr = f > 0 ? z0 : z1, uL = mirror ? 1 : 0, uR = mirror ? 0 : 1;
      g.setAttribute('position', new THREE.Float32BufferAttribute([Xp, y0, L, Xp, y0, Rr, Xp, y1, Rr, Xp, y1, L], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([uL, 1, uR, 1, uR, 0, uL, 0], 2));
      g.setAttribute('normal', new THREE.Float32BufferAttribute([f, 0, 0, f, 0, 0, f, 0, 0, f, 0, 0], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      const q = new THREE.Mesh(g, mat); q.name = 'the town through the window'; parent.add(q); return q;
    }

    /* the pictures' measures (pixels: their aspect sets each building's height for its width) and where each roof is
       (the share of the picture above the roofline, the sky made see-through there) */
    /* (R11, Chad: "You also need to improve the sky box"): THE CHAPTER'S SKY is a photograph of the night over the town
       (w53fsky: the clouds' undersides lit orange by the town, brightest at the horizon, deep blue-black overhead with
       faint stars), laid on a dome round the lens (worldTick sets it where the lens is, so it is infinitely far): the
       picture twice round (the second mirrored, so its two joins meet themselves), from 6 degrees under the horizon to 72
       over it, a cap of its top row's own colour above. Drawn just after the engine's gradient dome and before everything
       else (no depth: the world stands in front of it). The DAWN look keeps the engine's own morning gradient (worldLook) */
    const skyG = new THREE.Group(); skyG.name = 'the night sky (R11)'; world.add(skyG);
    /* (its band is wound so its faces look in at the lens, so it is drawn front-sided: build 15 drew it back-sided, culled
       from inside, and no picture showed it; the picture since recoloured to the town's own light (make.py), and drawn at
       the town's own share, TOWN_K, so the two skies meet where the town's fades into it) */
    const TOWN_K = 0.9;
    { const mSky = facadeMat('w53fsky', { k: TOWN_K }); mSky.side = THREE.FrontSide; mSky.depthWrite = false; mSky.depthTest = false; mSky.fog = false;
      const R = 130, NA = 96, NE = 18, e0 = -6 * Math.PI / 180, e1 = 72 * Math.PI / 180, pos = [], uv = [], idx = [];
      for (let j = 0; j <= NE; j++) { const e = e0 + (e1 - e0) * j / NE;
        for (let i = 0; i <= NA; i++) { const a = 2 * Math.PI * i / NA;
          pos.push(R * Math.cos(e) * Math.sin(a), R * Math.sin(e), R * Math.cos(e) * Math.cos(a));
          uv.push(a <= Math.PI ? a / Math.PI : 2 - a / Math.PI, (e1 - e) / (e1 - e0)); } }
      for (let j = 0; j < NE; j++) for (let i = 0; i < NA; i++) { const q = j * (NA + 1) + i; idx.push(q, q + NA + 1, q + 1, q + 1, q + NA + 1, q + NA + 2); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const band = new THREE.Mesh(g, mSky); band.name = 'the night sky'; band.renderOrder = -999; band.frustumCulled = false; skyG.add(band);
      /* the cap: the picture's top row's own colour (7, 10, 18), as the band is drawn (unlit, by the same share) */
      const cg = new THREE.SphereGeometry(R, 48, 8, 0, Math.PI * 2, 0, Math.PI / 2 - e1 + 0.004); owned.push(cg);
      const cm = B({ color: new THREE.Color().setRGB(7 / 255, 10 / 255, 18 / 255, THREE.SRGBColorSpace).multiplyScalar(TOWN_K), side: THREE.BackSide, depthWrite: false, depthTest: false, fog: false, toneMapped: false });
      cm.visible = false; facadeAfter('w53fsky', () => { cm.visible = true; });   // (seen with the band, once its picture has landed: a flat colour, never the picture)
      const cap = new THREE.Mesh(cg, cm); cap.renderOrder = -999; cap.frustumCulled = false; skyG.add(cap); }
    const PIC = { w53frow3a: [2080, 1588, 0.090], w53frow3b: [2080, 1585, 0.092], w53frow2a: [2048, 1106, 0.028], w53frow2b: [2048, 1108, 0.034], w53fmart: [2016, 1527, 0.046] };
    const mFacades = {};
    for (const k of Object.keys(PIC)) { mFacades[k] = facadeMat(k, { cut: true, k: 0.66 }); faceHook(mFacades[k], 0.66, k); }      // (v35.0: at the hour, and from where the lens stands: b_worlds_street.js)
    const mBack = B({ color: 0x18171a });                             // a building's own dark volume behind its face
    /* (R13) a row's flat roof seen from the rooms above: an old concrete screed at night, rain-stained and mossy, a crack or
       two; unlit as the pictures are, at the light the town's glow leaves on it */
    function wRoofTop(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed);
      x.fillStyle = '#4a4741'; x.fillRect(0, 0, 512, 512); wSpots(x, 512, 512, r, 120, 0.09, 30, 140); wSpots(x, 512, 512, r, 260, 0.05, 4, 18);
      for (let i = 0; i < 4000; i++) { const v = 40 + r() * 50; x.fillStyle = `rgba(${v},${v - 2},${v - 5},${0.12 + r() * 0.2})`; x.fillRect(r() * 512, r() * 512, 1 + r(), 1 + r()); }
      for (let i = 0; i < 14; i++) { const cx0 = r() * 512, cy0 = r() * 512, q = 20 + r() * 60, g = x.createRadialGradient(cx0, cy0, 0, cx0, cy0, q);
        g.addColorStop(0, `rgba(${r() < 0.5 ? '24,30,20' : '20,18,16'},${0.25 + r() * 0.25})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx0 - q, cy0 - q, q * 2, q * 2); }
      for (let k = 0; k < 3; k++) { let px = r() * 512, py = r() * 512; const a0 = r() * Math.PI; x.strokeStyle = 'rgba(18,17,15,0.45)'; x.lineWidth = 1.1; x.beginPath(); x.moveTo(px, py);
        for (let i = 0; i < 30; i++) { const a = a0 + (r() - 0.5) * 0.8; px += Math.cos(a) * 8; py += Math.sin(a) * 8; x.lineTo(px, py); } x.stroke(); }
      return c;
    }
    const mRoofTop = B({ map: wPic(wRoofTop(53041), 4.0, 4.0), toneMapped: false, color: 0xd8c0a8 });
    /* (R13) the side of a taller row standing over a lower one, seen from the rooms: its bare rendered party wall at night,
       rain-streaked from its top, at the light the photographs have (unlit, as they are): the pale lit render the street's
       rows wear had read as a plain box beside the photographs */
    /* (warmed to the sodium light the photographs carry: drawn grey beside them, the walls had stood out pale, measured as
       bright as the photographed walls round them but without their warmth) */
    /* (R64, the desktop pass, 13 Dec 2026: seen whole through his window on a desktop, beside the palm, that wall read as a
       plain beige block: measured, its paint varied by 3 levels in 255 where the photographed rows beside it vary by 24 and
       the iron roofs by 7. A real party wall over a lower roof at night: the rain's long black streaks from its top, the
       damp's broad dark patches, the coping's drip shadow along its top, a patch or two where the render has fallen off
       the brick, specks; the same paint, the same light) */
    function wPartyWall(seed) {
      const [c, x] = wCanvas(512, 512), r = rng(seed);
      x.fillStyle = '#7e776b'; x.fillRect(0, 0, 512, 512); wSpots(x, 512, 512, r, 300, 0.05, 8, 40);
      const blot = (cx0, cy0, q, col) => { for (const ox of [-512, 0, 512]) { const g = x.createRadialGradient(cx0 + ox, cy0, 0, cx0 + ox, cy0, q);
        g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx0 + ox - q, cy0 - q, q * 2, q * 2); } };
      for (let i = 0; i < 16; i++) blot(r() * 512, 110 + r() * 390, 30 + r() * 70, r() < 0.4 ? `rgba(26,30,20,${0.28 + r() * 0.2})` : `rgba(30,26,20,${0.25 + r() * 0.22})`);
      for (let k = 0; k < 3; k++) { const bx = r() * 440, by = 140 + r() * 300, bw = 26 + r() * 40, bh = 18 + r() * 30;
        for (const ox of [-512, 0, 512]) { x.fillStyle = 'rgba(92,58,42,0.85)'; x.fillRect(bx + ox, by, bw, bh);
          x.strokeStyle = 'rgba(60,52,44,0.9)'; x.lineWidth = 1;
          for (let yy = by + 5; yy < by + bh; yy += 6) { x.beginPath(); x.moveTo(bx + ox, yy); x.lineTo(bx + ox + bw, yy); x.stroke(); }
          for (let yy = by, j = 0; yy < by + bh; yy += 6, j++) for (let xx = bx + (j % 2) * 7; xx < bx + bw; xx += 14) { x.beginPath(); x.moveTo(xx + ox, yy); x.lineTo(xx + ox, Math.min(yy + 6, by + bh)); x.stroke(); } } }
      for (let i = 0; i < 80; i++) { const sx = r() * 512, w = 2 + r() * 10, L = 80 + r() * 420, a = 0.12 + r() * 0.24;
        const g = x.createLinearGradient(0, 0, 0, L); g.addColorStop(0, `rgba(28,25,20,${a})`); g.addColorStop(1, 'rgba(28,25,20,0)');
        x.fillStyle = g; for (const ox of [-512, 0, 512]) x.fillRect(sx + ox, 0, w, L); }
      const g1 = x.createLinearGradient(0, 0, 0, 40); g1.addColorStop(0, 'rgba(18,16,13,0.7)'); g1.addColorStop(1, 'rgba(18,16,13,0)'); x.fillStyle = g1; x.fillRect(0, 0, 512, 40);
      for (let i = 0; i < 5200; i++) { const v = 60 + r() * 70; x.fillStyle = `rgba(${v},${v - 4},${v - 10},${0.10 + r() * 0.18})`; x.fillRect(r() * 512, r() * 512, 1 + r(), 1 + r()); }
      return c;
    }
    const mPartyWall = B({ map: wPic(wPartyWall(53042), 4.0, 3.0), toneMapped: false, color: 0xd8b898 });
    /* (R13) a two-storey row's own roof: its photograph ends in a tiled eave, so its roof is pitched, old corrugated iron
       gone to rust in broad patches and grey zinc where it has not, the sheets' laps across it, rust running down from each;
       unlit as the photographs are */
    /* (v35.0, a reader of the opening on a phone: "the roof is blurred blotches": from his window it is what stands nearest. Now sheet by sheet: each its own age, its ribs, the rust that creeps up from its lap and runs from every nail, the zinc still grey between) */
    function wTinRoof(seed) {
      const N = 1024, [c, x] = wCanvas(N, N), r = rng(seed), W4 = N / 4, H2 = N / 2, rib = N / 52, mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
      for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const old = Math.pow(r(), 0.8), b0 = mixc([86, 84, 80], [84, 50, 34], old), X = i * W4, Y = j * H2; x.fillStyle = `rgb(${b0})`; x.fillRect(X, Y, W4, H2); x.save(); x.beginPath(); x.rect(X, Y, W4, H2); x.clip();
        for (let q = 0; q < 240; q++) { const sx = X + r() * W4, w = 1 + r() * 4, L = 30 + r() * 330, sy = Y + r() * H2 * 0.8, k = r(), col = k < 0.45 ? [46, 26, 18] : k < 0.78 ? [122, 66, 36] : [108, 106, 100], al = 0.10 + r() * 0.22, g = x.createLinearGradient(0, sy, 0, sy + L); g.addColorStop(0, `rgba(${col},${al})`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(sx, sy, w, L); }
        let h = 20 + r() * 50; for (let u = 0; u < W4; u += 3) { h = Math.max(6, Math.min(150, h + (r() - 0.5) * 22)); const k = 0.35 + 0.45 * old; x.fillStyle = `rgba(${70 + r() * 30 | 0},${36 + r() * 14 | 0},${20 + r() * 10 | 0},${k})`; x.fillRect(X + u, Y + H2 - h, 3, h); x.fillStyle = `rgba(136,78,42,${k * 0.6})`; x.fillRect(X + u, Y + H2 - h - 2, 3, 3); }
        for (let q = 0; q < 900; q++) { x.fillStyle = r() < 0.6 ? 'rgba(24,18,14,0.30)' : 'rgba(150,140,126,0.16)'; x.fillRect(X + r() * W4, Y + r() * H2, 1 + r() * 1.6, 1 + r() * 2.4); } x.restore(); }
      for (let i = 0; i < 52; i++) { const u = i * rib; x.fillStyle = 'rgba(255,238,214,0.13)'; x.fillRect(u + 1, 0, rib * 0.26, N); x.fillStyle = 'rgba(0,0,0,0.20)'; x.fillRect(u + rib * 0.42, 0, rib * 0.18, N); x.fillStyle = 'rgba(0,0,0,0.38)'; x.fillRect(u + rib * 0.60, 0, rib * 0.24, N); }
      for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(8,6,5,0.55)'; x.fillRect(i * W4, 0, 2.5, N); } for (let j = 0; j < 2; j++) { x.fillStyle = 'rgba(255,236,210,0.16)'; x.fillRect(0, j * H2 + 5, N, 2); x.fillStyle = 'rgba(6,5,4,0.75)'; x.fillRect(0, j * H2, N, 5); }
      for (let y = 60; y < N; y += 226) for (let i = 1; i < 52; i += 3) { const u = i * rib + rib * 0.16; const g = x.createLinearGradient(0, y, 0, y + 46); g.addColorStop(0, 'rgba(60,28,16,0.55)'); g.addColorStop(1, 'rgba(60,28,16,0)'); x.fillStyle = g; x.fillRect(u - 1.5, y, 3, 46); x.fillStyle = 'rgba(20,14,12,0.9)'; x.beginPath(); x.arc(u, y, 2.3, 0, 7); x.fill(); }
      return c;
    }
    const mTinRoof = B({ map: wPic(wTinRoof(53043), 4.0, 4.0), toneMapped: false });

    /* ================================================================ THE TOWN THROUGH A ROOM'S WINDOW (floor `fy` metres
       under the room's floor): low roofs and a few taller blocks with their lit windows, a dark ground, and far off on its
       hill the floodlit chedi of tomorrow's temple (the plan's 5: "far off, a floodlit chedi") */
    /* (R13) a tree at night: its own colours taken down to what the lamps and the town's glow would show of it (Chad's palm
       and the mango had stood pale, a cyan-green crown against the night sky) */
    /* (R16, 11 Dec 2026: "for the city view outside the window, can you add some misty effect or cloud in the sky and misty
       effect between the buildings so it does not look like a flat card at the back? It looks too flat, find ways to make it
       more 3d perspective"). THE NIGHT'S HAZE AND ITS CLOUDS, made here: a sheet of low haze, soft drifts thickest at its
       foot and gone at its top, its two ends meeting so it wraps round; and a sheet of broken cloud, its banks lit from
       under by the town (their feet the brighter). White, each coloured by its material; one drawing of each, shared by
       every layer and every window (a clone shares its picture: one upload) */
    let hazeC = null, cloudC = null;
    /* (R23, his words: "Why does the mist have such clear edges", his picture ringing the clouds over the town. R16 drew the
       haze as 420 flat ellipses, each with a falling edge only a few pixels tall, and the clouds as round lumps stacked into
       banks: stacked edges make outlines, scalloped tops on the clouds, streaks in the haze, and no real mist or cloud has
       one. Both are now ONE FIELD OF SOFT NOISE (value noise in four octaves, wider than tall, tiling round the sheet, its
       lattice seeded), its density eased in and out so nowhere is there a line, laid under each sheet's own vertical shape)
       `per`: lattice cells across and up for each octave, and its weight; `lo`..`hi` the noise read as nothing..full;
       `top` alpha at full; `shape(v)` the sheet's vertical shape, v 0 at the picture's top; `lit(v)` its brightness */
    const SHEAR = [0.0, 0.55, -0.45, 0.35];
    function wNoiseSheet(seed, W, H, per, lo, hi, top, shape, lit) {
      const [c, x] = wCanvas(W, H), r = rng(seed), im = x.createImageData(W, H), D = im.data;
      const lat = per.map(([gx, gy]) => { const A = new Float32Array(gx * (gy + 1)); for (let i = 0; i < A.length; i++) A[i] = r(); return A; });
      const wsum = per.reduce((t, q) => t + q[2], 0);
      /* (v35.0: the same sum in the same order, bit for bit, read row by row and octave by octave: what a row shares is worked out once. A fifth of the time, before the film) */
      const N = new Float64Array(W), U = new Float64Array(W), K = per.length; for (let i = 0; i < W; i++) U[i] = (i + 0.5) / W; for (let j = 0; j < H; j++) {
        const v = (j + 0.5) / H, sh = shape(v), L = Math.round(255 * lit(v)); let o = j * W * 4;
        if (sh <= 0) { for (let i = 0; i < W; i++, o += 4) { D[o] = D[o + 1] = D[o + 2] = L; D[o + 3] = 0; } continue; }
        N.fill(0);
        for (let k = 0; k < K; k++) {
          /* (each octave's lattice sheared at its own slant, so no octave's cells line up with another's or with the picture's
             sides: value noise on a square lattice shows square patches, the preview of this recipe had them; a shear by the
             row keeps the sheet tiling round) */
          const gx = per[k][0] | 0, gy = per[k][1], wk = per[k][2], A = lat[k], Y = v * gy, sY = SHEAR[k % 4] * Y, g8 = gx * 8, y0 = Y | 0, ty = Y - y0, fy = ty * ty * (3 - 2 * ty), r0 = y0 * gx, r1 = (y0 + 1) * gx;
          for (let i = 0; i < W; i++) {
            const X = U[i] * gx + sY + g8, x0 = X | 0, tx = X - x0, fx = tx * tx * (3 - 2 * tx), xa = x0 % gx, xb = xa + 1 === gx ? 0 : xa + 1, a0 = A[r0 + xa], b0 = A[r1 + xa], a = a0 + (A[r0 + xb] - a0) * fx, b = b0 + (A[r1 + xb] - b0) * fx;
            N[i] += wk * (a + (b - a) * fy); } }
        for (let i = 0; i < W; i++, o += 4) { D[o] = D[o + 1] = D[o + 2] = L; const q = Math.max(0, Math.min(1, (N[i] / wsum - lo) / (hi - lo))); D[o + 3] = Math.round(255 * top * (q * q * (3 - 2 * q)) * sh); }
      }
      x.putImageData(im, 0, 0);
      return c;
    }
    const sm01 = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
    function wHaze() {
      if (hazeC) return hazeC;
      /* (the haze thickest from three fifths to four fifths of the way down, gone at its top and its foot, as R16 placed it:
         each sheet's thick part between the ridge of the roofs across the lane and the hills' feet) */
      return (hazeC = wNoiseSheet(53161, 1024, 256, [[4, 2, 0.5], [8, 4, 0.27], [16, 8, 0.15], [32, 16, 0.08]], 0.30, 0.78, 0.92,
        (v) => sm01(v / 0.62) * 0.55 + sm01((v - 0.35) / 0.3) * 0.45 - sm01((v - 0.8) / 0.2), () => 1));
    }
    function wCloud() {
      if (cloudC) return cloudC;
      /* (gone toward its top and its foot; a little brighter low, lit from under by the town) */
      return (cloudC = wNoiseSheet(53162, 1024, 256, [[5, 3, 0.5], [10, 6, 0.27], [20, 12, 0.15], [40, 24, 0.08]], 0.40, 0.74, 0.62,
        (v) => sm01(v / 0.28) * sm01((1 - v) / 0.25), (v) => 0.72 + 0.28 * v));
    }
    /* a sheet on a curve `R` round the point (cx, cz), over `span` radians about `phi`, from y0 to y1, its picture `rep`
       times round; drawn in its own order, never writing depth, beyond the fog (its own haze is its colour); `drift` the
       picture's slow slide along it, metres a second at its own distance (mistAt) */
    const HAZE = [];
    /* (R20, his words: "The misty smoke in the horizon of the city, make it move and slight swirl around so it looks more
       dynamic. Clouds can also move too.") EACH SHEET'S PICTURE READ TWICE THROUGH A SLOW WARP: two readings of it, each
       through its own wave of the picture's place that turns on the clock (its curl along the sheet and its rise and fall
       up it), the second sliding against the first, the two blended by a weight that wanders along the sheet and in
       time: the mist curls, thickens and thins as it slides, never one picture sliding whole. Three's own map chunk
       otherwise (no video decode here). The clock a sheet is given is mistAt's. (R23: the two readings are BLENDED, a little
       thickened; build 20 to 22 took the denser of the two where they met, and a max leaves a crease, an edge, wherever two
       smooth fields cross) */
    const SWIRL53 = [
      '#ifdef USE_MAP',
      '  vec2 s0 = vMapUv;',
      '  vec2 w1 = vec2(0.030 * sin(s0.y * 7.0 + s0.x * 11.0 + uT * 0.31), 0.085 * sin(s0.x * 13.0 - uT * 0.23 + s0.y * 3.0));',
      '  vec2 w2 = vec2(0.026 * cos(s0.y * 9.0 - s0.x * 7.0 - uT * 0.27), 0.070 * cos(s0.x * 10.0 + uT * 0.19 - s0.y * 2.0));',
      '  vec4 ta = texture2D(map, s0 + uAmp * w1);',
      '  vec4 tb = texture2D(map, s0 + vec2(0.413 - uDir * uT * 0.004, 0.0) + uAmp * w2);',
      '  float mx = 0.5 + 0.38 * sin(uT * 0.11 + s0.x * 4.0);',
      '  vec4 sampledDiffuseColor = mix(ta, tb, mx);',
      '  sampledDiffuseColor.a = min(1.0, sampledDiffuseColor.a * 1.18);',
      '  diffuseColor *= sampledDiffuseColor;',
      '#endif'].join('\n');
    function hazeSheet(G, name, canvas, cx, cz, R, phi, span, y0, y1, rep, color, opacity, order, drift) {
      const NA = 96, pos = [], uv = [], idx = [];
      for (let i = 0; i <= NA; i++) { const u = i / NA, ph = phi + (u - 0.5) * span, px = cx + R * Math.cos(ph), pz = cz + R * Math.sin(ph);
        pos.push(px, y0, pz, px, y1, pz); uv.push(u * rep, 0, u * rep, 1); }
      for (let i = 0; i < NA; i++) { const q = i * 2; idx.push(q, q + 2, q + 3, q, q + 3, q + 1); }
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      const t = tex(done(THREE, canvas, true)); t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true;
      const m = new THREE.MeshBasicMaterial({ map: t, color, transparent: true, opacity, depthWrite: false, fog: false, side: THREE.DoubleSide, toneMapped: false });
      m.forceSinglePass = true; mats.push(m);
      const U = { uT: { value: 0 }, uDir: { value: drift < 0 ? -1 : 1 }, uAmp: { value: canvas === cloudC ? 0.7 : 1.0 } };
      m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U);
        sh.fragmentShader = 'uniform float uT;\nuniform float uDir;\nuniform float uAmp;\n' + sh.fragmentShader.replace('#include <map_fragment>', SWIRL53); };
      m.customProgramCacheKey = () => 'e5c3 haze swirl';
      const q = new THREE.Mesh(g, m); q.name = name; q.renderOrder = order; G.add(q);
      HAZE.push({ t, k: drift / (R * span / rep), q, m, U, c0: m.color.clone(), o0: opacity, cloud: canvas === cloudC });
      return q;
    }
    /* (at DAWN the night's clouds go with the night's sky, and the haze is the morning's: paler and cooler, thinner) */
    const HAZE_DAWN = new THREE.Color(0.72, 0.74, 0.78);
    function hazeLook(name) { const dawn = name === 'DAWN';
      for (const h of HAZE) { if (h.cloud) { h.q.visible = !dawn; continue; } h.m.color.copy(dawn ? HAZE_DAWN : h.c0); h.m.opacity = h.o0 * (dawn ? 0.6 : 1); } }
    /* the haze and the clouds slide on the clock they are given (play's wall clock; a film's own), and curl (SWIRL53) on it:
       a smooth function of the clock, so a seek lands on the same mist (v6.4) */
    function mistAt(sec) { const u = sec % 10000; for (const h of HAZE) { h.t.offset.x = (sec * h.k) % 1; h.U.uT.value = u; } }
    /* ================================================================ 508 GONE BACK UP TO (R53, Chad, 12 Dec 2026: "the room looks
       so lame when you went back up to it. I thought i said to make it feel creepy and scary?"). Two things of its own, both
       hidden until a film asks (endings C and D), both functions of the film's clock:
       ITS TELEVISION, ON BY ITSELF: static over its dark glass (four frames of grey noise with the old set's rolling bands,
       read at 24 a second), 1.5 mm proud of the glass, unlit (it is the light); tv508(k, t) shows it at k (0 hides it).
       ITS DARK: the thing's smoke lying low over the floor, from the window to the beds, curling (the town's mist's own soft
       noise and its slow swirl, SWIRL53): a sheet of black a few centimetres up that darkens what the lamp or the static
       lights, and over it a faint glow of red; mist508(k, t) at k */
    const R5D = { tv: null, tvTex: [], tvM: null, mist: [] };
    function r508Dread(G) {
      const R = ROOMS.r508; if (!R || !R.tvAt) return;
      for (let f = 0; f < 4; f++) {
        const [c, x] = wCanvas(128, 72), r = rng(53170 + f), im = x.createImageData(128, 72), D = im.data;
        for (let j = 0; j < 72; j++) {
          const band = 0.78 + 0.22 * Math.sin((j / 72) * Math.PI * 2 * 3 + f * 1.7);
          for (let i = 0; i < 128; i++) { const o = (j * 128 + i) * 4, v = Math.round(255 * Math.min(1, (0.18 + 0.82 * r()) * band));
            D[o] = v; D[o + 1] = v; D[o + 2] = Math.min(255, v + 12); D[o + 3] = 255; }
        }
        x.putImageData(im, 0, 0);
        const t = tex(done(THREE, c, true)); t.needsUpdate = true; R5D.tvTex.push(t);
      }
      const m = new THREE.MeshBasicMaterial({ map: R5D.tvTex[0], color: 0xffffff, toneMapped: false, fog: false });
      mats.push(m); R5D.tvM = m;
      const g = new THREE.PlaneGeometry(0.71, 0.41); owned.push(g);
      const q = new THREE.Mesh(g, m); q.name = "508's television: static"; q.rotation.y = Math.PI;
      q.position.set(R.tvAt[0], R.tvAt[1], R.tvAt[2] - 0.003); q.visible = false; G.add(q); R5D.tv = q;
      /* the smoke over the floor: one sheet of soft noise, its edges eased away on every side */
      const W = 512, H = 512, cv = wNoiseSheet(53175, W, H, [[4, 4, 0.5], [8, 8, 0.27], [16, 16, 0.15], [32, 32, 0.08]], 0.2, 0.62, 1.0,
        (v) => sm01(v / 0.22) * sm01((1 - v) / 0.22), () => 1);
      { const x = cv.getContext('2d'), im = x.getImageData(0, 0, W, H), D = im.data;
        for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const u = (i + 0.5) / W, o = (j * W + i) * 4; D[o + 3] = Math.round(D[o + 3] * sm01(u / 0.22) * sm01((1 - u) / 0.22)); }
        x.putImageData(im, 0, 0); }
      const x0 = R.x0 + 1.2, x1 = R.x1 - 0.15, z0 = R.zb + 0.1, z1 = R.zt - 0.6;
      /* (first cut photographed from above on build 32: a few faint smudges, there and not seen: now dense, its red seen) */
      for (const [y, col, add, base] of [[0.045, 0x000000, false, 0.88], [0.15, 0x8a1018, true, 0.4]]) {
        const t = tex(done(THREE, cv, true)); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true;
        const mm = new THREE.MeshBasicMaterial({ map: t, color: col, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false,
                                                 side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
        mm.forceSinglePass = true; mats.push(mm);
        const U = { uT: { value: 0 }, uDir: { value: add ? -1 : 1 }, uAmp: { value: 1.0 } };
        mm.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, U);
          sh.fragmentShader = 'uniform float uT;\nuniform float uDir;\nuniform float uAmp;\n' + sh.fragmentShader.replace('#include <map_fragment>', SWIRL53); };
        mm.customProgramCacheKey = () => 'e5c3 508 smoke ' + (add ? 'glow' : 'dark');
        const pg = new THREE.PlaneGeometry(x1 - x0, z1 - z0); owned.push(pg);
        const pq = new THREE.Mesh(pg, mm); pq.name = "508's dark: the smoke over the floor"; pq.rotation.x = -Math.PI / 2;
        pq.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); pq.renderOrder = 8; pq.visible = false; G.add(pq);
        R5D.mist.push({ q: pq, m: mm, U, base });
      }
    }
    function tv508(k, t) {
      if (!R5D.tv) return;
      const on = k > 0.001; R5D.tv.visible = on; if (!on) return;
      const f = Math.floor(((t % 1000) + 1000) * 24) % 4, roll = 0.82 + 0.18 * Math.sin(t * 9.0 + Math.sin(t * 2.3) * 3.0);
      if (R5D.tvM.map !== R5D.tvTex[f]) R5D.tvM.map = R5D.tvTex[f];
      R5D.tvM.color.setScalar(Math.max(0.05, Math.min(1, k * roll)));
    }
    function mist508(k, t) {
      for (const L of R5D.mist) { const on = k > 0.001; L.q.visible = on; if (!on) continue;
        L.m.opacity = L.base * Math.min(1, k) * (0.85 + 0.15 * Math.sin(t * 0.7 + L.base * 9)); L.U.uT.value = (t % 10000) * 1.6; }
    }
    function nightTree(m) { m.traverse(q => { if (!q.isMesh || !q.material) return; const qm = q.material; if (qm.color) qm.color.multiplyScalar(0.42);
      if (qm.emissive) qm.emissive.setScalar(0); if (qm.envMapIntensity != null) qm.envMapIntensity *= 0.3; }); }
    function townKit(P, fy, G, seed, wz) {
      /* (R12, R13, 10 Dec 2026: "the view from the hotel room window into the city below"; "The entire view of the city
         needs to be improved"). THE CITY BELOW is built: the hotel's own wall going down under the window, the pavement and
         a lane at the foot of it with its lamps and their pools of light, a parked car and motorbikes, a row of shophouses
         across the lane facing the hotel (the street's own photographs: two-storey ones straight across from the windows,
         their roofs under the eye so the town shows over them, three-storey ones further along each way), their flat
         concrete roofs, palms and a mango tree past them; and THE TOWN BEYOND all round the window: a photograph of it 200
         degrees round (w53ftown, p8a: its roofs, water tanks, palms, lit windows, sodium lamps, the low hills and the
         floodlit chedi on its hill) on a curve 100 m round the window's middle, its sky fading into the chapter's own above
         the town. `wz`: the window's middle along z, from the floor's own */
      const X = P.x, Z = P.z, r = rng(seed), xw = X + RIN.x1 + 0.22, xr = xw + 12.0;
      /* the hotel's own wall under the window, down to the pavement */
      vquadX(mFacade, xw, Z - 82, Z + 42, fy, -0.02, 1);
      /* the pavement under it, the lane (a kerb's step lower), the far pavement */
      floor(mPave, xw, Z - 82, xw + 2.8, Z + 42, fy);
      floor(mAsphalt, xw + 2.8, Z - 82, xw + 9.4, Z + 42, fy - 0.15);
      for (let z = -80; z < 40; z += 4) floor(mLine, xw + 6.05, Z + z, xw + 6.15, Z + z + 2, fy - 0.146);
      floor(mPave, xw + 9.4, Z - 82, xr, Z + 42, fy);
      /* the row across the lane, facing the hotel: the street's own pictures, each on its volume, its flat concrete roof on
         top (seen from the rooms above it); two-storey ones from 20.5 m before the floor's origin to 6.5 m past it, straight
         across from 304's and 214's windows (and 508's, which looks over them all) */
      const across = [['w53frow2b', -79.5, -66, true], ['w53frow3a', -66, -50, true], ['w53frow2a', -50, -36.5, true], ['w53frow3b', -36.5, -20.5, false],
                      ['w53frow2b', -20.5, -7, false], ['w53frow2a', -7, 6.5, false], ['w53frow3a', 6.5, 22.5, false], ['w53frow3b', 22.5, 38.5, true]];
      for (const [key, a, b, mir] of across) {
        const [pw, ph, sky] = PIC[key], h = (b - a) * ph / pw, roof = h * (1 - sky);
        photoX(mFacades[key], xr, Z + a, Z + b, fy, fy + h, -1, G, mir);
        boxW(mPartyWall, xr + 4.52, fy + roof / 2, Z + (a + b) / 2, 9.0, roof, b - a - 0.02, 1 | 2);
        boxW(mBack, xr + 4.52, fy + roof / 2, Z + (a + b) / 2, 9.0, roof, b - a - 0.02, 4);
        /* its roof: a three-storey row's flat concrete (its photograph ends in a parapet), a two-storey row's pitched iron (its
           photograph ends in a tiled eave), rising 1.6 m from the eave over its face to a ridge halfway back, its gable ends
           the party wall's render */
        if (ph / pw > 0.6) floor(mRoofTop, xr + 0.02, Z + a + 0.01, xr + 9.0, Z + b - 0.01, fy + roof);
        else { const ye = fy + roof, yr = ye + 1.6, za = Z + a + 0.01, zb = Z + b - 0.01, xm = xr + 4.5, xb = xr + 9.0;
          quad(mTinRoof, [xr, ye, za], [xr, ye, zb], [xm, yr, zb], [xm, yr, za]);
          quad(mTinRoof, [xb, ye, zb], [xb, ye, za], [xm, yr, za], [xm, yr, zb]);
          tri(mPartyWall, [xb, ye, za], [xr, ye, za], [xm, yr, za]); tri(mPartyWall, [xr, ye, zb], [xb, ye, zb], [xm, yr, zb]); }
      }
      /* the lane's lamps on the far kerb: a pole, its arm, the lamp's glow and its pool of orange light on the road */
      for (let z = -74; z <= 34; z += 16) {
        const px = xw + 9.25, pz = Z + z;
        post(mPole, px, pz, 0.12, fy, fy + 7.2, 8, 0.08); bar(mPole, [px, fy + 6.9, pz], [px - 1.4, fy + 6.9, pz], 0.045, 6);
        pool(px - 1.6, fy - 0.14, pz, 8, 8, 0xffa040, 0.26, { parent: G });
        glow(px - 1.5, fy + 6.75, pz, 1.3, 0xffb050, 0.8, null, G);
      }
      flush(G);
      /* a car parked on the lane, motorbikes on the far pavement, trees over the row's roofs (the street's own models, the
         trees at night's own light) */
      place('below' + seed + 'car', 'e4sedanfar', xw + 4.0, fy - 0.14, Z - 22, Math.PI, { parent: G,
        done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.color && !/glass|light|lamp/i.test(q.material.name || '')) q.material.color.multiplyScalar(0.45); }) });
      place('below' + seed + 'moto1', 'e4moto', xw + 10.4, fy, Z - 9.5, -Math.PI / 2 + 0.3, { parent: G });
      place('below' + seed + 'moto2', 'e4moto', xw + 10.4, fy, Z - 8.4, -Math.PI / 2 + 0.25, { parent: G });
      place('below' + seed + 'mango', 'e4mango', xr + 11.5, fy, Z - 35, 0.4, { parent: G, h: 9.5, done: nightTree });
      place('below' + seed + 'palm1', 'e4palm1', xr + 10.5, fy, Z - 24, 1.1, { parent: G, h: 13.0, done: nightTree });
      place('below' + seed + 'palm2', 'e4palm1', xr + 13.0, fy, Z + 12, 2.3, { parent: G, h: 12.0, done: nightTree });
      /* THE TOWN BEYOND: the picture 200 degrees round a curve 100 m from the window's middle (its pixels as many to a
         degree down as across, so nothing in it is stretched), turned so the chedi stands 20 degrees left of straight out
         (where the opening's window shot looks: the picture's column 1407 of 3840), its town's far edge (the picture's row
         680) at the eye's height; the picture cut to its rows 300 to 1280 (make.py). Drawn before the window's glass and the
         lane's glows (renderOrder), never writing depth, beyond the fog's reach */
      { const cx = X + RIN.x1, cz = Z + wz, PR = 100, SPAN = 200 * Math.PI / 180, PHI0 = (-20 - (1407 / 3840 - 0.5) * 200) * Math.PI / 180;
        const dy = PR * SPAN / 3840, y0 = EYE + (680 - 1280) * dy, y1 = EYE + (680 - 300) * dy, NA = 120, pos = [], uv = [], idx = [];
        for (let i = 0; i <= NA; i++) { const u = i / NA, ph = PHI0 + (u - 0.5) * SPAN, px = cx + PR * Math.cos(ph), pz = cz + PR * Math.sin(ph);
          pos.push(px, y0, pz, px, y1, pz); uv.push(u, 1, u, 0); }
        for (let i = 0; i < NA; i++) { const q = i * 2; idx.push(q, q + 2, q + 3, q, q + 3, q + 1); }
        const g = new THREE.BufferGeometry(); owned.push(g);
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
        const q = new THREE.Mesh(g, facadeMat('w53ftown', { k: TOWN_K, fade: true, fog: false })); q.name = 'the town beyond the window (R12, R13)'; q.renderOrder = -10; G.add(q);
        /* (R16) THE NIGHT'S HAZE BETWEEN THE ROOFS, in four sheets at their own distances (28, 46, 70 and 96 m: past the row
           across the lane, among the town's roofs, at its far edge, and over the hills just in front of the picture), each
           over the same 200 degrees as the picture, its foot at the street's level there and its top above the roofs it
           lies among, thicker and paler the further it lies, so the town steps back into it a row at a time; each slides on
           its own (the nearer the quicker), so the eye moving at the window sees the rows part. Then THE CLOUDS, two broken
           sheets of them (118 and 132 m) above the town's edge, lit from under by its light, drifting across. Drawn after
           the picture and before the window's glass and the lane's glows; the near row across the lane stands in front of
           them all (it writes depth; they never do) */
        /* (each sheet placed by the angle it is SEEN at from the window, its thick part between the ridge of the roofs across
           the lane (5.4 degrees under the eye from 304) and the hills' feet (at the eye's height), its soft foot under that
           ridge: seen from the third floor every street of the town lies under it, so a sheet laid on the streets showed
           only its thin top, and the first cut of build 19 a haze nobody could see; the second's feet stood over the ridge
           as straight bars and its haze hid the town's lights. The nearer sheets the warmer, the town's lamps under them) */
        const at = (R, deg) => EYE + R * Math.tan(deg * Math.PI / 180);
        /* (R20: the drift about two and a half times what R16 gave it, the nearer the quicker still: half a metre a second
           30 m out, a degree a second from the window) */
        const HZ = [[30, -9, 3, 0.34, 3, 0.50, [0.72, 0.53, 0.40]], [50, -8, 4, 0.36, 3, 0.36, [0.68, 0.53, 0.43]],
                    [75, -7, 5, 0.38, 4, 0.26, [0.63, 0.52, 0.46]], [96, -6, 6, 0.34, 5, 0.18, [0.58, 0.51, 0.48]]];
        HZ.forEach(([R, a0, a1, op, rep, drift, col], i) => hazeSheet(G, 'the night haze ' + R + ' m out (R16)', wHaze(), cx, cz, R, PHI0, SPAN, at(R, a0), at(R, a1), rep,
          new THREE.Color(col[0], col[1], col[2]), op, -9 + i * 0.01 - (R / 1000), drift * (i % 2 ? -1 : 1)));
        /* (the clouds stand beyond the picture's curve, so they are drawn BEFORE it: its town and hills stand in front of
           them, and they show only where its sky has faded into the chapter's) */
        /* (R20: "Clouds can also move too": R16's 0.22 m/s 132 m out was a tenth of a degree a second, which no eye sees;
           now about seven times that, the near sheet the other way and quicker) */
        hazeSheet(G, 'the clouds, far (R16)', wCloud(), cx, cz, 132, PHI0, SPAN, EYE + 6, EYE + 74, 2, new THREE.Color(0.58, 0.42, 0.34), 0.62, -11.5, 1.5);
        hazeSheet(G, 'the clouds, near (R16)', wCloud(), cx, cz, 118, PHI0 + 0.4, SPAN, EYE + 10, EYE + 58, 2, new THREE.Color(0.64, 0.46, 0.36), 0.5, -11.4, -2.1); }
    }

    /* ================================================================ BUILT: the third floor and his room, the fifth floor and
       508, room 214, each with the town through its window */
    floorKit(3, FL3, g3, [304]);
    roomKit('r304', FL3, 1, g3, { look: 'r304', open: true });
    townKit(FL3, -9.0, g3, 53201, (BAYS[1][0] + BAYS[1][1]) / 2);
    floorKit(5, FL5, g5, [508]);
    roomKit('r508', FL5, 3, g5, { look: 'r508' });
    r508Dread(g5);
    /* 508'S DARK (the plan's 5: "the door swings in on a dark room"; 8 C: "508's door still open on the dark"): its lights
       off at midnight, the room is dark, though the world's light is one for every place. A dark volume filling the room,
       drawn on both its faces: from the corridor its near face dims everything inside (its doorway near black, the curtains
       lifting faintly in it), and from inside, where ending D walks in, its far faces dim the whole room; taken away the
       moment its light comes on (WORLD.light('r508Light', 1): ending D's click) */
    /* (R35/R37, the coplanar scan: its floor face lay ON 508's floor (its box from 0 to 2.57 m), a black see-through face in the
       floor's own plane: the flicker under the beds he saw in ending C. Its foot is 4 mm up now, under every rug and frame) */
    { const R = ROOMS.r508, dg = new THREE.BoxGeometry(R.x1 - R.x0 - 0.03, 2.566, R.zt - R.zb - 0.03); owned.push(dg);
      const dm = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }); mats.push(dm);
      const dk = new THREE.Mesh(dg, dm); dk.position.set((R.x0 + R.x1) / 2, 1.287, (R.zb + R.zt) / 2); dk.name = "508's dark"; g5.add(dk); things.r508Dark = dk; }
    townKit(FL5, -15.0, g5, 53202, (BAYS[3][0] + BAYS[3][1]) / 2);
    roomKit('r214', R214, 1, g2, { look: 'r214', sheer: true });
    townKit(R214, -6.0, g2, 53203, (BAYS[1][0] + BAYS[1][1]) / 2);
    /* (room 214 has no corridor of its own: its door's wall from the outside, behind its shut door, for a lens that turns) */
    vquadX(mCorWall, R214.x + COR.x1, R214.z + BAYS[1][1], R214.z + BAYS[1][0], 0, COR.h, -1); flush(g2);
    /* THE HOUSEKEEPING TROLLEY left outside 506 (Meshy's: M4), against the right-hand wall; and 508's things: Desmond's bag on
       the floor by the bed (ending D) */
    /* (Meshy made its open shelves on its -z side and its length along its x: turned a quarter, the shelves face the corridor
       and its length runs along it; its column is 1.35 along its own x and 0.45 across, as drawn) */
    place('hkTrolley', WK.trolley, FL5.x + COR.x1 - 0.32, 0, FL5.z + doorZ(2) + 0.9, Math.PI / 2, { solid: [1.35, 0.45, 1.1], parent: g5 });
    /* (in the aisle between the two beds, its length along it: by the bathroom's wall, where it first stood, it went into
       the wall, seen in ending D's picture with the light on) */
    place('dbag', WK.dbag, FL5.x + 4.22, 0, FL5.z + BAYS[3][1] + 1.0, Math.PI / 2 + 0.15, { parent: g5,
      done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.color) q.material.color.setRGB(1.15, 1.05, 0.6); }) });
    /* his own bag, open on the bed nearer the window in 304 (the opening film's room) */
    place('bag', WK.bag, FL3.x + RIN.x0 + 3.78, ROOMS.r304.beds[1].top, FL3.z + BAYS[1][1] + 1.3, -0.3, { parent: g3 });

    /* ================================================================ THE LOBBY (its own pocket, LOB): x -5..5 of it, z -9..2.5,
       its ceiling 3.2; polished speckled tiles, cream walls. The counter on the left with Pim's stool behind it, its bell, the
       ledger, a desk lamp; high on the wall behind it the small Buddha on his shelf with a garland, the clock, the board of
       keys; the television on the right-hand wall and its two sofas; the ceiling fan; the lift in the back wall; the glass
       front onto the forecourt */
    const LB = { x0: LOB.x - 5, x1: LOB.x + 5, z0: LOB.z - 9.0, z1: LOB.z + 2.5, h: 3.2 };
    /* (R14, the clip scan of the lobby: the counter stood against the wall 1.1 m deep with no room behind it, and Pim, at her
       place 0.45 m off the wall, stood inside it, her waist through its top (698 crossings): a counter's own depth now, 0.6 m,
       0.95 m off the wall, Pim behind it where she always stood (PIM_AT), so every shot of her keeps its measured framing) */
    const COUNTER = { x0: LOB.x - 4.05, x1: LOB.x - 3.45, z0: LOB.z - 6.4, z1: LOB.z - 1.6, top: 1.08 };
    const PIM_AT = LOB.x - 4.5;
    {
      const X = LOB.x, Z = LOB.z, H = LB.h;
      floor(mLobbyFloor, LB.x0, LB.z0, LB.x1, LB.z1, 0);
      ceilQ(mCeil, LB.x0, LB.z0, LB.x1, LB.z1, H);
      wallRun(mLobbyWall, 'z', LB.x0 - 0.1, 0.2, LB.z0, LB.z1, 0, H, [], { sides: 1 });
      wallRun(mLobbyWall, 'z', LB.x1 + 0.1, 0.2, LB.z0, LB.z1, 0, H, [], { sides: 2 });
      /* the back wall: the lift's opening in its steel surround (its car behind, as the floors' own) */
      const LO = [{ a0: X - 0.45, a1: X + 0.45, y0: 0, y1: DOOR_H }];
      /* (v35.0, his R291: it was brushed steel from wall to wall and floor to ceiling, behind everybody in all four endings; and the car's own side of it was cream paint. Steel is the lift's front alone, and its car) */
      wallRun(mLobbyWall, 'x', LB.z0 - 0.06, 0.12, LB.x0, LB.x1, 0, H, LO, { sides: 3, mat2: mSteel }); hallBack(LB, X, DOOR_H);
      quadUV(mLiftNum, [X - 0.16, 2.2, LB.z0 + 0.033], [X + 0.16, 2.2, LB.z0 + 0.033], [X + 0.16, 2.36, LB.z0 + 0.033], [X - 0.16, 2.36, LB.z0 + 0.033]);
      rbox(mSteelDark, X, 2.28, LB.z0 + 0.02, 0.38, 0.22, 0.02, 0.004);
      /* its car, behind the back wall (z0 - 0.12 back 1.6), facing +z: the decision opens in it as its doors open */
      const cz1 = LB.z0 - 0.12, cz0 = cz1 - 1.6;
      floor(mSteelDark, X + CAR.x0, cz0, X + CAR.x1, cz1, 0.002); ceilQ(mSteel, X + CAR.x0, cz0, X + CAR.x1, cz1, CAR.h);
      /* (R14: its doors' sill across the back wall's thickness, where he stands looking out as the question opens) */
      boxW(mSteel, X, 0.002, LB.z0 - 0.06, 0.92, 0.004, 0.14, 16);
      vquadX(mSteel, X + CAR.x0, cz0, cz1, 0, CAR.h, 1); vquadX(mSteel, X + CAR.x1, cz0, cz1, 0, CAR.h, -1); vquadZ(mSteel, cz0, X + CAR.x0, X + CAR.x1, 0, CAR.h, 1);
      /* (its walls solid, as the floors' cars' are: drawn only, the walk test's flood from his arrival in it went out through
         its back into the dark between the hotel's places, 815 square metres, walktest on build 8) */
      solidXZ(X + CAR.x0 - 0.1, cz0, X + CAR.x0, cz1); solidXZ(X + CAR.x1, cz0, X + CAR.x1 + 0.1, cz1); solidXZ(X + CAR.x0 - 0.1, cz0 - 0.1, X + CAR.x1 + 0.1, cz0);
      bar(mSteel, [X + CAR.x0 + 0.12, 0.92, cz0 + 0.05], [X + CAR.x1 - 0.12, 0.92, cz0 + 0.05], 0.016, 10);
      carDress(X, cz1, -1, -1);                                        // (v35.0: as the floors' own)
      boxW(B({ color: 0xfff6e8 }), X, CAR.h - 0.01, (cz0 + cz1) / 2, 0.9, 0.012, 0.9, 32); carLamp(X, CAR.h - 0.0175, (cz0 + cz1) / 2);
      rbox(mSteelDark, X + CAR.x0 + 0.008, 1.15, cz1 - 0.35, 0.012, 0.5, 0.16, 0.004); carPanel(X + CAR.x0 + 0.014, cz1 - 0.35, 1);      // (v35.0: the floors' cars have it on this side as he faces their doors)
      /* THE COUNTER: a dark wood front, a black top, a raised ledge toward the lobby; the bell, the ledger, the desk lamp */
      const C = COUNTER, cx = (C.x0 + C.x1) / 2, cz = (C.z0 + C.z1) / 2;
      rbox(mCounterWood, cx, C.top / 2, cz, C.x1 - C.x0, C.top, C.z1 - C.z0, 0.02);
      rbox(mCounterTop, cx + 0.05, C.top + 0.02, cz, C.x1 - C.x0 + 0.12, 0.04, C.z1 - C.z0 + 0.08, 0.01);
      rbox(mCounterWood, C.x1 - 0.12, C.top + 0.14, cz, 0.24, 0.24, C.z1 - C.z0, 0.015);
      solidXZ(C.x0, C.z0, C.x1, C.z1, 1.2);
      hallCounter(LB, C, X, Z);                                        // (b_worldh_hall.js: its front in sheets of veneer, its ledge, the call bell and the register where they stood, and what a night clerk has besides)
      lathe(mBrass, [[0.07, 0], [0.06, 0.02], [0.012, 0.03], [0.012, 0.32]], cx - 0.2, C.top + 0.04, cz - 1.6, 12);
      lampShade53(cx - 0.2, C.top + 0.33, cz - 1.6);                   // (v35.0: a shade of pleated cloth with a bulb in it: it was one flat colour)
      pool(cx - 0.1, C.top + 0.05, cz - 1.4, 1.4, 1.4, 0xffb060, 0.3, { parent: gL, look: 'desk' }).rlIn = 'lob';
      glow(cx - 0.2, C.top + 0.4, cz - 1.6, 0.5, 0xffc070, 0.24, 'desk', gL);
      /* Pim's stool behind it */
      lathe(mSteelDark, [[0.2, 0], [0.04, 0.05], [0.03, 0.62], [0.18, 0.64], [0.18, 0.7], [0.0, 0.7]], LB.x0 + 0.3, 0, cz + 1.0, 14);
      /* HIGH ON THE WALL BEHIND IT: the Buddha's shelf (red cloth, a small lamp under it), the clock, the board of keys */
      hallDesk(LB, X, Z);                                              // (b_worldh_hall.js: the shelf under its cloth, the board with a row of keys for every floor, the clock's face, the house's papers)
      place('buddha', 'e4buddha', LB.x0 + 0.17, 2.32, Z - 4.0, Math.PI / 2, { h: 0.34, parent: gL });
      place('garland', 'w4garland', LB.x0 + 0.24, 2.33, Z - 4.0, Math.PI / 2, { h: 0.1, parent: gL });
      pool(LB.x0 + 0.01, 2.55, Z - 4.0, 1.2, 0.9, 0xffc080, 0.35, { parent: gL, ry: Math.PI / 2, rx: 0, look: 'shelf' }).rlIn = 'lob';
      glow(LB.x0 + 0.2, 2.45, Z - 4.0, 0.46, 0xffd090, 0.13, 'shelf', gL);
      { const ck = new THREE.Group(); ck.position.set(LB.x0 + 0.02, 2.5, Z - 2.3); ck.rotation.z = -Math.PI / 2; gL.add(ck);
        apart(ck, () => lathe(mWhite, [[0.0, 0], [0.17, 0], [0.17, 0.035], [0.0, 0.035]], 0, 0, 0, 28));
        const hands = new THREE.Group(); hands.position.set(LB.x0 + 0.06, 2.5, Z - 2.3); gL.add(hands);
        const mh = B({ color: 0x141414 });
        const hh = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.08, 0.012), mh), mm = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.13, 0.008), mh);
        hh.geometry.translate(0, 0.04, 0); mm.geometry.translate(0, 0.065, 0); owned.push(hh.geometry, mm.geometry);
        const ph = new THREE.Group(), pm = new THREE.Group(); ph.add(hh); pm.add(mm); hands.add(ph, pm);
        things.clockHands = { ph, pm }; }
      /* THE TELEVISION on the right-hand wall (its picture a drama's colours, its blue light on the wall and the floor) and
         the two sofas facing it, a low table between; the ceiling fan over them */
      const TVZ = Z - 4.0;
      rbox(mTVBlack, LB.x1 - 0.05, 2.05, TVZ, 0.06, 0.62, 1.05, 0.01);
      quadUV(mTV, [LB.x1 - 0.081, 1.77, TVZ + 0.5], [LB.x1 - 0.081, 1.77, TVZ - 0.5], [LB.x1 - 0.081, 2.33, TVZ - 0.5], [LB.x1 - 0.081, 2.33, TVZ + 0.5]);
      pool(LB.x1 - 1.6, 0.006, TVZ, 3.2, 2.6, 0x7aa0ff, 0.12, { parent: gL, look: 'tv' });
      pool(LB.x1 - 0.01, 2.0, TVZ, 2.2, 1.6, 0x7aa0ff, 0.16, { parent: gL, ry: -Math.PI / 2, rx: 0, look: 'tv' });
      /* the sofa: a long three-seat of dark brown faux leather on four short feet, its frame, two seat cushions and two back
         cushions each its own rounded piece with a gap between, the arms rounded over (its seat at the height the two who
         sit on it were placed for: 0.46 m) */
      for (const [sx, ry] of [[X + 1.7, 0]]) {
        for (const a of [-1, 1]) for (const b of [-1, 1]) rbox(mSofaFoot, sx + a * 0.36, 0.04, TVZ + b * 0.98, 0.06, 0.08, 0.06, 0.01);
        rbox(mSofa, sx, 0.21, TVZ, 0.85, 0.26, 2.1, 0.05);
        rbox(mSofa, sx - 0.35, 0.58, TVZ, 0.15, 0.6, 2.1, 0.06);
        for (const s of [-1, 1]) rbox(mSofa, sx, 0.47, TVZ + s * 1.0, 0.85, 0.3, 0.17, 0.075);
        for (const s of [-0.5, 0.5]) rbox(mSofa, sx + 0.05, 0.395, TVZ + s * 0.92, 0.73, 0.13, 0.885, 0.06);
        for (const s of [-0.5, 0.5]) rbox(mSofa, sx - 0.245, 0.64, TVZ + s * 0.92, 0.1, 0.42, 0.885, 0.05);
        solidXZ(sx - 0.45, TVZ - 1.08, sx + 0.43, TVZ + 1.08, 0.8); }
      rbox(mCounterWood, X + 2.9, 0.42, TVZ, 0.6, 0.04, 1.1, 0.01);
      for (const s of [-1, 1]) for (const t of [-1, 1]) rbox(mCounterWood, X + 2.9 + s * 0.25, 0.2, TVZ + t * 0.5, 0.04, 0.4, 0.04, 0.005);
      /* (what is queued so far, the television, the sofas and the low table, is laid into the lobby BEFORE the fan's group is
         made: the fan's own flush took everything queued, and from build 1 to build 4 drew the sofa, the table and the
         television inside the fan's group, three metres up and far off, seen as two people seated on nothing in ending B) */
      { const fan = new THREE.Group();      /* (v35.0: `apart` keeps the two from ever mixing again, whatever is queued) */ fan.position.set(X + 2.3, H - 0.45, TVZ); gL.add(fan);
        apart(fan, () => lathe(mWhite, [[0.0, 0.0], [0.11, 0.0], [0.12, 0.08], [0.02, 0.12], [0.02, 0.45], [0.0, 0.45]], 0, 0, 0, 16));
        const blades = new THREE.Group(); blades.position.set(X + 2.3, H - 0.45, TVZ); gL.add(blades);
        for (let i = 0; i < 3; i++) { const bl = new THREE.Group(); bl.rotation.y = i * 2 * Math.PI / 3; blades.add(bl); apart(bl, () => rbox(mWhite, 0.42, 0.0, 0, 0.62, 0.012, 0.12, 0.004)); }
        things.fan = blades; }
      /* the downlights' pools on the floor (the lobby's own light at night) */
      for (const [px, pz] of [[X - 2.2, Z - 2.0], [X + 0.5, Z - 1.0], [X - 0.5, Z - 6.0], [X + 2.5, Z - 6.8]]) {
        pool(px, 0.006, pz, 2.4, 2.4, 0xfff0d8, 0.14, { parent: gL, look: 'lobby' }).rlIn = 'lob'; }
      hallOver(LB, X, Z);                                              // (v35.0: these four and nine more, each a round lamp in its ring; the beam, the walls' feet: b_worldh_hall.js)
      /* THE GLASS FRONT (z1): aluminium frames, the two glass doors in its middle, the kick plates */
      boxW(mLobbyWall, X, 2.9, LB.z1, LB.x1 - LB.x0, 0.6, 0.14, 1 | 2);
      glassFront(LB, X);                                               // (v35.0: the same panes and frames, its two doors on their hinges: b_worldh_hall.js)
      /* THE BREAKFAST CORNER (ending D's morning, the plan's 8 D: "rice soup in a steel pot, toast, a jar of Milo"): in the
         lobby's right-hand front corner, clear of the sofas and the right-hand dracaena: a small square table of the
         counter's wood on a steel pedestal, a chair either side (his toward the glass, Auntie Lily's toward the lift), and
         along the right-hand wall a low counter with the steel pot of rice soup, a stack of white bowls, a plate of toast
         and a plain green tin of chocolate malt (no maker's name: v9.3) */
      { const tx = X + 3.7, tz = Z + 0.4, mSeat = M({ color: 0x3a2a20, roughness: 0.7, emissive: 0x060403 });
        rbox(mCounterWood, tx, 0.725, tz, 0.78, 0.03, 0.78, 0.01);
        lathe(mSteelDark, [[0.24, 0], [0.24, 0.015], [0.04, 0.03], [0.035, 0.71], [0.08, 0.71], [0.0, 0.715]], tx, 0, tz, 16);
        chair53(mSeat, tx, tz + 0.62, 0, 'chairA'); chair53(mSeat, tx, tz - 0.62, Math.PI, 'chairC'); chair53(mSeat, X + 3.62, Z - 4.0, Math.PI / 2, 'chairB');      // (v35.0: the same two, each its own group; the second may be drawn up to the low table by the sofa: WORLD.chairB, b_worldh_hall.js)
        const kx = LB.x1 - 0.22, kz0 = Z - 1.3, kz1 = Z + 0.7;
        rbox(mCounterWood, kx, 0.45, (kz0 + kz1) / 2, 0.42, 0.9, kz1 - kz0, 0.015);
        lathe(mSteel, [[0.13, 0], [0.14, 0.02], [0.14, 0.2], [0.13, 0.22], [0.0, 0.225]], kx, 0.9, Z - 0.75, 20);
        lathe(mSteelDark, [[0.02, 0], [0.02, 0.03], [0.0, 0.035]], kx, 1.125, Z - 0.75, 8);
        for (let i = 0; i < 4; i++) lathe(mWhite, [[0.045, 0], [0.07, 0.05], [0.07, 0.052], [0.0, 0.052]], kx, 0.9 + i * 0.028, Z - 0.3, 14);
        lathe(mWhite, [[0.11, 0], [0.12, 0.012], [0.0, 0.014]], kx, 0.9, Z + 0.05, 16);
        for (let i = 0; i < 3; i++) rbox(M({ color: 0xc89058, roughness: 0.8, emissive: 0x0a0604 }), kx + (i - 1) * 0.03, 0.925 + i * 0.012, Z + 0.05, 0.09, 0.012, 0.1, 0.004, 0.3 * i);
        lathe(M({ color: 0x2f6a3a, roughness: 0.45, metalness: 0.3, emissive: 0x050a06 }), [[0.055, 0], [0.055, 0.15], [0.05, 0.155], [0.0, 0.16]], kx, 0.9, Z + 0.4, 16);
      }
      /* the two dracaenas in their glazed pots either side of the glass doors, inside (Meshy's: M4; one model, each turned
         its own way), a column for each from the floor (v5.03) */
      place('plantL', WK.plant, X - 1.75, 0, LB.z1 - 0.45, 3.3, { parent: gL, solid: [0.5, 0.5, 1.2], done: (m) => { m.scale.x *= 0.96; m.scale.z *= 0.96; m.scale.y *= 0.76; } });      // (v35.0: a younger one than the other, and turned)
      place('plantR', WK.plant, X + 1.75, 0, LB.z1 - 0.45, -1.9, { parent: gL, solid: [0.5, 0.5, 1.2] });
      place('plantLift', WK.plant, X + 1.78, 0, LB.z0 + 0.48, 2.5, { parent: gL, s: 0.92, solid: [0.5, 0.5, 1.2] });      // (v35.0: a third of the same beside the lift)
    }

    /* ================================================================ THE STREET AT NIGHT (the opening, the dawns): the hotel's
       narrow face of six storeys (its windows, a few lit, an air conditioner under some; its sign), its canopy and forecourt;
       the spirit house at its door (Meshy's, made from photographs: M4); the motorbikes, the soi dog asleep; the road; across
       it the minimart open all night, its light spilling on the pavement, the shophouses either side shuttered; the poles
       and their sagging lines; the sodium lamps. Generic words only (v9.3) */
    const ST = { kerb: LOB.z + 5.0, road: [LOB.z + 5.0, LOB.z + 12.0], far: LOB.z + 12.0, mart: LOB.z + 14.5 };
    {
      const X = LOB.x, Z = LOB.z;
      /* the forecourt and the near pavement; the kerb; the road and its middle line; the far pavement */
      floor(mPave, X - 70, Z + 2.5, X + 70, ST.kerb, 0);
      /* (R37: the kerbs' tops 2 mm over the pavements they lie along: at 0 the last 10 cm of each pavement and the kerb's top
         shared the ground's plane, a flicker along the whole street the scan read in ending D's morning) */
      boxW(mKerbRW, X, -0.073, ST.kerb, 140, 0.15, 0.2, 1 | 16);
      floor(mAsphalt, X - 70, ST.road[0], X + 70, ST.road[1], GY_ROAD);
      for (let x = -68; x < 68; x += 4) floor(mLine, X + x, Z + 8.45, X + x + 2, Z + 8.55, GY_ROAD + 0.004);
      floor(mPave, X - 70, ST.far, X + 70, Z + 40, 0);
      boxW(mKerb, X, -0.073, ST.far, 140, 0.15, 0.2, 2 | 16);
      /* (R10, 10 Dec 2026: "the outside environment is horrible and looks so bad and fake. Make it actually look like a real
         environment please"): THE STREET'S BUILDINGS ARE PHOTOGRAPHS, laid on their own faces: each a picture made his way
         (masters/v31.0/props/town: gpt-image at its best, looked at full size, cut at the pavement, its night sky made
         see-through so each roofline stands against the game's sky), unlit (it is already the night's light), each on a
         dark volume of its own so a corner seen at a slant is solid; nothing drawn until its picture has landed (no blank
         face: e5c2's signs' rule) and the curtain waits for every one (parsePend) */
      /* a row of shophouses (or the minimart) by its picture, standing at z on the pavement line, facing f, x0..x1 */
      function rowAt(key, Z, x0, x1, f, mirror = false) {
        const [pw, ph, sky] = PIC[key], h = (x1 - x0) * ph / pw, roof = h * (1 - sky);
        photoZ(mFacades[key], Z, x0, x1, 0, h, f, mirror);
        /* its volume: 9 m deep behind its face, as tall as its roof, its sides and its top dark (a roof at night) */
        /* (its sides the weathered render a taller row shows over a lower one: black, they had read as holes in the sky) */
        boxW(mFacade, (x0 + x1) / 2, roof / 2, Z - f * 4.52, x1 - x0 - 0.02, roof, 9.0, 4 | 8);
        boxW(mBack, (x0 + x1) / 2, roof / 2, Z - f * 4.52, x1 - x0 - 0.02, roof, 9.0, 16 | (f > 0 ? 2 : 1));
        gable53(x0, Z - f * 0.02, f, 0, roof, -1); gable53(x1, Z - f * 0.02, f, 0, roof, 1);      // (v35.0: its two bare sides, rain-black, at the hour the faces keep: b_worlds_street.js)
        return h;
      }
      /* THE HOTEL'S FACE: its five upper floors one picture (w53fhotel), from the top of its glass front to its parapet; its
         volume behind, 14.5 m deep, its sides the weathered paint (seen above its lower neighbours), its parapet */
      const FH = 3.6 + 5 * 3.0;
      boxW(mFacade, X, 3.2 + (FH - 3.2) / 2, Z + 2.30, 10.2, FH - 3.2, 0.1, 1);      // (v35.0: behind the panes, which stand a hand's breadth back in their openings)
      boxW(mFacade, X, FH + 0.4, Z + 2.55, 10.4, 0.8, 0.3, 1 | 16);
      boxW(mFacade, X, FH / 2, Z + 2.5 - 7.25, 10.2, FH, 14.5, 4 | 8 | 16);
      gable53(X - 5.112, Z + 2.5, 1, 9.0, FH, -1, 14.5); gable53(X + 5.112, Z + 2.5, 1, 9.0, FH, 1, 14.5);      // (v35.0: and the hotel's own, over its lower neighbours)
      hotelFace(X, Z + 2.612, 3.4, FH);                                // (v35.0: the same picture in relief, its windows set back, its machines standing out, the fifth floor's one lit window its own: b_worlds_street.js)
      /* the canopy over the door and its downlights */
      rbox(mFacade, X, 3.25, Z + 3.6, 4.4, 0.14, 2.2, 0.02);
      const mCanopyDown = B({ color: 0xfff0d0 });
      for (const s of [-1, 0, 1]) { boxW(mCanopyDown, X + s * 1.4, 3.17, Z + 4.1, 0.12, 0.008, 0.12, 32); pool(X + s * 1.4, 0.006, Z + 4.1, 2.2, 2.2, 0xffe0b0, 0.16, { parent: gL, look: 'street' }); }
      /* THE SIGN: a lit blade up the face's right-hand edge, its own picture both ways round (w53fsign: its name in Thai,
         drawn with the machine's Thai font, over H O T E L; R49's rule, never a phone's font) */
      const mSign = facadeMat('w53fsign', { k: 0.95 });
      rbox(mSteelDark, X + 4.6, 10.5, Z + 3.1, 0.18, 5.2, 1.05, 0.02);
      { const sq = (a, b, c, d) => { const g = new THREE.BufferGeometry(); owned.push(g);
          g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2));
          g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); const q = new THREE.Mesh(g, mSign); q.name = 'the hotel\'s sign'; gL.add(q); };
        /* (each face wound to face out, read the right way round from its own side: both had faced into the box, so the sign
           had only ever shown its dark steel, build 10's pictures too) */
        sq([X + 4.505, 8.0, Z + 2.6], [X + 4.505, 8.0, Z + 3.6], [X + 4.505, 13.0, Z + 3.6], [X + 4.505, 13.0, Z + 2.6]);
        sq([X + 4.695, 8.0, Z + 3.6], [X + 4.695, 8.0, Z + 2.6], [X + 4.695, 13.0, Z + 2.6], [X + 4.695, 13.0, Z + 3.6]); }
      /* its light on the wall either side of it (a soft glow the size of the sign: a 7 m disc had hung in the sky beside it) */
      glow(X + 4.4, 10.5, Z + 3.1, 2.6, 0xffd8b0, 0.12, 'street', gL); glow(X + 4.8, 10.5, Z + 3.1, 2.6, 0xffd8b0, 0.12, 'street', gL);
      /* THE NAME OVER THE DOOR along the canopy's front: a lit band, in Thai and in English (w53ffascia) */
      rbox(mSteelDark, X, 3.24, Z + 4.71, 4.44, 0.5, 0.06, 0.01);
      photoZ(facadeMat('w53ffascia', { k: 0.92 }), Z + 4.742, X - 2.2, X + 2.2, 3.0, 3.48, 1);
      /* THE NEIGHBOURS, the hotel's side of the road: three-storey shophouses to its left, two-storey to its right, and on
         beyond each, the street going on out of every shot */
      rowAt('w53frow3a', Z + 2.5, X - 21.1, X - 5.1, 1);
      rowAt('w53frow2a', Z + 2.5, X - 34.6, X - 21.1, 1, true);
      rowAt('w53frow2a', Z + 2.5, X + 5.1, X + 18.6, 1);
      rowAt('w53frow3b', Z + 2.5, X + 18.6, X + 34.6, 1);
      /* (and on, out past where any shot looks: a row is never seen to end) */
      rowAt('w53frow3b', Z + 2.5, X - 50.6, X - 34.6, 1, true);
      rowAt('w53frow2b', Z + 2.5, X - 64.1, X - 50.6, 1);
      rowAt('w53frow3a', Z + 2.5, X + 34.6, X + 50.6, 1, true);
      rowAt('w53frow2a', Z + 2.5, X + 50.6, X + 64.1, 1, true);
      /* ACROSS THE ROAD: the minimart open all night (its picture: the lit shelves through its glass, its band lettered in
         Thai) and the shophouses either side of it, their old boards lettered */
      { const z = ST.mart, mx0 = X - 6.5, mx1 = X + 3.0;
        rowAt('w53fmart', z, mx0, mx1, -1);
        pool((mx0 + mx1) / 2, 0.006, z - 1.6, 9, 4.2, 0xf0f6ff, 0.3, { parent: gL, look: 'street' });
        pool((mx0 + mx1) / 2, GY_ROAD + 0.006, z - 4.6, 10, 4, 0xf0f6ff, 0.12, { parent: gL, look: 'street' });
        rowAt('w53frow2b', z, X - 20.0, mx0, -1);
        rowAt('w53frow3a', z, X - 36.0, X - 20.0, -1, true);
        rowAt('w53frow3b', z, mx1, X + 19.0, -1, true);
        rowAt('w53frow2a', z, X + 19.0, X + 32.5, -1);
        rowAt('w53frow2a', z, X - 49.5, X - 36.0, -1, true);
        rowAt('w53frow3b', z, X - 65.5, X - 49.5, -1);
        rowAt('w53frow2b', z, X + 32.5, X + 46.0, -1);
        rowAt('w53frow3a', z, X + 46.0, X + 62.0, -1);
        /* (the street's two ends closed as a real one is at a junction: a row standing across each end, its face to the
           street, so no shot down it, at dawn's thinner haze least of all, sees the street stop in open sky: ending B's
           last shot did on build 13) */
        for (const [key, xe, f] of [['w53frow2a', X - 66.0, 1], ['w53frow3b', X + 66.0, -1]]) {
          const [pw, ph, sky] = PIC[key], z0 = Z - 2.0, z1 = Z + 19.0, h = (z1 - z0) * ph / pw, roof = h * (1 - sky);
          photoX(mFacades[key], xe, z0, z1, 0, h, f, gL);
          boxW(mFacade, xe - f * 4.52, roof / 2, (z0 + z1) / 2, 9.0, roof, z1 - z0 - 0.02, 1 | 2);
          boxW(mBack, xe - f * 4.52, roof / 2, (z0 + z1) / 2, 9.0, roof, z1 - z0 - 0.02, 16 | (f > 0 ? 8 : 4)); } }
      /* THE POLES along the far kerb, the lines sagging between them, a sodium lamp on each */
      const poles = [-54, -42, -30, -18, -6, 6, 18, 30, 42, 54].map(x => [X + x, ST.far - 0.4]);
      const mSodium = B({ color: 0xffc27a }); for (const [px, pz] of poles) { post(mPole, px, pz, 0.14, 0, 9.0, 8, 0.1); bar(mPole, [px, 8.6, pz], [px, 8.6, pz - 1.2], 0.05, 6);
        lathe(mSteelDark, [[0.0, 0], [0.18, 0.02], [0.2, 0.08], [0.0, 0.1]], px, 8.45, pz - 1.3, 12); lathe(mSodium, [[0.0, -0.052], [0.10, -0.040], [0.162, -0.008], [0.170, 0.012], [0.0, 0.012]], px, 8.45, pz - 1.3, 12);
        pool(px, GY_ROAD + 0.008, pz - 3.0, 9, 9, 0xffa040, 0.22, { parent: gL, look: 'street' });
        glow(px, 8.4, pz - 1.3, 1.15, 0xffb050, 0.40, 'lamps', gL); }
      for (let i = 0; i < poles.length - 1; i++) for (const [dy, dz] of [[8.9, 0], [8.7, 0.25], [8.5, -0.25]]) {
        const [ax, az] = poles[i], [bx2, bz] = poles[i + 1], N = 8;
        for (let k = 0; k < N; k++) { const u0 = k / N, u1 = (k + 1) / N, sag = (u) => -0.9 * 4 * u * (1 - u);
          bar(mWire, [ax + (bx2 - ax) * u0, dy + sag(u0), az + dz], [ax + (bx2 - ax) * u1, dy + sag(u1), az + dz], 0.012, 4); } }
      /* a line across the road to the hotel's face */
      for (let k = 0; k < 8; k++) { const u0 = k / 8, u1 = (k + 1) / 8, sag = (u) => -0.7 * 4 * u * (1 - u), a = [X - 6, 8.7, ST.far - 0.4], b = [X - 4.8, 9.5, Z + 2.7];
        bar(mWire, lp3(a, b, u0).map((v, j) => j === 1 ? v + sag(u0) : v), lp3(a, b, u1).map((v, j) => j === 1 ? v + sag(u1) : v), 0.012, 4); }
      /* the motorbikes parked along the forecourt and by the minimart (each its own paint), the dog asleep by the door */
      place('moto1', 'e4moto', X - 4.2, 0, Z + 4.3, -0.35, { parent: gL });
      place('moto2', 'e4moto', X - 3.3, 0, Z + 4.38, -0.52, { parent: gL, done: (m) => repaint53(m, [0.055, 0.075, 0.14]) });      // (v35.0: a dark blue one, not its twin)
      place('moto3', 'e4moto', X - 4.5, 0, ST.mart - 1.4, Math.PI - 0.2, { parent: gL, done: (m) => repaint53(m, [0.30, 0.31, 0.33]) });
      dog53(X, Z);                                                     // (v35.0: he had been drawn six floors tall behind the hotel: b_worlds_street.js)
      /* (R10) the parked pickup at the far kerb, a sedan at the near kerb along from the hotel (a dark paint of its own), a
         mango on the far pavement, a palm's crown over the two-storey row's roofs */
      place('truck', 'e4truck', X + 7.0, GY_ROAD + 0.01, ST.far - 1.25, -Math.PI / 2, { parent: gL });
      place('sedan', 'e4sedanfar', X - 13.0, GY_ROAD + 0.01, ST.kerb + 1.15, Math.PI / 2, { parent: gL,
        done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.color && !/glass|light|lamp/i.test(q.material.name || '')) q.material.color.multiplyScalar(0.5); }) });
      place('mango', 'e4mango', X - 8.6, 0, ST.far + 1.6, 0.7, { parent: gL, h: 6.2, done: nightTree });
      place('palm', 'e4palm1', X + 12.5, 0, Z - 3.5, 1.3, { parent: gL, h: 10.5, done: nightTree });
      /* THE SPIRIT HOUSE on its post at the forecourt's right-hand corner, facing the street (Meshy's, from photographs: M4) */
      place('spirit', WK.spirit, X + 3.4, 0, Z + 3.9, 0, { parent: gL }); petals53(things.spirit);      // (v35.0: its marigolds petal by petal, for a lens that stands near it)
      /* (R6) his own Nang Kwak in its niche, on the patch the figure Meshy made there was laid flat into (1.436 m: the
         props' recipe, tools/squashbox.mjs), 27 cm on her base (the niche is 32 cm tall to its ceiling), facing the street
         as the house does. Her bronze is dark and the niche at night darker: lit as the little bulb inside it would light
         her, a warm glow laid on at run time (his file and its paint untouched: v12.4), and her metal lifted as e4c1's */
      place('spiritNK', 'e4nangkwak', X + 3.4, 1.436, Z + 3.9, 0, { parent: gL, h: 0.27, lift: 2.4,
        done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.emissive) { q.material.emissive.setHex(0x120a05); q.material.emissiveIntensity = 1; q.material.metalness = Math.min(q.material.metalness, 0.62); q.material.roughness = Math.max(q.material.roughness, 0.42);
          /* (the camera's own flash stands on the scan as white spots: held back here, in this drawing alone; his file and its paint are as he sent them) */
          const was = q.material.onBeforeCompile; q.material.onBeforeCompile = function (sh, rn) { was.call(this, sh, rn); sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ float fl = smoothstep(0.10, 0.34, min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b))); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.060, 0.034, 0.022), fl); }'); }; q.material.customProgramCacheKey = () => 'rl53 nangkwak'; q.material.needsUpdate = true; } }) });      // (v35.0: lit by the bulb over her head (b_worldl_light.js), no longer by a glow of her own, which had made her flat, a thing cut out and seen through)
      pool(X + 3.4, 0.008, Z + 4.1, 2.0, 2.0, 0xffb060, 0.3, { parent: gL, look: 'spirit' });
      /* ITS NIGHT, made here so the model stays one clean solid for Meshy (the research's §3): a string of small warm bulbs
         under its eaves (front and sides, at 1.77 m: the model's eaves measured 1.70 to 1.90, x +-0.43, z -0.42..0.38) and
         along its platform's rail (1.42 m, the rail's top; the platform x +-0.50, z +-0.46), a soft light inside the little
         house, and three incense sticks in the sand bowl with their glowing tips; every glow switched with the look 'spirit' */
      flood53(X, Z); shrine53(X + 3.4, Z + 3.9);                                      // (v35.0: each bulb a bulb on its wire, a tip of incense an ember with its smoke: they had been soft discs, and in a line, from the side, bars of light: b_worlds_street.js)
      roadBits(X, GY_ROAD); lampsBack(LB, X, Z); almsSet(); flush(gL);      // (v35.0: the road's patches and covers; the hall's lamps in its glass; the monks and the one open shutter of the first light)
    }

    /* ================================================================ THE LOOKS of the world (the head's PRESETS, by name):
       what each shows of the painted light; `worldLight(what, k)` sets one light from a film or the play (null gives it back).
       The rooms' lamps and ceiling lights by their own names (r304Lamp, r304Light, r508Light, r214Lamp, r214Light) */
    const LOOKS_ON = {
      ROOM:   { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1 },
      HALL:   { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1 },
      LOBBY:  { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1 },
      STREET: { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1 },
      DAWN:   { r304Lamp: 0, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 0, lobby: 0.5, desk: 0.6, shelf: 1, tv: 0.6, street: 0.25, spirit: 1 },
      /* (R46: 508 from inside with its lights off, its lamp's flicker, its ceiling tube's: the dark is the light's own, so the
         dark volume that dims the room seen from the corridor stands aside (r508Box 0): from inside, its faces at the walls
         darkened the walls and the floor and left every bed and curtain in the full light, the room "all lights turned on") */
      DARK508:  { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1, r508Box: 0 },
      LAMP508:  { r304Lamp: 1, r304Light: 0, r508Lamp: 1, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1, r508Box: 0 },
      FLICK508: { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 1, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1, r508Box: 0 },
      /* (R53: lit only by its television's static) */
      TV508:    { r304Lamp: 1, r304Light: 0, r508Lamp: 0, r508Light: 0, r214Lamp: 0, r214Light: 1, lobby: 1, desk: 1, shelf: 1, tv: 1, street: 1, spirit: 1, r508Box: 0 }
    };
    let lookNameW = 'ROOM';
    const lookOver = {};
    function lightK(what) { const L = LOOKS_ON[lookNameW] || {}; return lookOver[what] != null ? lookOver[what] : (L[what] != null ? L[what] : 1); }
    function worldLook(name) {
      if (!LOOKS_ON[name]) return false;
      lookNameW = name;
      for (const p of pools) if (p.look) { const k = p.look === 'spirit' ? shrineK() : p.look === 'lamps' ? (name === 'DAWN' ? 0 : lightK('street')) : lightK(p.look);      // (the street's lamps are out by the first light: a round of light stood about each dark head)
        p.m.opacity = p.o0 * k; p.q.visible = k > 0.001; }
      if (things.r508Dark) things.r508Dark.visible = r508DarkOn();
      hallNight53(); window508();                                      // (v35.0: the hall after midnight, the one window on the fifth floor)
      for (const n in SHADE53) SHADE53[n].emissiveIntensity = Math.max(0, Math.min(1, lightK(n + 'Lamp')));
      skyG.visible = name !== 'DAWN';                                  // (R11) the night's sky, never the morning's
      hazeLook(name);                                                  // (R16) the haze and clouds with it
      return true;
    }
    function worldLight(what, k) { if (k == null) delete lookOver[what]; else lookOver[what] = k; worldLook(lookNameW); }
    const BG_OF = Object.fromEntries(Object.entries(PRESETS).map(([n, P]) => [P.bg, n]));

    /* ================================================================ THE CLOCK over the counter (the plan's 5: 11:40 when the
       knock comes; after midnight in the lobby) and the ceiling fan's turn (`fanAt`: play turns it on its own clock, a film on
       its: a pure function of the time given, v6.4) */
    let clockText = '11:58';
    function wallClockAt(text) {
      clockText = text; const mm = /^(\d+):(\d+)$/.exec(String(text)); if (!mm || !things.clockHands) return;
      const h = +mm[1], m = +mm[2];
      things.clockHands.pm.rotation.x = 2 * Math.PI * m / 60;
      things.clockHands.ph.rotation.x = 2 * Math.PI * ((h % 12) + m / 60) / 12;
    }
    function fanAt(t) { if (things.fan) things.fan.rotation.y = -t * 5.2; if (things.deskFan) things.deskFan.rotation.z = t * 23; ALMS53.t = t; }      // (v35.0: and the small one on her side of the counter)

    /* ================================================================ THE WORLD'S OWN TICK: run by the renderer before each
       drawing of the scene, so it sees the lens the frame is drawn from, in play and in a film alike: each place drawn only
       while the lens stands in it, and the look following the sky */
    const _camW = new THREE.Vector3();
    let pocketW = '';
    function worldTick(cam) {
      cam.getWorldPosition(_camW);
      skyG.position.copy(_camW);                                       // (R11) the sky's dome where the lens is
      const at = _camW.x > 100 ? '2' : _camW.z > 30 ? 'L' : _camW.z < -30 ? '5' : '3';
      /* (build 15: the engine's warm-up (warmGeometry) shows every hidden thing for one frame and turns each back after it.
         When the lens had changed place since the last frame drawn (the opening skipped while it was in the street, play
         beginning in 304), this tick switched the places inside that frame and the warm-up's turning back undid it: 304
         hidden, the fifth floor and 214 shown, pocketW already '3', so nothing put it right and he stood in nothing. The
         place the lens stands in is never rightly hidden: when it is, every place is put right again. Chapters 1 and 2 of
         this episode write theirs every frame and are not caught) */
      const own = at === '2' ? g2 : at === 'L' ? gL : at === '5' ? g5 : g3;
      if (at !== pocketW || !own.visible) { pocketW = at; gL.visible = at === 'L'; g2.visible = at === '2'; g5.visible = at === '5'; g3.visible = at === '3'; }
      const bg = scene.background && scene.background.isColor ? scene.background.getHex() : null;
      if (bg != null && BG_OF[bg] && BG_OF[bg] !== lookNameW) worldLook(BG_OF[bg]);
      if (things.r508Dark && at === '5') things.r508Dark.visible = r508DarkOn();
      streetTick(at); rlTick(at);                                      // (v35.0: the street as the hour and the lens have it; the hotel's real light: b_worlds_street.js, b_worldl_light.js)
    }
    /* (R50's code review, F1 of chapter 2: a hook let go only while it is the HEAD of the chain; dispose gives it back while it
       is the head: d_play.js) */
    const prevBR = scene.onBeforeRender;
    const worldBR = function (r, s, cam, rt) {
      if (!alive) { if (scene.onBeforeRender === worldBR) scene.onBeforeRender = prevBR; return prevBR.call(this, r, s, cam, rt); }
      try { worldTick(cam); } catch (e) { console.warn('e5c3 worldTick', e); }
      return prevBR.call(this, r, s, cam, rt);
    };
    scene.onBeforeRender = worldBR;
    worldLook('ROOM');

    /* the world as a run begins (and as reset() puts it back): every door shut but the lifts', every tube on, the curtains
       still, the lift's number at 3 */
    function worldRest() {
      doorOpen(3, 304, 0); doorOpen(5, 508, 0); doorLed(3, 304, false); doorLed(5, 508, false);
      liftDoors(3, 1); liftDoors(5, 1); liftDoors('L', 0);
      liftCall(3, false); liftCall(5, false);
      tubesAll(3, 1); tubesAll(5, 1);
      for (const n of Object.keys(ROOMS)) curtainsAt(n, 0);
      liftNum('3'); wallClockAt('11:40'); fanAt(0); doorGlass(0, 'both'); plantAside(0); chairB(false);
      for (const k of Object.keys(lookOver)) delete lookOver[k];
      worldLook('ROOM');
    }
    /* (the lobby's lift is a floor of FLOORS too, for liftDoors: its leaves made here like the floors' own) */
    {
      const X = LOB.x, zl = LB.z0;
      const doorsG = new THREE.Group(); gL.add(doorsG);
      const lL = new THREE.Group(), lR = new THREE.Group(); doorsG.add(lL, lR);
      for (const [g, s] of [[lL, -1], [lR, 1]]) { rbox(mSteel, X + s * 0.225, DOOR_H / 2, zl - 0.06, 0.45, DOOR_H - 0.01, 0.03, 0.004); flush(g); g.userData.s = s; }
      const sol = solidBox(0.9, 2.2, 0.06, X, 1.1, zl - 0.06);
      FLOORS.L = { F: 'L', P: LOB, G: gL, tubes: [], doors: {}, lift: { lL, lR, sol, k: -1, btn: things.btnL || B({ color: 0x504a40 }) } };
    }
    worldRest();

    /* ================================================================ WHERE EACH PHASE PUTS HIM AND THE PEOPLE (the plan's 5:
       each phase a save, a Continue lands at its start). `at` is where he stands at the phase's start (ry the lens's turn: 0
       looks -z); a person's station is where that person is while the phase is played (null: not in the place) */
    const Z5 = FL5.z;
    const STATION = {
      /* his room, before the knock: Desmond not here yet */
      room:    { at: { x: WORLD_AT.spawn.x, z: WORLD_AT.spawn.z, ry: WORLD_AT.spawn.ry }, desmond: null, pim: null, lily: null },
      /* the door open: he inside it, Desmond in the corridor before it, facing in */
      knock:   { at: { x: FL3.x + 1.55, z: FL3.z + doorZ(1), ry: Math.PI / 2 }, desmond: { x: FL3.x + 0.05, z: FL3.z + doorZ(1) + 0.15, ry: Math.PI / 2 }, pim: null, lily: null },
      /* out of the lift on the fifth floor: Desmond a step ahead, going toward 508 */
      fifth:   { at: { x: FL5.x, z: Z5 + CAR.z0 + 0.7, ry: 0 }, desmond: { x: FL5.x + 0.15, z: Z5 + 1.6, ry: Math.PI }, pim: null, lily: null },
      /* BACK AWAY: he before 508, looking at its doorway; Desmond at the lift, jabbing its button */
      retreat: { at: { x: FL5.x + 0.05, z: Z5 + doorZ(3) + 2.0, ry: -0.42 }, desmond: { x: FL5.x + 0.45, z: Z5 + COR.zl - 0.45, ry: Math.PI }, pim: null, lily: null },
      /* the lobby's lift as its doors open: he and Desmond in it, looking out; Pim at her counter */
      lift:    { at: { x: LOB.x - 0.2, z: LB.z0 - 0.95, ry: Math.PI }, desmond: { x: LOB.x + 0.35, z: LB.z0 - 1.05, ry: 0 }, pim: { x: PIM_AT, z: (COUNTER.z0 + COUNTER.z1) / 2 + 0.4, ry: Math.PI / 2 }, lily: null },
      /* (the films' own: the lobby at night with Pim at the counter) */
      lobby:   { pim: { x: PIM_AT, z: (COUNTER.z0 + COUNTER.z1) / 2 + 0.4, ry: Math.PI / 2 } }
    };
    /* THE FILMS' PLACES (the plan's 10): an eye and the point it looks at */
    const FILMPLACE = {
      street:  { eye: [LOB.x + 1.2, GY_ROAD + 1.55, ST.mart - 1.2], at: [LOB.x + 0.6, 5.0, LOB.z + 2.5] },        // across the road at the minimart's door
      spirit:  { eye: [LOB.x + 3.0, 1.45, LOB.z + 5.6], at: [LOB.x + 3.4, 1.25, LOB.z + 3.9] },                   // the spirit house at its own height
      glass:   { eye: [LOB.x - 0.7, 1.5, LOB.z + 4.0], at: [LOB.x - 4.0, 1.25, LOB.z - 4.0] },                    // through the glass: Pim at the counter, the television's light
      liftUp:  { eye: [FL3.x, EYE, FL3.z + CAR.z1 - 0.35], at: [FL3.x, 2.2, FL3.z + COR.zl] },                    // in the car, its number over the doors
      room:    { eye: [FL3.x + 5.3, EYE, FL3.z - 2.9], at: [FL3.x + 3.2, 0.7, FL3.z - 5.6] },                     // 304: the beds, his bag, the lamp
      window:  { eye: [FL3.x + 5.0, EYE, FL3.z - 4.4], at: [FL3.x + 30, 3.0, FL3.z - 13.5] },                     // 304's window: the town and the far chedi (20 degrees left of straight out: townKit)
      door508: { eye: [FL5.x - 0.2, EYE, Z5 + doorZ(3) + 1.8], at: [FL5.x + 0.95, 1.3, Z5 + doorZ(3)] },          // before 508's door
      hall5:   { eye: [FL5.x, EYE, Z5 + 2.4], at: [FL5.x, 1.4, Z5 + COR.ze] },                                    // down the fifth floor from the lift
      car5:    { eye: [FL5.x - 0.2, EYE, Z5 + CAR.z1 - 0.45], at: [FL5.x, 1.5, Z5 + COR.zl - 1.0] },              // in the car on the fifth floor, looking out
      carL:    { eye: [LOB.x - 0.2, EYE, LB.z0 - 1.1], at: [LOB.x - 2.0, 1.35, LOB.z - 4.0] },                    // the lobby's car, its doors opening on Pim
      counter: { eye: [LOB.x - 2.4, EYE, LOB.z - 3.0], at: [PIM_AT, 1.4, LOB.z - 3.6] },               // at the counter
      sofas:   { eye: [LOB.x - 0.4, 1.35, LOB.z - 1.2], at: [LOB.x + 1.7, 0.75, LOB.z - 4.0] },                    // the lobby at one in the morning
      corner:  { eye: [LOB.x + 3.7, 1.18, LOB.z + 1.12], at: [LOB.x + 3.7, 0.85, LOB.z - 0.2] },                   // the breakfast corner (D): his chair, across the table to Lily's
      r214:    { eye: [R214.x + 5.3, EYE, R214.z - 2.9], at: [R214.x + 3.2, 0.7, R214.z - 5.6] },                  // 214, the light on
      r508:    { eye: [FL5.x + 1.6, EYE, Z5 + doorZ(3)], at: [FL5.x + 5.0, 1.1, Z5 + doorZ(3) + 1.2] }             // inside 508 (D)
    };
    /* where the walk test starts from (the spawn and the fifth floor's lift, where the ride up puts him), what he may walk
       in (stage.keepIn: his room, the third floor's corridor and lift, the fifth floor's), and the grounds a phase changes */
    const ARRIVALS = [{ what: 'the fifth floor, out of the lift', x: STATION.fifth.at.x, z: STATION.fifth.at.z },
                      { what: "the lobby's lift (the lift's film carries him down)", x: STATION.lift.at.x, z: STATION.lift.at.z }];
    /* (the decision's anchor is behind a scene change: reached from the fifth floor's lift, the film the teleport) */
    const PILE_VIA = { what: "the fifth floor's lift (its film carries him down to the lobby's)", x: STATION.fifth.at.x, z: STATION.fifth.at.z };
    const KEEP = { what: 'the two floors he walks (304, the corridors, the lifts)', boxes: [
      { minX: FL3.x + COR.x0, maxX: FL3.x + COR.x1, minZ: FL3.z + COR.ze, maxZ: FL3.z + CAR.z1 },
      { minX: FL3.x + COR.x1, maxX: FL3.x + RIN.x0, minZ: FL3.z + doorZ(1) - DOOR_W / 2, maxZ: FL3.z + doorZ(1) + DOOR_W / 2 },
      { minX: FL3.x + RIN.x0, maxX: FL3.x + RIN.x1, minZ: FL3.z + BAYS[1][1] + 0.06, maxZ: FL3.z + BAYS[1][0] - 0.06 },
      { minX: FL5.x + COR.x0, maxX: FL5.x + COR.x1, minZ: FL5.z + COR.ze, maxZ: FL5.z + CAR.z1 },
      { minX: LOB.x + CAR.x0, maxX: LOB.x + CAR.x1, minZ: LB.z0 - 0.12 - 1.6, maxZ: LB.z0 + 0.6 } ] };
    /* (the later grounds: c_play.js fills `enter`, as the play's phases put the world there) */
    const GROUNDS = [];
    /* the sky stands where the lens is (each pocket its own) */
    function worldSkyAt() { return { x: yaw.position.x, z: yaw.position.z }; }
    /* (the world's hotspots are the play's: c_play.js hotspots) */
    function worldHotspots(list) { return list; }
    const WORLD = { things, look: worldLook, light: worldLight, rest: worldRest, doorOpen, doorLed, doorReader, liftDoors, liftCall, liftNum, tubeK, tubesAll, curtainsAt, key: keyOn, doorGlass, plantAside, chairB, lightTable, lightCube, wallNear,
                    clock: wallClockAt, fanAt, mistAt, tv508, mist508, FLOORS, ROOMS,
                    place: { FL3, FL5, LOB, R214, COR, BAYS, CAR, RIN, LB, COUNTER, ST, doorZ },
                    state: () => ({ look: lookNameW, over: Object.assign({}, lookOver), clock: clockText, pocket: pocketW, waiting: [...waiting],
                                    doors: { '304': FLOORS[3].doors['304'].k, '508': FLOORS[5].doors['508'].k },
                                    lifts: { 3: FLOORS[3].lift.k, 5: FLOORS[5].lift.k, L: FLOORS.L.lift.k } }) };

    /* ====================================================== THE DRAWN SURFACES' HELPERS (chapter 3's own, as episode 4 and
       episode 5's chapters have them) */
//@@COPY 5050-5056 :: function rng(seed)
