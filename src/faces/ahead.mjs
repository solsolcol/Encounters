/* ahead.mjs · A LANDED FACE'S SUMS, DONE BESIDE THE PAGE (25 Dec 2026, R268: the wait after Start). What a face lays on the graphics chip is worked out from its own file as it lands: which movements touch each of its forty thousand points (skin.mjs fxList), and how much shine, blood and skin stands at each (surface.mjs). For the finale's
   three heads that is 0.7 s of one core on a quick machine, 3 s on a phone at a quarter of its speed, and it all fell at the very end of the wait, in one go, with everything else held up behind it. Here the same sums, in the very same words (the functions' own source, handed over), are done by a second core from the moment a head has
   landed, while the page goes on building, unpacking and drawing. The numbers are the same to the last bit (tools/probes/facebeside.mjs holds the two against each other on every head of a chapter).
     aheadAsk(fx, skin) -> a promise of { fx, skin }     `fx` from skin.mjs fxAsk, `skin` from surface.mjs skinAsk, either may be null; it is refused where no second core will have it
     aheadStop()                                          no more of it on this page (a browser that will not have a worker, a page whose rules refuse one, a worker that has gone deaf): everyone does his own sums, as before
     aheadTold()                                          { off, made, back } for a probe
   ONE HEAD AT A TIME: its numbers are copied to be sent, about 25 MB of them, and three heads' at once would be a phone's memory for nothing. */
import { fxSums, fxTake, fxMade, fxOpenAll } from './skin.mjs';
import { skSums } from './surface.mjs';
const H = { w: null, off: false, n: 0, wait: new Map(), line: Promise.resolve(), made: 0, back: 0, quiet: 0, tick: 0 };
const WORDS = () => 'const F=(' + fxSums + ')(),S=(' + skSums + ')();onmessage=function(e){const d=e.data;try{const t=[],a=d.f?F.fxList(d.f.P,d.f.N,d.f.n,d.f.still,d.f.turn):null,b=d.s?S(d.s):null,o=d.o?F.fxOpenAll(d.o):null;if(a)t.push(a.data.buffer,a.off.buffer);if(b)t.push(b.buffer);if(o)t.push(o.data.buffer,o.off.buffer,o.front.buffer);postMessage({i:d.i,f:a,s:b,o:o},t);}catch(x){postMessage({i:d.i,x:String(x&&x.message||x)});}};';
export function aheadStop() { H.off = true; clearInterval(H.tick); H.tick = 0; try { if (H.w) H.w.terminate(); } catch { /* it is gone already */ } H.w = null; for (const p of [...H.wait.values()]) p.rej(new Error('no second core')); H.wait.clear(); }
function core() {
  if (H.off) return null; if (H.w) return H.w;
  try {
    if (typeof Worker !== 'function') throw new Error('none'); const at = URL.createObjectURL(new Blob([WORDS()], { type: 'text/javascript' })), w = H.w = new Worker(at);
    w.onmessage = (e) => { URL.revokeObjectURL(at); H.quiet = 0; const d = e.data, p = H.wait.get(d.i); if (!p) return; H.wait.delete(d.i); if (d.x) p.rej(new Error(d.x)); else { H.made++; p.res({ fx: d.f, skin: d.s, kept: d.o }); } };
    w.onerror = (e) => { if (e && e.preventDefault) e.preventDefault(); aheadStop(); };
  } catch { H.off = true; H.w = null; }
  return H.w;
}
export function aheadAsk(fx, skin) {
  const go = () => new Promise((res, rej) => { const w = core(); if (!w) { rej(new Error('no second core')); return; } const i = ++H.n; H.wait.set(i, { res, rej }); try { w.postMessage({ i, f: fx, s: skin }); } catch (x) { H.wait.delete(i); rej(x); } });
  const r = H.line.then(go); H.line = r.catch(() => { H.back++; }); return r;
}
/* A HEAD WHOSE FILE KEEPS ITS LIST (skin.mjs fxTake), opened beside the page: a promise of { names, L }, or of null where a file has none. `beside` false: the page does it at once.
   `again` (28 Dec 2026, the wait before a film whose nine people all have such heads): how the file is read once more, a promise of its scene. Whoever says it has the numbers GIVEN to the second core, eight million bytes a head that were copied twice to be sent; should that core die with them, they are read again. And all the heads are asked for at once, each answered as it is
   done: one at a time, every one had waited for the page to have read the answer before it, nine turns of a page that was busy with everything else. A second core that says nothing through twelve seconds of the page's own turns is let go, and the page opens them itself */
const whole = (a) => a.byteLength === a.buffer.byteLength ? a : a.slice();      // (a piece of a longer row would be sent with all of the row)
export function aheadKept(src, beside = true, again = null) {
  let t = null; try { t = fxTake(src); } catch (x) { return Promise.reject(x); } if (!t) return Promise.resolve(null); const q = t.q; if (beside === false) return Promise.resolve(fxMade(t, fxOpenAll(q)));
  const give = !!again && q.A.byteLength === q.A.buffer.byteLength && q.B.byteLength === q.B.buffer.byteLength, here = () => q.A.byteLength ? fxOpenAll(q) : again().then((s) => fxOpenAll(fxTake(s).q));
  return new Promise((res, rej) => { const w = core(); if (!w) { rej(new Error('no second core')); return; } const i = ++H.n; H.wait.set(i, { res, rej });
    try { w.postMessage({ i, o: { ...q, A: whole(q.A), B: whole(q.B), P: q.P && { ...q.P, A: whole(q.P.A) } } }, give ? [q.A.buffer, q.B.buffer] : []); } catch (x) { H.wait.delete(i); rej(x); return; }
    if (!H.tick) { H.quiet = 0; H.tick = setInterval(() => { if (!H.wait.size) { clearInterval(H.tick); H.tick = 0; } else if (++H.quiet > 8) aheadStop(); }, 1500); }
  }).then((r) => r.kept || here(), () => { H.back++; return here(); }).then((L) => fxMade(t, L));
}
export const aheadTold = () => ({ off: H.off, made: H.made, back: H.back });
