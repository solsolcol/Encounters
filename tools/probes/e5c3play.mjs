/* v31.0 (E5C3, R14's debug, 10 Dec 2026): EPISODE 5 CHAPTER 3'S PLAY, PLAYED BY REAL INPUT (tools/probes/e5c2play.mjs made for
   this chapter). Booted on a phone (390 x 844 CSS points at two pixels a point, a TOUCH context) or a desktop (1280 x 800, the
   mouse and the keys), Start pressed, the opening skipped as a player may (or played: FILMS=play), then each phase driven
   through the real input path: every press a real touch (its own timestamps) or a real click on the thing's own mark
   (hotMarkAt; E under the mouse's lock), the eye button (V under the lock), START; BACK AWAY played by the real stick (a finger
   held down on the left of the screen and drawn toward the player: CDP touches) or S held on a desktop, BLOW tapped (or Space)
   as its ring beats; the door's film waited out (unskippable the first time), the lift's skipped as a player may; the question
   answered (OPT=A..D), the ending's film, the card. A picture at every beat with the story's state beside it (OUT/log.txt);
   every page and console error kept, and the run fails on one.
   (DOOR=near: he stands just inside 304's door as he presses it, in the leaf's sweep, and the swing is photographed twice)
     ENC_DIST=<snapshot> CHROMIUM_PATH=... VIEW=phone|desktop|low [OPT=A] [OUT=dir] [PART=room,knock,fifth,back,ask]
       [FILMS=skip|play] [PICS=0] [DOOR=near] node tools/probes/e5c3play.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const VIEW = process.env.VIEW || 'phone', LOW = VIEW === 'low', PHONE = VIEW === 'phone' || LOW;
const W0 = LOW ? 360 : PHONE ? 390 : 1280, H0 = LOW ? 780 : PHONE ? 844 : 800;
const OUT = (process.env.OUT || '/tmp/e5c3play') + '-' + VIEW;
fs.mkdirSync(OUT, { recursive: true });
const PART = (process.env.PART || 'room,knock,fifth,back,ask').split(',');
const PICS = process.env.PICS !== '0', OPT = process.env.OPT || 'A', PLAYFILMS = process.env.FILMS === 'play', NEAR = process.env.DOOR === 'near';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: W0, height: H0 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' | ' + String(e.stack || '').split('\n').slice(1, 3).join(' ')));
p.on('console', m => { if (m.type() === 'error' || /threw|has no take|no line|failed to load|not a seat|e5c3/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const cdp = PHONE ? await ctx.newCDPSession(p) : null;
const T0 = Date.now(), logf = fs.createWriteStream(OUT + '/log.txt');
const log = (...a) => { const s = ((Date.now() - T0) / 1000).toFixed(0) + 's ' + a.join(' '); console.log(s); logf.write(s + '\n'); };
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const st = () => p.evaluate(() => { const E = window.__enc, S = E.stage, i = S.info(), sn = i.story || {};
  const B = window.__CHAPTERS__.e5c3.ambience.beds.filter(b => b[1] > 0.01).map(b => b[0].replace('u53', '') + ':' + b[1].toFixed(2)).join(' ');
  return { state: E.getState(), phase: sn.phase, found: (sn.found || []).join(','), busy: sn.busy, q: i.queued, heard: (i.heard || []).slice(-3).join(' '),
           obj: ((document.querySelector('#objective .obox') || {}).textContent || '').trim().slice(0, 60), beds: B, back: sn.back,
           at: [+E.yaw.position.x.toFixed(2), +E.yaw.position.z.toFixed(2), +E.yaw.rotation.y.toFixed(2)], w: i.world && i.world.doors,
           vis: E.kit && E.kit.vision ? (E.kit.vision() || {}).on : null, san: Math.round(E.stats.sanity), aw: Math.round(E.stats.awareness) }; });
const wait = (fn, arg, secs = 240) => p.waitForFunction(fn, arg, { timeout: secs * 1000, polling: 250 });
const idle = () => wait(() => { const S = window.__enc.stage, i = S.info(); return i.queued === 0 && !i.busy && !i.pending && i.t >= i.until; }, null, 400).catch(() => log('  (not idle)'));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let shot = 0;
async function pic(name) { await frames(3); const s = await st(); const f = `${OUT}/${String(++shot).padStart(2, '0')}-${name}.png`;
  if (PICS) { try { await p.screenshot({ path: f, timeout: 240000 }); } catch { log('  (no picture)'); } }
  log('PIC', name, JSON.stringify(s)); }
async function press(x, y) { if (PHONE) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); }
const locked = () => p.evaluate(() => !!document.pointerLockElement);
async function tapMark(id) {
  await wait((id) => { const h = window.__enc.stage.hotspots.find(s => s.id === id); return h && h.enabled(); }, id, 300).catch(() => log('  never offered:', id));
  let q = await p.evaluate((id) => window.__enc.hotMarkAt(id), id);
  if (!q || q.z >= 1 || q.x < 20 || q.y < 60 || q.x > W0 - 20 || q.y > H0 - 40) {
    /* off the screen: he turns to it, as a player would */
    await p.evaluate((id) => { const E = window.__enc, h = E.stage.hotspots.find(s => s.id === id); const dx = h.pos.x - E.yaw.position.x, dz = h.pos.z - E.yaw.position.z;
      const my = (h.pos.y ?? 1.0) + (h.markY ?? 0.55) - E.yaw.position.y;
      E.yaw.rotation.y = Math.atan2(-dx, -dz); E.pitch.rotation.x = Math.max(-1.0, Math.min(0.6, Math.atan2(my, Math.hypot(dx, dz)))); }, id);
    await frames(6); q = await p.evaluate((id) => window.__enc.hotMarkAt(id), id); log('  turned to', id); }
  if (!q || q.z >= 1 || q.x < 0 || q.y < 0 || q.x > W0 || q.y > H0) { log('  mark not on screen:', id, JSON.stringify(q)); return false; }
  if (!PHONE && await locked()) { await p.keyboard.press('KeyE'); log('  pressed', id, 'with E (mouse locked)'); await frames(3); return true; }
  /* (the badge at the foot of the screen, where it offers this spot: it does not move when a rush's shove moves the mark,
     and a player under the rushes presses it: R14's run at the lift tapped the mark four times as the shoves moved it) */
  const bd = await p.evaluate((id) => { const E = window.__enc, h = E.stage.hotspots.find(s => s.id === id), e = document.getElementById('interact'), g = e && e.querySelector('.ibadge');
    if (!e || !g || e.classList.contains('hide') || !h || !(e.textContent || '').includes(h.prompt)) return null; const r = g.getBoundingClientRect(); return r.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }, id);
  if (bd && id === 'lift5') { await press(bd.x, bd.y); log('  pressed', id, 'by its badge', bd.x.toFixed(0), bd.y.toFixed(0)); await frames(3); return true; }
  await press(q.x, q.y); log('  pressed', id, q.x.toFixed(0), q.y.toFixed(0)); await frames(3);
  /* (as a player taps again: a rush's shove can move the mark between its reading and the tap, R14's run at the lift) */
  for (let k = 0; k < 3; k++) {
    await sleep(1500);
    const still = await p.evaluate((id) => { const h = window.__enc.stage.hotspots.find(s => s.id === id); return !!(h && h.enabled() && window.__enc.getState() === 'play'); }, id);
    if (!still) break;
    const q2 = await p.evaluate((id) => window.__enc.hotMarkAt(id), id);
    if (!q2 || q2.z >= 1) break;
    await press(q2.x, q2.y); log('  pressed again', id, q2.x.toFixed(0), q2.y.toFixed(0)); await frames(3); }
  return true;
}
/* HE WALKS (as e5c2play walks): a step of 12 cm every 0.1 s along the way given, facing where he goes; the walk test walks
   the ground itself (walktest.mjs), this only brings him where a press can be made */
async function walk(way, label) {
  for (const [bx, bz] of way) {
    for (let k = 0; k < 600; k++) {
      const r = await p.evaluate(([bx, bz]) => { const E = window.__enc, x = E.yaw.position.x, z = E.yaw.position.z, dx = bx - x, dz = bz - z, d = Math.hypot(dx, dz);
        if (d < 0.08) return 'next'; const s = Math.min(d, 0.12); E.yaw.position.x += dx / d * s; E.yaw.position.z += dz / d * s; E.yaw.rotation.y = Math.atan2(-dx, -dz); E.pitch.rotation.x = -0.12; return 'walk'; }, [bx, bz]);
      if (r === 'next') break; await sleep(100);
    }
  }
  await frames(4); log('  walked', label);
}
async function tapEl(sel) {
  if (!PHONE && sel === '#visionBtn' && await locked()) { await p.keyboard.press('KeyV'); log('  pressed', sel, 'with V (mouse locked)'); await frames(3); return true; }
  const r = await p.evaluate((sel) => { const e = document.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, w: b.width }; }, sel);
  if (!r || !r.w) { log('  no element', sel); return false; }
  await press(r.x, r.y); log('  pressed', sel); await frames(3); return true;
}
async function filmThrough(label, skippable = true) {
  await wait(() => window.__enc.getState() === 'cine', null, 180).catch(() => log('  no film:', label));
  if (PLAYFILMS || !skippable) { await wait(() => window.__enc.getState() !== 'cine', null, 1500).catch(() => log('  film never ended:', label)); return; }
  await sleep(3600);
  const r = await p.evaluate(() => { const e = document.getElementById('cineSkip'); if (!e) return null; const b = e.getBoundingClientRect(); return b.width ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : null; });
  if (r) { await press(r.x, r.y); log('  skipped', label); } else { await p.keyboard.press('Escape'); log('  skipped', label, 'with Esc'); }
  await wait(() => window.__enc.getState() !== 'cine', null, 400).catch(() => log('  film still on:', label));
}
/* BACK AWAY (R22: look, blow, back away) as a player plays it: the stick held drawn back toward him (a phone: a finger down
   on the left of the screen) or S held (a desktop); the eye opened (its own button, or V) as each approach begins, BLOW
   tapped (or Space) once the thing is within 3.9 m with the eye open (read from the page: where it shows and where he is),
   the eye shut again while nothing comes; until the lift is open, then "Get in the lift" pressed. Pictures: the thing seen
   through the eye, the first throw, the first time it reaches him */
async function backAway() {
  const SX = Math.round(W0 * 0.2), SY = Math.round(H0 * 0.78);
  if (PHONE) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: SX, y: SY, id: 7 }] });
               await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: SX, y: SY + 60, id: 7 }] }); }
  else await p.keyboard.down('KeyS');
  const eyeTap = async () => { if (PHONE) { const r = await p.evaluate(() => { const e = document.getElementById('visionBtn'); if (!e) return null; const b = e.getBoundingClientRect(); return b.width ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : null; });
      if (r) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: SX, y: SY + 60, id: 7 }, { x: r.x, y: r.y, id: 9 }] });
               await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [{ x: SX, y: SY + 60, id: 7 }] });
               await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: SX, y: SY + 60, id: 7 }] }); } }
    else await p.keyboard.press('KeyV'); };
  let blows = 0, apps = 0, lastApp = false, eyeTaps = 0, picsAt = new Set(); const t0 = Date.now();
  for (let k = 0; k < 20000; k++) {
    const o = await p.evaluate(() => { const E = window.__enc, S = E.stage, B = S.dbg.back, A = B.app, v = E.kit && E.kit.vision ? E.kit.vision() : null;
      const d = A ? Math.hypot(A.x - E.yaw.position.x, A.z - E.yaw.position.z) : null;
      return { on: B.on, open: B.liftOpen, app: !!A, i: A ? A.i : -1, shown: !!A && A.t < 1.3, d, eye: !!(v && (v.on || v.held)), r: v ? v.r : 0,
               landed: B.landed, blown: B.blown, misses: B.misses, z: +E.yaw.position.z.toFixed(2), state: E.getState() }; });
    if (!o.on || o.open) break;
    if (o.state !== 'play') { await sleep(80); continue; }
    if (o.app && !lastApp) apps++;
    lastApp = o.app;
    if (o.app && !o.eye) { await eyeTap(); eyeTaps++; await sleep(200); continue; }
    if (!o.app && o.eye && o.blown + o.landed > 0) { await eyeTap(); eyeTaps++; await sleep(200); continue; }
    if (o.app && o.eye && o.shown && o.r > 3 && !picsAt.has('spirit')) { picsAt.add('spirit'); await pic('back-vision-spirit'); }
    if (o.app && o.eye && o.d != null && o.d <= 3.9 && o.r >= o.d - 0.4) {
      if (PHONE) { const r = await p.evaluate(() => { const e = document.querySelector('button.cBtn'); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; });
                   if (r) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: SX, y: SY + 60, id: 7 }, { x: r.x, y: r.y, id: 8 }] });
                            await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [{ x: SX, y: SY + 60, id: 7 }] });
                            await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: SX, y: SY + 60, id: 7 }] }); } }
      else await p.keyboard.press('Space');
      blows++; await sleep(250); }
    if (o.landed === 1 && !picsAt.has('landed')) { picsAt.add('landed'); await pic('back-landed'); }
    if (o.blown === 1 && !picsAt.has('blown')) { picsAt.add('blown'); await pic('back-blown'); }
    if ((Date.now() - t0) / 1000 > 900) { log('  back away: fifteen minutes, given up'); break; }
    await sleep(40);
  }
  if (PHONE) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); else await p.keyboard.up('KeyS');
  const r = await p.evaluate(() => { const B = window.__enc.stage.dbg.back; return { landed: B.landed, blown: B.blown, misses: B.misses, open: B.liftOpen, stepped: B.stepped }; });
  return { blows, apps, eyeTaps, secs: Math.round((Date.now() - t0) / 1000), ...r };
}

await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
if (PART.includes('room')) await filmThrough('the opening');
await toPlay(p, 1500000);
await wait(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, 900);
log('play, ready', PHONE ? '' : '(mouse ' + ((await locked()) ? 'LOCKED' : 'free') + ')');

/* 1 · HIS ROOM: the quiet, the knock, "Open the door." (pressed from just inside it with DOOR=near: in the leaf's sweep) */
if (PART.includes('room')) {
  await frames(8); await sleep(2000); await pic('room-start');
  await wait(() => (window.__enc.stage.info().story.found || []).includes('k'), null, 400).catch(() => log('  no knock'));
  await sleep(2600); await pic('room-knock');
  if (NEAR) await walk([[2.2, -4.6], [1.55, -5.35]], 'to just inside the door');
  else await walk([[2.6, -4.7]], 'toward the door');
  await tapMark('door304');
  if (NEAR) { await sleep(500); await pic('room-door-swing1'); await sleep(500); await pic('room-door-swing2'); }
  await sleep(1500); await pic('room-door-open');
  await wait(() => window.__enc.stage.info().story.phase === 'knock', null, 120).catch(() => log('  no knock phase'));
  log('room done');
}
/* 2 · THE KNOCK: Desmond's line and his, "Go with Desmond to his room.", the lift, the ride up */
if (PART.includes('knock')) {
  if (!PART.includes('room')) await p.evaluate(() => window.__enc.stage.setPhase('knock'));
  await idle(); await sleep(1500); await pic('knock-order');
  await walk([[1.0, -5.5], [0.1, -4.0], [0.0, 1.8]], 'to the lift');
  await sleep(1200); await pic('knock-atlift');
  await tapMark('lift3'); await sleep(1800); await pic('knock-incar');
  await wait(() => window.__enc.stage.info().story.phase === 'fifth', null, 400).catch(() => log('  no fifth'));
  log('knock done');
}
/* 3 · THE FIFTH FLOOR: the tubes as the doors open, Desmond ahead, the key, Spirit Vision at the door, "Open Desmond's door." */
if (PART.includes('fifth')) {
  if (!PART.includes('knock')) await p.evaluate(() => window.__enc.stage.setPhase('fifth'));
  await sleep(600); await pic('fifth-arrive');
  await wait(() => (window.__enc.stage.info().story.found || []).includes('g'), null, 400).catch(() => log('  no key'));
  await sleep(800); await pic('fifth-key');
  /* (inside the press's 2.4 m of the door's spot, x 0.83 at z -73.6: from 0.2, -71.2 he was 2.48 m off and the tap was refused) */
  await walk([[0.0, -66.0], [0.3, -71.9]], 'to 508');
  await p.evaluate(() => { const E = window.__enc; E.yaw.rotation.y = -0.55; E.pitch.rotation.x = -0.15; }); await frames(4);
  await tapEl('#visionBtn'); await sleep(2400); await pic('fifth-vision-door');
  await tapEl('#visionBtn'); await sleep(1800);
  await tapMark('door508');
  await filmThrough('the door', false);
  log('fifth done');
}
/* 4 · BACK AWAY: its briefing and START, then the stick, BLOW, the rushes, the lift */
if (PART.includes('back')) {
  if (!PART.includes('fifth')) await p.evaluate(() => window.__enc.stage.setPhase('retreat'));
  await wait(() => window.__enc.kit.eventActive(), null, 300).catch(() => log('  no briefing'));
  await sleep(1500); await pic('back-brief');
  await tapEl('#evBtn'); await sleep(1500); await pic('back-start');
  /* (the look turned down the corridor toward the door, as a player backing away faces it) */
  await p.evaluate(() => { const E = window.__enc; E.yaw.rotation.y = -0.12; E.pitch.rotation.x = -0.04; }); await frames(3);
  const r = await backAway(); log('  back away', JSON.stringify(r));
  await sleep(1500); await pic('back-liftopen');
  await tapMark('lift5');
  await filmThrough('the lift');
  await wait(() => ['decide', 'play'].includes(window.__enc.getState()) && window.__enc.stage.info().story.phase === 'lift', null, 400).catch(() => log('  no lift phase'));
  log('back done');
}
/* 5 · THE QUESTION in the lobby's lift, the ending's film, the card */
if (PART.includes('ask')) {
  if (!PART.includes('back')) await p.evaluate(() => window.__enc.stage.setPhase('lift'));
  await wait(() => window.__enc.getState() === 'decide', null, 300).then(() => log('decision open')).catch(() => log('  no decision'));
  await sleep(1500); await pic('ask-decision');
  const OPT_I = 'ABCD'.indexOf(OPT);
  await p.waitForFunction(() => { const P = document.querySelector('#decide .panel'); return P && P.getAnimations().every(a => a.playState === 'finished'); }, null, { timeout: 120000, polling: 200 }).catch(() => {});
  const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')]; const r = B[i] && B[i].getBoundingClientRect();
    return { n: B.length, txt: B[i] ? B[i].textContent.trim().slice(0, 60) : null, at: r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null }; }, OPT_I);
  if (bt.at) await press(bt.at.x, bt.at.y); log('decision: pressed', OPT, JSON.stringify(bt.txt), 'of', bt.n);
  await wait(() => window.__enc.getState() === 'cine', null, 60).catch(() => log('  no ending film'));
  await sleep(2500); await pic('end' + OPT + '-film');
  if (!PLAYFILMS) { await sleep(1500); const r = await p.evaluate(() => { const e = document.getElementById('cineSkip'); if (!e) return null; const b = e.getBoundingClientRect(); return b.width ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : null; });
    if (r) { await press(r.x, r.y); log('  skipped the ending'); } }
  await wait(() => ['result', 'complete'].includes(window.__enc.getState()), null, 1500).then(() => log('the card')).catch(() => log('  NO CARD'));
  await sleep(2500); await pic('card' + OPT);
}
log('errors', errs.length ? errs.join('\n') : 'none');
await b.close(); process.exit(errs.length ? 1 : 0);
