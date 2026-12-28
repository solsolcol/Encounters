import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:170]))
    s=s.replace(a,b)
# the light on her: a third of what it was, on her and hardly on the wall behind
put("float q = length(p.yz) / (0.11 + 0.26 * min(1.0, x / 0.9));","float q = length(p.yz) / (0.09 + 0.19 * min(1.0, x / 0.9));")
put("soft ? Math.min(1.2, 1.45 * k) : 0, 1, null, 3.4);","soft ? 0.70 * k : 0, 1, null, 3.4);")
put("oC = vec4(vec3(1.0, 0.70, 0.30) * min(1.0, c.a * uK.x), 1.0); return; }","oC = vec4(vec3(1.0, 0.72, 0.34) * min(1.0, c.a * uK.x), 1.0); return; }")
# nothing of the mist close before the lens (it lay as a beige smudge on his dark shirt)
put("smoothstep(0.06 + 0.26 * uK.w, 0.30 + 0.50 * uK.w, t)","smoothstep(0.06 + 0.50 * uK.w, 0.30 + 0.72 * uK.w, t)")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
