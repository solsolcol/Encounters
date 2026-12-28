import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:170]))
    s=s.replace(a,b)
# one pale gold, bright even where it is thin, soft at its edge, its threads long (an orange rim and torn tongues made a fireball of it, in play most of all)
put("mix(mix(vec3(0.90, 0.58, 0.17), vec3(1.0, 0.85, 0.46), min(1.0, k * 0.9)), vec3(1.0, 0.68, 0.24), 0.8 * uK.w)","mix(mix(vec3(0.98, 0.76, 0.30), vec3(1.0, 0.89, 0.52), min(1.0, k * 0.9)), vec3(1.0, 0.76, 0.34), 0.8 * uK.w)")
put("float d = smoothstep(0.02, 0.85, f + (n - 0.5) * 2.4); if (d <= 0.0) return 0.0;","float d = smoothstep(0.02, 0.85, f + (n - 0.5) * 1.4); if (d <= 0.0) return 0.0;")
put("vec3((p.x - fr * 0.70) * 0.50 + b * 0.22,","vec3((p.x - fr * 0.70) * 0.34 + b * 0.22,"); put("vec3((p.x - fr * 0.62) * 0.95 + a * 0.3,","vec3((p.x - fr * 0.62) * 0.65 + a * 0.3,")
put("if (c.a < 0.003) discard; oC = vec4(c.rgb, c.a * uK.y) * uK.x; }';\n    function plumeMake","if (c.a < 0.003) discard; oC = vec4(min(vec3(1.0), c.rgb * pow(c.a, -0.28)), c.a * uK.y) * uK.x; }';\n    function plumeMake")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
