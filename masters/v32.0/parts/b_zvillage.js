    /* ================================================================ SET A · THE VILLAGE'S EDGE, BUILT (masters/v32.0/parts/
       b_zvillage.js; the tracker's CP5.3; the plan's 6.2 and 8, F0). Until 14 Dec 2026 this was M1's stand-in: a tiled
       floor under an empty sky and a road that ended in nothing (Chad, R6: "Do you see how incomplete your road and
       outdoor environment looks like").

       WHAT STANDS HERE, as that kind of place in Singapore is: the road's village end is a hawker centre beside its
       road. The footway comes out from under the hall's front; the nine stand on its forecourt in the opening.
         THE HALL (since R106, as the real Changi Village Hawker Centre stands in its photographs: villageBuild's own
           note): 38 m of open front under tiered red sheet, two louvred lanterns over its roof, a grey awning on white
           posts along its front, the centre's green sign on the awning's edge; 16.5 m deep. Its front bay is the eating
           floor (long fixed tables, each with its four round stools; ceiling fans; pendant lamps); seven metres in, the
           food hall's row of eight stalls: two pictures of four stalls each, made as pictures and their boards' words
           drawn here (masters/v32.0/props/stallboards.py), laid on a wall with the hall's own columns standing before
           each pier (the last chapter's way: a picture on real depth, never one flat card); on its left the market's
           stalls, shut for the night. A real place keeps its real name (R49), no authority's mark (v9.3).
         THE FORECOURT: precast pavers from the hall's front to where the footway's slabs begin; two tables out in the
           open; two motorbikes; planters.
         THE ROAD goes on past the hall's side to the village's street, 23 m on: a zebra crossing with its two amber
           beacons, the junction, and across it a four-storey block of flats over a row of shops behind a covered way.
         ACROSS THE ROAD: the car park behind a clipped hedge, its bays, its two lamps, cars in its far row; a taxi
           stand on the kerb with one taxi waiting; past the car park the dark line of trees Ryan looks at.
       He walks none of it: the road's own walls keep him this side of the hall's front line (b_world.js). It is seen
       from the forecourt (the opening's eye stands 12 m from the stalls), from the road beside it, and from down the
       road as the lit thing he leaves behind. EVERYTHING HERE IS PLACED IN THE WORLD'S OWN METRES: the road's first
       24 m run straight down -z from z 106 with x its lateral d, so a place here is (d, 106 - s).

       THE LIGHT: no lamp is added (v9.4, v15.1). What the tubes light carries that light itself: the pictures are
       unlit, the hall's own things carry their picture as their own light; pools and glows are painted. */
    const VIL = { g: null, cx: 0, cz: 118, on: true, w: true, fans: [], beacons: [], t: 0 };
    const VZ0 = RD.Z[0];                                             // 106: the road's first point
    /* (R106: 38 m of front, as the real hall; xf the food hall's left end) */
    const HALL54 = { z0: VZ0 - RS.front, zs: VZ0 - RS.front + 7.0, z1: VZ0 - RS.front + 16.5, x0: -36.0, xf: -19.8, x1: 2.2, cols: [2.0, -3.4, -8.8, -14.2, -19.6, -25.0, -30.4, -35.8] };

    /* ---------------------------------------------- the pictures made for it (props/keys.json): each loaded once, its faces
       unseen until it lands (v4.7); the curtain waits for them (parsePend) */
    const VPIC = new Map();
    function villagePic(key, k = 0.8) {
      const m = B({ color: 0xffffff, toneMapped: false }); m.color.multiplyScalar(k); m.visible = false;
      let F = VPIC.get(key);
      if (!F) { F = { mats: [], tx: null }; VPIC.set(key, F);
        if (!have(key)) waiting.add(key);
        else { parsePend++;
          loadImageTexture(key, 'image/webp').then(tx => { parsePend--; if (!alive) return;
            if (!tx) { console.warn('e5c4 world: the picture ' + key + ' did not load: its face stays unseen'); return; }
            tx.flipY = false; tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.needsUpdate = true; madeTex.push(tx); F.tx = tx;
            for (const q of F.mats) { q.map = tx; q.visible = true; q.needsUpdate = true; } }).catch(() => { parsePend = Math.max(0, parsePend - 1); }); } }
      F.mats.push(m); if (F.tx) { m.map = F.tx; m.visible = true; }
      return m;
    }
    /* a picture standing in the plane z = Z (x0..x1, y0..y1) facing -z (toward the road's length), read the right way
       round from there; its rows from the picture's top (v 0) down to `vb` (the wall's foot in the picture) */
    function vPicZ(mat, Z, x0, x1, y0, y1, vb, parent) {
      const g = new THREE.BufferGeometry(); owned.push(g);
      g.setAttribute('position', new THREE.Float32BufferAttribute([x1, y0, Z, x0, y0, Z, x0, y1, Z, x1, y1, Z], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([0, vb, 1, vb, 1, 0, 0, 0], 2));
      g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1], 3));
      g.setIndex([0, 1, 2, 0, 2, 3]);
      const q = new THREE.Mesh(g, mat); q.name = 'the village: a picture'; q.matrixAutoUpdate = false; q.updateMatrix(); parent.add(q); return q;
    }

    /* ---------------------------------------------- ITS PAINTED SURFACES (each at its real size) */
    /* THE FORECOURT'S PAVERS, 1.6 m square: precast blocks 20 x 10 cm in stretcher courses, grey with a share of old red,
       sand in the joints, a darker walked line, gum and oil spots */
    function wPavers54(seed) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed), bw = W / 8, bh = W / 16;
      x.fillStyle = '#5a5048'; x.fillRect(0, 0, W, W);
      for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const ox = (j % 2) * bw / 2, t = r(), k = 0.84 + r() * 0.24;
        /* (R106: the real forecourt's terracotta brick) */
        const col = t < 0.25 ? [150, 78, 58] : t < 0.4 ? [128, 66, 50] : [158, 88, 66];
        for (const wx of [0, W]) { const px = i * bw + ox + wx; if (px > W || px + bw < 0) continue;
          x.fillStyle = `rgb(${(col[0] * k) | 0},${(col[1] * k) | 0},${(col[2] * k) | 0})`; x.fillRect(px + 1.2, j * bh + 1.2, bw - 2.4, bh - 2.4);
          for (let s2 = 0; s2 < 14; s2++) { x.fillStyle = `rgba(${r() < 0.5 ? '30,28,24' : '220,214,200'},${0.06 + r() * 0.1})`; x.fillRect(px + 2 + r() * (bw - 4), j * bh + 2 + r() * (bh - 4), 1 + r() * 2, 1 + r()); } } }
      wSpots(x, W, W, r, 60, 0.07, 20, 90);
      for (let i = 0; i < 16; i++) { x.fillStyle = `rgba(18,18,18,${0.4 + r() * 0.35})`; x.beginPath(); x.ellipse(r() * W, r() * W, 2 + r() * 3, 1.6 + r() * 2.4, r() * 3, 0, 6.2832); x.fill(); }
      return c;
    }
    /* THE HALL'S FLOOR, 1.2 m square: homogeneous tiles 30 cm, a warm grey-beige, each its own, dark grout, the sheen worn
       off along the aisles, mop streaks */
    function wHallTile54(seed) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed), T = W / 4;
      x.fillStyle = '#4a3a32'; x.fillRect(0, 0, W, W);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const k = 0.9 + r() * 0.16;
        /* (R106: the real hall's terracotta tiles) */
        x.fillStyle = `rgb(${(176 * k) | 0},${(96 * k) | 0},${(70 * k) | 0})`; x.fillRect(i * T + 1.5, j * T + 1.5, T - 3, T - 3);
        for (let s2 = 0; s2 < 220; s2++) { const v = r(); x.fillStyle = v < 0.5 ? `rgba(60,54,46,${0.08 + r() * 0.14})` : `rgba(240,236,224,${0.08 + r() * 0.12})`; x.fillRect(i * T + 2 + r() * (T - 4), j * T + 2 + r() * (T - 4), 1 + r() * 1.6, 1 + r() * 1.6); } }
      wSpots(x, W, W, r, 70, 0.06, 24, 110);
      for (let i = 0; i < 12; i++) { x.strokeStyle = `rgba(255,252,240,${0.03 + r() * 0.04})`; x.lineWidth = 10 + r() * 18; x.beginPath(); const a = r() * W, b = r() * W; x.moveTo(a, b); x.quadraticCurveTo(a + (r() - 0.5) * 300, b + (r() - 0.5) * 300, a + (r() - 0.5) * 420, b + (r() - 0.5) * 420); x.stroke(); }
      return c;
    }
    /* THE ROOF'S UNDERSIDE, 2.4 m square: profiled steel sheet (a rib every 20 cm) painted off-white years ago, a purlin
       across it every 1.2 m in its own shadow, dust, a water stain or two */
    function wDeck54(seed) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = '#b9b6aa'; x.fillRect(0, 0, W, W);
      for (let i = 0; i < 12; i++) { const px = i * W / 12; const g = x.createLinearGradient(px, 0, px + W / 12, 0);
        g.addColorStop(0, 'rgba(0,0,0,0.28)'); g.addColorStop(0.18, 'rgba(255,255,255,0.1)'); g.addColorStop(0.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.2)'); x.fillStyle = g; x.fillRect(px, 0, W / 12, W); }
      for (const py of [W * 0.25, W * 0.75]) { x.fillStyle = '#6f6d66'; x.fillRect(0, py - 9, W, 18); x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(0, py + 9, W, 12); x.fillStyle = 'rgba(255,255,255,0.14)'; x.fillRect(0, py - 9, W, 3); }
      wSpots(x, W, W, r, 60, 0.08, 20, 90);
      for (let i = 0; i < 3; i++) { const px = r() * W, py = r() * W, q = 30 + r() * 50, g = x.createRadialGradient(px, py, q * 0.5, px, py, q); g.addColorStop(0, 'rgba(120,96,60,0.16)'); g.addColorStop(0.8, 'rgba(120,96,60,0.24)'); g.addColorStop(1, 'rgba(120,96,60,0)'); x.fillStyle = g; x.fillRect(px - q, py - q, q * 2, q * 2); }
      return c;
    }
    /* A TABLE'S TOP, seen from above: cream laminate, a darker moulded rim, ring marks and scratches */
    function wTableTop54(seed) {
      const W = 256, [c, x] = wCanvas(W, W), r = rng(seed);
      x.fillStyle = '#d9d2bd'; x.fillRect(0, 0, W, W); wSpots(x, W, W, r, 60, 0.05, 6, 40);
      for (let i = 0; i < 9; i++) { x.strokeStyle = `rgba(90,70,40,${0.07 + r() * 0.09})`; x.lineWidth = 1.2 + r(); x.beginPath(); x.arc(40 + r() * 176, 40 + r() * 176, 9 + r() * 10, 0, 6.2832); x.stroke(); }
      for (let i = 0; i < 60; i++) { x.strokeStyle = `rgba(255,255,250,${0.05 + r() * 0.08})`; x.lineWidth = 0.6; x.beginPath(); const a = r() * W, b = r() * W; x.moveTo(a, b); x.lineTo(a + (r() - 0.5) * 50, b + (r() - 0.5) * 50); x.stroke(); }
      return c;
    }
    /* THE WALL OVER THE STALLS and the hall's road side, 4 m of it by 2 m: painted render the colour of the piers, greasy
       dust gathered toward the roof, a row of precast vent blocks, a conduit */
    function wUpper54(seed) {
      const W = 1024, H = 512, [c, x] = wCanvas(W, H), r = rng(seed);
      x.fillStyle = '#cfc8b2'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 220, 0.035, 10, 70);
      { const g = x.createLinearGradient(0, 0, 0, H * 0.7); g.addColorStop(0, 'rgba(40,34,24,0.5)'); g.addColorStop(1, 'rgba(40,34,24,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H * 0.7); }
      for (let b = 0; b < 4; b++) for (let k = 0; k < 5; k++) { const px = b * 256 + 34 + k * 38, py = H * 0.46;
        x.fillStyle = '#0e0f10'; x.fillRect(px, py, 32, 32); x.strokeStyle = '#a8a290'; x.lineWidth = 3; x.strokeRect(px, py, 32, 32);
        x.beginPath(); x.moveTo(px, py); x.lineTo(px + 32, py + 32); x.moveTo(px + 32, py); x.lineTo(px, py + 32); x.stroke(); }
      x.fillStyle = 'rgba(80,76,66,0.9)'; x.fillRect(0, H * 0.84, W, 5);
      for (let i = 0; i < 40; i++) { const sx = r() * W, L = 40 + r() * 200; const g = x.createLinearGradient(0, H * 0.56, 0, H * 0.56 + L); g.addColorStop(0, `rgba(50,44,34,${0.1 + r() * 0.12})`); g.addColorStop(1, 'rgba(50,44,34,0)'); x.fillStyle = g; x.fillRect(sx, H * 0.56, 3 + r() * 9, L); }
      return c;
    }
    /* A DRAIN'S GRATING along the hall's front, 1.2 m of it: cast bars across a dark slot */
    function wGrating54() {
      const [c, x] = wCanvas(256, 64); x.fillStyle = '#0c0d0d'; x.fillRect(0, 0, 256, 64);
      x.fillStyle = '#4a4c4a'; for (let i = 0; i < 32; i++) x.fillRect(i * 8 + 1, 5, 4.5, 54);
      x.fillStyle = '#5c5e5a'; x.fillRect(0, 0, 256, 5); x.fillRect(0, 59, 256, 5); x.fillRect(0, 29, 256, 5);
      return c;
    }
    /* THE HALL'S BANDS AND ROOF, 1.2 m square (R106): profiled steel sheet, its ribs 15 cm apart, painted the centre's red:
       each rib lit down one side and shadowed down the other, rain streaks and dust from the top */
    function wRib54(seed, hex) {
      const W = 512, [c, x] = wCanvas(W, W), r = rng(seed), n = 8;
      x.fillStyle = hex; x.fillRect(0, 0, W, W);
      for (let i = 0; i < n; i++) { const px = i * W / n, w = W / n; const g = x.createLinearGradient(px, 0, px + w, 0);
        g.addColorStop(0, 'rgba(255,240,230,0.20)'); g.addColorStop(0.18, 'rgba(255,240,230,0.06)'); g.addColorStop(0.42, 'rgba(0,0,0,0)');
        g.addColorStop(0.62, 'rgba(0,0,0,0.26)'); g.addColorStop(0.82, 'rgba(0,0,0,0.10)'); g.addColorStop(1, 'rgba(255,240,230,0.12)');
        x.fillStyle = g; x.fillRect(px, 0, w, W); }
      wSpots(x, W, W, r, 80, 0.05, 10, 60);
      for (let i = 0; i < 26; i++) { const sx = r() * W, L = 60 + r() * 380; const g = x.createLinearGradient(0, 0, 0, L);
        g.addColorStop(0, `rgba(30,16,12,${0.10 + r() * 0.14})`); g.addColorStop(1, 'rgba(30,16,12,0)'); x.fillStyle = g; x.fillRect(sx, 0, 3 + r() * 9, L); }
      return c;
    }
    /* A LANTERN'S LOUVRES, 2 m by 1.35 m (R106): dark brown blades a hand apart, each lit along its top edge, the dark of the
       roof space between them; a white mullion at its edge */
    function wLouvre54(seed) {
      const W = 256, H = 192, [c, x] = wCanvas(W, H), r = rng(seed), n = 13, bh = H / n;
      x.fillStyle = '#0b0a09'; x.fillRect(0, 0, W, H);
      for (let i = 0; i < n; i++) { const y = i * bh, g = x.createLinearGradient(0, y, 0, y + bh * 0.72);
        g.addColorStop(0, '#6a5a50'); g.addColorStop(0.25, '#3a302a'); g.addColorStop(1, '#1c1714'); x.fillStyle = g; x.fillRect(0, y, W, bh * 0.72); }
      wSpots(x, W, H, r, 30, 0.06, 6, 30);
      x.fillStyle = '#b8b2a6'; x.fillRect(0, 0, 10, H);
      return c;
    }
    /* THE BLOCK ACROSS THE JUNCTION, its three upper floors (76 m by 8.7 m): a common corridor along each floor behind a
       parapet with one band of old colour, a column every 3.8 m, doors and windows dark in the corridor's shade */
    function wBlockUp54(seed) {
      const W = 2048, H = 256, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 76, fh = H / 3;
      x.fillStyle = '#cdc6b4'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 400, 0.035, 8, 60);
      for (let f = 0; f < 3; f++) { const y0 = f * fh;                                         // (a floor, its top at y0)
        x.fillStyle = '#0d0e11'; x.fillRect(0, y0 + fh * 0.1, W, fh * 0.55);                    // the corridor's opening
        for (let b = 0; b < 20; b++) { const px = b * 3.8 * pm;
          x.fillStyle = '#1b1d22'; x.fillRect(px + 0.5 * pm, y0 + fh * 0.16, 0.9 * pm, fh * 0.49);                  // a door
          x.fillStyle = '#15171b'; x.fillRect(px + 1.8 * pm, y0 + fh * 0.2, 1.5 * pm, fh * 0.28);                   // a window, louvred
          x.fillStyle = 'rgba(70,72,78,0.5)'; for (let k = 0; k < 5; k++) x.fillRect(px + 1.8 * pm, y0 + fh * (0.22 + k * 0.05), 1.5 * pm, 1.5);
          x.fillStyle = '#c4bdab'; x.fillRect(px - 0.17 * pm, y0, 0.34 * pm, fh); }                                   // the column
        x.fillStyle = '#c9c2b0'; x.fillRect(0, y0 + fh * 0.65, W, fh * 0.35);                    // the parapet
        x.fillStyle = '#5d7f84'; x.fillRect(0, y0 + fh * 0.7, W, fh * 0.07);                     // its band of colour
        x.fillStyle = 'rgba(60,54,44,0.35)'; x.fillRect(0, y0 + fh * 0.985, W, fh * 0.015);
        for (let i = 0; i < 70; i++) { const sx = r() * W, L = 6 + r() * (fh * 0.3); const g = x.createLinearGradient(0, y0 + fh * 0.72, 0, y0 + fh * 0.72 + L); g.addColorStop(0, `rgba(46,42,34,${0.1 + r() * 0.14})`); g.addColorStop(1, 'rgba(46,42,34,0)'); x.fillStyle = g; x.fillRect(sx, y0 + fh * 0.72, 2 + r() * 6, L); } }
      return c;
    }
    /* ITS TWO END WALLS (13.5 m deep by 13.2 m to the parapet's top: CP5.3, build 85's car park picture, where the end stood
       as a black slab with nothing on it): the same tired render; the colour band at each floor's parapet carried round the
       corner; at each floor by the corridor a small window and the corridor's own end, its tube lit; the end flat's two
       windows a floor further back, two of them awake; a rainwater pipe; at the foot the covered way's dark end */
    function wBlockEnd54(seed) {
      const W = 512, H = 512, [c, x] = wCanvas(W, H), r = rng(seed), pu = W / 13.5, pv = H / 13.2, Y = (y) => H - y * pv;
      x.fillStyle = '#cdc6b4'; x.fillRect(0, 0, W, H); wSpots(x, W, H, r, 140, 0.035, 8, 50);
      for (let i = 0; i < 40; i++) { const sx = r() * W, L = 30 + r() * 160, y0 = Y(3.6 + Math.floor(r() * 3) * 2.9 + 2.0); const g = x.createLinearGradient(0, y0, 0, y0 + L);
        g.addColorStop(0, `rgba(46,42,34,${0.08 + r() * 0.14})`); g.addColorStop(1, 'rgba(46,42,34,0)'); x.fillStyle = g; x.fillRect(sx, y0, 2 + r() * 6, L); }
      for (let f = 0; f < 3; f++) { const yb = 3.6 + f * 2.9;
        x.fillStyle = '#5d7f84'; x.fillRect(0, Y(yb + 2.0), W, 0.2 * pv);                                   // the band, carried round
        x.fillStyle = '#0d0e11'; x.fillRect(0, Y(yb + 1.95), 1.9 * pu, 1.6 * pv);                           // the corridor's end, open
        x.fillStyle = 'rgba(240,248,240,1)'; x.fillRect(0.3 * pu, Y(yb + 1.9), 1.2 * pu, 3);                // its tube
        { const g = x.createLinearGradient(0, Y(yb + 1.9), 0, Y(yb + 0.3)); g.addColorStop(0, 'rgba(226,236,224,0.45)'); g.addColorStop(1, 'rgba(226,236,224,0)'); x.fillStyle = g; x.fillRect(0, Y(yb + 1.9), 1.9 * pu, 1.6 * pv); }
        for (const [u, w] of [[3.2, 1.0], [7.4, 1.4], [10.2, 1.4]]) { const awake = (f === 1 && u > 7) || (f === 2 && u === 3.2);
          x.fillStyle = awake ? 'rgba(255,214,150,0.92)' : '#15171b'; x.fillRect(u * pu, Y(yb + 1.75), w * pu, 1.1 * pv);
          x.fillStyle = 'rgba(70,72,78,0.6)'; for (let k = 0; k < 5; k++) x.fillRect(u * pu, Y(yb + 1.7) + k * 0.2 * pv, w * pu, 1.5);
          x.fillStyle = '#c4bdab'; x.fillRect(u * pu - 3, Y(yb + 0.6), w * pu + 6, 4); } }
      x.fillStyle = '#0b0c0f'; x.fillRect(0, Y(3.5), 2.5 * pu, 3.5 * pv);                                    // the covered way's end
      x.fillStyle = '#c9c2b0'; x.fillRect(2.5 * pu, Y(3.6), W - 2.5 * pu, 0.25 * pv);
      { const px = 12.6 * pu; x.fillStyle = 'rgba(60,58,52,0.9)'; x.fillRect(px, 0, 6, H); x.fillStyle = 'rgba(40,38,34,0.14)'; x.fillRect(px - 8, 0, 22, H); }
      return c;
    }
    /* ITS LIGHTS, on clear glass, laid a hand before the wall: a tube in the corridor's ceiling at most doors (a corridor
       at night is a dotted line of them), the wash each throws down the wall behind it, and a few flats still awake */
    function wBlockLit54(seed) {
      const W = 2048, H = 256, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 76, fh = H / 3;
      x.clearRect(0, 0, W, H);
      for (let f = 0; f < 3; f++) { const y0 = f * fh;
        for (let b = 0; b < 20; b++) { const px = b * 3.8 * pm;
          if (r() < 0.82) { const cx = px + 1.9 * pm, g = x.createRadialGradient(cx, y0 + fh * 0.14, 1, cx, y0 + fh * 0.3, 1.9 * pm);
            g.addColorStop(0, 'rgba(226,236,224,0.5)'); g.addColorStop(1, 'rgba(226,236,224,0)'); x.fillStyle = g; x.fillRect(px, y0 + fh * 0.1, 3.8 * pm, fh * 0.55);
            x.fillStyle = 'rgba(240,248,240,1)'; x.fillRect(cx - 0.55 * pm, y0 + fh * 0.115, 1.1 * pm, 2.4); }
          if (r() < 0.24) { const warm = r() < 0.7; x.fillStyle = warm ? 'rgba(255,214,150,0.95)' : 'rgba(170,200,255,0.9)'; x.fillRect(px + 1.86 * pm, y0 + fh * 0.21, 1.38 * pm, fh * 0.26);
            x.fillStyle = 'rgba(40,30,20,0.5)'; for (let k = 0; k < 5; k++) x.fillRect(px + 1.86 * pm, y0 + fh * (0.22 + k * 0.05), 1.38 * pm, 1.2); } } }
      return c;
    }
    /* ITS ROW OF SHOPS behind the covered way (76 m by 3.4 m): twenty fronts, most shuttered for the night, a board over
       each; and on clear glass the few still open, their boards lit (plain trade words, no real shop's name: v9.3) */
    const SHOPS54 = [['MINIMART', '#1d5fa8', 1], ['HAIR SALON', '#7a2c62', 0], ['BICYCLE RENTAL', '#c2491c', 0], ['SEAFOOD', '#b4141a', 1], ['PROVISION SHOP', '#2c6b3a', 0], ['TAILOR', '#51443a', 0], ['FISHING TACKLE', '#17508c', 0],
      ['COFFEE SHOP', '#a8141a', 1], ['CLINIC', '#1f7a70', 0], ['LAUNDRY', '#3a66b0', 0], ['BAKERY', '#a26a1c', 0], ['MONEY CHANGER', '#1c1c1c', 0], ['BEER GARDEN', '#1e5a2c', 1], ['HARDWARE', '#8a2a1a', 0],
      ['SUNDRIES', '#5a3c8a', 0], ['PHOTO STUDIO', '#2a2a2a', 0], ['24 HR MART', '#0c7a3c', 1], ['TRAVEL', '#1a4c8a', 0], ['OPTICIAN', '#6a1c3c', 0], ['BARBER', '#2c2c5a', 0]];
    function wBlockShops54(seed, lit) {
      const W = 2048, H = 128, [c, x] = wCanvas(W, H), r = rng(seed), pm = W / 76, sy = H * 0.2;
      if (lit) x.clearRect(0, 0, W, H); else { x.fillStyle = '#2b2a28'; x.fillRect(0, 0, W, H); }
      for (let b = 0; b < 20; b++) { const px = b * 3.8 * pm, pw = 3.8 * pm, [word, ground, open] = SHOPS54[b];
        if (!lit) {
          x.fillStyle = '#6f7074'; x.fillRect(px + 4, sy, pw - 8, H - sy);                                              // the shutter, its slats
          for (let y = sy; y < H; y += 5) { x.fillStyle = 'rgba(0,0,0,0.28)'; x.fillRect(px + 4, y, pw - 8, 1.6); x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(px + 4, y + 2, pw - 8, 1); }
          x.fillStyle = ground; x.fillRect(px + 3, 2, pw - 6, sy - 4); x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(px + 3, 2, pw - 6, sy - 4);
          x.fillStyle = 'rgba(236,232,220,0.75)'; x.font = 'bold 15px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(word, px + pw / 2, sy / 2 + 1, pw - 14);
          x.fillStyle = '#1c1b1a'; x.fillRect(px - 2, 0, 4, H); }
        else if (open) {
          const g = x.createLinearGradient(0, sy, 0, H); g.addColorStop(0, 'rgba(238,244,232,0.98)'); g.addColorStop(1, 'rgba(206,214,196,0.98)'); x.fillStyle = g; x.fillRect(px + 5, sy + 2, pw - 10, H - sy - 2);
          for (let k = 0; k < 16; k++) { x.fillStyle = `rgba(${40 + r() * 170},${40 + r() * 150},${30 + r() * 130},0.85)`; x.fillRect(px + 8 + r() * (pw - 22), sy + 10 + r() * (H - sy - 26), 4 + r() * 12, 5 + r() * 16); }   // goods on shelves, far off
          x.fillStyle = 'rgba(30,30,30,0.85)'; x.fillRect(px + pw * 0.5 - 1.5, sy + 2, 3, H - sy);
          x.fillStyle = ground; x.fillRect(px + 3, 2, pw - 6, sy - 4);
          x.fillStyle = '#fffbe8'; x.font = 'bold 15px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(word, px + pw / 2, sy / 2 + 1, pw - 14); } }
      return c;
    }
    /* A BEACON'S POLE at the crossing: black and white bands */
    function wBeacon54() { const [c, x] = wCanvas(16, 128); for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#e8e8e2' : '#141414'; x.fillRect(0, i * 16, 16, 16); } return c; }

    function villageBuild() {
      const q = rng(54300), H = HALL54, gV = new THREE.Group(); gV.name = "the village's edge"; gR.add(gV); VIL.g = gV;
      const RD0 = XS.kerb + 0.03, RD1 = XS.far - 0.03, MID = (XS.kerb + XS.far) / 2;
      const night = (m, k = 0.6) => { m.color.multiplyScalar(k); return m; };
      /* a thing the hall's tubes light: its picture is its own light too (no lamp is added) */
      const lit = (o, e = 0.5, k = 0.55) => { const m = M(Object.assign({ roughness: 0.8 }, o)); m.emissive = new THREE.Color(0xffffff); m.emissiveMap = m.map || null; if (!m.map) m.emissive.copy(m.color); m.emissiveIntensity = e; m.color.multiplyScalar(k); return m; };

      /* ---- materials */
      /* (CP5.3, build 88: the forecourt stood evenly bright to its far edge, as if under daylight, and the hall's light on it could
         not be seen: the pavers a third darker, so the light thrown out of the hall is what lights them near it) */
      const mPavers = night(M({ map: wPic(wPavers54(54301), 1.6, 1.6), roughness: 0.92 }), 0.44);
      const mHallFloor = lit({ map: wPic(wHallTile54(54302), 1.2, 1.2), roughness: 0.5 }, 0.5, 0.5);
      const mRoofTop = M({ color: 0x1b2022, roughness: 0.55, metalness: 0.35 });
      const mUpper = lit({ map: wPic(wUpper54(54307), 4.0, 2.0), roughness: 0.9 }, 0.34, 0.5);
      const mSideWall = night(M({ map: wPic(wUpper54(54308), 4.0, 2.0), roughness: 0.9 }), 0.5);
      const mGrating = night(M({ map: wPic(wGrating54(), 1.2, 0.3), roughness: 0.6, metalness: 0.4 }), 0.8);
      const mTop = lit({ map: wPic(wTableTop54(54309), 1.07, 1.07), roughness: 0.4 }, 0.5, 0.55);
      const mSteel = lit({ color: 0x8e9296, roughness: 0.35, metalness: 0.7 }, 0.16, 1);
      const mFan = lit({ color: 0xcfcbc0, roughness: 0.5, metalness: 0.2 }, 0.3, 0.7);
      const mRoadV = night(M({ map: wPic(wRoad54(54310), 7.0, 14.0), roughness: 0.94 }));
      const mKerbV = night(M({ map: wPic(wKerb54(54311), 0.3, 0.92), roughness: 0.88 }));
      const mLineWV = night(M({ map: wPic(wPaint54(54312), 0.24, 1.0), roughness: 0.7 }), 0.62);
      const mLineYV = night(M({ map: wPic(wPaint54(54313), 0.24, 1.0), color: 0xe8b21c, roughness: 0.7 }), 0.5);
      const mVergeV = night(M({ map: wPic(wGrass54(54314), 3.0, 3.0), roughness: 1 }), 0.7);
      const mLawnV = night(M({ map: wPic(wGrass54(54315, 40), 4.0, 4.0), roughness: 1 }), 0.45);
      const mPark = night(M({ map: wPic(wAsphalt(54316), 3.0, 3.0), roughness: 0.95 }), 0.5);
      const mConcV = night(M({ map: wPic(wConcrete(54318), 1.6, 1.6), roughness: 0.92 }), 0.45);
      const mPostV = M({ color: 0x5a5e5a, roughness: 0.55, metalness: 0.5 });
      const mShelter = night(M({ color: 0x2c5a48, roughness: 0.6, metalness: 0.3 }), 0.8);
      /* (CP5.3, build 88's picture across the junction: the block's three floors stood as one blank pale face with a dark stripe.
         These four pictures are each made for the WHOLE face and laid with quadUV (0 to 1 across it), but were given the
         face's size in metres as their repeat, which is for a wall whose coordinates are metres: a 76th of each picture was
         stretched over the whole face. Each now repeats once) */
      const mBlockUp = night(M({ map: wPic(wBlockUp54(54319), 1, 1), roughness: 0.9 }), 0.42);
      const mBlockLit = B({ map: wPic(wBlockLit54(54320), 1, 1), transparent: true, depthWrite: false, toneMapped: false });
      const mShops = night(M({ map: wPic(wBlockShops54(54321, false), 1, 1), roughness: 0.8 }), 0.4);
      const mShopsLit = B({ map: wPic(wBlockShops54(54322, true), 1, 1), transparent: true, alphaTest: 0.5, toneMapped: false, color: 0xd8d8d0 });
      const mBlockPlain = night(M({ map: wPic(wWeather('#cdc6b4', 54323), 3.0, 3.0), roughness: 0.9 }), 0.4);
      const mWayDark = M({ color: 0x0c0c0d, roughness: 1 });
      const mBeacon = night(M({ map: wPic(wBeacon54(), 1, 2.0), roughness: 0.6 }), 0.8);
      const mAmber = B({ color: 0xffa21c, toneMapped: false });
      const pStallA = villagePic('w54stalla', 0.82), pStallB = villagePic('w54stallb', 0.82), pName = villagePic('w54hawkname', 0.8);

      /* ================================================ THE GROUND
         the forecourt's pavers from the hall's front line to where the footway's slabs and the verges begin (the road's
         part lays those from VIL54.fore on); a kerb stone along the pavers' end */
      ribbon(mPavers, RS.front, VIL54.fore, H.x0, XS.kerb - 0.15, 0, 0, { step: 2 });
      ribbon(mKerbV, VIL54.fore - 0.12, VIL54.fore, H.x0, -XS.foot, 0.006, 0.006, { step: 2 }); ribbon(mKerbV, VIL54.fore - 0.12, VIL54.fore, XS.foot, XS.kerb - 0.15, 0.006, 0.006, { step: 2 });
      /* the lawn beyond the forecourt's left edge and round behind the hall; the hall's floor; the grating along its front */
      ribbon(mLawnV, RS.front, VIL54.fore, -44, H.x0, 0, 0, { step: 4 });
      floor(mLawnV, -44, H.z0, H.x0, 128, 0);
      floor(mHallFloor, H.x0, H.z0, H.x1, H.zs, 0.012);
      floor(mGrating, H.x0, H.z0 - 0.3, H.x1, H.z0, 0.01);
      /* behind the stalls: the hall's back, unseen; the yard behind the hall to the street */
      floor(mPavers, H.x0, H.z1, XS.kerb - 0.15, 128, 0);
      floor(mConcV, H.x1, H.z0, XS.kerb - 0.15, H.z1, 0.002);                                   // the apron along the hall's road side
      /* (R89/R90: THE GROUND GOES ON past the village's own lawns, which ended 40 m out, the sky's picture under the horizon
         showing beyond: lawn to 200 m every way the village is seen from, 3 cm under its floors) */
      floor(mLawnV, -200, 88, -44.02, 128, -0.03); floor(mLawnV, -200, -60, -95, 88, -0.03);
      floor(mLawnV, -200, 143.02, -26, 155, -0.03); floor(mLawnV, 50, 143.02, 200, 155, -0.03); floor(mLawnV, -200, 154.6, 200, 260, -0.03);
      floor(mLawnV, 46.02, 60, 200, 106, -0.03); floor(mLawnV, 64.02, 106, 200, 127.8, -0.03);
      /* THE ROAD GOING ON to the village's street: its surface, its kerbs, its lines; the crossing's stripes */
      floor(mRoadV, RD0, VZ0, RD1, 128, RY54);
      for (const [xa, xb, xf] of [[XS.kerb - 0.15, XS.kerb, RD0], [XS.far, XS.far + 0.15, RD1]]) {
        floor(mKerbV, xa, VZ0, xb, 128, 0);
        vquadX(mKerbV, xf, VZ0, 128, RY54, -0.01, xf < MID ? 1 : -1); }
      floor(mVergeV, XS.far + 0.15, VZ0, 11.75, 128, 0);
      for (const z of [108, 114]) floor(mLineWV, MID - 0.06, z, MID + 0.06, z + 2, RY54 + 0.004);
      for (const o of [0.28, 0.48]) { floor(mLineYV, RD0 + o, VZ0, RD0 + o + 0.1, 120.6, RY54 + 0.004); floor(mLineYV, RD1 - o - 0.1, VZ0, RD1 - o, 120.6, RY54 + 0.004); }
      for (let k = 0; k < 7; k++) floor(mLineWV, RD0 + 0.25 + k * 0.98, 121.6, RD0 + 0.75 + k * 0.98, 124.8, RY54 + 0.004);
      floor(mLineWV, RD0 + 0.1, 120.9, MID - 0.1, 121.1, RY54 + 0.004);                          // the stop line before it, his lane's
      /* THE VILLAGE'S STREET across the road's end, its far pavement, the block's covered way */
      floor(mRoadV, -200, 128, 200, 137.2, RY54);
      floor(mKerbV, -200, 137.2, 200, 137.4, 0); vquadZ(mKerbV, 137.2, -200, 200, RY54, 0, -1);
      floor(mPavers, -200, 137.4, 200, 143.0, 0);
      for (const [xa, xb] of [[-200, XS.kerb - 0.15], [XS.far + 0.15, 200]]) { floor(mKerbV, xa, 127.8, xb, 128, 0); vquadZ(mKerbV, 128, xa, xb, RY54, 0, 1); }
      for (let xx = -198; xx < 198; xx += 6) floor(mLineWV, xx, 132.54, xx + 2, 132.66, RY54 + 0.004);
      for (const o of [0.28, 0.48]) { floor(mLineYV, -200, 128 + o, RD0 - 0.4, 128 + o + 0.1, RY54 + 0.004); floor(mLineYV, RD1 + 0.4, 128 + o, 200, 128 + o + 0.1, RY54 + 0.004); floor(mLineYV, -200, 137.2 - o - 0.1, 200, 137.2 - o, RY54 + 0.004); }
      flush(gV);

      /* ================================================ THE HALL, AS THE REAL ONE STANDS (R106, 17 Dec 2026, Chad: "Also make
         sure the hawker center building, its surroundings, etc match how it really looks in real life"). Built from the
         real Changi Village Hawker Centre's public photographs (docs/research/V32.0-CHANGI.md 7: roots.gov.sg's, Wonderwall's,
         HungryGoWhere's; never committed): one of its two halls, 38 m of front, the food hall's eight stalls on the right
         and the market's stalls on the left, shut for the night. From the ground up, as the photographs have it: square
         white columns; a long grey awning on slim white posts over the walk along the front; over it the hall's LOWER BAND
         of red profiled sheet, its ribs upright; an open gallery, white posts with the dark behind them; the UPPER BAND,
         red again; the roof rising behind in red sheet to two lanterns, each a dark band of louvres under a wide flat hip
         roof, a smaller one on top of it. Inside, the ceiling's sheet rising from the walls on red steel to the lanterns'
         wells; pendant lamps on long cords; the stalls' white ducts and yellow frame; long tables with round stools;
         terracotta tiles. The centre's sign on the awning's edge at the road's corner: the green wave with its blue letters.
         (The random stream `q` is drawn exactly as the hall it replaced drew it, so every car and tree after it in this
         part stands as it stood) */
      for (let i = 0; i < 14 + (have('w5shrub') ? 4 : 0); i++) q();
      const xF = H.xf, LANT = [{ x: (xF + H.x1) / 2 }, { x: -27.5 }];   // the food hall's lantern and the market's
      for (const Ln of LANT) { Ln.x0 = Ln.x - 5.5; Ln.x1 = Ln.x + 5.5; Ln.z0 = H.z0 + 4.0; Ln.z1 = H.z0 + 12.5;
        Ln.a0 = Ln.x - 2.75; Ln.a1 = Ln.x + 2.75; Ln.b0 = (Ln.z0 + Ln.z1) / 2 - 2.125; Ln.b1 = (Ln.z0 + Ln.z1) / 2 + 2.125; }
      const IX0 = H.x0 + 3.0, IX1 = H.x1 - 3.0, IZ0 = H.z0 + 4.0, IZ1 = H.z1 - 3.25;          // the roof's inner field
      const PX0 = H.x0 + 0.29, PX1 = H.x1 - 0.29, PZ0 = H.z0 + 0.29, PZ1 = H.z1 - 0.29;     // the bands' inner faces
      const C0 = 4.55, C1 = 6.6, CL = 9.55;                                                  // the ceiling: at the walls, the field, a lantern's well
      const inLant = (x, z) => LANT.some(Ln => x > Ln.x0 && x < Ln.x1 && z > Ln.z0 && z < Ln.z1);
      /* the ceiling's height over a point inside the hall (what a cord or a fan's rod is hung from) */
      const ceilAt = (x, z) => { if (inLant(x, z)) return CL;
        const f = Math.min(1, (z - PZ0) / (IZ0 - PZ0), (PZ1 - z) / (PZ1 - IZ1), (x - PX0) / (IX0 - PX0), (PX1 - x) / (PX1 - IX1));
        return C0 + (C1 - C0) * Math.max(0, f); };
      /* a triangle turned to face up (or down), whichever way its corners were given */
      const triUp = (mat, a, b, c, up = true) => { const ny = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]); if ((ny > 0) === up) tri(mat, a, b, c); else tri(mat, a, c, b); };

      /* ---- the hall's own materials (its sheet red as the photographs of it since 2022 have it) */
      const mBand = night(M({ map: wPic(wRib54(54340, '#a8322c'), 1.2, 1.2), roughness: 0.62, metalness: 0.2 }), 0.62);
      const mBandIn = night(M({ map: wPic(wRib54(54341, '#8a2a26'), 1.2, 1.2), roughness: 0.7 }), 0.4);
      const mRoofRed = night(M({ map: wPic(wRib54(54342, '#7e2824'), 1.2, 1.2), roughness: 0.7, metalness: 0.15 }), 0.55);
      const mLouvre = night(M({ map: wPic(wLouvre54(54343), 2.0, 1.35), roughness: 0.6, metalness: 0.3, side: THREE.DoubleSide }), 0.75);
      const mSoffit = night(M({ color: 0xb4a49c, roughness: 0.85 }), 0.55);
      const mGalDark = B({ color: 0x07080a });
      const mWhite = lit({ map: wPic(wWeather('#e4e0d6', 54344), 1.6, 3.2), roughness: 0.8 }, 0.45, 0.6);
      const mWhiteOut = night(M({ map: wPic(wWeather('#e2ded4', 54345), 1.6, 3.2), roughness: 0.8 }), 0.62);
      const mAwnTop = night(M({ color: 0x8e9296, roughness: 0.55, metalness: 0.4 }), 0.6);
      const mAwnUnder = lit({ map: wPic(wDeck54(54346), 2.4, 2.4), roughness: 0.85, side: THREE.DoubleSide }, 0.36, 0.5);
      const mRedSteel = lit({ color: 0x9a2a24, roughness: 0.6, metalness: 0.3 }, 0.18, 0.7);
      const mYellow = lit({ color: 0xd8b01c, roughness: 0.5, metalness: 0.3 }, 0.3, 0.8);
      const mDuct = lit({ color: 0xd9d6cf, roughness: 0.6, metalness: 0.2 }, 0.3, 0.72);
      const mShade = lit({ color: 0xb8bcc0, roughness: 0.32, metalness: 0.7, side: THREE.DoubleSide }, 0.22, 0.85);
      const mBulb = B({ color: 0xfff4e4, toneMapped: false });
      const mStool = lit({ color: 0x4a2a1e, roughness: 0.55 }, 0.26, 0.85);
      const mCounter = lit({ map: wPic(wTiles(256, 256, 8, 8, [214, 216, 212], '#8e908c', 54347, 0.05), 1.2, 1.2), roughness: 0.6 }, 0.18, 0.5);
      const mShutM = night(M({ map: wPic(wShutter([150, 152, 150], 54348), 0.64, 2.56), roughness: 0.6, metalness: 0.3 }), 0.42);
      const mHead = night(M({ color: 0x3a3c3e, roughness: 0.5, metalness: 0.5 }), 0.8);
      const mDisc = M({ color: 0xc8cacc, roughness: 0.5, metalness: 0.5 });

      /* ---- ITS COLUMNS: a square white column 40 cm, its edges eased, on every line at the front and at the stalls, one
         more half way down each side; the beam over the front, down both sides, and back from each front column */
      const colAt = (x, z) => rbox(mWhite, x, 1.725, z, 0.4, 3.45, 0.4, 0.02);
      for (const x of H.cols) { colAt(x, H.z0 + 0.2); colAt(x, H.zs - 0.16); }
      colAt(H.cols[0], H.z0 + 3.5); colAt(H.cols[H.cols.length - 1], H.z0 + 3.5);
      boxW(mWhite, (H.x0 + H.x1) / 2, 3.65, H.z0 + 0.2, H.x1 - H.x0, 0.4, 0.4, 1 | 2 | 32);
      for (const x of [H.cols[0], H.cols[H.cols.length - 1]]) boxW(mWhite, x, 3.65, (H.z0 + H.zs) / 2, 0.4, 0.4, H.zs - H.z0, 4 | 8 | 32);
      for (const x of H.cols.slice(1, -1)) boxW(mWhite, x, 3.65, (H.z0 + H.zs) / 2 + 0.15, 0.3, 0.4, H.zs - H.z0 - 0.3, 4 | 8 | 32);

      /* ---- THE BANDS: a box of red sheet round the hall at each height, drawn as its four faces and its two caps (each
         cap a ring of four strips, so no corner is drawn twice) */
      const band = (y0, y1, gallery) => {
        vquadZ(mBand, H.z0 - 0.06, H.x0 - 0.06, H.x1 + 0.06, y0, y1, -1);
        vquadX(mBand, H.x1 + 0.06, H.z0 - 0.06, H.z1 + 0.06, y0, y1, 1);
        vquadX(mBand, H.x0 - 0.06, H.z0 - 0.06, H.z1 + 0.06, y0, y1, -1);
        vquadZ(mBand, H.z1 + 0.06, H.x0 - 0.06, H.x1 + 0.06, y0, y1, 1);
        for (const [y, cap] of [[y0, ceilQ], [y1, floor]]) {
          cap(mBandIn, H.x0 - 0.06, H.z0 - 0.06, H.x1 + 0.06, PZ0, y); cap(mBandIn, H.x0 - 0.06, PZ1, H.x1 + 0.06, H.z1 + 0.06, y);
          cap(mBandIn, H.x0 - 0.06, PZ0, PX0, PZ1, y); cap(mBandIn, PX1, PZ0, H.x1 + 0.06, PZ1, y); }
        /* its inner faces, toward the hall (the dark of the roof space is never seen through it) */
        vquadZ(mBandIn, PZ0, PX0, PX1, y0, y1, 1); vquadX(mBandIn, PX1, PZ0, PZ1, y0, y1, -1); vquadX(mBandIn, PX0, PZ0, PZ1, y0, y1, 1); vquadZ(mBandIn, PZ1, PX0, PX1, y0, y1, -1); };
      band(3.85, 5.05); band(6.15, 7.4);
      /* THE GALLERY between them on the front and both sides: the dark behind, a white post every 2.7 m, its sill and its
         head; the back has none (its band runs up whole) */
      vquadZ(mGalDark, H.z0 + 0.9, H.x0 + 0.9, H.x1 - 0.9, 5.05, 6.15, -1);
      vquadX(mGalDark, H.x1 - 0.9, H.z0 + 0.9, H.z1 - 0.9, 5.05, 6.15, 1);
      vquadX(mGalDark, H.x0 + 0.9, H.z0 + 0.9, H.z1 - 0.9, 5.05, 6.15, -1);
      vquadZ(mBand, H.z1 + 0.06, H.x0 - 0.06, H.x1 + 0.06, 5.05, 6.15, 1);
      for (const [y, cap] of [[5.05, floor], [6.15, ceilQ]]) {
        cap(mBandIn, H.x0 + 0.29, PZ0, H.x1 - 0.29, H.z0 + 0.9, y);
        cap(mBandIn, H.x1 - 0.9, H.z0 + 0.9, PX1, H.z1 - 0.9, y); cap(mBandIn, PX0, H.z0 + 0.9, H.x0 + 0.9, H.z1 - 0.9, y); }
      for (let x = H.x0 + 0.6; x < H.x1 - 0.4; x += 2.7) rbox(mWhiteOut, x, 5.6, H.z0 + 0.12, 0.22, 1.1, 0.22, 0.01);
      for (let z = H.z0 + 2.4; z < H.z1 - 0.6; z += 2.7) { rbox(mWhiteOut, H.x1 - 0.12, 5.6, z, 0.22, 1.1, 0.22, 0.01); rbox(mWhiteOut, H.x0 + 0.12, 5.6, z, 0.22, 1.1, 0.22, 0.01); }

      /* ---- THE ROOF: red sheet rising from the bands to the field where the lanterns stand (four sides meeting on their
         hips), the field flat round the lanterns */
      const Y0 = 7.45, YF = 8.2;
      orientQ(mRoofRed, [PX0, Y0, PZ0], [PX1, Y0, PZ0], [IX1, YF, IZ0], [IX0, YF, IZ0], true);
      orientQ(mRoofRed, [PX1, Y0, PZ0], [PX1, Y0, PZ1], [IX1, YF, IZ1], [IX1, YF, IZ0], true);
      orientQ(mRoofRed, [PX0, Y0, PZ1], [PX0, Y0, PZ0], [IX0, YF, IZ0], [IX0, YF, IZ1], true);
      orientQ(mRoofRed, [PX1, Y0, PZ1], [PX0, Y0, PZ1], [IX0, YF, IZ1], [IX1, YF, IZ1], true);
      floor(mRoofRed, LANT[1].x1, IZ0, LANT[0].x0, LANT[0].z1, YF); floor(mRoofRed, LANT[0].x1, IZ0, IX1, LANT[0].z1, YF);
      floor(mRoofRed, IX0, LANT[0].z1, IX1, IZ1, YF);
      if (LANT[1].x0 > IX0 + 0.01) floor(mRoofRed, IX0, IZ0, LANT[1].x0, LANT[0].z1, YF);
      /* ---- THE CEILING under it, the same shape lower: the sheet's underside on red steel, rising from the bands' foot to
         the field, the field flat, each lantern a well up to its own ceiling */
      orientQ(mAwnUnder, [PX0, C0, PZ0], [PX1, C0, PZ0], [IX1, C1, IZ0], [IX0, C1, IZ0], false);
      orientQ(mAwnUnder, [PX1, C0, PZ0], [PX1, C0, PZ1], [IX1, C1, IZ1], [IX1, C1, IZ0], false);
      orientQ(mAwnUnder, [PX0, C0, PZ1], [PX0, C0, PZ0], [IX0, C1, IZ0], [IX0, C1, IZ1], false);
      orientQ(mAwnUnder, [PX1, C0, PZ1], [PX0, C0, PZ1], [IX0, C1, IZ1], [IX1, C1, IZ1], false);
      ceilQ(mAwnUnder, LANT[1].x1, IZ0, LANT[0].x0, LANT[0].z1, C1); ceilQ(mAwnUnder, LANT[0].x1, IZ0, IX1, LANT[0].z1, C1);
      ceilQ(mAwnUnder, IX0, LANT[0].z1, IX1, IZ1, C1);
      if (LANT[1].x0 > IX0 + 0.01) ceilQ(mAwnUnder, IX0, IZ0, LANT[1].x0, LANT[0].z1, C1);
      /* the red steel under it: a rafter up each front column's line, and up both sides */
      for (const x of H.cols) bar(mRedSteel, [x, C0 - 0.08, PZ0 + 0.05], [x, C1 - 0.12, IZ0], 0.11, 4);
      for (let z = H.z0 + 2.4; z < H.z1 - 1.0; z += 2.7) { bar(mRedSteel, [PX1 - 0.05, C0 - 0.08, z], [IX1, C1 - 0.12, z], 0.1, 4); bar(mRedSteel, [PX0 + 0.05, C0 - 0.08, z], [IX0, C1 - 0.12, z], 0.1, 4); }

      /* ---- THE LANTERNS: a band of louvres on the field with a white post at each corner, a wide flat hip roof over it on
         its red fascia, and a smaller one on top; each lantern a well in the ceiling below */
      for (const Ln of LANT) {
        const louvres = (x0, x1, z0, z1, y0, y1) => { vquadZ(mLouvre, z0, x0, x1, y0, y1, -1); vquadZ(mLouvre, z1, x0, x1, y0, y1, 1); vquadX(mLouvre, x0, z0, z1, y0, y1, -1); vquadX(mLouvre, x1, z0, z1, y0, y1, 1);
          for (const [px, pz] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) rbox(mWhiteOut, px, (y0 + y1) / 2, pz, 0.3, y1 - y0, 0.3, 0.015); };
        /* a hip roof: its fascia round the eave, the eave's underside back to the louvres, its four faces up to `top`
           (a ring at `yt`), or to a ridge */
        const hip = (x0, x1, z0, z1, o, ye, yt, top) => {
          const e0 = x0 - o, e1 = x1 + o, f0 = z0 - o, f1 = z1 + o, yf = ye + 0.25;
          vquadZ(mBand, f0, e0, e1, ye, yf, -1); vquadZ(mBand, f1, e0, e1, ye, yf, 1); vquadX(mBand, e0, f0, f1, ye, yf, -1); vquadX(mBand, e1, f0, f1, ye, yf, 1);
          ceilQ(mSoffit, e0, f0, e1, z0, ye); ceilQ(mSoffit, e0, z1, e1, f1, ye); ceilQ(mSoffit, e0, z0, x0, z1, ye); ceilQ(mSoffit, x1, z0, e1, z1, ye);
          if (top) { const [t0, t1, u0, u1] = top;
            orientQ(mRoofRed, [e0, yf, f0], [e1, yf, f0], [t1, yt, u0], [t0, yt, u0], true); orientQ(mRoofRed, [e1, yf, f1], [e0, yf, f1], [t0, yt, u1], [t1, yt, u1], true);
            orientQ(mRoofRed, [e0, yf, f1], [e0, yf, f0], [t0, yt, u0], [t0, yt, u1], true); orientQ(mRoofRed, [e1, yf, f0], [e1, yf, f1], [t1, yt, u1], [t1, yt, u0], true); }
          else { const cz = (f0 + f1) / 2, rl = Math.max(0.2, (e1 - e0) - (f1 - f0)) / 2, cx = (e0 + e1) / 2, r0 = [cx - rl, yt, cz], r1 = [cx + rl, yt, cz];
            orientQ(mRoofRed, [e0, yf, f0], [e1, yf, f0], r1, r0, true); orientQ(mRoofRed, [e1, yf, f1], [e0, yf, f1], r0, r1, true);
            triUp(mRoofRed, [e0, yf, f1], [e0, yf, f0], r0); triUp(mRoofRed, [e1, yf, f0], [e1, yf, f1], r1); } };
        louvres(Ln.x0, Ln.x1, Ln.z0, Ln.z1, YF, CL);
        const t = [Ln.a0 - 0.25, Ln.a1 + 0.25, Ln.b0 - 0.25, Ln.b1 + 0.25];
        hip(Ln.x0, Ln.x1, Ln.z0, Ln.z1, 1.35, CL, 10.35, t);
        floor(mRoofRed, t[0], t[2], t[1], Ln.b0, 10.35); floor(mRoofRed, t[0], Ln.b1, t[1], t[3], 10.35);
        floor(mRoofRed, t[0], Ln.b0, Ln.a0, Ln.b1, 10.35); floor(mRoofRed, Ln.a1, Ln.b0, t[1], Ln.b1, 10.35);
        louvres(Ln.a0, Ln.a1, Ln.b0, Ln.b1, 10.35, 11.35);
        hip(Ln.a0, Ln.a1, Ln.b0, Ln.b1, 1.15, 11.35, 12.3, null);
        /* the well below it: white boarded up to the louvres, its own ceiling dark over them */
        vquadZ(mWhite, Ln.z0, Ln.x0, Ln.x1, C1, YF, 1); vquadZ(mWhite, Ln.z1, Ln.x0, Ln.x1, C1, YF, -1);
        vquadX(mWhite, Ln.x0, Ln.z0, Ln.z1, C1, YF, 1); vquadX(mWhite, Ln.x1, Ln.z0, Ln.z1, C1, YF, -1);
        ceilQ(mSoffit, Ln.x0, Ln.z0, Ln.x1, Ln.z1, CL - 0.02); }

      /* ---- THE SIDES BEHIND THE STALLS' LINE, up to the band: the road side with its service door, the market's side */
      vquadX(mSideWall, H.x1, H.zs, H.z1, 0, 3.85, 1);
      { const mDoor = night(M({ map: wPic(wShutter([150, 152, 150], 54330), 0.64, 2.56), roughness: 0.6, metalness: 0.3 }), 0.5);
        vquadX(mDoor, H.x1 + 0.015, H.zs + 2.4, H.zs + 4.8, 0, 2.5, 1); }
      vquadX(mSideWall, H.x0, H.zs, H.z1, 0, 3.85, -1);
      /* the wall over the stalls, up to the ceiling (to each lantern's ceiling within its well) */
      vquadZ(mUpper, H.zs, H.x0, H.x1, 4.24, C1 + 0.02, -1);
      for (const Ln of LANT) vquadZ(mUpper, H.zs, Ln.x0, Ln.x1, C1, CL, -1);
      flush(gV);

      /* ---- THE STALLS: the food hall's eight in a row, two pictures of four, each laid from its own wall's foot; the
         market's, shut: roller shutters, the dark boards over them, its counters standing out on its floor */
      vPicZ(pStallA, H.zs, H.x1 - 11, H.x1, 0, 880 * 11 / 2240, 880 / 960, gV);
      vPicZ(pStallB, H.zs, xF, xF + 11, 0, 865 * 11 / 2240, 865 / 960, gV);
      vquadZ(mShutM, H.zs, H.x0, xF, 0, 2.62, -1);
      vquadZ(mHead, H.zs - 0.02, H.x0, xF, 2.62, 3.05, -1);
      vquadZ(mUpper, H.zs, H.x0, xF, 3.05, 4.24, -1);
      for (const x of [-23.4, -27.6, -31.8]) { rbox(mCounter, x, 0.46, H.z0 + 3.7, 3.0, 0.92, 1.5, 0.03); boxW(mSteel, x, 0.935, H.z0 + 3.7, 3.04, 0.03, 1.54, 1 | 2 | 4 | 8 | 16); }
      /* over the food stalls, above their boards: their yellow frame between the beams (build 114's clip scan: one bar ran
         through every beam), and the white ducts of their hoods */
      { const xs = [xF, ...H.cols.filter(c => c > xF && c < H.x1), H.x1].sort((a, b) => a - b);
        for (let i = 0; i < xs.length - 1; i++) { const a = xs[i] + 0.21, b = xs[i + 1] - 0.21; if (b - a > 0.3) boxW(mYellow, (a + b) / 2, 3.62, H.zs - 0.85, b - a, 0.09, 0.09); } }
      bar(mDuct, [xF + 0.6, 4.02, H.zs - 0.45], [H.x1 - 0.6, 4.02, H.zs - 0.45], 0.26, 10);
      for (let x = xF + 1.375; x < H.x1; x += 2.75) bar(mDuct, [x, 3.45, H.zs - 0.45], [x, 3.85, H.zs - 0.45], 0.17, 8);

      /* ---- THE LAMPS: pendants on long cords from the ceiling, an aluminium shade, the lamp's own glare under it, its glow;
         their wash on the floor and out over the forecourt. The market's few are dim (it is shut) */
      const pendant = (x, z, k) => { const y = 3.32, top = ceilAt(x, z) - 0.03;
        bar(mPostV, [x, y + 0.3, z], [x, top, z], 0.006, 4);
        lathe(mShade, [[0.025, 0.31], [0.06, 0.29], [0.13, 0.21], [0.2, 0.08], [0.235, 0]], x, y, z, 16);
        lathe(mBulb, [[0.001, 0.02], [0.17, 0.02], [0.15, 0.035], [0.001, 0.035]], x, y, z, 14);
        glow(x, y - 0.05, z, 1.5 * k, 0xfff0dc, 0.42 * k, 'tubes', gV); };
      for (const z of [H.z0 + 1.9, H.z0 + 4.5]) for (let x = 1.0; x > xF + 0.6; x -= 2.75) pendant(x, z, 1);
      for (const x of [-21.6, -26.2, -30.8, -35.0]) pendant(x, H.z0 + 2.6, 0.45);
      { const bays = [(H.cols[0] + H.cols[1]) / 2, (H.cols[1] + H.cols[2]) / 2, (H.cols[2] + H.cols[3]) / 2, (H.cols[3] + H.cols[4]) / 2];
        for (const bx of bays) pool(bx, 0.03, H.z0 + 3.4, 6.4, 8.4, 0xfff2e2, 0.2, { look: 'tubes', parent: gV });
        pool((xF + H.x1) / 2, 0.03, H.z0 - 3.2, 26, 9, 0xf6ecd8, 0.36, { look: 'tubes', parent: gV });     // out over the forecourt
        /* (CP5.3, build 85's pictures: the pavers before the hall lit evenly, as if nothing in the hall were on: its lamps throw
           a bright apron a few metres out from its front, the strongest at its edge) */
        pool((xF + H.x1) / 2, 0.035, H.z0 - 1.6, 24, 4.2, 0xf8f0e2, 0.3, { look: 'tubes', parent: gV });
        pool((H.x0 + xF) / 2, 0.03, H.z0 + 2.2, 16, 6, 0xf2ecd8, 0.08, { look: 'tubes', parent: gV });
        pool(H.x1 + 3.6, RY54 + 0.03, H.z0 + 3.4, 7, 11, 0xf2ecd8, 0.14, { look: 'tubes', parent: gV }); }   // and over the road beside it

      /* ---- THE TABLES: a long fixed table (a laminate top 1.2 m by 0.75 on one steel post) and its four round stools on
         their steel arms, as the photographs show the centre's, in two rows of seven in the food hall; two more out on
         the forecourt */
      const setAt = (x, z, ry) => { const c = Math.cos(ry), s = Math.sin(ry);
        rbox(mTop, x, 0.755, z, 1.2, 0.035, 0.75, 0.012, ry);
        lathe(mSteel, [[0.25, 0], [0.25, 0.018], [0.06, 0.05], [0.045, 0.3], [0.045, 0.7], [0.16, 0.74]], x, 0, z, 12);
        for (const [lx, lz] of [[-0.36, 0.7], [0.36, 0.7], [-0.36, -0.7], [0.36, -0.7]]) { const sx = x + lx * c + lz * s, sz = z - lx * s + lz * c;
          lathe(mStool, [[0.001, 0.44], [0.15, 0.44], [0.172, 0.448], [0.176, 0.462], [0.168, 0.476], [0.14, 0.482], [0.001, 0.482]], sx, 0, sz, 14);
          lathe(mSteel, [[0.13, 0], [0.13, 0.014], [0.04, 0.04], [0.03, 0.44]], sx, 0, sz, 8);
          bar(mSteel, [x, 0.06, z], [sx, 0.06, sz], 0.018, 4); } };
      for (const z of [H.z0 + 1.7, H.z0 + 4.3]) for (let k = 0; k < 7; k++) setAt(0.4 - k * 2.85, z, 0);
      setAt(-7.2, H.z0 - 5.6, 0.3); setAt(-12.4, H.z0 - 6.8, -0.2);
      flush(gV);
      /* ---- THE FANS: eight under the ceiling, each a rod down from it, a motor and three blades, turning (villageTick) */
      { const fan0 = new THREE.Group();
        post(mFan, 0, 0, 0.012, 0, 0.62, 6); lathe(mFan, [[0.001, -0.09], [0.07, -0.09], [0.1, -0.05], [0.1, 0], [0.03, 0.03], [0.001, 0.03]], 0, 0, 0, 12);
        for (let k = 0; k < 3; k++) { const a = k * 2.0944; box(mFan, Math.sin(a) * 0.42, -0.045, Math.cos(a) * 0.42, 0.13, 0.008, 0.62, a, mFan, false); }
        flush(fan0);
        let n = 0;
        for (const z of [H.z0 + 3.2, H.z0 + 5.8]) for (const bx of [(H.cols[0] + H.cols[1]) / 2, (H.cols[1] + H.cols[2]) / 2, (H.cols[2] + H.cols[3]) / 2, (H.cols[3] + H.cols[4]) / 2]) {
          const g = n ? fan0.clone(true) : fan0; g.position.set(bx, 3.05, z); g.userData = { w: 5.4 + (n % 3) * 0.5, p: n * 1.3 }; g.name = 'the hall: a fan'; gV.add(g); VIL.fans.push(g); n++;
          bar(mFan, [bx, 3.66, z], [bx, ceilAt(bx, z) - 0.02, z], 0.012, 6); } }

      /* ---- THE AWNING along the whole front: grey sheet on top, its underside lit by the hall, a white edge; slim white
         posts along its edge (none across the footway: the one at the road's corner is solid) */
      { const ax0 = H.x0 - 0.3, ax1 = H.x1 + 0.3, az1 = H.z0 - 0.06, az0 = H.z0 - 3.45;
        orientQ(mAwnTop, [ax0, 3.46, az1], [ax1, 3.46, az1], [ax1, 3.18, az0], [ax0, 3.18, az0], true);
        orientQ(mAwnUnder, [ax0, 3.40, az1], [ax1, 3.40, az1], [ax1, 3.12, az0], [ax0, 3.12, az0], false);
        vquadZ(mWhiteOut, az0, ax0, ax1, 3.02, 3.21, -1);
        for (let x = H.x0 + 0.3; x < -3.9; x += 4.5) { post(mWhiteOut, x, H.z0 - 3.3, 0.055, 0, 3.1, 8); rbox(mWhiteOut, x, 0.05, H.z0 - 3.3, 0.2, 0.1, 0.2, 0.01); }
        post(mWhiteOut, H.x1 - 0.15, H.z0 - 3.3, 0.055, 0, 3.1, 8); rbox(mWhiteOut, H.x1 - 0.15, 0.05, H.z0 - 3.3, 0.2, 0.1, 0.2, 0.01);
        edgeCols.push([H.x1 - 0.15, H.z0 - 3.3, 0.14]); }
      /* ---- THE CENTRE'S SIGN standing on the awning's edge at the road's corner (props/stallboards.py: the real one's green
         wave and blue letters; the picture clear outside it, cut there), and its two flood lamps on their arms over it */
      pName.alphaTest = 0.5; pName.needsUpdate = true;
      vPicZ(pName, H.z0 - 3.48, -6.4, 2.2, 3.22, 5.58, 1, gV);
      for (const x of [-4.9, -0.6]) {
        bar(mPostV, [x, 5.0, H.z0 - 0.06], [x, 6.25, H.z0 - 2.2], 0.03, 6); bar(mPostV, [x, 6.25, H.z0 - 2.2], [x, 6.15, H.z0 - 2.9], 0.03, 6);
        rbox(mHead, x, 6.08, H.z0 - 2.95, 0.26, 0.14, 0.3, 0.02); glow(x, 5.98, H.z0 - 3.0, 0.9, 0xfff2dc, 0.5, 'tubes', gV); }

      /* ---- ON THE FORECOURT: the brick planter round its big tree (the tree is the list's, below), two lamps on their
         twin heads, the two motorbikes by the hall's front, two wheeled bins */
      { const px = -24.5, pz = 96.0, hw = 2.5, t = 0.3, h = 0.4;
        boxW(mPavers, px, h / 2, pz - hw + t / 2, 2 * hw, h, t, 1 | 2 | 4 | 8 | 16); boxW(mPavers, px, h / 2, pz + hw - t / 2, 2 * hw, h, t, 1 | 2 | 4 | 8 | 16);
        boxW(mPavers, px - hw + t / 2, h / 2, pz, t, h, 2 * hw - 2 * t, 4 | 8 | 16); boxW(mPavers, px + hw - t / 2, h / 2, pz, t, h, 2 * hw - 2 * t, 4 | 8 | 16);
        floor(mLawnV, px - hw + t, pz - hw + t, px + hw - t, pz + hw - t, h - 0.08); }
      /* (build 114's clip scan: the left one's arm stood inside the planter tree's crown: it stands past its edge) */
      for (const [lx, lz] of [[-11.0, 97.5], [-33.6, 98.0]]) {
        post(mPostV, lx, lz, 0.075, 0, 5.4, 10); bar(mPostV, [lx - 0.55, 5.35, lz], [lx + 0.55, 5.35, lz], 0.04, 6);
        for (const o of [-0.55, 0.55]) { lathe(mDisc, [[0.001, 0], [0.28, 0], [0.3, 0.04], [0.22, 0.1], [0.001, 0.1]], lx + o, 5.42, lz, 18);
          lathe(mBulb, [[0.001, -0.01], [0.2, -0.01], [0.2, 0.005], [0.001, 0.005]], lx + o, 5.42, lz, 14);
          glow(lx + o, 5.36, lz, 1.4, 0xfff0d8, 0.45, 'lamps', gV); }
        pool(lx, 0.04, lz, 11, 11, 0xf4ead4, 0.22, { look: 'lamps', parent: gV }); }
      flush(gV);
      const dimV = (k) => (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(k); } });
      if (have('e4moto')) { stand('e4moto', -5.3, 0, H.z0 - 1.7, 0.3, { parent: gV, done: dimV(0.6) }); stand('e4moto', -6.5, 0, H.z0 - 1.9, 0.15, { parent: gV, done: dimV(0.5) }); }
      if (have('w52bin')) { stand('w52bin', -18.9, 0, H.z0 - 0.9, 0.1, { parent: gV, done: dimV(0.6) }); stand('w52bin', -18.0, 0, H.z0 - 0.95, -0.08, { parent: gV, done: dimV(0.55) }); }

      /* ================================================ THE CROSSING'S TWO BEACONS: a banded pole, an amber globe that
         winks (villageTick), as every zebra crossing on this island has them */
      for (const [x, z, i] of [[XS.kerb - 0.5, 121.3, 0], [XS.far + 0.5, 125.1, 1]]) {
        post(mBeacon, x, z, 0.04, 0, 2.3, 8); geo(mAmber, new THREE.SphereGeometry(0.15, 12, 8), new THREE.Matrix4().makeTranslation(x, 2.44, z));
        const G = glow(x, 2.44, z, 1.5, 0xffa21c, 0.8, 'lamps', gV); VIL.beacons.push({ G, i, k: 1 }); }
      flush(gV);

      /* ================================================ ACROSS THE ROAD: the planting strip and its clipped hedge, open at
         the car park's way in; the car park; its bays; a strip of lawn and the line of trees behind */
      const P0 = VIL54.park, IN0 = 6, IN1 = 13;                                   // the car park runs from the street back to here; its way in
      ribbon(mVergeV, 0, IN0, 11.75, 13.4, 0, 0); ribbon(mVergeV, IN1, P0, 11.75, 13.4, 0, 0); floor(mVergeV, 11.75, VZ0, 13.4, 128, 0);
      /* (R90, 16 Dec 2026, Chad: "Same for the carpark area": the hedge was a box of a leaf picture, a flat top and hard
         edges. It is a hedge of real plants now, stood with the cars below) */
      ribbon(mPark, 0, P0, 13.4, 40, 0.008, 0.008, { step: 4 }); floor(mPark, 13.4, VZ0, 40, 128, 0.008);
      ribbon(mConcV, IN0, IN1, RD1 - 0.5, 10.3, RY54 + 0.006, 0.014, { step: 1 }); ribbon(mConcV, IN0, IN1, 10.3, 13.4, 0.014, 0.014, { step: 1 });   // the way in: a ramp over the kerb, an apron
      ribbon(mLawnV, 0, P0, 40, 46, 0, 0, { step: 4 }); floor(mLawnV, 40, VZ0, 64, 128, 0);
      for (let s = -20; s <= P0 - 1.4; s += 2.5) for (const [d0, d1] of [[28.2, 33.0], [14.0, 18.8]]) {
        if (s >= 0) ribbon(mLineWV, s, s + 0.1, d0, d1, 0.014, 0.014, { step: 0.1 }); else floor(mLineWV, d0, VZ0 - s - 0.1, d1, VZ0 - s, 0.014); }
      /* (the far wall of trees that stood behind the car park, a picture, and its clump: real trees now, below (R90)) */
      flush(gV);
      /* its two lamps (the road's own model), each a pool and a glow; its cars in the far row, light bodies made from the
         game's sedan and its SUV (never seen from nearer than 17 m: masters/v32.0/props/make.sh); three trees */
      const VP = (s, d) => (s >= 0 ? roadPos(s, d) : [roadPos(0, d)[0], VZ0 - s]);
      { const list = [];
        for (const s of [14, -12]) { const R = roadAt(Math.max(0, s)), [x, z] = VP(s, 23.5), [hx, hz] = VP(s, 24.18);
          list.push({ x, y: 0, z, ry: Math.atan2(R.tx, R.tz), s: 1 });
          glow(hx, 6.76, hz, 1.7, 0xff9c44, 0.95, 'lamps', gV); pool(hx, 0.04, hz, 15, 15, 0xffa040, 0.34, { look: 'lamps', parent: gV }); glow(hx, 6.7, hz, 7.0, 0xff8a30, 0.1, 'lamps', gV); }
        if (have('w4streetlamp')) many('w4streetlamp', list, gV, 7.5, (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt) { mt.metalness = 0.3; if (mt.color) mt.color.multiplyScalar(0.6); } }); }
      { const CARS = [[28.75, 'c', [0.5, 0.5, 0.52]], [26.25, 's', [0.16, 0.17, 0.2]], [21.25, 'c', [0.78, 0.78, 0.8]], [13.75, 'c', [0.14, 0.22, 0.4]], [8.75, 's', [0.58, 0.58, 0.6]], [1.25, 'c', [0.5, 0.12, 0.1]], [-6.25, 'c', [0.3, 0.31, 0.34]], [-13.75, 's', [0.72, 0.72, 0.7]]];
        for (const [s, kind, tint] of CARS) { const key = kind === 'c' ? 'w54carfar' : 'w54suvfar'; if (!have(key)) continue;
          const [x, z] = VP(s, 30.6), R = roadAt(Math.max(0, s));
          stand(key, x, 0.01, z, Math.atan2(-R.tz, R.tx) + (q() < 0.3 ? Math.PI : 0), { parent: gV, done: (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.setRGB(tint[0] * 0.6, tint[1] * 0.6, tint[2] * 0.6); o.material.roughness = 0.5; o.material.metalness = 0.2; } }) }); } }
      { const farDimV = (m, g) => { m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; } }); leafAll(m, g); };
        /* (build 79's opening, at the ring after dinner: the tree over the hall's corner against the sky was a heap of jagged
           shards, its far body (6,000 triangles, made for 45 m and more) seen from twenty. A tree within 45 m of where the nine
           stand wears the road's own body (20,000), the rest their far one) */
        const [rx, rz] = roadPos(RS.ring, 0);
        /* (R106: the hall is 38 m long now, as the real one: the rain tree before it stands in its brick planter on the
           forecourt, as the photographs show one; the angsana that stood where the market is now stands past its end, the
           rain tree behind it further out, the angsana behind the food hall a step back: each crown clear of the roof) */
        for (const [x, z, k, size] of [[42.5, 84, 'r', 13], [43, 102, 'a', 1.2], [42, 119, 'r', 12], [-24.5, 96.0, 'r', 13], [-46, 98, 'a', 1.3], [-9, 126.2, 'a', 1.0], [-47.5, 116, 'r', 13], [56, 124, 'a', 1.25]]) {
          const near = Math.hypot(x - rx, z - rz) < 45, key = k === 'r' ? (near ? 'w54rain' : 'w54rainfar') : (near ? 'w54ang' : 'w54angfar'); if (!have(key)) continue;
          stand(key, x, -0.2, z, q() * 6.2832, { parent: gV, s: size, done: farDimV }); } }

      /* ================================================ THE VILLAGE'S EDGES MADE OF REAL THINGS (R89 and R90, 16 Dec 2026, Chad:
         "If the player walks to the hawker center and looks ahead, they see some unfinished empty space"; "Same for the
         carpark area"). Where pictures of tree walls stood (seen edge on from the forecourt they were black slabs, and from
         the taxi stand flat black shapes on sticks), real trees: two rows west past the hall, the street's two ends past
         the block, two rows east past the car park; each its far body, every one 40 m or more from anywhere he stands.
         The car park's hedge a hedge of real plants; cars in its near row. A random stream of their own, so nothing else
         here moves */
      { const qv = rng(54160);
        const farDimE = (m, g) => { m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; } }); leafAll(m, g); };
        const TR = [];
        for (let z = 74; z <= 152; z += 9.5) TR.push([-48 + (qv() - 0.5) * 3, z + (qv() - 0.5) * 3]);
        for (let z = 79; z <= 147; z += 13) TR.push([-60 + (qv() - 0.5) * 4, z + (qv() - 0.5) * 4]);
        for (let z = 76; z <= 150; z += 9.5) TR.push([51 + (qv() - 0.5) * 3, z + (qv() - 0.5) * 3]);
        for (let z = 82; z <= 146; z += 13) TR.push([62 + (qv() - 0.5) * 4, z + (qv() - 0.5) * 4]);
        for (const p of [[-33, 151], [-41, 158], [57, 150], [65, 158]]) TR.push(p);
        /* (R106: beside the hall, now 38 m long, the two west rows stand 7 m further out, each crown clear of its side) */
        for (let i = 0; i < TR.length; i++) if (TR[i][0] < -40 && TR[i][0] > -66 && TR[i][1] > 94 && TR[i][1] < 128) TR[i] = [TR[i][0] - 7, TR[i][1]];
        /* (and a third row further west, sparser, so between the trunks the ground ends in trees and not in a ruled horizon) */
        for (let z = 70; z <= 168; z += 14) TR.push([-82 + (qv() - 0.5) * 8, z + (qv() - 0.5) * 6]);
        for (const [x, z] of TR) { const r = qv() < 0.55, key = r ? 'w54rainfar' : 'w54angfar', sz = r ? 12 + qv() * 3 : 1.2 + qv() * 0.3, ry = qv() * 6.2832; if (!have(key)) continue;
          stand(key, x, -0.2, z, ry, { parent: gV, s: sz, done: farDimE }); }
        /* (28 Dec 2026: and tall ones behind the block, their crowns over its roof: from the road, a hundred metres off and more, its parapet stood across the end of everything as a dark band ruled with a ruler) */
        for (const [x, z, s, ry] of [[-19, 163, 1.85, 0.4], [-8, 168, 2.1, 2.1], [4.5, 162, 1.7, 3.6], [15, 167, 2.05, 5.0], [28, 163, 1.8, 1.2], [41, 167, 2.0, 2.8]]) if (have('w54angfar')) stand('w54angfar', x, -0.3, z, ry, { parent: gV, s, done: farDimE });
        /* THE CAR PARK'S HEDGE: ixora, as a car park's hedge on this island is, the game's own bush (the road bank's w5shrub),
           close set along the planting strip, each its own size and turn; in runs of ten, so what is out of sight is not drawn */
        { const L = [];
          /* (each set 9 cm into the strip: the bush carries its own ring of soil, and in the first pictures each stood on its own
             brown disc, a row of balls set out on a lawn) */
          for (const [a, b] of [[-21.2, IN0 - 0.6], [IN1 + 0.6, P0 - 0.8]]) for (let t = a; t <= b + 1e-6; t += 0.95) { const [x, z] = VP(t, 12.6 + (qv() - 0.5) * 0.12); L.push({ x, y: -0.09, z, ry: qv() * 6.2832, s: 0.92 + qv() * 0.18 }); }
          const dimH = (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) { mt.color.multiplyScalar(0.42); mt.roughness = 1; mt.metalness = 0; } };
          for (let i = 0; i < L.length; i += 10) many('w5shrub', L.slice(i, i + 10), gV, 1, dimH); }
        /* the car park's near row: a car in some of its bays, as a car park by a hawker centre has at night; light bodies as
           the far row's (the nearest 16 m from the footway) */
        for (const [t, kind, tint] of [[-16.25, 's', [0.62, 0.62, 0.64]], [-8.75, 'c', [0.1, 0.1, 0.11]], [-3.75, 'c', [0.7, 0.7, 0.72]], [16.25, 'c', [0.42, 0.06, 0.05]], [23.75, 's', [0.2, 0.24, 0.3]], [31.25, 'c', [0.55, 0.56, 0.58]]]) {
          const key = kind === 'c' ? 'w54carfar' : 'w54suvfar', flip = qv() < 0.5; if (!have(key)) continue;
          const [x, z] = VP(t, 16.4), R = roadAt(Math.max(0, t));
          stand(key, x, 0.01, z, Math.atan2(-R.tz, R.tx) + (flip ? Math.PI : 0), { parent: gV, done: (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.setRGB(tint[0] * 0.6, tint[1] * 0.6, tint[2] * 0.6); o.material.roughness = 0.5; o.material.metalness = 0.2; } }) }); } }

      /* ================================================ THE TAXI STAND on the far kerb: its pole and board, a small
         shelter with a bench, the bay's yellow box on the road, and one taxi waiting in it, nose to the village (the
         game's sedan in a taxi's blue, its roof sign lit: no operator's name or mark, v9.3) */
      { const s = 21, mSign = night(M({ map: tex(done(THREE, wSignBoard('#1a4f9c', '#f4f4ee', 'TAXI', null, 54331, 'bold 62px Arial, Helvetica, sans-serif'), false)), roughness: 0.5 }), 0.75);
        const pp = at3(s + 3.4, 10.7), R = roadAt(s), t = [R.tx, R.tz], n = [-R.tz, R.tx];
        bar(mPostV, [pp[0], 0, pp[2]], [pp[0], 2.9, pp[2]], 0.035, 8);
        for (const f of [-1, 1]) { const ox = n[0] * 0.02 * f, oz = n[1] * 0.02 * f, a = [pp[0] - t[0] * 0.5 * f + ox, 2.4, pp[2] - t[1] * 0.5 * f + oz], b = [pp[0] + t[0] * 0.5 * f + ox, 2.4, pp[2] + t[1] * 0.5 * f + oz];
          quadUV(mSign, a, b, [b[0], 2.72, b[2]], [a[0], 2.72, a[2]]); }
        const c0 = at3(s, 11.0);
        for (const e of [-1.3, 1.3]) { const p = at3(s + e, 11.5); bar(mPostV, [p[0], 0, p[2]], [p[0], 2.45, p[2]], 0.04, 8); }
        box(mShelter, c0[0], 2.5, c0[2], 3.3, 0.07, 1.7, Math.atan2(t[0], t[1]) + Math.PI / 2, mShelter, false);
        box(mConcV, c0[0] + n[0] * 0.35, 0.43, c0[2] + n[1] * 0.35, 2.2, 0.06, 0.4, Math.atan2(t[0], t[1]) + Math.PI / 2, mConcV, false);
        for (const e of [-0.9, 0.9]) { const p = at3(s + e, 11.35); box(mConcV, p[0], 0.2, p[2], 0.08, 0.4, 0.36, Math.atan2(t[0], t[1]) + Math.PI / 2); }
        /* the bay on the road */
        const i0 = RD1 - 2.4, i1 = RD1 - 0.14, a = s - 6, b = s + 6;
        ribbon(mLineYV, a, b, i0, i0 + 0.1, RY54 + 0.005); ribbon(mLineYV, a, a + 0.1, i0, i1, RY54 + 0.005, RY54 + 0.005, { step: 0.1 }); ribbon(mLineYV, b - 0.1, b, i0, i1, RY54 + 0.005, RY54 + 0.005, { step: 0.1 });
        flush(gV);
        if (have('e4sedanfar')) { const [x, z] = roadPos(s + 1.5, RD1 - 1.25), ry = Math.atan2(-t[0], -t[1]);
          const g = stand('e4sedanfar', x, RY54 + 0.01, z, ry, { parent: gV, done: (m) => m.traverse(o => { if (!o.isMesh) return; for (const mt of [].concat(o.material)) if (mt && mt.color) mt.color.setRGB(0.1, 0.24, 0.62); }) });
          const mTaxiSign = B({ map: tex(done(THREE, (() => { const [c, x2] = wCanvas(128, 48); x2.fillStyle = '#f2ecd2'; x2.fillRect(0, 0, 128, 48);
            x2.fillStyle = '#1c1c1c'; x2.font = 'bold 30px Arial, Helvetica, sans-serif'; x2.textAlign = 'center'; x2.textBaseline = 'middle'; x2.fillText('TAXI', 64, 26); return c; })(), false)), color: 0xd8d4c0 });
          const sg = new THREE.Group(); sg.position.set(0, 1.39, 0.15); g.add(sg);
          boxW(mWayDark, 0, 0.06, 0, 0.62, 0.12, 0.22, 63 & ~32);
          quadUV(mTaxiSign, [-0.29, 0.03, 0.115], [0.29, 0.03, 0.115], [0.29, 0.21, 0.115], [-0.29, 0.21, 0.115]);
          quadUV(mTaxiSign, [0.29, 0.03, -0.115], [-0.29, 0.03, -0.115], [-0.29, 0.21, -0.115], [0.29, 0.21, -0.115]);
          flush(sg);
          solidBox(2.0, 1.5, 4.6, x, 0.75, z, ry); } }

      /* ================================================ THE BLOCK ACROSS THE JUNCTION: four storeys, 76 m long. The covered
         way along its foot is built (its columns, its soffit, the dark of it), the shops behind it a picture 2.5 m in;
         the three floors above overhang the way, their lights a layer of their own; a parapet and a flat roof */
      { const X0 = -26, X1 = 50, ZF = 140.5, ZS = 143.0, G0 = 3.6, TOP = 3.6 + 8.7;
        quadUV(mShops, [X1, 0.1, ZS], [X0, 0.1, ZS], [X0, 3.5, ZS], [X1, 3.5, ZS]); quadUV(mShopsLit, [X1, 0.1, ZS - 0.03], [X0, 0.1, ZS - 0.03], [X0, 3.5, ZS - 0.03], [X1, 3.5, ZS - 0.03]);
        quad(mWayDark, [X1, G0 - 0.02, ZF], [X0, G0 - 0.02, ZF], [X0, G0 - 0.02, ZS], [X1, G0 - 0.02, ZS]);                    // the way's soffit
        for (let x = X0; x <= X1 + 1e-6; x += 3.8) boxW(mBlockPlain, x, G0 / 2, ZF + 0.2, 0.4, G0, 0.4, 2 | 4 | 8);
        quadUV(mBlockUp, [X1, G0, ZF], [X0, G0, ZF], [X0, TOP, ZF], [X1, TOP, ZF]); quadUV(mBlockLit, [X1, G0, ZF - 0.05], [X0, G0, ZF - 0.05], [X0, TOP, ZF - 0.05], [X1, TOP, ZF - 0.05]);
        vquadZ(mBlockPlain, ZF, X0, X1, TOP, TOP + 0.9, -1);                                                                       // the parapet
        /* (its two ends painted, CP5.3: each the picture above, the corridor's end at the street side) */
        { const mEndB = night(M({ map: wPic(wBlockEnd54(54331), 1, 1), roughness: 0.9, side: THREE.DoubleSide }), 0.42);
          quadUV(mEndB, [X0, 0, ZF], [X0, 0, 154.6], [X0, TOP + 0.9, 154.6], [X0, TOP + 0.9, ZF]);
          quadUV(mEndB, [X1, 0, ZF], [X1, 0, 154.6], [X1, TOP + 0.9, 154.6], [X1, TOP + 0.9, ZF]); }
        floor(mRoofTop, X0, ZF, X1, 154, TOP + 0.9);
        /* the open shops' light out on the way and the pavement before them */
        for (let b = 0; b < 20; b++) if (SHOPS54[b][2]) { const x = X1 - (b + 0.5) * 3.8; pool(x, 0.03, 140.6, 5, 6, 0xeef4e2, 0.3, { look: 'tubes', parent: gV }); glow(x, 1.9, ZS - 0.4, 3.4, 0xe8f2dc, 0.2, 'tubes', gV); }
        /* (the trees past the block's two ends and along the street's far ends were pictures standing as walls; from the
            forecourt the west one stood as a black slab with blocks for a top (R89). Real trees now, below, and the street
            goes on out of sight both ways) */ }
      flush(gV);
      VIL.cx = -4; VIL.cz = 120;
    }
    /* THE VILLAGE'S OWN TICK (b_world.js worldTick, the road's pocket only): it is left undrawn past the fog's reach; its
       fans turn; the crossing's beacons wink in turn */
    function villageTick(camW) {
      const V = VIL; if (!V.g) return;
      const dx = camW.x - V.cx, dz = camW.z - V.cz, d2 = dx * dx + dz * dz;
      V.on = V.on ? d2 < 190 * 190 : d2 < 178 * 178;
      shown(V.g, V, 'w', V.on);
      if (!V.on) return;
      const t = performance.now() / 1000;
      for (const F of V.fans) F.rotation.y = t * F.userData.w + F.userData.p;
      for (const Bc of V.beacons) { const k = ((Math.floor(t / 0.62) + Bc.i) % 2) ? 1 : 0.1; if (Bc.k !== k) { Bc.k = k; Bc.G.m.opacity = Bc.G.o0 * k * lightK('lamps'); } }
    }
    villageBuild();
