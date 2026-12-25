# cutI.py <tree> : THE PICTURES THAT WAITED FOR THE CHECK ARE SENT OFF A FEW A TURN, NOT ALL IN ONE BREATH (25 Dec 2026)
from cutlib import *
s=get('src/main.js')
a="""  return picrCheck().then(() => { if (!PICR.off) return page(); const keep = picsChapter(), u = data.slice(at, at + n);
    return picrWorkerDecode([null, opts], { u, t: type, k: keep }).then(d => { if (keep && d.k) { try { PICS.rec.set(d.b, { blob: d.k, opts: Object.assign({}, opts) }); } catch {} } return d.b; }, () => page()); });
}
"""
s=rep(s,a,"""  return picrCheck().then(() => picTurn(() => { if (!PICR.off) return page(); const keep = picsChapter(), u = data.slice(at, at + n);
    return picrWorkerDecode([null, opts], { u, t: type, k: keep }).then(d => { if (keep && d.k) { try { PICS.rec.set(d.b, { blob: d.k, opts: Object.assign({}, opts) }); } catch {} } return d.b; }, () => page()); }));
}
/* (25 Dec 2026, every tap on the title timed: every picture asked for while the check was out used to be copied and sent off in the one breath it came back, 150 of them and 57 MB in the finale: a second and a quarter of a slow phone's title in which no finger
   was heard. In their own order still, a few thousandths of a second of them at a time, the page looked after in between) */
const picTurns = [], picTurnPort = typeof MessageChannel === 'function' ? new MessageChannel() : null;
const picTurnNext = () => { if (picTurnPort) picTurnPort.port2.postMessage(0); else setTimeout(picTurnGo, 0); };
const picTurnGo = () => { const t0 = performance.now(); do picTurns.shift()(); while (picTurns.length && performance.now() - t0 < 5); if (picTurns.length) picTurnNext(); };
if (picTurnPort) picTurnPort.port1.onmessage = picTurnGo;
const picTurn = (fn) => new Promise((res, rej) => { picTurns.push(() => { try { res(fn()); } catch (e) { rej(e); } }); if (picTurns.length === 1) picTurnNext(); });
""")
put('src/main.js',s); print('I laid')
