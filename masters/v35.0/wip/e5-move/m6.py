# m6.py: the judge's six on e5c1, part 2: the opening and the way home (c_yfilm.js), and two numbers of part 1
D = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/'
def edit(name, pairs):
    s = open(D + name, encoding='utf-8').read()
    for a, b in pairs:
        c = s.count(a); assert c == 1, (name, c, a[:140]); s = s.replace(a, b)
    open(D + name, 'w', encoding='utf-8').write(s)
edit('c_yfilm2.js', [
 ("{ ease: 0.27, fp: 62, fd: 54, n: 'C:tokitchen' }", "{ a: [F2P.tap.x, 1.15, F2P.tap.z], ease: 0.27, fp: 62, fd: 54, n: 'C:tokitchen' }"),
 ("one look over 1.85 s while he rises and takes his first step", "one look over two seconds while he rises and takes his first step"),
 ("f2LookOver(K, Bm.spool, Bm.spool + 1.85, altarAim);", "f2LookOver(K, Bm.spool, Bm.spool + 2.0, altarAim);"),
])
edit('c_yfilm.js', [
 # one look laid over the track, by the angle
 ("    /* the view a phase begins in (the snapshot the engine restores at a film's end), as a key */\n",
  """    /* (v35.0) ONE LOOK LAID OVER THE TRACK: from t0 to t1 his look goes from wherever the track has it to `at`, by the angle, in one smooth movement, and stays there until t2, a key that looks there itself; his eye keeps to its own way under it */
    function f1Look(t, t0, t1, t2, at) {
      if (t <= t0 || t >= t2) return;
      const k = smo(c01((t - t0) / (t1 - t0))), p = yaw.position, q = f1v(at), dx = q[0] - p.x, dy = q[1] - p.y, dz = q[2] - p.z;
      yaw.rotation.y += angTo(yaw.rotation.y, Math.atan2(-dx, -dz)) * k; pitch.rotation.x = lp(pitch.rotation.x, Math.atan2(dy, Math.hypot(dx, dz)), k); camera.updateMatrixWorld(true);
    }
    /* the view a phase begins in (the snapshot the engine restores at a film's end), as a key */
"""),
 # out of the taxi, on a phone: his teacher kept whole until he has turned his face, then one look to Marcus
 ("""        /* THE LENS */
        f1Track(t, openKeys1(T));
""", """        /* THE LENS */
        f1Track(t, openKeys1(T));
        /* (v35.0: on a phone, whose picture holds one of them at a time, his look stays on his teacher until he has turned his face to Marcus, and goes to Marcus with it, over a second) */
        if (isNarrow()) f1Look(t, T.mk1 - 0.88, T.mk1 + 0.12, T.ph1 - 0.2, () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5));
"""),
 ("at: [2.2, GY + 1.5, -1.8], fp: 60, fd: 52, flow: true, turn: true },", "at: [2.2, GY + 1.5, -1.8], atP: [2.2, GY + 1.52, -1.62], fp: 60, fd: 52, flow: true, turn: true },"),
 ("""at: () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5), fp: 60, fd: 52, flow: true, turn: true, stop: true },""",
  """at: () => f1Head(cast.marcus, [OPEN1.meet.x, GY + 1.5, OPEN1.meet.z], 1.5), atP: [2.1, GY + 1.52, -1.52], fp: 60, fd: 52, flow: true, turn: true, stop: true },"""),
])
print('laid')
