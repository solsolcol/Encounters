  /* ============================================================= textures
     All drawn, none downloaded (CSP-safe). Seeded, so the same every load. */
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  /* polished dark stone, laid in big squares: a deep grey-brown with a soft
     veining, so the candles and the gold glint in it */
  function makeStoneFloor(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(31);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const g = 38 + r() * 12;
      x.fillStyle = `rgb(${g + 6},${g},${g - 4})`; x.fillRect(i * 256, j * 256, 256, 256);
      for (let k = 0; k < 16; k++) {
        x.strokeStyle = `rgba(${120 + r() * 60},${110 + r() * 50},${100 + r() * 40},${0.05 + r() * 0.06})`;
        x.lineWidth = 0.6 + r() * 1.6;
        x.beginPath(); let px = i * 256 + r() * 256, py = j * 256 + r() * 256; x.moveTo(px, py);
        for (let s2 = 0; s2 < 5; s2++) { px += (r() - 0.5) * 90; py += (r() - 0.5) * 90; x.lineTo(px, py); }
        x.stroke();
      }
      const gr = x.createLinearGradient(i * 256, j * 256, i * 256 + 256, j * 256 + 256);
      gr.addColorStop(0, 'rgba(255,240,220,0.04)'); gr.addColorStop(1, 'rgba(0,0,0,0.06)');
      x.fillStyle = gr; x.fillRect(i * 256, j * 256, 256, 256);
    }
    x.fillStyle = 'rgba(12,10,9,0.9)'; x.fillRect(0, 0, S, 2); x.fillRect(0, 255, S, 2); x.fillRect(0, 0, 2, S); x.fillRect(255, 0, 2, S);
    return done(THREE, c, true);
  }
  /* a black lacquered column: gold stencilled lotus bands at the foot and
     under the capital, a scatter of gold flowers between, a long gold rule */
  /* v19.2: a column's own sheet, 128 × 1488 for its 0.62 × 7.2 m face (about
     206 px a metre both ways): a lotus band at its foot, another under the
     capital, gold rules down its edges, small gilt flowers between */
  function makeLacquerColumn(THREE, cnv) {
    const W = 128, Hh = 1488, [c, x] = cnv(W), r = rng(39), pm = Hh / 7.2;
    c.height = Hh;
    x.fillStyle = '#120c0a'; x.fillRect(0, 0, W, Hh);
    const gold = (a) => `rgba(222,176,82,${a})`;
    const band = (yTop, h) => {       // yTop in metres from the column's TOP
      const y0 = yTop * pm, hp = h * pm;
      x.fillStyle = gold(0.95); x.fillRect(0, y0, W, 4); x.fillRect(0, y0 + hp - 4, W, 4);
      for (let i = 0; i < 2; i++) {
        const cx = i * 64 + 32, cy = y0 + hp / 2;
        x.beginPath(); x.moveTo(cx, cy - hp * 0.36); x.quadraticCurveTo(cx + 22, cy, cx, cy + hp * 0.36); x.quadraticCurveTo(cx - 22, cy, cx, cy - hp * 0.36);
        x.fillStyle = gold(0.9); x.fill();
      }
    };
    band(0.6, 0.38); band(7.2 - 0.62, 0.42);
    x.fillStyle = gold(0.8); x.fillRect(3, 0.98 * pm, 3, (7.2 - 0.62 - 0.98) * pm); x.fillRect(W - 6, 0.98 * pm, 3, (7.2 - 0.62 - 0.98) * pm);
    for (let i = 0; i < 46; i++) {
      const fx = 18 + r() * (W - 36), fy = (1.05 + r() * (7.2 - 0.62 - 1.15)) * pm;
      x.fillStyle = gold(0.55);
      for (let p = 0; p < 4; p++) { x.beginPath(); x.ellipse(fx + Math.cos(p * Math.PI / 2) * 4, fy + Math.sin(p * Math.PI / 2) * 4, 3.4, 1.7, p * Math.PI / 2, 0, Math.PI * 2); x.fill(); }
    }
    return done(THREE, c, false);
  }
  function makeLacquerCol(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(37);
    x.fillStyle = '#120c0a'; x.fillRect(0, 0, S, S);
    const gold = (a) => `rgba(222,176,82,${a})`;
    const band = (y0, h) => {
      x.fillStyle = gold(0.95); x.fillRect(0, y0, S, 3); x.fillRect(0, y0 + h - 3, S, 3);
      for (let i = 0; i < 8; i++) {
        const cx = i * 64 + 32, cy = y0 + h / 2;
        x.beginPath(); x.moveTo(cx, cy - h * 0.38); x.quadraticCurveTo(cx + 24, cy, cx, cy + h * 0.38); x.quadraticCurveTo(cx - 24, cy, cx, cy - h * 0.38);
        x.fillStyle = gold(0.9); x.fill();
        x.beginPath(); x.arc(cx + 32, cy, 4, 0, Math.PI * 2); x.fill();
      }
    };
    band(470, 42); band(0, 30);
    for (let i = 0; i < 90; i++) {
      const fx = r() * S, fy = 40 + r() * 420;
      x.fillStyle = gold(0.55);
      for (let p = 0; p < 4; p++) { x.beginPath(); x.ellipse(fx + Math.cos(p * Math.PI / 2) * 4, fy + Math.sin(p * Math.PI / 2) * 4, 3.4, 1.7, p * Math.PI / 2, 0, Math.PI * 2); x.fill(); }
    }
    for (let i = 0; i < 4; i++) { x.fillStyle = gold(0.8); x.fillRect(i * 128 + 2, 30, 2, 440); }
    return done(THREE, c, false);
  }
  /* the coffered ceiling: dark red panels framed in gold, a gold rosette in each */
  function makeCoffers(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#3a0c08'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#5c160e'; x.fillRect(14, 14, S - 28, S - 28);
    x.strokeStyle = '#c9963c'; x.lineWidth = 6; x.strokeRect(10, 10, S - 20, S - 20);
    x.lineWidth = 2; x.strokeRect(22, 22, S - 44, S - 44);
    x.fillStyle = '#d8a84c';
    for (let p = 0; p < 8; p++) { x.save(); x.translate(S / 2, S / 2); x.rotate(p * Math.PI / 4); x.beginPath(); x.ellipse(0, -22, 9, 22, 0, 0, Math.PI * 2); x.fill(); x.restore(); }
    x.beginPath(); x.arc(S / 2, S / 2, 10, 0, Math.PI * 2); x.fillStyle = '#f2d389'; x.fill();
    return done(THREE, c, true);
  }
  /* the dado: dark red with a gold rule along the top and a running motif */
  function makeDado(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#4e0f0a'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#c99a42'; x.fillRect(0, 0, S, 12); x.fillRect(0, 20, S, 3);
    for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(i * 64, 23); x.lineTo(i * 64 + 32, 52); x.lineTo(i * 64 + 64, 23); x.fillStyle = '#a4782f'; x.fill(); }
    return done(THREE, c, true);
  }
  /* the wall behind the Buddha: deep blue glass with a lattice of gold stars */
  function makeBlueGold(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(43);
    x.fillStyle = '#0d1f4e'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 400; i++) { const v = 20 + r() * 40; x.fillStyle = `rgba(${v},${v + 30},${v + 110},0.5)`; x.fillRect((r() * 32 | 0) * 8, (r() * 32 | 0) * 8, 7, 7); }
    x.strokeStyle = 'rgba(214,170,80,0.85)'; x.lineWidth = 2;
    for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, S); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(S, i * 64); x.stroke(); }
    x.fillStyle = '#e7bb5c';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
      const cx = i * 64 + 32, cy = j * 64 + 32;
      x.beginPath();
      for (let p = 0; p < 8; p++) { const a = p * Math.PI / 4, rr = p % 2 ? 6 : 15; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
      x.closePath(); x.fill();
    }
    return done(THREE, c, true);
  }
  /* cream limewash with a faint warmth */
  function makeCreamWall(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(47);
    x.fillStyle = '#d9cdb2'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 1600; i++) { const v = 196 + r() * 30; x.fillStyle = `rgba(${v},${v - 10},${v - 30},0.25)`; x.fillRect(r() * S, r() * S, 3, 3); }
    return done(THREE, c, true);
  }
  /* a gold stencil band (window crowns, the beams, the umbrellas) */
  function makeGoldBand(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#8a1a10'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#d6a648';
    for (let i = 0; i < 4; i++) {
      const cx = i * 64 + 32;
      x.beginPath(); x.moveTo(cx, 20); x.quadraticCurveTo(cx + 30, 128, cx, 236); x.quadraticCurveTo(cx - 30, 128, cx, 20); x.fill();
      x.beginPath(); x.arc(cx + 32, 128, 10, 0, Math.PI * 2); x.fill();
    }
    x.fillRect(0, 0, S, 10); x.fillRect(0, S - 10, S, 10);
    return done(THREE, c, true);
  }
  function makeRoofTiles(THREE, cnv, a, b) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = a; x.fillRect(0, 0, S, S);
    for (let row = 0; row < 8; row++) for (let i = 0; i < 8; i++) {
      const ox = (row % 2) * 16;
      x.fillStyle = b; x.beginPath(); x.arc(i * 32 + ox, row * 32 + 30, 16, 0, Math.PI); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(i * 32 + ox - 14, row * 32 + 4, 28, 6);
    }
    return done(THREE, c, true);
  }
  /* v19.5: the same tiles with their courses running along the canvas's v —
     a roof slab's top face has u down the slope and v along the ridge, and a
     course runs along the ridge */
  function makeRoofTilesZ(THREE, cnv, a, b) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = a; x.fillRect(0, 0, S, S);
    x.translate(S, 0); x.rotate(Math.PI / 2);
    for (let row = 0; row < 8; row++) for (let i = 0; i < 8; i++) {
      const ox = (row % 2) * 16;
      x.fillStyle = b; x.beginPath(); x.arc(i * 32 + ox, row * 32 + 30, 16, 0, Math.PI); x.fill();
      x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(i * 32 + ox - 14, row * 32 + 4, 28, 6);
    }
    return done(THREE, c, true);
  }
  /* chapter 1's (v17.3): Chad's naga's green scales turned gold in the shader
     ("there is no green at thai temples"), the file untouched */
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
  function makeReedMat(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(53);
    x.fillStyle = '#b9a26d'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < S; i += 4) { x.fillStyle = `rgba(${120 + r() * 50},${100 + r() * 40},${50 + r() * 30},0.5)`; x.fillRect(0, i, S, 2); }
    x.strokeStyle = '#7a1e18'; x.lineWidth = 8; x.strokeRect(6, 6, S - 12, S - 12);
    return done(THREE, c, false);
  }
  function makeRunner(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#8c1a12'; x.fillRect(0, 0, S, S);
    x.fillStyle = '#d0a04a'; x.fillRect(0, 0, 18, S); x.fillRect(S - 18, 0, 18, S);
    x.fillStyle = '#a8261a'; for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(S / 2, i * 64 + 32, 18, 0, Math.PI * 2); x.fill(); }
    return done(THREE, c, true);
  }
  function makeSlabs(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(59);
    x.fillStyle = '#6f6a62'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const g = 100 + r() * 30; x.fillStyle = `rgb(${g},${g - 4},${g - 10})`; x.fillRect(i * 128 + 2, j * 128 + 2, 124, 124); }
    return done(THREE, c, true);
  }
  /* v19.2: a soft dark ellipse for where a sitter meets the floor */
  function makeContactShadow(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.85)'); g.addColorStop(0.45, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  /* v19.2: drawn to the gable's OWN triangle (w × h metres) and mapped onto
     it 0..1 — ShapeGeometry's UVs are the shape's metres, so the old 512 px
     square sampled one square metre of carving and smeared its edge texels
     across the other forty: a flat red sheet with gold streaks, the first
     thing the doors shot opens on */
  function makeGableCarve(THREE, cnv, w, h) {
    const W = 1024, Hh = Math.max(128, Math.round(W * h / w)), [c, x] = cnv(W), r = rng(61);
    c.height = Hh;
    x.fillStyle = '#6e110a'; x.fillRect(0, 0, W, Hh);
    // the panel inside the gilt bargeboards: a dark red ground with gold kanok
    // scrolls laid along the slopes, rows of flame leaves toward the apex
    x.save(); x.beginPath(); x.moveTo(W * 0.03, Hh); x.lineTo(W / 2, Hh * 0.03); x.lineTo(W * 0.97, Hh); x.closePath(); x.clip();
    x.fillStyle = '#7d140c'; x.fillRect(0, 0, W, Hh);
    const leaf = (cx, cy, sz, ang) => {
      x.save(); x.translate(cx, cy); x.rotate(ang);
      x.beginPath(); x.moveTo(0, sz); x.quadraticCurveTo(sz * 0.55, sz * 0.25, 0, -sz); x.quadraticCurveTo(-sz * 0.55, sz * 0.25, 0, sz); x.fill();
      x.restore();
    };
    x.fillStyle = '#d6a648';
    const step = Hh / 9;
    for (let row = 0; row < 9; row++) {
      const y = Hh - step * (row + 0.6), half = (W / 2) * (y / Hh);
      const n = Math.max(1, Math.round(half * 2 / (step * 1.15)));
      for (let i = 0; i < n; i++) {
        const xx = W / 2 - half + (i + 0.5) * (half * 2 / n);
        leaf(xx, y, step * 0.42, (xx - W / 2) / W * 1.2 + (r() - 0.5) * 0.15);
      }
    }
    x.strokeStyle = '#e8bf62'; x.lineWidth = Math.max(2, Hh * 0.012);
    for (let i = 0; i < 26; i++) {
      const cy = Hh * (0.35 + r() * 0.6), span = (W / 2) * (cy / Hh), cx = W / 2 + (r() * 2 - 1) * span * 0.85, rr = step * (0.25 + r() * 0.3);
      x.beginPath(); x.arc(cx, cy, rr, r() * 6, r() * 6 + 3.6); x.stroke();
    }
    x.restore();
    // the gilt border inside the slopes and along the base
    x.strokeStyle = '#e8bf62'; x.lineWidth = Math.max(4, Hh * 0.03);
    x.beginPath(); x.moveTo(W * 0.04, Hh * 0.985); x.lineTo(W / 2, Hh * 0.04); x.lineTo(W * 0.96, Hh * 0.985); x.closePath(); x.stroke();
    // the medallion at the heart of the panel (a deity's place on a real gable)
    const mx = W / 2, my = Hh * 0.66, mr = Math.min(Hh * 0.2, W * 0.07);
    x.fillStyle = '#e8bf62'; x.beginPath(); x.arc(mx, my, mr, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#7d140c'; x.beginPath(); x.arc(mx, my, mr * 0.74, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#e8bf62'; x.beginPath(); x.arc(mx, my, mr * 0.36, 0, Math.PI * 2); x.fill();
    for (let i = 0; i < 12; i++) leaf(mx + Math.cos(i / 12 * Math.PI * 2) * mr * 1.25, my + Math.sin(i / 12 * Math.PI * 2) * mr * 1.25, mr * 0.28, i / 12 * Math.PI * 2 + Math.PI / 2);
    return done(THREE, c, false);
  }
  /* v19.2: `aspect` is the plane's WIDTH ÷ HEIGHT, and the canvas takes the
     plane's own proportions, so a letter is drawn the shape it is seen.
     (v18.0 passed height ÷ width — 0.32, 0.18, 0.2 — into a square canvas
     that scaled its y BY that number: every letter was squashed twice, and
     the chant-book shelf's sign and both DRIVORA signs read as a thin dashed
     line. Photographed: phone-look/011-shelf-h3.) */
  function makeSignTex(THREE, cnv, text, bg, fg, aspect) {
    const W = aspect > 8 ? 2048 : 1024, Hh = Math.max(32, Math.round(W / aspect)), [c, x] = cnv(W);
    c.height = Hh;
    x.fillStyle = bg; x.fillRect(0, 0, W, Hh);
    const m = Math.min(W, Hh);
    x.strokeStyle = fg; x.lineWidth = Math.max(2, m * 0.05); x.strokeRect(m * 0.1, m * 0.1, W - m * 0.2, Hh - m * 0.2);
    let px = Math.floor(Hh * 0.5); x.font = 'bold ' + px + 'px sans-serif';
    while (x.measureText(text).width > W * 0.86 && px > 6) { px -= 2; x.font = 'bold ' + px + 'px sans-serif'; }
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, W / 2, Hh * 0.54);
    return done(THREE, c, false);
  }
  /* the pointed gold crown over a Thai window or door: a flame-tipped arch */
  function crownShape(THREE, w, h) {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0);
    s.quadraticCurveTo(-w * 0.40, h * 0.50, -w * 0.10, h * 0.74);
    s.quadraticCurveTo(-w * 0.02, h * 0.84, 0, h);
    s.quadraticCurveTo(w * 0.02, h * 0.84, w * 0.10, h * 0.74);
    s.quadraticCurveTo(w * 0.40, h * 0.50, w / 2, 0);
    s.lineTo(-w / 2, 0);
    return s;
  }
  function triShape(THREE, w, h) {
    const s = new THREE.Shape();
    s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.lineTo(-w / 2, 0);
    return s;
  }

