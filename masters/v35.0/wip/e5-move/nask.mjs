/* nask.mjs <question.js> ... : A QUESTION ASKED INSIDE A CHAPTER WITHOUT ANY BROWSER (plain Node, the built game on page.mjs: no slot, no card, about ten seconds). CH, CHFILE, ENC_DIST, FRAME=phone as qask's; the same T_ and FM_. */
import zlib from 'node:zlib'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
if (!zlib.createZstdDecompress) zlib.createZstdDecompress = zlib.createGunzip;
const W0 = path.dirname(new URL(import.meta.url).pathname), CH = process.env.CH || 'e5c1', B = process.env.ENC_DIST, D = path.join(W0, 'ds-n' + process.pid), PHONE = process.env.FRAME === 'phone';
const { openDoor } = await import(path.join(W0, 'tree/tools/lab/door.mjs')); spawnSync('cp', ['-rs', B, D]); const f = fs.readdirSync(D + '/assets').find(x => new RegExp('^' + CH + '\\.[0-9a-f]+\\.js$').test(x));
const src = openDoor(fs.readFileSync(process.env.CHFILE, 'utf8')); fs.unlinkSync(D + '/assets/' + f); fs.writeFileSync(D + '/assets/' + f, src); const sweep = () => { if (/\/ds-n\d+$/.test(D)) fs.rmSync(D, { recursive: true, force: true }); }; process.on('exit', sweep);
process.env.ENC_DIST = D; process.argv.push('--dist', D); const say = console.log.bind(console); const { open } = await import(path.join(os.homedir(), '.cache/enc-net/page.mjs'));
{ let s = 241; Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const P = await open(PHONE ? { ch: CH } : { ch: CH, W: 960, H: 540, DPR: 1 }), E = globalThis.__enc; if (!E) { say('the game did not open: ' + P.errs.slice(0, 2).join(' | ')); process.exit(2); }
E.renderer.render = (s, c) => { s.updateMatrixWorld(); if (c && !c.parent) c.updateMatrixWorld(); };
for (let i = 0; i < 40; i++) await P.step(33, 2); document.getElementById('startBtn').click(); let g = 0; while (g++ < 12000 && !(E.cine.active() && typeof globalThis.__labEval === 'function')) await P.step(50, 3); E.cine.seek(12.5); for (let i = 0; i < 40; i++) await P.step(50, 3); E.cine.seek(12.5);
globalThis.FM_ = null; const T = fs.readFileSync(path.join(W0, 'tree/tools/filmcheck/films', CH + '.js'), 'utf8');
globalThis.__labEval('window.T_ = (' + T.trim().replace(/;\s*$/, '') + ')({ NAME: "", everyone: (a) => a, door: (x) => x }); window.FM_ = (k) => { const [X, T] = T_.films[k](); if (X.begin) X.begin((T_.api ? T_.api() : F1.api), F1.s); return [X, T]; };');
for (const q of process.argv.slice(2).filter(x => x.endsWith('.js'))) { let r; try { r = await globalThis.__labEval('(() => { ' + fs.readFileSync(q, 'utf8') + ' })()'); } catch (e) { r = 'ERROR ' + (e && e.stack || e); } say(typeof r === 'string' ? r : JSON.stringify(r)); }
sweep(); process.exit(0);
