/* v29.1 (R112/R113): EPISODE 3 CHAPTER 5'S OFFERINGS, ONE PRESS FOR ALL THREE, PLAYED BY A FINGER ON A PHONE. Chad, 3 Dec
   2026: "Streamline it so that each action is only clicked or done once, and each action once done will show the player
   doing it for all three kumans anyway. So one click = 3 kumans all done, but still show the player doing it one by one
   for all 3."; then "Make sure all the changes i asked for are thoroughly and comprehensively checked".
   The chapter booted on a phone (390 x 844, touch, two pixels a point), the care bookmark applied (nothing yet done:
   careResume('')), then every order played as a thumb plays it (tools/probes/e3c5finger.mjs's ways: the lens turned onto
   the thing within reach, a touch TAP on the badge, the thing or its mark; a craft's twist circled, slide dragged, taps,
   hold, flick, all through CDP touch events with a finger's timestamps). Counted as it goes: every PRESS the player makes
   (taps on a badge, a thing or a mark) and every craft opened, by order; the receipts written (care.done) and when; each
   of the three drinks seen opening on the desk (careLive.auto's kid) and seen given (careLive.placed); each stick given.
   A picture (PNG, two pixels a point) at every change of order or receipt and every SNAP ms while he is busy (the other
   two opening by themselves, the giving one by one). Then the Continue cases: each old bookmark between two drinks or two
   sticks (a save from before v29.1 can hold any of them) applied, and what it asks for next, until the order is done.
     ENC_DIST=<snap> CHROMIUM_PATH=... [OUT=dir] [SNAP=1800] [RESUMES=1] sh tools/bslot.sh node tools/probes/e3c5care.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e3c5care'; fs.mkdirSync(OUT, { recursive: true });
const SNAP = +(process.env.SNAP || 1800);
const W = 390, H = 844;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage();
const cdp = await ctx.newCDPSession(p);
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' | ' + String(e.stack || '').split('\n').slice(1, 3).join(' ')));
p.on('console', m => { if (m.type() === 'error' || /failed|threw/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const T0 = Date.now(), el = () => ((Date.now() - T0) / 1000).toFixed(0) + 's', log = (...a) => console.log(el(), ...a);
const wait = (ms) => p.waitForTimeout(ms);
const frames = (n = 3) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const tap = (x, y) => p.touchscreen.tap(Math.round(x), Math.round(y));
let tid = 1;
const touch = (type, x, y, ts) => cdp.send('Input.dispatchTouchEvent', { type, timestamp: ts || Date.now() / 1000,
  touchPoints: type === 'touchEnd' ? [] : [{ x: Math.round(x), y: Math.round(y), id: tid, radiusX: 8, radiusY: 8, force: 1 }] });
async function stroke(pts, gap) {
  const base = Date.now() / 1000, at = (i) => base + i * gap / 1000;
  const send = async (type, q, i) => { const ahead = at(i) * 1000 - Date.now(); if (ahead > 0) await wait(ahead); await touch(type, q ? q[0] : 0, q ? q[1] : 0, at(i)); };
  await send('touchStart', pts[0], 0);
  for (let i = 1; i < pts.length; i++) await send('touchMove', pts[i], i);
  await send('touchEnd', null, pts.length); tid++;
}
let shotN = 0;
const shot = async (tag) => { try { await frames(2); await p.screenshot({ path: `${OUT}/${String(++shotN).padStart(3, '0')}-${tag}.png`, timeout: 240000 }); } catch { /* a slow frame */ } };
const box = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null;
  const r = e.getBoundingClientRect(), cs = getComputedStyle(e);
  let vis = r.width > 2 && r.height > 2 && cs.visibility !== 'hidden' && cs.display !== 'none';
  for (let a = e; a && vis; a = a.parentElement) if (a.classList && a.classList.contains('hide')) vis = false;
  return vis ? { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, txt: e.textContent.trim().slice(0, 30) } : null; }, sel);
const info = () => p.evaluate(() => {
  const E = window.__enc; let i = {}; try { i = E.stage.info(); } catch { /* */ }
  const host = document.getElementById('event');
  const evOn = !!(host && !host.classList.contains('hide'));
  const kind = evOn ? (host.className.match(/\b(craft|yield|surface|steady|timed|beat|drag|bar|rapid|resist)\b/) || [])[1] || '?' : null;
  const o = document.getElementById('objective');
  const L = E.stage.careLive || {};
  return { st: E.getState(), phase: i.phase, world: i.world, evOn, kind, brief: evOn && host.classList.contains('brief'), care: i.care,
           obj: o && !o.classList.contains('hide') ? (document.getElementById('objTxt') || o).textContent.trim() : null,
           auto: L.auto ? L.auto.i : null, placed: (L.placed || []).map(Boolean), made: (L.madeList || []).slice(), heard: (i.heard || []).slice(-3) };
});
const spots = () => p.evaluate(() => {
  const Hs = (window.__enc.stage && window.__enc.stage.hotspots) || [];
  return Hs.filter(h => h && !h.done && (!h.enabled || h.enabled()))
           .map(h => ({ id: h.id, x: h.pos.x, y: h.pos.y, z: h.pos.z, r: h.radius || 1.6, hits: !!h.hits, mark: h.mark !== false, prompt: typeof h.prompt === 'function' ? h.prompt() : h.prompt }));
});
async function landed(id) {
  return p.evaluate((id) => { const E = window.__enc, Hs = E.stage.hotspots.find(h => h.id === id);
    const st = E.getState(); return st !== 'play' || !Hs || (Hs.enabled && !Hs.enabled()) || !!Hs.done || E.stage.info().care.busy; }, id);
}
let presses = 0;
async function press(s) {
  await p.evaluate((s) => {
    const E = window.__enc, Y = E.yaw, P = E.pitch;
    let dx = s.x - Y.position.x, dz = s.z - Y.position.z, d = Math.hypot(dx, dz);
    if (d > s.r * 0.7) { const k = (d - s.r * 0.55) / d; Y.position.x += dx * k; Y.position.z += dz * k;
                         dx = s.x - Y.position.x; dz = s.z - Y.position.z; d = Math.hypot(dx, dz); }
    Y.rotation.y = Math.atan2(-dx, -dz);
    P.rotation.x = Math.atan2(s.y - Y.position.y, Math.max(0.05, d));
  }, s);
  await frames(3);
  const bg = await box('#interact .ibadge');
  if (bg) { presses++; await tap(bg.x, bg.y); await frames(2); if (await landed(s.id)) return 'badge'; }
  if (s.hits) {
    const q = await p.evaluate((s) => { const E = window.__enc, c = E.camera; c.updateMatrixWorld(); const v = c.position.clone().set(s.x, s.y, s.z).project(c);
      return v.z < 1 ? { x: (v.x * 0.5 + 0.5) * innerWidth, y: (-v.y * 0.5 + 0.5) * innerHeight } : null; }, s);
    if (q && q.x > 4 && q.y > 4 && q.x < W - 4 && q.y < H - 4) { presses++; await tap(q.x, q.y); await frames(2); if (await landed(s.id)) return 'thing'; }
  }
  const at = await p.evaluate((id) => window.__enc.hotMarkAt(id), s.id);
  if (s.mark && at && at.z < 1 && at.x > 4 && at.y > 4 && at.x < W - 4 && at.y < H - 4) { presses++; await tap(at.x, at.y); await frames(2); if (await landed(s.id)) return 'mark'; }
  return 'REFUSED';
}
const craftStep = () => p.evaluate(() => {
  const c = document.getElementById('evCraft'); if (!c || c.classList.contains('hide')) return null;
  const g = (c.className.match(/g-(\w+)/) || [])[1];
  const m = (c.style.transform || '').match(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/);
  return { g, x: m ? +m[1] : innerWidth / 2, y: m ? +m[2] : innerHeight * 0.62, ang: parseFloat(c.style.getPropertyValue('--cang')) || 0,
           prompt: document.getElementById('evPrompt').textContent.trim() };
});
let crafts = 0;
async function playCraft() {
  crafts++;
  await wait(900);
  const bt = await box('#evBtn');
  if (bt && /start/i.test(bt.txt)) { await shot('craft-brief'); await tap(bt.x, bt.y); log('    START'); await wait(900); }
  const t0 = Date.now(); let lastG = '', n = 0;
  while (Date.now() - t0 < 240000 && (await info()).evOn) {
    const s = await craftStep();
    if (!s || !s.g) { await wait(500); continue; }
    if (s.g + s.prompt !== lastG) { log('    step', s.g, JSON.stringify(s.prompt)); lastG = s.g + s.prompt; n = 0; await shot('craft-' + s.g); }
    if (++n > 25) { log('    STEP NOT TAKING', JSON.stringify(s)); await shot('step-stuck'); break; }
    const a = s.ang * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
    if (s.g === 'twist') { const R = 64, pts = []; for (let d = 0; d <= 400; d += 20) pts.push([s.x + R * Math.cos(d * Math.PI / 180), s.y + R * Math.sin(d * Math.PI / 180)]); await stroke(pts, 60); }
    else if (s.g === 'slide') { const L = H * 0.32, pts = []; for (let i = 0; i <= 8; i++) pts.push([s.x + ux * L * i / 8, s.y + uy * L * i / 8]); await stroke(pts, 50); }
    else if (s.g === 'tap') { await tap(s.x, s.y); await wait(350); }
    else if (s.g === 'hold') { await touch('touchStart', s.x, s.y); await wait(2600); await touch('touchEnd'); tid++; }
    else if (s.g === 'swipe') { const L = W * 0.5, pts = []; for (let i = 0; i <= 5; i++) pts.push([s.x + ux * L * i / 5, s.y + uy * L * i / 5]); await stroke(pts, 16); }
    await wait(700);
  }
  log('  craft over');
}
/* plays the care order from wherever it stands until it asks him to sit (or STOP ms pass); counts and photographs */
async function playCare(tag, STOP = 30 * 60 * 1000) {
  const t0 = Date.now(); let last = '', lastSnap = 0, n0 = presses, c0 = crafts, autos = new Set(), given = new Set(), refused = 0;
  while (Date.now() - t0 < STOP) {
    const I = await info();
    if (I.auto !== null) autos.add(I.auto);
    I.placed.forEach((v, j) => { if (v) given.add(j); });
    const key = `${I.st}|${I.care && I.care.step}|${I.care && I.care.done}|${I.care && I.care.busy}|${I.obj}|${I.auto}`;
    if (key !== last) { log(tag, I.st, JSON.stringify(I.care), 'obj', JSON.stringify(I.obj), 'auto', I.auto, 'made', JSON.stringify(I.made), 'placed', JSON.stringify(I.placed), 'heard', JSON.stringify(I.heard));
      last = key; await shot(`${tag}-${(I.care && I.care.step) || I.st}`); lastSnap = Date.now(); }
    else if (I.care && I.care.busy && Date.now() - lastSnap > SNAP) { await shot(`${tag}-busy`); lastSnap = Date.now(); }
    if (I.care && I.care.step === 'sit' && !I.care.busy && I.st === 'play') break;
    if (I.evOn && (I.kind === 'craft' || I.brief)) { await playCraft(); continue; }   // (a step's brief is up first, its START unpressed)
    if (I.st === 'play' && I.care && !I.care.busy) {
      const S = await spots();
      if (S.length) { const s = S[0]; const how = await press(s); log('  pressed', s.id, JSON.stringify(s.prompt), how); if (how === 'REFUSED') { refused++; await wait(1500); } else await wait(1500); continue; }
    }
    await wait(400);
  }
  const I = await info();
  log(tag, 'DONE', JSON.stringify(I.care), 'presses', presses - n0, 'crafts', crafts - c0, 'opened by themselves', JSON.stringify([...autos]), 'given', JSON.stringify([...given]), 'refused', refused);
  return I;
}

await p.goto(PAGE + '?ch=e3c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
{ const sb = await box('#startBtn'); await tap(sb.x, sb.y); }
await toPlay(p, 1500000);
log('in play');
await wait(4000);
const bookmark = async (ph) => {
  await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ph);
  await p.waitForFunction(() => window.__enc.getState() === 'play' && window.__enc.stage.info().world === 'R', null, { timeout: 900000, polling: 400 });
  await p.waitForFunction(() => window.__enc.stage.kids().every(k => k.ready), null, { timeout: 900000, polling: 500 });
  await wait(3000);
};
await bookmark('care');
await playCare('fresh');
if (process.env.RESUMES !== '0') {
  for (const bm of ['care:water,d.red', 'care:water,d.red,d.shy', 'care:water,d.red,d.shy,d.little,lit,i.red', 'care:water,d.red,d.shy,d.little,lit,i.red,i.shy']) {
    log('== RESUME', bm);
    await bookmark(bm);
    await playCare('resume-' + bm.split(':')[1].split(',').length);
  }
}
log('errors', errs.length ? errs.slice(0, 10).join('\n') : 'none');
await b.close();
