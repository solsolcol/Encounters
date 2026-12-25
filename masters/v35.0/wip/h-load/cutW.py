# cutW.py <tree> : THE FACES' LISTS MADE BESIDE THE PAGE (after M): the list a point of three moving faces and what each point of their skin has, a second each of a slow phone's time, made by a worker while the files land; the very same functions, the page's own where a worker cannot be had
from cutlib import *
put('src/faces/beside.mjs',"""/* beside.mjs · A PIECE OF WORK DONE BESIDE THE PAGE (24 Dec 2026, the wait before the finale's first picture: what three moving faces need worked out once, a list a point of their movements and what each point of their skin has, was half a second and more of a mid phone's time for each, one after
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
""")
s=get('src/faces/skin.mjs')
a=s.index("export function fxList(P, N, n, still = 4e-5, turn = 0.03) {\n"); b=s.index("/* the same sum the shader makes, for a point, on the processor",a); body=s[a:b]
assert body.count("const of = (a) => a.A ? a : raw(a), num = ")==1 and body.rstrip().endswith("return { n, M, H, tot, most, data, off, sc };\n}")
body=body.replace("export function fxList(P, N, n, still = 4e-5, turn = 0.03) {\n","""const fxMake = knows('fx', function (P, N, n, still, turn) {
  const FXV = 40, FXWIDE = 1024, q = (v, s, b) => { const m = (1 << (b - 1)) - 1, x = Math.round(v / s * m); return (x > m ? m : x < -m ? -m : x) & (b === 32 ? -1 : (1 << b) - 1); };
""").replace("const of = (a) => a.A ? a : raw(a), num = ","const num = ").replace("const a = of(P[k]), b = N && N[k] ? of(N[k]) : null, A = a.A","const a = P[k], b = N && N[k] ? N[k] : null, A = a.A")
assert "of(" not in body, body[:900]
body=body.rstrip()[:-1]+"""});
export const fxList = (P, N, n, still = 4e-5, turn = 0.03) => { const of = (a) => a.A ? a : raw(a); return fxMake(P.map(of), N ? N.map(a => a ? of(a) : null) : null, n, still, turn); };
/* (what the list of a mesh is made from; and the list asked for ahead, of a worker: beside.mjs) */
const fxArgs = (mesh) => { const g = mesh.geometry, A = g.morphAttributes.position, B = g.morphAttributes.normal, D = mesh.morphTargetDictionary || {}, names = []; for (const k in D) names[D[k]] = k; const turn = (mesh.userData && mesh.userData.turn) || {}; return [A.map(a => raw(a)), B ? B.map((b, k) => raw(b, turn[names[k]] || 1)) : null, g.attributes.position.count]; };
export function fxAsk(mesh, still = 4e-5) { const U = mesh.userData; if (U.fx || U.fxq) return; U.fxq = beside('fx', () => U.fx || !mesh.geometry.morphAttributes.position ? null : [...fxArgs(mesh), still, 0.03]); U.fxq.still = still; }
export const fxWaits = (mesh) => { const q = mesh.userData.fxq; return !!q && !q.back; };
"""
s=s[:a]+body+s[b:]
i=s.index("\nconst q = (v, s, b) =>"); j=s.index("\n",i+1); s=s[:i]+s[j:]      # (its one user has its own now)
s=rep(s,"export const FXV = 40, FXWIDE = 1024;","import { beside, knows } from './beside.mjs';\nexport const FXV = 40, FXWIDE = 1024;")
s=rep(s,"const turn = (mesh.userData && mesh.userData.turn) || {}, area = !!(B && g.attributes._g0), L = fxList(A.map(a => raw(a)), B ? B.map((b, k) => raw(b, turn[names[k]] || 1)) : null, n, still), tex","const area = !!(B && g.attributes._g0), Q = mesh.userData.fxq, L = Q && Q.v && Q.still === still && Q.v.n === n ? Q.v : fxList(...fxArgs(mesh), still), tex")
s=rep(s,"mesh.userData.fx = X; return X;","mesh.userData.fx = X; delete mesh.userData.fxq; return X;")
put('src/faces/skin.mjs',s)
# what each point of the skin has: the same way
s=get('src/faces/surface.mjs')
a=s.index("export function skinLay(THREE, mesh, S) {\n"); b=s.index("/* a line shows once its muscle is well at work",a); body=s[a:b]
head="  const g = mesh.geometry, p = g.attributes.position, n = p.count, A = g.morphAttributes.position, D = mesh.morphTargetDictionary || {}, la = A && A['lookX' in D ? D.lookX : 8], out = new Uint8Array(n * 4), mx = new Float32Array(n), my = new Float32Array(n), k = S.k, P3 = flat(p, n, 3, Float64Array), lx = la ? flat(la, n, 1, Float64Array) : null; let top = 0;\n"
OWN="ix = g.index, IN = Math.min(ix.count, (g.userData && g.userData.own) || ix.count); for"
assert body.count(head)==1 and body.count(OWN)==1 and body.count("(IN)")==1 and body.count("t < IN;")==1 and body.rstrip().endswith("  g.setAttribute('aSk', new THREE.BufferAttribute(out, 4, true)); return out;\n}")
body=body.replace("export function skinLay(THREE, mesh, S) {\n"+head,"const skinMake = knows('skin', function (n, P3, lx, ix, S) {\n  const c01 = (x) => x < 0 ? 0 : x > 1 ? 1 : x, smo = (a, b, x) => { const u = c01((x - a) / (b - a)); return u * u * (3 - 2 * u); }, out = new Uint8Array(n * 4), mx = new Float32Array(n), my = new Float32Array(n), k = S.k; let top = 0;\n").replace(OWN,"IN = ix.length; for").replace("ix.count","ix.length").replace("ix.getX(t)","ix[t]").replace("ix.getX(t + 1)","ix[t + 1]").replace("ix.getX(t + 2)","ix[t + 2]")
assert "getX" not in body and "g.index" not in body, body
body=body.rstrip()[:-len("  g.setAttribute('aSk', new THREE.BufferAttribute(out, 4, true)); return out;\n}")]+"""  return out;
});
const skinArgs = (mesh, S) => { const g = mesh.geometry, p = g.attributes.position, n = p.count, A = g.morphAttributes.position, D = mesh.morphTargetDictionary || {}, la = A && A['lookX' in D ? D.lookX : 8]; return [n, flat(p, n, 3, Float64Array), la ? flat(la, n, 1, Float64Array) : null, flat(g.index, Math.min(g.index.count, (g.userData && g.userData.own) || g.index.count), 1, Uint32Array), S]; };      // (of the triangles only the model's own, as below)
export function skinAsk(mesh, S) { const U = mesh.userData; if (U.skq || mesh.geometry.attributes.aSk) return; U.skq = beside('skin', () => mesh.geometry.attributes.aSk ? null : skinArgs(mesh, S)); U.skq.S = S; }
export const skinWaits = (mesh) => { const q = mesh.userData.skq; return !!q && !q.back; };
export function skinLay(THREE, mesh, S) { const g = mesh.geometry, q = mesh.userData.skq, out = q && q.v && q.S === S && q.v.length === g.attributes.position.count * 4 ? q.v : skinMake(...skinArgs(mesh, S)); delete mesh.userData.skq; g.setAttribute('aSk', new THREE.BufferAttribute(out, 4, true)); return out; }
"""
s=s[:a]+body+s[b:]
s=rep(s,"import { flat } from './skin.mjs';","import { flat } from './skin.mjs'; import { beside, knows } from './beside.mjs';")
put('src/faces/surface.mjs',s)
# the inner mouth's movements: the same way
s=get('src/faces/head.mjs')
a=s.index("export function hdMouth(THREE, mesh, H) {\n"); b=s.index("export function hdMouthSet(Z, H) {",a); body=s[a:b]
want='''export function hdMouth(THREE, mesh, H) {
  const g = mesh.geometry, A = g.morphAttributes.position, T = mesh.morphTargetDictionary || {}, n = g.attributes.position.count, P0 = new Float32Array(n * 3), p = g.attributes.position, mv = [], pr = []; for (let i = 0; i < n; i++) { P0[i * 3] = p.getX(i); P0[i * 3 + 1] = p.getY(i); P0[i * 3 + 2] = p.getZ(i); }
  const amt = (k) => k in H.D ? [H.D[k], H.D[k]] : [H.D[k + 'Left'], H.D[k + 'Right']];
  for (const k in T) { const a = A[T[k]], id = [], d = []; if (k[0] === '+') { for (let i = 0; i < n; i++) { const z = a.getZ(i); if (z < -1e-6) { id.push(i); d.push(z); } } const [x, y] = k.slice(1).split('+').map(amt); if (id.length) pr.push({ x, y, id: Uint16Array.from(id), d: Float32Array.from(d) }); continue; }
    if (!(k in H.D)) throw new Error('the mouth moves by ' + k + ', the face does not'); for (let i = 0; i < n; i++) { const x = a.getX(i), y = a.getY(i), z = a.getZ(i); if (x * x + y * y + z * z > 1e-12) { id.push(i); d.push(x, y, z); } } if (id.length) mv.push({ k: H.D[k], id: Uint16Array.from(id), d: Float32Array.from(d) }); }
'''
assert body.startswith(want), body[:2200]
s=s[:a]+'''const mouthMake = knows('mouth', function (n, P, names, D) {
  const at = (a, i, j) => { const v = a.A[a.at + i * a.st + j]; if (!a.m) return v; const w = v / a.m; return w < -1 ? -1 : w; }, amt = (k) => k in D ? [D[k], D[k]] : [D[k + 'Left'], D[k + 'Right']], mv = [], pr = [];
  names.forEach((k, q) => { const a = P[q], id = [], d = []; if (k[0] === '+') { for (let i = 0; i < n; i++) { const z = at(a, i, 2); if (z < -1e-6) { id.push(i); d.push(z); } } const [x, y] = k.slice(1).split('+').map(amt); if (id.length) pr.push({ x, y, id: Uint16Array.from(id), d: Float32Array.from(d) }); return; }
    if (!(k in D)) throw new Error('the mouth moves by ' + k + ', the face does not'); for (let i = 0; i < n; i++) { const x = at(a, i, 0), y = at(a, i, 1), z = at(a, i, 2); if (x * x + y * y + z * z > 1e-12) { id.push(i); d.push(x, y, z); } } if (id.length) mv.push({ k: D[k], id: Uint16Array.from(id), d: Float32Array.from(d) }); });
  return { mv, pr };
});
const mouthArgs = (mesh, D) => { const A = mesh.geometry.morphAttributes.position, T = mesh.morphTargetDictionary || {}, names = Object.keys(T); return [mesh.geometry.attributes.position.count, names.map(k => raw(A[T[k]])), names, { ...D }]; };
/* (asked of a worker as soon as its body has landed: beside.mjs) */
export function mouthAsk(mesh, D) { const U = mesh.userData; if (U.moq || !mesh.geometry.morphAttributes.position) return; U.moq = beside('mouth', () => mesh.geometry.morphAttributes.position ? mouthArgs(mesh, D) : null); }
export const mouthWaits = (mesh) => { const q = mesh.userData.moq; return !!q && !q.back; };
export function hdMouth(THREE, mesh, H) {
  const g = mesh.geometry, n = g.attributes.position.count, P0 = new Float32Array(n * 3), p = g.attributes.position; for (let i = 0; i < n; i++) { P0[i * 3] = p.getX(i); P0[i * 3 + 1] = p.getY(i); P0[i * 3 + 2] = p.getZ(i); }
  const q = mesh.userData.moq, { mv, pr } = q && q.v ? q.v : mouthMake(...mouthArgs(mesh, H.D)); delete mesh.userData.moq;
'''+body[len(want):]+s[b:]
s=rep(s,"import { NAMES, I } from './mix.mjs';","import { NAMES, I } from './mix.mjs'; import { raw } from './skin.mjs'; import { beside, knows } from './beside.mjs';")
put('src/faces/head.mjs',s)
s=get('src/faces/cast.mjs')
s=rep(s,"import { hdOf, hdDrive, hdMouth, hdMouthSet, hdLash } from './head.mjs';","import { hdOf, hdDrive, hdMouth, hdMouthSet, hdLash, mouthAsk, mouthWaits } from './head.mjs';")
s=rep(s,"import { fxLay, fxHook, fxSet, edgeHook, edgeKey } from './skin.mjs';","import { fxLay, fxHook, fxSet, fxAsk, fxWaits, edgeHook, edgeKey } from './skin.mjs';")
s=rep(s,"import { skinU, skinLay, skinHook,","import { skinU, skinLay, skinAsk, skinWaits, skinHook,")
s=rep(s,"  /* the whole of it on a landed body, for a chapter that lays nothing of its own on its people's materials */\n","""  /* the dearest of it asked for ahead (beside.mjs): `ask` as soon as a body has landed, a part of it a call where `more` is asked; `waits` while it is on its way: who dresses a slice at a time dresses the others first */
  const parts = (LV) => { const w = (k, no) => LV.find(q => q.morphTargetInfluences && q.geometry.morphAttributes.position && q.morphTargetDictionary && k in q.morphTargetDictionary && !(no && no in q.morphTargetDictionary)); return [w('foldNasoLeft'), w('lipMeet0', 'foldNasoLeft')]; };
  function ask(P) { const LV = P && P.ready && P.lv && (P.lv[0] || P.lv[1]); if (!LV || LV.asked > 2) return false;      // (a body of one file carries its face in it)
    if (!LV.asked) { const [hm, mo] = parts(LV); if (!hm) { LV.asked = 3; return false; } LV.asked = 1; if (mo && !(P.face && P.face.of === LV)) mouthAsk(mo, hm.morphTargetDictionary); return true; }
    if (LV.asked === 1) { const mo = parts(LV)[1]; if (mo && mouthWaits(mo)) return false; LV.asked = 2; of(P); return true; } LV.asked = 3; const F = P.face, o = F && F.hd ? F.q : null; if (!o || !o.geometry.morphAttributes.position) return false;
    const who = K.skin ? Object.keys(WHO).find(w => WHO[w].P() === P) : null, S = who && K.skin.of[who]; if (S && !o.geometry.attributes.aSk) skinAsk(o, S); fxAsk(o); return true; }
  const waits = (P) => { const LV = P && P.lv && (P.lv[0] || P.lv[1]); if (!LV || !LV.asked) return false; const o = P.face && P.face.of === LV ? P.face.q : null, mo = LV.asked === 1 ? parts(LV)[1] : null; return !!mo && mouthWaits(mo) || !!o && (fxWaits(o) || skinWaits(o)); };
  /* the whole of it on a landed body, for a chapter that lays nothing of its own on its people's materials */
""")
s=rep(s,"  const API = { of, dress, join,","  const API = { of, dress, ask, waits, join,")
put('src/faces/cast.mjs',s)
def both(part,pairs):
    for p in ('masters/v33.0/parts/'+part,'src/chapters/e5/e5c5.js'):
        if not os.path.exists(R+p): continue
        t=get(p)
        for a,b in pairs: t=rep(t,a,b)
        put(p,t)
# the finale: what is worked out beside the page asked for as each body lands, whoever waits for it dressed last
both('c_yfilm.js',[("for (const P of people) if (P.ready && P.group) { if (!filmLightHook(P, until)) return false;","let late = false; for (const P of people) if (P.ready && P.group) { if (until !== Infinity) { while (FC55.ask(P)) { /* a step of what a worker makes for him */ } if (FC55.waits(P)) { late = true; continue; } } if (!filmLightHook(P, until)) return false;")])
t='masters/v33.0/parts/c_yfilm.js' if os.path.exists(R+'masters/v33.0/parts/c_yfilm.js') else 'src/chapters/e5/e5c5.js'
u=get(t); i=u.index("      lampWarm: (until = Infinity) =>"); j=u.index(" return true; },",i); assert j-i<1500
line=u[i:j+len(" return true; },")]
both('c_yfilm.js',[(line,line[:-len(" return true; },")]+" return late ? 'wait' : true; },\n      /* (v34.0: and what the moving faces need worked out, asked of a worker as each body lands, a step of one of them a call: src/faces/beside.mjs; `wait` above: all that is left waits for it) */\n      listsAsk: () => { for (const P of people) if (FC55.ask(P)) return; },")])
both('d_play.js',[("ready: () => { const r = worldReady() && cutLay(); if (S) S.more = false; if (r && FILMSAPI) { if (FILMSAPI.feetWarm) FILMSAPI.feetWarm(); if (FILMSAPI.lampWarm && !FILMSAPI.lampWarm(performance.now() + 40)) { if (S) S.more = true; return false; } } return r; },","ready: () => { if (FILMSAPI && FILMSAPI.listsAsk) FILMSAPI.listsAsk(); const r = worldReady() && cutLay(); if (S) S.more = false; if (r && FILMSAPI) { if (FILMSAPI.feetWarm) FILMSAPI.feetWarm(); const w = FILMSAPI.lampWarm ? FILMSAPI.lampWarm(performance.now() + 12) : true; if (w !== true) { if (S) S.more = w || true; return false; } } return r; },")])
# the engine: a stage that waits for a worker is asked again in a moment, not at once
s=get('src/main.js')
s=rep(s,"stageMore = () => stage.more === true;","stageMore = () => stage.more || false;")
s=rep(s,"    if (more) pageTurn(gate); else setTimeout(gate, 180);\n","    if (more === true) pageTurn(gate); else setTimeout(gate, more ? 40 : 180);\n")
s=rep(s,"return again(stageMore() ? 8 : 200); }","return again(stageMore() === true ? 8 : stageMore() ? 40 : 200); }")
put('src/main.js',s)
if os.path.exists(R+'docs/SEAMS.md'):
    t=get('docs/SEAMS.md'); t=rep(t,"and is never taken for a world that will not come (the six quiet seconds) |","and is never taken for a world that will not come (the six quiet seconds). `more` may be 'wait': all that is left waits for something made beside the page (a worker's answer), and it is asked again in a twenty-fifth of a second |"); put('docs/SEAMS.md',t)
print('W laid')
