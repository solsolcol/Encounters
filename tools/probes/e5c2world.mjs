/* v30.0 (E5C2 WORLD, CP5.4): episode 5 chapter 2's PLACES PHOTOGRAPHED from where the player stands in each beat and from
   the films' places (masters/v30.0/WORLD.md), each reached the way a probe can reach a place the play never walks: the
   chapter booted, a phase applied, the lens placed (its height held while the picture is taken, then given back), a look
   named (the head's PRESETS), the frame let settle; HUD hidden; the page's errors counted; the GL's own count of one
   drawn frame (WORLD=1: also without the people). A phone is 390 x 844 CSS pixels at two device pixels a point, touch; a
   desktop 1280 x 800. (Made from tools/probes/e5c1world.mjs.)
     ENC_DIST=<snapshot> CHROMIUM_PATH=... VIEW=phone|desktop [OUT=dir] [VIEWS=a,b] [SETTLE=1500] sh tools/bslot.sh node tools/probes/e5c2world.mjs
   A view: [phase, look, x, y, z, the point looked at x, y, z, fovDeg (vertical; 0 = the play lens), doors open: front, store, back] */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const VIEW = process.env.VIEW || 'phone', PHONE = VIEW === 'phone';
const OUT = (process.env.OUT || '/tmp/e5c2world') + '-' + VIEW;
const SETTLE = +(process.env.SETTLE || 1500);
fs.mkdirSync(OUT, { recursive: true });
const HX = 300, GW = -0.02, GK = -0.30, GR = -0.45, GL = -0.10;
const ALL = {
  /* the café, where the player stands in each beat */
  spawn:     ['safe', 'CAFE', 0.6, 1.62, -0.85,   2.2, 0.8, -1.45, 0],
  front:     ['safe', 'CAFE', -0.2, 1.62, -3.7,   0.6, 1.3, 3.0, 0],
  counter:   ['safe', 'CAFE', 0.5, 1.62, 1.4,    -1.2, 1.1, -4.6, 0],
  tug:       ['safe', 'CAFE', 1.12, 1.1, -2.05,   2.3, 1.0, -2.2, 0],
  lying:     ['tug', 'CAFE', 1.12, 1.1, -2.05,   2.2, 0.62, -2.15, 0],                       // (4 Dec: Darren lying on the bench, from where the tug kneels)
  lying2:    ['tug', 'CAFE', 0.55, 1.45, -1.45,  2.25, 0.6, -1.45, 0],                        // (and from across the table, his whole length)
  lyside:    ['tug', 'CAFE', 1.05, 0.62, -1.45,  2.3, 0.6, -1.45, PHONE ? 70 : 60],          // (level with the seat: where he meets it)
  lyhead:    ['tug', 'CAFE', 2.15, 0.75, -2.75,  2.2, 0.6, -1.45, PHONE ? 66 : 56],          // (from past his head, down his length)
  lytop:     ['tug', 'CAFE', 2.05, 2.75, -1.42,  2.05, 0.5, -1.3, PHONE ? 58 : 48],          // (from above: his whole footprint on the seat)
  fltop:     ['tug', 'CAFE', 0.55, 1.95, -1.6,   1.5, 0.0, -1.55, PHONE ? 62 : 52],          // (R20: lying on the floor, from above the room side)
  tugplay:   ['tug', 'CAFE', 0.8, 1.62, -2.55,   1.45, 0.18, -2.25, 0],                     // (where the tug of war stands him, at Darren's head)
  flhigh:    ['tug', 'CAFE', 0.2, 2.0, -0.9,     1.45, 0.0, -1.75, PHONE ? 66 : 56],          // (his whole length on the floor, from high on the room side)
  safeside:  ['safe', 'CAFE', 2.05, 0.8, 0.3,    2.15, 0.75, -1.45, PHONE ? 62 : 52],         // (slumped: from the bench's open end, his back against it)
  sitside:   ['sit', 'CAFE', 2.05, 0.8, 0.3,     2.15, 0.75, -1.45, PHONE ? 62 : 52],         // (sitting up: the same)
  flside:    ['tug', 'CAFE', 0.45, 0.42, -1.35,  1.6, 0.12, -1.35, PHONE ? 72 : 62],          // (level with the floor: where he meets it)
  flend:     ['tug', 'CAFE', 1.6, 0.55, 0.25,    1.6, 0.1, -1.4, PHONE ? 66 : 56],           // (from past his feet, down his length)
  taken:     ['safe', 'CAFE', 0.55, 1.45, -1.45,  2.25, 0.95, -1.45, 0],                       // (4 Dec: Darren slumped as the taking-over left him)
  back:      ['sit', 'CAFE', 0.55, 1.45, -1.45,   2.25, 0.95, -1.45, 0],                       // (and sitting up again, himself)
  tap:       ['safe', 'CAFE', -1.55, 1.62, -5.35, -1.55, 1.0, -6.33, 0],
  /* (build 6: the espresso machine from the staff's side and the customers', the grinder and the pothos on the back bar, the
     monstera by the glass, the rubber plant by the bench's head end) */
  espresso:  ['safe', 'CAFE', -1.2, 1.62, -5.5,   -1.2, 1.15, -4.6, 0],
  custside:  ['safe', 'CAFE', -0.9, 1.62, -3.3,   -1.2, 1.2, -4.6, 0],
  backbar:   ['safe', 'CAFE', -1.3, 1.62, -4.95,  -1.3, 1.05, -6.3, PHONE ? 74 : 62],
  grinder:   ['safe', 'CAFE', -0.08, 1.45, -5.4,  -0.08, 1.15, -6.26, 0],
  pothos:    ['safe', 'CAFE', -2.0, 1.45, -5.4,   -2.22, 1.05, -6.28, 0],
  monstera:  ['safe', 'CAFE', -0.7, 1.62, 1.0,    -2.2, 0.6, 2.58, 0],
  monwin:    ['safe', 'CAFE', -1.5, 1.2, 1.6,     -1.9, 0.7, 2.8, PHONE ? 74 : 62],
  rubber:    ['safe', 'CAFE', 0.9, 1.62, -1.0,    2.25, 0.5, -2.7, 0],
  till:      ['safe', 'CAFE', -1.1, 1.62, -3.2,   -2.4, 1.35, -4.6, 0],
  store:     ['safe', 'CAFE', 1.55, 1.62, -5.6,   1.55, 1.2, -8.6, 0, [0, 1, 1]],
  instore:   ['safe', 'CAFE', 1.4, 1.62, -6.9,   -2.0, 0.9, -7.7, 0, [0, 1, 0]],
  floor:     ['safe', 'CAFE', -0.45, 0.92, -3.95, 2.2, 0.55, -1.45, PHONE ? 66 : 58],
  window:    ['safe', 'FIRST', -1.5, 1.2, 1.6,    -0.6, 1.6, 20, 0],
  /* outside (R52: the real Lorong 25A, Aljunied station on its own line, Sims Avenue round the corner): the opening, the street,
     the row's end and the station from the photograph's own place at the road's end, the view out of the door and through the
     glass, the field, Exit A, the station's west end, the platform, the back lane (C), ending D's street, run and bus stop */
  outside:   ['safe', 'STREET', 0.4, GR + 1.6, 9.2,  1.2, 1.3, 3.0, PHONE ? 60 : 50],
  door:      ['safe', 'STREET', 1.6, GW + 1.55, 6.0, 1.6, 1.45, 3.0, PHONE ? 60 : 50],
  street:    ['safe', 'STREET', 24, GK + 1.6, 16.2,  -14, 4.0, 3.0, 0],
  rowface:   ['safe', 'STREET', 3, GR + 1.6, 13.5,   0, 6.5, 3.0, PHONE ? 70 : 58],
  eisen:     ['safe', 'STREET', -2.5, GR + 1.6, 16.5, -25, 5.5, 1.0, PHONE ? 70 : 58],
  rowend:    ['safe', 'STREET', -6, GR + 1.6, 12.5,  -22, 3.0, -2.0, 0],
  doorout:   ['safe', 'CAFE', 1.55, 1.62, 2.2,      0, 3.0, 30, 0],
  glassout:  ['safe', 'CAFE', -1.6, 1.62, 2.5,      -12, 6.0, 30, 0],
  window:    ['safe', 'FIRST', -1.5, 1.2, 1.6,      -9.0, 6.4, 20, 0],
  winnight:  ['safe', 'CAFE', -1.5, 1.2, 1.6,       -9.0, 6.4, 20, 0],
  field:     ['safe', 'STREET', 24, GK + 1.6, 40,    -16, 9.0, 44, 0],
  exita:     ['safe', 'STREET', 22, GK + 1.6, 88,    8, 3.5, 98.5, 0],
  stnwest:   ['safe', 'STREET', 42, GK + 1.6, 108,   4, 10.0, 121, 0],
  platform:  ['safe', 'STREET', -36.75, GK + 9.0, 22.52, -10.59, GK + 8.6, 87.47, 0],          // (on the island, 2.5 m off its middle, looking west along it)
  stnside:   ['safe', 'STREET', 7.8, GK + 1.6, 48.4, -10.91, 7.5, 55.52, 0],                    // (R52: the station's south side from the field, 20 m off)
  lane:      ['safe', 'LANE', 2.9, GL + 1.6, -10.9, 0.4, 0.6, -8.65, 0, [0, 0, 1]],
  out:       ['safe', 'STREET', 2.2, GW + 1.58, 3.85, 40, 1.6, 4.1, 0],                         // (R52: ending D's 'out', in the five-foot way's middle)
  run:       ['safe', 'STREET', 32, GW + 1.6, 3.9,   -12, 2.4, 4.1, 0],                         // (R52: ending D's 'run' as it begins)
  bus:       ['safe', 'STREET', 87.6, GK + 1.62, -35.4, 113.3, 1.2, 6.8, 0],
  busout:    ['safe', 'STREET', 96, GR + 1.6, -40.5, 84.1, 1.4, -36.8, 0],
  glass:     ['safe', 'STREET', -0.4, GW + 1.6, 4.3, -1.9, 0.35, -3.9, 0],
  /* (R54: the play's own looks out, left and right through the door, and the field from its own edge) */
  doorleft:  ['safe', 'CAFE', 1.55, 1.62, 2.2,      30, 4.0, 40, 0],                            // (south-west: the field, the church, Sims Avenue)
  doorright: ['safe', 'CAFE', 1.55, 1.62, 2.2,      -30, 6.0, 40, 0],                           // (north-west: the station, its west end)
  fieldwide: ['safe', 'STREET', 10, GK + 1.6, 17.2,  40, 6.0, 90, 0],                           // (from the far footpath across the field)
  skyline:   ['safe', 'CAFE', 0.2, 1.62, 2.0,       2, 14.0, 60, 0],                            // (through the door, looking up a little: the horizon)
  /* Thailand */
  phone:     ['safe', 'THAI', HX, 0.95, 0.4,        HX, 0.92, -0.8, PHONE ? 46 : 40],
  thaiwide:  ['safe', 'THAI', HX + 1.3, 1.5, 1.5,   HX - 0.5, 0.8, -1.6, 0]
};
const pick = process.env.VIEWS ? process.env.VIEWS.split(',') : Object.keys(ALL);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /failed|threw|worldTick/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const T0 = Date.now(), el = () => ((Date.now() - T0) / 1000).toFixed(0) + 's';
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
console.log(el(), 'ready');
/* (a probe's lens may stand where a body sits: the walls and the things are taken out of the collision while it photographs,
   and given back at the end) */
await p.evaluate(() => { const S = window.__enc.stage; S.__bk = S.blockers.slice(); S.blockers.length = 0; });
/* the GL's own count of one drawn frame (every instance counted; both of the engine's passes): triangles and draws */
await p.evaluate(() => {
  const C = window.__glc = { on: false, calls: 0, tris: 0 };
  const gl = window.__enc.renderer.getContext();
  const tri = (m, n) => m === 4 ? n / 3 : (m === 5 || m === 6) ? Math.max(0, n - 2) : 0;
  for (const [nm, ci, ii] of [['drawElements', 1, -1], ['drawArrays', 2, -1], ['drawElementsInstanced', 1, 4], ['drawArraysInstanced', 2, 3]]) {
    const f = gl[nm]; if (!f) continue;
    gl[nm] = function (...a) { if (C.on) { C.calls++; C.tris += tri(a[0], a[ci]) * (ii >= 0 ? (a[ii] || 1) : 1); } return f.apply(gl, a); };
  }
});
const frameGL = () => p.evaluate(async () => { const C = window.__glc; await new Promise(r => requestAnimationFrame(r));
  C.calls = 0; C.tris = 0; C.on = true; await new Promise(r => requestAnimationFrame(r)); await new Promise(r => requestAnimationFrame(r)); C.on = false;
  return { tris: Math.round(C.tris / 2), draws: Math.round(C.calls / 2) }; });
if (process.env.HANDS !== '1') await p.evaluate(() => { if (window.__enc.handsRoot) window.__enc.handsRoot.visible = false; });
await p.addStyleTag({ content: '#hud, #objective, #reticle, .hudel, #hotBadge, #caption, #captions, #vignette' + (process.env.HIDEEV ? ', #event' : '') + ' { opacity: 0 !important; }' });
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
let curPhase = null;
/* (no MEASURE here) */
if (false) { /* MEASURE=1: the tops of the landed things where a body sits or a thing stands (the highest point of each model within
   r of a spot, from its own drawn vertices): the numbers WORLD.md gives PLAY, FILMS and CAST */
if (process.env.MEASURE) { const m = await p.evaluate(() => { const S = window.__enc.stage, T = S.plan.ROOMTHINGS.things, out = {};
  const top = (name, x, z, r = 0.12) => { const g = T[name]; if (!g) return null; g.updateWorldMatrix(true, true); let best = -1e9, n = 0;
    g.traverse(o => { if (!o.isMesh || !o.geometry || !o.visible) return; const pa = o.geometry.attributes.position, e = o.matrixWorld.elements;
      for (let i = 0; i < pa.count; i++) { const a = pa.getX(i), b = pa.getY(i), c = pa.getZ(i);
        const wx = e[0] * a + e[4] * b + e[8] * c + e[12], wy = e[1] * a + e[5] * b + e[9] * c + e[13], wz = e[2] * a + e[6] * b + e[10] * c + e[14];
        if (Math.hypot(wx - x, wz - z) < r) { n++; if (wy > best) best = wy; } } });
    return n ? +best.toFixed(3) : null; };
  const g = (k) => { const v = T[k]; return v ? [+v.position.x.toFixed(3), +v.position.z.toFixed(3)] : null; };
  out.rattanSeat = top('rattan', -1.55 + 0.08 * Math.sin(0.77), -0.95 + 0.08 * Math.cos(0.77), 0.16);
  out.gsofaSeatL = top('gsofa', 0.15, -0.25, 0.1); out.gsofaSeatR = top('gsofa', 0.85, -0.25, 0.1);
  out.ctableTop = top('ctable', 0.5, 1.15, 0.2); out.cushionTop = top('phoCushion', 0.5, 1.87, 0.1);
  out.hisSofaSeat = top('hisSofa', 300 - 2.3, -0.85, 0.12); out.bedTop = top('bed', 300 + 6.9, 0.8, 0.2);
  out.diningTop = top('dining', 300.75, -0.25, 0.25); out.altarTop = top('altarcab', 295.71, 0.35, 0.2);
  out.chairSeat = top('chair1', 300.75, 0.55, 0.1); out.dintableHerTop = top('dintable', -4.25, 0.6, 0.25);
  out.shelfTop = top('shelf', -1.6, 2.78, 0.2);
  out.altar = []; for (let d = -0.27; d <= 0.29; d += 0.04) out.altar.push([+(295.71 + d).toFixed(2), top('altarcab', 295.71 + d, 0.35, 0.025)]);   // (its top from the wall outward)
  out.bedside = top('bedside', 300 + 7.95, 2.05, 0.08);
  return out; }); console.log('MEASURE', JSON.stringify(m)); } }
for (const name of pick) {
  const v = ALL[name]; if (!v) { console.log('no view', name); continue; }
  const [phase, look, x, y, z, tx, ty, tz, fov, doors] = v;
  const yawD = Math.atan2(-(tx - x), -(tz - z)) * 180 / Math.PI, pitchD = Math.atan2(ty - y, Math.hypot(tx - x, tz - z)) * 180 / Math.PI;
  if (phase !== curPhase) { await p.evaluate((ph) => window.__enc.stage.setPhase(ph), phase); curPhase = phase;
    await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 600000, polling: 300 }); await frames(4);
    /* LIE=name:at:from:len:period lays Darren in that lying take of his (stage.dbg.fn.lieTake), the measure of R20 */
    if (phase === 'tug' && process.env.LIE) { const [n, at, a, b2, c] = process.env.LIE.split(':');
      console.log('laid', n, JSON.stringify(await p.evaluate((A) => window.__enc.stage.dbg.fn.lieTake(A[0], A[1], A[2]), [n, +at, [+a, +b2, +c]]))); await frames(4); } }
  await p.evaluate(([look, x, y, z, yawD, pitchD, fov, open]) => { const E = window.__enc, S = E.stage, d = Math.PI / 180;
    if (S.presets && S.presets[look]) E.kit.daylight(S.presets[look], 0);
    const W = S.plan && S.plan.WORLD; if (W) { W.frontDoor(open[0]); W.storeDoor(open[1]); W.backDoor(open[2]); }
    if (!S.__g0) S.__g0 = S.groundAt;
    S.groundAt = () => y - 1.62;
    E.yaw.position.set(x, y, z); E.yaw.rotation.y = yawD * d; E.pitch.rotation.x = pitchD * d;
    const cam = E.pitch.children.find(o => o.isCamera); if (cam) { cam.fov = fov || 72; cam.updateProjectionMatrix(); } }, [look, x, y, z, yawD, pitchD, fov, doors || [0, 0, 0]]);
  await frames(3); await p.waitForTimeout(SETTLE);
  await p.evaluate(([x, y, z]) => { const E = window.__enc; E.yaw.position.set(x, y, z); }, [x, y, z]);
  await frames(3);
  const info = await p.evaluate(() => { const S = window.__enc.stage, W = S.plan && S.plan.WORLD;
    return { st: window.__enc.getState(), world: W ? W.state() : null }; });
  info.gl = await frameGL();
  /* WORLD=1: the same frame without the people (their bodies and their copies in her glass): the places' own share */
  if (process.env.WORLD) { await p.evaluate(() => { const S = window.__enc.stage, C = S.films && S.films.cast; if (C) for (const k in C) if (C[k] && C[k].group) { C[k].group.userData.__v = C[k].group.visible; C[k].group.visible = false; } });
    info.glWorld = await frameGL();
    await p.evaluate(() => { const S = window.__enc.stage, C = S.films && S.films.cast; if (C) for (const k in C) if (C[k] && C[k].group && C[k].group.userData.__v != null) C[k].group.visible = C[k].group.userData.__v; }); }
  /* TRIS=1: what draws them, the visible meshes summed by their place in the world (each instance counted) */
  if (process.env.TRIS) info.census = await p.evaluate(() => { const E = window.__enc, S = E.stage, out = {};
    const root = S.world; const cam = E.pitch.children.find(o => o.isCamera); cam.updateMatrixWorld(); const fr = new (root.constructor.prototype.constructor === undefined ? Object : Object)();
    root.traverse(o => { if (!(o.isMesh) || !o.geometry) return; for (let a = o; a; a = a.parent) if (!a.visible) return; if (o.layers.mask === 0) return;
      const g = o.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / 3 * (o.isInstancedMesh ? o.count : 1);
      let k = o.name || o.type; for (let a = o.parent; a && a !== root; a = a.parent) if (a.name) { k = a.name + (o.isSkinnedMesh ? ' (skin)' : ''); break; }
      if (o.name && o.name.startsWith('refl:')) k = 'REFLECTION ' + (o.isSkinnedMesh ? 'skin' : 'room');
      out[k] = (out[k] || 0) + n; });
    return Object.entries(out).sort((a, b) => b[1] - a[1]).slice(0, 18).map(([k, n]) => k + ' ' + Math.round(n)); });
  await p.screenshot({ path: `${OUT}/${name}.png`, timeout: 240000 });
  console.log(el(), name, 'gl', JSON.stringify(info.gl), info.glWorld ? 'world ' + JSON.stringify(info.glWorld) : '', 'look', info.world && info.world.look, info.census ? '\n   ' + info.census.join('\n   ') : '');
}
await p.evaluate(() => { const S = window.__enc.stage; if (S.__g0) S.groundAt = S.__g0; if (S.__bk) S.blockers.push(...S.__bk); const W = S.plan && S.plan.WORLD; if (W) { W.frontDoor(0); W.storeDoor(0); W.backDoor(0); } });
console.log('waiting', JSON.stringify(await p.evaluate(() => window.__enc.stage.plan.WORLD.state().waiting)));
console.log(el(), 'errs', JSON.stringify(errs.slice(0, 20)));
await b.close();
