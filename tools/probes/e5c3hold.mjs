/* v31.0 (E5C3, R14's debug, L2 and L3 of docs/V31.0-E5C3-CODEREVIEW.md): BACK AWAY'S SAVE HELD AS IT BEGAN. What a save would write
   (the engine's checkpointData, the fixture's read: a ?ch= session stores nothing) is read at BACK AWAY's start, after a rush has
   landed and taken its Sanity, and as he steps into the lift (the lobby's phase booked first, then the hold let go): held, the
   save is BACK AWAY's start with its start's Sanity; let go, it is the lobby's with what BACK AWAY cost and paid.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... node tools/probes/e5c3hold.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true })).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
await p.evaluate(() => window.__enc.stage.setPhase('retreat'));
await p.waitForFunction(() => window.__enc.kit.eventActive(), null, { timeout: 300000, polling: 300 });
/* (START taken only once its window has settled: pressed at once it was not a press, and the run waited five minutes) */
for (let k = 0; k < 20; k++) {
  await p.evaluate(() => new Promise(r => setTimeout(r, 1500)));
  const r = await p.evaluate(() => { const e = document.getElementById('evBtn'); if (!e) return null; const b = e.getBoundingClientRect(); return b.width ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : null; });
  if (r) await p.touchscreen.tap(r.x, r.y);
  if (await p.evaluate(() => window.__enc.stage.dbg.back.on && window.__enc.getState() === 'play')) break; }
await p.waitForFunction(() => window.__enc.stage.dbg.back.on && window.__enc.getState() === 'play', null, { timeout: 300000, polling: 200 });
const read = (tag) => p.evaluate((tag) => { const E = window.__enc, d = E.checkpointData(); return { tag, live: Math.round(E.stats.sanity), saved: d.stats && Math.round(d.stats.sanity), phase: d.phase, liveAw: Math.round(E.stats.awareness), savedAw: d.stats && Math.round(d.stats.awareness) }; }, tag);
const out = [await read('start')];
/* a rush let land: begun now, nothing pressed */
await p.evaluate(() => { const B = window.__enc.stage.dbg.back; B.next = B.t; });
await p.waitForFunction(() => window.__enc.stage.dbg.back.landed >= 1, null, { timeout: 300000, polling: 100 });
out.push(await read('after a rush landed'));
/* the lift opened and pressed, as the chapter's own call does (its doors open after two rushes or 12 s at it) */
await p.evaluate(() => { const E = window.__enc, B = E.stage.dbg.back; E.yaw.position.z = -57.6; E.yaw.position.x = 0; B.best = -57.6; });
await p.waitForFunction(() => window.__enc.stage.dbg.back.liftOpen, null, { timeout: 300000, polling: 200 });
await p.evaluate(() => { const h = window.__enc.stage.hotspots.find(s => s.id === 'lift5'); h.onInteract(); });
out.push(await read('into the lift (its film begun)'));
for (const r of out) console.log(JSON.stringify(r));
const ok = out[0].saved === out[0].live && out[1].saved === out[0].live && out[1].live < out[0].live && out[1].phase.startsWith('retreat')
        && out[2].phase.startsWith('lift') && out[2].saved === out[2].live && out[2].savedAw === out[2].liveAw;
console.log(ok ? 'HOLD OK' : 'HOLD FAILED');
console.log('errors', errs.length ? errs.join(' | ') : 'none');
await b.close(); process.exit(ok && !errs.length ? 0 : 1);
