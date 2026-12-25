// look.mjs · the two walkers of e2c5 at their turn, ten moments a fifth of a second apart, from the boy's own height five metres off, at full size: today's and mine by ENC_DIST
import fs from 'node:fs'; import path from 'node:path'; import { chromium } from '/home/user/Encounters/node_modules/playwright/index.mjs'; import { LAUNCH } from '/home/user/Encounters/testlib.mjs'; import { hold, begin, start } from '/home/user/Encounters/tools/gpu/still.mjs';
const O = process.env.FARM_OUT || '/tmp/out'; fs.mkdirSync(O, { recursive: true }); const desk = process.env.DESK, say = (...a) => console.log(...a);
const b = await chromium.launch(LAUNCH), c = await b.newContext(desk ? { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), p = await c.newPage(); p.setDefaultTimeout(240000); p.on('pageerror', e => say('PAGEERROR', e.message.slice(0, 200)));
await hold(p, 'e2c5', say); await begin(p, 'e2c5'); await start(p, say);
for (let i = 0; i < 60; i++) { const s = await p.evaluate(() => { const E = window.__enc; if (E.getState() === 'cine') { E.cine.resume(); E.cine.skip(); } return E.getState(); }); if (s === 'play') break; await p.evaluate(() => window.__roll(20)); }
await p.evaluate(() => window.__roll(60)); say('state', await p.evaluate(() => window.__enc.getState()));
const at = (process.env.AT || '4.6,6.7,-2.3').split(',').map(Number);
for (let i = 0; i < 12; i++) {
  const r = await p.evaluate(([i, at]) => { const E = window.__enc, W = E.stage.walkers; if (W && W[0].u !== undefined) for (const w of W) w.u = 9.42 + i * 0.2; E.yaw.position.set(at[0], 1.62, at[2]); E.yaw.rotation.y = -Math.atan2(at[1] - at[0], at[2] + 6.2); E.pitch.rotation.x = -0.1; window.__roll(1); return W ? W.map(w => [w.u && +w.u.toFixed(2), +w.rig.group.position.x.toFixed(2), +w.rig.group.rotation.y.toFixed(2)]) : 'no walkers'; }, [i, at]);
  await p.evaluate(() => window.__shot && window.__shot()); await p.screenshot({ path: path.join(O, `turn-${desk ? 'desk' : 'phone'}-${String(i).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 86 }); if (i % 4 === 0) say(i, JSON.stringify(r), await p.evaluate(() => { const r = window.__enc.stage.walkers[0].rig; return r.way ? +r.way.lift.toFixed(3) : 'no way'; })); }
await b.close(); say('done');
