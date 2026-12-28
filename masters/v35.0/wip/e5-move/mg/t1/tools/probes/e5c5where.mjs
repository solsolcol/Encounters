/* e5c5where.mjs (v33.0, R33) · WHERE THINGS STAND in episode 5 chapter 5's rooms, read from the page (the rooms' own measures:
   the bed, the mirror, the chair, the television, the lamps, the switch, the spawn and every station), so a probe's spots are
   given from the world as built, never guessed.  ENC_DIST=<snapshot> CHROMIUM_PATH=... node tools/probes/e5c5where.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 640, height: 480 } })).newPage();
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
const r = await p.evaluate(() => {
  const E = window.__enc, R = E.stage.dbg.rooms, out = {}, f = (a) => Array.isArray(a) ? a.map(v => +(+v).toFixed(2)) : a;
  for (const [n, q] of Object.entries(R)) out[n] = { bed: q.bed ? { x: +q.bed.x.toFixed(2), foot: +q.bed.foot.toFixed(2), head: +q.bed.head.toFixed(2) } : null,
    mirror: q.mirror ? f(q.mirror.at) : null, chair: f(q.chairAt), tv: f(q.tvAt), sw: f(q.switchAt), lamps: (q.lamps || []).map(f),
    x0: +q.X(0).toFixed(2), x68: +q.X(6.8).toFixed(2), z0: +q.Z(0).toFixed(2), z4: +q.Z(4.0).toFixed(2) };
  const P = E.stage.plan; out.stations = Object.fromEntries(Object.entries(P.STATION).map(([k, v]) => [k, v && v.at ? { x: +v.at.x.toFixed(2), z: +v.at.z.toFixed(2), ry: +v.at.ry.toFixed(2) } : null]));
  out.eye = E.yaw.position.toArray().map(v => +v.toFixed(2));
  return out;
});
console.log(JSON.stringify(r, null, 0));
await b.close();
