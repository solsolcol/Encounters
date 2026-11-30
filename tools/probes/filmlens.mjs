/* v29.0 · R26: A FILM'S MOMENT PHOTOGRAPHED FROM A LENS OF THE PROBE'S OWN, SET ROUND A PERSON (Chad, 30 Nov 2026: "his legs
   clipped out of his robes"). robeout.mjs names the moments a leg stands through a robe, whatever the lens; this takes those
   moments' pictures from where the fault would show: the opening film sought (as a player reaches it, by Start), and at each
   moment the world drawn once more through the probe's lens, the engine's own renderer, scene and camera (its tone and
   colour as the game draws them), read back in the same task (toDataURL) and the film's lens put back as it was. The hands'
   pass and the page's overlays are not in it: this is the world alone.
   Each lens is set in the person's OWN frame (x his left, y up, z his front, metres, from where his group stands):
     LENSES='[["back_low", 0, 0.45, -1.3, 0, 0.5, 0, 50], ...]'   [name, x, y, z, lookX, lookY, lookZ, vertical fov]
     ENC_DIST=<snap> CHROMIUM_PATH=/opt/pw-browsers/chromium T='25.8,26.1' [WHO=phoStand] [CHFILE=<e5c1.js>] [OUT=dir]
       sh tools/bslot.sh node tools/probes/filmlens.mjs
   A phone's window (390 x 844 points at two pixels a point: 780 x 1688). */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const TS = (process.env.T || '').split(',').filter(Boolean).map(Number), WHO = process.env.WHO || 'phoStand';
const LENSES = JSON.parse(process.env.LENSES || '[["back_low",0,0.45,-1.3,0,0.5,0,50],["back_mid",0,1.0,-1.5,0,0.55,0,45],["front",0,0.9,1.6,0,0.6,0,45]]');
const OUT = process.env.OUT || '/tmp/filmlens'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const frames = (n = 2) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
if (process.env.CHFILE) { const CHSRC = fs.readFileSync(process.env.CHFILE, 'utf8');
  await p.route(new RegExp('/assets/e5c1\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: CHSRC })); }
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => { try { return window.__enc.cine.active() && window.__enc.getState() === 'cine' && window.__enc.cine.t() > 0.2; } catch { return false; } }, null, { timeout: 1500000, polling: 250 });
for (const t of TS) {
  await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(3);
  for (const L of LENSES) {
    const url = await p.evaluate(([who, L]) => {
      const E = window.__enc, P = (E.stage.films.people() || {})[who]; if (!P) return null;
      const cam = E.camera, V = cam.position.constructor, keep = { p: cam.position.clone(), q: cam.quaternion.clone(), fov: cam.fov, up: cam.up.clone(), m: cam.matrixAutoUpdate };
      P.group.updateWorldMatrix(true, true);
      const at = P.group.localToWorld(new V(L[1], L[2], L[3])), look = P.group.localToWorld(new V(L[4], L[5], L[6]));
      cam.matrixAutoUpdate = true; cam.up.set(0, 1, 0);
      if (cam.parent) { cam.parent.updateWorldMatrix(true, false); cam.position.copy(cam.parent.worldToLocal(at.clone())); } else cam.position.copy(at);
      cam.updateMatrixWorld(true); cam.lookAt(look);                    // (three's lookAt takes the parent's turn off itself)
      cam.fov = L[7]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
      E.renderer.render(E.scene, cam); const u = E.renderer.domElement.toDataURL('image/png');
      cam.position.copy(keep.p); cam.quaternion.copy(keep.q); cam.fov = keep.fov; cam.up.copy(keep.up); cam.matrixAutoUpdate = keep.m; cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
      return u; }, [WHO, L]);
    if (!url) { console.log('no', WHO, 'at', t); continue; }
    const f = `${OUT}/t${t.toFixed(3)}-${L[0]}.png`; fs.writeFileSync(f, Buffer.from(url.split(',')[1], 'base64')); console.log('PIC', f); } }
console.log('errors', errs.length); for (const e of errs.slice(0, 8)) console.log(' ', e);
await b.close();
process.exit(errs.some(e => e.startsWith('PAGEERROR')) ? 1 : 0);
