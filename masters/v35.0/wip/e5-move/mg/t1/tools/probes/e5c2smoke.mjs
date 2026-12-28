/* v30.0 (E5C2, build 18, R57: "When looking at darren in spirit vision there needs to be some black smoke surrounding darren's
   head"): THE BLACK SMOKE ROUND HIS HEAD, photographed as a player meets it. The chapter booted; a phase applied with its
   marks (`safe:c` slumped on the bench, checked on; `safe:ctl` laid on the floor; `close` behind his counter, faint); the lens
   placed where the player stands (his eye at 1.62) looking at Darren's head, read from his own Head bone; his sight opened by
   the REAL input (a tap on the eye on a phone, V on a desktop); pictures 1.2 s and 2.8 s after; the smoke read from the world
   (its puffs shown, their strength); his sight shut again by the same input. Phone 390 x 844 CSS at two pixels a point (touch),
   desktop 1280 x 800.
     CHROMIUM_PATH=... VIEW=phone|desktop [OUT=dir] [SHOTS=slumped,laid,counter] [ENC_DIST=<snapshot>] sh tools/bslot.sh node tools/probes/e5c2smoke.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const VIEW = process.env.VIEW || 'phone', PHONE = VIEW === 'phone';
const OUT = (process.env.OUT || '/tmp/e5c2smoke') + '-' + VIEW; fs.mkdirSync(OUT, { recursive: true });
/* each shot: [its phase and marks, where he stands (x, z), from how far off the head's height his eye stands is set by 1.62] */
const ALL = { slumped: ['safe:c', 0.9, -1.0], laid: ['safe:c,t,l', 0.8, -2.55], counter: ['close', 0.2, -2.7] };
const pick = process.env.SHOTS ? process.env.SHOTS.split(',') : Object.keys(ALL);
const b = await chromium.launch(LAUNCH);
const ctxo = PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 };
const p = await (await b.newContext(ctxo)).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)); });
let fails = 0; const check = (ok, what) => { console.log((ok ? 'ok   ' : 'FAIL ') + what); if (!ok) fails++; };
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.evaluate(() => { const S = window.__enc.stage; S.__bk = S.blockers.slice(); S.blockers.length = 0; if (window.__enc.handsRoot) window.__enc.handsRoot.visible = false; });
const press = async () => { if (PHONE) { const bb = await p.locator('#visionBtn').boundingBox(); await p.touchscreen.tap(bb.x + bb.width / 2, bb.y + bb.height / 2); } else await p.keyboard.press('v'); };
const smoke = () => p.evaluate(() => { let g = null; window.__enc.stage.world.traverse(o => { if (o.name === 'the smoke round his head (R57)') g = o; });
  if (!g) return null; const sh = g.children.filter(s => s.material.opacity > 0.01);
  return { visible: g.visible, puffs: g.children.length, shown: sh.length, maxOp: +Math.max(0, ...g.children.map(s => s.material.opacity)).toFixed(3) }; });
for (const name of pick) {
  const [mark, x, z] = ALL[name];
  await p.evaluate((m) => window.__enc.stage.applyPhase(m), mark);
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 });
  await frames(6); await p.waitForTimeout(1500);
  /* the lens where he stands, on Darren's head (his Head bone as drawn) */
  const H = await p.evaluate(([x, z]) => { const E = window.__enc, S = E.stage, PP = S.films.people(), P = (Array.isArray(PP) ? PP : Object.values(PP)).find(q => q && q.key === 'p52darren'); const v = P.head.getWorldPosition(new P.head.position.constructor());
    if (!S.__g0) S.__g0 = S.groundAt; S.groundAt = () => 0;
    E.yaw.position.set(x, 1.62, z); E.yaw.rotation.y = Math.atan2(-(v.x - x), -(v.z - z)); E.pitch.rotation.x = Math.atan2(v.y - 1.62, Math.hypot(v.x - x, v.z - z));
    return [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3)]; }, [x, z]);
  await frames(4);
  await p.screenshot({ path: `${OUT}/${name}-0-shut.png` });
  const before = await smoke();
  await press();
  await p.waitForFunction(() => { const v = window.__enc.vision(); return v && v.on; }, null, { timeout: 30000, polling: 100 }).catch(() => {});
  check(await p.evaluate(() => { const v = window.__enc.vision(); return !!(v && v.on); }), `${name}: his sight opened by the ${PHONE ? 'tap on the eye' : 'key V'}`);
  await p.waitForTimeout(1200); await frames(2);
  await p.screenshot({ path: `${OUT}/${name}-1-sight.png` });
  await p.waitForTimeout(1600); await frames(2);
  await p.screenshot({ path: `${OUT}/${name}-2-sight.png` });
  const during = await smoke();
  console.log(name, 'head', JSON.stringify(H), 'shut', JSON.stringify(before), 'open', JSON.stringify(during));
  check(!!during && during.visible && during.shown >= 8, `${name}: the smoke drawn round his head (${during && during.shown} puffs, strongest ${during && during.maxOp})`);
  await press();
  await p.waitForFunction(() => { const v = window.__enc.vision(); return v && !v.on && v.r < 0.01; }, null, { timeout: 30000, polling: 100 }).catch(() => {});
  await frames(3);
}
await p.evaluate(() => { const S = window.__enc.stage; if (S.__g0) S.groundAt = S.__g0; if (S.__bk) S.blockers.push(...S.__bk); });
console.log('errors', JSON.stringify(errs.slice(0, 10)));
check(errs.length === 0, 'no page errors');
await b.close();
process.exit(fails ? 1 : 0);
