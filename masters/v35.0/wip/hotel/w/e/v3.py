import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:170]))
    s=s.replace(a,b)
# its head holds together as it comes: the smoke tore it away for an instant half-way
put("    f = mix(f0, f1, r);\\n  }\\n'","    f = mix(f0, f1, r) + 0.42 * uFc * exp(-sq(q.z / (0.30 * wide)) - sq((q.y - 1.40) / 0.40)) * (1.0 - smoothstep(0.35, 0.95, q.x));\\n  }\\n'")
# his breath: a deeper gold that hides a little more of a pale wall (it burnt out white on it); over one he blesses, light more than mist, and over the face, not the shirt
put("mix(vec3(0.88, 0.60, 0.22), vec3(1.0, 0.88, 0.53), min(1.0, k * 0.9))","mix(mix(vec3(0.90, 0.58, 0.17), vec3(1.0, 0.85, 0.46), min(1.0, k * 0.9)), vec3(1.0, 0.68, 0.24), 0.8 * uK.w)")
put("V.vis ? 0.85 : 0.45, V.vis && SMK.dep ? 1 : 0, gentle);","V.vis ? 0.85 : gentle ? 0.12 : 0.60, V.vis && SMK.dep ? 1 : 0, gentle);")
put("- 0.05 * x * x, p.z - 0.035 * x * cos(","- (0.05 + 0.14 * uK.w) * x * x, p.z - 0.035 * x * cos(")
put("hi.set(fr + 0.10, rm + 0.05 * fr * fr, rm);","hi.set(fr + 0.10, rm + (0.05 + 0.14 * gentle) * fr * fr, rm);")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
