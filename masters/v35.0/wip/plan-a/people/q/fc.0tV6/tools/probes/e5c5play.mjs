/* e5c5play.mjs (v33.0, R125, 23 Dec 2026) · THE PLAY'S FAIRNESS, BY REAL INPUT: what the comprehensive debug's reader of the play found and mended by code
   (docs/V33.0-E5C5-CODEREVIEW.md, P), done again on the built game as a player does it, on one page, each case written as it comes. A desktop (real keys and
   clicks, 1,280 x 800) by default; PHONE=1 a phone (real touches, 390 x 844).
     step    the question stepped back from, his look turned right away from it: the badge is up, and E (a tap) opens it again; then stepped back and opened by a click
     solid   Cheryl walked into in her own room with W held: he stops before her, and her three things are all still within his reach
     marks   her room's three marks while he stands in the corridor (they lead him back) and none of the three behind the shared wall offered from his own room
     vision  her glass, then her make-up bag, looked at in Spirit Vision: Cheryl stands where she stood when each is over
     skip    a finished chapter's ending skipped seconds in: nothing charged, no sound left on, the best night on record untouched
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [PHONE=1] [ONLY=step,solid] OUT=<dir> node tools/probes/e5c5play.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const PHONE = process.env.PHONE === '1', OUT = process.env.OUT || '/tmp/e5c5play', ONLY = (process.env.ONLY || '').split(',').filter(Boolean); fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(), errs = [], res = {}; const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a), sleep = (ms) => new Promise(r => setTimeout(r, ms));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message)); p.on('console', m => { if (m.type() === 'error' || /threw|e5c5:/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const ok = (k, v, d) => { res[k] = !!v; log(v ? 'ok  ' : 'FAIL', k, d === undefined ? '' : JSON.stringify(d).slice(0, 500)); fs.writeFileSync(OUT + '/play.json', JSON.stringify({ res, errs }, null, 1)); };
const wants = (k) => !ONLY.length || ONLY.includes(k);
/* (a finished chapter: the ending's films may be skipped; the best night on record kept to be read back) */
await p.addInitScript(() => { try { const k = 'mz.encounters.progress', s = JSON.parse(localStorage.getItem(k) || '{}') || {}; s.reached = 'e5c5'; s.sealed = Object.assign({}, s.sealed, { e5c5: { rank: 'S', score: 1 } }); localStorage.setItem(k, JSON.stringify(s)); if (!localStorage.getItem('mz.e5c5.nightBest')) localStorage.setItem('mz.e5c5.nightBest', 'A'); } catch { /* */ } });
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click()); await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 400 });
const st = () => p.evaluate(() => { const E = window.__enc, i = E.stage.info(), s = i.story; return { st: E.getState(), phase: s.phase, busy: s.busy, q: i.queued, ev: !!(E.kit.eventActive && E.kit.eventActive()) }; });
const to = async (ph, want = ['play', 'decide']) => { await p.evaluate((ph) => { const E = window.__enc; if (E.kit.eventActive && E.kit.eventActive()) E.kit.abortEvent(); E.stage.applyPhase(ph); }, ph);
  await p.waitForFunction((want) => { const E = window.__enc; if (E.kit.eventActive && E.kit.eventActive()) E.kit.abortEvent(); const i = E.stage.info(); return want.includes(E.getState()) && !i.queued && !i.pending; }, want, { timeout: 600000, polling: 300 }); await sleep(1500); };
const box = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel), r = e && e.getBoundingClientRect(), c = e && getComputedStyle(e); return r && r.width > 0 && c.visibility !== 'hidden' && c.display !== 'none' && +c.opacity > 0.05 && !e.classList.contains('hide') ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, sel);
const press = async (x, y) => { if (PHONE) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); };
const until = (fn, arg, ms = 60000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 150 }).then(() => true, () => false);
const place = (x, z, ry, px = 0) => p.evaluate(([x, z, ry, px]) => { const E = window.__enc; E.yaw.position.x = x; E.yaw.position.z = z; E.yaw.rotation.y = ry; E.pitch.rotation.x = px; }, [x, z, ry, px]);
const her = () => p.evaluate(() => { const P = window.__enc.stage.dbg.cast.cheryl; return { x: P.group.position.x, z: P.group.position.z, vis: P.group.visible && !P.hidden }; });
const spots = () => p.evaluate(() => Object.fromEntries(window.__enc.stage.hotspots.map(h => [h.id, !!(h.enabled ? h.enabled() : true)])));
const run = async (name, fn) => { if (!wants(name)) return; try { await fn(); } catch (e) { ok(name, false, 'threw ' + String(e).slice(0, 300)); } };

await run('solid', async () => {
  await to('hers:P', ['play']); const h0 = await her();
  /* (walked up to from the open floor before the window, not from where her bed stands: put inside its solid he could not take a step) */
  const F = await p.evaluate((h) => { const R = window.__enc.stage.dbg.rooms.r916, z = R.Z(3.1); return { x: h.x, z, ry: Math.atan2(0, -(h.z - z)) }; }, h0); await place(F.x, F.z, F.ry); await sleep(400);
  /* (24 Dec 2026: it walked nine seconds by the wall clock, and on a slow box was still a metre and a half from her: he walks until he has stood still for twenty drawn frames near her, or five minutes) */
  /* (24 Dec 2026: on a phone nothing walked him at all: a thumb holds the stick up, by the browser's own touches, as a player's does) */
  let least = 9, still = 0; const t1 = Date.now(), cdp = PHONE ? await p.context().newCDPSession(p) : null, th = (type, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: 90, y, id: 3 }] });
  if (!PHONE) await p.keyboard.down('w'); else { await th('touchStart', 640); for (let i = 1; i <= 6; i++) await th('touchMove', 640 - i * 12); }
  while (Date.now() - t1 < 300000 && still < 20) { const d = await p.evaluate(() => new Promise(r => requestAnimationFrame(() => { const E = window.__enc, P = E.stage.dbg.cast.cheryl.group.position; r(Math.hypot(E.yaw.position.x - P.x, E.yaw.position.z - P.z)); }))); still = d < least - 0.002 ? 0 : still + 1; least = Math.min(least, d); }
  if (!PHONE) await p.keyboard.up('w'); else await th('touchEnd'); const s = await spots(); ok('solid', least > 0.3 && least < 0.8 && s.hCase && s.hTable && s.hWindow, { least: +least.toFixed(2), hCase: s.hCase, hTable: s.hTable, hWindow: s.hWindow }); });
await run('marks', async () => {
  await to('hers:P', ['play']); const R = await p.evaluate(() => { const q = (r) => { const R = window.__enc.stage.dbg.rooms[r]; return { x: R.X(-0.8), z: (R.Z(0) + R.Z(R.W)) / 2, xi: R.X(4.6), za: R.Z(0), zb: R.Z(R.W) }; }; return { a: q('r914'), b: q('r916') }; });
  await place(R.b.x, R.b.z, -Math.PI / 2); await sleep(500); const cor = await spots(); const wall = Math.abs(R.a.za - R.b.za) < Math.abs(R.a.zb - R.b.za) ? R.a.za : R.a.zb;
  await place(R.a.xi, wall + Math.sign((R.a.za + R.a.zb) / 2 - wall) * 0.6, 0); await sleep(500); const his = await spots();
  ok('marks', cor.hCase && cor.hTable && cor.hWindow && !his.hTable && his.hCase && his.hWindow, { corridor: cor, his }); });
await run('vision', async () => {
  await to('hers:P', ['play']); const h0 = await her(), out = [];
  for (const id of ['g2', 'g3']) { for (let k = 0; k < 2; k++) { if (PHONE) { const e = await box('.visionBtn'); await press(e.x, e.y); } else await p.keyboard.press('v'); await sleep(1800); if (await p.evaluate(() => { const v = window.__enc.kit.vision(); return !!(v && v.on); })) break; }
    const on = await until((id) => { const h = window.__enc.stage.hotspots.find(h => h.id === id); return h && h.enabled(); }, id, 60000); await p.evaluate((id) => window.__enc.stage.hotspots.find(h => h.id === id).onInteract(), id);
    const film = await until(() => window.__enc.getState() === 'cine', null, 60000); await until(() => window.__enc.getState() === 'play', null, 900000); await sleep(600); const h = await her(); out.push({ id, on, film, vis: h.vis, off: +Math.hypot(h.x - h0.x, h.z - h0.z).toFixed(3) }); await p.screenshot({ path: OUT + '/after-' + id + '.png' }); }
  ok('vision', out.every(o => o.on && o.film && o.vis && o.off < 0.05), out); });
/* (the question's cases after her room's: the question roots him where he stands, and a jump back from it, which play never makes, kept the root) */
await run('step', async () => {
  await to('ask:H,P', ['decide']); const back = await box('#stepBack'); await press(back.x, back.y); const up = await until(() => window.__enc.getState() === 'play', null, 20000); await sleep(600);
  await p.evaluate(() => { const E = window.__enc; E.yaw.rotation.y += Math.PI; E.pitch.rotation.x = 0.2; }); await sleep(900);
  const badge = await box('#interact'); await p.screenshot({ path: OUT + '/step.png' });
  if (PHONE) { if (badge) await press(badge.x, badge.y); } else await p.keyboard.press('e');
  const again = await until(() => window.__enc.getState() === 'decide', null, 20000);
  let click = null; if (!PHONE && again) { await sleep(1200); const c = await box('#stepBack'); await press(c.x, c.y); await until(() => window.__enc.getState() === 'play', null, 20000); await sleep(500);
    await p.evaluate(() => { window.__enc.yaw.rotation.y += 2.2; }); await sleep(500); await p.mouse.click(640, 420); await sleep(700); if (await p.evaluate(() => window.__enc.getState()) === 'play') await p.mouse.click(640, 420); click = await until(() => window.__enc.getState() === 'decide', null, 15000); }
  /* (under the pointer's lock a click has no cursor and takes the lock alone: E is the way in, as the badge says, in every chapter. Asked only where the pointer is free) */
  const locked = await p.evaluate(() => !!document.pointerLockElement); ok('step', up && !!badge && again && (locked || click !== false), { up, badge: !!badge, again, click, locked }); });
await run('skip', async () => {
  await to('ask:H,P,3', ['decide']); const s0 = await p.evaluate(() => ({ s: window.__enc.kit.stat('sanity'), best: localStorage.getItem('mz.e5c5.nightBest') }));
  const C = await p.evaluate(() => { const r = document.querySelector('#choices button, .choice').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); await press(C.x, C.y);
  await until(() => window.__enc.getState() === 'cine', null, 60000); const can = await until(() => { const e = document.getElementById('cineSkip'), r = e && e.getBoundingClientRect(); return r && r.width > 0 && !e.classList.contains('hide'); }, null, 600000); await p.evaluate(() => window.__enc.sndAsked(true));
  const e = await box('#cineSkip'); if (e) await press(e.x, e.y); const over = await until(() => !['cine', 'play', 'decide'].includes(window.__enc.getState()), null, 300000); await sleep(1500);
  const s1 = await p.evaluate(() => ({ s: window.__enc.kit.stat('sanity'), best: localStorage.getItem('mz.e5c5.nightBest'), asked: window.__enc.sndAsked().map(q => q[0]) })); await p.screenshot({ path: OUT + '/skip.png' });
  ok('skip', can && over && s1.best === s0.best && s1.asked.filter(n => /^u55(cknock|crack|shake|glass)/.test(n)).length === 0, { can, over, s0, s1: { s: s1.s, best: s1.best, asked: s1.asked.slice(0, 14) } }); });
ok('page errors', !errs.length, errs.slice(0, 4)); await b.close(); const bad = Object.keys(res).filter(k => !res[k]); console.log(bad.length ? 'NOT PASSED ' + bad.join(', ') : 'ALL PASSED'); process.exit(bad.length ? 1 : 0);
