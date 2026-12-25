  /* ====================================================== THE COMPOUND'S DRAWN SURFACES (CP5)
     The rice country's own sheets: red earth, flooded paddies, the sugar palm's fan and bark, a banana's torn leaf,
     bamboo, a broadleaf crown, old tiles, zinc, concrete, the gate's hand-painted sign and the queue's whiteboard. */
  function blobWrap2(x, S, px, py, rr, inner) {
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      const g = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, rr); g.addColorStop(0, inner); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(px + ox - rr, py + oy - rr, rr * 2, rr * 2);
    }
  }
  /* the yard: red laterite earth, packed by tyres and feet, gravel in it, darker where it holds the wet */
  function makeRedEarth(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(4601);
    x.fillStyle = '#86503a'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 70; i++) blobWrap2(x, S, r() * S, r() * S, 30 + r() * 90, r() < 0.5 ? 'rgba(160,104,76,0.18)' : 'rgba(70,38,26,0.2)');
    speckle(x, S, S, r, 5000, '210,176,140', 0.12, 0.35, 1, 3);
    speckle(x, S, S, r, 4000, '50,24,14', 0.12, 0.3, 1, 3);
    for (let i = 0; i < 260; i++) { const px = r() * S, py = r() * S, rr = 1.5 + r() * 3; x.fillStyle = `rgba(${r() < 0.5 ? '190,170,150' : '120,110,100'},0.7)`; x.beginPath(); x.ellipse(px, py, rr, rr * 0.7, r() * 3, 0, Math.PI * 2); x.fill(); }
    return done(THREE, c, true);
  }
  /* the paddies seen from above: rows of young rice in green clumps over the water, the gaps clear (alpha) */
  function makeRiceRows(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4603);
    x.clearRect(0, 0, S, S); x.lineCap = 'round';
    for (let row = 0; row < 16; row++) for (let k = 0; k < 20; k++) {
      const cx = (k + 0.5) * S / 20 + (r() - 0.5) * 3, cy = (row + 0.5) * S / 16 + (r() - 0.5) * 3;
      for (let b = 0; b < 7; b++) {
        const a = r() * Math.PI * 2, l = 2 + r() * 4.5;
        x.strokeStyle = `rgba(${90 + r() * 40 | 0},${150 + r() * 50 | 0},${50 + r() * 30 | 0},${(0.6 + r() * 0.35).toFixed(2)})`; x.lineWidth = 1 + r() * 0.8;
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * l, cy + Math.sin(a) * l); x.stroke();
      }
    }
    return done(THREE, c, true);
  }
  /* a clump of young rice for the near paddies: blades fanning up from the water, a card crossed with itself */
  function makeRiceClump(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = rng(4605);
    x.clearRect(0, 0, S, S); x.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const b0 = 64 + (r() - 0.5) * 14, a = (r() - 0.5) * 1.3, l = 70 + r() * 54, bend = (r() - 0.5) * 30;
      x.strokeStyle = `rgb(${70 + r() * 50 | 0},${130 + r() * 60 | 0},${40 + r() * 30 | 0})`; x.lineWidth = 1.4 + r() * 1.4;
      x.beginPath(); x.moveTo(b0, S); x.quadraticCurveTo(b0 + Math.sin(a) * l * 0.5, S - l * 0.55, b0 + Math.sin(a) * l + bend * 0.3, S - l); x.stroke();
    }
    return done(THREE, c, false);
  }
  /* the sugar palm's fan (left half) and its dead, browned fan (right half): stiff leaflets from the petiole's tip,
     split at their ends — the leaf the whole rice country is drawn with */
  function makePalmFan(THREE, cnv) {
    const W = 512, Hh = 128, [c, x] = sized(cnv, W, Hh), r = rng(4607);
    x.clearRect(0, 0, W, Hh); x.lineCap = 'round';
    const fan = (ox, dead) => {
      const cx = ox + 128, cy = 124;
      for (let i = 0; i < 52; i++) {
        const a = Math.PI * (0.05 + 0.9 * i / 51) + (r() - 0.5) * 0.025, len = (dead ? 92 : 118) * (0.8 + 0.2 * Math.sin(i / 51 * Math.PI)) * (0.94 + r() * 0.07);
        const sag = dead ? 26 : 0, ex = cx - Math.cos(a) * len, ey = cy - Math.sin(a) * len * (dead ? 0.7 : 1) + sag * Math.abs(Math.cos(a));
        const g0 = dead ? [96 + r() * 26, 84 + r() * 18, 70 + r() * 12] : [50 + r() * 24, 94 + r() * 32, 58 + r() * 18];
        x.strokeStyle = `rgb(${g0.map(v => v | 0).join(',')})`; x.lineWidth = dead ? 3 : 4.2;
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(ex, ey); x.stroke();
        x.strokeStyle = dead ? 'rgba(168,156,134,0.5)' : 'rgba(170,206,150,0.38)'; x.lineWidth = 1;
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(ex, ey); x.stroke();
        if (r() < 0.75) { x.strokeStyle = `rgb(${g0.map(v => v | 0).join(',')})`; x.lineWidth = 1.6; const b = (r() - 0.5) * 0.5; x.beginPath(); x.moveTo(ex, ey); x.lineTo(ex - Math.cos(a + b) * 10, ey - Math.sin(a + b) * 10); x.stroke(); }
      }
      x.fillStyle = dead ? '#584a3c' : '#3e5a34'; x.beginPath(); x.arc(cx, cy, 8, 0, Math.PI * 2); x.fill();
    };
    fan(0, false); fan(256, true);
    return done(THREE, c, false);
  }
  /* the sugar palm's trunk: near black, ringed by old leaf scars, fibrous */
  function makePalmBark(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 256), r = rng(4609);
    x.fillStyle = '#3a3634'; x.fillRect(0, 0, 64, 256);
    for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '90,84,80' : '20,18,16'},${(0.2 + r() * 0.3).toFixed(2)})`; x.fillRect(r() * 64, r() * 256, 1 + r() * 2, 4 + r() * 12); }
    for (let y = 4; y < 256; y += 9 + r() * 6) { x.fillStyle = 'rgba(16,14,12,0.6)'; x.fillRect(0, y, 64, 2); x.fillStyle = 'rgba(110,104,96,0.3)'; x.fillRect(0, y + 2, 64, 1); }
    return done(THREE, c, true);
  }
  /* a banana leaf: the midrib, the parallel veins, the edge torn into strips by the wind, browning at the tears */
  function makeBananaLeaf(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 256), r = rng(4611);
    x.clearRect(0, 0, 64, 256);
    for (let y = 0; y < 256; y++) {
      const t = y / 255, w = 30 * Math.min(1, Math.sin(Math.min(1, t * 1.08) * Math.PI) * 1.6);
      for (const side of [-1, 1]) {
        const tear = r() < 0.06;
        x.fillStyle = tear ? 'rgba(0,0,0,0)' : `rgb(${70 + r() * 20 | 0},${140 + r() * 30 | 0},${50 + r() * 15 | 0})`;
        if (side < 0) x.fillRect(32 - w, y, w, 1); else x.fillRect(32, y, w, 1);
      }
    }
    for (let k = 0; k < 40; k++) { const y = r() * 256, side = r() < 0.5 ? -1 : 1; x.clearRect(side < 0 ? 0 : 34, y, 30, 1 + r() * 1.5); }
    x.strokeStyle = 'rgba(40,90,30,0.35)'; x.lineWidth = 0.8;
    for (let y = 6; y < 256; y += 5) { x.beginPath(); x.moveTo(32, y); x.lineTo(2, y - 7); x.moveTo(32, y); x.lineTo(62, y - 7); x.stroke(); }
    x.fillStyle = '#c8d890'; x.fillRect(30, 0, 4, 256);
    for (let i = 0; i < 8; i++) blobWrap2(x, 64, r() * 64, r() * 256, 6 + r() * 10, 'rgba(150,120,60,0.45)');
    return done(THREE, c, false);
  }
  /* a spray of bamboo leaves on its twigs */
  function makeBambooSpray(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = rng(4613);
    x.clearRect(0, 0, S, S);
    for (let t = 0; t < 7; t++) {
      const bx0 = 20 + r() * 88, by0 = 20 + r() * 88, a0 = r() * Math.PI * 2;
      x.strokeStyle = 'rgba(80,90,40,0.8)'; x.lineWidth = 1; x.beginPath(); x.moveTo(bx0, by0); x.lineTo(bx0 + Math.cos(a0) * 26, by0 + Math.sin(a0) * 26); x.stroke();
      for (let i = 0; i < 6; i++) {
        const u = i / 6, px = bx0 + Math.cos(a0) * 26 * u, py = by0 + Math.sin(a0) * 26 * u, a = a0 + (i % 2 ? 0.9 : -0.9) + (r() - 0.5) * 0.4, l = 14 + r() * 10;
        x.fillStyle = `rgb(${60 + r() * 40 | 0},${120 + r() * 50 | 0},${40 + r() * 20 | 0})`;
        x.beginPath(); x.ellipse(px + Math.cos(a) * l / 2, py + Math.sin(a) * l / 2, l / 2, 2.4, a, 0, Math.PI * 2); x.fill();
      }
    }
    return done(THREE, c, false);
  }
  /* a broadleaf crown's cluster: small leathery leaves crowding, dark and light, an uneven edge */
  function makeLeafCluster(THREE, cnv, seed, tint) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    x.clearRect(0, 0, S, S);
    for (let i = 0; i < 520; i++) {
      const a = r() * Math.PI * 2, rr = Math.sqrt(r()) * 112, px = 128 + Math.cos(a) * rr, py = 128 + Math.sin(a) * rr * 0.86;
      const l = 9 + r() * 9, la = r() * Math.PI, lt = r();
      const base = tint || [52, 92, 40];
      x.fillStyle = `rgb(${base[0] + lt * 40 | 0},${base[1] + lt * 50 | 0},${base[2] + lt * 26 | 0})`;
      x.beginPath(); x.ellipse(px, py, l, l * 0.42, la, 0, Math.PI * 2); x.fill();
      x.strokeStyle = 'rgba(20,40,14,0.35)'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(px - Math.cos(la) * l, py - Math.sin(la) * l); x.lineTo(px + Math.cos(la) * l, py + Math.sin(la) * l); x.stroke();
    }
    return done(THREE, c, false);
  }
  function makeTreeBark(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 256), r = rng(4617);
    x.fillStyle = '#5a5046'; x.fillRect(0, 0, 128, 256);
    for (let i = 0; i < 70; i++) { const px = r() * 128; x.strokeStyle = `rgba(${r() < 0.5 ? '30,26,22' : '120,110,98'},${(0.3 + r() * 0.4).toFixed(2)})`; x.lineWidth = 1 + r() * 3; x.beginPath(); x.moveTo(px, 0); for (let y = 0; y <= 256; y += 16) x.lineTo(px + (r() - 0.5) * 6, y); x.stroke(); }
    speckle(x, 128, 256, r, 800, '40,60,30', 0.06, 0.18, 1, 3);
    return done(THREE, c, true);
  }
  /* the old house's roof: terracotta tiles in courses, weathered dark, moss and lichen on the north side */
  function makeRoofTiles(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4619);
    x.fillStyle = '#5a2e1e'; x.fillRect(0, 0, S, S);
    const rows = 8, cols = 8;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const w = S / cols, h = S / rows, px = i * w + (j % 2) * w / 2, py = j * h;
      const v = r(), col = [140 + v * 50, 70 + v * 30, 44 + v * 20].map(q => q | 0);
      for (const ox of [0, -S]) {
        x.fillStyle = `rgb(${col.join(',')})`; x.beginPath(); x.moveTo(px + ox + 2, py); x.lineTo(px + ox + w - 2, py); x.lineTo(px + ox + w - 2, py + h * 0.78); x.quadraticCurveTo(px + ox + w / 2, py + h * 1.02, px + ox + 2, py + h * 0.78); x.closePath(); x.fill();
        x.fillStyle = 'rgba(0,0,0,0.28)'; x.fillRect(px + ox + 2, py + h * 0.72, w - 4, 3);
      }
    }
    for (let i = 0; i < 40; i++) blobWrap2(x, S, r() * S, r() * S, 10 + r() * 28, r() < 0.6 ? 'rgba(40,60,30,0.32)' : 'rgba(20,16,14,0.35)');
    speckle(x, S, S, r, 1600, '200,190,170', 0.06, 0.16);
    return done(THREE, c, true);
  }
  /* corrugated zinc: the ribs' light and shade, rust running down from the nail lines */
  function makeZinc(THREE, cnv, seed, paint) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    const base = paint || [150, 154, 156];
    for (let px = 0; px < S; px++) { const k = 0.82 + 0.18 * Math.sin(px / S * Math.PI * 2 * 12); x.fillStyle = `rgb(${base.map(v => v * k | 0).join(',')})`; x.fillRect(px, 0, 1, S); }
    for (let i = 0; i < 26; i++) { const px = r() * S, py = r() * S * 0.4, l = 30 + r() * 140, g = x.createLinearGradient(0, py, 0, py + l); g.addColorStop(0, 'rgba(150,70,30,0.5)'); g.addColorStop(1, 'rgba(150,70,30,0)'); x.fillStyle = g; x.fillRect(px, py, 3 + r() * 6, l); }
    for (const yy of [6, S / 2 + 6]) for (let px = 8; px < S; px += 21) { x.fillStyle = 'rgba(60,40,30,0.8)'; x.fillRect(px, yy, 2, 2); }
    speckle(x, S, S, r, 900, '90,60,40', 0.08, 0.2);
    return done(THREE, c, true);
  }
  /* rough concrete, rendered and painted once: pores, a tide of black mildew up from the ground */
  function makeConcreteT(THREE, cnv, seed, paint) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    x.fillStyle = paint || '#c8c2b4'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 40; i++) blobWrap2(x, S, r() * S, r() * S, 12 + r() * 40, r() < 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(80,76,66,0.12)');
    speckle(x, S, S, r, 3000, '60,56,50', 0.08, 0.22, 1, 2);
    const g = x.createLinearGradient(0, S * 0.6, 0, S); g.addColorStop(0, 'rgba(30,34,26,0)'); g.addColorStop(1, 'rgba(30,34,26,0.45)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, true);
  }
  /* the gate's sign, hand-painted on a white board in red and blue: "the Ajahn's house · welcome, everyone" — never
     สำนักสงฆ์, which is a monks' place (the research's correction) */
  function makeGateSign(THREE, cnv) {
    const W = 512, Hh = 160, [c, x] = sized(cnv, W, Hh), r = rng(4621);
    x.fillStyle = '#f0ece2'; x.fillRect(0, 0, W, Hh);
    speckle(x, W, Hh, r, 1500, '120,110,90', 0.05, 0.14);
    x.strokeStyle = '#2a4a9a'; x.lineWidth = 8; x.strokeRect(8, 8, W - 16, Hh - 16);
    x.fillStyle = '#b4161c'; x.font = `bold 66px ${THAI_FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('บ้านอาจารย์', W / 2, 66);
    x.fillStyle = '#2a4a9a'; x.font = `bold 30px ${THAI_FONT}`; x.fillText('ยินดีต้อนรับทุกท่าน', W / 2, 124);
    for (let i = 0; i < 9; i++) { const px = r() * W, l = 10 + r() * 30; x.fillStyle = 'rgba(120,80,40,0.25)'; x.fillRect(px, Hh - 16, 2, l); }
    return done(THREE, c, false);
  }
  /* the horizon: the tree lines between the paddies and the sky — palms, bamboo, mango, all one hazy blue-green */
  function makeTreeLine(THREE, cnv) {
    const W = 1024, Hh = 128, [c, x] = sized(cnv, W, Hh), r = rng(4623);
    x.clearRect(0, 0, W, Hh);
    const col = 'rgb(58,70,72)';
    x.fillStyle = col; x.beginPath(); x.moveTo(0, Hh);
    for (let px = 0; px <= W; px += 8) x.lineTo(px, 92 - Math.abs(Math.sin(px * 0.013 + 1)) * 10 - r() * 7);
    x.lineTo(W, Hh); x.closePath(); x.fill();
    for (let i = 0; i < 70; i++) {
      const px = r() * W, h = 30 + r() * 46;
      if (r() < 0.55) {                         // a palm: a stem and a round fan crown
        x.strokeStyle = col; x.lineWidth = 1.6; x.beginPath(); x.moveTo(px, 96); x.lineTo(px + (r() - 0.5) * 3, 96 - h); x.stroke();
        for (const ox of [-W, 0, W]) { x.fillStyle = col; x.beginPath(); x.arc(px + ox, 96 - h, 5 + r() * 3, 0, Math.PI * 2); x.fill(); }
      } else {                                  // a rounded tree
        for (const ox of [-W, 0, W]) { x.fillStyle = col; x.beginPath(); x.ellipse(px + ox, 96 - h * 0.45, 10 + r() * 16, h * 0.4, 0, 0, Math.PI * 2); x.fill(); }
      }
    }
    return done(THREE, c, true);
  }
  function makeAsphalt(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4625);
    x.fillStyle = '#3e3c3a'; x.fillRect(0, 0, S, S);
    speckle(x, S, S, r, 6000, '120,116,108', 0.1, 0.3, 1, 2);
    speckle(x, S, S, r, 3000, '20,20,20', 0.1, 0.3, 1, 2);
    for (let i = 0; i < 18; i++) blobWrap2(x, S, r() * S, r() * S, 10 + r() * 40, 'rgba(20,20,22,0.18)');
    return done(THREE, c, true);
  }
  function makeGrassT(THREE, cnv, seed) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    x.fillStyle = '#5a7a34'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 40; i++) blobWrap2(x, S, r() * S, r() * S, 20 + r() * 50, r() < 0.5 ? 'rgba(140,150,70,0.2)' : 'rgba(40,60,26,0.22)');
    x.lineCap = 'round';
    for (let i = 0; i < 2600; i++) { const px = r() * S, py = r() * S; x.strokeStyle = `rgba(${60 + r() * 80 | 0},${100 + r() * 70 | 0},${30 + r() * 30 | 0},0.7)`; x.lineWidth = 1; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - 0.5) * 3, py - 3 - r() * 4); x.stroke(); }
    return done(THREE, c, true);
  }
  /* weathered teak boards standing on end (the old house's walls): silvered brown, a dark gap at each joint */
  function makeHouseBoards(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4627), N = 8, w = S / N;
    for (let k = 0; k < N; k++) {
      const v = r(), col = [110 + v * 26, 88 + v * 18, 70 + v * 14].map(q => q | 0);
      x.fillStyle = `rgb(${col.join(',')})`; x.fillRect(k * w, 0, w, S);
      for (let i = 0; i < 16; i++) { const px = k * w + 2 + r() * (w - 4); x.strokeStyle = `rgba(${r() < 0.5 ? '60,46,36' : '170,150,128'},${(0.15 + r() * 0.25).toFixed(2)})`; x.lineWidth = 0.6 + r(); x.beginPath(); x.moveTo(px, 0); for (let y = 0; y <= S; y += 32) x.lineTo(px + (r() - 0.5) * 1.6, y); x.stroke(); }
      x.fillStyle = 'rgba(24,16,10,0.85)'; x.fillRect(k * w, 0, 2, S);
    }
    const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, 'rgba(30,24,18,0)'); g.addColorStop(1, 'rgba(30,24,18,0.25)'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, true);
  }
  /* the queue's whiteboard, written in red marker: the number being seen now, the numbers taken, the date */
  function drawQueueBoard(x, W, Hh, now) {
    x.fillStyle = '#f6f6f2'; x.fillRect(0, 0, W, Hh);
    x.strokeStyle = '#a8aaae'; x.lineWidth = 10; x.strokeRect(5, 5, W - 10, Hh - 10);
    x.fillStyle = '#1a3a8a'; x.font = `bold 34px ${THAI_FONT}`; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('คิว', 28, 42);
    x.font = 'bold 26px sans-serif'; x.fillText('QUEUE', 96, 44);
    x.fillStyle = '#c0141c'; x.font = 'bold 30px sans-serif'; x.fillText('NOW', 28, 112);
    x.font = 'bold 96px sans-serif'; x.fillText(String(now), 120, 118);
    x.fillStyle = '#2a2a2a'; x.font = '22px sans-serif';
    /* (v24.9: no queue — he is the last of the day, NOW 14 and nothing after it) */
    for (let k = 0; k < 6 && now < 14; k++) { const n = now + 1 + k; x.fillText(String(n), 300 + (k % 2) * 90, 76 + Math.floor(k / 2) * 40); }
    x.fillStyle = '#5a5a5a'; x.font = `20px ${THAI_FONT}`; x.fillText('รอเรียกคิวค่ะ', 28, 196);
  }
  function makeDressCloth(THREE, cnv, seed, a, b) {
    const S = 128, [c, x] = cnv(S), r = rng(seed);
    x.fillStyle = a; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 30; i++) { const px = r() * S, py = r() * S; x.fillStyle = b; for (let k = 0; k < 5; k++) { const aa = k / 5 * Math.PI * 2; x.beginPath(); x.ellipse(px + Math.cos(aa) * 4, py + Math.sin(aa) * 4, 3, 1.6, aa, 0, Math.PI * 2); x.fill(); } }
    return done(THREE, c, true);
  }
  function makeChilliMat(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4631);
    x.fillStyle = '#b89a62'; x.fillRect(0, 0, S, S);
    for (let j = 0; j < 64; j++) for (let i = 0; i < 64; i++) { x.fillStyle = ((i >> 1) + j) % 2 ? 'rgba(90,60,30,0.2)' : 'rgba(230,200,140,0.2)'; x.fillRect(i * 4, j * 4, 4, 4); }
    for (let i = 0; i < 900; i++) { const px = 10 + r() * (S - 20), py = 10 + r() * (S - 20), a = r() * Math.PI; x.fillStyle = `rgb(${170 + r() * 60 | 0},${20 + r() * 30 | 0},${16 + r() * 20 | 0})`; x.beginPath(); x.ellipse(px, py, 5 + r() * 3, 1.6, a, 0, Math.PI * 2); x.fill(); }
    return done(THREE, c, false);
  }


