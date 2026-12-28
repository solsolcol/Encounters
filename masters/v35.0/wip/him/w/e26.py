import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 ("  /* where his eyes go at any second, as far as anyone can say: his own way, else the film's */\n",
"""  /* THE PICTURES' OWN CUTS (`film(.., cuts)`: the seconds a list of pictures cuts at). They cut a tenth of a second before the lens under them does, or a hundredth after: he is where that lens is about to be from a picture's first frame, and where it was until its last. (On a way home he stood twelve metres off for two frames of a new picture and then was there; and was gone, a village further, in the last frame of another.) */
  let cuts = null; const LEAP = new Map(), leaps = (p, q) => Math.hypot(q[0] - p[0], q[2] - p[2]) > 0.6;
  function leapIn(a, b) { const k = a.toFixed(3); if (LEAP.has(k)) return LEAP.get(k); let at = null, p = path(a); for (let t = a + 1 / 60; !bad(p) && t < b + 1e-6; t += 1 / 60) { const q = path(t); if (bad(q)) break; if (leaps(p, q)) { let lo = t - 1 / 60, hi = t; for (let i = 0; i < 6; i++) { const m = (lo + hi) / 2, r = path(m); if (bad(r) || leaps(p, r)) hi = m; else lo = m; } at = hi; break; } p = q; } LEAP.set(k, at); return at; }
  function lens(t, e0) { const e = e0 || (path ? path(t) : null); if (!cuts || !path || bad(e)) return e; let a = null, b = null; for (const c of cuts) { if (c <= t + 1e-6) a = c; else { b = c; break; } } let at = null, s = 1; if (a !== null && t - a < 0.3) { const k = leapIn(a, Math.min(a + 0.3, b === null ? 1e9 : b)); if (k !== null && t < k) at = k + 0.004; } if (at === null && b !== null && b - t < 0.3) { const k = leapIn(Math.max(b - 0.3, a === null ? 0 : a), b); if (k !== null && t >= k) { at = k - 0.03; s = -1; } }
    if (at === null) return e; const p = path(at), q = path(at + s * 0.1); if (bad(p)) return e; const w = bad(q) || leaps(p, q) ? 0 : s * (t - at) / 0.1; return [p[0] + (w ? (q[0] - p[0]) * w : 0), p[1], p[2] + (w ? (q[2] - p[2]) * w : 0), p[3], p[4]]; }
  /* where his eyes go at any second, as far as anyone can say: his own way, else the film's */
"""),
 (": path && !(m && m.x != null) ? path(t) : null; };", ": path && !(m && m.x != null) ? lens(t) : null; };"),
 ("return k && k.go ? along(k, q) : path ? path(q) : null; }; t0 =", "return k && k.go ? along(k, q) : path ? lens(q) : null; }; t0 ="),
 ("const e = m && m.go ? along(m, t) : e0; if (!S", "const e = m && m.go ? along(m, t) : lens(t, e0); if (!S"),
 ("film(name, at, mk) { hide(); film = name || null;", "film(name, at, mk, cs) { hide(); film = name || null; cuts = Array.isArray(cs) && cs.length ? cs : null; LEAP.clear();"),
])
ed('src/people/himself.mjs',[
 ("HIM.film(n, way && way(0) ? way : null, (M && M(film.T)) || null); };", "HIM.film(n, way && way(0) ? way : null, (M && M(film.T)) || null, shotsOf(n).map(c => c.t)); };"),
 ("awake: (f, who, T) => (K.awake && K.awake[f] ? K.awake[f](T) : []) }); }", "awake: (f, who, T) => awakeIn(f, T) }); }"),
 ("awake: (name, T) => (K.awake && K.awake[name] ? K.awake[name](T) : []), at:", "awake: awakeIn, at:"),
 ("  function put(X, name, T) {", """  /* the film's list of pictures (`life`: the chapter's own, `filmLife`), those this page draws: he knows their cuts (where he is as one begins and ends: him.mjs `lens`), and his eyes are open as each begins and as it ends, no blink of his within half a second of a cut: a face that opens a picture with its eyes shut was asked "prayer or blink?" */
  const shotsOf = (n) => { const L = K.life && (K.life[n] || K.life[n === 'open' ? 'intro' : 'end' + n]), narrow = K.camera.aspect < 1; return L && Array.isArray(L.shots) ? L.shots.filter(c => c && Number.isFinite(c.t) && !(c.only && (c.only === 'phone') !== narrow)).slice().sort((a, b) => a.t - b.t) : []; };
  const awakeIn = (n, T) => [...((K.awake && K.awake[n] && K.awake[n](T)) || []), ...shotsOf(n).map(c => [c.t - 0.55, c.t + 0.6, 1])];
  function put(X, name, T) {"""),
])
s=open(R+'masters/v32.0/parts/c_zzahim.js',encoding='utf-8').read()
i=s.index("    /* (HIS EYES ARE OPEN AS A PICTURE BEGINS"); j=s.index("    /* (at his altar in all four mornings",i); s=s[:i]+s[j:]
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:120]); s=s.replace(a,b)
one("awake: Object.fromEntries(['open', 'fence', 'turn', 'A', 'B', 'C', 'D'].map(n => [n, himAwake54(n)])),","""/* (no blink of his while it falls to him and he makes up his mind, nor while he tells them how it is to be) */
      life: LIFE54, awake: { open: (T) => [[T.js54o4 - 0.2, T.zv54o3 + 1.5], [T.zv54o4 - 0.05, T.ds54o2 - 0.4], [T.zv54o2 - 0.5, T.zv54o2 + 1.7]] },""")
one("[T.js54o4 - 0.16, { x: 1.72, z: 97.55, ry: 3.4 }]","[T.js54o3 - 0.16, { x: 1.721, z: 97.55, ry: 2.57 }], [T.js54o4 - 0.16, { x: 1.72, z: 97.55, ry: 3.4 }]")
one("[T.zv54o4 + 0.75, null]]","[T.zv54o4 + 0.75, { x: 0.20, z: 94.10, ry: 0.08 }], [T.ds54o2 - 0.45, null]]")
one("[T.ds54o1, T.js54o3 - 0.1, 'desmond']","[T.ds54o1, T.js54o3 - 0.17, 'desmond']"); one("[T.js54o3 - 0.1, T.ly54o3 - 0.1, 'ryan']","[T.js54o3 - 0.17, T.ly54o3 - 0.1, 'ryan']")
one("A: himAltar54, B: himAltar54, D: himAltar54,","""A: himAltar54, D: himAltar54,
          /* (B: "Don't look up": his head comes up at the end of the picture from above, and his eyes go over the eight who do, and back to the boy; on the balcony the boy, then up and out over the rail as he thinks it: "Next time we walk away first") */
          B: (T) => [[T.zv54B4 - 1.0, T.zv54B4 + 1.0, 'mala'], [T.zv54B4 + 1.0, T.zv54B4 + 1.9, 'desmond'], [T.zv54B4 + 1.9, T.zv54B4 + 2.7, 'lily'], [T.zv54B4 + 2.7, T.walk - 0.05, 'ryan'], ...himAltar54(T), [T.zv54B8 + 7.6, T.zv54B8 + 9.3, 'ryan'], [T.zv54B8 + 9.3, T.later, [HX - 2.15, 1.75, 13]]],""")
one("[[T.morning, { x: HX - 3.8, z: -0.45, ry: Math.PI, at: () => HIM54.spot('lily') }], [T.morning + 1.62, null]]","[[T.morning, { x: name === 'D' ? HX - 3.75 : HX - 3.8, z: name === 'D' ? -0.35 : -0.45, ry: Math.PI, at: () => HIM54.spot('lily') }], [T.morning + 1.62, null]]")
open(R+'masters/v32.0/parts/c_zzahim.js','w',encoding='utf-8').write(s); print('ok v32')
p=R+'masters/v31.0/parts/c_zzahim.js'; s=open(p,encoding='utf-8').read(); one("way: himWay53, shot:","way: himWay53, life: LIFE53, shot:"); open(p,'w',encoding='utf-8').write(s); print('ok v31')
