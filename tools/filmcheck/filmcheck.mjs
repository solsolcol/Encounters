/* tools/filmcheck/filmcheck.mjs · THE STANDING MOTION CHECK (R112 of docs/V33.0-E5C5-PLAN.md, Chad, 22 Dec 2026: "Im tired of repeating the same shit again and again, why cant you
   fucking make it a sop to check for these sort of jerking problems?"). Run on EVERY build before it is sent (tools/netlifydeploy.py refuses a build this has not passed):
   the built chapter opened once, every film of it stepped thirty times a second with nothing drawn (page.js: what is measured, and what a fault is), about three minutes in all.
     ENC_DIST=<the build> CHROMIUM_PATH=/opt/pw-browsers/chromium sh tools/bslot.sh node tools/filmcheck/filmcheck.mjs [film ...] [--rebase]
   CHFILE=<an assembled chapter> reads one that is not built yet over that build's files: such a run measures, it never passes a build.
   A fault is NEW unless allow.json names it (something meant, with its reason: one moment of one film, never a kind) or baseline.json holds it (known when the check was first
   laid on this chapter, each to be mended: the list may only shrink; --rebase writes it again and says so). No NEW fault and every film finished: pass.json is written with the
   built chapter's own sha1, which is what the deploy reads. Exit 1 on a NEW fault, 2 where it could not run. */
import { chromium } from 'playwright'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { LAUNCH, PAGE } from '../../testlib.mjs'; import { openDoor } from '../lab/door.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), DIST = process.env.ENC_DIST || 'dist', CH = process.env.CH || 'e5c5', REBASE = process.argv.includes('--rebase'), ONLY = process.argv.slice(2).filter(a => !a.startsWith('--'));
const J = (f, d) => { try { return JSON.parse(fs.readFileSync(path.join(HERE, f), 'utf8')); } catch { return d; } };
const asset = fs.readdirSync(path.join(DIST, 'assets')).find(f => new RegExp('^' + CH + '\\.[0-9a-f]+\\.js$').test(f)); if (!asset) { console.error('no ' + CH + ' in ' + DIST); process.exit(2); }
const raw = fs.readFileSync(process.env.CHFILE || path.join(DIST, 'assets', asset), 'utf8'), sha = crypto.createHash('sha1').update(raw).digest('hex');
let hooked; try { hooked = openDoor(raw); } catch { console.error('the built chapter has no place for the check\'s door (tools/lab/door.mjs)'); process.exit(2); }
const page = fs.readFileSync(path.join(HERE, 'page.js'), 'utf8'), fn = page.slice(page.indexOf('(NAME'));
const ALLOW = J('allow.json', []), BASE = J('baseline.json', { faults: [] }).faults, norm = (s) => String(s || '').replace(/-?\d+(\.\d+)?/g, '#');
const covers = (e, film, f) => e.film === film && e.kind === f.kind && e.who === f.who && norm(e.note) === norm(f.note) && f.t0 >= e.t0 - 0.6 && f.t1 <= e.t1 + 0.6 && (f.kind === 'apart' ? f.worst >= e.worst - 0.05 : f.worst <= e.worst * 1.3 + 1);
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0).padStart(4) + 's', ...a);
/* (R211, 24 Dec 2026: "Are you running all the checks on the gpu?") PAGES=<n>: the films dealt out among so many pages, each a chapter opened of its own, the longest first: four on the rented card's machine (tools/gpu/checks.sh) take a quarter of the time */
const PAGES = Math.max(1, +process.env.PAGES || 1), b = await chromium.launch(LAUNCH); let errs = 0, tell = true;
const open1 = async () => { const ctx = await b.newContext({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 }), p = await ctx.newPage(), first = tell; tell = false;
p.on('pageerror', e => { errs++; log('PAGEERROR', e.message.slice(0, 200)); });
/* (23 Dec 2026) THE CHECK DRAWS NOTHING, SO NOTHING IS SENT TO BE DRAWN: no picture decoded, no texture, shape or draw handed to the graphics, no sound decoded. What is measured
   (the lens, the bones, the skin, the solids) is all in the page's own numbers. A boot that took the memory of a whole game (2.6 GB, killed on a shared machine) and minutes of
   software drawing takes a third of it. FULL=1 opens it as a player's */
/* (R222, 24 Dec 2026) QUICK=1: the graphics answered in the page itself (glstub.js): no shader compiled, no call that waits on the browser's graphics process, and the curtain's drawings of every shot and every light left out: nothing the check reads. Proved the same, film by film, frame by frame and fault by fault */
if (process.env.QUICK) await ctx.addInitScript(fs.readFileSync(path.join(HERE, 'glstub.js'), 'utf8')); else if (!process.env.FULL) await ctx.addInitScript(() => {
  for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) { if (!C) continue; const q = C.prototype;
    for (const n of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements', 'texImage2D', 'texSubImage2D', 'texStorage2D', 'texImage3D', 'texSubImage3D', 'texStorage3D', 'compressedTexImage2D',
      'compressedTexSubImage2D', 'compressedTexImage3D', 'compressedTexSubImage3D', 'generateMipmap', 'bufferData', 'bufferSubData', 'copyTexSubImage2D', 'copyTexImage2D', 'copyTexSubImage3D', 'blitFramebuffer', 'renderbufferStorage', 'renderbufferStorageMultisample', 'clear', 'readPixels']) if (q[n]) q[n] = function () {}; }
  const cib = window.createImageBitmap; if (cib) window.createImageBitmap = () => cib.call(window, new ImageData(2, 2));
  for (const A of [window.BaseAudioContext, window.AudioContext, window.OfflineAudioContext]) if (A && A.prototype.decodeAudioData) A.prototype.decodeAudioData = function (d, ok) { const B = this.createBuffer(1, 441, 44100); if (ok) ok(B); return Promise.resolve(B); };
});
await p.route(new RegExp('/assets/' + CH + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: hooked }));
await p.goto(PAGE + '?ch=' + CH + (process.env.QUICK ? '&opt=lightWarm:0,preroll:0' : ''), { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });
await p.waitForFunction(() => window.__enc.getState() === 'cine' && typeof window.__labEval === 'function', null, { timeout: 600000, polling: 300 });
await p.evaluate(() => { const E = window.__enc; if (E.cineSeek) E.cineSeek(12.5); });       // (a seek holds the film where it is: nothing of the engine's poses the people while they are measured)
await new Promise(r => setTimeout(r, 1500)); if (first) log('the chapter is open: ' + asset + ' ' + sha.slice(0, 12) + (PAGES > 1 ? ' (' + PAGES + ' pages)' : '')); return p; };
const P = await Promise.all(Array.from({ length: PAGES }, open1));
/* LENS=<file>: every film's lens track written there as { film: [[t, x, y, z], ...] } (every sixth step and each cut): such a run only measures, it passes nothing */
const LENS = process.env.LENS || '', lensOut = {};
/* EYES=<file>: every step's eyes, film by film (page.js facesAt), for finding what turned them: such a run passes nothing either */
const EYES = process.env.EYES || '', eyesOut = {};
const call = (name, p = P[0]) => p.evaluate(({ fn, name, opt }) => window.__labEval('(' + fn + ')(' + JSON.stringify(name) + ', ' + opt + ')'), { fn, name, opt: LENS ? '{ lens: 6 }' : EYES ? '{ eyes: true }' : '{}' });
const films = ONLY.length ? ONLY : JSON.parse(await call('')), out = { chapter: CH, asset, sha1: sha, at: new Date().toISOString(), films: {} }; let fresh = 0, known = 0, meant = 0, dnf = 0; const now = [];
const LONG = ['endAp', 'endAx', 'endA', 'endBx', 'endB', 'endBp', 'endD', 'endDx', 'endDp', 'endC', 'endCx', 'endCp', 'open', 'close', 'bridge'], order = PAGES > 1 ? [...films].sort((x, y) => (LONG.indexOf(x) + 99) % 99 - (LONG.indexOf(y) + 99) % 99) : [...films], done = {};
const one = async (f, p) => {
  let d; try { d = JSON.parse(await Promise.race([call(f, p), new Promise((_, rej) => setTimeout(() => rej(new Error('did not finish in 120 s')), 120000))])); } catch (e) { dnf++; log(f.padEnd(9), 'DID NOT FINISH:', String(e.message).slice(0, 160)); done[f] = { error: String(e.message).slice(0, 300) }; return; }
  const rows = d.faults.map(q => { const a = ALLOW.find(e => covers(e, f, q)), k = !a && BASE.find(e => covers(e, f, q)); if (a) meant++; else if (k) known++; else fresh++; now.push(Object.assign({ film: f }, q)); return Object.assign({ state: a ? 'meant' : k ? 'known' : 'NEW' }, q); });
  if (LENS && d.lens) lensOut[f] = d.lens; if (EYES && d.eyes) eyesOut[f] = d.eyes;
  done[f] = { secs: d.secs, frames: d.frames, faults: rows }; log(f.padEnd(9), (d.secs + ' s').padStart(8), String(d.frames).padStart(5) + ' frames', rows.filter(r => r.state === 'NEW').length + ' new,', rows.filter(r => r.state === 'known').length + ' known,', rows.filter(r => r.state === 'meant').length + ' meant');
  for (const r of rows) if (r.state !== 'meant') console.log('        ' + (PAGES > 1 ? f.padEnd(9) : '') + r.state.padEnd(6) + r.kind.padEnd(6) + r.who.padEnd(17) + (r.t0.toFixed(2) + ' to ' + r.t1.toFixed(2)).padEnd(18) + ('x' + r.n).padEnd(6) + 'worst ' + String(r.worst).padEnd(9) + r.note.slice(0, 80));
};
await Promise.all(P.map(async (p) => { while (order.length) await one(order.shift(), p); })); for (const f of films) out.films[f] = done[f];
/* (24 Dec 2026, HUNT-GONE's find: Zavier's white shoes were drawn black from build 179 to 181) EVERY PIECE OF EVERY BODY HAS A SHADE OF ITS OWN: a piece whose paint reads one and has none, or has one number for the whole of it (a body made again and its shade not: masters/v34.0/light/make.sh), is drawn as if shut from the light */
const BARE = `JSON.stringify((() => { const R = []; let n = 0; if (typeof people === 'undefined') return { n, R }; for (const Q of people) { if (!Q.group || !Q.plU) continue; Q.group.traverse(o => { if (!o.isMesh || !o.material || !o.geometry || !o.geometry.attributes.position) return; if (![].concat(o.material).some(m => m.userData && m.userData.flHook)) return; n++;
  const s = o.geometry.attributes.aSky, w = Q.key + ' ' + (o.name || '?') + ' (' + o.geometry.attributes.position.count + ' points)'; if (!s) { R.push(w + ': none'); return; } let one = s.count > 500; for (let i = 0; i < s.count && one; i += 7) if (s.getW(i) !== s.getW(0)) one = false; if (one && !/mouth/i.test(o.name || '') && ![].concat(o.material).some(m => /filmMouth/.test(m.customProgramCacheKey ? m.customProgramCacheKey() : ''))) R.push(w + ': one number for all of it'); }); }      // (a mouth's inside is left out of the shade on purpose, packsky.mjs: it is traced shut, and opens) return { n, R }; })())`;
if (!ONLY.length && !LENS && !EYES) { let q = { n: 0, R: [] }; try { q = JSON.parse(await P[0].evaluate((c) => window.__labEval(c), BARE)); } catch (e) { q.R.push('not read: ' + String(e.message).slice(0, 120)); } for (const r of q.R) { fresh++; console.log('        NEW   shade ' + r); } log('the shade of ' + q.n + ' pieces of the bodies read' + (q.R.length ? '' : ', each its own')); }
await b.close();
if (REBASE && !ONLY.length) { const keep = now.filter(q => !ALLOW.some(e => covers(e, q.film, q))); fs.writeFileSync(path.join(HERE, 'baseline.json'), JSON.stringify({ about: 'faults known when the check was laid on this build, each to be mended: this list may only shrink', at: out.at, sha1: sha, faults: keep }, null, 1) + '\n'); log('BASELINE WRITTEN AGAIN: ' + keep.length + ' known faults (was ' + BASE.length + ')'); known += fresh; fresh = 0; }
out.new = fresh; out.known = known; out.meant = meant; out.dnf = dnf; out.errors = errs; if (!LENS) fs.writeFileSync(path.join(HERE, 'last.json'), JSON.stringify(out, null, 1) + '\n');
if (EYES) { fs.writeFileSync(EYES, JSON.stringify(eyesOut) + '\n'); log('the eyes of ' + Object.keys(eyesOut).length + ' films written to ' + EYES); }
if (LENS) { fs.writeFileSync(LENS, JSON.stringify(lensOut) + '\n'); log('the lens tracks of ' + Object.keys(lensOut).length + ' films written to ' + LENS); }
const ok = !fresh && !dnf && !errs && !ONLY.length && !LENS && !EYES && !process.env.CHFILE;
if (ok) fs.writeFileSync(path.join(HERE, 'pass.json'), JSON.stringify({ chapter: CH, asset, sha1: sha, build: crypto.createHash('sha1').update(fs.readdirSync(path.join(DIST, 'assets')).sort().join('\n')).digest('hex'), at: out.at, films: films.length, known, meant }, null, 1) + '\n');
log(ok ? 'PASSED: ' + films.length + ' films, no new fault (' + known + ' known, ' + meant + ' meant); pass.json written for ' + sha.slice(0, 12) : 'NOT PASSED: ' + fresh + ' new, ' + dnf + ' did not finish, ' + errs + ' page errors' + (process.env.CHFILE ? ' (a chapter not built yet never passes a build)' : ONLY.length ? ' (a run of some films never passes a build)' : ''));
process.exit(fresh || dnf || errs ? 1 : 0);
