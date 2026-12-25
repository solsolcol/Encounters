  /* ============================================================ WORLD Y's SURFACES
     Drawn on canvases (CSP-safe, nothing downloaded): the Yin shop is old, stained and red; the corridor outside it
     an old mall's dead top floor. The words on its signs are world art, not the sheet's (the jetty sign's precedent,
     v14.5): a shop is called what its board says. */
  function yRng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function yDone(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function ySized(cnv, W, H) { const [c, x] = cnv(W); c.height = H; return [c, x]; }
  /* a blob drawn nine times, so a stain that crosses an edge comes back on the far side (a tile that wraps) */
  function yBlob(x, S, px, py, rad, col) {
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      const cx = px + ox, cy = py + oy;
      if (cx + rad < 0 || cy + rad < 0 || cx - rad > S || cy - rad > S) continue;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, rad); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g; x.fillRect(cx - rad, cy - rad, rad * 2, rad * 2);
    }
  }
  function yGrain(x, W, H, amt, r) {
    const img = x.getImageData(0, 0, W, H), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    x.putImageData(img, 0, 0);
  }
  /* Khom-style letters, as e3c1 draws them (v19.1): strokes in a 10 x 10 box, y down */
  const YKHOM = [
    'M2.3 7.6m-0.9 0a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0-1.8 0M3.2 7.6V3.6Q3.2 2.2 4.6 2.2Q6 2.2 6 3.6V8.4M6 3.6Q6 2.2 7.3 2.2Q8.6 2.2 8.6 3.6V8.2Q8.6 9.2 9.4 8.8',
    'M3 3.3m-0.9 0a0.9 0.9 0 1 1 1.8 0a0.9 0.9 0 1 1-1.8 0M2.1 3.6Q2.4 8.4 5.2 8.4Q8 8.4 8 5.2V2.4Q8 1.4 9 1.8',
    'M2.6 7.4m-0.8 0a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0-1.6 0M3.4 7.4V2.6M3.4 7.6Q5 9.2 6.6 7.4Q7.8 6 7.8 2.6V8.6',
    'M3.4 4.4m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0M2.6 4.6Q2.6 8.4 5.4 8.4Q8.2 8.4 8.2 5.4Q8.2 2 5.4 2Q3.6 2 3.4 3.6',
    'M2.8 3.2m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0M3.6 3.4Q3.4 5.2 2.6 5.6Q2.2 8.4 5.2 8.4Q8 8.4 8 5.4V2.2',
    'M2.4 2.6Q5 1.4 7.6 2.6Q4.6 3.6 4.4 5.4Q4.4 6.6 6 6.6Q7.4 6.8 6.6 8.6Q6 9.4 4.6 9',
    'M2.6 7.4m-0.8 0a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0-1.6 0M3.4 7.4V3.8Q3.4 2.2 5 2.2Q6.6 2.2 6.6 3.8V7.6Q6.6 8.6 7.6 8.4Q8.6 8.2 8.4 6.8Q8.2 6 7.6 6.4',
    'M5 3.6m-1 0a1 1 0 1 1 2 0a1 1 0 1 1-2 0M5 7.2m-1 0a1 1 0 1 1 2 0a1 1 0 1 1-2 0',
    'M2.2 6.2Q3.4 2.8 5.2 4.8Q6.4 6.4 7.4 3.6Q7.8 2.4 8.8 2.8',
    'M2.6 7.4m-0.8 0a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0-1.6 0M3.4 7.4V2.6M3.4 7.6Q5 9.2 6.6 7.4V2.4Q6.6 1.6 7.6 1.8L8.8 1.2',
    'M2.6 3.4m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0M3.4 3.4V7.4Q3.4 8.4 4.6 8Q6 7.4 6 5.6V7.6Q6 8.6 7.4 8.4Q8.4 8 8.4 2.4',
    'M2.4 2.4V7.2Q2.4 8.4 3.6 8L5 5.4L6.4 8Q7.6 8.4 7.6 7.2V2.4M7.6 2.4m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0',
    'M2.6 3m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0M3.4 3.2Q3.6 5 2.8 5.4Q2.4 8.4 4.2 8.4Q5.6 8.4 5.6 6.4V3.4Q5.6 2.2 7 2.2Q8.4 2.2 8.4 3.6V8.6',
    'M2.6 7.2m-0.8 0a0.8 0.8 0 1 0 1.6 0a0.8 0.8 0 1 0-1.6 0M3.4 7.2V3.8Q3.4 2.2 5.4 2.2Q7.6 2.2 7.6 4.4V8.4Q7.6 9.6 6.4 9.8',
    'M3 4Q3 2 5 2Q7.6 2 7.6 4.8Q7.6 8.4 5 8.4Q3 8.4 3 6.6Q3 5.6 4.2 5.6Q5.2 5.8 5 6.8',
    'M3.2 4.6m-0.8 0a0.8 0.8 0 1 1 1.6 0a0.8 0.8 0 1 1-1.6 0M4 4.6Q5.6 5 6.4 4Q7.8 2.4 7 1.8M6.4 4Q7.4 6.6 6.4 8.4Q5.6 9.2 4.4 8.6'
  ];
  let yKhomP = null;
  function yKhom(x, cx, cy, size, n, rot = 0) {
    if (!yKhomP) yKhomP = YKHOM.map(d => new Path2D(d));
    const j1 = ((Math.abs(n) * 37) % 11 - 5) / 5, j2 = ((Math.abs(n) * 53) % 7 - 3) / 3;
    const k = size / 10 * (1 + j2 * 0.07);
    x.save(); x.translate(cx, cy); x.rotate(rot + j1 * 0.09); x.scale(k, k); x.translate(-5, -5);
    x.lineWidth = 1.15; x.lineCap = 'round'; x.lineJoin = 'round';
    x.stroke(yKhomP[Math.abs(n) % YKHOM.length]);
    x.restore();
  }
  function yKhomRow(x, x0, x1, y, size, seed) {
    const n = Math.max(1, Math.floor((x1 - x0) / (size * 0.92))), step = (x1 - x0) / n;
    for (let i = 0; i < n; i++) yKhom(x, x0 + step * (i + 0.5), y, size, seed + i * 5);
  }
  /* an unalome: a curl at its root, switchbacks narrowing, then the straight line (e3c1's, v19.1) */
  function yUnalome(x, bx, by, h, w) {
    x.save(); x.translate(bx, by); x.scale(1, -1); x.lineCap = 'round'; x.lineJoin = 'round';
    const r0 = w * 0.32; x.beginPath();
    for (let i = 0; i <= 40; i++) { const t = i / 40, a = -Math.PI / 2 + t * Math.PI * 2 * 1.6, rr = r0 * (0.25 + 0.75 * t); const px = Math.cos(a) * rr, py = r0 + Math.sin(a) * rr; i ? x.lineTo(px, py) : x.moveTo(px, py); }
    let y = r0 * 2.1;
    for (let i = 0; i < 5; i++) { const a = (w / 2) * (1 - i / 6), dy = w * 0.36 * (1 - i * 0.08), sx = i % 2 ? -1 : 1;
      x.quadraticCurveTo(sx * a * 1.25, y + dy * 0.2, sx * a * 0.2, y + dy * 0.75); x.quadraticCurveTo(-sx * a * 0.6, y + dy * 0.95, 0, y + dy); y += dy; }
    x.lineTo(0, Math.max(y + w * 0.3, h)); x.stroke(); x.restore();
  }

  /* the floor: 300 mm glazed tiles in oxblood and brown, the glaze dulled where people walk (CP5a: a chip here and
     there, no cracks, the grout a working grey); one texture is 1.2 m */
  function makeYinFloor(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = yRng(41), n = 4, T = S / n;
    const tones = [[104, 50, 38], [92, 46, 34], [114, 60, 44], [84, 44, 34]];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const b = tones[(i * 3 + j * 5 + ((i + j) % 2) * 2) % tones.length], v = (r() - 0.5) * 14;
      x.fillStyle = `rgb(${b[0] + v | 0},${b[1] + v * 0.6 | 0},${b[2] + v * 0.5 | 0})`; x.fillRect(i * T, j * T, T, T);
      for (let k = 0; k < 70; k++) {
        x.fillStyle = `rgba(${r() < 0.55 ? '36,18,12' : '168,108,78'},${0.03 + r() * 0.06})`;
        x.beginPath(); x.ellipse(i * T + r() * T, j * T + r() * T, 2 + r() * 12, 2 + r() * 9, r() * 3, 0, Math.PI * 2); x.fill();
      }
      const g = x.createLinearGradient(i * T, j * T, i * T + T, j * T + T);
      g.addColorStop(0, 'rgba(255,214,190,0.06)'); g.addColorStop(0.45, 'rgba(255,214,190,0)'); g.addColorStop(1, 'rgba(0,0,0,0.08)');
      x.fillStyle = g; x.fillRect(i * T, j * T, T, T);
      // a chipped corner on the odd one
      if (r() < 0.08) { x.fillStyle = 'rgba(60,40,30,0.8)'; x.beginPath(); const cx = i * T + (r() < 0.5 ? 3 : T - 3), cy = j * T + (r() < 0.5 ? 3 : T - 3); x.moveTo(cx, cy); x.lineTo(cx + (cx > i * T + T / 2 ? -9 : 9), cy); x.lineTo(cx, cy + (cy > j * T + T / 2 ? -7 : 7)); x.fill(); }
    }
    x.fillStyle = '#4a3c34'; for (let k = 0; k <= n; k++) { x.fillRect(k * T - 2, 0, 4, S); x.fillRect(0, k * T - 2, S, 4); }
    yBlob(x, S, S * 0.72, S * 0.3, 140, 'rgba(26,14,10,0.07)');
    return yDone(THREE, c, true);
  }
  /* the plaster: a warm cream emulsion rolled over old plaster — the roller's soft unevenness, a fine grain, the
     odd small mark (CP5a: no damp, no cracks: "it doesn't have to be rundown"); one texture is 2.2 m */
  function makeYinPlaster(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = yRng(43);
    x.fillStyle = '#d6c8b0'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 46; i++) yBlob(x, S, r() * S, r() * S, 30 + r() * 110, `rgba(${r() < 0.5 ? '150,132,108' : '236,226,208'},${0.03 + r() * 0.05})`);
    // the roller's lanes: long soft vertical bands a shade apart
    for (let i = 0; i < 9; i++) { const px = r() * S, w = 40 + r() * 50, a = 0.015 + r() * 0.025;
      for (const ox of [-S, 0, S]) { x.fillStyle = `rgba(${r() < 0.5 ? '120,104,84' : '244,236,222'},${a})`; x.fillRect(px + ox, 0, w, S); } }
    yGrain(x, S, S, 8, r);
    // a few small marks: a nail hole, a scuff, a pencil tick — the wall of a shop that is used
    for (let i = 0; i < 5; i++) { const px = r() * S, py = r() * S;
      if (i < 2) { x.fillStyle = 'rgba(70,58,46,0.45)'; x.beginPath(); x.arc(px, py, 1.4, 0, Math.PI * 2); x.fill(); }
      else { x.strokeStyle = 'rgba(90,76,60,0.12)'; x.lineWidth = 2; x.beginPath(); x.moveTo(px, py); x.lineTo(px + 6 + r() * 14, py + (r() - 0.5) * 4); x.stroke(); } }
    return yDone(THREE, c, true);
  }
  /* old varnished wood: the grain along the board (u), periodic so it wraps */
  function makeYinWood(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = yRng(47), TAU = Math.PI * 2;
    x.fillStyle = '#9a6a48'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 170; i++) {
      const y0 = r() * S, a = 0.05 + r() * 0.13, dark = r() < 0.62, f1 = 1 + (i % 3), f2 = 3 + (i % 4), p1 = r() * TAU, p2 = r() * TAU;
      x.strokeStyle = dark ? `rgba(58,28,14,${a})` : `rgba(196,146,104,${a * 0.7})`; x.lineWidth = 1 + r() * 3;
      for (const oy of [-S, 0, S]) {
        x.beginPath();
        for (let px = 0; px <= S; px += 8) { const py = y0 + oy + Math.sin(px / S * TAU * f1 + p1) * 7 + Math.sin(px / S * TAU * f2 + p2) * 2.5; px ? x.lineTo(px, py) : x.moveTo(px, py); }
        x.stroke();
      }
    }
    for (let k = 0; k < 3; k++) { const kx = r() * S, ky = r() * S; for (let q = 6; q > 0; q--) { x.strokeStyle = `rgba(60,30,14,${0.08 + q * 0.02})`; x.lineWidth = 1.5; x.beginPath(); x.ellipse(kx, ky, q * 5, q * 2.2, 0, 0, Math.PI * 2); x.stroke(); } }
    yGrain(x, S, S, 10, r);
    return yDone(THREE, c, true);
  }
  /* the shop's ceiling: 600 mm mineral-fibre boards in a white T-bar grid, the boards' pinholes, a shade of age in a
     board or two (CP5a: no leak rings, no gaps); one texture is 2.4 m */
  function makeYinCeil(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = yRng(53), n = 4, T = S / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = 226 + (r() - 0.5) * 10 | 0; x.fillStyle = `rgb(${v},${v - 4},${v - 12})`; x.fillRect(i * T, j * T, T, T); }
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(110,100,84,${0.03 + r() * 0.07})`; x.fillRect(r() * S, r() * S, 1 + r() * 1.5, 1); }
    yBlob(x, S, T * 2.5, T * 0.5, 50, 'rgba(170,140,96,0.08)');
    x.fillStyle = '#d4d0c6'; for (let k = 0; k <= n; k++) { x.fillRect(k * T - 3, 0, 6, S); x.fillRect(0, k * T - 3, S, 6); }
    x.fillStyle = 'rgba(80,74,64,0.35)'; for (let k = 0; k <= n; k++) { x.fillRect(k * T + 3, 0, 1, S); x.fillRect(0, k * T + 3, S, 1); }
    return yDone(THREE, c, true);
  }
  /* old red cloth: a deep red weave, worn paler along its folds */
  function makeYinRedCloth(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = yRng(59);
    x.fillStyle = '#8c1a14'; x.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 2) { x.fillStyle = `rgba(0,0,0,${0.05 + r() * 0.05})`; x.fillRect(0, y, S, 1); }
    for (let xx = 0; xx < S; xx += 2) { x.fillStyle = `rgba(255,120,100,${0.02 + r() * 0.03})`; x.fillRect(xx, 0, 1, S); }
    for (let i = 0; i < 9; i++) { const px = r() * S; const g = x.createLinearGradient(px - 30, 0, px + 30, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.5, `rgba(${r() < 0.5 ? '255,140,120,0.08' : '20,0,0,0.16'})`); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - 30, 0, 60, S); }
    for (let i = 0; i < 30; i++) yBlob(x, S, r() * S, r() * S, 20 + r() * 50, `rgba(40,4,2,${0.04 + r() * 0.06})`);
    return yDone(THREE, c, true);
  }
  /* a cloth yant: black ink and red on unbleached cloth, its border red. seed 3 — the square of script cells under
     three unalomes; seed 7 — the round one, letters running round its rings */
  function makeYinYant(THREE, cnv, seed) {
    const [c, x] = ySized(cnv, 384, 512), r = yRng(seed * 97);
    x.fillStyle = '#e4d6b4'; x.fillRect(0, 0, 384, 512);
    for (let i = 0; i < 40; i++) yBlob(x, 384, r() * 384, r() * 512, 20 + r() * 60, `rgba(150,110,60,${0.05 + r() * 0.07})`);
    x.strokeStyle = '#a8241c'; x.lineWidth = 7; x.strokeRect(14, 14, 356, 484); x.lineWidth = 2; x.strokeRect(26, 26, 332, 460);
    x.strokeStyle = '#1c1410'; x.fillStyle = '#1c1410';
    if (seed % 2) {
      const cx = 192, top = 150, cell = 52, cols = 5, rows = 5, x0 = cx - cols * cell / 2;
      x.lineWidth = 2.4;
      for (let i = 0; i <= cols; i++) { x.beginPath(); x.moveTo(x0 + i * cell, top); x.lineTo(x0 + i * cell, top + rows * cell); x.stroke(); }
      for (let j = 0; j <= rows; j++) { x.beginPath(); x.moveTo(x0, top + j * cell); x.lineTo(x0 + cols * cell, top + j * cell); x.stroke(); }
      x.beginPath(); x.moveTo(x0, top); x.lineTo(x0 + cols * cell, top + rows * cell); x.moveTo(x0 + cols * cell, top); x.lineTo(x0, top + rows * cell); x.stroke();
      x.lineWidth = 1.6;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { x.lineWidth = 1.5; yKhom(x, x0 + (i + 0.5) * cell, top + (j + 0.5) * cell, cell * 0.62, seed * 11 + i * 3 + j * 7); }
      x.lineWidth = 3;
      for (const [ux, uh] of [[cx - 80, 70], [cx, 100], [cx + 80, 70]]) yUnalome(x, ux, top - 4, uh, 30);
      x.lineWidth = 1.6; yKhomRow(x, 50, 334, top + rows * cell + 34, 26, seed * 5); yKhomRow(x, 70, 314, top + rows * cell + 70, 24, seed * 9);
      x.lineWidth = 2; x.strokeStyle = '#a8241c'; x.beginPath(); x.arc(cx, 452, 16, 0, Math.PI * 2); x.stroke(); yKhom(x, cx, 452, 20, seed);
    } else {
      const cx = 192, cy = 280;
      x.lineWidth = 2.6;
      for (const R of [150, 116, 82]) { x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.stroke(); }
      x.lineWidth = 1.5;
      for (const [R0, n0, sz] of [[133, 24, 20], [99, 16, 18]]) for (let i = 0; i < n0; i++) { const a = i / n0 * Math.PI * 2; yKhom(x, cx + Math.cos(a) * R0, cy + Math.sin(a) * R0, sz, seed * 13 + i * 3, a + Math.PI / 2); }
      x.lineWidth = 2.2;
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; x.beginPath(); x.moveTo(cx + Math.cos(a) * 30, cy + Math.sin(a) * 30); x.quadraticCurveTo(cx + Math.cos(a + 0.4) * 70, cy + Math.sin(a + 0.4) * 70, cx + Math.cos(a) * 82, cy + Math.sin(a) * 82); x.quadraticCurveTo(cx + Math.cos(a - 0.4) * 70, cy + Math.sin(a - 0.4) * 70, cx + Math.cos(a) * 30, cy + Math.sin(a) * 30); x.stroke(); }
      x.strokeStyle = '#a8241c'; x.lineWidth = 2.4; x.beginPath(); x.arc(cx, cy, 26, 0, Math.PI * 2); x.stroke(); x.lineWidth = 1.6; yKhom(x, cx, cy, 30, seed * 3);
      x.strokeStyle = '#1c1410'; x.lineWidth = 3; yUnalome(x, cx, cy - 152, 100, 34);
      x.lineWidth = 1.6; yKhomRow(x, 50, 334, 466, 24, seed * 7);
    }
    // the gold leaf pressed on by the devout, and the cloth's age
    for (let i = 0; i < 4; i++) { x.fillStyle = `rgba(214,170,70,${0.5 + r() * 0.3})`; x.beginPath(); x.ellipse(100 + r() * 184, 140 + r() * 260, 8 + r() * 10, 6 + r() * 8, r() * 3, 0, Math.PI * 2); x.fill(); }
    yGrain(x, 384, 512, 18, r);
    return yDone(THREE, c, false);
  }
  /* the back room's curtain: an old floral print, maroon ground, cream and olive blooms, sun-faded */
  function makeYinCurtain(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = yRng(61);
    x.fillStyle = '#5a1e1c'; x.fillRect(0, 0, S, S);
    const bloom = (px, py, R) => {
      for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
        const cx = px + ox, cy = py + oy; if (cx + R * 2 < 0 || cy + R * 2 < 0 || cx - R * 2 > S || cy - R * 2 > S) continue;
        x.fillStyle = 'rgba(96,104,52,0.75)';
        for (let k = 0; k < 3; k++) { const a = r() * Math.PI * 2; x.beginPath(); x.ellipse(cx + Math.cos(a) * R * 1.3, cy + Math.sin(a) * R * 1.3, R * 0.75, R * 0.3, a, 0, Math.PI * 2); x.fill(); }
        for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; x.fillStyle = k % 2 ? 'rgba(228,206,170,0.92)' : 'rgba(206,176,140,0.92)'; x.beginPath(); x.ellipse(cx + Math.cos(a) * R * 0.55, cy + Math.sin(a) * R * 0.55, R * 0.55, R * 0.32, a, 0, Math.PI * 2); x.fill(); }
        x.fillStyle = 'rgba(170,96,40,0.9)'; x.beginPath(); x.arc(cx, cy, R * 0.22, 0, Math.PI * 2); x.fill();
      }
    };
    for (let i = 0; i < 7; i++) bloom(r() * S, r() * S, 26 + r() * 22);
    for (let i = 0; i < 18; i++) bloom(r() * S, r() * S, 8 + r() * 6);
    const g = x.createLinearGradient(0, 0, S, 0); g.addColorStop(0, 'rgba(255,230,200,0.10)'); g.addColorStop(0.5, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(255,230,200,0.10)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    yGrain(x, S, S, 16, r);
    return yDone(THREE, c, true);
  }
  /* old lace: a fine net, rows of small flowers, a scalloped hem (transparent between the threads); one texture is the
     panel — 2.5 mm a pixel, the net's mesh 2 cm */
  function makeYinLace(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = yRng(63);
    x.clearRect(0, 0, S, S);
    x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineWidth = 1;
    for (let i = -S; i < S * 2; i += 8) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + S, S); x.stroke(); x.beginPath(); x.moveTo(i, S); x.lineTo(i + S, 0); x.stroke(); }
    for (let row = 0; row < 5; row++) for (let i = 0; i < 9; i++) {
      const cx = 30 + i * 56 + (row % 2) * 28, cy = 70 + row * 84;
      x.fillStyle = 'rgba(255,255,255,0.85)';
      for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + row; x.beginPath(); x.ellipse(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6, 5.5, 3.6, a, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = 'rgba(0,0,0,1)'; x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(cx, cy, 2.2, 0, Math.PI * 2); x.fill(); x.globalCompositeOperation = 'source-over';
      x.strokeStyle = 'rgba(255,255,255,0.7)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(cx + 9, cy + 3); x.quadraticCurveTo(cx + 20, cy + 14, cx + 28, cy + 6); x.stroke();
    }
    x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 16; i++) { x.beginPath(); x.arc(16 + i * 32, S + 8, 18, 0, Math.PI * 2); x.fill(); }
    x.globalCompositeOperation = 'source-over';
    x.fillStyle = 'rgba(255,255,255,0.9)'; x.fillRect(0, 0, S, 7);
    for (let i = 0; i < 16; i++) { x.strokeStyle = 'rgba(255,255,255,0.8)'; x.lineWidth = 2; x.beginPath(); x.arc(16 + i * 32, S + 8, 20, Math.PI * 1.05, Math.PI * 1.95); x.stroke(); }
    return yDone(THREE, c, false);
  }
  /* a roller shutter: steel slats, rust running down from the lock and the guide rails */
  function makeYinShutter(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = yRng(67);
    for (let y = 0; y < S; y += 16) {
      const g = x.createLinearGradient(0, y, 0, y + 16);
      g.addColorStop(0, '#8e9498'); g.addColorStop(0.45, '#bcc1c4'); g.addColorStop(0.55, '#70767a'); g.addColorStop(1, '#4e5256');
      x.fillStyle = g; x.fillRect(0, y, S, 16);
    }
    for (let i = 0; i < 46; i++) { x.fillStyle = `rgba(116,60,26,${0.05 + r() * 0.14})`; x.fillRect(r() * S, r() * S, 2 + r() * 3, 12 + r() * 60); }
    for (let i = 0; i < 20; i++) yBlob(x, S, r() * S, r() * S, 10 + r() * 30, `rgba(40,36,30,${0.06 + r() * 0.08})`);
    return yDone(THREE, c, true);
  }
  /* the corridor's terrazzo, older and dirtier than chapter 3's: grey-cream, chips, a brass strip; one texture is 2.5 m */
  function makeYinTerrazzo(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = yRng(71);
    x.fillStyle = '#a69e90'; x.fillRect(0, 0, S, S);
    const cols = ['#8a8478', '#6e4a3a', '#4a4640', '#c8c0b2', '#9a9080', '#8a5a40'];
    for (let i = 0; i < 9000; i++) { x.fillStyle = cols[(r() * cols.length) | 0]; x.globalAlpha = 0.22 + r() * 0.4; const w = 0.6 + r() * 2.6, h = 0.6 + r() * 2.2; x.beginPath(); x.ellipse(r() * S, r() * S, w, h, r() * 3, 0, Math.PI * 2); x.fill(); }
    x.globalAlpha = 1;
    for (let i = 0; i < 16; i++) yBlob(x, S, r() * S, r() * S, 40 + r() * 100, `rgba(60,52,40,${0.05 + r() * 0.08})`);
    x.fillStyle = '#8c7244'; x.fillRect(0, 0, S, 3); x.fillRect(0, 0, 3, S);
    return yDone(THREE, c, true);
  }
  /* the corridor's T-bar ceiling: pale tiles, the odd one a shade off (CP5a: none missing); one texture is 2.4 m */
  function makeYinCeilC(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = yRng(73), n = 4, T = S / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = 212 + (r() - 0.5) * 12 | 0;
      x.fillStyle = `rgb(${v},${v - 3},${v - 9})`; x.fillRect(i * T, j * T, T, T);
      for (let k = 0; k < 160; k++) { x.fillStyle = `rgba(100,94,84,${0.04 + r() * 0.07})`; x.fillRect(i * T + r() * T, j * T + r() * T, 1 + r() * 2, 1); }
      if (r() < 0.1) yBlob(x, S, i * T + T / 2, j * T + T / 2, 34, 'rgba(150,120,80,0.10)');
    }
    x.fillStyle = '#9a968e'; for (let k = 0; k <= n; k++) { x.fillRect(k * T - 3, 0, 6, S); x.fillRect(0, k * T - 3, S, 6); }
    return yDone(THREE, c, true);
  }
  /* the words painted on her glass in old gold, read from the corridor: Thai, Chinese, English, half of it flaked */
  function makeYinGlassWords(THREE, cnv) {
    const [c, x] = ySized(cnv, 1024, 342), r = yRng(79);
    x.clearRect(0, 0, 1024, 342);
    const gold = x.createLinearGradient(0, 0, 0, 342); gold.addColorStop(0, '#e8c070'); gold.addColorStop(0.5, '#b88a36'); gold.addColorStop(1, '#8a6224');
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = gold;
    x.font = 'bold 82px sans-serif'; x.fillText('พระเครื่อง · ของเก่า', 512, 78);
    x.font = 'bold 62px serif'; x.fillText('佛 牌 · 古 物', 512, 178);
    x.font = 'bold 50px serif'; x.fillText('AMULETS · CURIOS', 512, 270);
    x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(0,0,0,${0.3 + r() * 0.4})`; x.beginPath(); x.ellipse(r() * 1024, r() * 342, 1 + r() * 4, 1 + r() * 2.5, r() * 3, 0, Math.PI * 2); x.fill(); }
    x.globalCompositeOperation = 'source-over';
    return yDone(THREE, c, false);
  }
  /* a tear-off day calendar, red at the top, its page a day long gone */
  function makeYinCalendar(THREE, cnv) {
    const [c, x] = ySized(cnv, 256, 384), r = yRng(83);
    x.fillStyle = '#f0e6d0'; x.fillRect(0, 0, 256, 384);
    x.fillStyle = '#b81c18'; x.fillRect(0, 0, 256, 92);
    x.fillStyle = '#ffe9a8'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 34px serif'; x.fillText('一九九八', 128, 34); x.font = 'bold 22px sans-serif'; x.fillText('戊寅年 · 1998', 128, 70);
    x.fillStyle = '#b81c18'; x.font = 'bold 150px serif'; x.fillText('15', 128, 196);
    x.fillStyle = '#2a201a'; x.font = 'bold 26px sans-serif'; x.fillText('七月 · JULY', 128, 290);
    x.font = '20px serif'; x.fillText('农历六月廿二', 128, 324); x.fillText('星期三', 128, 352);
    for (let i = 0; i < 20; i++) yBlob(x, 256, r() * 256, r() * 384, 16 + r() * 40, `rgba(140,110,60,${0.05 + r() * 0.08})`);
    x.strokeStyle = 'rgba(80,60,40,0.4)'; x.lineWidth = 2; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(0, 96 + k * 1.5); x.lineTo(256, 96 + k * 1.5); x.stroke(); }
    return yDone(THREE, c, false);
  }
  /* the cassette radio's face: a speaker grille, the tape window, the tuning strip, the counter */
  function makeYinRadio(THREE, cnv) {
    const [c, x] = ySized(cnv, 512, 228);
    x.fillStyle = '#2a2a2c'; x.fillRect(0, 0, 512, 228);
    x.fillStyle = '#121214'; x.beginPath(); x.arc(110, 120, 82, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#4a4a4e'; for (let i = -80; i <= 80; i += 9) for (let j = -80; j <= 80; j += 9) if (i * i + j * j < 78 * 78) { x.beginPath(); x.arc(110 + i, 120 + j, 2.2, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#b8bcc0'; x.fillRect(222, 22, 268, 40);
    x.fillStyle = '#202022'; x.font = '15px sans-serif'; x.textBaseline = 'middle';
    ['88', '92', '96', '100', '104', '108'].forEach((t, i) => x.fillText(t, 230 + i * 44, 34));
    x.fillStyle = '#c81c14'; x.fillRect(318, 24, 3, 36);
    x.fillStyle = '#18181a'; x.fillRect(240, 84, 236, 104);
    x.fillStyle = '#5a4430'; x.fillRect(262, 108, 192, 58);
    x.fillStyle = '#2c2420'; for (const cx of [312, 404]) { x.beginPath(); x.arc(cx, 137, 20, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#d8d0c0'; for (const cx of [312, 404]) { x.beginPath(); x.arc(cx, 137, 8, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#e8e0c8'; x.fillRect(300, 112, 116, 14); x.fillStyle = '#7a1a14'; x.font = 'bold 11px sans-serif'; x.fillText('ลูกทุ่ง · OLD SONGS', 306, 119);
    x.fillStyle = '#a8acb0'; x.font = 'bold 13px sans-serif'; x.fillText('STEREO RADIO CASSETTE', 240, 206);
    x.fillStyle = '#ff3a1a'; x.beginPath(); x.arc(470, 206, 4, 0, Math.PI * 2); x.fill();
    return yDone(THREE, c, false);
  }
  /* a candle flame: white at its root, gold, an orange skin, nothing at its tip */
  function makeYinFlame(THREE, cnv) {
    const [c, x] = ySized(cnv, 64, 128);
    x.clearRect(0, 0, 64, 128);
    x.save(); x.translate(32, 92); x.scale(1, 2.6);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 30); g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(0.25, 'rgba(255,226,140,0.95)'); g.addColorStop(0.55, 'rgba(255,140,40,0.55)'); g.addColorStop(1, 'rgba(255,90,10,0)');
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, 30, 0, Math.PI * 2); x.fill(); x.restore();
    const b = x.createRadialGradient(32, 110, 0, 32, 110, 10); b.addColorStop(0, 'rgba(120,150,255,0.6)'); b.addColorStop(1, 'rgba(120,150,255,0)');
    x.fillStyle = b; x.fillRect(16, 96, 32, 30);
    return yDone(THREE, c, false);
  }
  /* a soft curl of smoke */
  function makeYinSmoke(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = yRng(89);
    x.clearRect(0, 0, S, S);
    for (let i = 0; i < 14; i++) { const px = 64 + (r() - 0.5) * 40, py = 64 + (r() - 0.5) * 50, R = 14 + r() * 20; const g = x.createRadialGradient(px, py, 0, px, py, R); g.addColorStop(0, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(px - R, py - R, R * 2, R * 2); }
    return yDone(THREE, c, false);
  }
  /* painted light: a soft round glow, white (each plane's colour tints it) */
  function makeYinGlow(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,0.5)'); g.addColorStop(0.65, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return yDone(THREE, c, false);
  }
  /* the atrium's skylight: panes in a steel grid, an afternoon sky, a few leaves on the glass */
  function makeYinSkylight(THREE, cnv) {
    const [c, x] = ySized(cnv, 256, 384), r = yRng(97);
    const g = x.createLinearGradient(0, 0, 0, 384); g.addColorStop(0, '#d8e2ea'); g.addColorStop(1, '#b4c4d0');
    x.fillStyle = g; x.fillRect(0, 0, 256, 384);
    for (let i = 0; i < 10; i++) yBlob(x, 256, r() * 256, r() * 384, 14 + r() * 40, `rgba(90,84,72,${0.04 + r() * 0.06})`);
    for (let i = 0; i < 6; i++) { x.fillStyle = `rgba(${60 + r() * 40 | 0},${44 + r() * 20 | 0},${24},0.7)`; x.beginPath(); x.ellipse(r() * 256, r() * 384, 3 + r() * 5, 1.5 + r() * 2, r() * 3, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#3a3c3e'; for (const px of [0, 128]) x.fillRect(px - 3, 0, 6, 384); for (const py of [0, 128, 256]) x.fillRect(0, py - 3, 256, 6);
    return yDone(THREE, c, true);
  }
  /* the other shops' fascias, four boards down a 1024 x 512 sheet: their years in the paint, every letter there */
  function makeYinSigns(THREE, cnv) {
    const [c, x] = ySized(cnv, 1024, 512), r = yRng(101);
    const boards = [['好运裁缝', 'LUCKY TAILOR & ALTERATIONS', '#1e3a6a', '#e8dcc0'], ['美景照相', 'MAY KING PHOTO STUDIO', '#e8e2d4', '#8a1a14'],
                    ['金禾旅游', 'GOLDEN HARVEST TRAVEL', '#7a1410', '#e8c060'], ['新发钟表', 'SIN HUAT WATCH & CLOCK', '#141414', '#d8b058']];
    x.textAlign = 'center'; x.textBaseline = 'middle';
    boards.forEach(([zh, en, bg, fg], i) => {
      const y = i * 128;
      x.fillStyle = bg; x.fillRect(0, y, 1024, 128);
      x.fillStyle = fg; x.font = 'bold 54px serif'; x.fillText(zh, 512, y + 46); x.font = 'bold 30px sans-serif'; x.fillText(en, 512, y + 98);
      // sun and years
      for (let k = 0; k < 40; k++) yBlob(x, 1024, r() * 1024, y + r() * 128, 10 + r() * 40, `rgba(${r() < 0.5 ? '255,250,240' : '30,24,20'},${0.06 + r() * 0.1})`);
      x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(0, y, 1024, 4); x.fillRect(0, y + 124, 1024, 4);
    });
    return yDone(THREE, c, false);
  }
  /* a TO LET notice, taped on the inside of the glass, years old */
  /* the Yin shop's own board: red lacquer, a gold rule, Thai over Chinese over English, one 4.9 x 0.52 m board */
  function makeYinFascia(THREE, cnv) {
    const [c, x] = ySized(cnv, 1024, 110), r = yRng(103);
    const g = x.createLinearGradient(0, 0, 0, 110); g.addColorStop(0, '#7a1a12'); g.addColorStop(1, '#561008');
    x.fillStyle = g; x.fillRect(0, 0, 1024, 110);
    for (let k = 0; k < 24; k++) yBlob(x, 1024, r() * 1024, r() * 110, 8 + r() * 26, `rgba(${r() < 0.5 ? '255,236,220' : '30,8,4'},${0.03 + r() * 0.05})`);
    const gold = x.createLinearGradient(0, 0, 0, 110); gold.addColorStop(0, '#f0cc78'); gold.addColorStop(0.55, '#c49440'); gold.addColorStop(1, '#94682a');
    x.strokeStyle = gold; x.lineWidth = 3; x.strokeRect(6, 6, 1012, 98); x.lineWidth = 1; x.strokeRect(12, 12, 1000, 86);
    x.fillStyle = gold; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 40px sans-serif'; x.fillText('เครื่องรางของขลัง', 300, 52);
    x.font = 'bold 34px serif'; x.fillText('灵 符 · 佛 牌', 690, 40);
    x.font = 'bold 18px sans-serif'; x.fillText('THAI AMULETS  ·  TALISMANS', 690, 78);
    return yDone(THREE, c, false);
  }
  function makeYinToLet(THREE, cnv) {
    const [c, x] = ySized(cnv, 256, 342), r = yRng(103);
    x.fillStyle = '#f0e8d4'; x.fillRect(0, 0, 256, 342);
    x.fillStyle = '#c41a14'; x.fillRect(12, 12, 232, 120);
    x.fillStyle = '#fff4e0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 66px sans-serif'; x.fillText('TO LET', 128, 74);
    x.fillStyle = '#1a1a1a'; x.font = 'bold 30px sans-serif'; x.fillText('招 租', 128, 168);
    // (CP10: no telephone number — a made-up one can belong to someone real; the management office instead)
    x.font = 'bold 22px sans-serif'; x.fillText('Unit #04-', 128, 214); x.font = 'bold 17px sans-serif'; x.fillText('Enquire: Mgmt Office L1', 128, 252);
    for (let i = 0; i < 24; i++) yBlob(x, 256, r() * 256, r() * 342, 14 + r() * 30, `rgba(150,120,70,${0.06 + r() * 0.1})`);
    x.fillStyle = 'rgba(230,226,200,0.7)'; x.fillRect(100, 0, 56, 14); x.fillRect(100, 330, 56, 12);
    return yDone(THREE, c, false);
  }
  /* the green EXIT box over the fire door (a sign's pictogram is a prop) */
  function makeYinExit(THREE, cnv) {
    const [c, x] = ySized(cnv, 256, 98);
    x.fillStyle = '#0a8a3a'; x.fillRect(0, 0, 256, 98);
    x.fillStyle = '#e8fff0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 50px sans-serif'; x.fillText('EXIT', 150, 42); x.font = 'bold 22px sans-serif'; x.fillText('出 口', 150, 80);
    x.fillStyle = '#e8fff0'; x.fillRect(20, 16, 50, 66); x.fillStyle = '#0a8a3a'; x.fillRect(28, 24, 34, 52);
    return yDone(THREE, c, false);
  }
  /* CP10: the atrium's two ends were open to nothing (the opening film's escalator rides up looking straight at the far
     one). These are what an old mall keeps there. A long cloth banner hung in the void, sun-faded red, letting the
     empty units — its words are world art and name nobody (1.5 x 5.25 m) */
  function makeYinLease(THREE, cnv) {
    const [c, x] = ySized(cnv, 256, 896), r = yRng(211);
    const g = x.createLinearGradient(0, 0, 0, 896); g.addColorStop(0, '#9a4a3e'); g.addColorStop(0.5, '#a8584a'); g.addColorStop(1, '#8c3e34');
    x.fillStyle = g; x.fillRect(0, 0, 256, 896);
    // the fold lines a cloth keeps from its box, and the sun on its upper half
    for (let y = 60; y < 896; y += 112) { const f = x.createLinearGradient(0, y - 10, 0, y + 10); f.addColorStop(0, 'rgba(0,0,0,0)'); f.addColorStop(0.5, 'rgba(40,10,6,0.22)'); f.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = f; x.fillRect(0, y - 10, 256, 20); }
    x.fillStyle = 'rgba(255,236,214,0.10)'; x.fillRect(0, 0, 256, 400);
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#f4e6cc';
    x.font = 'bold 96px serif'; ['旺', '铺', '招', '租'].forEach((ch, i) => x.fillText(ch, 128, 96 + i * 108));
    x.fillStyle = '#efe0c2'; x.font = 'bold 44px sans-serif'; ['UNITS', 'FOR', 'LEASE'].forEach((w, i) => x.fillText(w, 128, 560 + i * 52));
    x.fillStyle = 'rgba(244,230,204,0.85)'; x.fillRect(36, 720, 184, 3);
    x.font = 'bold 21px sans-serif'; x.fillText('ENQUIRE AT', 128, 752); x.fillText('MGMT OFFICE', 128, 780); x.fillText('LEVEL 1', 128, 808);
    // water marks and grime, the grommets at the top
    for (let i = 0; i < 26; i++) yBlob(x, 256, r() * 256, r() * 896, 14 + r() * 46, `rgba(${r() < 0.6 ? '60,28,20' : '230,214,190'},${0.05 + r() * 0.09})`);
    for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(70,40,26,${0.12 + r() * 0.1})`; x.fillRect(r() * 256, 300 + r() * 560, 2 + r() * 2, 30 + r() * 90); }
    for (const gx of [22, 234]) { x.fillStyle = '#6e6a60'; x.beginPath(); x.arc(gx, 16, 8, 0, Math.PI * 2); x.fill(); x.fillStyle = '#2a2622'; x.beginPath(); x.arc(gx, 16, 4, 0, Math.PI * 2); x.fill(); }
    yGrain(x, 256, 896, 14, r);
    return yDone(THREE, c, false);
  }
  /* an advertising lightbox, one of its tubes dead: a mall sale nobody took down, its reds gone to the cyan an old print
     fades to (4.8 x 1.8 m) */
  function makeYinSaleBox(THREE, cnv) {
    const [c, x] = ySized(cnv, 1024, 384), r = yRng(223);
    const g = x.createLinearGradient(0, 0, 1024, 384); g.addColorStop(0, '#cfe4e2'); g.addColorStop(1, '#b6d2d4');
    x.fillStyle = g; x.fillRect(0, 0, 1024, 384);
    // a few shopping bags, drawn plainly, in the faded colours
    [[120, 250, '#c9a6b8'], [210, 270, '#a8c0cc'], [300, 255, '#d4c49a']].forEach(([bx, by, col], i) => {
      x.fillStyle = col; x.fillRect(bx - 50, by - 80, 100, 120);
      x.strokeStyle = 'rgba(80,90,96,0.6)'; x.lineWidth = 5; x.beginPath(); x.arc(bx, by - 80, 26, Math.PI, 0); x.stroke();
      x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(bx - 50, by - 80, 14, 120);
    });
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#b07890'; x.font = 'bold 92px sans-serif'; x.fillText('MID-YEAR SALE', 690, 120);
    x.fillStyle = '#5c7a8c'; x.font = 'bold 64px sans-serif'; x.fillText('UP TO 70% OFF', 690, 214);
    x.fillStyle = '#7a8e96'; x.font = 'bold 38px serif'; x.fillText('年 中 大 减 价', 690, 290);
    x.font = 'bold 24px sans-serif'; x.fillText('ALL PARTICIPATING OUTLETS · LEVELS 1 – 4', 690, 340);
    // the dead tube: the left third in shadow, a soft edge; dead insects along the bottom of the box
    const d = x.createLinearGradient(0, 0, 420, 0); d.addColorStop(0, 'rgba(10,14,18,0.62)'); d.addColorStop(1, 'rgba(10,14,18,0)');
    x.fillStyle = d; x.fillRect(0, 0, 420, 384);
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(40,34,26,${0.4 + r() * 0.4})`; x.fillRect(r() * 1024, 368 + r() * 14, 2 + r() * 4, 2 + r() * 3); }
    for (let i = 0; i < 18; i++) yBlob(x, 1024, r() * 1024, r() * 384, 20 + r() * 60, `rgba(80,74,60,${0.04 + r() * 0.06})`);
    return yDone(THREE, c, false);
  }
  /* the store directory at the other end: a brown board with its letters pushed in, half its units blank (1.6 x 2.0 m) */
  function makeYinDirectory(THREE, cnv) {
    const [c, x] = ySized(cnv, 512, 640), r = yRng(227);
    x.fillStyle = '#3a2a20'; x.fillRect(0, 0, 512, 640);
    x.fillStyle = '#d8c69a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 34px sans-serif'; x.fillText('STORE DIRECTORY', 256, 40); x.font = 'bold 26px serif'; x.fillText('商 场 指 南', 256, 78);
    x.fillRect(30, 100, 452, 2);
    const names = ['', 'TAILOR', '', 'PHOTO STUDIO', '', '', 'TRAVEL', '', 'WATCH & CLOCK', '', 'BOOKS', '', '', 'TEXTILE', '', 'OPTICAL', '', ''];
    x.textAlign = 'left'; x.font = 'bold 15px monospace';
    for (let lv = 4; lv >= 1; lv--) {
      const y0 = 124 + (4 - lv) * 128;
      x.fillStyle = '#e8d8ae'; x.font = 'bold 22px sans-serif'; x.fillText('LEVEL ' + lv, 30, y0 + 10);
      x.font = 'bold 15px monospace';
      for (let i = 0; i < 6; i++) {
        const col = i % 2, row = i >> 1, tx = 30 + col * 236, ty = y0 + 38 + row * 28, nm = names[(lv * 5 + i) % names.length];
        x.fillStyle = '#c8b68a'; x.fillText('#0' + lv + '-' + String(10 + i * 3), tx, ty);
        if (nm) x.fillText(nm, tx + 76, ty); else { x.fillStyle = 'rgba(200,182,138,0.18)'; x.fillRect(tx + 76, ty - 6, 120, 12); }
      }
    }
    for (let i = 0; i < 20; i++) yBlob(x, 512, r() * 512, r() * 640, 12 + r() * 40, `rgba(${r() < 0.5 ? '255,240,210' : '10,6,4'},${0.04 + r() * 0.06})`);
    yGrain(x, 512, 640, 10, r);
    return yDone(THREE, c, false);
  }
  /* the floor's number, painted big on the wall at the escalator's head, the way every mall marks its levels */
  function makeYinLevel(THREE, cnv) {
    const [c, x] = ySized(cnv, 256, 320), r = yRng(229);
    x.clearRect(0, 0, 256, 320);
    x.fillStyle = 'rgba(122,26,20,0.88)'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 230px sans-serif'; x.fillText('4', 128, 128);
    x.font = 'bold 40px sans-serif'; x.fillText('LEVEL', 128, 262); x.font = 'bold 30px serif'; x.fillText('四 楼', 128, 300);
    // the paint worn back to the wall in places
    x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(0,0,0,${0.2 + r() * 0.5})`; x.fillRect(r() * 256, r() * 320, 2 + r() * 10, 1 + r() * 3); }
    x.globalCompositeOperation = 'source-over';
    return yDone(THREE, c, false);
  }
  /* an escalator step's tread: grooved aluminium running the way it travels, a yellow nose, yellow at both sides (the
     box's +y face: u along the run, 0.4 m; v across, 1.0 m) */
  function makeYinTread(THREE, cnv) {
    const [c, x] = ySized(cnv, 128, 256);
    x.fillStyle = '#5a5e62'; x.fillRect(0, 0, 128, 256);
    for (let y = 0; y < 256; y += 6) { x.fillStyle = '#7e8286'; x.fillRect(0, y, 128, 2); x.fillStyle = '#34373a'; x.fillRect(0, y + 3, 128, 2); }
    x.fillStyle = '#d8b228'; x.fillRect(0, 0, 16, 256); x.fillRect(0, 0, 128, 9); x.fillRect(0, 247, 128, 9);
    x.fillStyle = 'rgba(60,50,10,0.35)'; for (let y = 0; y < 256; y += 6) x.fillRect(0, y + 3, 16, 2);
    return yDone(THREE, c, false);
  }
  /* its riser: the cleated face, ribs running up it (the box's −x face: u across, v up) */
  function makeYinRiser(THREE, cnv) {
    const [c, x] = ySized(cnv, 256, 64);
    x.fillStyle = '#2c2f32'; x.fillRect(0, 0, 256, 64);
    for (let u = 0; u < 256; u += 4) { x.fillStyle = '#4c5054'; x.fillRect(u, 0, 2, 64); }
    x.fillStyle = '#c8a424'; x.fillRect(0, 0, 6, 64); x.fillRect(250, 0, 6, 64);
    return yDone(THREE, c, false);
  }
  /* the hose reel's label, and the staircase door's sign, white on red and black on white */
  function makeYinHoseSign(THREE, cnv) {
    const [c, x] = ySized(cnv, 256, 128);
    x.fillStyle = '#b81c14'; x.fillRect(0, 0, 256, 64); x.fillStyle = '#f4f0e8'; x.fillRect(0, 64, 256, 64);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#ffffff'; x.font = 'bold 30px sans-serif'; x.fillText('FIRE HOSE REEL', 128, 32);
    x.fillStyle = '#1a1a1a'; x.font = 'bold 30px sans-serif'; x.fillText('STAIRCASE  楼梯', 128, 96);
    return yDone(THREE, c, false);
  }
  /* a bottle's label: yellowed paper, a red rule, two lines of script */
  function makeYinLabel(THREE, cnv) {
    const [c, x] = ySized(cnv, 128, 152), r = yRng(107);
    x.fillStyle = '#e6d6a6'; x.fillRect(0, 0, 128, 152);
    x.strokeStyle = '#a81c14'; x.lineWidth = 6; x.strokeRect(6, 6, 116, 140);
    x.strokeStyle = '#7a120c'; x.lineWidth = 1.6; yKhomRow(x, 14, 114, 52, 24, 3); yKhomRow(x, 18, 110, 98, 22, 11);
    for (let i = 0; i < 8; i++) yBlob(x, 128, r() * 128, r() * 152, 10 + r() * 20, `rgba(120,80,30,${0.08 + r() * 0.1})`);
    return yDone(THREE, c, false);
  }
  /* the barrier across the escalator's landing: black and yellow */
  function makeYinHazard(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#e8b818'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#141414';
    for (let i = -S; i < S * 2; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 16, 0); x.lineTo(i + 16 - S, S); x.lineTo(i - S, S); x.closePath(); x.fill(); }
    return yDone(THREE, c, true);
  }

