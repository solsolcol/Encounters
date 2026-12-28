/* v29.1 (R124, from R117's desktop pass): WHERE A HELD PERSON STANDS AGAINST THE FILM'S BLACK BARS. Episode 5 chapter 1's
   films solve each key's `hold` so its points stand inside 0.88 of the half-height (c_yfilm.js f1PullOf / f1NeedTh), but a
   film draws its black bars over 11 % of the screen at the top and the bottom, so only 0.78 of the half-height is seen: a
   point held between the two is held under a bar (Marcus's head through the cord film's shots of Grace, "HOLD: Grace and
   Marcus", plan §9.3). The chapter booted at W x H (a phone with touch below 600 wide), a film reached as e5c1films reaches
   it (JOB: cord, home: the breaking's bookmark; keepsake: the room's; open: the opening film from Start), sought to each of TIMES; there each person's drawn
   skin (every 3rd point, posed) carried to the screen through the lens (behind it left out), their extents in NDC, and the
   bars' inner edges measured from the page; a person whose head stands past the bar's edge is named.
     ENC_DIST=<snap> CHROMIUM_PATH=... JOB=cord TIMES=13,18.3,27.2,34 [W=1280 H=800] [CHFILE=<e5c1.js>] [OUT=dir]
       sh tools/bslot.sh node tools/probes/holdband.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const W = +(process.env.W || 1280), H = +(process.env.H || 800), PHONE = W < 600, JOB = process.env.JOB || 'cord';
const TIMES = (process.env.TIMES || '13,18.3,27.2,34').split(',').map(Number);
const OUT = process.env.OUT || '/tmp/holdband'; fs.mkdirSync(OUT, { recursive: true });
const WAY = { keepsake: 'room:w,l,p,g,h,k,v', cord: 'breaking', home: 'breaking', open: null };
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: true, isMobile: true } : { viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
if (process.env.CHFILE) { const src = fs.readFileSync(process.env.CHFILE); await p.route(/\/assets\/e5c1\.[0-9a-f]+\.js$/, (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: src })); }
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
/* (a hold no lens within its fmax can keep says so once: c_yfilm.js f1Solve) */
p.on('console', m => { if (/e5c1 film/.test(m.text())) console.log('CONSOLE', m.text().slice(0, 240)); });
await p.goto(PAGE + '?ch=e5c1', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
/* (JOB=open: the opening film itself, from Start, as cracks.mjs reaches it) */
if (JOB !== 'open') { await toPlay(p, 1500000); await p.waitForTimeout(8000);
  await p.waitForFunction(() => window.__enc.stage && window.__enc.stage.phase != null, null, { timeout: 900000, polling: 500 });
  await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), WAY[JOB]); }
if (JOB === 'open') { /* the film starts on its own */ }
else if (JOB === 'keepsake') await p.waitForFunction(() => window.__enc.cine.active(), null, { timeout: 900000, polling: 300 });
else {
  await p.waitForFunction((ph) => window.__enc.stage.phase === ph.split(':')[0] && window.__enc.getState() === 'play', WAY[JOB], { timeout: 600000, polling: 500 });
  await p.waitForTimeout(4000);
  console.log('film started', await p.evaluate((k) => window.__enc.kit.film(k), JOB));
}
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 1500000, polling: 250 });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
for (const T of TIMES) {
  await p.evaluate((t) => window.__enc.cine.seek(t), T); await frames(3); await p.waitForTimeout(600);
  const r = await p.evaluate(() => {
    const E = window.__enc, cam = E.camera, S = E.stage; cam.updateWorldMatrix(true, false);
    const V = cam.position.constructor, v = new V(), q = new V(), inv = cam.matrixWorld.clone().invert();
    let y0 = 0, y1 = innerHeight; for (const id of ['barTop', 'barBot']) { const el = document.getElementById(id); if (!el || getComputedStyle(el).display === 'none') continue;
      const rr = el.getBoundingClientRect(); if (rr.height <= 0) continue; if (rr.top <= 1) y0 = Math.max(y0, rr.bottom); else y1 = Math.min(y1, rr.top); }
    const band = [+(1 - 2 * y1 / innerHeight).toFixed(3), +(1 - 2 * y0 / innerHeight).toFixed(3)];
    const P0 = S.films && S.films.people ? S.films.people() : {}, out = { t: +E.cine.t().toFixed(2), fov: +cam.fov.toFixed(1), band, who: {} };
    for (const [k, P] of Object.entries(P0)) { if (!P || !P.group) continue; let shown = true; for (let o = P.group; o; o = o.parent) if (!o.visible) shown = false; if (!shown) continue;
      P.group.updateWorldMatrix(true, true); let x0 = 9, x1 = -9, ya = 9, yb = -9, n = 0, behind = 0, wy = -99;
      /* (and the skin's highest point over the person's own place, world metres: what a hold of the head must reach) */
      const gw = new V(); P.group.getWorldPosition(gw);
      P.group.traverse(o => { if (!o.isMesh || !o.visible) return; const pos = o.geometry.attributes.position;
        for (let i = 0; i < pos.count; i += 3) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i); v.applyMatrix4(o.matrixWorld);
          wy = Math.max(wy, v.y - gw.y);
          q.copy(v).applyMatrix4(inv); if (q.z > -0.05) { behind++; continue; } v.project(cam); n++;
          x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); ya = Math.min(ya, v.y); yb = Math.max(yb, v.y); } });
      if (n) out.who[k] = { x: [+x0.toFixed(3), +x1.toFixed(3)], y: [+ya.toFixed(3), +yb.toFixed(3)], top: +wy.toFixed(3), behind, onScreen: x1 > -1 && x0 < 1 && yb > band[0] && ya < band[1],
        topUnderBar: yb > band[1] && ya < band[1] && x1 > -1 && x0 < 1 }; }
    return out; });
  console.log(JSON.stringify(r));
  await p.screenshot({ path: `${OUT}/${JOB}-${W}x${H}-${T}.png`, timeout: 240000 });
}
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
