S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'
p=S+'ag/rows/parts/b_world.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
rep("const mCloth = [0xc84a3a, 0xe8e4d8, 0x3a5a8a, 0xd8b440, 0x5a8a5a].flatMap(", "const mCloth = [0x9a4a42, 0xd6d2c8, 0x44566e, 0xb09a6a, 0x5c6a60].flatMap(")   
rep("e = 30.0 * max(dot(n, L) * inversesqrt(d2), 0.0) * smoothstep(-3.0, 1.0, L.y) / (d2 + 8.0);',", "e = 34.0 * max(dot(n, L) * inversesqrt(d2), 0.0) * smoothstep(-3.0, 1.0, L.y) / (d2 + 8.0); e /= 1.0 + 0.6 * e;',")
open(p,'w',encoding='utf-8').write(s)
p=S+'ag/rows/parts/b_worldr_rows.js'; s=open(p,encoding='utf-8').read()
rep("          if (R() < 0.42) { const ly = y0 + 2.45, lz = Z(0.8);", "          if (R() < 0.34) { const ly = y0 + 2.45, lz = Z(0.8);")
open(p,'w',encoding='utf-8').write(s); print('p4 in')
