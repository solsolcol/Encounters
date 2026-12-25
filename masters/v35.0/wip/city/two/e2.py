# e2.py : the walls', the porch's and the table's edits (unique strings only)
T='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city/two/tree/masters/v33.0/parts/'
def ed(f,pairs):
    s=open(T+f,encoding='utf-8').read()
    for a,b in pairs:
        n=s.count(a)
        if n!=1: raise SystemExit(f'{f}: {n} times: {a[:110]}')
        s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s); print(f,len(pairs),'edits')
s=open(T+'b_world.js',encoding='utf-8').read()
i=s.index("      place('bkPlate', 'w55dish'"); j=s.index("      place('bkPhone', 'w55handset'"); old=s[i:j]; print(old.count('\n'),'lines taken: plate, saucer, cup, napkin'); s=s[:i]+"      cafeTable(tx, tz, top);      // (his plate, his napkin, his cup on its saucer, and the shade of each: b_worldy_near.js)\n"+s[j:]
open(T+'b_world.js','w',encoding='utf-8').write(s)
ed('b_world.js',[
 ("    { const [tx, tz] = BKT, top = 0.752;\n","    { const [tx, tz] = BKT, top = 0.7503;\n"),
 ("    const mTableTop = M({ color: 0xb8b3a9, roughness: 0.5, metalness: 0 });     //","    const mTableTop = M({ map: tex(done(THREE, wVeneer(55372, [188, 168, 140], 1024), false)), color: 0xf2f0ec, roughness: 0.44, metalness: 0 });     // (25 Dec 2026: pale ash, its grain across the table: it was a blank sheet)"),
 ("      lathe(mTableTop, [[0.0, 0], [0.4, 0], [0.4, 0.03], [0.0, 0.03]], tx, 0.72, tz, 28);\n",
  "      lathe(mTableTop, [[0.0, 0], [0.386, 0], [0.396, 0.004], [0.4, 0.012], [0.4, 0.02], [0.3975, 0.0265], [0.393, 0.03]], tx, 0.72, tz, 96); { const g = new THREE.CircleGeometry(0.3935, 96); g.rotateX(-Math.PI / 2); _rm.makeTranslation(tx, 0.75, tz); geo(mTableTop, g, _rm); }\n"),
 ("        glow(x, y - 0.112, z, 0.21, 0xfff0d8, 0.42, 'lobby', gLin);      //","        haloOn(glow(x, y - 0.006, z, 0.30, 0xfff0d8, 0.42, 'lobby', gLin));      // (25 Dec 2026: round the lamp itself, read a hand nearer than it stands: under it, it hung in the air)"),
 ("const mCloth = [0x9a4a42, 0xd6d2c8, 0x44566e, 0xb09a6a, 0x5c6a60]","const mCloth = [0x9a4a42, 0xd6d2c8, 0x44566e, 0x2f6a74, 0x5c6a60]"),
 ("          const px = u1 - 0.55, py = sh + 0.95, zA = Math.min(Z(0.15), Z(0.85)), zB = Math.max(Z(0.15), Z(0.85));\n          for (const dx of [-0.032, 0.032]) quadPart(mCross, [px + dx, py - 0.35, zA], [px + dx, py - 0.35, zB], [px + dx, py + 0.35, zB], [px + dx, py + 0.35, zA], CROSSCELL);\n          const zc = (zA + zB) / 2; boxW(mCrossBox, px, py, zc, 0.05, 0.623, 0.24, 63); boxW(mCrossBox, px, py, zc, 0.05, 0.24, 0.623, 63);\n          bar(mSteelDark, [px, py, Z(0)], [px, py, Z(0.22)], 0.02, 6);\n",
  "          const px = u1 - 0.55, py = sh + 0.95; crossSign(px, py, Z(0.15), Z(1.05), Z(0));\n"),
 ("    function hangSign(x, zf, f, y0, i, k) { const w","    function hangSign(x, zf, f, y0, i, k) { if (i === 13 && f < 0 && Math.abs(x - LOB.x + 43.7) < 0.4) i = 4;      // (25 Dec 2026: seen from the lobby past a neighbour's awning, PHOTO, its letters lying on their sides, read back to front: this one is the laundry's)\n      const w"),
 ("        rbox(mCarpetRed, bx, by + 0.2, bz, 1.0, 0.06, 0.6, 0.01);\n        for (const [wx, wz] of [[-0.42, -0.24], [0.42, -0.24], [-0.42, 0.24], [0.42, 0.24]]) latheX(mBlackRub, [[0.06, 0], [0.06, 0.03], [0.0, 0.03]], bx + wx, by + 0.07, bz + wz, 1, 12);\n        for (const sx of [-0.48, 0.48]) bar(mBrass, [bx + sx, by + 0.23, bz], [bx + sx, by + 1.85, bz], 0.018, 10);\n        bar(mBrass, [bx - 0.48, by + 1.85, bz], [bx + 0.48, by + 1.85, bz], 0.02, 10);\n        for (const sx of [-0.48, 0.48]) bar(mBrass, [bx + sx, by + 0.24, bz - 0.29], [bx + sx, by + 0.24, bz + 0.29], 0.012, 8);\n",
  "        trolley(bx, by, bz);\n"),
])
s=open(T+'b_world.js',encoding='utf-8').read(); k=s.index("bar(mACBody, [X - sx * 0.08, y0 + 0.1, pz]") if "bar(mACBody, [X - sx * 0.08, y0 + 0.1, pz]" in s else -1; print('second pipe at',k, s[k-200:k+260].replace('\n','|') if k>0 else [m for m in __import__('re').findall(r'bar\(mACBody, \[X[^;]{0,120}',s)][:6])
ed('b_worldh_hotel.js',[
 ("            rbox(mACBody, xo(0.095), y - 0.02, z, 0.07, 0.34, 0.2, 0.012); latheX(mBracket, [[0.0, 0], [0.086, 0], [0.086, 0.03], [0.078, 0.046], [0.0, 0.046]], xo(0.13), y + 0.035, z, f, 18);\n            latheX(mDial, [[0.0, 0], [0.068, 0], [0.066, 0.006], [0.0, 0.008]], xo(0.176), y + 0.035, z, f, 18); boxW(mSteelDark, xo(0.186), y + 0.058, z, 0.004, 0.02, 0.072, fs); boxW(mSteelDark, xo(0.186), y + 0.008, z, 0.004, 0.006, 0.05, fs); boxW(mSteelDark, xo(0.134), y - 0.13, z, 0.006, 0.05, 0.12, fs); }\n",
  "            wallMeter(xo, y, z, f, c * 3 + r * 2 + (sx > 0 ? 1 : 0)); }\n"),
 (", mDial = M({ color: 0xefece0, roughness: 0.55, emissive: 0x151411 });",";"),
 ("          bar(mACBody, [xo(0.09), GY_DRIVE + 0.1, ST.porch + 6.1], [xo(0.09), top - 0.2, ST.porch + 6.1], 0.055, 8);","          bar(mACBody, [xo(0.09), GY_DRIVE, ST.porch + 6.1], [xo(0.09), top - 0.2, ST.porch + 6.1], 0.055, 10); drainFoot(xo(0.09), GY_DRIVE, ST.porch + 6.1, 0.055, f);"),
])
