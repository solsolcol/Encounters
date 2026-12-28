/* e5c5whole.mjs (v33.0, R125's debug, 23 Dec 2026) · THE WHOLE NIGHT, ONE SITTING, BY REAL PRESSES: from the title to an ending's card with no save put in, no phase set and no film sought. Made of e5c5skel.mjs (the way
   to the question) and e5c5exch.mjs (the exchange played tap by tap), because each alone starts where a player never does: a probe that began at the question found the Thevada's eleven lines decoded (a Continue warms
   them) and passed them for five days, while in every normal sitting they were silent. So here, at every moment, what is ASKED FOR is read with whether it could be HEARD (E.sndHas):
     - each of the voice's takes as the stage is asked to say it; every line of play as it begins; every cue of every film (window.__sndMiss: asked for and not decoded);
     - Cheryl there in her room before, in and after each vision; the quick moment's answer DRAWN; each ending's music alive at the black; the card's bed up;
     - each quick moment's ring and words whole on the page; a press in time counted by the game itself (the mirror caught);
   Passes (exit 0) only with no page error, every real press taken, nothing asked for in silence.
   (DPR=1 VIRT=50 plays the exchange in about a quarter of an hour on this box; at two pixels a point, an hour.)
   WHAT A PHONE PAYS FOR THE NIGHT (H-SPEED, 25 Dec 2026): METER=10 [SLOW=4] [OPEN=whole] [NOSHOT=1], on the card: every ten seconds a line in OUT/night.jsonl (tools/gpu/q/held.js: the frame's own time, the card's, megabytes of pictures, targets and shapes, programs, the page's memory), and at the
   card every picture and shape still held, with what drew it first and last (OUT/held.json; read by tools/gpu/q/held.py). SLOW: the page's processor so many times slower. OPEN=whole: the opening to its end, not skipped.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium END=A CH1=0 CH2=1 G=1 PHONE=1 [DPR=1] VIRT=50 [MISS=...] [SLOWCHANGE=30] OUT=<dir> sh tools/bslot.sh node tools/probes/e5c5whole.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c5whole'; fs.mkdirSync(OUT, { recursive: true });
const K = process.env.END || 'A', PHONE = !!process.env.PHONE, CH1 = process.env.CH1 || '1', CH2 = process.env.CH2 || '0', G = !!process.env.G;
const METER = +process.env.METER || 0, b = await chromium.launch(METER ? { ...LAUNCH, args: [...LAUNCH.args, '--enable-webgl-developer-extensions', '--enable-webgl-draft-extensions', '--enable-privileged-webgl-extension', '--enable-precise-memory-info'] } : LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: +process.env.DPR || 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c5/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const shot = async (n) => { if (process.env.NOSHOT) return; try { await p.screenshot({ path: OUT + '/' + n + '.png', timeout: 120000 }); log('shot', n); } catch (e) { log('shot', n, 'NOT TAKEN:', String(e.message).split('\n')[0]); } };      // (24 Dec 2026: a busy machine took over half a minute for one picture and the night's whole play stopped on it: a picture is never the play's own result)
const info = () => p.evaluate(() => { const S = window.__enc.stage; return { st: window.__enc.getState(), ...S.info().story }; });
/* what the night costs, read beside it: never waited on by the play */
let meterOn = false, meterCdp = null; const label = (s) => METER ? p.evaluate((s) => { if (window.__held) window.__held.label = s; }, s).catch(() => {}) : null;
const meterRead = async () => { const r = await p.evaluate(() => { if (window.__enc && window.__enc.renderer) window.__held.hook(); return window.__held.read(); }); const M = Object.fromEntries((await meterCdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value])); r.page = +(M.JSHeapUsedSize / 1048576).toFixed(1); r.pageHeld = +(M.JSHeapTotalSize / 1048576).toFixed(1); r.nodes = M.Nodes; r.listeners = M.JSEventListeners; fs.appendFileSync(OUT + '/night.jsonl', JSON.stringify(r) + '\n'); return r; };
if (METER) { fs.writeFileSync(OUT + '/night.jsonl', ''); await p.addInitScript({ path: 'tools/gpu/q/held.js' }); meterCdp = await ctx.newCDPSession(p); await meterCdp.send('Performance.enable'); if (+process.env.SLOW > 1) await meterCdp.send('Emulation.setCPUThrottlingRate', { rate: +process.env.SLOW });
  meterOn = true; (async () => { while (meterOn) { await sleep(METER * 1000); if (meterOn) await meterRead().catch(() => {}); } })(); }
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 2400000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
/* the opening: pictures of it as it plays, then skipped */
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 600000, polling: 300 }).catch(() => {});
await label('opening'); await sleep(6000); await shot('open-a');
await sleep(8000); await shot('open-b');
await sleep(8000); await shot('open-c');
if (process.env.OPEN === 'whole') await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 1200000, polling: 300 });
await toPlay(p, 900000); await label('his room');
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
log('play', JSON.stringify(await info()));
/* a real press at a point: a tap on a phone, a click on a desktop */
const at = async (x, y) => { if (PHONE) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); };
const box = (sel) => p.evaluate((sel) => { const el = document.querySelector(sel), r = el && el.getBoundingClientRect(); return r && r.width > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, sel);
/* THE NIGHT's card: its briefing up, read, START pressed */
const card = async (name) => {
  await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !!(d && d.briefing); }, null, { timeout: 2400000, polling: 300 });
  await sleep(1200); await shot(name);
  const B = await box('#evBtn'); await at(B.x, B.y); log('START pressed', name);
  await p.waitForFunction(() => !window.__enc.kitDebug().event, null, { timeout: 60000, polling: 200 });
};
/* a choice: its two answers up, photographed, one pressed (or the ring let run out); the moth photographed as it lands */
/* Cheryl as play holds her: her take, its weights, the body level drawn, and how far each upper arm stands out from her
   side (degrees from straight down, in her own frame): a mannequin's A pose reads 25 and more */
const herState = () => p.evaluate(() => {
  const P = window.__enc.stage.dbg.cast.cheryl; if (!P) return null;
  const T = window.__enc.stage.dbg.THREE, out = { cur: P.cur, ready: P.ready, vis: P.group.visible, lv: P.lvNow, filmT: P.filmT, rate: P.rate,
    w: Object.fromEntries(Object.entries(P.w || {}).filter(([k, v]) => v > 0.01).map(([k, v]) => [k, +v.toFixed(2)])), span: P.span ? P.span.name : null };
  P.group.updateMatrixWorld(true);
  const a = new T.Vector3(), b = new T.Vector3(), down = new T.Vector3(0, -1, 0);
  for (const side of ['Left', 'Right']) { let ua = null, fa = null;
    P.group.traverse(o => { if (!o.isBone) return; if (new RegExp(side + 'Arm$').test(o.name) && !/Fore/.test(o.name)) ua = ua || o; if (new RegExp(side + 'ForeArm$').test(o.name)) fa = fa || o; });
    if (ua && fa) { ua.getWorldPosition(a); fa.getWorldPosition(b); out[side] = +(b.sub(a).normalize().angleTo(down) * 180 / Math.PI).toFixed(1); } }
  return out; });
const choose = async (name, how) => {
  await p.waitForFunction(() => { const el = document.getElementById('evPick'); return el && !el.classList.contains('hide'); }, null, { timeout: 2400000, polling: 200 });
  log(name, 'cheryl', JSON.stringify(await herState()));
  await sleep(900); await shot(name);
  log(name, 'cheryl', JSON.stringify(await herState()));
  log(name, await p.evaluate(() => [...document.querySelectorAll('#evPick .pw')].map(w => w.textContent).join(' | ')));
  if (how !== 't') { const B = await box('#evPick .popt.' + (how === '0' ? 'pl' : 'pr')); await at(B.x, B.y); }
  await p.waitForFunction(() => !window.__enc.kitDebug().event, null, { timeout: 60000, polling: 200 });
  await sleep(300); await shot(name + '-moth');
  log(name, 'answered', how, JSON.stringify(await info()));
};
/* Spirit Vision opened by its own button, a glimpse's mark pressed, the glimpse photographed as it plays */
const glimpse = async (id, name) => {
  /* Spirit Vision opened as a player opens it: its button tapped on a phone; V on a desktop (where the mouse is held by the
     game's pointer lock once play is clicked into, so a click goes to the world, not to the button) */
  if (PHONE) { const V = await box('.visionBtn'); if (!V) { log('no Spirit Vision button'); return; } await at(V.x, V.y); }
  else await p.keyboard.press('v');
  /* (at one or two frames a second the click of a tap can come later than the 0.9 s that ties it to its own finger-down, and reads as a second press: opened, then shut. No phone is that slow; asked again once here) */
  await sleep(1800); if (!(await p.evaluate(() => { const v = window.__enc.kit.vision(); return !!(v && v.on); }))) { log('the eye asked again', id); if (PHONE) { const V = await box('.visionBtn'); if (V) await at(V.x, V.y); } else await p.keyboard.press('v'); }
  await p.waitForFunction((id) => { const h = window.__enc.stage.hotspots.find(h => h.id === id); return h && h.enabled(); }, id, { timeout: 60000, polling: 300 }).catch(() => log('glimpse not offered', id));
  const on = await p.evaluate((id) => { const h = window.__enc.stage.hotspots.find(h => h.id === id); return !!(h && h.enabled()); }, id);
  if (!on) { log('glimpse', id, 'not offered'); return; }
  await press(id, 60000);
  await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 60000, polling: 100 }).catch(() => {});
  await sleep(1300); await shot(name);
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 120000, polling: 200 });
};
/* SINCE CP5.1 (18 Dec 2026) an order is pressed as a player presses it: he is stood within reach of the thing, facing it
   (where a walk up to it ends: the walk itself is walktest's), and the thing is TAPPED where it is drawn on a phone (its
   own `hits`, the engine's hotspotTap) or E is pressed on a desktop; the press is read back by the spot going quiet. A
   press that the real input did not take is said (REAL PRESS NOT TAKEN) and then made directly, so the run goes on. */
const fails = [];
const standAt = (id) => p.evaluate((id) => {
  const E = window.__enc, h = E.stage.hotspots.find(h => h.id === id), P = h.pos;
  let dx = E.yaw.position.x - P.x, dz = E.yaw.position.z - P.z; const L = Math.hypot(dx, dz) || 1, R = Math.min(1.1, (h.radius || 2.2) * 0.55);
  if (L > R) { E.yaw.position.x = P.x + dx / L * R; E.yaw.position.z = P.z + dz / L * R; }
  const fx = P.x - E.yaw.position.x, fz = P.z - E.yaw.position.z;
  E.yaw.rotation.y = Math.atan2(-fx, -fz); E.pitch.rotation.x = Math.atan2(P.y - E.yaw.position.y, Math.hypot(fx, fz));
  return { x: +E.yaw.position.x.toFixed(2), z: +E.yaw.position.z.toFixed(2), d: +Math.hypot(fx, fz).toFixed(2) };
}, id);
const spotXY = (id) => p.evaluate((id) => {
  const E = window.__enc, h = E.stage.hotspots.find(h => h.id === id), P = h.pos, c = E.camera; c.updateMatrixWorld();
  const v = new c.position.constructor(P.x, P.y, P.z).project(c);
  return v.z < 1 ? { x: (v.x * 0.5 + 0.5) * innerWidth, y: (-v.y * 0.5 + 0.5) * innerHeight } : null;
}, id);
const quiet = (id) => p.evaluate((id) => { const h = window.__enc.stage.hotspots.find(h => h.id === id); return !h || h.done || !h.enabled() || window.__enc.getState() !== 'play'; }, id);
const press = async (id, t = 300000) => { await p.waitForFunction((id) => { const h = window.__enc.stage.hotspots.find(h => h.id === id); return h && h.enabled(); }, id, { timeout: t, polling: 300 });
  const st = await standAt(id); await sleep(700);
  const offered = await p.evaluate(() => { const el = document.getElementById('interact'); return !!el && !el.classList.contains('hide'); });
  let how = '';
  if (PHONE) { const xy = await spotXY(id); if (xy) { await p.touchscreen.tap(xy.x, xy.y); how = 'tap on the thing'; } }
  else { await p.keyboard.press('e'); how = 'E'; }
  let ok = false; for (let i = 0; i < 20 && !ok; i++) { await sleep(250); ok = await quiet(id); }
  if (!ok && PHONE) { const B = await box('#interact'); if (B) { await at(B.x, B.y); how += ', then the badge'; for (let i = 0; i < 20 && !ok; i++) { await sleep(250); ok = await quiet(id); } } }
  if (!ok) { fails.push(id); log('REAL PRESS NOT TAKEN', id, how); await p.evaluate((id) => window.__enc.stage.hotspots.find(h => h.id === id).onInteract(), id); }
  log('pressed', id, 'by', how, ok ? 'TAKEN' : 'forced', 'badge shown', offered, 'stood', JSON.stringify(st), JSON.stringify(await info())); };

/* ---- WHAT IS ASKED FOR, AND COULD IT BE HEARD: the page's own sound calls are not touched; the engine lists each asking with whether its sample was decoded at that instant (E.sndAsked) */
await p.evaluate(() => { const E = window.__enc; window.__sndMiss = []; window.__sndSeen = {}; window.__qfx = []; window.__her = [];
  const L = E.sndAsked(true); let at = 0;
  const fx = document.getElementById('evQuickFx'); if (fx) new MutationObserver(() => { if (!/^(hit|miss)$/.test(fx.className)) return; const w = fx.querySelector('.qword'), q = w.getBoundingClientRect(); window.__qfx.push([fx.className, w.textContent, w.getClientRects().length > 0 && q.width > 4, Math.round(q.left), Math.round(q.top)]); }).observe(fx, { attributes: true, attributeFilter: ['class'] });
  const tick = () => { for (; at < L.length; at++) { const [n, had, st] = L[at]; window.__sndSeen[n] = (window.__sndSeen[n] || 0) + 1; if (!had) window.__sndMiss.push([n, st]); }
    const S = E.stage, i = S && S.info && S.info(), P = S && S.dbg && S.dbg.cast && S.dbg.cast.cheryl; if (i && P && i.phase === 'hers') { const v = !!(P.group.visible && !P.hidden), k = E.getState() + (v ? '+' : '-'), H = window.__her; if (!H.length || H[H.length - 1][0] !== k) H.push([k, Math.round(performance.now())]); }
    requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
await card('night');
await sleep(1500); await shot('room');
await standAt('rack'); await press('rack');      // (since 25 Dec 2026 the rack is offered once he is past the wardrobe: he is walked there first)
if (G) { await label('glimpse 1'); await glimpse('g1', 'glimpse1'); await label('his room'); }
await press('curtains'); await sleep(2500); await shot('curtains');
await press('switch'); await sleep(2500); await shot('lamps');
/* the banging: he is put by the mirror's left side once it has begun (the first blow, then within a metre) */
await p.waitForFunction(() => { const s = window.__enc.stage.info().story; return s.room && s.room.banging; }, null, { timeout: 2400000, polling: 300 });
await sleep(4000);
await p.evaluate(() => { const E = window.__enc, P = E.stage.plan.SPOT.bang; E.yaw.position.set(P.x - 0.4, 1.62, P.z + 0.7); E.yaw.rotation.y = 0.5; });
await sleep(1500); await shot('mirror914');
await choose('choose1', CH1);
await press('door914', 2400000);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 60000, polling: 200 }).catch(() => {});
await label('the knock'); await sleep(3500); await shot('knock-a');
await choose('choose2', CH2);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 60000, polling: 200 }).catch(() => {});
await sleep(3000); await shot('knock-b');
await p.waitForFunction(() => window.__enc.getState() === 'play' && window.__enc.stage.info().phase === 'hers', null, { timeout: 2400000, polling: 300 });
await label('her room'); await sleep(1500); await shot('hers');
if (G) { await label('glimpse 2'); await glimpse('g2', 'glimpse2'); await label('glimpse 3'); await glimpse('g3', 'glimpse3'); await label('her room'); }
for (const id of ['hCase', 'hTable', 'hWindow']) await press(id, 2400000);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 2400000, polling: 200 }).catch(() => {});
await label('the mirror'); await sleep(4000); await shot('mirror-a');
await sleep(6000); await shot('mirror-b');
/* HER FALL, the night's first quick moment, played as a player plays it (until 23 Dec 2026 this run stood at its START for ever and was read as a slow box): its words up, START pressed, the ring answered by one press
   (MISS `mirror`: let run out), and its ANSWER read as it is DRAWN on the page and photographed twice: "Got it" and "Too late" had never once been seen, builds 152 to 169 (R99) */
{ const missFall = (process.env.MISS || '').split(',').includes('mirror'), fx = () => p.evaluate(() => { const e = document.getElementById('evQuickFx'); if (!e || e.classList.contains('hide')) return null; const c = getComputedStyle(e), w = [...e.querySelectorAll('*')].filter(n => n.children.length === 0 && (n.textContent || '').trim()).map(n => { const r = n.getBoundingClientRect(), k = getComputedStyle(n); return { t: n.textContent.trim(), x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), o: +k.opacity }; }); return { shown: c.display !== 'none' && c.visibility !== 'hidden' && e.getClientRects().length > 0, w, cls: e.className }; });
  let answered = false; for (;;) {
    const r = await p.evaluate(() => { const E = window.__enc, d = E.kitDebug().event; return { st: E.getState(), k: d ? d.kind : null, brief: !!(d && d.briefing), t: d ? d.t : 0 }; });
    if (r.st === 'decide') break;
    if (r.k === 'timed' && r.brief) { await sleep(900); await shot('fall-words'); const B = await box('#evBtn'); if (B) { await at(B.x, B.y); log('START pressed, the fall'); } await sleep(300); continue; }
    if (r.k === 'timed' && !answered && r.t > 0.25) { answered = true; await shot('fall-ring'); if (!missFall) { if (PHONE) await p.touchscreen.tap(195, 520); else await p.keyboard.press('e'); log('QUICK pressed, the fall'); }
      await p.waitForFunction(() => { const e = document.getElementById('evQuickFx'); return !!e && !e.classList.contains('hide'); }, null, { timeout: 120000, polling: 'raf' }).catch(() => {}); const a = await fx(); await shot('fall-answer-1'); const b2 = await fx(); await shot('fall-answer-2');
      log('THE FALL ANSWERED', JSON.stringify(a), '| a picture later', JSON.stringify(b2)); if (!(a && a.shown && a.w.some(q => q.w > 0 && q.h > 0))) fails.push('fall-answer'); }
    await sleep(100); }
}
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 2400000, polling: 300 });
await label('the question'); await sleep(1500); await shot('decide');
log('decide:', await p.evaluate(() => document.getElementById('decide').innerText.replace(/\s+/g, ' ').slice(0, 500)));
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
if (PHONE) await p.touchscreen.tap(bt.x, bt.y); else await p.mouse.click(bt.x, bt.y);
/* ---- the exchange, played (e5c5exch.mjs's own player) */
const VIRT = +process.env.VIRT || 0, REACT = process.env.REACT != null ? +process.env.REACT : (VIRT ? 220 : 0), LEDGER = CH2 === '1' ? 'P' : '', MISS = new Set((process.env.MISS || '').split(',').filter(Boolean)), SLOWCHANGE = +process.env.SLOWCHANGE || 0;
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const cdp = PHONE ? await ctx.newCDPSession(p) : null;
const W = PHONE ? 390 : 1280, H = PHONE ? 844 : 800, FX = Math.round(W * 0.5), FY = Math.round(H * 0.62);
let fingerDown = false;
const down = async () => { if (fingerDown) return; fingerDown = true; if (PHONE) await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: FX, y: FY, id: 1 }] }); else await p.keyboard.down('Space'); };
const move = async (dx) => { if (PHONE) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: FX + dx, y: FY + dx * 0.4, id: 1 }] }); else { await p.mouse.move(FX, FY); await p.mouse.move(FX + dx * 6, FY + dx * 2, { steps: 4 }); } };
const up = async () => { if (!fingerDown) return; fingerDown = false; if (PHONE) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); else await p.keyboard.up('Space'); };
const tapAt = at, tapEl = async (id) => { const B = await box('#' + id); if (B) await at(B.x, B.y); };
/* (CP8.2) THE THEVADA'S VOICE: every take the exchange asks the stage to say (S.tv), with the film's clock as it asks, read
   whether the page is muted or not (a muted page plays nothing, and its voice log would stay empty) */
await p.evaluate(() => { const S = window.__enc.stage; if (!S || !S.tv || S.__tvWrapped) return; const f = S.tv; window.__tvlog = [];
  S.tv = (n, v) => { const X = S.films && S.films.ex, t = X && Number.isFinite(X.lastT) ? +X.lastT.toFixed(2) : null; window.__tvlog.push([n, t, v, window.__enc.sndHas(n)]); return f(n, v); }; S.__tvWrapped = true; });
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 120000, polling: 200 }); await label('ending ' + K);
if (VIRT) { await p.evaluate((STEP) => {
    const realNow = performance.now.bind(performance), realRaf = window.requestAnimationFrame.bind(window);
    window.__virt = realNow(); performance.now = () => window.__virt;
    /* (a touch's own time is read as the clock's now: the engine credits a hold from the finger's time, which must be on
       the same clock as the frames it is credited in) */
    Object.defineProperty(Event.prototype, 'timeStamp', { configurable: true, get() { return window.__virt; } });
    window.requestAnimationFrame = (cb) => realRaf(() => cb(window.__virt));
    const tick = () => { window.__virt += STEP; realRaf(tick); }; realRaf(tick); }, VIRT);
  log('the page clock now steps', VIRT, 'ms a frame; a reaction is', REACT, 'ms'); }
const nowMs = () => VIRT ? p.evaluate(() => performance.now()) : Promise.resolve(Date.now());
const untilMs = (t) => VIRT ? p.waitForFunction((t) => performance.now() >= t, t, { polling: 'raf', timeout: 600000 }) : sleep(Math.max(0, t - Date.now()));
/* the exchange, played */
const read = () => p.evaluate(() => { const E = window.__enc, d = E.kitDebug(), ev = d.event, br = document.getElementById('evBreath'), S = E.stage, F = S.films;
  return { st: E.getState(), kind: ev ? ev.kind : null, started: ev ? ev.started : null, briefing: ev ? ev.briefing : null, down: ev ? ev.down : null,
           ring: br && !br.classList.contains('hide') ? ['live', 'held', 'band', 'near', 'shut'].filter(c => br.classList.contains(c)).join('+') : '',
           sanity: Math.round(E.kit.stat('sanity')), rec: Object.assign({}, F.rec), ex: { on: F.ex.on, press: +F.ex.press.toFixed(2), shake: +F.ex.shake.toFixed(2), crack: F.ex.crack, pose: F.ex.pose, tilt: +F.ex.tilt.toFixed(2) } }; });
/* EVERY QUICK MOMENT'S RING AND ITS WORDS, WHOLE ON THE PAGE: their boxes read on every frame they are up, and the most either is ever past an edge kept (24 Dec 2026: the falling mirror's mark stood at a phone's upper left corner, half its ring off the page) */
await p.evaluate(() => { const L = window.__rings = [], q = document.getElementById('evQuick'), ring = q && q.querySelector('.qring'), word = q && q.querySelector('.qword'); let on = null; if (!ring) return;
  const past = (r) => r.width ? Math.max(0, -r.left, -r.top, r.right - innerWidth, r.bottom - innerHeight) : 0, see = () => { if (q.classList.contains('hide') || document.getElementById('event').classList.contains('hide')) on = null; else { const r = ring.getBoundingClientRect(), w = word.getBoundingClientRect();
    if (r.width) { if (!on) L.push(on = { word: word.textContent.trim(), at: [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)], ring: 0, words: 0, n: 0 }); on.n++; on.ring = Math.max(on.ring, +past(r).toFixed(1)); on.words = Math.max(on.words, +past(w).toFixed(1)); } } requestAnimationFrame(see); }; requestAnimationFrame(see); });
let rounds = 0, dms = 0, quicks = 0, lastKind = null, took = {}, t0 = Date.now();
while (Date.now() - t0 < 1000 * 60 * (VIRT ? 90 : 20)) {   // (VIRT: a page clock stepped a frame at a time on this box plays the night ten times slower: build 125's runs stopped at the fourth round at 20 minutes)
  const r = await read();
  if (r.st !== 'cine' && !r.kind) break;
  if (r.kind !== lastKind) {
    if (lastKind === 'hold') await up();
    if (r.kind) log('moment', r.kind, JSON.stringify(r.ex), 'sanity', r.sanity);
    if (r.kind === 'echo') rounds++;
    if (r.kind === 'hold') { dms++; took['dm' + dms] = { t: Date.now() }; }
    if (r.kind === 'timed') { quicks++; took['q' + quicks] = { t: Date.now() }; }
    lastKind = r.kind;
  }
  if (r.kind === 'echo') {
    /* ANSWER IT (R28, R29): the first round's window read and START pressed; then each round's call let knock (photographed
       in the first two), and every dot tapped as the light reaches it, by a real touch (a phone) or Space (a desktop), each
       tap sent the drawn frame the event's own clock reaches the dot (VIRT: on the page's clock, so it lands as a player's
       would, within a frame); MISS `r<n>` lets round n pass untapped, `late<n>` taps its dots a fifth of a second late */
    const E = took['e' + rounds] || (took['e' + rounds] = {});
    if (r.briefing) { if (!E.started) { E.started = true; await sleep(600); await shot('answer-it-brief'); await tapEl('evBtn'); log('START pressed'); } }
    else if (!E.played) {
      E.played = true;
      const n = rounds + (rounds >= 5 ? 1 : 0);   // (the answers' own numbers: the fifth is DON'T MOVE)
      await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !d || d.kind !== 'echo' || (d.ecCall0 != null && d.ecB && d.t >= d.ecCall0 + d.ecPre + d.ecB[d.ecB.length - 1] * 0.5); }, null, { polling: 'raf', timeout: 600000 }).catch(() => {});
      if (n <= 2) await shot('round' + n + '-call');
      const B = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return d && d.kind === 'echo' ? { b: d.ecB, a0: d.ecAns0, pre: d.ecPre } : null; });
      const skip = MISS.has('r' + n), late = MISS.has('late' + n) ? 0.2 : 0, spam = MISS.has('spam' + n);
      /* (R90, 22 Dec 2026: "the rhythm minigame lets a player to spam taps to clear it") `spam<n>`: round n answered by tapping every 0.11 s from its answer's first light to its last */
      if (B && spam) { for (let i = 0, x = B.a0 + B.pre - 0.02; x < B.a0 + B.pre + B.b[B.b.length - 1] + 0.1; i++, x += 0.11) {
          const got = await p.waitForFunction((q) => { const d = window.__enc.kitDebug().event; if (!d || d.kind !== 'echo' || d.ecEnd >= 0) return 'gone'; return d.t >= q - 0.012 ? 'now' : false; }, x, { polling: 'raf', timeout: 600000 }).then(h => h.jsonValue()).catch(() => 'timeout');
          if (got !== 'now') break;
          if (PHONE) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: FX, y: FY, id: 60 + i }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); } else await p.keyboard.press('Space');
          if (i === 3) await shot('round' + n + '-spam'); } }
      if (B && !skip && !spam) for (let j = 0; j < B.b.length; j++) {
        const target = B.a0 + B.pre + B.b[j] + late;
        const got = await p.waitForFunction((x) => { const d = window.__enc.kitDebug().event; if (!d || d.kind !== 'echo') return 'gone'; return d.t >= x - 0.012 ? 'now' : false; },
          target, { polling: 'raf', timeout: 600000 }).then(h => h.jsonValue()).catch(() => 'timeout');
        if (got !== 'now') { log('round', n, 'dot', j, got); break; }
        if (PHONE) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: FX, y: FY, id: 20 + j }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
        else await p.keyboard.press('Space');
        if (n === 1 && j === 1) await shot('round1-answer');
        if (late && j === 0) { await sleep(60); await shot('round' + n + '-late'); }
      }
      const res = await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !d || d.kind !== 'echo' || d.ecEnd >= 0 ? (d && d.kind === 'echo' ? d.ecG : 'gone') : false; }, null, { polling: 'raf', timeout: 600000 }).then(h => h.jsonValue()).catch(() => 'timeout');
      if (n === 1 || n === 7) await shot('round' + n + '-end');
      log('round', n, skip ? 'let pass' : spam ? 'SPAMMED' : 'tapped', 'grades', JSON.stringify(res), JSON.stringify(await p.evaluate(() => { const d = window.__enc.kitDebug().event; return d && d.kind === 'echo' ? { ok: d.ok, score: d.score, extra: d.ecX, st: d.ecStrict } : null; })));
    }
  } else if (r.kind === 'hold') {
    const D = took['dm' + dms];
    if (!fingerDown) { await down(); D.downAt = await nowMs(); }
    const ms = D.downAt != null ? (await nowMs()) - D.downAt : 0;
    if (!D.s1 && ms > 3500) { D.s1 = true; await shot('dontmove' + dms + '-pressing'); }
    if (MISS.has(dms === 1 ? 'dm' : 'dm2') && !D.moved && ms > 4200) { D.moved = true; await move(26); log('FLINCH at DON\'T MOVE', dms); await sleep(700); await shot('dontmove' + dms + '-flinch'); }
  } else if (r.kind === 'timed') {
    const Q = took['q' + quicks];
    if (r.briefing) { if (!Q.go) { Q.go = true; await sleep(700); await tapEl('evBtn'); log('START pressed, a quick moment'); } }
    else if (!Q.done) {
      const isDoor = K === 'A' && /P/.test(LEDGER) && quicks === 1, miss = isDoor ? MISS.has('door') : MISS.has('catch');
      /* (pressed first, then photographed: the ring closes in a second of the game's clock, and a picture taken first on
         this box took longer than that) */
      /* (0.38 s of the ring's OWN clock first: a press inside its first 0.15 s is not a press, by design. It was two drawn frames, 33 ms on a real graphics card: on 24 Dec 2026 three nights read "Too late" for a press the game had rightly not
         taken. Build 34's C had read the same in software, from its side) */
      if (!miss) { await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !d || d.kind !== 'timed' || d.t >= 0.38; }, null, { polling: 'raf', timeout: 60000 });
        if (PHONE) await tapAt(FX, FY); else await p.keyboard.press('e'); log('QUICK pressed', isDoor ? 'door' : 'catch');
        await shot(isDoor ? 'quick-door-pressed' : 'quick-catch-pressed'); }
      else { await sleep(250); await shot(isDoor ? 'quick-door' : 'quick-catch'); log('QUICK let run out', isDoor ? 'door' : 'catch'); }
      Q.done = true;
    }
  } else if (r.kind === 'guard') {
    /* A CARD OF THE NIGHT'S, KNOWN BY ITS WORDS: each is read, photographed and its CONTINUE pressed once. (24 Dec 2026: "one card a night" was the rule here, and DON'T MOVE is told on such a card too since it has two of them:
       the probe pressed that one and stood at the ending's last card of three nights for eight minutes.) A card still up three seconds after its press is pressed again */
    const words = await p.evaluate(() => { const b = document.getElementById('evPrompt'); return b ? b.innerText.trim() : ''; }), C = took.cards || (took.cards = {});
    if (words && (!C[words] || Date.now() - C[words] > 3000)) { if (!C[words]) { await sleep(900); log('THE NIGHT card:', JSON.stringify(words)); await shot(/^Your night/.test(words) ? 'night-card' : 'night-card-' + (Object.keys(C).length + 1)); }
      C[words] = Date.now(); await tapEl('evBtn'); log('CONTINUE pressed'); }
  } else if (r.kind === 'tap') {
    if (!took.change) { took.change = true; await sleep(600 + 1000 * SLOWCHANGE); await shot('change-the-room'); await tapEl('evBtn'); log('CHANGE THE ROOM pressed'); }
  } else {
    /* between moments: the voice answering, the quiet, the set-down or broken mirror */
    if (r.ex.pose !== 'hang' && !took['pose-' + r.ex.pose]) { took['pose-' + r.ex.pose] = true; await sleep(900); await shot('mirror-' + r.ex.pose); }
    if (r.ex.crack && !took.crackShot && r.ex.pose === 'hang') { took.crackShot = true; await sleep(300); await shot('glass-cracked'); }
  }
  await sleep(90);
}
await up();
const fin = await read(); log('after the exchange', JSON.stringify(fin.rec), 'sanity', fin.sanity, 'state', fin.st);
/* (a press in time is worth what the GAME made of it: the mirror caught, A's door held shut, by its own record of the night) */
if (!MISS.has('catch') && fin.rec.mirror !== true) fails.push('catch-not-counted'); if (K === 'A' && /P/.test(LEDGER) && !MISS.has('door') && fin.rec.door !== true) fails.push('door-not-counted');
await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 600000, polling: 500 }).catch(() => {});
await label('the last card'); await sleep(2000); await shot('card');
if (METER) { await sleep(METER * 1500); meterOn = false; await meterRead(); fs.writeFileSync(OUT + '/held.json', JSON.stringify(await p.evaluate(() => window.__held.list()))); log('the meter is read'); }
log('end', await p.evaluate(() => window.__enc.getState()));
console.log('RECORD', JSON.stringify(fin.rec));
console.log('THEVADA', JSON.stringify(await p.evaluate(() => window.__tvlog || null)));

console.log('ASKED FOR AND NOT DECODED', JSON.stringify(await p.evaluate(() => window.__sndMiss)));
console.log('THE QUICK ANSWERS DRAWN', JSON.stringify(await p.evaluate(() => window.__qfx)));
console.log('CHERYL IN HER ROOM (state, + there, - gone)', JSON.stringify(await p.evaluate(() => window.__her)));
const rings = await p.evaluate(() => window.__rings || []); console.log('THE RINGS (where, and the most the ring and its words were ever past the page, in pixels)', JSON.stringify(rings)); if (rings.some(r => r.ring > 1 || r.words > 1)) fails.push('ring-off-the-page');
console.log('SOUNDS ASKED FOR', await p.evaluate(() => Object.keys(window.__sndSeen).length)); const deaf = await p.evaluate(() => window.__sndMiss.length);
const mute = await p.evaluate(() => (window.__tvlog || []).filter(q => !q[3]).map(q => q[0])), gone = await p.evaluate(() => window.__her.some(q => q[0] === 'play-')), undrawn = await p.evaluate(() => window.__qfx.filter(q => !q[2]).length);
console.log('THE VOICE NOT DECODED', JSON.stringify(mute)); console.log('SHE WAS GONE IN PLAY', gone); console.log('ANSWERS NOT DRAWN', undrawn);
console.log('REAL PRESSES NOT TAKEN', fails.length, fails.join(' '));
console.log('ERRORS', errs.length); for (const e of errs.slice(0, 30)) console.log(' ', e);
await b.close();
process.exit(errs.length || fails.length || mute.length || deaf || gone || undrawn ? 1 : 0);
