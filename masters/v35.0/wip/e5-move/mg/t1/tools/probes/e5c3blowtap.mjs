/* v31.0 (E5C3, R14's debug): DOES BLOW TAKE A TAP WHILE THE OTHER THUMB HOLDS THE STICK? BACK AWAY is played with a finger on
   the stick (backing away) and BLOW tapped with the other: the chapter's button (kit.button) is pressed by its 'click', and a
   browser makes no click of a tap made while another finger is on the glass. On a phone (390 x 844 at two, a TOUCH context),
   BACK AWAY's START pressed, then: (1) BLOW tapped alone; (2) the stick held and BLOW tapped with a second finger; (3) the
   stick held and the eye button tapped the same way; each read by whether its press happened (BLOW: its breath's recharge
   begun; the eye: the sight's state turned). Real touches through CDP, their own points.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... node tools/probes/e5c3blowtap.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
const cdp = await ctx.newCDPSession(p);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
await p.evaluate(() => window.__enc.stage.setPhase('retreat'));
await p.waitForFunction(() => window.__enc.kit.eventActive(), null, { timeout: 300000, polling: 300 });
await sleep(1200);
{ const r = await p.evaluate(() => { const e = document.getElementById('evBtn').getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2 }; });
  await p.touchscreen.tap(r.x, r.y); }
await p.waitForFunction(() => window.__enc.stage.dbg.back.on && window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
await frames(6); await sleep(800);
const btn = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, w: b.width }; }, sel);
const rech = () => p.evaluate(() => window.__enc.stage.dbg.back.recharge);
const visOn = () => p.evaluate(() => { const v = window.__enc.kit.vision(); return !!(v && v.on); });
const waitRech0 = async () => { for (let i = 0; i < 120; i++) { if (await rech() <= 0) return; await sleep(250); } };
const T = async (pts) => cdp.send('Input.dispatchTouchEvent', pts);
const SX = 78, SY = 660;
const out = {};
/* (1) BLOW tapped alone */
await waitRech0();
{ const r = await btn('button.cBtn'); out.blowAt = r;
  await T({ type: 'touchStart', touchPoints: [{ x: r.x, y: r.y, id: 1 }] }); await sleep(60); await T({ type: 'touchEnd', touchPoints: [] });
  await frames(3); out.alone = await rech() > 0; }
/* (2) the stick held (a finger down on the left, drawn back), BLOW tapped with a second finger */
await waitRech0();
{ const r = await btn('button.cBtn');
  await T({ type: 'touchStart', touchPoints: [{ x: SX, y: SY, id: 2 }] }); await sleep(80);
  await T({ type: 'touchMove', touchPoints: [{ x: SX, y: SY + 50, id: 2 }] }); await frames(2);
  await T({ type: 'touchStart', touchPoints: [{ x: SX, y: SY + 50, id: 2 }, { x: r.x, y: r.y, id: 3 }] }); await sleep(60);
  await T({ type: 'touchMove', touchPoints: [{ x: SX, y: SY + 50, id: 2 }] });   // (the button's finger lifted, the stick's still down)
  await frames(3); out.withStick = await rech() > 0;
  out.stickHeld = await p.evaluate(() => window.__enc.kitDebug ? null : null);
  await T({ type: 'touchEnd', touchPoints: [] }); await frames(2); }
/* (3) the same for the eye */
{ const r = await btn('#visionBtn'); const v0 = await visOn();
  await T({ type: 'touchStart', touchPoints: [{ x: SX, y: SY, id: 4 }] }); await sleep(80);
  await T({ type: 'touchMove', touchPoints: [{ x: SX, y: SY + 50, id: 4 }] }); await frames(2);
  await T({ type: 'touchStart', touchPoints: [{ x: SX, y: SY + 50, id: 4 }, { x: r.x, y: r.y, id: 5 }] }); await sleep(60);
  await T({ type: 'touchMove', touchPoints: [{ x: SX, y: SY + 50, id: 4 }] });
  await frames(3); out.eyeWithStick = (await visOn()) !== v0;
  await T({ type: 'touchEnd', touchPoints: [] }); await frames(2); }
console.log(JSON.stringify(out));
console.log('errors', errs.length ? errs.join(' | ') : 'none');
await b.close(); process.exit(errs.length ? 1 : 0);
