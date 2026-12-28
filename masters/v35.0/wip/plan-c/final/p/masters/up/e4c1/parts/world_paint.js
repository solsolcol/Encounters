  /* ====================================================== THE ROOM'S DRAWN SURFACES (CP4)
     Every sheet here is drawn on a canvas (CSP-safe, no download), and each is this chapter's own (FRESH, §3.2): an old
     receiving room in the rice country, nothing of a flat in Singapore or a shop in Golden Mile. The words on them are
     world art (the jetty sign's precedent, v14.5): a calendar says what is printed on it. */
  const THAI_FONT = 'Loma, "Noto Sans Thai", "Sarabun", Tahoma, "Leelawadee UI", sans-serif';
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function sized(cnv, W, H) { const [c, x] = cnv(W); c.height = H; return [c, x]; }
  function speckle(x, W, H, r, n, rgb, a0, a1, s0 = 1, s1 = 2) {
    for (let i = 0; i < n; i++) {
      const s = s0 + r() * (s1 - s0);
      x.fillStyle = `rgba(${rgb},${(a0 + r() * (a1 - a0)).toFixed(3)})`; x.fillRect(r() * W, r() * H, s, s);
    }
  }
  /* a soft blob drawn three times across the sheet's width, so a sheet that repeats along u never shows a seam */
  function blobWrapped(x, W, px, py, rr, inner, outer = 'rgba(0,0,0,0)') {
    for (const ox of [-W, 0, W]) {
      const g = x.createRadialGradient(px + ox, py, 0, px + ox, py, rr); g.addColorStop(0, inner); g.addColorStop(1, outer);
      x.fillStyle = g; x.fillRect(px + ox - rr, py - rr, rr * 2, rr * 2);
    }
  }

  /* the floor: old encaustic cement tiles, 20 cm — cream, a brick-red flower in each, slate-green quarter-rounds that
     meet as rings across four tiles, ochre lozenges on the joints; faded by forty years of feet, the grout dark */
  function makeCementTiles(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(4407), T = S / 2;
    const GROUND = '#e0d2b4', GREEN = '#5b7a69', RED = '#9e4733', OCHRE = '#c2964e';
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
      x.save(); x.translate(i * T, j * T);
      x.beginPath(); x.rect(0, 0, T, T); x.clip();
      x.fillStyle = GROUND; x.fillRect(0, 0, T, T);
      for (const [cx, cy] of [[0, 0], [T, 0], [0, T], [T, T]]) {
        x.fillStyle = GREEN; x.beginPath(); x.arc(cx, cy, T * 0.34, 0, Math.PI * 2); x.fill();
        x.fillStyle = GROUND; x.beginPath(); x.arc(cx, cy, T * 0.255, 0, Math.PI * 2); x.fill();
        x.fillStyle = RED; x.beginPath(); x.arc(cx, cy, T * 0.13, 0, Math.PI * 2); x.fill();
        x.fillStyle = GROUND; x.beginPath(); x.arc(cx, cy, T * 0.05, 0, Math.PI * 2); x.fill();
      }
      x.fillStyle = OCHRE;
      for (const [cx, cy] of [[T / 2, 0], [T / 2, T], [0, T / 2], [T, T / 2]]) {
        x.beginPath(); x.moveTo(cx, cy - T * 0.075); x.lineTo(cx + T * 0.075, cy); x.lineTo(cx, cy + T * 0.075); x.lineTo(cx - T * 0.075, cy); x.closePath(); x.fill();
      }
      x.save(); x.translate(T / 2, T / 2);
      x.strokeStyle = GREEN; x.lineWidth = T * 0.02; x.beginPath(); x.arc(0, 0, T * 0.29, 0, Math.PI * 2); x.stroke();
      for (let k = 0; k < 4; k++) {
        x.save(); x.rotate(Math.PI / 4 + k * Math.PI / 2);
        x.fillStyle = RED; x.beginPath(); x.ellipse(0, -T * 0.135, T * 0.058, T * 0.125, 0, 0, Math.PI * 2); x.fill();
        x.fillStyle = GROUND; x.beginPath(); x.ellipse(0, -T * 0.14, T * 0.02, T * 0.075, 0, 0, Math.PI * 2); x.fill();
        x.restore();
        x.save(); x.rotate(k * Math.PI / 2);
        x.fillStyle = GREEN; x.beginPath(); x.ellipse(0, -T * 0.205, T * 0.025, T * 0.05, 0, 0, Math.PI * 2); x.fill();
        x.restore();
      }
      x.fillStyle = OCHRE; x.beginPath(); x.arc(0, 0, T * 0.05, 0, Math.PI * 2); x.fill();
      x.fillStyle = RED; x.beginPath(); x.arc(0, 0, T * 0.02, 0, Math.PI * 2); x.fill();
      x.restore();
      /* each tile its own wear: a tile is never quite the next one's colour */
      x.fillStyle = `rgba(${r() < 0.5 ? '238,228,206' : '120,100,80'},${(0.05 + r() * 0.1).toFixed(3)})`; x.fillRect(0, 0, T, T);
      x.strokeStyle = 'rgba(64,56,46,0.9)'; x.lineWidth = 4; x.strokeRect(0, 0, T, T);
      x.restore();
    }
    x.fillStyle = 'rgba(236,224,200,0.16)'; x.fillRect(0, 0, S, S);           // forty years of feet
    speckle(x, S, S, r, 2600, '60,48,36', 0.05, 0.18, 1, 2.5);
    speckle(x, S, S, r, 900, '250,244,228', 0.08, 0.2, 1, 3);
    x.lineCap = 'round';
    for (let i = 0; i < 40; i++) {                                           // scratches, pale
      const px = r() * S, py = r() * S, a = r() * Math.PI * 2, l = 10 + r() * 40;
      x.strokeStyle = `rgba(250,244,230,${(0.08 + r() * 0.12).toFixed(3)})`; x.lineWidth = 0.6 + r();
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
    }
    for (let i = 0; i < 14; i++) {                                           // chips at the tile corners
      const k = r() < 0.5 ? 0 : T, m = r() < 0.5 ? 0 : T, px = k + (r() - 0.5) * 10, py = m + (r() - 0.5) * 10;
      x.fillStyle = 'rgba(92,80,66,0.55)'; x.beginPath(); x.arc(px, py, 2 + r() * 4, 0, Math.PI * 2); x.fill();
    }
    return done(THREE, c, true);
  }

  /* the room's walls: an old mint distemper, mottled where the damp came and went, a darker dado to a metre under a
     painted line, a dark plinth; the sheet maps 2.0 m across and the room's whole height up (row 0 the ceiling) */
  function makeMintWall(THREE, cnv, H) {
    const Wd = 512, Hd = 768, [c, x] = sized(cnv, Wd, Hd), r = rng(4409);
    const row = (m) => Hd * (1 - m / H);
    x.fillStyle = '#a9d2bf'; x.fillRect(0, 0, Wd, Hd);
    for (let i = 0; i < 60; i++) {
      const lt = r() < 0.6;
      blobWrapped(x, Wd, r() * Wd, r() * row(1.0), 40 + r() * 110, lt ? 'rgba(214,238,226,0.09)' : 'rgba(120,158,138,0.07)');
    }
    /* the soot of years under the ceiling, and the tide-marks where the roof has leaked before */
    const g = x.createLinearGradient(0, 0, 0, row(H - 0.5)); g.addColorStop(0, 'rgba(70,74,60,0.32)'); g.addColorStop(1, 'rgba(70,74,60,0)');
    x.fillStyle = g; x.fillRect(0, 0, Wd, row(H - 0.5));
    for (let k = 0; k < 3; k++) {
      x.strokeStyle = `rgba(140,118,78,${(0.1 + r() * 0.08).toFixed(3)})`; x.lineWidth = 2 + r() * 2;
      x.beginPath(); const y0 = row(H - 0.12 - r() * 0.25);
      for (let px = -8; px <= Wd + 8; px += 16) x.lineTo(px, y0 + Math.sin(px * 0.03 + k * 2) * 6 + (r() - 0.5) * 4);
      x.stroke();
    }
    /* hairline cracks in the plaster */
    x.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      let px = r() * Wd, py = r() * row(1.2);
      x.strokeStyle = `rgba(70,96,84,${(0.25 + r() * 0.2).toFixed(3)})`; x.lineWidth = 0.8;
      x.beginPath(); x.moveTo(px, py);
      for (let s = 0; s < 6 + r() * 6; s++) { px += (r() - 0.5) * 22; py += 6 + r() * 16; x.lineTo(px, py); }
      x.stroke();
    }
    speckle(x, Wd, row(1.0), r, 2400, '255,255,255', 0.03, 0.08, 1, 2.5);
    speckle(x, Wd, row(1.0), r, 1800, '60,90,76', 0.03, 0.08, 1, 2.5);
    /* the dado: the same green, a shade deeper, scuffed low where chairs and feet have been */
    const yD = row(1.0), yP = row(0.1);
    x.fillStyle = '#7fab96'; x.fillRect(0, yD, Wd, yP - yD);
    for (let i = 0; i < 40; i++) blobWrapped(x, Wd, r() * Wd, yD + r() * (yP - yD), 20 + r() * 50, r() < 0.5 ? 'rgba(170,206,186,0.08)' : 'rgba(60,92,78,0.08)');
    for (let i = 0; i < 26; i++) blobWrapped(x, Wd, r() * Wd, yP - 6 - r() * 50, 8 + r() * 26, 'rgba(48,52,44,0.16)');
    speckle(x, Wd, yP - yD, r, 1400, '40,64,54', 0.04, 0.12, 1, 2);
    x.fillStyle = '#466e5c'; x.fillRect(0, yD - 3, Wd, 5);                  // the painted line
    x.fillStyle = 'rgba(220,240,230,0.35)'; x.fillRect(0, yD - 4, Wd, 1);
    x.fillStyle = '#34483f'; x.fillRect(0, yP, Wd, Hd - yP);                // the plinth
    speckle(x, Wd, Hd - yP, r, 600, '20,26,22', 0.1, 0.3, 1, 2);
    for (let i = 0; i < 600; i++) { x.fillStyle = `rgba(20,26,22,${(0.1 + r() * 0.2).toFixed(3)})`; x.fillRect(r() * Wd, yP + r() * (Hd - yP), 2, 2); }
    const t = done(THREE, c, true); t.wrapT = THREE.ClampToEdgeWrapping;
    return t;
  }

  /* the ceiling: painted fibre-cement boards on battens, 60 cm square, yellowed; the sheet is 1.2 m */
  function makeCeilBoards(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4421);
    x.fillStyle = '#e2dac4'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 24; i++) blobWrapped(x, S, r() * S, r() * S, 10 + r() * 40, r() < 0.5 ? 'rgba(200,186,150,0.16)' : 'rgba(246,242,230,0.2)');
    speckle(x, S, S, r, 900, '120,104,70', 0.04, 0.1);
    x.fillStyle = '#b9ad8c';
    for (const p of [0, S / 2, S]) { x.fillRect(p - 5, 0, 10, S); x.fillRect(0, p - 5, S, 10); }
    x.fillStyle = 'rgba(255,250,236,0.4)';
    for (const p of [0, S / 2, S]) { x.fillRect(p - 5, 0, 2, S); x.fillRect(0, p - 5, S, 2); }
    x.fillStyle = 'rgba(70,60,40,0.55)';
    for (const p of [0, S / 2]) for (let k = 16; k < S; k += 32) { x.fillRect(p - 1, k, 2, 2); x.fillRect(k, p - 1, 2, 2); }
    return done(THREE, c, true);
  }

  /* oiled teak boards, old and dark, the planks running along u; for the platform, the table, the door */
  function makePlanks(THREE, cnv, seed, base = [92, 58, 34]) {
    const S = 256, [c, x] = cnv(S), r = rng(seed), N = 4, Ph = S / N;
    for (let k = 0; k < N; k++) {
      const d = (r() - 0.5) * 22, col = base.map(v => Math.max(0, Math.min(255, Math.round(v + d))));
      x.fillStyle = `rgb(${col.join(',')})`; x.fillRect(0, k * Ph, S, Ph);
      for (let i = 0; i < 34; i++) {
        const y0 = k * Ph + 3 + r() * (Ph - 6), dark = r() < 0.6;
        x.strokeStyle = dark ? `rgba(30,16,6,${(0.12 + r() * 0.22).toFixed(3)})` : `rgba(170,120,80,${(0.08 + r() * 0.14).toFixed(3)})`;
        x.lineWidth = 0.7 + r() * 1.6; x.beginPath(); x.moveTo(-4, y0);
        for (let px = 0; px <= S + 8; px += 32) x.lineTo(px, y0 + Math.sin(px * 0.021 + i) * 2.2 + (r() - 0.5) * 1.4);
        x.stroke();
      }
      if (r() < 0.6) {                                                         // a knot
        const kx = r() * S, ky = k * Ph + Ph * (0.3 + r() * 0.4);
        for (let q = 5; q > 0; q--) { x.strokeStyle = `rgba(36,18,8,${0.1 + q * 0.05})`; x.lineWidth = 1; x.beginPath(); x.ellipse(kx, ky, q * 3.4, q * 1.4, 0, 0, Math.PI * 2); x.stroke(); }
      }
      x.fillStyle = 'rgba(16,8,2,0.85)'; x.fillRect(0, k * Ph, S, 2);            // the joint
      x.fillStyle = 'rgba(190,140,96,0.18)'; x.fillRect(0, k * Ph + 2, S, 1);
    }
    speckle(x, S, S, r, 700, '20,10,4', 0.08, 0.2, 1, 2);
    return done(THREE, c, true);
  }

  /* the client's mat: a sueah of woven reed, natural with dyed bands — a red border, green stripes, a red lozenge */
  function makeReedMat(THREE, cnv, seed) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    const col = (i, j) => {
      const b = Math.min(i, j, S / 4 - 1 - i, S / 4 - 1 - j);                 // distance from the edge, in strands
      const ci = Math.abs(i - S / 8 + 0.5), cj = Math.abs(j - S / 8 + 0.5);
      if (b < 3) return [150, 44, 34];
      if (b >= 5 && b < 7) return [62, 98, 70];
      if (ci + cj < 8 && ci + cj > 5) return [150, 44, 34];
      return [200, 178, 120];
    };
    for (let j = 0; j < S / 4; j++) for (let i = 0; i < S / 4; i++) {
      const base = col(i, j), over = ((i >> 1) + j) % 2 === 0, d = over ? 14 : -18;
      x.fillStyle = `rgb(${base.map(v => Math.max(0, Math.min(255, v + d + (r() - 0.5) * 10))).join(',')})`;
      x.fillRect(i * 4, j * 4, 4, 4);
      x.fillStyle = over ? 'rgba(255,240,200,0.18)' : 'rgba(40,24,8,0.22)';
      if (over) x.fillRect(i * 4, j * 4, 4, 1); else x.fillRect(i * 4, j * 4 + 3, 4, 1);
    }
    speckle(x, S, S, r, 500, '60,40,20', 0.06, 0.16);
    return done(THREE, c, false);
  }

  /* a pseudo-Khom letter for a yant — a loop, a hook and a tail, varied by the stream; the look of the script, not words */
  function yantGlyph(x, cx, cy, s, r) {
    x.beginPath(); x.arc(cx - s * 0.22, cy + s * 0.16, s * 0.15, 0, Math.PI * 2); x.stroke();
    x.beginPath(); x.moveTo(cx - s * 0.08, cy + s * 0.16);
    x.bezierCurveTo(cx - s * 0.02, cy - s * (0.3 + r() * 0.2), cx + s * 0.3, cy - s * 0.3, cx + s * 0.26, cy + s * (0.1 + r() * 0.2));
    x.stroke();
    if (r() < 0.6) { x.beginPath(); x.moveTo(cx + s * 0.26, cy + s * 0.2); x.quadraticCurveTo(cx + s * 0.36, cy + s * 0.42, cx + s * 0.12, cy + s * 0.38); x.stroke(); }
    if (r() < 0.5) { x.beginPath(); x.arc(cx + s * 0.1, cy - s * 0.36, s * 0.07, 0, Math.PI * 2); x.stroke(); }
  }
  function unalome(x, cx, top, bottom, s) {
    x.beginPath();
    for (let a = 0; a < Math.PI * 4.2; a += 0.2) { const rr = s * 0.04 + a * s * 0.025; x.lineTo(cx + Math.cos(a) * rr, bottom - s * 0.25 + Math.sin(a) * rr * 0.8); }
    x.stroke();
    x.beginPath(); x.moveTo(cx, bottom - s * 0.25);
    let y = bottom - s * 0.45, side = 1;
    while (y > top + s * 0.25) { x.lineTo(cx + side * s * 0.12, y); y -= s * 0.16; side = -side; }
    x.lineTo(cx, top + s * 0.12); x.stroke();
    x.beginPath(); x.arc(cx, top + s * 0.05, s * 0.035, 0, Math.PI * 2); x.fill();
  }
  /* the yant cloths on the master's wall (pha yant): red ink on yellowed cotton, a frame, a grid or a wheel of letters,
     the unalome over them — two of this room's own designs */
  function makeYantCloth(THREE, cnv, kind) {
    const W = 256, Hh = 340, [c, x] = sized(cnv, W, Hh), r = rng(kind === 'wheel' ? 4433 : 4431);
    x.fillStyle = '#eee3cb'; x.fillRect(0, 0, W, Hh);
    for (let i = 0; i < 26; i++) { const px = r() * W, py = r() * Hh, rr = 10 + r() * 50, g = x.createRadialGradient(px, py, 0, px, py, rr); g.addColorStop(0, 'rgba(196,164,108,0.16)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - rr, py - rr, rr * 2, rr * 2); }
    speckle(x, W, Hh, r, 900, '150,120,70', 0.05, 0.12);
    const ink = 'rgba(158,22,26,0.92)';
    x.strokeStyle = ink; x.fillStyle = ink; x.lineCap = 'round'; x.lineJoin = 'round';
    x.lineWidth = 3; x.strokeRect(12, 12, W - 24, Hh - 24); x.lineWidth = 1.2; x.strokeRect(18, 18, W - 36, Hh - 36);
    x.lineWidth = 1.6;
    if (kind === 'wheel') {
      const cx = W / 2, cy = 188;
      unalome(x, cx, 26, 96, 70);
      for (const rr of [92, 70, 30]) { x.beginPath(); x.arc(cx, cy, rr, 0, Math.PI * 2); x.stroke(); }
      for (let k = 0; k < 8; k++) {
        const a = k / 8 * Math.PI * 2;
        x.beginPath(); x.moveTo(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30); x.lineTo(cx + Math.cos(a) * 70, cy + Math.sin(a) * 70); x.stroke();
        const am = a + Math.PI / 8;
        yantGlyph(x, cx + Math.cos(am) * 50, cy + Math.sin(am) * 50, 15, r);
        yantGlyph(x, cx + Math.cos(am) * 81, cy + Math.sin(am) * 81, 12, r);
      }
      yantGlyph(x, cx, cy, 22, r);
      for (let k = 0; k < 6; k++) yantGlyph(x, 40 + k * 35, 304, 14, r);
    } else {
      unalome(x, W / 2, 24, 92, 66);
      const gx = 40, gy = 106, cs = 58;
      for (let k = 0; k <= 3; k++) { x.beginPath(); x.moveTo(gx + k * cs, gy); x.lineTo(gx + k * cs, gy + 3 * cs); x.stroke(); x.beginPath(); x.moveTo(gx, gy + k * cs); x.lineTo(gx + 3 * cs, gy + k * cs); x.stroke(); }
      x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + 3 * cs, gy + 3 * cs); x.moveTo(gx + 3 * cs, gy); x.lineTo(gx, gy + 3 * cs); x.stroke();
      for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) yantGlyph(x, gx + cs * (i + 0.5), gy + cs * (j + 0.5) + (i === j || i + j === 2 ? 10 : 0), 17, r);
      for (let k = 0; k < 6; k++) yantGlyph(x, 40 + k * 35, 300, 14, r);
    }
    return done(THREE, c, false);
  }

  /* a provincial gold shop's calendar — the shop's name and 金 on red and gold, a golden chedi at sunset, the month:
     the kind of calendar every shop in the town gives away in December */
  function makeGoldCalendar(THREE, cnv) {
    const W = 256, Hh = 420, [c, x] = sized(cnv, W, Hh), r = rng(4437);
    x.fillStyle = '#f2ecdc'; x.fillRect(0, 0, W, Hh);
    x.fillStyle = '#b0161c'; x.fillRect(0, 0, W, 128);
    x.strokeStyle = '#e4bd56'; x.lineWidth = 3; x.strokeRect(6, 6, W - 12, 116);
    x.fillStyle = '#e4bd56'; x.beginPath(); x.arc(44, 50, 28, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#b0161c'; x.font = 'bold 34px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('金', 44, 52);
    x.fillStyle = '#f4d670'; x.textAlign = 'left';
    x.font = `bold 21px ${THAI_FONT}`; x.fillText('ห้างทอง', 84, 36);
    x.font = `bold 25px ${THAI_FONT}`; x.fillText('สุขใจ', 84, 68);
    x.font = `13px ${THAI_FONT}`; x.fillText('ทองรูปพรรณ  ทองคำแท่ง', 16, 106);
    const g = x.createLinearGradient(0, 132, 0, 262); g.addColorStop(0, '#e98a3c'); g.addColorStop(0.6, '#f4c26a'); g.addColorStop(1, '#7a4a2a');
    x.fillStyle = g; x.fillRect(10, 132, W - 20, 130);
    x.fillStyle = '#5a3418'; x.fillRect(10, 238, W - 20, 24);
    x.fillStyle = '#c99a2e';                                                     // a chedi: a bell on a stepped base, rings, a spire
    x.fillRect(98, 228, 60, 10); x.fillRect(106, 220, 44, 8);
    x.beginPath(); x.moveTo(108, 220); x.quadraticCurveTo(108, 184, 128, 178); x.quadraticCurveTo(148, 184, 148, 220); x.closePath(); x.fill();
    for (let k = 0; k < 5; k++) x.fillRect(122 - k * 0.6 + k * 0.6, 170 - k * 6, 12 - k * 1.6, 4);
    x.beginPath(); x.moveTo(124, 142); x.lineTo(128, 112 + 30); x.lineTo(132, 148); x.lineTo(124, 148); x.fill();
    x.fillRect(127, 132, 2, 18);
    x.fillStyle = '#3a2a2a'; x.font = `bold 20px ${THAI_FONT}`; x.textAlign = 'center'; x.fillText('ตุลาคม', W / 2, 286);
    const days = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
    x.font = `11px ${THAI_FONT}`;
    for (let k = 0; k < 7; k++) { x.fillStyle = k === 0 ? '#b0161c' : '#3a2a2a'; x.fillText(days[k], 26 + k * 34, 308); }
    x.font = 'bold 13px sans-serif';
    let d = 1;
    for (let row = 0; row < 5; row++) for (let k = 0; k < 7; k++) {
      if (row === 0 && k < 3) continue;
      if (d > 31) break;
      x.fillStyle = k === 0 ? '#b0161c' : '#2a2a2a'; x.fillText(String(d++), 26 + k * 34, 328 + row * 20);
    }
    speckle(x, W, Hh, r, 400, '120,100,70', 0.04, 0.1);
    return done(THREE, c, false);
  }

  /* the pendulum clock's dial: cream, Roman hours, a brass ring printed round it */
  function makeClockDial(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#efe6cc'; x.beginPath(); x.arc(64, 64, 62, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#b08a3a'; x.lineWidth = 4; x.beginPath(); x.arc(64, 64, 60, 0, Math.PI * 2); x.stroke();
    x.fillStyle = '#2a241c'; x.font = 'bold 12px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const RN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    for (let h = 0; h < 12; h++) { const a = h / 12 * Math.PI * 2; x.fillText(RN[h], 64 + Math.sin(a) * 46, 64 - Math.cos(a) * 46); }
    x.strokeStyle = '#2a241c'; x.lineWidth = 1;
    for (let m = 0; m < 60; m++) { const a = m / 60 * Math.PI * 2, r0 = m % 5 ? 55 : 52; x.beginPath(); x.moveTo(64 + Math.sin(a) * r0, 64 - Math.cos(a) * r0); x.lineTo(64 + Math.sin(a) * 57, 64 - Math.cos(a) * 57); x.stroke(); }
    return done(THREE, c, false);
  }

  /* the storm through the louvres and the door: a dark violet sky in rolls, the paddies' tree line, two sugar palms and
     the compound's fence. Painted at half the brightness wanted, because the renderer's exposure lifts it (v8.9) */
  function makeStormView(THREE, cnv, seed, yard) {
    const W = 512, Hh = 320, [c, x] = sized(cnv, W, Hh), r = rng(seed);
    const g = x.createLinearGradient(0, 0, 0, Hh);
    g.addColorStop(0, '#1e2036'); g.addColorStop(0.5, '#3a3c56'); g.addColorStop(0.68, '#4c4e64'); g.addColorStop(0.7, '#2a2c34'); g.addColorStop(1, '#1a1a20');
    x.fillStyle = g; x.fillRect(0, 0, W, Hh);
    for (let i = 0; i < 40; i++) {                                              // the storm's rolls
      const px = r() * W, py = 20 + r() * 150, rw = 60 + r() * 140, rh = 14 + r() * 30;
      const gg = x.createRadialGradient(px, py, 0, px, py, rw); gg.addColorStop(0, r() < 0.5 ? 'rgba(14,14,28,0.35)' : 'rgba(90,92,120,0.22)'); gg.addColorStop(1, 'rgba(0,0,0,0)');
      x.save(); x.translate(px, py); x.scale(1, rh / rw); x.translate(-px, -py); x.fillStyle = gg; x.fillRect(px - rw, py - rw, rw * 2, rw * 2); x.restore();
    }
    x.fillStyle = '#16181c';                                                    // the tree line over the paddies
    x.beginPath(); x.moveTo(0, Hh);
    for (let px = 0; px <= W; px += 6) x.lineTo(px, 214 - Math.abs(Math.sin(px * 0.05 + seed)) * 10 - r() * 8 - (px % 90 < 30 ? 10 : 0));
    x.lineTo(W, Hh); x.closePath(); x.fill();
    const palm = (px, base, h) => {
      x.strokeStyle = '#121418'; x.lineWidth = 3; x.beginPath(); x.moveTo(px, base); x.quadraticCurveTo(px + 3, base - h * 0.5, px + 1, base - h); x.stroke();
      x.fillStyle = '#121418';
      for (let k = 0; k < 22; k++) { const a = -Math.PI * (0.05 + 0.9 * k / 21), rr = 14 + r() * 6; x.beginPath(); x.moveTo(px + 1, base - h); x.lineTo(px + 1 + Math.cos(a) * rr, base - h + Math.sin(a) * rr * 0.8); x.lineTo(px + 1 + Math.cos(a + 0.08) * rr * 0.9, base - h + Math.sin(a + 0.08) * rr * 0.7); x.fill(); }
      x.beginPath(); x.arc(px + 1, base - h, 6, 0, Math.PI * 2); x.fill();
    };
    palm(118 + r() * 30, 222, 92 + r() * 20); palm(380 + r() * 40, 218, 70 + r() * 20);
    if (yard) {                                                                 // the yard from the room's door: wet red earth, the sala's eave
      x.fillStyle = '#3a2620'; x.fillRect(0, 236, W, Hh - 236);
      for (let i = 0; i < 9; i++) { const px = r() * W, py = 250 + r() * 60, rw = 30 + r() * 70; x.fillStyle = 'rgba(70,74,96,0.55)'; x.beginPath(); x.ellipse(px, py, rw, rw * 0.12, 0, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = '#1a1412'; x.beginPath(); x.moveTo(300, 170); x.lineTo(W, 130); x.lineTo(W, 152); x.lineTo(320, 186); x.closePath(); x.fill();
      x.fillRect(338, 182, 7, 70); x.fillRect(470, 150, 7, 100);
    } else {
      x.strokeStyle = 'rgba(20,22,26,0.9)'; x.lineWidth = 1.2;                  // the fence: posts and two wires
      for (const yy of [246, 258]) { x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy + 4); x.stroke(); }
      x.fillStyle = '#16181c'; for (let px = 20; px < W; px += 64) x.fillRect(px, 236, 5, 40);
    }
    return done(THREE, c, false);
  }

  /* the curtain over the doorway into the house: an old maroon cotton printed with small white flowers */
  function makeCurtainPrint(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4443);
    x.fillStyle = '#6a1e24'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 30; i++) blobWrapped(x, S, r() * S, r() * S, 16 + r() * 40, r() < 0.5 ? 'rgba(140,60,60,0.18)' : 'rgba(30,8,10,0.2)');
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) {
      const px = (i + (j % 2) * 0.5) * S / 6 + (r() - 0.5) * 8, py = (j + 0.5) * S / 6 + (r() - 0.5) * 8;
      for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
        x.fillStyle = 'rgba(232,220,206,0.8)';
        for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2; x.beginPath(); x.ellipse(px + ox + Math.cos(a) * 4, py + oy + Math.sin(a) * 4, 3.2, 1.8, a, 0, Math.PI * 2); x.fill(); }
        x.fillStyle = 'rgba(214,170,70,0.9)'; x.beginPath(); x.arc(px + ox, py + oy, 1.6, 0, Math.PI * 2); x.fill();
      }
    }
    speckle(x, S, S, r, 700, '30,6,8', 0.06, 0.16);
    return done(THREE, c, true);
  }

  /* the back of an amulet cabinet: red velvet, rows of amulets in gold frames (a niche, a coin, a leaf, a tablet), each
     with its small white tag — the shapes of amulets at a glance, not any one amulet */
  function makeAmuletBoard(THREE, cnv, seed, plain) {
    const S = 512, [c, x] = cnv(S), r = rng(seed);
    x.fillStyle = '#6e1016'; x.fillRect(0, 0, S, S);
    speckle(x, S, S, r, 5000, '40,0,4', 0.08, 0.2, 1, 2);
    speckle(x, S, S, r, 2000, '160,40,48', 0.06, 0.14, 1, 2);
    /* (v24.36) PLAIN: the velvet alone, for the board whose amulets are the modelled phrai tablets pinned in front of it
       (its first cut had faint worn bands: the reviewer read them as a stripe behind the pieces) */
    if (plain) {
      return done(THREE, c, false);
    }
    const fills = ['#8a6a48', '#c9b896', '#5c4430', '#a08a62', '#7c5228', '#d8ccb0', '#4a3a2a'];
    const rows = 5, cols = 7, cw = S / cols, rh = S / rows;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const cx = (i + 0.5) * cw, cy = (j + 0.45) * rh, kind = Math.floor(r() * 4), fill = fills[Math.floor(r() * fills.length)];
      const w = cw * 0.52, h = rh * 0.62;
      const shape = () => {
        x.beginPath();
        if (kind === 0) { x.moveTo(cx - w / 2, cy + h / 2); x.lineTo(cx - w / 2, cy - h * 0.15); x.quadraticCurveTo(cx - w / 2, cy - h / 2, cx, cy - h / 2); x.quadraticCurveTo(cx + w / 2, cy - h / 2, cx + w / 2, cy - h * 0.15); x.lineTo(cx + w / 2, cy + h / 2); x.closePath(); }
        else if (kind === 1) x.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        else if (kind === 2) { x.moveTo(cx, cy - h / 2); x.quadraticCurveTo(cx + w * 0.55, cy, cx, cy + h / 2); x.quadraticCurveTo(cx - w * 0.55, cy, cx, cy - h / 2); }
        else x.rect(cx - w * 0.42, cy - h * 0.42, w * 0.84, h * 0.84);
      };
      x.fillStyle = 'rgba(0,0,0,0.35)'; x.save(); x.translate(2, 3); shape(); x.fill(); x.restore();
      shape(); x.fillStyle = fill; x.fill();
      x.lineWidth = 4; x.strokeStyle = '#d4ac48'; x.stroke();
      x.lineWidth = 1; x.strokeStyle = 'rgba(255,236,170,0.8)'; x.stroke();
      x.strokeStyle = 'rgba(0,0,0,0.35)'; x.lineWidth = 1.2;                   // the relief: a niche and a small dark heart
      x.beginPath(); x.arc(cx, cy - h * 0.02, w * 0.2, Math.PI, 0); x.lineTo(cx + w * 0.2, cy + h * 0.22); x.lineTo(cx - w * 0.2, cy + h * 0.22); x.closePath(); x.stroke();
      x.fillStyle = 'rgba(0,0,0,0.28)'; x.beginPath(); x.ellipse(cx, cy + h * 0.06, w * 0.08, h * 0.12, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#f2eee2'; x.fillRect(cx - 9, cy + h * 0.52, 18, 7);
      x.fillStyle = 'rgba(80,60,40,0.7)'; x.fillRect(cx - 6, cy + h * 0.52 + 3, 12, 1);
    }
    return done(THREE, c, false);
  }

  /* a wooden plaque over the doorway: red lacquer, a gold frame, gold letters — a shopkeeper's blessing, "money and gold
     pour in", which is what the people who come here come for */
  function makePlaque(THREE, cnv) {
    const W = 512, Hh = 128, [c, x] = sized(cnv, W, Hh), r = rng(4447);
    x.fillStyle = '#7c1414'; x.fillRect(0, 0, W, Hh);
    speckle(x, W, Hh, r, 1600, '30,0,0', 0.08, 0.2);
    x.strokeStyle = '#d6ae4a'; x.lineWidth = 6; x.strokeRect(8, 8, W - 16, Hh - 16);
    x.lineWidth = 2; x.strokeRect(18, 18, W - 36, Hh - 36);
    x.fillStyle = '#e8c45e'; x.font = `bold 50px ${THAI_FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('เงินทองไหลมาเทมา', W / 2, Hh / 2 + 4);
    return done(THREE, c, false);
  }

  /* painted light and air: a soft glow (tinted by its material, additive — never a lamp, v15.1), a flame, a puff of
     incense smoke, the rain running down outside glass, a damp stain */
  function makeGlow(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.55)'); g.addColorStop(0.6, 'rgba(255,255,255,0.14)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  function makeFlame(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 128);
    const g = x.createRadialGradient(32, 92, 2, 32, 80, 52);
    g.addColorStop(0, 'rgba(255,252,236,1)'); g.addColorStop(0.25, 'rgba(255,214,120,0.95)'); g.addColorStop(0.55, 'rgba(255,140,40,0.55)'); g.addColorStop(1, 'rgba(255,90,20,0)');
    x.fillStyle = g;
    x.beginPath(); x.moveTo(32, 6); x.bezierCurveTo(46, 50, 50, 84, 32, 118); x.bezierCurveTo(14, 84, 18, 50, 32, 6); x.fill();
    x.fillStyle = 'rgba(80,120,255,0.35)'; x.beginPath(); x.ellipse(32, 112, 7, 9, 0, 0, Math.PI * 2); x.fill();
    return done(THREE, c, false);
  }
  function makePuff(THREE, cnv) {
    const S = 64, [c, x] = cnv(S), r = rng(4451);
    for (let i = 0; i < 9; i++) {
      const px = 22 + r() * 20, py = 22 + r() * 20, rr = 10 + r() * 14, g = x.createRadialGradient(px, py, 0, px, py, rr);
      g.addColorStop(0, 'rgba(255,255,255,0.38)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    }
    return done(THREE, c, false);
  }
  function makeRainSheet(THREE, cnv, seed) {
    const [c, x] = sized(cnv, 128, 256), r = rng(seed);
    x.clearRect(0, 0, 128, 256); x.lineCap = 'round';
    for (let i = 0; i < 140; i++) {
      const px = r() * 128, py = r() * 256, l = 14 + r() * 30;
      x.strokeStyle = `rgba(210,220,240,${(0.12 + r() * 0.35).toFixed(3)})`; x.lineWidth = 0.6 + r() * 0.9;
      for (const oy of [-256, 0, 256]) { x.beginPath(); x.moveTo(px, py + oy); x.lineTo(px - l * 0.08, py + oy + l); x.stroke(); }
    }
    return done(THREE, c, true);
  }
  function makeStain(THREE, cnv, seed) {
    const S = 256, [c, x] = cnv(S), r = rng(seed);
    for (let k = 0; k < 5; k++) {
      x.strokeStyle = `rgba(120,90,50,${(0.12 + r() * 0.16).toFixed(3)})`; x.lineWidth = 2 + r() * 4;
      x.beginPath();
      for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.15) { const rr = (40 + k * 16) * (0.8 + r() * 0.3); x.lineTo(128 + Math.cos(a) * rr, 128 + Math.sin(a) * rr * 0.9); }
      x.stroke();
    }
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 120); g.addColorStop(0, 'rgba(110,84,50,0.24)'); g.addColorStop(1, 'rgba(110,84,50,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  /* the altar shelf's valance: red cloth with a scalloped gold hem */
  function makeValance(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 48);
    x.fillStyle = '#9a1a1e'; x.fillRect(0, 0, 256, 48);
    x.fillStyle = '#d8b04c'; x.fillRect(0, 0, 256, 6);
    for (let k = 0; k < 8; k++) { x.beginPath(); x.arc(16 + k * 32, 30, 16, 0, Math.PI); x.fillStyle = '#d8b04c'; x.fill(); x.beginPath(); x.arc(16 + k * 32, 30, 11, 0, Math.PI); x.fillStyle = '#9a1a1e'; x.fill(); }
    x.clearRect(0, 46, 256, 2);
    return done(THREE, c, false);
  }

