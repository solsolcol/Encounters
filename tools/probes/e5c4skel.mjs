/* STALE SINCE 15 Dec 2026 (the tracker's M6b.6): its way-back section drove the chapter's FIRST game (KEEP THEM WALKING:
   stage.dbg.G, the 'settle' hotspot), which was taken out when the rails' game replaced it. The walk in and the films it
   drives are as they were. To be written again for the whole chapter at M9 (in, fence, the rails, the turn, the tree, the
   question, each ending): until then e5c4bot.mjs plays the way back and e5c4boss.mjs the tree. */
/* e5c4skel.mjs (v32.0, M1) episode 5 chapter 4 pressed through from the title to one ending's card (END=A..D): the opening
   photographed and skipped; the walk in by setting where he stands a few metres at a time down the road (a shortcut: PLAY's
   probes drive the real input), the first heavy place's instructions by a real START, BLOW by its key while turned to each
   heavy place; THE FENCE's film; the walk back to lamp B; KEEP THEM WALKING by a real START, each lapse settled by its own
   press (MISS=n leaves the first n to be noticed; MISS=4 loses the run and takes Retry); THE TURN's film (not skippable the
   first time: waited); the decision's answer clicked (JUMP=turn goes straight to the question by the chapter's own
   setPhase, for the other three endings); pictures of each place into OUT (a desktop's 1280 x 800, or PHONE=1 a
   phone's 390 x 844 at two pixels a point); every page error counted.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium END=A OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4skel.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4skel'; fs.mkdirSync(OUT, { recursive: true });
const K = process.env.END || 'A', PHONE = !!process.env.PHONE, MISS = +(process.env.MISS || 0), UPTO = process.env.UPTO || '', JUMP = process.env.JUMP || '';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c4/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const shot = async (n) => { await p.screenshot({ path: OUT + '/' + n + '.png' }); log('shot', n); };
const info = () => p.evaluate(() => { const S = window.__enc.stage; return { st: window.__enc.getState(), ...S.info().story }; });
const done = async (why) => { log(why, JSON.stringify(await info().catch(() => ({})))); console.log('ERRORS', errs.length); for (const e of errs.slice(0, 40)) console.log(' ', e); await b.close(); process.exit(errs.length ? 1 : 0); };
/* he is stood at s (d metres to the right of the footway's middle), looking along the road (`out`: back toward the village) */
const stand = (s, d = 0, out = false) => p.evaluate(([s, d, out]) => { const E = window.__enc, P = E.stage.plan, q = P.roadPos(s, d);
  E.yaw.position.set(q[0], 1.62, q[1]); E.yaw.rotation.y = out ? P.yawOut(s) : P.yawIn(s); }, [s, d, out]);
const start = async () => { await p.waitForFunction(() => { const e = document.getElementById('event'); return e && !e.classList.contains('hide'); }, null, { timeout: 300000, polling: 300 });
  await sleep(1200);
  const r = await p.evaluate(() => { const q = document.getElementById('evBtn').getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; });
  if (PHONE) await p.touchscreen.tap(r.x, r.y); else await p.mouse.click(r.x, r.y); };

await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
/* the opening: pictures of it as it plays, then skipped */
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 600000, polling: 300 }).catch(() => {});
await sleep(8000); await shot('open-a');
await sleep(8000); await shot('open-b');
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
log('play', JSON.stringify(await info()));
await sleep(2500); await shot('in-start');
if (UPTO === 'start') await done('stopped at the start');
if (JUMP === 'turn') await p.evaluate(() => window.__enc.stage.setPhase('turn'));
if (!JUMP) {

/* THE WALK IN: a few metres at a time; the amulet put on through the kit's own verb (the bag's window is PLAY's probe) */
await p.waitForFunction(() => window.__enc.stage.dbg.IN.asked, null, { timeout: 600000, polling: 400 });
await p.evaluate(() => { const k = window.__enc.kit || (window.__enc.stage && window.__enc.stage.kit); if (k && k.equip && !k.equipped('amulet')) k.equip('amulet'); });
log('asked', JSON.stringify(await info()));
const RS = await p.evaluate(() => window.__enc.stage.plan.RS);
let s = RS.spawn, briefed = false, shots = new Set();
while (s < RS.hill + 4) {
  s += 3; await stand(s); await sleep(900);
  const I = await info(); if (I.phase !== 'in' || I.st === 'cine') break;
  if (!briefed && await p.evaluate(() => { const e = document.getElementById('event'); return !!e && !e.classList.contains('hide'); })) { await shot('clear-brief'); await start(); briefed = true; await sleep(1500); }
  /* a heavy place within reach: turn to it and BLOW */
  const H = await p.evaluate(() => { const E = window.__enc, D = E.stage.dbg, h = D.IN.hv.filter(h => h.st < 2).map(h => ({ h, d: Math.hypot(h.x - E.yaw.position.x, h.z - E.yaw.position.z) })).sort((a, b) => a.d - b.d)[0];
    if (!h || h.d > 6.5 || !D.IN.btn) return null; E.yaw.rotation.y = Math.atan2(-(h.h.x - E.yaw.position.x), -(h.h.z - E.yaw.position.z)); return { i: h.h.i, d: +h.d.toFixed(1) }; });
  if (H) { await sleep(500); if (!shots.has('blow')) { shots.add('blow'); await shot('blow-ready'); } await p.keyboard.press('Space'); await sleep(1200); log('blew at', JSON.stringify(H), JSON.stringify((await info()).walkIn)); }
  for (const [nm, at] of [['road', 60], ['bus', RS.bus - 4], ['tree', RS.limb[0] - 6], ['under', RS.tree - 2], ['bend', RS.bend + 6]]) if (s >= at && !shots.has(nm)) { shots.add(nm); await shot('in-' + nm); }
}
log('walk in done', JSON.stringify(await info()));
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 120000, polling: 200 }).catch(() => log('no fence film'));
await sleep(5000); await shot('fence-a'); await sleep(7000); await shot('fence-b');
await toPlay(p, 900000);
await p.waitForFunction(() => window.__enc.stage.info().phase === 'fence' && window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
await sleep(1500); await shot('fence-play'); log('fence', JSON.stringify(await info()));
if (UPTO === 'fence') await done('stopped after the fence');

/* THE WALK BACK to lamp B, then the game */
s = RS.stair - 5;
while (s > RS.lampB - 0.5) { s -= 3; await stand(Math.max(s, RS.lampB - 0.5), 0, true); await sleep(900); if ((await info()).phase !== 'fence') break; }
await shot('back-brief'); await start(); await sleep(1500);
await p.waitForFunction(() => window.__enc.stage.dbg.G.on, null, { timeout: 300000, polling: 300 });
log('game on', JSON.stringify((await info()).game)); await shot('back-a');
let missed = 0, lost = false; s = RS.lampB; const t1 = Date.now();
while (Date.now() - t1 < 900000) {
  const I = await info();
  if (I.st === 'cine' && I.phase === 'turn') break;
  if (I.st !== 'play') { if (/lose|faint|retry|card/.test(I.st) || I.game.down) { lost = true; break; } await sleep(700); continue; }
  if (I.game.cur) {
    if (missed < MISS) { if (!shots.has('lapse')) { shots.add('lapse'); await shot('back-lapse'); } await sleep(1500); if (!(await info()).game.cur) missed++; continue; }
    await sleep(800);
    const ok = await p.evaluate(() => { const h = window.__enc.stage.hotspots.find(h => h.id === 'settle'); return h && h.enabled() ? h.onInteract() : null; });
    log('settled', ok, JSON.stringify((await info()).game)); await sleep(1500); continue;
  }
  if (I.game.ended) { await sleep(1000); continue; }
  s -= 1.2; await stand(Math.max(s, RS.lampA - 0.8), 0, true); await sleep(1100);
  if (s < RS.tree && !shots.has('mid')) { shots.add('mid'); await shot('back-mid'); }
}
log(lost ? 'LOST' : 'through', JSON.stringify((await info()).game));
if (lost) { await sleep(4000); await shot('lost'); await done('the run was lost (MISS=' + MISS + ')'); }
await sleep(3000); await shot('turn-a'); await sleep(5000); await shot('turn-b');
}
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 600000, polling: 300 });
await sleep(1500); await shot('decide');
log('decide:', await p.evaluate(() => document.getElementById('decide').innerText.replace(/\s+/g, ' ').slice(0, 500)));
if (UPTO === 'decide') await done('stopped at the question');
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
if (PHONE) await p.touchscreen.tap(bt.x, bt.y); else await p.mouse.click(bt.x, bt.y);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 120000, polling: 300 }).catch(() => log('no ending film'));
for (const n of ['end-a', 'end-b', 'end-c', 'end-d', 'end-e']) { await sleep(14000); if (await p.evaluate(() => window.__enc.getState()) !== 'cine') break; await shot(n); }
await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 900000, polling: 500 }).catch(() => {});
await sleep(2500); await shot('card');
await done('end');
