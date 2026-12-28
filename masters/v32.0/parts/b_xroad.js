    /* ================================================================ SET B · NETHERAVON ROAD, BUILT (masters/v32.0/parts/
       b_xroad.js; the tracker's CP5.1; the plan's 4.4 and 6.2). `roadBuild()` is called from b_world.js where the stand-in
       road of M1 stood; everything it lays is placed by the road's own two numbers (s along, d to the right: b_world.js).

       WHAT IT IS BUILT FROM, SAID PLAINLY: the map's line of the real road, the real stop's code and name, the parks board's
       photograph of this road's own kind of tree, and what every such road in Singapore has (a two-lane carriageway with a
       broken white middle line, double yellow lines along both kerbs, precast kerbs, a concrete footway in slabs, a mown
       verge, sodium lamps on grey poles, an open drain with green railings at the foot of a bank, a chain-link boundary
       with a hedge behind it). NO PHOTOGRAPH OF THIS STRETCH ITSELF COULD BE REACHED (14 Dec 2026: street-level pictures
       refused by this machine's network, the trail guides served as web pages), so it is not claimed to be laid beside
       one; his own photographs of the road are asked once (the tracker's 7) and close it if they come.

       ACROSS IT (d, metres right of the footway's middle as he walks in), left to right:
         -19, -12.3   two walls of forest up the hospital's bank (pictures of the far: silhouettes, never looked straight at)
         -12 .. -6.1  the bank's undergrowth, rising 2.4 m
         -6.1 .. -5.2 the open drain (0.7 m deep), its green railing on the near side
         -5.2 .. -1.2 the left verge, mown, the old trees standing in it
         -1.2 .. 1.2  THE FOOTWAY: concrete slabs 2.4 m square
          1.2 .. 2.65 the kerbside verge: the lamps, the road's name plate, the bus stop's hardstanding
          2.65 .. 2.83 the kerb; the road 12.5 cm below it, to 9.77; the far kerb to 9.95
          9.95 .. 11.2 the far verge; the chalets' chain-link fence at 11.2; their hedge to 12.75; their lawn, three
                       chalets with dark tiled roofs, trees, and a far wall of trees at 46 (open to the sea between s 96
                       and 112: CP5.4 fills it)
       No lamp is a light (v9.4, v15.1): each is a painted pool and a glow, as M1 had them. */
    const RY54 = -0.125;                                             // the road's surface under the footway's
    const ROADTREES = [];                                            // every tree stood along it: { g, x, z, on } (roadCull)
    /* the road trees along the footway's bank side, in the road's own metres: [s, d, kind] (r a rain tree, a an angsana; a
       fourth number: how near its fuller body is drawn). ONE TABLE (v16.7): the trees are stood from it below, and the way
       back's game stages its encounters by it (c_zgame.js treeAhead: a crown to hang from, a trunk to step out behind) */
    const RTREES54 = [[34, -3.4, 'r'], [50, -4.5, 'a'], [68, -3.0, 'r'], [84, -4.6, 'a'], [101, -3.2, 'r'], [116, -4.4, 'a'],
                      [153, -4.5, 'a'], [170, -3.3, 'r'], [187, -4.6, 'a'], [204, -3.1, 'r'], [221, -4.4, 'a'], [238, -3.5, 'r'], [253, -4.5, 'a'],
                      [HE(181), -4.6, 'a'], [HE(191), -3.4, 'r', 10], [HE(238), -3.6, 'r', 10], [HE(258), -4.2, 'a']];
    const TUFT54 = {};                                               // each lamp's own grass, by the lamp's place along the road (its glow follows the lamp)
    const ROADBUSH = [];                                             // each stretch of the bank's plants: { x, z, on, ims } (roadCull)

    /* ---------------------------------------------- a ribbon along the road: from s0 to s1, from the lateral d0 at height y0 to
       d1 at y1 (d0 = d1 stands it upright). Its picture is laid u ACROSS (metres from d0's edge, from o.u0) and v ALONG (the
       road's own s), so slab joints, dashes and wheel tracks run true round the bend; o.swap lays u along and v across (a
       wall's picture that runs with the road). It faces up (or, upright, to the left of the walk in); o.flip turns it */
    function ribbon(mat, s0, s1, d0, d1, y0 = 0, y1 = y0, o = {}) {
      const Bt = batchOf(mat), step = o.step || 2, u0 = o.u0 || 0, w = Math.hypot(d1 - d0, y1 - y0);
      for (let s = s0; s < s1 - 1e-6; s += step) {
        const e = Math.min(s1, s + step), a = roadPos(s, d0), b = roadPos(s, d1), c = roadPos(e, d1), d = roadPos(e, d0);
        const A = [a[0], y0, a[1]], Bp = [b[0], y1, b[1]], C = [c[0], y1, c[1]], D = [d[0], y0, d[1]];
        const ux = Bp[0] - A[0], uy = Bp[1] - A[1], uz = Bp[2] - A[2], vx = D[0] - A[0], vy = D[1] - A[1], vz = D[2] - A[2];
        let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
        const uv = (ac, al) => (o.swap ? [al, ac] : [ac, al]);
        const P = o.flip ? [A, C, Bp, A, D, C] : [A, Bp, C, A, C, D];
        const U = o.flip ? [uv(u0, s), uv(u0 + w, e), uv(u0 + w, s), uv(u0, s), uv(u0, e), uv(u0 + w, e)]
                         : [uv(u0, s), uv(u0 + w, s), uv(u0 + w, e), uv(u0, s), uv(u0 + w, e), uv(u0, e)];
        const k = o.flip ? -1 : 1;
        for (let i = 0; i < 6; i++) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(nx * k, ny * k, nz * k); Bt.u.push(U[i][0], U[i][1]); }
      }
    }
    /* a point by the road's own numbers, as a three-number place */
    const at3 = (s, d, y = 0) => { const p = roadPos(s, d); return [p[0], y, p[1]]; };

    /* ---------------------------------------------- THE ROAD'S OWN SURFACES, painted here at their real sizes */
    /* THE CARRIAGEWAY, its whole 7 m across and 14 m of its length: fine dark aggregate; two paler, polished wheel tracks a
       lane; the oil line down each lane's middle; trench repairs with sealed edges; sealed cracks; dust and leaf-fall
       along both kerbs. It repeats along the road only */
    function wRoad54(seed) {
      const W = 512, H = 1024, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 7.0, pl = H / 14.0;
      x.fillStyle = '#2c2d30'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < 60000; i++) { const v = 22 + r() * 74; x.fillStyle = `rgba(${v},${v},${v + 3},${0.2 + r() * 0.3})`; x.fillRect(r() * W, r() * H, 1, 1); }
      for (const lane of [0, 3.5]) for (const off of [0.95, 2.55]) { const cx = (lane + off) * pm, hw = 0.44 * pm, g = x.createLinearGradient(cx - hw, 0, cx + hw, 0);
        g.addColorStop(0, 'rgba(126,124,118,0)'); g.addColorStop(0.5, 'rgba(126,124,118,0.17)'); g.addColorStop(1, 'rgba(126,124,118,0)'); x.fillStyle = g; x.fillRect(cx - hw, 0, hw * 2, H); }
      for (const lane of [0, 3.5]) { const cx = (lane + 1.75) * pm; for (let y = 0; y < H; y += 5) { const w = (0.22 + r() * 0.22) * pm; x.fillStyle = `rgba(6,6,8,${0.05 + r() * 0.1})`; x.fillRect(cx - w / 2 + (r() - 0.5) * 7, y, w, 6); } }
      /* trench repairs: a newer, blacker asphalt in a long rectangle, its edge sealed with a bead of bitumen */
      for (const [px, py, pw, ph] of [[0.5, 1.6, 1.1, 4.4], [4.3, 8.2, 2.2, 1.3], [2.9, 11.6, 0.8, 3.6]]) for (const oy of [-H, 0, H]) {
        const X0 = px * pm, Y0 = py * pl + oy, Wp = pw * pm, Hp = ph * pl;
        if (Y0 > H || Y0 + Hp < 0) continue;
        x.fillStyle = 'rgba(12,12,14,0.5)'; x.fillRect(X0, Y0, Wp, Hp);
        for (let i = 0; i < Wp * Hp / 22; i++) { const v = 30 + r() * 44; x.fillStyle = `rgba(${v},${v},${v},0.22)`; x.fillRect(X0 + r() * Wp, Y0 + r() * Hp, 1, 1); }
        x.strokeStyle = 'rgba(4,4,5,0.75)'; x.lineWidth = 2.2; x.strokeRect(X0, Y0, Wp, Hp); }
      /* sealed cracks: wandering beads of bitumen */
      for (let k = 0; k < 7; k++) { let px = r() * W, py = r() * H; const a0 = (r() < 0.6 ? Math.PI / 2 : 0) + (r() - 0.5) * 0.5;
        x.strokeStyle = 'rgba(5,5,6,0.6)'; x.lineWidth = 1.6 + r() * 1.2; x.lineCap = 'round'; x.beginPath(); x.moveTo(px, py);
        for (let i = 0; i < 30; i++) { const a = a0 + (r() - 0.5) * 0.9; px += Math.cos(a) * 9; py += Math.sin(a) * 9; x.lineTo(px, py); } x.stroke(); }
      /* the kerbs' dust, and what falls from the trees and is blown to the edge */
      for (const side of [0, 1]) { const g = x.createLinearGradient(side ? W : 0, 0, side ? W - 0.55 * pm : 0.55 * pm, 0);
        g.addColorStop(0, 'rgba(120,104,78,0.34)'); g.addColorStop(1, 'rgba(120,104,78,0)'); x.fillStyle = g; x.fillRect(side ? W - 0.55 * pm : 0, 0, 0.55 * pm, H);
        for (let i = 0; i < 520; i++) { const dx = Math.pow(r(), 2.2) * 0.5 * pm, px = side ? W - 2 - dx : 2 + dx, py = r() * H, a = r() * 6.28, L = 2 + r() * 3.4;
          x.fillStyle = ['rgba(150,112,48,0.75)', 'rgba(118,84,40,0.7)', 'rgba(170,140,66,0.7)', 'rgba(84,62,36,0.75)'][Math.floor(r() * 4)];
          x.beginPath(); x.ellipse(px, py, L, L * 0.42, a, 0, 6.2832); x.fill(); } }
      wSpots(x, W, H, r, 70, 0.045, 24, 110);
      return c;
    }
    /* THE FOOTWAY: one slab, 2.4 m square: broom-finished concrete (the broom drawn across the walk), a tooled joint along
       the slab's end with its pale arris, the two edges dark with algae where the grass keeps them damp, old stains, gum */
    function wFoot54(seed) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = '#86837b'; x.fillRect(0, 0, W, W);
      wSpots(x, W, W, r, 80, 0.06, 30, 130); wSpots(x, W, W, r, 200, 0.04, 4, 18);
      for (let i = 0; i < 9000; i++) { const v = 84 + r() * 96; x.fillStyle = `rgba(${v},${v - 2},${v - 7},${0.14 + r() * 0.24})`; x.fillRect(r() * W, r() * W, 1 + r(), 1); }
      for (let y = 0; y < W; y += 2) { x.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,250'},${0.012 + r() * 0.03})`; x.fillRect(0, y + r(), W, 1); }
      for (const side of [0, 1]) { const g = x.createLinearGradient(side ? W : 0, 0, side ? W - 46 : 46, 0);
        g.addColorStop(0, 'rgba(24,34,20,0.62)'); g.addColorStop(0.4, 'rgba(30,38,24,0.26)'); g.addColorStop(1, 'rgba(30,38,24,0)'); x.fillStyle = g; x.fillRect(side ? W - 46 : 0, 0, 46, W);
        for (let i = 0; i < 420; i++) { const q = 0.8 + r() * 2.6, px = side ? W - r() * r() * 34 : r() * r() * 34, py = r() * W;
          x.fillStyle = `rgba(${20 + r() * 16},${32 + r() * 18},${18 + r() * 10},${0.16 + r() * 0.2})`; x.beginPath(); x.ellipse(px, py, q, q * (0.5 + r() * 0.5), r() * 3, 0, 6.2832); x.fill(); } }
      for (let i = 0; i < 9; i++) { const px = 40 + r() * (W - 80), py = r() * W, q = 14 + r() * 40, g = x.createRadialGradient(px, py, 0, px, py, q);
        g.addColorStop(0, `rgba(40,36,30,${0.14 + r() * 0.14})`); g.addColorStop(1, 'rgba(40,36,30,0)'); x.fillStyle = g; x.fillRect(px - q, py - q, q * 2, q * 2); }
      for (let i = 0; i < 7; i++) { x.fillStyle = `rgba(22,22,22,${0.5 + r() * 0.3})`; x.beginPath(); x.ellipse(50 + r() * (W - 100), r() * W, 2.2 + r() * 2.4, 1.8 + r() * 2, r() * 3, 0, 6.2832); x.fill(); }
      { let px = 120 + r() * 240, py = 0; x.strokeStyle = 'rgba(40,38,34,0.42)'; x.lineWidth = 0.9; x.beginPath(); x.moveTo(px, py);
        for (let i = 0; i < 40; i++) { px += (r() - 0.5) * 16; py += 6 + r() * 10; x.lineTo(px, py); if (py > W * 0.7) break; } x.stroke(); }
      /* the joint across the walk, at the slab's end (the picture's top and bottom edge meet in it) */
      x.fillStyle = 'rgba(22,22,20,0.9)'; x.fillRect(0, 0, W, 2.4); x.fillRect(0, W - 2.4, W, 2.4);
      x.fillStyle = 'rgba(210,206,196,0.28)'; x.fillRect(0, 2.4, W, 1.6); x.fillRect(0, W - 4, W, 1.6);
      return c;
    }
    /* MOWN GRASS at night, 3 m square: short blades in a dozen greens, the sun-dried ones straw, bare earth worn through,
       and the fallen leaves nobody sweeps off a verge */
    function wGrass54(seed, leaf = 260) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = '#2f3a22'; x.fillRect(0, 0, W, W);
      wSpots(x, W, W, r, 120, 0.07, 16, 90);
      for (let i = 0; i < 6; i++) { const px = r() * W, py = r() * W, q = 18 + r() * 44; for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { const g = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, q);
        g.addColorStop(0, 'rgba(74,60,42,0.5)'); g.addColorStop(1, 'rgba(74,60,42,0)'); x.fillStyle = g; x.fillRect(px + ox - q, py + oy - q, q * 2, q * 2); } }
      x.lineCap = 'round';
      for (let i = 0; i < 26000; i++) { const px = r() * W, py = r() * W, a = -Math.PI / 2 + (r() - 0.5) * 1.5, L = 2.5 + r() * 5, t = r();
        x.strokeStyle = t < 0.08 ? `rgba(${128 + r() * 40},${120 + r() * 30},${60 + r() * 20},0.5)` : `rgba(${34 + r() * 46},${52 + r() * 60},${22 + r() * 26},${0.4 + r() * 0.4})`;
        x.lineWidth = 0.8 + r() * 0.7; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke(); }
      for (let i = 0; i < leaf; i++) { const px = r() * W, py = r() * W, L = 2.4 + r() * 3.6;
        x.fillStyle = ['rgba(142,104,44,0.85)', 'rgba(110,78,36,0.8)', 'rgba(164,134,60,0.8)', 'rgba(78,56,32,0.85)', 'rgba(126,60,30,0.7)'][Math.floor(r() * 5)];
        x.beginPath(); x.ellipse(px, py, L, L * 0.45, r() * 6.28, 0, 6.2832); x.fill(); }
      return c;
    }
    /* A PRECAST KERB, 0.3 m of its face and top by one unit's length (0.92 m): weathered concrete, a joint at the unit's end,
       tyre-black rubbed along its road edge */
    function wKerb54(seed) {
      const [c, x] = wCanvas(64, 256), r = rng(seed);
      x.fillStyle = '#8f8c84'; x.fillRect(0, 0, 64, 256);
      for (let i = 0; i < 2600; i++) { const v = 96 + r() * 80; x.fillStyle = `rgba(${v},${v - 2},${v - 6},${0.16 + r() * 0.24})`; x.fillRect(r() * 64, r() * 256, 1, 1); }
      wSpots(x, 64, 256, r, 24, 0.09, 6, 30);
      { const g = x.createLinearGradient(64, 0, 34, 0); g.addColorStop(0, 'rgba(14,14,14,0.5)'); g.addColorStop(1, 'rgba(14,14,14,0)'); x.fillStyle = g; x.fillRect(34, 0, 30, 256); }
      x.fillStyle = 'rgba(20,20,18,0.92)'; x.fillRect(0, 0, 64, 2); x.fillRect(0, 254, 64, 2);
      x.fillStyle = 'rgba(40,52,30,0.35)'; for (let i = 0; i < 40; i++) x.fillRect(r() * 64, r() < 0.5 ? r() * 6 : 250 + r() * 6, 2 + r() * 4, 1 + r() * 2);
      return c;
    }
    /* ROAD PAINT, worn: the thermoplastic's own grain, chipped where tyres cross it (its colour is the material's) */
    function wPaint54(seed) {
      const [c, x] = wCanvas(64, 256), r = rng(seed);
      x.fillStyle = '#e8e6de'; x.fillRect(0, 0, 64, 256);
      for (let i = 0; i < 1500; i++) { const v = 150 + r() * 90; x.fillStyle = `rgba(${v},${v},${v - 6},${0.2 + r() * 0.3})`; x.fillRect(r() * 64, r() * 256, 1 + r(), 1 + r()); }
      for (let i = 0; i < 46; i++) { const q = 1.5 + r() * 5; x.fillStyle = `rgba(40,40,42,${0.35 + r() * 0.4})`; x.beginPath(); x.ellipse(r() * 64, r() * 256, q, q * (0.4 + r() * 0.6), r() * 3, 0, 6.2832); x.fill(); }
      return c;
    }
    /* FALLEN LEAVES, a drift of them 2 m across on clear glass (the picture's own alpha): dry leaves 4 to 7 cm long, each
       a pointed blade with its midrib, in the browns and dull yellows of a week on the ground; the rain tree's own
       leaflets, a centimetre long, scattered among them; a few twigs. Thick at its middle, thinning out.
       (The first drift was painted as plain ovals in bright orange, red and green: sweets on a pavement, seen in its own
       picture looking down, 14 Dec 2026) */
    function wLitter54(seed) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed);
      x.clearRect(0, 0, W, W);
      const spot = () => { const a = r() * 6.2832, q = Math.pow(r(), 0.75) * 240; return [W / 2 + Math.cos(a) * q, W / 2 + Math.sin(a) * q, q]; };
      for (let i = 0; i < 26; i++) { const [px, py, q] = spot(); if (r() < q / 300) continue; const a = r() * 6.2832, L = 14 + r() * 26;
        x.strokeStyle = `rgba(${52 + r() * 24},${40 + r() * 16},${28 + r() * 10},0.95)`; x.lineWidth = 1.2 + r() * 1.2; x.lineCap = 'round';
        x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke(); }
      for (let i = 0; i < 620; i++) { const [px, py, q] = spot(); if (r() < q / 290) continue; const a = r() * 6.2832, L = 2.2 + r() * 1.6;
        x.fillStyle = [`rgb(${110 + r() * 30},${96 + r() * 24},${40 + r() * 14})`, `rgb(${84 + r() * 20},${70 + r() * 18},${36 + r() * 10})`, `rgb(${64 + r() * 20},${72 + r() * 22},${34 + r() * 12})`][Math.floor(r() * 3)];
        x.beginPath(); x.ellipse(px, py, L, L * 0.42, a, 0, 6.2832); x.fill(); }
      for (let i = 0; i < 330; i++) { const [px, py, q] = spot(); if (r() < q / 270) continue; const a = r() * 6.2832, L = 5 + r() * 4.2, wd = L * (0.3 + r() * 0.16), t = r();
        const col = t < 0.5 ? [86 + r() * 26, 62 + r() * 18, 34 + r() * 10] : t < 0.8 ? [64 + r() * 20, 46 + r() * 14, 28 + r() * 8] : t < 0.93 ? [118 + r() * 26, 98 + r() * 20, 44 + r() * 12] : [70 + r() * 16, 78 + r() * 20, 36 + r() * 10];
        x.save(); x.translate(px, py); x.rotate(a);
        x.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`;
        x.beginPath(); x.moveTo(-L, 0); x.quadraticCurveTo(0, -wd * 1.9, L, 0); x.quadraticCurveTo(0, wd * 1.9, -L, 0); x.fill();
        x.strokeStyle = 'rgba(28,20,12,0.6)'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(-L, 0); x.lineTo(L * 1.18, 0); x.stroke();
        x.strokeStyle = 'rgba(255,236,190,0.12)'; x.lineWidth = 0.7; x.beginPath(); x.moveTo(-L * 0.6, -wd * 0.45); x.quadraticCurveTo(0, -wd * 0.95, L * 0.6, -wd * 0.45); x.stroke();
        x.restore(); }
      return c;
    }
    /* CHAIN-LINK, 0.4 m of it: galvanised wire 4 mm thick in diamonds 6.7 cm across, on clear glass (the first was drawn a
       centimetre thick and near white: a garden trellis, seen in its own picture at the fence) */
    function wMesh54() {
      const W = 256, [c, x] = wCanvas(W, W);
      x.clearRect(0, 0, W, W); x.lineCap = 'square';
      for (const pass of [0, 1]) { x.strokeStyle = pass ? '#6e746c' : '#2a2e2a'; x.lineWidth = pass ? 2.4 : 3.4; const o = pass ? 0 : 0.8;
        for (let k = -W; k <= W * 2; k += W / 6) { x.beginPath(); x.moveTo(k + o, 0); x.lineTo(k + W + o, W); x.stroke(); x.beginPath(); x.moveTo(k + o, W); x.lineTo(k + W + o, 0); x.stroke(); } }
      return c;
    }
    /* A CLIPPED HEDGE's face, 1.6 m of it: small dark leaves, lapped, a few catching light */
    function wLeaves54(seed, base = [20, 34, 18], bright = 0.12) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; x.fillRect(0, 0, W, W);
      wSpots(x, W, W, r, 140, 0.12, 10, 60);
      for (let i = 0; i < 9000; i++) { const px = r() * W, py = r() * W, L = 3 + r() * 5, a = r() * 6.28, t = r();
        const g = t < bright ? [70 + r() * 40, 98 + r() * 44, 46 + r() * 20] : [base[0] - 8 + r() * 30, base[1] - 10 + r() * 44, base[2] - 8 + r() * 20];
        x.fillStyle = `rgba(${g[0] | 0},${g[1] | 0},${g[2] | 0},${0.55 + r() * 0.4})`;
        for (const ox of [-W, 0, W]) for (const oy of [-W, 0, W]) { if (px + ox < -8 || px + ox > W + 8 || py + oy < -8 || py + oy > W + 8) continue;
          x.beginPath(); x.ellipse(px + ox, py + oy, L, L * 0.5, a, 0, 6.2832); x.fill(); } }
      return c;
    }
    /* A WALL OF TREES seen far off at night, 40 m of it: crowns heaped against the sky as one dark shape on clear glass, a
       little of the sky's light on their tops. A picture of the far, never looked straight at (v24.22) */
    function wTreeWall54(seed, crowns = 46, solid = false) {
      const W = 1024, H = 512, [c, x] = wCanvas(W, H), r = rng(seed);
      x.clearRect(0, 0, W, H);
      const blob = (px, py, q, col) => { for (const ox of [-W, 0, W]) { if (px + ox + q < 0 || px + ox - q > W) continue; x.fillStyle = col; x.beginPath(); x.ellipse(px + ox, py, q, q * (0.62 + r() * 0.3), 0, 0, 6.2832); x.fill(); } };
      /* (CP5.3 and his R6, build 89's car park picture: from fifty metres this wall stood as a black slab with a straight top,
         and behind the chalets' fence as a flat black band. Its crowns were packed so close that a fifth of the way down it
         was solid: the bumps were a tenth of its height and the distance smoothed them away. A real tree line rises and
         falls over most of its height, with sky between its crowns and trunks under the tall ones: the solid band is its
         lowest quarter now, each crown's top anywhere from a tenth to two thirds of the way down, tall ones on trunks) */
      x.fillStyle = '#0b0f0b'; x.fillRect(0, H * 0.74, W, H * 0.26);
      for (let i = 0; i < Math.round(crowns * 0.62); i++) { const px = r() * W, top = H * (0.1 + r() * r() * 0.58), q = 36 + r() * 62;
        if (top < H * 0.42) { x.fillStyle = '#0b0f0b'; for (const ox of [-W, 0, W]) { const tx = px + ox; x.fillRect(tx - 3 - q * 0.04, top + q * 0.8, 6 + q * 0.08, H * 0.74 - (top + q * 0.8) + 2); } }
        /* (`solid`, R6's sweep of build 114: seen across from the footway, a wall with sky between its trunks stood as flat black
           crowns on sticks, cut from card, on both sides of the road. A forest's edge at night is dark under its crowns all the
           way down: only its crown line meets the sky. No draw of `r` is added, so every crown stands where it stood) */
        if (solid) { x.fillStyle = '#0b0f0b'; for (const ox of [-W, 0, W]) x.fillRect(px + ox - q * 0.95, top + q * 0.75, q * 1.9, H * 0.74 - (top + q * 0.75) + 2); }
        blob(px, top + q * 0.6, q, '#0b0f0b');
        for (let k = 0; k < 7; k++) blob(px + (r() - 0.5) * q * 1.7, top + q * (0.3 + r() * 1.0), q * (0.26 + r() * 0.32), '#0b0f0b'); }
      /* low growth along the foot, so the band's top is never a ruled line */
      for (let i = 0; i < 70; i++) blob(r() * W, H * (0.66 + r() * 0.1), 14 + r() * 26, '#0b0f0b');
      /* (R6's sweep of builds 115 and 116: a solid wall still showed a slit of sky a hand's width, in four of its pictures.
         Read in the picture alone (116): no notch from the top, but holes UNDER the crowns' edges, where a crown's small
         outer clumps stood past the dark it was filled down with (the far wall: 34 columns of the picture, the largest 167 px
         tall). Its outline is read column by column; every column is dark from its first leaf down to its foot, and every
         notch narrower than 80 px is closed to its lower shoulder, the closing drawn as small crowns, never as a ruled edge.
         A stream of its own draws them, so every crown and speck of `r` stands where it stood) */
      if (solid) { const r2 = rng(seed + 7919), img = x.getImageData(0, 0, W, H).data, top = new Float32Array(W);
        const blob2 = (px, py, q) => { for (const ox of [-W, 0, W]) { if (px + ox + q < 0 || px + ox - q > W) continue; x.beginPath(); x.ellipse(px + ox, py, q, q * (0.62 + r2() * 0.3), 0, 0, 6.2832); x.fill(); } };
        for (let i = 0; i < W; i++) { let y = 0; while (y < H && img[(y * W + i) * 4 + 3] < 128) y++; top[i] = y; }
        const R = 40, lo = new Float32Array(W), clo = new Float32Array(W);
        for (let i = 0; i < W; i++) { let m = H; for (let k = -R; k <= R; k++) m = Math.min(m, top[(i + k + W) % W]); lo[i] = m; }
        for (let i = 0; i < W; i++) { let m = 0; for (let k = -R; k <= R; k++) m = Math.max(m, lo[(i + k + W) % W]); clo[i] = m; }
        x.fillStyle = '#0b0f0b';
        for (let i = 0; i < W; i++) { const t0 = top[i] > clo[i] + 2 ? clo[i] + 8 : top[i]; if (t0 < H) x.fillRect(i, t0, 1, H - t0); }
        for (let i = 0; i < W; i += 9) if (top[i] > clo[i] + 6) { const q = 10 + r2() * 14; blob2(i + (r2() - 0.5) * 6, clo[i] + q * 0.7, q); } }
      leafEdge54(x, W, H, seed + 31337, true);
      /* the crowns' tops, where the lit sky reaches the leaves: only inside the shape */
      x.globalCompositeOperation = 'source-atop';
      for (let i = 0; i < 2600; i++) { const px = r() * W, py = H * (0.06 + r() * 0.6), q = 3 + r() * 9;
        x.fillStyle = `rgba(${40 + r() * 26},${52 + r() * 30},${40 + r() * 20},${0.05 + r() * 0.1})`; x.beginPath(); x.ellipse(px, py, q, q * 0.6, 0, 0, 6.2832); x.fill(); }
      /* (the same sweep: a solid wall seen across the bank from the footway, seven metres off, was its lower half, and that
         half was flat black. The leaves' faint light goes on down it, from a stream of its own) */
      if (solid) { const r3 = rng(seed + 104729);
        for (let i = 0; i < 1800; i++) { const px = r3() * W, py = H * (0.55 + r3() * 0.4), q = 3 + r3() * 9;
          x.fillStyle = `rgba(${40 + r3() * 26},${52 + r3() * 30},${40 + r3() * 20},${0.04 + r3() * 0.08})`; x.beginPath(); x.ellipse(px, py, q, q * 0.6, 0, 0, 6.2832); x.fill(); } }
      { const g = x.createLinearGradient(0, H * 0.4, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
      x.globalCompositeOperation = 'source-over';
      return c;
    }
    /* A CLUMP OF THOSE TREES, 12 m of it, rising from nothing at either side and as tall as the wall's tallest crown across
       its middle: stood before a far wall's end, which it hides */
    function wTreeClump54(seed) {
      const W = 512, H = 512, [c, x] = wCanvas(W, H), r = rng(seed);
      x.clearRect(0, 0, W, H);
      const env = (u) => Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.8);     // 0 at either side, 1 across the middle
      x.fillStyle = '#0b0f0b';
      x.beginPath(); x.moveTo(0, H);
      for (let i = 0; i <= 64; i++) { const u = i / 64; x.lineTo(u * W, H * (1 - 0.8 * env(u))); }
      x.lineTo(W, H); x.closePath(); x.fill();
      for (let i = 0; i < 38; i++) { const u = 0.05 + r() * 0.9, e = env(u), qr = (22 + r() * 40) * (0.4 + 0.6 * e);
        const px = Math.min(W - qr * 1.4 - 3, Math.max(qr * 1.4 + 3, u * W)), top = H * (1 - (0.83 + r() * 0.11) * e);
        x.beginPath(); x.ellipse(px, top + qr * 0.6, qr, qr * (0.62 + r() * 0.3), 0, 0, 6.2832); x.fill();
        for (let k = 0; k < 7; k++) { const q2 = qr * (0.28 + r() * 0.34), bx = Math.min(W - q2 - 2, Math.max(q2 + 2, px + (r() - 0.5) * qr * 1.9));
          x.beginPath(); x.ellipse(bx, Math.min(H - 2, top + qr * (0.3 + r() * 1.1)), q2, q2 * (0.62 + r() * 0.3), 0, 0, 6.2832); x.fill(); } }
      leafEdge54(x, W, H, seed + 31337, false);
      x.globalCompositeOperation = 'source-atop';
      for (let i = 0; i < 900; i++) { const px = r() * W, py = H * (0.04 + r() * 0.62), q2 = 3 + r() * 9;
        x.fillStyle = `rgba(${40 + r() * 26},${52 + r() * 30},${40 + r() * 20},${0.05 + r() * 0.1})`; x.beginPath(); x.ellipse(px, py, q2, q2 * 0.6, 0, 0, 6.2832); x.fill(); }
      { const g = x.createLinearGradient(0, H * 0.4, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)'); x.fillStyle = g; x.fillRect(0, 0, W, H); }
      x.globalCompositeOperation = 'source-over';
      return c;
    }
    /* CLAY ROOF TILES in courses, 2 m of them: each tile its own shade, lichen-dark in the laps */
    function wTile54(seed) {
      const W = 256, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = '#4a2a20'; x.fillRect(0, 0, W, W);
      for (let row = 0; row < 8; row++) for (let col = -1; col < 9; col++) { const tx0 = col * 32 + (row % 2) * 16, ty0 = row * 32, v = r();
        x.fillStyle = `rgb(${(74 + v * 34) | 0},${(40 + v * 16) | 0},${(30 + v * 12) | 0})`; x.fillRect(tx0 + 1, ty0 + 1, 30, 30);
        const g = x.createLinearGradient(0, ty0, 0, ty0 + 32); g.addColorStop(0, 'rgba(0,0,0,0.42)'); g.addColorStop(0.3, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(tx0, ty0, 32, 32); }
      wSpots(x, W, W, r, 60, 0.1, 8, 40);
      return c;
    }

    /* ---------------------------------------------- a low house with a hipped roof, stood by the road's numbers: its long side
       along the road, `front` the side toward it. Walls of weathered render, a tiled roof with eaves, dark windows; `lit`
       gives it one curtained window with a lamp behind and a porch light (painted: no light is added) */
    function chalet54(M_, s, d, len, dep, o = {}) {
      const R = roadAt(s), c = roadPos(s, d), tx = R.tx, tz = R.tz, nx = -R.tz, nz = R.tx;
      const P = (u, v, y) => [c[0] + tx * u + nx * v, y, c[1] + tz * u + nz * v];
      const hl = len / 2, hd = dep / 2, wh = 2.9, ev = 0.75, rh = wh + (hd + ev) * 0.52;
      /* walls (the road sees the one toward it and the two ends) */
      quad(M_.wall, P(hl, -hd, 0), P(-hl, -hd, 0), P(-hl, -hd, wh), P(hl, -hd, wh));
      quad(M_.wall, P(-hl, hd, 0), P(hl, hd, 0), P(hl, hd, wh), P(-hl, hd, wh));
      quad(M_.wall, P(-hl, -hd, 0), P(-hl, hd, 0), P(-hl, hd, wh), P(-hl, -hd, wh));
      quad(M_.wall, P(hl, hd, 0), P(hl, -hd, 0), P(hl, -hd, wh), P(hl, hd, wh));
      /* the roof: two long slopes and two hips, the eaves out past the walls */
      const el = hl + ev, ed = hd + ev, rl = Math.max(0.4, hl - hd);
      planar(M_.roof, [P(el, -ed, wh), P(-el, -ed, wh), P(-rl, 0, rh), P(rl, 0, rh)]);
      planar(M_.roof, [P(-el, ed, wh), P(el, ed, wh), P(rl, 0, rh), P(-rl, 0, rh)]);
      tri(M_.roof, P(-el, -ed, wh), P(-el, ed, wh), P(-rl, 0, rh));
      tri(M_.roof, P(el, ed, wh), P(el, -ed, wh), P(rl, 0, rh));
      /* the eaves' underside, so the roof has a thickness from the road */
      quad(M_.dark, P(-el, -ed, wh), P(el, -ed, wh), P(el, -hd, wh - 0.02), P(-el, -hd, wh - 0.02));
      /* windows and a door on the road's side, 2 cm proud of the wall (never on its plane: v19.3) */
      const f = -hd - 0.02;
      for (const u of [-hl + 1.5, -hl + 4.0, hl - 2.6]) quad(o.lit != null && Math.abs(o.lit - u) < 0.05 ? M_.lamp : M_.pane, P(u + 0.6, f, 1.0), P(u - 0.6, f, 1.0), P(u - 0.6, f, 2.2), P(u + 0.6, f, 2.2));
      quad(M_.pane, P(0.55, f, 0), P(-0.45, f, 0), P(-0.45, f, 2.1), P(0.55, f, 2.1));
      if (o.lit != null) { const w = P(o.lit, f - 0.02, 1.6); glow(w[0], w[1], w[2], 2.2, 0xffc890, 0.3, 'lamps', gR);
        const pl = P(1.4, -hd - 0.5, 2.5); glow(pl[0], pl[1], pl[2], 1.0, 0xffdcae, 0.8, 'lamps', gR);
        const pg = P(1.4, -hd - 1.6, 0.03); pool(pg[0], pg[1], pg[2], 6, 5, 0xffc890, 0.22, { look: 'lamps', parent: gR }); }
    }

    /* ================================================================ THE BUILDING OF IT */
    function roadBuild() {
      /* (the bank, its drain and its plants run from the village to where the hill rises, B0 to B1, and again past it
         round the bend, C0 to C1; the hill between them is CP5.2's: b_yhill.js) */
      const q = rng(54100), B0 = 18, B1 = HE(184), C0 = HE(232), C1 = HE(262), BANKS = [[B0, B1], [C0, C1]];
      /* (THE TREE's roots lie across the drain's line, 7 m of them: the trench goes into a pipe each side of them, a
         headwall at each end as at the bank's own ends, its railing stops there, and the verge runs on to the bank's
         foot between) */
      const TG0 = RS.tree - 5.6, TG1 = RS.tree + 5.6, DRAINS = [[B0, TG0], [TG1, B1], [C0, C1]];
      const RD0 = XS.kerb + 0.03, RD1 = XS.far - 0.03, MID = (XS.kerb + XS.far) / 2;
      const night = (m, k = 0.6) => { m.color.multiplyScalar(k); return m; };
      /* (painted darker than a day's: the scene's light is one for the whole chapter and the torch adds to it) */
      const mRoad = night(M({ map: wPic(wRoad54(54101), 7.0, 14.0), roughness: 0.94 }));
      const mFootW = night(M({ map: wPic(wFoot54(54102), 2.4, 2.4), roughness: 0.9 }));
      const mVerge = night(M({ map: wPic(wGrass54(54103), 3.0, 3.0), roughness: 1 }), 0.7);
      const mLawn = night(M({ map: wPic(wGrass54(54104, 40), 4.0, 4.0), roughness: 1 }), 0.45);
      const mKerbW = night(M({ map: wPic(wKerb54(54105), 0.3, 0.92), roughness: 0.88 }));
      const mLineW = night(M({ map: wPic(wPaint54(54106), 0.24, 1.0), roughness: 0.7 }), 0.62);
      const mLineY = night(M({ map: wPic(wPaint54(54107), 0.24, 1.0), color: 0xe8b21c, roughness: 0.7 }), 0.5);
      const mDrain = night(M({ map: wPic(wConcrete(54108), 1.6, 1.6), roughness: 0.92 }), 0.42);
      const mDrainBed = M({ color: 0x0c0e0c, roughness: 0.72, metalness: 0.1 });          // (28 Dec 2026: at 0.25 it threw the night's own low light back as a white strip down the trench, seen looking along it at 127 m)
      const mRail = M({ color: 0x244a30, roughness: 0.5, metalness: 0.35 });
      const mPost = M({ color: 0x5a5e5a, roughness: 0.55, metalness: 0.5 });
      const mMesh = night(M({ map: wPic(wMesh54(), 0.4, 0.4), alphaTest: 0.34, side: THREE.DoubleSide, roughness: 0.7, metalness: 0.3 }), 0.7);
      for (const m of [mRail, mPost, mMesh]) lampLit(m, { k: 0.3, night: 0.45 });
      const mHedgeW = hedge54(wPic(wLeaves54(54109), 1.6, 1.6), 1.6, 1.6);
      const mUnder = night(M({ map: wPic(wLeaves54(54110, [15, 22, 13], 0.015), 2.6, 2.6), roughness: 1 }), 0.5);
      const mLitter = night(M({ map: wPic(wLitter54(54111), 1, 1), alphaTest: 0.5, roughness: 1 }), 0.62);
      lampLit(mUnder, { k: 1.1, night: 0.45 });
      /* (the nearest wall a third darker than it was painted: 12 m from the path, his torch does not reach it, and at its
         full brightness its leaves stood as a pattern of pale dots behind every trunk he looked past: 14 Dec 2026) */
      const wallA = forest54(wPic(wTreeWall54(54112, 46, true), 40, 10.2), 40, 10.2, 0x9aa09a);                  // (v35.0: his torch finds its leaves)
      const wallB = B({ map: wPic(wTreeWall54(54113, 60, true), 52, 16.4), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xb0b6b0 });
      const wallC = B({ map: wPic(wTreeWall54(54114, 54, true), 46, 13.3), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xc4c8c4 });
      const wallEnd = forest54(wPic(wTreeClump54(54115), 12, 14), 12, 14, 0xc4c8c4);
      const wallEndB = B({ map: wPic(wTreeClump54(54117), 12, 21), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xb0b6b0 });
      /* (a wall's picture is laid once up its height and many times along it: laid to wrap both ways, its top edge took
         the picture's bottom row, the trunks' dark feet, and stood as a line one pixel thick across the sky above every
         wall whose ribbon is exactly its picture's height: seen over the chalets' side, 14 Dec 2026) */
      for (const m of [wallA, wallB, wallC, wallEnd, wallEndB]) { m.map.wrapT = THREE.ClampToEdgeWrapping; m.map.needsUpdate = true; }
      { const E54 = [46, HE(186), HE(234), HE(258)]; ends54(wallA, E54, 40, 10.2); ends54(wallB, E54, 52, 16.4); ends54(wallC, [114, L1 + 8, 0, 0], 46, 13.3); }
      const MC = { wall: night(M({ map: wPic(wWeather('#cfc8b8', 54115), 3.0, 3.0), roughness: 0.9 }), 0.5), roof: night(M({ map: wPic(wTile54(54116), 2.0, 2.0), roughness: 0.85, side: THREE.DoubleSide }), 0.55),
                   dark: M({ color: 0x100e0d, roughness: 1 }), pane: B({ color: 0x06070a }), lamp: B({ color: 0xb8823c }) };

      /* ---- THE CARRIAGEWAY and its paint */
      ribbon(mRoad, L0, L1, RD0, RD1, RY54);
      for (let s = 2; s < HE(150); s += 6) ribbon(mLineW, s, s + 2, MID - 0.06, MID + 0.06, RY54 + 0.004);             // the broken middle line: 2 m and 4 m
      for (const o of [-0.14, 0.04]) ribbon(mLineW, HE(150), L1, MID + o, MID + o + 0.1, RY54 + 0.004);                // doubled and unbroken round the bend
      for (const [a, b] of [[L0, 112], [136, L1]]) for (const o of [0.28, 0.48]) ribbon(mLineY, a, b, RD0 + o, RD0 + o + 0.1, RY54 + 0.004);   // double yellow, his side
      for (const o of [0.28, 0.48]) ribbon(mLineY, L0, L1, RD1 - o - 0.1, RD1 - o, RY54 + 0.004);                      // and the chalets' side
      /* the bus stop's box on the road: a yellow outline, a bus and a half long */
      { const a = 112, b = 136, i0 = RD0 + 0.12, i1 = RD0 + 2.9;
        ribbon(mLineY, a, b, i0, i0 + 0.1, RY54 + 0.004); ribbon(mLineY, a, b, i1 - 0.1, i1, RY54 + 0.004);
        ribbon(mLineY, a, a + 0.1, i0, i1, RY54 + 0.004, RY54 + 0.004, { step: 0.1 }); ribbon(mLineY, b - 0.1, b, i0, i1, RY54 + 0.004, RY54 + 0.004, { step: 0.1 }); }

      /* ---- THE KERBS: a top flush with the verge, a small chamfer, the face down to the road */
      ribbon(mKerbW, L0, L1, XS.kerb - 0.15, XS.kerb, 0, 0);
      ribbon(mKerbW, L0, L1, XS.kerb, RD0, 0, -0.03, { u0: 0.15 });
      ribbon(mKerbW, L0, L1, RD0, RD0, RY54, -0.03, { u0: 0.19, flip: true });
      ribbon(mKerbW, L0, L1, XS.far, XS.far + 0.15, 0, 0);
      ribbon(mKerbW, L0, L1, RD1, XS.far, -0.03, 0, { u0: 0.15 });
      ribbon(mKerbW, L0, L1, RD1, RD1, RY54, -0.03, { u0: 0.19 });

      /* ---- HIS SIDE: the footway's slabs; the kerbside verge; the left verge under the old trees; the bus stop's
         hardstanding (the verge paved for the stop's length) */
      ribbon(mFootW, VIL54.fore, L1, -XS.foot, XS.foot, 0);                                      // (from where the forecourt's pavers end: b_zvillage.js)
      ribbon(mVerge, VIL54.fore, 114, XS.foot, XS.kerb - 0.15, 0); ribbon(mVerge, 134, L1, XS.foot, XS.kerb - 0.15, 0);
      ribbon(mFootW, 114, 134, XS.foot, XS.kerb - 0.15, 0, 0, { u0: 2.4 });
      ribbon(mVerge, VIL54.fore, L1, -5.2, -XS.foot, 0);
      ribbon(mLawn, VIL54.fore, B0, -44, -5.2, 0, 0, { step: 2 });                                // the lawn between the forecourt and the bank's start

      /* ---- THE OPEN DRAIN at the bank's foot, and its railing: a coping each side, two walls, a wet bed; green pipe rails
         on posts every 2.4 m along its near side, as the drains by this island's footways have them */
      ribbon(mVerge, TG0, TG1, -6.1, -5.2, 0);
      for (const [a, b] of DRAINS) {
        ribbon(mDrain, a, b, -5.3, -5.2, 0); ribbon(mDrain, a, b, -6.1, -6.0, 0);
        ribbon(mDrain, a, b, -5.3, -5.3, -0.7, 0, { swap: true }); ribbon(mDrain, a, b, -6.0, -6.0, -0.7, 0, { swap: true, flip: true });
        ribbon(mDrainBed, a, b, -6.0, -5.3, -0.7);
        /* (its two ends: a headwall across the trench, where it goes into a pipe under the hill's foot) */
        for (const e of [a, b]) { const p0 = at3(e, -6.1, -0.7), p1 = at3(e, -5.2, -0.7), p2 = at3(e, -5.2, 0.0), p3 = at3(e, -6.1, 0.0); quad(mDrain, p0, p1, p2, p3); quad(mDrain, p1, p0, p3, p2); }          // (both ways round, 28 Dec 2026: each stood with its back to the trench, and one looked past it into the violet under the world, at 18, 127, 138 and 268 m: C21, 8)
        let prev = null;
        for (let s = a; s <= b + 1e-6; s += 2.4) { const p = at3(s, -5.12);
          bar(mRail, [p[0], 0, p[2]], [p[0], 1.08, p[2]], 0.03, 6);
          if (prev) for (const y of [0.56, 1.05]) bar(mRail, [prev[0], y, prev[2]], [p[0], y, p[2]], 0.022, 6);
          prev = p; } }

      /* ---- THE BANK: undergrowth rising from the drain, then two walls of forest up the hospital's hill */
      /* (his R108, 17 Dec 2026: the bank's bushes were episode 4 chapter 5's clipped ixora, a smooth dome over a ring of red
         flowers as tall as a man on its slope. The bank's own bush is a wild simpoh air, this island's roadside shrub on every
         untended bank, made his way (masters/v32.0/props/make.sh); where it has not landed the ixora stands exactly as it
         stood) */
      const BUSH54 = have('w54bush') ? 'w54bush' : 'w5shrub';
      for (const [a, b] of BANKS) ribbon(mUnder, a, b, -12, -6.1, 2.4, 0, { step: 2 });
      /* (R89: the bank was a slope with nothing under or behind it: from the forecourt its end at s 18 stood open on the sky.
         Its end toward the village slopes down to the lawn, its back goes down to the ground, and the lawn goes on behind it
         to the far trees, 2 cm under the bank's foot line so the two never share a plane) */
      { const e0 = at3(B0, -6.1, 0), e1 = at3(B0, -12, 2.4), e2 = at3(B0 - 4, -12, 0), e3 = at3(B0 - 4, -6.1, 0);
        quad(mUnder, e3, e0, e1, e2); quad(mUnder, e0, e3, e2, e1);
        /* (its side there: a triangle, the ramp's own height) */
        { const t0 = at3(B0 - 4, -12, 0), t1 = at3(B0, -12, 0); quad(mUnder, t0, t1, e1, e1); quad(mUnder, t1, t0, e1, e1); }
        ribbon(mUnder, B0, 90, -12.02, -12.02, 0, 2.4, { step: 2, swap: true, flip: true });
        ribbon(mLawn, B0, 130, -96, -12.04, -0.02, -0.02, { step: 2 });
        /* (what grows on that end, as on the rest of the bank: its first pictures stood it as a black wedge with ruled edges.
           Ixora along its top edge and its foot, two banana clumps; each set on the slope where it stands, a little into it:
           the ramp is two planes, one rising with d, one with s, meeting on its diagonal; the bank past it rises with d) */
        const rampY = (t, d) => { const up = 2.4 * Math.min(1, Math.max(0, (-d - 6.1) / 5.9)); return t >= B0 ? up : t <= B0 - 4 ? 0 : Math.min(up, 0.6 * (t - (B0 - 4))); };
        const qr = rng(54180), SH = [], BA = [];
        for (const [t, d] of [[13.4, -11.5], [14.6, -11.6], [15.8, -11.4], [17.0, -11.6], [18.3, -11.5], [13.2, -9.0], [14.4, -7.4], [15.7, -8.6], [16.9, -7.0], [12.8, -12.6]]) {
          const [x, z] = roadPos(t, d), ry = qr() * 6.2832, sz = 1.4 + qr() * 0.8; SH.push({ x, y: rampY(t, d) - 0.12 - 0.18 * sz, z, ry, s: sz }); }
        /* (the size of the bank's own clumps: the first form stood two seedlings at the forecourt's edge) */
        for (const [t, d] of [[16.4, -10.6], [12.2, -10.2]]) { const [x, z] = roadPos(t, d); BA.push({ x, y: rampY(t, d) - 0.15, z, ry: qr() * 6.2832, s: 3.2 + qr() * 1.3 }); }
        const dimR = (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) { mt.color.multiplyScalar(0.4); mt.roughness = 1; mt.metalness = 0; if (mt.isMeshStandardMaterial) lampLit(mt); } };
        /* (the simpoh air has no ring of soil: its stems go five centimetres a metre of its height into the slope, and it leans
           its own way only a little, as a bush that grew there; each stands where the ixora stood) */
        if (BUSH54 !== 'w5shrub') for (const it of SH) { const hsh = Math.sin(it.x * 12.9898 + it.z * 78.233) * 43758.5453, f1 = hsh - Math.floor(hsh), f2 = (hsh * 7.31) - Math.floor(hsh * 7.31);
          it.y += 0.13 * it.s; it.rx = (f1 - 0.5) * 0.16; it.rz = (f2 - 0.5) * 0.16; }
        bushes54v(BUSH54, SH, gR, 1.5, dimR); many('e4banana', BA, gR, 4, dimR); bank54v(B0); }      // (28 Dec 2026: b_worldv_village.js)
      /* what grows on it (real models, never built in code: v24.20; each declared in b_world.js): ixora gone wild along
         the drain, banana clumps above them, a palm at the top under the forest's edge. Laid in stretches of about 30 m,
         each left undrawn past about 65 m (roadCull: nothing of a dark bank is seen that far on this night). (The bank's
         first form was its ground alone, a dotted plane tipped toward him: seen in its own picture looking left from the
         footway, 14 Dec 2026. Its second was three long stretches of 30 plants each, crotons among them at 18,778
         triangles a bush: 480,000 triangles of undergrowth, in a frame of 1.3 million, and the crotons the brightest thing
         on the road. Counted the same day; this is a third of it) */
      { const slope = (d) => Math.max(0, 2.4 * (-6.1 - d) / 5.9), toneDown = (k) => (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) { mt.color.multiplyScalar(k); mt.roughness = 1; mt.metalness = 0; if (mt.isMeshStandardMaterial) lampLit(mt); } };
        const STR = []; for (const [a0, b0] of BANKS) { const NB = Math.max(1, Math.round((b0 - a0) / 30)); for (let kb = 0; kb < NB; kb++) STR.push([a0 + (b0 - a0) * kb / NB, a0 + (b0 - a0) * (kb + 1) / NB]); }
        for (const [a, b] of STR) { const sh = [], ba = [], pa = [];
          /* (nothing of the bank grows through THE TREE's roots: a plant drawn inside their reach stands just past
             them, the stream's draws as they were, so every other plant keeps its place) */
          const put = (L, d0, d1, s0, s1, sink) => { let s = a + q() * (b - a); const d = d0 + q() * (d1 - d0);
            if (Math.abs(s - RS.tree) < 5.4 && d > -10.4) s = RS.tree + (s < RS.tree ? -1 : 1) * (5.4 + Math.abs(s - RS.tree) * 0.5);
            const [x, z] = roadPos(s, d); L.push({ x, y: slope(d) - sink, z, ry: q() * 6.2832, s: s0 + q() * (s1 - s0) }); };
          for (let i = 0; i < 6; i++) put(sh, -8.8, -6.5, 1.5, 2.7, 0.12);
          /* (R89's pictures, 16 Dec 2026: each bush carries its own ring of soil, and on the slope its downhill side stood clear of
             the ground as a brown disc; each set further in by its own size) */
          if (BUSH54 === 'w5shrub') for (const it of sh) it.y -= 0.18 * it.s;
          /* (the simpoh air, his R108: set into the slope and leaning a little, as at the forecourt's edge, each where the ixora
             stood (no draw of `q`, so every other plant keeps its place)) */
          else for (const it of sh) { const hsh = Math.sin(it.x * 12.9898 + it.z * 78.233) * 43758.5453, f1 = hsh - Math.floor(hsh), f2 = (hsh * 7.31) - Math.floor(hsh * 7.31);
            it.y -= 0.05 * it.s; it.rx = (f1 - 0.5) * 0.16; it.rz = (f2 - 0.5) * 0.16; }
          /* (R89's pictures: on the slope a banana clump's trunk stood on air at its downhill side; each set 40 cm in) */
          for (let i = 0; i < 2; i++) put(ba, -10.8, -8.0, 3.2, 4.8, 0.4);
          for (let i = 0; i < 1; i++) put(pa, -11.9, -9.6, 5.5, 8.0, 0.4);
          const [mx, mz] = roadPos((a + b) / 2, -8.5), St = { x: mx, z: mz, on: true, ims: [], w: [] }; ROADBUSH.push(St);
          const keep = (k) => (ims) => { toneDown(k)(ims); for (const im of [].concat(ims)) { St.ims.push(im); St.w.push(St.on); im.visible = St.on; } };
          bushes54v(BUSH54, sh, gR, 1.5, keep(0.4)); many('e4banana', ba, gR, 4, keep(0.4)); many('e4palm2far', pa, gR, 6, keep(0.36)); } }
      /* (the two walls of forest stop where the hill's own slope opens to the road, and stand again round the bend past
         it; between them the hill's trees are its own: b_yhill.js) */
      /* (both walls begin where the bank does: begun 6 and 10 m sooner, they stood in the air over the village's forecourt.
         Two real trees stand before their cut ends there: below) */
      /* (R89: they begin behind the grove by the forecourt, at s 46, not at the bank's start; and the ground beyond the bank now
         reaches them, so each has its foot: the undergrowth from the ground to where its picture begins, never a slab standing
         in the air over the lawn) */
      for (const [a, b] of [[46, HE(186)], [HE(234), HE(258)]]) ribbon(wallA, a, b, -12.3, -12.3, 2.2, 12.2, { step: 2, swap: true, flip: true });
      for (const [a, b] of [[46, HE(186)], [HE(234), HE(258)]]) ribbon(wallB, a, b, -19, -19, 2.2, 18.2, { step: 2, swap: true, flip: true });
      for (const [a, b] of [[46, HE(186)], [HE(234), HE(258)]]) { ribbon(mUnder, a, b, -12.36, -12.36, 0, 2.35, { step: 2, swap: true, flip: true }); ribbon(mUnder, a, b, -19.06, -19.06, 0, 2.35, { step: 2, swap: true, flip: true }); }
      /* (each end of those two walls beside the hill, and their last end round the bend, stands behind a clump that
         rises from nothing at both its sides, as the chalets' far wall's ends do: seen from the stair's foot on a
         desktop's wide frame, the walls' ends stood on the hill's flanks as three dark slabs with straight sides, 14 Dec
         2026. A clump is laid from a multiple of 12, its picture's own width) */
      for (const a of [HE(180), HE(228), HE(252)]) { ribbon(wallEnd, a, a + 12, -11.8, -11.8, 1.4, 15.4, { step: 3, swap: true, flip: true }); ribbon(wallEndB, a, a + 12, -18.4, -18.4, 1.4, 22.4, { step: 3, swap: true, flip: true }); }

      /* ---- THE CHALETS' SIDE: the far verge; the chain-link on its posts with a top rail; the clipped hedge behind it;
         the lawn; three chalets; a far wall of trees, open to the sea between s 96 and 112 */
      ribbon(mVerge, L0, L1, XS.far + 0.15, 11.75, 0, 0, { u0: 1.1 });
      ribbon(mMesh, VIL54.park, L1, XS.fence, XS.fence, 0.04, 1.84, { step: 3, swap: true });
      { let prev = null;
        for (let s = VIL54.park; s <= L1 + 1e-6; s += 3) { const p = at3(s, XS.fence);
          bar(mPost, [p[0], 0, p[2]], [p[0], 1.92, p[2]], 0.03, 6);
          if (prev) bar(mPost, [prev[0], 1.86, prev[2]], [p[0], 1.86, p[2]], 0.02, 6);
          prev = p; } }
      ribbon(mHedgeW, VIL54.park, L1, 11.75, 11.75, 0, 1.9, { swap: true });
      ribbon(mHedgeW, VIL54.park, L1, 11.75, 12.75, 1.9, 1.9);
      const mShoot = lampLit(night(M({ map: wPic(wShoots54(54190), 2.4, 0.6), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1 }), 0.30), { k: 0.9, thin: 0.5, olive: 0.2, night: 0.15 }); mShoot.map.wrapT = THREE.ClampToEdgeWrapping; mShoot.map.needsUpdate = true;
      ribbon(mShoot, VIL54.park, L1, 11.78, 11.78, 1.62, 2.22, { swap: true }); ribbon(mShoot, VIL54.park + 1.1, L1, 12.5, 12.5, 1.66, 2.26, { swap: true });          // (its short ones behind the hedge's own face, only the tall ones over it)
      ribbon(mLawn, VIL54.park, L1, 12.75, 46, 0, 0, { step: 6 });
      /* (R90's pictures: the hedge is a face and a top with no ground under it; at the car park's corner, where its face begins
         half a metre behind the fence, the game's background showed through the mesh as a lilac sliver. Ground under it) */
      ribbon(mVerge, VIL54.park, L1, 11.74, 12.76, -0.01, -0.01, { step: 6 });
      /* (the chalets' boundary turns the corner where the village's car park ends, CP5.3: the fence and its hedge run back
         from the road along the car park's end to the far trees) */
      { const s = VIL54.park; let prev = null;
        for (let d = XS.fence; d <= 46 + 1e-6; d += 2.9) { const p = at3(s, d); bar(mPost, [p[0], 0, p[2]], [p[0], 1.92, p[2]], 0.03, 6);
          if (prev) { bar(mPost, [prev[0], 1.86, prev[2]], [p[0], 1.86, p[2]], 0.02, 6); quad(mMesh, [prev[0], 0.04, prev[2]], [p[0], 0.04, p[2]], [p[0], 1.84, p[2]], [prev[0], 1.84, prev[2]], 0, 0); }
          prev = p; }
        const a = at3(s + 0.55, 11.75), b = at3(s + 0.55, 46), c = at3(s + 1.55, 46), e = at3(s + 1.55, 11.75);
        quad(mHedgeW, [a[0], 0, a[2]], [b[0], 0, b[2]], [b[0], 1.9, b[2]], [a[0], 1.9, a[2]]);                       // its face to the car park
        quad(mHedgeW, [a[0], 1.9, a[2]], [b[0], 1.9, b[2]], [c[0], 1.9, c[2]], [e[0], 1.9, e[2]]); }
      chalet54(MC, 46, 25, 12, 7, { lit: -2.0 }); chalet54(MC, 84, 27, 11, 7); chalet54(MC, 118, 24.5, 12, 7, { lit: 3.4 });
      /* (R90, 16 Dec 2026: from the taxi stand and the car park this wall's first stretch stood as flat black shapes on
         sticks over the chalet's roof. Up to the sea's gap it is real trees now, far bodies past 30 m, their own random
         stream; the village's own rows stand behind the car park; the lawn goes on behind them toward the shore) */
      for (const [a, b] of [[114, L1 + 8]]) ribbon(wallC, a, b, 46, 46, 0, 13, { step: 6, swap: true });
      ribbon(mLawn, 30, 96, 46.04, 110, -0.02, -0.02, { step: 6 });
      /* each end of that wall stands behind a clump that rises from nothing at both its sides (its picture one clump wide,
         12 m, laid from a multiple of 12): the wall's own picture, cut through mid-crown, stood against the sky as a block
         with a straight side (seen from the road in the second pictures, 14 Dec 2026) */
      for (const a of [108]) ribbon(wallEnd, a, a + 12, 45.4, 45.4, 0, 14, { step: 6, swap: true });

      /* ---- WHAT FALLS FROM THE TREES: drifts of leaves on the footway's edges and the verges (2 cm clear of the ground:
         v19.3), thickest under the crowns */
      for (let i = 0; i < 94; i++) { const s = 20 + q() * (172 + ROAD_ADD), d = (q() < 0.5 ? -1 : 1) * (0.7 + q() * 0.9) - (q() < 0.3 ? 1.6 : 0), w = 1.4 + q() * 1.2, a = q() * 6.2832, y = 0.012 + (i % 5) * 0.002;
        const c = roadPos(s, d), cx = Math.cos(a) * w / 2, sx = Math.sin(a) * w / 2;
        quadUV(mLitter, [c[0] - cx + sx, y, c[1] - sx - cx], [c[0] - cx - sx, y, c[1] - sx + cx], [c[0] + cx - sx, y, c[1] + sx + cx], [c[0] + cx + sx, y, c[1] + sx - cx]); }

      /* ---- THE ROAD'S NAME, on its green plate at the kerb (a real road keeps its real name: R49), read from both sides */
      { const s = 30, d = 2.25, p = at3(s, d), R = roadAt(s), t = [R.tx * 0.46, R.tz * 0.46];
        const mName = night(M({ map: tex(done(THREE, wSignBoard('#0b5a38', '#f2f2ea', 'Netheravon Rd', null, 54120, 'bold 56px Arial, Helvetica, sans-serif'), false)), roughness: 0.55 }), 0.7);
        bar(mPost, [p[0], 0, p[2]], [p[0], 2.75, p[2]], 0.032, 8); solidBox(0.2, 2.4, 0.2, p[0], 1.2, p[2]);
        for (const f of [-1, 1]) { const ox = -R.tz * 0.04 * f, oz = R.tx * 0.04 * f, a = [p[0] - t[0] * f + ox, 2.5, p[2] - t[1] * f + oz], b = [p[0] + t[0] * f + ox, 2.5, p[2] + t[1] * f + oz];
          quadUV(mName, a, b, [b[0], 2.68, b[2]], [a[0], 2.68, a[2]]); } }

      /* ---- THE BUS STOP, 99109 "Opp Govt Chalets" (its real code and name; no operator's mark: v9.3): the shelter a real
         model (episode 5 chapter 2's), open to the road; its pole and plate at the kerb; a wheeled bin behind it */
      { const s = RS.bus, [x, z] = roadPos(s, 1.95);
        /* (R56's pictures, 15 Dec 2026: the shelter's light box was a blank pale panel, lit, a white block (v24.35's own
           lesson). ITS ADVERT: a poster made for it (no brand, no crest: v9.3), drawn unlit at the brightness of a back-lit
           box at night, on both of the box's faces) */
        place('busstop', 'w52busstop', x, 0, z, faceIn(s) - Math.PI / 2, { parent: gR, solid: [4.3, 0.5, 2.4], done: (m) => {
          /* (the box's two faces are bare quads with no picture coordinates: each is given its own, from its corners, the
             right way round for whoever stands before that face: its normal says which) */
          const pm = villagePic('w54poster', 0.78);
          m.traverse(q => { if (!q.isMesh || !q.material || q.material.name !== 'panel') return;
            const g0 = q.geometry.clone(), P = g0.attributes.position, N = g0.attributes.normal, uv = new Float32Array(P.count * 2);
            let y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < P.count; i++) { y0 = Math.min(y0, P.getY(i)); y1 = Math.max(y1, P.getY(i)); z0 = Math.min(z0, P.getZ(i)); z1 = Math.max(z1, P.getZ(i)); }
            for (let i = 0; i < P.count; i++) { const zu = (P.getZ(i) - z0) / Math.max(1e-6, z1 - z0); uv[i * 2] = N && N.getX(i) > 0 ? 1 - zu : zu; uv[i * 2 + 1] = (y1 - P.getY(i)) / Math.max(1e-6, y1 - y0); }
            g0.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); owned.push(g0); q.geometry = g0; q.material = pm; }); } });
        const [c, cx] = wCanvas(128, 160); cx.fillStyle = '#f2f2ee'; cx.fillRect(0, 0, 128, 160); cx.fillStyle = '#1e2a36'; cx.fillRect(6, 6, 116, 60);
        cx.fillStyle = '#f2f2ee'; cx.font = 'bold 26px Arial, Helvetica, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('BUS', 64, 24); cx.fillText('STOP', 64, 50);
        cx.fillStyle = '#1e2a36'; cx.font = 'bold 34px Arial, Helvetica, sans-serif'; cx.fillText('99109', 64, 108); cx.font = 'bold 15px Arial, Helvetica, sans-serif'; cx.fillText('Opp Govt Chalets', 64, 140);
        const mStop = night(M({ map: tex(done(THREE, c, false)), roughness: 0.6 }), 0.6);
        const p = at3(s - 3.4, 2.4), R = roadAt(s - 3.4), nx = -R.tz, nz = R.tx;
        bar(mPost, [p[0], 0, p[2]], [p[0], 2.75, p[2]], 0.035, 8); solidBox(0.2, 2.4, 0.2, p[0], 1.2, p[2]);
        for (const f of [-1, 1]) { const ox = R.tx * 0.042 * f, oz = R.tz * 0.042 * f, a = [p[0] + nx * 0.25 * f + ox, 1.96, p[2] + nz * 0.25 * f + oz], b = [p[0] - nx * 0.25 * f + ox, 1.96, p[2] - nz * 0.25 * f + oz];
          quadUV(mStop, a, b, [b[0], 2.58, b[2]], [a[0], 2.58, a[2]]); }
        const [bx, bz] = roadPos(s + 3.3, 1.75); place('bin', 'w52bin', bx, 0, bz, faceIn(s) + Math.PI / 2, { parent: gR, solid: [0.6, 0.75, 1.1] }); }

      /* ---- THE ROAD'S SMALL THINGS (CP5.1b; his R6: "Do you see how incomplete your road and outdoor environment looks
         like"): what every road of this kind on this island has and this one had none of, each simple enough to be made
         here (R13 of episode 5 chapter 1: a few clean shapes, painted with wear, never a block of colour): cast-iron
         manhole covers in the path and the carriageway; gully gratings at both kerbs' feet; a number plate on every lamp
         post; a 50 sign and a bend warning for the lane he walks beside (they face the traffic, so he sees their faces
         walking in and their bare backs walking back); chevron boards and a steel guard rail round the outside of the
         bend at the hill's foot; two pillar hydrants; a utility cabinet on its plinth; and grass gone to tufts along both
         edges of the path and at the kerb, so no edge is ruled. No maker's or authority's mark on any of it (v9.3). Its
         own stream, so nothing else that is drawn from a stream moves */
      { const r2 = rng(54180), pic = (c) => tex(done(THREE, c, false));
        const disc = (W, fn) => { const [c, x] = wCanvas(W, W); x.clearRect(0, 0, W, W); fn(x, W); return c; };
        /* a cast-iron cover: its frame, a tread of small squares, two lifting keyholes, rust at the rim */
        const wCover = (seed) => disc(256, (x, W) => { const r = rng(seed), R = W / 2;
          x.fillStyle = '#3b3a37'; x.beginPath(); x.arc(R, R, R - 2, 0, 6.2832); x.fill();
          x.fillStyle = '#2a2927'; x.beginPath(); x.arc(R, R, R - 16, 0, 6.2832); x.fill();
          x.save(); x.beginPath(); x.arc(R, R, R - 20, 0, 6.2832); x.clip();
          for (let i = 0; i < W; i += 14) for (let j = 0; j < W; j += 14) { x.fillStyle = `rgba(${70 + r() * 30},${68 + r() * 26},${62 + r() * 22},0.85)`; x.fillRect(i + 2, j + 2, 9, 9); }
          x.restore();
          x.strokeStyle = 'rgba(12,12,11,0.9)'; x.lineWidth = 3; x.beginPath(); x.arc(R, R, R - 17, 0, 6.2832); x.stroke();
          for (const [kx, ky] of [[R - 58, R], [R + 58, R]]) { x.fillStyle = '#0c0c0b'; x.fillRect(kx - 9, ky - 3.5, 18, 7); }
          for (let i = 0; i < 260; i++) { const a = r() * 6.2832, q = R - 2 - r() * r() * 40; x.fillStyle = `rgba(${110 + r() * 50},${62 + r() * 30},${28 + r() * 18},${0.12 + r() * 0.3})`; x.fillRect(R + Math.cos(a) * q, R + Math.sin(a) * q, 2 + r() * 3, 2 + r() * 3); } });
        /* a gully grating: seven slots in an iron frame, leaves caught in two of them */
        const wGrate = () => disc(128, (x, W) => { const r = rng(54182);
          x.fillStyle = '#34332f'; x.fillRect(0, 0, W, W); x.fillStyle = '#4a4944'; x.fillRect(5, 5, W - 10, W - 10);
          for (let k = 0; k < 7; k++) { x.fillStyle = '#060606'; x.fillRect(14 + k * 15, 12, 8, W - 24); }
          for (let i = 0; i < 14; i++) { x.fillStyle = ['rgba(140,104,46,0.8)', 'rgba(96,70,36,0.8)'][i % 2]; x.beginPath(); x.ellipse(20 + r() * 88, 16 + r() * 96, 5 + r() * 4, 2.4, r() * 3, 0, 6.2832); x.fill(); } });
        /* paint on iron or steel, worn: runs, chips to the primer, rust from the chips down */
        const wPaint = (hex, seed) => { const [c, x] = wCanvas(128, 128), r = rng(seed); x.fillStyle = hex; x.fillRect(0, 0, 128, 128); wSpots(x, 128, 128, r, 40, 0.07, 6, 30);
          for (let i = 0; i < 26; i++) { const px = r() * 128, py = r() * 128, q = 1.5 + r() * 4; x.fillStyle = `rgba(${96 + r() * 40},${52 + r() * 24},${30 + r() * 14},${0.5 + r() * 0.4})`; x.beginPath(); x.ellipse(px, py, q, q * (0.5 + r() * 0.6), r() * 3, 0, 6.2832); x.fill();
            x.fillStyle = 'rgba(86,48,26,0.16)'; x.fillRect(px - 1, py, 2, 8 + r() * 22); }
          for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(0,0,0,${r() * 0.1})`; x.fillRect(r() * 128, r() * 128, 1, 1 + r() * 3); } return c; };
        /* a lamp post's number plate */
        const wPlate = (words) => { const [c, x] = wCanvas(128, 80); x.fillStyle = '#e9e6da'; x.fillRect(0, 0, 128, 80); x.strokeStyle = '#1c1c1c'; x.lineWidth = 3; x.strokeRect(4, 4, 120, 72);
          x.fillStyle = '#161616'; x.font = 'bold 38px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(words, 64, 42); return c; };
        /* the signs' faces and their bare backs (each its own shape, cut out) */
        const wSpeed = () => disc(256, (x, W) => { x.fillStyle = '#c4201c'; x.beginPath(); x.arc(128, 128, 124, 0, 6.2832); x.fill(); x.fillStyle = '#f1efe8'; x.beginPath(); x.arc(128, 128, 96, 0, 6.2832); x.fill();
          x.fillStyle = '#111'; x.font = 'bold 120px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('50', 128, 136); });
        const triPath = (x, W, m) => { x.beginPath(); x.moveTo(W / 2, m); x.lineTo(W - m, W - m * 1.2); x.lineTo(m, W - m * 1.2); x.closePath(); };
        const wBend = () => disc(256, (x, W) => { x.fillStyle = '#c4201c'; triPath(x, W, 6); x.fill(); x.fillStyle = '#f1efe8'; triPath(x, W, 40); x.fill();
          x.strokeStyle = '#111'; x.lineWidth = 15; x.lineCap = 'butt'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(140, 214); x.lineTo(140, 164); x.lineTo(108, 128); x.stroke();
          x.fillStyle = '#111'; x.beginPath(); x.moveTo(88, 106); x.lineTo(126, 116); x.lineTo(98, 144); x.closePath(); x.fill(); });
        const wBack = (round) => disc(128, (x, W) => { x.fillStyle = '#7a7d7c'; if (round) { x.beginPath(); x.arc(64, 64, 62, 0, 6.2832); x.fill(); } else { triPath(x, W, 3); x.fill(); }
          x.fillStyle = '#5c5f5e'; x.fillRect(60, 20, 8, 96); });
        const wChev = () => { const [c, x] = wCanvas(384, 128); x.fillStyle = '#e2b616'; x.fillRect(0, 0, 384, 128); x.fillStyle = '#121212';
          for (let k = 0; k < 4; k++) { const ox = 20 + k * 92; x.beginPath(); x.moveTo(ox + 52, 8); x.lineTo(ox + 82, 8); x.lineTo(ox + 30, 64); x.lineTo(ox + 82, 120); x.lineTo(ox + 52, 120); x.lineTo(ox, 64); x.closePath(); x.fill(); }
          x.strokeStyle = '#121212'; x.lineWidth = 6; x.strokeRect(3, 3, 378, 122); return c; };
        /* a steel guard rail's beam, 30 cm of its height: two rounded ribs, zinc gone dull, a bolt every 60 cm */
        const wBeam = () => { const [c, x] = wCanvas(128, 64), r = rng(54184), g = x.createLinearGradient(0, 0, 0, 64);
          for (const [o, v] of [[0, 96], [0.14, 168], [0.3, 110], [0.5, 70], [0.7, 110], [0.86, 168], [1, 96]]) g.addColorStop(o, `rgb(${v},${v + 2},${v + 4})`);
          x.fillStyle = g; x.fillRect(0, 0, 128, 64); wSpots(x, 128, 64, r, 30, 0.08, 4, 22);
          x.fillStyle = '#3a3c3d'; x.beginPath(); x.arc(64, 32, 4.5, 0, 6.2832); x.fill(); return c; };
        /* grass gone to tufts: four of them across the picture, each a fan of blades from one foot */
        const wTuft = (seed) => { const [c, x] = wCanvas(256, 96), r = rng(seed); x.clearRect(0, 0, 256, 96);
          for (let t = 0; t < 4; t++) { const cx = 32 + t * 64; for (let b = 0; b < 46; b++) { const a = (r() - 0.5) * 1.5, L = 30 + r() * 62, w = 1.6 + r() * 2.2, ex = cx + Math.sin(a) * L * 0.62 + (r() - 0.5) * 8, ey = 96 - Math.cos(a) * L;
              x.strokeStyle = [`rgb(${58 + r() * 30},${84 + r() * 36},${34 + r() * 16})`, `rgb(${96 + r() * 40},${98 + r() * 30},${48 + r() * 16})`, `rgb(${40 + r() * 16},${62 + r() * 20},${28 + r() * 10})`][Math.floor(r() * 3)];
              x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx + (r() - 0.5) * 16, 97); x.quadraticCurveTo(cx + Math.sin(a) * L * 0.2, 96 - L * 0.55, ex, ey); x.stroke(); } } return c; };

        /* manhole covers: in the path, and in the carriageway where the wheels go round them */
        const mCover = night(M({ map: pic(wCover(54181)), alphaTest: 0.5, roughness: 0.62, metalness: 0.45 }), 0.75);
        for (const [s, d, y, rr] of [[62, 0.2, 0, 0.33], [96, 5.3, RY54, 0.37], [140.5, 4.4, RY54, 0.37], [166, -0.25, 0, 0.33], [215, 6.6, RY54, 0.37], [249, 0.3, 0, 0.33], [274, 4.8, RY54, 0.37]]) {
          const c = roadPos(s, d), a = r2() * 6.2832, cx = Math.cos(a) * rr, sx = Math.sin(a) * rr, yy = y + 0.006;
          quadUV(mCover, [c[0] - cx + sx, yy, c[1] - sx - cx], [c[0] - cx - sx, yy, c[1] - sx + cx], [c[0] + cx - sx, yy, c[1] + sx + cx], [c[0] + cx + sx, yy, c[1] + sx - cx]); }
        /* gully gratings at both kerbs' feet, every 26 m */
        const mGrate = night(M({ map: pic(wGrate()), roughness: 0.7, metalness: 0.35 }), 0.75);
        for (let s = 32; s < L1 - 6; s += 26) for (const far of [0, 1]) { const d0 = far ? RD1 - 0.46 : RD0 + 0.02, y = RY54 + 0.005;
          quadUV(mGrate, at3(s - 0.23, d0, y), at3(s - 0.23, d0 + 0.44, y), at3(s + 0.23, d0 + 0.44, y), at3(s + 0.23, d0, y)); }
        /* every lamp post's number, on the path's side of its pole */
        RS.lamps.forEach((s, i) => { const mP = night(M({ map: pic(wPlate('NR ' + String(11 + i * 2))), roughness: 0.6, side: THREE.DoubleSide }), 0.7);
          quadUV(mP, at3(s + 0.07, 1.9, 1.7), at3(s - 0.07, 1.9, 1.7), at3(s - 0.07, 1.9, 1.79), at3(s + 0.07, 1.9, 1.79)); });
        /* a plate on its post, facing the village: the traffic of the lane beside the path sees it, and he does walking in */
        const mAlu = night(M({ color: 0x8a8d8c, roughness: 0.5, metalness: 0.6 }), 0.7);
        const sign = (s, d, y, w, h, face, back) => { const p = at3(s, d), R = roadAt(s), nx = -R.tx, nz = -R.tz, ex = -R.tz, ez = R.tx;
          bar(mPost, [p[0], 0, p[2]], [p[0], y + h / 2 + 0.04, p[2]], 0.03, 8); solidBox(0.16, 2.4, 0.16, p[0], 1.2, p[2]);
          const A = (k, o, yy) => [p[0] + ex * w / 2 * k + nx * o, yy, p[2] + ez * w / 2 * k + nz * o];
          quadUV(face, A(-1, 0.036, y - h / 2), A(1, 0.036, y - h / 2), A(1, 0.036, y + h / 2), A(-1, 0.036, y + h / 2));
          quadUV(back, A(1, 0.03, y - h / 2), A(-1, 0.03, y - h / 2), A(-1, 0.03, y + h / 2), A(1, 0.03, y + h / 2)); };
        const sm = (c, o = {}) => night(M(Object.assign({ map: pic(c), alphaTest: 0.5, roughness: 0.5 }, o)), 0.72);
        sign(41, 2.25, 2.3, 0.6, 0.6, sm(wSpeed()), sm(wBack(true)));
        sign(HE(152), 2.25, 2.25, 0.74, 0.74, sm(wBend()), sm(wBack(false)));
        /* round the outside of the bend at the hill's foot: the guard rail before the chalets' fence, and three chevron
           boards over it (a board reads the right way from both sides: seen from behind its arrows point the other way,
           which is the way the bend goes for whoever comes from there) */
        { const G0 = HE(168), G1 = HE(214), dG = XS.fence - 0.3, mBeam = night(M({ map: wPic(wBeam(), 0.6, 0.3), roughness: 0.45, metalness: 0.6 }), 0.7);
          band(mBeam, G0, G1, dG, 0.44, 0.74, 2);
          for (let s = G0; s <= G1 + 1e-6; s += 2) { const p = at3(s, dG + 0.06); bar(mPost, [p[0], 0, p[2]], [p[0], 0.78, p[2]], 0.045, 6); }
          const mChev = night(M({ map: pic(wChev()), roughness: 0.5, side: THREE.DoubleSide }), 0.72);
          for (const s of [HE(178), HE(190), HE(202)]) { const p = at3(s, dG - 0.1), R = roadAt(s), ex = -R.tz, ez = R.tx, w = 0.75;
            for (const k of [-0.5, 0.5]) bar(mPost, [p[0] + ex * k, 0, p[2] + ez * k], [p[0] + ex * k, 1.5, p[2] + ez * k], 0.028, 6);
            quadUV(mChev, [p[0] - ex * w - R.tx * 0.03, 0.98, p[2] - ez * w - R.tz * 0.03], [p[0] + ex * w - R.tx * 0.03, 0.98, p[2] + ez * w - R.tz * 0.03], [p[0] + ex * w - R.tx * 0.03, 1.48, p[2] + ez * w - R.tz * 0.03], [p[0] - ex * w - R.tx * 0.03, 1.48, p[2] - ez * w - R.tz * 0.03]); } }
        /* two pillar hydrants on the kerbside verge: a flanged foot, the barrel, a collar, the bonnet and its nut; two
           capped outlets, one to the road and one along it */
        { const mHyd = night(M({ map: wPic(wPaint('#c8a11c', 54186), 0.42, 0.42), roughness: 0.6, metalness: 0.15 }), 0.52), mCap = night(M({ map: wPic(wPaint('#9e2a1e', 54187), 0.3, 0.3), roughness: 0.55, metalness: 0.15 }), 0.55);
          const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _u = new THREE.Vector3(0, 1, 0), _one = new THREE.Vector3(1, 1, 1);
          const cyl = (mat, a, b, r0, r1, n = 14) => { const A = new THREE.Vector3(a[0], a[1], a[2]), Bv = new THREE.Vector3(b[0], b[1], b[2]), L = A.distanceTo(Bv);
            _q.setFromUnitVectors(_u, _v.copy(Bv).sub(A).normalize()); _m.compose(A.add(Bv).multiplyScalar(0.5), _q, _one);
            geo(mat, new THREE.CylinderGeometry(r1, r0, L, n, 1, false), _m, 2 * Math.PI * Math.max(r0, r1), L); };
          for (const s of [76, HE(148)]) { const p = at3(s, 2.15), R = roadAt(s), up = (y0, y1, r0, r1 = r0, m = mHyd) => cyl(m, [p[0], y0, p[2]], [p[0], y1, p[2]], r0, r1);
            up(0, 0.035, 0.15); up(0.035, 0.1, 0.108, 0.09); up(0.1, 0.58, 0.086); up(0.58, 0.625, 0.108); up(0.625, 0.7, 0.098, 0.07); up(0.7, 0.74, 0.07, 0.05); up(0.74, 0.79, 0.032, 0.032, mCap);
            for (const [ux, uz] of [[-R.tz, R.tx], [-R.tx, -R.tz]]) { cyl(mHyd, [p[0] + ux * 0.06, 0.46, p[2] + uz * 0.06], [p[0] + ux * 0.15, 0.46, p[2] + uz * 0.15], 0.052, 0.052, 12);
              cyl(mCap, [p[0] + ux * 0.15, 0.46, p[2] + uz * 0.15], [p[0] + ux * 0.19, 0.46, p[2] + uz * 0.19], 0.06, 0.06, 8); }
            solidBox(0.32, 1.0, 0.32, p[0], 0.5, p[2]); } }
        /* a utility cabinet on its plinth at the path's bank side: two doors with louvres and a hasp, a roof that
           overhangs, paint worn at its edges (no owner's mark) */
        { const wDoor = () => { const [c, x] = wCanvas(256, 256), r = rng(54189); x.fillStyle = '#3e5a45'; x.fillRect(0, 0, 256, 256); wSpots(x, 256, 256, r, 60, 0.06, 8, 50);
            x.strokeStyle = 'rgba(8,14,10,0.85)'; x.lineWidth = 3; x.strokeRect(6, 6, 244, 244); x.beginPath(); x.moveTo(128, 6); x.lineTo(128, 250); x.stroke();
            for (const ox of [22, 146]) for (let k = 0; k < 7; k++) { x.fillStyle = 'rgba(6,10,8,0.8)'; x.fillRect(ox, 26 + k * 12, 88, 5); x.fillStyle = 'rgba(160,186,166,0.22)'; x.fillRect(ox, 24 + k * 12, 88, 2); }
            x.fillStyle = '#8f9290'; x.fillRect(118, 132, 20, 30); x.fillStyle = '#1a1c1b'; x.beginPath(); x.arc(128, 150, 4, 0, 6.2832); x.fill();
            x.fillStyle = '#d8b21c'; x.beginPath(); x.moveTo(190, 150); x.lineTo(216, 196); x.lineTo(164, 196); x.closePath(); x.fill(); x.fillStyle = '#141414'; x.fillRect(188, 166, 4, 16); x.fillRect(188, 186, 4, 4);
            for (let i = 0; i < 40; i++) { const px = r() < 0.5 ? r() * 14 : 242 + r() * 14, py = r() * 256; x.fillStyle = `rgba(${110 + r() * 40},${66 + r() * 26},${36 + r() * 16},${0.3 + r() * 0.4})`; x.fillRect(px, py, 2 + r() * 4, 2 + r() * 5); } return c; };
          const s = HE(112), d = -1.95, R = roadAt(s), p = at3(s, d), tx = R.tx, tz = R.tz, ex = -R.tz, ez = R.tx, hw = 0.4, hd = 0.2, y0 = 0.1, y1 = 1.2;
          const mDoor = night(M({ map: pic(wDoor()), roughness: 0.6, metalness: 0.2 }), 0.7), mSide = night(M({ map: wPic(wPaint('#3e5a45', 54190), 0.5, 0.5), roughness: 0.6, metalness: 0.2 }), 0.7), mPl = night(M({ color: 0x8a877e, roughness: 0.9 }), 0.6);
          /* (R67, 16 Dec 2026: "Also what is this incomplete model", his picture of it from the path: every side was a quad turned
             inward, so from outside a player saw through its doors to the inside of its back. Its body, roof and plinth are
             closed boxes with rounded edges now (rbox, every face outward), its doors' picture laid on the path side 2 mm proud
             of the body, inside its rounded edges; the roof sunk 2 mm into the body's top and the plinth's top 1 mm under the
             body's foot, so no two faces share a plane) */
          const cabRy = Math.atan2(-tz, tx), cabR = 0.012;
          rbox(mSide, p[0], (y0 + y1) / 2, p[2], 2 * hw, y1 - y0, 2 * hd, cabR, cabRy);
          rbox(mSide, p[0], y1 + 0.018, p[2], 2 * (hw + 0.03), 0.04, 2 * (hd + 0.03), 0.008, cabRy);
          rbox(mPl, p[0], y0 / 2 - 0.001, p[2], 2 * (hw + 0.06), y0, 2 * (hd + 0.06), 0.01, cabRy);
          const cabD = (ks, y) => [p[0] + tx * (hw - cabR) * ks + ex * (hd + 0.002), y, p[2] + tz * (hw - cabR) * ks + ez * (hd + 0.002)];
          quadUV(mDoor, cabD(-1, y0 + cabR), cabD(1, y0 + cabR), cabD(1, y1 - cabR), cabD(-1, y1 - cabR));                // its doors, facing the path
          solidBox(0.5, 1.2, 0.9, p[0], 0.6, p[2], Math.atan2(tx, tz)); }
        /* grass gone to tufts along both edges of the path and at the kerb: each a card standing a little off upright,
           lit as the ground is (its normal the ground's), one of the picture's four tufts. EACH CARD IS LAID TWICE, once
           each way round, on a one-sided material: a two-sided one turns a card's normal over when it is seen from behind,
           and half of these stood as black splats on the grass (seen in their first pictures, 14 Dec 2026). And a tuft
           inside a lamp's pool is on a material of its own, lifted and warmed as the pool lifts the ground under it (the
           pool is paint on the ground: nothing standing in it is lit by it) */
        /* (a lifted colour was not enough: the scene's own light is a night's, and the tufts in a pool still stood black on
           it. Each lamp's tufts have a material of their own that GLOWS a little in the lamp's colour, and the lamp's own
           dimming drives it (b_world.js lampK: `Lp.tuft`), so a lamp that dies or stutters takes its grass with it) */
        { const tm = pic(wTuft(54188)), mTuft = lampLit(night(M({ map: tm, alphaTest: 0.4, roughness: 1 }), 0.5), { k: 0.45 });
          const pools = RS.lamps.map(s => { const q = roadPos(s, 1.6), m = M({ map: tm, alphaTest: 0.4, roughness: 1, color: 0x9a9a86, emissive: 0x7c6a2a, emissiveMap: tm, emissiveIntensity: 0.55 }); lampLit(m, { k: 0.45 }); TUFT54[s] = m; return [q[0], q[1], m]; });
          for (const [dE, n] of [[-XS.foot - 0.05, 330], [XS.foot + 0.05, 330], [XS.kerb - 0.22, 240]]) for (let k = 0; k < n; k++) {
            const s = VIL54.fore + 1.5 + r2() * (L1 - VIL54.fore - 5), d = dE + (r2() - 0.5) * 0.14, w = 0.24 + r2() * 0.3, h = 0.07 + r2() * 0.12, a = r2() * 3.1416, c = roadPos(s, d), cx = Math.cos(a) * w / 2, cz = Math.sin(a) * w / 2, u0 = Math.floor(r2() * 4) / 4, lean = (r2() - 0.5) * 0.06;
            const P = [[c[0] - cx, 0, c[1] - cz], [c[0] + cx, 0, c[1] + cz], [c[0] + cx + lean, h, c[1] + cz + lean], [c[0] - cx + lean, h, c[1] - cz + lean]], U = [[u0, 0], [u0 + 0.25, 0], [u0 + 0.25, 1], [u0, 1]];
            const near = pools.find(q => Math.hypot(q[0] - c[0], q[1] - c[1]) < 8.2), Bt = batchOf(near ? near[2] : mTuft);
            for (const i of [0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]) { Bt.p.push(P[i][0], P[i][1], P[i][2]); Bt.n.push(0, 1, 0); Bt.u.push(U[i][0], U[i][1]); } } }
      }

      footing54v();      // (28 Dec 2026: each lamp's block let into the ground: b_worldv_village.js)
      flush(gR);

      /* ---- THE LAMPS (real models: episode 4 chapter 4's street lamp), each on the kerbside verge, its arm over the road;
         its light a painted pool on the ground and a glow at its head, sodium orange (never a light: v9.4, v15.1).
         `lampK(i, k)` burns one low (the heavy places, the walk back).
         THE MODEL, MEASURED (14 Dec 2026, after two passes of pictures had its glow floating a metre beside it): its
         pole stands 0.72 m to one side of its own origin (+x) and its head 0.68 m to the other (-x), 6.8 m up; a turn of
         atan2(-tz, tx) laid that arm ALONG the road. So: its origin 0.72 m roadward of where the pole is wanted, turned
         so -x is the road's side; the glow is then on the head. Its pole is painted steel at full metal: under this
         night's sky it read as chrome, so it is dulled here (the file untouched) */
      { const list = [];
        RS.lamps.forEach((s, i) => { const [x, z] = roadPos(s, 2.0), R = roadAt(s), [ox, oz] = roadPos(s, 2.72);
          list.push({ x: ox, y: 0, z: oz, ry: Math.atan2(R.tx, R.tz), s: 1 });
          solidBox(0.24, 2.4, 0.24, x, 1.2, z);
          const [hx, hz] = roadPos(s, 3.4), [px, pz] = roadPos(s, 1.6);
          /* (every part of a lamp's light is its own record's, so a lamp can be DEAD, the whole of it, or flicker: the road
             grown has one of each: b_world.js lampSet) */
          LAMPS.push({ s, i, x: hx, z: hz, k: 1, lit: LAMPU.uLmp.value[i], st: s === RS.lampDead ? 'dead' : s === RS.lampFlick ? 'flick' : 'on', fk: 1, tuft: TUFT54[s] || null,
            pool: pool(px, 0.03, pz, 19, 19, 0xff8426, 0.6, { look: 'lamps', parent: gR }),
            head: halo54(glow(hx, 6.82, hz, 1.7, 0xffb060, 0.95, 'lamps', gR), 5.2),
            more: [pool(hx, 0.034, hz, 7.5, 7.5, 0xffa040, 0.4, { look: 'lamps', parent: gR }), halo54(glow(hx, 6.8, hz, 7.0, 0xff8a30, 0.16, 'lamps', gR), 15), beam54(hx, hz)] }); });
        many('w4streetlamp', list, gR, 7.5, (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt) { mt.metalness = 0.3; if (mt.color) mt.color.multiplyScalar(0.6); if (mt.isMeshStandardMaterial) lampLit(mt, { k: 1.1, dark: 0.6, fine: true }); } }); }

      /* ---- THE ROAD'S OLD TREES (real models, never built in code: v24.20): rain trees, the wide umbrellas this road is
         known for, and angsanas between them, in the left verge and behind the chalets' hedge. Each stood by itself (one
         copy of its model's surfaces among them all) so the far ones can be left undrawn (roadCull). Night-toned, as
         episode 5 chapter 2's street trees were */
      /* (a leaf is matte: the models' own sheen made wet plastic of the crowns under the torch, seen from below them. A
         roughness of 1 was not enough: the models' own gloss sheet multiplies it back down, and the fourth pictures still
         had orange glints on every leaf over his head; the sheet is let go on these copies (the files untouched), after
         the copied `stand` has read it for its lift) */
      const dim = (k, fern) => (m, g) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { const mt = o.material; mt.color.multiplyScalar(k); mt.roughness = 1; mt.metalness = 0;
        if (mt.roughnessMap || mt.metalnessMap) { mt.roughnessMap = null; mt.metalnessMap = null; mt.needsUpdate = true; } if (mt.isMeshStandardMaterial) leafy(o, g.position, fern); } });
      /* `near`: the same tree's fuller model (the yard's own rain tree, 112,118 triangles to the road tree's 34,787: one
         tree in two remeshes), drawn for the one tree he stands by (within about 16 m: the rain trees stand 33 m apart, so
         never two at once), where the lighter one's leaves are shards as long as a forearm (seen in the first pictures, 14
         Dec 2026; within 40 m, as the second pass had it, three and four of them were drawn at once, 450,000 triangles) */
      /* `far`: the same tree's FAR BODY (this chapter's own files, made from the models by tools/farbody.cjs:
         masters/v32.0/props/make.sh), drawn past about 45 m, where the night leaves a crown its shape and little else:
         6,652 and 5,621 triangles for the models' 34,787 and 27,684. Ten trees stand between 45 and 100 m of him on most
         of this road; a far body that has not landed leaves the model drawn all the way (v4.7) */
      /* THE ROAD'S TWO TREES ARE THIS CHAPTER'S OWN since 14 Dec 2026 (his R6: episode 4's two, at 34,787 and 27,684
         triangles, had leaves like shards against the new sky): a rain tree and an angsana made his way (a checked picture,
         Meshy, its remesh: masters/v32.0/props/make.sh), each in three bodies: `hd` at 60,000 for the one he walks beside,
         its own at 20,000 to about 45 m, its far body beyond (the far bodies made again from these). RT names each */
      const RT = { r: 'w54rain', a: 'w54ang' }, RTHD = { r: 'w54rainhd', a: 'w54anghd' };
      const FAR54 = { w54rain: 'w54rainfar', w54ang: 'w54angfar' };
      /* (a far body is lit as its model is: the models carry a metal map, so the copied `stand` lifts what the sky gives
         them threefold (bronzeLift), diffuse light and all; a far body without that lift stood a third less green beside
         its own model in the same view, measured 14 Dec 2026, though its colours by surface are the model's to the
         third decimal) */
      const farEnv = (m) => m.traverse(o => { if (o.isMesh && o.material && 'envMapIntensity' in o.material) o.material.envMapIntensity = 3; }), farDim = (m, g) => { dim(0.36)(m, g); farEnv(m); };
      const tree = (key, s, d, size, solid, near, rHd = 16, y0 = 0, rMid = 45, rq = q) => { const [x, z] = roadPos(s, d), ry = rq() * 6.2832, g = stand(key, x, y0, z, ry, { parent: gR, s: size, done: dim(0.36) });
        const hd = near ? stand(near, x, y0, z, ry, { parent: gR, s: size, done: dim(0.36) }) : null; if (hd) hd.visible = false;
        const ff = FAR54[key] && have(FAR54[key]) ? stand(FAR54[key], x, y0, z, ry, { parent: gR, s: size, done: farDim }) : null; if (ff) ff.visible = false;
        ROADTREES.push({ g, hd, ff, x, z, on: true, onHd: false, onMid: true, wG: true, wHd: false, wFf: false, rHd, rMid }); if (solid) solidBox(solid, 2.4, solid, x, 1.2, z); };
      /* (the last rain tree, past the bend: its fuller body only right under it, 10 m: from where he stands on the walk
         back, looking at the others pass the tree, it is over his shoulder and the heaviest frame of the chapter) */
      /* (and two past the hill, on the inside of the bend, where the road goes out of sight: CP5.2) */
      /* (THE ROAD GROWN: THE TREE stands where the seventh of these stood, by the bus stop; the long stretch past lamp B has
         six more, a rain tree and an angsana by turns about seventeen metres apart, as the stretch before the stop has) */
      for (const [s, d, k, rHd] of RTREES54)
        tree(RT[k], s, d, k === 'r' ? 11.5 + q() * 2.5 : 1.25 + q() * 0.25, k === 'r' ? 0.8 : 0.7, RTHD[k], rHd || 16);
      /* (two at the forecourt's down-road edge, before the forest's two walls begin, CP5.3: each its lighter model only;
         the opening's eye stands 5 m from them, looking the other way until its last turn) */
      tree(RT.r, 15, -9.4, 12.5, 0, null); tree(RT.a, 16.5, -17.5, 1.35, 0, null);
      /* (R89, 16 Dec 2026, Chad: "If the player walks to the hawker center and looks ahead, they see some unfinished empty
         space": past the lawn's end at s 18 there was no ground, the two walls of forest began there 2.2 m up in the air and
         stood edge on to the forecourt as black slabs, and under them the sky's own picture below the horizon. A GROVE OF
         REAL TREES where the bank begins, between the forecourt and the walls, which begin behind it now (s 46); each its
         road body within 28 m of him, its far body beyond; their own random stream, so nothing else on the road moves) */
      { const qg = rng(54150);
        for (const [s, d, k] of [[19.5, -14.5, 'a'], [22.5, -24.5, 'r'], [26.5, -16.0, 'r'], [29.5, -33.0, 'a'], [33.5, -21.5, 'a'], [37.5, -13.8, 'r'], [40.5, -30.5, 'r'],
                                 [44.0, -19.8, 'a'], [45.5, -13.2, 'a'], [24.0, -42.0, 'a'], [35.0, -45.0, 'r'], [18.5, -36.0, 'r'], [42.0, -42.5, 'a'], [30.0, -52.0, 'r']])
          tree(RT[k], s, d, k === 'r' ? 11.5 + qg() * 2.8 : 1.25 + qg() * 0.3, 0, null, 16, 0, 28, qg); }
      /* (R90: the chalets' far wall's first stretch, up to the sea's gap: real trees, far bodies past 30 m. Stood here, after
         `tree` is made: stood with the wall's other changes above, they called it before it existed and the chapter never
         booted, build 107's second form) */
      { const qc = rng(54170);
        const one = (t, d) => { const k = qc() < 0.5 ? 'r' : 'a', sz = k === 'r' ? 11.5 + qc() * 2.8 : 1.25 + qc() * 0.3; tree(RT[k], t, d, sz, 0, null, 16, -0.2, 30, qc); };
        for (let t = 31; t <= 93; t += 8.5) one(t + (qc() - 0.5) * 3, 48.5 + (qc() - 0.5) * 3);
        for (let t = 36; t <= 90; t += 12) one(t + (qc() - 0.5) * 4, 59 + (qc() - 0.5) * 4);
        /* (v35.0: and on before the wall's second stretch, past the gap: seen along the road its picture's crowns were drawn out into smooth humps with stepped sides) */
        for (let t = 124; t <= L1 - 4; t += 17) one(t + (qc() - 0.5) * 6, 38.5 + (qc() - 0.5) * 6); }
      for (const [s, d, k] of [[20, 12.6, 'r'], [44, 14.6, 'r'], [70, 15.4, 'a'], [92, 14.4, 'r'], [118, 16, 'a'], [142, 14.8, 'r'], [164, 15.6, 'a'], [186, 14.6, 'r'], [206, 15.2, 'a'], [228, 15, 'r'], [250, 14.6, 'a'], [272, 15.4, 'r'],
                               [294, 14.8, 'a'], [316, 15.2, 'r'], [336, 14.6, 'a'], [356, 15.4, 'r']])
        tree(RT[k], s, d, k === 'r' ? 12 + q() * 3 : 1.3 + q() * 0.3, 0, s === 20 ? RTHD[k] : null, 19);      // (28 Dec 2026: the one over the taxi stand a rain tree, in its fuller body near by: the opening ends under it, and the angsana's leaves hung there as torn shards)
      /* (four on the hill's two flanks, up on the bank, before the forest's walls' ends: a wall of trees is a picture, and
         seen end-on from the stair's foot on a desktop's wide frame its end was a spire 20 m high; a real crown stands
         before each now) */
      for (const [s, d, k] of [[HE(186), -14.5, 'r'], [HE(181), -21, 'a'], [HE(231), -14, 'r'], [HE(239), -20.5, 'a']])
        tree(RT[k], s, d, k === 'r' ? 13 + q() * 3 : 1.4 + q() * 0.3, 0, null, 16, 2.0);

      /* ---- THE TREE (w54tree: the old fig made for this chapter, 19 m, masters/v32.0/props/make.sh), at the bank's foot
         at RS.tree, its trunk RS.treeD left of the footway's middle: a trunk 3.2 m across on roots 7 m wide, the drain
         piped under them (above). Turned so its ONE LONG LOW LIMB (the model's +x) reaches across the footway and the
         road, 13 m of it, 6.9 m up, its two hanging roots over the footway's middle, and its front is to the village.
         Its own body within 70 m (212,368 triangles: the model and its own crown again, crossed, tools/treecross.mjs);
         its far body beyond (tools/farbody.cjs); nothing past the haze (roadCull). If its file never lands: the road's own
         rain tree drawn large at its place, a real tree (v4.7) */
      { const [tx, tz] = roadPos(RS.tree, RS.treeD);
        if (have(WK.tree)) { const ry = faceIn(RS.tree) + Math.PI;
          const fern = fernAt54(tx, tz, ry); things.tree = place('tree', WK.tree, tx, 0, tz, ry, { parent: gR, done: dim(0.36, fern) });
          const ff = have(WK.treeFar) ? stand(WK.treeFar, tx, 0, tz, ry, { parent: gR, done: (m, g) => { dim(0.36, fern)(m, g); farEnv(m); } }) : null; if (ff) ff.visible = false;
          ROADTREES.push({ g: things.tree, hd: null, ff, x: tx, z: tz, on: true, onHd: false, onMid: true, wG: true, wHd: false, wFf: false, rHd: 0, rMid: 70 });
          solidBox(3.4, 2.4, 3.4, tx, 1.2, tz); }
        else things.tree = place('tree', RTHD.r, tx, 0, tz, 0.6, { parent: gR, s: 19, done: dim(0.36) });
        /* (the stand-in is 112,118 triangles: its fuller body within 60 m, the road tree's own beyond, nothing past the
           haze: it was drawn whole from the road's other end, 130 m off, until its frame was weighed) */
        if (!have(WK.tree)) { const mid = stand(RT.r, tx, 0, tz, 0.6, { parent: gR, s: 19, done: dim(0.36) }); things.tree.visible = false;
          ROADTREES.push({ g: mid, hd: things.tree, ff: null, x: tx, z: tz, on: true, onHd: false, onMid: true, wG: true, wHd: false, wFf: false, rHd: 60, rMid: 45 }); }
        if (!have(WK.tree)) solidBox(1.6, 2.4, 1.6, tx, 1.2, tz); }
    }
    /* THE FAR TREES LEFT UNDRAWN: one more than about 100 m from the lens is behind the night's own haze (the road's look
       hides nine tenths of anything by then); it comes back at 92 m, so it never flickers at the line. A rain tree's
       fuller body for the one he stands by; each tree's far body past about 45 m; the bank's plants by their stretch.
       ONE RULE FOR EVERYTHING THIS SHOWS AND HIDES (`shown`): a thing's flag is written only while it still holds what
       this function last wrote. The engine's warm-up shows every hidden thing for one drawing and then turns each back
       BY TOGGLING it (main.js warmGeometry: `o.visible = !o.visible`), and this function runs inside that drawing (the
       scene's onBeforeRender): a flag written there was toggled to its opposite and never looked at again, because the
       first form wrote only when its own record changed. Found on this road, 14 Dec 2026 (tools/probes/e5c4weigh.mjs, then
       each tree's record read against its flags): after the curtain six far trees stood drawn that the record held
       undrawn, two of them with both bodies at once, and the tree beside him had neither: 990,000 triangles a frame where
       the record's own sum was 560,000. Now a thing another hand has shown is left alone for that drawing, so the warm-up
       draws it (its geometry is made ready under the curtain) and puts it back, and the next drawing sets it right; a
       flag found off its record for 45 drawings running is taken back (nothing but a warm-up should ever hold one) */
    const shown = (o, rec, k, want) => {
      if (o.visible !== rec[k]) { rec['n' + k] = (rec['n' + k] || 0) + 1; if (rec['n' + k] < 45) return; }
      rec['n' + k] = 0;
      if (o.visible !== want) o.visible = want;
      rec[k] = want;
    };
    function roadCull(cam) {
      /* (A LONG LENS BRINGS A TREE NEARER: its fuller body is chosen by how near it LOOKS, not how near it stands: the way
         back's zooms, his R40. At 2.3 times, a tree 30 m off was drawn in its far body, its leaves like blades across the
         top of a phone's frame: seen in the far lamp's own picture, 15 Dec 2026) */
      const zf = Math.max(1, Math.tan(35 * Math.PI / 180) / Math.tan(camera.fov * Math.PI / 360)), z2 = zf * zf;
      for (const T of ROADTREES) { const dx = T.x - cam.x, dz = T.z - cam.z, d2r = dx * dx + dz * dz, d2 = d2r / z2;
        /* (R68's leftover, 16 Dec 2026: since the lens draws 400 m (render.far), a road tree left undrawn past 100 m stood up out of
           nothing at 92 as he walked: every one is drawn as far as the road is seen, its far body past 45 m: 17 trees, at most about
           seven more far bodies at a time than before, 6,652 or 5,621 triangles each) */
        T.on = T.on ? d2r < 330 * 330 : d2r < 320 * 320;
        /* (28 Dec 2026, LENS: and a long lens brings a tree nearer only so far. In the opening's pictures down the road, by lenses of 26 to 40 degrees, every tree to 80 m was drawn in its middle body and THE TREE, 212,000 triangles, from the village, 130 m off in the dark: a million triangles for the road alone. Past 1.3 times its own distance a tree has its far body whatever the lens, unless it is a zoom of
           2.2 or more: those are the ones his R40 was about) */
        const cap = zf >= 2.2 ? Infinity : 1.3; T.onHd = !!T.hd && (T.onHd ? d2 < (T.rHd + 2) * (T.rHd + 2) : d2 < T.rHd * T.rHd) && d2r < (T.rHd * cap) ** 2;
        T.onMid = !T.ff || (T.onMid ? d2 < (T.rMid + 4) * (T.rMid + 4) : d2 < T.rMid * T.rMid) && d2r < (T.rMid * cap + (T.onMid ? 4 : 0)) ** 2;
        shown(T.g, T, 'wG', T.on && T.onMid && !T.onHd); if (T.hd) shown(T.hd, T, 'wHd', T.onHd); if (T.ff) shown(T.ff, T, 'wFf', T.on && !T.onMid); }
      for (const St of ROADBUSH) { const dx = St.x - cam.x, dz = St.z - cam.z, d2 = dx * dx + dz * dz;
        St.on = St.on ? d2 < 70 * 70 : d2 < 63 * 63;
        for (let i = 0; i < St.ims.length; i++) shown(St.ims[i], St.w, i, St.on); }
    }
    roadBuild();
