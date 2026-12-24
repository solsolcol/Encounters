  /* ---------------------------------------------- WORLD B's drawn surfaces */
  /* the shrine's floor: old red quarry tiles, worn paler where people stand */
  function makeQuarryTiles(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(61);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const v = 0.85 + r() * 0.2;
      x.fillStyle = `rgb(${(132 * v) | 0},${(52 * v) | 0},${(36 * v) | 0})`; x.fillRect(i * 128, j * 128, 128, 128);
      for (let k = 0; k < 90; k++) { x.fillStyle = `rgba(${r() < 0.5 ? '40,12,8' : '190,120,90'},${r() * 0.18})`; x.fillRect(i * 128 + r() * 128, j * 128 + r() * 128, 2 + r() * 3, 1 + r() * 2); }
    }
    x.fillStyle = '#3a2620'; for (let p = 0; p <= 512; p += 128) { x.fillRect(0, p - 2, S, 4); x.fillRect(p - 2, 0, 4, S); }
    const g = x.createRadialGradient(S / 2, S / 2, 40, S / 2, S / 2, S * 0.7);
    g.addColorStop(0, 'rgba(255,220,190,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0.12)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, true);
  }
  /* the walls' dado: small pale-green glazed tiles to shoulder height, the way
     an old shophouse is tiled; the paint above is plain cream (a material) */
  function makeDadoTiles(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(67);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      const v = 0.92 + r() * 0.1;
      x.fillStyle = `rgb(${(176 * v) | 0},${(206 * v) | 0},${(186 * v) | 0})`; x.fillRect(i * 32, j * 32, 32, 32);
      x.fillStyle = 'rgba(255,255,255,0.16)'; x.fillRect(i * 32 + 3, j * 32 + 3, 10, 4);
    }
    x.fillStyle = '#e8e4d8'; for (let p = 0; p <= S; p += 32) { x.fillRect(0, p - 1, S, 2); x.fillRect(p - 1, 0, 2, S); }
    return done(THREE, c, true);
  }
  /* the black lacquer plaque over the altar, gold characters: "the god's grace
     is boundless" — the phrase every such shrine hangs */
  function makePlaque(THREE, cnv) {
    const [c, x] = sized(cnv, 1024, 256);
    const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#1a0c06'); g.addColorStop(1, '#0a0402');
    x.fillStyle = g; x.fillRect(0, 0, 1024, 256);
    x.strokeStyle = '#d4a23e'; x.lineWidth = 10; x.strokeRect(14, 14, 996, 228);
    x.lineWidth = 3; x.strokeRect(30, 30, 964, 196);
    const gold = x.createLinearGradient(0, 40, 0, 220); gold.addColorStop(0, '#ffe6a0'); gold.addColorStop(0.5, '#d4a23e'); gold.addColorStop(1, '#a8761e');
    x.fillStyle = gold; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 150px serif';
    x.fillText('神 恩 浩 蕩', 512, 132);
    return done(THREE, c, false);
  }
  /* a red altar cloth, gold border, a big gold character in a roundel */
  function makeAltarCloth(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 256), r = rng(71);
    x.fillStyle = '#9a1410'; x.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 600; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '60,0,0' : '200,40,30'},${r() * 0.2})`; x.fillRect(r() * 512, r() * 256, 2, 2); }
    x.strokeStyle = '#e8b84a'; x.lineWidth = 10; x.strokeRect(12, 12, 488, 232);
    x.lineWidth = 3; x.strokeRect(28, 28, 456, 200);
    for (let i = 0; i < 18; i++) { x.fillStyle = '#e8b84a'; x.beginPath(); x.arc(40 + i * 25.6, 244, 6, 0, Math.PI); x.fill(); }   // the fringe's scallops
    x.fillStyle = '#e8b84a'; x.beginPath(); x.arc(256, 124, 70, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#9a1410'; x.beginPath(); x.arc(256, 124, 62, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#ffd86a'; x.font = 'bold 92px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('壇', 256, 128);
    return done(THREE, c, false);
  }
  /* a fu talisman: yellow paper, red brush strokes — a seal at the top, a
     column of strokes down it, and the command character the rite ends on */
  function makeTalisman(THREE, cnv, seed) {
    const [c, x] = sized(cnv, 128, 384), r = rng(seed);
    x.fillStyle = '#f1cf4a'; x.fillRect(0, 0, 128, 384);
    for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '180,130,20' : '255,240,160'},${r() * 0.25})`; x.fillRect(r() * 128, r() * 384, 2, 2); }
    x.strokeStyle = '#c0141a'; x.lineCap = 'round'; x.lineJoin = 'round';
    x.lineWidth = 3; x.strokeRect(8, 8, 112, 368);
    x.fillStyle = '#c0141a'; x.font = 'bold 30px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(['勅', '令', '敕'][(seed | 0) % 3], 64, 34);
    x.lineWidth = 5;
    x.beginPath(); let py = 62; x.moveTo(64, py);
    for (let k = 0; k < 9; k++) { const nx = 30 + r() * 68, ny = py + 18 + r() * 14; x.quadraticCurveTo((nx + 64) / 2 + (r() - 0.5) * 30, (py + ny) / 2, nx, ny); py = ny; }
    x.stroke();
    x.lineWidth = 3;
    for (let k = 0; k < 6; k++) { const yy = 90 + k * 40; x.beginPath(); x.moveTo(22 + r() * 10, yy); x.lineTo(96 + r() * 10, yy + (r() - 0.5) * 8); x.stroke(); }
    x.beginPath(); x.arc(64, 330, 22, 0, Math.PI * 2); x.stroke();
    x.font = 'bold 26px serif'; x.fillText('令', 64, 331);
    return done(THREE, c, false);
  }
  /* door couplets on the five-foot way's pillars: red paper, black characters */
  function makeCouplet(THREE, cnv, words) {
    const [c, x] = sized(cnv, 96, 512);
    x.fillStyle = '#b8160e'; x.fillRect(0, 0, 96, 512);
    x.strokeStyle = '#e8b84a'; x.lineWidth = 4; x.strokeRect(6, 6, 84, 500);
    x.fillStyle = '#1a0c06'; x.font = 'bold 58px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    [...words].forEach((ch, i) => x.fillText(ch, 48, 52 + i * 70));
    return done(THREE, c, false);
  }
  /* the roller shutter's slats, grey and rust-streaked */
  function makeShutter(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 256), r = rng(73);
    for (let y = 0; y < 256; y += 16) {
      const g = x.createLinearGradient(0, y, 0, y + 16);
      g.addColorStop(0, '#9aa0a4'); g.addColorStop(0.45, '#c8ccd0'); g.addColorStop(0.55, '#7c8286'); g.addColorStop(1, '#5c6064');
      x.fillStyle = g; x.fillRect(0, y, 256, 16);
    }
    for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(120,64,30,${0.05 + r() * 0.12})`; x.fillRect(r() * 256, r() * 256, 2 + r() * 3, 10 + r() * 50); }
    return done(THREE, c, true);
  }
  /* v21.8 · THE STREET'S SURFACES (buildStreet). The signboards: every shop's
     name in Chinese over its English, two across and twelve down a 1024
     sheet (512 × 80 a board, a fascia's own proportion), then three years for
     the Art Deco parapets. World art, not the sheet's (v14.5's jetty sign). */
  const STREET_SIGNS = [
    ['新华茶室', 'SIN WAH KOPITIAM', '#a8160e', '#ffd860', '#ffe9b0'],              // 0 the kopitiam (lit)
    ['万兴百货 24小时', 'BAN HIN MINIMART · OPEN 24 HOURS', '#f4f6f8', '#c41a10', '#1a3a8a'],   // 1 the minimart (lit)
    ['合兴五金', 'HUP HING HARDWARE', '#141414', '#e0b04a', '#e0b04a'],
    ['顺利药行', 'SOON LEE MEDICAL HALL', '#1e5a3a', '#f4f0e0', '#f4f0e0'],           // 3 (its blade sign too)
    ['金星理发室', 'KIM SENG BARBER', '#f2f2ee', '#1a3a8a', '#c41a10'],
    ['协和布行', 'HIAP HOE TEXTILES', '#141414', '#e0b04a', '#e0b04a'],
    ['福记鸡饭', 'HOCK KEE CHICKEN RICE', '#b8241a', '#ffe070', '#ffffff'],
    ['东方照相馆', 'TONG FONG PHOTO STUDIO', '#f4f2ea', '#b01c14', '#202020'],
    ['和平金庄', 'WO PENG GOLDSMITH', '#8a1410', '#f0c860', '#f0c860'],
    ['南洋印务', 'NAN YANG PRINTING PRESS', '#1e4a6a', '#f4f0e0', '#f4f0e0'],
    ['永安当', 'WING ON PAWNSHOP', '#141414', '#e0b04a', '#e0b04a'],                 // 10 (its blade sign too)
    ['大同电器', 'TAI TONG ELECTRICAL', '#f2f2ee', '#1a4a9a', '#1a4a9a'],
    ['仁爱诊所', 'JIN AI CLINIC · 24 HR', '#f6f8f6', '#1a7a4a', '#1a7a4a'],           // 12 the clinic (always lit)
    ['长春堂中医', 'CHEONG CHUN TONG · TCM', '#2a1a10', '#e0b04a', '#e0b04a'],
    ['美华眼镜', 'MEI HUA OPTICAL', '#f2f2ee', '#c41a10', '#202020'],
    ['振兴海味', 'CHIN HIN DRIED GOODS', '#b8241a', '#ffe070', '#ffffff'],
  ];
  function makeStreetSigns(THREE, cnv) {
    const [c, x] = sized(cnv, 1024, 1024);
    x.fillStyle = '#1a1a1a'; x.fillRect(0, 0, 1024, 1024);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    STREET_SIGNS.forEach(([zh, en, bg, fg, fg2], i) => {
      const cx = (i % 2) * 512, cy = Math.floor(i / 2) * 80;
      x.fillStyle = bg; x.fillRect(cx + 2, cy + 2, 508, 76);
      x.strokeStyle = fg; x.lineWidth = 3; x.strokeRect(cx + 8, cy + 7, 496, 66);
      x.fillStyle = fg; x.font = 'bold 40px serif'; x.fillText(zh, cx + 256, cy + 33, 460);
      x.fillStyle = fg2; x.font = 'bold 14px sans-serif'; x.fillText(en, cx + 256, cy + 63, 460);
    });
    ['1931', '1938', '1949'].forEach((yr, k) => {                     // cells 16-18: the parapets' years, in relief
      const i = 16 + k, cx = (i % 2) * 512, cy = Math.floor(i / 2) * 80;
      x.fillStyle = '#e8e2d2'; x.fillRect(cx, cy, 512, 80);
      x.strokeStyle = '#b8b0a0'; x.lineWidth = 6; x.strokeRect(cx + 60, cy + 8, 392, 64);
      x.fillStyle = '#8a8274'; x.font = 'bold 50px serif'; x.fillText(yr, cx + 256, cy + 42);
    });
    return done(THREE, c, false);
  }
  /* the French windows, eight across a 1024 × 320 sheet (each 128 × 320, the
     window's own proportion): 0 louvred shutters shut (grey: the vertex colour
     paints them green, brown, blue), 1 one leaf ajar on a lit room, 2 a lit
     room, 3 a room under a tube, 4 dark glass, 5 open on the dark, 6 curtains
     lit from behind, 7 glass behind an iron grille */
  function makeStreetWindows(THREE, cnv) {
    const [c, x] = sized(cnv, 1024, 320);
    const cell = (i, f) => { x.save(); x.translate(i * 128, 0); x.beginPath(); x.rect(0, 0, 128, 320); x.clip(); f(); x.restore(); };
    const leaf = (lx, base, slat) => {
      x.fillStyle = base; x.fillRect(lx, 4, 58, 312);
      x.fillStyle = slat; for (let y = 12; y < 310; y += 8) x.fillRect(lx + 6, y, 46, 3);
      x.strokeStyle = slat; x.lineWidth = 5; x.strokeRect(lx + 3, 7, 52, 306); x.fillRect(lx + 3, 152, 52, 7);
    };
    const room = (top, bottom) => { const g = x.createLinearGradient(0, 0, 0, 320); g.addColorStop(0, top); g.addColorStop(1, bottom); x.fillStyle = g; x.fillRect(0, 0, 128, 320); };
    const frame = () => { x.strokeStyle = '#2a2420'; x.lineWidth = 7; x.strokeRect(3, 3, 122, 314); x.fillStyle = '#2a2420'; x.fillRect(61, 0, 6, 320); };
    cell(0, () => { x.fillStyle = '#1c1c1c'; x.fillRect(0, 0, 128, 320); leaf(4, '#d8d8d8', '#5a5a5a'); leaf(66, '#d0d0d0', '#565656'); });
    cell(1, () => { room('#ffe2a0', '#c8884a'); x.fillStyle = 'rgba(70,34,12,0.4)'; x.fillRect(84, 70, 28, 120); leaf(4, '#6a4a2a', '#2a1a0e'); x.fillStyle = '#3a2618'; x.fillRect(104, 4, 22, 312); });
    cell(2, () => {
      room('#ffe6b0', '#cc8a48');
      x.fillStyle = 'rgba(255,250,224,0.95)'; x.beginPath(); x.ellipse(64, 44, 26, 11, 0, 0, Math.PI * 2); x.fill();   // a lampshade's glow
      x.fillStyle = 'rgba(96,44,20,0.55)'; x.fillRect(0, 0, 24, 320); x.fillRect(104, 0, 24, 320);                    // the curtains, drawn back
      x.fillStyle = 'rgba(60,30,14,0.5)'; x.fillRect(30, 206, 68, 7); x.fillRect(38, 172, 11, 34); x.fillRect(72, 162, 17, 44);   // a shelf, its things
      frame();
    });
    cell(3, () => {
      room('#eaf4ff', '#a6bacc');
      x.fillStyle = '#ffffff'; x.fillRect(18, 26, 92, 9);                                                              // the tube
      x.fillStyle = 'rgba(40,60,80,0.4)'; x.fillRect(32, 120, 28, 42); x.fillStyle = 'rgba(200,40,30,0.6)'; x.fillRect(34, 122, 24, 9);   // a calendar
      x.strokeStyle = 'rgba(30,40,50,0.5)'; x.lineWidth = 3; x.beginPath(); x.arc(86, 84, 20, 0, Math.PI * 2); x.stroke();   // a fan
      frame();
    });
    cell(4, () => {
      room('#283038', '#12161c');
      x.fillStyle = 'rgba(160,184,206,0.14)'; x.beginPath(); x.moveTo(8, 300); x.lineTo(60, 18); x.lineTo(82, 18); x.lineTo(30, 300); x.fill();
      frame(); x.fillRect(0, 104, 128, 5); x.fillRect(0, 212, 128, 5);
    });
    cell(5, () => { room('#0c0c0e', '#060607'); leaf(-34, '#b8b8b8', '#4a4a4a'); leaf(104, '#b0b0b0', '#484848'); });
    cell(6, () => { room('#ffb868', '#c26a2a'); x.fillStyle = 'rgba(120,40,10,0.32)'; for (let k = 0; k < 9; k++) x.fillRect(6 + k * 13, 0, 5, 320); frame(); });
    cell(7, () => {
      room('#20242a', '#0e1014');
      x.strokeStyle = '#4a4c50'; x.lineWidth = 4;
      for (let k = 1; k < 8; k++) { x.beginPath(); x.moveTo(k * 16, 0); x.lineTo(k * 16, 320); x.stroke(); }
      for (let k = 1; k < 10; k++) { x.beginPath(); x.moveTo(0, k * 32); x.lineTo(128, k * 32); x.stroke(); }
      frame();
    });
    return done(THREE, c, false);
  }
  /* a fanlight over a window: radial glazing bars in a half-round, drawn in
     the canvas's top half (a half-disc's UVs run v 0.5…1); grey, so a lit
     room's warm and the night's dark both come from what it is drawn with */
  function makeFanlight(THREE, cnv) {
    const [c, x] = cnv(256);
    x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256);
    const g = x.createRadialGradient(128, 128, 10, 128, 128, 124); g.addColorStop(0, '#dcdcdc'); g.addColorStop(1, '#9a9a9a');
    x.fillStyle = g; x.beginPath(); x.arc(128, 128, 124, Math.PI, 0); x.fill();
    x.strokeStyle = '#2a2420'; x.lineWidth = 8;
    for (let k = 0; k <= 6; k++) { const a = Math.PI + k * Math.PI / 6; x.beginPath(); x.moveTo(128, 128); x.lineTo(128 + Math.cos(a) * 124, 128 + Math.sin(a) * 124); x.stroke(); }
    x.beginPath(); x.arc(128, 128, 122, Math.PI, 0); x.stroke(); x.beginPath(); x.arc(128, 128, 42, Math.PI, 0); x.stroke();
    return done(THREE, c, false);
  }
  /* the Peranakan balustrade before a first-floor French window: green-glazed
     vase balusters between white rails */
  function makeBalustrade(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 128);
    x.fillStyle = '#1c1c1c'; x.fillRect(0, 0, 256, 128);
    x.fillStyle = '#efeae0'; x.fillRect(0, 0, 256, 16); x.fillRect(0, 112, 256, 16);
    for (let k = 0; k < 8; k++) {
      const cx = 16 + k * 32, g = x.createLinearGradient(cx - 11, 0, cx + 11, 0);
      g.addColorStop(0, '#1a5038'); g.addColorStop(0.5, '#56aa82'); g.addColorStop(1, '#1a5038');
      x.fillStyle = g; x.beginPath(); x.moveTo(cx - 6, 16); x.quadraticCurveTo(cx - 15, 62, cx - 5, 100); x.lineTo(cx - 9, 112); x.lineTo(cx + 9, 112); x.lineTo(cx + 5, 100); x.quadraticCurveTo(cx + 15, 62, cx + 6, 16); x.fill();
    }
    return done(THREE, c, false);
  }
  /* an air-conditioner's face: its fan behind a round grille */
  function makeAcFront(THREE, cnv) {
    const [c, x] = cnv(128);
    x.fillStyle = '#dcdad2'; x.fillRect(0, 0, 128, 128);
    x.fillStyle = '#44464a'; x.beginPath(); x.arc(64, 64, 52, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#9a9a96'; x.lineWidth = 3;
    for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(64, 64, 10 + k * 8, 0, Math.PI * 2); x.stroke(); }
    x.beginPath(); x.moveTo(12, 64); x.lineTo(116, 64); x.moveTo(64, 12); x.lineTo(64, 116); x.stroke();
    return done(THREE, c, false);
  }
  /* the blade signs out over the five-foot way: the pawnshop's 当 on its red
     disc, the medical hall's name down a green board */
  function makeBladeSigns(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 512);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#e8b84a'; x.fillRect(0, 0, 128, 512); x.strokeStyle = '#8a1410'; x.lineWidth = 6; x.strokeRect(5, 5, 118, 502);
    x.fillStyle = '#b8160e'; x.beginPath(); x.arc(64, 92, 50, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#ffe9a0'; x.font = 'bold 64px serif'; x.fillText('当', 64, 94);
    x.fillStyle = '#8a1410'; x.font = 'bold 52px serif'; ['永', '安'].forEach((ch, i) => x.fillText(ch, 64, 214 + i * 72));
    x.font = 'bold 20px sans-serif'; x.fillText('PAWN', 64, 392);
    x.fillStyle = '#1e6a44'; x.fillRect(128, 0, 128, 512); x.strokeStyle = '#f0e8c8'; x.lineWidth = 6; x.strokeRect(133, 5, 118, 502);
    x.fillStyle = '#f4f0e0'; x.font = 'bold 56px serif'; ['顺', '利', '药', '行'].forEach((ch, i) => x.fillText(ch, 192, 72 + i * 100));
    return done(THREE, c, false);
  }
  /* pan tiles: half-round channels running down the slope (the canvas's v,
     which a roof's top face takes from z), their courses staggered, moss */
  function makePanTiles(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(2113);
    x.fillStyle = '#6e3424'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 8; i++) {
      const cx = i * 32, g = x.createLinearGradient(cx, 0, cx + 32, 0);
      g.addColorStop(0, '#4e2416'); g.addColorStop(0.5, '#a65a3a'); g.addColorStop(1, '#4e2416');
      x.fillStyle = g; x.fillRect(cx + 2, 0, 28, S);
      for (let j = 0; j < 8; j++) { x.fillStyle = `rgba(28,12,6,${0.35 + r() * 0.2})`; x.fillRect(cx + 2, j * 32 + (i % 2) * 16, 28, 3); }
    }
    for (let k = 0; k < 120; k++) { x.fillStyle = `rgba(24,34,22,${r() * 0.2})`; x.fillRect(r() * S, r() * S, 2 + r() * 8, 2 + r() * 8); }
    return done(THREE, c, true);
  }
  /* the planting strip's grass, cut short */
  function makeVerge(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(2117);
    x.fillStyle = '#34522a'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 3000; i++) { const v = r(); x.fillStyle = `rgba(${(40 + v * 60) | 0},${(70 + v * 70) | 0},${(30 + v * 30) | 0},0.7)`; x.fillRect(r() * S, r() * S, 1, 2 + r() * 4); }
    return done(THREE, c, true);
  }
  /* an HDB block at night: sixteen storeys of sixteen bays, most windows dark,
     some lit warm or cool, and every floor's corridor lights on — the line of
     small cold lights that is an HDB block after dark */
  function makeHdbNight(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(2119);
    x.fillStyle = '#1e2129'; x.fillRect(0, 0, S, S);
    for (let f = 0; f < 16; f++) {
      const y = f * 32;
      x.fillStyle = '#292d36'; x.fillRect(0, y + 25, S, 7);
      for (let k = 0; k < 16; k++) {
        const v = r();
        x.fillStyle = v < 0.18 ? '#f2c878' : v < 0.27 ? '#d8eaff' : v < 0.32 ? '#ffe2a8' : '#12141a';
        x.fillRect(k * 32 + 6, y + 7, 20, 14);
      }
      x.fillStyle = 'rgba(222,236,255,0.9)'; for (let k = 0; k < 8; k++) x.fillRect(k * 64 + 29, y + 26, 6, 3);
    }
    return done(THREE, c, true);
  }
  /* the kopitiam's back wall, under its tubes: the drinks stall's red menu
     board, its tins, its counter, a clock and a calendar */
  function makeKopiBack(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 256);
    const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#f6e8c8'); g.addColorStop(1, '#d6c29e'); x.fillStyle = g; x.fillRect(0, 0, 512, 256);
    x.fillStyle = '#a8160e'; x.fillRect(70, 14, 372, 72);
    x.fillStyle = '#ffe9b0'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 28px serif'; x.fillText('咖啡  茶  美禄  冰水', 256, 40);
    x.font = 'bold 15px sans-serif'; x.fillText('KOPI 1.40   TEH 1.50   MILO 1.80   ICE 0.30', 256, 70);
    for (let k = 0; k < 14; k++) { x.fillStyle = ['#c8a020', '#d8d8d0', '#2a6a3a', '#b82a1a'][k % 4]; x.fillRect(56 + k * 30, 112, 18, 28); }
    x.fillStyle = '#5a3a20'; x.fillRect(48, 140, 416, 6);
    x.fillStyle = '#e8e4dc'; x.fillRect(40, 148, 432, 8); x.fillStyle = '#6a3a1e'; x.fillRect(40, 156, 432, 100);
    x.fillStyle = '#f8f8f4'; x.beginPath(); x.arc(472, 50, 22, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#222'; x.lineWidth = 3; x.stroke();
    x.beginPath(); x.moveTo(472, 50); x.lineTo(472, 34); x.moveTo(472, 50); x.lineTo(484, 55); x.stroke();
    x.fillStyle = '#e8e8e0'; x.fillRect(14, 20, 42, 58); x.fillStyle = '#c41a10'; x.fillRect(14, 20, 42, 15);
    return done(THREE, c, false);
  }
  /* the minimart's back wall: shelves of everything, its banner over them */
  function makeMartBack(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 256), r = rng(2123);
    x.fillStyle = '#eef2f4'; x.fillRect(0, 0, 512, 256);
    for (let s = 0; s < 4; s++) {
      const y = 40 + s * 52;
      for (let k = 0; k < 60; k++) { const h = 10 + r() * 26; x.fillStyle = `hsl(${(r() * 360) | 0},60%,${(45 + r() * 25) | 0}%)`; x.fillRect(k * 8.5, y + 40 - h, 4 + r() * 8, h); }
      x.fillStyle = '#9aa2a8'; x.fillRect(0, y + 40, 512, 5);
    }
    x.fillStyle = '#1a3a8a'; x.fillRect(0, 0, 512, 30);
    x.fillStyle = '#ffffff'; x.font = 'bold 17px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DRINKS · SNACKS · TOILETRIES · 日用品', 256, 16);
    return done(THREE, c, false);
  }
  /* the assistant's board: today's consultations and numbers */
  function makeQueueBoard(THREE, cnv) {
    const [c, x] = sized(cnv, 384, 256);
    x.fillStyle = '#f4f2ea'; x.fillRect(0, 0, 384, 256);
    x.strokeStyle = '#8a1a10'; x.lineWidth = 8; x.strokeRect(4, 4, 376, 248);
    x.fillStyle = '#8a1a10'; x.font = 'bold 34px sans-serif'; x.textAlign = 'center'; x.fillText('今晚问事', 192, 48);
    x.fillStyle = '#2a2a2a'; x.font = 'bold 20px sans-serif'; x.fillText('CONSULTATION TONIGHT', 192, 78);
    x.font = '22px sans-serif'; x.textAlign = 'left';
    ['8:00 PM  — 11:00 PM', '号码  No.   12', '请勿拍照  No photos'].forEach((t, i) => x.fillText(t, 36, 126 + i * 40));
    return done(THREE, c, false);
  }
  /* a red paper lantern's skin: the character for blessing on it */
  /* (1024 × 512 since v21.1: ending B's close-up of the door's lantern showed a soft, blurred character at 256) */
  function makeLanternSkin(THREE, cnv) {
    const [c, x] = sized(cnv, 1024, 512);
    const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#a8140c'); g.addColorStop(0.5, '#e8301c'); g.addColorStop(1, '#a8140c');
    x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
    x.strokeStyle = 'rgba(80,0,0,0.35)'; x.lineWidth = 6; for (let i = 0; i < 1024; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 512); x.stroke(); }
    x.fillStyle = '#ffd86a'; x.font = 'bold 240px serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.shadowColor = 'rgba(90,10,0,0.55)'; x.shadowBlur = 6;
    x.fillText('福', 256, 264); x.fillText('福', 768, 264);
    return done(THREE, c, true);
  }
  /* the shophouse's ceiling: the upper floor's planks, stained dark, the
     joints between them darker still */
  function makeCeilBoards(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(89);
    for (let i = 0; i < 8; i++) {
      const v = 0.85 + r() * 0.25;
      x.fillStyle = `rgb(${(92 * v) | 0},${(68 * v) | 0},${(50 * v) | 0})`; x.fillRect(0, i * 32, S, 32);
      for (let k = 0; k < 30; k++) { x.fillStyle = `rgba(40,26,16,${r() * 0.25})`; x.fillRect(r() * S, i * 32 + r() * 30, 20 + r() * 60, 1); }
      x.fillStyle = '#21160e'; x.fillRect(0, i * 32, S, 2);
    }
    return done(THREE, c, true);
  }
  /* the lorong's asphalt: dark, grained, a few repairs */
  function makeAsphalt(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(79);
    x.fillStyle = '#26262a'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 2600; i++) { const v = 20 + r() * 40; x.fillStyle = `rgba(${v},${v},${v + 4},${0.3 + r() * 0.4})`; x.fillRect(r() * S, r() * S, 1 + r() * 2, 1 + r() * 2); }
    for (let i = 0; i < 3; i++) { x.fillStyle = 'rgba(14,14,16,0.55)'; x.fillRect(r() * S, r() * S, 30 + r() * 60, 20 + r() * 40); }
    return done(THREE, c, true);
  }
