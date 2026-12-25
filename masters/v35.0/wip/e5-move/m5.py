# m5.py: the judge's six on e5c1, part 1: the endings' looks (c_yfilm2.js). Unique strings only; each must be found once
P = '/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/e5-move/tree/masters/v29.0/parts/c_yfilm2.js'
s = open(P, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:120])
    s = s.replace(a, b)
# 1. the keys may be read for a named shape of screen
rep("    function f2Keys(K, t) {\n      const nar = f2Narrow();\n", "    function f2Keys(K, t, nar = f2Narrow()) {\n")
# 2. one look laid over his steps
rep("    /* HANDHELD (the plan's 4.4:", """    /* (v35.0) ONE LOOK LAID OVER HIS STEPS: from t0 to t1 his look goes from where the keys have it at t0 to the point `a`, by the angle, in one smooth movement, and his eye keeps to its own way under it; the keys in between give way to
       ones a fifth of a second apart. (Hung on his steps, a look stopped where a step's key stopped, on a bare wall, and set off again.) What comes after t1 looks at `a` itself */
    function f2LookOver(K, t0, t1, a) {
      const n = Math.ceil((t1 - t0) / 0.2), i0 = K.findIndex(k => k.t > t0 - 1e-6), i1 = K.findIndex(k => k.t > t1 + 1e-6), was = K[i0], from = f2ByAngle(f2Keys(K, t0)), put = [];
      for (let i = 0; i <= n; i++) { const t = lp(t0, t1, i / n), p = f2Keys(K, t, true), d = f2Keys(K, t, false), e = p.slice(0, 3);
        put.push({ t, e, a: f2Between(f2ByPoint([...e, from[3], from[4], 2, 0, 0]), [...e, ...a, 0, 0], f2smo(i / n)).slice(3, 6), fp: p[6], fd: d[6], n: was.n }); }
      if (was.t < t0 + 1e-6 && was.stop) put[0].stop = true;
      K.splice(i0, (i1 < 0 ? K.length : i1) - i0, ...put);
    }
    /* HANDHELD (the plan's 4.4:""")
# 3. up from the bag: his eye as it always rose and went; his look one movement from the bag to his altar
rep("""        /* (v35.0: up and round in 1.25 s, 0.9 before: 107 degrees) */
        K.push({ t: Bm.spool + 1.25, e: [F2P.bagAt.x - 0.05, F2EYE.stand, F2P.bagAt.z + 0.02], a: [F2PATH.on[1][0] - 0.9, 1.3, F2PATH.on[1][1] + 0.35], fp: 64, fd: 56, n: 'bar:up' });
""", """        K.push({ t: Bm.spool + 0.9, e: [F2P.bagAt.x - 0.05, F2EYE.stand, F2P.bagAt.z + 0.02], a: [F2PATH.on[1][0] - 0.9, 1.3, F2PATH.on[1][1] + 0.35], fp: 64, fd: 56, n: 'bar:up' });
""")
rep("""        f2WalkKeys(path2, Bm.spool + 1.25, Bm.sit0, F2EYE.stand, { a: glassA, look: altarThen, fp: 66, fd: 58, n: 'bar:tocircle' }).slice(1).forEach(k => K.push(k));
""", """        f2WalkKeys(path2, Bm.spool + 0.9, Bm.sit0, F2EYE.stand, { a: glassA, look: altarThen, lookIn: 0.1, fp: 66, fd: 58, n: 'bar:tocircle' }).slice(1).forEach(k => K.push(k));
        /* (v35.0: from the bag up and along the wall to his altar, one look over 1.85 s while he rises and takes his first step: in two pulls it was 107 degrees in 0.9 s and then as many again) */
        f2LookOver(K, Bm.spool, Bm.spool + 1.85, altarAim);
""")
# 4. B: from the phone to his altar as his teacher asks, and from it to his glass as he answers
rep("""        /* (on his knees at the table with the call open, he turns his back to it and to the kitchen's wall, toward his glass:
           the city's lights over the phone held before him, as his teacher talks) */
        K.push({ t: E.connect, e: [knee[0], knee[1] - 0.02, knee[2]], a: [knee[0] - 0.4, 0.72, knee[2] - 1.5], fp: 58, fd: 52, n: 'B:call' });
        K.push({ t: E.connect + 1.0, e: [knee[0] - 0.02, knee[1] - 0.03, knee[2] + 0.02], a: [knee[0] - 2.1, 0.85, knee[2] + 0.2], fp: 59, fd: 52, n: 'B:turn2' });
        K.push({ t: E.connect + 2.35, e: [knee[0] - 0.03, knee[1] - 0.04, knee[2] + 0.05], a: [knee[0] - 0.7, 0.9, LIV.z1 + 2.8], fp: 60, fd: 52, n: 'B:glass', stop: true });
""", """        /* (on his knees at the table with the call open, he turns his back to it and to the kitchen's wall, toward his glass:
           the city's lights over the phone held before him, as his teacher talks) */
        /* (v35.0: the same way round, unhurried, and each half of it with its reason: over the phone he finds his altar and his teacher's photograph as his teacher asks how long it has been like this; and he looks away from it, to his glass,
           as he answers "Since three.". It was 212 degrees in three seconds, a different wall in every picture) */
        const toAltar = [HIS.altar.x, 0.6, HIS.altar.z - 0.34];
        K.push({ t: E.ph51B1 + 1.1, e: [knee[0] - 0.02, knee[1] - 0.03, knee[2] + 0.02], a: toAltar, fp: 59, fd: 52, n: 'B:call', stop: true });
        K.push({ t: E.zv51B3 - 0.3, e: [knee[0] - 0.02, knee[1] - 0.03, knee[2] + 0.02], a: toAltar, fp: 59, fd: 52, n: 'B:turn2', stop: true });
        K.push({ t: E.zv51B3 + 2.0, e: [knee[0] - 0.03, knee[1] - 0.04, knee[2] + 0.05], a: [knee[0] - 0.7, 0.9, LIV.z1 + 2.8], fp: 60, fd: 52, n: 'B:glass', stop: true });
""")
# 5. C: one look from the tap down to the counter
rep("""{ a: [kn.x + 0.33, 1.05, LIV.z0], aLast: 1.7, ease: 0.27, fp: 62, fd: 54, n: 'C:tokitchen' }""", """{ ease: 0.27, fp: 62, fd: 54, n: 'C:tokitchen' }""")
rep("""        /* (v35.0: he walks up to it looking at the wall over the counter's top, and his look goes down to it once he stands there) */
        K.push({ t: E.drawer + 0.8, e: dr, a: [kn.x, 0.92, LIV.z0 + 0.4], fp: 60, fd: 52, n: 'C:drawer', stop: true });
""", """        K.push({ t: E.drawer + 0.5, e: dr, a: [kn.x, 0.92, LIV.z0 + 0.4], fp: 60, fd: 52, n: 'C:drawer', stop: true });
        /* (v35.0: he walks up to it with his look on the tap, and it goes down to the counter's top in one movement as he comes to stand there, over 1.25 s: it fell 55 degrees in half a second) */
        f2LookOver(K, E.drawer - 0.8, E.drawer + 0.45, [kn.x, 0.92, LIV.z0 + 0.4]);
""")
open(P, 'w', encoding='utf-8').write(s); print('laid')
