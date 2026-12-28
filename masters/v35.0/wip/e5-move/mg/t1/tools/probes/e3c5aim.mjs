/* v29.1 (R124, the code review's lead): WHERE THE LOOK LANDS AFTER THE INCENSE, AGAINST THE ONE BOWL A PRESS ANSWERS. Since
   R112 one press gives the three sticks, and only the first still owed is live (sand_<kid>, pressAim, aim 0.16); the look
   after the incense went to the middle one's bowl. Episode 3 chapter 5 on a DESKTOP (1280 x 800, a mouse and keys, no
   touch), the care bookmark with the water and the drinks done applied (the incense next); stood within the packet's
   reach (a harness teleports; the press is real), the lens turned onto the packet, E pressed; once the order turns to the
   sticks and he is free: every sand bowl's spot read as the engine reads it (main.js hotspotOff: the angle from the lens's
   forward to the spot; live = enabled, in reach, inside its aim), the picture taken, then E pressed again with the lens
   left where the game put it, and whether the sticks begin (care.busy, the first receipt).
     ENC_DIST=<snap> CHROMIUM_PATH=... [SWAPJS=e3c5=<file>] [OUT=dir] sh tools/bslot.sh node tools/probes/e3c5aim.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e3c5aim'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
await p.goto(PAGE + '?ch=e3c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await sleep(4000);
await p.evaluate(() => window.__enc.stage.applyPhase('care:water,d.red,d.shy,d.little,care'));
const info = () => p.evaluate(() => { const i = window.__enc.stage.info(); return { st: window.__enc.getState(), phase: i.phase, care: i.care, obj: ((document.querySelector('#objective .obox') || document.getElementById('objTxt') || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60) }; });
await p.waitForFunction(() => { const E = window.__enc; const i = E.stage.info(); return E.getState() === 'play' && i.care && i.care.step === 'light' && !i.care.busy; }, null, { timeout: 900000, polling: 300 });
await sleep(3000);
say('landed', JSON.stringify(await info()));
/* stood within the packet's reach, the lens onto it (what walking and a mouse's look do) */
await p.evaluate(() => { const E = window.__enc, h = E.stage.hotspots.find(q => q.id === 'packet');
  E.yaw.position.x = h.pos.x + 0.55; E.yaw.position.z = h.pos.z + 0.75;
  const dx = h.pos.x - E.yaw.position.x, dz = h.pos.z - E.yaw.position.z, ey = E.yaw.position.y + 0.0;
  E.yaw.rotation.y = Math.atan2(-dx, -dz); E.pitch.rotation.x = Math.atan2(h.pos.y - 1.62, Math.hypot(dx, dz)); });
await sleep(1500);
await p.keyboard.press('KeyE');
say('E on the packet');
await p.waitForFunction(() => { const i = window.__enc.stage.info(); return i.care && i.care.step === 'stick' && !i.care.busy && window.__enc.getState() === 'play'; }, null, { timeout: 900000, polling: 250 });
await sleep(2500);
const read = () => p.evaluate(() => {
  const E = window.__enc, cam = E.camera; cam.updateMatrixWorld(true);
  const V = cam.position.constructor, f = new V(), c = new V(); cam.getWorldDirection(f); cam.getWorldPosition(c);
  return E.stage.hotspots.filter(h => /^sand_/.test(h.id)).map(h => { const t = new V(h.pos.x - c.x, (h.pos.y ?? 1.0) - c.y, h.pos.z - c.z).normalize();
    const off = Math.acos(Math.max(-1, Math.min(1, f.dot(t)))), d = Math.hypot(E.yaw.position.x - h.pos.x, E.yaw.position.z - h.pos.z), en = !!(h.enabled && h.enabled());
    return { id: h.id, enabled: en, off: +off.toFixed(3), aim: h.aim, reach: +d.toFixed(2), radius: h.radius, live: en && off < h.aim && d < h.radius }; }); });
const bowls = await read();
say('after the incense', JSON.stringify(await info()), JSON.stringify(await p.evaluate(() => [window.__enc.yaw.position.x, window.__enc.yaw.position.z, window.__enc.yaw.rotation.y, window.__enc.pitch.rotation.x].map(x => +x.toFixed(3)))));
for (const q of bowls) say('  ', JSON.stringify(q));
await p.screenshot({ path: `${OUT}/after-incense.png`, timeout: 240000 });
const live = bowls.find(q => q.live);
say(live ? 'A PRESS HERE ANSWERS ' + live.id : 'NO BOWL ANSWERS A PRESS WHERE THE LOOK LANDED');
await p.keyboard.press('KeyE');
await sleep(4000);
const after = await info();
say('E pressed where the look landed:', JSON.stringify(after), after.care && (after.care.busy || /i\.red/.test(after.care.done)) ? 'THE STICKS BEGAN' : 'NOTHING HAPPENED');
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
