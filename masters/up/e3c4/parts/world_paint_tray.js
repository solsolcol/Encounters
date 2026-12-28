  /* ---------------------------------------------------------------- WORLD T · THE TRAY SHOP'S OWN SURFACES (v22.0 CP8)
     Drawn here like every other sheet (canvas, CSP-safe, no download); the words are world art (v14.5). */
  /* a block of flats by day: cream walls, a band of colour every storey, the windows dark glass, the corridor's railing */
  function makeHdbDay(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(4119);
    x.fillStyle = '#e4ddcc'; x.fillRect(0, 0, S, S);
    for (let f = 0; f < 16; f++) {
      const y = f * 32;
      x.fillStyle = f % 4 === 0 ? '#c86a4a' : '#d2c8b4'; x.fillRect(0, y + 25, S, 7);
      for (let k = 0; k < 16; k++) {
        const v = r();
        x.fillStyle = v < 0.12 ? '#e8e4dc' : v < 0.2 ? '#7a8a96' : '#46525c';
        x.fillRect(k * 32 + 6, y + 7, 20, 14);
        if (v > 0.86) { x.fillStyle = ['#c8302a', '#2a5aa8', '#e8c040', '#f0ece0'][(r() * 4) | 0]; x.fillRect(k * 32 + 8, y + 18, 16, 6); }   // laundry on its pole
      }
    }
    return done(THREE, c, true);
  }
  /* old teak: warm brown, a long grain, the odd darker streak */
  function makeTeak(THREE, cnv, seed) {
    const S = 256, [c, x] = cnv(S), r = rng(seed || 4123);
    x.fillStyle = '#6a3e22'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 160; i++) {
      const y = r() * S, v = r();
      x.strokeStyle = v < 0.5 ? `rgba(40,20,8,${0.15 + r() * 0.25})` : `rgba(150,96,56,${0.1 + r() * 0.2})`;
      x.lineWidth = 1 + r() * 2; x.beginPath(); x.moveTo(0, y);
      for (let k = 1; k <= 8; k++) x.lineTo(k * 32, y + Math.sin(k * 0.9 + i) * 3 + (r() - 0.5) * 2);
      x.stroke();
    }
    return done(THREE, c, true);
  }
  /* a hanging scroll: cream paper on a brocade mount, characters brushed down it */
  function makeScroll(THREE, cnv, words, seed) {
    const [c, x] = sized(cnv, 160, 640), r = rng(seed);
    x.fillStyle = '#5a2a18'; x.fillRect(0, 0, 160, 640);
    for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '120,60,30' : '40,16,8'},0.4)`; x.fillRect(r() * 160, r() * 640, 3, 3); }
    x.fillStyle = '#efe4c8'; x.fillRect(18, 60, 124, 520);
    for (let i = 0; i < 220; i++) { x.fillStyle = `rgba(150,120,70,${r() * 0.12})`; x.fillRect(18 + r() * 124, 60 + r() * 520, 4, 4); }
    x.fillStyle = '#1a1410'; x.font = 'bold 84px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const ch = [...words]; ch.forEach((w, i) => x.fillText(w, 80, 60 + 520 * (i + 0.5) / ch.length));
    x.fillStyle = '#b8160e'; x.fillRect(96, 540, 22, 22);                                   // the artist's seal
    return done(THREE, c, false);
  }
  /* the transom over the shop's opening: a carved timber fretwork panel, gilt on lacquer */
  function makeFretwork(THREE, cnv) {
    const [c, x] = sized(cnv, 1024, 128);
    x.fillStyle = '#2a120a'; x.fillRect(0, 0, 1024, 128);
    x.strokeStyle = '#c8963e'; x.lineWidth = 6;
    for (let i = 0; i < 16; i++) {
      const cx = 32 + i * 64;
      x.beginPath(); x.arc(cx, 64, 24, 0, Math.PI * 2); x.stroke();
      x.beginPath(); x.moveTo(cx - 32, 64); x.lineTo(cx - 24, 64); x.moveTo(cx + 24, 64); x.lineTo(cx + 32, 64); x.stroke();
      x.beginPath(); for (let p = 0; p < 4; p++) { const a = p * Math.PI / 2 + Math.PI / 4; x.moveTo(cx, 64); x.lineTo(cx + Math.cos(a) * 18, 64 + Math.sin(a) * 18); } x.stroke();
    }
    x.lineWidth = 8; x.strokeRect(4, 4, 1016, 120);
    return done(THREE, c, false);
  }
  /* the shop's own signboard: black lacquer, a gilt border, gilt characters — the antiques and amulets of Guan Huat */
  function makeTraySign(THREE, cnv) {
    const [c, x] = sized(cnv, 1024, 160);
    const g = x.createLinearGradient(0, 0, 0, 160); g.addColorStop(0, '#1c0e08'); g.addColorStop(1, '#0a0503');
    x.fillStyle = g; x.fillRect(0, 0, 1024, 160);
    x.strokeStyle = '#d4a23e'; x.lineWidth = 8; x.strokeRect(8, 8, 1008, 144); x.lineWidth = 2; x.strokeRect(20, 20, 984, 120);
    const gold = x.createLinearGradient(0, 24, 0, 124); gold.addColorStop(0, '#ffe6a0'); gold.addColorStop(0.5, '#d4a23e'); gold.addColorStop(1, '#a8761e');
    x.fillStyle = gold; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 84px serif'; x.fillText('源 發 古 玩', 512, 66);
    x.font = 'bold 22px serif'; x.fillText('GUAN HUAT  ·  ANTIQUES & AMULETS  ·  EST. 1958', 512, 128);
    return done(THREE, c, false);
  }
  /* the back of the altar: red cloth, a gilt lotus border, the character for the Buddha in gold */
  function makeAltarBackT(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 512), r = rng(4127);
    x.fillStyle = '#8a1410'; x.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '50,0,0' : '200,40,30'},${r() * 0.18})`; x.fillRect(r() * 512, r() * 512, 2, 2); }
    x.strokeStyle = '#e8b84a'; x.lineWidth = 10; x.strokeRect(14, 14, 484, 484); x.lineWidth = 3; x.strokeRect(32, 32, 448, 448);
    for (let i = 0; i < 12; i++) for (const [px, py] of [[44 + i * 38, 24], [44 + i * 38, 488]]) {
      x.fillStyle = '#e8b84a'; x.beginPath(); x.ellipse(px, py, 9, 5, 0, 0, Math.PI * 2); x.fill();
    }
    x.fillStyle = '#e8b84a'; x.beginPath(); x.arc(256, 230, 120, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#8a1410'; x.beginPath(); x.arc(256, 230, 108, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#ffd86a'; x.font = 'bold 150px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('佛', 256, 236);
    return done(THREE, c, false);
  }
  /* blue-and-white porcelain: a cobalt band of scrolling clouds round a white body */
  function makePorcelain(THREE, cnv, seed) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    x.fillStyle = '#f2f0ea'; x.fillRect(0, 0, S, S);
    x.strokeStyle = '#1e3c8a'; x.fillStyle = '#1e3c8a';
    x.lineWidth = 6; for (const y of [26, 34, 222, 230]) { x.beginPath(); x.moveTo(0, y); x.lineTo(S, y); x.stroke(); }
    x.lineWidth = 3;
    for (let i = 0; i < 9; i++) {
      const cx = r() * S, cy = 70 + r() * 120, rr = 10 + r() * 18;
      x.beginPath(); x.arc(cx, cy, rr, 0, Math.PI * 1.6); x.stroke();
      x.beginPath(); x.arc(cx + rr * 0.9, cy - 4, rr * 0.6, Math.PI, Math.PI * 2.4); x.stroke();
    }
    for (let i = 0; i < 4; i++) { const cx = 30 + i * 64; x.beginPath(); x.ellipse(cx, 130, 12, 20, 0, 0, Math.PI * 2); x.fill(); }
    return done(THREE, c, true);
  }
  /* painted shade: dark at the back of the shop, nothing at its front (the room is lit from the street) */
  function makeShadeT(THREE, cnv) {
    const [c, x] = sized(cnv, 16, 256);
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, 'rgba(26,14,6,0.0)'); g.addColorStop(0.35, 'rgba(26,14,6,0.18)'); g.addColorStop(1, 'rgba(18,9,4,0.62)');
    x.fillStyle = g; x.fillRect(0, 0, 16, 256);
    return done(THREE, c, false);
  }
  /* the afternoon sun on the floor inside the door: a warm patch, soft at every edge */
  function makeSunPatchT(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, 'rgba(255,214,150,0.95)'); g.addColorStop(0.7, 'rgba(255,200,130,0.45)'); g.addColorStop(1, 'rgba(255,190,120,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    const s = x.createLinearGradient(0, 0, S, 0); s.addColorStop(0, 'rgba(0,0,0,1)'); s.addColorStop(0.18, 'rgba(0,0,0,0)'); s.addColorStop(0.82, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(0,0,0,1)');
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = s; x.fillRect(0, 0, S, S); x.globalCompositeOperation = 'source-over';
    return done(THREE, c, false);
  }
  /* faded red cloth for the old bundle: the weave, the fading, a knot of string */
  function makeOldCloth(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4129);
    x.fillStyle = '#8a2a20'; x.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 3) { x.fillStyle = `rgba(${r() < 0.5 ? '60,10,6' : '170,70,56'},0.22)`; x.fillRect(0, y, S, 1); }
    for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(200,160,120,${r() * 0.2})`; x.beginPath(); x.ellipse(r() * S, r() * S, 10 + r() * 40, 6 + r() * 20, r() * 3, 0, Math.PI * 2); x.fill(); }
    x.strokeStyle = 'rgba(220,200,150,0.7)'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(0, 128); x.lineTo(S, 128); x.moveTo(128, 0); x.lineTo(128, S); x.stroke();
    return done(THREE, c, true);
  }
  /* a takrut's lead sheet: dull grey, Khom script scratched along it */
  function makeTakrutT(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 64), r = rng(4133);
    x.fillStyle = '#5a5a58'; x.fillRect(0, 0, 256, 64);
    for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '30,30,30' : '150,148,140'},${r() * 0.3})`; x.fillRect(r() * 256, r() * 64, 2, 2); }
    x.strokeStyle = 'rgba(190,186,176,0.75)'; x.lineWidth = 1.6;
    for (let k = 0; k < 14; k++) {
      const cx = 10 + k * 17.5; x.beginPath();
      x.moveTo(cx, 20); x.quadraticCurveTo(cx + 8, 12 + r() * 6, cx + 12, 22); x.lineTo(cx + 12, 40 + r() * 6); x.quadraticCurveTo(cx + 4, 48, cx, 42);
      x.stroke();
    }
    return done(THREE, c, true);
  }
  /* the old wall clock's face: yellowed enamel, roman numerals, a maker's name */
  function makeOldClockFace(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    const g = x.createRadialGradient(128, 128, 20, 128, 128, 124); g.addColorStop(0, '#f2e8cc'); g.addColorStop(1, '#d8c89c');
    x.fillStyle = g; x.beginPath(); x.arc(128, 128, 124, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#2a2018'; x.lineWidth = 4; x.stroke();
    const R = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    x.fillStyle = '#1a1410'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 22px serif';
    R.forEach((t, h) => { const a = h / 12 * Math.PI * 2; x.fillText(t, 128 + Math.sin(a) * 94, 128 - Math.cos(a) * 94); });
    for (let m = 0; m < 60; m++) { const a = m / 60 * Math.PI * 2; x.lineWidth = m % 5 ? 1.5 : 3; const L = m % 5 ? 5 : 9;
      x.beginPath(); x.moveTo(128 + Math.sin(a) * 116, 128 - Math.cos(a) * 116); x.lineTo(128 + Math.sin(a) * (116 - L), 128 - Math.cos(a) * (116 - L)); x.stroke(); }
    x.font = 'italic 13px serif'; x.fillText('EIGHT DAY', 128, 168);           // (no maker's name: a real one is a brand on a prop)
    return done(THREE, c, false);
  }
  /* old cement tiles, the shophouse floor: cream ground, a faded red quatrefoil, green corners, worn at the middle of
     the shop where people have walked for sixty years (one sheet covers 4 × 4 tiles; the floor repeats it) */
  function makeCementTilesT(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(4161), T = S / 4;
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const x0 = i * T, y0 = j * T, cx = x0 + T / 2, cy = y0 + T / 2;
      x.fillStyle = '#e4d6b8'; x.fillRect(x0, y0, T, T);
      x.fillStyle = '#4e7a64';                                             // the corners: quarter circles that meet as a disc
      for (const [qx, qy, a0] of [[x0, y0, 0], [x0 + T, y0, Math.PI / 2], [x0 + T, y0 + T, Math.PI], [x0, y0 + T, Math.PI * 1.5]]) {
        x.beginPath(); x.moveTo(qx, qy); x.arc(qx, qy, T * 0.2, a0, a0 + Math.PI / 2); x.closePath(); x.fill();
      }
      x.fillStyle = '#a8432e';                                             // the quatrefoil
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; x.beginPath(); x.ellipse(cx + Math.cos(a) * T * 0.16, cy + Math.sin(a) * T * 0.16, T * 0.14, T * 0.09, a, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = '#e4d6b8'; x.beginPath(); x.arc(cx, cy, T * 0.07, 0, Math.PI * 2); x.fill();
      x.strokeStyle = 'rgba(80,60,40,0.55)'; x.lineWidth = 2; x.strokeRect(x0 + 1, y0 + 1, T - 2, T - 2);   // the grout
    }
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '90,70,50' : '255,250,235'},${r() * 0.07})`; x.fillRect(r() * S, r() * S, 2 + r() * 3, 2 + r() * 3); }
    const g = x.createRadialGradient(S / 2, S / 2, S * 0.1, S / 2, S / 2, S * 0.75);           // the wear
    g.addColorStop(0, 'rgba(250,244,228,0.16)'); g.addColorStop(1, 'rgba(250,244,228,0)'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, true);
  }
  /* the shophouse's lime plaster: warm cream, the brush in it, a little old dirt low down (v-repeat once per wall) */
  function makeShopPlasterT(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(4163);
    x.fillStyle = '#efe4cc'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 1400; i++) {
      x.fillStyle = `rgba(${r() < 0.5 ? '170,150,118' : '255,252,240'},${0.03 + r() * 0.05})`;
      x.beginPath(); x.ellipse(r() * S, r() * S, 6 + r() * 26, 2 + r() * 6, r() * Math.PI, 0, Math.PI * 2); x.fill();
    }
    const g = x.createLinearGradient(0, S * 0.7, 0, S); g.addColorStop(0, 'rgba(110,86,60,0)'); g.addColorStop(1, 'rgba(110,86,60,0.18)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, true);
  }
  /* a calendar from the provision shop next door (world art: a shop's own calendar) */
  function makeCalendarT(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 384);
    x.fillStyle = '#f4ecd8'; x.fillRect(0, 0, 256, 384);
    x.fillStyle = '#b8160e'; x.fillRect(0, 0, 256, 92);
    x.fillStyle = '#ffd86a'; x.font = 'bold 40px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('恭 喜 發 財', 128, 46);
    x.fillStyle = '#1a1410'; x.font = 'bold 26px serif'; x.fillText('十 月  OCTOBER', 128, 120);
    x.font = '18px serif';
    for (let d = 0; d < 31; d++) { const col = d % 7, row = Math.floor(d / 7); x.fillStyle = col === 0 ? '#b8160e' : '#1a1410'; x.fillText(String(d + 1), 30 + col * 33, 168 + row * 40); }
    x.fillStyle = '#6a5a4a'; x.font = '13px serif'; x.fillText('SIN HUAT PROVISION · SINCE 1958', 128, 368);   // (no telephone number: a made-up one can be someone's)
    return done(THREE, c, false);
  }
  /* the bundle's knot of red string and the faded paper tag tied to it (the owner's own hand: "?") */
  function makeTagT(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 64), r = rng(4167);
    x.fillStyle = '#e8dcbc'; x.fillRect(0, 0, 128, 64);
    x.fillStyle = 'rgba(120,96,60,0.25)'; for (let i = 0; i < 60; i++) x.fillRect(r() * 128, r() * 64, 3, 3);
    x.fillStyle = '#2a1e14'; x.font = 'bold 34px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('？', 64, 34);
    return done(THREE, c, false);
  }
  /* the naga's water light (CP8): the bright edges of a cell pattern — the distance to a cell's border (F2 − F1), wrapped
     so it tiles — white on black, laid additively in teal over every surface of the shop, two layers drifting two ways */
  function makeCausticT(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4191), N = 22, pts = [];
    for (let i = 0; i < N; i++) pts.push([r() * S, r() * S]);
    const img = x.createImageData(S, S), d = img.data;
    /* (25 Dec 2026, the wait before this chapter: a column's part of the distance to each point and a row's, squared, are worked out once a column and once a row; they had been worked out again at every one of the picture's 65,536 points, up to a second of the wait on a slow machine. The sums are the same, and so is every number) */
    const XX = new Float64Array(S * N), YY = new Float64Array(S * N);
    for (let k = 0; k < S; k++) for (let i = 0; i < N; i++) { let dx = Math.abs(k - pts[i][0]), dy = Math.abs(k - pts[i][1]); if (dx > S / 2) dx = S - dx; if (dy > S / 2) dy = S - dy; XX[k * N + i] = dx * dx; YY[k * N + i] = dy * dy; }
    for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
      let f1 = 1e9, f2 = 1e9;
      for (let i = 0, a = px * N, b = py * N; i < N; i++) { const dd = XX[a + i] + YY[b + i]; if (dd < f1) { f2 = f1; f1 = dd; } else if (dd < f2) f2 = dd; }
      const e = Math.sqrt(f2) - Math.sqrt(f1), v = Math.max(0, 1 - e / 9), b2 = Math.round(255 * v * v * v);
      const o = (py * S + px) * 4; d[o] = d[o + 1] = d[o + 2] = b2; d[o + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    return done(THREE, c, true);
  }
  /* the naga crystal ball (v22.1), drawn as two MATCAPS: a disc whose every point is what the glass shows where its
     surface faces that way on the screen (its top is the ball's top, whatever the view). THE BODY is the room seen
     through it, upside down as a ball shows it — the dark velvet and the counter above, the shop's warm wood across the
     middle, the bright open front below — in a pale sea-green glass, the light it gathers into a bright crescent low
     inside, and the dark band of its edge, where the glass turns the light back on itself */
  function makeCrystalBodyT(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), C = S / 2, R = S * 0.495;
    x.fillStyle = '#0e1c1a'; x.fillRect(0, 0, S, S);
    x.save(); x.beginPath(); x.arc(C, C, R, 0, Math.PI * 2); x.clip();
    const g = x.createLinearGradient(0, C - R, 0, C + R);
    g.addColorStop(0.00, '#40262a'); g.addColorStop(0.18, '#563430'); g.addColorStop(0.36, '#7a6448'); g.addColorStop(0.52, '#ad9e80');
    g.addColorStop(0.68, '#dcd4be'); g.addColorStop(0.84, '#f0ebdd'); g.addColorStop(1.00, '#f8f5ec');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    // the shop in it, soft: the counter's edge across it, the posts of the open front standing in the light (inverted)
    x.fillStyle = 'rgba(40,26,20,0.32)'; x.fillRect(0, C - 0.16 * R, S, 0.09 * R);
    for (const [px, w] of [[-0.52, 0.07], [-0.08, 0.05], [0.46, 0.08]]) {
      for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(70,56,40,0.07)'; x.fillRect(C + (px - w * (1 + i * 0.35)) * R, C + 0.05 * R, 2 * w * (1 + i * 0.35) * R, 0.9 * R); }
    }
    x.globalCompositeOperation = 'multiply'; x.fillStyle = '#a6ead8'; x.fillRect(0, 0, S, S);
    x.globalCompositeOperation = 'source-over';
    // the light it gathers, a crescent low inside it
    x.save(); x.translate(C, C + 0.6 * R); x.scale(1, 0.34);
    const f = x.createRadialGradient(0, 0, 0, 0, 0, 0.64 * R);
    f.addColorStop(0, 'rgba(255,255,250,0.92)'); f.addColorStop(0.45, 'rgba(225,255,244,0.42)'); f.addColorStop(1, 'rgba(200,255,236,0)');
    x.fillStyle = f; x.beginPath(); x.arc(0, 0, 0.64 * R, 0, Math.PI * 2); x.fill(); x.restore();
    // its heart a little clearer, luminous
    const h = x.createRadialGradient(C, C - 0.06 * R, 0, C, C - 0.06 * R, 0.56 * R);
    h.addColorStop(0, 'rgba(196,255,238,0.2)'); h.addColorStop(1, 'rgba(196,255,238,0)');
    x.fillStyle = h; x.fillRect(0, 0, S, S);
    // the dark band of its edge
    const e = x.createRadialGradient(C, C, 0.7 * R, C, C, R);
    e.addColorStop(0, 'rgba(3,14,12,0)'); e.addColorStop(0.55, 'rgba(3,14,12,0.5)'); e.addColorStop(0.88, 'rgba(2,10,9,0.82)'); e.addColorStop(1, 'rgba(6,20,18,0.72)');
    x.fillStyle = e; x.fillRect(0, 0, S, S);
    x.restore();
    return done(THREE, c, false);
  }
  /* ...and THE SKIN, laid on additively (black adds nothing): the thin bright line of its rim (glass reflects most where
     it turns away), brighter above than below, the shop's open front reflected small and hot on its left shoulder with
     the posts across it, a sparkle beside it, and a dim warm gleam low on the right, the lamp behind the counter */
  function makeCrystalSkinT(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), C = S / 2, R = S * 0.495;
    x.fillStyle = '#000'; x.fillRect(0, 0, S, S);
    const e = x.createRadialGradient(C, C, 0.78 * R, C, C, R);
    e.addColorStop(0, 'rgba(0,0,0,1)'); e.addColorStop(0.5, 'rgba(46,84,76,1)'); e.addColorStop(0.82, 'rgba(160,214,200,1)'); e.addColorStop(1, 'rgba(236,255,250,1)');
    x.fillStyle = e; x.beginPath(); x.arc(C, C, R, 0, Math.PI * 2); x.fill();
    x.globalCompositeOperation = 'multiply';
    const v = x.createLinearGradient(0, C - R, 0, C + R); v.addColorStop(0, '#ffffff'); v.addColorStop(0.55, '#b4b4b4'); v.addColorStop(1, '#565656');
    x.fillStyle = v; x.fillRect(0, 0, S, S);
    x.globalCompositeOperation = 'lighter';
    // the open front, reflected: a soft glow, then a rounded pane built up in layers, the posts across it
    const wx = C - 0.38 * R, wy = C - 0.42 * R;
    const gl = x.createRadialGradient(wx, wy, 0, wx, wy, 0.34 * R);
    gl.addColorStop(0, 'rgba(255,255,250,0.42)'); gl.addColorStop(1, 'rgba(255,255,250,0)');
    x.fillStyle = gl; x.fillRect(0, 0, S, S);
    x.save(); x.translate(wx, wy); x.rotate(-0.52);
    const pane = (w, h, r) => { x.beginPath(); x.moveTo(-w + r, -h); x.lineTo(w - r, -h); x.quadraticCurveTo(w, -h, w, -h + r); x.lineTo(w, h - r);
      x.quadraticCurveTo(w, h, w - r, h); x.lineTo(-w + r, h); x.quadraticCurveTo(-w, h, -w, h - r); x.lineTo(-w, -h + r); x.quadraticCurveTo(-w, -h, -w + r, -h); x.fill(); };
    for (let i = 5; i >= 0; i--) { x.fillStyle = `rgba(255,255,252,${i === 0 ? 0.72 : 0.09})`; pane(0.135 * R + i * 2.2, 0.085 * R + i * 2.2, 0.036 * R + i); }
    x.globalCompositeOperation = 'source-over'; x.fillStyle = 'rgba(0,0,0,0.4)';
    for (const px of [-0.045, 0.045]) x.fillRect(px * R - 1, -0.09 * R, 2, 0.18 * R);
    x.fillRect(-0.145 * R, -0.01 * R, 0.29 * R, 2);
    x.restore();
    x.globalCompositeOperation = 'lighter';
    const sp = x.createRadialGradient(C - 0.17 * R, C - 0.6 * R, 0, C - 0.17 * R, C - 0.6 * R, 0.07 * R);
    sp.addColorStop(0, 'rgba(255,255,255,1)'); sp.addColorStop(0.25, 'rgba(255,255,255,0.6)'); sp.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = sp; x.fillRect(0, 0, S, S);
    x.save(); x.translate(C + 0.5 * R, C + 0.5 * R); x.rotate(-0.78); x.scale(1, 0.3);
    const lo = x.createRadialGradient(0, 0, 0, 0, 0, 0.2 * R);
    lo.addColorStop(0, 'rgba(255,214,160,0.42)'); lo.addColorStop(1, 'rgba(255,214,160,0)');
    x.fillStyle = lo; x.beginPath(); x.arc(0, 0, 0.2 * R, 0, Math.PI * 2); x.fill(); x.restore();
    x.globalCompositeOperation = 'source-over';
    return done(THREE, c, false);
  }

