import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
# the number cut into the tag, not drawn on it: thin edges
put("no(4, 5, 'rgba(255,214,140,0.55)', 15); no(-2, -3, 'rgba(34,14,2,0.90)', 15); no(0, 0, '#5a3208', 10); no(1.5, 2, '#cdbf9c', 0); no(2.5, 3.5, 'rgba(236,226,196,0.80)', 0);","no(2.6, 3.2, 'rgba(255,216,146,0.42)', 7); no(-1.4, -1.8, 'rgba(38,16,2,0.85)', 8); no(0, 0, '#5a3208', 5); no(0.8, 1.2, '#b9a985', 0); no(2.2, 3.0, 'rgba(226,214,182,0.78)', 0);")
# somebody sits on the bed's edge, not in its middle
put("RLU.uSit.value.set(b.cx - 0.20, b.zb + 1.16, 0.058 * k, 0.21);","RLU.uSit.value.set(b.cx - 0.37, b.zb + 1.18, 0.085 * k, 0.25);")
put("uSit: { value: new THREE.Vector4(0, 0, 0, 0.21) },","uSit: { value: new THREE.Vector4(0, 0, 0, 0.25) },")
put("flood: 84, tube: 9.5 };","flood: 84, tube: 30 };")
put("day) RLU.uStO.value.set(0.5, 0, 0.6, 0);","day) RLU.uStO.value.set(0.5, 0, 1.6, 0);")
put("1.5, 0xc9f2e2, 0.22, 'street', gL); glow(x, y - 0.02, z + 0.02, 0.55, 0xe6fff4, 0.30, 'street', gL); }","1.7, 0xc9f2e2, 0.30, 'street', gL); glow(x, y - 0.02, z + 0.02, 0.60, 0xe6fff4, 0.42, 'street', gL); }")
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
