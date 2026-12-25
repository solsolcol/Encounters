/* loadtrace.mjs · WHAT THE BROWSER ITSELF DOES IN A CHAPTER'S WAIT (25 Dec 2026, DESK B; the older chapters' wait, Chad's R238). loadprof.mjs tells the wait by OUR functions; 1 to 3.4 s of every 5 to 12 stood there as "(program)", work of the browser's own with no words of ours on it. Here the browser's own record of its main
   thread (what DevTools' Performance page shows), from the press that goes on to the first picture: each kind of work, its own time alone, how often, its longest; and the longest single tasks with what they were made of.
     CH=e4c3 FROM=e4c2 ENC_DIST=<a build> [QS='&opt=readAside:0'] [TOP=30] [RAW=<file.json.gz> the whole record kept] node tools/probes/loadtrace.mjs */
import { chromium } from 'playwright'; import fs from 'node:fs'; import zlib from 'node:zlib'; import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const E = process.env, CH = E.CH || 'e4c3', FROM = E.FROM || 'e4c2', TOP = +(E.TOP || 30), b = await chromium.launch({ ...LAUNCH, timeout: 1700000 }), ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), p = await ctx.newPage(); let errs = 0; p.on('pageerror', e => { errs++; console.log('PAGEERROR', e.message.slice(0, 200)); });
await p.addInitScript(() => { try { localStorage.setItem('mz.encounters.progress', JSON.stringify({ reached: 'e5c5', t: 1 })); } catch { /* no store */ } });
await p.goto(PAGE + '?ch=' + FROM + (E.QS || ''), { waitUntil: 'load', timeout: 600000 }); await p.waitForFunction(() => !!window.__enc, null, { timeout: 600000 }); await p.evaluate(() => document.getElementById('startBtn').click()); await toPlay(p, 1800000);
await p.waitForFunction((c) => { const X = window.__enc; return X.getState() === 'play' && X.chapterKey() === c && (!X.stage.ready || X.stage.ready()); }, FROM, { timeout: 600000, polling: 200 }); await p.waitForTimeout(6000);
await b.startTracing(p, { categories: ['toplevel', 'devtools.timeline', 'disabled-by-default-devtools.timeline', 'v8', 'v8.execute', 'blink', 'cc', 'loading', 'gpu', 'media', 'webaudio', 'disabled-by-default-v8.gc'] });
const t0 = Date.now(); if (!await p.evaluate((c) => { window.__enc.setMuted(true); return window.__enc.startChapter(c); }, CH)) throw new Error('startChapter refused ' + CH);
await p.waitForFunction((c) => { const X = window.__enc, s = X.getState(); return X.chapterKey() === c && (s === 'cine' && X.cine && X.cine.t && X.cine.t() > 0.02 || s === 'play'); }, CH, { timeout: 600000, polling: 20 }); const wait = Date.now() - t0;
const raw = await b.stopTracing(); if (E.RAW) fs.writeFileSync(E.RAW, zlib.gzipSync(raw)); await b.close();
/* (read a line at a time, each an event of its own: a long wait's record is longer than the longest string there may be) */
const T = []; for (let at = raw.indexOf('[') + 1; at > 0 && at < raw.length;) { let z = raw.indexOf(10, at); if (z < 0) z = raw.length; const l = raw.toString('utf8', at, z).trim().replace(/,$/, ''); at = z + 1; if (!l) continue; let e = null; try { e = JSON.parse(l); } catch { try { e = JSON.parse(l.slice(0, l.lastIndexOf('],'))); } catch { continue; } } if (e.ph === 'X' && e.dur > 0 || e.ph === 'M') T.push(e); }
const names = new Map(); for (const e of T) if (e.ph === 'M' && e.name === 'thread_name') names.set(e.pid + ':' + e.tid, e.args.name);
const by = new Map(); for (const e of T) if (e.ph === 'X' && e.dur > 0) { const k = e.pid + ':' + e.tid; if (!by.has(k)) by.set(k, []); by.get(k).push(e); }
const busy = (L) => { let s = 0, end = 0; for (const e of L.sort((x, y) => x.ts - y.ts || y.dur - x.dur)) { const a = Math.max(e.ts, end), z = e.ts + e.dur; if (z > a) { s += z - a; end = z; } } return s / 1000; };
console.log(`${CH} from ${FROM}: ${(wait / 1000).toFixed(2)} s from the press to the first picture · page errors ${errs}`);
const threads = [...by].map(([k, L]) => [k, names.get(k) || '?', busy(L)]).sort((x, y) => y[2] - x[2]).slice(0, 9); console.log('THREADS, busy ms: ' + threads.map(([, n, ms]) => n + ' ' + Math.round(ms)).join(' · '));
const main = threads.find(([, n]) => n === 'CrRendererMain'); const L = by.get(main[0]);      // (sorted by busy())
const st = [], own = new Map(), tag = (e) => { const d = e.args && (e.args.data || {}); return e.name + (e.name === 'FunctionCall' && d.functionName ? ' ' + d.functionName : '') + (e.name === 'RunMicrotasks' ? '' : ''); };
const add = (n, ms, d) => { const w = own.get(n) || { ms: 0, n: 0, most: 0 }; w.ms += ms; w.n++; w.most = Math.max(w.most, d); own.set(n, w); };
const close = (until) => { while (st.length && st[st.length - 1].z <= until) { const q = st.pop(); add(q.n, (q.d - q.kids) / 1000, q.d / 1000); } };
for (const e of L) { close(e.ts); if (st.length) st[st.length - 1].kids += e.dur; st.push({ n: tag(e), z: e.ts + e.dur, d: e.dur, kids: 0 }); } close(Infinity);
for (const [n, w] of [...own].sort((x, y) => y[1].ms - x[1].ms).slice(0, TOP)) console.log(String(Math.round(w.ms)).padStart(7), 'ms', String(w.n).padStart(6), 'times, the longest', String(Math.round(w.most)).padStart(5), ' ', n);
process.exit(errs ? 1 : 0);
