/* e5c5people.mjs (v33.0, CP3.3; from e5c4people.mjs) · A PERSON OF EPISODE 5 CHAPTER 5, PHOTOGRAPHED IN THE GAME FROM AS
   CLOSE AS A PLAYER CAN WALK (CLAUDE.md v26.5), every take of hers, alone: the chapter booted to play and set at her room
   (`hers`), its main light on (the ROOM look: a body is judged in even light), she stood in the middle of 916, parked in a
   take at a moment of it (the machinery's own hold), and the player's eye in front of her, at three quarters, beside her
   and behind, 1.4 m off (the whole figure on a phone), and at her face 0.65 m off. A phone's frame, 390 x 844 at two pixels
   a point; DESK=1 a desktop's 1280 x 800. One picture a take, view and distance; every page error counted.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [WHO=cheryl] [TAKES=Idle_3:2,Walking:0.3] [VIEWS=front,side] [SWAP=p55cheryl=<file>] OUT=<dir> \
       sh tools/bslot.sh node tools/probes/e5c5people.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { swapAssets } from './swap.mjs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c5people'; fs.mkdirSync(OUT, { recursive: true });
const WHO = (process.env.WHO || 'cheryl').split(','), DESK = !!process.env.DESK, LOOK = 'room';
/* (R14 of the finale) VIEWS=front,side: only those views (all six when unset) */
const VIEWS = process.env.VIEWS ? process.env.VIEWS.split(',') : null;
const TAKES = process.env.TAKES ? process.env.TAKES.split(',').map(s => { const [n, t] = s.split(':'); return [n, +(t || 0)]; }) : null;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
await swapAssets(p);
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e5c5', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await sleep(2500);
/* her room, its main light on; she in its middle, turned to the window's wall (a clear 1.4 m all round her) */
await p.evaluate(() => { const E = window.__enc, S = E.stage; S.applyPhase('hers'); if (E.kit && E.kit.daylight) E.kit.daylight(S.presets.ROOM, { secs: 0 });
  const R = S.dbg.rooms.r916, P = S.dbg.cast.cheryl; S.dbg.fn.put(P, R.X(5.2), R.Z(2.75), -Math.PI / 2, 0); P.hidden = false; P.group.visible = true;
  document.body.classList.add('probeBare'); });
await sleep(1500);
await p.addStyleTag({ content: 'body.probeBare #hud, body.probeBare #objective, body.probeBare #stats, body.probeBare .soundBtn, body.probeBare #hint, body.probeBare #stick, body.probeBare #reticle, body.probeBare .hsMark, body.probeBare #badge { visibility: hidden !important; }' });
for (const w of WHO) {
  const plan = await p.evaluate((w) => { const P = window.__enc.stage.dbg.cast[w]; if (!P || !P.ready) return null;
    return { key: P.key, takes: Object.keys(P.acts).map(k => [k, +P.acts[k].getClip().duration.toFixed(2)]) }; }, w);
  if (!plan) { console.log(w, 'is not ready or not in the cast'); continue; }
  console.log(w, plan.key, JSON.stringify(plan.takes));
  const list = (TAKES || plan.takes.filter(([k]) => !/clip0/.test(k)).map(([k, d]) => [k, d * 0.37]));
  for (const [tk, t] of list) {
    for (const [vn, ang, dist] of [['front', 0, 1.4], ['q', 0.7, 1.4], ['side', 1.5708, 1.4], ['back', 3.1416, 1.4], ['face', 0, 0.65], ['faceq', 0.7, 0.65]].filter(([vn]) => !VIEWS || VIEWS.includes(vn))) {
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
      const f = `${OUT}/${w}-${tk}-${vn}${DESK ? '-desk' : ''}.png`;
      await p.screenshot({ path: f }); console.log('  shot', f.split('/').pop(), JSON.stringify(r));
    }
  }
}
console.log('ERRORS', errs.length); for (const e of errs.slice(0, 20)) console.log(' ', e);
await b.close(); process.exit(errs.length ? 1 : 0);
