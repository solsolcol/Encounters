/* e5c4people.mjs (v32.0, CP3.4) · A PERSON OF EPISODE 5 CHAPTER 4, PHOTOGRAPHED IN THE GAME FROM AS CLOSE AS A PLAYER CAN
   WALK (CLAUDE.md v26.5), every take of his, alone: the chapter booted to play (the walk in's start), every follower held
   where he stands, the others hidden while one is read, the one parked in a take at a moment of it (the machinery's own
   hold: a window two hundredths of a second long), and the player's eye stood in front of him, at three quarters and
   beside him, 1.4 m off (the whole figure on a phone) and 0.65 m off (the face: as near as his solid lets a player
   stand), looking at his head. The game's own light: the night road and the player's torch (LOOK=morning lays the
   chapter's morning daylight instead, for the endings' balcony). A phone's frame, 390 x 844 at two pixels a point; DESK=1
   a desktop's 1280 x 800. One picture a take, view and distance, written as it is taken; every page error counted.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... WHO=ryan,jason [TAKES=Idle_4:2,Walking:0.3] [LOOK=morning] OUT=<dir> \
       sh tools/bslot.sh node tools/probes/e5c4people.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4people'; fs.mkdirSync(OUT, { recursive: true });
const WHO = (process.env.WHO || 'ryan,jason').split(','), DESK = !!process.env.DESK, LOOK = process.env.LOOK || 'night';
const TAKES = process.env.TAKES ? process.env.TAKES.split(',').map(s => { const [n, t] = s.split(':'); return [n, +(t || 0)]; }) : null;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await sleep(2500);
if (LOOK === 'morning') await p.evaluate(() => { const E = window.__enc, S = E.stage; if (E.kit && E.kit.daylight && S.presets && S.presets.MORNING) E.kit.daylight(S.presets.MORNING, { secs: 0 }); });
await p.evaluate(() => { for (const F of window.__enc.stage.dbg.FOL) F.held = true; document.body.classList.add('probeBare'); });
await p.addStyleTag({ content: 'body.probeBare #hud, body.probeBare #objective, body.probeBare #stats, body.probeBare .soundBtn, body.probeBare #hint, body.probeBare #stick, body.probeBare #reticle { visibility: hidden !important; }' });
for (const w of WHO) {
  const plan = await p.evaluate((w) => { const P = window.__enc.stage.dbg.cast[w]; if (!P || !P.ready) return null;
    return { key: P.key, takes: Object.keys(P.acts).map(k => [k, +P.acts[k].getClip().duration.toFixed(2)]) }; }, w);
  if (!plan) { console.log(w, 'is not ready or not in the cast'); continue; }
  console.log(w, plan.key, JSON.stringify(plan.takes));
  const list = (TAKES || plan.takes.filter(([k]) => !/clip0/.test(k)).map(([k, d]) => [k, d * 0.37]));
  for (const [tk, t] of list) {
    for (const [vn, ang, dist] of [['front', 0, 1.4], ['q', 0.7, 1.4], ['side', 1.5708, 1.4], ['back', 3.1416, 1.4], ['face', 0, 0.65], ['faceq', 0.7, 0.65]]) {
      if ((vn === 'face' || vn === 'faceq' || vn === 'back') && tk !== list[0][0]) continue;       // the face and the back once, in his first take
      const r = await p.evaluate(({ w, tk, t, ang, dist }) => { const E = window.__enc, S = E.stage, D = S.dbg, P = D.cast[w];
        for (const n in D.cast) { const Q = D.cast[n]; if (Q && Q.group) Q.group.visible = (n === w); }
        if (!P.acts[tk]) return { err: 'no take ' + tk };
        D.fn.hold(P, tk, t, 0.02, 0);
        P.group.updateWorldMatrix(true, true);
        let head = null; P.group.traverse(o => { if (!head && o.isBone && /^Head$|Head(_\d+)?$/.test(o.name)) head = o; });
        const hv = new D.THREE.Vector3(); if (head) head.getWorldPosition(hv); else hv.copy(P.group.position).setY(1.55);
        const ry = P.group.rotation.y + ang, gx = P.group.position.x, gz = P.group.position.z;
        const ex = gx + Math.sin(ry) * dist, ez = gz + Math.cos(ry) * dist, ey = 1.62;
        const tx = dist < 1 ? hv.x : gx, tz = dist < 1 ? hv.z : gz, ty = dist < 1 ? hv.y + 0.04 : Math.min(hv.y, 1.62) * 0.62;
        E.yaw.position.set(ex, ey, ez); E.yaw.rotation.y = Math.atan2(-(tx - ex), -(tz - ez));
        E.pitch.rotation.x = Math.atan2(ty - ey, Math.hypot(tx - ex, tz - ez));
        return { head: [hv.x, hv.y, hv.z].map(v => +v.toFixed(2)), at: [gx, gz].map(v => +v.toFixed(2)) }; }, { w, tk, t, ang, dist });
      if (r.err) { console.log(' ', w, tk, r.err); break; }
      await frames(6); await sleep(700); await frames(3);
      const f = `${OUT}/${w}-${tk}-${vn}${DESK ? '-desk' : ''}${LOOK === 'morning' ? '-day' : ''}.png`;
      await p.screenshot({ path: f }); console.log('  shot', f.split('/').pop(), JSON.stringify(r));
    }
  }
}
console.log('ERRORS', errs.length); for (const e of errs.slice(0, 20)) console.log(' ', e);
await b.close(); process.exit(errs.length ? 1 : 0);
