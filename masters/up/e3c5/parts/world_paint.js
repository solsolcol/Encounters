  /* ====================================================== THE ROOM'S DRAWN SURFACES (CP4)
     Every sheet is drawn here, on a canvas (CSP-safe, no download). Chapter 4's room drawers are copied by their own
     code (makeTeak, makeRoomWallT, makeAlarmFaceT, makeFuT); chapter 1's DRIVORA carton (makeDashBox) and its yant
     cloths (makeYantCloth and the Khom letters under it) likewise — a chapter imports nothing. The words on them are
     world art: a card says what is written on it (the jetty sign's precedent, v14.5). */
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function done(THREE, c, rep) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    return t;
  }
  function sized(cnv, W, H) { const [c, x] = cnv(W); c.height = H; return [c, x]; }
  /* chapter 4's: a teak floor's grain */
  function makeTeak(THREE, cnv, seed) {
    const S = 256, [c, x] = cnv(S), r = rng(seed || 4123);
    x.fillStyle = '#6a3e22'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 160; i++) {
      const y = r() * S, v = r();
      x.strokeStyle = v < 0.5 ? `rgba(40,20,8,${0.15 + r() * 0.25})` : `rgba(150,96,56,${0.1 + r() * 0.2})`;
      x.lineWidth = 1 + r() * 2; x.beginPath(); x.moveTo(0, y);
      for (let k = 1; k <= 8; k++) x.lineTo(k * 32, y + Math.sin(k * 0.9 + i) * 3 + (r() - 0.5) * 2);
      x.stroke();
    }
    return done(THREE, c, true);
  }
  /* chapter 4's: an HDB bedroom's painted wall, pale blue-grey, a faint roller texture */
  function makeRoomWallT(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(5147);
    x.fillStyle = '#e4e8ec'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '120,130,140' : '255,255,255'},${(0.025 + r() * 0.04).toFixed(3)})`; x.fillRect(r() * S, r() * S, 2, 2); }
    return done(THREE, c, true);
  }
  /* a soft white glow (tinted by its material): painted light, additive, never a lamp (v15.1) */
  function makeGlowT(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.3, 'rgba(255,255,255,0.5)');
    g.addColorStop(0.65, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  /* chapter 4's: a small wind-up alarm clock's face */
  function makeAlarmFaceT(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#f2ece0'; x.beginPath(); x.arc(64, 64, 62, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#222'; x.font = 'bold 14px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let h = 1; h <= 12; h++) { const a = h / 12 * Math.PI * 2; x.fillText(String(h), 64 + Math.sin(a) * 48, 64 - Math.cos(a) * 48); }
    x.strokeStyle = '#222'; x.lineCap = 'round';
    const hand = (a, l, w) => { x.lineWidth = w; x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.sin(a) * l, 64 - Math.cos(a) * l); x.stroke(); };
    hand((10 + 50 / 60) / 12 * Math.PI * 2, 28, 4); hand(50 / 60 * Math.PI * 2, 40, 3);
    return done(THREE, c, false);
  }
  /* chapter 4's: the medium's talisman (chapter 3) — yellow paper, red brush strokes, a seal; a talisman's look, no
     real script */
  function makeFuT(THREE, cnv) {
    const [c, x] = sized(cnv, 160, 440), r = rng(5153);
    x.fillStyle = '#e8c23a'; x.fillRect(0, 0, 160, 440);
    for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(160,120,20,${(0.05 + r() * 0.08).toFixed(3)})`; x.fillRect(r() * 160, r() * 440, 2, 2); }
    x.strokeStyle = '#b8160e'; x.lineCap = 'round'; x.lineJoin = 'round';
    x.lineWidth = 3; x.strokeRect(10, 10, 140, 420);
    let y = 40;
    for (let k = 0; k < 9; k++) {
      x.lineWidth = 5 + r() * 4; x.beginPath();
      const cx = 80 + (r() - 0.5) * 20; x.moveTo(cx - 30 + r() * 10, y);
      for (let s = 0; s < 4; s++) x.lineTo(cx + (r() - 0.5) * 70, y + 8 + r() * 26);
      x.stroke(); y += 40;
    }
    x.fillStyle = '#b8160e'; x.fillRect(50, 380, 60, 34); x.fillStyle = '#e8c23a'; x.font = 'bold 22px serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('令', 80, 397);
    return done(THREE, c, false);
  }
  /* THE WINDOW'S FOUR STATES (§4.1 2, V12): the blocks across under their own sky, the lit windows counted and stepped
     down as the hours pass — dusk (most lit, the sky still orange low down), night (chapter 4's), 3 a.m. (a handful),
     dawn (the sky paling, a few early lights). Painted at about half the brightness wanted on screen (ACES, v8.9),
     unlit and fog-free. The same seed in every state, so a window lit at 3 a.m. was lit at night as well. */
  const WIN_STATES = {
    dusk:  { sky: [[0, '#1c2448'], [0.45, '#4a3a5a'], [0.8, '#a8604a'], [1, '#c88a5a']], lit: 0.46, stars: 4, strip: 0.26, deck: 0.30, ground: '#0e0e14' },
    night: { sky: [[0, '#05070f'], [0.6, '#0e1426'], [1, '#1a2034']], lit: 0.22, stars: 40, strip: 0.32, deck: 0.25, ground: '#06070a' },
    late:  { sky: [[0, '#030409'], [0.6, '#080c18'], [1, '#101626']], lit: 0.05, stars: 60, strip: 0.30, deck: 0.18, ground: '#040508' },
    dawn:  { sky: [[0, '#4a5a7a'], [0.5, '#8a8aa0'], [0.85, '#c8a49a'], [1, '#dcb8a0']], lit: 0.07, stars: 0, strip: 0.10, deck: 0.06, ground: '#2e3036' },
    // and the day's (A's days, the home film's weeks): no window lit, the facades in the sun
    day:   { sky: [[0, '#5a86b8'], [0.55, '#86aed4'], [1, '#b8d0e4']], lit: 0, stars: 0, strip: 0, deck: 0, ground: '#4a5048' },
    // and A's grey afternoons (CP8): an overcast sky, the facades flat
    grey:  { sky: [[0, '#8e949c'], [0.55, '#a6aab0'], [1, '#bec0c4']], lit: 0, stars: 0, strip: 0, deck: 0, ground: '#4a4c4c' }
  };
  /* how the sky of each of those hours lies on the blocks across, how strong their corridor lamps burn, how bright a lit room is, and what a dark pane gives back (read beside his painting of the same hour) */
  const BLOCKHOUR = {
    dusk: { sky: [0.17, 0.13, 0.14], lamps: 0.55, rooms: 0.9, glass: [0.10, 0.075, 0.08] }, night: { sky: [0.028, 0.034, 0.05], lamps: 0.5, rooms: 0.85, glass: [0.012, 0.016, 0.026] }, late: { sky: [0.018, 0.022, 0.034], lamps: 0.42, rooms: 0.8, glass: [0.008, 0.011, 0.018] },
    dawn: { sky: [0.34, 0.33, 0.37], lamps: 0.2, rooms: 0.6, glass: [0.22, 0.2, 0.22] }, day: { sky: [0.92, 0.9, 0.85], lamps: 0, rooms: 0.3, glass: [0.3, 0.36, 0.42] }, grey: { sky: [0.62, 0.64, 0.66], lamps: 0, rooms: 0.3, glass: [0.3, 0.32, 0.34] }
  };
  function makeWindowT(THREE, cnv, state, bare) {      // (bare: the sky alone, where the blocks across stand as real ones: blocksAcross)
    const S = WIN_STATES[state] || WIN_STATES.night, [c, x] = sized(cnv, 1024, 640), r = rng(5149), rs = rng(5161);
    const g = x.createLinearGradient(0, 0, 0, 640); for (const [k, col] of S.sky) g.addColorStop(k, col);
    x.fillStyle = g; x.fillRect(0, 0, 1024, 640);
    for (let i = 0; i < S.stars; i++) { x.fillStyle = `rgba(200,210,255,${(0.2 + rs() * 0.4).toFixed(2)})`; x.fillRect(rs() * 1024, rs() * 180, 1.5, 1.5); }
    const day = state === 'dawn' || state === 'day', sun = state === 'day';
    for (const [x0, w, top] of bare ? [] : [[40, 300, 120], [400, 260, 170], [700, 300, 90]]) {
      x.fillStyle = sun ? '#8a8e94' : day ? '#4a4e58' : state === 'dusk' ? '#1a1c26' : '#10141c'; x.fillRect(x0, top, w, 640 - top);
      if (day) { x.fillStyle = sun ? 'rgba(255,240,215,0.18)' : 'rgba(255,220,190,0.10)'; x.fillRect(x0 + w * 0.55, top, w * 0.45, 640 - top); }
      const floors = Math.floor((600 - top) / 26);
      for (let f = 0; f < floors; f++) {
        const y = top + 12 + f * 26;
        x.fillStyle = `rgba(190,200,170,${S.strip})`; x.fillRect(x0 + 6, y + 15, w - 12, 3);   // the corridors' strip lights
        for (let u = 0; u < Math.floor((w - 20) / 22); u++) {
          const roll = r(), warm = r() < 0.5, xx = x0 + 10 + u * 22;
          const lit = roll < S.lit;
          x.fillStyle = lit ? (warm ? 'rgba(255,214,140,0.85)' : 'rgba(210,230,255,0.7)') : sun ? 'rgba(58,66,78,0.9)' : day ? 'rgba(70,76,90,0.9)' : 'rgba(30,36,50,0.9)';
          x.fillRect(xx, y, 14, 11);
        }
      }
      x.fillStyle = `rgba(255,220,160,${S.deck})`; x.fillRect(x0, 600, w, 40);                  // the void deck
    }
    return done(THREE, c, false);
  }
  /* THE PEEK, from inside (CP7): his left hand over his eyes as he sees it — not the hand but the light through it. The
     rig's hands ten centimetres from the lens were two cut wrists and a wall of fingers (by photograph, on a phone), so
     the peek is drawn from the inside: deep warm dark at the outer side, the flesh thinner and redder toward the inner
     edge (u = 1), which glows and is soft. The right hand is the same, mirrored by its UVs. Never a hand drawn on a
     canvas: no outline, no finger, only dark and light (the v21.16 rule is about figures; this is a darkness that parts) */
  function makePeekT(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 256);
    x.clearRect(0, 0, 256, 256);
    /* row by row: the hand dark and warm out to its inner edge, the edge glowing where the light comes through the thin
       flesh of the fingers' sides, then feathered away — and that edge not a ruled line but four fingers' worth of soft
       scallops (by photograph: two gaps cut inside each hand read as a curtain's folds, so the hand has none now; the room
       is seen only where the hands part) */
    for (let y = 0; y < 256; y++) {
      const v = y / 255, bump = 0.035 * Math.abs(Math.sin(v * Math.PI * 4.0 + 0.4)) * (0.5 + 0.5 * v);
      const e = (0.86 + bump) * 256, f = 18;                     // where the edge is, and how soft
      const g = x.createLinearGradient(0, 0, e + f, 0);
      const k0 = Math.max(0, (e - 60) / (e + f)), k1 = Math.max(0, (e - 10) / (e + f)), k2 = e / (e + f);
      g.addColorStop(0, 'rgba(10,3,2,0.98)');
      g.addColorStop(k0, 'rgba(26,8,5,0.97)');
      g.addColorStop(k1, 'rgba(110,40,16,0.92)');
      g.addColorStop(k2, 'rgba(232,118,52,0.55)');
      g.addColorStop(1, 'rgba(255,150,70,0)');
      x.fillStyle = g; x.fillRect(0, y, e + f, 1);
    }
    const vv = x.createLinearGradient(0, 0, 0, 256);                // darker where the fingertips curl at the top and the heel below
    vv.addColorStop(0, 'rgba(0,0,0,0.45)'); vv.addColorStop(0.3, 'rgba(0,0,0,0)'); vv.addColorStop(0.8, 'rgba(0,0,0,0)'); vv.addColorStop(1, 'rgba(0,0,0,0.35)');
    x.globalCompositeOperation = 'source-atop'; x.fillStyle = vv; x.fillRect(0, 0, 256, 256); x.globalCompositeOperation = 'source-over';
    return done(THREE, c, false);
  }
  /* HIS PHONE'S SCREEN: upright, 9:19.5, one canvas redrawn only when its state moves. CP7's 'time' (the lock screen, the
     hour big) and 'dark' (off); A: 'missed' (Ma · 4 missed
     calls) and 'vm' (her voicemail playing). B: 'buzz' (the lock screen stacking), 'thread' (the replies scrolled by
     `n` rows), 'repost' (its banner over the thread, the share count `n`), 'member' (the old member's reply lit),
     'dm' (the stranger's message), 'delete' (the dialog), 'deleted', 'dark' */
  const B_REPLIES = ['bro do it again on live pls', 'YIN BABY GHOST confirm!!', 'which shop?? want the little one',
                     'just ordered one, coming tmr', 'fake lah', 'doing it tonight', 'where to buy the red one', 'post video or it didn\'t happen'];
  function makePhoneScreen(THREE, cnv) {
    const W = 288, H = 624, [c, x] = sized(cnv, W * 2, H * 2), t = done(THREE, c, false);   // (drawn at twice its layout: CP8 holds it close to the lens)
    let last = '';
    const bar = (clk) => { x.fillStyle = '#0c0e12'; x.fillRect(0, 0, W, 28); x.fillStyle = '#e8eaee'; x.font = 'bold 12px sans-serif'; x.textAlign = 'left'; x.fillText(clk, 16, 19); x.textAlign = 'right'; x.fillText('▮▮▮  82%', W - 14, 19); x.textAlign = 'left'; };
    function card(y, title, body, col = '#ffffff', tcol = '#1b2733') {      // (CP8: read from a phone's screen, so large)
      x.fillStyle = col; roundRect(12, y, W - 24, 94, 12); x.fill();
      x.fillStyle = tcol; x.font = 'bold 15px sans-serif'; x.fillText(title, 24, y + 26);
      x.fillStyle = '#2a3038'; x.font = '19px sans-serif'; pgText(x, body, 24, y + 54, W - 48, 22);
    }
    function roundRect(X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
    function thread(scroll) {
      x.fillStyle = '#f2f4f7'; x.fillRect(0, 28, W, H - 28);
      x.fillStyle = '#26303b'; x.fillRect(0, 28, W, 44); x.fillStyle = '#d9dfe6'; x.font = 'bold 13px sans-serif'; x.fillText('AMULET TALK', 16, 56);
      x.fillStyle = '#1b2733'; x.font = 'bold 16px sans-serif'; pgText(x, B_TITLE, 16, 98, W - 32, 20);
      x.fillStyle = '#c0281e'; x.font = 'bold 30px sans-serif'; x.fillText('207 replies', 16, 178);
      for (let k = 0; k < 3; k++) {
        const i = (k + (scroll | 0)) % B_REPLIES.length, y = 196 + k * 138;
        x.fillStyle = '#ffffff'; roundRect(10, y, W - 20, 126, 12); x.fill();
        x.fillStyle = '#8a94a0'; x.font = '15px sans-serif'; x.fillText(['kopi_kao', 'nightowl88', 'sg_amulets', 'jj.tan', 'ah_boy_77', 'mel.lim', 'xx_raven', 'deano'][i], 22, y + 26);
        x.fillStyle = '#20242c'; x.font = 'bold 22px sans-serif'; pgText(x, B_REPLIES[i], 22, y + 60, W - 44, 27);
      }
    }
    function draw(state, n = 0, clock = '02:47') {
      const key = state + ':' + (n | 0) + ':' + clock; if (key === last) return; last = key;
      x.setTransform(2, 0, 0, 2, 0, 0);
      x.textAlign = 'left'; x.textBaseline = 'alphabetic';
      x.fillStyle = '#0c0e12'; x.fillRect(0, 0, W, H);
      if (state === 'dark') { t.needsUpdate = true; return; }
      if (state === 'time') {                                  // the aftermath's hour (CP7): the lock screen, the time large
        const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a2234'); g.addColorStop(1, '#0a0c14'); x.fillStyle = g; x.fillRect(0, 0, W, H);
        x.fillStyle = '#e8eaee'; x.font = 'bold 13px sans-serif'; x.textAlign = 'right'; x.fillText('61%', W - 14, 21);
        x.textAlign = 'center'; x.font = '84px sans-serif'; x.fillText(clock, W / 2, 190);
        t.needsUpdate = true; return;
      }
      bar(clock);
      if (state === 'missed' || state === 'vm') {
        const g = x.createLinearGradient(0, 28, 0, H); g.addColorStop(0, '#1a2234'); g.addColorStop(1, '#0a0c14'); x.fillStyle = g; x.fillRect(0, 28, W, H - 28);
        x.fillStyle = '#e8eaee'; x.textAlign = 'center'; x.font = '64px sans-serif'; x.fillText(clock, W / 2, 132);
        x.font = '14px sans-serif'; x.fillText('Thursday', W / 2, 158); x.textAlign = 'left';
        card(190, 'PHONE', 'Ma  ·  4 missed calls', 'rgba(255,255,255,0.92)', '#c0281e');
        if (state === 'vm') {
          card(296, 'VOICEMAIL  ·  Ma', '▶ 0:03 ━━━━○─── 0:06', 'rgba(255,255,255,0.92)');   // (v24.2, L6-11: her 5.51 s message)
        }
        t.needsUpdate = true; return;
      }
      if (state === 'buzz') {
        const g = x.createLinearGradient(0, 28, 0, H); g.addColorStop(0, '#3a2e4a'); g.addColorStop(1, '#141018'); x.fillStyle = g; x.fillRect(0, 28, W, H - 28);
        x.fillStyle = '#e8eaee'; x.textAlign = 'center'; x.font = '64px sans-serif'; x.fillText('6:58', W / 2, 132); x.textAlign = 'left';
        card(176, 'AMULET TALK', (n | 0) + ' new replies on your thread', 'rgba(255,255,255,0.92)');
        card(280, 'AMULET TALK', 'Your thread is trending in Experiences', 'rgba(255,255,255,0.86)');
        card(384, 'AMULET TALK', '3 new messages', 'rgba(255,255,255,0.8)');
        t.needsUpdate = true; return;
      }
      thread(state === 'thread' ? n : 0);
      if (state === 'repost') {
        x.fillStyle = 'rgba(16,10,10,0.94)'; roundRect(10, 36, W - 20, 132, 12); x.fill();
        x.fillStyle = '#ff4a3a'; x.font = 'bold 13px sans-serif'; x.fillText('Shared to Horror Stories SG', 22, 60);
        x.fillStyle = '#ffffff'; x.font = 'bold 15px sans-serif'; pgText(x, 'REAL YIN BABY GHOST POSSESSION — SCARY!!', 22, 86, W - 44, 19);
        x.fillStyle = '#c8ccd2'; x.font = '12px sans-serif'; x.fillText('shared ' + (n | 0).toLocaleString('en-US') + ' times', 22, 150);
      } else if (state === 'member') {
        x.fillStyle = 'rgba(242,244,247,0.97)'; x.fillRect(0, 187, W, H - 187);      // (v35.0: from under the red count; at 176 it cut the feet off "207 replies")
        x.fillStyle = '#fff8e6'; roundRect(12, 196, W - 24, 196, 12); x.fill(); x.strokeStyle = '#c9a24a'; x.lineWidth = 2; x.stroke();
        x.fillStyle = '#c9a24a'; x.beginPath(); x.arc(32, 220, 9, 0, Math.PI * 2); x.fill();
        x.fillStyle = '#8a6a1a'; x.font = 'bold 11px sans-serif';
        { const who = 'an old member  ·  pinned "What is a Yin amulet?"'; for (let f = 11; f > 8 && x.measureText(who).width > W - 72; f -= 0.25) x.font = 'bold ' + f + 'px sans-serif'; x.fillText(who, 48, 224); }      // (v35.0: made to fit its card; at 11 px its last word ran off the screen)
        x.fillStyle = '#20242c'; x.font = '15px sans-serif';
        pgText(x, 'They\'re not a horror story, brother. They\'re children a monk gave a home to. Please take this down. Somebody will try it.', 24, 256, W - 48, 19);
      } else if (state === 'dm' || state === 'delete' || state === 'deleted') {
        if (state === 'dm') {
          x.fillStyle = 'rgba(16,20,28,0.96)'; roundRect(10, 36, W - 20, 176, 12); x.fill();
          x.fillStyle = '#8ab4ff'; x.font = 'bold 12px sans-serif'; x.fillText('MESSAGE  ·  a stranger', 22, 60);
          x.fillStyle = '#ffffff'; x.font = '15px sans-serif';
          pgText(x, 'I tried what you wrote. Last night, with my grandma\'s kumanthong. Now I can\'t stop shaking. What do I do?', 22, 88, W - 44, 19);
        } else if (state === 'delete') {
          x.fillStyle = 'rgba(0,0,0,0.55)'; x.fillRect(0, 28, W, H - 28);
          x.fillStyle = '#ffffff'; roundRect(24, 200, W - 48, 210, 14); x.fill();
          x.fillStyle = '#1b2733'; x.font = 'bold 17px sans-serif'; x.textAlign = 'center'; x.fillText('Delete thread?', W / 2, 236);
          x.fillStyle = '#56606b'; x.font = '13px sans-serif'; x.fillText('207 replies · shared 1,206 times', W / 2, 266); x.fillText('reposted 3 times', W / 2, 286);
          x.fillStyle = '#e3e7ec'; x.fillRect(24, 312, W - 48, 1);
          x.fillStyle = '#c0281e'; x.font = 'bold 16px sans-serif'; x.fillText('Delete', W / 2, 344);
          x.fillStyle = '#e3e7ec'; x.fillRect(24, 362, W - 48, 1);
          x.fillStyle = '#56606b'; x.font = '16px sans-serif'; x.fillText('Cancel', W / 2, 392); x.textAlign = 'left';
        } else {
          x.fillStyle = '#f2f4f7'; x.fillRect(0, 72, W, H - 72);
          x.fillStyle = '#56606b'; x.font = '15px sans-serif'; x.textAlign = 'center'; x.fillText('Thread deleted.', W / 2, 300); x.textAlign = 'left';
        }
      }
      t.needsUpdate = true;
    }
    draw('dark');
    return { t, draw, W, H };
  }
  /* THE LITTLE ONE'S FILM, ON THE LENS (CP7 — V10 the tears, V11 his hair at the frame's edge, V15 COME BACK's water):
     each a small painting, no figure in any of them. The blue the picture sinks into, clear in the middle and deep at the
     edges; a drop on the lens (a lens of its own: a dark rim above, a bright one below, a point of light) and the wet line
     it leaves; a lock of his hair, pale as his double; deep water lit from above; the light on water seen from under it
     (a net of bright lines that tiles); a bubble */
  function makeWashT(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 256);
    const g = x.createRadialGradient(128, 122, 26, 128, 128, 184);
    g.addColorStop(0, 'rgba(40,90,170,0)'); g.addColorStop(0.45, 'rgba(26,62,132,0.30)'); g.addColorStop(1, 'rgba(6,18,48,0.92)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    return done(THREE, c, false);
  }
  function makeDropT(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 64);
    x.clearRect(0, 0, 64, 64);
    const body = x.createRadialGradient(32, 34, 4, 32, 32, 26);
    body.addColorStop(0, 'rgba(200,220,255,0.10)'); body.addColorStop(0.75, 'rgba(160,190,240,0.18)'); body.addColorStop(1, 'rgba(160,190,240,0)');
    x.fillStyle = body; x.beginPath(); x.arc(32, 32, 26, 0, Math.PI * 2); x.fill();
    x.lineWidth = 3; x.strokeStyle = 'rgba(10,20,40,0.38)'; x.beginPath(); x.arc(32, 32, 21, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
    x.strokeStyle = 'rgba(235,245,255,0.58)'; x.beginPath(); x.arc(32, 32, 21, Math.PI * 0.15, Math.PI * 0.85); x.stroke();
    x.fillStyle = 'rgba(255,255,255,0.78)'; x.beginPath(); x.arc(25, 24, 3.2, 0, Math.PI * 2); x.fill();
    return done(THREE, c, false);
  }
  function makeTrailT(THREE, cnv) {
    const [c, x] = sized(cnv, 16, 128);
    const g = x.createLinearGradient(0, 0, 16, 0);
    g.addColorStop(0, 'rgba(180,205,245,0)'); g.addColorStop(0.5, 'rgba(205,222,250,0.32)'); g.addColorStop(1, 'rgba(180,205,245,0)');
    x.fillStyle = g; x.fillRect(0, 0, 16, 128);
    const v = x.createLinearGradient(0, 0, 0, 128); v.addColorStop(0, 'rgba(0,0,0,1)'); v.addColorStop(1, 'rgba(0,0,0,0)');
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = v; x.fillRect(0, 0, 16, 128); x.globalCompositeOperation = 'source-over';
    return done(THREE, c, false);
  }
  function makeLockT(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 512), r = rng(5251);
    x.clearRect(0, 0, 128, 512);
    for (let i = 0; i < 14; i++) {
      const x0 = 30 + r() * 68, a = 0.10 + r() * 0.22, w = 0.8 + r() * 1.6, ph = r() * 6, amp = 6 + r() * 12;
      x.strokeStyle = `rgba(190,215,255,${a.toFixed(3)})`; x.lineWidth = w; x.beginPath();
      for (let y = 0; y <= 512; y += 8) { const xx = x0 + amp * Math.sin(y / 70 + ph) * (y / 512); if (y) x.lineTo(xx, y); else x.moveTo(xx, y); }
      x.stroke();
    }
    return done(THREE, c, false);
  }
  function makeWaterT(THREE, cnv) {
    const [c, x] = sized(cnv, 8, 256);
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, '#2a6a8e'); g.addColorStop(0.25, '#123e5c'); g.addColorStop(0.6, '#08223a'); g.addColorStop(1, '#030c18');
    x.fillStyle = g; x.fillRect(0, 0, 8, 256);
    return done(THREE, c, false);
  }
  function makeCausticT(THREE, cnv) {
    const S = 128, [c, x] = sized(cnv, S, S), r = rng(5263), pts = [];
    for (let i = 0; i < 18; i++) pts.push([r() * S, r() * S]);
    const img = x.createImageData(S, S);
    /* (25 Dec 2026, the wait before this chapter: each column's part of every distance and each row's, squared, worked out once; the same sums at each of the picture's points, so the same numbers) */
    const N = pts.length * 3, XX = new Float64Array(S * N), YY = new Float64Array(S * N); for (let k = 0; k < S; k++) for (let i = 0; i < N; i++) { const o = (i % 3 - 1) * S, p = pts[(i / 3) | 0], dx = k - p[0] - o, dy = k - p[1] - o; XX[k * N + i] = dx * dx; YY[k * N + i] = dy * dy; }
    for (let y = 0; y < S; y++) for (let xx = 0; xx < S; xx++) {
      let d1 = 1e9, d2 = 1e9;
      for (let i = 0, A = xx * N, B = y * N; i < N; i += 3) for (let j = i; j < i + 3; j++) for (let k = i; k < i + 3; k++) { const d = XX[A + k] + YY[B + j]; if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; }
      const v = Math.max(0, 1 - (Math.sqrt(d2) - Math.sqrt(d1)) / 6), o = (y * S + xx) * 4;
      img.data[o] = 150 * v; img.data[o + 1] = 210 * v; img.data[o + 2] = 255 * v; img.data[o + 3] = 255;
    }
    x.putImageData(img, 0, 0);
    return done(THREE, c, true);
  }
  /* COME BACK's light from above, fading with depth: the caustics' alpha, full near the top of the frame and gone a
     sixth of the way up from its foot (their plane is 2.2 half-heights tall, so the frame is v 0.05–0.95 of it). By
     photograph, the caustics on a plane of their own ended in a hard line across the water; a linear map (no colour) */
  function makeDepthFadeT(THREE, cnv) {
    const [c, x] = sized(cnv, 4, 256), g = x.createLinearGradient(0, 256, 0, 0);
    g.addColorStop(0, '#000'); g.addColorStop(0.18, '#000'); g.addColorStop(0.85, '#fff'); g.addColorStop(1, '#fff');
    x.fillStyle = g; x.fillRect(0, 0, 4, 256);
    const t = done(THREE, c, false); t.colorSpace = THREE.NoColorSpace;
    return t;
  }
  /* a wisp of incense smoke: a soft upright puff, densest down its middle (V13) */
  function makeWispT(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 128), r = rng(5279);
    x.clearRect(0, 0, 64, 128);
    for (let i = 0; i < 9; i++) {
      const px = 32 + (r() - 0.5) * 14, py = 64 + (r() - 0.5) * 60, R = 14 + r() * 14;
      const g = x.createRadialGradient(px, py, 0, px, py, R);
      g.addColorStop(0, 'rgba(255,255,255,0.34)'); g.addColorStop(0.55, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(px - R, py - R, R * 2, R * 2);
    }
    return done(THREE, c, false);
  }
