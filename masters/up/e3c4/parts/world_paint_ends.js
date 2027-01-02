  /* ============================================================ THE ENDINGS
     CP9 builds them (docs/V22.0-E3C4-PLAN.md §4.6). */
  /* ---------------------------------------------------------------- THE ENDINGS' SURFACES (CP9)
     Drawn on canvases (CSP-safe, nothing downloaded). */
  /* an upper eyelid: black down to a curve that dips at the middle, its edge soft — the shape drawn again thirteen times
     a little lower and faint, so the edge is a gradient with no canvas filter (Safari has none) */
  function makeLidT(THREE, cnv) {
    const W = 512, H = 256, [c, x] = sized(cnv, W, H);
    x.clearRect(0, 0, W, H);
    for (let i = 0; i < 14; i++) {
      x.fillStyle = i === 0 ? '#000' : 'rgba(0,0,0,0.11)';
      const d = i * 2.2;
      x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, H * 0.5 + d * 0.6);
      x.quadraticCurveTo(W / 2, H * 0.92 + d, 0, H * 0.5 + d * 0.6); x.closePath(); x.fill();
    }
    return done(THREE, c, false);
  }
  /* rings going out from the middle, broken and uneven, for the dark that ripples red */
  function makeRippleT(THREE, cnv) {
    const S = 512, [c, x] = cnv(S), r = rng(5141);
    x.fillStyle = '#000'; x.fillRect(0, 0, S, S);
    x.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 9; i++) {
      const rad = 30 + i * 26 + r() * 10, w = 4 + r() * 7, a = 0.55 - i * 0.045;
      for (let s = 0; s < 40; s++) {
        const a0 = (s / 40) * Math.PI * 2 + r() * 0.1, a1 = a0 + Math.PI * 2 / 40 * (0.4 + r() * 0.7);
        x.strokeStyle = `rgba(255,255,255,${(a * (0.4 + r() * 0.6)).toFixed(3)})`; x.lineWidth = w * (0.6 + r() * 0.8);
        x.beginPath(); x.arc(S / 2, S / 2, rad + (r() - 0.5) * 6, a0, a1); x.stroke();
      }
    }
    const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(0.25, 'rgba(255,255,255,0.05)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.globalCompositeOperation = 'source-over';
    const m = x.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S / 2);
    m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,0,0,1)');
    x.fillStyle = m; x.fillRect(0, 0, S, S);
    return done(THREE, c, false);
  }
  /* brown kraft paper with the shop's name printed on it in red, creased */
  function makeBagT(THREE, cnv) {
    const [c, x] = sized(cnv, 256, 320), r = rng(5143);
    x.fillStyle = '#b08a5c'; x.fillRect(0, 0, 256, 320);
    for (let i = 0; i < 2200; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '90,62,30' : '210,180,130'},${(0.05 + r() * 0.08).toFixed(3)})`; x.fillRect(r() * 256, r() * 320, 1 + r() * 2, 1 + r() * 4); }
    for (let i = 0; i < 9; i++) { x.strokeStyle = `rgba(80,56,28,${(0.12 + r() * 0.15).toFixed(3)})`; x.lineWidth = 1 + r() * 1.5;
      x.beginPath(); const y = r() * 320; x.moveTo(0, y); x.lineTo(256, y + (r() - 0.5) * 60); x.stroke(); }
    // (v23.1, Chad: "i dont want any text to be on the paper bag. Just make it a plain brown paper bag" — the shop's name gone)
    return done(THREE, c, false);
  }
  /* an HDB bedroom's painted wall: pale blue-grey, a faint roller texture */
  function makeRoomWallT(THREE, cnv) {
    const S = 256, [c, x] = cnv(S), r = rng(5147);
    x.fillStyle = '#e4e8ec'; x.fillRect(0, 0, S, S);
    for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '120,130,140' : '255,255,255'},${(0.025 + r() * 0.04).toFixed(3)})`; x.fillRect(r() * S, r() * S, 2, 2); }
    return done(THREE, c, true);
  }
  /* the blocks across from his window at night: a deep sky, three slabs of flats with their corridors lit and a few
     windows yellow, the void deck glow at their feet */
  function makeNightBlocksT(THREE, cnv, bare) {      // (bare: its sky alone)
    const [c, x] = sized(cnv, 1024, 640), r = rng(5149);
    const g = x.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#05070f'); g.addColorStop(0.6, '#0e1426'); g.addColorStop(1, '#1a2034');
    x.fillStyle = g; x.fillRect(0, 0, 1024, 640);
    for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(200,210,255,${(0.2 + r() * 0.4).toFixed(2)})`; x.fillRect(r() * 1024, r() * 180, 1.5, 1.5); }
    for (const [x0, w, top] of bare ? [] : [[40, 300, 120], [400, 260, 170], [700, 300, 90]]) {
      x.fillStyle = '#10141c'; x.fillRect(x0, top, w, 640 - top);
      const floors = Math.floor((600 - top) / 26);
      for (let f = 0; f < floors; f++) {
        const y = top + 12 + f * 26;
        x.fillStyle = 'rgba(190,200,170,0.32)'; x.fillRect(x0 + 6, y + 15, w - 12, 3);                 // the corridor's strip lights
        for (let u = 0; u < Math.floor((w - 20) / 22); u++) {
          const lit = r() < 0.22, xx = x0 + 10 + u * 22;
          x.fillStyle = lit ? (r() < 0.5 ? 'rgba(255,214,140,0.85)' : 'rgba(210,230,255,0.7)') : 'rgba(30,36,50,0.9)';
          x.fillRect(xx, y, 14, 11);
        }
      }
      x.fillStyle = 'rgba(255,220,160,0.25)'; x.fillRect(x0, 600, w, 40);                            // the void deck
    }
    return done(THREE, c, false);
  }
  /* the laptop's screen: the search he keeps making */
  function makeSearchT(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 322);
    x.fillStyle = '#f6f7f9'; x.fillRect(0, 0, 512, 322);
    x.fillStyle = '#e4e6ea'; x.fillRect(0, 0, 512, 26);
    for (const [cx, col] of [[14, '#ff5f57'], [30, '#febc2e'], [46, '#28c840']]) { x.fillStyle = col; x.beginPath(); x.arc(cx, 13, 5, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = '#fff'; x.fillRect(66, 6, 380, 15); x.strokeStyle = '#c8ccd4'; x.strokeRect(66, 6, 380, 15);
    x.fillStyle = '#fff'; x.fillRect(40, 44, 432, 30); x.strokeStyle = '#a8b0c0'; x.lineWidth = 1.5; x.strokeRect(40, 44, 432, 30);
    x.fillStyle = '#202124'; x.font = '15px sans-serif'; x.textBaseline = 'middle'; x.fillText('amulet feels like something answering — normal?', 52, 59);
    const res = [['Why some amulets "react" to you — forum', 'I held it and felt something come in. Is this the power?'],
                 ['Are you sensitive? 7 signs you can feel spirits', 'If you feel cold, heaviness or presence when you hold...'],
                 ['Testing amulets at home — please don\'t (reply)', 'Uncle say don\'t simply try. Ask a proper teacher first.']];
    res.forEach(([h, s], i) => { const y = 100 + i * 70;
      x.fillStyle = '#1a0dab'; x.font = '15px sans-serif'; x.fillText(h, 40, y);
      x.fillStyle = '#4d5156'; x.font = '12px sans-serif'; x.fillText(s, 40, y + 22); });
    return done(THREE, c, false);
  }
  /* a small wind-up alarm clock's face */
  function makeAlarmFaceT(THREE, cnv) {
    const S = 128, [c, x] = cnv(S);
    x.fillStyle = '#f2ece0'; x.beginPath(); x.arc(64, 64, 62, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#222'; x.font = 'bold 14px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let h = 1; h <= 12; h++) { const a = h / 12 * Math.PI * 2; x.fillText(String(h), 64 + Math.sin(a) * 48, 64 - Math.cos(a) * 48); }
    x.strokeStyle = '#222'; x.lineCap = 'round';
    const hand = (a, l, w) => { x.lineWidth = w; x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.sin(a) * l, 64 - Math.cos(a) * l); x.stroke(); };
    hand((11 + 47 / 60) / 12 * Math.PI * 2, 28, 4); hand(47 / 60 * Math.PI * 2, 40, 3);
    return done(THREE, c, false);
  }
  /* the medium's talisman (chapter 3): yellow paper, red brush strokes, a seal — a talisman's look, no real script */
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
  /* ---- CP10 · the opening film's screens: what he was reading, the night after the medium. A results page (a tall
     page, its window scrolled by the texture's offset — 289 of its 1100 rows on the screen at once), an article, the
     forum thread the fifth result opens, the cursor, and the city through the office's windows. The words are world
     art (a page is what it says on it); the sites are no one's — a search box, a forum, an article with no masthead. */
  function oText(x, s, X, Y, W, lh) {                          // words wrapped into a width; answers the y after them
    const ws = s.split(' '); let line = '', y = Y;
    for (const w of ws) {
      const t = line ? line + ' ' + w : w;
      if (x.measureText(t).width > W && line) { x.fillText(line, X, y); line = w; y += lh; } else line = t;
    }
    if (line) { x.fillText(line, X, y); y += lh; }
    return y;
  }
  function oChrome(x, W, url) {                                 // the browser's own strip: a tab, the address, the dots
    x.fillStyle = '#dfe3e8'; x.fillRect(0, 0, W, 44);
    x.fillStyle = '#ffffff'; x.fillRect(10, 6, 150, 18); x.fillStyle = '#5f6670'; x.font = '11px sans-serif'; x.textAlign = 'left';
    x.textBaseline = 'middle'; x.fillText(url.split('/')[0], 18, 15);
    x.fillStyle = '#f6f7f9'; x.fillRect(10, 27, W - 20, 14); x.fillStyle = '#4a515a'; x.font = '10px sans-serif'; x.fillText(url, 18, 34);
    for (const [cx, col] of [[W - 40, '#c8ccd2'], [W - 26, '#c8ccd2'], [W - 12, '#e25555']]) { x.fillStyle = col; x.beginPath(); x.arc(cx, 15, 4, 0, Math.PI * 2); x.fill(); }
    x.textBaseline = 'alphabetic';
  }
  const O_RESULTS = [
    ['Why do my hands move by themselves when I chant?', 'meditation-help forum › practice', 'Many people feel the body sway or the hands lift in deep concentration. Teachers say: do not chase it, and do not be afraid of it.'],
    ['Spirit possession: signs, myths, and what to do', 'an article · culture & belief', 'In many traditions, a sudden change in voice or movement is read as a spirit. Doctors, monks and mediums explain it differently.'],
    ['Involuntary movement during chanting — is it normal?', 'dhamma Q&A › ask a teacher', 'A monk answers: some feel energy, some feel nothing. What matters is what you do with it. Ask a teacher you trust.'],
    ['Thai amulets and their powers: a beginner\'s guide', 'amulet collectors\' notes', 'Luang Phor, Somdej, Phra Pidta... what collectors look for, and why a temple\'s blessing matters to them.'],
    ['What is a Yin amulet? (please read before you buy)', 'amulet talk forum › questions', 'Phra Ngan, Kumanthong, Nang Tani... amulets said to be bound to a spirit. Read the first post before you go looking.'],
    ['Phra Ngan, Kumanthong, Nang Tani: Yin amulets explained', 'amulet collectors\' notes', 'Believers say a Yin amulet must be cared for and respected. Collectors disagree about almost everything else.'],
    ['Should you test an amulet\'s power? A monk answers', 'dhamma Q&A › ask a teacher', '"Why do you want to test it?" he asks. "Ask yourself that first."'],
    ['Old amulet shops at Golden Mile — where to go', 'a city food & shopping blog', 'Thai grocers, Thai food, and the shops upstairs that sell amulets, if you know where to look.'],
    ['Chinatown antique shops that still sell old amulets', 'a city heritage blog', 'Some of the old shophouses keep trays of pieces behind the counter. Ask, and they may bring one out.'],
    ['Can an amulet be haunted?', 'amulet talk forum › stories', '"I bought one second-hand and I could not sleep for a week." 214 replies.']
  ];
  function makeSearchListT(THREE, cnv) {
    const W = 512, H = 1100, [c, x] = sized(cnv, W, H);
    x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
    oChrome(x, W, 'search/?q=hands+moving+on+their+own+during+chanting');
    // the box, with what he typed in it
    x.strokeStyle = '#c4c9d0'; x.lineWidth = 1.5; x.fillStyle = '#ffffff';
    x.beginPath(); x.roundRect ? x.roundRect(22, 58, W - 44, 30, 15) : x.rect(22, 58, W - 44, 30); x.fill(); x.stroke();
    x.fillStyle = '#202124'; x.font = '14px sans-serif'; x.textAlign = 'left'; x.fillText('hands moving on their own during chanting', 42, 78);
    x.strokeStyle = '#4285f4'; x.lineWidth = 2; x.beginPath(); x.arc(W - 46, 73, 6, 0, Math.PI * 2); x.stroke();
    x.beginPath(); x.moveTo(W - 42, 77); x.lineTo(W - 36, 83); x.stroke();
    x.fillStyle = '#70757a'; x.font = '11px sans-serif'; x.fillText('About 1,240,000 results (0.41 seconds)', 24, 112);
    x.fillStyle = '#e8eaed'; x.fillRect(22, 120, W - 44, 1);
    O_RESULTS.forEach(([title, where, snip], i) => {
      const y = 140 + i * 91;
      x.fillStyle = '#3c4043'; x.font = '11px sans-serif'; x.fillText(where, 24, y);
      x.fillStyle = i === 4 ? '#5e2bb8' : '#1a0dab'; x.font = '17px sans-serif'; x.fillText(title, 24, y + 22);
      x.fillStyle = '#4d5156'; x.font = '12px sans-serif'; oText(x, snip, 24, y + 42, W - 60, 16);
    });
    return done(THREE, c, false);
  }
  function makeArticleT(THREE, cnv) {
    const W = 512, H = 289, [c, x] = sized(cnv, W, H), r = rng(6011);
    x.fillStyle = '#fbfaf7'; x.fillRect(0, 0, W, H);
    oChrome(x, W, 'culture-and-belief/spirit-possession-signs');
    x.fillStyle = '#1d1d1f'; x.font = 'bold 21px serif'; x.textAlign = 'left';
    oText(x, 'Spirit possession: signs, myths, and what to do', 24, 76, W - 48, 25);
    x.fillStyle = '#7a7268'; x.font = '11px sans-serif'; x.fillText('Culture & belief  ·  12 min read', 24, 120);
    // a picture: a temple's hall at dusk, painted soft
    const g = x.createLinearGradient(0, 132, 0, 210); g.addColorStop(0, '#3a2a40'); g.addColorStop(1, '#a8603c');
    x.fillStyle = g; x.fillRect(24, 132, 170, 120);
    x.fillStyle = '#20141c'; x.beginPath(); x.moveTo(40, 252); x.lineTo(70, 190); x.lineTo(109, 160); x.lineTo(148, 190); x.lineTo(178, 252); x.fill();
    x.fillStyle = '#e2b24a'; for (let i = 0; i < 5; i++) x.fillRect(66 + i * 18, 214, 6, 20);
    x.fillStyle = '#2b2a28'; x.font = '12px serif';
    let y = oText(x, 'Across Southeast Asia, a body that moves by itself, a voice that is not quite your own, a sudden heat or cold, is often read as a spirit. Mediums read it one way.', 206, 142, W - 230, 15);
    oText(x, 'Doctors read it another. Monks often answer with a question: what were you doing when it began?', 206, y + 4, W - 230, 15);
    x.fillStyle = 'rgba(40,40,40,0.18)'; for (let i = 0; i < 2; i++) x.fillRect(24, 262 + i * 10, (W - 48) * (0.7 + 0.3 * r()), 4);
    return done(THREE, c, false);
  }
  function makeForumT(THREE, cnv) {
    const W = 512, H = 289, [c, x] = sized(cnv, W, H);
    x.fillStyle = '#eef0f3'; x.fillRect(0, 0, W, H);
    oChrome(x, W, 'amulet-talk/questions/what-is-a-yin-amulet');
    x.fillStyle = '#26303b'; x.fillRect(0, 44, W, 22);
    x.fillStyle = '#d9dfe6'; x.font = '11px sans-serif'; x.textAlign = 'left'; x.fillText('AMULET TALK   ›   Questions', 14, 59);
    x.fillStyle = '#ffffff'; x.fillRect(10, 72, W - 20, H - 80);
    x.fillStyle = '#1b2733'; x.font = 'bold 16px sans-serif'; x.fillText('What is a Yin amulet? (please read before you buy)', 22, 94);
    x.fillStyle = '#8a94a0'; x.font = '10px sans-serif'; x.fillText('pinned  ·  posted by an old member  ·  1,893 replies', 22, 108);
    x.fillStyle = '#c9a24a'; x.beginPath(); x.arc(32, 130, 10, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#2b2f36'; x.font = '12px sans-serif';
    let y = oText(x, 'Yin amulets (Phra Ngan, Kumanthong, Nang Tani and others) are said to be bound to a spirit. People who keep them believe the spirit must be cared for and respected, every day.', 50, 128, W - 80, 15);
    y = oText(x, 'Please do not buy one to "test" it, or to prove anything to yourself.', 50, y + 4, W - 80, 15);
    x.font = 'bold 12px sans-serif';
    y = oText(x, 'If something is happening to you, ask a proper teacher first.', 50, y + 4, W - 80, 15);
    x.fillStyle = '#e3e7ec'; x.fillRect(22, y + 6, W - 44, 1);
    x.fillStyle = '#56606b'; x.font = '11px sans-serif';
    oText(x, 'Reply: There is an old mall in town with a shop on the top floor. The auntie there knows a lot. Go in the afternoon.', 50, y + 24, W - 80, 14);
    return done(THREE, c, false);
  }
  function makeCursorT(THREE, cnv) {
    const [c, x] = sized(cnv, 64, 88);
    x.clearRect(0, 0, 64, 88);
    x.beginPath(); x.moveTo(6, 4); x.lineTo(6, 70); x.lineTo(22, 55); x.lineTo(33, 80); x.lineTo(43, 75); x.lineTo(32, 51); x.lineTo(54, 51); x.closePath();
    x.fillStyle = '#ffffff'; x.fill(); x.lineWidth = 4; x.strokeStyle = '#111111'; x.stroke();
    return done(THREE, c, false);
  }
  /* the city at night through the office's windows (e3c1's makeCity, its numbers) */
  function makeOfficeCity(THREE, cnv) {
    const S = 1024, [c, x] = cnv(S), r = rng(17);
    const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#060912'); g.addColorStop(0.7, '#1a2140'); g.addColorStop(1, '#2c2a3a');
    x.fillStyle = g; x.fillRect(0, 0, S, S);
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
  /* the shop's name card, its printed face */
  function makeCardFrontT(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 304);
    x.fillStyle = '#f4efe2'; x.fillRect(0, 0, 512, 304);
    x.strokeStyle = '#9a1c16'; x.lineWidth = 4; x.strokeRect(12, 12, 488, 280);
    x.fillStyle = '#9a1c16'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = 'bold 62px serif'; x.fillText('源 發 古 玩', 256, 92);
    x.fillStyle = '#2a1e14'; x.font = 'bold 24px serif'; x.fillText('GUAN HUAT  ANTIQUES & AMULETS', 256, 158);
    x.font = '18px serif'; x.fillText('Est. 1958  ·  Chinatown, Singapore', 256, 200);
    x.font = '16px serif'; x.fillText('Open daily 10 am – 7 pm', 256, 240);
    return done(THREE, c, false);
  }
  /* a dark shop window at dusk with the street behind him in it: the far row's lit fronts, their pillars, the last of the
     sky, a lamp or two — mirrored, dim */
  function makeReflT(THREE, cnv) {
    const [c, x] = sized(cnv, 512, 448), r = rng(5159);
    const g = x.createLinearGradient(0, 0, 0, 448); g.addColorStop(0, '#2a2c48'); g.addColorStop(0.28, '#6a5a6a'); g.addColorStop(0.42, '#242438'); g.addColorStop(1, '#0c0c12');
    x.fillStyle = g; x.fillRect(0, 0, 512, 448);
    x.fillStyle = '#121218'; x.fillRect(0, 150, 512, 150);
    for (let i = 0; i < 7; i++) { const xx = i * 78 + r() * 20;
      x.fillStyle = `rgba(255,${(180 + r() * 50) | 0},${(110 + r() * 60) | 0},${(0.25 + r() * 0.35).toFixed(2)})`; x.fillRect(xx, 196 + r() * 20, 46 + r() * 20, 62 + r() * 20);
      x.fillStyle = 'rgba(30,30,40,0.9)'; x.fillRect(xx - 12, 150, 9, 150); }
    for (let i = 0; i < 3; i++) { const lx = 80 + i * 170 + r() * 30, rg = x.createRadialGradient(lx, 120, 0, lx, 120, 40);
      rg.addColorStop(0, 'rgba(255,220,160,0.75)'); rg.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = rg; x.fillRect(lx - 40, 80, 80, 80); }
    x.fillStyle = 'rgba(8,8,12,0.85)'; x.fillRect(0, 300, 512, 148);
    for (let i = 0; i < 70; i++) { x.fillStyle = `rgba(255,255,255,${(0.02 + r() * 0.05).toFixed(3)})`; x.fillRect(r() * 512, r() * 448, 1 + r() * 30, 1); }   // smears on the glass
    return done(THREE, c, false);
  }
