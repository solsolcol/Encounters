# m8.py: part 4: the look over his steps goes between two directions (a thing near him swings as he walks up to it), and lands on a key that rests
D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm2.js', [
 ("""by the angle, in one smooth movement, and his eye keeps to its own way under it; the keys in between give way to
       ones a fifth of a second apart. (Hung on his steps, a look stopped where a step's key stopped, on a bare wall, and set off again.) What comes after t1 looks at `a` itself */
    function f2LookOver(K, t0, t1, a) {
      const n = Math.ceil((t1 - t0) / 0.2), i0 = K.findIndex(k => k.t > t0 - 1e-6), i1 = K.findIndex(k => k.t > t1 + 1e-6), was = K[i0], from = f2ByAngle(f2Keys(K, t0)), put = [];
      for (let i = 0; i <= n; i++) { const t = lp(t0, t1, i / n), p = f2Keys(K, t, true), d = f2Keys(K, t, false), e = p.slice(0, 3);
        put.push({ t, e, a: f2Between(f2ByPoint([...e, from[3], from[4], 2, 0, 0]), [...e, ...a, 0, 0], f2smo(i / n)).slice(3, 6), fp: p[6], fd: d[6], n: was.n }); }
      if (was.t < t0 + 1e-6 && was.stop) put[0].stop = true;
      K.splice(i0, (i1 < 0 ? K.length : i1) - i0, ...put);
    }
""", """by the angle, in one smooth movement, and his eye keeps to its own way under it; the keys in between give way to
       ones a fifth of a second apart. (Hung on his steps, a look stopped where a step's key stopped, on a bare wall, and set off again.) `a` as it is seen from where he stands at t1; what comes after t1 looks at `a` itself */
    function f2LookOver(K, t0, t1, a) {
      const n = Math.ceil((t1 - t0) / 0.2), i0 = K.findIndex(k => k.t > t0 - 1e-6), i1 = K.findIndex(k => k.t > t1 + 1e-6), i2 = i1 < 0 ? K.length : i1, first = K[i0], last = K[i2 - 1], put = [];
      const from = f2ByAngle(f2Keys(K, t0)), to = f2ByAngle([...f2Keys(K, t1).slice(0, 3), ...a, 0, 0], from[3]);
      for (let i = 0; i <= n; i++) { const t = lp(t0, t1, i / n), k = f2smo(i / n), p = f2Keys(K, t, true), d = f2Keys(K, t, false), e = p.slice(0, 3);
        put.push({ t, e, a: f2ByPoint([...e, lp(from[3], to[3], k), lp(from[4], to[4], k), 2, 0, 0]).slice(3, 6), fp: p[6], fd: d[6], n: first.n }); }
      if (first.t < t0 + 1e-6 && first.stop) put[0].stop = true;
      if (last.t > t1 - 1e-6 && last.stop) put[n].stop = true;
      K.splice(i0, i2 - i0, ...put);
    }
"""),
 ("f2LookOver(K, E.drawer - 0.8, E.drawer + 0.45, [kn.x, 0.92, LIV.z0 + 0.4]);", "f2LookOver(K, E.drawer - 0.8, E.drawer + 0.5, [kn.x, 0.92, LIV.z0 + 0.4]);"),
 ("in one movement as he comes to stand there, over 1.25 s:", "in one movement as he comes to stand there, over 1.3 s:"),
])
edit('c_yfilm.js', [
 ("""in one smooth movement, and stays there until t2, a key that looks there itself; his eye keeps to its own way under it */
    function f1LookOver(t, t0, t1, t2, at) {
      if (t <= t0 || t >= t2) return;
      const k = smo(c01((t - t0) / (t1 - t0))), p = yaw.position, q = f1v(at), dx = q[0] - p.x, dy = q[1] - p.y, dz = q[2] - p.z;
""", """in one smooth movement, and stays there until t2, a key that looks there itself; his eye keeps to its own way under it (`at` as it is
       seen from `e1`, where he stands by then: a thing near him swings as he walks up to it) */
    function f1LookOver(t, t0, t1, t2, at, e1) {
      if (t <= t0 || t >= t2) return;
      const k = smo(c01((t - t0) / (t1 - t0))), q = f1v(at), dx = q[0] - e1[0], dy = q[1] - e1[1], dz = q[2] - e1[2];
"""),
 ("() => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5));", "() => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5), [OPEN1.eyeAt[0], GY + EYE, OPEN1.eyeAt[1]]);"),
 ("f1LookOver(t, 4.05, 5.65, 5.7, [HIS.door.x + 0.42, 1.12, LIV.z0]);", "f1LookOver(t, 4.05, 5.65, 5.7, [HIS.door.x + 0.42, 1.12, LIV.z0], [HIS.door.x + 0.22, EYE, -3.25]);"),
])
print('laid')
