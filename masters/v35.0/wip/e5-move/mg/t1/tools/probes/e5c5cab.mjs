/* e5c5cab.mjs (v33.0, R12) · CHERYL IN THE TAXI'S BACK SEAT, SEATED ON HER POSED SKIN (CLAUDE.md, v16.8: "Seat a sitter
   on his posed skin"): the opening film held at moments in the cab (TS), her seated take (`seat`, Sit_Cab) as the film
   lays it (c_yfilm.js seatF: her head at the cabin's height), moved along the way she faces by each FWD, and clipscan's own
   measure (its ANALYSE) read round her: her crossings with the cab's seats and body (how many, how deep). The film's frame
   puts her back every frame, so each offset is laid in the same task as the measure that reads it. (No pictures here: the
   film owns the lens; the offset chosen is photographed through the film's own shots once it is built.)
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [TS=3,7,11] [FWDS=-0.15,-0.1,...] OUT=<dir> node tools/probes/e5c5cab.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { swapAssets } from './swap.mjs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const TS = (process.env.TS || '3,7,11').split(',').map(Number);
const FWDS = (process.env.FWDS || '-0.2,-0.15,-0.1,-0.05,0,0.05,0.1,0.15').split(',').map(Number);
const OUT = process.env.OUT || '/tmp/e5c5cab'; fs.mkdirSync(OUT, { recursive: true });
const CS = fs.readFileSync(new URL('./clipscan.mjs', import.meta.url), 'utf8'), A0 = CS.indexOf('const ANALYSE = '), A1 = CS.indexOf('\n};\n', A0);
const ASRC = CS.slice(A0 + 'const ANALYSE = '.length, A1 + 2);
/* (the offset laid, then the measure, in one task of the page: no frame of the film's between them) */
const HELD = (0, eval)('(args) => { window.__cabHold && window.__cabHold(); return (' + ASRC + ')(args); }');
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
await swapAssets(p);
p.on('pageerror', e => errs.push(String(e).slice(0, 200)));
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 900000, polling: 200 });
await p.addStyleTag({ content: '#hud,#caption,#objective,#reticle,#hotMarks,#aimDot,.soundBtn,#menuBtn,#bagBtn,#eyeBtn,#skipBtn,#cineSkip{visibility:hidden !important}' }).catch(() => {});
const res = [];
for (const tt of TS) {
  await p.waitForFunction((t) => window.__enc.cine.t() >= t || window.__enc.getState() !== 'cine', tt, { polling: 'raf', timeout: 600000 });
  const base = await p.evaluate((tt) => { const E = window.__enc; E.cine.seek(tt); const P = E.stage.dbg.cast.cheryl, g = P.group;
    return { t: E.cine.t(), x: g.position.x, y: g.position.y, z: g.position.z, ry: g.rotation.y, vis: g.visible }; }, tt);
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const base2 = await p.evaluate(() => { const g = window.__enc.stage.dbg.cast.cheryl.group; return { x: g.position.x, y: g.position.y, z: g.position.z, ry: g.rotation.y, vis: g.visible }; });
  log('t', tt, 'her place', JSON.stringify(base2));
  if (!base2.vis) { log('t', tt, 'she is not drawn here'); continue; }
  for (const fwd of FWDS) {
    await p.evaluate(({ b, fwd }) => { const g = window.__enc.stage.dbg.cast.cheryl.group;
      window.__cabHold = () => { g.position.set(b.x + Math.sin(b.ry) * fwd, b.y, b.z + Math.cos(b.ry) * fwd); g.updateMatrixWorld(true); }; }, { b: base2, fwd });
    const X = await p.evaluate(HELD, [0.05, 1.4, 0.05, base2.x, base2.z]).catch(e => ({ pairs: [], err: String(e) }));
    const mine = (X.pairs || []).filter(q => /cast:cheryl/.test(q.a.label + ' ' + q.b.label));
    /* where her head is, in the cab's own frame (the frame the films' lens keys are written in: WORLD.cabWorld's inverse) */
    const head = await p.evaluate(() => { window.__cabHold && window.__cabHold(); const S = window.__enc.stage, W = S.plan.WORLD, P = S.dbg.cast.cheryl;
      if (!P.head) return null; const v = new S.dbg.THREE.Vector3(); P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(v);
      const V = S.dbg.THREE.Vector3, o = W.cabWorld([0, 0, 0], new V()), ex = W.cabWorld([1, 0, 0], new V()), ey = W.cabWorld([0, 1, 0], new V()), ez = W.cabWorld([0, 0, 1], new V());
      const d = [v.x - o.x, v.y - o.y, v.z - o.z], ax = [ex.x - o.x, ex.y - o.y, ex.z - o.z], ay = [ey.x - o.x, ey.y - o.y, ey.z - o.z], az = [ez.x - o.x, ez.y - o.y, ez.z - o.z];
      const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      return [dot(d, ax), dot(d, ay), dot(d, az)].map(x => +x.toFixed(3)); });
    const row = { t: tt, fwd, head, hits: mine.reduce((s, q) => s + q.hits, 0), pairs: mine.map(q => [q.a.label.slice(0, 44), q.b.label.slice(0, 44), q.hits, q.at && q.at[1] ? q.at[1].map(v => +v.toFixed(2)) : null]), err: X.err || null };
    res.push(row); log('t', tt, 'fwd', fwd, 'head in the cab', JSON.stringify(head), 'hits', row.hits, JSON.stringify(row.pairs).slice(0, 240));
  }
  /* (the film let go again: a seek holds it, and the next moment would never come) */
  await p.evaluate(() => { window.__cabHold = null; window.__enc.cine.resume(); });
}
fs.writeFileSync(OUT + '/cab.json', JSON.stringify(res, null, 1));
/* the best: the fewest hits summed over the moments; ties to the smallest move */
const by = {}; for (const r of res) by[r.fwd] = (by[r.fwd] || 0) + r.hits;
const best = +Object.keys(by).sort((a, c) => by[a] - by[c] || Math.abs(a) - Math.abs(c))[0];
log('sum by fwd', JSON.stringify(by), 'best', best);
log('errors', errs.length, errs.slice(0, 2).join(' | '));
await b.close();
