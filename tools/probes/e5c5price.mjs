/* v33.0 · WHAT EACH MOMENT OF THE FINALE COSTS (R157 of episode 5 chapter 5, 23 Dec 2026: "You also need to make sure these additional props and objects are preloaded and do not
   cause sudden stutter, pauses or performance drops"). The chapter opened on a phone's page, the opening film held and stepped a second at a time, then the lens stood at the rooms'
   windows; for each moment, everything the engine hands to the graphics chip to draw ONE frame, every pass of it (the world, the wet road's mirror, the soft focus's depth, the
   look, his hands): triangles, draw calls, the pictures those draws read and their bytes, programs in all, and WHICH THINGS the triangles belong to. Counted at three's own door
   (renderBufferDirect); nothing is really drawn (nodraw.mjs; DRAW=1 draws), so a run takes minutes and little memory on a box with no graphics chip, and no count depends on it. The page stands at the device's REAL pixels (a phone 2 a point): the lighter levels are chosen by them (b_world.js cutPick), and a run at a quarter of a pixel a point flattered them.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium [CHFILE=<an assembled chapter>] [NEW="<key>=<file>;..."] [SWAP=...] [T=<from>,<to>,<step>] [ONLY=film|rooms] [DESK=1]
       OUT=<dir> sh tools/bslot.sh node tools/probes/e5c5price.mjs
     node tools/probes/e5c5price.mjs --vs <A/moments.jsonl> <B/moments.jsonl>      two runs beside each other: worst, typical, and every moment that grew
   LIST=1 also writes OUT/pictures.json: every picture held, its size, its bytes and the things that wear it (with ONLY=rooms, about two minutes)
   OUT/moments.jsonl one line a moment as it comes (a stopped run goes on from the next), OUT/summary.txt the worst and what is in them. */
import fs from 'node:fs'; import path from 'node:path';
const read = (f) => fs.readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map(l => JSON.parse(l));
const K = (n) => (n / 1000).toFixed(0) + 'k', med = (a) => { const b = a.slice().sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; };
function table(name, M) { const f = M.filter(m => m.kind === 'film'), r = M.filter(m => m.kind === 'room'), w = (a, k) => a.reduce((x, m) => (!x || m[k] > x[k] ? m : x), null), out = [];
  for (const [nm, a] of [['the opening', f], ['the rooms', r]]) { if (!a.length) continue; const wt = w(a, 'tris'), wc = w(a, 'calls');
    out.push(`${name} ${nm}: ${a.length} moments; triangles median ${K(med(a.map(m => m.tris)))}, worst ${K(wt.tris)} at ${wt.id}; draw calls median ${med(a.map(m => m.calls))}, worst ${wc.calls} at ${wc.id}; pictures read worst ${w(a, 'texMB').texMB} MB at ${w(a, 'texMB').id}`); }
  return out; }
if (process.argv[2] === '--vs') {
  const [A, B] = [read(process.argv[3]), read(process.argv[4])], b = new Map(B.map(m => [m.id, m]));
  for (const l of [...table('A', A), ...table('B', B)]) console.log(l);
  console.log('moment        triangles A > B        calls A > B     pictures MB A > B   what grew or shrank most');
  for (const m of A) { const q = b.get(m.id); if (!q) continue; const by = new Map(m.top.map(([n, t]) => [n, -t])); for (const [n, t] of q.top) by.set(n, (by.get(n) || 0) + t);
    const d = [...by].filter(([, v]) => Math.abs(v) > 2500).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1])).slice(0, 4).map(([n, v]) => (v > 0 ? '+' : '') + K(v) + ' ' + n.slice(0, 44)).join('; ');
    console.log(`${m.id.padEnd(8)} ${K(m.tris).padStart(8)} > ${K(q.tris).padEnd(8)} ${((q.tris / m.tris - 1) * 100).toFixed(0).padStart(4)}%  ${String(m.calls).padStart(5)} > ${String(q.calls).padEnd(5)} ${m.texMB} > ${q.texMB}   ${d}`); }
  process.exit(0);
}
const { chromium } = await import('playwright'), { LAUNCH, PAGE } = await import('../../testlib.mjs'), { swapAssets } = await import('./swap.mjs'), { newAssets } = await import('./newassets.mjs'), { routeChapter } = await import('./chroute.mjs'), { noDraw } = await import('./nodraw.mjs');
const OUT = process.env.OUT || '/tmp/e5c5price', DIST = process.env.ENC_DIST || 'dist', DESK = !!process.env.DESK, DPR = +(process.env.DPR || (DESK ? 1 : 2)), ONLY = process.env.ONLY || '';
fs.mkdirSync(OUT, { recursive: true }); const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a), FILE = path.join(OUT, 'moments.jsonl');
const had = new Set(fs.existsSync(FILE) ? read(FILE).map(m => m.id) : []);
const b = await chromium.launch(LAUNCH), ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 720 }, deviceScaleFactor: DPR } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); let errs = 0; p.on('pageerror', e => { errs++; log('PAGEERROR', e.message); }); p.on('console', m => { if (m.type() === 'error') { errs++; log('CONSOLE', m.text().slice(0, 240)); } });
if (!process.env.DRAW) await noDraw(p); log('the chapter:', JSON.stringify(await routeChapter(p, DIST, 'e5c5', { door: true }))); await swapAssets(p); await newAssets(p, DIST);
await p.addInitScript(() => { /* the graphics memory held, by what is asked for and given back (a render target's own size follows the page's, so targets are left out by name of format below) */
  const G = window.__held = { tex: 0, buf: 0 }, P = window.WebGL2RenderingContext && WebGL2RenderingContext.prototype; if (!P) return; const tb = new WeakMap(), bb = new WeakMap();
  const BPP = { 0x8058: 4, 0x8C43: 4, 0x881A: 8, 0x8814: 16, 0x8C3A: 4, 0x8229: 1, 0x822B: 2, 0x822D: 2, 0x822E: 4, 0x822F: 4, 0x8230: 8 };
  const st = P.texStorage2D; P.texStorage2D = function (tg, lv, f, w, h) { const t = this.getParameter(tg === 0x8513 ? 0x8514 : 0x8069); if (t && BPP[f]) { let n = 0; for (let i = 0; i < lv; i++) n += Math.max(1, w >> i) * Math.max(1, h >> i); n *= BPP[f] * (tg === 0x8513 ? 6 : 1); G.tex += n - (tb.get(t) || 0); tb.set(t, n); } return st.apply(this, arguments); };
  G.of = (t) => tb.get(t) || 0;
  const dt = P.deleteTexture; P.deleteTexture = function (t) { if (t && tb.has(t)) { G.tex -= tb.get(t); tb.delete(t); } return dt.apply(this, arguments); };
  const bd = P.bufferData; P.bufferData = function (tg, d) { const q = this.getParameter(tg === 0x8893 ? 0x8895 : 0x8894); const n = typeof d === 'number' ? d : (d && d.byteLength) || 0; if (q) { G.buf += n - (bb.get(q) || 0); bb.set(q, n); } return bd.apply(this, arguments); };
  const db = P.deleteBuffer; P.deleteBuffer = function (q) { if (q && bb.has(q)) { G.buf -= bb.get(q); bb.delete(q); } return db.apply(this, arguments); }; });
await p.goto(PAGE + '?ch=e5c5&opt=preroll:0', { waitUntil: 'load', timeout: 300000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 300000 });
await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 900000, polling: 500 }); log('the film is open');
await p.evaluate(() => {
  const E = window.__enc, R = E.renderer, D = R.renderBufferDirect, C = window.__price = { on: false };
  C.reset = () => { C.tris = 0; C.calls = 0; C.by = new Map(); C.tx = new Map(); C.tgt = new Map(); };  C.reset();
  /* what a drawn thing is called: the piece standing in one of the world's own groups (the street, the street itself, a floor), by its name; a merged piece by its paint */
  const ROOTS = new Set(['the street and the lobby', 'the street itself (also drawn below the rooms)', "the city's towers (drawn from the street only)"]);
  const label = (o, m) => { if (o.__plb) return o.__plb; const ch = []; let q = o; while (q && q.parent) { ch.push(q); q = q.parent; }
    let i = ch.findIndex(g => ROOTS.has(g.name)); let g = i > 0 ? ch[i - 1] : ch.length > 1 ? ch[Math.max(0, ch.length - 2)] : o, nm = '';
    for (let j = ch.indexOf(g); j >= 0 && !nm; j--) nm = ch[j].name || ''; if (!nm) nm = 'merged ' + (m.name || m.type.replace('Mesh', '').replace('Material', '')) + ' ' + (m.color ? m.color.getHexString() : '') + (m.map ? ' map' : '') + ' ' + (o.geometry.attributes.position ? o.geometry.attributes.position.count : 0);
    if (i < 0) nm += ' [' + (ch[ch.length - 1] ? ch[ch.length - 1].name || ch[ch.length - 1].type : '?') + ']'; return (o.__plb = nm + (o.isInstancedMesh ? ' x' + o.count : '')); };
  R.renderBufferDirect = function (cam, scn, g, m, o, grp) { if (C.on) { const ix = g.index, pos = g.attributes.position; let n = ix ? ix.count : pos ? pos.count : 0; const dr = g.drawRange; n = Math.min(n - Math.max(0, dr.start), dr.count); if (grp) n = Math.min(n, grp.count);
      let k = 1; if (o.isInstancedMesh) k = o.count; else if (g.isInstancedBufferGeometry) k = Number.isFinite(g.instanceCount) ? g.instanceCount : 1; let tr = o.isMesh ? n / 3 * k : 0; if (o.isBatchedMesh) { tr = 0; const c = o._multiDrawCounts; for (let i = 0; i < o._multiDrawCount; i++) tr += c[i] / 3; }
      C.tris += tr; C.calls++; const lb = label(o, m), e = C.by.get(lb) || [0, 0]; e[0] += tr; e[1]++; C.by.set(lb, e);
      const rt = R.getRenderTarget(), tn = rt ? (rt.texture.name || (rt.depthTexture ? 'target with depth' : 'target')) + ' ' + rt.width + 'x' + rt.height : 'screen'; const u = C.tgt.get(tn) || [0, 0]; u[0] += tr; u[1]++; C.tgt.set(tn, u);
      for (const nm of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'alphaMap', 'bumpMap']) { const t = m[nm]; if (t && t.image && !C.tx.has(t.source.uuid)) { const w = t.image.width || 0, h = t.image.height || 0; C.tx.set(t.source.uuid, w * h * 4 * (t.generateMipmaps || (t.mipmaps && t.mipmaps.length) ? 4 / 3 : 1)); } } }
    return D.apply(this, arguments); };
  const fr = () => new Promise(r => requestAnimationFrame(r));
  C.at = async (t) => { E.cine.seek(t); await fr(); await new Promise(r => setTimeout(r, 300)); await fr(); await fr();   /* (a page that draws nothing runs sixty frames a second: what picks its level a few times a second is given the time) */ let best = null; for (let i = 0; i < 2; i++) { C.reset(); C.on = true; await fr(); C.on = false; if (!best || C.tris > best.tris) best = { tris: Math.round(C.tris), calls: C.calls, tex: C.tx.size, texMB: +([...C.tx.values()].reduce((a, v) => a + v, 0) / 1048576).toFixed(1), tgt: [...C.tgt].map(([k, v]) => [k, Math.round(v[0]), v[1]]), top: [...C.by].map(([k, v]) => [k, Math.round(v[0]), v[1]]).sort((a, v) => v[1] - a[1]).slice(0, 22) }; }
    const q = E.renderer.info; return Object.assign(best, { progs: (q.programs || []).length, geoms: q.memory.geometries, texs: q.memory.textures, heldTexMB: +(window.__held.tex / 1048576).toFixed(0), heldBufMB: +(window.__held.buf / 1048576).toFixed(0), look: null }); };
});
const put = (m) => { fs.appendFileSync(FILE, JSON.stringify(m) + '\n'); log(m.id, K(m.tris), m.calls + ' calls', m.texMB + ' MB', m.top.slice(0, 3).map(([n, t]) => K(t) + ' ' + n.slice(0, 34)).join(', ')); };
const END = await p.evaluate(() => { try { return window.__enc.stage.films.OP.end; } catch (e) { return 112; } }), [t0, t1, st] = (process.env.T || `0,${Math.floor(END)},1`).split(',').map(Number);
if (ONLY !== 'rooms') for (let t = t0; t <= t1 + 1e-6; t += st) { const id = 't' + (+t.toFixed(2)); if (had.has(id)) continue; put(Object.assign({ id, kind: 'film', t }, await p.evaluate((t) => window.__price.at(t + 0.5), t))); }
if (ONLY !== 'film') { /* the rooms' windows as he can stand at them, a phone's play lens (72 degrees upright): the ninth floor's three, the twelfth's three, and each room from its door */
  await p.evaluate(() => window.__labEval(`(()=>{ if(!window.F1E0){ window.F1E0=f1Eased; f1Eased=(t,keys)=>{ window.F1E0(t,keys); const V=window.VIEW; if(!V) return; const e=new THREE.Vector3(...V.e), d=new THREE.Vector3(...V.l).sub(e); yaw.position.copy(e); yaw.rotation.y=Math.atan2(-d.x,-d.z); pitch.rotation.x=Math.atan2(d.y,Math.hypot(d.x,d.z)); camera.rotation.set(0,0,0); camera.fov=V.f; camera.updateProjectionMatrix(); if (kit && kit.focus) kit.focus(null,{secs:0}); }; } return 'ok'; })()`));
  for (const [id, e, l] of [['r914-out', [5, 1.62, -25.7], [40, -8, -25.7]], ['r914-along', [7.3, 1.62, -25.7], [34, -9, 50]], ['r914-down', [7.5, 1.62, -25.7], [14, -30, -25.7]], ['r914-in', [6.9, 1.62, -25.7], [0, 1.2, -26]], ['r1203-out', [-5, 1.62, -84.7], [-40, -8, -84.7]], ['r1203-along', [-7.3, 1.62, -84.7], [-34, -9, -150]], ['r1203-down', [-7.5, 1.62, -84.7], [-14, -30, -84.7]]]) {
    if (had.has(id)) continue; await p.evaluate(([e, l]) => { window.VIEW = { e, l, f: 72 }; window.__labEval('flLast=0'); }, [e, l]); await p.evaluate(() => window.__price.at(43.02)); put(Object.assign({ id, kind: 'room' }, await p.evaluate(() => window.__price.at(43.0)))); } }
if (process.env.LIST) { const P = await p.evaluate(() => { const E = window.__enc, R = E.renderer, seen = new Map(), H = window.__held;
    const add = (t, nm, k) => { if (!t || !t.isTexture) return; const w = R.properties.get(t).__webglTexture; if (!w) return; const im = t.image || {}, e = seen.get(w) || { mb: +(H.of(w) / 1048576).toFixed(3), w: im.width || 0, h: im.height || 0, k, tn: t.name || '', by: {} }; e.by[nm] = (e.by[nm] || 0) + 1; seen.set(w, e); };
    const roots = new Set(); let top = E.scene; while (top && top.parent) top = top.parent; roots.add(top); if (E.vmScene) roots.add(E.vmScene);
    for (const r of roots) r.traverse(o => { const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []; if (!ms.length) return; const ch = []; let q = o; while (q) { if (q.name) ch.push(q.name); q = q.parent; } const nm = ch.slice(0, 3).join(' < ').slice(0, 110) || o.type;
      for (const m of ms) { for (const k in m) if (m[k] && m[k].isTexture) add(m[k], nm, k); if (m.uniforms) for (const k in m.uniforms) add(m.uniforms[k] && m.uniforms[k].value, nm, 'u:' + k); } });
    return { held: +(H.tex / 1048576).toFixed(1), list: [...seen.values()].map(e => ({ mb: e.mb, w: e.w, h: e.h, k: e.k, tn: e.tn, n: Object.keys(e.by).length, by: Object.keys(e.by).slice(0, 3) })).sort((a, b) => b.mb - a.mb) }; });
  fs.writeFileSync(path.join(OUT, 'pictures.json'), JSON.stringify(P)); log('pictures:', P.list.length, 'named,', P.list.reduce((a, e) => a + e.mb, 0).toFixed(0), 'MB of', P.held, 'held'); }
const M = read(FILE), L = [`${process.env.CHFILE || DIST}${DESK ? ', a desktop' : ', a phone'}; page errors ${errs}`, ...table('', M)];
for (const k of ['film', 'room']) { const a = M.filter(m => m.kind === k).sort((x, y) => y.tris - x.tris); for (const m of a.slice(0, k === 'film' ? 4 : 2)) { L.push(`${m.id}: ${K(m.tris)} triangles in ${m.calls} calls; by target: ${m.tgt.map(([n, t, c]) => n + ' ' + K(t) + '/' + c).join(', ')}`); for (const [n, t, c] of m.top.slice(0, 16)) L.push('    ' + K(t).padStart(6) + ' in ' + String(c).padStart(3) + '  ' + n); } }
L.push(`held at the end: pictures ${M[M.length - 1].heldTexMB} MB, shapes ${M[M.length - 1].heldBufMB} MB, ${M[M.length - 1].progs} programs, ${M[M.length - 1].texs} pictures, ${M[M.length - 1].geoms} shapes`);
fs.writeFileSync(path.join(OUT, 'summary.txt'), L.join('\n') + '\n'); console.log(L.join('\n')); await b.close(); process.exit(errs ? 1 : 0);
