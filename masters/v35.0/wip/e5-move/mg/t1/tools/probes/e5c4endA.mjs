/* e5c4endA.mjs (v32.0, 15 Dec 2026: the tracker's M7, CP7.5) ENDING A'S WALK OUT, PLAYED, photographed and measured. From a
   fresh ?ch=e5c4 (no save read or written): play; the chapter's own setPhase('turn') to the question (THE TURN's film waited
   through); answer A clicked as a player clicks it; the film's first scene photographed as it plays (under the tree, the
   walk back to Ryan, Ryan turned to him); the hold's instructions photographed and START pressed for real; then THE HOLD by
   the real input path (a desktop: the E key held; PHONE=1: a finger down through the browser's own touch events): held
   HOLD1 seconds (photographed walking), let go LETGO seconds (photographed with his eyes up and pulled round, the red edge),
   held again to the end (Desmond, the road); then the film to its card. Every page error counted; the walk's own state
   (stage.films.walkA.state) and Sanity logged at each picture.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium OUT=<dir> [PHONE=1] [NOHOLD=1] sh tools/bslot.sh node tools/probes/e5c4endA.mjs
   NOHOLD=1 never touches the hold: the safety net (Desmond comes back for them after 28 s) is what ends it */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4endA'; fs.mkdirSync(OUT, { recursive: true });
const PHONE = !!process.env.PHONE, NOHOLD = !!process.env.NOHOLD, HOLD1 = +(process.env.HOLD1 || 4), LETGO = +(process.env.LETGO || 3);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c4|failed/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const st = () => p.evaluate(() => { const E = window.__enc, W = E.stage.films && E.stage.films.walkA ? E.stage.films.walkA.state() : {};
  return { state: E.getState(), t: E.cine && E.cine.active() ? +E.cine.t().toFixed(2) : null, pos: +(W.pos || 0).toFixed(3), up: +(W.up || 0).toFixed(2), pull: +(W.pull || 0).toFixed(2),
           held: !!W.held, led: +(W.led || 0).toFixed(2), paid: W.paid || 0, sanity: E.stage.kit ? null : null, ev: (() => { const e = document.getElementById('event'); return !!e && !e.classList.contains('hide'); })() }; });
const shot = async (n) => { await p.screenshot({ path: OUT + '/' + n + '.png' }); log('shot', n, JSON.stringify(await st().catch(() => ({})))); };
const done = async (why) => { log(why); console.log('ERRORS', errs.length, JSON.stringify(errs.slice(0, 30))); await b.close(); process.exit(errs.length ? 1 : 0); };
const tapAt = async (x, y) => { if (PHONE) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); };
const at = (sel) => p.evaluate((sel) => { const q = document.querySelector(sel); if (!q) return null; const r = q.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
const untilT = (t) => p.waitForFunction((t) => { const E = window.__enc; return E.getState() !== 'cine' || (E.cine.active() && E.cine.t() >= t); }, t, { timeout: 600000, polling: 200 });
let cdp = null; const finger = { down: false };
const press = async (on) => {
  if (!PHONE) { if (on) await p.keyboard.down('e'); else await p.keyboard.up('e'); return; }
  if (!cdp) cdp = await ctx.newCDPSession(p);
  if (on) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 195, y: 560, id: 1 }] }); finger.down = true; }
  else { await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); finger.down = false; }
};

await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 900000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
const CK = await p.evaluate(() => { const T = window.__enc.stage.dbg.clocks.end().A; return { go: T.go, hold: T.hold, zv54A2: T.zv54A2, ds54A1: T.ds54A1, zv54A3: T.zv54A3, walk: T.walk, village: T.village, morning: T.morning, altar: T.altar, balcony: T.balcony, end: T.end }; });
log('A clock', JSON.stringify(CK));
await p.evaluate(() => window.__enc.stage.setPhase('turn'));
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 900000, polling: 300 });
await sleep(1500); await shot('00-question');
const bt = await p.evaluate(() => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[0] && B[0].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; });
await tapAt(bt.x, bt.y);
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 120000, polling: 300 });
/* (15 Dec 2026: a film's clock outruns the pictures on this box, so each beat is SOUGHT: held at its moment, four drawn
   frames, the picture; let go again before the hold, which the film itself opens) */
const frames = async (n) => { await p.evaluate((n) => { window.__fc = 0; const f = () => { window.__fc++; if (window.__fc < n) requestAnimationFrame(f); }; requestAnimationFrame(f); }, n); await p.waitForFunction((n) => window.__fc >= n, n, { timeout: 300000, polling: 100 }); };
const beat = async (t, name) => { if (!(t >= 0) || await p.evaluate(() => window.__enc.getState()) !== 'cine') return; await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(4); await sleep(400); await shot(name); };
await beat(1.2, '01-under-the-tree');
await beat(CK.go + 2.2, '02-walking-to-him');
await beat(CK.zv54A2 + 1.8, '03-ryan-turned');
await p.evaluate(() => window.__enc.cine.resume());
/* the hold's instructions, and START */
await p.waitForFunction(() => { const e = document.getElementById('event'); return e && !e.classList.contains('hide'); }, null, { timeout: 300000, polling: 300 });
await sleep(1200); await shot('04-brief');
const go = await at('#evBtn'); if (go) await tapAt(go.x, go.y);
await sleep(1500);
if (NOHOLD) {
  await shot('05-not-held');
  await p.waitForFunction(() => { const W = window.__enc.stage.films.walkA.state(); return W.led > 0.5; }, null, { timeout: 300000, polling: 500 });
  await sleep(3000); await shot('06-led');
} else {
  await press(true); await sleep(HOLD1 * 1000); await shot('05-walking');
  await press(false); await sleep(LETGO * 1000); await shot('06-let-go');
  await press(true);
}
await p.waitForFunction(() => { const e = document.getElementById('event'); return !e || e.classList.contains('hide'); }, null, { timeout: 600000, polling: 300 });
if (!NOHOLD) await press(false);
log('the hold is over', JSON.stringify(await st()));
await beat(CK.ds54A1 + 1.0, '07-desmond');
/* (R85, 16 Dec 2026, Chad: "one where the player tells everyone just walk back, and the devotees suddenly all disappear abruptly
   in one shot": WALKOUT=1 photographs the eight walking out over the road's shot and through the cut after it) */
if (process.env.WALKOUT) { const tGo = CK.zv54A3 + 0.6;
  for (const [t, n] of [[CK.zv54A3 + 0.4, '07a-road-still'], [tGo + 1.5, '07b-road-walk'], [tGo + 3.0, '07c-road-walk'], [CK.walk - 0.3, '07d-road-end'], [CK.walk + 0.3, '07e-after-cut'], [CK.walk + 3.0, '07f-walk'], [CK.village - 1.0, '07g-walk-end']]) await beat(t, n); }
await beat(CK.walk + 1.5, '08-walk-out');
await beat(CK.village + 1.0, '10-village');
await beat(CK.morning + 2.0, '11-morning');
await beat(CK.altar + 1.5, '12-altar');
await beat(CK.balcony + 2.0, '13-balcony');
await beat(CK.balcony + 4.2, '14-pour');   // (the pour through his eyes: build 72's balcony had it hidden)
await p.evaluate(() => window.__enc.cine.resume()).catch(() => {});
await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 900000, polling: 500 }).catch(() => {});
await sleep(2500); await shot('09-card');
await done('end');
