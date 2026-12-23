S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/hotel/'
def rep(p, pairs):
    s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(p.split('/')[-1],s.count(a),a[:110]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
rep(S+'road.py',[
("for cx, th, en, ar in ((182, 'อโศก', 'Asok', (-1, 0)), (521, 'สุขุมวิท', 'Sukhumvit', (0, -1)), (856, 'พระราม 4', 'Rama IV', (1, 0))):\n    arrow(cx, 92, ar[0], ar[1], 34); mid(d, cx, 212, th, font(74), w);",
 "for cx, th, en, ar, fs in ((182, 'อโศก', 'Asok', (-1, 0), 74), (521, 'สุขุมวิท', 'Sukhumvit', (0, -1), 74), (850, 'พระราม 4', 'Rama IV', (1, 0), 62)):\n    arrow(cx, 92, ar[0], ar[1], 34); mid(d, cx, 212, th, font(fs), w);"),
("'โรงแรม', font(82)","'โรงแรม', font(66)")])
H=S+'parts/b_worldh_hotel.js'
rep(H,[
("x.fillStyle = 'rgba(96,92,86,0.9)'; x.beginPath(); x.roundRect(12, 12, 232, 232, 14); x.fill();","x.fillStyle = 'rgba(96,92,86,0.9)'; x.fillRect(12, 12, 232, 232);"),
# the crown carries the red sign on its face
("    /* painted light, many patches in one drawing:",
 "    /* a flat piece whose picture's corners are given one by one (a picture lying on its side in its sheet) */\n"
 "    function hvUV(mat, a, b, c, d, ua, ub, uc, ud) { const Bt = batchOf(mat), nx = (b[1] - a[1]) * (d[2] - a[2]) - (b[2] - a[2]) * (d[1] - a[1]), ny = (b[2] - a[2]) * (d[0] - a[0]) - (b[0] - a[0]) * (d[2] - a[2]), nz = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]), l = Math.hypot(nx, ny, nz) || 1;\n"
 "      [[a, ua], [b, ub], [c, uc], [a, ua], [c, uc], [d, ud]].forEach(([p, u]) => { Bt.p.push(p[0], p[1], p[2]); Bt.n.push(nx / l, ny / l, nz / l); Bt.u.push(u[0], u[1]); }); }\n"
 "    /* painted light, many patches in one drawing:"),
("{ const zc = tz + 0.9, xa = cx - 2.9, xb = cx + 2.9, yt = y1 + 1.9;","{ const zc = tz + 0.9, xa = cx - 2.9, xb = cx + 2.9, yt = y1 + 2.9;"),
("boxW(K.trim, cx, yt + 0.09, tz + 0.45, 6.2, 0.18, 1.2, 63 & ~2); boxW(K.trim, cx, yt + 0.5, tz + 0.4, 3.4, 0.7, 0.9, 63 & ~34);",
 "boxW(K.trim, cx, yt + 0.09, tz + 0.45, 6.2, 0.18, 1.2, 63 & ~2);\n"
 "          /* the red sign on the crown's face (it stood on a frame behind the parapet, where the crown would hide it from the road): the signs' sheet's own word */\n"
 "          boxW(mSteelDark, cx, y1 + 1.58, zc + 0.05, 5.5, 2.06, 0.1, 63 & ~2); quadPart(mSignsLit, [cx - 2.66, y1 + 0.62, zc + 0.115], [cx + 2.66, y1 + 0.62, zc + 0.115], [cx + 2.66, y1 + 2.54, zc + 0.115], [cx - 2.66, y1 + 2.54, zc + 0.115], SIGN55.hotel);"),
("        /* the red sign's frame: four posts, two rails, their braces */\n"
 "        for (const xx of [-3.2, -1.1, 1.1, 3.2]) { bar(mGalv, [cx + xx, y1, tz - 1.0], [cx + xx, y1 + 4.6, tz - 1.0], 0.06, 6); bar(mGalv, [cx + xx, y1 + 3.6, tz - 1.0], [cx + xx, y1, tz - 2.9], 0.04, 5); }\n"
 "        for (const yy of [1.5, 4.3]) bar(mGalv, [cx - 3.5, y1 + yy, tz - 1.0], [cx + 3.5, y1 + yy, tz - 1.0], 0.05, 6);\n",
 "        /* THE BLADE SIGN on the corner the taxis come from: its two faces read along the road (the crown's faces across it), hung on four arms off the end pier, the word stacked, its Thai\n"
 "           over it (w55road). Its red falls on the pier and the first windows beside it */\n"
 "        if (have('w55road')) { const X = x0 + 0.18, za = tz + 0.62, zb = za + 1.7, ya = 17.6, yb = ya + 4.95; boxW(mSteelDark, X, (ya + yb) / 2, (za + zb) / 2, 0.24, yb - ya + 0.12, zb - za + 0.12, 63);\n"
 "          for (const y of [ya + 0.5, yb - 0.5]) for (const dx of [-0.08, 0.08]) bar(mSteelDark, [X + dx, y, tz + 0.3], [X + dx, y, za], 0.03, 5);\n"
 "          for (const f of [-1, 1]) { const xx = X + f * 0.126, l = f > 0 ? zb : za, r = f > 0 ? za : zb; hvUV(roadSheet(), [xx, ya, l], [xx, ya, r], [xx, yb, r], [xx, yb, l], [1, 1], [1, 0.65625], [0, 0.65625], [0, 1]); }\n"
 "          glow(X, (ya + yb) / 2, (za + zb) / 2, 9.0, 0xff4a30, 0.16, 'street', gDn); wetSrc(X, (ya + yb) / 2, (za + zb) / 2, 1.0, 0xff5038, 0.4); }\n"),
# the road's sheet, shared
("    /* THE ROAD'S OWN THINGS (docs/research/V33.0-STREET.md):",
 "    /* the road's words on one sheet (w55road: masters/v33.0/props/road.py): the direction board, two street name plates, the hotel's blade sign; its material unseen until it lands */\n"
 "    function roadSheet() { if (roadSheet.m) return roadSheet.m; const mR = roadSheet.m = B({ color: 0xc4c4c4 }); mR.visible = false;\n"
 "      loadImageTexture('w55road', 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; mR.map = t; mR.visible = true; mR.needsUpdate = true; }).catch(() => {}); return mR; }\n"
 "    /* THE ROAD'S OWN THINGS (docs/research/V33.0-STREET.md):"),
("if (have('w55road')) { const mR = B({ color: 0xb4b4b4 }); mR.visible = false; hvX(mR,","if (have('w55road')) { const mR = roadSheet(); hvX(mR,"),
("            loadImageTexture('w55road', 'image/webp').then(t => { if (!t || !alive) return; madeTex.push(t); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; mR.map = t; mR.visible = true; mR.needsUpdate = true; }).catch(() => {}); } else waiting.add('w55road'); }\n",
 "          } else waiting.add('w55road'); }\n"),
])
B_=S+'parts/b_world.js'
rep(B_,[
# the deck, its piers and parapets leave for viaduct()
("    /* the railway's deck over the road, on its pillars every 25 m */\n    rbox(mConcrete, LOB.x, 11.0, ST.rail, STLEN * 2, 1.6, 8.5, 0.1);\n    const mPier = M({ map: mConcrete.map || null, color: 0x9a948a, roughness: 0.92, emissive: 0x1e1812 });\n"
 "    for (let px = -600; px <= 600; px += 25) { rbox(mPier, LOB.x + px, 5.2, ST.rail, 1.8, 10.4 - GY_ROAD, 1.8, 0.06); rbox(mPier, LOB.x + px, 10.0, ST.rail, 3.0, 0.8, 7.0, 0.05); }\n",
 "    /* (the railway's deck, its parapets and its pillars every 25 m: viaduct(), b_worldh_hotel.js, called below once the street's light is known) */\n"),
("    for (const zz of [ST.rail - 4.15, ST.rail + 4.15]) runX(LOB.x - STLEN, LOB.x + STLEN, (a, b) => boxW(mConcrete, (a + b) / 2, 12.35, zz, b - a, 1.1, 0.2, 1 | 2 | 16));\n",""),
# the piers' rain pipes bend out round the head
("bar(mGalv, [x + sx * 0.96, 10.1, pz], [x + sx * 0.96, my + 0.3, pz], 0.055, 8);",
 "bar(mGalv, [x + sx * 0.96, 8.2, pz], [x + sx * 0.96, my + 0.3, pz], 0.055, 8); bar(mGalv, [x + sx * 0.96, 8.2, pz], [x + sx * 1.2, 9.2, pz], 0.055, 8); bar(mGalv, [x + sx * 1.2, 9.2, pz], [x + sx * 1.2, 10.0, pz], 0.055, 8);"),
# the tower
("      const mFace = B({ map: tex(done(THREE, wTower(55300, 13, 8), false)) }), mSide = B({ map: tex(done(THREE, wTower(55301, 13, 7, 0.3), false)) });\n",""),
("      quadUV(mFace, [x0, y0, tz], [x1, y0, tz], [x1, y1, tz], [x0, y1, tz]);\n      quadUV(mSide, [x1, y0, tz], [x1, y0, tz - STX.deep], [x1, y1, tz - STX.deep], [x1, y1, tz]);\n      quadUV(mSide, [x0, y0, tz - STX.deep], [x0, y0, tz], [x0, y1, tz], [x0, y1, tz - STX.deep]);\n      boxW(mConcrete, LOB.x, y1 + 0.6, tz - 0.15, STX.hw * 2 + 0.2, 1.2, 0.3, 1 | 4 | 8 | 16);\n",
 "      viaduct(); hotelTower(tz, x0, x1, y0, y1); hotelFoot();          // (b_worldh_hotel.js)\n"),
])
s=open(B_,encoding='utf-8').read()
i=s.index("      /* the sign on the roof: a steel frame and the red letters lit"); j=s.index("      glow(LOB.x, y1 + 2.9, tz - 0.6, 9.0, 0xff4030, 0.22, 'street', gL); }",i)
print(repr(s[i:j+90]))
