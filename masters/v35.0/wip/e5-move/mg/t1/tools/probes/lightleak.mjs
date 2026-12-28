/* v29.1 (R124, tools/probes/leakdiag.mjs MODE=lights): WHAT CHAPTER 1'S LEFT FIRE LIGHT DOES TO A LATER CHAPTER. The page
   always builds episode 1 chapter 1 first, and its fire light (ch1.js: a PointLight added to the scene, never freed by its
   dispose) stays in the scene when a Continue builds the saved chapter: orange (0xff7a26), 11.81 (its flicker where it
   stopped), reaching 16 m, at (-1.2, 0.95, -7.5). A probe's ?ch= builds the chapter alone, so no picture of the work ever
   had it. Each chapter of CHS booted alone on a phone, played to its landing (or the phase PH), photographed; then the light
   laid in exactly as chapter 1 leaves it, photographed again from the same frame; the two pictures written for a diff.
     ENC_DIST=<snap> CHROMIUM_PATH=... CHS=e4c2,e5c1,e3c5 [PH='e4c2=clearing:k,b,tA,x;e3c5=care:water'] [OUT=dir]
       sh tools/bslot.sh node tools/probes/lightleak.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const CHS = (process.env.CHS || 'e4c2,e5c1,e3c5').split(',');
const PH = Object.fromEntries((process.env.PH || '').split(';').filter(Boolean).map(q => q.split('=')));
const OUT = process.env.OUT || '/tmp/lightleak'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
for (const ch of CHS) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(PAGE + '?ch=' + ch, { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
  await p.evaluate(() => document.getElementById('startBtn').click());
  await toPlay(p, 1500000); await p.waitForTimeout(6000);
  if (PH[ch]) { await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), PH[ch]); await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 900000, polling: 300 }); await p.waitForTimeout(8000); }
  /* the world moves between two pictures (breath, flicker): a second picture without the light measures that motion, so the
     light's own change is what the third differs by beyond it */
  const shot = async (tag) => { await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); await p.screenshot({ path: `${OUT}/${ch}-${tag}.png`, timeout: 240000 }); };
  await shot('alone'); await p.waitForTimeout(1500); await shot('alone2');
  const added = await p.evaluate(() => { const E = window.__enc; let PL = null; E.scene.traverse(o => { if (!PL && o.isPointLight) PL = o.constructor; });
    if (!PL) return 'no PointLight class found in the scene';
    const L = new PL(0xff7a26, 11.81, 16, 1.7); L.position.set(-1.2, 0.95, -7.5); E.scene.add(L); window.__leak = L;
    const w = E.camera.getWorldPosition(E.camera.position.clone()); return { at: [w.x, w.y, w.z].map(x => +x.toFixed(2)), dist: +Math.hypot(w.x + 1.2, w.y - 0.95, w.z + 7.5).toFixed(2) }; });
  await p.waitForTimeout(1500);
  await shot('withleak');
  console.log(ch, 'the light added:', JSON.stringify(added), 'errors', errs.length ? errs.slice(0, 3).join(' | ') : 'none');
  await ctx.close();
}
await b.close();
