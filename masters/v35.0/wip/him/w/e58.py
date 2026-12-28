import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; assert s.count(a)==n,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("side = (1.0 - smoothstep(-0.245, -0.150, p.x)) * smoothstep(-0.19, -0.03, p.y) * (1.0 - smoothstep(0.085, 0.140, p.y)), m = max(back, 0.92 * side);", "side = (1.0 - smoothstep(-0.225, -0.115, p.x)) * smoothstep(-0.24, -0.06, p.y) * (1.0 - smoothstep(0.10, 0.15, p.y)), m = max(back, side);"),
 ("n = 0.55 * a + 0.30 * b + 0.15 * c; return clamp(m * smoothstep(0.40 - 0.16 * m, 0.70, n) * (0.55 + 0.45 * c), 0.0, 0.86); }", "n = 0.46 * a + 0.30 * b + 0.24 * c; return clamp(m * smoothstep(0.42 - 0.20 * m, 0.62, n) * (0.42 + 0.58 * c), 0.0, 0.88); }"),
 ("vec3(0.40, 0.375, 0.335) * (0.62 + 0.38 * smoothstep", "vec3(0.62, 0.585, 0.53) * (0.55 + 0.45 * smoothstep"),
])
