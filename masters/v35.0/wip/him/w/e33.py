import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 ("  function turned(a, dt) { S.gy =", "  function turned(a, dt) { S.ask = a; S.gy ="),
 ("  function whole(t, e, m) { const a = asked(t, e, m), ry =", "  function whole(t, e, m) { const a = asked(t, e, m), was = S, ry ="),
 ("hy: a[0], hp: a[1], hd: a[2], gy: a[0], gp: a[1], vy: 0, vp: 0 };", "hy: a[0], hp: a[1], hd: a[2], gy: a[0], gp: a[1], vy: 0, vp: 0, ask: a };"),
])
s=open(R+'src/people/him.mjs',encoding='utf-8').read(); s=s.replace("const a = asked(t, e, m), was = S, ry =","const a = asked(t, e, m), ry ="); open(R+'src/people/him.mjs','w',encoding='utf-8').write(s)
ed('src/people/himself.mjs',[
 ("  function spot(n) { if (typeof n === 'function') return n(); if (Array.isArray(n)) return n; if (n.startsWith('down:')) { const h = spot(n.slice(5)); return h ? [eye.x + (h[0] - eye.x) * 0.36, h[1] - 1.12, eye.z + (h[2] - eye.z) * 0.36] : null; } const h = headOf(n); if (h) { const x = h[0] - eye.x, z = h[2] - eye.z; return Math.hypot(x, z) < 11 && Math.cos(Math.atan2(-x, -z) - K.yaw.rotation.y) > 0.1 ? h : null; }",
  "  /* (from where HE stands: a mark's own place and turn, while one holds; the film's eyes have gone on somewhere else meanwhile, and he turned his back on a friend a metre from him because THEY no longer saw him) */\n  const stood = () => { const S = HIM.state; return S && S.m && (S.m.x != null || S.m.go) ? S : null; };\n  function spot(n) { if (typeof n === 'function') return n(); if (Array.isArray(n)) return n; const S = stood(), ex = S ? S.x : eye.x, ez = S ? S.z : eye.z; if (n.startsWith('down:')) { const h = spot(n.slice(5)); return h ? [ex + (h[0] - ex) * 0.36, h[1] - 1.12, ez + (h[2] - ez) * 0.36] : null; } const h = headOf(n); if (h) { const x = h[0] - ex, z = h[2] - ez; return Math.hypot(x, z) < 11 && (S ? Math.cos(Math.atan2(x, z) - S.B) > -0.5 : Math.cos(Math.atan2(-x, -z) - K.yaw.rotation.y) > 0.1) ? h : null; }"),
 ("p = a === 'lens' ? null : spot(a); if (p) return p; const x = K.pitch.rotation.x,", "p = a === 'lens' ? null : spot(a); if (p) return p; { const S = stood(); if (S && S.ask) { const q = S.m.look || S.m.at, g = typeof q === 'function' ? q() : q; if (g) return g; const [ay, ap] = S.ask, c = Math.cos(ap); return [S.x - Math.sin(ay) * c * 6, S.y + 1.59 + Math.sin(ap) * 6, S.z - Math.cos(ay) * c * 6]; } } const x = K.pitch.rotation.x,"),
])
