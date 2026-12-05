/* v30.0 (E5C2, build 6, 4 Dec 2026): EPISODE 5 CHAPTER 2'S PLAY, PLAYED BY REAL INPUT (tools/probes/e5c1play.mjs made for this
   chapter). Booted on a phone (390 x 844 CSS points at two pixels a point, a TOUCH context) or a desktop (1280 x 800, the
   mouse and the keys), Start pressed, the opening skipped as a player may, then each phase driven through the real input
   path: every press a real touch (CDP, its own timestamps) or a real click on the thing's own mark (hotMarkAt; E under the
   mouse's lock, as the badge says), the eye button (V under the lock), START; THE TUG OF WAR held by a real finger (or the
   mouse button), let go as the line darkens and held again after it pulls back (HOLD1=1: the first pull-back held through,
   so its price is paid and heard); the call and the teaching skipped as a player may (or played: FILMS=play); the water,
   sitting down, the thread looked at through the eye, the question answered (OPT=A..D), the ending's film, the card. A
   picture at every beat, the story's state beside it (OUT/log.txt), the beds' levels with it; every page and console error
   kept, and the run fails on one.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... VIEW=phone|desktop [OPT=A] [OUT=dir] [PART=safe,tug,sit,ask] [HOLD1=1]
       [FILMS=skip|play] [PICS=0] [CHFILE=<e5c2.js>] node tools/probes/e5c2play.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
/* (build 13's debug: VIEW=low, a low-resolution phone, 360 x 780 points at two pixels a point, as e4c3beats.mjs's) */
const VIEW = process.env.VIEW || 'phone', LOW = VIEW === 'low', PHONE = VIEW === 'phone' || LOW;
const W0 = LOW ? 360 : PHONE ? 390 : 1280, H0 = LOW ? 780 : PHONE ? 844 : 800;
const OUT = (process.env.OUT || '/tmp/e5c2play') + '-' + VIEW;
fs.mkdirSync(OUT, { recursive: true });
const PART = (process.env.PART || 'close,safe,tug,sit,ask').split(',');   // (build 13: closing up first)
const PICS = process.env.PICS !== '0', OPT = process.env.OPT || 'A', PLAYFILMS = process.env.FILMS === 'play';
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: W0, height: H0 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
if (process.env.CHFILE) { const CHSRC = fs.readFileSync(process.env.CHFILE, 'utf8');
  await p.route(new RegExp('/assets/e5c2\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: CHSRC })); }
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' | ' + String(e.stack || '').split('\n').slice(1, 3).join(' ')));
p.on('console', m => { if (m.type() === 'error' || /threw|has no take|no line|failed to load|not a seat|e5c2:/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const cdp = PHONE ? await ctx.newCDPSession(p) : null;
const T0 = Date.now(), logf = fs.createWriteStream(OUT + '/log.txt');
const log = (...a) => { const s = ((Date.now() - T0) / 1000).toFixed(0) + 's ' + a.join(' '); console.log(s); logf.write(s + '\n'); };
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const st = () => p.evaluate(() => { const E = window.__enc, S = E.stage, i = S.info(), sn = i.story || {};
  const B = window.__CHAPTERS__.e5c2.ambience.beds.filter(b => b[1] > 0.01).map(b => b[0].replace('u52', '') + ':' + b[1].toFixed(2)).join(' ');
  return { state: E.getState(), phase: sn.phase, found: (sn.found || []).join(','), busy: sn.busy, q: i.queued, heard: (i.heard || []).slice(-3).join(' '),
           obj: ((document.querySelector('#objective .obox') || {}).textContent || '').trim().slice(0, 60), beds: B,
           vis: E.kit && E.kit.vision ? (E.kit.vision() || {}).on : null, san: Math.round(E.stats.sanity), urge: E.stakes().urge, strain: E.stakes().strain }; });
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
  await wait((id) => { const h = window.__enc.stage.hotspots.find(s => s.id === id); return h && h.enabled(); }, id, 240).catch(() => log('  never offered:', id));
  let q = await p.evaluate((id) => window.__enc.hotMarkAt(id), id);
  if (!q || q.z >= 1 || q.x < 20 || q.y < 60 || q.x > W0 - 20 || q.y > H0 - 40) {
    /* off the screen: he turns to it, as a player would */
    await p.evaluate((id) => { const E = window.__enc, h = E.stage.hotspots.find(s => s.id === id); const dx = h.pos.x - E.yaw.position.x, dz = h.pos.z - E.yaw.position.z;
      const my = (h.pos.y ?? 1.0) + (h.markY ?? 0.55) - E.yaw.position.y;
      E.yaw.rotation.y = Math.atan2(-dx, -dz); E.pitch.rotation.x = Math.max(-1.0, Math.min(0.6, Math.atan2(my, Math.hypot(dx, dz)))); }, id);
    await frames(6); q = await p.evaluate((id) => window.__enc.hotMarkAt(id), id); log('  turned to', id); }
  if (!q || q.z >= 1 || q.x < 0 || q.y < 0 || q.x > W0 || q.y > H0) { log('  mark not on screen:', id, JSON.stringify(q)); return false; }
  if (!PHONE && await locked()) { await p.keyboard.press('KeyE'); log('  pressed', id, 'with E (mouse locked)'); await frames(3); return true; }
  await press(q.x, q.y); log('  pressed', id, q.x.toFixed(0), q.y.toFixed(0)); await frames(3); return true;
}
/* he walks toward a hotspot until he is within `dist` of it (the press's reach is the spot's radius) */
async function walkNear(id, dist) {
  await wait((id) => { const h = window.__enc.stage.hotspots.find(s => s.id === id); return h && h.enabled(); }, id, 240).catch(() => log('  never offered:', id));
  const at = await p.evaluate(([id, dist]) => { const E = window.__enc, h = E.stage.hotspots.find(s => s.id === id); const x = E.yaw.position.x, z = E.yaw.position.z;
    const dx = h.pos.x - x, dz = h.pos.z - z, d = Math.hypot(dx, dz); if (d <= dist) return null; const k = (d - dist) / d; return [x + dx * k, z + dz * k]; }, [id, dist]);
  if (at) await walk([at], 'up to ' + id);
}
/* he turns to Darren's face (the order's waypoint is on him), as a player does to look at him */
async function turnToDarren() {
  await p.evaluate(() => { const E = window.__enc, P = E.stage.dbg.cast.darren, v = P.group.position.clone();
    if (P.head) P.head.getWorldPosition(v); else v.y = 1.5;
    const dx = v.x - E.yaw.position.x, dz = v.z - E.yaw.position.z, my = v.y - (E.camera ? E.camera.getWorldPosition(v.clone()).y : 1.62);
    E.yaw.rotation.y = Math.atan2(-dx, -dz); E.pitch.rotation.x = Math.max(-1.0, Math.min(0.6, Math.atan2(my, Math.hypot(dx, dz)))); });
  await frames(6); log('  turned to Darren');
}
/* HE WALKS (as e5c1play walks three o'clock): a step of 12 cm every 0.1 s along the way given, facing where he goes; the walk
   test walks the ground itself (walktest.mjs), this only brings him where a press can be made */
async function walk(way, label) {
  for (const [bx, bz] of way) {
    for (let k = 0; k < 400; k++) {
      const r = await p.evaluate(([bx, bz]) => { const E = window.__enc, x = E.yaw.position.x, z = E.yaw.position.z, dx = bx - x, dz = bz - z, d = Math.hypot(dx, dz);
        if (d < 0.08) return 'next'; const s = Math.min(d, 0.12); E.yaw.position.x += dx / d * s; E.yaw.position.z += dz / d * s; E.yaw.rotation.y = Math.atan2(-dx, -dz); E.pitch.rotation.x = -0.15; return 'walk'; }, [bx, bz]);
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
/* A FINGER ON THE SCREEN FOR THE TUG: down, lifted as the line darkens (or held through the first if HOLD1), down again once it
   has pulled back; until the event ends */
/* (build 9, R23: the tug of war is a rhythm game: each bar pressed on its lane as its head reaches the line and let go as its
   tail does, by real touches on the lanes' thirds (a touch id a lane, several down at once) or the keys J K L; the event's
   clock read in the page as it stands this instant (its last frame's clock and the wall since). On this machine a frame takes
   about a second and a probe can only act between frames, so most bars are missed here: what this proves is the flow (the
   game takes the input, ends, and the call follows), not a score) */
async function rhythmPlay() {
  const KEY = ['KeyJ', 'KeyK', 'KeyL'], X = (l) => Math.round(W0 * (l + 0.5) / 3), Y = Math.round(H0 * 0.72);
  const held = [false, false, false], until = [0, 0, 0]; let presses = 0; const t0 = Date.now();
  const touches = () => held.map((h, l) => h ? { x: X(l), y: Y, id: 20 + l } : null).filter(Boolean);
  const set = async (l, on) => {
    held[l] = on;
    /* (CDP: a touchStart lists every point down with the new one; a lift with others still down is a touchMove listing those
       left; the last lift a touchEnd with none) */
    if (PHONE) { const pts = touches(); await cdp.send('Input.dispatchTouchEvent', { type: on ? 'touchStart' : pts.length ? 'touchMove' : 'touchEnd', touchPoints: pts }); }
    else if (on) await p.keyboard.down(KEY[l]); else await p.keyboard.up(KEY[l]);
  };
  for (let k = 0; k < 40000; k++) {
    const o = await p.evaluate(() => { const d = window.__enc.kitDebug().event; if (!d || d.kind !== 'rhythm' || d.briefing) return { live: !!d };
      return { live: true, now: d.rc + (performance.now() / 1000 - (d.rcWall || performance.now() / 1000)), next: d.rNext || [], hits: d.rHits, misses: d.rMisses }; });
    if (!o.live) break;
    if (o.now != null) {
      for (const [lane, a, b] of o.next) if (!held[lane] && a - o.now <= 0.04 && o.now - a < 0.25) { await set(lane, true); until[lane] = b; presses++; }
      for (let l = 0; l < 3; l++) if (held[l] && o.now >= until[l] - 0.03) await set(l, false);
    }
    if ((Date.now() - t0) / 1000 > 600) { log('  rhythm: ten minutes, given up'); break; }
    await sleep(15);
  }
  for (let l = 0; l < 3; l++) if (held[l]) await set(l, false);
  const r = await p.evaluate(() => window.__enc.stage.info().story);
  return { presses, secs: Math.round((Date.now() - t0) / 1000), story: r && r.phase };
}
async function tugPlay() {
  const at = { x: W0 / 2, y: H0 * 0.7 };
  const down = async () => { if (PHONE) await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: at.x, y: at.y, id: 9 }] }); else { await p.mouse.move(at.x, at.y); await p.mouse.down(); } };
  const up = async () => { if (PHONE) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); else await p.mouse.up(); };
  let isDown = false, warns = 0, heldThrough = 0, lastWarn = false; const t0 = Date.now();
  await down(); isDown = true;
  for (let k = 0; k < 20000; k++) {
    const o = await p.evaluate(() => { const el = document.getElementById('evTug'); return { live: !!window.__enc.kit.eventActive(), warn: !!(el && el.classList.contains('warn')), yank: !!(el && el.classList.contains('yank')) }; });
    if (!o.live) break;
    if (o.warn && !lastWarn) { warns++; if (warns === 1 && process.env.HOLD1) heldThrough++; else if (isDown) { await up(); isDown = false; } if (warns <= 2) pic('tug-warn' + warns).catch(() => {}); }
    if (!o.warn && !o.yank && !isDown) { await down(); isDown = true; }
    lastWarn = o.warn;
    if ((Date.now() - t0) / 1000 > 600) { log('  tug: ten minutes, given up'); break; }
    await sleep(60);
  }
  if (isDown) await up();
  return { warns, heldThrough, secs: Math.round((Date.now() - t0) / 1000) };
}
async function filmThrough(label) {
  /* a film from play: skipped as a player may (its Skip after 3 s), or played to its end */
  await wait(() => window.__enc.getState() === 'cine', null, 120).catch(() => log('  no film:', label));
  if (PLAYFILMS) { await wait(() => window.__enc.getState() !== 'cine', null, 900).catch(() => log('  film never ended:', label)); return; }
  await sleep(3600);
  const r = await p.evaluate(() => { const e = document.getElementById('cineSkip'); if (!e) return null; const b = e.getBoundingClientRect(); return b.width ? { x: b.x + b.width / 2, y: b.y + b.height / 2 } : null; });
  if (r) { await press(r.x, r.y); log('  skipped', label); } else { await p.keyboard.press('Escape'); log('  skipped', label, 'with Esc'); }
  await wait(() => window.__enc.getState() !== 'cine', null, 300).catch(() => log('  film still on:', label));
}

await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await wait(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, 900);
log('play, ready', PHONE ? '' : '(mouse ' + ((await locked()) ? 'LOCKED' : 'free') + ')');

/* (build 13, R43) CLOSING UP: the two chairs put up, the coffees picked up by the till, the amulet beside them, Spirit Vision on
   Darren behind his counter, the coffees to his table; the turn's film into keep him safe */
if (PART.includes('close')) {
  await frames(8); await sleep(2500); await pic('close-start');
  await walk([[0.9, 0.7], [0.45, -0.25]], 'to the middle table');
  await tapMark('chairA'); await sleep(1400); await pic('close-chairA'); await idle(); await pic('close-talked');
  await walk([[-0.6, 0.9]], 'to the window table');
  await tapMark('chairB'); await sleep(1400); await idle(); await pic('close-chairs');
  await walk([[0.3, -1.8], [-1.25, -3.55]], 'to the counter by the till');
  await tapMark('coffee'); await sleep(900); await pic('close-coffee');
  await tapMark('amuletShelf'); await idle(); await pic('close-amulet');
  /* (build 13's debug: the sight counts only with Darren in view, as the order and its waypoint say, so he turns to him as a
     player would: opened at the shelf it waits) */
  await tapEl('#visionBtn'); await sleep(1500); await turnToDarren();
  await wait(() => (window.__enc.stage.info().heard || []).includes('zv52o6'), null, 90).catch(() => log('  no zv52o6'));
  await sleep(600); await pic('close-vision');
  await tapEl('#visionBtn'); await sleep(1500); await idle();
  await walk([[0.3, -2.0], [0.62, -1.0]], 'to his table');
  await tapMark('coffeeTable'); await sleep(1500); await pic('close-down');
  await filmThrough('the turn');
  await wait(() => window.__enc.stage.info().story.phase === 'safe' && window.__enc.getState() === 'play', null, 300).catch(() => log('  no safe'));
  log('close done');
}
if (PART.includes('safe')) {
  if (!PART.includes('close')) await p.evaluate(() => window.__enc.stage.setPhase('safe'));
  await frames(8); await sleep(2500); await pic('safe-start');
  await tapMark('table'); await idle(); await pic('safe-table');
  await tapMark('lay'); await idle(); await sleep(1200); await pic('safe-laid');
  /* (build 13's debug: laid before the bench his head is about 2 m from where the table left him, past the mark's 1.8 m
     reach, so he steps up to it first, as a player walks to a mark before pressing it) */
  await walkNear('check', 1.1);
  await tapMark('check'); await idle(); await pic('safe-checked');
  await tapEl('#visionBtn'); await wait(() => (window.__enc.stage.info().heard || []).includes('zv52k1'), null, 60).catch(() => log('  no zv52k1'));
  await sleep(2200); await pic('safe-vision');
  await tapEl('#visionBtn'); await sleep(1800); await idle(); await pic('safe-visionshut');
  await tapMark('draw');
  log('safe done');
}
if (PART.includes('tug')) {
  if (!PART.includes('safe')) await p.evaluate(() => window.__enc.stage.setPhase('tug'));
  await wait(() => window.__enc.kit.eventActive(), null, 120).catch(() => log('  no event'));
  await sleep(1500); await pic('tug-brief');
  await tapEl('#evBtn'); await sleep(900); await pic('tug-start');
  const r = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return d && d.kind; }) === 'rhythm' ? await rhythmPlay() : await tugPlay(); log('  tug', JSON.stringify(r));
  await filmThrough('the call'); await filmThrough('the teaching');
  await wait(() => window.__enc.stage.info().story.phase === 'sit' && window.__enc.getState() === 'play', null, 300).catch(() => log('  no sit'));
  log('tug done');
}
if (PART.includes('sit')) {
  if (!PART.includes('tug')) { await p.evaluate(() => window.__enc.stage.setPhase('sit')); await toPlay(p, 1500000); }
  await frames(8); await sleep(2500); await pic('sit-start');
  /* behind the counter to the tap, round its open end; then back to his chair */
  await walk([[0.55, -3.7], [0.4, -5.3], [-1.5, -5.4]], 'to the tap');
  await tapMark('tap'); await idle(); await sleep(800); await pic('sit-water');
  await walk([[0.4, -5.3], [0.55, -3.7], [0.62, -2.3]], 'back to his chair');
  await tapMark('besidehim'); await sleep(1500); await pic('sit-down');
  await wait(() => window.__enc.stage.info().story.phase === 'ask', null, 120).catch(() => log('  no ask'));
  log('sit done');
}
if (PART.includes('ask')) {
  if (!PART.includes('sit')) { await p.evaluate(() => window.__enc.stage.setPhase('ask')); }
  await wait(() => /Spirit Vision/.test(((document.querySelector('#objective .obox') || {}).textContent || '')), null, 120).catch(() => log('  no order to look'));
  await sleep(800); await pic('ask-order');
  await tapEl('#visionBtn'); await sleep(1600); await pic('ask-thread');
  await wait(() => window.__enc.getState() === 'decide', null, 120).then(() => log('decision open')).catch(() => log('  no decision'));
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
  await wait(() => ['result', 'complete'].includes(window.__enc.getState()), null, 900).then(() => log('the card')).catch(() => log('  NO CARD'));
  await sleep(2500); await pic('card' + OPT);
}
log('errors', errs.length ? errs.join('\n') : 'none');
await b.close(); process.exit(errs.length ? 1 : 0);
