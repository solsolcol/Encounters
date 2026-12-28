/* v31.0 (E5C3, R14's debug): THE FORCE AND HIS BREATH THROUGH SPIRIT VISION, photographed on a phone (390 x 844 at two pixels a
   point, a touch context) at the moments the plan names (its 3, 5 and 6): before 508's door on the fifth floor, the key given
   (the dark seeping out from under it); BACK AWAY, START pressed, the eye opened: the door's dark mass in its open doorway;
   (R22) the thing showing itself in the corridor, held at its middle distance; an approach begun by the chapter's own clock
   (back.next), photographed as it shows at 5.2 m and again close (2.2 m); a blow (his breath going out) and it thrown
   back. The eye is opened by its own button (a real tap); the blow is the chapter's own (dbg.fn.blow, what BLOW calls).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [OUT=dir] node tools/probes/e5c3vision.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c3vision'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
let shot = 0;
const pic = async (name) => { await frames(2); const f = `${OUT}/${String(++shot).padStart(2, '0')}-${name}.png`; await p.screenshot({ path: f, timeout: 240000 });
  console.log('PIC', name, JSON.stringify(await p.evaluate(() => { const E = window.__enc, B = E.stage.dbg.back; return { phase: E.stage.info().phase, app: B.app ? { i: B.app.i, t: +B.app.t.toFixed(2) } : null, z: +E.yaw.position.z.toFixed(2), vis: (E.kit.vision() || {}).r }; }))); };
const tapEye = async () => { const r = await p.evaluate(() => { const e = document.getElementById('visionBtn').getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2 }; }); await p.touchscreen.tap(r.x, r.y); };
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
/* 1 · the fifth floor, the key given, before the door */
await p.evaluate(() => window.__enc.stage.applyPhase('fifth:g'));
await frames(6);
await p.evaluate(() => { const E = window.__enc; E.yaw.position.x = 0.25; E.yaw.position.z = -71.6; E.yaw.rotation.y = -0.62; E.pitch.rotation.x = -0.2; });
await frames(4); await tapEye();
await p.waitForFunction(() => { const v = window.__enc.kit.vision(); return v && v.r > 20; }, null, { timeout: 120000, polling: 200 });
await sleep(1500); await pic('door-shut-vision');
await tapEye(); await p.waitForFunction(() => { const v = window.__enc.kit.vision(); return v && v.r < 0.01; }, null, { timeout: 120000, polling: 200 });
/* 2 · BACK AWAY: START, the eye open, the doorway's dark */
await p.evaluate(() => window.__enc.stage.setPhase('retreat'));
await p.waitForFunction(() => window.__enc.kit.eventActive(), null, { timeout: 300000, polling: 300 });
await sleep(1000);
{ const r = await p.evaluate(() => { const e = document.getElementById('evBtn').getBoundingClientRect(); return { x: e.x + e.width / 2, y: e.y + e.height / 2 }; }); await p.touchscreen.tap(r.x, r.y); }
await p.waitForFunction(() => window.__enc.stage.dbg.back.on && window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
/* (nothing coming yet: the next approach put far off while the eye opens) */
await p.evaluate(() => { const B = window.__enc.stage.dbg.back, E = window.__enc; B.next = B.t + 60; E.yaw.position.z = -67.6; E.yaw.position.x = 0.05; E.yaw.rotation.y = -0.05; E.pitch.rotation.x = -0.03; });
await tapEye();
await p.waitForFunction(() => { const v = window.__enc.kit.vision(); return v && v.r > 20; }, null, { timeout: 120000, polling: 200 });
await sleep(1200); await pic('doorway-dark');
/* 3a · the thing held where it shows, 3.6 m before him a little to his left (its clock stood still, back.on off a moment:
   the vision draws it from back.app), photographed */
await p.evaluate(() => { const E = window.__enc, B = E.stage.dbg.back; B.on = false; B.app = { i: 3, t: 0.6, hard: false, x: E.yaw.position.x - 0.35, z: E.yaw.position.z - 3.6, d: 3.6 }; });
await frames(6); await sleep(600); await pic('spirit-held');
await p.evaluate(() => { const B = window.__enc.stage.dbg.back; B.app = null; B.on = true; });
/* 3 · an approach: begun now, photographed as it shows at 5.2 m, and again close (2.2 m) */
await p.evaluate(() => { const B = window.__enc.stage.dbg.back; B.next = B.t; });
await p.waitForFunction(() => { const B = window.__enc.stage.dbg.back; return B.app && B.app.i === 2 && B.app.t > 0.3; }, null, { timeout: 120000, polling: 30 });
await pic('spirit-5m');
await p.waitForFunction(() => { const B = window.__enc.stage.dbg.back; return !B.app || (B.app.i === 4 && B.app.t > 0.3); }, null, { timeout: 120000, polling: 20 });
await pic('spirit-close');;
await p.evaluate(() => window.__enc.stage.dbg.fn.blow());
await sleep(250); await pic('blow-breath');
await sleep(300); await pic('blow-pushed');
console.log('errors', errs.length ? errs.join(' | ') : 'none');
await b.close(); process.exit(errs.length ? 1 : 0);
