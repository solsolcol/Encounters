import os,sys
D=sys.argv[1]+'/'
def ed(f,pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,a[:110],s.count(a)); s=s.replace(a,b)
    open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
ed('index.mjs',[
 ("S.ux = S.uz = S.rx = S.rz = S.v2 = S.dc = 0; S.n = 0; X.speed = 0; } else { G.x = x - S.ex; G.z = z - S.ez; } return; }",
  "S.ux = S.uz = S.rx = S.rz = S.v2 = S.dc = 0; S.n = 0; S.kick = false; S.kx = S.kz = S.wx = S.wz = 0; X.speed = 0; } else { G.x = x - S.ex - (S.kx || 0); G.z = z - S.ez - (S.kz || 0); } return; }"),
 ("S.ux = S.uz = S.rx = S.rz = 0; X.speed = 0; return; }\n    const walking","S.ux = S.uz = S.rx = S.rz = 0; S.kick = false; S.kx = S.kz = S.wx = S.wz = 0; X.speed = 0; return; }\n    const walking"),
 ("    if (S.on) { const T = S.T = rv > 0.08",
  "    /* a corner taken in one picture, a way that leaps on and halts, a stop from full speed that began by itself: the body keeps the speed it had and comes over to the new one in half a second, up to a hand's breadth off its way meanwhile, as anybody cuts a corner or comes to rest over feet that have stopped already */\n    { const dx = rx - S.rx, dz = rz - S.rz; if (!S.kick && !S.on && X.o.soft !== false && walking && S.n > 1 && S.v > 0.2 && Math.hypot(dx, dz) > 0.06 + 10 * d) { S.kick = true; S.kx = S.kz = S.wx = S.wz = 0; }\n      if (S.kick) { if (!S.on) { S.wx += dx; S.wz += dz; } const W = 5, f = Math.exp(-W * d), cx = S.wx + W * S.kx, cz = S.wz + W * S.kz; S.kx = (S.kx + cx * d) * f; S.kz = (S.kz + cz * d) * f; S.wx = cx * f - W * S.kx; S.wz = cz * f - W * S.kz; const e = Math.hypot(S.kx, S.kz); if (e > 0.2) { S.kx *= 0.2 / e; S.kz *= 0.2 / e; } if (e < 0.002 && Math.hypot(S.wx, S.wz) < 0.03) { S.kick = false; S.kx = S.kz = S.wx = S.wz = 0; } } }\n    if (S.on) { const T = S.T = rv > 0.08"),
 ("      G.x = x - S.ex; G.z = z - S.ez; X.speed = Math.hypot(S.ux, S.uz); } else { X.speed = rv; } S.v2 = S.v;",
  "      G.x = x - S.ex - (S.kx || 0); G.z = z - S.ez - (S.kz || 0); X.speed = Math.hypot(S.ux, S.uz); } else if (S.kick) { G.x = x - S.kx; G.z = z - S.kz; X.speed = Math.hypot(rx - S.wx, rz - S.wz); } else { X.speed = rv; } S.v2 = S.v;"),
])
print('eight')
