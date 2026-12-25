/* beside.mjs · A PIECE OF WORK DONE BESIDE THE PAGE (24 Dec 2026, the wait before the finale's first picture: what three moving faces need worked out once, a list a point of their movements and what each point of their skin has, was half a second and more of a mid phone's time for each, one after
   another, with the world and the title's own button waiting for it). A function that is whole in itself, nothing of its file's named in it, is handed to a worker by its own text and run there: the same numbers, made where nobody waits. One piece at a time, what it needs copied only as its turn comes
   (forty megabytes for a face's shapes, sent a megabyte and a half at a time: copied in one breath they held a slow phone's page a tenth of a second; let go again). No worker to be had, or no answer in ten seconds: `no`, and whoever asked makes it as ever
     const f = knows('fx', function (..) { .. })      told once, as its file is read; answers the function itself
     beside('fx', () => [..])                          asked: { back, v }: `back` once it is there (v) or will not come (v null); the numbers it needs are gathered as its turn comes */
const Q = { w: null, no: false, line: [], cur: null, timer: 0, fns: {} };
export const knows = (name, f) => (Q.fns[name] = f);
const all = () => { const L = Q.line.splice(0); if (Q.cur) L.push(Q.cur); Q.cur = null; for (const q of L) q.back = true; };
const none = () => { clearTimeout(Q.timer); Q.no = true; const w = Q.w; Q.w = null; if (w) try { w.terminate(); } catch { /* gone already */ } all(); };
function next() {
  clearTimeout(Q.timer); const q = Q.cur = Q.line.shift() || null; if (!q) { const w = Q.w; Q.w = null; if (w) w.terminate(); return; }
  try {
    const args = q.args(); q.args = null; if (!args) { q.back = true; return next(); }
    if (!Q.w) { const u = URL.createObjectURL(new Blob(['const __name=(f)=>f,F={' + Object.keys(Q.fns).map(k => JSON.stringify(k) + ':' + Q.fns[k].toString()).join(',') + '};let G={};onmessage=(e)=>{const m=e.data;if(typeof m[0]==="number"){(G[m[0]]=G[m[0]]||[]).push(...m[1]);return;}let v=null;const A=m[1].map((x,i)=>G[i]||x);G={};try{v=F[m[0]](...A);}catch(x){}const t=[],g=(o)=>{if(o&&o.buffer instanceof ArrayBuffer)t.push(o.buffer);else if(o&&typeof o==="object")for(const k in o)g(o[k]);};g(v);postMessage(v,t);};'], { type: 'text/javascript' }));
      Q.w = new Worker(u); Q.w.onmessage = (e) => { URL.revokeObjectURL(u); const c = Q.cur; if (c) { c.v = e.data || null; c.back = true; } next(); }; Q.w.onerror = (e) => { if (e && e.preventDefault) e.preventDefault(); none(); }; }
    const send = [], rest = args.map((v, i) => { if (!Array.isArray(v) || !v.some(o => o && o.A)) return v; for (let k = 0; k < v.length;) { const L = []; for (let b = 0; k < v.length && b < 1.5e6; k++) { L.push(v[k]); b += v[k] && v[k].A ? v[k].A.byteLength || 1e6 : 0; } send.push([i, L]); } return null; });
    const go = () => { if (Q.cur !== q || !Q.w) return; try { const s = send.shift(); if (s) { Q.w.postMessage(s); Q.timer = setTimeout(go, 0); } else { Q.timer = setTimeout(none, 10000); Q.w.postMessage([q.name, rest]); } } catch { none(); } }; go();
  } catch { none(); }
}
export function beside(name, args) { const q = { name, args, back: false, v: null }; if (Q.no || typeof Worker !== 'function' || !Q.fns[name]) { q.back = true; return q; } Q.line.push(q); if (!Q.cur) next(); return q; }
