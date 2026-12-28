import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# the breath's body: many faint soft puffs, none of them seen by itself; fainter where one looks along it with his own eyes (it had burst on the wall like a fire)
put("mist = aR.y > 0.80;","mist = aR.y > 0.62;"); put(" || (aR.y > 0.70 && aR.y <= 0.80) ? 0.0"," ? 0.0")
put("k *= 0.21; }","k *= uE.w > 0.1 ? 0.020 : 0.062; }")
put("vQ = vec3(position.x * (1.0 + e), position.y, e);","if (mist) e = 0.0; vQ = vec3(position.x * (1.0 + e), position.y, mist ? -1.0 : e);")
put("vec2 q = vec2(max(abs(vQ.x) - vQ.z, 0.0), vQ.y);","bool mist = vQ.z < -0.5; vec2 q = mist ? vQ.xy : vec2(max(abs(vQ.x) - vQ.z, 0.0), vQ.y);")
put("float i = (1.0 - r) * (1.0 - r), a = min(1.0, vA * i);","float i = (1.0 - r) * (1.0 - r); if (mist) i *= (1.0 - r) * (1.0 - r); float a = min(1.0, vA * i);")
put("oC = vec4(mix(uC.rgb, vec3(1.0, 0.97, 0.86), 0.55 * i * i * min(1.0, vA)) * a, a);","oC = vec4(mix(uC.rgb, vec3(1.0, 0.97, 0.86), mist ? 0.0 : 0.55 * i * i * min(1.0, vA)) * a, a);")
put("sparkLay(S, T, from, dir, 2.3, his ? 0.52 : 0.46, 0.46, 0.92, k, w ? BREATH_C : BREATH_C_VIS);","sparkLay(S, T, from, dir, 2.3, his ? 0.52 : 0.46, 0.46, 0.92, k, w ? BREATH_C : BREATH_C_VIS, his ? 0.25 : 0);")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
