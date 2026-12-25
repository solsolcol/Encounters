/* v30.0 (R119, R120, 9 Dec 2026: "When restarting the chapter, everything looks off", with three screenshots of his phone):
   EPISODE 5 CHAPTER 2 BEGUN AGAIN, read against a fresh start, through the game's own paths (v8.2: "run the pass twice
   through the real replay path and diff it"; v26.0: a same-chapter replay read object by object against a fresh start).
     the fresh run · a new game at the chapter (its film skipped by its Skip button) to the closing-up's first moment of
                     play: the scene's digest twice, three seconds apart (what differs between those two is moving, and is
                     not compared), and six fixed views photographed at a phone's real size (390 x 844 at two pixels a point);
     each ending   · the decision opened, the answer tapped (OPTS, in turn), its film skipped by its Skip button, to the card;
                     then the chapter begun again by the selector's own call (startChapter: what tapping its tile does), its
                     opening skipped, to the same moment: the digest and the views again.
   Whatever differs and is not moving is something the chapter's reset() did not put back.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OPTS=D,C,B,A [OUT=dir] node tools/probes/e5c2restart.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c2restart'; fs.mkdirSync(OUT, { recursive: true });
const OPTS = (process.env.OPTS || 'D,C,B,A').split(',');
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message + ' | ' + String(e.stack || '').split('\n').slice(1, 3).join(' ')));
p.on('console', m => { if (m.type() === 'error' || /threw|no line|has no take|e5c2:/i.test(m.text())) errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const T0 = Date.now(), say = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n = 4) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const box = (sel) => p.evaluate((sel) => { const e = document.querySelector(sel); if (!e || e.classList.contains('hide')) return null; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' ? { x: r.x + r.width / 2, y: r.y + r.height / 2 } : null; }, sel);
const tap = (q) => p.touchscreen.tap(Math.round(q.x), Math.round(q.y));
/* through a film: its Skip button tapped once it shows (3 s in), until play */
async function throughFilm() {
  const t0 = Date.now();
  while (Date.now() - t0 < 1500000) {
    const st = await p.evaluate(() => window.__enc.getState());
    if (st === 'play') return true;
    if (st === 'cine') { const sk = await box('#cineSkip'); if (sk) { await tap(sk); await sleep(1500); continue; } }
    await sleep(500);
  }
  return false;
}
async function landed() {
  await p.waitForFunction(() => { try { const E = window.__enc; return E.getState() === 'play' && E.stage.ready() && E.stage.info().applied; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
  await p.waitForFunction(() => { try { return window.__enc.stage.info().story.phase === 'close'; } catch { return false; } }, null, { timeout: 300000, polling: 500 });
  await sleep(4000); await frames(8);
}
const digest = () => p.evaluate(() => {
  const E = window.__enc, objs = {}, r3 = (v) => Math.round(v * 1000) / 1000;
  const walk = (o, path, up) => {
    if (o.isBone) return;
    const Q = o.quaternion, sg = (Q.w < -1e-9 || (Math.abs(Q.w) <= 1e-9 && (Q.x + Q.y + Q.z) < 0)) ? -1 : 1, sh = up && o.visible;
    const rec = { v: o.visible ? 1 : 0, sh: sh ? 1 : 0, p: [o.position.x, o.position.y, o.position.z].map(r3).join(','),
                  q: [Q.x * sg, Q.y * sg, Q.z * sg, Q.w * sg].map(v => r3(v) + 0).join(','), s: [o.scale.x, o.scale.y, o.scale.z].map(r3).join(',') };
    if (o.material) rec.m = [].concat(o.material).map(m => (m ? [r3(m.opacity), m.transparent ? 1 : 0, m.visible ? 1 : 0, m.color ? m.color.getHexString() : '-',
      m.emissive ? m.emissive.getHexString() + '*' + r3(m.emissiveIntensity) : '-', m.map ? 1 : 0, m.depthTest ? 1 : 0, m.depthWrite ? 1 : 0, m.fog === false ? 0 : 1,
      m.envMapIntensity != null ? r3(m.envMapIntensity) : '-', m.side, m.toneMapped === false ? 0 : 1].join('/') : '-')).join(';');
    if (o.isInstancedMesh) { let h = 0; const a = o.instanceMatrix.array; for (let i = 0; i < o.count * 16; i++) h = (h * 31 + Math.round(a[i] * 500)) | 0; rec.i = o.count + '#' + h; }
    if (o.isLight) rec.l = r3(o.intensity) + '/' + (o.color ? o.color.getHexString() : '') + (o.groundColor ? '/' + o.groundColor.getHexString() : '') + (o.distance != null ? '/' + r3(o.distance) : '');
    objs[path] = rec;
    const seen = {};
    for (const c of o.children) { const nm = (c.name || c.type) + (c.isInstancedMesh ? '[' + c.count + ']' : ''); seen[nm] = (seen[nm] || 0) + 1; walk(c, path + '/' + nm + '#' + seen[nm], sh); }
  };
  walk(E.scene, 'scene', true);
  const S = E.stage, i = S.info(), flat = (o, d = 0) => { const r = {}; for (const k in o) { const v = o[k]; if (v === null || typeof v === 'number' || typeof v === 'boolean' || typeof v === 'string') r[k] = typeof v === 'number' ? r3(v) : v; else if (d < 2 && v && typeof v === 'object' && !Array.isArray(v) && !v.isObject3D && !v.isMaterial) r[k] = flat(v, d + 1); else if (Array.isArray(v) && v.length < 12 && v.every(x => typeof x !== 'object')) r[k] = v.join(','); } return r; };
  const fog = E.scene.fog, bg = E.scene.background, R = E.renderer;
  let kd = {}; try { const k = E.kitDebug(); kd = flat(k); kd.event = k.event ? k.event.kind : null; } catch (e) { kd = { err: String(e) }; }
  const env = E.scene.environment;
  const state = { phase: i.story.phase, found: i.story.found.join(','), look: i.story.look, table: i.story.table, held: i.story.held, world: flat(i.world || {}),
    fog: fog ? [fog.color.getHexString(), r3(fog.near || 0), r3(fog.far || 0), r3(fog.density || 0)].join('/') : null, bg: bg && bg.getHexString ? bg.getHexString() : String(bg && bg.type),
    env: env ? (env.uuid ? 'tex' : 'yes') : null, envI: r3(E.scene.environmentIntensity != null ? E.scene.environmentIntensity : -1), bgI: r3(E.scene.backgroundIntensity != null ? E.scene.backgroundIntensity : -1),
    exp: R ? r3(R.toneMappingExposure) : null, tm: R ? R.toneMapping : null, shadows: R ? (R.shadowMap.enabled ? 1 : 0) : null,
    cam: [r3(E.camera.fov), r3(E.camera.rotation.z), r3(E.camera.near), r3(E.camera.far)].join('/'),
    stats: JSON.stringify(E.stats), kit: kd, st: E.getState(),
    obj: ((document.querySelector('#objective .obox') || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80),
    bodyClass: document.body.className.split(' ').sort().join(' '),
    over: [...document.querySelectorAll('body > div, body > canvas')].filter(e => e.id && !e.classList.contains('hide') && getComputedStyle(e).display !== 'none' && parseFloat(getComputedStyle(e).opacity) > 0.01 && e.getBoundingClientRect().width > 2).map(e => e.id + ':' + (+parseFloat(getComputedStyle(e).opacity).toFixed(2))).sort().join(' ') };
  return { objs, state };
});
const PARTS = { v: 'shown', p: 'place', q: 'turn', s: 'size', m: 'material', i: 'copies', l: 'light' };
function diffWorld(a, b2, c, tag) {
  const out = [], away = [], only = { fresh: [], again: [] }; let moving = 0, same = 0;
  for (const k in a.objs) {
    if (!(k in c.objs)) { only.fresh.push(k); continue; }
    const A = a.objs[k], B = b2.objs[k] || A, C = c.objs[k];
    for (const part in PARTS) {
      if (A[part] === C[part]) { same++; continue; }
      if (A[part] !== B[part] || (b2.objs[k] && C[part] === B[part])) { moving++; continue; }
      (A.sh || C.sh ? out : away).push(`${PARTS[part]}  ${k}\n      fresh  ${A[part]}\n      again  ${C[part]}`);
    }
  }
  for (const k in c.objs) if (!(k in a.objs)) only.again.push(k);
  const st = [];
  const cmp = (x, y, z, path) => { for (const k of new Set([...Object.keys(x || {}), ...Object.keys(z || {})])) {
    const X = x ? x[k] : undefined, Y = y ? y[k] : undefined, Z = z ? z[k] : undefined;
    if (X && typeof X === 'object') { cmp(X, Y, Z, path + k + '.'); continue; }
    if (X !== Z && X === Y) st.push(`${path}${k}: fresh ${JSON.stringify(X)} | again ${JSON.stringify(Z)}`); } };
  cmp(a.state, b2.state, c.state, '');
  const lines = [];
  lines.push(`==== ${tag}: ${Object.keys(a.objs).length} objects fresh, ${Object.keys(c.objs).length} again; ${same} parts the same, ${moving} moving (not compared)`);
  lines.push(`ONLY FRESH: ${only.fresh.length}${only.fresh.length ? '\n   ' + only.fresh.slice(0, 60).join('\n   ') : ''}`);
  lines.push(`ONLY AGAIN: ${only.again.length}${only.again.length ? '\n   ' + only.again.slice(0, 60).join('\n   ') : ''}`);
  lines.push(`DIFFER, NOT MOVING, SHOWN ON ONE RUN OR THE OTHER: ${out.length}${out.length ? '\n   ' + out.slice(0, 200).join('\n   ') : ''}`);
  lines.push(`DIFFER ON WHAT IS PUT AWAY ON BOTH: ${away.length}${away.length ? '\n   ' + away.slice(0, 60).join('\n   ') : ''}`);
  lines.push(`STATE THAT DIFFERS: ${st.length}${st.length ? '\n   ' + st.join('\n   ') : ''}`);
  const txt = lines.join('\n'); console.log(txt); fs.appendFileSync(OUT + '/diff.txt', txt + '\n\n');
  return { n: out.length, away: away.length, only: only.fresh.length + only.again.length, st: st.length };
}
/* six fixed views: from the door's side to the counter; to the window tables; out of the window; across; the ceiling; the back */
const VIEWS = [['counter', 0.9, 2.3, 0, -0.08], ['tables', -0.6, -2.6, Math.PI * 0.92, -0.12], ['window', 0.4, 2.2, Math.PI, 0.02],
               ['across', -2.0, -0.5, -Math.PI / 2, -0.05], ['ceiling', 0, 0, 0.3, 0.75], ['back', 0, -1, 0.05, -0.05]];
async function shots(tag) {
  for (const [n, x, z, ry, px] of VIEWS) {
    await p.evaluate(([x, z, ry, px]) => { const E = window.__enc; E.yaw.position.x = x; E.yaw.position.z = z; E.yaw.rotation.y = ry; E.pitch.rotation.x = px; }, [x, z, ry, px]);
    await frames(10); await sleep(600);
    await p.evaluate(([x, z, ry, px]) => { const E = window.__enc; E.yaw.position.x = x; E.yaw.position.z = z; E.yaw.rotation.y = ry; E.pitch.rotation.x = px; }, [x, z, ry, px]);
    await frames(4);
    await p.screenshot({ path: `${OUT}/${tag}_${n}.png` });
  }
}
/* the fresh run */
/* (never by a ?ch= link: a deep link saves and opens nothing, so the selector would refuse the chapter. The progress store
   says the chapter is reached, as a player's own run to it leaves it, and the chapter is begun from the title as the
   selector's tile begins it: startChapter, the function the tile calls) */
await p.addInitScript((k) => { try { if (!sessionStorage.getItem('rsInit')) { sessionStorage.setItem('rsInit', '1'); localStorage.clear(); localStorage.setItem(k, JSON.stringify({ reached: 'e5c2', t: Date.now() })); } } catch {} }, 'mz.encounters.progress');
await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); await frames(3);
{ const went = await p.evaluate(() => window.__enc.startChapter('e5c2')); if (!went) { say('FAIL the selector refused the chapter on the fresh run'); process.exit(2); } }
if (!await throughFilm()) { say('FAIL the opening never handed over to play'); process.exit(2); }
await landed();
const A = await digest(); await sleep(3000); await frames(6); const B = await digest();
fs.writeFileSync(OUT + '/fresh_state.json', JSON.stringify(A.state, null, 1));
await shots('fresh');
say('fresh run read: phase', A.state.phase, 'look', A.state.look, 'bg', A.state.bg, 'objective', A.state.obj);
const sum = {};
for (const opt of OPTS) {
  /* the decision opened, the answer tapped, its film skipped, to the card */
  await p.evaluate(() => window.__enc.decide());
  await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 120000, polling: 200 });
  await p.waitForFunction(() => { const P = document.querySelector('#decide .panel'); return P && P.getAnimations().every(a => a.playState === 'finished'); }, null, { timeout: 120000, polling: 200 }).catch(() => {});
  await sleep(800);
  const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')]; const e = B[i]; if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, n: B.length, txt: e.textContent.trim().slice(0, 50) }; }, 'ABCD'.indexOf(opt));
  if (!bt) { say('FAIL no answer', opt); continue; }
  await tap(bt); say('answer', opt, JSON.stringify(bt.txt));
  await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 120000, polling: 200 }).catch(() => {});
  const t1 = Date.now();
  while (Date.now() - t1 < 900000) {
    const st = await p.evaluate(() => window.__enc.getState());
    if (st !== 'cine') break;
    const sk = await box('#cineSkip'); if (sk) { await tap(sk); await sleep(1200); continue; }
    await sleep(400);
  }
  await sleep(2500);
  say('after the ending:', await p.evaluate(() => window.__enc.getState()));
  /* the chapter begun again as the selector's tile does */
  const went = await p.evaluate(() => window.__enc.startChapter('e5c2'));
  if (!went) { say('FAIL the selector refused the chapter'); continue; }
  if (!await throughFilm()) { say('FAIL the opening never handed over to play after', opt); continue; }
  await landed();
  const C = await digest();
  fs.writeFileSync(`${OUT}/again${opt}_state.json`, JSON.stringify(C.state, null, 1));
  await shots('again' + opt);
  sum[opt] = diffWorld(A, B, C, 'begun again after ending ' + opt);
}
console.log('SUMMARY', JSON.stringify(sum));
console.log('ERRORS', errs.length ? errs.slice(0, 20).join('\n  ') : 'none');
await b.close();
