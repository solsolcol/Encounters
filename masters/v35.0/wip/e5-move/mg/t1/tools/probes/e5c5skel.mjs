/* e5c5skel.mjs (v33.0, M1) episode 5 chapter 5, the season's finale, pressed through from the title to one ending's card
   (END=A..D): the opening skipped by the key; his room's three orders by their hotspots; the banging found (he is put by
   the mirror's left side: a shortcut, PLAY's probes drive the real walk); his door after the knock; THE KNOCK's film; her
   room's three marks; THE MIRROR's film (not skippable the first time: waited); the decision's answer clicked; the ending
   to its card; pictures of each place into OUT (a desktop's 1280 x 800, or PHONE=1 a phone's 390 x 844 at two pixels a
   point); every page error counted, and the run exits 1 on any.
   SINCE M5 (17 Dec 2026) the night's moments are pressed as a player presses them, by the real pointer: THE NIGHT's card
   (START), the first choice (CH1: 0 "Hello?", 1 stay quiet, t let the ring run out), the second choice at his door
   between the knock's two films (CH2: 0 the truth, 1 the pipes, t), and with G=1 the glimpses in Spirit Vision (opened
   by its button); the moth photographed as it lands.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium END=A CH1=0 CH2=1 G=1 OUT=<dir> sh tools/bslot.sh node tools/probes/e5c5skel.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c5skel'; fs.mkdirSync(OUT, { recursive: true });
const K = process.env.END || 'A', PHONE = !!process.env.PHONE, CH1 = process.env.CH1 || '1', CH2 = process.env.CH2 || '0', G = !!process.env.G;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c5/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const shot = async (n) => { await p.screenshot({ path: OUT + '/' + n + '.png' }); log('shot', n); };
const info = () => p.evaluate(() => { const S = window.__enc.stage; return { st: window.__enc.getState(), ...S.info().story }; });
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
/* the opening: pictures of it as it plays, then skipped */
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 600000, polling: 300 }).catch(() => {});
await sleep(6000); await shot('open-a');
await sleep(8000); await shot('open-b');
await sleep(8000); await shot('open-c');
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
log('play', JSON.stringify(await info()));
/* a real press at a point: a tap on a phone, a click on a desktop */
const at = async (x, y) => { if (PHONE) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); };
const box = (sel) => p.evaluate((sel) => { const el = document.querySelector(sel), r = el && el.getBoundingClientRect(); return r && r.width > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, sel);
/* THE NIGHT's card: its briefing up, read, START pressed */
const card = async (name) => {
  await p.waitForFunction(() => { const d = window.__enc.kitDebug().event; return !!(d && d.briefing); }, null, { timeout: 300000, polling: 300 });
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
  await p.waitForFunction(() => { const el = document.getElementById('evPick'); return el && !el.classList.contains('hide'); }, null, { timeout: 300000, polling: 200 });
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
await card('night');
await sleep(1500); await shot('room');
await press('rack');
if (G) await glimpse('g1', 'glimpse1');
await press('curtains'); await sleep(2500); await shot('curtains');
await press('switch'); await sleep(2500); await shot('lamps');
/* the banging: he is put by the mirror's left side once it has begun (the first blow, then within a metre) */
await p.waitForFunction(() => { const s = window.__enc.stage.info().story; return s.room && s.room.banging; }, null, { timeout: 300000, polling: 300 });
await sleep(4000);
await p.evaluate(() => { const E = window.__enc, P = E.stage.plan.SPOT.bang; E.yaw.position.set(P.x - 0.4, 1.62, P.z + 0.7); E.yaw.rotation.y = 0.5; });
await sleep(1500); await shot('mirror914');
await choose('choose1', CH1);
await press('door914', 300000);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 60000, polling: 200 }).catch(() => {});
await sleep(3500); await shot('knock-a');
await choose('choose2', CH2);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 60000, polling: 200 }).catch(() => {});
await sleep(3000); await shot('knock-b');
await p.waitForFunction(() => window.__enc.getState() === 'play' && window.__enc.stage.info().phase === 'hers', null, { timeout: 300000, polling: 300 });
await sleep(1500); await shot('hers');
if (G) { await glimpse('g2', 'glimpse2'); await glimpse('g3', 'glimpse3'); }
for (const id of ['hCase', 'hTable', 'hWindow']) await press(id, 300000);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 300000, polling: 200 }).catch(() => {});
await sleep(4000); await shot('mirror-a');
await sleep(6000); await shot('mirror-b');
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 300 });
await sleep(1500); await shot('decide');
log('decide:', await p.evaluate(() => document.getElementById('decide').innerText.replace(/\s+/g, ' ').slice(0, 500)));
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
if (PHONE) await p.touchscreen.tap(bt.x, bt.y); else await p.mouse.click(bt.x, bt.y);
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 120000, polling: 300 }).catch(() => log('no ending film'));
await sleep(6000); await shot('end-a');
await sleep(12000); await shot('end-b');
await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 300000, polling: 500 }).catch(() => {});
await sleep(2500); await shot('card');
log('end', await p.evaluate(() => window.__enc.getState()));
console.log('REAL PRESSES NOT TAKEN', fails.length, fails.join(' '));
console.log('ERRORS', errs.length); for (const e of errs.slice(0, 30)) console.log(' ', e);
await b.close();
process.exit(errs.length || fails.length ? 1 : 0);
