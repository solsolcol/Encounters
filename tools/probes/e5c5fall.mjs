/* e5c5fall.mjs (v33.0, R52 and R57 of the finale) · HER FALL AND THE MIRROR'S ONE TAKE, PHOTOGRAPHED: a save of the game's own
   making in her room with the three looks done (the mirror's film begins 1.2 s later, as a player's does), then the film held
   at named moments of its clock (MR: z_tail.js MR55; MB: the second film's clock) and photographed; at the trip (the quick
   moment, the film's clock slowed under it) it is shot as it runs, never held, and CAUGHT=1 presses inside the ring (a tap on
   a phone, a click on a desktop) where its absence lets the ring close: the two endings of the fall.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [PHONE=1] [CAUGHT=1] [LEDGER=H,P] [DPR=2] OUT=<dir> node tools/probes/e5c5fall.mjs
   AT (film one, by its clock's fields): default 0.3, ch55m7+1, zv55m5+0.6, b1+0.2, b3+0.4, ch55m5+1, back+0.4, trip-0.05.
   RING (shot while the ring is open, seconds of the wall after it opens): default 0.3,0.9,1.4. AFTER (film one after the
   answer, by its clock): trip+0.9,trip+1.5,trip+2.2,end-0.1. AT2 (film two): 0.2,1.0,rhythm+0.8,rhythm+2,face+1.2.
   (HEAD=1 also logs her head and the lens at each picture) */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const PHONE = !!process.env.PHONE, CAUGHT = !!process.env.CAUGHT, LEDGER = process.env.LEDGER || '';
const DPR = +(process.env.DPR || (PHONE ? 2 : 1)), OUT = process.env.OUT || '/tmp/e5c5fall'; fs.mkdirSync(OUT, { recursive: true });
const AT = (process.env.AT || '0.3,1.2,ch55m7+1,zv55m5+0.6,b1+0.2,b3+0.4,ch55m1+0.6,ch55m5+1,zv55m3+0.4,back+0.4,back+0.9').split(',');
const RING = (process.env.RING || '0.3,0.9,1.4').split(',').map(Number);
const AFTER = (process.env.AFTER || 'trip+0.9,trip+1.5,trip+2.2,end-0.1').split(',');
const AT2 = (process.env.AT2 || '0.2,1.0,rhythm+0.8,rhythm+2,face+1.2').split(',');
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const tag = (PHONE ? 'p' : 'd') + (CAUGHT ? 'c' : 'm');
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: DPR, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: DPR });
const p = await ctx.newPage();
let errs = 0;
p.on('pageerror', (e) => { errs++; log('PAGE ERROR', String(e).slice(0, 300)); });
p.on('console', (m) => { if (m.type() === 'error' || /e5c5/.test(m.text())) log('console', m.type(), m.text().slice(0, 240)); });
const boot = async () => { await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); };
const tapEl = async (id) => { await p.waitForFunction((id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return !!r && r.width > 0; }, id, { timeout: 300000, polling: 300 });
  const r = await p.evaluate((id) => { const q = document.getElementById(id).getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, id);
  if (PHONE) await p.touchscreen.tap(r.x, r.y); else await p.mouse.click(r.x, r.y); };
await boot(); await p.evaluate(() => window.__enc.clearCheckpoint()); await boot();
await tapEl('startBtn'); await toPlay(p, 1500000);
await p.evaluate(() => window.__enc.saveCheckpoint && window.__enc.saveCheckpoint());
const base = (await p.evaluate(() => window.__enc.loadCheckpoint())) || {};
const save = JSON.parse(JSON.stringify(base)); save.ch = 'e5c5'; save.phase = 'hers:s,t,w' + (LEDGER ? ',' + LEDGER : '');
await p.addInitScript((s) => { try { if (!sessionStorage.getItem('fallSave')) { sessionStorage.setItem('fallSave', '1'); localStorage.setItem('mz.encounters.checkpoint', s); } } catch {} }, JSON.stringify(save));
await boot(); await tapEl('startBtn');
await p.waitForFunction(() => { const E = window.__enc; return E.getState() === 'cine' && E.stage.films.MR && E.stage.films.state().film === 'mirror'; }, null, { timeout: 1500000, polling: 200 });
const T = await p.evaluate(() => JSON.parse(JSON.stringify(window.__enc.stage.films.MR)));
log('mirror clock', JSON.stringify(Object.fromEntries(Object.entries(T).map(([k, v]) => [k, +(+v).toFixed(2)]))));
const momentOf = (a, TT) => { const m = /^([a-zA-Z_][a-zA-Z0-9_]*)?([+-][0-9.]+)?$/.exec(a.trim()); if (!m) return null;
  const b0 = m[1] ? TT[m[1]] : 0; if (m[1] && !Number.isFinite(b0)) return null; return (b0 || 0) + (m[2] ? +m[2] : 0) + (!m[1] && !m[2] ? +a : 0); };
let n = 0;
const shoot = async (name) => {
  const f = `${OUT}/${tag}-${String(++n).padStart(2, '0')}-${name.replace(/[^a-z0-9+.-]/gi, '_')}.png`;
  await p.screenshot({ path: f, timeout: 300000 });
  const st = await p.evaluate(() => { const E = window.__enc, S = E.stage, P = S.dbg && S.dbg.cast && S.dbg.cast.cheryl; let head = null;
    if (P && P.ready && P.head) { P.group.updateWorldMatrix(true, true); const v = new S.dbg.THREE.Vector3(); P.head.getWorldPosition(v); head = [v.x, v.y, v.z].map(q => +q.toFixed(2)); }
    return { t: E.getState() === 'cine' ? +E.cine.t().toFixed(2) : null, film: S.films.state().film, shot: S.films.shot(), take: P ? P.cur || null : null, head, cam: S.dbg.cam ? S.dbg.cam().map(q => +(+q).toFixed(2)) : null }; }).catch(() => null);
  log('shot', name, JSON.stringify(st), f.split('/').pop()); };
const holdAt = async (t, name) => {
  const ok = await p.waitForFunction((t) => { const E = window.__enc; return E.getState() !== 'cine' || E.cine.t() >= t; }, t, { polling: 'raf', timeout: 900000 }).then(() => true).catch(() => false);
  if (!ok) { log('did not reach', name); return false; }
  const live = await p.evaluate(() => { const E = window.__enc; if (E.getState() !== 'cine') return false; E.cine.seek(E.cine.t()); return true; });
  if (!live) { log('the film ended before', name); return false; }
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  await shoot(name);
  /* (never resumed over a moment that opened while it was held: resume() would un-pause the film the moment had paused) */
  await p.evaluate(() => { const E = window.__enc; if (!(E.kit.eventActive && E.kit.eventActive())) E.cine.resume(); }); return true; };
const pre = AT.map(a => [a, momentOf(a, T)]).filter(q => q[1] != null).sort((x, y) => x[1] - y[1]);
for (const [a, t] of pre) if (t < T.trip - 0.6) await holdAt(t, a);
/* the trip: the ring opens; shot as it runs */
const ringOk = await p.waitForFunction(() => { const E = window.__enc; return E.kit.eventActive && E.kit.eventActive(); }, null, { polling: 50, timeout: 600000 }).then(() => true).catch(() => false);
log('ring', ringOk ? 'open' : 'never opened');
/* (a first sitting: the moment is taught first, its instructions with START over a film standing still: shot, then START) */
const briefUp = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return !!(d && d.briefing); });
if (briefUp) { await shoot('brief');
  const bt = await p.evaluate(() => { const r = document.getElementById('evBtn').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; });
  if (PHONE) await p.touchscreen.tap(bt.x, bt.y); else await p.mouse.click(bt.x, bt.y); log('START pressed');
  await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !d || !d.briefing; }, null, { polling: 50, timeout: 60000 }).catch(() => {}); }
const r0 = Date.now();
let pressed = false;
/* (CAUGHT: the press first, 0.45 s into the ring, before any picture: a picture takes seconds here and the ring closes in 1.5) */
if (CAUGHT) { while ((Date.now() - r0) / 1000 < 0.45) await new Promise(r => setTimeout(r, 20));
  if (PHONE) await p.touchscreen.tap(195, 600); else await p.mouse.click(640, 640); pressed = true; log('pressed', ((Date.now() - r0) / 1000).toFixed(2)); }
/* (DIAG=1: the film's clock and the moment's state every tenth of a second for six seconds, no pictures taken, so nothing the
   probe does slows the page) */
if (process.env.DIAG) { for (let i = 0; i < 60; i++) { log('diag', JSON.stringify(await p.evaluate(() => { const E = window.__enc, c = E.cine;
    return { st: E.getState(), t: c && c.t ? +c.t().toFixed(3) : null, ev: !!(E.kit.eventActive && E.kit.eventActive()), film: E.stage.films.state().film,
             brief: !!document.querySelector('#evPanel.show, #evBrief.show, .evBrief.show'), F: E.stage.films.FALL55 }; })));
    await new Promise(r => setTimeout(r, 100)); } }
for (const w of RING) {
  while ((Date.now() - r0) / 1000 < w) {
    if (CAUGHT && !pressed && (Date.now() - r0) / 1000 >= 0.45) { pressed = true;
      if (PHONE) await p.touchscreen.tap(195, 600); else await p.mouse.click(640, 520); log('pressed', ((Date.now() - r0) / 1000).toFixed(2)); }
    await new Promise(r => setTimeout(r, 30)); }
  await shoot('ring+' + w);
}
if (CAUGHT && !pressed) { if (PHONE) await p.touchscreen.tap(195, 600); else await p.mouse.click(640, 520); log('pressed late'); }
await p.waitForFunction(() => { const E = window.__enc; return !(E.kit.eventActive && E.kit.eventActive()); }, null, { polling: 100, timeout: 120000 }).catch(() => {});
log('answer', JSON.stringify(await p.evaluate(() => { const F = window.__enc.stage.films.FALL55; return F ? { res: F.res, at: F.at, thud: F.thud } : null; })));
for (const a of AFTER) { const t = momentOf(a, T); if (t != null) await holdAt(t, a); }
/* the second film */
const okB = await p.waitForFunction(() => { const E = window.__enc; return E.getState() === 'cine' && E.stage.films.state().film === 'mirrorB' && E.stage.films.MB; }, null, { polling: 'raf', timeout: 600000 }).then(() => true).catch(() => false);
if (okB) { const TB = await p.evaluate(() => JSON.parse(JSON.stringify(window.__enc.stage.films.MB)));
  log('mirrorB clock', JSON.stringify(Object.fromEntries(Object.entries(TB).map(([k, v]) => [k, +(+v).toFixed(2)]))));
  for (const a of AT2) { const t = momentOf(a, TB); if (t != null) await holdAt(t, 'B:' + a); } }
else log('mirrorB never began');
log('ERRORS', errs); await b.close(); process.exit(errs ? 1 : 0);
