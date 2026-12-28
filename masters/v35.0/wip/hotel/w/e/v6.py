import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:170]))
    s=s.replace(a,b)
IGN="fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))"
Q4="float by() { ivec2 p = ivec2(gl_FragCoord.xy) & 1; return p.y == 0 ? (p.x == 0 ? 0.125 : 0.625) : (p.x == 0 ? 0.875 : 0.375); }\\nvec4 four(vec4 c) { vec2 s = vec2(ivec2(gl_FragCoord.xy) & 1) - 0.5; c -= dFdx(c) * s.x; return c - dFdy(c) * s.y; }\\n"
# the steps of the walk through it: each four pixels take a quarter step apart and are then one (a grain of chance showed as a mesh in the smoke and as saw's teeth down the door's edge)
put("      /* something like a face, as a relief:","      /* (by, four: each four pixels walk a quarter of a step apart, and are laid together at the end: a grain of chance showed as a mesh in the smoke, and as a saw's teeth down the door's edge) */\n      + '"+Q4+"'\n      /* something like a face, as a relief:")
put("j = 0.15 + 0.7 * "+IGN+"; if (uK.w > 0.5)","j = by(); if (uK.w > 0.5)")
put("float w0 = 1.0472 * (float(i) + 1.43 * j)","float w0 = 1.0472 * (float(i) + j)")
put("      + '  if (c.a < 0.003) discard; oC = c * uK.x; }';","      + '  c = four(c); if (c.a < 0.003) discard; oC = c * uK.x; }';")
put("float ridge(float m) { return pow(1.0 - abs(2.0 * m - 1.0), 2.6); }\\n'","float ridge(float m) { return pow(1.0 - abs(2.0 * m - 1.0), 2.6); }\\n"+Q4+"'")
put("st = (b - a) / 22.0, j = 0.1 + 0.8 * "+IGN+"; vec4 c = vec4(0.0);","st = (b - a) / 22.0, j = by(); vec4 c = vec4(0.0);")
put("      + '  if (c.a < 0.003) discard; oC = vec4(min(vec3(1.0),","      + '  c = four(c); if (c.a < 0.003) discard; oC = vec4(min(vec3(1.0),")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
