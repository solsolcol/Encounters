import sys
T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tree/masters/v33.0/parts/'
def ed(f,pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: raise SystemExit(f'{f}: {n} times: {a[:110]}')
        s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s); print(f,len(pairs),'edits')
ed('b_world.js',[("        bar(mACBody, [X - sx * 0.08, y0 + 0.1, pz], [X - sx * 0.08, y1 - 0.2, pz], 0.05, 8);","        bar(mACBody, [X - sx * 0.08, y0, pz], [X - sx * 0.08, y1 - 0.2, pz], 0.05, 10); drainFoot(X - sx * 0.08, y0, pz, 0.05, -sx, 0.08);")])
ed('b_worldh_hotel.js',[("drainFoot(xo(0.09), GY_DRIVE, ST.porch + 6.1, 0.055, f);","drainFoot(xo(0.09), GY_DRIVE, ST.porch + 6.1, 0.055, f, 0.09);")])
ed('b_worldy_near.js',[("    function drainFoot(x, y, z, r, f = 0) {","    function drainFoot(x, y, z, r, f, d) {"),("if (f) hvX(mStreak, x - f * (r + 0.012), z - 0.2, z + 0.2, y + 0.02, y + 1.1, f); }","hvX(mStreak, x - f * (d - 0.014), z - 0.2, z + 0.2, y + 0.02, y + 1.1, f); }")])
