import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; assert s.count(a)==n,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("DUST.b = P.bone[Object.keys(P.bone).find(n => /Spine2$/.test(n))] || P.bone[Object.keys(P.bone).find(n => /Spine1$/.test(n))] || null;", "DUST.b = (P.bone[Object.keys(P.bone).find(n => /LeftShoulder$/.test(n))] || {}).parent || null;"),
 ("float back = (1.0 - smoothstep(-0.105, -0.035, p.z)) * smoothstep(-0.36, -0.12, p.y) * (1.0 - smoothstep(0.20, 0.30, p.y)) * (1.0 - smoothstep(0.12, 0.27, abs(p.x))), side = (1.0 - smoothstep(-0.175, -0.105, p.x)) * smoothstep(-0.13, 0.03, p.y) * (1.0 - smoothstep(0.20, 0.32, p.y)), m",
  "float back = (1.0 - smoothstep(-0.095, -0.035, p.z)) * smoothstep(-0.44, -0.20, p.y) * (1.0 - smoothstep(0.045, 0.105, p.y)) * (1.0 - smoothstep(0.12, 0.25, abs(p.x + 0.05))), side = (1.0 - smoothstep(-0.245, -0.150, p.x)) * smoothstep(-0.19, -0.03, p.y) * (1.0 - smoothstep(0.085, 0.140, p.y)), m"),
])
