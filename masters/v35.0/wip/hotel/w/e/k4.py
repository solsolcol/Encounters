import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# (what b_world.js calls runs before anything at this level has: these are kept on their functions)
put("    const KEYNEAR = { g: null };\n","")
put("const K = kit53(), g = KEYNEAR.g = new THREE.Group()","const K = kit53(), g = keyNear.g = new THREE.Group()")
put("KEYNEAR.q0 = new THREE.Quaternion()","keyNear.q0 = new THREE.Quaternion()")
put("const g = KEYNEAR.g; if (!g) return;","const g = keyNear.g; if (!g) return;"); put("multiply(KEYNEAR.q0)","multiply(keyNear.q0)")
put("    const CUPS53 = { g: null };\n",""); put("const g = CUPS53.g = new THREE.Group()","const g = cups.g = new THREE.Group()"); put("if (CUPS53.g) CUPS53.g.visible = !!on;","if (cups.g) cups.g.visible = !!on;")
put("    const TUBE53 = { m: null };\n",""); put("TUBE53.m = B({","tube53.m = B({"); put("bar(TUBE53.m,","bar(tube53.m,"); put("TUBE53.g = glow(","glow("); put("TUBE53.g2 = glow(","glow("); put("if (TUBE53.m) TUBE53.m.color","if (tube53.m) tube53.m.color")
assert 'TUBE53' not in s.replace('RLTUBE',''), [s[m.start()-30:m.start()+30] for m in re.finditer('TUBE53',s)][:3]; assert 'KEYNEAR' not in s and 'CUPS53' not in s
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
