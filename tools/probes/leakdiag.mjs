/* v29.1 (R124): WHERE leaktest's GROWTH COMES FROM. leaktest (the release harness) failed on build 4's snapshot: the boot
   chapter rebuilt eight times took the GPU from 23 to 46 geometries (2.88 a cycle, the pass line 0.5). It reads only the
   two ends; this reads every cycle, settled as leaktest settles (two agreeing reads), beside the geometries the scene
   itself holds (every unique BufferGeometry under the scene), so a climb that the scene does not share is shapes uploaded
   and never disposed. MODE=all builds every registered chapter once first, as leaktest does (its chapters' downloads let
   land); MODE=solo rebuilds the boot chapter alone. With TRACE=1 every geometry's first upload and its dispose are
   counted by its owner (the chapter whose world was standing when it was made), so a leak names whose it is.
     ENC_DIST=<snap> CHROMIUM_PATH=... MODE=all|solo [CYCLES=8] [TRACE=1] sh tools/bslot.sh node tools/probes/leakdiag.mjs */
import { chromium } from 'playwright';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const MODE = process.env.MODE || 'all', CYCLES = +(process.env.CYCLES || 8), TRACE = process.env.TRACE === '1';
const b = await chromium.launch(LAUNCH);
const p = await b.newPage({ viewport: { width: 800, height: 520 } });
const errs = []; p.on('pageerror', e => errs.push('pageerror: ' + e.message));
if (TRACE) await p.addInitScript(() => {
  /* every geometry made is tagged with the chapter standing then (the engine's chapterWorld's owner, read lazily) and the
     stack's first chapter-file frame; disposes are counted the same way */
  window.__geoTrace = { made: new Map(), live: new Map() };
  const hook = () => { const T = window.__enc && window.__enc.renderer && window.__enc.scene; return !!T; };
  const tagOf = () => { const s = String(new Error().stack || '').split('\n').slice(2).map(l => l.trim());
    const f = s.find(l => /assets\/(ch\d|e\dc\d|chtest)[.\w]*\.js/.test(l)) || s.find(l => /main\.[\w]+\.js|bundle/.test(l)) || s[0] || '?';
    return f.replace(/^at /, '').replace(/https?:\/\/[^/]+\/assets\//, '').replace(/\?.*$/, '').slice(0, 110); };
  const iv = setInterval(() => { if (!hook()) return; clearInterval(iv);
    const BG = Object.getPrototypeOf(window.__enc.scene.children.find(o => o.geometry)?.geometry || {}).constructor;
    let G = null; window.__enc.scene.traverse(o => { if (!G && o.geometry && o.geometry.isBufferGeometry) G = Object.getPrototypeOf(o.geometry); });
    /* (the built game's class names are minified: the prototype is found by what it owns, never by its name) */
    while (G && !Object.prototype.hasOwnProperty.call(G, 'setAttribute')) G = Object.getPrototypeOf(G);
    if (!G) return; void BG;
    const disp = G.dispose;
    G.dispose = function () { const t = window.__geoTrace.live.get(this.uuid); if (t) window.__geoTrace.live.delete(this.uuid); return disp.apply(this, arguments); };
    window.__geoTrace.hooked = true;
    const r = window.__enc.renderer, render = r.render.bind(r);
    r.render = function (sc, cam) { sc.traverse(o => { const g = o.geometry; if (g && g.isBufferGeometry && !window.__geoTrace.live.has(g.uuid) && !g.__seen) { g.__seen = 1; window.__geoTrace.live.set(g.uuid, (g.__tag || '?') + ' :: ' + (o.name || o.type) + (o.parent && o.parent.name ? ' < ' + o.parent.name : '')); } }); return render(sc, cam); };
    /* tag at construction: wrap the setAttribute every geometry gets its position through */
    const sa = G.setAttribute; G.setAttribute = function (n, a) { if (n === 'position' && !this.__tag) this.__tag = tagOf(); return sa.call(this, n, a); };
  }, 50);
});
await p.goto(PAGE, { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc && !!window.__enc.rebuildStage && window.__enc.ready().hdb, null, { timeout: 300000 });
/* as leaktest does: the title is an opaque cover under which no world is drawn (v15), so it is taken off the canvas and the
   engine's own tick draws as in play (without it every count read an empty GPU: one geometry) */
await p.evaluate(() => document.getElementById('title').classList.add('hide'));
/* MODE=lights: the boot chapter drawn, then the page's own way into another chapter (rebuildStage, as a Continue's
   setChapter does) for each of TO, and every light the scene holds listed after it (kind, colour, strength, reach, place,
   whose: a light left from a chapter disposed is named by where it stands) */
if (MODE === 'lights') {
  const TO = (process.env.TO || 'ch2,e4c2,e5c1').split(',');
  const L = await p.evaluate(async (TO) => {
    const e = window.__enc, drawn = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const list = () => { const o = []; e.scene.traverse(q => { if (!q.isLight || q.isAmbientLight) return; const w = q.getWorldPosition(new q.position.constructor());
      o.push([q.type, '#' + (q.color ? q.color.getHexString() : '?'), +(+q.intensity).toFixed(2), q.distance != null ? +q.distance.toFixed(1) : null, [w.x, w.y, w.z].map(x => +x.toFixed(2)), q.parent === e.scene ? 'scene' : (q.parent && (q.parent.name || q.parent.type)), q.visible]); }); return o; };
    const out = { ch1: list() }; await drawn();
    for (const k of TO) { e.rebuildStage(window.__CHAPTERS__[k]); await drawn(); await drawn(); out[k] = list(); }
    return out; }, TO);
  for (const [k, v] of Object.entries(L)) { console.log('== after building', k, '(' + v.length + ' lights)'); for (const q of v) console.log('   ', JSON.stringify(q)); }
  await b.close(); process.exit(0);
}
const out = await p.evaluate(async ({ MODE, CYCLES }) => {
  const e = window.__enc, r = e.renderer, log = { cycles: [] };
  const drawn = () => new Promise(res => { let n = 0; const f = () => (++n >= 2 ? res() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  const sceneGeos = () => { const s = new Set(); e.scene.traverse(o => { if (o.geometry) s.add(o.geometry); }); return s.size; };
  const count = () => ({ gpu: r.info.memory.geometries, tex: r.info.memory.textures, scene: sceneGeos(), kids: e.scene.children.length });
  const settle = async () => { for (let i = 0; i < 300; i++) { const q = e.ready && e.ready(); if (!q || q.hdb) break; await drawn(); } await drawn();
    let a = count(); for (let t = 0; t < 10; t++) { await drawn(); const b2 = count(); if (b2.gpu === a.gpu && b2.tex === a.tex) break; a = b2; } return a; };
  const KEYS = Object.keys(window.__CHAPTERS__ || {}).filter(k => (window.__CHAPTERS__[k].id || 0) < 90).sort((a, b) => (window.__CHAPTERS__[a].id || 0) - (window.__CHAPTERS__[b].id || 0));
  log.keys = KEYS;
  if (MODE === 'all') for (const k of KEYS) { try { e.rebuildStage(window.__CHAPTERS__[k]); await drawn();
      for (const t0 = performance.now(); e.loads && e.loads().pending > 0 && performance.now() - t0 < 180000; ) await new Promise(res => setTimeout(res, 250));
      log.cycles.push(['built ' + k, count()]); } catch (err) { log.cycles.push(['threw ' + k, String(err && err.message)]); } }
  e.rebuildStage(window.__CHAPTERS__[KEYS[0]]); await drawn();
  log.cycles.push(['back to ' + KEYS[0], await settle()]);
  const kidName = (o) => { let n = 0; o.traverse(q => { if (q.geometry) n++; }); return (o.name || o.type) + '#' + o.id + (o.isMesh ? '(mesh)' : '') + '[' + n + ' geo, ' + o.children.length + ' kids' + (o.userData && Object.keys(o.userData).length ? ', ud ' + Object.keys(o.userData).slice(0, 4).join('/') : '') + ']'; };
  const kids0 = new Set(e.scene.children);
  for (let i = 0; i < 3; i++) { await e.rebuildStage(); await drawn(); }
  log.cycles.push(['after 3 warm', await settle()]);
  if (window.__geoTrace) window.__geoTrace.live = new Map();          // only what the measured cycles make
  for (let i = 0; i < CYCLES; i++) { await e.rebuildStage(); await drawn(); log.cycles.push(['cycle ' + (i + 1), await settle()]); }
  log.newKids = e.scene.children.filter(o => !kids0.has(o)).map(kidName); log.allKids = e.scene.children.map(kidName);
  if (window.__geoTrace && window.__geoTrace.hooked) { const inScene = new Set(); e.scene.traverse(o => { if (o.geometry) inScene.add(o.geometry.uuid); });
    const by = {}; let n = 0; for (const [u, t] of window.__geoTrace.live) if (!inScene.has(u)) { by[t] = (by[t] || 0) + 1; n++; }
    log.leakedN = n; log.liveByTag = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 40); }
  return log; }, { MODE, CYCLES });
for (const [k, v] of out.cycles) console.log(k.padEnd(18), JSON.stringify(v));
console.log('-- the scene\'s children added during the cycles:', (out.newKids || []).length); for (const k of (out.newKids || [])) console.log('   ', k);
console.log('-- all the scene\'s children at the end:'); for (const k of (out.allKids || [])) console.log('   ', k);
if (out.liveByTag) { console.log('-- drawn in the measured cycles, never disposed and no longer in the scene:', out.leakedN, '(by maker)'); for (const [t, n] of out.liveByTag) console.log(String(n).padStart(4), t); }
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
