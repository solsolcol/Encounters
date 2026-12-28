/* v31.0 (E5C3, R14's debug): THE VISION'S SMOKE, READ IN THE PAGE: the group that carries the force's puffs and his breath (by its
   name), its visibility, its layer, how many puffs are drawn and where, their opacity; and the vision's own state; in the
   fifth floor's phase with the key given and the eye open, and in BACK AWAY.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... node tools/probes/e5c3svdbg.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })).newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
p.on('console', m => { if (/e5c3|vision|spirit/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 200)); });
await p.goto(PAGE + '?ch=e5c3', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 300 });
await p.evaluate(() => window.__enc.stage.applyPhase('fifth:g'));
await p.evaluate(() => { const E = window.__enc; E.yaw.position.x = 0.25; E.yaw.position.z = -71.6; E.yaw.rotation.y = -0.62; });
await p.evaluate(() => window.__enc.kit.vision(true));
await p.waitForFunction(() => { const v = window.__enc.kit.vision(); return v && v.r > 20; }, null, { timeout: 120000, polling: 200 });
const read = () => p.evaluate(() => {
  const E = window.__enc; let g = null; E.scene.traverse(o => { if (o.name && /Spirit Vision \(R14\)/.test(o.name)) g = o; });
  if (!g) return { group: 'NOT FOUND', visionLayer: E.kit && E.kit.visionLayer };
  const kids = g.children.map(s => ({ vis: s.visible, op: +(s.material.opacity || 0).toFixed(3), mask: s.layers.mask, at: [s.position.x, s.position.y, s.position.z].map(v => +v.toFixed(2)), sc: +s.scale.x.toFixed(2) }));
  let anc = []; for (let q = g; q; q = q.parent) anc.push((q.name || q.type) + ':' + q.visible);
  return { groupVisible: g.visible, n: kids.length, shown: kids.filter(k => k.vis).length, first: kids.slice(0, 4), anc, phase: E.stage.info().phase, state: E.getState(), vision: E.kit.vision() };
});
console.log('fifth', JSON.stringify(await read()));
await p.evaluate(() => new Promise(r => setTimeout(r, 1500)));
console.log('fifth+1.5s', JSON.stringify(await read()));
console.log('errors', errs.length ? errs.join(' | ') : 'none');
await b.close(); process.exit(0);
