/* v30.0 (E5C2, R23 and R24, build 9): THE TUG OF WAR AS A RHYTHM GAME, PHOTOGRAPHED AND PLAYED BY REAL INPUT. On a phone
   (390 x 844 at 2, a touch context) or a desktop (1280 x 800): the chapter booted, its tug of war's phase applied, its
   briefing photographed; START tapped (or clicked); the bars falling photographed; the next bar caught by a REAL press (a
   finger on its lane's third of the screen, or its key: J K L) as its head reaches the line, held, photographed, and let go
   as it ends; the chapter's own game left to run on until it ends (strength spent), its answer read. Then the same engine
   game opened by the probe on the chapter's numbers with nothing to lose (missCost 0) so its later stretch can be seen: at
   45 s and at 80 s of the chart, photographed (closer, shorter, two at once). Every picture at full size.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... VIEW=phone|desktop [OUT=dir] sh tools/bslot.sh node tools/probes/e5c2rhythm.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const VIEW = process.env.VIEW || 'phone', PHONE = VIEW === 'phone';
const OUT = (process.env.OUT || '/tmp/e5c2rhythm') + '-' + VIEW; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || /rhythm|e5c2/.test(m.text())) errs.push('console: ' + m.text().slice(0, 200)); });
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const evd = () => p.evaluate(() => { const d = window.__enc.kitDebug().event; return d ? { rc: d.rc, rm: d.rm, rs: d.rs, hits: d.rHits, misses: d.rMisses, through: d.rThrough, next: d.rNext, lanes: d.rLanes, music: d.rMusic, briefing: d.briefing, kind: d.kind } : null; });
const untilRc = (x) => p.waitForFunction((x) => { const d = window.__enc.kitDebug().event; return !d || (d.rc != null && d.rc >= x); }, x, { timeout: 600000, polling: 30 });
let n = 0;
const pic = async (name) => { await frames(2); const f = `${OUT}/${String(++n).padStart(2, '0')}-${name}.png`; await p.screenshot({ path: f, timeout: 300000 }); say('PIC', name, JSON.stringify(await evd())); };
const W = PHONE ? 390 : 1280, H = PHONE ? 844 : 800;
const laneX = (l) => Math.round(W * (l + 0.5) / 3);
const KEY = ['KeyJ', 'KeyK', 'KeyL'];
async function down(l, id) { if (PHONE) { await p.evaluate(([x, y, id]) => document.getElementById('event').dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch', pointerId: id, isPrimary: true, clientX: x, clientY: y, bubbles: true, cancelable: true })), [laneX(l), H * 0.7, id]); } else await p.keyboard.down(KEY[l]); }
async function up(l, id) { if (PHONE) { await p.evaluate(([x, y, id]) => document.getElementById('event').dispatchEvent(new PointerEvent('pointerup', { pointerType: 'touch', pointerId: id, isPrimary: true, clientX: x, clientY: y, bubbles: true, cancelable: true })), [laneX(l), H * 0.7, id]); } else await p.keyboard.up(KEY[l]); }
async function tapStart() {
  await p.waitForFunction(() => { const b = document.getElementById('evBtn'); const r = b && b.getBoundingClientRect(); return !!r && r.width > 0; }, null, { timeout: 300000 });
  const r = await p.evaluate(() => { const b = document.getElementById('evBtn').getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; });
  if (PHONE) await p.touchscreen.tap(r.x, r.y); else await p.mouse.click(r.x, r.y);
  await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !d || !d.briefing; }, null, { timeout: 300000 });
}
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
/* THE CHAPTER'S OWN GAME */
await p.evaluate(() => { window.__rr = null; window.__enc.stage.setPhase('tug'); });
await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !!d && d.kind === 'rhythm' && d.briefing; }, null, { timeout: 600000, polling: 300 });
await frames(4); await p.waitForTimeout(1500);
await pic('brief');
await tapStart();
await untilRc(3.2); await pic('bars');
const nx = (await evd()).next[0];
say('next bar', JSON.stringify(nx));
await untilRc(nx[1] - 0.04); await down(nx[0], 61);
await untilRc(nx[1] + 0.25); await pic('held');
await untilRc(nx[2] - 0.04); await up(nx[0], 61);
await untilRc(nx[2] + 0.15); await pic('letgo');
await untilRc(16); await pic('16s');
const R1 = await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !d || d.kind !== 'rhythm'; }, null, { timeout: 600000, polling: 300 }).then(() => p.evaluate(() => window.__enc.stage.info().story));
say('the chapter game ended; story', JSON.stringify(R1));
/* THE LATER STRETCH (the engine's game on the chapter's numbers, nothing to lose) */
await p.evaluate(() => { window.__enc.kit.abortEvent && window.__enc.kit.abortEvent(); });
await p.waitForFunction(() => window.__enc.getState() === 'cine' || window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
if (await p.evaluate(() => window.__enc.getState() === 'cine')) { await p.evaluate(() => { const s = document.getElementById('cineSkip'); if (s) s.click(); }); }
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 900000, polling: 300 });
await p.evaluate(() => { window.__enc.kit.event({ kind: 'rhythm', label: 'PULL IT OUT', brief: 'The later stretch.', bpm: 120.02, beat0: 0.4791, first: 3.48, len: 92, seed: 52,
  fall0: 2, fall1: 0.95, missCost: 0, cost: 0, at: { sx: 0.5, sy: 0.3 }, secs: 200, catchWin: 1.0 }); });
await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !!d && d.kind === 'rhythm' && d.briefing; }, null, { timeout: 600000, polling: 300 });
await tapStart();
await untilRc(45); await pic('45s');
/* (R25/R26's look held: on this slow box a press on the chapter's own window often lands a frame late; here the window is
   a second, so the next streak is surely caught and photographed burning into its circle, then let go) */
{ const nx2 = (await evd()).next[0]; if (nx2) { await untilRc(nx2[1] - 0.05); await down(nx2[0], 71); await untilRc(Math.min(nx2[2] - 0.1, nx2[1] + 0.3)); await pic('held-burning'); await untilRc(nx2[2]); await up(nx2[0], 71); await untilRc(nx2[2] + 0.12); await pic('letgo-ripple'); } }
await untilRc(80); await pic('80s');
await p.evaluate(() => window.__enc.kit.abortEvent());
say('page errors', errs.length, errs.slice(0, 5).join(' | '));
await b.close();
process.exit(errs.length ? 1 : 0);
