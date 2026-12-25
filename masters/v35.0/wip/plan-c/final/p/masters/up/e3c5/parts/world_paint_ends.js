  /* ====================================================== THE ENDINGS' DRAWN SURFACES (CP8, §4.8)
     Drawn on canvases like every sheet in the room (CSP-safe, no download). The screens are drawn for a PHONE first
     (§4.8 B): a page is a narrow centre column, the phone is upright like a phone's own screen, at most five short
     lines in view at once. The forum is chapter 4's AMULET TALK — its page style copied (makeForumT, e3c4), never
     imported. Nobody on it is cruel (v21.30): the strangers are curious or scoffing, the old member is kind, the one
     who tried it is frightened. The words are world art (a card says what is written on it, v14.5). */
  function pgText(x, s, X, Y, W, lh) {                        // words wrapped into a width; answers the y after them (e3c4's oText)
    const ws = s.split(' '); let line = '', y = Y;
    for (const w of ws) {
      const t = line ? line + ' ' + w : w;
      if (x.measureText(t).width > W && line) { x.fillText(line, X, y); line = w; y += lh; } else line = t;
    }
    if (line) { x.fillText(line, X, y); y += lh; }
    return y;
  }
  function pgChrome(x, W, url) {                              // the browser's own strip (e3c4's oChrome)
    x.fillStyle = '#dfe3e8'; x.fillRect(0, 0, W, 44);
    x.fillStyle = '#ffffff'; x.fillRect(10, 6, 150, 18); x.fillStyle = '#5f6670'; x.font = '11px sans-serif'; x.textAlign = 'left';
    x.textBaseline = 'middle'; x.fillText(url.split('/')[0], 18, 15);
    x.fillStyle = '#f6f7f9'; x.fillRect(10, 27, W - 20, 14); x.fillStyle = '#4a515a'; x.font = '10px sans-serif'; x.fillText(url, 18, 34);
    for (const [cx, col] of [[W - 40, '#c8ccd2'], [W - 26, '#c8ccd2'], [W - 12, '#e25555']]) { x.fillStyle = col; x.beginPath(); x.arc(cx, 15, 4, 0, Math.PI * 2); x.fill(); }
    x.textBaseline = 'alphabetic';
  }
  const B_TITLE = 'I opened myself to my own kumanthong. All three. It\'s real.';
  const B_BODY = 'First the red one... I stood like him, I shouted like him... then the shy one, under my own desk... then the little one wouldn\'t let me go...';
  /* THE LAPTOP'S PAGE (B, and C's wish): one canvas redrawn when its state moves — `typed` characters of the title, then
     of the body; 'posted' is the board with his thread on top; 'lotto' is the lottery's next draw (C, since v24.7: it was
     a rival's dashcam shop, his wish against it) */
  function makeLaptopPage(THREE, cnv) {
    const W = 512, H = 322, [c, x] = sized(cnv, W, H), t = done(THREE, c, false);
    let last = '';
    function draw(state, n) {
      const key = state + ':' + (n | 0); if (key === last) return; last = key;
      x.textAlign = 'left'; x.textBaseline = 'alphabetic';
      x.fillStyle = '#eef0f3'; x.fillRect(0, 0, W, H);
      if (state === 'lotto') {                                 // (v24.7: ending C's wish — the next draw, its numbers still blank)
        pgChrome(x, W, 'lottery-results/next-draw');
        x.fillStyle = '#0f2a5c'; x.fillRect(0, 44, W, 30);
        x.fillStyle = '#ffd34a'; x.font = 'bold 15px sans-serif'; x.fillText('LOTTERY RESULTS', 16, 64);
        x.fillStyle = '#ffffff'; x.fillRect(96, 84, 320, 228);
        x.fillStyle = '#1b2733'; x.font = 'bold 16px sans-serif'; x.fillText('NEXT DRAW  ·  SAT 6:30 PM', 112, 110);
        x.fillStyle = '#8a94a0'; x.font = '12px sans-serif'; x.fillText('JACKPOT (estimated)', 112, 136);
        x.fillStyle = '#c0281e'; x.font = 'bold 30px sans-serif'; x.fillText('$4,000,000', 112, 170);
        x.fillStyle = '#8a94a0'; x.font = '12px sans-serif'; x.fillText('WINNING NUMBERS', 112, 200);
        for (let i = 0; i < 6; i++) {
          const cx = 128 + i * 46, cy = 230;
          x.fillStyle = '#f2f4f7'; x.beginPath(); x.arc(cx, cy, 17, 0, Math.PI * 2); x.fill();
          x.strokeStyle = '#c9d0d8'; x.lineWidth = 2; x.stroke();
          x.fillStyle = '#9aa3ad'; x.font = 'bold 18px sans-serif'; x.textAlign = 'center'; x.fillText('?', cx, cy + 6); x.textAlign = 'left';
        }
        x.fillStyle = '#20242c'; x.fillRect(112, 266, 140, 34); x.fillStyle = '#fff'; x.font = 'bold 14px sans-serif'; x.fillText('BUY A TICKET', 128, 288);
        t.needsUpdate = true; return;
      }
      pgChrome(x, W, state === 'posted' ? 'amulet-talk/experiences' : 'amulet-talk/experiences/new');
      x.fillStyle = '#26303b'; x.fillRect(0, 44, W, 22);
      x.fillStyle = '#d9dfe6'; x.font = '11px sans-serif';
      x.fillText(state === 'posted' ? 'AMULET TALK   ›   Experiences' : 'AMULET TALK   ›   Experiences   ›   NEW THREAD', 14, 59);
      x.fillStyle = '#ffffff'; x.fillRect(96, 72, 320, H - 80);                // (a narrow centre column: a phone's crop holds it)
      if (state === 'posted') {
        x.fillStyle = '#1b2733'; x.font = 'bold 14px sans-serif'; pgText(x, B_TITLE, 108, 96, 296, 17);
        x.fillStyle = '#2a8a4a'; x.font = '11px sans-serif'; x.fillText('just now  ·  0 replies', 108, 140);
        x.fillStyle = '#e3e7ec'; x.fillRect(108, 150, 296, 1);
        x.fillStyle = '#56606b'; x.font = '12px sans-serif';
        [['My Phra Ngan and the dreams', '3 replies'], ['Lost my Luang Pu Thuad, found it in the car', '12 replies'],
         ['Is it normal to feel warm when you wear it?', '41 replies']].forEach(([a, b], k) => {
          x.fillText(a, 108, 176 + k * 40); x.fillStyle = '#8a94a0'; x.font = '10px sans-serif'; x.fillText(b, 108, 191 + k * 40);
          x.fillStyle = '#56606b'; x.font = '12px sans-serif';
        });
        t.needsUpdate = true; return;
      }
      const nT = Math.min(B_TITLE.length, n | 0), nB = Math.max(0, (n | 0) - B_TITLE.length);
      x.fillStyle = '#8a94a0'; x.font = '10px sans-serif'; x.fillText('TITLE', 108, 90);
      x.fillStyle = '#f6f7f9'; x.fillRect(106, 96, 300, 44); x.strokeStyle = '#c9d0d8'; x.strokeRect(106, 96, 300, 44);
      x.fillStyle = '#1b2733'; x.font = 'bold 14px sans-serif';
      let y = pgText(x, B_TITLE.slice(0, nT) + (nB === 0 ? '|' : ''), 112, 114, 288, 17);
      x.fillStyle = '#8a94a0'; x.font = '10px sans-serif'; x.fillText('YOUR STORY', 108, 158);
      x.fillStyle = '#f6f7f9'; x.fillRect(106, 164, 300, 104); x.strokeStyle = '#c9d0d8'; x.strokeRect(106, 164, 300, 104);
      x.fillStyle = '#2b2f36'; x.font = '13px sans-serif';
      if (nT >= B_TITLE.length) pgText(x, B_BODY.slice(0, nB) + '|', 112, 182, 288, 16);
      x.fillStyle = '#26303b'; x.fillRect(334, 278, 70, 26); x.fillStyle = '#ffffff'; x.font = 'bold 12px sans-serif'; x.fillText('POST', 352, 296);
      void y;
      t.needsUpdate = true;
    }
    draw('new', 0);
    return { t, draw, LEN: B_TITLE.length + B_BODY.length };
  }
  /* A · his own note on the top carton: SHIP TODAY!, TODAY crossed out and TOMORROW written under it, crossed out, and
     TOMORROW again — in his hand (a felt pen on a yellow square) */
  function makeStickyT(THREE, cnv) {
    const [c, x] = sized(cnv, 200, 200);
    x.fillStyle = '#f6e27a'; x.fillRect(0, 0, 200, 200);
    x.fillStyle = 'rgba(160,130,30,0.25)'; x.fillRect(0, 0, 200, 14);
    x.fillStyle = '#1a1e2a'; x.font = 'bold 30px "Comic Sans MS", cursive, sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle';
    x.fillText('SHIP', 18, 44);
    x.fillText('TODAY!', 18, 82);
    x.font = 'bold 22px "Comic Sans MS", cursive, sans-serif'; x.fillText('TOMORROW', 30, 122); x.fillText('TOMORROW', 30, 162);
    x.strokeStyle = '#1a1e2a'; x.lineWidth = 4;
    for (const [x0, y0, x1] of [[16, 82, 126], [28, 122, 160]]) { x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y0 - 3); x.stroke(); }
    return done(THREE, c, false);
  }
  /* C · a wish slip, folded once, in his own hand: ORDERS, MONEY or LUCK */
  /* a toy in its packet (ending C's bribes, CP8): the card's front — a hang slot at the top, a NEW! burst, a clear window
     with the toy drawn in it (a car, a robot, a duck, a plane), a band along the foot. The colour is the card's own */
  function makeToyT(THREE, cnv, kind, col) {
    const [c, x] = sized(cnv, 140, 200), hex = '#' + col.toString(16).padStart(6, '0');
    x.fillStyle = hex; x.fillRect(0, 0, 140, 200);
    x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(0, 0, 140, 34);
    x.fillStyle = '#1a1a1e'; x.beginPath(); x.ellipse(70, 15, 13, 5, 0, 0, Math.PI * 2); x.fill();                      // the hang slot
    x.fillStyle = '#ffe23a'; x.beginPath();
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = i % 2 ? 11 : 19; x.lineTo(112 + Math.cos(a) * rr, 46 + Math.sin(a) * rr); }
    x.closePath(); x.fill(); x.fillStyle = '#c8241c'; x.font = 'bold 10px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('NEW!', 112, 46);
    x.fillStyle = '#eef6fb'; x.beginPath(); x.roundRect ? x.roundRect(18, 58, 104, 104, 14) : x.rect(18, 58, 104, 104); x.fill();   // the window
    x.save(); x.translate(70, 112);
    if (kind === 'car') {
      x.fillStyle = '#d8241c'; x.fillRect(-36, -8, 72, 22); x.fillRect(-20, -24, 40, 18);
      x.fillStyle = '#9ad0f0'; x.fillRect(-15, -20, 13, 12); x.fillRect(2, -20, 13, 12);
      x.fillStyle = '#1a1a1e'; for (const wx of [-22, 22]) { x.beginPath(); x.arc(wx, 15, 9, 0, Math.PI * 2); x.fill(); }
    } else if (kind === 'robot') {
      x.fillStyle = '#7a8a9a'; x.fillRect(-18, -34, 36, 26); x.fillRect(-24, -6, 48, 34); x.fillRect(-34, -2, 10, 24); x.fillRect(24, -2, 10, 24);
      x.fillStyle = '#ffd23a'; x.beginPath(); x.arc(-8, -22, 4, 0, Math.PI * 2); x.arc(8, -22, 4, 0, Math.PI * 2); x.fill();
      x.strokeStyle = '#7a8a9a'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -34); x.lineTo(0, -44); x.stroke();
    } else if (kind === 'duck') {
      x.fillStyle = '#ffd23a'; x.beginPath(); x.ellipse(4, 10, 32, 22, 0, 0, Math.PI * 2); x.fill(); x.beginPath(); x.arc(-18, -16, 16, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#f08a1a'; x.beginPath(); x.moveTo(-34, -16); x.lineTo(-46, -12); x.lineTo(-34, -8); x.fill();
      x.fillStyle = '#1a1a1e'; x.beginPath(); x.arc(-22, -20, 3, 0, Math.PI * 2); x.fill();
    } else {
      x.fillStyle = '#e8eef4'; x.beginPath(); x.ellipse(0, 0, 40, 9, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#3a7ad8'; x.beginPath(); x.moveTo(-6, -2); x.lineTo(10, -34); x.lineTo(18, -34); x.lineTo(10, -2); x.fill();
      x.beginPath(); x.moveTo(-6, 2); x.lineTo(10, 34); x.lineTo(18, 34); x.lineTo(10, 2); x.fill();
      x.beginPath(); x.moveTo(-36, -2); x.lineTo(-40, -16); x.lineTo(-32, -16); x.lineTo(-28, -2); x.fill();
    }
    x.restore();
    x.fillStyle = 'rgba(0,0,0,0.22)'; x.fillRect(0, 172, 140, 28);
    x.fillStyle = '#ffffff'; x.font = 'bold 13px sans-serif'; x.textAlign = 'center'; x.fillText('AGES 3+', 70, 186);
    return done(THREE, c, false);
  }
  /* a tile of bubble wrap (the roll by his cartons): rows of round bubbles, each with its highlight, about a centimetre */
  function makeWrapT(THREE, cnv) {
    const [c, x] = sized(cnv, 128, 128);
    x.fillStyle = '#c8d4dc'; x.fillRect(0, 0, 128, 128);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const cx = 16 + i * 32 + (j % 2) * 16 - (j % 2 && i === 3 ? 128 : 0), cy = 16 + j * 32;
      for (const ox of [0, 128]) {
        const g = x.createRadialGradient(cx + ox - 4, cy - 4, 1, cx + ox, cy, 13);
        g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, '#eef4f8'); g.addColorStop(1, '#a8b8c4');
        x.fillStyle = g; x.beginPath(); x.arc(cx + ox, cy, 12, 0, Math.PI * 2); x.fill();
      }
    }
    return done(THREE, c, true);
  }
  function makeWishT(THREE, cnv, word) {
    const [c, x] = sized(cnv, 160, 96), r = rng(7001 + word.length * 31);
    x.fillStyle = '#fbf8ef'; x.fillRect(0, 0, 160, 96);
    x.fillStyle = 'rgba(120,110,90,0.18)'; x.fillRect(78, 0, 4, 96);           // the fold
    x.fillStyle = '#22263a'; x.font = 'bold 26px "Comic Sans MS", cursive, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.save(); x.translate(80, 50); x.rotate((r() - 0.5) * 0.12); x.fillText(word, 0, 0); x.restore();
    return done(THREE, c, false);
  }
  /* THE ENVELOPE (V29, ending D): in his own capitals, like the owner's — FOR WHOEVER LOOKS AFTER THEM NEXT — written a
     letter at a time as his pen goes along it (`draw(n)`: the first n letters), and `tipAt(n)`, where the pen's tip is
     then, in the envelope's own frame (u across from its left, v down from its top, both 0–1). The canvas is redrawn
     only when n changes, a few times a second, small (320 × 200) */
  function makeHeirEnvelopeT(THREE, cnv) {
    const W = 320, H = 200, [c, x] = sized(cnv, W, H), r = rng(5303);
    const LINES = ['FOR WHOEVER LOOKS', 'AFTER THEM NEXT'], Y = [126, 158];
    x.font = 'bold 21px sans-serif';
    const pos = [];                                            // each letter's [x of its end, line]
    LINES.forEach((L, li) => { const w = x.measureText(L).width, x0 = W / 2 - w / 2;
      for (let i = 1; i <= L.length; i++) pos.push([x0 + x.measureText(L.slice(0, i)).width, li]); });
    const jit = pos.map(() => [(r() - 0.5) * 1.6, (r() - 0.5) * 1.6, (r() - 0.5) * 0.05]);
    const t = done(THREE, c, false);
    let shown = -1;
    function draw(n) {
      n = Math.max(0, Math.min(pos.length, n | 0));
      if (n === shown) return; shown = n;
      x.fillStyle = '#efe6d2'; x.fillRect(0, 0, W, H);
      x.strokeStyle = 'rgba(120,100,70,0.35)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(160, 96); x.lineTo(320, 0); x.stroke();
      x.fillStyle = '#1e2230'; x.font = 'bold 21px sans-serif'; x.textAlign = 'left'; x.textBaseline = 'middle';
      let k = 0;
      LINES.forEach((L, li) => { const w = x.measureText(L).width, x0 = W / 2 - w / 2;
        for (let i = 0; i < L.length; i++, k++) { if (k >= n) return;
          const cx = x0 + x.measureText(L.slice(0, i)).width, [jx, jy, jr] = jit[k];
          x.save(); x.translate(cx + jx, Y[li] + jy); x.rotate(jr); x.fillText(L[i], 0, 0); x.restore(); } });
      t.needsUpdate = true;
    }
    function tipAt(n) {
      const i = Math.max(0, Math.min(pos.length - 1, (n | 0) - 1)), p = pos[i];
      return { u: (n > 0 ? p[0] : W / 2 - 80) / W, v: Y[n > 0 ? p[1] : 0] / H };
    }
    draw(pos.length);
    return { t, draw, tipAt, LEN: pos.length };
  }
  /* THE ENDINGS' DUST (A): a fine grey film, uneven, for a carton's top and a runner nobody has wiped in weeks */
  function makeDustT(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 256), r = rng(7013);
    x.clearRect(0, 0, 256, 256);
    const g = x.createRadialGradient(128, 128, 30, 128, 128, 160); g.addColorStop(0, 'rgba(150,146,138,0.20)'); g.addColorStop(1, 'rgba(150,146,138,0.05)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2600; i++) { const a = 0.05 + r() * 0.14, s = 1 + r() * 2.2; x.fillStyle = `rgba(160,156,148,${a.toFixed(3)})`; x.fillRect(r() * 256, r() * 256, s, s); }
    return done(THREE, c, false);
  }
  /* A BLOOM FROM THE EDGES OF SIGHT (V2): clear in the middle, white at the edges — its colour the material's (the child's
     own), added over the picture, so it is a light coming in, never a wall */
  function makeBloomT(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 256);
    const g = x.createRadialGradient(128, 128, 36, 128, 128, 186);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.18)'); g.addColorStop(1, 'rgba(255,255,255,0.9)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    return done(THREE, c, false);
  }
  function makeBubbleT(THREE, cnv) {
    const [c, x] = sized(cnv, 32, 32); x.clearRect(0, 0, 32, 32);
    x.lineWidth = 2; x.strokeStyle = 'rgba(200,230,255,0.7)'; x.beginPath(); x.arc(16, 16, 11, 0, Math.PI * 2); x.stroke();
    x.fillStyle = 'rgba(255,255,255,0.8)'; x.beginPath(); x.arc(12, 11, 2.2, 0, Math.PI * 2); x.fill();
    return done(THREE, c, false);
  }
  /* the windows the night has lit and 'late' has not — the very loop of makeWindowT (the same seed, so the same windows),
     each in its lit colour as it reads over the facade, with the moment it goes out (a seeded order) in its alpha: the
     little one's hours (cityOut) */
  function makeWindowLitT(THREE, cnv) {
    const N = WIN_STATES.night, Lt = WIN_STATES.late, [c, x] = sized(cnv, 1024, 640), r = rng(5149), rt = rng(5197);
    x.clearRect(0, 0, 1024, 640);
    for (const [x0, w, top] of [[40, 300, 120], [400, 260, 170], [700, 300, 90]]) {
      const floors = Math.floor((600 - top) / 26);
      for (let f = 0; f < floors; f++) {
        const y = top + 12 + f * 26;
        for (let u = 0; u < Math.floor((w - 20) / 22); u++) {
          const roll = r(), warm = r() < 0.5, xx = x0 + 10 + u * 22;
          if (roll < N.lit && roll >= Lt.lit) {
            const a = 0.2 + 0.8 * (0.02 + 0.96 * rt());
            x.fillStyle = warm ? `rgba(219,185,123,${a.toFixed(3)})` : `rgba(152,167,187,${a.toFixed(3)})`;
            x.fillRect(xx, y, 14, 11);
          }
        }
      }
    }
    return done(THREE, c, false);
  }
  /* the altar's carved apron: a kanok band, gold flames on red, as the plan draws it (§4.1 1) */
  function makeKanokT(THREE, cnv) {
    const [c, x] = sized(cnv, 1024, 96);
    x.fillStyle = '#7a1410'; x.fillRect(0, 0, 1024, 96);
    x.fillStyle = '#c8962e'; x.fillRect(0, 0, 1024, 6); x.fillRect(0, 90, 1024, 6);
    x.strokeStyle = '#e0b04a'; x.fillStyle = '#d8a43c'; x.lineWidth = 3; x.lineCap = 'round';
    for (let i = 0; i < 16; i++) {
      const cx = 32 + i * 64;
      // a kanok flame: a leaf-shaped body, its tip curling over, two small flames either side
      x.beginPath(); x.moveTo(cx, 82); x.quadraticCurveTo(cx - 20, 58, cx - 6, 30); x.quadraticCurveTo(cx + 4, 14, cx + 16, 20);
      x.quadraticCurveTo(cx + 6, 26, cx + 8, 38); x.quadraticCurveTo(cx + 18, 58, cx, 82); x.fill();
      for (const s of [-1, 1]) { x.beginPath(); x.moveTo(cx + s * 12, 82); x.quadraticCurveTo(cx + s * 26, 66, cx + s * 22, 50); x.stroke(); }
      x.fillStyle = '#7a1410'; x.beginPath(); x.ellipse(cx - 2, 58, 3, 7, 0.3, 0, Math.PI * 2); x.fill(); x.fillStyle = '#d8a43c';
    }
    return done(THREE, c, true);
  }
  /* the runner on the altar: red cloth, a gold border and a fringe */
  function makeRunnerT(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 512), r = rng(5171);
    x.fillStyle = '#8a1812'; x.fillRect(0, 0, 256, 512);
    for (let i = 0; i < 1600; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '40,4,2' : '200,60,40'},${(0.04 + r() * 0.06).toFixed(3)})`; x.fillRect(r() * 256, r() * 512, 2, 2); }
    x.strokeStyle = '#d4a23c'; x.lineWidth = 10; x.strokeRect(14, 14, 228, 484);
    x.lineWidth = 3; x.strokeRect(30, 30, 196, 452);
    x.fillStyle = '#d4a23c';
    for (let y = 46; y < 470; y += 34) { x.beginPath(); x.moveTo(128, y); x.lineTo(140, y + 12); x.lineTo(128, y + 24); x.lineTo(116, y + 12); x.closePath(); x.fill(); }
    return done(THREE, c, false);
  }
  /* THE OWNER'S CARD (§2.5 3): his rules in his neat capitals, a little soft at the corners from months against the
     music box; its words are the plan's, as he wrote them */
