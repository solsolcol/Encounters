  /* ====================================================== THE FILM SETS' DRAWN SURFACES (CP6)
     His shop at dawn in a Singapore neighbourhood mall, the taxi home in the rain, Pong's pickup from the inside. Every
     sheet drawn on a canvas, every one this chapter's own (FRESH). The words on them are world art: a carton says what is
     printed on it, a corridor's shops say their own names (generic: no real brand). */
  /* terrazzo: a pale cement ground, chips of grey, black, white and a little terracotta, brass divider lines every tile */
  function makeTerrazzo(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(4801);
    x.fillStyle = '#d6d2ca'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 40; i++) blobWrap2(x, S, r() * S, r() * S, 40 + r() * 80, r() < 0.5 ? 'rgba(240,236,228,0.18)' : 'rgba(150,144,134,0.12)');
    const chip = (col, n, s0, s1) => {
      for (let i = 0; i < n; i++) {
        const px = r() * S, py = r() * S, s = s0 + r() * (s1 - s0), k = 4 + (r() * 3 | 0);
        x.fillStyle = col; x.beginPath();
        for (let j = 0; j < k; j++) { const a = j / k * Math.PI * 2 + r() * 0.6, rr = s * (0.6 + r() * 0.5); const fx = px + Math.cos(a) * rr, fy = py + Math.sin(a) * rr; if (j) x.lineTo(fx, fy); else x.moveTo(fx, fy); }
        x.closePath(); x.fill();
      }
    };
    chip('rgba(120,116,110,0.85)', 900, 1.5, 4); chip('rgba(40,38,36,0.85)', 600, 1.2, 3.5); chip('rgba(250,248,244,0.9)', 700, 1.2, 3.5);
    chip('rgba(168,104,80,0.75)', 120, 1.2, 3); chip('rgba(92,122,106,0.6)', 50, 1, 2.5);
    x.fillStyle = 'rgba(176,146,92,0.85)'; x.fillRect(0, 0, S, 2); x.fillRect(0, 0, 2, S);    // the brass strip at the tile's edge
    return done(THREE, c, true);
  }
  /* the shop's floor: 600 mm porcelain, a soft grey-white, thin pale grout */
  function makeShopTiles(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4803);
    x.fillStyle = '#e2e0dc'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 18; i++) blobWrap2(x, S, r() * S, r() * S, 30 + r() * 60, 'rgba(200,198,194,0.16)');
    speckle(x, S, S, r, 1400, '170,168,164', 0.05, 0.16, 1, 2);
    x.fillStyle = 'rgba(182,178,170,0.9)'; x.fillRect(0, 0, S, 2); x.fillRect(0, 0, 2, S);
    return done(THREE, c, true);
  }
  /* (v24.22) THE SHOP'S DRAWN THINGS — the panel behind its altar, its framed yantras, the yantra cloths hung from its
     ceiling, its clock, its PayNow stand, its banner and his laptop's sales. A yantra's script is drawn as Khom-like
     letters (a loop, a stem, a hook — no font carries Khom), which reads as script at the size a shop's print is seen */
  function khomGlyph(x, cx, cy, s, r) {
    x.beginPath(); x.arc(cx - s * 0.18, cy - s * 0.3, s * 0.13, 0, Math.PI * 2);                 // the head loop
    x.moveTo(cx - s * 0.05, cy - s * 0.3); x.lineTo(cx - s * 0.05, cy + s * 0.32);                 // the stem
    const t = r();
    if (t < 0.4) { x.moveTo(cx - s * 0.05, cy + s * 0.32); x.quadraticCurveTo(cx + s * 0.3, cy + s * 0.38, cx + s * 0.28, cy); }
    else if (t < 0.75) { x.moveTo(cx - s * 0.05, cy - s * 0.05); x.quadraticCurveTo(cx + s * 0.36, cy - s * 0.25, cx + s * 0.22, cy + s * 0.3); }
    else { x.moveTo(cx + s * 0.25, cy - s * 0.32); x.lineTo(cx + s * 0.25, cy + s * 0.32); x.moveTo(cx - s * 0.05, cy + s * 0.02); x.lineTo(cx + s * 0.25, cy + s * 0.02); }
    x.stroke();
  }
  /* the panel behind the shop's altar: red lacquer, a gold double border with a band of kanok flames, and behind where
     the Buddha sits a gold flame-arch with rays (the halo the Chinnarat images carry), gold rosettes on a lattice */
  function makeAltarPanel(THREE, cnv) {
    const W = 512, H = 666, [c, x] = sized(cnv, W, H), r = rng(4941);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a0a0e'); g.addColorStop(0.5, '#8a1216'); g.addColorStop(1, '#4e080c');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(214,170,76,0.22)'; x.lineWidth = 1.5;                                     // the lattice
    for (let k = -H; k < W + H; k += 46) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k + H, H); x.stroke(); x.beginPath(); x.moveTo(k, H); x.lineTo(k + H, 0); x.stroke(); }
    x.fillStyle = 'rgba(226,182,84,0.55)';
    for (let yy = 23; yy < H; yy += 46) for (let xx = (yy / 46 | 0) % 2 ? 23 : 0; xx < W; xx += 46) { x.beginPath(); for (let p = 0; p < 8; p++) { const a = p * Math.PI / 4; x.lineTo(xx + Math.cos(a) * (p % 2 ? 2.5 : 6), yy + Math.sin(a) * (p % 2 ? 2.5 : 6)); } x.fill(); }
    x.strokeStyle = '#d8ae50'; x.lineWidth = 6; x.strokeRect(14, 14, W - 28, H - 28); x.lineWidth = 2; x.strokeRect(30, 30, W - 60, H - 60);
    x.fillStyle = '#d8ae50';                                                                       // the kanok flames along the border
    const flame = (fx, fy, a) => { x.save(); x.translate(fx, fy); x.rotate(a); x.beginPath(); x.moveTo(-6, 4); x.quadraticCurveTo(-7, -6, 0, -12); x.quadraticCurveTo(2, -4, 6, 4); x.closePath(); x.fill(); x.restore(); };
    for (let xx = 40; xx < W - 30; xx += 18) { flame(xx, 25, 0); flame(xx, H - 25, Math.PI); }
    for (let yy = 40; yy < H - 30; yy += 18) { flame(25, yy, -Math.PI / 2); flame(W - 25, yy, Math.PI / 2); }
    const hx = W / 2, hy = H * 0.44, rw = 150, rh = 250;                                             // the halo behind the Buddha
    const rays = x.createRadialGradient(hx, hy - 20, 10, hx, hy - 20, 260); rays.addColorStop(0, 'rgba(255,214,120,0.55)'); rays.addColorStop(1, 'rgba(255,214,120,0)');
    x.fillStyle = rays; x.beginPath(); x.moveTo(hx - rw, hy + rh * 0.55); x.quadraticCurveTo(hx - rw, hy - rh * 0.2, hx, hy - rh * 0.62); x.quadraticCurveTo(hx + rw, hy - rh * 0.2, hx + rw, hy + rh * 0.55); x.closePath(); x.fill();
    x.strokeStyle = '#e4bc5c'; x.lineWidth = 7;
    x.beginPath(); x.moveTo(hx - rw, hy + rh * 0.55); x.quadraticCurveTo(hx - rw, hy - rh * 0.2, hx, hy - rh * 0.62); x.quadraticCurveTo(hx + rw, hy - rh * 0.2, hx + rw, hy + rh * 0.55); x.stroke();
    x.fillStyle = '#e4bc5c';
    for (const side of [-1, 1]) for (let k = 0; k <= 10; k++) {                                    // flames along the arch's rim, pointing out
      const t = k / 10, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, d = t * t;
      const px = a * (hx + side * rw) + b * (hx + side * rw) + d * hx, py = a * (hy + rh * 0.55) + b * (hy - rh * 0.2) + d * (hy - rh * 0.62);
      const tx = 2 * (1 - t) * 0 + 2 * t * (hx - (hx + side * rw)), ty = 2 * (1 - t) * (-rh * 0.75) + 2 * t * (-rh * 0.42);   // the curve's direction
      flame(px, py, Math.atan2(ty, tx) + (side < 0 ? 0 : Math.PI));                              // the tip along the outward normal
    }
    x.strokeStyle = 'rgba(228,188,92,0.5)'; x.lineWidth = 2;
    for (let k = 0; k < 24; k++) { const a = -Math.PI * (0.08 + 0.84 * k / 23); x.beginPath(); x.moveTo(hx + Math.cos(a) * 40, hy - 40 + Math.sin(a) * 40); x.lineTo(hx + Math.cos(a) * 125, hy - 40 + Math.sin(a) * 140); x.stroke(); }
    speckle(x, W, H, r, 900, '255,220,150', 0.02, 0.06, 1, 2);
    return done(THREE, c, false);
  }
  /* a framed yantra on cream paper in red and black ink: 0 the nine spires (Gao Yord), 1 the five rows (Ha Taew) */
  function makeYantPrint(THREE, cnv, k) {
    const W = 256, H = 346, [c, x] = sized(cnv, W, H), r = rng(4943 + k);
    x.fillStyle = '#efe4c8'; x.fillRect(0, 0, W, H);
    speckle(x, W, H, r, 500, '150,120,80', 0.03, 0.08, 1, 2);
    x.strokeStyle = '#8a1414'; x.lineWidth = 3; x.strokeRect(12, 12, W - 24, H - 24); x.lineWidth = 1; x.strokeRect(18, 18, W - 36, H - 36);
    x.strokeStyle = '#1a1414'; x.lineWidth = 2;
    if (k === 0) {                                                                                 // nine spires over a grid
      for (let s = 0; s < 9; s++) { const bx0 = 40 + s * 20; x.beginPath(); x.moveTo(bx0, 210); x.lineTo(bx0 + 10, 70 + Math.abs(s - 4) * 22); x.lineTo(bx0 + 20, 210); x.stroke(); }
      for (let s = 0; s < 3; s++) { x.beginPath(); x.arc(128, 70 - s * 14, 6 + s * 2, 0, Math.PI * 2); x.stroke(); }
      x.strokeRect(36, 214, W - 72, 70);
      for (let row = 0; row < 2; row++) for (let col = 0; col < 7; col++) khomGlyph(x, 52 + col * 25, 236 + row * 30, 16, r);
    } else {                                                                                       // five rows of script under an unalome
      x.beginPath(); for (let a = 0; a < Math.PI * 5; a += 0.2) { const rr = 3 + a * 2.6; x.lineTo(128 + Math.cos(a) * rr * 0.5, 72 - a * 2.2 + Math.sin(a) * rr * 0.3); } x.stroke();
      x.beginPath(); x.moveTo(128, 72); x.lineTo(128, 96); x.stroke();
      for (let row = 0; row < 5; row++) { x.beginPath(); x.moveTo(30, 108 + row * 42); x.lineTo(W - 30, 108 + row * 42); x.stroke();
        for (let col = 0; col < 8; col++) khomGlyph(x, 44 + col * 24, 128 + row * 42, 17, r); }
    }
    x.fillStyle = '#8a1414'; x.beginPath(); x.arc(W - 48, H - 46, 14, 0, Math.PI * 2); x.fill();     // the temple's seal
    return done(THREE, c, false);
  }
  /* (v24.22) a certificate of a piece's authenticity, as the dealers frame them: cream paper inside a gold rule and a red
     one, its heading in Thai and in English, the piece it names, its checked lines, a gold seal on two ribbons, a signature */
  function makeCertificate(THREE, cnv, k) {
    const W = 256, H = 340, [c, x] = sized(cnv, W, H), r = rng(4961 + k);
    x.fillStyle = '#f4ecd8'; x.fillRect(0, 0, W, H);
    speckle(x, W, H, r, 300, '150,120,80', 0.02, 0.06, 1, 2);
    x.strokeStyle = '#b08a2a'; x.lineWidth = 6; x.strokeRect(10, 10, W - 20, H - 20);
    x.strokeStyle = '#8a1414'; x.lineWidth = 1.5; x.strokeRect(20, 20, W - 40, H - 40);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillStyle = '#8a1414'; x.font = `bold 24px ${THAI_FONT}`; x.fillText('ใบรับรองพระแท้', W / 2, 50);
    x.fillStyle = '#5a4a2a'; x.font = 'bold 12px Georgia, "Times New Roman", serif'; x.fillText('CERTIFICATE OF AUTHENTICITY', W / 2, 74);
    x.fillStyle = '#2a2014'; x.font = `bold 17px ${THAI_FONT}`;
    x.fillText(['พระสมเด็จ วัดระฆัง', 'พระขุนแผน วัดบ้านกร่าง', 'เหรียญหลวงพ่อ', 'จตุคามรามเทพ', 'พระปิดตา', 'ตะกรุด'][k % 6], W / 2, 106);
    x.font = `13px ${THAI_FONT}`; x.fillStyle = '#3a3020';
    ['ได้ตรวจสอบแล้วเป็นพระแท้', 'เนื้อและพิมพ์ถูกต้อง', 'สภาพสวยเดิม'].forEach((t, i) => x.fillText(t, W / 2, 138 + i * 22));
    const sx0 = 70, sy0 = 250;                                                                     // the seal
    x.fillStyle = '#a8141a'; x.beginPath(); x.moveTo(sx0 - 12, sy0); x.lineTo(sx0 - 22, sy0 + 46); x.lineTo(sx0 - 10, sy0 + 38); x.lineTo(sx0 - 2, sy0 + 50); x.lineTo(sx0 + 2, sy0); x.fill();
    x.beginPath(); x.moveTo(sx0 + 12, sy0); x.lineTo(sx0 + 22, sy0 + 46); x.lineTo(sx0 + 10, sy0 + 38); x.lineTo(sx0 + 2, sy0 + 50); x.lineTo(sx0 - 2, sy0); x.fill();
    const g = x.createRadialGradient(sx0 - 6, sy0 - 6, 2, sx0, sy0, 26); g.addColorStop(0, '#f6dc7a'); g.addColorStop(1, '#a8801e');
    x.fillStyle = g; x.beginPath(); for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, rr = i % 2 ? 22 : 26; x.lineTo(sx0 + Math.cos(a) * rr, sy0 + Math.sin(a) * rr); } x.fill();
    x.strokeStyle = '#7a5a10'; x.lineWidth = 1; x.beginPath(); x.arc(sx0, sy0, 15, 0, Math.PI * 2); x.stroke();
    x.strokeStyle = '#3a3020'; x.lineWidth = 1; x.beginPath(); x.moveTo(140, 282); x.lineTo(226, 282); x.stroke();   // the signature's line,
    x.strokeStyle = '#1a2a6a'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(146, 276);                                 // and the signature
    for (let i = 0; i < 9; i++) x.quadraticCurveTo(152 + i * 8, 262 + r() * 14, 158 + i * 8, 274 + r() * 4); x.stroke();
    x.fillStyle = '#5a4a2a'; x.font = `11px ${THAI_FONT}`; x.fillText('ผู้ตรวจสอบ', 183, 296);
    return done(THREE, c, false);
  }
  /* a printed pha yant cloth: the cloth's colour, an ink border, a yantra of squares and script under an unalome, a
     fringe of threads at its foot */
  function makePhaYantCloth(THREE, cnv, bg, ink, k) {   // (its own name: the master's room has its makeYantCloth, and a second declaration of one name silently replaces the first)
    const W = 256, H = 402, [c, x] = sized(cnv, W, H), r = rng(4951 + k);
    x.fillStyle = bg; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${(r() * 0.05).toFixed(3)})`; x.fillRect(r() * W, r() * H, 1, 2 + r() * 6); }
    x.strokeStyle = ink; x.fillStyle = ink; x.lineWidth = 3; x.strokeRect(14, 14, W - 28, H - 46); x.lineWidth = 1.5; x.strokeRect(22, 22, W - 44, H - 62);
    x.beginPath(); for (let a = 0; a < Math.PI * 4; a += 0.2) { const rr = 2 + a * 2.2; x.lineTo(128 + Math.cos(a) * rr * 0.5, 64 - a * 1.8 + Math.sin(a) * rr * 0.3); } x.stroke();
    const n = 3 + (k % 2), cs = 150 / n, ox = 128 - 75, oy = 92;
    for (let i = 0; i <= n; i++) { x.beginPath(); x.moveTo(ox, oy + i * cs); x.lineTo(ox + 150, oy + i * cs); x.moveTo(ox + i * cs, oy); x.lineTo(ox + i * cs, oy + 150); x.stroke(); }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) khomGlyph(x, ox + (j + 0.5) * cs, oy + (i + 0.5) * cs, cs * 0.6, r);
    for (let row = 0; row < 3; row++) for (let col = 0; col < 7; col++) khomGlyph(x, 44 + col * 28, 272 + row * 26, 15, r);
    x.fillStyle = bg; x.fillRect(0, H - 30, W, 30);
    x.strokeStyle = bg; x.lineWidth = 2; for (let xx = 4; xx < W; xx += 5) { x.beginPath(); x.moveTo(xx, H - 32); x.lineTo(xx + (r() - 0.5) * 3, H - 4 - r() * 10); x.stroke(); }
    return done(THREE, c, false);
  }
  /* the shop's wall clock: ten past seven in the morning, when he opens */
  function makeShopClock(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#f6f4ee'; x.beginPath(); x.arc(128, 128, 126, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#1a1a1a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'bold 30px Arial, Helvetica, sans-serif';
    for (let h = 1; h <= 12; h++) { const a = h * Math.PI / 6 - Math.PI / 2; x.fillText(String(h), 128 + Math.cos(a) * 96, 128 + Math.sin(a) * 96); }
    for (let m = 0; m < 60; m++) { const a = m * Math.PI / 30; x.fillRect(128 + Math.cos(a) * 116 - 1, 128 + Math.sin(a) * 116 - 1, m % 5 ? 2 : 4, m % 5 ? 2 : 4); }
    const hand = (a, len, w) => { x.save(); x.translate(128, 128); x.rotate(a); x.fillRect(-w / 2, -len, w, len + 12); x.restore(); };
    hand((7 + 10 / 60) * Math.PI / 6, 58, 8); hand(10 * Math.PI / 30, 88, 5);
    x.fillStyle = '#b01818'; hand(38 * Math.PI / 30, 100, 2); x.beginPath(); x.arc(128, 128, 7, 0, Math.PI * 2); x.fill();
    return done(THREE, c, false);
  }
  /* the PayNow stand on the counter: a card with a QR code to scan (a pattern, no account) */
  function makePayNow(THREE, cnv) {
    const W = 170, H = 240, [c, x] = sized(cnv, W, H), r = rng(4957);
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#7a1e78'; x.fillRect(0, 0, W, 46);
    x.fillStyle = '#ffffff'; x.font = 'bold 28px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('PayNow', W / 2, 24);
    const q = 21, cs = 6, ox = (W - q * cs) / 2, oy = 58;
    x.fillStyle = '#111';
    for (let i = 0; i < q; i++) for (let j = 0; j < q; j++) if (r() < 0.48) x.fillRect(ox + j * cs, oy + i * cs, cs, cs);
    for (const [fi, fj] of [[0, 0], [0, q - 7], [q - 7, 0]]) { x.fillStyle = '#fff'; x.fillRect(ox + fj * cs - cs, oy + fi * cs - cs, 9 * cs, 9 * cs);
      x.fillStyle = '#111'; x.fillRect(ox + fj * cs, oy + fi * cs, 7 * cs, 7 * cs); x.fillStyle = '#fff'; x.fillRect(ox + (fj + 1) * cs, oy + (fi + 1) * cs, 5 * cs, 5 * cs); x.fillStyle = '#111'; x.fillRect(ox + (fj + 2) * cs, oy + (fi + 2) * cs, 3 * cs, 3 * cs); }
    x.fillStyle = '#333'; x.font = 'bold 17px Arial, Helvetica, sans-serif'; x.fillText('SCAN TO PAY', W / 2, H - 28);
    return done(THREE, c, false);
  }
  /* the shop's banner over its shutter, until the sign proper comes: red, gold words — GRAND OPENING, the amulets */
  function makeShopBanner(THREE, cnv) {
    const W = 1024, H = 120, [c, x] = sized(cnv, W, H);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#b0141a'); g.addColorStop(0.5, '#d01c22'); g.addColorStop(1, '#a01218');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#f2cc5a'; x.lineWidth = 3; x.strokeRect(8, 8, W - 16, H - 16);
    x.fillStyle = '#f6d468'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 52px ${THAI_FONT}`; x.fillText('พระเครื่อง', 190, 62);
    x.font = 'bold 50px Georgia, "Times New Roman", serif'; x.fillText('GRAND OPENING', 560, 64);
    x.font = 'bold 48px "Noto Sans CJK SC", "Noto Sans SC", "PingFang SC", sans-serif'; x.fillText('开张大吉', 880, 62);
    return done(THREE, c, false);
  }
  /* (v24.22) the counter's fascia: red lacquer and a gold rule, what the shop sells in Thai and in English */
  function makeCounterFascia(THREE, cnv) {
    const W = 2048, H = 112, [c, x] = sized(cnv, W, H);
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8e1418'); g.addColorStop(0.5, '#a8161c'); g.addColorStop(1, '#7a1014');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#e2b850'; x.lineWidth = 4; x.strokeRect(10, 10, W - 20, H - 20); x.lineWidth = 1.5; x.strokeRect(20, 20, W - 40, H - 40);
    x.fillStyle = '#f2cc5a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 50px ${THAI_FONT}`; x.fillText('พระเครื่อง · พระบูชา · เครื่องรางของขลัง', 640, 58);
    x.font = 'bold 40px Georgia, "Times New Roman", serif'; x.fillText('AMULETS · BUDDHA IMAGES · CHARMS', 1560, 60);
    return done(THREE, c, false);
  }
  /* (v24.22) HIS SALES ON HIS LAPTOP (Chad: "why he is recording sales on paper? It makes no sense. It should be on
     laptop"): a small shop's sales page for the week, drawn on demand onto the laptop's 1024 × 720 screen. The opening
     watches Wednesday's one sale typed in (`wed`, 0…1: the row's words appear as he types, then the day's bar and the
     week's total take it); the coda's grey morning finds the screen asleep. Its stock count is the pieces actually standing
     in the shop (`o.stock`, shop.stockCount). */
  function drawSalesApp(x, o = {}) {
    const W = 1024, H = 720, wk = o.wed == null ? 1 : Math.max(0, Math.min(1, o.wed));
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.fillStyle = '#f4f6f9'; x.fillRect(0, 0, W, H);
    x.fillStyle = '#1e2a3a'; x.fillRect(0, 0, 210, H);                                          // the sidebar
    x.fillStyle = '#d8b04a'; x.font = 'bold 30px Arial, Helvetica, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText('ShopDesk', 28, 48);
    x.font = '22px Arial, Helvetica, sans-serif';
    ['Dashboard', 'Sales', 'Stock', 'Orders', 'Customers'].forEach((t, i) => { const y = 130 + i * 56;
      if (i === 1) { x.fillStyle = '#2f4058'; x.fillRect(0, y - 24, 210, 48); x.fillStyle = '#d8b04a'; x.fillRect(0, y - 24, 5, 48); }
      x.fillStyle = i === 1 ? '#ffffff' : '#9aa8bc'; x.fillText(t, 32, y); });
    x.fillStyle = '#1e2a3a'; x.font = 'bold 34px Arial, Helvetica, sans-serif'; x.fillText('Sales · this week', 248, 52);
    x.fillStyle = '#7a8698'; x.font = '20px Arial, Helvetica, sans-serif'; x.fillText('Mon – Sun', 252, 88);
    const total = wk >= 1 ? 95 : 0, orders = wk >= 1 ? 1 : 0;
    [['Revenue', 'S$ ' + total.toFixed(2)], ['Orders', String(orders)], ['In stock', (o.stock || 214) + ' pcs']].forEach(([lab, val], i) => {
      const cx = 248 + i * 252; x.fillStyle = '#ffffff'; x.fillRect(cx, 116, 232, 104); x.strokeStyle = '#dde2ea'; x.lineWidth = 2; x.strokeRect(cx, 116, 232, 104);
      x.fillStyle = '#7a8698'; x.font = '20px Arial, Helvetica, sans-serif'; x.fillText(lab, cx + 18, 146);
      x.fillStyle = i === 0 && total === 0 ? '#9aa4b2' : '#1e2a3a'; x.font = 'bold 38px Arial, Helvetica, sans-serif'; x.fillText(val, cx + 18, 192); });
    /* the week's bars: Monday and Tuesday nothing, Wednesday the one sale, the rest still to come */
    const cx0 = 248, cy0 = 252, cw = 736, ch = 210;
    x.fillStyle = '#ffffff'; x.fillRect(cx0, cy0, cw, ch); x.strokeStyle = '#dde2ea'; x.strokeRect(cx0, cy0, cw, ch);
    x.strokeStyle = '#eef0f4'; x.lineWidth = 1; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(cx0 + 40, cy0 + ch - 34 - k * 40); x.lineTo(cx0 + cw - 16, cy0 + ch - 34 - k * 40); x.stroke(); }
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d, i) => { const bx = cx0 + 64 + i * 96;
      x.fillStyle = i < 3 ? '#4a5668' : '#b8c0cc'; x.font = '19px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.fillText(d, bx + 20, cy0 + ch - 16);
      if (i === 2 && wk >= 1) { const bh = 38 * Math.min(1, (o.bar == null ? 1 : o.bar)); x.fillStyle = '#d8a83a'; x.fillRect(bx, cy0 + ch - 34 - bh, 40, bh); }
      else if (i < 3) { x.fillStyle = '#dfe3ea'; x.fillRect(bx, cy0 + ch - 36, 40, 2); } });
    x.textAlign = 'left';
    /* the week's sales, one row a sale: Wednesday's typed in as far as he has gone */
    x.fillStyle = '#ffffff'; x.fillRect(cx0, 484, cw, 210); x.strokeStyle = '#dde2ea'; x.lineWidth = 2; x.strokeRect(cx0, 484, cw, 210);
    x.fillStyle = '#7a8698'; x.font = 'bold 19px Arial, Helvetica, sans-serif';
    [['Day', 0], ['Item', 110], ['Qty', 470], ['Amount', 580]].forEach(([t, dx]) => x.fillText(t, cx0 + 22 + dx, 514));
    x.fillStyle = '#e4e8ee'; x.fillRect(cx0 + 12, 530, cw - 24, 2);
    const row = ['Wed', 'Takrut (set of 5)', '1', 'S$ 95.00'], cols = [0, 110, 470, 580];
    const typed = Math.floor(wk * 40), chars = [row[0].length, row[1].length, row[2].length, row[3].length];
    let left = typed, caret = null;
    x.fillStyle = '#1e2a3a'; x.font = '24px Arial, Helvetica, sans-serif';
    for (let k = 0; k < 4; k++) { if (left <= 0) break; const s = row[k].slice(0, Math.min(chars[k], left)); x.fillText(s, cx0 + 22 + cols[k], 564);
      caret = cx0 + 22 + cols[k] + x.measureText(s).width; left -= chars[k]; }
    if (wk < 1 && (o.blink == null || o.blink)) { x.fillStyle = '#2a6fd8'; x.fillRect(caret == null ? cx0 + 22 : caret + 2, 548, 2.5, 30); }
    if (wk <= 0) { x.fillStyle = '#9aa4b2'; x.font = 'italic 21px Arial, Helvetica, sans-serif'; x.fillText('No sales yet this week.', cx0 + 22, 610); }
    return [caret == null ? cx0 + 22 : caret, 564];
  }
  /* a roller shutter's curtain: galvanised slats in horizontal ridges, grey, a little grime low down */
  function makeShutterSlats(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 256), r = rng(4807);
    for (let y = 0; y < 256; y += 32) {
      const g = x.createLinearGradient(0, y, 0, y + 32);
      g.addColorStop(0, '#6a7074'); g.addColorStop(0.18, '#b4babe'); g.addColorStop(0.5, '#9ca2a6'); g.addColorStop(0.82, '#7e8488'); g.addColorStop(1, '#4a4e52');
      x.fillStyle = g; x.fillRect(0, y, 128, 32);
    }
    for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '60,56,50' : '200,204,206'},${(0.06 + r() * 0.1).toFixed(2)})`; x.fillRect(r() * 128, r() * 256, 2 + r() * 12, 1 + r() * 3); }
    return done(THREE, c, true);
  }
  /* the cases' bed: dark red velvet, its nap catching the light in soft patches */
  function makeVelvet(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = rng(4809);
    x.fillStyle = '#4a1016'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 30; i++) blobWrap2(x, S, r() * S, r() * S, 10 + r() * 30, r() < 0.5 ? 'rgba(110,30,38,0.25)' : 'rgba(20,4,8,0.25)');
    speckle(x, S, S, r, 900, '120,40,48', 0.1, 0.25, 1, 1);
    return done(THREE, c, true);
  }
  /* a price card, handwritten: four of them on one sheet */
  function makePriceCards(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 64);
    const HAND = '"Segoe Print", "Bradley Hand", "Comic Sans MS", "Chalkboard SE", cursive';
    ['$380', '$1,200', '$95', '$560'].forEach((p, k) => {
      x.fillStyle = '#f6f2e8'; x.fillRect(k * 64 + 3, 6, 58, 52);
      x.fillStyle = '#c02a20'; x.fillRect(k * 64 + 3, 6, 58, 4);
      x.fillStyle = '#1c2a6a'; x.font = `bold ${p.length > 4 ? 17 : 21}px ${HAND}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(p, k * 64 + 32, 36);
    });
    return done(THREE, c, false);
  }
  /* his notebook's two open pages, drawn on demand onto one 1024 × 640 canvas (CP9). The FRONT is what he studies — a
     student of this world, as the case file says, his notes on the pieces he sells (v24.22: it was his stock and his
     week's sales, and Chad's "why he is recording sales on paper? It makes no sense. It should be on laptop" moved
     those to the laptop, drawSalesApp). The BACK is the day at the samnak: every line he wrote there in his own words
     (`entries`, what he did, the people he asked on the left page and what he saw on the right), and the line an ending
     adds (`last`, written to `lastK`). Answers where the pen is, in the canvas's pixels (the back's last line). */
  const BOOK_HAND = '"Segoe Print", "Bradley Hand", "Comic Sans MS", "Chalkboard SE", cursive';
  const BOOK_NOTE = 'italic 500 23px "Cormorant Garamond", Georgia, serif';
  function drawStockPages(x, o = {}) {
    const r = rng(4813);
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 1024, 640);
    for (const ox of [0, 512]) {
      const g = x.createLinearGradient(ox, 0, ox + 512, 0);
      g.addColorStop(0, ox ? '#d8d2c2' : '#f2eee2'); g.addColorStop(ox ? 0.1 : 0.9, '#f4f0e4'); g.addColorStop(1, ox ? '#f2eee2' : '#d8d2c2');
      x.fillStyle = g; x.fillRect(ox, 0, 512, 640);
      x.strokeStyle = 'rgba(80,120,190,0.45)'; x.lineWidth = 1.2;
      for (let y = 92; y < 620; y += 38) { x.beginPath(); x.moveTo(ox + 18, y); x.lineTo(ox + 494, y); x.stroke(); }
      x.strokeStyle = 'rgba(200,40,40,0.6)'; x.beginPath(); x.moveTo(ox + 70, 20); x.lineTo(ox + 70, 620); x.stroke();
    }
    x.fillStyle = '#1e2c78'; x.textBaseline = 'alphabetic'; x.textAlign = 'left';
    let pen = null;
    if (o.mode !== 'back') {
      /* what a dealer learns first: how each kind is made and what to look at (the research's own facts, v24.22) */
      const L = [['Phra Somdej', true], ['arch, Buddha, 3-tier base', false], ['old powder: fine cracks, a dusty crust', false], ['the back flat', false],
                 ['Rian', true], ['a monk\'s coin: his name, the BE year', false], ['the back: yantra, the temple', false]];
      const R = [['Khun Paen', true], ['5 sides, Buddha under an arch', false], ['Wat Ban Krang: baked clay', false],
                 ['Pidta', true], ['hands over his face', false], ['Takrut', true], ['a rolled yantra in its tube', false], ['Ask: who made it? which temple?', false]];
      for (const [list, ox] of [[L, 84], [R, 596]]) list.forEach(([t, head], i) => {
        x.font = head ? `bold 25px ${BOOK_HAND}` : `22px ${BOOK_HAND}`; x.fillText(head ? t : '– ' + t, ox + (head ? 0 : 8), 86 + i * 38); });
    } else {
      /* the back of the book: the day at the samnak, in his own hand */
      const E = Array.isArray(o.entries) ? o.entries : [];
      x.font = `bold 24px ${BOOK_HAND}`; x.fillText(o.titleL || 'Who is he?', 84, 62); x.fillText(o.titleR || 'What I saw', 596, 62);
      x.font = BOOK_NOTE;
      const wrapAt = (txt, ox, y0, maxW) => {
        const words = String(txt).split(/\s+/); let line = '', y = y0;
        for (const w of words) { const tl = line ? line + ' ' + w : w; if (x.measureText(tl).width > maxW && line) { x.fillText(line, ox, y); y += 38; line = w; } else line = tl; }
        if (line) { x.fillText(line, ox, y); y += 38; }
        return y;
      };
      let yL = 124, yR = 124;
      for (const e of E) {
        const left = e.page === 'who';
        if (left) { if (yL > 580) continue; x.fillText('–', 80, yL); yL = wrapAt(e.text, 98, yL, 392); }
        else { if (yR > 540) continue; x.fillText('–', 592, yR); yR = wrapAt(e.text, 610, yR, 392); }
      }
      /* the ending's own line, at the foot of what he saw, written as far as the pen has gone */
      if (o.last) {
        const yl = Math.min(582, Math.max(yR + 6, 352)), lk = o.lastK == null ? 1 : Math.max(0, Math.min(1, o.lastK));
        x.font = 'italic 600 25px "Cormorant Garamond", Georgia, serif';
        const w = x.measureText(o.last).width;
        if (lk > 0) { x.save(); x.beginPath(); x.rect(604, yl - 30, w * lk + 6, 42); x.clip(); x.fillText(o.last, 610, yl); x.restore(); }
        pen = [610 + w * lk, yl - 2];
      }
    }
    for (let i = 0; i < 200; i++) { x.fillStyle = `rgba(120,100,70,${(r() * 0.05).toFixed(3)})`; x.fillRect(r() * 1024, r() * 640, 2, 2); }
    x.fillStyle = 'rgba(60,50,40,0.25)'; x.fillRect(506, 0, 12, 640);
    return pen;
  }
  /* a congratulations ribbon on a flower stand: red satin, gold characters down it */
  function makeRibbon(THREE, cnv, text, latin) {
    const [c, x] = sized(cnv, 64, 512), r = rng(4815);
    const g = x.createLinearGradient(0, 0, 64, 0); g.addColorStop(0, '#8a0e12'); g.addColorStop(0.5, '#d01c22'); g.addColorStop(1, '#8a0e12');
    x.fillStyle = g; x.fillRect(0, 0, 64, 512);
    for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(255,${120 + r() * 60 | 0},${100 + r() * 40 | 0},${(r() * 0.08).toFixed(2)})`; x.fillRect(0, r() * 512, 64, 1 + r() * 3); }
    x.fillStyle = '#f2cc5a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    if (latin) { x.font = 'bold 28px Georgia, "Times New Roman", serif'; const ch = text.split(''); ch.forEach((t, i) => x.fillText(t, 32, 132 + i * (366 / ch.length))); }
    else { x.font = `bold 46px "Noto Sans CJK SC", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif`; [...text].forEach((t, i) => x.fillText(t, 32, 160 + i * 92)); }
    return done(THREE, c, false);
  }
  /* bubble wrap: clear plastic, a grid of bubbles catching the light (alpha) */
  function makeBubbleWrap(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.clearRect(0, 0, S, S); x.fillStyle = 'rgba(230,236,240,0.22)'; x.fillRect(0, 0, S, S);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
      const cx = i * 16 + (j % 2) * 8 + 8, cy = j * 16 + 8;
      const g = x.createRadialGradient(cx - 2, cy - 2, 0, cx, cy, 6); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.5, 'rgba(220,230,238,0.45)'); g.addColorStop(1, 'rgba(180,196,210,0.3)');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 6, 0, Math.PI * 2); x.fill();
    }
    return done(THREE, c, true);
  }
  /* a carton: corrugated brown, FRAGILE in red, the up arrows, a strip of tape */
  function makeCarton(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(4817);
    x.fillStyle = '#b08a5a'; x.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 3) { x.fillStyle = `rgba(90,64,36,${(0.05 + r() * 0.05).toFixed(2)})`; x.fillRect(0, y, S, 1); }
    x.fillStyle = 'rgba(196,170,120,0.8)'; x.fillRect(0, 118, S, 20);
    x.fillStyle = '#b01e1a'; x.font = 'bold 30px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.fillText('FRAGILE', 128, 74);
    x.font = 'bold 18px Arial, Helvetica, sans-serif'; x.fillText('易碎品 · HANDLE WITH CARE', 128, 100);
    x.strokeStyle = '#1a1a1a'; x.lineWidth = 4; for (const ax of [70, 186]) { x.beginPath(); x.moveTo(ax, 220); x.lineTo(ax, 170); x.moveTo(ax - 12, 184); x.lineTo(ax, 170); x.lineTo(ax + 12, 184); x.stroke(); }
    return done(THREE, c, false);
  }
  /* a shop sign on the corridor: a lightbox with the shop's name (generic) in two scripts */
  function makeShopSign(THREE, cnv, en, cn, bg, fg) {
    const [c, x] = sized(cnv, 512, 96);
    x.fillStyle = bg; x.fillRect(0, 0, 512, 96);
    x.fillStyle = 'rgba(255,255,255,0.12)'; x.fillRect(0, 0, 512, 10);
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 40px "Noto Sans CJK SC", "Noto Sans SC", "PingFang SC", sans-serif`; x.fillText(cn, 106, 48);
    x.font = 'bold 30px Arial, Helvetica, sans-serif'; x.fillText(en, 330, 50);
    return done(THREE, c, false);
  }
  /* a green EXIT sign, the running man left out (a sign says EXIT; that is enough) */
  function makeExitSign(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 48);
    x.fillStyle = '#0e8a3a'; x.fillRect(0, 0, 128, 48); x.fillStyle = '#eafff0'; x.font = 'bold 30px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('EXIT', 64, 26);
    return done(THREE, c, false);
  }
  /* (v24.33) THE TAXI'S STREET, its sheets (buildTaxiStreet). An HDB block's face at night as a tile that repeats along a
     block: 12 bays of 3 m by 12 storeys of 2.8 m — its window side (each window its own: warm, cool, a television's
     blue, or dark) or its corridor side (the parapet, the corridor's tubes, each flat's window and door behind them).
     Painted at half the brightness wanted on screen (v8.9) */
  function makeHdbFace(THREE, cnv, seed, corridor) {
    const [c, x] = sized(cnv, 1024, 1024), r = rng(seed), BW = 1024 / 12, FH = 1024 / 12;
    x.fillStyle = corridor ? '#1b1d24' : '#181a21'; x.fillRect(0, 0, 1024, 1024);
    for (let f = 0; f < 12; f++) {
      const y0 = f * FH, late = r() < 0.25;                                         // a floor gone to bed
      x.fillStyle = '#0e0f14'; x.fillRect(0, y0 + FH - 6, 1024, 6);                 // the slab's edge
      if (corridor) {
        const g = x.createLinearGradient(0, y0, 0, y0 + FH - 34);
        g.addColorStop(0, 'rgba(170,205,182,0.26)'); g.addColorStop(1, 'rgba(90,104,98,0.12)');
        x.fillStyle = g; x.fillRect(0, y0 + 6, 1024, FH - 40);                       // the corridor, lit by its tubes
        for (let b = 0; b < 12; b++) {
          const X = b * BW, v = r();
          x.fillStyle = v < (late ? 0.12 : 0.38) ? `rgba(255,214,160,${(0.4 + r() * 0.35).toFixed(2)})` : 'rgba(20,22,28,0.92)';
          x.fillRect(X + 12, y0 + 16, 22, FH - 54);                                  // a flat's window
          x.fillStyle = 'rgba(46,40,36,0.95)'; x.fillRect(X + 44, y0 + 14, 18, FH - 50);   // its door
          if (b % 2 === 0) { x.fillStyle = `rgba(228,255,240,${(0.75 + r() * 0.25).toFixed(2)})`; x.fillRect(X + 28, y0 + 8, 30, 3); }   // a tube
        }
        x.fillStyle = '#2c2f38'; x.fillRect(0, y0 + FH - 34, 1024, 28);              // the parapet
        x.fillStyle = 'rgba(70,74,86,0.7)'; x.fillRect(0, y0 + FH - 34, 1024, 2);
      } else {
        for (let b = 0; b < 12; b++) {
          const X = b * BW;
          for (const wx of [10, 48]) {
            const v = r(), a = (0.45 + r() * 0.5).toFixed(2), k = late ? 0.3 : 1;
            x.fillStyle = v < 0.3 * k ? `rgba(255,206,140,${a})` : v < 0.42 * k ? `rgba(206,222,255,${a})` : v < 0.45 * k ? `rgba(120,160,255,${a})` : '#0c0d12';
            x.fillRect(X + wx, y0 + 22, 26, 36);
            x.fillStyle = 'rgba(8,8,10,0.85)'; x.fillRect(X + wx + 12, y0 + 22, 2, 36);   // its mullion
          }
          x.fillStyle = '#25272e'; x.fillRect(X + 34, y0 + 63, 14, 9);               // an air-con unit on its ledge
        }
      }
    }
    return done(THREE, c, true);
  }
  /* (v24.35, Chad: "Those storefronts the taxi pass by are not real, at least put more effort into it") THE SHOPS'
     PICTURES, on one sheet, for the shops built under the blocks (buildTaxiStreet's shopRow): each kind's lightbox sign,
     Chinese beside English — a kind of shop, never a real one's name (v9.3); the stock on the shelves (packets, bottles,
     the household shelf), a drinks fridge's doors, a bakery's trays, a medical hall's drawers and jars, a laundromat's
     machines, a salon's mirror and its pole, a shutter down, the lift lobby's doors and letterboxes and its block's
     number, a coffee shop's floor tiles, its stalls' fronts and signs and the drinks stall's menu (the drinks' names, no
     prices, no brand), a TV, two posters, a drinks crate, snacks hanging in strips. Each cell is drawn in a gutter of its
     own edge pixels, so no mipmap mixes two cells (v5.11); cells[name] is [u0, v0, u1, v1], a pixel in from its edge.
     (v24.33's painted strip, makeShopRow, is retired with this: git keeps it.) */
  function makeStoreAtlas(THREE, cnv) {
    const S = 2048, G = 10, [c, x] = sized(cnv, S, S), r = rng(5351), cells = {}, E = [];
    const EN = (px) => `bold ${px}px "Helvetica Neue", Helvetica, Arial, sans-serif`;
    const ZH = (px) => `bold ${px}px "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", "WenQuanYi Zen Hei", sans-serif`;
    x.fillStyle = '#26262a'; x.fillRect(0, 0, S, S);
    let cx = 0, cy = 0, rowH = 0;
    const fit = (str, font, px, maxW) => { let p = Math.round(px); x.font = font(p); while (p > 8 && x.measureText(str).width > maxW) { p -= 2; x.font = font(p); } return p; };
    const cell = (name, w, h, draw) => {
      if (cx + w + 2 * G > S) { cx = 0; cy += rowH; rowH = 0; }
      const X = cx + G, Y = cy + G;
      x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.translate(X, Y); draw(w, h); x.restore();
      /* the gutter: the cell's own edges stretched out into it */
      E.push([X, Y, w, h]);
      cells[name] = [(X + 1) / S, 1 - (Y + h - 1) / S, (X + w - 1) / S, 1 - (Y + 1) / S];
      cx += w + 2 * G; rowH = Math.max(rowH, h + 2 * G);
    };
    /* a lightbox's face: its colour brightest at the top where the tubes behind it are, its frame, the Chinese and the English */
    const sign = (bg, top, fg, zh, en, small, rim) => (w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bg);
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.strokeStyle = rim || 'rgba(18,18,22,0.6)'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
      x.fillStyle = fg; x.textBaseline = 'middle'; x.textAlign = 'center';
      if (zh && en) {
        x.font = ZH(fit(zh, ZH, h * 0.6, w * 0.4)); x.fillText(zh, w * 0.24, h * 0.53);
        x.font = EN(fit(en, EN, h * (small ? 0.3 : 0.36), w * 0.5)); x.fillText(en, w * 0.72, h * (small ? 0.42 : 0.53));
        if (small) { x.font = EN(fit(small, EN, h * 0.18, w * 0.46)); x.fillText(small, w * 0.72, h * 0.76); }
      } else { const s = zh || en, f = zh ? ZH : EN; x.font = f(fit(s, f, h * 0.58, w * 0.86)); x.fillText(s, w / 2, h * 0.53); }
    };
    cell('sKopi', 512, 96, sign('#1a6436', '#2e8a50', '#ffffff', '咖啡店', 'COFFEE SHOP'));
    cell('sMart', 512, 96, sign('#1c4a94', '#386cc0', '#ffffff', '迷你超市', 'MINIMART', 'OPEN 24 HOURS'));
    cell('sProv', 512, 96, sign('#a82222', '#cc3c34', '#fff2cc', '杂货店', 'PROVISION SHOP'));
    cell('sClinic', 512, 96, sign('#eef0ee', '#ffffff', '#12706a', '家庭诊所', 'FAMILY CLINIC', null, '#12706a'));
    cell('sBakery', 512, 96, sign('#a0561a', '#c4762a', '#fff0d6', '面包店', 'BAKERY'));
    cell('sSalon', 512, 96, sign('#742866', '#963e84', '#ffffff', '发廊', 'HAIR SALON'));
    cell('sMed', 512, 96, sign('#641212', '#861e1e', '#f0c84c', '药材行', 'MEDICAL HALL'));
    cell('sLaundry', 512, 96, sign('#0c7490', '#2694b0', '#ffffff', '自助洗衣', 'LAUNDROMAT', '24 HOURS'));
    cell('sHard', 512, 96, sign('#d4ac1e', '#ecc834', '#1a1a1a', '五金', 'HARDWARE'));
    cell('sDrinks', 256, 64, sign('#bc261a', '#d63e2e', '#fff6de', '饮料', 'DRINKS'));
    cell('sNoodle', 256, 64, sign('#cc860e', '#e4a426', '#361206', '面食', 'NOODLES'));
    cell('sRice', 256, 64, sign('#285696', '#3870b4', '#ffffff', '经济饭', 'ECONOMY RICE'));
    ['412', '415', '418', '421'].forEach((n, i) => cell('blk' + i, 256, 96, (w, h) => {
      x.fillStyle = '#1a2654'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2f2f2'; x.lineWidth = 5; x.strokeRect(6, 6, w - 12, h - 12);
      x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = EN(fit('BLK ' + n, EN, h * 0.56, w * 0.8)); x.fillText('BLK ' + n, w / 2, h * 0.53);
    }));
    /* the shelves' stock: a, packets and boxes; b, bottles; c, the household shelf — four shelves to a cell, each product
       faced two or three times side by side as a shop stacks it, a label on each, price tickets on the boards' edges */
    const PAL = ['#c8302a', '#e8b82a', '#2a6ac8', '#2a9a4a', '#e86a1a', '#f2f2ee', '#7a3aa0', '#d84a7a', '#3aaab8', '#8a5a2a'];
    const goods = (kind) => (w, h) => {
      x.fillStyle = kind === 'b' ? '#cfd5d6' : '#d6d0c2'; x.fillRect(0, 0, w, h);
      const rh = h / 4;
      for (let k = 0; k < 4; k++) {
        const y1 = (k + 1) * rh - 6; let X = 3;
        while (X < w - 8) {
          const pw = kind === 'b' ? 9 + r() * 6 : kind === 'c' ? 20 + r() * 22 : 13 + r() * 16;
          const ph = rh * (kind === 'b' ? 0.6 + r() * 0.26 : kind === 'c' ? 0.48 + r() * 0.4 : 0.42 + r() * 0.36);
          const col = PAL[(r() * PAL.length) | 0], n = kind === 'c' ? 1 : 1 + ((r() * 3) | 0);
          for (let q = 0; q < n && X < w - 8; q++) {
            if (kind === 'b') {
              x.fillStyle = col; x.fillRect(X, y1 - ph * 0.72, pw, ph * 0.72); x.fillRect(X + pw * 0.3, y1 - ph, pw * 0.4, ph * 0.3);
              x.fillStyle = '#f0f0ec'; x.fillRect(X, y1 - ph * 0.5, pw, ph * 0.18);
              x.fillStyle = '#1e1e1e'; x.fillRect(X + pw * 0.3, y1 - ph - 2, pw * 0.4, 3);
            } else {
              x.fillStyle = col; x.fillRect(X, y1 - ph, pw, ph);
              x.fillStyle = 'rgba(255,255,255,0.55)'; x.fillRect(X + 2, y1 - ph * 0.7, pw - 4, ph * 0.22);
              x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(X + pw - 2, y1 - ph, 2, ph);
            }
            X += pw + 1;
          }
          X += 2;
        }
        x.fillStyle = '#787066'; x.fillRect(0, y1, w, 6);
        for (let tX = 8; tX < w; tX += 26 + r() * 20) { x.fillStyle = '#f4f0dc'; x.fillRect(tX, y1 + 1, 10, 4); }
      }
    };
    cell('goodsA', 256, 256, goods('a')); cell('goodsB', 256, 256, goods('b')); cell('goodsC', 256, 256, goods('c'));
    /* a drinks fridge's two glass doors: its shelves of cans and bottles, its light along the top, its handles, the glass's sheen */
    cell('fridge', 256, 256, (w, h) => {
      x.fillStyle = '#e6eef2'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 5; k++) {
        const y1 = 18 + (k + 1) * (h - 30) / 5; let X = 12;
        while (X < w - 12) {
          if (Math.abs(X - w / 2) < 8) { X += 14; continue; }
          const can = r() < 0.5, pw = can ? 11 : 9, ph = can ? 22 : 34, col = ['#c8302a', '#2a9a4a', '#e8b82a', '#2a6ac8', '#f08a1a', '#7a3aa0', '#d8d8d8'][(r() * 7) | 0];
          x.fillStyle = col; x.fillRect(X, y1 - ph, pw, ph); x.fillStyle = 'rgba(255,255,255,0.4)'; x.fillRect(X + 1, y1 - ph * 0.6, pw - 2, ph * 0.2);
          X += pw + 2;
        }
        x.fillStyle = '#a6b2ba'; x.fillRect(0, y1, w, 3);
      }
      x.fillStyle = 'rgba(255,255,255,0.95)'; x.fillRect(0, 0, w, 12);
      x.strokeStyle = '#363a40'; x.lineWidth = 10; x.strokeRect(5, 5, w / 2 - 5, h - 10); x.strokeRect(w / 2, 5, w / 2 - 5, h - 10);
      x.fillStyle = '#98a0a8'; x.fillRect(w / 2 - 16, h * 0.35, 5, h * 0.3); x.fillRect(w / 2 + 11, h * 0.35, 5, h * 0.3);
      x.fillStyle = 'rgba(255,255,255,0.14)'; for (const o of [24, 150]) { x.beginPath(); x.moveTo(o, h); x.lineTo(o + 60, 0); x.lineTo(o + 88, 0); x.lineTo(o + 28, h); x.fill(); }
    });
    /* a bakery's glass counter: three tiers of trays, buns and loaves */
    cell('bread', 256, 128, (w, h) => {
      x.fillStyle = '#f4e8d0'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 3; k++) {
        const y1 = 36 + k * 34;
        x.fillStyle = '#b4b4ac'; x.fillRect(4, y1, w - 8, 4);
        for (let X = 8; X < w - 22; X += 17 + r() * 8) {
          const bw = 14 + r() * 8, bh = 9 + r() * 8;
          x.fillStyle = ['#c8843c', '#d89a4a', '#b06a2a', '#e8c070'][(r() * 4) | 0];
          x.beginPath(); x.ellipse(X + bw / 2, y1 - bh / 2, bw / 2, bh / 2, 0, 0, Math.PI * 2); x.fill();
          x.fillStyle = 'rgba(255,240,200,0.55)'; x.beginPath(); x.ellipse(X + bw / 2, y1 - bh * 0.7, bw * 0.3, bh * 0.18, 0, 0, Math.PI * 2); x.fill();
        }
      }
      x.fillStyle = '#86867f'; x.fillRect(0, h - 12, w, 12); x.fillStyle = 'rgba(255,255,255,0.2)'; x.fillRect(0, 0, w, 6);
    });
    /* a medical hall's wall of drawers: each its label and its brass pull; and its jars of herbs on a shelf */
    cell('drawers', 256, 256, (w, h) => {
      x.fillStyle = '#4a2a14'; x.fillRect(0, 0, w, h);
      const nx = 8, ny = 9, dw = w / nx, dh = h / ny;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        const v = 0.85 + r() * 0.3;
        x.fillStyle = `rgb(${(122 * v) | 0},${(74 * v) | 0},${(38 * v) | 0})`; x.fillRect(i * dw + 2, j * dh + 2, dw - 4, dh - 4);
        x.fillStyle = '#efe6cf'; x.fillRect(i * dw + dw * 0.3, j * dh + dh * 0.18, dw * 0.4, dh * 0.22);
        x.fillStyle = '#d0a848'; x.beginPath(); x.arc(i * dw + dw / 2, j * dh + dh * 0.66, 2.4, 0, Math.PI * 2); x.fill();
      }
    });
    cell('jars', 256, 128, (w, h) => {
      x.fillStyle = '#d6c6a4'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 2; k++) {
        const y1 = 58 + k * 62;
        for (let X = 6; X < w - 24; X += 26) {
          x.fillStyle = 'rgba(220,230,232,0.92)'; x.fillRect(X, y1 - 44, 22, 44);
          x.fillStyle = ['#7a4a22', '#a8742a', '#5a3a1a', '#c89a4a', '#8a2a1a'][(r() * 5) | 0]; const f = 26 + r() * 10; x.fillRect(X + 2, y1 - f, 18, f);
          x.fillStyle = '#c03020'; x.fillRect(X - 1, y1 - 48, 24, 5);
          x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(X + 3, y1 - 42, 3, 36);
        }
        x.fillStyle = '#6a4a2a'; x.fillRect(0, y1, w, 4);
      }
    });
    /* a laundromat's machines, a washer under a dryer, two pairs to a cell, their displays lit */
    cell('washers', 256, 256, (w, h) => {
      x.fillStyle = '#c6cacf'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const X = i * 128 + 6, Y = j * 128 + 6;
        x.fillStyle = '#eceef0'; x.fillRect(X, Y, 116, 116);
        x.fillStyle = '#3a4048'; x.fillRect(X + 8, Y + 6, 100, 14); x.fillStyle = '#58e070'; x.fillRect(X + 80, Y + 10, 16, 6);
        x.fillStyle = '#9aa4ac'; x.beginPath(); x.arc(X + 58, Y + 68, 38, 0, Math.PI * 2); x.fill();
        x.fillStyle = '#28303a'; x.beginPath(); x.arc(X + 58, Y + 68, 30, 0, Math.PI * 2); x.fill();
        x.fillStyle = 'rgba(200,220,255,0.28)'; x.beginPath(); x.arc(X + 50, Y + 60, 14, 0, Math.PI * 2); x.fill();
      }
    });
    /* a salon's mirror: the room behind him in it, the lights along its top; and the pole by its door */
    cell('mirror', 256, 256, (w, h) => {
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#5c6672'); g.addColorStop(1, '#2a3038'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 3; k++) { x.fillStyle = 'rgba(255,250,235,0.6)'; x.fillRect(30 + k * 80, 10, 30, 8); }
      x.fillStyle = 'rgba(206,194,184,0.35)'; x.fillRect(40, 112, 40, 118); x.fillRect(150, 122, 46, 108);
      x.fillStyle = 'rgba(255,255,255,0.16)'; x.beginPath(); x.moveTo(60, h); x.lineTo(150, 0); x.lineTo(190, 0); x.lineTo(100, h); x.fill();
      x.strokeStyle = '#d8d8d4'; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8);
    });
    cell('pole', 64, 256, (w, h) => {
      x.fillStyle = '#f4f4f2'; x.fillRect(0, 0, w, h);
      for (let k = -4; k < 12; k++) { x.fillStyle = k % 2 ? '#c41e28' : '#2a46a4'; x.beginPath(); x.moveTo(0, k * 32); x.lineTo(w, k * 32 - 40); x.lineTo(w, k * 32 - 26); x.lineTo(0, k * 32 + 14); x.fill(); }
    });
    /* a shutter down for the night: its slats, its grime, its bottom bar and its padlock */
    cell('shutter', 256, 256, (w, h) => {
      for (let y = 0; y < h; y += 8) { x.fillStyle = (y / 8) % 2 ? '#6a6e72' : '#5c6064'; x.fillRect(0, y, w, 8); x.fillStyle = 'rgba(20,20,24,0.5)'; x.fillRect(0, y + 7, w, 1); }
      speckle(x, w, h, r, 300, '30,30,30', 0.05, 0.2, 1, 3);
      x.fillStyle = '#3a3c40'; x.fillRect(0, h - 14, w, 14); x.fillStyle = '#b4983a'; x.fillRect(w / 2 - 6, h - 26, 12, 14);
    });
    /* the void deck's lift lobby: two lifts' brushed doors, each its floor lit red over it; the letterboxes' wall */
    cell('lift', 256, 256, (w, h) => {
      x.fillStyle = '#8a8e94'; x.fillRect(0, 0, w, h);
      for (const X0 of [14, 134]) {
        for (let X = 0; X < 108; X++) { const v = 168 + ((r() * 30) | 0); x.fillStyle = `rgb(${v},${v + 2},${v + 6})`; x.fillRect(X0 + X, 40, 1, h - 40); }
        x.fillStyle = '#4a4e54'; x.fillRect(X0 + 53, 40, 2, h - 40);
        x.fillStyle = '#0e1012'; x.fillRect(X0 + 34, 10, 40, 22);
        x.fillStyle = '#ff4030'; x.font = EN(18); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(1 + ((r() * 9) | 0)), X0 + 54, 21);
      }
    });
    cell('letters', 256, 256, (w, h) => {
      x.fillStyle = '#5a6066'; x.fillRect(0, 0, w, h);
      const nx = 8, ny = 10, dw = w / nx, dh = h / ny;
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
        x.fillStyle = '#a8aeb4'; x.fillRect(i * dw + 2, j * dh + 2, dw - 4, dh - 4);
        x.fillStyle = '#2a2e32'; x.fillRect(i * dw + dw / 2 - 1, j * dh + dh * 0.5, 3, 5);
        x.fillStyle = '#f0f0e8'; x.fillRect(i * dw + 5, j * dh + 5, dw * 0.4, 4);
      }
    });
    /* the coffee shop's floor: four tiles by four, a little different each, the grout between */
    cell('tiles', 256, 256, (w, h) => {
      x.fillStyle = '#968e80'; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = 0.9 + r() * 0.12; x.fillStyle = `rgb(${(214 * v) | 0},${(206 * v) | 0},${(190 * v) | 0})`; x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); }
    });
    /* a clinic's frosted front, a band across it */
    cell('frosted', 256, 256, (w, h) => {
      x.fillStyle = '#e2eaec'; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,0.55)'; for (let k = 0; k < 6; k++) x.fillRect(0, k * 44 + 6, w, 2);
      x.fillStyle = '#16867a'; x.fillRect(0, h * 0.38, w, 30);
      x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = EN(fit('GENERAL PRACTICE', EN, 16, w * 0.9)); x.fillText('GENERAL PRACTICE', w / 2, h * 0.38 + 15);
    });
    /* the coffee shop's stalls: one of cooked food in trays, one of drinks (cups, tins, the urn); the drinks' menu */
    cell('stallFood', 256, 128, (w, h) => {
      x.fillStyle = '#f2f2ea'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 6; k++) { const X = 8 + k * 41;
        x.fillStyle = '#c6cacf'; x.fillRect(X, 60, 36, 26);
        x.fillStyle = ['#2a8a3a', '#e07a1a', '#8a4a1a', '#f4f0e0', '#c8302a', '#e8c040'][k]; x.beginPath(); x.ellipse(X + 18, 66, 15, 8, 0, 0, Math.PI * 2); x.fill(); }
      x.fillStyle = 'rgba(255,255,255,0.28)'; x.fillRect(0, 0, w, 40); x.fillStyle = '#989ca2'; x.fillRect(0, h - 30, w, 30);
    });
    cell('stallDrink', 256, 128, (w, h) => {
      x.fillStyle = '#ecece6'; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 9; k++) { x.fillStyle = '#fafaf6'; x.fillRect(10 + k * 14, 70, 11, 14); x.fillStyle = '#7a4a22'; x.fillRect(10 + k * 14, 70, 11, 3); }
      for (let k = 0; k < 5; k++) { x.fillStyle = ['#c8302a', '#2a9a4a', '#e8b82a', '#2a6ac8', '#e86a1a'][k]; x.fillRect(150 + k * 18, 56, 14, 28); }
      x.fillStyle = '#b8bcc2'; x.fillRect(20, 20, 40, 44); x.fillStyle = '#d8dce2'; x.fillRect(24, 24, 10, 36);
      x.fillStyle = '#989ca2'; x.fillRect(0, h - 30, w, 30);
    });
    cell('menu', 512, 160, (w, h) => {
      x.fillStyle = '#123826'; x.fillRect(0, 0, w, h); x.strokeStyle = '#d6b648'; x.lineWidth = 4; x.strokeRect(4, 4, w - 8, h - 8);
      [['咖啡', 'KOPI'], ['咖啡乌', 'KOPI-O'], ['茶', 'TEH'], ['茶乌', 'TEH-O'], ['薏米水', 'BARLEY'], ['柠檬茶', 'LEMON TEA'], ['豆奶', 'SOYA MILK'], ['椰水', 'COCONUT']].forEach(([zh, en], i) => {
        const X = 22 + (i % 2) * 250, Y = 28 + Math.floor(i / 2) * 34;
        x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillStyle = '#f4f0e0'; x.font = ZH(22); x.fillText(zh, X, Y);
        x.fillStyle = '#f0d060'; x.font = EN(17); x.fillText(en, X + 96, Y);
      });
    });
    /* a TV high on the coffee shop's wall; two posters; a drinks crate's side; snacks hanging in strips (its own alpha) */
    cell('tv', 128, 80, (w, h) => {
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#2a5aa8'); g.addColorStop(1, '#e8884a'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(16, 12, 60, 40); x.fillStyle = '#b02020'; x.fillRect(0, h - 14, w, 14); x.fillStyle = '#ffffff'; x.fillRect(6, h - 10, 70, 5);
      x.strokeStyle = '#101010'; x.lineWidth = 6; x.strokeRect(0, 0, w, h);
    });
    cell('poster1', 128, 192, (w, h) => {
      x.fillStyle = '#2a7ab8'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffffff'; x.fillRect(10, 40, w - 20, h - 60);
      x.fillStyle = '#d83a3a'; x.beginPath(); x.arc(w / 2 - 10, 80, 14, 0, Math.PI * 2); x.arc(w / 2 + 10, 80, 14, 0, Math.PI * 2); x.fill(); x.beginPath(); x.moveTo(w / 2 - 24, 86); x.lineTo(w / 2 + 24, 86); x.lineTo(w / 2, 112); x.fill();
      x.fillStyle = '#9aa0a6'; for (let k = 0; k < 5; k++) x.fillRect(20, 124 + k * 10, w - 40 - r() * 30, 4);
      x.fillStyle = '#ffffff'; x.font = EN(16); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('HEALTH', w / 2, 20);
    });
    cell('poster2', 128, 192, (w, h) => {
      x.fillStyle = '#f2c230'; x.fillRect(0, 0, w, h); x.fillStyle = '#c8241c';
      x.beginPath(); for (let k = 0; k < 16; k++) { const a = k * Math.PI / 8, rr = k % 2 ? 30 : 50; x.lineTo(w / 2 + Math.cos(a) * rr, 76 + Math.sin(a) * rr); } x.fill();
      x.fillStyle = '#ffffff'; x.font = EN(22); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NEW', w / 2, 78);
      x.fillStyle = '#4a3a1a'; for (let k = 0; k < 4; k++) x.fillRect(16, 140 + k * 11, w - 32 - r() * 20, 5);
    });
    /* (v24.36) the bus stop's lit advert (Chad: "Why is there a white block in front of the bakery" — v24.33 left the
       panel lit and blank): a drink, generic, no brand (v9.3) — a sky to an aqua sea, the headline, a bottle of iced
       lemon tea beaded with cold, ice and a lemon slice, the line along the foot */
    cell('advert', 256, 384, (w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b4f86'); g.addColorStop(0.55, '#26a6c4'); g.addColorStop(1, '#c4ecf0');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(255,255,255,0.08)';                                       // light rays from the top
      for (let k = 0; k < 7; k++) { x.beginPath(); x.moveTo(w / 2, -20); x.lineTo(k * 44 - 20, h); x.lineTo(k * 44 + 2, h); x.closePath(); x.fill(); }
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillStyle = '#ffffff'; x.font = EN(fit('STAY COOL', EN, 46, w - 30)); x.fillText('STAY COOL', w / 2, 40);
      x.fillStyle = '#ffe14a'; x.font = ZH(fit('清凉一夏', ZH, 30, w - 60)); x.fillText('清凉一夏', w / 2, 84);
      const bx0 = w / 2 - 34, by0 = 120, bw = 68, bh = 196;                         // the bottle: its neck, cap, shoulders, body
      x.fillStyle = '#e8eef0'; x.fillRect(w / 2 - 14, by0 - 4, 28, 14);
      const bg = x.createLinearGradient(bx0, 0, bx0 + bw, 0); bg.addColorStop(0, '#8a4a10'); bg.addColorStop(0.35, '#e0962e'); bg.addColorStop(0.6, '#c87a1e'); bg.addColorStop(1, '#6a3408');
      x.fillStyle = bg; x.beginPath(); x.moveTo(w / 2 - 12, by0 + 10); x.lineTo(w / 2 + 12, by0 + 10); x.lineTo(w / 2 + 12, by0 + 34);
      x.quadraticCurveTo(bx0 + bw, by0 + 44, bx0 + bw, by0 + 70); x.lineTo(bx0 + bw, by0 + bh - 8); x.quadraticCurveTo(bx0 + bw, by0 + bh, bx0 + bw - 8, by0 + bh);
      x.lineTo(bx0 + 8, by0 + bh); x.quadraticCurveTo(bx0, by0 + bh, bx0, by0 + bh - 8); x.lineTo(bx0, by0 + 70); x.quadraticCurveTo(bx0, by0 + 44, w / 2 - 12, by0 + 34); x.closePath(); x.fill();
      x.fillStyle = '#fbf6e4'; x.fillRect(bx0, by0 + 96, bw, 58);                  // its label: a lemon slice and the words
      x.fillStyle = '#f4c81c'; x.beginPath(); x.arc(w / 2, by0 + 116, 13, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#fff6c0'; x.lineWidth = 1.5; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; x.beginPath(); x.moveTo(w / 2, by0 + 116); x.lineTo(w / 2 + Math.cos(a) * 11, by0 + 116 + Math.sin(a) * 11); x.stroke(); }
      x.fillStyle = '#1a5a2a'; x.font = EN(11); x.fillText('LEMON TEA', w / 2, by0 + 142);
      x.fillStyle = 'rgba(255,255,255,0.55)'; x.fillRect(bx0 + 10, by0 + 60, 6, bh - 76);   // the shine down its side
      for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(255,255,255,${0.35 + r() * 0.4})`; x.beginPath(); x.arc(bx0 + 4 + r() * (bw - 8), by0 + 48 + r() * (bh - 56), 1 + r() * 1.6, 0, Math.PI * 2); x.fill(); }
      for (const [ix, iy, s2] of [[44, 286, 30], [66, 304, 24], [196, 290, 28], [214, 312, 22]]) {      // ice
        x.fillStyle = 'rgba(235,250,255,0.75)'; x.fillRect(ix - s2 / 2, iy - s2 / 2, s2, s2); x.strokeStyle = 'rgba(255,255,255,0.95)'; x.lineWidth = 2; x.strokeRect(ix - s2 / 2, iy - s2 / 2, s2, s2); }
      x.fillStyle = '#f4c81c'; x.beginPath(); x.arc(188, 210, 26, 0, Math.PI * 2); x.fill();                 // a lemon slice
      x.fillStyle = '#fff3a8'; x.beginPath(); x.arc(188, 210, 21, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#f0c418'; x.lineWidth = 2; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; x.beginPath(); x.moveTo(188, 210); x.lineTo(188 + Math.cos(a) * 20, 210 + Math.sin(a) * 20); x.stroke(); }
      x.fillStyle = '#0b3e6e'; x.fillRect(0, h - 46, w, 46);                       // the line along the foot
      x.fillStyle = '#ffffff'; x.font = EN(fit('ICED LEMON TEA', EN, 22, w - 40)); x.fillText('ICED LEMON TEA', w / 2, h - 30);
      x.fillStyle = 'rgba(255,255,255,0.6)'; x.font = EN(10); x.fillText('NEW · ICE COLD · 冰镇', w / 2, h - 11);
    });
    cell('crate', 128, 96, (w, h) => {
      x.fillStyle = '#b4221a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { x.fillStyle = '#76100a'; x.fillRect(8 + i * 20, 30, 12, 40); }
      x.fillStyle = '#2a7a3a'; for (let i = 0; i < 8; i++) x.fillRect(4 + i * 15, 0, 10, 9);
    });
    cell('hang', 96, 256, (w, h) => {
      x.clearRect(0, 0, w, h); x.fillStyle = '#3a3a3a'; x.fillRect(0, 0, w, 6);
      for (let i = 0; i < 3; i++) { const X = 6 + i * 31; x.fillStyle = '#d6d6d6'; x.fillRect(X + 11, 6, 3, h - 12);
        for (let Y = 14; Y < h - 34; Y += 32) { x.fillStyle = ['#e8b82a', '#c8302a', '#2a6ac8', '#e86a1a', '#2a9a4a'][(r() * 5) | 0]; x.fillRect(X, Y, 25, 28); x.fillStyle = 'rgba(255,255,255,0.55)'; x.fillRect(X + 3, Y + 8, 19, 8); } }
    });
    /* (v24.35) the flats over the shops: a window lit behind its curtain (warm, or cool), a dark one, an
       air-conditioner's compressor, washing on a laundry pole (its own alpha) */
    const curtain = (top, bot, fold) => (w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let X = 0; X < w; X += 8) { x.fillStyle = `rgba(${fold},${(0.08 + r() * 0.14).toFixed(2)})`; x.fillRect(X, 0, 3, h); }
      x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(0, 0, w, 6);
    };
    cell('curtWarm', 128, 96, curtain('#ffe0ae', '#e2b274', '110,64,26'));
    cell('curtCool', 128, 96, curtain('#e2ecff', '#b4c4e4', '60,70,100'));
    cell('glassDark', 64, 64, (w, h) => {
      const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#222b3a'); g.addColorStop(1, '#0c1016'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.fillStyle = 'rgba(160,180,210,0.12)'; x.beginPath(); x.moveTo(10, h); x.lineTo(40, 0); x.lineTo(52, 0); x.lineTo(22, h); x.fill();
    });
    cell('aircon', 128, 80, (w, h) => {
      x.fillStyle = '#b6babe'; x.fillRect(0, 0, w, h); x.fillStyle = '#54585e'; x.beginPath(); x.arc(w * 0.36, h / 2, h * 0.38, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#8a8e94'; x.lineWidth = 2; for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(w * 0.36, h / 2, h * (0.06 + k * 0.055), 0, Math.PI * 2); x.stroke(); }
      x.fillStyle = '#9a9ea4'; for (let k = 0; k < 6; k++) x.fillRect(w * 0.72, 10 + k * 10, w * 0.22, 4);
    });
    cell('clothes', 256, 128, (w, h) => {
      x.clearRect(0, 0, w, h);
      let X = 4;
      while (X < w - 30) {
        const col = ['#e8e8e4', '#3a5a9a', '#c8443a', '#e8c84a', '#4a8a5a', '#2a2a2e', '#d888a8'][(r() * 7) | 0], kind = r();
        x.fillStyle = col;
        if (kind < 0.4) { x.fillRect(X, 4, 40, 18); x.fillRect(X + 8, 4, 24, 56); X += 46; }                       // a shirt
        else if (kind < 0.7) { x.fillRect(X, 4, 30, 70 + r() * 30); X += 36; }                                    // a towel
        else { x.fillRect(X, 4, 26, 14); x.fillRect(X, 4, 11, 80); x.fillRect(X + 15, 4, 11, 80); X += 32; }      // trousers
        x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(X - 6, 4, 2, 60);
      }
      x.fillStyle = '#6a5a3a'; x.fillRect(0, 0, w, 4);
    });
    /* (v24.37) the bus stop's route board: the stop's sign and code, then its services, each number in its box (generic:
       no operator's mark, v9.3) */
    cell('routes', 128, 300, (w, h) => {
      x.fillStyle = '#f4f4f0'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#1e3c78'; x.fillRect(0, 0, w, 62);
      x.fillStyle = '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillRect(w / 2 - 22, 8, 44, 24); x.fillStyle = '#1e3c78'; x.fillRect(w / 2 - 18, 12, 36, 12); x.fillStyle = '#ffffff';
      x.beginPath(); x.arc(w / 2 - 12, 32, 4, 0, Math.PI * 2); x.arc(w / 2 + 12, 32, 4, 0, Math.PI * 2); x.fill();
      x.font = EN(13); x.fillText('BUS STOP  43129', w / 2, 50);
      const svc = ['21', '51', '133', '857', '961'];
      svc.forEach((n, k) => { const y = 78 + k * 42;
        x.fillStyle = '#2a2a2e'; x.fillRect(12, y, 46, 30); x.fillStyle = '#ffffff'; x.font = EN(fit(n, EN, 20, 40)); x.fillText(n, 35, y + 16);
        x.fillStyle = '#5a5a60'; for (let j = 0; j < 3; j++) x.fillRect(66, y + 4 + j * 9, 50 - j * 12 - r() * 8, 4); });
      x.strokeStyle = '#1e3c78'; x.lineWidth = 4; x.strokeRect(2, 2, w - 4, h - 4);
    });
    /* every cell's own edges stretched out into its gutter, for all of them at once when the last is drawn: the tops and the bottoms from one copy of the sheet, then the sides and the corners from a second. (Cell by cell, the canvas drawn onto itself, the browser copied the whole sheet
       first, four times a cell: 0.9 s before the chapter's first picture on a quick chip. The same points to the last: 25 Dec 2026, tools/probes/canvasprint.mjs) */
    { const [d, z] = sized(cnv, S, S); z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y, w, 1, X, Y - G, w, G); x.drawImage(d, X, Y + h - 1, w, 1, X, Y + h, w, G); }
      z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y - G, 1, h + 2 * G, X - G, Y - G, G, h + 2 * G); x.drawImage(d, X + w - 1, Y - G, 1, h + 2 * G, X + w, Y - G, G, h + 2 * G); } d.width = d.height = 0; }
    return { tex: done(THREE, c, false), cells };
  }
  /* (v24.37) THE MALL'S OWN PICTURES (Chad: "Why are other stores also closed"): what the open shops round his are stocked
     with, seen through their fronts across the corridor and at the edges of his own — the goldsmith's chains on red
     velvet and his trays, the clock shop's walls of clocks and its watches, the provision shop's shelves and its hanging
     packets, the tailor's bolts of cloth, the prayer-goods shop's red and gold. One sheet with gutters (the street's way,
     makeStoreAtlas), its own seeded stream; generic, no brand (v9.3) */
  function makeMallAtlas(THREE, cnv) {
    const S = 1024, G = 8, [c, x] = sized(cnv, S, S), r = rng(6151), cells = {}, E = [];
    x.fillStyle = '#2a2a2e'; x.fillRect(0, 0, S, S);
    let cx = 0, cy = 0, rowH = 0;
    const cell = (name, w, h, draw) => {
      if (cx + w + 2 * G > S) { cx = 0; cy += rowH; rowH = 0; }
      const X = cx + G, Y = cy + G;
      x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip(); x.translate(X, Y); draw(w, h); x.restore();
      E.push([X, Y, w, h]);
      cells[name] = [(X + 1) / S, 1 - (Y + h - 1) / S, (X + w - 1) / S, 1 - (Y + 1) / S];
      cx += w + 2 * G; rowH = Math.max(rowH, h + 2 * G);
    };
    const gold = (x0, y0, x1, y1) => { const g = x.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, '#8a5a10'); g.addColorStop(0.35, '#ffe08a'); g.addColorStop(0.55, '#e8b02e'); g.addColorStop(1, '#9a6a14'); return g; };
    const velvet = (w, h, top, bot) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, top); g.addColorStop(1, bot); x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let k = 0; k < 900; k++) { x.fillStyle = `rgba(0,0,0,${r() * 0.08})`; x.fillRect(r() * w, r() * h, 2, 2); } };
    /* the goldsmith's back wall: red velvet panels in gold frames, chains hung in rows, pendants on them, a row of bangles */
    cell('goldWall', 512, 192, (w, h) => {
      velvet(w, h, '#8a1418', '#5a0a0e');
      for (let p = 0; p < 4; p++) { const px = 6 + p * 126, pw = 118;
        x.strokeStyle = gold(px, 0, px + pw, 0); x.lineWidth = 4; x.strokeRect(px, 6, pw, h - 12);
        for (let row = 0; row < 2; row++) { const y0 = 16 + row * 84;
          for (let k = 0; k < 7; k++) { const ax = px + 10 + k * 15, len = 36 + r() * 30;
            x.strokeStyle = gold(ax - 4, y0, ax + 4, y0 + len); x.lineWidth = 1.6 + r() * 1.4;
            x.beginPath(); x.moveTo(ax - 5, y0); x.quadraticCurveTo(ax, y0 + len * 1.25, ax + 5, y0); x.stroke();
            if (r() < 0.6) { x.fillStyle = gold(ax - 4, y0 + len, ax + 4, y0 + len + 8); x.beginPath(); x.ellipse(ax, y0 + len * 0.66 + 4, 3 + r() * 2, 4 + r() * 3, 0, 0, Math.PI * 2); x.fill(); } } }
        x.fillStyle = 'rgba(255,255,255,0.85)'; for (let k = 0; k < 30; k++) x.fillRect(px + r() * pw, 12 + r() * (h - 24), 1.5, 1.5);   // glints
      }
    });
    /* the goldsmith's trays under the glass: bangles, chains coiled, rings in slots, on red velvet in rows */
    cell('goldTray', 256, 64, (w, h) => {
      velvet(w, h, '#7a1014', '#600c10');
      for (let k = 0; k < 10; k++) { const bx = 10 + k * 24, kind = k % 3;
        x.strokeStyle = gold(bx - 9, 0, bx + 9, 0); x.lineWidth = 2.4;
        if (kind === 0) { x.beginPath(); x.ellipse(bx + 2, h * 0.35, 9, 6, 0, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.ellipse(bx + 2, h * 0.72, 9, 6, 0, 0, Math.PI * 2); x.stroke(); }
        else if (kind === 1) { x.beginPath(); for (let a = 0; a < 18; a += 0.5) x.lineTo(bx + 2 + Math.cos(a) * (2 + a * 0.45), h / 2 + Math.sin(a) * (2 + a * 0.45) * 0.8); x.stroke(); }
        else for (let j = 0; j < 4; j++) { x.lineWidth = 1.6; x.beginPath(); x.arc(bx + 2, 9 + j * 14, 3.4, 0, Math.PI * 2); x.stroke(); } }
      x.fillStyle = 'rgba(255,255,255,0.9)'; for (let k = 0; k < 24; k++) x.fillRect(r() * w, r() * h, 1.5, 1.5);
    });
    /* the clock shop's wall: clocks of every kind hung close, each its own face, frame and time */
    cell('clockWall', 512, 192, (w, h) => {
      x.fillStyle = '#d8ccb2'; x.fillRect(0, 0, w, h);
      const frames = ['#4a2c18', '#2a2a2e', '#c8a040', '#7a5a3a', '#e8e4dc', '#8a1a1a', '#1e3a6a'];
      for (let k = 0; k < 46; k++) {
        const rad = 9 + r() * 15, X = 10 + r() * (w - 20), Y = 10 + r() * (h - 20), sq = r() < 0.3, fr = frames[(r() * frames.length) | 0];
        x.fillStyle = 'rgba(0,0,0,0.25)'; if (sq) x.fillRect(X - rad + 2, Y - rad + 3, rad * 2, rad * 2); else { x.beginPath(); x.arc(X + 2, Y + 3, rad, 0, Math.PI * 2); x.fill(); }
        x.fillStyle = fr; if (sq) x.fillRect(X - rad, Y - rad, rad * 2, rad * 2); else { x.beginPath(); x.arc(X, Y, rad, 0, Math.PI * 2); x.fill(); }
        x.fillStyle = r() < 0.15 ? '#1a1a1e' : '#f6f2e6'; x.beginPath(); x.arc(X, Y, rad * 0.78, 0, Math.PI * 2); x.fill();
        const ink = x.fillStyle === '#1a1a1e' ? '#f0e8d0' : '#1a1a1e';
        x.fillStyle = ink; for (let q = 0; q < 12; q++) { const a = q * Math.PI / 6; x.fillRect(X + Math.cos(a) * rad * 0.66 - 0.8, Y + Math.sin(a) * rad * 0.66 - 0.8, 1.6, 1.6); }
        x.strokeStyle = ink; x.lineCap = 'round';
        const ah = r() * Math.PI * 2, am = r() * Math.PI * 2;
        x.lineWidth = 2; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(ah) * rad * 0.4, Y + Math.sin(ah) * rad * 0.4); x.stroke();
        x.lineWidth = 1.2; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + Math.cos(am) * rad * 0.62, Y + Math.sin(am) * rad * 0.62); x.stroke();
      }
    });
    /* the clock shop's counter: watches in rows on dark velvet, faces and straps */
    cell('watchTray', 256, 64, (w, h) => {
      velvet(w, h, '#1e2230', '#141822');
      for (let row = 0; row < 2; row++) for (let k = 0; k < 9; k++) { const X = 16 + k * 27, Y = 17 + row * 30;
        x.fillStyle = ['#2a2a2e', '#7a4a2a', '#c8c8cc', '#c8a040'][(r() * 4) | 0]; x.fillRect(X - 3, Y - 13, 6, 26);
        x.fillStyle = r() < 0.5 ? '#d8d8dc' : '#c8a040'; x.beginPath(); x.arc(X, Y, 7, 0, Math.PI * 2); x.fill();
        x.fillStyle = r() < 0.3 ? '#1a2a4a' : '#f6f4ee'; x.beginPath(); x.arc(X, Y, 5.2, 0, Math.PI * 2); x.fill(); }
    });
    /* the provision shop's shelves: tins, bottles, packets and boxes, three shelves to a cell */
    cell('goods', 384, 192, (w, h) => {
      x.fillStyle = '#b8b4aa'; x.fillRect(0, 0, w, h);
      for (let s2 = 0; s2 < 3; s2++) { const y1 = 60 + s2 * 64; x.fillStyle = '#8a8478'; x.fillRect(0, y1 - 4, w, 6);
        let X = 2; while (X < w - 6) { const kind = r(), col = ['#c8302a', '#e8b82a', '#2a6ac8', '#2a9a4a', '#e86a1a', '#f2f2ee', '#7a3a8a', '#a8642a'][(r() * 8) | 0];
          if (kind < 0.35) { const ww = 10 + r() * 6, hh = 18 + r() * 14; x.fillStyle = col; x.fillRect(X, y1 - 4 - hh, ww, hh); x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(X + 1, y1 - 4 - hh * 0.6, ww - 2, 5); X += ww + 1; }
          else if (kind < 0.6) { const ww = 7 + r() * 4, hh = 28 + r() * 16; x.fillStyle = col; x.fillRect(X + 2, y1 - 4 - hh, ww - 4, 8); x.fillRect(X, y1 - 4 - hh + 8, ww, hh - 8); X += ww + 1; }
          else { const ww = 18 + r() * 14, hh = 22 + r() * 22; x.fillStyle = col; x.fillRect(X, y1 - 4 - hh, ww, hh); x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(X + ww - 3, y1 - 4 - hh, 3, hh); x.fillStyle = 'rgba(255,255,255,0.6)'; x.fillRect(X + 3, y1 - hh + 4, ww - 8, 4); X += ww + 2; } } }
    });
    /* packets hung in strips from the provision shop's front */
    cell('hang', 128, 192, (w, h) => {
      x.clearRect(0, 0, w, h);
      for (let k = 0; k < 6; k++) { const X = 4 + k * 21, col = ['#e8302a', '#f2c030', '#2a8ad8', '#e86aa0', '#3aa84a', '#f27a1a'][k];
        x.fillStyle = '#d8d8d4'; x.fillRect(X + 8, 0, 2, h);
        for (let j = 0; j < 7; j++) { x.fillStyle = col; x.fillRect(X, 6 + j * 26, 18, 22); x.fillStyle = 'rgba(255,255,255,0.75)'; x.fillRect(X + 3, 12 + j * 26, 12, 5); x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(X + 15, 6 + j * 26, 3, 22); } }
    });
    /* the tailor's wall of cloth: bolts end-on and folded lengths on shelves */
    cell('fabric', 384, 192, (w, h) => {
      x.fillStyle = '#c8b89c'; x.fillRect(0, 0, w, h);
      for (let s2 = 0; s2 < 4; s2++) { const y1 = 46 + s2 * 48; x.fillStyle = '#7a5a3a'; x.fillRect(0, y1 - 3, w, 5);
        let X = 3; while (X < w - 10) { const col = ['#2a3a6a', '#8a2a2a', '#e8e0d0', '#3a6a4a', '#c8a050', '#5a5a60', '#d87a8a', '#1a1a1e', '#6a8ab8'][(r() * 9) | 0], ww = 16 + r() * 12, hh = 30 + r() * 10;
          x.fillStyle = col; x.fillRect(X, y1 - 3 - hh, ww, hh); x.fillStyle = 'rgba(255,255,255,0.18)'; for (let q = 0; q < 4; q++) x.fillRect(X, y1 - 3 - hh + 4 + q * 8, ww, 2);
          x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(X + ww - 2, y1 - 3 - hh, 2, hh); X += ww + 1; } }
    });
    /* the prayer-goods shop's shelves: red candles, boxes of joss sticks, gold paper, red packets and lanterns folded */
    cell('prayer', 384, 192, (w, h) => {
      x.fillStyle = '#7a1416'; x.fillRect(0, 0, w, h);
      for (let s2 = 0; s2 < 3; s2++) { const y1 = 62 + s2 * 64; x.fillStyle = '#4a0a0c'; x.fillRect(0, y1 - 4, w, 6);
        let X = 3; while (X < w - 8) { const kind = r();
          if (kind < 0.3) { for (let q = 0; q < 3; q++) { x.fillStyle = '#c81a1a'; x.fillRect(X + q * 7, y1 - 4 - 34, 5, 34); x.fillStyle = '#f2c030'; x.fillRect(X + q * 7, y1 - 4 - 30, 5, 6); } X += 24; }
          else if (kind < 0.55) { const ww = 20 + r() * 8; x.fillStyle = '#e8b82a'; x.fillRect(X, y1 - 4 - 30, ww, 30); x.fillStyle = '#c81a1a'; x.fillRect(X + 3, y1 - 4 - 24, ww - 6, 10); X += ww + 2; }
          else if (kind < 0.8) { const ww = 22 + r() * 10, hh = 10 + r() * 14; x.fillStyle = '#f2d04a'; x.fillRect(X, y1 - 4 - hh, ww, hh); x.fillStyle = '#c89a1a'; for (let q = 0; q < hh; q += 3) x.fillRect(X, y1 - 4 - hh + q, ww, 1); X += ww + 2; }
          else { x.fillStyle = '#e8302a'; x.fillRect(X, y1 - 4 - 22, 16, 22); x.fillStyle = '#f2c030'; x.fillRect(X + 4, y1 - 4 - 16, 8, 8); X += 18; } } }
    });
    /* every cell's own edges stretched out into its gutter, for all of them at once when the last is drawn: the tops and the bottoms from one copy of the sheet, then the sides and the corners from a second. (Cell by cell, the canvas drawn onto itself, the browser copied the whole sheet
       first, four times a cell: 0.9 s before the chapter's first picture on a quick chip. The same points to the last: 25 Dec 2026, tools/probes/canvasprint.mjs) */
    { const [d, z] = sized(cnv, S, S); z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y, w, 1, X, Y - G, w, G); x.drawImage(d, X, Y + h - 1, w, 1, X, Y + h, w, G); }
      z.drawImage(c, 0, 0); for (const [X, Y, w, h] of E) { x.drawImage(d, X, Y - G, 1, h + 2 * G, X - G, Y - G, G, h + 2 * G); x.drawImage(d, X + w - 1, Y - G, 1, h + 2 * G, X + w, Y - G, G, h + 2 * G); } d.width = d.height = 0; }
    return { tex: done(THREE, c, false), cells };
  }
  /* (v24.37) his door mat, inside the shutter's line: red, a gold border, 出入平安 (safe going out and coming in), as a
     Chinese shop lays one */
  function makeDoorMat(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 256), r = rng(6301);
    x.fillStyle = '#8a1416'; x.fillRect(0, 0, 512, 256);
    for (let k = 0; k < 2600; k++) { x.fillStyle = `rgba(0,0,0,${r() * 0.12})`; x.fillRect(r() * 512, r() * 256, 2, 2); }
    x.strokeStyle = '#d8a83a'; x.lineWidth = 10; x.strokeRect(18, 18, 476, 220); x.lineWidth = 3; x.strokeRect(34, 34, 444, 188);
    x.fillStyle = '#e8b84a'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 92px "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Noto Sans SC", "Microsoft YaHei", "WenQuanYi Zen Hei", sans-serif';
    x.fillText('出入平安', 256, 132);
    return done(THREE, c, false);
  }
  /* (v24.37) the acrylic stand on his counter: the casing he does, in English and in Thai (รับเลี่ยมพระ: amulets cased),
     waterproof, gold, silver */
  function makeCasingSign(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 360);
    x.fillStyle = '#fbf8f0'; x.fillRect(0, 0, 256, 360);
    x.fillStyle = '#8e1418'; x.fillRect(0, 0, 256, 96);
    x.fillStyle = '#f6d870'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 40px "Helvetica Neue", Helvetica, Arial, sans-serif'; x.fillText('CASING', 128, 34); x.font = 'bold 26px "Helvetica Neue", Helvetica, Arial, sans-serif'; x.fillText('SERVICE', 128, 70);
    x.fillStyle = '#8e1418'; x.font = 'bold 34px "Noto Sans Thai", "Thonburi", "Leelawadee UI", "Tahoma", sans-serif'; x.fillText('รับเลี่ยมพระ', 128, 140);
    x.fillStyle = '#2a2a2e'; x.font = '22px "Helvetica Neue", Helvetica, Arial, sans-serif';
    ['WATERPROOF', 'GOLD · SILVER', 'MICRON'].forEach((t, k) => x.fillText(t, 128, 196 + k * 34));
    x.strokeStyle = '#c8a040'; x.lineWidth = 6; x.strokeRect(6, 6, 244, 348);
    x.fillStyle = '#8e1418'; x.font = 'bold 18px "Helvetica Neue", Helvetica, Arial, sans-serif'; x.fillText('ASK AT THE COUNTER', 128, 322);
    return done(THREE, c, false);
  }
  /* (v24.33) a light's reflection in the wet road, as the eye sees it: a soft upright streak */
  function makeStreak(THREE, cnv) {
    const [c, x] = cnv(128);
    x.save(); x.translate(64, 64); x.scale(0.22, 1);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 64);
    g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.35, 'rgba(255,255,255,0.32)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(-64, -64, 128, 128); x.restore();
    return done(THREE, c, false);
  }
  /* (v24.33: v24.23's painted city — makeCityNight, the strips beside and ahead of the taxi, and its blurWrap and
     bokehDiscs — retired with the strips: the street outside the taxi is built now, buildTaxiStreet; git keeps them) */
  /* the uncle's phone in its holder: a navigation map at night — dark blocks, grey roads, the blue route, his arrow */
  function makeNavMap(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 248), r = rng(5101);
    x.fillStyle = '#1a1d24'; x.fillRect(0, 0, 128, 248);
    x.fillStyle = '#21252e'; for (let i = 0; i < 14; i++) x.fillRect(r() * 128, r() * 248, 14 + r() * 30, 10 + r() * 26);
    x.strokeStyle = '#3c424e'; x.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      x.lineWidth = 2 + r() * 3; x.beginPath(); const vert = r() < 0.5, p0 = r() * (vert ? 128 : 248), sk = (r() - 0.5) * 40;
      if (vert) { x.moveTo(p0, 0); x.lineTo(p0 + sk, 248); } else { x.moveTo(0, p0); x.lineTo(128, p0 + sk); }
      x.stroke();
    }
    x.strokeStyle = '#2f8cff'; x.lineWidth = 6; x.lineJoin = 'round'; x.beginPath(); x.moveTo(64, 248); x.lineTo(64, 150); x.lineTo(96, 118); x.lineTo(96, 40); x.lineTo(70, 10); x.stroke();
    x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(64, 176); x.lineTo(54, 198); x.lineTo(64, 192); x.lineTo(74, 198); x.closePath(); x.fill();
    x.fillStyle = '#0e1016'; x.fillRect(0, 0, 128, 34); x.fillStyle = '#e8ecf2'; x.font = 'bold 15px Arial, sans-serif'; x.textBaseline = 'alphabetic'; x.fillText('300 m', 10, 23);
    return done(THREE, c, false);
  }
  /* the taxi's meter: a red LED readout in its little black box — (v24.32, Chad: "in the taxi for all cutscenes, the time is
     1860 which makes 0 sense") a FARE no phone can read as a clock: drawn at 128 x 48 its decimal point and its dim little
     "S$" were gone by the time a phone drew the 14 cm box, and what was left read 1860. Now twice the sheet, the dollar
     sign as large and as bright as the digits, a decimal point drawn as a square, and FARE over it */
  function makeMeter(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 96);
    x.fillStyle = '#0a0a0c'; x.fillRect(0, 0, 256, 96);
    x.strokeStyle = '#2a1614'; x.lineWidth = 3; x.strokeRect(2, 2, 252, 92);
    x.fillStyle = 'rgba(255,72,52,0.78)'; x.font = 'bold 17px Arial, Helvetica, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'top'; x.fillText('FARE', 14, 9);
    x.fillStyle = '#ff3a2a'; x.font = 'bold 54px "Courier New", monospace'; x.textBaseline = 'alphabetic';
    x.textAlign = 'left'; x.fillText('$', 12, 84);
    x.textAlign = 'right'; x.fillText('18', 150, 84); x.fillText('60', 244, 84);
    x.fillRect(158, 74, 10, 10);                         // the decimal point, square and bold
    return done(THREE, c, false);
  }
  /* a jasmine garland's string (phuang malai): white buds, a red rose at the knot, ribbons */
  function makeGarland(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 256), r = rng(4819);
    x.clearRect(0, 0, 64, 256);
    for (let y = 8; y < 150; y += 7) for (let k = 0; k < 3; k++) { x.fillStyle = `rgb(${236 + r() * 18 | 0},${236 + r() * 16 | 0},${214 + r() * 20 | 0})`; x.beginPath(); x.ellipse(24 + k * 8 + (r() - 0.5) * 3, y + r() * 3, 3.6, 4.4, 0, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#b0141c'; x.beginPath(); x.arc(32, 162, 13, 0, Math.PI * 2); x.fill(); x.fillStyle = '#e8b030'; x.beginPath(); x.arc(32, 162, 5, 0, Math.PI * 2); x.fill();
    for (const [x0, col] of [[24, '#e83a8a'], [36, '#f0c040']]) { x.fillStyle = col; x.fillRect(x0, 176, 5, 76); }
    return done(THREE, c, false);
  }
  /* a Thai number plate: black on white, the number over the province (generic numbers) */
  function makePlate(THREE, cnv, num, prov) {
    const [c, x] = sized(cnv, 256, 84);
    x.fillStyle = '#f6f6f2'; x.fillRect(0, 0, 256, 84); x.strokeStyle = '#1a1a1a'; x.lineWidth = 4; x.strokeRect(3, 3, 250, 78);
    x.fillStyle = '#141414'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `bold 40px ${THAI_FONT}`; x.fillText(num, 128, 32); x.font = `22px ${THAI_FONT}`; x.fillText(prov, 128, 66);
    return done(THREE, c, false);
  }

