/* e5c5shots.mjs (v33.0, M7) · EPISODE 5 CHAPTER 5'S ENDINGS PHOTOGRAPHED AT NAMED MOMENTS, for their staging: the night's
   moments inside each are let pass (each minigame aborted the frame it opens, so the film runs on its own clock), and as the
   film's clock passes each moment named the film is held there (the engine's own pause), photographed, and let go. For the
   framing and the staging only; e5c5exch.mjs plays the night as a player does.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... ENDS=A,B,C,D [LEDGER=H,P] [PHONE=1] [DPR=2] [AT=<list>] OUT=<dir>
       node tools/probes/e5c5shots.mjs
   AT: moments as a field of the ending's clock and an offset ('link+2', 'catch+1.2', 'black-0.3', or seconds '1.5'); a field
   the ending has not is left out */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const ENDS = (process.env.ENDS || 'A,B,C,D').split(',').filter(Boolean), PHONE = !!process.env.PHONE, LEDGER = process.env.LEDGER || '';
const DPR = +(process.env.DPR || (PHONE ? 2 : 1)), OUT = process.env.OUT || '/tmp/e5c5shots'; fs.mkdirSync(OUT, { recursive: true });
const AT = (process.env.AT || '1.0,ch55a2,ch55b1+2,ch55b2,ch55d2+2,ch55d8+2,door,link-1,link+2,a2+1,dm+4,dm+2.6,quiet+0.5,walkin+2,hook+0.8,catch+1.2,change+1.6,out+2.5,out+7,ch55a3+1,ch55d3+1,ch55c3+1,lobby+1.2,after+1.5,black-0.3').split(',').filter(Boolean);
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
let errs = 0;
for (const K of ENDS) {
  const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: DPR, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: DPR });
  const p = await ctx.newPage();
  /* (CHFILE=<file.js>: the chapter served from that file instead of the build's, src/chapters/e5/e5c5.js just assembled: a film's
     change tried in the game in a minute, not after a ten-minute build; e4c5films.mjs's way) */
  if (process.env.CHFILE) { const src = fs.readFileSync(process.env.CHFILE, 'utf8');
    await p.route(new RegExp('/assets/e5c5\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: src })); }
  p.on('pageerror', (e) => { errs++; log('PAGE ERROR', String(e).slice(0, 300)); });
  p.on('console', (m) => { if (m.type() === 'error' || /e5c5/.test(m.text())) log('console', m.type(), m.text().slice(0, 240)); });
  const boot = async () => { await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); };
  const tapEl = async (id) => { await p.waitForFunction((id) => { const e = document.getElementById(id), r = e && e.getBoundingClientRect(); return !!r && r.width > 0; }, id, { timeout: 300000, polling: 300 });
    const r = await p.evaluate((id) => { const q = document.getElementById(id).getBoundingClientRect(); return { x: q.x + q.width / 2, y: q.y + q.height / 2 }; }, id);
    if (PHONE) await p.touchscreen.tap(r.x, r.y); else await p.mouse.click(r.x, r.y); };
  /* (CAMTRY='[[ex,ey,ez,tx,ty,tz,fov],...]', R37 of the finale: a lens for a shot TRIED in the game as it stands at each moment,
     before anything is built: the main pass drawn from that place looking at that point (world metres; every other pass as
     the game draws it), one picture each beside the film's own) */
  const CAMTRY = process.env.CAMTRY ? JSON.parse(process.env.CAMTRY) : null;
  const camTry = async () => { if (!CAMTRY) return; await p.evaluate(() => { if (window.__tryOn) return; window.__tryOn = true;
    const E = window.__enc, R = E.renderer, orig = R.render.bind(R), cam = new E.camera.constructor(40, innerWidth / innerHeight, 0.05, 400);
    window.__tryCam = null;
    R.render = (sc, cm) => { const v = window.__tryCam; if (!v || sc !== E.scene || cm !== E.camera) return orig(sc, cm);
      cam.near = E.camera.near; cam.far = E.camera.far; cam.fov = v[6] || 40; cam.aspect = E.camera.aspect; cam.updateProjectionMatrix();
      cam.position.set(v[0], v[1], v[2]); cam.lookAt(v[3], v[4], v[5]); cam.updateMatrixWorld(true); return orig(sc, cam); }; }); };
  /* a save of the game's own making at the question with the ledger given, Continue tapped (e5c5save.mjs's way) */
  await boot(); await p.evaluate(() => window.__enc.clearCheckpoint()); await boot();
  await tapEl('startBtn'); await toPlay(p, 1500000);
  await p.evaluate(() => window.__enc.saveCheckpoint && window.__enc.saveCheckpoint());
  const base = (await p.evaluate(() => window.__enc.loadCheckpoint())) || {};
  const save = JSON.parse(JSON.stringify(base)); save.ch = 'e5c5'; save.phase = 'ask:' + LEDGER;
  await p.addInitScript((s) => { try { if (!sessionStorage.getItem('shSave')) { sessionStorage.setItem('shSave', '1'); localStorage.setItem('mz.encounters.checkpoint', s); } } catch {} }, JSON.stringify(save));
  await boot(); await tapEl('startBtn');
  await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 1500000, polling: 300 });
  /* (R22 of the finale) SEAT='{"dozeDf":0.3}': her seats' numbers (c_yfilm.js SEAT55) set before the ending, to try a place */
  if (process.env.SEAT) log('seat', await p.evaluate((v) => JSON.stringify(Object.assign(window.__enc.stage.dbg.seat, JSON.parse(v))), process.env.SEAT));
  await new Promise(r => setTimeout(r, 1200));
  /* (R37 of the finale: on a phone the tap for C landed on D: the cards were still sliding up into place when their middle was
     read. Read again until the card has stood still for three reads in a row) */
  { let last = '', same = 0; for (let i = 0; i < 80 && same < 3; i++) { const r = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], q = B[i] && B[i].getBoundingClientRect(); return q ? [q.left, q.top, q.width, q.height].map(v => Math.round(v)).join(',') : ''; }, 'ABCD'.indexOf(K));
      same = r && r === last ? same + 1 : 0; last = r; await new Promise(z => setTimeout(z, 250)); } }
  const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
  if (PHONE) await p.touchscreen.tap(bt.x, bt.y); else await p.mouse.click(bt.x, bt.y);
  await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.stage.films.T, null, { timeout: 120000, polling: 200 });
  const T = await p.evaluate(() => JSON.parse(JSON.stringify(window.__enc.stage.films.T)));
  const at = []; for (const a of AT) { const m = /^([a-zA-Z_][a-zA-Z0-9_]*)?([+-][0-9.]+)?$/.exec(a.trim()); if (!m) continue;
    const base0 = m[1] ? T[m[1]] : 0; if (m[1] && !Number.isFinite(base0)) continue; const t = (base0 || 0) + (m[2] ? +m[2] : 0); if (m[1] || m[2]) at.push([a, t]); else at.push([a, +a]); }
  at.sort((x, y) => x[1] - y[1]);
  log(K, 'ledger', LEDGER || '(none)', 'end', T.end.toFixed(1), 'moments', at.map(q => q[0] + '@' + q[1].toFixed(1)).join(' '));
  let n = 0;
  for (const [name, t] of at) {
    const ok = await p.waitForFunction((t) => { const E = window.__enc; if (E.kit.eventActive && E.kit.eventActive()) E.kit.abortEvent();
      return E.getState() !== 'cine' || E.cine.t() >= t; }, t, { polling: 'raf', timeout: 900000 }).then(() => true).catch(() => false);
    if (!ok) { log('did not reach', name); continue; }
    const st = await p.evaluate(() => { const E = window.__enc; if (E.getState() !== 'cine') return null; E.cine.seek(E.cine.t()); return { t: E.cine.t(), shot: E.stage.films.shot ? E.stage.films.shot() : '' }; });
    if (!st) { log('the film ended before', name); break; }
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    const f = `${OUT}/${K}${PHONE ? 'p' : 'd'}-${String(++n).padStart(2, '0')}-${name.replace(/[^a-z0-9+.-]/gi, '_')}.png`;
    await p.screenshot({ path: f, timeout: 300000 }); log('shot', name, 'at', st.t.toFixed(2), st.shot, f.split('/').pop());
    /* (HEAD=1: where Cheryl's head really is against where she stands, in her own facing's terms, and the lens: a close shot's
       aim measured, never guessed from a height) */
    if (process.env.HEAD) log('head', name, JSON.stringify(await p.evaluate(() => { const S = window.__enc.stage, P = S.dbg.cast.cheryl;
      if (!P || !P.ready || !P.head || !P.group.visible) return null; P.group.updateWorldMatrix(true, true);
      const v = new S.dbg.THREE.Vector3(); P.head.getWorldPosition(v); const g = P.group.position, ry = P.group.rotation.y, dx = v.x - g.x, dz = v.z - g.z;
      return { g: [g.x, g.y, g.z].map(q => +q.toFixed(3)), ry: +ry.toFixed(3), head: [v.x, v.y, v.z].map(q => +q.toFixed(3)),
               fwd: +(dx * Math.sin(ry) + dz * Math.cos(ry)).toFixed(3), side: +(dx * Math.cos(ry) - dz * Math.sin(ry)).toFixed(3), up: +(v.y - g.y).toFixed(3), cam: S.dbg.cam() }; })));
    /* (EYES=1, R33's F3 "she looks him in the eye on every line she says to him": where her face points against the lens, his
       eyes: the whole angle between them, its turn and its nod, and where her head stands in the picture, NDC) */
    if (process.env.EYES) log('eyes', name, JSON.stringify(await p.evaluate(() => { const S = window.__enc.stage, P = S.dbg.cast.cheryl, TH = S.dbg.THREE;
      if (!P || !P.ready || !P.head || !P.group.visible || !P.headRest) return null; P.group.updateWorldMatrix(true, true);
      const h = new TH.Vector3(), q = new TH.Quaternion(); P.head.getWorldPosition(h); P.head.getWorldQuaternion(q);
      const f = new TH.Vector3(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(q).normalize();
      const c = S.dbg.cam(), to = new TH.Vector3(c[0] - h.x, c[1] - h.y, c[2] - h.z), dist = to.length(); to.normalize();
      const ang = Math.acos(Math.max(-1, Math.min(1, f.dot(to)))) * 180 / Math.PI;
      const turn = (Math.atan2(to.x, to.z) - Math.atan2(f.x, f.z)) * 180 / Math.PI, tw = ((turn + 540) % 360) - 180;
      const nod = (Math.asin(to.y) - Math.asin(f.y)) * 180 / Math.PI;
      /* her head in the picture: projected by the lens's own look (c[3..5]), its vertical fov and aspect */
      const fw = new TH.Vector3(c[3], c[4], c[5]).normalize(), up0 = new TH.Vector3(0, 1, 0), rt = new TH.Vector3().crossVectors(fw, up0).normalize(), up = new TH.Vector3().crossVectors(rt, fw);
      const v = new TH.Vector3(h.x - c[0], h.y - c[1], h.z - c[2]), zf = v.dot(fw), th = Math.tan(c[6] * Math.PI / 360);
      const ndc = zf > 0 ? [v.dot(rt) / (zf * th * c[7]), v.dot(up) / (zf * th)] : null;
      return { ang: +ang.toFixed(1), turn: +tw.toFixed(1), nod: +nod.toFixed(1), dist: +dist.toFixed(2), ndc: ndc ? ndc.map(x => +x.toFixed(2)) : null }; })));
    /* (DIAG=1, R37 of the finale: her pose against the lobby's armchair: the take she is in, whether her body has the sleeping
       take, where she stands and faces, where her hips are; the chair's place, turn and its model's box in the world) */
    if (CAMTRY) { await camTry(); let j = 0;
      for (const v of CAMTRY) { await p.evaluate((v) => { window.__tryCam = v; }, v);
        await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))));
        const g = `${OUT}/${K}${PHONE ? 'p' : 'd'}-${String(n).padStart(2, '0')}-${name.replace(/[^a-z0-9+.-]/gi, '_')}-cam${++j}.png`;
        await p.screenshot({ path: g, timeout: 300000 }); log('tried', name, j, JSON.stringify(v), g.split('/').pop()); }
      await p.evaluate(() => { window.__tryCam = null; }); }
    if (process.env.DIAG) log('diag', name, JSON.stringify(await p.evaluate(() => { const S = window.__enc.stage, D = S.dbg, P = D.cast.cheryl, TH = D.THREE;
      const r3 = (v) => v ? [v.x, v.y, v.z].map(q => +q.toFixed(3)) : null, out = {};
      if (P) { P.group.updateWorldMatrix(true, true); out.cur = P.cur || null; out.hasDoze = !!(P.acts && P.acts[D.takes.cheryl.doze]); out.acts = P.acts ? Object.keys(P.acts).length : 0;
        out.g = r3(P.group.position); out.ry = +P.group.rotation.y.toFixed(3); out.vis = P.group.visible; out.full = !!P.full;
        let hips = null; P.group.traverse(q => { if (!hips && q.isBone && /hips/i.test(q.name)) hips = q; }); if (hips) { const v = new TH.Vector3(); hips.getWorldPosition(v); out.hips = r3(v); } }
      const o = window.__enc.scene.getObjectByName('lobbyChair');
      if (o) { o.updateWorldMatrix(true, true); const v = new TH.Vector3(); o.getWorldPosition(v); out.chair = r3(v);
        const q = new TH.Quaternion(); o.getWorldQuaternion(q); out.chairRy = +new TH.Euler().setFromQuaternion(q, 'YXZ').y.toFixed(3);
        const bb = new TH.Box3().setFromObject(o); out.chairBox = [r3(bb.min), r3(bb.max)]; }
      out.at = S.dbg.world && S.dbg.world.LOBCHAIR ? S.dbg.world.LOBCHAIR : null; out.cam = D.cam ? D.cam() : null; return out; })));
    await p.evaluate(() => window.__enc.cine.resume());
  }
  await ctx.close();
}
log('ERRORS', errs); await b.close(); process.exit(errs ? 1 : 0);
