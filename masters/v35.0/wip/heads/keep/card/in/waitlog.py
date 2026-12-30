import sys
s=open(sys.argv[1],encoding='utf-8').read()
def ed(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); s=s.replace(a,b)
ed("const ctx = await b.newContext(size), p = await ctx.newPage();","""const ctx = await b.newContext(size), p = await ctx.newPage(); await p.addInitScript(() => { window.__wl = []; const W = window.Worker; let n = 0; window.Worker = function (u, o) { const w = new W(u, o), id = ++n; const pm = w.postMessage.bind(w); w.postMessage = (m, t) => { window.__wl.push(['to', id, performance.now(), m && (m.i ?? m.id ?? ''), m && m.o ? 'list' : m && m.f ? 'sums' : '']); return pm(m, t); }; w.addEventListener('message', (e) => window.__wl.push(['from', id, performance.now(), e.data && (e.data.i ?? e.data.id ?? ''), e.data && e.data.o ? 'list' : ''])); return w; }; window.Worker.prototype = W.prototype; performance.setResourceTimingBufferSize(5000); });""")
ed("const long = (a, z) =>","""const TL = await p.evaluate(() => { const t0 = window.__pressed, R = performance.getEntriesByType('resource').filter(e => e.responseEnd > t0 && /assets\\//.test(e.name)).map(e => [((e.startTime - t0) / 1000).toFixed(1), ((e.responseEnd - t0) / 1000).toFixed(1), e.name.split('/').pop().slice(0, 26), e.encodedBodySize]); return { R, W: window.__wl.filter(w => w[2] > t0).map(w => [((w[2] - t0) / 1000).toFixed(2), w[0], w[1], w[3], w[4]]), L: window.__lt.filter(l => l[0] > t0 && l[1] > 150).map(l => [((l[0] - t0) / 1000).toFixed(1), l[1]]) }; }); fs.writeFileSync(OUT + '/line.json', JSON.stringify(TL));
const long = (a, z) =>""")
open(sys.argv[2],'w',encoding='utf-8').write(s)
