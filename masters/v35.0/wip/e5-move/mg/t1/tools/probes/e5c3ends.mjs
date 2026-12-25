/* e5c3ends.mjs (v31.0, M7) · EPISODE 5 CHAPTER 3'S ENDINGS PHOTOGRAPHED AT THEIR MOMENTS: the chapter booted (?ch=e5c3), the
   opening skipped, the lift's phase applied (its Continue: the decision opens in the lobby's lift), the answer END pressed
   as a finger or a click presses it, and the ending's film SOUGHT to each of AT's seconds (every picture a function of the
   film's clock, v6.4), three frames drawn and the wall's eases settled, then photographed; the film's own shot name and the
   people's places written beside each picture. A phone's real page (390 x 844 at two pixels a point) by default; DESK=1 a
   desktop's 1280 x 800.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... END=A AT=2,10,20 OUT=<dir> [DESK=1] sh tools/bslot.sh node tools/probes/e5c3ends.mjs
   (R7) REV='[{"name":"front","pos":[x,y,z],"at":[x,y,z],"fov":34}, ...]': after the film's own picture at each moment,
   REVIEW pictures from free cameras in the room's metres (the pose lab's way: the film's own staging, another lens; every
   overlay hidden), each at the page's full size, so a body is judged from in front of it and from beside it. ARMS=1
   writes every arm found inside skin at each moment (tools/probes/armclip.js), seen or not. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c3ends'; fs.mkdirSync(OUT, { recursive: true });
const K = process.env.END || 'A', DESK = !!process.env.DESK, AT = (process.env.AT || '2,10,20,30').split(',').map(Number);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c3/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const tag = (DESK ? 'desk' : 'phone');
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
const REV = process.env.REV ? JSON.parse(process.env.REV) : null, ARMS = !!process.env.ARMS;
if (ARMS) await p.evaluate(fs.readFileSync(new URL('./armclip.js', import.meta.url), 'utf8'));
if (REV) await p.evaluate(() => {
  const E = window.__enc, R = E.renderer, orig = R.render.bind(R), cam = new E.camera.constructor(40, innerWidth / innerHeight, 0.03, 80);
  R.render = (sc, cm) => { const rv = window.__rev; if (!rv) return orig(sc, cm); if (sc !== E.scene) return;
    cam.position.set(rv.pos[0], rv.pos[1], rv.pos[2]); cam.fov = rv.fov || 40; cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    cam.lookAt(rv.at[0], rv.at[1], rv.at[2]); cam.updateMatrixWorld(true); return orig(sc, cam); };
  const st = document.createElement('style'); st.textContent = 'body * { visibility: hidden !important; } canvas { visibility: visible !important; }'; window.__revStyle = st;
});
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
/* (FILM=door|lift: one of play's own films started as play starts it, kit.film, and sought instead of an ending) */
const FILM = process.env.FILM || '';
if (FILM) { await sleep(800); await p.evaluate((k) => window.__enc.kit.film(k, {}), FILM); }
else await p.evaluate(() => window.__enc.stage.applyPhase('lift'));
if (!FILM) {
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 300 });
await sleep(1200);
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
if (DESK) await p.mouse.click(bt.x, bt.y); else await p.touchscreen.tap(bt.x, bt.y);
}
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 120000, polling: 300 });
await p.waitForFunction(() => window.__enc.cine.t() > 0.2, null, { timeout: 300000, polling: 300 });
const dur = await p.evaluate(() => window.__enc.cine.dur());
console.log('ending', K, 'film', dur.toFixed(2), 's');
for (const t of AT) {
  if (t >= dur) { console.log('past its end', t); continue; }
  await p.evaluate((t) => window.__enc.cine.seek(t), t);
  await frames(3); await sleep(1200);
  const info = await p.evaluate(() => { const S = window.__enc.stage, F = S.films.state(), out = { shot: F.shot, look: F.look, cam: S.dbg.cam ? S.dbg.cam() : null, people: {} };
    for (const [n, P] of Object.entries(S.dbg.cast || {})) if (P && P.group && P.group.visible) {
      out.people[n] = [P.group.position.x, P.group.position.z].map(v => +v.toFixed(2)).concat(P.cur || '');
      /* where the head really is (its bone in the world), so a close shot's hold can be set on it */
      let hb = null; P.group.traverse(o => { if (!hb && o.isBone && /head$/i.test(o.name)) hb = o; });
      if (hb) { hb.updateWorldMatrix(true, false); const e = hb.matrixWorld.elements; out.people[n].push('head', +e[12].toFixed(3), +e[13].toFixed(3), +e[14].toFixed(3)); } }
    return out; });
  const name = `${FILM || 'end' + K}-${String(t).replace('.', '_')}-${tag}`;
  await p.screenshot({ path: `${OUT}/${name}.png` });
  if (ARMS) info.arms = await p.evaluate(() => window.__armclip().map(x => [x.who, x.arm, x.into, x.n, x.seen, x.depth]));
  console.log(name, JSON.stringify(info));
  for (const r of REV || []) {
    await p.evaluate((v) => { window.__rev = v; document.head.appendChild(window.__revStyle); }, r);
    await frames(2); await sleep(400);
    await p.screenshot({ path: `${OUT}/${name}-${r.name}.png` });
    await p.evaluate(() => { window.__rev = null; window.__revStyle.remove(); });
  }
}
console.log(errs.length ? errs.join('\n') : 'ERRORS 0');
await b.close();
