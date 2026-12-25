import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b):
    assert s.count(a)==1,(a[:110],s.count(a)); return s.replace(a,b)
s=load('adopt.mjs')
s=ed(s,"export function adopt(THREE, X, P) {\n  const group = P.isObject3D ? P : P.group;","export function adopt(THREE, X, P, own) {\n  const group = own || (P.isObject3D ? P : P.group);")
s=ed(s,"  const mixer = P.mixer && typeof P.mixer.update === 'function' ? P.mixer : null;","  const mixer = P.mixer && typeof P.mixer.update === 'function' ? P.mixer : null, root = mixer && mixer.getRoot ? mixer.getRoot() : null, ups = []; if (root && root.isObject3D && root !== group) for (let o = root.parent; o && o !== group; o = o.parent) ups.unshift(o);      // (what stands between the group given and the body the takes play on: usually nothing)")
s=ed(s,"main, mixer, b,","main, mixer, ups, b,")
save('adopt.mjs',s)
s=load('index.mjs')
s=ed(s,"if (!adopt(THREE, X, P)) return false; X.keep = null;","if (!adopt(THREE, X, P, X.own)) return false; X.going = null; X.keep = null;")
s=ed(s,"  /* how low their ankles and toes are when a foot is flat:","""  /* (somebody given by a thing over them that stands still while they are walked about under it: the thing that is walked is taken for theirs, once it has gone half a metre) */
  function walked(X) { const U = X.ups; if (!U || !U.length) return; const G = X.group.position, W = X.going || (X.going = { g: [G.x, G.z], u: U.map(o => [o.position.x, o.position.z]), far: U.map(() => 0) }); if (G.x !== W.g[0] || G.z !== W.g[1]) { X.ups = null; return; } U.forEach((o, i) => { const a = W.u[i], b = o.position, s = Math.hypot(b.x - a[0], b.z - a[1]); a[0] = b.x; a[1] = b.z; if (s < 0.5) W.far[i] += s; }); const i = W.far.findIndex(v => v > 0.5); if (i >= 0) { X.own = U[i]; X.P = null; X.tried = 0; X.seen = false; X.k = 0; X.soft = X.trn = X.pc = X.ld = X.hl = X.rk = null; } }
  /* how low their ankles and toes are when a foot is flat:""")
s=ed(s,"const far = !X.carried && !X.o.seat && Math.hypot(_p.x - x, _p.z - z) > 0.2; S.px","const r = Math.hypot(_p.x - x, _p.z - z), far = !X.carried && !X.o.seat && r > 0.2 && r < 1.5; S.not = false; S.px")
s=ed(s,"else if (d > 1e-4) { const gx = x - S.x,","else if (d > 1e-4 && !S.not) { const gx = x - S.x,")
s=ed(s,"S.px += (hx - gx) * u; S.pz += (hz - gz) * u; } } }","S.px += (hx - gx) * u; S.pz += (hz - gz) * u; } }\n      if ((S.px || S.pz) && (Math.hypot(S.px, S.pz) > 1.5 || Math.hypot(_p.x - x - S.px, _p.z - z - S.pz) > 0.7)) { S.px = S.pz = 0; S.not = true; if (X.soft) X.soft.was = null; if (X.eb) X.eb.seen = false; } }      // (not held at all: a take that walks off with the body, or a body walked about under its group. Let be till the next cut)")
s=ed(s,"          for (const n in S.X) { who = n; const X = S.X[n]; X.lit = false; if (!find(X, now)","          for (const n in S.X) { who = n; const X = S.X[n]; X.lit = false; if (X.P && X.group) walked(X); if (!find(X, now)")
save('index.mjs',s); print('eighteen')
