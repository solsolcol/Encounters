import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def put(a,b,n=1):
    global s
    c=s.count(a)
    if c!=n: sys.exit('NOT %d: %d x %r'%(n,c,a[:160]))
    s=s.replace(a,b)
put("    function flood53(X, Z) {","""    /* THE NEIGHBOUR'S TUBE: under the awning of the shut shop beside the hotel somebody has left a light on over the shutter; whoever comes along the footway out of the dark comes through it (b_worldl_light.js stTube is its light) */
    const TUBE53 = { m: null };
    function tube53(X, Z) { const x = X + 9.0, y = 2.90, z = Z + 3.16; rbox(mSteelDark, x, y + 0.035, z, 1.30, 0.035, 0.070, 0.006); for (const s of [-1, 1]) rbox(mWhite, x + s * 0.61, y - 0.012, z, 0.035, 0.060, 0.034, 0.005); bar(mSteelDark, [x - 0.40, y + 0.05, z], [x - 0.40, y + 0.17, z - 0.30], 0.008, 5); bar(mSteelDark, [x + 0.40, y + 0.05, z], [x + 0.40, y + 0.17, z - 0.30], 0.008, 5); bar(mAlu, [x + 0.55, y + 0.05, z], [x + 0.55, y + 0.20, z - 0.55], 0.005, 4);
      TUBE53.m = B({ color: 0xe6fff4 }); bar(TUBE53.m, [x - 0.595, y - 0.014, z], [x + 0.595, y - 0.014, z], 0.0135, 10); TUBE53.g = glow(x, y - 0.03, z + 0.03, 1.5, 0xc9f2e2, 0.22, 'street', gL); TUBE53.g2 = glow(x, y - 0.02, z + 0.02, 0.55, 0xe6fff4, 0.30, 'street', gL); }
    function flood53(X, Z) {""")
put("if (FLOOD53.m) FLOOD53.m.color.setRGB(1.0, 0.86, 0.62).multiplyScalar(day ? 0.18 : 0.12 + 1.3 * lightK('street'));","if (FLOOD53.m) FLOOD53.m.color.setRGB(1.0, 0.86, 0.62).multiplyScalar(day ? 0.18 : 0.12 + 1.3 * lightK('street')); if (TUBE53.m) TUBE53.m.color.setRGB(0.80, 1.0, 0.93).multiplyScalar(day ? 0.75 : 0.15 + 1.6 * lightK('street'));")
i=[m.start() for m in re.finditer(r'(?<!function )flood53\(X, Z\);',s)]; assert len(i)==1,i; s=s[:i[0]]+'tube53(X, Z); '+s[i[0]:]
open(p,'w',encoding='utf-8').write(s); print('laid',len(s))
