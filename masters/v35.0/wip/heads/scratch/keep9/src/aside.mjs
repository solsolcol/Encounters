/* aside.mjs · A CHAPTER'S OWN SHEETS, PAINTED BESIDE THE PAGE (28 Dec 2026, the wait before a film; v35.0, the hundred-and-twenty-seventh seam: `ctx.aside`). Asphalt grain by grain, grass blade by blade, a wall of far trees leaf by leaf: many chapters paint their own surfaces with a canvas's pencil as they are built, and while they paint
   nothing else goes on: eight of the forty-four seconds a phone at a quarter of a desk's speed waited for The Thing In The Tree. A second core paints them, in the painter's very words (its own source, handed over), while the page goes on building. What the world is given is the page's own canvas, as it always was, blank until its picture is laid on it
   point for point, and the curtain waits for every one (loadBeside: seam 126).
     const A = ctx.aside({ helpers: [rng, wSpots], sheets: { wRoad: [wRoad, 512, 1024], wGrass: [wGrass, 512, 512] }, numbers: { wLeaf }, c2d: null, alive: () => alive, late: false })
       helpers   the functions a painter leans on, whichever they are (they and the painters may ask for nothing of the page: a canvas by `wCanvas(w, h)`, numbers, and one another)
       sheets    { name: [painter, its canvas's width, its height] }: every use of the painter hands its canvas straight to a texture and never looks at it or paints on it
       numbers   { name: maker }: a maker of numbers (a typed array)
       c2d       what the chapter's own wCanvas asks of its canvases ({ willReadFrequently: true }), so that both are drawn alike
       late      also once the world stands uncovered: for what is made long before anybody sees it
     A.wRoad(54101)                        the canvas, at once; painted by and by. The same call as the painter's own: a chapter writes `wRoad = A.wRoad`
     A.wLeaf([54601], (numbers) => ...)    when they come
   Where no second core will have them, where it says nothing through twelve seconds of the page's own turns, or once the world stands uncovered (nothing blank is ever on screen), the page does them itself, as before. `?opt=paintAside:0`: it does them all.
   PROVED chapter by chapter: tools/gpu/paintsame.mjs holds every painted sheet of a world against the page's own, point for point */
export function asideOf({ on = () => true, covered = () => true, beside = null, warn = console.warn } = {}) {
  return function aside({ helpers = [], sheets = {}, numbers = {}, c2d = null, alive = () => true, late = false, what = 'sheets painted beside the page' } = {}) {
    const P = {}, S = { w: null, n: 0, wait: new Map(), quiet: 0, tick: 0, made: 0, own: 0, off: typeof Worker !== 'function' || typeof OffscreenCanvas !== 'function' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function', done: null }, out = {};
    for (const k in sheets) P[k] = sheets[k][0]; for (const k in numbers) P[k] = numbers[k];
    const words = () => 'const wCanvas=(w,h)=>{const c=new OffscreenCanvas(w,h);return[c,c.getContext("2d"' + (c2d ? ',' + JSON.stringify(c2d) : '') + ')];};\n' + [...helpers, ...Object.values(P)].join('\n') + '\nconst F={' + Object.keys(P).join() + '};onmessage=(e)=>{const [i,n,a]=e.data;try{const r=F[n](...a),b=r.transferToImageBitmap?r.transferToImageBitmap():r;postMessage([i,b],[b.buffer||b]);}catch(x){postMessage([i,null,String(x&&x.message||x)]);}};';
    function stop(off) { const L = [...S.wait.values()], w = S.w; S.wait.clear(); S.w = null; clearInterval(S.tick); if (off) S.off = true; if (S.done) { S.done(); S.done = null; } try { if (w) w.terminate(); } catch { /* gone already */ } for (const q of L) q.own(); }
    function core() {
      if (S.off || !on() || !(late || covered())) return null; if (S.w) return S.w;
      try {
        const at = URL.createObjectURL(new Blob([words()], { type: 'text/javascript' })), w = S.w = new Worker(at);
        w.onmessage = (e) => { URL.revokeObjectURL(at); S.quiet = 0; const q = S.wait.get(e.data[0]); if (!q) return; S.wait.delete(e.data[0]); if (e.data[1]) { S.made++; q.res(e.data[1]); } else { warn('aside: done by the page after all: ' + e.data[2]); q.own(); } if (!S.wait.size) stop(false); };
        w.onerror = (e) => { if (e && e.preventDefault) e.preventDefault(); stop(true); };
        if (beside) beside(what, new Promise(r => { S.done = r; })); S.quiet = 0; S.tick = setInterval(() => { if (++S.quiet > 8) stop(true); }, 1500);      // (told by its silence while the page itself is awake: a tick is one turn of the page's, and whatever it had sent is read before the next)
      } catch { stop(true); }
      return S.w;
    }
    function ask(name, a, lay) { const w = core(); if (!w) { S.own++; lay(P[name](...a)); return; } const i = ++S.n, once = (r) => { if (alive()) lay(r); if (r && r.close) r.close(); }; S.wait.set(i, { res: once, own: () => { S.own++; if (alive()) lay(P[name](...a)); } }); try { w.postMessage([i, name, a]); } catch { S.wait.delete(i); S.own++; lay(P[name](...a)); } }
    for (const [name, [, W, H]] of Object.entries(sheets)) out[name] = (...a) => { if (!core()) { S.own++; return P[name](...a); } const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c2d ? c.getContext('2d', c2d) : c.getContext('2d');
      ask(name, a, (b) => { if (b.width !== W || b.height !== H) throw new Error(name + ' is not ' + W + ' by ' + H); x.globalCompositeOperation = 'copy'; x.drawImage(b, 0, 0); x.globalCompositeOperation = 'source-over'; }); return c; };
    for (const name in numbers) out[name] = (a, lay) => ask(name, a, lay);
    out.told = () => ({ made: S.made, own: S.own, waits: S.wait.size, off: S.off }); return out;
  };
}
