  /* ------------------------------------------------------------- textures */
  function makeTarmac(THREE, cnv) {
    const [c, x] = cnv(256);
    // v14.1: a shade up. #3e4044 is about 6 % linear albedo, which under a
    // low sun is a black hole with white kerb lines painted on it.
    x.fillStyle = '#54565c'; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 9000; i++) {
      const g = 56 + Math.random() * 62;
      x.fillStyle = 'rgba(' + g + ',' + g + ',' + (g + 4) + ',0.5)';
      x.fillRect(Math.random() * 256, Math.random() * 256, 1.4, 1.4);
    }
    for (let i = 0; i < 16; i++) {
      x.strokeStyle = 'rgba(40,42,46,0.20)'; x.lineWidth = 1 + Math.random();
      x.beginPath(); x.moveTo(Math.random() * 256, Math.random() * 256);
      x.lineTo(Math.random() * 256, Math.random() * 256); x.stroke();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    /* v14.1: 14 x 8 over a 32 m apron made each tile 2.3 m, so the 26 random
       strokes read from the player's own eye as scribbles a metre long. */
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(34, 18);
    return t;
  }
  function makeForm(THREE, cnv) {
    const [c, x] = cnv(128);
    x.fillStyle = '#efe9da'; x.fillRect(0, 0, 128, 128);
    x.fillStyle = '#2a3140'; x.fillRect(10, 12, 64, 6);
    x.fillStyle = '#6a7180';
    for (let i = 0; i < 9; i++) x.fillRect(10, 30 + i * 9, 100 - (i % 3) * 18, 3);
    x.strokeStyle = '#8a3020'; x.lineWidth = 2; x.strokeRect(70, 96, 46, 20);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function makeNotice(THREE, cnv) {
    const [c, x] = cnv(128);
    x.fillStyle = '#7d6a4e'; x.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 6; i++) {
      const w = 26 + Math.random() * 22, h = 22 + Math.random() * 18;
      x.fillStyle = ['#f2ece0', '#e8eef0', '#f6f0d8'][i % 3];
      x.fillRect(8 + (i % 3) * 40, 10 + Math.floor(i / 3) * 52, w, h);
      x.fillStyle = '#7b8290';
      for (let k = 0; k < 4; k++) x.fillRect(11 + (i % 3) * 40, 15 + Math.floor(i / 3) * 52 + k * 5, w - 8, 2);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function makeShutter(THREE, cnv) {
    const [c, x] = cnv(128);
    x.fillStyle = '#9aa1a6'; x.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 128; y += 8) {
      x.fillStyle = 'rgba(60,66,70,0.45)'; x.fillRect(0, y, 128, 2);
      x.fillStyle = 'rgba(220,226,230,0.28)'; x.fillRect(0, y + 3, 128, 2);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1);
    return t;
  }

  /* v14.5: a painted sign. The canvas is square and the plane is not, so
     the lettering is drawn squashed by the plane's own aspect and the
     stretch across the plane undoes it. */
  function makeSign(THREE, cnv, text, aspect, bg, fg) {
    const S = 512, [c, x] = cnv(S);
    x.fillStyle = bg; x.fillRect(0, 0, S, S);
    x.save(); x.scale(1, aspect);
    const H = S / aspect;
    x.strokeStyle = fg; x.lineWidth = Math.max(2, H * 0.05);
    x.strokeRect(H * 0.08, H * 0.08, S - H * 0.16, H - H * 0.16);
    let px = Math.floor(H * 0.56);
    x.font = 'bold ' + px + 'px sans-serif';
    while (x.measureText(text).width > S * 0.9 && px > 6) { px -= 2; x.font = 'bold ' + px + 'px sans-serif'; }
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(text, S / 2, H * 0.54);
    x.restore();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }
  /* one bay by one storey of a camp block: a cream wall, the slab band, a
     louvred window and its frame — repeated across a face by the caller */
  function makeFacade(THREE, cnv) {
    const S = 256, [c, x] = cnv(S);
    x.fillStyle = '#dcd5c0'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 1400; i++) {
      const g = 200 + Math.random() * 30;
      x.fillStyle = 'rgba(' + g + ',' + (g - 6) + ',' + (g - 22) + ',0.35)';
      x.fillRect(Math.random() * S, Math.random() * S, 2, 2);
    }
    x.fillStyle = '#8e9b74'; x.fillRect(0, S - 22, S, 22);             // the slab band
    x.fillStyle = '#b9b19b'; x.fillRect(0, S - 26, S, 4);
    x.fillStyle = '#4d5257'; x.fillRect(46, 64, 164, 116);             // the frame
    x.fillStyle = '#2b3036'; x.fillRect(54, 72, 148, 100);             // the dark behind the louvres
    for (let y = 78; y < 168; y += 12) {                               // the louvres
      x.fillStyle = '#c9cfd2'; x.fillRect(54, y, 148, 5);
      x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(54, y, 148, 1);
    }
    x.fillStyle = '#e9e4d6'; x.fillRect(40, 180, 176, 7);              // the sill
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
    return t;
  }
  function makeChainLink(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.clearRect(0, 0, S, S);
    x.strokeStyle = '#8f969a'; x.lineWidth = 2.2;
    const n = 12, step = S / n;
    for (let i = -n; i < 2 * n; i++) {
      x.beginPath(); x.moveTo(i * step, 0); x.lineTo(i * step + S, S); x.stroke();
      x.beginPath(); x.moveTo(i * step, S); x.lineTo(i * step + S, 0); x.stroke();
    }
    x.fillStyle = '#7d8488'; x.fillRect(0, 0, S, 4); x.fillRect(0, S - 4, S, 4);   // the top and bottom rails
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  /* the Singapore flag, exactly as e2c1 draws it (v9.3): 2:3, #EE2536 over
     white, the crescent and its ring of five stars in the hoist half */
  function makeSgFlag(THREE, cnv) {
    const S = 256, [c, ctx] = cnv(S), SG_RED = '#ee2536';
    const W = S, H = S * 2 / 3, y0 = (S - H) / 2;
    ctx.fillStyle = '#0b0b0b'; ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, y0, W, H);
    ctx.fillStyle = SG_RED;   ctx.fillRect(0, y0, W, H / 2);
    const cy = y0 + H / 4, k = W / 384;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(62 * k, cy, 42 * k, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = SG_RED;
    ctx.beginPath(); ctx.arc(80 * k, cy, 35 * k, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 5;
      const sx = 110 * k + Math.cos(a) * 22 * k, sy = cy + Math.sin(a) * 22 * k;
      ctx.beginPath();
      for (let j = 0; j < 10; j++) {
        const r = (j % 2 ? 4.6 : 10.5) * k, t = -Math.PI / 2 + j * Math.PI / 5;
        const px = sx + Math.cos(t) * r, py = sy + Math.sin(t) * r;
        j ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.closePath(); ctx.fill();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    // the plane is 3:2 and the flag sits in the middle two thirds of the square
    t.repeat.set(1, 2 / 3); t.offset.set(0, 1 / 6);
    return t;
  }

