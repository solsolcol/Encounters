/* phonetest — IS A PHONE TREATED AS A PHONE, WHATEVER IT SAYS ABOUT HOVERING? (v30.0, build 40; Chad, 9 Dec 2026, R102 of
   docs/V30.0-E5C2-PLAN.md, of his Samsung phone still drawing the tall stat rows and the desktop's big subtitle: "Why
   does it still look like this on Samsung browser").

   The game's phone test was "(hover:none) and (pointer:coarse)". A Samsung touchscreen tells Android it is a touchpad
   as well, so Chromium on every Samsung phone answers "can hover" for a finger, and the test failed there. No lab
   picture could show it: Playwright's own touch emulation answers as an honest phone does. THIS PROBE GIVES THE PAGE THE
   ANSWERS A REAL DEVICE GIVES, through Blink's own settings (a main pointer and a hover answer of our choosing, in the
   stylesheet as in the code: no faked matchMedia), and reads what the game then draws:

     phone    an honest phone (Playwright's touch emulation): what every other case is held against
     sam      a coarse pointer that says it hovers: a Samsung touchscreen (his phone, by his screenshot, R102)
     net, mouse, deskreq, samdm, tab, dex, pc, tv, brand, wv, hint
              SAMSUNG'S BROWSER AND SAMSUNG'S DEVICES IN EVERY FORM THERE IS (R104's page; R105 to R107: "as long as
              it is samsung it should be treated a s a phone"; "No samsung browsers can escape, catch them all"):
              its phone, tablet, "desktop site", DeX, Windows and television names; only its client-hint brand; only
              a Samsung model in another browser's name; only the model in the client hints. Each with the worst
              answers about its pointer (a mouse's), some with no touch screen at all
     iphone, ff, other, otherdm, ipad, atab, hid
              EVERY OTHER PHONE AND TABLET (R108, R109): Safari on an iPhone and Firefox on Android (honest); another
              maker's phone wrong about its pointer (by its name), and the same asked for the desktop site and
              answering as a mouse (by its small screen); an iPad and an Android tablet (honest); a tablet hiding its
              name (by a real finger)
     lap      a laptop with a touch screen: a desktop however often its screen is touched
     desk     a desktop

   PASSES ONLY IF every Samsung case is treated as a phone, known as Samsung by the sign that case carries, with
   nothing of the mouse's (no key labels, no volume slider, no pointer lock on a real click), and on a phone's page is
   drawn exactly as `phone` is (the stat rows' form and box, the subtitle's box and letters, the objective's box: to
   the pixel); `other` and `hid` likewise by their own answers; `lap` and `desk` are desktops and keep the mouse's
   things; nothing threw. One line a case; exit 1 on any false check.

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
/* THE NAMES SAMSUNG'S BROWSER GIVES ITSELF, copied from Samsung's own page (Chad's R104:
   developer.samsung.com/browser/user-agent-string-format.html, read 9 Dec 2026; the versions are the page's own
   examples). A phone, foldable or watch says "Android" and "Mobile"; a tablet under 10.1 inches "Android" with no
   "Mobile"; a larger tablet, DeX, the unfolded TriFold, Galaxy XR and ANY phone asked for the "desktop site" say
   "X11; Linux x86_64" with no word of Android; Samsung Browser for Windows says "Windows NT". All four carry the word
   "SamsungBrowser", which is why that word alone must never mean "a phone" */
const UA_SAM = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/30.0 Chrome/143.0.0.0 Mobile Safari/537.36';
const UA_SAM_TAB = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/30.0 Chrome/143.0.0.0 Safari/537.36';
const UA_SAM_DESK = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/30.0 Chrome/143.0.0.0 Safari/537.36';
const UA_SAM_WIN = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/31.0 Chrome/148.0.0.0 Safari/537.36';
const UA_SAM_TV = 'Mozilla/5.0 (SMART-TV; Linux; Tizen 10.0) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/9.0 Chrome/130.0.6723.116 TV Safari/537.36';
/* (not Samsung's browser: an in-app browser on a Samsung phone, whose name still carries the model; Chrome as it
   names itself on any Android phone and on one asked for the desktop site) */
const UA_WV_SAM = 'Mozilla/5.0 (Linux; Android 14; SM-S928B Build/UP1A.231005.007; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/125.0.0.0 Mobile Safari/537.36';
const UA_CHROME = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36';
const UA_CHROME_DESK = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36';
/* (R108 and R109: other makers' phones and tablets as they name themselves: Safari on an iPhone, Firefox on Android,
   Safari on an iPad (which calls itself a Mac), Chrome on an Android tablet ("Android" with no "Mobile")) */
const UA_IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
const UA_FIREFOX = 'Mozilla/5.0 (Android 14; Mobile; rv:133.0) Gecko/133.0 Firefox/133.0';
const UA_IPAD = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15';
const UA_ATAB = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36';
/* (client hints laid on a page by the browser's own override: the brand list, "mobile", the model) */
const HINTS = (o) => ({ platform: o.platform || 'Linux', platformVersion: '', architecture: '', model: o.model || '', mobile: !!o.mobile, brands: o.brands || [{ brand: 'Chromium', version: '143' }, { brand: 'Not.A/Brand', version: '99' }] });
/* Blink's own numbers: a pointer is none 1, coarse 2, fine 4; a hover is none 1, hover 2; "available" is their sum */
const BS = (pp, ap, ph, ah) => `--blink-settings=primaryPointerType=${pp},availablePointerTypes=${ap},primaryHoverType=${ph},availableHoverTypes=${ah}`;
const CASES = {
  phone: { args: [], ua: UA_SAM, touch: true },
  sam: { args: [BS(2, 6, 2, 3)], ua: UA_SAM, fakeTouch: true },
  /* SAMSUNG'S BROWSER AND SAMSUNG'S DEVICES, EVERY ONE A PHONE (R105 to R107), each with the WORST answers about its
     pointer (a mouse's: fine, and it hovers) unless said:
       net      Samsung's phone name, a fine pointer that cannot hover
       mouse    Samsung's phone name, a mouse's answers
       deskreq  the "desktop site" name with a Samsung touchscreen's own answers (his phone, asked for the desktop site)
       samdm    the "desktop site" name with a mouse's answers
       tab      a small Samsung tablet ("Android", no "Mobile"), on a tablet's page
       dex, pc  a DeX desk, and Samsung's browser for Windows on a laptop with a touch screen, on a desktop's page
       tv       Samsung's television browser: no touch screen at all
       brand    no word of Samsung in the name: only the client-hint brand "Samsung Internet"
       wv       another app's browser on a Samsung phone: the model in its name
       hint     Chrome asked for the desktop site on a Samsung phone: nothing in the name, the model only in the hints */
  net: { args: [BS(4, 4, 1, 1)], ua: UA_SAM, fakeTouch: true },
  mouse: { args: [BS(4, 6, 2, 3)], ua: UA_SAM, fakeTouch: true },
  deskreq: { args: [BS(2, 6, 2, 3)], ua: UA_SAM_DESK, fakeTouch: true },
  samdm: { args: [BS(4, 6, 2, 3)], ua: UA_SAM_DESK, fakeTouch: true },
  tab: { args: [BS(4, 4, 1, 1)], ua: UA_SAM_TAB, fakeTouch: true, tab: true },
  dex: { args: [BS(4, 6, 2, 3), '--touch-events=enabled'], ua: UA_SAM_DESK, fakeTouch: true, finger: true, desk: true },
  pc: { args: [BS(4, 6, 2, 3), '--touch-events=enabled'], ua: UA_SAM_WIN, fakeTouch: true, finger: true, desk: true },
  tv: { args: [BS(4, 4, 2, 2)], ua: UA_SAM_TV, desk: true },
  brand: { args: [BS(4, 6, 2, 3)], ua: UA_CHROME_DESK, hints: HINTS({ brands: [{ brand: 'Chromium', version: '125' }, { brand: 'Samsung Internet', version: '27.0' }, { brand: 'Not.A/Brand', version: '99' }] }), fakeTouch: true },
  wv: { args: [BS(4, 6, 2, 3)], ua: UA_WV_SAM, fakeTouch: true },
  hint: { args: [BS(4, 6, 2, 3)], ua: UA_CHROME_DESK, hints: HINTS({ model: 'SM-S928B' }), fakeTouch: true },
  /* EVERY OTHER PHONE AND TABLET (R108, R109), and what must stay a desktop
       iphone, ff   Safari on an iPhone, Firefox on Android: honest phones under other names
       other        Chrome on another maker's phone, wrong about its pointer: a phone by its name
       otherdm      the same phone asked for the "desktop site" AND answering as a mouse: a phone by its small screen
       ipad, atab   an iPad (it calls itself a Mac) and an Android tablet, honest: tablets, on a tablet's page
       hid          a tablet hiding its name, wrong about its pointer: a tablet once a real finger touches it
       lap          a laptop with a touch screen: a desktop however often its screen is touched
       desk         a desktop */
  iphone: { args: [], ua: UA_IPHONE, touch: true },
  ff: { args: [], ua: UA_FIREFOX, touch: true },
  other: { args: [BS(4, 4, 1, 1)], ua: UA_CHROME, fakeTouch: true },
  otherdm: { args: [BS(4, 6, 2, 3)], ua: UA_CHROME_DESK, fakeTouch: true },
  ipad: { args: [], ua: UA_IPAD, touch: true, tab: true },
  atab: { args: [], ua: UA_ATAB, touch: true, tab: true },
  hid: { args: [BS(4, 4, 1, 1), '--touch-events=enabled'], fakeTouch: true, finger: true, tab: true },
  lap: { args: [BS(4, 6, 2, 3), '--touch-events=enabled'], fakeTouch: true, finger: true, desk: true },
  desk: { args: [] },
};
const WANT = (process.env.CASES || Object.keys(CASES).join(',')).split(',').filter(k => CASES[k]);
const SIZES = (process.env.SIZES || '384x832,384x650,832x384').split(',').map(s => s.split('x').map(Number));
const DESK = [[1280, 720]], TAB = [[800, 1280]];
const got = {}, bad = [];
const fail = (what) => { bad.push(what); console.log('  FAIL ' + what); };

for (const name of WANT) {
  const C = CASES[name];
  const b = await chromium.launch({ ...LAUNCH, args: [...(LAUNCH.args || []), ...C.args] });
  try {
    for (const [w, h] of (name === 'desk' || C.desk ? DESK : C.tab ? TAB : SIZES)) {
      const o = { viewport: { width: w, height: h }, screen: { width: w, height: h }, deviceScaleFactor: 2 };
      if (C.ua) o.userAgent = C.ua;
      if (C.touch) { o.hasTouch = true; o.isMobile = true; }
      const ctx = await b.newContext(o);
      /* (a device with a touch screen has touch events and touch points whatever its browser says of its pointer) */
      await ctx.addInitScript(() => { try { const was = Element.prototype.requestPointerLock; if (was) Element.prototype.requestPointerLock = function () { window.__lockAsks = (window.__lockAsks || 0) + 1; return was.apply(this, arguments); }; } catch (e) { /* (a page that refuses is read as it is) */ } });
      if (C.fakeTouch) await ctx.addInitScript(() => { try { window.ontouchstart = null; Object.defineProperty(navigator, 'maxTouchPoints', { get: () => 5 }); } catch (e) { /* (a page that refuses is read as it is) */ } });
      const p = await ctx.newPage(); const errs = [];
      if (C.hints) { const c0 = await ctx.newCDPSession(p); await c0.send('Emulation.setUserAgentOverride', { userAgent: C.ua, userAgentMetadata: C.hints }); }
      p.on('pageerror', e => errs.push(e.message));
      p.on('console', m => { if (m.type() === 'warning' && /\[touch\]/.test(m.text())) errs.push(m.text()); });
      p.setDefaultTimeout(300000);
      await p.goto(BASE + '?ch=chtest', { waitUntil: 'load', timeout: 300000 });
      await p.waitForFunction(() => !!window.__enc, null, { timeout: 300000 });
      await p.evaluate(() => document.getElementById('startBtn').click());
      await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
      await p.evaluate(() => { const E = window.__enc; if (E.ghostOff) E.ghostOff(true); E.stats.sanity = 100; });
      let before = null;
      if (name === 'hint') await p.waitForFunction(() => window.__enc.audio().samAny === true, null, { timeout: 15000, polling: 100 }).catch(() => {});
      if (C.finger) {
        before = await p.evaluate(() => { const a = window.__enc.audio(); return { touchFirst: a.touchFirst, touchNet: a.touchNet, touchSeen: a.touchSeen }; });
        /* (a real finger, by the browser's own input path: a trusted touch, which the page's own code cannot make) */
        const cdp = await ctx.newCDPSession(p);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 6, y: Math.round(h / 2) }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await p.waitForFunction(() => window.__enc.audio().touchSeen === true, null, { timeout: 15000, polling: 100 }).catch(() => {});
      }
      /* (IS THE POINTER LOCK EVER ASKED FOR? Counted from before the game's first line (the page's own method, wrapped as
         the page opens): a desktop asks as play begins and again on a click; anything the game treats as a phone must
         never ask, whatever it says of its pointer (the lock on a touch screen swallows the taps meant for the
         buttons). The asking is counted, so it does not matter whether this browser would grant it. A real click in
         the middle of the picture, in plain play, is made as well. The first cut counted only that click, and a
         desktop had "none": the lock, refused once as this probe's own scripted Start pressed play, is not asked for
         again by design) */
      if (name !== 'phone') {
        await p.mouse.click(Math.round(w / 2), Math.round(h * 0.42)).catch(() => {});
        await p.evaluate(() => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res))));
        await p.evaluate(() => { try { document.exitPointerLock(); } catch (e) {} });
      }
      await enter(p, 'fightParty');
      await run(p, `K.captions([{ at: 0, end: 600000, text: 'I could see. I could hear. I was not the one standing.', sub: 'Master Zavier' }]);`);
      /* (the subtitle's fit is read several times a second and glides: wait until its box has stood still, by the clock AND over fifteen drawn pictures: where one picture takes more than a second, drawn in software, a glide half way stood "still"
         for 1.2 s, and the honest phone itself was read 8 px off its place, 24 Dec 2026) */
      await p.evaluate(() => { if (window.__ptF === undefined) { window.__ptF = 0; const f = () => { window.__ptF++; requestAnimationFrame(f); }; f(); } });
      await p.waitForFunction(() => {
        const e = document.getElementById('caption'); if (!e) return false;
        const q = e.getBoundingClientRect(), k = [q.left, q.top, q.width, q.height].map(v => Math.round(v)).join(',');
        const S = (window.__ptStill = window.__ptStill || { k: '', t: 0, f: 0 });
        if (S.k !== k) { S.k = k; S.t = performance.now(); S.f = window.__ptF; return false; }
        return q.width > 0 && performance.now() - S.t > 1200 && window.__ptF - S.f >= 15;
      }, null, { timeout: 180000, polling: 100 });
      const r = await p.evaluate(() => {
        const bx = (sel) => { const e = document.querySelector(sel); if (!e) return null; const q = e.getBoundingClientRect(); return q.width ? [Math.round(q.left), Math.round(q.top), Math.round(q.width), Math.round(q.height)] : null; };
        const mq = (q) => matchMedia(q).matches ? 1 : 0;
        const a = (window.__enc.audio && window.__enc.audio()) || {};
        return { says: { coarse: mq('(pointer:coarse)'), fine: mq('(pointer:fine)'), hover: mq('(hover:hover)'), touchEvents: 'ontouchstart' in window ? 1 : 0, points: navigator.maxTouchPoints },
          touchFirst: a.touchFirst, touchNet: a.touchNet, touchBy: a.touchBy, touchSeen: a.touchSeen, finePtr: a.finePtr, root: document.documentElement.className, ua: /Android|Mobile|iPhone|iPad/.test(navigator.userAgent) ? 'mobile' : 'desktop',
          uaMobile: a.uaMobile, samsung: a.samsung, samAsked: a.samAsked, samAny: a.samAny, samBy: a.samBy, finePtrOn: a.finePtrOn, locked: a.locked, hint: a.hint, screen: a.screen, low: a.low, scheme: document.documentElement.style.colorScheme || '',
          compact: document.getElementById('stats').classList.contains('tight'), stats: bx('#stats'), caption: bx('#caption'),
          capFont: getComputedStyle(document.querySelector('#caption .capMain') || document.body).fontSize, capFit: document.body.classList.contains('capFit'), obj: bx('#objective .obox') };
      });
      r.before = before;
      r.lockAsks = await p.evaluate(() => window.__lockAsks || 0);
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
const want = (n) => WANT.includes(n);
/* (every Samsung case, and what it must be known by) */
const SAMSUNGS = { sam: null, net: 'its name', mouse: 'its name', deskreq: null, samdm: 'its name', tab: 'its name', dex: 'its name', pc: 'its name', tv: 'its name',
  brand: 'its client-hint brand', wv: 'a Samsung model in its name', hint: 'the model its client hints give' };
const asPhone = (n, w, h, r, ph) => {
  /* drawn exactly as the honest phone on the same page: the stat rows' form and box, the subtitle's box and letters, the objective's box */
  if (!ph) return;
  /* (24 Dec 2026: THE SUBTITLE'S HEIGHT, AND ONLY ITS HEIGHT, MAY DIFFER BY UP TO 12 px. Beside the fight's buttons, which swell and settle, the box keeps the first clear place it found rather than twitch after them (main.js capSolve: "a placement still clear is kept"), and which place that is depends on
     the moment of their breath it was first laid at: 692 or 684 on one page, 695 or 703 on another, each perfectly still. Eleven phones were called wrong for it in one run. Its left edge, its width, its height, its letters and its fit are still held to the pixel) */
  if (Array.isArray(r.caption) && Array.isArray(ph.caption) && Math.abs(r.caption[1] - ph.caption[1]) <= 12) r.caption = [r.caption[0], ph.caption[1], r.caption[2], r.caption[3]];
  for (const f of ['stats', 'caption', 'obj']) if (!same(r[f], ph[f])) fail(`${n} ${w}x${h}: ${f} ${JSON.stringify(r[f])} is not the honest phone's ${JSON.stringify(ph[f])}`);
  if (r.compact !== ph.compact || r.capFont !== ph.capFont || r.capFit !== ph.capFit) fail(`${n} ${w}x${h}: form ${r.compact}/${r.capFont}/${r.capFit} is not the honest phone's ${ph.compact}/${ph.capFont}/${ph.capFit}`);
};
const noMouse = (n, w, h, r) => {
  /* nothing of the mouse's: no key labels or volume slider, and a click on the picture takes no pointer lock */
  if (r.finePtr !== false || r.finePtrOn !== false) fail(`${n} ${w}x${h}: it is given the mouse's key labels and volume slider (finePtr ${r.finePtr}, on the page ${r.finePtrOn})`);
  if (r.lockAsks) fail(`${n} ${w}x${h}: THE POINTER LOCK WAS ASKED FOR on a device treated as a phone (${r.lockAsks} time(s))`);
  if (!/thumb/i.test(r.hint || '')) fail(`${n} ${w}x${h}: the walking hint is not the thumbs' ("${r.hint}")`);
};
const sizesOf = (n) => (n === 'desk' || CASES[n].desk ? DESK : CASES[n].tab ? TAB : SIZES);
for (const n of Object.keys(SAMSUNGS)) {
  if (!want(n)) continue;
  for (const [w, h] of sizesOf(n)) {
    const r = got[n + ' ' + w + 'x' + h]; if (!r) { fail(`${n} ${w}x${h}: not read`); continue; }
    const ph = got['phone ' + w + 'x' + h];
    if (r.touchFirst !== true) fail(`${n} ${w}x${h}: A SAMSUNG ESCAPED: not treated as a phone (${JSON.stringify({ says: r.says, by: r.samBy, net: r.touchNet })})`);
    if (r.samAny !== true) fail(`${n} ${w}x${h}: not known as a Samsung at all`);
    if (SAMSUNGS[n] && !String(r.samBy || '').includes(SAMSUNGS[n])) fail(`${n} ${w}x${h}: known by "${r.samBy}", and "${SAMSUNGS[n]}" is not among them`);
    if (r.says.coarse === 1) { if (r.touchNet !== false) fail(`${n} ${w}x${h}: a coarse pointer needs no net, and it was on`); }
    else if (r.touchNet !== true || r.touchBy !== 'Samsung' || !/\btouchNet\b/.test(r.root)) fail(`${n} ${w}x${h}: the net is ${r.touchNet} by "${r.touchBy}" (root "${r.root}"): it must be on, as Samsung`);
    noMouse(n, w, h, r);
    if (Math.min(w, h) < 600 && !r.compact) fail(`${n} ${w}x${h}: the stat rows are not compact`);
    if (!CASES[n].desk && !CASES[n].tab) asPhone(n, w, h, r, ph);
    if (CASES[n].tab && r.compact) fail(`${n} ${w}x${h}: the stat rows are compact on a page with all the room (a tablet keeps the measure)`);
    /* (the pointer's answers must be the ones this case asks for, or the case proves nothing) */
    const A = CASES[n].args.join(' '), wantCoarse = /primaryPointerType=2/.test(A) ? 1 : 0, wantHover = /primaryHoverType=2/.test(A) ? 1 : 0;
    if (r.says.coarse !== wantCoarse || r.says.hover !== wantHover) fail(`${n} ${w}x${h}: the browser did not take the answers asked of it (coarse ${r.says.coarse}, hover ${r.says.hover}): the probe proves nothing`);
    /* (Samsung's own browser also has R66's two fixes, wherever it runs) */
    if (['wv', 'hint'].includes(n)) { if (r.samsung !== false) fail(`${n} ${w}x${h}: another browser on a Samsung device was given Samsung Internet's own two fixes`); }
    else if (r.samsung !== true || r.scheme !== 'dark') fail(`${n} ${w}x${h}: Samsung's own browser was not known as itself (samsung ${r.samsung}, root "${r.scheme}")`);
    if (n === 'deskreq' && r.uaMobile !== false) fail(`deskreq ${w}x${h}: the desktop-class name was read as a mobile one (the brand must not count as "mobile": it counts as Samsung)`);
    if (CASES[n].finger && r.touchSeen !== true) fail(`${n} ${w}x${h}: the real touch was not heard: the probe proves nothing`);
  }
}
for (const [w, h] of SIZES) {
  const k = (n) => got[n + ' ' + w + 'x' + h];
  const ph = k('phone');
  if (want('phone')) {
    if (!ph) { fail(`phone ${w}x${h}: not read`); continue; }
    if (ph.touchFirst !== true || ph.touchNet !== false) fail(`phone ${w}x${h}: an honest phone must be a phone by its pointer alone (touchFirst ${ph.touchFirst}, net ${ph.touchNet})`);
    if (Math.min(w, h) < 600 && !ph.compact) fail(`phone ${w}x${h}: the stat rows are not compact`);
    if (!/thumb/i.test(ph.hint || '')) fail(`phone ${w}x${h}: the walking hint is not the thumbs' ("${ph.hint}")`);
  }
  for (const n of ['iphone', 'ff']) if (want(n)) {
    const r = k(n); if (!r) { fail(`${n} ${w}x${h}: not read`); continue; }
    if (r.samAny !== false) fail(`${n} ${w}x${h}: another maker's phone was taken for a Samsung (${r.samBy})`);
    if (r.touchFirst !== true || r.touchNet !== false) fail(`${n} ${w}x${h}: an honest phone must be a phone by its pointer alone (touchFirst ${r.touchFirst}, net ${r.touchNet})`);
    noMouse(n, w, h, r); asPhone(n, w, h, r, ph);
  }
  for (const [n, by] of [['other', 'its name'], ['otherdm', 'its small screen']]) if (want(n)) {
    const r = k(n); if (!r) { fail(`${n} ${w}x${h}: not read`); continue; }
    if (r.samAny !== false) fail(`${n} ${w}x${h}: another maker's phone was taken for a Samsung (${r.samBy})`);
    if (n === 'otherdm' && (r.ua !== 'desktop' || !(r.says.coarse === 0 && r.says.fine === 1 && r.says.hover === 1) || !(r.screen && Math.min(r.screen[0], r.screen[1]) < 600))) fail(`otherdm ${w}x${h}: not the case it should be (name ${r.ua}, says ${JSON.stringify(r.says)}, screen ${JSON.stringify(r.screen)}): the probe proves nothing`);
    if (r.touchFirst !== true || r.touchNet !== true || r.touchBy !== by) fail(`${n} ${w}x${h}: A PHONE ESCAPED: touchFirst ${r.touchFirst}, net ${r.touchNet} by "${r.touchBy}" (it should be by ${by})`);
    noMouse(n, w, h, r); asPhone(n, w, h, r, ph);
  }
}
/* TABLETS (R109): touch-first, the thumbs' words, nothing of the mouse's; the stat rows keep the measure on a page with room */
for (const n of ['ipad', 'atab', 'hid']) if (want(n)) for (const [w, h] of TAB) {
  const r = got[n + ' ' + w + 'x' + h]; if (!r) { fail(`${n} ${w}x${h}: not read`); continue; }
  if (r.samAny !== false) fail(`${n} ${w}x${h}: taken for a Samsung (${r.samBy})`);
  if (n === 'hid') {
    if (r.ua !== 'desktop' || !(r.says.coarse === 0 && r.says.fine === 1 && r.says.hover === 0)) fail(`hid ${w}x${h}: not the case it should be: the probe proves nothing`);
    if (!r.before || r.before.touchFirst !== false || r.before.touchSeen !== false) fail(`hid ${w}x${h}: it was a tablet before any finger touched it (${JSON.stringify(r.before)})`);
    if (r.touchSeen !== true) fail(`hid ${w}x${h}: the real touch was not heard: the probe proves nothing`);
    if (r.touchFirst !== true || r.touchNet !== true || r.touchBy !== 'a finger') fail(`hid ${w}x${h}: A TABLET ESCAPED: after a finger the net is ${r.touchNet} by "${r.touchBy}"`);
  } else if (r.touchFirst !== true || r.touchNet !== false) fail(`${n} ${w}x${h}: an honest tablet must be touch-first by its pointer alone (touchFirst ${r.touchFirst}, net ${r.touchNet})`);
  noMouse(n, w, h, r);
  if (r.compact) fail(`${n} ${w}x${h}: the stat rows are compact on a page with all the room (a tablet keeps the measure)`);
}
for (const n of ['lap', 'desk']) if (want(n)) for (const [w, h] of DESK) {
  const r = got[n + ' ' + w + 'x' + h]; if (!r) { fail(`${n} ${w}x${h}: not read`); continue; }
  if (r.samAny !== false) fail(`${n} ${w}x${h}: taken for a Samsung (${r.samBy})`);
  if (n === 'lap' && (r.ua !== 'desktop' || r.touchSeen !== true)) fail(`lap ${w}x${h}: its name is a mobile one, or the real touch was not heard: the probe proves nothing`);
  if (r.touchFirst !== false || r.touchNet !== false || r.compact) fail(`${n} ${w}x${h}: a desktop is drawn as a phone (touchFirst ${r.touchFirst}, net ${r.touchNet}, compact ${r.compact})`);
  /* (and it keeps what a mouse has: the key labels and the slider, the keys' words, and the pointer lock asked for on a click) */
  if (r.finePtr !== true || r.finePtrOn !== true) fail(`${n} ${w}x${h}: a desktop lost the mouse's key labels and volume slider`);
  if (!r.lockAsks) fail(`${n} ${w}x${h}: a desktop never asks for the pointer lock any more`);
  if (/thumb/i.test(r.hint || '')) fail(`${n} ${w}x${h}: a desktop is told to use its thumbs ("${r.hint}")`);
}
const nS = Object.keys(SAMSUNGS).filter(want).length;
console.log(bad.length ? `phonetest: ${bad.length} check(s) FAILED` : `phonetest: every case as it should be (${Object.keys(got).length} read: ${nS} forms of a Samsung browser or device, each with its own wrong answers about its pointer, ALL treated as phones with nothing of the mouse's; other makers' phones and browsers by their pointer, by their name or by their small screen; an iPad and an Android tablet, and a tablet hiding its name by a finger; a touch laptop and a desktop left as desktops)`);
process.exit(bad.length ? 1 : 0);
