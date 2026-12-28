# the engine's own test of the files read beside the page. python3 -I asidetest.py <tree/>
import sys
R = sys.argv[1]; p = R + 'fixturetest.mjs'; s = open(p, encoding='utf-8').read()
a = "}).catch(e => String(e && e.message || e)); K.restSeam = rest === true; if (!K.restSeam) console.log('rest seam:', JSON.stringify(rest));"
i = s.index(a); j = s.index('\n', i) + 1; assert s.count(a) == 1
s = s[:j] + r"""/* v35.0 (25 Dec 2026, DESK B; R238, R239) · THE FILES READ BESIDE THE PAGE (readAside, main.js). On this page, long in play: some came by the reader, none had to be asked for again. Then the reader planted DEAF (made, and never a word from it): the page finds it out, asks for every file itself, and play comes all the same;
   and planted as a browser that will not have it (its making throws): the page asks for itself from the first */
{ const now = await p.evaluate(() => window.__enc.readAside()); K.asideReads = now.at === true && now.off === false && now.read > 0 && now.back === 0; if (!K.asideReads) console.log('the reader:', JSON.stringify(now));
  const plant = (deaf) => { const B = window.Blob, U = URL.createObjectURL.bind(URL), W = window.Worker, mine = new Set(); window.Blob = class extends B { constructor(q, o) { super(q, o); this.mine = Array.isArray(q) && typeof q[0] === 'string' && q[0].includes('fetch(d.u'); } };
    URL.createObjectURL = (x) => { const u = U(x); if (x && x.mine) mine.add(u); return u; }; window.Worker = function (u, o) { if (!mine.has(u)) return new W(u, o); window.__planted = (window.__planted || 0) + 1; if (!deaf) throw new Error('planted: no reader'); return { postMessage() {}, terminate() {} }; }; };
  const open = async (deaf) => { const c = await b.newContext({ viewport: { width: 900, height: 600 } }), q = await c.newPage(); q.on('pageerror', e => errs.push('pageerror (the reader): ' + e.message)); try { await q.addInitScript(plant, deaf); await q.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load', timeout: 180000 });
    await q.waitForFunction(() => { const E = window.__enc, r = E && E.readAside(); return r && r.off && !r.waits; }, null, { timeout: 180000, polling: 200 }); if (deaf) { await q.evaluate(() => document.getElementById('startBtn').click()); await q.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 180000 }); }
    return await q.evaluate(() => ({ ...window.__enc.readAside(), planted: window.__planted || 0, ready: window.__enc.getState() })); } finally { await c.close(); } };
  const deaf = await open(true), none = await open(false); K.asideDeaf = deaf.planted === 1 && deaf.off && !deaf.at && deaf.read === 0 && deaf.back > 0 && deaf.ready === 'play'; K.asideNone = none.planted === 1 && none.off && !none.at && none.read === 0; if (!K.asideDeaf || !K.asideNone) console.log('the reader planted deaf, and refused:', JSON.stringify([deaf, none])); }
""" + s[j:]
open(p, 'w', encoding='utf-8').write(s); print('fixturetest.mjs')
