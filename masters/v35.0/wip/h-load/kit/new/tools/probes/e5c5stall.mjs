/* v33.0 · THE OPENING'S STALLS, MEASURED AS A PLAYER MEETS THEM (R40 and R66 of episode 5 chapter 5, 21 Dec 2026: "There is
   an extremely long pause and stutter at the opening intro cutscene" and, after build 136's warm of the soft focus, "The
   long stutter is still happening in the intro cutscene"). The chapter opened fresh (?ch=e5c5, or CH), Start pressed as a
   player presses it, and every frame drawn from the press until play (the title card included) logged with what the
   graphics did in it: programs compiled and linked (and the milliseconds the calls took), textures and buffers uploaded
   (their bytes), assets fetched, the engine's state and the film's clock. A stall on a phone is a frame that compiles or
   uploads: a slow box draws every frame slowly, so the frame's TIME here says little and WHAT IT DID says what a phone
   pays. Written to OUT/frames.jsonl as it comes; OUT/summary.txt the heaviest frames, the film's moment of each.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium [PHONE=1] [CH=e5c5] [CAP=900] OUT=<dir> node tools/probes/e5c5stall.mjs
     WAIT=done: the title left standing until its own work is done (main.js titleWork), then Start; FROM=e5c4: that chapter played first and this one come into from it, as a player does (24 Dec 2026)
   (22 Dec 2026, R109: "the pause and stutter is still there", on his phone, where no run here showed one) AS A PHONE MEETS IT:
   SLOW=<n> runs the page's own code n times slower (the browser's own processor throttle: a phone's is 3 to 6 times slower than
   this box), NET=<kbit/s down>,<ms> gives it a phone's network. A slower page changes WHEN things land against when the
   curtain lifts, which is what a fast box cannot show: the summary then says whether the world was ready as the film began and
   lists every frame of the film that sent a picture or a shape to the graphics card (over 0.25 MB), whatever its size */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
import { swapAssets } from './swap.mjs'; import { newAssets } from './newassets.mjs'; import { routeChapter } from './chroute.mjs';   // (R157, 23 Dec 2026: CHFILE=<an assembled chapter> NEW="<key>=<file>;..." SWAP=... serve what is not built yet over the snapshot; DPR=<pixels a point>, for a run that only counts)
const PHONE = !!process.env.PHONE, OUT = process.env.OUT || '/tmp/e5c5stall', CH = process.env.CH || 'e5c5', CAP = +(process.env.CAP || 900);
const SLOW = +(process.env.SLOW || 0), NET = (process.env.NET || '').split(',').map(Number).filter(Number.isFinite);
fs.mkdirSync(OUT, { recursive: true });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: +(process.env.DPR || 2), isMobile: true, hasTouch: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); let errs = 0; if (process.env.COUNT) await (await import('./nodraw.mjs')).noDraw(p);   /* (COUNT=1: nothing really drawn, what is made and sent is counted as ever and the film runs at its own speed) */ await routeChapter(p, process.env.ENC_DIST || 'dist', CH); await swapAssets(p); await newAssets(p, process.env.ENC_DIST || 'dist');
p.on('pageerror', e => { errs++; log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error') { errs++; log('CONSOLE', m.text().slice(0, 240)); } });
/* the graphics calls counted from the page's first line, on every context the page makes */
await p.addInitScript(() => {
  const W = window.__stall = { on: false, frames: [], cur: null, fetches: [] };
  const fresh = () => ({ progs: 0, link: 0, linkMs: 0, compile: 0, compileMs: 0, tex: 0, texBytes: 0, texMs: 0, buf: 0, bufBytes: 0, bufMs: 0, names: [], asked: [] });
  W.cur = fresh(); W.fresh = fresh;
  const wrap = (proto) => {
    if (!proto || proto.__stallWrapped) return; proto.__stallWrapped = true;
    const time = (name, f) => { const o = proto[name]; if (!o) return; proto[name] = function (...a) { const t = performance.now(); const r = o.apply(this, a); f(performance.now() - t, a); return r; }; };
    time('createProgram', () => { W.cur.progs++; });
    time('linkProgram', (ms) => { W.cur.link++; W.cur.linkMs += ms; });
    time('compileShader', (ms) => { W.cur.compile++; W.cur.compileMs += ms; });
    /* (a link is lazy in most drivers: the first use of the program pays it, getProgramParameter's LINK_STATUS above all) */
    time('getProgramParameter', (ms) => { W.cur.linkMs += ms; });
    const texB = (a) => { /* (texImage2D's byte size where it is given by width and height, else the source's own) */
      let w = 0, h = 0; if (a.length >= 9) { w = a[3]; h = a[4]; } else if (a.length === 6 && a[5]) { w = a[5].width || a[5].videoWidth || 0; h = a[5].height || a[5].videoHeight || 0; }
      return (w * h * 4) | 0; };
    time('texImage2D', (ms, a) => { W.cur.tex++; W.cur.texBytes += texB(a); W.cur.texMs += ms; });
    time('texSubImage2D', (ms, a) => { W.cur.tex++; W.cur.texBytes += texB(a); W.cur.texMs += ms; });
    time('compressedTexImage2D', (ms, a) => { W.cur.tex++; W.cur.texBytes += (a[6] && a[6].byteLength) || 0; W.cur.texMs += ms; });
    time('texStorage2D', (ms, a) => { W.cur.tex++; W.cur.texBytes += (a[3] * a[4] * 4) | 0; W.cur.texMs += ms; });
    time('bufferData', (ms, a) => { W.cur.buf++; W.cur.bufBytes += (a[1] && a[1].byteLength) || (typeof a[1] === 'number' ? a[1] : 0); W.cur.bufMs += ms; });
    time('bufferSubData', (ms, a) => { W.cur.buf++; W.cur.bufBytes += (a[2] && a[2].byteLength) || 0; W.cur.bufMs += ms; }); };
  if (window.WebGL2RenderingContext) wrap(WebGL2RenderingContext.prototype);
  if (window.WebGLRenderingContext) wrap(WebGLRenderingContext.prototype);
  const of = window.fetch; window.fetch = function (u, ...a) { const t = performance.now(), s = String(u && u.url || u);
    const r = of.call(this, u, ...a); r.then(() => { W.fetches.push({ at: t, ms: performance.now() - t, url: s.slice(-60) }); }, () => {}); return r; };
});
if (SLOW > 1 || NET.length) { const cdp = await ctx.newCDPSession(p);
  if (SLOW > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: SLOW });
  if (NET.length) { await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, downloadThroughput: NET[0] * 125, uploadThroughput: NET[0] * 125 / 4, latency: NET[1] || 80 }); }
  log('as a phone: the page ' + (SLOW > 1 ? SLOW + ' times slower' : 'at full speed') + (NET.length ? ', ' + NET[0] + ' kbit/s down, ' + (NET[1] || 80) + ' ms' : '')); }
const FROM = process.env.FROM || '';
if (FROM) await p.addInitScript(() => { try { localStorage.setItem('mz.encounters.progress', JSON.stringify({ reached: 'e5c5', t: 1 })); } catch (e) { /* none */ } });
await p.goto(PAGE + (FROM ? '' : '?ch=' + CH), { waitUntil: 'load', timeout: 900000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 900000 });
if (FROM) { if (!await p.evaluate((c) => window.__enc.startChapter(c), FROM)) throw new Error('startChapter refused ' + FROM); await p.waitForFunction(() => ['cine', 'play', 'chapter'].includes(window.__enc.getState()), null, { timeout: 900000, polling: 300 }); await toPlay(p, 900000);
  await p.waitForFunction((c) => { const E = window.__enc; return E.chapterKey() === c && E.getState() === 'play' && (!E.stage.ready || E.stage.ready()); }, FROM, { timeout: 900000, polling: 300 }); await p.waitForTimeout(3000); log('playing ' + FROM); }
if (process.env.WAIT === 'done') { await p.waitForFunction(() => window.__enc.warm && window.__enc.warm().done && !window.__enc.loads().pending, null, { timeout: 900000, polling: 500 }); await p.waitForTimeout(2000); log('the title has done its work'); }
/* the program cache's names, read each frame: a new name is a program made that frame (three's own key: the material's kind) */
await p.evaluate(([from, next]) => {
  const E = window.__enc, W = window.__stall;
  if (E.setMuted) E.setMuted(true);
  let last = performance.now(), seen = new Set((E.renderer.info.programs || []).map(q => q.name + '#' + q.id));
  /* WHICH THING ASKED FOR A PROGRAM: every material in the scene has its program key asked for only when three (re)makes its
     program; the asking is logged with the material's name and the thing it is on (its own name and its nearest named
     parent), the key itself left exactly as it was (a wrapper that changed it would make programs of its own) */
  const mseen = new WeakSet();
  const label = (o, m) => { let q = o, nm = ''; while (q && !nm) { nm = q.name || ''; q = q.parent; } return (m.name || m.type) + '@' + (nm || o.type) + (o.isSkinnedMesh ? '[skin]' : '') + (o.isInstancedMesh ? '[inst]' : ''); };
  const wrapAll = () => { const visit = (root) => root && root.traverse(o => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of ms) { if (!m || mseen.has(m)) continue; mseen.add(m); const lb = label(o, m);
        let cur = m.customProgramCacheKey;
        const wrapF = (f) => function () { W.cur.asked.push(lb); return f.call(this); };
        Object.defineProperty(m, 'customProgramCacheKey', { configurable: true, get() { return wrapF(cur); }, set(v) { cur = v; } }); } });
    visit(E.scene); visit(E.vmScene); };
  wrapAll(); W.wrapAll = wrapAll;
  W.on = true; W.t0 = last; W.keyOn = true;
  /* (22 Dec 2026) THE PAGE'S OWN WORK IN EACH FRAME, apart from the drawing the graphics process does after it: a message posted as the frame's callbacks begin comes back when
     they, the styles, the layout and the paint are done, so the time to it is this page's own (its script above all); what is left of the frame is the graphics process's. On this
     box every frame is slow in the graphics process (it draws in software), so the frame's whole time says little: a phone's pause is a frame whose OWN work is long */
  const ch = new MessageChannel(); let jsT0 = 0; W.js = 0; ch.port1.onmessage = () => { W.js = performance.now() - jsT0; };
  const f = () => {
    const now = performance.now(), c = W.cur; const jsLast = W.js; jsT0 = now; ch.port2.postMessage(0);
    if (W.frames.length % 5 === 0) wrapAll();
    /* WHICH SHADER: a new program named by its material's type and the uniforms its own source declares (three's built-in
       names left out), so a program no material in the scene asked for (a pass's own quad) is still named */
    const BUILTIN = /^(modelMatrix|modelViewMatrix|projectionMatrix|viewMatrix|normalMatrix|cameraPosition|isOrthographic|toneMappingExposure|fog[A-Z]\w*|logDepthBufFC|bindMatrix\w*|boneTexture|morph\w*|clippingPlanes|opacity|diffuse|emissive|roughness|metalness|ambientLightColor|lightProbe|directionalLights|hemisphereLights|pointLights|spotLights|rectAreaLights|ltc_\w+|envMap\w*|flipEnvMap|map|mapTransform|alphaTest|receiveShadow|uvTransform)$/;
    const srcOf = (q) => { try { const gl = E.renderer.getContext(), sh = q.fragmentShader, src = sh ? gl.getShaderSource(sh) || '' : '';
        const nm = []; for (const m of src.matchAll(/uniform\s+\w+\s+(\w+)/g)) if (!BUILTIN.test(m[1]) && !nm.includes(m[1])) nm.push(m[1]);
        return (q.type || '') + '[' + nm.slice(0, 10).join(' ') + ']'; } catch (e) { return '(no source)'; } };
    const progs = E.renderer.info.programs || []; for (const q of progs) { const k = q.name + '#' + q.id; if (!seen.has(k)) { seen.add(k); c.names.push(W.on && W.keyOn ? (q.name || '?') + ' ' + srcOf(q) + ' {' + String(q.cacheKey || '').slice(0, 300) + '}' : q.name); } }
    let ct = null; try { ct = E.getState() === 'cine' && E.cine && E.cine.t ? +E.cine.t().toFixed(2) : null; } catch (e) {}
    /* (as the film begins: was the world ready, by the chapter's own word and the engine's?) */
    if (ct !== null && !W.atFilm) { try { W.atFilm = { at: +(now - W.t0).toFixed(0), ready: E.ready ? E.ready() : null, mem: Object.assign({}, E.renderer.info.memory), progs: (E.renderer.info.programs || []).length }; } catch (e) { W.atFilm = { err: String(e) }; } }
    W.frames.push(Object.assign({ at: +(now - W.t0).toFixed(1), ms: +(now - last).toFixed(1), js: +jsLast.toFixed(1), st: E.getState(), ct }, c, { linkMs: +c.linkMs.toFixed(1), compileMs: +c.compileMs.toFixed(1), texMs: +c.texMs.toFixed(1), bufMs: +c.bufMs.toFixed(1) }));
    W.cur = W.fresh(); last = now;
    if (W.on) requestAnimationFrame(f); };
  requestAnimationFrame(f);
  if (from) E.startChapter(next); else document.getElementById('startBtn').click();
}, [FROM, CH]);
log('start pressed');
const fd = fs.openSync(OUT + '/frames.jsonl', 'w'); let n = 0, sawCine = false, done = false;
const until = Date.now() + CAP * 1000;
while (Date.now() < until) {
  await new Promise(r => setTimeout(r, 4000));
  const r = await p.evaluate(() => { const W = window.__stall, f = W.frames.splice(0); return { f, st: window.__enc.getState() }; });
  for (const q of r.f) { fs.writeSync(fd, JSON.stringify(q) + '\n'); n++; if (q.st === 'cine') sawCine = true; }
  if (sawCine && r.st === 'play') { done = true; break; }
}
const FT = await p.evaluate(() => ({ f: window.__stall.fetches, t0: window.__stall.t0 })), fetches = FT.f.map(q => Object.assign({}, q, { at: q.at - FT.t0 }));
fs.closeSync(fd);
const F = fs.readFileSync(OUT + '/frames.jsonl', 'utf8').trim().split('\n').map(l => JSON.parse(l));
const heavy = F.filter(q => q.progs || q.link || q.compile || q.texBytes > 4e6 || q.bufBytes > 4e6).sort((x, y) => (y.linkMs + y.compileMs + y.texMs + y.bufMs) - (x.linkMs + x.compileMs + x.texMs + x.bufMs));
const lines = [`frames ${F.length} from Start to ${done ? 'play' : 'the cap'}; page errors ${errs}`,
  `in the film (cine): ${F.filter(q => q.st === 'cine').length} frames; with a program made ${F.filter(q => q.st === 'cine' && (q.progs || q.link)).length}; with an upload over 4 MB ${F.filter(q => q.st === 'cine' && (q.texBytes > 4e6 || q.bufBytes > 4e6)).length}`,
  'THE HEAVIEST FRAMES (state, film second, frame ms, programs made/linked and ms, textures and MB, buffers and MB, the programs\' kinds):'];
for (const q of heavy.slice(0, 40)) lines.push(`  ${q.st} t=${q.ct} at ${(q.at / 1000).toFixed(1)}s ms=${q.ms} progs ${q.progs}/${q.link} ${(q.linkMs + q.compileMs).toFixed(0)}ms tex ${q.tex} ${(q.texBytes / 1e6).toFixed(1)}MB ${q.texMs.toFixed(0)}ms buf ${q.buf} ${(q.bufBytes / 1e6).toFixed(1)}MB ${q.bufMs.toFixed(0)}ms ${q.names.join(' | ').slice(0, 700)}` + (q.st === 'cine' && q.asked.length ? `\n      asked: ${[...new Set(q.asked)].join(' ').slice(0, 400)}` : ''));
const AF = await p.evaluate(() => { const E = window.__enc; let end = null; try { end = { ready: E.ready ? E.ready() : null, mem: Object.assign({}, E.renderer.info.memory), progs: (E.renderer.info.programs || []).length }; } catch (e) {} return { film: window.__stall.atFilm || null, end }; });
lines.push('AS THE FILM BEGAN: ' + JSON.stringify(AF.film)); lines.push('AT THE END: ' + JSON.stringify(AF.end));
{ const sent = F.filter(q => q.st === 'cine' && (q.texBytes > 2.5e5 || q.bufBytes > 2.5e5 || q.progs || q.link)), up = sent.filter(q => q.ct >= 0), card = sent.filter(q => !(q.ct >= 0));      // (24 Dec 2026: the film's clock is gone under the chapter's card after it, black over everything, where the equipment's figure is now made ready)
  lines.push(`under the card after the film: ${card.length} frames sent something`);
  lines.push(`EVERY FRAME OF THE FILM THAT SENT SOMETHING TO THE GRAPHICS CARD (${up.length}):`);
  for (const q of up.slice(0, 120)) lines.push(`  t=${q.ct} ms=${q.ms} tex ${q.tex} ${(q.texBytes / 1e6).toFixed(2)}MB buf ${q.buf} ${(q.bufBytes / 1e6).toFixed(2)}MB progs ${q.progs}/${q.link} ${(q.names || []).slice(0, 2).join(' | ').slice(0, 160)}`); }
{ const C = F.filter(q => q.st === 'cine' && Number.isFinite(q.js)), js = C.map(q => q.js).sort((a, b) => a - b), med = js[js.length >> 1] || 0;
  lines.push(`THE PAGE'S OWN WORK A FRAME IN THE FILM${SLOW > 1 ? ' (slowed ' + SLOW + ' times: divide by it for this box, about as it stands for a mid phone)' : ''}: median ${med.toFixed(0)} ms, 90th in a hundred ${(js[Math.floor(js.length * 0.9)] || 0).toFixed(0)}, longest ${(js[js.length - 1] || 0).toFixed(0)}`);
  lines.push('THE FRAMES WHOSE OWN WORK WAS LONGEST (film second, own ms, whole frame ms):');
  for (const q of C.slice().sort((a, b) => b.js - a.js).slice(0, 40)) lines.push(`  t=${q.ct} own ${q.js} of ${q.ms} tex ${(q.texBytes / 1e6).toFixed(2)}MB`);
  /* by second of the film: the mean and the worst own work */
  const by = {}; for (const q of C) { const k = Math.floor(q.ct); (by[k] = by[k] || []).push(q.js); }
  lines.push('BY SECOND OF THE FILM (second: frames, mean own ms, worst): ' + Object.keys(by).map(Number).sort((a, b) => a - b).map(k => `${k}: ${by[k].length} ${(by[k].reduce((a, b) => a + b, 0) / by[k].length).toFixed(0)} ${Math.max(...by[k]).toFixed(0)}`).join(' | ')); }
try { const ST = await p.evaluate(() => localStorage.getItem('mz.encounters.stalls')); if (ST) lines.push("THE GAME'S OWN LIST OF LONG FRAMES (what ?diag shows): " + ST.slice(0, 6000)); } catch (e) {}
const OP = await p.evaluate(() => { try { return JSON.parse(JSON.stringify(window.__enc.stage.films.OP || null)); } catch (e) { return null; } });
if (OP) lines.push('THE OPENING\'S CLOCK: ' + Object.entries(OP).filter(([, v]) => Number.isFinite(v)).sort((x, y) => x[1] - y[1]).map(([k, v]) => k + ' ' + v.toFixed(2)).join(' · '));
const late = fetches.filter(q => q.at > 0).sort((x, y) => x.at - y.at);
lines.push('FETCHES AFTER START (ms from Start, took, file):');
for (const q of late.slice(0, 80)) lines.push(`  ${(q.at / 1000).toFixed(1)}s +${q.ms.toFixed(0)}ms ${q.url}`);
fs.writeFileSync(OUT + '/summary.txt', lines.join('\n') + '\n');
console.log(lines.slice(0, 50).join('\n'));
console.log(lines.filter(l => /^AS THE FILM|^AT THE END|^EVERY FRAME|^THE PAGE'S OWN|^BY SECOND/.test(l)).join('\n'));
await b.close();
process.exit(errs ? 1 : 0);
