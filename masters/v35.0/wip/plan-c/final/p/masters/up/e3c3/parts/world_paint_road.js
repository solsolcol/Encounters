  /* ---------------------------------------------------------------- v21.15 · BEACH ROAD'S SURFACES AND SIGNS (CP6)
     All drawn in canvas (CSP-safe, no download), like every other surface in the film's pocket. */
  /* the morning's asphalt: a mid grey with its aggregate, the darker patches of old repairs, tar-sealed cracks and a
     few oil drips — the night street's asphalt (makeAsphalt) is near black, and under a morning sun it read as a
     hole in the picture */
  function makeDayAsphalt(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), R = rng(97);
    x.fillStyle = '#5f6064'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 9000; i++) { const v = 72 + R() * 72; x.fillStyle = `rgba(${v},${v},${v + 3},${0.22 + R() * 0.32})`; x.fillRect(R() * S, R() * S, 1 + R() * 2, 1 + R() * 2); }
    x.globalAlpha = 0.16;
    for (let i = 0; i < 14; i++) { x.fillStyle = R() < 0.55 ? '#45464b' : '#717276'; x.beginPath(); x.ellipse(R() * S, R() * S, 24 + R() * 80, 12 + R() * 44, R() * 3, 0, Math.PI * 2); x.fill(); }
    x.globalAlpha = 1;
    x.strokeStyle = 'rgba(32,32,36,0.4)'; x.lineWidth = 2;
    for (let i = 0; i < 5; i++) { x.beginPath(); let px = R() * S, py = R() * S; x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += (R() - 0.5) * 60; py += (R() - 0.5) * 60; x.lineTo(px, py); } x.stroke(); }
    x.globalAlpha = 0.12;
    for (let i = 0; i < 7; i++) { x.fillStyle = '#26262a'; x.beginPath(); x.ellipse(R() * S, R() * S, 8 + R() * 16, 5 + R() * 10, R() * 3, 0, Math.PI * 2); x.fill(); }
    x.globalAlpha = 1;
    return done(THREE, c, true);
  }
  /* the pavement: square concrete pavers, 30 cm, each a slightly different stone, a few darker with age */
  function makePavers(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), R = rng(98), T = 32;
    x.fillStyle = '#7a756c'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const v = 172 + (R() * 22 | 0) - 11, w = R() < 0.12 ? -18 : 0;
      x.fillStyle = `rgb(${v + w},${v - 5 + w},${v - 14 + w})`; x.fillRect(i * T + 1, j * T + 1, T - 2, T - 2);
      x.globalAlpha = 0.25;
      for (let k = 0; k < 12; k++) { x.fillStyle = R() < 0.5 ? '#8a8478' : '#d6d0c2'; x.fillRect(i * T + 1 + R() * (T - 4), j * T + 1 + R() * (T - 4), 1 + R() * 2, 1 + R() * 2); }
      x.globalAlpha = 1;
    }
    return done(THREE, c, true);
  }
  /* a zebra's zigzag line, white on nothing: one tooth every 1 m of a 12 m strip (the strip repeats it 12 times) */
  function makeZigzag(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 32);
    x.clearRect(0, 0, 64, 32);
    x.strokeStyle = '#eeeee6'; x.lineWidth = 5; x.lineJoin = 'miter';
    x.beginPath(); x.moveTo(0, 26); x.lineTo(32, 6); x.lineTo(64, 26); x.stroke();
    return done(THREE, c, false);
  }
  /* a lane's arrow, straight ahead, pointing +x of its plane */
  function makeRoadArrow(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 112);
    x.clearRect(0, 0, 512, 112);
    x.fillStyle = '#eeeee6';
    x.fillRect(16, 44, 330, 24);
    x.beginPath(); x.moveTo(330, 8); x.lineTo(500, 56); x.lineTo(330, 104); x.closePath(); x.fill();
    return done(THREE, c, false);
  }
  /* KEEP LEFT: a blue disc, a white rim, a white arrow down to the left */
  function makeKeepLeft(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#f2f2ee'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#1b4fa0'; x.beginPath(); x.arc(64, 64, 56, 0, Math.PI * 2); x.fill();
    x.save(); x.translate(64, 64); x.rotate(Math.PI * 0.75);
    x.fillStyle = '#ffffff'; x.fillRect(-8, -34, 16, 46);
    x.beginPath(); x.moveTo(-22, 10); x.lineTo(22, 10); x.lineTo(0, 36); x.closePath(); x.fill();
    x.restore();
    return done(THREE, c, false);
  }
  /* the beacon's pole: black and white bands, up its height (a cylinder's v runs bottom to top) */
  function makeBeaconPole(THREE, cnv) {
    const [c, x] = sized(cnv, 16, 256);
    for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? '#f0f0ea' : '#141414'; x.fillRect(0, i * 256 / 9, 16, 256 / 9 + 1); }
    return done(THREE, c, false);
  }
  /* a kerb's drain grate: an iron frame and its slots */
  function makeGrate(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 48);
    x.fillStyle = '#2c2c2e'; x.fillRect(0, 0, 128, 48);
    x.fillStyle = '#0b0b0c'; for (let i = 0; i < 12; i++) x.fillRect(8 + i * 10, 7, 5, 34);
    x.strokeStyle = '#4a4a4c'; x.lineWidth = 3; x.strokeRect(2, 2, 124, 44);
    return done(THREE, c, false);
  }
  /* a manhole cover: an iron disc, a raised grid, a rim */
  function makeManhole(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#5a5a5c'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#3c3c3f'; x.beginPath(); x.arc(64, 64, 62, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#58585b'; x.lineWidth = 3;
    for (let k = -50; k <= 50; k += 12) { x.beginPath(); x.moveTo(14, 64 + k); x.lineTo(114, 64 + k); x.stroke(); x.beginPath(); x.moveTo(64 + k, 14); x.lineTo(64 + k, 114); x.stroke(); }
    x.strokeStyle = '#6a6a6e'; x.lineWidth = 6; x.beginPath(); x.arc(64, 64, 58, 0, Math.PI * 2); x.stroke();
    return done(THREE, c, false);
  }
  /* the bus stop's lit poster: a travel bill for the coaches north from this very kerb — generic, no company */
  function makeStopPoster(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 372);
    const g = x.createLinearGradient(0, 0, 0, 372); g.addColorStop(0, '#f7b955'); g.addColorStop(0.55, '#e0603a'); g.addColorStop(1, '#5a2346');
    x.fillStyle = g; x.fillRect(0, 0, 256, 372);
    x.fillStyle = 'rgba(255,236,190,0.9)'; x.beginPath(); x.arc(170, 168, 44, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#2a1428';                                                       // a temple's roofs and two palms
    x.beginPath(); x.moveTo(30, 300); x.lineTo(70, 240); x.lineTo(110, 300); x.closePath(); x.fill();
    x.beginPath(); x.moveTo(60, 300); x.lineTo(70, 200); x.lineTo(80, 300); x.closePath(); x.fill();
    x.fillRect(0, 300, 256, 72);
    for (const [px, h] of [[200, 120], [230, 96]]) { x.fillRect(px, 300 - h, 5, h); for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(px + 2, 300 - h, 30, 6, -0.9 + k * 0.45, 0, Math.PI * 2); x.fill(); } }
    x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.font = 'bold 30px sans-serif';
    x.fillText('HAT YAI', 128, 52); x.font = 'bold 22px sans-serif'; x.fillText('BANGKOK · KL', 128, 84);
    x.font = 'bold 18px sans-serif'; x.fillText('DAILY COACHES', 128, 344);
    x.font = '14px sans-serif'; x.fillText('from Golden Mile', 128, 364);
    return done(THREE, c, false);
  }
  /* the stop's own board: BUS STOP, its number, the services that call */
  function makeStopBoard(THREE, cnv, code = '01039', name = 'Golden Mile Cplx', services = [['100', '107'], ['961', '980']]) {   // (v21.17: the lorong's stop has its own)
    const [c, x] = sized(cnv, 128, 208);
    x.fillStyle = '#f4f4ef'; x.fillRect(0, 0, 128, 208);
    x.fillStyle = '#1d5c3a'; x.fillRect(0, 0, 128, 52);
    x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.font = 'bold 24px sans-serif'; x.fillText('BUS STOP', 64, 34);
    x.fillStyle = '#1a1a1a'; x.font = 'bold 26px monospace'; x.fillText(code, 64, 86);
    x.font = 'bold 13px sans-serif'; x.fillText(name, 64, 108);
    x.strokeStyle = '#1a1a1a'; x.lineWidth = 2; x.strokeRect(8, 118, 112, 82);
    x.font = 'bold 22px monospace';
    services.forEach((row, i) => row.forEach((n, j) => x.fillText(n, 38 + j * 52, 150 + i * 34)));
    return done(THREE, c, false);
  }
  /* a mid-rise block's face: floors of windows in its own colour bands, air-conditioners, the odd open window */
  function makeBlockFace(THREE, cnv, v) {
    const S = 512, [c, x] = cnv(S), R = rng(120 + v);
    const P = [['#e4dccb', '#c87a5a'], ['#d8e0e2', '#5a8aa8'], ['#e6e0c8', '#8aa05a']][v % 3];
    x.fillStyle = P[0]; x.fillRect(0, 0, S, S);
    const fl = 8, fh = S / fl, cols = 8, cw = S / cols;
    for (let f = 0; f < fl; f++) {
      x.fillStyle = P[1]; x.fillRect(0, f * fh + fh - 10, S, 6);                  // the floor's band
      for (let k = 0; k < cols; k++) {
        const x0 = k * cw + 10, y0 = f * fh + 12, w = cw - 20, h = fh - 30;
        x.fillStyle = ['#2c3540', '#38424c', '#24303a'][(R() * 3) | 0]; x.fillRect(x0, y0, w, h);
        if (R() < 0.35) { x.fillStyle = ['#d8cfb8', '#b8c8d2', '#e8e2d0'][(R() * 3) | 0]; x.fillRect(x0 + 3, y0 + 3, w * (0.3 + R() * 0.5), h - 6); }   // curtains
        x.strokeStyle = '#d6d2c8'; x.lineWidth = 2; x.strokeRect(x0, y0, w, h); x.beginPath(); x.moveTo(x0 + w / 2, y0); x.lineTo(x0 + w / 2, y0 + h); x.stroke();
        if (R() < 0.3) { x.fillStyle = '#efefea'; x.fillRect(x0 + w - 18, y0 + h + 2, 18, 9); }   // an air-conditioner under it
      }
    }
    x.globalAlpha = 0.18; for (let i = 0; i < 90; i++) { x.fillStyle = '#6a6458'; x.fillRect(R() * S, R() * S, 2 + R() * 4, 18 + R() * 60); } x.globalAlpha = 1;   // the rain's streaks
    return done(THREE, c, true);
  }
  /* a row of old shophouses by day: three storeys, each bay its own pastel, shuttered windows over, the five-foot
     way's dark arches at the foot with a shop's sign over each */
  function makeShophouseRow(THREE, cnv, v) {
    const [c, x] = sized(cnv, 512, 256), R = rng(130 + v);
    const PAL = ['#e8c7a8', '#b9d6c8', '#efe0a8', '#d8b8c8', '#c8d8e8', '#f0d8c0'];
    const SIGN = [['#c8241a', '#fff2c0'], ['#1e4a8a', '#ffffff'], ['#2a7a3a', '#fff6d8'], ['#f2c12e', '#2a1a10']];
    for (let b = 0; b < 4; b++) {
      const x0 = b * 128, col = PAL[(b + v * 2) % PAL.length];
      x.fillStyle = col; x.fillRect(x0, 0, 128, 256);
      x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(x0, 0, 3, 256);
      for (const y0 of [22, 98]) for (let w = 0; w < 3; w++) {
        const wx = x0 + 14 + w * 38; x.fillStyle = '#3a3026'; x.fillRect(wx, y0, 26, 50);
        x.fillStyle = ['#5a8a5a', '#7a5a3a', '#4a6a8a'][(b + w) % 3]; x.fillRect(wx + 1, y0 + 1, 12, 48); x.fillRect(wx + 13, y0 + 1, 12, 48);   // the shutters, open
      }
      x.fillStyle = '#ece6d8'; x.fillRect(x0, 160, 128, 10);                        // the cornice over the five-foot way
      const [sb, sf] = SIGN[(b + v) % SIGN.length]; x.fillStyle = sb; x.fillRect(x0 + 10, 172, 108, 20);
      x.fillStyle = sf; x.font = 'bold 13px sans-serif'; x.textAlign = 'center'; x.fillText(['TRADING', 'HARDWARE', 'KOPI', 'PROVISION'][(b + v * 3) % 4], x0 + 64, 187);
      x.fillStyle = '#2a2622'; x.beginPath(); x.moveTo(x0 + 14, 256); x.lineTo(x0 + 14, 214); x.quadraticCurveTo(x0 + 64, 194, x0 + 114, 214); x.lineTo(x0 + 114, 256); x.fill();   // its arch
    }
    x.globalAlpha = 0.12; for (let i = 0; i < 40; i++) { x.fillStyle = '#5a5248'; x.fillRect(R() * 512, R() * 160, 2, 10 + R() * 40); } x.globalAlpha = 1;   // the rain's streaks
    return done(THREE, c, true);
  }
  /* a 1970s office slab: ribbon windows between concrete spandrels, floor after floor, a blind drawn here and there */
  function makeOfficeBands(THREE, cnv, v) {
    const S = 512, [c, x] = cnv(S), R = rng(140 + v);
    x.fillStyle = v ? '#c8bfae' : '#b8ae9a'; x.fillRect(0, 0, S, S);
    const fl = 8, fh = S / fl;
    for (let f = 0; f < fl; f++) {
      const y0 = f * fh + 14, h = fh - 26;
      x.fillStyle = v ? '#2e4050' : '#28363e'; x.fillRect(0, y0, S, h);
      for (let k = 0; k < 16; k++) {
        const x0 = k * 32;
        if (R() < 0.3) { x.fillStyle = ['#d8d2c0', '#b8c6cc', '#e0dccc'][(R() * 3) | 0]; x.fillRect(x0 + 2, y0 + 2, 28, h * (0.3 + R() * 0.6)); }
        x.fillStyle = '#8a9096'; x.fillRect(x0, y0, 2, h);
      }
      x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(0, y0, S, 4);
    }
    x.globalAlpha = 0.15; for (let i = 0; i < 70; i++) { x.fillStyle = '#5c564a'; x.fillRect(R() * S, R() * S, 2 + R() * 3, 16 + R() * 50); } x.globalAlpha = 1;
    return done(THREE, c, true);
  }
  /* a multi-storey car park: open decks between their parapets, the cars parked on them, a P */
  function makeCarPark(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), R = rng(150);
    x.fillStyle = '#d6d2c8'; x.fillRect(0, 0, S, S);
    const fl = 5, fh = S / fl;
    for (let f = 0; f < fl; f++) {
      const y0 = f * fh + 26, h = fh - 46;
      x.fillStyle = '#2a2a2c'; x.fillRect(0, y0, S, h);
      for (let k = 0; k < 14; k++) if (R() < 0.75) {
        x.fillStyle = ['#c8c8c4', '#8a1c1c', '#1e3a6a', '#2a2a2a', '#e8e6e0', '#5a5a5e'][(R() * 6) | 0];
        x.fillRect(k * 36 + 6, y0 + h - 22, 26, 16); x.fillStyle = 'rgba(20,24,30,0.8)'; x.fillRect(k * 36 + 10, y0 + h - 30, 18, 9);
      }
      for (let k = 0; k < 8; k++) { x.fillStyle = '#c4c0b6'; x.fillRect(k * 64, y0, 6, h); }
    }
    x.fillStyle = '#1d4fa0'; x.fillRect(440, 12, 54, 54); x.fillStyle = '#ffffff'; x.font = 'bold 46px sans-serif'; x.textAlign = 'center'; x.fillText('P', 467, 56);
    return done(THREE, c, true);
  }
  /* one floor of Golden Mile's end wall (v21.15): weathered concrete, a joint at the slab, the drip line under it and
     the rain's long streaks, a few vent blocks — each floor's piece wears it, so the streaks start again at each slab
     as they do on the building */
  function makeGMCEndWall(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 128), R = rng(161);
    x.fillStyle = '#d6ccb6'; x.fillRect(0, 0, 512, 128);
    x.globalAlpha = 0.14; for (let i = 0; i < 1600; i++) { x.fillStyle = R() < 0.5 ? '#8a826e' : '#f2ead8'; x.fillRect(R() * 512, R() * 128, 1 + R() * 3, 1 + R() * 3); } x.globalAlpha = 1;
    for (let i = 0; i < 46; i++) {
      const sx = R() * 512, len = 30 + R() * 96, g = x.createLinearGradient(0, 10, 0, 10 + len);
      g.addColorStop(0, 'rgba(86,78,62,0.5)'); g.addColorStop(1, 'rgba(86,78,62,0)'); x.fillStyle = g; x.fillRect(sx, 10, 2 + R() * 7, len);
    }
    x.fillStyle = 'rgba(70,64,52,0.55)'; x.fillRect(0, 0, 512, 4); x.fillStyle = 'rgba(255,248,232,0.5)'; x.fillRect(0, 4, 512, 3);   // the slab's joint, lit edge
    x.fillStyle = 'rgba(60,54,44,0.35)'; x.fillRect(0, 9, 512, 3);                                                                  // its drip line
    for (let k = 0; k < 3; k++) {                                                                                                  // vent blocks
      const vx = 60 + k * 170 + R() * 40;
      x.fillStyle = '#9c927e'; x.fillRect(vx, 46, 34, 34);
      x.fillStyle = '#4a443a'; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) x.fillRect(vx + 3 + a * 11, 49 + b * 11, 7, 7);
    }
    const d = x.createLinearGradient(0, 100, 0, 128); d.addColorStop(0, 'rgba(80,72,58,0)'); d.addColorStop(1, 'rgba(80,72,58,0.3)'); x.fillStyle = d; x.fillRect(0, 100, 512, 28);
    return done(THREE, c, false);
  }
  /* a banner under Golden Mile's canopy: its colour, a name in English, the Thai under it, a hem */
  function makeCanopyBanner(THREE, cnv, [bg, fg, en, th]) {
    const [c, x] = sized(cnv, 256, 84);
    x.fillStyle = bg; x.fillRect(0, 0, 256, 84);
    x.strokeStyle = fg; x.globalAlpha = 0.6; x.lineWidth = 3; x.strokeRect(5, 5, 246, 74); x.globalAlpha = 1;
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 28px sans-serif'; x.fillText(en, 128, 30, 236);
    x.font = 'bold 20px sans-serif'; x.fillText(th, 128, 62, 236);
    return done(THREE, c, false);
  }
  /* a building's name, gilt capitals on a dark board (Golden Mile Tower's, over its podium) */
  function makeNameBoard(THREE, cnv, text) {
    const [c, x] = sized(cnv, 1024, 176);
    x.fillStyle = '#2e241c'; x.fillRect(0, 0, 1024, 176);
    x.strokeStyle = '#b08a46'; x.lineWidth = 6; x.strokeRect(10, 10, 1004, 156);
    const g = x.createLinearGradient(0, 40, 0, 140); g.addColorStop(0, '#f6dc9a'); g.addColorStop(0.5, '#d4a24c'); g.addColorStop(1, '#9a6a26');
    x.fillStyle = g; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 92px sans-serif'; x.fillText(text, 512, 92, 960);
    return done(THREE, c, false);
  }
  /* the five-foot way's tiles: Peranakan encaustic, a rosette in each tile,
     quarter-circles meeting at the corners, worn by a century of feet */
  function makePeranakanTiles(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(83), T = 128;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const ox = i * T, oy = j * T, cx = ox + T / 2, cy = oy + T / 2;
      x.fillStyle = '#efe6d2'; x.fillRect(ox, oy, T, T);
      x.fillStyle = '#2f6a7a';
      for (const [qx, qy] of [[ox, oy], [ox + T, oy], [ox, oy + T], [ox + T, oy + T]]) { x.beginPath(); x.arc(qx, qy, 30, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = '#efe6d2'; for (const [qx, qy] of [[ox, oy], [ox + T, oy], [ox, oy + T], [ox + T, oy + T]]) { x.beginPath(); x.arc(qx, qy, 18, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = '#b8342a';
      for (let p = 0; p < 8; p++) { const a = p * Math.PI / 4; x.beginPath(); x.ellipse(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24, 16, 7, a, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = '#3e8a52'; for (let p = 0; p < 4; p++) { const a = p * Math.PI / 2 + Math.PI / 4; x.beginPath(); x.ellipse(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44, 11, 5, a, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = '#e8b84a'; x.beginPath(); x.arc(cx, cy, 10, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#2f6a7a'; x.lineWidth = 3; x.strokeRect(ox + 4, oy + 4, T - 8, T - 8);
    }
    x.fillStyle = '#6a6458'; for (let p = 0; p <= S; p += T) { x.fillRect(0, p - 1, S, 2); x.fillRect(p - 1, 0, 2, S); }
    for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '90,80,70' : '255,250,240'},${r() * 0.12})`; x.fillRect(r() * S, r() * S, 2 + r() * 4, 1 + r() * 3); }
    return done(THREE, c, true);
  }
  /* the shrine's name board: black lacquer, gold border, gold characters
     (an altar of fortune and virtue — the generic name such shrines carry) */
  function makeTempleSign(THREE, cnv) {
    const [c, x] = sized(cnv, 1024, 96);
    const g = x.createLinearGradient(0, 0, 0, 96); g.addColorStop(0, '#1c0e08'); g.addColorStop(1, '#0a0503');
    x.fillStyle = g; x.fillRect(0, 0, 1024, 96);
    x.strokeStyle = '#d4a23e'; x.lineWidth = 6; x.strokeRect(6, 6, 1012, 84);
    const gold = x.createLinearGradient(0, 14, 0, 84); gold.addColorStop(0, '#ffe6a0'); gold.addColorStop(0.5, '#d4a23e'); gold.addColorStop(1, '#a8761e');
    x.fillStyle = gold; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 70px serif';
    x.fillText('福 德 壇', 512, 50);
    x.font = 'bold 22px serif'; x.fillText('有 求 必 應', 130, 50); x.fillText('神 光 普 照', 894, 50);
    return done(THREE, c, false);
  }
