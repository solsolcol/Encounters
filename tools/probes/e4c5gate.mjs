/* v33.0 (R30 of docs/V33.0-E5C5-PLAN.md, 20 Dec 2026). R30 repro: episode 4 chapter 5 on a DESKTOP window (his screenshot: 2000 x 1042 device pixels), the walkway played as
   a player plays it (marks clicked, SMELL clicked), then the gate's film, and the SMELL button read while it runs.
   W, H, DPR set the window; URGE=1 leaves SMELL unpressed so it asks (pulses) before the gate. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT; fs.mkdirSync(OUT, { recursive: true });
const W = +(process.env.W || 1480), H = +(process.env.H || 772), DPR = +(process.env.DPR || 1.35);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: DPR });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const T0 = Date.now(), logf = fs.createWriteStream(OUT + '/log.txt');
const log = (...a) => { const s = ((Date.now() - T0) / 1000).toFixed(0) + 's ' + a.join(' '); console.log(s); logf.write(s + '\n'); };
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const wait = (fn, arg, secs = 240) => p.waitForFunction(fn, arg, { timeout: secs * 1000, polling: 250 });
const idle = () => wait(() => { const S = window.__enc.stage, i = S.info(); return i.queued === 0 && !i.busy && !i.pending && i.t >= i.until; }, null, 400);
async function at(x, z, ry, pt = -0.08) {
  await p.evaluate(([x, z, ry, pt]) => { const E = window.__enc; E.yaw.position.x = x; E.yaw.position.z = z; E.yaw.rotation.y = ry; E.pitch.rotation.x = pt; }, [x, z, ry, pt]);
  await frames(4);
}
/* (on a desktop a player AIMS at the thing and presses E: a click on the picture first asks for the mouse. Turned to it,
   E pressed; the mark clicked only where E did nothing) */
async function clickMark(id, said) {
  let q = await p.evaluate((id) => window.__enc.hotMarkAt(id), id);
  if (q) {
    await p.evaluate((id) => { const E = window.__enc, h = E.stage.hotspots.find(s => s.id === id); const dx = h.pos.x - E.yaw.position.x, dz = h.pos.z - E.yaw.position.z;
      const my = (h.pos.y ?? 1.0) + (h.markY ?? 0.55) - E.yaw.position.y;
      E.yaw.rotation.y = Math.atan2(-dx, -dz); E.pitch.rotation.x = Math.max(-1.0, Math.min(0.6, Math.atan2(my, Math.hypot(dx, dz)) - 0.05)); }, id);
    await frames(4); q = await p.evaluate((id) => window.__enc.hotMarkAt(id), id); }
  if (!q || q.z >= 1) { log('  mark not on screen', id, JSON.stringify(q)); return false; }
  await p.keyboard.press('KeyE'); log('  E pressed at', id); await frames(3);
  if (said && await wait((k) => window.__enc.stage.info().heard.includes(k), said, 25).then(() => true, () => false)) return true;
  await p.mouse.click(q.x, q.y); log('  clicked', id, q.x.toFixed(0), q.y.toFixed(0)); await frames(3);
  if (said && await wait((k) => window.__enc.stage.info().heard.includes(k), said, 25).then(() => true, () => false)) return true;
  /* (neither reached it: what stood in the way is logged, and the thing pressed through the chapter's own hotspot, so the
     film after it can still be read; the way in is not what this probe tests) */
  const why = await p.evaluate((id) => { const E = window.__enc, h = E.stage.hotspots.find(s => s.id === id), sn = E.stage.snap().story;
    const en = h && h.enabled ? h.enabled() : null, r = h && h.onInteract ? h.onInteract() : null;
    return { enabled: en, busy: sn.busy, phase: sn.phase, pressed: r, at: [E.yaw.position.x, E.yaw.position.z].map(v => +v.toFixed(2)) }; }, id);
  log('  pressed through the hotspot', id, JSON.stringify(why)); await frames(3); return true;
}
const btn = () => p.evaluate(() => { const e = document.querySelector('.cBtn'); if (!e) return null; const cs = getComputedStyle(e), r = e.getBoundingClientRect();
  const E = window.__enc;
  return { state: E.getState(), body: document.body.className, cls: e.className, display: cs.display, vis: cs.visibility, op: cs.opacity,
           w: cs.width, h: cs.height, top: cs.top, right: cs.right, left: cs.left, bottom: cs.bottom, tf: cs.transform, anim: cs.animationName,
           mt: cs.marginTop, mr: cs.marginRight, inline: e.getAttribute('style'), rect: [r.x, r.y, r.width, r.height].map(v => Math.round(v)),
           fitDx: cs.getPropertyValue('--fitDx'), fitDy: cs.getPropertyValue('--fitDy'), u: cs.getPropertyValue('--u'), uk: cs.getPropertyValue('--uk') }; });
let n = 0;
async function snap(name) { await frames(2); const f = `${OUT}/${String(++n).padStart(2, '0')}-${name}.png`;
  try { await p.screenshot({ path: f, timeout: 240000 }); } catch { log('  (no picture)'); }
  log('SNAP', name, JSON.stringify(await btn())); }
await p.goto(PAGE + '?ch=e4c5', { waitUntil: 'load', timeout: 240000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await wait(() => { try { return window.__enc.stage.ready(); } catch { return false; } }, null, 900);
log('play, ready');
await at(0, 0.25, 0, -0.06); await frames(8);
await clickMark('ton', 'tn5w1'); await wait(() => window.__enc.stage.info().heard.includes('tn5w1'), null);
await idle(); await clickMark('jun', 'ju5w1'); await wait(() => window.__enc.stage.info().heard.includes('ju5w1'), null);
await wait(() => window.__enc.stage.info().heard.includes('ph5w2'), null); await idle(); await frames(6);
await snap('smell-given');
if (process.env.URGE) {
  await wait(() => document.querySelector('.cBtn') && document.querySelector('.cBtn').classList.contains('urge'), null, 300).catch(() => log('  no urge'));
  await snap('smell-urge');
} else {
  await p.keyboard.press('KeyN'); log('  SMELL by its key, N');
  await wait(() => window.__enc.stage.snap().story.smellT > 0.3, null, 60).catch(() => log('  no smell'));
  await snap('smell-pressed');
}
await at(-7.6, -15.3, Math.PI / 2 + 0.5, 0.1);
await clickMark('gate', 'ph5w5');
await wait(() => window.__enc.stage.info().heard.includes('ph5w5'), null);
await snap('gate-line');
await wait(() => window.__enc.getState() === 'cine', null, 400);
for (let i = 0; i < 6; i++) { await snap('film-' + i); await p.waitForTimeout(1500); }
log('ERRS', errs.length, errs.slice(0, 5).join(' || '));
await b.close();
