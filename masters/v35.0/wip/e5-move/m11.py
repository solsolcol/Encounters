D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm2.js', [
 ("""      const from = f2ByAngle(f2Keys(K, t0)), to = f2ByAngle([...f2Keys(K, t1).slice(0, 3), ...a, 0, 0], from[3]);
      for (let i = 0; i <= n; i++) { const t = lp(t0, t1, i / n), k = f2smo(i / n), p = f2Keys(K, t, true), d = f2Keys(K, t, false), e = p.slice(0, 3);
        put.push({ t, e, a: f2ByPoint([...e, lp(from[3], to[3], k), lp(from[4], to[4], k), 2, 0, 0]).slice(3, 6), fp: p[6], fd: d[6], n: first.n }); }
""", """      const from = f2ByAngle(f2Keys(K, t0)), to = f2ByAngle([...f2Keys(K, t1).slice(0, 3), ...a, 0, 0], from[3]);
      const ago = f2ByAngle(f2Keys(K, t0 - 0.06), from[3]), on = first.stop ? 0 : (t1 - t0) / 0.06;                         // (his look is not stopped to begin it: what it was doing at t0 runs out within it)
      for (let i = 0; i <= n; i++) { const u = i / n, t = lp(t0, t1, u), p = f2Keys(K, t, true), d = f2Keys(K, t, false), e = p.slice(0, 3), g = (j) => lp(from[j], to[j], f2smo(u)) + (from[j] - ago[j]) * on * u * (1 - u) * (1 - u);
        put.push({ t, e, a: f2ByPoint([...e, g(3), g(4), 2, 0, 0]).slice(3, 6), fp: p[6], fd: d[6], n: first.n }); }
"""),
 ("f2LookOver(K, E.drawer - 0.66, E.drawer + 0.62, [kn.x, 0.92, LIV.z0 + 0.4]);", "f2LookOver(K, E.drawer - 0.8, E.drawer + 0.62, [kn.x, 0.92, LIV.z0 + 0.4]);"),
 ("in one movement as he comes to stand there, over 1.3 s:", "in one movement as he comes to stand there, over 1.4 s:"),
])
print('laid')
