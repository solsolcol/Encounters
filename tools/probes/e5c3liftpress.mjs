/* v31.0 (E5C3, R14's debug): "GET IN THE LIFT" AT THE END OF BACK AWAY, PRESSED AS A PLAYER PRESSES IT. The real-input play-through
   (e5c3play.mjs) backed away to the lift, saw it open and its order up, tapped the order's mark from 0.95 m (the reach 2.2 m)
   and no film followed. This puts him where that run stood (against the left wall by the lift, -0.81, -57.5), lets the lift
   open by the chapter's own rule (two rushes or 12 s at it), then presses it every way a player can: a tap on the mark, a
   tap on the badge, E; after each it reads whether the lift's film began, and on the way what the press's test sees (the
   spot's enabled answer, his distance, the mark's place on screen and the tap's, the badge's words).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... node tools/probes/e5c3liftpress.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
await p.evaluate(() => window.__enc.stage.setPhase('retreat'));
await p.waitForFunction(() => window.__enc.kit.eventActive(), null, { timeout: 300000, polling: 300 });
for (let k = 0; k < 20; k++) { await sleep(1500);
  const r = await p.evaluate(() => { const e = document.getElementById('evBtn'); if (!e) return null; const bb = e.getBoundingClientRect(); return bb.width ? { x: bb.x + bb.width / 2, y: bb.y + bb.height / 2 } : null; });
  if (r) await p.touchscreen.tap(r.x, r.y);
  if (await p.evaluate(() => window.__enc.stage.dbg.back.on && window.__enc.getState() === 'play')) break; }
await p.evaluate(() => { const E = window.__enc, B = E.stage.dbg.back; E.yaw.position.x = -0.81; E.yaw.position.z = -57.5; B.best = -57.5; B.next = B.t + 1000; });
await p.waitForFunction(() => window.__enc.stage.dbg.back.liftOpen, null, { timeout: 300000, polling: 200 });
await sleep(2000);
const look = () => p.evaluate(() => { const E = window.__enc, h = E.stage.hotspots.find(s => s.id === 'lift5'), m = E.hotMarkAt('lift5');
  return { enabled: h.enabled(), d: +Math.hypot(E.yaw.position.x - h.pos.x, E.yaw.position.z - h.pos.z).toFixed(2), r: h.radius, mark: m, state: E.getState(), phase: E.stage.info().phase,
           busy: E.stage.info().busy, badge: ((document.getElementById('interact') || {}).textContent || '').trim().slice(0, 40), badgeHidden: (document.getElementById('interact') || { classList: { contains: () => true } }).classList.contains('hide'),
           at: [E.yaw.position.x, E.yaw.position.z].map(v => +v.toFixed(2)), ry: +E.yaw.rotation.y.toFixed(2) }; });
console.log('before', JSON.stringify(await look()));
/* he turns to it as the play-through did */
await p.evaluate(() => { const E = window.__enc, h = E.stage.hotspots.find(s => s.id === 'lift5'); const dx = h.pos.x - E.yaw.position.x, dz = h.pos.z - E.yaw.position.z;
  E.yaw.rotation.y = Math.atan2(-dx, -dz); E.pitch.rotation.x = Math.atan2(1.4 - E.yaw.position.y, Math.hypot(dx, dz)); });
await frames(6);
const L1 = await look(); console.log('turned', JSON.stringify(L1));
const hitTest = await p.evaluate(([x, y]) => { const E = window.__enc, h = E.stage.hotspots.find(s => s.id === 'lift5'); return { hits: h.hits(x, y) }; }, [L1.mark.x, L1.mark.y]);
console.log('the spot\'s own hit test at the mark', JSON.stringify(hitTest));
await p.touchscreen.tap(L1.mark.x, L1.mark.y); await frames(4); await sleep(800);
console.log('after a tap on the mark', JSON.stringify(await look()));
if ((await look()).phase !== 'lift') {
  const bb = await p.evaluate(() => { const e = document.getElementById('interact'); if (!e || e.classList.contains('hide')) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  if (bb) { await p.touchscreen.tap(bb.x, bb.y); await frames(4); await sleep(800); console.log('after a tap on the badge', JSON.stringify(await look())); }
  else console.log('no badge to tap');
}
console.log('errors', errs.length ? errs.join(' | ') : 'none');
await b.close(); process.exit(0);
