/* e5c4road.mjs (v32.0, CP5.1) · THE ROAD OF EPISODE 5 CHAPTER 4 PHOTOGRAPHED FROM WHERE A PLAYER STANDS: the chapter booted
   to play (the walk in's start), the nine held where they stand (HIDE=1 hides them), the HUD hidden, and the eye stood at
   each of a list of places by the road's own numbers: s (metres along), d (metres right of the footway's middle), the
   turn from the road's own line toward the hospital (degrees, + to the right) and the tip (degrees, + up). The game's
   own light: the night road and his torch (TORCH=0 switches it off). A phone's frame (390 x 844 at two pixels a point) or
   DESK=1 a desktop's 1280 x 800. One picture a place, written as it is taken; every page error counted; the triangles
   and draw calls of each frame printed (the engine draws twice a frame: the larger of its two counts).
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [VIEWS="name:s:d:turn:tip,..."] OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4road.mjs
   (his R7: a real place laid beside its photographs) DAY=1 lays the chapter's own morning daylight and puts the torch
   away, so a view is read against a daytime photograph by its shapes; VP=640x800 a frame of the photograph's own shape;
   EYE=<metres> the eye's height (1.62 when not given) */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4road'; fs.mkdirSync(OUT, { recursive: true });
const DESK = !!process.env.DESK, HIDE = !!process.env.HIDE, DAY = !!process.env.DAY, TORCH = process.env.TORCH !== '0' && !DAY, EYEH = +(process.env.EYE || 1.62);
const VP = process.env.VP ? process.env.VP.split('x').map(Number) : null;
const DEF = 'start:23:0:0:-4,in40:40:0:14:-3,left60:60:0.6:-78:-8,down50:50:0:0:-58,road100:100:6.3:0:-3,stop:113:0.4:18:-2,stopside:124:-0.9:90:0,name:27:0.4:30:6,lampA:138:0:-6:-2,under:152:0:0:0,lampB:176:0:0:-3,back176:176:0:180:-2,far70:70:10.6:55:0,chalet:52:10.4:88:2,up100:100:0:0:38';
const PICKS = {}; for (const part of (process.env.PICK || '').split('|').filter(Boolean)) { const [n, list] = part.split('='); PICKS[n] = list.split(';').map(q => q.split(',').map(Number)); }
const VIEWS = (process.env.VIEWS || DEF).split(',').map(v => { const [n, s, d, turn, tip] = v.split(':'); return { n, s: +s, d: +d, turn: +(turn || 0), tip: +(tip || 0) }; });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(VP ? { viewport: { width: VP[0], height: VP[1] }, deviceScaleFactor: 2 } : DESK ? { viewport: { width: 1280, height: 800 } } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c4/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await sleep(3000);
/* PHASE=fence: the play put where THE FENCE's film leaves it (he at the stair's foot), so a probe standing him past the
   hill's foot does not start that film under its own pictures (it did, 14 Dec 2026: nine people and a film's lens) */
if (process.env.PHASE) { await p.evaluate((ph) => window.__enc.stage.setPhase(ph), process.env.PHASE);
  await p.waitForFunction((ph) => { try { const i = window.__enc.stage.info(); return (i.phase === ph || (ph === 'fence' && i.phase === 'back')) && window.__enc.getState() === 'play'; } catch { return false; } }, process.env.PHASE, { timeout: 300000, polling: 300 }); await sleep(1500); }
await p.addStyleTag({ content: '#hud, #objective, #stats, .soundBtn, #hint, #stick, #reticle, #caption, #sub, .cBtn, #event { visibility: hidden !important; }' });   // (#event: the walk back's instructions, open at PHASE=fence)
await p.evaluate(([hide, torch]) => { const E = window.__enc, D = E.stage.dbg; for (const F of D.FOL) F.held = true;
  D.IN.taught = true;                                              // (the walk in's instructions are not opened by a probe standing him along the road)
  if (hide) for (const n in D.cast) { const Q = D.cast[n]; if (Q && Q.group) Q.group.visible = false; }
  if (!torch && E.kit && E.kit.torchIsOn && E.kit.torchIsOn()) { const bt = document.getElementById('torchBtn'); if (bt) bt.click(); if (E.kit.torchIsOn()) E.kit.torchOn(false); }
  /* the frame's own count of what it drew, the larger of the engine's two draws a frame */
  const R = E.renderer; if (R && R.info) { R.info.autoReset = R.info.autoReset; } }, [HIDE, TORCH]);
if (DAY) await p.evaluate(() => { const E = window.__enc, S = E.stage; if (E.kit && E.kit.daylight && S.presets && S.presets.MORNING) E.kit.daylight(S.presets.MORNING, { secs: 0 }); });
for (const v of VIEWS) {
  const r = await p.evaluate(([v, eh]) => { const E = window.__enc, P = E.stage.plan, q = P.roadPos(v.s, v.d);
    E.yaw.position.set(q[0], eh, q[1]); E.yaw.rotation.y = P.yawIn(v.s) - v.turn * Math.PI / 180; E.pitch.rotation.x = v.tip * Math.PI / 180;
    return { x: +q[0].toFixed(1), z: +q[1].toFixed(1) }; }, [v, EYEH]);
  await frames(8); await sleep(900); await frames(3);
  const info = await p.evaluate(() => { const R = window.__enc.renderer; return R && R.info ? { tris: R.info.render.triangles, calls: R.info.render.calls, geo: R.info.memory.geometries, tex: R.info.memory.textures } : null; });
  const f = `${OUT}/${v.n}${DESK ? '-desk' : ''}${DAY ? '-day' : ''}.png`; await p.screenshot({ path: f });
  console.log('shot', f.split('/').pop(), JSON.stringify(v), JSON.stringify(r), JSON.stringify(info));
  /* (16 Dec 2026, R89/R90: PICK="view=x,y;x,y|view2=x,y" names what stands at those CSS pixels of that view: a ray from the lens
     against the world, the first hits each with its name, its parents', its material and its distance) */
  const pk = PICKS[v.n];
  if (pk) { const hits = await p.evaluate((pts) => { const E = window.__enc, S = E.stage, T = S.dbg.THREE, cam = E.pitch.children.find(o => o.isCamera); cam.updateMatrixWorld(true); S.world.updateMatrixWorld(true);
      const rc = new T.Raycaster(); return pts.map(([px, py]) => { rc.setFromCamera(new T.Vector2(px / innerWidth * 2 - 1, -(py / innerHeight) * 2 + 1), cam);
        const out = []; for (const h of rc.intersectObject(S.world, true)) { let vis = true, chain = []; for (let a = h.object; a; a = a.parent) { if (!a.visible) vis = false; if (a.name) chain.push(a.name); }
          if (!vis) continue; const m = [].concat(h.object.material)[0]; out.push({ d: +h.distance.toFixed(1), at: [+h.point.x.toFixed(1), +h.point.y.toFixed(1), +h.point.z.toFixed(1)], what: chain.slice(0, 3).join(' < '), mat: m ? m.type + (m.map ? ' map' : '') + (m.alphaTest ? ' cut' : '') + ' #' + (m.color ? m.color.getHexString() : '') : '' }); if (out.length >= 3) break; }
        return { px, py, out }; }); }, pk);
    for (const h of hits) console.log('  pick', v.n, h.px + ',' + h.py, JSON.stringify(h.out)); }
}
console.log('ERRORS', errs.length); for (const e of errs.slice(0, 20)) console.log(' ', e);
await b.close(); process.exit(errs.length ? 1 : 0);
