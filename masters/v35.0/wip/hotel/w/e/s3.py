import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# the red a glow deep in it, broad and quiet, no thin veins (they lay between two steps and came out as a mesh of dots)
put("  hot = pow(1.0 - abs(2.0 * b - 1.0), 5.0) * smoothstep(0.15, 0.85, f + (a - 0.5) * 0.8);\\n  return d; }","  float m = n3(s.yxz * 0.60 + v.yxz * 0.7 + a * 0.5); hot = pow(1.0 - abs(2.0 * m - 1.0), 3.0) * smoothstep(0.20, 0.95, f + (a - 0.5) * 0.8);\\n  return d; }")
put("float st = (b - a) / 24.0, j = fract","float st = (b - a) / 28.0, j = 0.15 + 0.7 * fract")
put("for (int i = 0; i < 24; i++)","for (int i = 0; i < 28; i++)")
# the breath: specks, hardly drawn out, and more ways in the cone
put("(uE.w > 0.5 ? 0.026 : 0.011)","(uE.w > 0.5 ? 0.022 : 0.0065)")
put("mix(0.0014, 0.0040, aR.x * aR.x * aR.x), px = max(1.15,","mix(0.0011, 0.0034, aR.x * aR.x * aR.x), px = max(0.95,")
put("|| (aR.y > 0.46 && aR.y <= 0.80) ? 0.0","|| (aR.y > 0.70 && aR.y <= 0.80) ? 0.0")
put("vec2 c = vec2(aS.w, aR.x) * 2.0 - 1.0; c *= 0.35 + 0.65 * abs(c);","vec2 c = vec2(aS.w, aR.z) * 2.0 - 1.0; c *= 0.40 + 0.60 * abs(c);")
put("+ 0.055 * e * vec3(sin(t * 5.1","+ 0.075 * e * vec3(sin(t * 5.1")
put("sparkLay(S, T, from, dir, 2.4, his ? 0.46 : 0.34, 0.42, 0.90,","sparkLay(S, T, from, dir, 2.3, his ? 0.52 : 0.46, 0.46, 0.92,")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
