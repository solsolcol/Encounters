def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in pairs:
        n=n[0] if n else 1
        assert s.count(a)==n,(p,s.count(a),a[:120]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit('src/films/shots.mjs',[
 ("if (!X) return null; X.t0 = t0; X.t1 = t1;","if (!X) return null; X.of = C; X.t0 = t0; X.t1 = t1;"),      # (the line as it was written: a shot that falls back to one face has an order of its own)
 ("F = X.F || (X.F = { m: [0, 0], d: [0, 0], v: [0, 0], g: 0, at: null })","F = X.F || (X.F = { m: [0, 0], d: [0, 0], v: [0, 0], q: null, g: 0, at: null })"),
 ("ex = Math.atan(l[0]) - ax, ey = Math.atan(l[1]) - ay;\n    X.yaw = y0 - (ax + ex - least(ex, (nr ? 0.13 : 0.09) * w) - Math.atan(F.at * w)); X.pitch = p0 + ay + ey - least(ey, 0.09 * h) - Math.atan(yw * h);",
  "ex = Math.atan(l[0]) - ax, ey = Math.atan(l[1]) - ay, over = [ex - least(ex, (nr ? 0.13 : 0.09) * w), ey - least(ey, 0.09 * h)]; if (whole || !F.q) F.q = [...over, ...over]; else for (const i of [0, 1]) { F.q[i] += (over[i] - F.q[i]) * k(0.12); F.q[i + 2] += (F.q[i] - F.q[i + 2]) * k(0.12); }\n    X.yaw = y0 - (ax + F.q[2] - Math.atan(F.at * w)); X.pitch = p0 + ay + F.q[3] - Math.atan(yw * h);"),
 ("(and nobody is let further from their place than a hand's breadth of the picture, a phone's narrow one above all: past that the lens goes with them)","(and nobody is let further from their place than a hand's breadth of the picture, a phone's narrow one above all: past that the lens goes with them, a quarter of a second late, as a hand does)"),
])
edit('src/films/over.mjs',[
 ("if ((on ? on[2] : null) !== (S.shot ? S.shot.C : S.miss || null))","if ((on ? on[2] : null) !== (S.shot ? S.shot.of || S.shot.C : S.miss || null))"),
])
