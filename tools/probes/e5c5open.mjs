/* e5c5open.mjs (v33.0, M7) · EPISODE 5 CHAPTER 5'S OPENING FILM PHOTOGRAPHED AT NAMED MOMENTS: the taxi's back seat, the
   porch, the desk, the lift, the corridor and their doors. The chapter opened fresh (?ch=e5c5), Start pressed, the film
   let play; at each moment it is held (cine.seek on its own clock), two frames drawn, photographed, and let go on.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium [PHONE=1] [DPR=2] [AT=<list>] OUT=<dir> node tools/probes/e5c5open.mjs
   AT: moments as a field of the film's clock (stage.films.OP: zv55o1, porch, desk, lift, hall, doors, mine, end ...)
   and an offset ('zv55o1+3.3', 'porch+3'), or seconds ('2.6'). Every page error counted; the run exits 1 on any. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const PHONE = !!process.env.PHONE, DPR = +(process.env.DPR || (PHONE ? 2 : 1)), OUT = process.env.OUT || '/tmp/e5c5open';
fs.mkdirSync(OUT, { recursive: true });
const AT = (process.env.AT || '2.8,zv55o1+3.3,zv55o1+4.6,porch-0.4,porch+0.6,porch+2.4,porch+4.2,desk+1.0,lift+1.0,hall+0.8,doors+0.4,mine+1.0').split(',');
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: DPR });
const p = await ctx.newPage(); let errs = 0;
p.on('pageerror', e => { errs++; log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error') { errs++; log('CONSOLE', m.text().slice(0, 240)); } });
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.stage.films.OP, null, { timeout: 900000, polling: 300 });
/* (R14 of the finale) SEAT='{"cabF":0.1}': her seats' numbers (c_yfilm.js SEAT55) set as the film starts, to try a place */
if (process.env.SEAT) log('seat', await p.evaluate((v) => JSON.stringify(Object.assign(window.__enc.stage.dbg.seat, JSON.parse(v))), process.env.SEAT));
const T = await p.evaluate(() => JSON.parse(JSON.stringify(window.__enc.stage.films.OP)));
const at = [];
for (const a of AT) { const m = /^([a-zA-Z_][a-zA-Z0-9_]*)?([+-][0-9.]+)?$/.exec(a.trim()); if (!m) continue;
  if (m[1] && !Number.isFinite(T[m[1]])) { log('no field', a); continue; }
  at.push([a, (m[1] ? T[m[1]] : 0) + (m[2] ? +m[2] : 0) + (!m[1] && !m[2] ? +a : 0)]); }
at.sort((x, y) => x[1] - y[1]);
log('opening end', T.end.toFixed(1), 'moments', at.map(q => q[0] + '@' + q[1].toFixed(1)).join(' '));
let n = 0;
for (const [name, t] of at) {
  const ok = await p.waitForFunction((t) => { const E = window.__enc; return E.getState() !== 'cine' || E.cine.t() >= t; }, t, { polling: 'raf', timeout: 900000 }).then(() => true).catch(() => false);
  if (!ok) { log('did not reach', name); continue; }
  const st = await p.evaluate(() => { const E = window.__enc; if (E.getState() !== 'cine') return null; E.cine.seek(E.cine.t()); return { t: E.cine.t() }; });
  if (!st) { log('the film ended before', name); break; }
  await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const f = `${OUT}/O${PHONE ? 'p' : 'd'}-${String(++n).padStart(2, '0')}-${name.replace(/[^a-z0-9+.-]/gi, '_')}.png`;
  await p.screenshot({ path: f, timeout: 300000 }); log('shot', name, 'at', st.t.toFixed(2), f.split('/').pop());
  /* HEADS=1: where each shown person's head (and each named point) falls in the picture, as the lens's own -1..1 across and
     up (the film's bars cover the top and bottom 11 %: a head past 0.78 up or down is under them) */
  /* PEOPLE=1: the street's people (b_world.js PPL55: groups named 'the street: ...'), shown or not, where they stand, how
     far from the lens and where they fall in the picture */
  if (process.env.PEOPLE) log('  people', await p.evaluate(() => { const E = window.__enc, D = E.stage.dbg, V = new D.THREE.Vector3(), out = [];
    const c = E.camera.getWorldPosition(new D.THREE.Vector3());
    E.scene.traverse(o => { if (!o.isGroup || !/^the street: /.test(o.name || '')) return;
      if (!o.visible) { out.push(o.name.slice(12) + ' hidden'); return; }
      o.getWorldPosition(V); const d = V.distanceTo(c); V.y += 1.6; V.project(E.camera);
      out.push(o.name.slice(12) + ' at ' + o.position.x.toFixed(1) + ',' + o.position.z.toFixed(1) + ' ' + d.toFixed(1) + ' m, picture ' + V.x.toFixed(2) + ',' + V.y.toFixed(2) + (Math.abs(V.x) < 1 && Math.abs(V.y) < 1 && V.z < 1 ? ' IN' : '')); });
    return out.join(' | '); }));
  if (process.env.HEADS) log('  heads', await p.evaluate(() => { const E = window.__enc, D = E.stage.dbg, V = new D.THREE.Vector3(), out = {};
    for (const k of Object.keys(D.cast)) { const P = D.cast[k]; if (!P || !P.group || !P.group.visible) continue;
      let hb = null; P.group.traverse(o => { if (!hb && o.isBone && /head$/i.test(o.name)) hb = o; });
      if (!hb) continue; hb.getWorldPosition(V); const w = V.clone(); V.project(E.camera);
      out[k] = { x: +V.x.toFixed(2), y: +V.y.toFixed(2), z: +V.z.toFixed(3), at: [+w.x.toFixed(2), +w.y.toFixed(2), +w.z.toFixed(2)] }; }
    const c = E.camera.getWorldPosition(new D.THREE.Vector3()), d = E.camera.getWorldDirection(new D.THREE.Vector3());
    out.cam = { at: [+c.x.toFixed(2), +c.y.toFixed(2), +c.z.toFixed(2)], dir: [+d.x.toFixed(2), +d.y.toFixed(2), +d.z.toFixed(2)], fov: +E.camera.fov.toFixed(1), aspect: +E.camera.aspect.toFixed(3) };
    return JSON.stringify(out); }));
  await p.evaluate(() => window.__enc.cine.resume());
}
log('ERRORS', errs); await b.close(); process.exit(errs ? 1 : 0);
