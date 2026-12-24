  /* ======================================================== WORLD M's SURFACES (CP5)
     Chapter 4's temple's drawn sheets, copied by their own code with the helpers they use (its World Y's yRng, yDone,
     ySized and yBlob, and its painted flame, smoke and glow) — a chapter imports nothing. */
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
  function makeMSky(THREE, cnv) {
    const W = 2048, H = 1024, [c, x] = ySized(cnv, W, H), r = yRng(211);
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0.00, '#131a38'); g.addColorStop(0.16, '#232c5a'); g.addColorStop(0.28, '#433f74'); g.addColorStop(0.36, '#7a5a80');
    g.addColorStop(0.42, '#b86e7c'); g.addColorStop(0.465, '#e48c6a'); g.addColorStop(0.495, '#f4ad74'); g.addColorStop(0.50, '#e89a6a');
    g.addColorStop(0.53, '#6e4a46'); g.addColorStop(0.62, '#33262a'); g.addColorStop(1.0, '#171214');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const SU = 0.857 * W, SV = (90 - 5) / 180 * H;
    // the sun's half of the sky warmer and brighter, the far half cooler: soft washes drawn twice across the seam
    const wash = (cx, cy, rx, ry, col) => { for (const ox of [-W, 0, W]) { x.save(); x.translate(cx + ox, cy); x.scale(1, ry / rx);
      const rg = x.createRadialGradient(0, 0, 0, 0, 0, rx); rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = rg; x.fillRect(-rx, -rx, rx * 2, rx * 2); x.restore(); } };
    wash(SU, SV, W * 0.42, H * 0.30, 'rgba(255,170,90,0.55)');
    wash(SU, SV, W * 0.16, H * 0.12, 'rgba(255,214,150,0.75)');
    wash(SU - W / 2, H * 0.40, W * 0.40, H * 0.22, 'rgba(70,72,130,0.45)');
    // long clouds in the band above the horizon, each lit from below by the sun's distance round the sky
    for (let i = 0; i < 70; i++) {
      const cy = H * (0.30 + r() * 0.17), cx = r() * W, len = W * (0.05 + r() * 0.16), th = 4 + r() * 11;
      let du = Math.abs(cx - SU); du = Math.min(du, W - du) / (W / 2);               // 0 at the sun, 1 opposite
      const near = Math.max(0, 1 - du * 1.6), lift = (cy - H * 0.30) / (H * 0.17);
      const body = `rgba(${Math.round(70 + 60 * near)},${Math.round(52 + 30 * near)},${Math.round(78 - 10 * near)},${0.45 + 0.3 * r()})`;
      const lit = `rgba(255,${Math.round(150 + 70 * near)},${Math.round(110 + 40 * near)},${(0.25 + 0.55 * near) * (0.6 + 0.4 * lift)})`;
      for (const ox of [-W, 0, W]) {
        x.fillStyle = body; x.beginPath(); x.ellipse(cx + ox, cy, len / 2, th, 0, 0, Math.PI * 2); x.fill();
        x.fillStyle = lit; x.beginPath(); x.ellipse(cx + ox, cy + th * 0.55, len / 2 * 0.92, th * 0.42, 0, 0, Math.PI * 2); x.fill();
      }
    }
    // the sun itself, just over the line, and its bloom
    const sg = x.createRadialGradient(SU, SV, 0, SU, SV, 60); sg.addColorStop(0, 'rgba(255,248,226,1)'); sg.addColorStop(0.12, 'rgba(255,236,190,1)'); sg.addColorStop(0.35, 'rgba(255,190,120,0.5)'); sg.addColorStop(1, 'rgba(255,160,90,0)');
    x.fillStyle = sg; x.fillRect(SU - 60, SV - 60, 120, 120);
    // the first stars on the far, dark side
    for (let i = 0; i < 120; i++) { const sx = (SU - W / 2 + (r() - 0.5) * W * 0.7 + W) % W, sy = r() * H * 0.24;
      x.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.5})`; x.fillRect(sx, sy, 1.4, 1.4); }
    return yDone(THREE, c, false);
  }
  /* (v24.7) ending D's morning under the oak: the sun just up in the EAST, where TEMPLE_MORN's key light comes from (u 0.43
     on the dome, 18 degrees up), the sky clear and pale overhead, a band of mist along the line all the way round, thin
     high cloud catching the gold. Painted darker than it reads: the renderer's ACES at 1.42 lifts it (v8.9's law). The
     hall's dome is chapter 4's sunset, and stays its */
  function makeMSkyMorn(THREE, cnv) {
    const W = 2048, H = 1024, [c, x] = ySized(cnv, W, H), r = yRng(331);
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0.00, '#3e5a8c'); g.addColorStop(0.18, '#5a77a2'); g.addColorStop(0.33, '#8098b8'); g.addColorStop(0.42, '#a8b2bc');
    g.addColorStop(0.47, '#c4c0b6'); g.addColorStop(0.50, '#beb8ac'); g.addColorStop(0.53, '#7c7c6e'); g.addColorStop(0.62, '#4e5046'); g.addColorStop(1.0, '#2e3028');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const SU = 0.43 * W, SV = (90 - 18) / 180 * H;
    const wash = (cx, cy, rx, ry, col) => { for (const ox of [-W, 0, W]) { x.save(); x.translate(cx + ox, cy); x.scale(1, ry / rx);
      const rg = x.createRadialGradient(0, 0, 0, 0, 0, rx); rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = rg; x.fillRect(-rx, -rx, rx * 2, rx * 2); x.restore(); } };
    wash(SU, SV, W * 0.40, H * 0.34, 'rgba(232,186,128,0.50)');      // the sun's half of the sky warmer
    wash(SU, SV, W * 0.12, H * 0.10, 'rgba(240,214,170,0.75)');
    wash(SU - W / 2, H * 0.36, W * 0.38, H * 0.20, 'rgba(110,135,175,0.35)');   // the far side still cool
    // the mist lying along the line, all the way round
    { const mg = x.createLinearGradient(0, H * 0.42, 0, H * 0.57); mg.addColorStop(0, 'rgba(200,198,190,0)'); mg.addColorStop(0.5, 'rgba(206,204,196,0.85)'); mg.addColorStop(1, 'rgba(180,182,172,0)');
      x.fillStyle = mg; x.fillRect(0, H * 0.42, W, H * 0.15); }
    // thin high cloud, lit on the sun's side — soft streaks, each a few blurred puffs (by photograph: solid ellipses read as
    // brush strokes laid on the sky)
    for (let i = 0; i < 40; i++) {
      const cy = H * (0.14 + r() * 0.24), cx = r() * W, len = W * (0.04 + r() * 0.10), th = 4 + r() * 8;
      let du = Math.abs(cx - SU); du = Math.min(du, W - du) / (W / 2);
      const near = Math.max(0, 1 - du * 1.4), cr = Math.round(196 + 40 * near), cg = Math.round(200 + 16 * near), cb = Math.round(208 - 30 * near);
      const a = 0.08 + 0.10 * r();
      for (let k = 0; k < 5; k++) {
        const px = cx + (k - 2) * len * 0.2 + (r() - 0.5) * len * 0.1, py = cy + (r() - 0.5) * th, rr = th * (1.6 + r());
        for (const ox of [-W, 0, W]) { x.save(); x.translate(px + ox, py); x.scale(len / (4 * rr), 1);
          const rg = x.createRadialGradient(0, 0, 0, 0, 0, rr); rg.addColorStop(0, `rgba(${cr},${cg},${cb},${a.toFixed(3)})`); rg.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
          x.fillStyle = rg; x.fillRect(-rr, -rr, rr * 2, rr * 2); x.restore(); }
      }
    }
    // the sun, just over the trees, and its bloom
    const sg = x.createRadialGradient(SU, SV, 0, SU, SV, 70); sg.addColorStop(0, 'rgba(255,250,232,1)'); sg.addColorStop(0.14, 'rgba(250,236,200,1)'); sg.addColorStop(0.4, 'rgba(236,196,140,0.45)'); sg.addColorStop(1, 'rgba(230,180,120,0)');
    x.fillStyle = sg; x.fillRect(SU - 70, SV - 70, 140, 140);
    return yDone(THREE, c, false);
  }
  /* (v24.7) morning mist: a soft cloud of blobs, faded to nothing at every edge, so a plane of it — laid on the grass or
     hung between the trees — shows no rim */
  function makeMMist(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = yRng(337);
    x.clearRect(0, 0, S, S);
    for (let i = 0; i < 80; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * S * 0.30, px = S / 2 + Math.cos(a) * d, py = S / 2 + Math.sin(a) * d * 0.8, rad = 18 + r() * 44;
      const g = x.createRadialGradient(px, py, 0, px, py, rad); g.addColorStop(0, `rgba(255,255,255,${(0.07 + r() * 0.10).toFixed(3)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(px - rad, py - rad, rad * 2, rad * 2);
    }
    x.globalCompositeOperation = 'destination-in';
    const f = x.createRadialGradient(S / 2, S / 2, S * 0.18, S / 2, S / 2, S * 0.5); f.addColorStop(0, 'rgba(0,0,0,1)'); f.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = f; x.fillRect(0, 0, S, S); x.globalCompositeOperation = 'source-over';
    return yDone(THREE, c, false);
  }
  function makeMSlabs(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = yRng(223);
    x.fillStyle = '#5e5a54'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const v = 150 + r() * 26; x.fillStyle = `rgb(${v},${v - 6},${v - 14})`; x.fillRect(i * 128 + 2, j * 128 + 2, 124, 124); }
    for (let k = 0; k < 40; k++) yBlob(x, S, r() * S, r() * S, 6 + r() * 22, `rgba(${r() < 0.5 ? '70,62,52' : '210,204,190'},${0.05 + r() * 0.08})`);
    return yDone(THREE, c, true);
  }
  function makeMPlaster(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = yRng(227);
    x.fillStyle = '#ece6da'; x.fillRect(0, 0, S, S);
    for (let k = 0; k < 60; k++) yBlob(x, S, r() * S, r() * S, 8 + r() * 30, `rgba(${r() < 0.6 ? '200,188,170' : '255,252,246'},${0.06 + r() * 0.08})`);
    return yDone(THREE, c, true);
  }
  function makeMFloor(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = yRng(229);
    x.fillStyle = '#d8ccb8'; x.fillRect(0, 0, S, S);
    for (let k = 0; k < 30; k++) yBlob(x, S, r() * S, r() * S, 10 + r() * 34, `rgba(${r() < 0.5 ? '186,170,148' : '236,228,214'},${0.12 + r() * 0.12})`);
    x.strokeStyle = 'rgba(150,132,110,0.35)'; x.lineWidth = 1;
    for (let k = 0; k < 9; k++) { x.beginPath(); let px = r() * S, py = r() * S; x.moveTo(px, py); for (let s = 0; s < 6; s++) { px += (r() - 0.3) * 40; py += (r() - 0.5) * 30; x.lineTo(px, py); } x.stroke(); }
    x.fillStyle = 'rgba(110,92,72,0.55)'; x.fillRect(0, 0, S, 2); x.fillRect(0, 0, 2, S);
    return yDone(THREE, c, true);
  }
  function makeMTiles(THREE, cnv, a, b) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = a; x.fillRect(0, 0, S, S);
    x.translate(S, 0); x.rotate(Math.PI / 2);
    for (let row = 0; row < 8; row++) for (let i = 0; i < 8; i++) {
      const ox = (row % 2) * 16;
      x.fillStyle = b; x.beginPath(); x.arc(i * 32 + ox, row * 32 + 30, 16, 0, Math.PI); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.07)'; x.fillRect(i * 32 + ox - 14, row * 32 + 4, 28, 6);
    }
    return yDone(THREE, c, true);
  }
  function makeMEarth(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = yRng(233);
    x.fillStyle = '#4a3624'; x.fillRect(0, 0, S, S);
    for (let k = 0; k < 90; k++) yBlob(x, S, r() * S, r() * S, 4 + r() * 18, `rgba(${r() < 0.5 ? '30,20,12' : '110,86,60'},${0.12 + r() * 0.18})`);
    for (let k = 0; k < 160; k++) { x.fillStyle = `rgba(${150 + r() * 60},${130 + r() * 50},${100 + r() * 40},${0.3 + r() * 0.4})`; x.fillRect(r() * S, r() * S, 1 + r() * 2, 1 + r() * 2); }
    // fallen leaves on the earth
    for (let k = 0; k < 14; k++) { x.save(); x.translate(r() * S, r() * S); x.rotate(r() * 6); x.fillStyle = `rgba(${120 + r() * 60},${80 + r() * 40},${30},0.7)`;
      x.beginPath(); x.ellipse(0, 0, 9, 4, 0, 0, Math.PI * 2); x.fill(); x.restore(); }
    return yDone(THREE, c, true);
  }
  function makeMGrass(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = yRng(239);
    x.fillStyle = '#4e5c34'; x.fillRect(0, 0, S, S);
    for (let k = 0; k < 120; k++) yBlob(x, S, r() * S, r() * S, 6 + r() * 26, `rgba(${r() < 0.5 ? '64,80,40' : '96,104,58'},${0.15 + r() * 0.2})`);
    return yDone(THREE, c, true);
  }
  /* a window from inside at sunset: the sky going from gold to rose behind a lattice, a branch across it */
  function makeMWindow(THREE, cnv) {
    const [c, x] = ySized(cnv, 128, 212), r = yRng(241);
    const g = x.createLinearGradient(0, 0, 0, 212); g.addColorStop(0, '#d8869a'); g.addColorStop(0.55, '#ffb878'); g.addColorStop(1, '#ffd8a0');
    x.fillStyle = g; x.fillRect(0, 0, 128, 212);
    x.strokeStyle = 'rgba(40,24,20,0.85)'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(-10, 150); x.quadraticCurveTo(50, 120, 140, 136); x.stroke();
    for (let k = 0; k < 40; k++) { x.fillStyle = 'rgba(40,30,22,0.8)'; x.beginPath(); x.ellipse(r() * 140, 110 + r() * 50, 5, 2.5, r() * 3, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = 'rgba(60,30,18,0.92)';
    for (let i = 1; i < 4; i++) x.fillRect(i * 32 - 2, 0, 4, 212);
    for (let j = 1; j < 6; j++) x.fillRect(0, j * 35 - 2, 128, 4);
    return yDone(THREE, c, false);
  }
  /* the red board behind the Buddha and the monk: a gilt border and a lattice of four-petal flowers (Chad's v19.1 —
     no halo, no arch behind the image) */
  function makeMScreen(THREE, cnv) {
    const [c, x] = ySized(cnv, 512, 512);
    x.fillStyle = '#6e1008'; x.fillRect(0, 0, 512, 512);
    x.strokeStyle = '#d8a44a'; x.lineWidth = 10; x.strokeRect(14, 14, 484, 484); x.lineWidth = 3; x.strokeRect(32, 32, 448, 448);
    x.fillStyle = '#d8a44a';
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
      const cx = 56 + i * 50 + (j % 2) * 25, cy = 56 + j * 50; if (cx > 470) continue;
      for (let k = 0; k < 4; k++) { x.save(); x.translate(cx, cy); x.rotate(k * Math.PI / 2); x.beginPath(); x.ellipse(0, -7, 4, 7, 0, 0, Math.PI * 2); x.fill(); x.restore(); }
      x.beginPath(); x.arc(cx, cy, 2.5, 0, Math.PI * 2); x.fill();
    }
    return yDone(THREE, c, false);
  }
  /* the donation box's front: teak, a gilt rule, ตู้ทำบุญ (a merit box) over DONATION and 功德箱 */
  function makeMBoxFront(THREE, cnv) {
    const [c, x] = ySized(cnv, 512, 400), r = yRng(251);
    const g = x.createLinearGradient(0, 0, 0, 400); g.addColorStop(0, '#5a3218'); g.addColorStop(1, '#40220e'); x.fillStyle = g; x.fillRect(0, 0, 512, 400);
    for (let k = 0; k < 60; k++) { x.strokeStyle = `rgba(${r() < 0.5 ? '30,16,6' : '120,80,40'},0.25)`; x.beginPath(); const y = r() * 400; x.moveTo(0, y); x.bezierCurveTo(170, y + (r() - 0.5) * 20, 340, y + (r() - 0.5) * 20, 512, y); x.stroke(); }
    x.strokeStyle = '#d8a44a'; x.lineWidth = 8; x.strokeRect(14, 14, 484, 372);
    x.fillStyle = '#e8bf62'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 72px sans-serif'; x.fillText('ตู้ทำบุญ', 256, 130);
    x.font = 'bold 52px sans-serif'; x.fillText('DONATION', 256, 236);
    x.font = 'bold 46px serif'; x.fillText('功 德 箱', 256, 318);
    return yDone(THREE, c, false);
  }
  /* his envelope: plain white, and on it in his own hand, in pen, who it is for */
  function makeMEnvelope(THREE, cnv) {
    const [c, x] = ySized(cnv, 512, 286), r = yRng(257);
    x.fillStyle = '#f6f2e8'; x.fillRect(0, 0, 512, 286);
    for (let k = 0; k < 20; k++) yBlob(x, 512, r() * 512, r() * 286, 20 + r() * 40, `rgba(${r() < 0.5 ? '220,212,196' : '255,255,250'},0.18)`);
    x.strokeStyle = 'rgba(160,150,130,0.45)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(256, 120); x.lineTo(512, 0); x.stroke();
    x.save(); x.translate(256, 190); x.rotate(-0.035);
    x.fillStyle = '#1c2a5a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'italic 600 34px Georgia, serif'; x.fillText('For the young lady', 0, -20);
    x.font = 'italic 600 34px Georgia, serif'; x.fillText('of the amulet', 6, 24);
    x.strokeStyle = '#1c2a5a'; x.lineWidth = 2; x.beginPath(); x.moveTo(-120, 52); x.quadraticCurveTo(0, 60, 120, 50); x.stroke();
    x.restore();
    return yDone(THREE, c, false);
  }
  /* a falling bodhi leaf: heart-shaped, wide at the stalk, with its long drip tip; gold-green, its midrib and veins */
  function makeMLeaf(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.clearRect(0, 0, S, S); x.translate(64, 58);
    const g = x.createLinearGradient(0, -40, 0, 56); g.addColorStop(0, '#d8c060'); g.addColorStop(0.5, '#a8a848'); g.addColorStop(1, '#7c8a34');
    x.fillStyle = g; x.beginPath(); x.moveTo(0, -30);
    x.bezierCurveTo(24, -50, 46, -18, 30, 6); x.bezierCurveTo(20, 22, 6, 30, 1, 60);
    x.lineTo(-1, 60); x.bezierCurveTo(-6, 30, -20, 22, -30, 6); x.bezierCurveTo(-46, -18, -24, -50, 0, -30); x.fill();
    x.strokeStyle = 'rgba(250,240,190,0.7)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(0, -30); x.lineTo(0, 58); x.stroke();
    x.lineWidth = 0.9;
    for (let i = 0; i < 6; i++) { const y = -22 + i * 9; x.beginPath(); x.moveTo(0, y); x.quadraticCurveTo(12, y - 4, 24 - i * 2.5, y - 10 + i); x.moveTo(0, y); x.quadraticCurveTo(-12, y - 4, -24 + i * 2.5, y - 10 + i); x.stroke(); }
    return yDone(THREE, c, false);
  }
  /* the wet patch's alpha: soft all round, a little uneven (CP6: a hard-edged disc read as a hole in the earth) */
  function makeMWet(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = yRng(281);
    const g = x.createRadialGradient(64, 64, 6, 64, 64, 62); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#d0d0d0'); g.addColorStop(1, '#000000');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    for (let k = 0; k < 14; k++) yBlob(x, S, 34 + r() * 60, 34 + r() * 60, 6 + r() * 14, 'rgba(255,255,255,0.3)');
    return yDone(THREE, c, false);
  }
  function makeMRipple(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    const g = x.createRadialGradient(64, 64, 40, 64, 64, 62); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.55, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return yDone(THREE, c, false);
  }
  /* the stream: streaks along its length (v runs down it), brighter at the core, scrolled each frame */
  function makeMStream(THREE, cnv) {
    const [c, x] = ySized(cnv, 64, 256), r = yRng(263);
    x.clearRect(0, 0, 64, 256);
    const g = x.createLinearGradient(0, 0, 64, 0); g.addColorStop(0, 'rgba(255,255,255,0.15)'); g.addColorStop(0.5, 'rgba(255,255,255,0.75)'); g.addColorStop(1, 'rgba(255,255,255,0.15)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 256);
    for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(255,255,255,${0.25 + r() * 0.5})`; x.fillRect(8 + r() * 48, r() * 256, 1 + r() * 2, 10 + r() * 40); }
    return yDone(THREE, c, true);
  }
  /* a shaft of low sun through a window: bright at its root, soft at its edges, gone by its far end */
  function makeMShaft(THREE, cnv) {
    const [c, x] = ySized(cnv, 256, 64);
    const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.6, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 64);
    const v = x.createLinearGradient(0, 0, 0, 64); v.addColorStop(0, 'rgba(0,0,0,1)'); v.addColorStop(0.3, 'rgba(0,0,0,0)'); v.addColorStop(0.7, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,1)');
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = v; x.fillRect(0, 0, 256, 64); x.globalCompositeOperation = 'source-over';
    return yDone(THREE, c, false);
  }
  /* a gable's carved panel (chapter 2's makeGableCarve): drawn to the gable's own triangle, gold kanok on dark red */
  function makeMGable(THREE, cnv, w, h) {
    const W = 1024, Hh = Math.max(128, Math.round(W * h / w)), [c, x] = ySized(cnv, W, Hh), r = yRng(269);
    x.fillStyle = '#6e110a'; x.fillRect(0, 0, W, Hh);
    x.save(); x.beginPath(); x.moveTo(W * 0.03, Hh); x.lineTo(W / 2, Hh * 0.03); x.lineTo(W * 0.97, Hh); x.closePath(); x.clip();
    x.fillStyle = '#7d140c'; x.fillRect(0, 0, W, Hh);
    const leaf = (cx, cy, sz, ang) => { x.save(); x.translate(cx, cy); x.rotate(ang);
      x.beginPath(); x.moveTo(0, sz); x.quadraticCurveTo(sz * 0.55, sz * 0.25, 0, -sz); x.quadraticCurveTo(-sz * 0.55, sz * 0.25, 0, sz); x.fill(); x.restore(); };
    x.fillStyle = '#d6a648';
    const step = Hh / 9;
    for (let row = 0; row < 9; row++) { const y = Hh - step * (row + 0.6), half = (W / 2) * (y / Hh), n = Math.max(1, Math.round(half * 2 / (step * 1.15)));
      for (let i = 0; i < n; i++) { const xx = W / 2 - half + (i + 0.5) * (half * 2 / n); leaf(xx, y, step * 0.42, (xx - W / 2) / W * 1.2 + (r() - 0.5) * 0.15); } }
    x.strokeStyle = '#e8bf62'; x.lineWidth = Math.max(2, Hh * 0.012);
    for (let i = 0; i < 26; i++) { const cy = Hh * (0.35 + r() * 0.6), span = (W / 2) * (cy / Hh), cx = W / 2 + (r() * 2 - 1) * span * 0.85, rr = step * (0.25 + r() * 0.3);
      x.beginPath(); x.arc(cx, cy, rr, r() * 6, r() * 6 + 3.6); x.stroke(); }
    x.restore();
    x.strokeStyle = '#e8bf62'; x.lineWidth = Math.max(4, Hh * 0.03);
    x.beginPath(); x.moveTo(W * 0.04, Hh * 0.985); x.lineTo(W / 2, Hh * 0.04); x.lineTo(W * 0.96, Hh * 0.985); x.closePath(); x.stroke();
    const mx = W / 2, my = Hh * 0.66, mr = Math.min(Hh * 0.2, W * 0.07);
    x.fillStyle = '#e8bf62'; x.beginPath(); x.arc(mx, my, mr, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#7d140c'; x.beginPath(); x.arc(mx, my, mr * 0.74, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#e8bf62'; x.beginPath(); x.arc(mx, my, mr * 0.36, 0, Math.PI * 2); x.fill();
    for (let i = 0; i < 12; i++) leaf(mx + Math.cos(i / 12 * Math.PI * 2) * mr * 1.25, my + Math.sin(i / 12 * Math.PI * 2) * mr * 1.25, mr * 0.28, i / 12 * Math.PI * 2 + Math.PI / 2);
    return yDone(THREE, c, false);
  }
  /* the pointed gilt crown over a Thai door or window, and a gable's plain triangle (chapter 2's) */
  function mCrown(THREE, w, h) {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0);
    s.quadraticCurveTo(-w * 0.40, h * 0.50, -w * 0.10, h * 0.74); s.quadraticCurveTo(-w * 0.02, h * 0.84, 0, h);
    s.quadraticCurveTo(w * 0.02, h * 0.84, w * 0.10, h * 0.74); s.quadraticCurveTo(w * 0.40, h * 0.50, w / 2, 0);
    s.lineTo(-w / 2, 0);
    return s;
  }
  function mTri(THREE, w, h) { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0); return s; }
  /* THE RED CLOTH the three are wrapped in on the owner's glass (CP5): red silk, a fine weave and a sheen, a gold border
     and a thin inner line — drawn at a millimetre a pixel to the cloth's own 340 × 660 mm, so its border is one width
     all round */
  function makeRedClothT(THREE, cnv, border = true) {
    const Wd = 340, Ht = 660, [c, x] = sized(cnv, Wd, Ht), r = rng(5203);
    const g = x.createLinearGradient(0, 0, Wd, Ht);
    g.addColorStop(0, '#a3161a'); g.addColorStop(0.45, '#c42a24'); g.addColorStop(0.55, '#b51f1e'); g.addColorStop(1, '#8e1216');
    x.fillStyle = g; x.fillRect(0, 0, Wd, Ht);
    for (let i = 0; i < Ht; i += 2) { x.fillStyle = `rgba(${r() < 0.5 ? '60,0,4' : '255,120,110'},${(0.02 + r() * 0.035).toFixed(3)})`; x.fillRect(0, i, Wd, 1); }
    for (let i = 0; i < Wd; i += 2) { x.fillStyle = `rgba(${r() < 0.5 ? '60,0,4' : '255,120,110'},${(0.015 + r() * 0.03).toFixed(3)})`; x.fillRect(i, 0, 1, Ht); }
    if (!border) return done(THREE, c, false);          // (the bundle: drawn up round them, its border is somewhere underneath)
    x.strokeStyle = '#d8a83c'; x.lineWidth = 9; x.strokeRect(16, 16, Wd - 32, Ht - 32);
    x.strokeStyle = 'rgba(232,190,90,0.85)'; x.lineWidth = 2; x.strokeRect(30, 30, Wd - 60, Ht - 60);
    for (const [cx, cy] of [[30, 30], [Wd - 30, 30], [30, Ht - 30], [Wd - 30, Ht - 30]]) {
      x.fillStyle = '#e0b448'; x.beginPath(); x.arc(cx, cy, 6, 0, Math.PI * 2); x.fill();
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; x.beginPath(); x.ellipse(cx + Math.cos(a) * 11, cy + Math.sin(a) * 11, 6, 3, a, 0, Math.PI * 2); x.fill(); }
    }
    return done(THREE, c, false);
  }
  /* (CP6) the red drink's label, wrapped once round its bottle: a pink-white band, a drawn strawberry, its name in plain
     capitals (no brand — a generic red soda, the kind every Thai shrine is given), a little fine print, and a seam */
  function makeSodaLabelT(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 128), r = rng(6113);
    const g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, '#fbe4e2'); g.addColorStop(1, '#f2c8c4');
    x.fillStyle = g; x.fillRect(0, 0, 512, 128);
    x.fillStyle = '#c8141e'; x.fillRect(0, 0, 512, 14); x.fillRect(0, 114, 512, 14);
    for (const ox of [96, 352]) {                         // the label shows its face twice round the bottle
      x.fillStyle = '#d81c26'; x.beginPath(); x.moveTo(ox - 22, 44); x.quadraticCurveTo(ox - 26, 92, ox, 100); x.quadraticCurveTo(ox + 26, 92, ox + 22, 44);
      x.quadraticCurveTo(ox, 34, ox - 22, 44); x.fill();
      x.fillStyle = '#f6e27a'; for (let i = 0; i < 14; i++) x.fillRect(ox - 16 + r() * 32, 50 + r() * 40, 2, 3);
      x.fillStyle = '#2e8a3a'; x.beginPath(); x.ellipse(ox - 8, 40, 10, 5, -0.5, 0, Math.PI * 2); x.ellipse(ox + 8, 40, 10, 5, 0.5, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#8a0c14'; x.font = 'bold 26px sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle';
      x.fillText('RED', ox + 34, 54); x.font = 'bold 15px sans-serif'; x.fillText('STRAWBERRY', ox + 34, 78);
      x.fillStyle = 'rgba(80,20,20,0.6)'; x.font = '9px sans-serif'; x.fillText('325 ml', ox + 34, 98);
    }
    x.fillStyle = 'rgba(120,40,40,0.35)'; x.fillRect(250, 14, 2, 100);  // its seam
    return done(THREE, c, true);
  }
  /* a striped drinking straw: white with a red stripe running round it (drawn along u, so its repeat winds it) */
  function makeStrawT(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 64);
    x.fillStyle = '#f4f2ee'; x.fillRect(0, 0, 64, 64);
    x.fillStyle = '#d8283a';
    for (let k = -1; k < 3; k++) { x.beginPath(); x.moveTo(k * 32, 64); x.lineTo(k * 32 + 14, 64); x.lineTo(k * 32 + 14 + 32, 0); x.lineTo(k * 32 + 32, 0); x.fill(); }
    return done(THREE, c, true);
  }
  /* the straw's paper sleeve: thin white paper, a printed band of small red marks */
  function makeSleeveT(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 256), r = rng(6127);
    x.fillStyle = '#f7f5f0'; x.fillRect(0, 0, 64, 256);
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(200,40,50,${(0.4 + r() * 0.3).toFixed(2)})`; x.fillRect(r() * 64, r() * 256, 4, 2); }
    return done(THREE, c, true);
  }
  /* the incense packet: red paper, a gold lotus and its plain name, the sticks' red ends showing at its open top */
  function makeIncensePackT(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 512), r = rng(6131);
    x.fillStyle = '#b8141c'; x.fillRect(0, 0, 128, 512);
    x.fillStyle = '#e8b84a'; x.fillRect(8, 8, 112, 4); x.fillRect(8, 500, 112, 4);
    x.strokeStyle = '#e8b84a'; x.lineWidth = 3;
    for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k - 2) * 0.42; x.beginPath(); x.ellipse(64 + Math.cos(a) * 18, 180 + Math.sin(a) * 18, 9, 22, a + Math.PI / 2, 0, Math.PI * 2); x.stroke(); }
    x.fillStyle = '#e8b84a'; x.font = 'bold 18px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('JOSS', 64, 250); x.fillText('STICKS', 64, 274);
    for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(0,0,0,${(r() * 0.08).toFixed(3)})`; x.fillRect(r() * 128, r() * 512, 2, 2); }
    return done(THREE, c, true);
  }
  /* the paper bag's kraft (CP5): brown paper, its fibres, a darker crease near its foot. (CP13: no seal — Chad wants a
     shop's paper bag PLAIN, "i dont want any text to be on the paper bag", said of chapter 4's; and a 福, fortune, on the
     bag of a shop that has just said never to keep them for luck said the opposite) */
  function makeKraftT(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(5209);
    x.fillStyle = '#b88d5c'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 1400; i++) {
      x.strokeStyle = `rgba(${r() < 0.5 ? '120,84,48' : '214,178,132'},${(0.12 + r() * 0.2).toFixed(2)})`; x.lineWidth = 1;
      const px = r() * S, py = r() * S, a = r() * Math.PI, l = 3 + r() * 9;
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
    }
    x.fillStyle = 'rgba(90,60,30,0.16)'; x.fillRect(0, S * 0.84, S, 3);
    return done(THREE, c, false);
  }
  /* (CP5: its words are the sheet's — DATA.words card1…card14; '' is a gap between his paragraphs) */
  const CARD_LAYOUT = ['card1', '', 'card2', 'card3', 'card4', 'card5', 'card6', 'card7', '', 'card8', 'card9', '',
                       'card10', 'card11', '', 'card12', 'card13', 'card14'];
  const cardLines = () => CARD_LAYOUT.map(k => (k ? DATA.words[k] || '' : ''));
  function makeOwnerCardT(THREE, cnv, CARD_RULES) {
    const [c, x] = sized(cnv, 512, 720), r = rng(5179);
    x.fillStyle = '#f2ecdc'; x.fillRect(0, 0, 512, 720);
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(140,120,80,${(r() * 0.06).toFixed(3)})`; x.fillRect(r() * 512, r() * 720, 3, 3); }
    // soft corners: a little grey where a thumb has held it
    for (const [cx, cy] of [[0, 0], [512, 0], [0, 720], [512, 720]]) {
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, 70); g.addColorStop(0, 'rgba(120,100,70,0.22)'); g.addColorStop(1, 'rgba(120,100,70,0)');
      x.fillStyle = g; x.fillRect(cx - 70, cy - 70, 140, 140);
    }
    x.fillStyle = '#20263a'; x.textBaseline = 'alphabetic';
    let y = 64, prev = '';
    for (const line of CARD_RULES) {
      if (!line) { y += 14; prev = ''; continue; }
      /* (CP13, the counter's vision review: a NEVER line is a rule of its own, set as a heading — bulleted, the two NEVERs
         read as Buddha-day rules under EVERY BUDDHA DAY) */
      const head = line === line.toUpperCase() || /^NEVER\b/.test(line);
      /* (CP13: a line that carries on the one above it — that one ends on a comma — takes no bullet of its own: "bring
         them back" was bulleted as a rule of its own) */
      const cont = !head && /,\s*$/.test(prev);
      let px = head ? 27 : 25;
      x.font = head ? `bold ${px}px sans-serif` : `${px}px sans-serif`;
      while (x.measureText(line).width > 512 - (head ? 36 : 56) - 14 && px > 16) { px--; x.font = head ? `bold ${px}px sans-serif` : `${px}px sans-serif`; }   // (fitted: the sheet may lengthen a line)
      x.fillText(line, head ? 36 : 56, y);
      if (!head && !cont) { x.beginPath(); x.arc(42, y - 8, 3.5, 0, Math.PI * 2); x.fill(); }
      y += head ? 36 : 33; prev = head ? '' : line;
    }
    return done(THREE, c, false);
  }
  /* the calendar on the wall: this month, every day so far crossed off, none missed (§2.5 3) */
  /* (CP8: every page began on the same weekday and ran to 31 — November too. A page is a real month now: `start`, the
     column of its 1st (0 Sunday), and `len`; the room's October is 2025's, the 1st a Wednesday, and its Buddha Days
     fall with that month's moon) */
  function makeCalendarT(THREE, cnv, today = 24, month = 'OCTOBER', holy = [7, 14, 21, 29], kept = null, start = 3, len = 31) {
    const [c, x] = sized(cnv, 320, 440);
    x.fillStyle = '#f6f4ee'; x.fillRect(0, 0, 320, 440);
    x.fillStyle = '#b8241c'; x.fillRect(0, 0, 320, 64);
    x.fillStyle = '#fff'; x.font = 'bold 30px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(month, 160, 34);
    x.fillStyle = '#3a3a40'; x.font = 'bold 14px sans-serif';
    ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach((d, i) => x.fillText(d, 26 + i * 44.5, 86));
    for (let d = 1; d <= len; d++) {
      const k = d - 1 + start, col = k % 7, row = Math.floor(k / 7), cx = 26 + col * 44.5, cy = 118 + row * 52;
      x.fillStyle = '#2a2a30'; x.font = '18px sans-serif'; x.fillText(String(d), cx, cy);
      if (holy.includes(d)) {                     // a Buddha Day: ringed in gold, and ticked when merit was made on it
        x.strokeStyle = '#c8962a'; x.lineWidth = 2.5; x.beginPath(); x.arc(cx, cy, 16, 0, Math.PI * 2); x.stroke();
        if (kept ? kept.includes(d) : d < today) { x.strokeStyle = '#b8862a'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx + 9, cy + 15); x.lineTo(cx + 13, cy + 20); x.lineTo(cx + 21, cy + 9); x.stroke(); }
      }
      if (d < today) { x.strokeStyle = '#b8241c'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx - 14, cy - 12); x.lineTo(cx + 14, cy + 12); x.stroke(); }
    }
    return done(THREE, c, false);
  }
  /* the cork board over the desk */
  function makeCorkT(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 320), r = rng(5183);
    x.fillStyle = '#b8895a'; x.fillRect(0, 0, 512, 320);
    for (let i = 0; i < 5000; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '90,60,30' : '220,180,130'},${(0.12 + r() * 0.2).toFixed(2)})`; x.fillRect(r() * 512, r() * 320, 2, 2); }
    x.strokeStyle = '#5a3a1e'; x.lineWidth = 14; x.strokeRect(0, 0, 512, 320);
    return done(THREE, c, false);
  }
  /* a temple's merit receipt (V29): a printed slip — its heading in Thai, ใบอนุโมทนาบัตร (a certificate of rejoicing
     in merit, what a temple hands back for a gift), and in English; the temple's gold seal; the names it was made in;
     a few printed lines; the temple's stamp. No amount is shown (§2.5 1: it says what was given, never what it cost) */
  function makeReceiptT(THREE, cnv, i) {
    const [c, x] = sized(cnv, 160, 240), r = rng(5191 + i * 13);
    x.fillStyle = i === 0 ? '#efe6cc' : '#f6f2e6'; x.fillRect(0, 0, 160, 240);
    x.fillStyle = '#8a2a1e'; x.font = 'bold 13px sans-serif'; x.textAlign = 'center'; x.fillText('ใบอนุโมทนาบัตร', 80, 24);
    x.fillStyle = '#3a3020'; x.font = '10px sans-serif'; x.fillText('RECEIPT OF MERIT', 80, 40);
    x.fillStyle = '#c8a44a'; x.beginPath(); x.arc(80, 70, 16, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#3a3020'; x.textAlign = 'left'; x.font = '10px sans-serif';
    const lines = i === 0 ? ['in the name of', 'the young lady', 'of the amulet'] : ['in the names of', 'the three children', 'in my care'];   // (CP13: "(her portrait)" read as a note to the printer)
    lines.forEach((l, k) => x.fillText(l, 18, 110 + k * 16));
    for (let k = 0; k < 4; k++) { x.fillStyle = 'rgba(60,50,30,0.35)'; x.fillRect(18, 168 + k * 12, 70 + r() * 50, 2); }
    x.fillStyle = 'rgba(30,60,140,0.7)'; x.beginPath(); x.ellipse(118, 206, 22, 14, -0.2, 0, Math.PI * 2); x.fill();   // the temple's stamp
    return done(THREE, c, false);
  }
  /* the DRIVORA sticker and an order slip (§4.1 9) */
  function makeStickerT(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 96);
    x.fillStyle = '#1b1f26'; x.fillRect(0, 0, 256, 96);
    x.fillStyle = '#f2b429'; x.font = 'bold 44px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DRIVORA', 128, 50);
    return done(THREE, c, false);
  }
  function makeOrderSlipT(THREE, cnv) {
    const [c, x] = sized(cnv, 200, 260), r = rng(5197);
    x.fillStyle = '#fbfaf6'; x.fillRect(0, 0, 200, 260);
    x.fillStyle = '#20242c'; x.font = 'bold 15px sans-serif'; x.fillText('ORDER #4417', 14, 26);
    x.font = '12px sans-serif'; ['1 x DRIVORA 1080P', '1 x 64GB card', 'ship: Tampines'].forEach((l, k) => x.fillText(l, 14, 56 + k * 20));
    for (let k = 0; k < 6; k++) { x.fillStyle = 'rgba(40,44,52,0.25)'; x.fillRect(14, 132 + k * 14, 60 + r() * 100, 2); }
    return done(THREE, c, false);
  }
  /* a book's spine (§4.1 10): invented titles, nothing on them about Kumanthong */
  function makeSpineT(THREE, cnv, title, bg, fg) {
    const [c, x] = sized(cnv, 64, 400);
    x.fillStyle = bg; x.fillRect(0, 0, 64, 400);
    x.fillStyle = fg; x.fillRect(0, 22, 64, 4); x.fillRect(0, 374, 64, 4);
    x.save(); x.translate(32, 200); x.rotate(Math.PI / 2);
    x.fillStyle = fg; x.font = 'bold 22px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    let px = 22; while (x.measureText(title).width > 320 && px > 12) { px -= 1; x.font = `bold ${px}px serif`; }
    x.fillText(title, 0, 0); x.restore();
    return done(THREE, c, false);
  }
  /* chapter 1's: a DRIVORA dashcam carton */
  function makeDashBox(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#b48c5c'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#1b1f26'; x.fillRect(20, 40, S - 40, S - 80);
    x.fillStyle = '#f2b429'; x.font = 'bold 38px sans-serif'; x.textAlign = 'center'; x.fillText('DRIVORA', S / 2, 104);
    x.fillStyle = '#e8ecf2'; x.font = 'bold 22px sans-serif'; x.fillText('DASHCAM · 1080P', S / 2, 146);
    x.fillStyle = '#3a4a5c'; x.beginPath(); x.arc(S / 2, 186, 16, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#8ab4ff'; x.beginPath(); x.arc(S / 2 + 4, 182, 5, 0, Math.PI * 2); x.fill();
    return done(THREE, c, false);
  }
  /* the second monitor: the DRIVORA dashboard — the week's orders climbing, the packing queue */
  function makeDashboardT(THREE, cnv, late = false) {
    const [c, x] = sized(cnv, 512, 300), r = rng(5203);
    if (late) {                                    // ending A's days (CP8): nothing shipped, the queue grown, every order late
      x.fillStyle = '#121620'; x.fillRect(0, 0, 512, 300);
      x.fillStyle = '#1b2230'; x.fillRect(0, 0, 512, 36);
      x.fillStyle = '#f2b429'; x.font = 'bold 18px sans-serif'; x.fillText('DRIVORA · DASHBOARD', 14, 24);
      x.fillStyle = '#8a94a8'; x.font = '12px sans-serif'; x.fillText('Shipped this week', 14, 60); x.fillText('Waiting', 300, 60);
      x.fillStyle = '#e8ecf2'; x.font = 'bold 34px sans-serif'; x.fillText('0', 14, 98); x.fillStyle = '#ff5a4a'; x.fillText('41', 300, 98);
      let px = 20, py = 150; x.strokeStyle = '#c86a5a'; x.lineWidth = 3; x.beginPath(); x.moveTo(px, py);
      for (let i = 1; i <= 12; i++) { px = 20 + i * 22; py = Math.min(262, 150 + i * 11 + r() * 8); x.lineTo(px, py); }
      x.stroke();
      for (let k = 0; k < 6; k++) { x.fillStyle = k % 2 ? '#2a1a1e' : '#24161a'; x.fillRect(300, 120 + k * 26, 196, 24); x.fillStyle = '#ff8a7a'; x.font = '11px sans-serif'; x.fillText('#44' + (12 + k) + '  LATE ' + (19 - k * 2) + ' DAYS', 308, 136 + k * 26); }
      return done(THREE, c, false);
    }
    x.fillStyle = '#121620'; x.fillRect(0, 0, 512, 300);
    x.fillStyle = '#1b2230'; x.fillRect(0, 0, 512, 36);
    x.fillStyle = '#f2b429'; x.font = 'bold 18px sans-serif'; x.fillText('DRIVORA · DASHBOARD', 14, 24);
    x.fillStyle = '#8a94a8'; x.font = '12px sans-serif'; x.fillText('This week', 14, 60); x.fillText('To pack', 300, 60);
    x.fillStyle = '#e8ecf2'; x.font = 'bold 34px sans-serif'; x.fillText('148', 14, 98); x.fillText('12', 300, 98);
    let px = 20, py = 260; x.strokeStyle = '#5ac87a'; x.lineWidth = 3; x.beginPath(); x.moveTo(px, py);
    for (let i = 1; i <= 12; i++) { px = 20 + i * 22; py = 260 - i * 9 - r() * 14; x.lineTo(px, py); }
    x.stroke();
    for (let k = 0; k < 6; k++) { x.fillStyle = k % 2 ? '#1b2230' : '#171d29'; x.fillRect(300, 120 + k * 26, 196, 24); x.fillStyle = '#c8d0e0'; x.font = '11px sans-serif'; x.fillText('#44' + (12 + k) + '  DRIVORA 1080P', 308, 136 + k * 26); }
    return done(THREE, c, false);
  }
  /* the laptop: his orders, late at night (the home film's weeks) — in its dark mode (CP13, the play's vision review: a
     white page at night sat behind the stat bars at the desk on a phone, and their cream words vanished into it) */
  function makeLaptopT(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 322);
    x.fillStyle = '#141922'; x.fillRect(0, 0, 512, 322);
    x.fillStyle = '#1d2430'; x.fillRect(0, 0, 512, 26);
    for (const [cx, col] of [[14, '#ff5f57'], [30, '#febc2e'], [46, '#28c840']]) { x.fillStyle = col; x.beginPath(); x.arc(cx, 13, 5, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#d8dee8'; x.font = 'bold 20px sans-serif'; x.fillText('DRIVORA · ORDERS', 24, 60);
    for (let k = 0; k < 7; k++) {
      x.fillStyle = k % 2 ? '#1a202a' : '#1e2531'; x.fillRect(24, 76 + k * 32, 464, 30);
      x.fillStyle = '#b8c2d4'; x.font = '13px sans-serif'; x.fillText(`#44${11 + k}   DRIVORA 1080P   ${['Tampines', 'Bedok', 'Jurong W', 'Yishun', 'Clementi', 'Hougang', 'Woodlands'][k]}`, 34, 96 + k * 32);
      x.fillStyle = k < 4 ? '#5ac87a' : '#f2a43a'; x.fillText(k < 4 ? 'packed' : 'to pack', 410, 96 + k * 32);
    }
    return done(THREE, c, false);
  }
  /* the music box's lid: a drawn inlay — a lotus in pale wood on dark, a border of small diamonds */
  function makeInlayT(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 192);
    x.fillStyle = '#3a2214'; x.fillRect(0, 0, 256, 192);
    x.strokeStyle = '#c8a46a'; x.lineWidth = 4; x.strokeRect(10, 10, 236, 172);
    x.fillStyle = '#d8b880';
    for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.42; x.save(); x.translate(128, 120); x.rotate(a + Math.PI / 2);
      x.beginPath(); x.ellipse(0, -30, 11, 30, 0, 0, Math.PI * 2); x.fill(); x.restore(); }
    x.fillStyle = '#c8a46a'; for (let k = 0; k < 14; k++) { const xx = 24 + k * 16; x.beginPath(); x.moveTo(xx, 22); x.lineTo(xx + 4, 26); x.lineTo(xx, 30); x.lineTo(xx - 4, 26); x.fill(); }
    return done(THREE, c, false);
  }
  /* a plain colour field with a cloth's weave (a towel, a shirt, a blanket) */
  function makeWeaveT(THREE, cnv, base, seed) {
    const S = 128, [c, x] = cnv(S), r = rng(seed || 5209);
    x.fillStyle = base; x.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 2) { x.fillStyle = `rgba(0,0,0,${(0.03 + r() * 0.04).toFixed(3)})`; x.fillRect(0, y, S, 1); }
    for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(255,255,255,${(r() * 0.05).toFixed(3)})`; x.fillRect(r() * S, r() * S, 2, 2); }
    return done(THREE, c, true);
  }

  /* chapter 1's Sak Yant cloths (v19.1), copied with the Khom letters they are written in */
  /* Khom-style letters (the yant's script is Khom, not in any font a phone
     has): drawn strokes in a 10 x 10 box, y down — a looped head where the
     pen starts, arches, hooks and tails, the shapes of ห ส ม อ ข ร น ะ ๆ ช
     ย พ ท ถ ศ ง as the references write them. */
  const KHOM = [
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
  const KHOM_MARK = ['M3.6 0.9Q5 -0.5 6.4 0.9', 'M5 0.4m-0.6 0a0.6 0.6 0 1 1 1.2 0a0.6 0.6 0 1 1-1.2 0', 'M5.2 9.4Q6 10.6 4.8 11'];
  let khomP = null;
  /* one letter, size px square, centred on (cx, cy); `n` picks it */
  function khom(x, cx, cy, size, n, rot = 0) {
    if (!khomP) khomP = { g: KHOM.map(d => new Path2D(d)), m: KHOM_MARK.map(d => new Path2D(d)) };
    const j1 = ((Math.abs(n) * 37) % 11 - 5) / 5, j2 = ((Math.abs(n) * 53) % 7 - 3) / 3;   // a hand's wobble, the same every load
    const k = size / 10 * (1 + j2 * 0.07);
    x.save(); x.translate(cx, cy); x.rotate(rot + j1 * 0.09); x.scale(k, k); x.translate(-5, -5);
    x.lineWidth = 1.15; x.lineCap = 'round'; x.lineJoin = 'round';
    x.stroke(khomP.g[Math.abs(n) % KHOM.length]);
    const mk = Math.abs(n * 7 + 3) % 9;
    if (mk < KHOM_MARK.length) x.stroke(khomP.m[mk]);
    x.restore();
  }
  /* letters along a straight run, left to right */
  function khomRow(x, x0, x1, y, size, seed) {
    const n = Math.max(1, Math.floor((x1 - x0) / (size * 0.92)));
    const step = (x1 - x0) / n;
    for (let i = 0; i < n; i++) khom(x, x0 + step * (i + 0.5), y, size, seed + i * 5);
  }
  /* THE UNALOME — the path to enlightenment: a curl at its root (the
     tangle of life), switchbacks narrowing as it rises (the way), then the
     straight line (release). Root at (bx, by), rising h px (h < 0: it hangs
     DOWN, as the Hah Taew's lower ones do); w is the curl's width. */
  function unalome(x, bx, by, h, w) {
    const up = h >= 0 ? 1 : -1, H = Math.abs(h);
    x.save(); x.translate(bx, by); x.scale(1, -up);              // local frame: +y is "up" the spire
    x.lineCap = 'round'; x.lineJoin = 'round';
    // the root: a spiral of 1.6 turns opening out, its centre over the root
    const r0 = w * 0.32;
    x.beginPath();
    for (let i = 0; i <= 40; i++) {
      const t = i / 40, a = -Math.PI / 2 + t * Math.PI * 2 * 1.6, rr = r0 * (0.25 + 0.75 * t);
      const px = Math.cos(a) * rr, py = r0 + Math.sin(a) * rr;
      i ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    // the switchbacks
    let y = r0 * 2.1; const zz = 5;
    for (let i = 0; i < zz; i++) {
      const a = (w / 2) * (1 - i / (zz + 1)), dy = w * 0.36 * (1 - i * 0.08);
      const sx = i % 2 ? -1 : 1;
      x.quadraticCurveTo(sx * a * 1.25, y + dy * 0.2, sx * a * 0.2, y + dy * 0.75);
      x.quadraticCurveTo(-sx * a * 0.6, y + dy * 0.95, 0, y + dy);
      y += dy;
    }
    x.lineTo(0, Math.max(y + w * 0.3, H));
    x.stroke();
    x.restore();
  }
  /* the three ovals — the Triple Gem — stacked, standing on (cx, by), w wide */
  function ovals(x, cx, by, w) {
    const r1 = w * 0.13, r2 = w * 0.12, r3 = w * 0.12;
    x.beginPath(); x.ellipse(cx, by - r1, w / 2, r1, 0, 0, Math.PI * 2); x.stroke();
    x.beginPath(); x.ellipse(cx, by - r1 * 2 - r2, w * 0.34, r2, 0, 0, Math.PI * 2); x.stroke();
    x.beginPath(); x.arc(cx, by - r1 * 2 - r2 * 2 - r3, r3, 0, Math.PI * 2); x.stroke();
    return by - r1 * 2 - r2 * 2 - r3 * 2;                       // the top of the stack
  }
  /* a curl at the end of a rule, as the yant's baselines end */
  function curl(x, ex, ey, dir, s) {
    x.beginPath(); x.moveTo(ex, ey);
    x.quadraticCurveTo(ex + dir * s * 1.2, ey, ex + dir * s * 1.1, ey + s * 0.6);
    x.quadraticCurveTo(ex + dir * s * 0.9, ey + s * 1.0, ex + dir * s * 0.55, ey + s * 0.7);
    x.stroke();
  }
  /* v19.1 · THE YANT CLOTHS (pha yant), redrawn from the three designs Chad
     gave (bkktattoostudio13.com, saved at v17.7 — Chad: "all the yant
     posters around the room needs to be completely redrawn according to the
     yant designs i provided you before. they need to be accurate and
     representative of real sak yant designs"). Black ink on unbleached cloth
     with a red border, the master's seal, gold leaf pressed on by the
     devout, as the references carry it.
       'gao'  — YANT GAO YORD: a stepped pyramid of script cells, 9-7-5-3-1;
                on every step's outer corner the three ovals and an unalome —
                the nine peaks — the middle one the tallest; two lines of
                script under it, ending in curls.
       'hah'  — YANT HAH TAEW CHAT PETCH: five vertical rows of script, an
                unalome rising from the top of each and one hanging from the
                bottom, and the Chat Petch — the diamond net — crossing
                between the rows.
       'sroi' — YANT SROI SANGWAN: the necklace — three rows of script hung
                in a U, an unalome rising from both ends of every row, and the
                pendant at the front: a diamond with three unalomes over it.
     `aspect` is height / width; the design keeps its own proportions and is
     centred, with plain cloth round it. */
  function makeYantCloth(THREE, cnv, k, aspect) {
    const A = aspect || ({ gao: 0.84, hah: 1.6, sroi: 0.66 })[k] || 0.84;
    const W = k === 'hah' ? 560 : 900, H = Math.round(W * A), [c, x] = cnv(W); c.height = H;
    const r = rng(97 + ({ gao: 1, hah: 2, sroi: 3 })[k] * 31);
    x.fillStyle = '#efe6d2'; x.fillRect(0, 0, W, H);
    // the weave, and the cloth's age
    for (let y = 0; y < H; y += 3) { x.fillStyle = `rgba(120,100,70,${0.025 + r() * 0.03})`; x.fillRect(0, y, W, 1); }
    for (let xx = 0; xx < W; xx += 3) { x.fillStyle = `rgba(120,100,70,${0.02 + r() * 0.025})`; x.fillRect(xx, 0, 1, H); }
    const vg = x.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(110,80,40,0.16)');
    x.fillStyle = vg; x.fillRect(0, 0, W, H);
    const B = Math.round(Math.min(W, H) * 0.035);
    x.strokeStyle = '#9a1c14'; x.lineWidth = B; x.strokeRect(B, B, W - 2 * B, H - 2 * B);
    // the design's own box, fitted inside the border
    const DA = ({ gao: 0.84, hah: 1.6, sroi: 0.66 })[k];
    let dw = W - 6 * B, dh = dw * DA;
    if (dh > H - 6 * B) { dh = H - 6 * B; dw = dh / DA; }
    const ox = (W - dw) / 2, oy = (H - dh) / 2;
    x.strokeStyle = '#17110c'; x.fillStyle = '#17110c';
    const gold = [];
    if (k === 'gao') {
      /* the whole of it — five rows, the ovals, the tallest spire and two
         lines of script under — is 10.3 cells tall and 10.5 wide */
      const cw = Math.min(dw / 10.5, dh / 10.3), rows = [9, 7, 5, 3, 1], cx = ox + dw / 2, yb = oy + dh / 2 + cw * 2.95;
      x.lineWidth = Math.max(2.2, cw * 0.05);
      let seed = 3;
      rows.forEach((n, ri) => {
        const y1 = yb - ri * cw, y0 = y1 - cw, x0 = cx - n * cw / 2;
        x.strokeRect(x0, y0, n * cw, cw);
        for (let i = 1; i < n; i++) { x.beginPath(); x.moveTo(x0 + i * cw, y0); x.lineTo(x0 + i * cw, y1); x.stroke(); }
        for (let i = 0; i < n; i++) khom(x, x0 + (i + 0.5) * cw, y0 + cw * 0.5, cw * 0.66, seed++);
      });
      // the bottom rule runs out past the cells and curls under at both ends
      x.beginPath(); x.moveTo(cx - 4.5 * cw - cw * 0.35, yb); x.lineTo(cx + 4.5 * cw + cw * 0.35, yb); x.stroke();
      curl(x, cx - 4.5 * cw - cw * 0.35, yb, -1, cw * 0.3); curl(x, cx + 4.5 * cw + cw * 0.35, yb, 1, cw * 0.3);
      // the nine peaks: on each step's two outer cells, and the top cell
      rows.forEach((n, ri) => {
        const y0 = yb - (ri + 1) * cw, ends = n === 1 ? [cx] : [cx - (n - 1) * cw / 2, cx + (n - 1) * cw / 2];
        for (const ex of ends) {
          const top = ovals(x, ex, y0, cw * 0.8);
          unalome(x, ex, top, n === 1 ? cw * 2.4 : cw * 1.9, cw * 0.62);
        }
      });
      // two lines of script under it, the rules ending in curls
      for (let j = 0; j < 2; j++) {
        const y = yb + cw * (0.62 + j * 0.78), half = cw * (4.9 - j * 0.6);
        khomRow(x, cx - half, cx + half, y, cw * 0.6, 40 + j * 17);
        x.beginPath(); x.moveTo(cx - half - cw * 0.5, y + cw * 0.36); x.lineTo(cx + half + cw * 0.5, y + cw * 0.36); x.stroke();
        curl(x, cx - half - cw * 0.5, y + cw * 0.36, -1, cw * 0.22); curl(x, cx + half + cw * 0.5, y + cw * 0.36, 1, cw * 0.22);
      }
      gold.push([cx - cw * 0.2, yb - cw * 1.4, cw * 0.9, 0.22]);
    } else if (k === 'hah') {
      const cols = 5, gap = dw / 5.4, x0 = ox + dw / 2 - gap * 2, top = oy + dh * 0.215, bot = oy + dh * 0.79, nr = 8;
      const ch = (bot - top) / nr, gs = Math.min(gap * 0.62, ch * 0.82);
      x.lineWidth = Math.max(2.0, gs * 0.095);
      for (let ci = 0; ci < cols; ci++) {
        const gx = x0 + ci * gap;
        unalome(x, gx, top - ch * 0.15, top - ch * 0.15 - (oy + dh * 0.01), gs * 0.72);
        unalome(x, gx, bot + ch * 0.15, -((oy + dh * 0.99) - (bot + ch * 0.15)), gs * 0.72);
        for (let j = 0; j < nr; j++) khom(x, gx, top + (j + 0.5) * ch, gs, ci * 11 + j * 3 + 1);
      }
      // the Chat Petch: a diamond net crossing between the rows, between the letters
      x.lineWidth = Math.max(1.8, gs * 0.07);
      for (let ci = 0; ci < cols - 1; ci++) {
        const a = x0 + ci * gap + gs * 0.42, b = x0 + (ci + 1) * gap - gs * 0.42;
        for (let j = 0; j < nr - 1; j++) {
          const ya = top + (j + 0.5) * ch + ch * 0.12, yb = top + (j + 1.5) * ch - ch * 0.12;
          x.beginPath(); x.moveTo(a, ya); x.lineTo(b, yb); x.moveTo(b, ya); x.lineTo(a, yb); x.stroke();
        }
      }
    } else {
      // three rows hung in a U, from the upper corners down to the front
      const cx = ox + dw / 2, rows = 3, s = dh * 0.072;
      const arc = (j, t) => {                       // t 0..1 along the row; j 0 outer .. 2 inner
        const hw = dw * (0.43 - j * 0.055), y0 = oy + dh * (0.25 + j * 0.02), y1 = oy + dh * (0.80 - j * 0.105);
        const a = Math.PI * (1 - t);                // from the left end round the bottom to the right
        return [cx + Math.cos(a) * hw, y0 + Math.sin(a) * (y1 - y0) * 1];
      };
      x.lineWidth = Math.max(2.0, s * 0.1);
      for (let j = 0; j < rows; j++) {
        const n = 34 - j * 6;
        for (let i = 0; i < n; i++) {
          const t = (i + 0.5) / n;
          if (Math.abs(t - 0.5) < [0.035, 0.06, 0.1][j]) continue;        // every row breaks round the pendant and its spires
          const [px, py] = arc(j, t), [qx, qy] = arc(j, Math.min(1, t + 0.01));
          khom(x, px, py, s, j * 13 + i * 3 + 2, Math.atan2(qy - py, qx - px));
        }
        // an unalome rising from each end of the row
        const [lx, ly] = arc(j, 0), [rx, ry] = arc(j, 1);
        unalome(x, lx, ly - s * 0.55, (ly - s * 0.55) - (oy + dh * 0.02 + j * s * 0.3), s * 0.55);
        unalome(x, rx, ry - s * 0.55, (ry - s * 0.55) - (oy + dh * 0.02 + j * s * 0.3), s * 0.55);
      }
      // the pendant: a diamond with an eye in it, three unalomes over it
      const [px, py] = arc(1, 0.5), d = s * 1.2;
      x.lineWidth = Math.max(2.2, s * 0.12);
      x.beginPath(); x.moveTo(px, py - d); x.lineTo(px + d * 0.8, py); x.lineTo(px, py + d); x.lineTo(px - d * 0.8, py); x.closePath(); x.stroke();
      x.beginPath(); x.moveTo(px, py - d * 0.55); x.lineTo(px + d * 0.42, py); x.lineTo(px, py + d * 0.55); x.lineTo(px - d * 0.42, py); x.closePath(); x.stroke();
      x.beginPath(); x.arc(px, py, d * 0.13, 0, Math.PI * 2); x.fill();
      x.lineWidth = Math.max(1.9, s * 0.095);
      unalome(x, px, py - d * 1.05, d * 3.4, s * 0.5);
      unalome(x, px - d * 0.62, py - d * 0.55, d * 2.5, s * 0.42);
      unalome(x, px + d * 0.62, py - d * 0.55, d * 2.5, s * 0.42);
      gold.push([px + d * 0.1, py + d * 0.05, d * 1.05, -0.3]);
    }
    // gold leaf, pressed on by the devout (the references carry it too)
    for (const [gx, gy, gs, rot] of gold) {
      x.save(); x.translate(gx, gy); x.rotate(rot);
      const gg = x.createLinearGradient(-gs / 2, -gs / 2, gs / 2, gs / 2);
      gg.addColorStop(0, 'rgba(214,170,78,0.92)'); gg.addColorStop(0.45, 'rgba(240,206,120,0.95)'); gg.addColorStop(1, 'rgba(176,132,52,0.92)');
      x.fillStyle = gg; x.fillRect(-gs / 2, -gs / 2, gs, gs);
      x.restore();
    }
    // the master's seal in a corner
    const sx = W - 3.4 * B, sy = H - 3.4 * B;
    x.fillStyle = 'rgba(160,30,20,0.85)'; x.beginPath(); x.arc(sx, sy, B * 1.1, 0, Math.PI * 2); x.fill();
    x.strokeStyle = 'rgba(239,230,210,0.9)'; x.lineWidth = B * 0.16; x.beginPath(); x.arc(sx, sy, B * 0.8, 0, Math.PI * 2); x.stroke();
    return done(THREE, c, false);
  }

