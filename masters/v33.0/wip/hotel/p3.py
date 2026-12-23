S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/hotel/'
B_=S+'parts/b_world.js'
s=open(B_,encoding='utf-8').read()
def one(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:120]); s=s.replace(a,b)
i=s.index("      /* the sign on the roof: a steel frame and the red letters lit"); e="      glow(LOB.x, y1 + 2.9, tz - 0.6, 9.0, 0xff4030, 0.22, 'street', gL); }"; j=s.index(e,i)+len(e)
s=s[:i]+"      glow(LOB.x, y1 + 1.6, tz + 1.5, 9.0, 0xff4030, 0.22, 'street', gL); }      // (the red word on the crown, its light)"+s[j:]
one("      vquadZ(mStonePale, zf, Math.min(xa, xb), Math.max(xa, xb), GY_DRIVE, 4.4, 1);\n      solidXZ(Math.min(xa, xb), zf - 0.1, Math.max(xa, xb), zf, 1.2); }\n",
    "      solidXZ(Math.min(xa, xb), zf - 0.1, Math.max(xa, xb), zf, 1.2); }      // (its stone, its pilasters, the function room's window: hotelFoot)\n")
one("quadUV(mShopGlow, [CAFEWIN.x0, CAFEWIN.y0, ST.porch + 0.01], [CAFEWIN.x1, CAFEWIN.y0, ST.porch + 0.01], [CAFEWIN.x1, CAFEWIN.y1, ST.porch + 0.01], [CAFEWIN.x0, CAFEWIN.y1, ST.porch + 0.01]);",
    "quadUV(mShopGlow, [CAFEWIN.x0, CAFEWIN.y0, ST.porch - 0.195], [CAFEWIN.x1, CAFEWIN.y0, ST.porch - 0.195], [CAFEWIN.x1, CAFEWIN.y1, ST.porch - 0.195], [CAFEWIN.x0, CAFEWIN.y1, ST.porch - 0.195]);      // (set back in its opening)")
one("      wallGlowDraw();\n","      wallGlowDraw();\n      forecourtWalls([[1, rowE[0][2]], [-1, rowW[rowW.length - 1][2]]]);\n")
a="      /* the kerbs' things. Far kerb (the lamp posts' line):"
one(a,"      roadThings(XING55);\n"+a)
one("      lookNameW = name;\n      const pg = POOLGAIN[name] || 1;","      lookNameW = name; if (hvKit.v) hvKit.v.U.k.value.y = lightK('street');      // (the hotel's and the viaduct's painted lamps go down with the street's in the morning)\n      const pg = POOLGAIN[name] || 1;")
# the painted tower is retired
i=s.index("    function wTower(seed, floors, bays, lit = 0.42) {"); d=0; k=i
while True:
    c=s[k]
    if c=='{': d+=1
    elif c=='}':
        d-=1
        if d==0: break
    k+=1
gone=s[i:k+2]; pre=s[max(0,i-900):i]
print('REMOVED', len(gone.split('\n')), 'lines; ends:', repr(gone[-160:])); print('BEFORE IT:', repr(pre[-700:])); print('AFTER IT:', repr(s[k+2:k+200]))
s=s[:i]+s[k+2:]
open(B_,'w',encoding='utf-8').write(s)
A=S+'parts/a_head.js'; t=open(A,encoding='utf-8').read(); m=t.index("'w55mstand'"); print(repr(t[m-60:m+60]))
t=t.replace("'w55mstand'","'w55mstand', 'w55road'",1); open(A,'w',encoding='utf-8').write(t)
