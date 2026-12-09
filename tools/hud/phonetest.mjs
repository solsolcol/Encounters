/* phonetest — IS A PHONE TREATED AS A PHONE, WHATEVER IT SAYS ABOUT HOVERING? (v30.0, build 40; Chad, 9 Dec 2026, R102 of
   docs/V30.0-E5C2-PLAN.md, of his Samsung phone still drawing the tall stat rows and the desktop's big subtitle: "Why
   does it still look like this on Samsung browser").

   The game's phone test was "(hover:none) and (pointer:coarse)". A Samsung touchscreen tells Android it is a touchpad
   as well, so Chromium on every Samsung phone answers "can hover" for a finger, and the test failed there. No lab
   picture could show it: Playwright's own touch emulation answers as an honest phone does. THIS PROBE GIVES THE PAGE THE
   ANSWERS A REAL DEVICE GIVES, through Blink's own settings (a main pointer and a hover answer of our choosing, in the
   stylesheet as in the code: no faked matchMedia), and reads what the game then draws:

     sam    a coarse pointer that says it hovers          a Samsung touchscreen (his phone, by his screenshot)
     net    a fine pointer that cannot hover, a touch     a mobile browser wrong about its pointer too: the engine's
            screen, a browser that calls itself mobile    net (main.js touchNetSync) must switch the phone rules on
     mouse  a fine pointer that hovers, on that browser   a phone driving a mouse: believed, drawn as a desktop
     phone  no hover, a coarse pointer                    an honest phone (Playwright's touch emulation)
     desk   a desktop                                     never a phone

   PASSES ONLY IF: `sam` and `net` are drawn exactly as `phone` is on the same page (the stat rows' form and box, the
   subtitle's box and letters, the objective's box: to the pixel), `net` by the net and `sam` without it; `mouse` and
   `desk` are not phones; nothing threw. One line a case; exit 1 on any false check.

     ENC_DIST=<snapshot> CHROMIUM_PATH=... [OUT=<dir for pictures>] [SIZES=384x832,384x650,832x384] [CASES=sam,net,...]
       sh tools/bslot.sh node tools/hud/phonetest.mjs
   LIVE=https://masterz-encounters-game.netlify.app/ reads the live site instead of the local build (the check by the
   thing itself, after a deploy).
   OUT also takes a picture of every case and of ?diag as the Samsung answers see it (to be looked at full size). */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
import { run, enter } from './states.mjs';
const OUT = process.env.OUT || ''; if (OUT) fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.LIVE || PAGE;
const UA_SAM = 'Mozilla/5.0 (Linux; Android 14; SAMSUNG SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/27.0 Chrome/125.0.0.0 Mobile Safari/537.36';
/* Blink's own numbers: a pointer is none 1, coarse 2, fine 4; a hover is none 1, hover 2; "available" is their sum */
const BS = (pp, ap, ph, ah) => `--blink-settings=primaryPointerType=${pp},availablePointerTypes=${ap},primaryHoverType=${ph},availableHoverTypes=${ah}`;
const CASES = {
  phone: { args: [], ua: UA_SAM, touch: true },
  sam: { args: [BS(2, 6, 2, 3)], ua: UA_SAM, fakeTouch: true },
  net: { args: [BS(4, 4, 1, 1)], ua: UA_SAM, fakeTouch: true },
  mouse: { args: [BS(4, 6, 2, 3)], ua: UA_SAM, fakeTouch: true },
  desk: { args: [] },
};
const WANT = (process.env.CASES || 'phone,sam,net,mouse,desk').split(',').filter(k => CASES[k]);
const SIZES = (process.env.SIZES || '384x832,384x650,832x384').split(',').map(s => s.split('x').map(Number));
const DESK = [[1280, 720]];
const got = {}, bad = [];
const fail = (what) => { bad.push(what); console.log('  FAIL ' + what); };

for (const name of WANT) {
  const C = CASES[name];
  const b = await chromium.launch({ ...LAUNCH, args: [...(LAUNCH.args || []), ...C.args] });
  try {
    for (const [w, h] of (name === 'desk' ? DESK : SIZES)) {
      const o = { viewport: { width: w, height: h }, deviceScaleFactor: 2 };
      if (C.ua) o.userAgent = C.ua;
      if (C.touch) { o.hasTouch = true; o.isMobile = true; }
      const ctx = await b.newContext(o);
      /* (a device with a touch screen has touch events and touch points whatever its browser says of its pointer) */
      if (C.fakeTouch) await ctx.addInitScript(() => { try { window.ontouchstart = null; Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 5 }); } catch (e) { /* (a page that refuses is read as it is) */ } });
      const p = await ctx.newPage(); const errs = [];
      p.on('pageerror', e => errs.push(e.message));
      p.on('console', m => { if (m.type() === 'warning' && /\[touch\]/.test(m.text())) errs.push(m.text()); });
      p.setDefaultTimeout(300000);
      await p.goto(BASE + '?ch=chtest', { waitUntil: 'load', timeout: 300000 });
      await p.waitForFunction(() => !!window.__enc, null, { timeout: 300000 });
      await p.evaluate(() => document.getElementById('startBtn').click());
      await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
      await p.evaluate(() => { const E = window.__enc; if (E.ghostOff) E.ghostOff(true); E.stats.sanity = 100; });
      await enter(p, 'fightParty');
      await run(p, `K.captions([{ at: 0, end: 600000, text: 'I could see. I could hear. I was not the one standing.', sub: 'Master Zavier' }]);`);
      /* (the subtitle's fit is read several times a second and glides: wait until its box has stood still) */
      await p.waitForFunction(() => {
        const e = document.getElementById('caption'); if (!e) return false;
        const q = e.getBoundingClientRect(), k = [q.left, q.top, q.width, q.height].map(v => Math.round(v)).join(',');
        const S = (window.__ptStill = window.__ptStill || { k: '', t: 0 });
        if (S.k !== k) { S.k = k; S.t = performance.now(); return false; }
        return q.width > 0 && performance.now() - S.t > 1200;
      }, null, { timeout: 60000, polling: 100 });
      const r = await p.evaluate(() => {
        const bx = (sel) => { const e = document.querySelector(sel); if (!e) return null; const q = e.getBoundingClientRect(); return q.width ? [Math.round(q.left), Math.round(q.top), Math.round(q.width), Math.round(q.height)] : null; };
        const mq = (q) => matchMedia(q).matches ? 1 : 0;
        const a = (window.__enc.audio && window.__enc.audio()) || {};
        return { says: { coarse: mq('(pointer:coarse)'), fine: mq('(pointer:fine)'), hover: mq('(hover:hover)'), touchEvents: 'ontouchstart' in window ? 1 : 0, points: navigator.maxTouchPoints },
          touchFirst: a.touchFirst, touchNet: a.touchNet, finePtr: a.finePtr, root: document.documentElement.className,
          compact: document.getElementById('stats').classList.contains('tight'), stats: bx('#stats'), caption: bx('#caption'),
          capFont: getComputedStyle(document.querySelector('#caption .capMain') || document.body).fontSize, capFit: document.body.classList.contains('capFit'), obj: bx('#objective .obox') };
      });
      got[name + ' ' + w + 'x' + h] = r;
      console.log(`${name} ${w}x${h} ${JSON.stringify(r)}`);
      if (errs.length) fail(`${name} ${w}x${h}: the page threw or warned: ${errs.join(' | ')}`);
      if (OUT) await p.screenshot({ path: `${OUT}/phonetest_${name}_${w}x${h}.png` });
      if (OUT && name === 'sam' && w === SIZES[0][0] && h === SIZES[0][1]) {
        await p.goto(BASE + '?diag', { waitUntil: 'load', timeout: 300000 });
        await p.waitForFunction(() => !!document.getElementById('diagBox'), null, { timeout: 300000 });
        await p.screenshot({ path: `${OUT}/phonetest_sam_diag.png`, fullPage: true });
        const row = await p.evaluate(() => { const t = document.getElementById('diagBox').innerText, i = t.indexOf('Phone test'); return i < 0 ? '(no "Phone test" row)' : t.slice(i, i + 420).replace(/\s+/g, ' '); });
        console.log('  ?diag: ' + row);
        if (!/PHONE or tablet/.test(row)) fail('?diag does not say this is a phone under the Samsung answers');
      }
      await ctx.close();
    }
  } finally { await b.close(); }
}

/* THE CHECKS */
const same = (a, b) => !!a && !!b && a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= 1);
for (const [w, h] of SIZES) {
  const k = (n) => got[n + ' ' + w + 'x' + h];
  const ph = k('phone');
  if (WANT.includes('phone')) {
    if (!ph) { fail(`phone ${w}x${h}: not read`); continue; }
    if (ph.touchFirst !== true || ph.touchNet !== false) fail(`phone ${w}x${h}: an honest phone must be a phone by its pointer alone (touchFirst ${ph.touchFirst}, net ${ph.touchNet})`);
    if (Math.min(w, h) < 600 && !ph.compact) fail(`phone ${w}x${h}: the stat rows are not compact`);
  }
  for (const n of ['sam', 'net']) {
    if (!WANT.includes(n)) continue;
    const r = k(n); if (!r) { fail(`${n} ${w}x${h}: not read`); continue; }
    if (r.touchFirst !== true) fail(`${n} ${w}x${h}: not treated as a phone`);
    if (n === 'sam' && r.touchNet !== false) fail(`sam ${w}x${h}: a coarse pointer needs no net, and it was on`);
    if (n === 'sam' && !(r.says.coarse === 1 && r.says.hover === 1)) fail(`sam ${w}x${h}: the browser did not take the Samsung answers (coarse ${r.says.coarse}, hover ${r.says.hover}): the probe proves nothing`);
    if (n === 'net' && r.touchNet !== true) fail(`net ${w}x${h}: the net is not on`);
    if (n === 'net' && !/\btouchNet\b/.test(r.root)) fail(`net ${w}x${h}: the root does not say the net is on`);
    if (n === 'net' && !(r.says.coarse === 0 && r.says.fine === 1 && r.says.hover === 0)) fail(`net ${w}x${h}: the browser did not take the answers asked of it: the probe proves nothing`);
    if (r.finePtr !== false) fail(`${n} ${w}x${h}: it is given the mouse's key labels`);
    if (ph) for (const f of ['stats', 'caption', 'obj']) if (!same(r[f], ph[f])) fail(`${n} ${w}x${h}: ${f} ${JSON.stringify(r[f])} is not the honest phone's ${JSON.stringify(ph[f])}`);
    if (ph && (r.compact !== ph.compact || r.capFont !== ph.capFont || r.capFit !== ph.capFit)) fail(`${n} ${w}x${h}: form ${r.compact}/${r.capFont}/${r.capFit} is not the honest phone's ${ph.compact}/${ph.capFont}/${ph.capFit}`);
  }
  if (WANT.includes('mouse')) {
    const r = k('mouse'); if (!r) { fail(`mouse ${w}x${h}: not read`); continue; }
    if (r.touchFirst !== false || r.touchNet !== false) fail(`mouse ${w}x${h}: a phone that says it has a real mouse is believed, and was not (touchFirst ${r.touchFirst}, net ${r.touchNet})`);
    if (ph && Math.min(w, h) < 600 && h > w && r.capFont === ph.capFont) fail(`mouse ${w}x${h}: it was given the phone's subtitle`);
  }
}
if (WANT.includes('desk')) for (const [w, h] of DESK) {
  const r = got['desk ' + w + 'x' + h]; if (!r) { fail(`desk ${w}x${h}: not read`); continue; }
  if (r.touchFirst !== false || r.touchNet !== false || r.compact) fail(`desk ${w}x${h}: a desktop is drawn as a phone (touchFirst ${r.touchFirst}, net ${r.touchNet}, compact ${r.compact})`);
}
console.log(bad.length ? `phonetest: ${bad.length} check(s) FAILED` : `phonetest: every case as it should be (${Object.keys(got).length} read: a Samsung phone and a wrong-pointer phone drawn exactly as an honest phone, a phone with a mouse and a desktop left alone)`);
process.exit(bad.length ? 1 : 0);
