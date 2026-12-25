# cutW.py <tree> : THE FACES' LISTS MADE BESIDE THE PAGE (after M): the list a point of three moving faces, a second each of a slow phone's time, made by a worker while the files land; the very same function, the page's own where a worker cannot be had
from cutlib import *
s=get('src/faces/skin.mjs')
a=s.index("export function fxList(P, N, n, still = 4e-5, turn = 0.03) {\n"); b=s.index("/* the same sum the shader makes, for a point, on the processor",a); body=s[a:b]
assert body.count("const of = (a) => a.A ? a : raw(a), num = ")==1 and body.rstrip().endswith("return { n, M, H, tot, most, data, off, sc };\n}")
body=body.replace("export function fxList(P, N, n, still = 4e-5, turn = 0.03) {\n","""const fxMake = function (P, N, n, still, turn) {
  const FXV = 40, FXWIDE = 1024, q = (v, s, b) => { const m = (1 << (b - 1)) - 1, x = Math.round(v / s * m); return (x > m ? m : x < -m ? -m : x) & (b === 32 ? -1 : (1 << b) - 1); };
""").replace("const of = (a) => a.A ? a : raw(a), num = ","const num = ").replace("const a = of(P[k]), b = N && N[k] ? of(N[k]) : null, A = a.A","const a = P[k], b = N && N[k] ? N[k] : null, A = a.A")
assert "of(" not in body, body[:900]
body=body.rstrip()[:-1]+"""};
export const fxList = (P, N, n, still = 4e-5, turn = 0.03) => { const of = (a) => a.A ? a : raw(a); return fxMake(P.map(of), N ? N.map(a => a ? of(a) : null) : null, n, still, turn); };
/* THE LIST ASKED FOR AHEAD, OF A WORKER (24 Dec 2026, the wait before the finale's first picture: three faces' lists were half a second each of a mid phone's time, one after another, with everything waiting for them). `fxMake` above is whole in itself, nothing of this
   file's named in it, so its own text is handed to a worker as it stands and the numbers it makes there are the numbers it makes here. One mesh at a time, the shapes copied (thirty megabytes, let go again); no worker to be had, or no answer in six seconds: fxLay makes it as ever
     fxAsk(mesh)      once its body has landed;  fxWaits(mesh)      asked, and not back yet */
const FXQ = { w: null, no: false, line: [], cur: null, timer: 0 };
const fxArgs = (mesh) => { const g = mesh.geometry, A = g.morphAttributes.position, B = g.morphAttributes.normal, D = mesh.morphTargetDictionary || {}, names = []; for (const k in D) names[D[k]] = k; const turn = (mesh.userData && mesh.userData.turn) || {}; return [A.map(a => raw(a)), B ? B.map((b, k) => raw(b, turn[names[k]] || 1)) : null, g.attributes.position.count]; };
function fxNext(L = null) {
  clearTimeout(FXQ.timer); const c = FXQ.cur; if (c) { c.L = L; c.back = true; } const q = FXQ.cur = FXQ.line.shift() || null;
  if (!q) { if (FXQ.w) { FXQ.w.terminate(); FXQ.w = null; } return; }
  if (q.mesh.userData.fx || !q.mesh.geometry.morphAttributes.position) return fxNext();      // (laid already, or its shapes gone)
  try { if (!FXQ.w) { const u = URL.createObjectURL(new Blob(['const __name=(f)=>f,f=' + fxMake.toString() + ';onmessage=(e)=>{let L=null;try{L=f(...e.data);}catch(x){}postMessage(L,L?[L.data.buffer,L.off.buffer,L.sc.buffer]:[]);}'], { type: 'text/javascript' }));
      FXQ.w = new Worker(u); FXQ.w.onmessage = (e) => { URL.revokeObjectURL(u); fxNext(e.data && e.data.data ? e.data : null); }; FXQ.w.onerror = (e) => { if (e && e.preventDefault) e.preventDefault(); FXQ.no = true; FXQ.w = null; for (const k of FXQ.line) k.back = true; FXQ.line.length = 0; fxNext(); }; }
    FXQ.timer = setTimeout(() => { FXQ.no = true; const w = FXQ.w; FXQ.w = null; if (w) w.terminate(); for (const k of FXQ.line) k.back = true; FXQ.line.length = 0; fxNext(); }, 6000);
    const [P, N, n] = fxArgs(q.mesh); FXQ.w.postMessage([P, N, n, q.still, 0.03]); } catch (e) { FXQ.no = true; FXQ.w = null; for (const k of FXQ.line) k.back = true; FXQ.line.length = 0; fxNext(); }
}
export function fxAsk(mesh, still = 4e-5) { const U = mesh.userData; if (U.fx || U.fxq || FXQ.no || typeof Worker !== 'function') return; FXQ.line.push(U.fxq = { mesh, still, L: null, back: false }); if (!FXQ.cur) fxNext(); }
export const fxWaits = (mesh) => { const q = mesh.userData.fxq; return !!q && !q.back; };
"""
s=s[:a]+body+s[b:]
s=rep(s,"const q = (v, s, b) => { const m = (1 << (b - 1)) - 1, x = Math.round(v / s * m); return (x > m ? m : x < -m ? -m : x) & (b === 32 ? -1 : (1 << b) - 1); };\n/* AN ATTRIBUTE'S","/* AN ATTRIBUTE'S") if False else s
i=s.index("\nconst q = (v, s, b) =>"); j=s.index("\n",i+1); s=s[:i]+s[j:]      # (its one user has its own now)
s=rep(s,"const turn = (mesh.userData && mesh.userData.turn) || {}, area = !!(B && g.attributes._g0), L = fxList(A.map(a => raw(a)), B ? B.map((b, k) => raw(b, turn[names[k]] || 1)) : null, n, still), tex","const area = !!(B && g.attributes._g0), Q = mesh.userData.fxq, L = Q && Q.L && Q.still === still && Q.L.n === n ? Q.L : fxList(...fxArgs(mesh), still), tex")
s=rep(s,"mesh.userData.fx = X; return X;","mesh.userData.fx = X; delete mesh.userData.fxq; return X;")
put('src/faces/skin.mjs',s)
s=get('src/faces/cast.mjs')
s=rep(s,"import { fxLay, fxHook, fxSet, edgeHook, edgeKey } from './skin.mjs';","import { fxLay, fxHook, fxSet, fxAsk, fxWaits, edgeHook, edgeKey } from './skin.mjs';")
s=rep(s,"  /* the whole of it on a landed body, for a chapter that lays nothing of its own on its people's materials */\n","""  /* the dearest of it asked for ahead (skin.mjs fxAsk): `ask` as soon as a body has landed, `waits` while its list is on its way: who dresses a slice at a time dresses the others first */
  const listOf = (P) => { const F = P && P.ready && P.lv && P.lv[0] ? of(P) : null, o = F && F.hd ? F.q : null; return o && o.geometry.morphAttributes.position ? o : null; };
  function ask(P) { if (!P || !P.ready || !P.lv || !P.lv[0] || P.lv[0].asked) return; P.lv[0].asked = true; const o = listOf(P); if (o) fxAsk(o); }
  const waits = (P) => { const F = P && P.face; return !!(F && F.q && fxWaits(F.q)); };
  /* the whole of it on a landed body, for a chapter that lays nothing of its own on its people's materials */
""")
put('src/faces/cast.mjs',s)
s=get('src/faces/cast.mjs')
s=rep(s,"  const API = { of, dress, join,","  const API = { of, dress, ask, waits, join,")
put('src/faces/cast.mjs',s)
def both(part,pairs):
    for p in ('masters/v33.0/parts/'+part,'src/chapters/e5/e5c5.js'):
        if not os.path.exists(R+p): continue
        t=get(p)
        for a,b in pairs: t=rep(t,a,b)
        put(p,t)
# the finale: the lists asked for as each body lands, whoever waits for one dressed last
both('c_yfilm.js',[("for (const P of people) if (P.ready && P.group) { if (!filmLightHook(P, until)) return false;","let late = false; for (const P of people) if (P.ready && P.group) { if (until !== Infinity && FC55.waits(P)) { late = true; continue; } if (!filmLightHook(P, until)) return false;")])
t='masters/v33.0/parts/c_yfilm.js' if os.path.exists(R+'masters/v33.0/parts/c_yfilm.js') else 'src/chapters/e5/e5c5.js'
u=get(t); i=u.index("      lampWarm: (until = Infinity) =>"); j=u.index(" return true; },",i); assert j-i<1500
line=u[i:j+len(" return true; },")]
both('c_yfilm.js',[(line,line[:-len(" return true; },")]+" return late ? 'wait' : true; },\n      /* (v34.0: and the lists of the moving faces, asked of a worker as each body lands: src/faces/skin.mjs fxAsk; `wait` above: all that is left waits for one) */\n      listsAsk: () => { for (const P of people) FC55.ask(P); },")])
both('d_play.js',[("ready: () => { const r = worldReady() && cutLay(); if (S) S.more = false; if (r && FILMSAPI) { if (FILMSAPI.feetWarm) FILMSAPI.feetWarm(); if (FILMSAPI.lampWarm && !FILMSAPI.lampWarm(performance.now() + 40)) { if (S) S.more = true; return false; } } return r; },","ready: () => { if (FILMSAPI && FILMSAPI.listsAsk) FILMSAPI.listsAsk(); const r = worldReady() && cutLay(); if (S) S.more = false; if (r && FILMSAPI) { if (FILMSAPI.feetWarm) FILMSAPI.feetWarm(); const w = FILMSAPI.lampWarm ? FILMSAPI.lampWarm(performance.now() + 40) : true; if (w !== true) { if (S) S.more = w || true; return false; } } return r; },")])
# the engine: a stage that waits for a worker is asked again in a moment, not at once
s=get('src/main.js')
s=rep(s,"stageMore = () => stage.more === true;","stageMore = () => stage.more || false;")
s=rep(s,"    if (more) pageTurn(gate); else setTimeout(gate, 180);\n","    if (more === true) pageTurn(gate); else setTimeout(gate, more ? 40 : 180);\n")
s=rep(s,"return again(stageMore() ? 8 : 200); }","return again(stageMore() === true ? 8 : stageMore() ? 40 : 200); }")
put('src/main.js',s)
if os.path.exists(R+'docs/SEAMS.md'):
    t=get('docs/SEAMS.md'); t=rep(t,"and is never taken for a world that will not come (the six quiet seconds) |","and is never taken for a world that will not come (the six quiet seconds). `more` may be 'wait': all that is left waits for something made beside the page (a worker's answer), and it is asked again in a twenty-fifth of a second |"); put('docs/SEAMS.md',t)
print('W laid')
