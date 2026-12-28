def edit(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p,s.count(a),a[:120]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
edit('src/films/shots.mjs',[
 ("     torch: 0: what light he carries is out for this picture (a share of it; the film's own `torch` for all of them) ·",
  "     key: { side: 45, up: 30, k: 1 }: THE LIGHT ON THEM, from so many degrees round from the lens (+ from the right of the picture, past 90 from behind) and so many over their eyes; `k`: how strong (1: about what the place gives them by night, 2: a lit face, 0.4: a touch); `far` metres off (2.4), `wide` degrees (28), `color`. It is the lamp he carries, stood there for this picture and put back: no light the more, so nothing is made anew; where he carries none that burns it says so. A film's own `key` stands for all of its shots, `key: 0` none\n     torch: 0: what light he carries is out for this picture (a share of it; the film's own `torch` for all of them) ·"),
 ("X.kind === 'over' ? 2.5 : null };","X.kind === 'over' ? 3.2 : null };"),
 ("if (b.bad > 0.05) say(C, t, 'somebody else is cut by an edge","if (b.bad > 0.1) say(C, t, 'somebody else is cut by an edge"),
 ("fov), [], 4); if (bad > 0.05) say(C, t, 'somebody near","fov), [], 4); if (bad > 0.1) say(C, t, 'somebody near"),
 ("  return { open, frame, focus, along, begin:",
  """  /* where the light on them stands (`key`), found once as the shot begins, from where the lens stood then: a lamp does not go with a lens. Back: { at, to, k, f, wide, color } */
  function keyed(X, K1) {
    const O = X.C.key !== undefined ? X.C.key : K1; if (!O) return null; const k = typeof O === 'number' ? { side: O } : O, e = X.kind === 'two' ? (X.G || X.E) : X.kind === 'with' ? X.q.p : X.E;
    if (!X.key) { const a = Math.atan2(X.x - e.x, X.z - e.z) + (pick(k.side) == null ? 40 : pick(k.side)) * RAD, u = (pick(k.up) == null ? 28 : pick(k.up)) * RAD, f = pick(k.far) || 2.4; X.key = { d: [Math.sin(a) * Math.cos(u) * f, Math.sin(u) * f, Math.cos(a) * Math.cos(u) * f], f, k: k.k == null ? 1 : +k.k, wide: (k.wide || 28) * RAD, color: k.color, at: [0, 0, 0], to: [0, 0, 0] }; }
    const Z = X.key; ['x', 'y', 'z'].forEach((n, i) => { Z.to[i] = e[n] - (i === 1 ? 0.06 : 0); Z.at[i] = e[n] + Z.d[i]; }); return Z;
  }
  return { open, frame, focus, along, keyed, say, begin:"""),
])
edit('src/films/over.mjs',[
 ("  const lights = []; function lightsStay(k = 1) { lights.length = 0;","  /* (`key`: that same lamp stood where a shot wants its light, src/films/shots.mjs: its place, its aim, its strength and its cone are numbers handed to the graphics chip each picture, never a new program; every one of them is put back by off()) */\n  const lights = [], lamps = []; function lightsStay(k = 1, key = null) { lights.length = 0; lamps.length = 0;"),
 ("lights.push([o, o.matrixWorldAutoUpdate]); o.matrixWorldAutoUpdate = false; } }\n",
  """lights.push([o, o.matrixWorldAutoUpdate]); o.matrixWorldAutoUpdate = false; }
    if (!key) return true; const l = camera.children.find(q => q.isSpotLight && q.visible && q.target); if (!l) return false; lamps.push([l, l.intensity, l.angle, l.penumbra, l.decay, l.distance, l.color.getHex()]); l.intensity = key.k * key.f * key.f; l.angle = key.wide; l.penumbra = 0.9; l.decay = 2; l.distance = 0; if (key.color != null) l.color.setHex(key.color);
    l.matrixWorld.makeTranslation(key.at[0], key.at[1], key.at[2]); l.target.matrixWorld.makeTranslation(key.to[0], key.to[1], key.to[2]); return true; }
"""),
 ("if (S.D.shots && S.narrow !== narrow) { S.narrow = narrow;","if (S.D.shots && S.narrow !== narrow) { if (S.narrow != null) { S.shot = null; S.miss = null; } S.narrow = narrow;"),
 ("lightsStay(X && X.shot ? (X.C.torch != null ? X.C.torch : O.torch != null ? O.torch : 1) : 1); S.laid = true;",
  "{ const key = X && X.shot ? SH.keyed(X, O.key) : null; if (!lightsStay(X && X.shot ? (X.C.torch != null ? X.C.torch : O.torch != null ? O.torch : 1) : 1, key)) SH.say(X.C, X.t0, 'no lamp of his burns here to light them with (key)'); if (c.event && X && X.shot && !X.C.game) SH.say(X.C, X.t0, 'a game is open under this picture: his own eyes there (eyes), or game: true'); } S.laid = true;"),
 ("function off() { undress(); if (!S.laid) return; for (let i = lights.length - 1;","function off() { undress(); if (!S.laid) return; for (const [l, a, b, c, d, e, h] of lamps) { l.intensity = a; l.angle = b; l.penumbra = c; l.decay = d; l.distance = e; l.color.setHex(h); } lamps.length = 0; for (let i = lights.length - 1;"),
 ("`torch: 0`: what light he carries is not in them","`torch: 0`: what light he carries is not in them, `key`: it stands where they are lit from"),
])
