  /* ---------------------------------------------------------- textures ---- */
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
  function makeTerrazzo(THREE, cnv) {
    const s = 512, [c, ctx] = cnv(s);
    ctx.fillStyle = '#b9b3a4'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 2600; i++) {
      const v = 120 + Math.floor(hash(i, 1) * 90);
      ctx.fillStyle = `rgba(${v},${v - 6},${v - 14},0.9)`;
      ctx.fillRect(hash(i, 2) * s, hash(i, 3) * s, 1 + hash(i, 4) * 3, 1 + hash(i, 5) * 3);
    }
    ctx.strokeStyle = 'rgba(60,60,60,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(1, 1, s - 2, s - 2);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(18, 14);
    t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function makeLaminate(THREE, cnv) {
    const s = 256, [c, ctx] = cnv(s);
    ctx.fillStyle = '#d98ba1'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.04 + hash(i, 21) * 0.08})`;
      ctx.fillRect(hash(i, 22) * s, hash(i, 23) * s, 2, 2);
    }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 1);
    t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function makeMenu(THREE, cnv) {
    const s = 512, [c, ctx] = cnv(s);
    ctx.fillStyle = '#f4f1e6'; ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = '#22303c'; ctx.lineWidth = 8; ctx.strokeRect(12, 12, s - 24, s - 24);
    ctx.fillStyle = '#22303c'; ctx.textAlign = 'center';
    ctx.font = 'bold 54px sans-serif'; ctx.fillText('BREAKFAST', s / 2, 96);
    ctx.font = '38px sans-serif';
    ['Bee hoon · Egg', 'Bread · Kaya', 'Milo · Coffee', '0600 – 0700'].forEach((l, i) => ctx.fillText(l, s / 2, 190 + i * 72));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  /* v10.1: a one-line sign in a coloured frame, for the tray return and the wastage notice */
  function makeSign(THREE, cnv, text, colour) {
    const w = 512, [c, ctx] = cnv(w);
    ctx.fillStyle = '#f2efe6'; ctx.fillRect(0, 0, w, w);
    ctx.fillStyle = colour; ctx.fillRect(0, w * 0.36, w, w * 0.28);
    ctx.strokeStyle = colour; ctx.lineWidth = 10; ctx.strokeRect(5, w * 0.33, w - 10, w * 0.34);
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'bold 34px sans-serif'; ctx.fillText(text, w / 2, w / 2);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    t.repeat.set(1, 0.34); t.offset.set(0, 0.33); return t;
  }
  function makeTarmac(THREE, cnv) {
    const s = 256, [c, ctx] = cnv(s);
    ctx.fillStyle = '#4c4e50'; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 2600; i++) { const v = 60 + hash(i, 41) * 40; ctx.fillStyle = `rgb(${v},${v},${v + 3})`; ctx.fillRect(hash(i, 42) * s, hash(i, 43) * s, 2, 2); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(24, 18); return t;
  }
  function makeTiles(THREE, cnv) {
    const s = 256, [c, ctx] = cnv(s);
    ctx.fillStyle = '#9da39e'; ctx.fillRect(0, 0, s, s);
    const n = 4, t = s / n;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = 226 + ((x * 7 + y * 13) % 5) * 4; ctx.fillStyle = `rgb(${v},${v + 2},${v - 2})`; ctx.fillRect(x * t + 3, y * t + 3, t - 6, t - 6); }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 3); return tex;
  }
  function makeBoard(THREE, cnv) {
    const s = 512, [c, ctx] = cnv(s);
    ctx.fillStyle = '#3d5a3a'; ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = '#7a5a34'; ctx.fillRect(0, 0, s, 14); ctx.fillRect(0, s - 14, s, 14); ctx.fillRect(0, 0, 14, s); ctx.fillRect(s - 14, 0, 14, s);
    for (let i = 0; i < 7; i++) {
      const x = 30 + hash(i, 51) * 300, y = 30 + hash(i, 52) * 300, w = 90 + hash(i, 53) * 70, h = 110 + hash(i, 54) * 60;
      ctx.save(); ctx.translate(x, y); ctx.rotate((hash(i, 55) - 0.5) * 0.12);
      ctx.fillStyle = i % 3 ? '#efe9d8' : '#f6d98a'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(40,40,40,0.55)'; for (let l = 0; l < 6; l++) ctx.fillRect(8, 12 + l * 15, w - 16 - hash(i * 7 + l, 56) * 30, 3);
      ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(w / 2, 6, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function makeStreaks(THREE, cnv) {
    const s = 128, [c, ctx] = cnv(s);
    ctx.clearRect(0, 0, s, s);
    for (let i = 0; i < 26; i++) {
      const x = (i * 37) % s, len = 24 + (i * 53) % 60, y0 = (i * 71) % s;
      const g = ctx.createLinearGradient(0, y0, 0, y0 + len);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.85)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(x, y0, 2, len);
      if (y0 + len > s) ctx.fillRect(x, y0 - s, 2, len);
    }
    const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1, 3); return tex;
  }
  /* the bunk's window panes at night: the tree line as a black cut-out under a blue-black sky */
  function makeWinView(THREE, cnv) {
    const w = 256, [c, ctx] = cnv(w);
    const sky = ctx.createLinearGradient(0, 0, 0, w);
    sky.addColorStop(0, '#0c1428'); sky.addColorStop(0.6, '#13203a'); sky.addColorStop(1, '#0a1020');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, w);
    for (let i = 0; i < 26; i++) { const x = (i * 47 % 280) - 12, y = 176 + ((i * 31) % 26), r = 26 + ((i * 17) % 22); ctx.fillStyle = 'rgba(6,10,14,0.96)'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#05080c'; ctx.fillRect(0, 232, w, w - 232);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; return tex;
  }
  /* an analog wall clock whose set('HH:MM') parses the string into hand angles */
  function makeClock(THREE, cnv) {
    const w = 256, [c, ctx] = cnv(w);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const cx = w / 2, cy = w / 2, R = w / 2;
    const hand = (a, len, wid, col, back) => {
      ctx.strokeStyle = col; ctx.lineWidth = wid; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - Math.sin(a) * back, cy + Math.cos(a) * back);
      ctx.lineTo(cx + Math.sin(a) * len, cy - Math.cos(a) * len);
      ctx.stroke();
    };
    const set = (text) => {
      const m = /^(\d{1,2}):(\d{2})$/.exec(String(text || '')) || [0, 0, 0];
      const hh = (+m[1] || 0) % 12, mm = +m[2] || 0;
      ctx.clearRect(0, 0, w, w);
      ctx.fillStyle = '#20242a'; ctx.beginPath(); ctx.arc(cx, cy, R - 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2efe6'; ctx.beginPath(); ctx.arc(cx, cy, R - 14, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 60; i++) {
        const a = i / 60 * Math.PI * 2, big = i % 5 === 0;
        const r0 = R - 22, r1 = r0 - (big ? 16 : 7);
        ctx.strokeStyle = big ? '#1b1f24' : '#8b8f95'; ctx.lineWidth = big ? 5 : 2;
        ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0); ctx.lineTo(cx + Math.sin(a) * r1, cy - Math.cos(a) * r1); ctx.stroke();
      }
      ctx.fillStyle = '#1b1f24'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let n = 1; n <= 12; n++) { const a = n / 12 * Math.PI * 2, r = R - 52; ctx.fillText(String(n), cx + Math.sin(a) * r, cy - Math.cos(a) * r + 1); }
      hand((hh + mm / 60) / 12 * Math.PI * 2, R - 92, 11, '#1b1f24', 16);
      hand(mm / 60 * Math.PI * 2, R - 40, 8, '#1b1f24', 20);
      hand(Math.PI * 1.2, R - 34, 3, '#c0392b', 24);
      ctx.fillStyle = '#1b1f24'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
      tex.needsUpdate = true;
    };
    set('03:00');
    return { tex, set };
  }

