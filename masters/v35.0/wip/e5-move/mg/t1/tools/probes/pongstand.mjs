/* v29.1 (R112): PONG STANDING WHERE HE SAT, in episode 4 chapter 2. He sits on the floor at Lersi Chin's side until the
   clearing's white, stands there under it (his file has no take for getting up off a floor), and walks to the shutter at
   the warning. This probe: the chapter booted, the clearing's bookmark applied (examined, not yet cleared), every person
   waited for; then
     1. his skin STANDING on his floor spot, measured in the shop's frame: its lowest point (on the tiles), how many of its
        points stand inside the stool behind him (buildShop's, 0.4 m square, 0.72 m tall), and the nearest it comes to
        Lersi Chin's skin (every 5th point of each);
     2. the clearing film played from play and sought every STEP seconds: at each, whether any of his bones (head, hips,
        hands, feet) is inside the film's lens, and whether he is seated; a picture wherever he is in it after the white;
     3. play after the film, from the film's own end: a picture of play's view as it lands (his look untouched), and (on a
        phone) one turned to him.
     ENC_DIST=<snap> CHROMIUM_PATH=... VIEW=phone|desktop [OUT=dir] [STEP=0.5] [SWAPJS=e4c2=src/chapters/e4/e4c2.js]
       sh tools/bslot.sh node tools/probes/pongstand.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const VIEW = process.env.VIEW || 'phone', PHONE = VIEW === 'phone';
const OUT = (process.env.OUT || '/tmp/pongstand') + '-' + VIEW; fs.mkdirSync(OUT, { recursive: true });
const STEP = +(process.env.STEP || 0.5);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const T0 = Date.now(), el = () => ((Date.now() - T0) / 1000).toFixed(0) + 's';
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForTimeout(5000);
await p.evaluate(() => window.__enc.stage.applyPhase('clearing:k,b,tA,x'));
await p.waitForFunction(() => { const S = window.__enc.stage; return window.__enc.getState() === 'play' && S.cast.pong && S.cast.pong.ready && S.cast.lersi && S.cast.lersi.ready; }, null, { timeout: 900000, polling: 500 });
await frames(3);
/* 1 · standing on his floor spot */
await p.evaluate(() => { const P = window.__enc.stage.cast.pong; P.seated = false; P.sitW = 0; P.sitOff = null; P.walk = null; });
await frames(4);
const m = await p.evaluate(() => {
  const S = window.__enc.stage, W = S.film.worldS;
  const pts = (P, step) => { const out = []; P.group.updateWorldMatrix(true, true);
    P.model.traverse(o => { if (!o.isSkinnedMesh) return; o.skeleton.update(); const n = o.geometry.attributes.position.count;
      for (let i = 0; i < n; i += step) { const v = o.getVertexPosition(i, o.position.clone()); v.applyMatrix4(o.matrixWorld); W.worldToLocal(v); out.push([v.x, v.y, v.z]); } }); return out; };
  const pp = pts(S.cast.pong, 1), lp = pts(S.cast.lersi, 5), PS = S.film.PSTOOL;
  const inStool = pp.filter(v => Math.abs(v[0] - PS.x) < 0.2 && Math.abs(v[2] - PS.z) < 0.2 && v[1] < 0.72).length;
  let best = 1e9, at = null;
  for (let i = 0; i < pp.length; i += 5) { const a = pp[i]; for (const c of lp) { const d = Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]); if (d < best) { best = d; at = [a.map(x => +x.toFixed(3)), c.map(x => +x.toFixed(3))]; } } }
  return { n: pp.length, low: +Math.min(...pp.map(v => v[1])).toFixed(4), top: +Math.max(...pp.map(v => v[1])).toFixed(3), inStool,
           nearestLC: +best.toFixed(3), at, pos: [S.cast.pong.group.position.x, S.cast.pong.group.position.z].map(x => +x.toFixed(3)) };
});
console.log(el(), 'STANDING', JSON.stringify(m));
await p.evaluate(() => { const P = window.__enc.stage.cast.pong; P.seated = true; P.sitW = 1; });
/* 2 · the clearing film, sought */
console.log(el(), 'film', await p.evaluate(() => window.__enc.kit.film('clear')));
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
const dur = await p.evaluate(() => window.__enc.cine.dur());
let seenUp = 0, firstUp = null;
for (let t = 0.2; t < dur - 0.05; t += STEP) {
  await p.evaluate((t) => window.__enc.cine.seek(t), t);
  await frames(2);
  const s = await p.evaluate(() => {
    const E = window.__enc, P = E.stage.cast.pong, cam = E.camera, T = P.group.position.constructor;
    cam.updateMatrixWorld(true); P.group.updateWorldMatrix(true, true);
    const hit = []; P.model.traverse(o => { if (o.isBone && /Head$|Hips$|LeftHand$|RightHand$|LeftFoot$|RightFoot$/.test(o.name)) {
      const v = o.getWorldPosition(new T()).project(cam); if (Math.abs(v.x) < 1 && Math.abs(v.y) < 1 && v.z < 1) hit.push(o.name.replace(/^.*:/, '')); } });
    return { t: +E.cine.t().toFixed(2), seated: P.seated, sitW: +P.sitW.toFixed(2), vis: P.group.visible, inLens: hit, fade: +(parseFloat(getComputedStyle(document.getElementById('cineFade')).opacity) || 0).toFixed(2) };
  });
  if (!s.seated && firstUp == null) firstUp = s.t;
  if (s.inLens.length || !s.seated !== !!firstUp) console.log(el(), 'FILM', JSON.stringify(s));
  if (!s.seated && s.inLens.length && s.vis && seenUp < 8) { await frames(2); await p.screenshot({ path: `${OUT}/film-${s.t.toFixed(1).replace('.', '_')}.png`, timeout: 240000 }); seenUp++; }
}
console.log(el(), 'FIRST STANDING AT', firstUp, 'of', dur.toFixed(2), '; pictures with him standing in the lens:', seenUp);
await p.evaluate(() => { const C = window.__enc.cine; C.seek(C.dur() - 0.05); C.resume(); });
await p.waitForFunction(() => !window.__enc.cine.active() && window.__enc.getState() === 'play', null, { timeout: 900000, polling: 200 });
/* 3 · play as it lands */
const s3 = await p.evaluate(() => { const P = window.__enc.stage.cast.pong; return { seated: P.seated, sitW: P.sitW, pos: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(2)) }; });
await p.screenshot({ path: `${OUT}/play-0.png`, timeout: 240000 }); console.log(el(), 'PLAY', JSON.stringify(s3));
if (PHONE) {
  await p.evaluate(() => { const E = window.__enc, d = Math.PI / 180; E.yaw.rotation.y = -38 * d; E.pitch.rotation.x = -4 * d; });
  await frames(3);
  const s4 = await p.evaluate(() => { const P = window.__enc.stage.cast.pong; return { seated: P.seated, pos: [P.group.position.x, P.group.position.z].map(x => +x.toFixed(2)) }; });
  await p.screenshot({ path: `${OUT}/play-turned.png`, timeout: 240000 }); console.log(el(), 'PLAY TURNED', JSON.stringify(s4));
}
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
