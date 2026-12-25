/* v33.0 · THE DRAWING STATES A FILM USES FOR THE FIRST TIME (R109 of episode 5 chapter 5, 22 Dec 2026: "the pause and stutter is
   still there", on his Samsung phone, at one moment of the opening, where no run here ever made a program, a texture or a shape
   during the film). A phone whose browser draws through Vulkan (ANGLE; Samsung ships its own on its Exynos phones) builds a
   PIPELINE the first time a program is drawn with a new combination of vertex layout, blend, depth and cull state and drawing
   target, and builds it on the frame that draws it: a program made, and drawn once, under the curtain is not ready if the film
   draws it in another state. No count of programs can see that. This probe names every such combination from the page's first
   line (every draw call's program, vertex layout, state and target) and lists the ones FIRST USED AFTER THE FILM HAS BEGUN, each
   with the film's clock, what is new about it (the program itself, its target, its vertex layout, or only its state) and the
   material three made the program for.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium [PHONE=1] [CH=e5c5] [CAP=900] [PRECAP=<ms>] [FILM=<a kit film's key, played from play>] OUT=<dir> node tools/probes/glstate.mjs
   OUT/keys.jsonl every combination as it was first drawn; OUT/summary.txt the film's. A film with none is warm for such a phone. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
import { swapAssets } from './swap.mjs'; import { newAssets } from './newassets.mjs'; import { routeChapter } from './chroute.mjs';   // (R157, 23 Dec 2026: CHFILE, NEW and SWAP serve what is not built yet over the snapshot; DPR=<pixels a point>: a combination does not depend on it, and a small page is quick)
const PHONE = !!process.env.PHONE, OUT = process.env.OUT || '/tmp/glstate', CH = process.env.CH || 'e5c5', CAP = +(process.env.CAP || 900);
fs.mkdirSync(OUT, { recursive: true });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: +(process.env.DPR || 2), isMobile: true, hasTouch: true }
                                     : { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); let errs = 0; if (process.env.COUNT) await (await import('./nodraw.mjs')).noDraw(p);   /* (COUNT=1: every call read and none drawn: the whole pre-roll and the film in minutes) */ await routeChapter(p, process.env.ENC_DIST || 'dist', CH); await swapAssets(p); await newAssets(p, process.env.ENC_DIST || 'dist');
p.on('pageerror', e => { errs++; log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error') { errs++; log('CONSOLE', m.text().slice(0, 240)); } });
await p.addInitScript(() => {
  const G = window.__gls = { keys: new Map(), list: [], on: true, now: () => null, draws: 0, progs: new Set(), pv: new Set(), pf: new Set() };
  const P = window.WebGL2RenderingContext && WebGL2RenderingContext.prototype; if (!P || P.__glsWrapped) return; P.__glsWrapped = true;
  const ids = new WeakMap(); let nid = 1; const idOf = G.idOf = (o) => { if (!o) return 0; let i = ids.get(o); if (!i) { i = nid++; ids.set(o, i); } return i; };
  const texFmt = new WeakMap(), rbFmt = new WeakMap(), fbSig = new WeakMap(), vaoSig = new WeakMap(), st = new WeakMap();
  const S = (gl) => { let s = st.get(gl); if (!s) { s = { unit: 0, tex: new Map(), rb: null, vao0: null, maxAttr: 0 }; st.set(gl, s); } return s; };
  const pre = (name, f) => { const o = P[name]; if (!o) return; P[name] = function (...a) { try { f(this, a); } catch (e) { G.err = String(e); } return o.apply(this, a); }; };
  /* what each texture and renderbuffer is made of, and what each framebuffer holds: a target's formats and samples are part of a pipeline */
  pre('activeTexture', (gl, a) => { S(gl).unit = a[0]; });
  pre('bindTexture', (gl, a) => { S(gl).tex.set(S(gl).unit + ':' + a[0], a[1]); });
  pre('texStorage2D', (gl, a) => { const t = S(gl).tex.get(S(gl).unit + ':' + a[0]); if (t) texFmt.set(t, a[2]); });
  pre('texStorage3D', (gl, a) => { const t = S(gl).tex.get(S(gl).unit + ':' + a[0]); if (t) texFmt.set(t, a[2]); });
  pre('texImage2D', (gl, a) => { if (a[1] !== 0) return; const tg = a[0] >= 0x8515 && a[0] <= 0x851A ? 0x8513 : a[0], t = S(gl).tex.get(S(gl).unit + ':' + tg); if (t) texFmt.set(t, a[2]); });
  pre('bindRenderbuffer', (gl, a) => { S(gl).rb = a[1]; });
  pre('renderbufferStorage', (gl, a) => { const r = S(gl).rb; if (r) rbFmt.set(r, a[1].toString(16) + 'x1'); });
  pre('renderbufferStorageMultisample', (gl, a) => { const r = S(gl).rb; if (r) rbFmt.set(r, a[2].toString(16) + 'x' + a[1]); });
  const fbOf = (gl, target) => gl.getParameter(target === 0x8CA8 ? 0x8CAA : 0x8CA6);
  pre('framebufferTexture2D', (gl, a) => { const fb = fbOf(gl, a[0]); if (!fb) return; fbSig.delete(fb); (fb.__att || (fb.__att = {}))[a[1]] = a[3] ? ['t', a[3]] : null; });
  pre('framebufferTextureLayer', (gl, a) => { const fb = fbOf(gl, a[0]); if (!fb) return; fbSig.delete(fb); (fb.__att || (fb.__att = {}))[a[1]] = a[2] ? ['t', a[2]] : null; });
  pre('framebufferRenderbuffer', (gl, a) => { const fb = fbOf(gl, a[0]); if (!fb) return; fbSig.delete(fb); (fb.__att || (fb.__att = {}))[a[1]] = a[3] ? ['r', a[3]] : null; });
  const sigFB = (gl) => { const fb = gl.getParameter(0x8CA6); if (!fb) return 'screen'; let s = fbSig.get(fb); if (s) return s; const A = fb.__att || {};
    s = Object.keys(A).sort().map(k => { const v = A[k]; if (!v) return ''; const f = v[0] === 't' ? texFmt.get(v[1]) : rbFmt.get(v[1]);
      return (+k).toString(16) + '=' + (v[0] === 't' ? 'T' + (f ? f.toString(16) : '?') : 'R' + (f || '?')); }).filter(Boolean).join(',') || 'target'; fbSig.set(fb, s); return s; };
  /* the vertex layout bound for the draw: each enabled attribute's place, size, type, stride and offset */
  const dirty = (gl) => { const v = gl.getParameter(0x85B5); if (v) vaoSig.delete(v); else S(gl).vao0 = null; };
  for (const nm of ['vertexAttribPointer', 'vertexAttribIPointer', 'enableVertexAttribArray', 'disableVertexAttribArray', 'vertexAttribDivisor']) pre(nm, (gl) => dirty(gl));
  const sigVAO = (gl) => { const v = gl.getParameter(0x85B5), s0 = S(gl); let s = v ? vaoSig.get(v) : s0.vao0; if (s != null) return s;
    const n = s0.maxAttr || (s0.maxAttr = gl.getParameter(0x8869)), out = [];
    for (let i = 0; i < n; i++) { if (!gl.getVertexAttrib(i, 0x8622)) continue;
      out.push(i + ':' + gl.getVertexAttrib(i, 0x8623) + '/' + gl.getVertexAttrib(i, 0x8625).toString(16) + (gl.getVertexAttrib(i, 0x886A) ? 'n' : '') + (gl.getVertexAttrib(i, 0x88FD) ? 'i' : '') +
        '/' + gl.getVertexAttrib(i, 0x8624) + '@' + gl.getVertexAttribOffset(i, 0x8645) + (gl.getVertexAttrib(i, 0x88FE) ? 'd' : '')); }
    s = out.join(' '); if (v) vaoSig.set(v, s); else s0.vao0 = s; return s; };
  /* blend, depth, cull, colour mask, offset, stencil, alpha to coverage, and the kind of primitive */
  const sigState = (gl, mode) => { const g = (q) => gl.getParameter(q), cm = g(0x0C23);
    return [mode, g(0x0BE2) ? 'B' + [g(0x80C9), g(0x80C8), g(0x80CB), g(0x80CA), g(0x8009), g(0x883D)].map(x => x.toString(16)).join('.') : 'b',
      g(0x0B71) ? 'D' + g(0x0B74).toString(16) : 'd', g(0x0B72) ? 'W' : 'w', g(0x0B44) ? 'C' + g(0x0B45).toString(16) : 'c', g(0x0B46).toString(16),
      Array.from(cm).map(x => x ? 1 : 0).join(''), g(0x8037) ? 'O' : 'o', g(0x0B90) ? 'S' : 's', g(0x809E) ? 'A' : 'a'].join(' '); };
  const onDraw = (gl, mode) => { if (!G.on) return; G.draws++; const prog = gl.getParameter(0x8B8D), pi = idOf(prog), va = sigVAO(gl), fb = sigFB(gl), k = pi + '|' + va + '|' + sigState(gl, mode) + '|' + fb;
    if (G.keys.has(k)) return; G.keys.set(k, G.list.length);
    const what = !G.progs.has(pi) ? 'program' : !G.pf.has(pi + '|' + fb) ? 'target' : !G.pv.has(pi + '|' + va) ? 'layout' : 'state';
    G.progs.add(pi); G.pf.add(pi + '|' + fb); G.pv.add(pi + '|' + va);
    G.list.push({ k, prog: pi, what, at: +performance.now().toFixed(0), w: G.now() }); };
  for (const nm of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements']) pre(nm, (gl, a) => onDraw(gl, a[0]));
});
/* (PRECAP=<ms>: the engine's limit on the pre-roll under the curtain, 12 s for a player; a box with no graphics chip draws one shot in eight seconds and reaches two of them,
   so a run that is to prove what the WHOLE pre-roll leaves gives it the time: PRECAP=3000000) */
const PRECAP = process.env.PRECAP ? '&prerollCap=' + (+process.env.PRECAP) : '';
await p.goto(PAGE + '?ch=' + CH + PRECAP, { waitUntil: 'load', timeout: 900000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 900000 });
await p.evaluate(() => { const E = window.__enc, G = window.__gls; if (E.setMuted) E.setMuted(true);
  G.now = () => { let ct = null, st = '?'; try { st = E.getState(); ct = st === 'cine' && E.cine && E.cine.t ? +E.cine.t().toFixed(2) : null; } catch (e) {} return { st, ct }; };
  document.getElementById('startBtn').click(); });
log('start pressed');
let sawCine = false, done = false, preSaid = false, preAtFilm = null; const until = Date.now() + CAP * 1000;
while (Date.now() < until) {
  await new Promise(r => setTimeout(r, 4000));
  const st = await p.evaluate(() => window.__enc.getState());
  if (st === 'cine') { sawCine = true; if (!preSaid) { preSaid = true; preAtFilm = await p.evaluate(() => window.__enc.preroll ? window.__enc.preroll() : null); log('the film is playing; the pre-roll under the curtain:', JSON.stringify(preAtFilm)); } }
  if (sawCine && st === 'play') { done = true; break; }
}
/* (a film from play, where asked: the chapter's own kit film by its key) */
const FILM = process.env.FILM || '';
if (FILM && done) { log('playing the film', FILM);
  await p.evaluate((k) => { const E = window.__enc; try { E.kit && E.kit.film && E.kit.film(k); } catch (e) { window.__gls.err = String(e); } }, FILM);
  const u2 = Date.now() + CAP * 1000; let saw = false;
  while (Date.now() < u2) { await new Promise(r => setTimeout(r, 4000)); const st = await p.evaluate(() => window.__enc.getState()); if (st === 'cine') saw = true; if (saw && st !== 'cine') break; } }
const R = await p.evaluate(() => { const E = window.__enc, G = window.__gls; G.on = false; const nm = {};
  for (const q of (E.renderer.info.programs || [])) { try { nm[G.idOf(q.program)] = (q.name || q.type || '?') + '#' + q.id; } catch (e) {} }
  return { list: G.list, nm, draws: G.draws, err: G.err || null, progs: (E.renderer.info.programs || []).length, pre: E.preroll ? E.preroll() : null }; });
await b.close();
fs.writeFileSync(OUT + '/keys.jsonl', R.list.map(q => JSON.stringify(Object.assign({}, q, { name: R.nm[q.prog] || '(not three\'s)' }))).join('\n') + '\n');
const inFilm = R.list.filter(q => q.w && q.w.st === 'cine' && q.w.ct !== null && q.w.ct > 0);
const before = R.list.length - inFilm.length, by = {}, sec = {};
for (const q of inFilm) { by[q.what] = (by[q.what] || 0) + 1; const s = Math.floor(q.w.ct); sec[s] = (sec[s] || 0) + 1; }
const lines = [];
lines.push(`${CH}${FILM ? ' + film ' + FILM : ''}, ${PHONE ? 'a phone' : 'a desktop'}: ${R.draws} draw calls read, ${R.list.length} combinations of program, vertex layout, state and target in all, ${R.progs} programs${done ? '' : ' (THE FILM DID NOT REACH PLAY IN THE TIME GIVEN)'}${R.err ? '  [probe error: ' + R.err + ']' : ''}`);
/* (the pre-roll's own count as the film began: a later curtain runs the engine's pre-roll again, with nothing to draw, and the count read at the end is that one's) */
if (preAtFilm) R.pre = preAtFilm;
lines.push(`first drawn before the film or under its black: ${before}` + (R.pre ? `; the pre-roll under the curtain drew ${R.pre.n} (${R.pre.all || 0} of them everything staged, into one pixel) in ${(R.pre.ms / 1000).toFixed(1)} s${R.pre.capped ? ', STOPPED AT ITS TIME LIMIT' : ''}` : ''));
lines.push(`FIRST DRAWN IN THE FILM: ${inFilm.length}` + (inFilm.length ? '  (' + Object.entries(by).map(([k, v]) => v + ' ' + ({ program: 'a program never drawn before', target: 'a program on a target it was never drawn to', layout: 'a program with a vertex layout it was never drawn with', state: 'a new blend, depth or cull state only' }[k])).join('; ') + ')' : ''));
if (inFilm.length) { lines.push('by second of the film: ' + Object.keys(sec).map(Number).sort((a, c) => a - c).map(s => s + ':' + sec[s]).join(' '));
  for (const q of inFilm) { const [, va, stt, fb] = q.k.split('|'); lines.push(`  t ${String(q.w.ct).padStart(7)}  ${q.what.padEnd(8)} ${(R.nm[q.prog] || '(not three\'s)').padEnd(34)} target ${fb.padEnd(22)} state [${stt}]  layout [${va}]`); } }
fs.writeFileSync(OUT + '/summary.txt', lines.join('\n') + '\n');
console.log(lines.slice(0, 60).join('\n'));
log(done ? 'done' : 'NOT DONE', 'page errors', errs);
process.exit(done && !errs ? 0 : 1);
