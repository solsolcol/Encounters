  /* ============================================================= textures
     All drawn, none downloaded (CSP-safe). Seeded, so the same every load. */
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function makePaving(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(11);
    x.fillStyle = '#c9bca4'; x.fillRect(0, 0, S, S);
    // four big worn slabs per tile, each its own shade, the joints dark
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const g = 188 + r() * 26;
      x.fillStyle = `rgb(${g},${g - 10},${g - 28})`; x.fillRect(i * 256 + 3, j * 256 + 3, 250, 250);
      for (let k = 0; k < 900; k++) {
        const v = g - 30 + r() * 50;
        x.fillStyle = `rgba(${v},${v - 8},${v - 24},0.35)`; x.fillRect(i * 256 + r() * 256, j * 256 + r() * 256, 2, 2);
      }
      // a few lichen stains and worn patches
      for (let k = 0; k < 3; k++) {
        const gr = x.createRadialGradient(i * 256 + r() * 256, j * 256 + r() * 256, 2, i * 256 + r() * 256, j * 256 + r() * 256, 40 + r() * 50);
        gr.addColorStop(0, 'rgba(110,100,78,0.18)'); gr.addColorStop(1, 'rgba(110,100,78,0)');
        x.fillStyle = gr; x.fillRect(i * 256, j * 256, 256, 256);
      }
    }
    x.fillStyle = '#7e725e'; x.fillRect(0, 0, S, 3); x.fillRect(0, 254, S, 4); x.fillRect(0, 0, 3, S); x.fillRect(254, 0, 4, S);
    return done(THREE, c, true);
  }
  function makePlanks(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(5);
    const W = 64;
    for (let i = 0; i < S / W; i++) {
      const base = 120 + r() * 26;
      x.fillStyle = `rgb(${base},${base * 0.62 | 0},${base * 0.38 | 0})`; x.fillRect(i * W, 0, W, S);
      for (let k = 0; k < 60; k++) {
        const y = r() * S, a = 0.08 + r() * 0.12;
        x.strokeStyle = `rgba(60,30,14,${a})`; x.lineWidth = 1 + r() * 2;
        x.beginPath(); x.moveTo(i * W, y); x.bezierCurveTo(i * W + W / 3, y + r() * 8 - 4, i * W + 2 * W / 3, y + r() * 8 - 4, i * W + W, y + r() * 6 - 3); x.stroke();
      }
      // the sheen of polish down each board
      const gr = x.createLinearGradient(i * W, 0, i * W + W, 0);
      gr.addColorStop(0, 'rgba(255,220,170,0.0)'); gr.addColorStop(0.5, 'rgba(255,220,170,0.10)'); gr.addColorStop(1, 'rgba(255,220,170,0.0)');
      x.fillStyle = gr; x.fillRect(i * W, 0, W, S);
      x.fillStyle = 'rgba(40,18,8,0.8)'; x.fillRect(i * W, 0, 2, S);
      const cut = r() * S; x.fillRect(i * W, cut, W, 2);
    }
    return done(THREE, c, true);
  }
  function makeGoldCarve(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(9);
    x.fillStyle = '#7a150e'; x.fillRect(0, 0, S, S);
    // gilded kanok flames, big enough to meet: a gable is mostly gold: flame-shaped scrolls, gold on red, repeated
    for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
      const cx = col * 64 + 32 + (row % 2) * 16, cy = row * 64 + 34;
      x.fillStyle = '#e0ad44';
      x.beginPath(); x.moveTo(cx, cy + 30);
      x.bezierCurveTo(cx - 30, cy + 12, cx - 18, cy - 20, cx, cy - 34);
      x.bezierCurveTo(cx + 6, cy - 14, cx + 28, cy - 8, cx + 14, cy + 10);
      x.bezierCurveTo(cx + 26, cy + 6, cx + 28, cy + 22, cx, cy + 30); x.fill();
      x.fillStyle = '#f6d27a'; x.beginPath(); x.arc(cx - 2, cy - 2, 4, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#6a120c'; x.lineWidth = 1.2; x.stroke();
    }
    for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(255,230,160,${r() * 0.12})`; x.fillRect(r() * S, r() * S, 2, 2); }
    return done(THREE, c, true);
  }
  /* v19.1 · the red board behind the principal Buddha, painted as Thai
     lacquer-and-gilt (lai rot nam): a border of running kanok flames between
     gilt rules, and inside it a diamond lattice (lai phum khao bin) with a
     four-petal flower at every crossing and a small gilt star in every
     diamond. 1024 x 1056 for the board's 3.2 x 3.3 m; the red is matRedD's. */
  function makeAltarScreen(THREE, cnv) {
    const W = 1024, H = 1056, [c, x] = cnv(W); c.height = H;
    const GOLD = '#d7a548', GOLD2 = '#f0cf7a', DEEP = '#6d140e';
    const g = x.createRadialGradient(W / 2, H * 0.45, 60, W / 2, H * 0.5, W * 0.75);
    g.addColorStop(0, '#7a1a12'); g.addColorStop(1, '#5a0f0a');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    // the lattice field: diagonal rules, a flower at every crossing, a star in every diamond
    const B = 92, P = 96;                                    // border width; lattice pitch
    x.save(); x.beginPath(); x.rect(B, B, W - 2 * B, H - 2 * B); x.clip();
    x.strokeStyle = GOLD; x.lineWidth = 3;
    for (let k = -H; k < W + H; k += P) {
      x.beginPath(); x.moveTo(k, 0); x.lineTo(k + H, H); x.stroke();
      x.beginPath(); x.moveTo(k, H); x.lineTo(k + H, 0); x.stroke();
    }
    const flower = (cx, cy, r) => {
      x.fillStyle = GOLD;
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2;
        x.save(); x.translate(cx, cy); x.rotate(a);
        x.beginPath(); x.moveTo(0, 0);
        x.bezierCurveTo(r * 0.55, -r * 0.35, r * 0.75, -r * 0.05, r, 0);
        x.bezierCurveTo(r * 0.75, r * 0.05, r * 0.55, r * 0.35, 0, 0); x.fill();
        x.restore();
      }
      for (let i = 0; i < 4; i++) {                          // the small leaves between the petals
        const a = i * Math.PI / 2 + Math.PI / 4;
        x.beginPath(); x.ellipse(cx + Math.cos(a) * r * 0.42, cy + Math.sin(a) * r * 0.42, r * 0.16, r * 0.08, a, 0, Math.PI * 2); x.fill();
      }
      x.fillStyle = GOLD2; x.beginPath(); x.arc(cx, cy, r * 0.2, 0, Math.PI * 2); x.fill();
      x.strokeStyle = DEEP; x.lineWidth = 1.5; x.beginPath(); x.arc(cx, cy, r * 0.2, 0, Math.PI * 2); x.stroke();
    };
    const star = (cx, cy, r) => {
      x.fillStyle = GOLD; x.beginPath();
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.35 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
      x.closePath(); x.fill();
    };
    // crossings sit where the rules meet: every P/2 across, alternating rows
    for (let row = 0, y = 0; y <= H + P; row++, y += P / 2) {
      for (let xx = (row % 2) * P / 2; xx <= W + P; xx += P) {
        flower(xx, y, 26);
        star(xx + P / 2, y, 9);
      }
    }
    x.restore();
    // the border: two gilt rules and a running kanok between them
    x.fillStyle = DEEP; x.fillRect(0, 0, W, B); x.fillRect(0, H - B, W, B); x.fillRect(0, 0, B, H); x.fillRect(W - B, 0, B, H);
    x.strokeStyle = GOLD; x.lineWidth = 6; x.strokeRect(12, 12, W - 24, H - 24);
    x.lineWidth = 4; x.strokeRect(B - 8, B - 8, W - 2 * B + 16, H - 2 * B + 16);
    const flame = (cx, cy, s, rot) => {
      x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
      x.fillStyle = GOLD; x.beginPath();
      x.moveTo(-14, 10); x.bezierCurveTo(-16, -6, -4, -14, 4, -26);
      x.bezierCurveTo(3, -14, 14, -10, 12, 4); x.bezierCurveTo(20, 0, 22, 10, 16, 14);
      x.bezierCurveTo(4, 18, -8, 18, -14, 10); x.fill();
      x.fillStyle = DEEP; x.beginPath(); x.arc(0, 4, 4.2, 0, Math.PI * 2); x.fill();
      x.fillStyle = GOLD2; x.beginPath(); x.arc(0, 4, 2.2, 0, Math.PI * 2); x.fill();
      x.restore();
    };
    const run = (x0, y0, x1, y1, rot) => {
      const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 52);
      for (let i = 0; i <= n; i++) flame(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 1.2, rot);
    };
    const m = (B + 4) / 2 + 4;
    run(m + 40, m, W - m - 40, m, 0);                         // top: the flames point up
    run(m + 40, H - m, W - m - 40, H - m, Math.PI);           // bottom: down
    run(m, m + 40, m, H - m - 40, -Math.PI / 2);              // left: out
    run(W - m, m + 40, W - m, H - m - 40, Math.PI / 2);       // right: out
    for (const [cx, cy] of [[m, m], [W - m, m], [m, H - m], [W - m, H - m]]) flower(cx, cy, 30);
    // a faint lacquer wear, so the gilt is not printed-flat
    const r = rng(41);
    for (let i = 0; i < 1400; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,220,150' : '30,6,4'},${r() * 0.07})`; x.fillRect(r() * W, r() * H, 2 + r() * 3, 1 + r() * 2); }
    return done(THREE, c, false);
  }
  function makeRoofTiles(THREE, cnv, a, b) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = b; x.fillRect(0, 0, S, S);
    for (let row = 0; row < 8; row++) for (let col = 0; col < 8; col++) {
      const px = col * 32 + (row % 2) * 16, py = row * 32;
      x.fillStyle = a;
      x.beginPath(); x.moveTo(px + 2, py); x.lineTo(px + 30, py); x.lineTo(px + 30, py + 20);
      x.quadraticCurveTo(px + 16, py + 32, px + 2, py + 20); x.closePath(); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.10)'; x.fillRect(px + 4, py + 2, 24, 3);
    }
    return done(THREE, c, true);
  }
  function makeLimewash(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(3);
    x.fillStyle = '#efe8da'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 2600; i++) { const g = 215 + r() * 30; x.fillStyle = `rgba(${g},${g - 4},${g - 14},0.45)`; x.fillRect(r() * S, r() * S, 2, 2); }
    // rain streaks from the coping and a grimy foot
    for (let i = 0; i < 18; i++) { x.fillStyle = `rgba(120,110,95,${0.04 + r() * 0.06})`; x.fillRect(r() * S, 0, 2 + r() * 5, 40 + r() * 120); }
    const g = x.createLinearGradient(0, S * 0.8, 0, S); g.addColorStop(0, 'rgba(110,100,80,0)'); g.addColorStop(1, 'rgba(110,100,80,0.35)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    const t = done(THREE, c, true); t.repeat.set(3, 1); return t;
  }
  function makeNagaScales(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#9a6618'; x.fillRect(0, 0, S, S);   // v17.3: gold, not green
    for (let row = 0; row < 10; row++) for (let col = 0; col < 10; col++) {
      const px = col * 13 + (row % 2) * 6.5, py = row * 12;
      x.fillStyle = row % 3 ? '#b88426' : '#e2b04a';
      x.beginPath(); x.arc(px, py, 6, 0, Math.PI); x.fill();
      x.strokeStyle = '#5a3a0c'; x.lineWidth = 1; x.stroke();
    }
    return done(THREE, c, false);
  }
  function makeReedMat(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#c9a766'; x.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 4) { x.fillStyle = y % 8 ? 'rgba(120,90,40,0.35)' : 'rgba(255,240,200,0.25)'; x.fillRect(0, y, S, 2); }
    x.strokeStyle = '#8a2a20'; x.lineWidth = 6; x.strokeRect(4, 4, S - 8, S - 8);
    return done(THREE, c, false);
  }
  function makeAbbot(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#b9a88a'); g.addColorStop(1, '#8a7658');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    // an old monk in saffron, a sepia portrait
    x.fillStyle = '#b8742a'; x.beginPath(); x.moveTo(20, S); x.quadraticCurveTo(64, 60, 108, S); x.fill();
    x.fillStyle = '#9a7a5a'; x.beginPath(); x.ellipse(64, 50, 20, 25, 0, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#5a4432'; x.fillRect(52, 46, 7, 3); x.fillRect(69, 46, 7, 3); x.fillRect(58, 64, 12, 2);
    return done(THREE, c, false);
  }
  /* v16.1's cloths (the five lines, the nine spires, the twin tigers, the
     eight directions, 256 px each, glyphs as squiggles) are redrawn at v19.1
     as the three designs below. */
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
  /* the dawn through the room's window, seen between the shutters: sky, the
     wat's wall and a tree beyond it, painted at half its brightness (ACES) */
  function makeDawnSlats(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#9fb4c6'); g.addColorStop(0.55, '#e8c8a0'); g.addColorStop(1, '#f2d2a6');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.fillStyle = '#c9c2b2'; x.fillRect(0, 96, S, 14);
    x.fillStyle = '#7a3a26'; x.fillRect(0, 92, S, 5);
    x.fillStyle = '#4c5a38';
    for (let i = 0; i < 26; i++) { x.beginPath(); x.arc(70 + Math.sin(i * 2.1) * 34, 40 + Math.cos(i * 1.7) * 26, 10 + (i % 4) * 3, 0, Math.PI * 2); x.fill(); }
    x.fillRect(66, 60, 8, 36);
    return done(THREE, c, false);
  }
  function makeSignTex(THREE, cnv, text, bg, fg, aspect) {
    const S = 512, [c, x] = cnv(S);
    x.fillStyle = bg; x.fillRect(0, 0, S, S);
    x.save(); x.scale(1, aspect);
    const H = S / aspect;
    x.strokeStyle = fg; x.lineWidth = Math.max(2, H * 0.05); x.strokeRect(H * 0.08, H * 0.08, S - H * 0.16, H - H * 0.16);
    let px = Math.floor(H * 0.5); x.font = 'bold ' + px + 'px sans-serif';
    while (x.measureText(text).width > S * 0.88 && px > 6) { px -= 2; x.font = 'bold ' + px + 'px sans-serif'; }
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, S / 2, H * 0.54);
    x.restore();
    return done(THREE, c, false);
  }
  function makeShoeSign(THREE, cnv) {
    const S = 512, [c, x] = cnv(S);
    x.fillStyle = '#f4efe2'; x.fillRect(0, 0, S, S);
    x.save(); x.scale(1, 1.8);
    x.fillStyle = '#8a1a12'; x.font = 'bold 44px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText('PLEASE REMOVE', S / 2, 56); x.fillText('YOUR SHOES', S / 2, 104);
    // a shoe with a line through it
    x.strokeStyle = '#8a1a12'; x.lineWidth = 8;
    x.beginPath(); x.ellipse(S / 2, 196, 70, 26, 0, 0, Math.PI * 2); x.stroke();
    x.beginPath(); x.moveTo(S / 2 - 90, 240); x.lineTo(S / 2 + 90, 150); x.stroke();
    x.restore();
    return done(THREE, c, false);
  }
  function makeStripes(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#f2ece0' : '#b8261c'; x.fillRect(i * 32, 0, 32, S); }
    x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(0, S - 20, S, 20);
    return done(THREE, c, false);
  }
  function makePriceBoard(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#1f2a22'; x.fillRect(0, 0, S, S);
    x.save(); x.scale(1, 1.47);
    x.fillStyle = '#f2ecd6'; x.font = 'bold 26px sans-serif'; x.textAlign = 'center';
    /* v18.8 (Chad: "The label at the booth should say Sangkathan set ...
       Update the price to be more realistic for such a set"): a bucket set
       of robe and necessities for the Sangha runs about 299-599 baht */
    x.font = 'bold 24px sans-serif';
    x.fillText('SANGKATHAN SET', S / 2, 36);
    x.font = '19px sans-serif';
    x.fillText('Robe · Tea · Soap · Candles', S / 2, 72);
    x.fillStyle = '#f6c228'; x.font = 'bold 40px sans-serif'; x.fillText('฿ 399', S / 2, 128);
    x.restore();
    return done(THREE, c, false);
  }
  function makeUboWindow(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#efe8da'; x.fillRect(0, 0, S, S);
    // a tall window with a pointed gilded crown above it, red shutters open
    x.fillStyle = '#d9a63c';
    x.beginPath(); x.moveTo(40, 80); x.lineTo(128, 6); x.lineTo(216, 80); x.closePath(); x.fill();
    x.fillStyle = '#b8862c'; x.beginPath(); x.moveTo(62, 76); x.lineTo(128, 24); x.lineTo(194, 76); x.closePath(); x.fill();
    x.fillStyle = '#d9a63c'; x.fillRect(58, 80, 140, 172);
    x.fillStyle = '#1a1210'; x.fillRect(74, 94, 108, 150);
    x.fillStyle = '#3e1a12'; x.fillRect(34, 94, 38, 150); x.fillRect(184, 94, 38, 150);
    x.strokeStyle = '#d9a63c'; x.lineWidth = 3; x.strokeRect(38, 100, 30, 138); x.strokeRect(188, 100, 30, 138);
    return done(THREE, c, false);
  }
  /* ---- v16.4 · the wat, dressed ---- */
  /* the sala's ceiling: plain, pale teak boards (Chad: "simple and clean") */
  /* ---- v16.9 · THE TEMPLE'S MATERIALS ----
     The model has no UVs and no maps: one material per PART (v17.0 — the
     column, beam, gable screen, bargeboard, mosaic layer, roof, wall, frame,
     rail, base and carving pieces, named by masters/v16.9/temple/relabel.mjs;
     COLOR_0 is AO and the distances from the piece's top and bottom), and a
     pattern per part
     drawn in the shader in the MODEL's own units (vMP: the file is placed at
     x = mx·0.2, y = (my − 21.15)·0.2, z = (mz + 9.5)·0.2, so the shader
     undoes that; the patterns were tuned in model units in the refinement
     viewer, masters/v16.8/temple/tmats.js). Inside the hall, Chad's
     standing rulings: the plain pale teak ceiling (v16.4 — "the star
     pattern ... too much"), no mural (v16.4 — "it looks bad"); a lacquered
     red wainscot with a gold rule, limewash above, a red-and-gold frieze
     under the ceiling, the teak floor and the runner to the altar.
     Each class its own customProgramCacheKey: three keys its program cache
     on the onBeforeCompile SOURCE, the same text for every class here, so
     without it every class would draw with the first class's pattern. */
  function templeMats(THREE) {
    const COMMON = `
varying vec3 vMP; varying vec3 vWN;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p *= 2.03; a *= 0.5; } return s; }
float tH = 0.0; float tHk = 0.0; float gAmt = 0.0; float lAmt = 0.0;
vec3 bumpN(vec3 sp, vec3 sn, float h, float k){
  vec3 sx = dFdx(sp), sy = dFdy(sp); vec3 r1 = cross(sy, sn), r2 = cross(sn, sx);
  float det = dot(sx, r1); vec2 dh = vec2(dFdx(h), dFdy(h)) * k;
  vec3 g = sign(det) * (dh.x * r1 + dh.y * r2); return normalize(abs(det) * sn - g); }
bool inHall(vec3 p){ return p.x > -27.3 && p.x < 26.6 && p.z < -23.1 && p.z > -80.2 && p.y > 32.0; }
vec2 tri(vec3 p, vec3 n){ vec3 a = abs(n); return a.y > max(a.x, a.z) ? p.xz : (a.x > a.z ? p.zy : p.xy); }
/* the palette, linear: gold leaf, red lacquer, limewash, pale teak */
const vec3 GOLD = vec3(0.80, 0.55, 0.16);
const vec3 LAC  = vec3(0.34, 0.05, 0.03);
const vec3 LIME = vec3(0.90, 0.86, 0.77);
float aaK(vec2 q){ return 1.0 - smoothstep(0.25, 0.6, max(fwidth(q.x), fwidth(q.y))); }
/* the lacquer stencil (lai kham): a diamond lattice with a rosette in each cell */
float stencil(vec2 q){ vec2 c = fract(q) - 0.5; float dia = abs(c.x) + abs(c.y);
  float line = 1.0 - smoothstep(0.035, 0.06, abs(dia - 0.5));
  float ros = 1.0 - smoothstep(0.10, 0.13, length(c));
  float petal = 1.0 - smoothstep(0.03, 0.05, abs(length(c) - 0.22) - 0.035 * cos(atan(c.y, c.x) * 8.0));
  float k = aaK(q); return max(max(line, ros), petal * 0.9) * k + 0.22 * (1.0 - k); }
vec3 gilt(vec2 q){ return GOLD * (0.84 + 0.26 * fbm(q * 0.9)); }
vec3 lacq(vec2 q){ return LAC * (0.9 + 0.14 * fbm(q * 1.7)); }
vec3 limew(vec2 q){ return LIME * (1.0 + fbm(q * 0.35) * 0.05 + fbm(vec2(q.x * 0.6, q.y * 0.05)) * 0.04); }
/* the floor: teak boards and the runner in the hall, stone slabs outside it */
vec3 floorCol(vec3 p){
  if (inHall(p)) {
    float pl = fract(p.x / 1.6); float seam = smoothstep(0.0, 0.04, pl) * smoothstep(0.0, 0.04, 1.0 - pl);
    float board = floor(p.x / 1.6), endj = fract(p.z / 9.0 + h21(vec2(board, 1.0)));
    float grain = fbm(vec2(p.x * 3.0, p.z * 0.3));
    vec3 teak = vec3(0.36, 0.20, 0.10) * (0.8 + 0.35 * grain) * (0.85 + 0.3 * h21(vec2(board, 2.0)));
    teak *= mix(0.6, 1.0, seam) * mix(0.7, 1.0, smoothstep(0.0, 0.01, endj));
    float run = step(abs(p.x - 0.75), 4.2), rb = step(3.7, abs(p.x - 0.75)) * run;
    return mix(teak, mix(vec3(0.46, 0.06, 0.05), GOLD, rb), run);
  }
  vec2 q = p.xz / 3.4; vec2 f = fract(q);
  float seam = smoothstep(0.0, 0.025, f.x) * smoothstep(0.0, 0.025, 1.0 - f.x) * smoothstep(0.0, 0.025, f.y) * smoothstep(0.0, 0.025, 1.0 - f.y);
  return vec3(0.80, 0.76, 0.68) * mix(0.72, 1.0, seam) * (0.88 + 0.16 * h21(floor(q))) * (0.94 + 0.1 * fbm(p.xz * 0.4));
}
/* the side windows in the model's (z, y): three a side, sill 41.1, head 52
   (the west middle one is the chapter's door); a signed distance */
float winSD(vec2 zy){
  vec2 q1 = abs(zy - vec2(-33.5, 46.55)) - vec2(3.5, 5.45);
  vec2 q2 = abs(zy - vec2(-51.5, 46.55)) - vec2(3.5, 5.45);
  vec2 q3 = abs(zy - vec2(-69.75, 46.55)) - vec2(3.75, 5.45);
  float d1 = length(max(q1, 0.0)) + min(max(q1.x, q1.y), 0.0);
  float d2 = length(max(q2, 0.0)) + min(max(q2.x, q2.y), 0.0);
  float d3 = length(max(q3, 0.0)) + min(max(q3.x, q3.y), 0.0);
  return min(d1, min(d2, d3)); }
/* the doors in the end walls, in the model's (x, y) */
float doorSD(vec2 xy){ vec2 q = abs(xy - vec2(0.75, 41.45)) - vec2(4.25, 8.05); return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
/* a frame round an opening: gold, a red line, gold (0 at the opening's edge) */
vec3 frameCol(float d, vec2 q, float w){ float t = d / w;
  float g = 1.0 - step(0.30, t) * step(t, 0.62); gAmt = g; lAmt = 1.0 - g;
  return g > 0.5 ? gilt(q) : lacq(q); }
`;
    const PAT = {
      /* the twelve columns: a limewashed shaft, a gilded lotus capital (the top
         3.25 units, where the radius flares 1.46 -> 1.85), a lacquer band with
         the gold stencil under it, and a gold foot */
      column: `
        vec2 q = vec2(abs(n.x) > abs(n.z) ? vMP.z : vMP.x, vMP.y);
        /* v17.1, Chad: first "The pillars should be red all over", then, on
           seeing it, "better for the pillar to be white instead of red, now it
           looks like a chinese temple". White limewash, gold only: the gilt
           lotus capital, a gold ring, a band of gold stencil on the white, a
           gold rule, a gold line over the gilt foot — no red on a pillar. */
        c = limew(q); aok = 0.4;
        if (dT < 3.25) { float pet = smoothstep(0.30, 0.45, abs(fract(q.x / 0.95) - 0.5)); c = gilt(q) * mix(1.0, 0.72, pet); gAmt = 1.0; }
        else if (dT < 3.6) { c = gilt(q) * 0.8; gAmt = 1.0; }
        else if (dT < 7.0) { float s = stencil(vec2(q.x / 1.15, (dT - 3.6) / 1.15)); c = mix(limew(q), gilt(q), s); gAmt = s; }
        else if (dT < 7.4) { c = gilt(q); gAmt = 1.0; }
        if (dB < 0.7) { c = gilt(q); gAmt = 1.0; }
        else if (dB < 0.82) { c = gilt(q) * 0.85; gAmt = 1.0; }`,
      /* the brackets from the flank columns and the tie beams across the
         gables: red lacquer, the gold stencil on their faces, gilt arrises */
      beam: `
        vec2 q = tri(vMP, n);
        float s = abs(n.y) < 0.5 ? stencil(q / 1.3) : 0.0;
        c = mix(lacq(q), gilt(q), s); gAmt = s; lAmt = 1.0 - s;
        if (dT < 0.3 || dB < 0.3) { c = gilt(q); gAmt = 1.0; lAmt = 0.0; }`,
      /* the gable ends: the scalloped valance under the eaves gilt on red, the
         gable board above it red lacquer with the gold lattice; the back of
         the board (seen only from under the porch roof) plain lacquer */
      screen: `
        vec2 q = vec2(vMP.x, vMP.y);
        bool front = vMP.z > -50.0; bool face = front ? n.z > 0.3 : n.z < -0.3;
        if (abs(n.z) < 0.3) { c = gilt(q); gAmt = 1.0; }
        else if (!face) { c = lacq(q) * 0.8; lAmt = 1.0; }
        else if (vMP.y < 63.0) { float s = stencil(q / 1.5); c = mix(lacq(q), gilt(q), s); gAmt = s; lAmt = 1.0 - s; }
        else { float s = stencil(q / 3.0); c = mix(lacq(q), gilt(q), s); gAmt = s; lAmt = 1.0 - s; }`,
      /* the bargeboards: gilt on the face, lacquer behind */
      barge: `
        vec2 q = vec2(vMP.x + vMP.z, vMP.y);
        bool front = vMP.z > -50.0; bool face = front ? n.z > 0.3 : n.z < -0.3;
        if (face || abs(n.z) < 0.3) { c = gilt(q); gAmt = 1.0; } else { c = lacq(q) * 0.85; lAmt = 1.0; }`,
      /* the bargeboards' inner layer: glass mosaic (v17.3: gold, no green) */
      mosaic: `
        vec2 q = vec2(vMP.x, vMP.y) / 0.22; vec2 cell = floor(q); float hc = h21(cell);
        vec2 f = fract(q); float grout = smoothstep(0.0, 0.08, f.x) * smoothstep(0.0, 0.08, 1.0 - f.x) * smoothstep(0.0, 0.08, f.y) * smoothstep(0.0, 0.08, 1.0 - f.y);
        /* v17.1: one glass, small chips that vary only in tone — the gold and
           blue chips of v17.0 made a staircase of the bargeboard's diagonal */
        /* v17.3: gold glass, not green (Chad: "there is no green at thai temples") */
        vec3 glass = vec3(0.50, 0.32, 0.07) * (0.8 + 0.4 * hc);
        float k = aaK(q);
        c = mix(vec3(0.47, 0.30, 0.07), glass * mix(0.7, 1.0, grout), k); gAmt = 0.55; lAmt = 0.45;
        bool front = vMP.z > -50.0; bool face = front ? n.z > 0.3 : n.z < -0.3;
        if (!face) { c = lacq(q) * 0.85; gAmt = 0.0; lAmt = 1.0; }`,
      /* the roof: orange terracotta, two rows of red glaze along the eaves,
         a gold ridge; the underside teak boards; the tiers' fascias lacquer */
      roof: `
        if (n.y > 0.3) {
          float row = vMP.y / 0.95; float fr = fract(row);
          float col = (abs(n.x) > abs(n.z) ? vMP.z : vMP.x) / 1.25 + mod(floor(row), 2.0) * 0.5; float fc = fract(col);
          float tip = 0.30 * (1.0 - abs(fc - 0.5) * 2.0);
          float body = smoothstep(tip - 0.03, tip + 0.03, fr);
          float seam = smoothstep(0.0, 0.05, fc) * smoothstep(0.0, 0.05, 1.0 - fc);
          float tone = 0.82 + 0.22 * h21(floor(vec2(col, row)));
          float shade = mix(0.45, 1.0, body) * mix(0.75, 1.0, seam) * mix(1.12, 1.0, smoothstep(tip, tip + 0.18, fr));
          float aa = 1.0 - smoothstep(0.18, 0.45, max(fwidth(row), fwidth(col)));
          shade = mix(0.82, shade, aa); tone = mix(0.9, tone, aa);
          tH = (body * (0.35 + 0.65 * smoothstep(tip, 1.0, fr)) + (1.0 - seam) * -0.25) * aa; tHk = 0.9;
          vec3 tile = dB < 2.2 ? vec3(0.40, 0.07, 0.04) : vec3(0.62, 0.21, 0.06);   // v17.3: the eave rows red, not green
          c = tile * shade * tone * (0.9 + 0.2 * fbm(vMP.xz * 0.08));
          lAmt = dB < 2.2 ? 0.6 : 0.0;
          if (dT < 0.7) { c = gilt(vMP.xz); gAmt = 1.0; tHk = 0.0; }
        } else if (n.y < -0.3) {
          vec2 q = tri(vMP, n); float along = abs(n.x) > abs(n.z) ? q.x : q.y;
          float pl = fract(along / 1.3); float seam = smoothstep(0.0, 0.05, pl) * smoothstep(0.0, 0.05, 1.0 - pl);
          float grain = fbm(vec2(along * 0.6, (abs(n.x) > abs(n.z) ? q.y : q.x) * 6.0));
          c = vec3(0.30, 0.15, 0.07) * mix(0.55, 1.0, seam) * (0.82 + grain * 0.35) * (0.9 + 0.2 * h21(vec2(floor(along / 1.3), 3.0)));
        } else {
          vec2 q = tri(vMP, n); c = lacq(q); lAmt = 1.0;
          if (fract(vMP.y) < 0.18) { c = gilt(q); gAmt = 1.0; lAmt = 0.0; }
        }`,
      /* the walls: limewash outside with gilt window frames and a pointed
         lacquer crown over each window, the reveals red lacquer with a gold
         lip; inside, a lacquered wainscot with a gold rule, limewash, gilt
         frames round the windows and the doors, and the red-and-gold frieze
         under the ceiling; the ceiling plain pale teak (Chad, v16.4) */
      wall: `
        vec2 q = tri(vMP, n);
        bool hall = inHall(vMP);
        c = limew(q); aok = 0.35;
        tH = fbm(q * 2.2) * 0.5; tHk = 0.012;
        float wt = abs(abs(vMP.x + 0.37) - 27.27);
        /* v17.3: only INSIDE an opening — the open shutters stand out from the
           frame at this depth too, and painted as reveals they were the big gold
           wedges Chad found beside every window */
        bool reveal = wt < 0.83 && abs(n.x) < 0.5 && vMP.y > 39.4 && vMP.y < 54.8 && vMP.z < -23.1 && vMP.z > -80.2 && winSD(vec2(vMP.z, vMP.y)) < 0.25;
        if (n.y > 0.5 && vMP.y < 33.9) { c = floorCol(vMP); tHk = 0.0; }
        else if (wt < 0.9 && winSD(vec2(vMP.z, vMP.y)) < 0.0) {    // the mullion and anything else standing in an opening
          c = lacq(q); lAmt = 1.0; tHk = 0.0;
          if (abs(n.x) > 0.5 && wt > 0.55) { c = gilt(q); gAmt = 1.0; lAmt = 0.0; }
        } else if (reveal) {
          c = lacq(q); lAmt = 1.0; tHk = 0.0;
          if (wt > 0.62) { c = gilt(q); gAmt = 1.0; lAmt = 0.0; }
        } else if (hall && n.y < -0.5) {
          vec2 w = vMP.xz; float along = w.x;
          float grain = fbm(vec2(along * 0.6, w.y * 6.0));
          vec3 teak = vec3(0.86, 0.68, 0.47) * (0.86 + grain * 0.24) * (0.94 + 0.1 * h21(vec2(floor(along / 1.6), 5.0)));
          c = teak * mix(0.72, 1.0, smoothstep(0.0, 0.03, fract(along / 1.6)) * smoothstep(0.0, 0.03, 1.0 - fract(along / 1.6)));
          tHk = 0.0;
        } else if (hall && abs(n.y) < 0.5) {
          float y = vMP.y - 33.1;
          vec2 wq = vec2(abs(n.x) > abs(n.z) ? vMP.z : vMP.x, y);
          float fd = abs(n.x) > abs(n.z) ? winSD(vec2(vMP.z, vMP.y)) : doorSD(vec2(vMP.x, vMP.y));
          tHk = 0.0;
          if (y < 5.6) {
            c = lacq(wq); lAmt = 1.0;
            if (y > 5.1) { c = gilt(wq); gAmt = 1.0; lAmt = 0.0; }
            else if (y > 1.0 && y < 4.6) { float s = stencil(vec2(wq.x / 2.4, (y - 1.0) / 3.6)); c = mix(c, gilt(wq), s * 0.85); gAmt = s * 0.85; }
          } else if (y < 21.5) {
            c = LIME * (0.97 + fbm(wq * 0.35) * 0.05) * mix(1.0, 0.9, smoothstep(12.0, 21.5, y));
          } else {
            float s = stencil(wq / 2.2); c = mix(lacq(wq), gilt(wq), s); gAmt = s; lAmt = 1.0 - s;
            if (y < 22.0) { c = gilt(wq); gAmt = 1.0; lAmt = 0.0; }
          }
          if (fd > 0.0 && fd < 0.95) c = frameCol(fd, wq, 0.95);
        } else if (!hall && abs(n.y) < 0.5) {
          vec2 wq = vec2(abs(n.x) > abs(n.z) ? vMP.z : vMP.x, vMP.y);
          float fd = 9.0;
          if (abs(n.x) > abs(n.z) && abs(vMP.x) > 26.0) {
            fd = winSD(vec2(vMP.z, vMP.y));
            /* the crown: a pointed gable over each window */
            float zc = vMP.z > -42.5 ? -33.5 : vMP.z > -60.6 ? -51.5 : -69.75, hw = vMP.z > -60.6 ? 4.6 : 4.85;
            float yy = vMP.y - 52.95, w = hw * (1.0 - yy / 3.6), dz = abs(vMP.z - zc);
            if (yy > 0.0 && yy < 3.6 && dz < w) {
              float edge = min(w - dz, yy) * 1.0;
              if (edge < 0.38 || (yy > 3.0 && dz < 0.3)) { c = gilt(wq); gAmt = 1.0; }
              else { float s = stencil(vec2((vMP.z - zc) / 1.1, yy / 1.1)); c = mix(lacq(wq), gilt(wq), s); gAmt = s; lAmt = 1.0 - s; }
              tHk = 0.0;
            }
          } else if (abs(n.z) > 0.5 && (vMP.z > -25.0 || vMP.z < -78.0)) {
            fd = doorSD(vec2(vMP.x, vMP.y));
            /* v17.1: the end walls above the doors' carving — the white wedges
               Chad found between the gable's valances — red, the gold stencil */
            /* v17.3: the FRONT wall stays white (Chad: "a little overdone");
               the valances hanging over it keep their pattern */
            if (vMP.y > 50.5 && vMP.z < -78.0) { float s = stencil(wq / 1.6); c = mix(lacq(wq), gilt(wq), s); gAmt = s; lAmt = 1.0 - s; tHk = 0.0;
              if (vMP.y < 51.0) { c = gilt(wq); gAmt = 1.0; lAmt = 0.0; } }
          }
          if (fd > 0.0 && fd < 1.05) { c = frameCol(fd, wq, 1.05); tHk = 0.0; }
          /* the plinth band along the foot of the walls */
          if (vMP.y < 35.2 && vMP.y > 33.3) { c = vMP.y > 34.85 ? gilt(wq) : LIME * 0.86; gAmt = vMP.y > 34.85 ? 1.0 : 0.0; }
        } else if (n.y < -0.5) { c = lacq(q); lAmt = 1.0; tHk = 0.0; }`,
      /* the back door's surround and the west windows' frames: gilt, the depth lacquer */
      frame: `
        vec2 q = tri(vMP, n);
        if (abs(n.x) > 0.5 && abs(vMP.x) > 26.0) { float fd = winSD(vec2(vMP.z, vMP.y)); c = frameCol(max(fd, 0.0), vec2(vMP.z, vMP.y), 1.05); }
        else {                                               // the doors' surrounds, front and back (v17.1: gilt all over, like the back door's)
          float r = smoothstep(0.18, 0.40, ao); float g = mix(0.25, 1.0, r);
          c = mix(lacq(q), gilt(q) * (abs(n.z) > 0.5 ? 1.0 : 0.9), g); gAmt = g; lAmt = 1.0 - g;
        }`,
      /* the balustrade: limewashed balusters, a gilt capping, a stone foot */
      rail: `
        vec2 q = tri(vMP, n);
        c = limew(q); aok = 0.4;
        if (dT < 0.45) { c = gilt(q); gAmt = 1.0; }
        else if (dB < 0.4) { c = LIME * 0.8; }`,
      /* the base: stone courses, a lacquer band with a gold rule under the
         floor's edge, the floor and the paving on top */
      base: `
        vec2 q = tri(vMP, n);
        if (n.y > 0.5) { c = vMP.y > 33.3 ? floorCol(vMP) : vec3(0.78, 0.74, 0.66) * (0.88 + 0.16 * fbm(vMP.xz * 0.5)); }
        else {
          float course = smoothstep(0.0, 0.05, fract(q.y / 2.2)) * smoothstep(0.0, 0.05, 1.0 - fract(q.y / 2.2));
          c = vec3(0.86, 0.82, 0.74) * (0.9 + fbm(q * 0.5) * 0.14) * mix(0.82, 1.0, course);
          if (n.y > -0.5 && vMP.y > 31.9 && vMP.y < 33.45 && !inHall(vMP)) {
            c = (vMP.y > 33.05 || vMP.y < 32.15) ? gilt(q) : lacq(q); gAmt = (vMP.y > 33.05 || vMP.y < 32.15) ? 1.0 : 0.0; lAmt = 1.0 - gAmt;
          }
          if (inHall(vMP)) c = LAC * 0.9;
        }`,
      /* the carving: gilt where it stands proud, deep lacquer in its hollows
         with a chip of coloured glass here and there */
      carve: `
        float raised = smoothstep(0.16, 0.44, ao);
        vec3 cell = floor(vMP * 3.0); float hc = h21(cell.xy + cell.z * 7.13);
        vec3 glass = hc > 0.93 ? vec3(0.06, 0.34, 0.20) : hc > 0.87 ? vec3(0.07, 0.14, 0.44) : LAC;
        c = mix(glass * (0.7 + 1.2 * ao), gilt(vMP.xz + vMP.y * 0.3) * (0.9 + 0.2 * ao), raised);
        gAmt = raised; lAmt = 1.0 - raised; aok = 0.8;`,
    };
    const BASE = {
      column: { roughness: 0.9 }, beam: { roughness: 0.6 }, screen: { roughness: 0.6 }, barge: { roughness: 0.5 },
      mosaic: { roughness: 0.3 }, roof: { roughness: 0.62 }, wall: { roughness: 0.92 }, frame: { roughness: 0.5 },
      rail: { roughness: 0.9 }, base: { roughness: 0.93 }, carve: { roughness: 0.4, flatShading: true },
    };
    const out = {};
    for (const k of Object.keys(BASE)) {
      const m = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.0, ...BASE[k], vertexColors: true, side: THREE.DoubleSide });
      m.customProgramCacheKey = () => 'e3temple2_' + k;
      m.onBeforeCompile = sh => {
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMP; varying vec3 vWN;')
          .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>
            vMP = (modelMatrix * vec4(transformed, 1.0)).xyz * 5.0 + vec3(0.0, 21.15, -9.5);
            vWN = normalize(mat3(modelMatrix) * objectNormal + vec3(0.0, 1e-5, 0.0));`);
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + COMMON)
          .replace('#include <color_fragment>', `
            /* COLOR_0 is (AO, the distance from the piece's top, from its bottom) / 25 — not a colour */
            float ao = vColor.r, dT = vColor.g * 25.0, dB = vColor.b * 25.0;
            /* v17.1: drawn two-sided (the bake turned some faces inward, and a
               one-sided face seen from behind is a hole), so the normal the
               patterns read is the one facing the viewer */
            vec3 n = gl_FrontFacing ? vWN : -vWN;
            ${k === 'carve' ? 'n = normalize(cross(dFdx(vMP), dFdy(vMP)));' : ''}
            vec3 c = LIME; float aok = 0.9;
            ${PAT[k]}
            c *= mix(1.0, ao * (0.4 + 0.6 * ao), aok);          // the baked occlusion, per part (a wall greys under a full dose)
            /* a hall is lit by its door and windows: a little dimmer and warmer than the day */
            if (inHall(vMP)) c *= vec3(0.86, 0.80, 0.72);
            diffuseColor.rgb = c;
            totalEmissiveRadiance += gAmt * vec3(0.125, 0.078, 0.013) * ao;`)
          .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>
            metalnessFactor = mix(metalnessFactor, 0.4, gAmt);
            roughnessFactor = mix(mix(roughnessFactor, 0.36, lAmt), 0.32, gAmt);`)
          .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
            if (tHk > 0.0) normal = bumpN(-vViewPosition, normal, tH, tHk);`);
      };
      out[k] = m;
    }
    return out;
  }
  function makeCeilPlain(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(41);
    x.fillStyle = '#b08a60'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${120 + r() * 50},${85 + r() * 30},50,${r() * 0.08})`; x.fillRect(r() * S, r() * S, 1 + r() * 2, 8 + r() * 30); }
    for (let i = 0; i < S; i += 32) { x.fillStyle = 'rgba(90,60,35,0.35)'; x.fillRect(i, 0, 1, S); }
    return done(THREE, c, true);
  }
  /* v17.3: a texel whose green stands over its red and blue is turned to a
     deep gold of the same brightness; everything else is untouched */
  function ungreen(mat) {
    mat.userData.ungreen = true;
    mat.customProgramCacheKey = () => 'e3ungreen';
    mat.onBeforeCompile = sh => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        { vec3 cg = diffuseColor.rgb; float gx = cg.g - max(cg.r, cg.b);
          float lum = dot(cg, vec3(0.299, 0.587, 0.114));
          diffuseColor.rgb = mix(cg, vec3(1.0, 0.68, 0.20) * lum * 1.5, smoothstep(0.0, 0.06, gx)); }`);
    };
    mat.needsUpdate = true;
  }
  function makeMosaicGreen(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = rng(83);
    const cols = ['#b07a22', '#c98f2c', '#9a6618', '#d9a63c', '#a87020'];   // v17.3: gold glass, not green
    for (let yy = 0; yy < S; yy += 4) for (let xx = 0; xx < S; xx += 4) {
      x.fillStyle = r() < 0.12 ? '#d9a63c' : cols[Math.floor(r() * cols.length)]; x.fillRect(xx, yy, 4, 4);
    }
    // gold scale arcs, the serpent's scales
    x.strokeStyle = '#e2b04a'; x.lineWidth = 2;
    for (let row = 0; row < 4; row++) for (let col = 0; col < 5; col++) { x.beginPath(); x.arc(col * 32 + (row % 2) * 16, row * 32 + 20, 14, Math.PI, Math.PI * 2); x.stroke(); }
    return done(THREE, c, true);
  }
  /* the gallery's backing: blue glass with a gold pointed niche behind each image */
  function makeNiches(THREE, cnv) {
    const [c, x] = cnv(64); c.width = 1024; c.height = 384; const r = rng(91);
    const glass = ['#1d3f6e', '#1f5a7a', '#1d6a6a', '#234f86'];
    for (let yy = 0; yy < 384; yy += 4) for (let xx = 0; xx < 1024; xx += 4) { x.fillStyle = glass[Math.floor(r() * 4)]; x.fillRect(xx, yy, 4, 4); }
    const n = 6, step = 1024 / n;
    for (let i = 0; i < n; i++) {
      const cx = step * (i + 0.5);
      x.fillStyle = 'rgba(20,30,50,0.55)'; x.beginPath(); x.moveTo(cx - 60, 384); x.lineTo(cx - 60, 170); x.quadraticCurveTo(cx - 60, 90, cx, 40); x.quadraticCurveTo(cx + 60, 90, cx + 60, 170); x.lineTo(cx + 60, 384); x.fill();
      x.strokeStyle = '#e2b04a'; x.lineWidth = 7; x.stroke();
      x.fillStyle = '#e2b04a'; x.beginPath(); x.moveTo(cx - 8, 44); x.lineTo(cx, 8); x.lineTo(cx + 8, 44); x.fill();
    }
    x.fillStyle = '#e2b04a'; x.fillRect(0, 0, 1024, 8);
    return done(THREE, c, false);
  }
  function makeSlabs(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(29);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) {
      const g = 208 + r() * 22; x.fillStyle = `rgb(${g},${g - 6},${g - 18})`; x.fillRect(i * 128, j * 128, 128, 128);
    }
    for (let k = 0; k < 2600; k++) { const g = 170 + r() * 70; x.fillStyle = `rgba(${g},${g - 6},${g - 20},0.35)`; x.fillRect(r() * S, r() * S, 2, 2); }
    x.strokeStyle = 'rgba(90,80,64,0.8)'; x.lineWidth = 3;
    for (let k = 0; k <= S; k += 128) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k, S); x.stroke(); x.beginPath(); x.moveTo(0, k); x.lineTo(S, k); x.stroke(); }
    return done(THREE, c, true);
  }
  function makeShaftTex(THREE, cnv) {
    const S = 64, [c, x] = cnv(S), im = x.createImageData(S, S);
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const u = (i + 0.5) / S, v = (j + 0.5) / S;
      const a = Math.pow(Math.sin(Math.PI * u), 2) * Math.pow(Math.sin(Math.PI * v), 1.2) * (0.55 + 0.45 * v);
      const o = (j * S + i) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = 255; im.data[o + 3] = Math.round(a * 255);
    }
    x.putImageData(im, 0, 0);
    return done(THREE, c, false);
  }
  /* ---- the film's paint ---- */
  function makeSkyGrad(THREE, cnv, cols) {
    const S = 256, [c, x] = cnv(S);
    const g = x.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, cols[0]); g.addColorStop(0.45, cols[1]); g.addColorStop(0.55, cols[2]); g.addColorStop(1, cols[2]);
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    const r = rng(21);
    for (let i = 0; i < 14; i++) {
      const cx = r() * S, cy = 40 + r() * 60;
      for (let k = 0; k < 6; k++) {
        const gr = x.createRadialGradient(cx + k * 9, cy + r() * 6, 1, cx + k * 9, cy, 14 + r() * 10);
        gr.addColorStop(0, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = gr; x.fillRect(0, 0, S, S);
      }
    }
    return done(THREE, c, false);
  }
  function makeRoad(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = rng(4);
    x.fillStyle = '#4c4e52'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 1200; i++) { const g = 60 + r() * 40; x.fillStyle = `rgba(${g},${g},${g + 3},0.6)`; x.fillRect(r() * S, r() * S, 1.5, 1.5); }
    x.fillStyle = '#e8e2c8'; x.fillRect(60, 0, 8, 56);
    x.fillStyle = '#e8e2c8'; x.fillRect(4, 0, 4, S); x.fillRect(S - 8, 0, 4, S);
    return done(THREE, c, true);
  }
  function makeLink(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.clearRect(0, 0, S, S); x.strokeStyle = '#9aa0a4'; x.lineWidth = 2;
    for (let i = -12; i < 24; i++) {
      x.beginPath(); x.moveTo(i * 10.7, 0); x.lineTo(i * 10.7 + S, S); x.stroke();
      x.beginPath(); x.moveTo(i * 10.7, S); x.lineTo(i * 10.7 + S, 0); x.stroke();
    }
    x.fillStyle = '#7d8488'; x.fillRect(0, 0, S, 4);
    return done(THREE, c, true);
  }
  function makeCampFacade(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#dcd5c0'; x.fillRect(0, 0, S, S);
    for (let f = 0; f < 3; f++) {
      x.fillStyle = '#8e9b74'; x.fillRect(0, f * 85 + 78, S, 7);
      for (let w = 0; w < 5; w++) { x.fillStyle = '#4d5257'; x.fillRect(12 + w * 50, f * 85 + 26, 30, 36); x.fillStyle = '#c9cfd2'; for (let l = 0; l < 5; l++) x.fillRect(14 + w * 50, f * 85 + 29 + l * 7, 26, 3); }
    }
    return done(THREE, c, false);
  }
  /* (v35.0) SINGAPORE'S FLAG, AS THE OFFICIAL DRAWING HAS IT, and nothing round it: two to three, red over white in equal halves, the crescent (a white disc and the red one that cuts it) and
     five upright stars in a regular ring by the pole. In the drawing's own units, 54 by 36, over the WHOLE of a square picture, which the cloth, two to three, draws out again: there is no margin,
     so no edge of another colour at any distance. (It had a black sixth above and below, and the crescent and stars were not the drawing's.) */
  function sgFlagPaint(x, S) {
    const RED = '#ee2536', disc = (cx, r, col) => { x.fillStyle = col; x.beginPath(); x.arc(cx, 9, r, 0, Math.PI * 2); x.fill(); };
    x.save(); x.scale(S / 54, S / 36); x.fillStyle = '#ffffff'; x.fillRect(0, 0, 54, 36); x.fillStyle = RED; x.fillRect(0, 0, 54, 18);
    disc(11.405, 6.625, '#ffffff'); disc(15.03, 7.25, RED); x.fillStyle = '#ffffff';
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5, sx = 15.03 + Math.sin(a) * 3.8, sy = 9 - Math.cos(a) * 3.8; x.beginPath();
      for (let j = 0; j < 10; j++) { const r = j % 2 ? 0.659 : 1.725, t = j * Math.PI / 5; x.lineTo(sx + Math.sin(t) * r, sy - Math.cos(t) * r); }
      x.closePath(); x.fill();
    }
    x.restore();
  }
  function makeSgFlag(THREE, cnv) {
    const S = 512, [c, ctx] = cnv(S); sgFlagPaint(ctx, S);
    return done(THREE, c, false);
  }
  function makeCarpet(THREE, cnv) {
    const S = 128, [c, x] = cnv(S), r = rng(8);
    x.fillStyle = '#23283a'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 1500; i++) { const g = 26 + r() * 22; x.fillStyle = `rgba(${g},${g + 4},${g + 16},0.7)`; x.fillRect(r() * S, r() * S, 1.5, 1.5); }
    x.strokeStyle = 'rgba(10,12,18,0.6)'; x.strokeRect(0, 0, S, S);
    return done(THREE, c, true);
  }
  function makeCity(THREE, cnv) {
    const S = 1024, [c, x] = cnv(S), r = rng(17);
    const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#060912'); g.addColorStop(0.7, '#1a2140'); g.addColorStop(1, '#2c2a3a');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    // towers, far then near, with lit windows; a red aircraft light on each tall one
    for (const [n, h0, h1, col, lit] of [[26, 0.25, 0.55, '#11172a', 0.25], [16, 0.45, 0.85, '#0a0e1a', 0.4]]) {
      for (let i = 0; i < n; i++) {
        const w = 30 + r() * 70, xx = r() * S, h = (h0 + r() * (h1 - h0)) * S;
        x.fillStyle = col; x.fillRect(xx, S - h, w, h);
        for (let wy = S - h + 8; wy < S - 6; wy += 10) for (let wx = xx + 4; wx < xx + w - 4; wx += 8)
          if (r() < lit) { x.fillStyle = r() < 0.8 ? 'rgba(255,214,140,0.9)' : 'rgba(170,210,255,0.9)'; x.fillRect(wx, wy, 4, 5); }
        if (h > S * 0.6) { x.fillStyle = '#ff3b30'; x.fillRect(xx + w / 2 - 2, S - h - 6, 5, 5); }
      }
    }
    return done(THREE, c, false);
  }
  function makeWareFloor(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(6);
    x.fillStyle = '#8d8a84'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 2400; i++) { const g = 120 + r() * 40; x.fillStyle = `rgba(${g},${g - 2},${g - 6},0.4)`; x.fillRect(r() * S, r() * S, 2, 2); }
    x.fillStyle = '#e8c23a'; x.fillRect(0, 120, S, 10);
    x.fillStyle = 'rgba(60,58,54,0.5)'; x.fillRect(0, 0, S, 2); x.fillRect(0, 0, 2, S);
    return done(THREE, c, true);
  }
  function makeRoller(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#9aa1a6'; x.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 10) { x.fillStyle = 'rgba(60,66,70,0.45)'; x.fillRect(0, y, S, 3); x.fillStyle = 'rgba(220,226,230,0.3)'; x.fillRect(0, y + 4, S, 2); }
    return done(THREE, c, false);
  }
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
  function makeDeskWood(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(12);
    x.fillStyle = '#3a2416'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 90; i++) { x.strokeStyle = `rgba(20,10,4,${0.1 + r() * 0.2})`; x.lineWidth = 1 + r() * 2; const y = r() * S; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(S / 3, y + r() * 10 - 5, 2 * S / 3, y + r() * 10 - 5, S, y); x.stroke(); }
    return done(THREE, c, false);
  }
  function makeLedger(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#e9e2cc'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#9a8a70'; for (let i = 0; i < 12; i++) x.fillRect(10, 12 + i * 9, 100 - (i % 3) * 20, 2);
    x.fillStyle = '#2a4a8a'; x.fillRect(80, 30, 30, 2); x.fillRect(80, 48, 36, 2);
    return done(THREE, c, false);
  }
  /* v19.0 · the sky outside the plane: a whole sphere's worth (u runs round,
     v from the zenith to the nadir, the horizon at the middle). Deep blue
     overhead, dawn on the horizon, the sun in it a little ahead of the wing,
     a sea of cloud below lit warm on its tops, and towers of cumulus standing
     out of it. Painted at about half the brightness it should read at (ACES
     at 1.42, v8.9). */
  function makePlaneSky(THREE, cnv) {
    const W = 2048, H = 1024, r = rng(41);
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    /* photographed: the first painting went lilac under ACES and the clouds
       were painted over the sun — so the colours are deeper and more
       saturated than they should read, the cloud towers keep clear of the
       sun's column, and the sun goes on LAST */
    const g = x.createLinearGradient(0, 0, 0, H);
    /* the blue comes down to ~8 degrees over the horizon: a window only
       sees about twenty degrees of sky, and at 0.40 none of it was blue */
    g.addColorStop(0, '#0a2a66'); g.addColorStop(0.3, '#17478f'); g.addColorStop(0.44, '#3c76b8');
    g.addColorStop(0.475, '#c98a62'); g.addColorStop(0.5, '#eea66a'); g.addColorStop(0.53, '#e2c2a6');
    g.addColorStop(0.65, '#b9b4c4'); g.addColorStop(1, '#7f88a2');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const sx = W * 0.475, sy = H * 0.465;   // ~9 degrees ahead of square-on, ~6 up: inside his window where the push-in ends
    // the dawn's warmth along the horizon, strongest under the sun
    const hz = x.createRadialGradient(sx, H * 0.5, 10, sx, H * 0.5, W * 0.45);
    hz.addColorStop(0, 'rgba(255,170,90,0.55)'); hz.addColorStop(1, 'rgba(255,150,80,0)');
    x.fillStyle = hz; x.fillRect(0, H * 0.3, W, H * 0.4);
    const puff = (cx, cy, rr, lit) => {
      const gr = x.createRadialGradient(cx - rr * 0.25, cy - rr * 0.35, rr * 0.1, cx, cy, rr);
      // a lit top, a shadowed lavender underside — the shape is in the shading
      gr.addColorStop(0, `rgba(255,${238 - (1 - lit) * 30},${214 - (1 - lit) * 40},0.92)`);
      gr.addColorStop(0.55, `rgba(${198 - (1 - lit) * 40},${190 - (1 - lit) * 36},${206 - (1 - lit) * 14},0.66)`);
      gr.addColorStop(1, 'rgba(130,136,170,0)');
      x.fillStyle = gr; x.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
    };
    // towers of cumulus standing up out of the sea, lit on the sun's side — never in the sun's own column
    for (let k = 0; k < 16; k++) {
      let cx = r() * W; if (Math.abs(cx - sx) < 220) cx += cx < sx ? -220 : 220;
      const base = H * 0.515, hgt = 40 + r() * 100, wide = 70 + r() * 130;
      const lit = 1 - Math.min(1, Math.abs(cx - sx) / (W * 0.4));
      for (let j = 0; j < 24; j++) {
        const t = r(), px = cx + (r() - 0.5) * wide * (1.1 - t * 0.6), py = base - t * hgt;
        puff(px, py, 18 + r() * 26 * (1 - t * 0.5), lit);
      }
    }
    // the cloud sea: rows of soft puffs, bigger as they come nearer (down the sphere)
    for (let row = 0; row < 12; row++) {
      const y = H * 0.512 + Math.pow(row / 11, 1.6) * H * 0.42, n = 70 + row * 6, rr0 = 14 + row * 9;
      for (let i = 0; i < n; i++) {
        const cx = r() * W, lit = 1 - Math.min(1, Math.abs(cx - sx) / (W * 0.45));
        puff(cx, y + (r() - 0.5) * 18, rr0 + r() * rr0 * 0.8, lit * (1 - row / 16));
      }
    }
    // a few high wisps
    x.globalAlpha = 0.18;
    for (let i = 0; i < 30; i++) { let cx = r() * W; if (Math.abs(cx - sx) < 160) continue; puff(cx, H * (0.22 + r() * 0.16), 30 + r() * 50, 0.8); }
    x.globalAlpha = 1;
    // a light ACES allowance (v8.9), lighter than the first pass's
    x.fillStyle = 'rgba(16,14,30,0.34)'; x.fillRect(0, 0, W, H);
    // THE SUN, last: a modest bloom, a bright ring, a white core (a 520 px bloom whited the window out)
    for (const [rad, a] of [[300, 0.16], [140, 0.4], [60, 0.8], [30, 1]]) {
      const sg = x.createRadialGradient(sx, sy, 2, sx, sy, rad);
      sg.addColorStop(0, `rgba(255,250,232,${a})`); sg.addColorStop(0.4, `rgba(255,226,170,${a * 0.6})`); sg.addColorStop(1, 'rgba(255,200,140,0)');
      x.fillStyle = sg; x.fillRect(0, 0, W, H);
    }
    x.fillStyle = '#fffbef'; x.beginPath(); x.arc(sx, sy, 20, 0, Math.PI * 2); x.fill();
    return done(THREE, c, false);
  }
  /* v19.0 · light oak for the camera table, a lamp's pool for its top, and the
     wing's skin: the dawn on its leading edge, darkening to the flaps */
  function makeOak(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(44);
    x.fillStyle = '#b98d5e'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 160; i++) {
      x.strokeStyle = `rgba(${90 + r() * 30},${60 + r() * 20},${34 + r() * 14},${0.12 + r() * 0.2})`; x.lineWidth = 0.8 + r() * 2.2;
      const y = r() * S; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(S / 3, y + r() * 16 - 8, 2 * S / 3, y + r() * 16 - 8, S, y + r() * 8 - 4); x.stroke();
    }
    for (let k = 0; k < 5; k++) { const y = r() * S; x.fillStyle = 'rgba(70,46,26,0.25)'; x.fillRect(0, y, S, 1); }
    return done(THREE, c, false);
  }
  function makePool(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    const g = x.createRadialGradient(S * 0.5, S * 0.5, 4, S * 0.5, S * 0.5, S * 0.5);
    g.addColorStop(0, 'rgba(255,196,128,0.7)'); g.addColorStop(0.5, 'rgba(255,170,100,0.28)'); g.addColorStop(1, 'rgba(255,150,80,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  function makeWing(THREE, cnv) {
    const S = 512, [c, x] = cnv(S);
    // v runs from the trailing edge (bottom of the canvas) to the leading edge (top)
    const g = x.createLinearGradient(0, S, 0, 0);
    g.addColorStop(0, '#3c4148'); g.addColorStop(0.55, '#7d838c'); g.addColorStop(0.9, '#c8b8a6'); g.addColorStop(1, '#e8d2b8');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    // the flap and aileron lines along the trailing edge, a few panel seams
    x.strokeStyle = 'rgba(30,32,36,0.55)'; x.lineWidth = 2;
    x.beginPath(); x.moveTo(0, S * 0.78); x.lineTo(S, S * 0.70); x.stroke();
    for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(i * S / 6, S * 0.78 - i * 1.3); x.lineTo(i * S / 6 + 6, S); x.stroke(); }
    x.strokeStyle = 'rgba(40,44,50,0.25)'; x.lineWidth = 1;
    for (let i = 1; i < 9; i++) { x.beginPath(); x.moveTo(i * S / 9, 0); x.lineTo(i * S / 9 + 20, S * 0.7); x.stroke(); }
    // painted at half what it reads at (ACES, v8.9)
    x.fillStyle = 'rgba(20,18,24,0.30)'; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  function makeCloudSea(THREE, cnv) {
    const S = 1024, [c, x] = cnv(S), r = rng(29);
    const g = x.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, '#34507e'); g.addColorStop(0.35, '#b98fa3'); g.addColorStop(0.5, '#f4b98a'); g.addColorStop(0.56, '#fbe0b8');
    g.addColorStop(0.6, '#e8c4b4'); g.addColorStop(1, '#8f8aa2');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    // the sun just above the cloud line
    const sg = x.createRadialGradient(S * 0.62, S * 0.53, 4, S * 0.62, S * 0.53, 180);
    sg.addColorStop(0, 'rgba(255,248,220,1)'); sg.addColorStop(0.15, 'rgba(255,230,170,0.8)'); sg.addColorStop(1, 'rgba(255,200,140,0)');
    x.fillStyle = sg; x.fillRect(0, 0, S, S);
    // the cloud sea: rows of soft puffs, lit pink on top
    for (let row = 0; row < 7; row++) {
      const y = S * 0.58 + row * 60, n = 30 + row * 8;
      for (let i = 0; i < n; i++) {
        const cx = r() * S, rr = 30 + row * 14 + r() * 30;
        const gr = x.createRadialGradient(cx, y - rr * 0.3, 2, cx, y, rr);
        gr.addColorStop(0, `rgba(255,${226 - row * 10},${214 - row * 12},0.9)`); gr.addColorStop(1, 'rgba(200,180,200,0)');
        x.fillStyle = gr; x.fillRect(cx - rr, y - rr, rr * 2, rr * 2);
      }
    }
    // painted at half the brightness it should read at (ACES at 1.42, v8.9)
    x.fillStyle = 'rgba(28,20,40,0.42)'; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }

