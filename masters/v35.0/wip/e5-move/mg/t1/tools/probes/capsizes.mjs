/* v30.0 · R67 to R69 (Chad, 7 Dec 2026: the subtitle box smaller on every phone, at the very bottom, clear of the ability
   buttons; "Then show me how it looks on all mobile browsers, at different sizes etc"). Episode 4 chapter 5 opened at each
   phone's PAGE (its screen less the browser's own bars), told it is that browser, on touch, two device pixels a point, and
   photographed twice with the same two-line subtitle laid by the kit's own verb: 1 in ordinary play (first person), 2 in the
   tag-team fight (the ability buttons at the foot's right). Each subtitle box is measured against every ability button on
   screen (and the hint line, and the action badge): a box that touches one is reported, never passed.
   The pictures are drawn by this box's Chromium at each phone's size: the layout is the same CSS everywhere; a real
   browser's own engine, fonts and safe-area insets (an iPhone's home bar adds about 34 points under the box) are not.
   R73 (Chad: "Make sure the layout logic is perfect and does not break in all scenarios and are responsive to changes when
   there are potentially overlaps or collisions"): each picture is read against EVERY element the HUD draws (the engine's
   own list, CAP_AVOID in main.js, read from the page itself, and the things that stand above a caption: the hint, the
   action badge, a refusal), and in more scenarios: 3 the fight with a thumb on the stick at the foot's left (a CDP touch
   held down); 4 RESPONSIVE: a box laid by the probe under a standing caption (class capAvoid), the caption read again 0.4 s
   later; 5 a long line (three or more lines on a phone); 6 the call (TOGETHER) up in the fight. VIEWS 9 and 10 are phones
   held sideways; 11 is a DESKTOP (a fine pointer, 1280 x 800): its caption must carry no inline place at all (nothing of
   the fit runs there).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [ONLY=1,3] [OUT=dir] node tools/probes/capsizes.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/capsizes'; fs.mkdirSync(OUT, { recursive: true });
const UA = {
  chrome: 'Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Mobile Safari/537.36',
  samsung: 'Mozilla/5.0 (Linux; Android 15; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/31.0 Chrome/148.0.0.0 Mobile Safari/537.36',
  firefox: 'Mozilla/5.0 (Android 15; Mobile; rv:150.0) Gecko/150.0 Firefox/150.0',
  safari: 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.1 Mobile/15E148 Safari/604.1',
};
/* [label, page width, page height, browser]: each phone's screen less that browser's bars (a page that never scrolls keeps
   them all) */
const VIEWS = [
  ['Chrome, small Android (360 x 800 screen)', 360, 672, 'chrome'],
  ['Safari, iPhone SE (375 x 667 screen)', 375, 553, 'safari'],
  ['Chrome, Galaxy S24 (384 x 832 screen)', 384, 704, 'chrome'],
  ['Samsung Internet, Galaxy S24, full screen', 384, 832, 'samsung'],
  ['Safari, iPhone 16 (393 x 852 screen)', 393, 659, 'safari'],
  ['Firefox, Pixel 8 (412 x 915 screen)', 412, 787, 'firefox'],
  ['Chrome, Pixel 8 (412 x 915 screen)', 412, 785, 'chrome'],
  ['Safari, iPhone 16 Pro Max (430 x 932 screen)', 430, 739, 'safari'],
  ['Chrome, Galaxy S24 held sideways', 832, 340, 'chrome'],
  ['Safari, iPhone 16 held sideways', 852, 342, 'safari'],
  ['Desktop, Chrome (a mouse)', 1280, 800, 'desktop'],
];
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number);
const LINE = { text: 'The fire only chases them. They hide, and they come back.', sub: 'Grandmaster Pho' };
const LONG = { text: 'I told him to keep it because the shop was doing well, and I never once asked what it was still owed for all of that.', sub: '' };
const b = await chromium.launch(LAUNCH);
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const errs = []; let bad = 0;
/* (every read waits for the caption's own rise, swap and glide to finish: a box read mid-animation stands up to 8 px off) */
const settle = (p) => p.waitForFunction(() => { const c = document.getElementById('caption'); return !c || c.getAnimations().every(a => a.playState !== 'running'); }, null, { timeout: 60000, polling: 100 }).catch(() => {});
const read = async (p) => { await settle(p); return p.evaluate(() => {
  const vis = (e) => { if (!e) return false; if (typeof e.checkVisibility === 'function') return e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    for (let q = e; q && q.nodeType === 1; q = q.parentElement) { const cs = getComputedStyle(q); if (cs.display === 'none' || cs.visibility === 'hidden' || !(+cs.opacity > 0)) return false; } return true; };
  const r = (e) => { if (!vis(e)) return null; let q = e.getBoundingClientRect();
    if (e.id === 'worldLoad') { const g = document.createRange(); g.selectNodeContents(e); q = g.getBoundingClientRect(); }
    return q.width > 1 && q.height > 1 ? { x: Math.round(q.left), y: Math.round(q.top), w: Math.round(q.width), h: Math.round(q.height) } : null; };
  const name = (e) => e.id ? '#' + e.id : '.' + [...e.classList].slice(0, 2).join('.');
  const cap = document.getElementById('caption');
  /* the engine's own list (the same selector string the fit reads), and what stands above a caption */
  const SEL = '#tagHud .tagBtn,#tagParty .tpTile,#tagCount,#weaponHud .wpnBtn,#ammo,.invBtn,.torchBtn,.visionBtn,.cBtn,#menuBtn,#mute,#volWrap,#ledHint,#worldLoad,#stick,#objective .obox,#stats,.capAvoid';
  const things = [...document.querySelectorAll(SEL)].map(e => ({ id: name(e), box: r(e) })).filter(q => q.box);
  const above = [['hint', document.querySelector('#hint .stencil:not(.hide)') || null], ['badge', document.querySelector('#interact .ibadge')], ['nofire', document.getElementById('nofire')]]
    .map(([id, e]) => ({ id, box: r(e) })).filter(q => q.box);
  return { win: [innerWidth, innerHeight], touch: matchMedia('(hover:none) and (pointer:coarse)').matches,
    cap: cap && cap.classList.contains('on') ? r(cap) : null,
    capFont: cap ? getComputedStyle(cap.querySelector('.capMain')).fontSize : '',
    inline: cap ? [cap.style.bottom, cap.style.left, cap.style.maxWidth].join('|') : '', fit: document.body.classList.contains('capFit'),
    capTop: document.body.style.getPropertyValue('--capTop'),
    buttons: things.filter(q => /^#tag(A\d|Sw)$/.test(q.id)), things, above };
}); };
const meet = (A, B) => A && B && Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x) > 0 && Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y) > 0;
/* every caption read against every thing drawn (its own list and what stands above it), and kept inside the screen */
const check = (R, extra = []) => {
  if (!R.cap) return ['no caption'];
  const out = R.things.filter(q => q.id !== '#stick' && meet(R.cap, q.box)).map(q => q.id);
  for (const q of R.above) if (meet(R.cap, q.box)) out.push(q.id);
  for (const q of extra) if (meet(R.cap, q.box)) out.push(q.id);
  if (R.cap.x < 0 || R.cap.y < 0 || R.cap.x + R.cap.w > R.win[0] || R.cap.y + R.cap.h > R.win[1]) out.push('off the screen');
  return out;
};
const stickOver = (R) => { const s = R.things.find(q => q.id === '#stick'); return s && meet(R.cap, s.box) ? 'over the stick' : 'clear of the stick'; };
const foot = (R) => R.cap ? R.win[1] - (R.cap.y + R.cap.h) : null;
for (let i = 0; i < VIEWS.length; i++) {
  if (ONLY.length && !ONLY.includes(i + 1)) continue;
  const [label, W, H, br] = VIEWS[i], tag = String(i + 1).padStart(2, '0'), desk = br === 'desktop';
  const ctx = await b.newContext(desk ? { viewport: { width: W, height: H }, deviceScaleFactor: 1 }
    : { viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: true, isMobile: true, userAgent: UA[br] });
  const p = await ctx.newPage();
  p.on('pageerror', e => errs.push(label + ': PAGEERROR ' + e.message));
  p.on('console', m => { if (/\[caption\]/.test(m.text())) errs.push(label + ': ' + m.text()); });
  await p.goto(PAGE + '?ch=e4c5', { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
  await p.evaluate(() => document.getElementById('startBtn').click());
  await toPlay(p, 1500000);
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
  /* (7 Dec 2026, R87: the chapter speaks its own lines, each laying its own subtitle over the probe's and taking it away
     at its end: twice the probe read "no caption" in a fight whose own line stood exactly right. While the probe runs,
     only the probe lays a subtitle: the kit's verb answers a call only when it carries the probe's word) */
  await p.evaluate(() => { const k = window.__enc.kit; if (!k.__probeCaps) { k.__probeCaps = k.captions;
    k.captions = function (list, who) { return who === 'probe' ? k.__probeCaps.call(k, list) : undefined; }; } });
  const lay = (L = LINE) => p.evaluate((L) => window.__enc.kit.captions(L ? [{ at: 0, end: 600, text: L.text, sub: L.sub }] : null, 'probe'), L);
  const res = { label, W, H, br };
  const note = (k, R, bads, more = '') => { res[k] = R; say(tag, label, k + ':', 'touch', R.touch, 'font', R.capFont, 'box', JSON.stringify(R.cap), 'foot', foot(R), 'fit', R.fit, R.inline, more, bads.length ? 'MEETS ' + bads.join(',') : 'clear'); if (bads.length) bad++; };
  /* 1: ordinary play (the hint's seven seconds let pass, so the foot holds only the subtitle) */
  await p.waitForTimeout(8000); await lay(); await p.waitForTimeout(2500);
  await p.screenshot({ path: `${OUT}/${tag}-play.png`, timeout: 300000 });
  let R = await read(p); note('play', R, check(R));
  if (desk && (R.fit || R.inline !== '||')) { errs.push(label + ': the fit ran on a desktop'); bad++; }
  /* 5: a long line */
  await lay(LONG); await p.waitForTimeout(1500);
  await p.screenshot({ path: `${OUT}/${tag}-long.png`, timeout: 300000 });
  R = await read(p); note('long', R, check(R));
  if (!desk) {
    /* 4: RESPONSIVE: a box comes up at the foot's middle under the standing line, then goes */
    await lay(); await p.waitForTimeout(1200);
    const r0 = await read(p);
    await p.evaluate(() => { const d = document.createElement('div'); d.id = 'probeBox'; d.className = 'capAvoid';
      d.style.cssText = 'position:fixed;left:50%;bottom:14px;width:170px;height:64px;margin-left:-85px;background:rgba(220,40,40,.55);border:2px solid #ff4040;z-index:20;pointer-events:none';
      document.body.appendChild(d); });
    await p.waitForTimeout(450);
    await p.screenshot({ path: `${OUT}/${tag}-dodge.png`, timeout: 300000 });
    R = await read(p); note('dodge', R, check(R), 'moved from ' + JSON.stringify(r0.cap));
    await p.evaluate(() => document.getElementById('probeBox').remove()); await p.waitForTimeout(450);
    R = await read(p); note('back', R, check(R), (Math.abs(foot(R) - foot(r0)) <= 1 && Math.abs(R.cap.x - r0.cap.x) <= 1) ? 'back where it stood' : 'NOT BACK');
    if (!(Math.abs(foot(R) - foot(r0)) <= 1 && Math.abs(R.cap.x - r0.cap.x) <= 1)) bad++;
    /* the stick: a thumb held at the foot's left */
    const cdp = await ctx.newCDPSession(p);
    const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 7 }] });
    await touch('touchStart', 64, H - 64); await p.waitForTimeout(450);
    await p.screenshot({ path: `${OUT}/${tag}-stick.png`, timeout: 300000 });
    R = await read(p); note('stick', R, check(R), stickOver(R));
    await touch('touchEnd'); await p.waitForTimeout(450);
  }
  /* 2: the tag-team fight */
  await lay(null);
  await p.evaluate(() => window.__enc.stage.setPhase('fight'));
  await p.waitForFunction(() => window.__enc.kit.eventActive() && window.__enc.kit.tagState().on, null, { timeout: 300000, polling: 500 });
  await p.evaluate(() => window.__enc.stage.snap().story.fight.lab.open());
  await p.waitForFunction(() => !window.__enc.kit.eventActive() && window.__enc.kit.tagState().live, null, { timeout: 300000, polling: 500 });
  const lab = (fn, ...a) => p.evaluate(([fn, a]) => { const L = window.__enc.stage.snap().story.fight.lab; return L[fn] ? L[fn](...a) : 'no ' + fn; }, [fn, a]);
  await lab('start'); await lab('place', 'pho', 0.0, 1.6); await lab('place', 'zav', 1.7, -0.6); await lab('swapOn');
  await p.waitForFunction(() => { const s = window.__enc.kit.tagState(); return s.party && s.party.tiles.length === 2; }, null, { timeout: 120000, polling: 300 });
  await p.waitForFunction(() => { const a = document.getAnimations().filter(x => x.animationName === 'tpIn'); return a.length > 0 && a.every(x => x.playState === 'finished'); }, null, { timeout: 120000, polling: 200 });
  await lay(); await p.waitForTimeout(2500);
  await p.screenshot({ path: `${OUT}/${tag}-fight.png`, timeout: 300000 });
  R = await read(p); note('fight', R, check(R), 'buttons ' + R.buttons.map(q => q.id + JSON.stringify(q.box)).join(' '));
  if (desk && (R.fit || R.inline !== '||')) { errs.push(label + ': the fit ran on a desktop'); bad++; }
  await lay(LONG); await p.waitForTimeout(1500);
  await p.screenshot({ path: `${OUT}/${tag}-fightlong.png`, timeout: 300000 });
  R = await read(p); note('fightlong', R, check(R));
  /* (R80) all three of the fight's buttons on screen at once (the lesson shows the second and third only once they are
     open: shown here by force where the stylesheet stands them), the short line and the long one */
  await p.evaluate(() => { const st = document.createElement('style'); st.id = 'probeAll';
    st.textContent = '#tagHud .tagBtn.tag2,#tagHud .tagBtn.tag3{display:grid!important;opacity:1!important;visibility:visible!important}'; document.head.appendChild(st); });
  await lay(); await p.waitForTimeout(1500);
  await p.screenshot({ path: `${OUT}/${tag}-fight3.png`, timeout: 300000 });
  R = await read(p); note('fight3', R, check(R), 'buttons ' + R.buttons.map(q => q.id + JSON.stringify(q.box)).join(' '));
  await lay(LONG); await p.waitForTimeout(1500);
  await p.screenshot({ path: `${OUT}/${tag}-fight3long.png`, timeout: 300000 });
  R = await read(p); note('fight3long', R, check(R));
  await p.evaluate(() => document.getElementById('probeAll').remove());
  if (!desk) {
    /* 3: the fight with a thumb on the stick: the line must not be lifted for it */
    await lay(); await p.waitForTimeout(1200);
    const f0 = await read(p);
    const cdp = await ctx.newCDPSession(p);
    const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 8 }] });
    await touch('touchStart', 64, H - 64); await p.waitForTimeout(450);
    await p.screenshot({ path: `${OUT}/${tag}-fightstick.png`, timeout: 300000 });
    R = await read(p); note('fightstick', R, check(R), stickOver(R) + (Math.abs(foot(R) - foot(f0)) <= 4 ? ', not lifted' : ', LIFTED ' + foot(f0) + ' to ' + foot(R)));
    if (!(Math.abs(foot(R) - foot(f0)) <= 4)) bad++;   // (4 px: the buttons breathe 6 % about their middles)
    await touch('touchEnd'); await p.waitForTimeout(300);
  }
  fs.writeFileSync(`${OUT}/${tag}.json`, JSON.stringify(res, null, 1));
  await ctx.close();
}
console.log('errors', errs.length ? errs.join('\n') : 'none');
console.log(bad ? `${bad} picture(s) with a subtitle missing or touching something` : 'every subtitle clear');
await b.close();
process.exit(bad ? 1 : 0);
