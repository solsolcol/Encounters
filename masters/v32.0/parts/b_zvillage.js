    /* ================================================================ SET A · THE VILLAGE'S EDGE, BUILT (masters/v32.0/parts/
       b_zvillage.js; the tracker's CP5.3; the plan's 6.2 and 8, F0). Until 14 Dec 2026 this was M1's stand-in: a tiled
       floor under an empty sky and a road that ended in nothing (Chad, R6: "Do you see how incomplete your road and
       outdoor environment looks like").

       WHAT STANDS HERE, as that kind of place in Singapore is: the road's village end is a hawker centre beside its
       road. The footway comes out from under the hall's front; the nine stand on its forecourt in the opening.
         THE HALL: an open-sided hall under one low pitched roof on square columns, 22 m across and 16.5 m deep. Its
           front bay is the eating floor (round fixed tables, each with its four stools; ceiling fans; fluorescent tubes);
           seven metres in, the row of eight stalls: two pictures of four stalls each, made as pictures and their boards'
           words drawn here (masters/v32.0/props/stallboards.py), laid on a wall with the hall's own columns standing
           before each pier (the last chapter's way: a picture on real depth, never one flat card). The centre's name on
           the beam over the way in: a real place keeps its real name (R49), no authority's mark (v9.3).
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
    const HALL54 = { z0: VZ0 - RS.front, zs: VZ0 - RS.front + 7.0, z1: VZ0 - RS.front + 16.5, x0: -19.8, x1: 2.2, cols: [2.0, -3.4, -8.8, -14.2, -19.6], beam: 3.7, eaveY: 4.2, eaveZ: VZ0 - RS.front - 1.4, ridgeY: 6.5 };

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
      x.fillStyle = '#4e4a44'; x.fillRect(0, 0, W, W);
      for (let j = 0; j < 16; j++) for (let i = -1; i < 8; i++) { const ox = (j % 2) * bw / 2, t = r(), k = 0.84 + r() * 0.24;
        const col = t < 0.2 ? [132, 92, 80] : t < 0.3 ? [112, 106, 98] : [126, 122, 114];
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
      x.fillStyle = '#3c3a36'; x.fillRect(0, 0, W, W);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const k = 0.9 + r() * 0.16;
        x.fillStyle = `rgb(${(168 * k) | 0},${(160 * k) | 0},${(144 * k) | 0})`; x.fillRect(i * T + 1.5, j * T + 1.5, T - 3, T - 3);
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
      const yUnder = (z) => (z <= VZ0 - RS.front + 8.25 ? H.eaveY + (z - H.eaveZ) * (H.ridgeY - H.eaveY) / (H.z0 + 8.25 - H.eaveZ) : H.eaveY + (2 * (H.z0 + 8.25) - H.eaveZ - z) * (H.ridgeY - H.eaveY) / (H.z0 + 8.25 - H.eaveZ));
      const ZR = H.z0 + 8.25, ZB = 2 * ZR - H.eaveZ, XL = H.x0 - 1.2, XR = H.x1 + 1.2;     // the ridge, the back eave, the roof's two ends

      /* ---- materials */
      /* (CP5.3, build 88: the forecourt stood evenly bright to its far edge, as if under daylight, and the hall's light on it could
         not be seen: the pavers a third darker, so the light thrown out of the hall is what lights them near it) */
      const mPavers = night(M({ map: wPic(wPavers54(54301), 1.6, 1.6), roughness: 0.92 }), 0.44);
      const mHallFloor = lit({ map: wPic(wHallTile54(54302), 1.2, 1.2), roughness: 0.5 }, 0.5, 0.5);
      const mDeck = lit({ map: wPic(wDeck54(54303), 2.4, 2.4), roughness: 0.9, side: THREE.DoubleSide }, 0.42, 0.4);
      const mRoofTop = M({ color: 0x1b2022, roughness: 0.55, metalness: 0.35 });
      const mCol = lit({ map: wPic(wWeather('#d6cfba', 54304), 1.6, 3.2), roughness: 0.85 }, 0.5, 0.55);
      const mColLow = lit({ map: wPic(wWeather('#2f5a44', 54305), 1.6, 3.2), roughness: 0.8 }, 0.42, 0.55);
      const mBeam = lit({ map: wPic(wWeather('#cfc8b4', 54306), 3.0, 3.0), roughness: 0.9 }, 0.4, 0.5);
      const mUpper = lit({ map: wPic(wUpper54(54307), 4.0, 2.0), roughness: 0.9 }, 0.34, 0.5);
      const mSideWall = night(M({ map: wPic(wUpper54(54308), 4.0, 2.0), roughness: 0.9 }), 0.5);
      const mFascia = night(M({ color: 0x2e6a4a, roughness: 0.6 }), 0.95);
      const mGrating = night(M({ map: wPic(wGrating54(), 1.2, 0.3), roughness: 0.6, metalness: 0.4 }), 0.8);
      const mTop = lit({ map: wPic(wTableTop54(54309), 1.07, 1.07), roughness: 0.4 }, 0.5, 0.55);
      const mSteel = lit({ color: 0x8e9296, roughness: 0.35, metalness: 0.7 }, 0.16, 1);
      const mStoolA = lit({ color: 0xc8541e, roughness: 0.55 }, 0.34, 0.8), mStoolB = lit({ color: 0xd8a21c, roughness: 0.55 }, 0.34, 0.8);
      const mTube = B({ color: 0xf2f8ff, toneMapped: false });
      const mTubeBody = lit({ color: 0xd8d8d2, roughness: 0.6 }, 0.5, 0.8);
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

      /* ================================================ THE HALL
         its columns: a square concrete column 36 cm, its edges eased, the foot of it in the centre's dark green to
         1.2 m (kicked and mopped against for years); one at the front line and one engaged in the stalls' wall on
         each of five lines, one more half way down each open side */
      const colAt = (x, z) => { rbox(mColLow, x, 0.6, z, 0.36, 1.2, 0.36, 0.02); rbox(mCol, x, 1.2 + (H.beam - 1.2) / 2, z, 0.36, H.beam - 1.2, 0.36, 0.02); };
      for (const x of H.cols) { colAt(x, H.z0 + 0.2); colAt(x, H.zs - 0.16); }
      colAt(H.cols[0], H.z0 + 3.5); colAt(H.cols[4], H.z0 + 3.5);
      /* the beams: along the front, down both open sides, and one back from each front column to the stalls */
      boxW(mBeam, (H.x0 + H.x1) / 2, H.beam + 0.225, H.z0 + 0.2, H.x1 - H.x0, 0.45, 0.3, 1 | 2 | 32);
      for (const x of [H.cols[0], H.cols[4]]) boxW(mBeam, x, H.beam + 0.225, (H.z0 + H.zs) / 2, 0.3, 0.45, H.zs - H.z0, 4 | 8 | 32);
      for (const x of H.cols.slice(1, 4)) boxW(mBeam, x, H.beam + 0.2, (H.z0 + H.zs) / 2 + 0.15, 0.25, 0.4, H.zs - H.z0 - 0.3, 4 | 8 | 32);
      /* the roof: one low pitch each way from a ridge over the stalls; its underside is the hall's ceiling */
      for (const [za, ya, zb, yb] of [[H.eaveZ, H.eaveY, ZR, H.ridgeY], [ZR, H.ridgeY, ZB, H.eaveY]]) {
        orientQ(mRoofTop, [XL, ya + 0.07, za], [XR, ya + 0.07, za], [XR, yb + 0.07, zb], [XL, yb + 0.07, zb], true);
        quad(mDeck, [XR, ya, za], [XL, ya, za], [XL, yb, zb], [XR, yb, zb], 0, za); }
      vquadZ(mFascia, H.eaveZ, XL, XR, H.eaveY - 0.34, H.eaveY + 0.12, -1);                       // the front eave's board, the hall's green
      glow((H.x0 + H.x1) / 2, H.eaveY - 0.5, H.eaveZ + 0.3, 6.0, 0xe8f0e4, 0.06, 'tubes', gV);       // (the tubes' light up under it)
      for (const [X, f] of [[XR, 1], [XL, -1]]) {                                                 // the two gable verges' boards, and the gables
        for (const [za, ya, zb, yb] of [[H.eaveZ, H.eaveY, ZR, H.ridgeY], [ZR, H.ridgeY, ZB, H.eaveY]]) {
          const a = [X, ya - 0.16, za], b = [X, yb - 0.16, zb], c = [X, yb + 0.09, zb], d = [X, ya + 0.09, za];
          if (f > 0) quad(mFascia, b, a, d, c); else quad(mFascia, a, b, c, d); } }
      { const yb = H.beam + 0.45, X = H.x1;                                                        // the road side's gable over its beam: boarded, dark
        tri(mSideWall, [X, yb, H.z1], [X, yb, H.z0], [X, yUnder(ZR) - 0.02, ZR]); }
      /* the wall over the stalls, up to the roof; the hall's road side behind the stalls' line, with its service door */
      vquadZ(mUpper, H.zs, H.x0, H.x1, 4.24, yUnder(H.zs) + 0.02, -1);
      vquadX(mSideWall, H.x1, H.zs, H.z1, 0, H.beam + 0.45, 1);
      { const mDoor = night(M({ map: wPic(wShutter([150, 152, 150], 54330), 0.64, 2.56), roughness: 0.6, metalness: 0.3 }), 0.5);
        vquadX(mDoor, H.x1 + 0.015, H.zs + 2.4, H.zs + 4.8, 0, 2.5, 1); }
      vquadX(mSideWall, H.x0, H.zs, H.z1, 0, H.beam + 0.45, -1);
      flush(gV);
      /* THE STALLS, eight in a row: two pictures of four, each laid from its own wall's foot; the name over the way in */
      vPicZ(pStallA, H.zs, H.x1 - 11, H.x1, 0, 880 * 11 / 2240, 880 / 960, gV);
      vPicZ(pStallB, H.zs, H.x0, H.x0 + 11, 0, 865 * 11 / 2240, 865 / 960, gV);
      vPicZ(pName, H.z0 + 0.04, -3.0, 1.6, H.beam - 0.03, H.beam + 0.47, 1, gV);

      /* ---- THE TUBES: twin battens hung under the roof in three rows, two to a bay; each its own light, a soft glow,
         and their wash on the floor and out over the forecourt */
      { const bays = [(H.cols[0] + H.cols[1]) / 2, (H.cols[1] + H.cols[2]) / 2, (H.cols[2] + H.cols[3]) / 2, (H.cols[3] + H.cols[4]) / 2];
        for (const z of [H.z0 + 1.4, H.z0 + 3.5, H.z0 + 5.6]) for (const bx of bays) for (const o of [-1.3, 1.3]) { const x = bx + o, y = 3.42;
          boxW(mTubeBody, x, y + 0.035, z, 1.3, 0.05, 0.14, 63); boxW(mTube, x, y - 0.012, z - 0.035, 1.2, 0.028, 0.028, 63); boxW(mTube, x, y - 0.012, z + 0.035, 1.2, 0.028, 0.028, 63);
          for (const e of [-0.5, 0.5]) bar(mPostV, [x + e, y + 0.06, z], [x + e, yUnder(z) - 0.02, z], 0.006, 4);
          glow(x, y - 0.03, z, 1.5, 0xe6f2ff, 0.42, 'tubes', gV); }
        for (const bx of bays) pool(bx, 0.03, H.z0 + 3.4, 6.4, 8.4, 0xeaf2ff, 0.2, { look: 'tubes', parent: gV });
        pool((H.x0 + H.x1) / 2, 0.03, H.z0 - 3.2, 26, 9, 0xf2ecd8, 0.38, { look: 'tubes', parent: gV });     // out over the forecourt
        /* (CP5.3, build 85's pictures: the pavers before the hall lit evenly, as if nothing in the hall were on: its tubes throw
           a bright apron a few metres out from its front, the strongest at its edge) */
        pool((H.x0 + H.x1) / 2, 0.035, H.z0 - 1.6, 24, 4.2, 0xf4f0e2, 0.32, { look: 'tubes', parent: gV });
        pool(H.x1 + 3.6, RY54 + 0.03, H.z0 + 3.4, 7, 11, 0xf2ecd8, 0.14, { look: 'tubes', parent: gV }); }   // and over the road beside it
      /* ---- THE TABLES: a round fixed table and its four stools, as every centre has them, in two rows of seven; two
         more out on the forecourt */
      const tableAt = (x, z, ry, mS) => {
        lathe(mTop, [[0.001, 0.74], [0.5, 0.74], [0.53, 0.748], [0.535, 0.765], [0.53, 0.782], [0.5, 0.79], [0.001, 0.79]], x, 0, z, 22);
        lathe(mSteel, [[0.27, 0], [0.27, 0.018], [0.07, 0.05], [0.045, 0.3], [0.045, 0.7], [0.18, 0.74]], x, 0, z, 12);
        for (let k = 0; k < 4; k++) { const a = ry + k * Math.PI / 2, sx = x + Math.sin(a) * 0.84, sz = z + Math.cos(a) * 0.84;
          lathe(mS, [[0.001, 0.44], [0.15, 0.44], [0.172, 0.448], [0.176, 0.462], [0.168, 0.476], [0.14, 0.482], [0.001, 0.482]], sx, 0, sz, 14);
          lathe(mSteel, [[0.13, 0], [0.13, 0.014], [0.04, 0.04], [0.03, 0.44]], sx, 0, sz, 8);
          bar(mSteel, [x + Math.sin(a) * 0.2, 0.06, z + Math.cos(a) * 0.2], [sx, 0.06, sz], 0.018, 4); } };
      { let i = 0; for (const z of [H.z0 + 1.75, H.z0 + 4.3]) for (let k = 0; k < 7; k++) { tableAt(0.35 - k * 2.95, z + (k % 2) * 0.12, Math.PI / 4 + (q() - 0.5) * 0.2, (i++ % 3) ? mStoolA : mStoolB); } }
      tableAt(-7.2, H.z0 - 4.4, 0.5, mStoolA); tableAt(-12.4, H.z0 - 3.2, 1.1, mStoolB);
      flush(gV);
      /* ---- THE FANS: eight under the roof, each a rod, a motor and three blades, turning (villageTick) */
      { const fan0 = new THREE.Group();
        post(mFan, 0, 0, 0.012, 0, 0.62, 6); lathe(mFan, [[0.001, -0.09], [0.07, -0.09], [0.1, -0.05], [0.1, 0], [0.03, 0.03], [0.001, 0.03]], 0, 0, 0, 12);
        for (let k = 0; k < 3; k++) { const a = k * 2.0944; box(mFan, Math.sin(a) * 0.42, -0.045, Math.cos(a) * 0.42, 0.13, 0.008, 0.62, a, mFan, false); }
        flush(fan0);
        let n = 0;
        for (const z of [H.z0 + 2.45, H.z0 + 4.65]) for (const bx of [(H.cols[0] + H.cols[1]) / 2, (H.cols[1] + H.cols[2]) / 2, (H.cols[2] + H.cols[3]) / 2, (H.cols[3] + H.cols[4]) / 2]) {
          const g = n ? fan0.clone(true) : fan0; g.position.set(bx, 3.05, z); g.userData = { w: 5.4 + (n % 3) * 0.5, p: n * 1.3 }; g.name = 'the hall: a fan'; gV.add(g); VIL.fans.push(g); n++; } }
      /* ---- on the forecourt: two motorbikes by the hall's front, two wheeled bins, planters along the hall's left */
      const dimV = (k) => (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(k); } });
      if (have('e4moto')) { stand('e4moto', -5.3, 0, H.z0 - 1.7, 0.3, { parent: gV, done: dimV(0.6) }); stand('e4moto', -6.5, 0, H.z0 - 1.9, 0.15, { parent: gV, done: dimV(0.5) }); }
      if (have('w52bin')) { stand('w52bin', -18.9, 0, H.z0 - 0.9, 0.1, { parent: gV, done: dimV(0.6) }); stand('w52bin', -18.0, 0, H.z0 - 0.95, -0.08, { parent: gV, done: dimV(0.55) }); }
      if (have('w5shrub')) many('w5shrub', [[-14.5, H.z0 - 8.6, 1.5], [-17.4, H.z0 - 9.1, 1.8], [-19.3, H.z0 - 6.4, 1.6], [-19.4, H.z0 - 3.4, 1.4]].map(([x, z, s]) => ({ x, y: -0.1, z, ry: q() * 6.2832, s })), gV, 1.5,
        (ims) => { for (const im of [].concat(ims)) for (const mt of [].concat(im.material)) if (mt && mt.color) { mt.color.multiplyScalar(0.4); mt.roughness = 1; mt.metalness = 0; } });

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
      { const farDimV = (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; } });
        /* (build 79's opening, at the ring after dinner: the tree over the hall's corner against the sky was a heap of jagged
           shards, its far body (6,000 triangles, made for 45 m and more) seen from twenty. A tree within 45 m of where the nine
           stand wears the road's own body (20,000), the rest their far one) */
        const [rx, rz] = roadPos(RS.ring, 0);
        for (const [x, z, k, size] of [[42.5, 84, 'r', 13], [43, 102, 'a', 1.2], [42, 119, 'r', 12], [-24, 100, 'r', 14], [-27, 113, 'a', 1.3], [-9, 124.6, 'a', 1.0], [-33, 124, 'r', 13], [56, 124, 'a', 1.25]]) {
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
        const farDimE = (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; } });
        const TR = [];
        for (let z = 74; z <= 152; z += 9.5) TR.push([-48 + (qv() - 0.5) * 3, z + (qv() - 0.5) * 3]);
        for (let z = 79; z <= 147; z += 13) TR.push([-60 + (qv() - 0.5) * 4, z + (qv() - 0.5) * 4]);
        for (let z = 76; z <= 150; z += 9.5) TR.push([51 + (qv() - 0.5) * 3, z + (qv() - 0.5) * 3]);
        for (let z = 82; z <= 146; z += 13) TR.push([62 + (qv() - 0.5) * 4, z + (qv() - 0.5) * 4]);
        for (const p of [[-33, 151], [-41, 158], [57, 150], [65, 158]]) TR.push(p);
        /* (and a third row further west, sparser, so between the trunks the ground ends in trees and not in a ruled horizon) */
        for (let z = 70; z <= 168; z += 14) TR.push([-82 + (qv() - 0.5) * 8, z + (qv() - 0.5) * 6]);
        for (const [x, z] of TR) { const r = qv() < 0.55, key = r ? 'w54rainfar' : 'w54angfar', sz = r ? 12 + qv() * 3 : 1.2 + qv() * 0.3, ry = qv() * 6.2832; if (!have(key)) continue;
          stand(key, x, -0.2, z, ry, { parent: gV, s: sz, done: farDimE }); }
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
