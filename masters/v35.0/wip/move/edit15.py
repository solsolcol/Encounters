"""edit15.py: after the check on DIR's third staging"""
exec(open('/tmp/claude-0/s/917798009212/scratchpad/ag/move/edit4.py').read().split("Y=E('c_yfilm.js')")[0])
Y=E('c_yfilm.js')
Y.cut("    function fromWaist(P, a) { if (!(Math.abs(a) > 1e-4)) return;","    function sitF(P, n, q, t, T) {",
"""    /* (undone before anything poses them again: a bone a take does not move is not written anew, and a turn laid on it stays: v11.5) */
    const WAIST = new Map(); function waistBack() { for (const [b, q] of WAIST) b.quaternion.copy(q); WAIST.clear(); }
    function fromWaist(P, a) { if (!(Math.abs(a) > 1e-4)) return; const B = P.waist54 || (P.waist54 = (() => { const L = []; let b = P.hips; while (b) { b = b.children.find(c => c.isBone && /Spine/.test(c.name)); if (b) L.push(b); } return L; })()); for (const b of B) { WAIST.set(b, b.quaternion.clone()); P.group.updateWorldMatrix(true, true); b.parent.getWorldQuaternion(_swP); _swQ.setFromAxisAngle(_swY, a / B.length); b.quaternion.premultiply(_swP).premultiply(_swQ).premultiply(_swP.invert()); b.updateWorldMatrix(false, true); } }
""",'waist')
Y.rep("    function ringF(t, T) { for (const n of RING.order) { const P = cast[n];","    function ringF(t, T) { waistBack(); for (const n of RING.order) { const P = cast[n];",'waist back')
Y.rep("return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t, T); });","return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t, T); }, null, waistBack);",'end back')
# aims
Y.rep("I.lily.push({ a: -3, b: T.ly54o1 - 0.5, to: 'benny', soft: 0.8 },","I.lily.push({ a: -3, b: T.ly54o1 - 0.75, to: 'benny', soft: 0.8 },",'lily a')
Y.rep("        if (w && I[w]) I[w].push({ a: T[key] - RTURN.lead,","        if (w && I[w]) I[w].push({ a: T[key] - (key === 'ly54o1' ? -0.05 : RTURN.lead),",'lily lead')
Y.rep("{ a: T.ly54o2 + 0.35, b: T.ly54o2 + 3.0, to: 'me' }); }","{ a: T.ly54o2 + 0.35, b: T.ly54o2 + 1.05, to: 'me' }, { a: T.ly54o2 + 3.1, b: T.ly54o2 + 5.2, to: 'me' }); }      // (he goes round behind her: she lets him go by, and finds him again on the other side)",'rose looks')
# D
Y.rep("up = smo(c01((u - 3.7) / 0.9)) * (1 - smo(c01((t - T.zv54D3 - 1.6) / 0.8))), him = smo(c01((t - T.zv54D3 - 1.7) / 1.0)) * (1 - smo(c01((t - T.zv54D3 - 5.4) / 1.2)));","up = smo(c01((u - 3.7) / 1.1)) * (1 - 0.75 * smo(c01((t - T.zv54D3 - 1.4) / 1.4)));",'benny up')
Y.rep("const e = runEye(); if (J2 && J2.ready && J2.head) J2.head.getWorldPosition(_fvC); else _fvC.set(e[0], 1.5, e[2]); lookMix(P, [[[_fvC.x, _fvC.y, _fvC.z], up], [[e[0], 1.55, e[2]], him]], 0.78);","if (up > 0.002 && J2 && J2.ready && J2.head) { J2.head.getWorldPosition(_fvC); lookMix(P, [[[_fvC.x, _fvC.y, _fvC.z], up]], 0.78); }",'benny looks')
Y.rep("he looks up as Jason comes down beside him, and then at the one who told them it was nothing) */","he looks up as Jason comes down beside him, and lets it sink again) */",'words')
Y.rep("benny: { v: 1.78, j: 0.98, A: 0.75, d: 0.5 }","benny: { v: 1.7, j: 0.98, A: 0.8, d: 0.5 }",'benny v')
Y.rep("desmond: { v: 2.9, j: 0.46, A: 0.7,","desmond: { v: 2.8, j: 0.46, A: 0.85,",'desmond A')
Y.rep("meiling: { v: 2.4, j: 0.6, A: 0.7, r: 0.6, D: 1.0,","meiling: { v: 2.3, j: 0.6, A: 0.75, r: 0.6, D: 1.1,",'ml A')
Y.rep("mala: { v: 1.9, j: 0.92, A: 0.75, r: 0.5, D: 1.15,","mala: { v: 1.85, j: 0.92, A: 0.75, r: 0.5, D: 1.3,",'mala')
Y.done()
H=E('c_yhome.js')
H.rep("      lily: [[T.ly54o1 - 0.75, 1.9, 135], [T.ry54o1 + 0.35, 1.9, 205], [T.ly54o2 - 0.4, 1.5, 262], [T.ly54o2 + 2.2, 2.0, 340],","      lily: [[T.ly54o1 - 1.15, 1.9, 135], [T.ry54o1 + 0.35, 1.9, 205], [T.ly54o2 + 2.35, 2.2, 330],",'lily')
H.rep("    function lookIn(n, to, t, t0, t1, reach = 0.8, inn = 0.9, out = 1.1) { const P = cast[n]; if (!P || !P.ready || t <= t0 || t >= t1 + out) return; const at = headNow(to); if (at) lookNow(P, at, smo(c01((t - t0) / inn)) * (1 - smo(c01((t - t1) / out))), reach, 0); }","    /* (28 Dec 2026: two looks that follow one another overlap, and the later one was laid over the earlier: the face went from the wall to him in one picture. All of a person's looks of this moment are gathered, and laid once, between them: `looksLay`, at the end of a frame) */\n    const LOOKING = new Map();\n    function lookIn(n, to, t, t0, t1, reach = 0.8, inn = 0.9, out = 1.1) { const P = cast[n]; if (!P || !P.ready || t <= t0 || t >= t1 + out) return; const at = headNow(to), k = smo(c01((t - t0) / inn)) * (1 - smo(c01((t - t1) / out))); if (!at || !(k > 0.002)) return; const L = LOOKING.get(n) || LOOKING.set(n, []).get(n); L.push([at, k]); L.reach = Math.max(L.reach || 0, reach); }\n    function looksLay() { for (const [n, L] of LOOKING) lookMix(cast[n], L, L.reach); LOOKING.clear(); }",'lookIn')
H.done()
s=load('c_yhome.js'); import re
print([m.start() for m in re.finditer('lookIn\\(', s)].__len__())
