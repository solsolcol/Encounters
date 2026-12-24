/* tools/filmcheck/walks.mjs · EVERY WALK OF EVERY FILM, READ (R207, 24 Dec 2026: "I dont know why cheryl walks as though she has a limp, and she walks slowly"). The built chapter opened once as the motion check opens it, nothing drawn; every film
   stepped thirty times a second; each walk a film asks for (who, from when to when, how far, which take) and, for the two of them, where toes, ankles, knees, hips, hands and head are in every picture, written to OUT. walks.py beside it reads that:
   the pace of each walk, how long anyone stands after it, how far a foot slides while it is down, every turn on the spot, and every knee. It measures; it passes no build.
     OUT=<file.json> ENC_DIST=<the build> [CHFILE=<an assembled chapter>] [SWAP="p55zav=<file.glb>;..."] CHROMIUM_PATH=/opt/pw-browsers/chromium node tools/filmcheck/walks.mjs [film ...]
     python3 -I tools/filmcheck/walks.py <file.json> [paces|feet|turns|knees ...] */
import { chromium } from 'playwright'; import { swapAssets } from '../probes/swap.mjs'; import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { LAUNCH, PAGE } from '../../testlib.mjs'; import { openDoor } from '../lab/door.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), DIST = process.env.ENC_DIST || 'dist', CH = process.env.CH || 'e5c5', REBASE = process.argv.includes('--rebase'), ONLY = process.argv.slice(2).filter(a => !a.startsWith('--'));
const J = (f, d) => { try { return JSON.parse(fs.readFileSync(path.join(HERE, f), 'utf8')); } catch { return d; } };
const asset = fs.readdirSync(path.join(DIST, 'assets')).find(f => new RegExp('^' + CH + '\\.[0-9a-f]+\\.js$').test(f)); if (!asset) { console.error('no ' + CH + ' in ' + DIST); process.exit(2); }
const raw = fs.readFileSync(process.env.CHFILE || path.join(DIST, 'assets', asset), 'utf8'), sha = crypto.createHash('sha1').update(raw).digest('hex');
let hooked; try { hooked = openDoor(raw); } catch { console.error('the built chapter has no place for the check\'s door (tools/lab/door.mjs)'); process.exit(2); }
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0).padStart(4) + 's', ...a);
/* (R211, 24 Dec 2026: "Are you running all the checks on the gpu?") PAGES=<n>: the films dealt out among so many pages, each a chapter opened of its own, the longest first: four on the rented card's machine (tools/gpu/checks.sh) take a quarter of the time */
const PAGES = Math.max(1, +process.env.PAGES || 1), b = await chromium.launch(LAUNCH); let errs = 0, tell = true;
const open1 = async () => { const ctx = await b.newContext({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 }), p = await ctx.newPage(), first = tell; tell = false;
p.on('pageerror', e => { errs++; log('PAGEERROR', e.message.slice(0, 200)); });
/* (23 Dec 2026) THE CHECK DRAWS NOTHING, SO NOTHING IS SENT TO BE DRAWN: no picture decoded, no texture, shape or draw handed to the graphics, no sound decoded. What is measured
   (the lens, the bones, the skin, the solids) is all in the page's own numbers. A boot that took the memory of a whole game (2.6 GB, killed on a shared machine) and minutes of
   software drawing takes a third of it. FULL=1 opens it as a player's */
if (!process.env.FULL) await ctx.addInitScript(() => {
  for (const C of [window.WebGLRenderingContext, window.WebGL2RenderingContext]) { if (!C) continue; const q = C.prototype;
    for (const n of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced', 'drawRangeElements', 'texImage2D', 'texSubImage2D', 'texStorage2D', 'texImage3D', 'texSubImage3D', 'texStorage3D', 'compressedTexImage2D',
      'compressedTexSubImage2D', 'compressedTexImage3D', 'compressedTexSubImage3D', 'generateMipmap', 'bufferData', 'bufferSubData', 'copyTexSubImage2D', 'copyTexImage2D', 'copyTexSubImage3D', 'blitFramebuffer', 'renderbufferStorage', 'renderbufferStorageMultisample', 'clear', 'readPixels']) if (q[n]) q[n] = function () {}; }
  const cib = window.createImageBitmap; if (cib) window.createImageBitmap = () => cib.call(window, new ImageData(2, 2));
  for (const A of [window.BaseAudioContext, window.AudioContext, window.OfflineAudioContext]) if (A && A.prototype.decodeAudioData) A.prototype.decodeAudioData = function (d, ok) { const B = this.createBuffer(1, 441, 44100); if (ok) ok(B); return Promise.resolve(B); };
});
await p.route(new RegExp('/assets/' + CH + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: hooked }));
await swapAssets(p); await p.goto(PAGE + '?ch=' + CH, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
await p.evaluate(() => { const E = window.__enc; if (E.setMuted) E.setMuted(true); document.getElementById('startBtn').click(); });
await p.waitForFunction(() => window.__enc.getState() === 'cine' && typeof window.__labEval === 'function', null, { timeout: 600000, polling: 300 });
await p.evaluate(() => { const E = window.__enc; if (E.cineSeek) E.cineSeek(12.5); });       // (a seek holds the film where it is: nothing of the engine's poses the people while they are measured)
await new Promise(r => setTimeout(r, 1500)); if (first) log('the chapter is open: ' + asset + ' ' + sha.slice(0, 12) + (PAGES > 1 ? ' (' + PAGES + ' pages)' : '')); return p; };
const P = await Promise.all(Array.from({ length: PAGES }, open1));

const FN = `(NAME) => {
  const FM = FILMSAPI.films, S0 = new Set(), LX = new Set(['X']), LP = new Set(['P']); const at = (x, z, ry) => { yaw.position.set(x, EYE, z); yaw.rotation.y = ry; pitch.rotation.x = 0; yaw.updateMatrixWorld(true); };
  const FILMS = { open: () => [FM.open(OP55), OP55], knock: () => { at(2.3, -24.4, 3.1); const T = knockClock(S0, FM.knockLead()); return [FM.knock(T), T]; }, knockB: () => { const T = knockClockB(S0); return [FM.knockB(T), T]; }, knockBP: () => { const T = knockClockB(LP); return [FM.knockB(T), T]; },
    mirror: () => { at(5.4, -29.4, 1.5); return [FM.mirror(MR55), MR55]; }, mirrorB: () => { const T = mirrorClockB(S0); return [FM.mirrorB(T, false), T]; } };
  for (const k of ['A', 'B', 'C', 'D']) { FILMS['end' + k] = () => { const T = endClock(k, S0); return [FILMSAPI.end(k, T, S0), T]; }; FILMS['end' + k + 'p'] = () => { const T = endClock(k, LP); return [FILMSAPI.end(k, T, LP), T]; }; FILMS['end' + k + 'x'] = () => { const T = endClock(k, LX); return [FILMSAPI.end(k, T, LX), T]; }; }
  if (!NAME) return JSON.stringify(Object.keys(FILMS));
  const PLAYED = { knock: 'room', knockB: 'door', knockBP: 'door', mirror: 'hers', mirrorB: 'hers' }, PH = PLAYED[NAME] || (/^end/.test(NAME) ? 'ask' : null); if (PH && typeof worldPhase === 'function') worldPhase(PH, false);
  window.__W = []; if (!window.__WO) { window.__WO = walkP; walkP = function (P, pts, t0, t1, t, ryEnd, ry0, take, rest) { const w = Object.keys(cast).find(n => cast[n] === P), key = w + '|' + t0.toFixed(2) + '|' + lenPts(pts).toFixed(2); let q = window.__W.find(r => r.key === key); if (!q) window.__W.push(q = { key, who: w, t0: +t0.toFixed(2), t1: +t1.toFixed(2), len: +lenPts(pts).toFixed(2), pts: pts.map(p => p.map(v => +v.toFixed(2))), take: take || TAKES.cheryl.walk, rest: rest || TAKES.cheryl.rest, seen0: t, seen1: t, ry0: ry0 != null ? +ry0.toFixed(2) : null, ryEnd: ryEnd != null ? +ryEnd.toFixed(2) : null, hd0: +alongSoft(pts, 0.001)[2].toFixed(2), hd1: +alongSoft(pts, 0.999)[2].toFixed(2) }); q.seen1 = t; return window.__WO.apply(this, arguments); }; }
  let X, T; camera.position.set(0, 0, 0); if (NAME !== 'open') { try { WORLD.cabAt(null); WORLD.taxiAt(null); } catch (e) {} } [X, T] = FILMS[NAME](); X.begin(F1.api, F1.s); const END = T.end != null ? T.end : T.stop, who = Object.keys(cast), R = [];
  const V = new THREE.Vector3(); const TB = {}; for (const w of ['cheryl', 'zavier']) { const P = cast[w]; if (!P || !P.bone) continue; const f = (re) => { for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; }; TB[w] = [f(/lefttoebase$/i), f(/righttoebase$/i), f(/head$/i), f(/hips$/i), f(/lefthand$/i), f(/righthand$/i), f(/leftleg$/i), f(/rightleg$/i), f(/leftupleg$/i), f(/rightupleg$/i), f(/leftfoot$/i), f(/rightfoot$/i)]; } const VV = new THREE.Vector3();
  for (let t = 0; t <= END; t += 1 / 30) { X.frame(t); const r = [+t.toFixed(2)]; camera.updateMatrixWorld(true); camera.updateProjectionMatrix(); for (const w of ['cheryl', 'zavier', 'clerk']) { const P = cast[w]; if (!(P && P.ready && P.group.visible)) { r.push(null); continue; } let inn = 0; for (const y of [0.15, 0.6, 1.0, 1.5]) { V.set(P.group.position.x, (P.group.position.y || 0) + y, P.group.position.z).project(camera); if (V.z < 1 && Math.abs(V.x) < 1 && Math.abs(V.y) < 1) inn++; } r.push([+P.group.position.x.toFixed(3), +P.group.position.z.toFixed(3), +P.group.rotation.y.toFixed(3), inn].concat(TB[w] ? TB[w].flatMap(b => { b.updateWorldMatrix(true, false); b.getWorldPosition(VV); return [+VV.x.toFixed(4), +VV.y.toFixed(4), +VV.z.toFixed(4)]; }) : [])); } camera.getWorldPosition(V); r.push([+V.x.toFixed(2), +V.y.toFixed(2), +V.z.toFixed(2)]); R.push(r); }
  if (X.end) try { X.end(); } catch (e) {} const TT = {}; for (const k in T) if (Number.isFinite(T[k])) TT[k] = +T[k].toFixed(2);
  return JSON.stringify({ end: END, T: TT, W: window.__W.map(q => ({ ...q, seen0: +q.seen0.toFixed(2), seen1: +q.seen1.toFixed(2) })), R }); }`;
const names = ONLY.length ? ONLY : JSON.parse(await P[0].evaluate((f) => window.__labEval('(' + f + ')(\'\')'), FN)), out = {};
for (const n of names) { try { out[n] = JSON.parse(await P[0].evaluate(({ f, n }) => window.__labEval('(' + f + ')(' + JSON.stringify(n) + ')'), { f: FN, n })); log(n, out[n].end.toFixed(1), out[n].W.length + ' walks'); } catch (e) { log(n, 'FAILED', String(e.message).slice(0, 300)); } }
fs.writeFileSync(process.env.OUT, JSON.stringify(out)); await b.close();
