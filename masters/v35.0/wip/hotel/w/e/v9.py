import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:170]))
    s=s.replace(a,b)
put("oC = vec4(vec3(1.0, 0.72, 0.34) * min(1.0, c.a * uK.x), 1.0); return; }","oC = vec4(vec3(1.0, 0.57, 0.20) * min(1.0, c.a * uK.x), 1.0); return; }")
put("smoothstep(0.0, 0.14, T) * exp(-2.3 * max(0.0, T - 0.55)); }","smoothstep(0.0, 0.12, T) * exp(-3.6 * max(0.0, T - 0.42)); }")
# (the mist over one he blesses keeps to the face: none over the hair, none down the shirt)
put("k = plume(o + d * t, fr, tl); if (k <= 0.002) continue;","k = plume(o + d * t, fr, tl); if (uK.w > 0.0 && uTh.z < 0.5) { float y = o.y + d.y * t; k *= mix(1.0, smoothstep(-0.17, -0.02, y) * (1.0 - smoothstep(0.07, 0.21, y)), uK.w); } if (k <= 0.002) continue;")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
