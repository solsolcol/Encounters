# THE FILES READ BESIDE THE PAGE (25 Dec 2026, DESK B; Chad's R238, R239: the wait before a chapter). python3 -I aside.py <tree/>
import sys
R = sys.argv[1]; rd = lambda p: open(R + p, encoding='utf-8').read()
def wr(p, s): open(R + p, 'w', encoding='utf-8').write(s); print(p)
def rep(s, a, b): assert s.count(a) == 1, (s.count(a), a[:100]); return s.replace(a, b)
s = rd('src/main.js')
s = rep(s, "function assetBytes(name, lowPriority) {       // -> Promise<ArrayBuffer>\n", r"""/* v35.0 · THE FILES READ BESIDE THE PAGE (25 Dec 2026; the wait before a chapter, by the browser's own record: tools/probes/loadtrace.mjs). A file asked for by the page is handed to it by the browser in pieces and joined there, on the one thread that also builds and draws the world: a chapter's two hundred files
   were a quarter of its whole wait (episode 4 chapter 3: 7 s of 27), and the next chapter's, fetched ahead while one plays, small stops in play. A worker asks instead: the same address, the same store, the pieces joined on its own thread, and the whole handed over without a copy. What the page itself asked for as
   it opened (its preloads) is still taken by the page, or it would be fetched twice. A worker that cannot be made, a file it cannot bring and a worker that has stopped answering all come to the same: the page asks for itself, as it always did. Only where the files are files (the site); `?opt=readAside:0` never uses it */
const RDR = { w: null, off: false, seq: 0, wait: new Map(), pre: null, beat: 0, miss: 0, read: 0, back: 0 };
const RDR_SRC = 'self.onmessage=function(e){var d=e.data;if(d.p){self.postMessage({p:1});return;}fetch(d.u,d.o).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);' +
  'if(!d.d||!r.body)return r.arrayBuffer();var q=r.body.getReader(),f=function(c){return c.done?null:q.read().then(f);};return q.read().then(f);})' +      // (d: only so that the browser's store has it; read to its end and let go)
  '.then(function(b){if(d.d||!b)self.postMessage({i:d.i});else self.postMessage({i:d.i,b:b},[b]);}).catch(function(x){self.postMessage({i:d.i,e:String(x&&x.message||x)});});};';
function rdrStop() { RDR.off = true; clearInterval(RDR.beat); RDR.beat = 0; try { RDR.w && RDR.w.terminate(); } catch {} RDR.w = null; for (const p of [...RDR.wait.values()]) p.rej(new Error('the reader stopped')); RDR.wait.clear(); }
const rdrBeat = () => { if (!RDR.wait.size) { clearInterval(RDR.beat); RDR.beat = 0; } else if (++RDR.miss > 2) rdrStop(); else RDR.w.postMessage({ p: 1 }); };      // (asked every four seconds while a file is awaited whether it still hears; three times unanswered, it has stopped)
function readAside(url, opts, drain) {      // -> a file's bytes, read beside the page; null where the page must ask for itself
  if (RDR.off || !HOSTED || !OPT.readAside || typeof Worker !== 'function') return null;
  if (!RDR.pre) RDR.pre = new Set([...document.querySelectorAll('link[rel="preload"]')].map(l => l.href));
  const u = new URL(url, location.href).href; if (RDR.pre.has(u)) return null;
  if (!RDR.w) try {
    const at = URL.createObjectURL(new Blob([RDR_SRC], { type: 'text/javascript' })), w = RDR.w = new Worker(at);
    w.onmessage = (e) => { if (e.data.p) { URL.revokeObjectURL(at); RDR.miss = 0; return; } const p = RDR.wait.get(e.data.i); if (!p) return; RDR.wait.delete(e.data.i); if (e.data.e) p.rej(new Error(e.data.e)); else { RDR.read++; p.res(e.data.b); } };
    w.onerror = (e) => { if (e && e.preventDefault) e.preventDefault(); rdrStop(); };
  } catch { RDR.off = true; return null; }
  return new Promise((res, rej) => { const i = ++RDR.seq; RDR.wait.set(i, { res, rej }); if (!RDR.beat) { RDR.miss = 0; RDR.w.postMessage({ p: 1 }); RDR.beat = setInterval(rdrBeat, 4000); } RDR.w.postMessage({ i, u, o: opts, d: drain ? 1 : 0 }); });
}

function assetBytes(name, lowPriority) {       // -> Promise<ArrayBuffer>
""")
s = rep(s, """    p = url
      ? fetch(url, lowPriority ? { priority: 'low' } : {}).then(r => {
          if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
          return r.arrayBuffer();
        })
      : Promise.reject(new Error(`${name}: not in the asset map`));""", """    const own = () => fetch(url, lowPriority ? { priority: 'low' } : {}).then(r => {
      if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
      return r.arrayBuffer();
    }), beside = url && readAside(url, lowPriority ? { priority: 'low' } : {});
    p = url
      ? beside ? beside.catch(() => { RDR.back++; return own(); }) : own()
      : Promise.reject(new Error(`${name}: not in the asset map`));""")
s = rep(s, """  const go = () => fetch(ASSET_MAP[k], { priority: 'low' })
    .then(drain).catch(() => null)""", """  const own = () => fetch(ASSET_MAP[k], { priority: 'low' }).then(drain), go = () => (readAside(ASSET_MAP[k], { priority: 'low' }, true) || own())
    .catch(() => null)""")
s = rep(s, "const OPT = { poseSeen: true,", "const OPT = { readAside: true, poseSeen: true,")
s = rep(s, "window.__enc = { cardFit: () => fitCoreCard(),", "window.__enc = { readAside: () => ({ off: RDR.off, at: !!RDR.w, waits: RDR.wait.size, read: RDR.read, back: RDR.back }), cardFit: () => fitCoreCard(),")
wr('src/main.js', s)
