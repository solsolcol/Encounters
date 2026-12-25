import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
# a take that sets off, stops or turns once is the chapter's own from end to end: it is no round, and its stop is already in it
s=ed(s,"  const LEGS = /run|jog","  const ONCE = /start|stop|turn|_to_|begin|halt|settle|enter|exit/i;\n  const LEGS = /run|jog")
s=ed(s,"    const C = clipOf(THREE, X, n), g = gaitOf(THREE, X, n), pc = (X.o.paces && X.o.paces[n]) || (g && g.pace), act = X.acts[n]; if (!C || !pc || !act) return; const D = C.len, t = act.time, back","    if (ONCE.test(n)) { S.n = null; S.m = ww; S.mw = 0; S.own = ww; S.mine = false; S.fits = true; S.fn = null; S.long = v > 0.25 ? 1 : c01(v / 0.25); return; }\n    const C = clipOf(THREE, X, n), g = gaitOf(THREE, X, n), pc = (X.o.paces && X.o.paces[n]) || (g && g.pace), act = X.acts[n]; if (!C || !pc || !act) return; const D = C.len, t = act.time, back")
# a rest is one that stands: its hips as high as the walk's own
s=ed(s,"  function restOf(X) { if (X.rest1 === undefined || X.rest0 !== X.acts) { X.rest0 = X.acts; X.rest1 = null; for (const n in X.acts) if (kindOf(n) === 'stand' && RESTS.test(n) && !ACTS.test(n) && clipOf(THREE, X, n)) { X.rest1 = n; break; } } return X.stood && RESTS.test(X.stood) && !ACTS.test(X.stood) && X.acts[X.stood] ? X.stood : X.rest1; }",
"  const highOf = (X, C) => { if (C.high === undefined) { const m = C.H && C.hipsMid(); _p.set(0, 1, 0).transformDirection(_m4.copy(X.hips.parent.matrixWorld).invert()); C.high = m ? m.x * _p.x + m.y * _p.y + m.z * _p.z : null; } return C.high; };\n  function upright(X, n, W) { const C = X.acts[n] && RESTS.test(n) && !ACTS.test(n) && !ONCE.test(n) && kindOf(n) === 'stand' ? clipOf(THREE, X, n) : null; if (!C) return false; if (!W || !W.H || !C.H) return true; const a = highOf(X, W), b = highOf(X, C); return a > 0 ? b > a * 0.88 && b < a * 1.14 : true; }\n  function restOf(X, W) { if (X.rest1 === undefined || X.rest0 !== X.acts) { X.rest0 = X.acts; X.rest1 = null; for (const n in X.acts) if (upright(X, n, W)) { X.rest1 = n; break; } } return X.stood && upright(X, X.stood, W) ? X.stood : X.rest1; }")
s=ed(s,"rn = less1 > 1e-3 ? restOf(X) : null, T = rn ? clipOf(THREE, X, rn) : null, st = !T && less1 > 1e-3 && X.stood && X.acts[X.stood] ? clipOf(THREE, X, X.stood) : null, tb = T || st;",
"rn = less1 > 1e-3 ? restOf(X, C) : null, T = rn ? clipOf(THREE, X, rn) : null, st0 = !T && less1 > 1e-3 && X.stood && X.acts[X.stood] ? clipOf(THREE, X, X.stood) : null, st = st0 && (!C.H || !st0.H || Math.abs(highOf(X, st0) - highOf(X, C)) < 0.14 * highOf(X, C)) ? st0 : null, tb = T || st;")
# two takes that cross, their root going over with them, are no leap; a root that leaps within a take is one
s=ed(s,"LIST.length = 0; LIST.push(X); L.easePeople(","rootOf(X, d); LIST.length = 0; LIST.push(X); L.easePeople(")
s=ed(s,"  const lifts = (g, w) =>","  function rootOf(X, d) { const E = X.eb, r = E && E.root; if (r && E.seen && d > 1e-4) { const m = E.rS.distanceTo(r.position), leapt = Math.abs(m - (X.rtv || 0)) > 0.006; X.rtv = m; if (E.cur !== X.cur && X.w0 && X.w0[X.cur] > 0.2 && !leapt) E.cur = X.cur; else if (E.cur === X.cur && leapt && m > 0.006) E.cur = null; } else X.rtv = 0; const W = X.w0 || (X.w0 = {}); for (const k in W) W[k] = 0; for (const k in X.w) W[k] = X.w[k]; }\n  const lifts = (g, w) =>")
save('index.mjs',s); print('twentyfive')
