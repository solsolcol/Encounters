S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/hotel/'
H=S+'parts/b_worldh_hotel.js'; s=open(H,encoding='utf-8').read()
def one(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
def cut(a,b,new=''):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]); i=s.index(a); j=s.index(b,i)+len(b); s=s[:i]+new+s[j:]
# fewer drawings: the roof's things nobody on the road can see, the pictures that are the same paint
one("            if (r2 > 0.55) fq(mStreak, lx - 0.3, lx + 0.3, yb - 0.75, yb + 0.02, tz + 0.014, 1); } }\n","} }\n")
one("        orientQ(mConcrete, [x0, y1 + 0.02, tz], [x1, y1 + 0.02, tz], [x1, y1 + 0.02, tz - STX.deep], [x0, y1 + 0.02, tz - STX.deep], true);\n","")
cut("        for (const px of [-8.6, -5.4]) { boxW(mACBody, cx + px, y1 + 1.55, tz - 7.6","lathe(mTank, [[0.0, 0], [0.92, 0], [0.94, 0.06], [0.94, 2.1], [0.8, 2.35], [0.0, 2.5]], cx + px, y1 + 1.6, tz + pz, 18); }\n")
one("bar(mGalv, [cx - 9.4, y1, tz - 1.2], [cx - 9.4, y1 + 5.4, tz - 1.2], 0.03, 5); bar(mGalv, [cx + 10.2, y1, tz - 1.2], [cx + 10.2, y1 + 6.2, tz - 1.2], 0.03, 5);",
    "bar(mSteelDark, [cx - 9.4, y1, tz - 1.2], [cx - 9.4, y1 + 5.4, tz - 1.2], 0.03, 5); bar(mSteelDark, [cx + 10.2, y1, tz - 1.2], [cx + 10.2, y1 + 6.2, tz - 1.2], 0.03, 5);")
cut("      /* the uplights themselves on the porch's roof and along the first band","0.2, 0.01, 0.14, 16); } });\n")
i=s.index("    function hotelTower("); j=s.index("    /* THE HOTEL'S FOOT",i); t=s[i:j]; t=t.replace("K.bronze","K.band").replace("K.lob","K.win"); s=s[:i]+t+s[j:]
one("win: B({ map: winT, color: 0xdedede }), lob: B({ map: winT, color: 0xa4a09a }),","win: B({ map: winT, color: 0xdedede }),")
one("cell(11, () => { glass('#e9c890', '#9a6c40');","cell(11, () => { glass('#b0945e', '#6c4a2a');")
one("blaze(CW * px, 8, 74, '255,246,222', 0.75); x.fillStyle = '#fffbe8';","blaze(CW * px, 8, 74, '255,240,206', 0.6); x.fillStyle = '#fff6da';")
one("x.fillStyle = '#b9b3a6'; x.fillRect(CW * 0.215,","x.fillStyle = '#7e776a'; x.fillRect(CW * 0.215,")
one("The plant room, the cooling towers and the tanks behind the red sign." if "The plant room, the cooling towers" in s else "On its roof the parapet, the plant room, the cooling towers and the tanks behind the red sign.","On its roof the parapet, the plant room, two masts; the red sign on the crown's face.")
# one mesh for all the painted light, and nothing flushed apart that b_world.js's own next flush will carry
one("      return hvKit.v = { U, wall:","      return hvKit.v = { U, L: [], wall:")
one("      const K = hvKit(), zf = ST.porch, y0 = GY_DRIVE, L = [];\n      hvOwn(gL, () => { for (const sx of [-1, 1]) { const xs","      const K = hvKit(), zf = ST.porch, y0 = GY_DRIVE, L = K.L;\n      { for (const sx of [-1, 1]) { const xs")
one("sx > 0 ? 0.045 : 0.04, 0.02]); }\n      });\n","sx > 0 ? 0.045 : 0.04, 0.02]); }\n      }\n")
one("      hvOwn(gL, () => { const z0 = ST.drive[0], z1 = ST.drive[1],","      { const z0 = ST.drive[0], z1 = ST.drive[1],")
one("glow(sx, (ya + yb) / 2, (za + zb) / 2, 8.0, 0xff4a30, 0.15, 'street', gL); wetSrc(sx, (ya + yb) / 2, zb, 1.0, 0xff5038, 0.42); } });\n","glow(sx, (ya + yb) / 2, (za + zb) / 2, 8.0, 0xff4a30, 0.15, 'street', gL); wetSrc(sx, (ya + yb) / 2, zb, 1.0, 0xff5038, 0.42); } }\n")
one("      hvLight(gL, L, \"the hotel's wall lamps on its stone\");\n","")
one("      const K = hvKit(), L = [];\n      hvOwn(gLs, () => { for (const [sx, o] of sides)","      const K = hvKit(), L = K.L;\n      { for (const [sx, o] of sides)")
one("[xo(1.0), GY_DRIVE + 0.007, z, 0, 0, 1.6, 1.5, 0, 0, 0.13, 0.095, 0.05]); } }\n      });\n      hvLight(gL, L, \"the forecourt's two lamps on the neighbours' walls\");\n","[xo(1.0), GY_DRIVE + 0.007, z, 0, 0, 1.6, 1.5, 0, 0, 0.13, 0.095, 0.05]); } }\n      }\n")
one("X0 = LOB.x - STLEN, X1 = LOB.x + STLEN, my = GY_ROAD + 0.18, L = [];\n      hvOwn(gLs, () => {","X0 = LOB.x - STLEN, X1 = LOB.x + STLEN, my = GY_ROAD + 0.18, L = K.L;\n      {")
one("          for (const dx of [-0.5, 0.5]) bar(mGalv, [x + dx, 11.0, zr + f * 3.72], [x + dx, 11.27, zr + f * 3.72], 0.012, 4);\n          if (Math.abs(x - LOB.x) < 215) { L.push([x, GY_ROAD + 0.0065, zr + f * 4.2, 3.6, 0, 0, 0, 0, -2.6, 0.050, 0.060, 0.066], [x, my + 0.004, zr + f * 1.1, 3.4, 0, 0, 0, 0, -0.9, 0.060, 0.072, 0.080]); } }\n      });\n      hvLight(gLs, L, \"the strip lamps under the railway, on the road and the median\");\n",
    "          if (Math.abs(x - LOB.x) < 140) for (const dx of [-0.5, 0.5]) bar(mGalv, [x + dx, 11.0, zr + f * 3.72], [x + dx, 11.27, zr + f * 3.72], 0.012, 4);\n          if (Math.abs(x - LOB.x) < 215) L.push([x, my + 0.004, zr + f * 1.1, 3.2, 0, 0, 0, 0, -0.85, 0.045, 0.054, 0.060], [x, GY_ROAD + 0.0065, zr + f * 3.6, 2.8, 0, 0, 0, 0, -1.4, 0.016, 0.019, 0.021]); }\n      }\n")
one("const K = hvKit(), R = rng(55610), [c, x] = wCanvas(512, 512), q = rng(55611), L = [];","const K = hvKit(), R = rng(55610), [c, x] = wCanvas(512, 512), q = rng(55611), L = K.L;")
one("      hvOwn(gL, () => {\n        const lanes","      {\n        const lanes")
one("          } else waiting.add('w55road'); }\n      });\n      hvLight(gL, L, \"the signals' green\");\n","          } else waiting.add('w55road'); }\n      }\n      hvLight(gLs, L, \"the painted light of the hotel, the railway's strip lamps, the forecourt and the signals\");\n")
one("const mRed = M({ color: 0x3a0a08, roughness: 0.4 }), mAmb = M({ color: 0x3a2606, roughness: 0.4 }), mGo","const mRed = M({ color: 0x3c1a0a, roughness: 0.4 }), mGo")
one("[[0.34, mRed], [0, mAmb], [-0.34, mGo]]","[[0.34, mRed], [0, mRed], [-0.34, mGo]]")
# the patches: seen on wet black asphalt only by being paler than it, their cut edge darker
one("patch(2, 'rgba(26,26,28,0.86)', 'rgba(8,8,9,0.95)'); patch(3, 'rgba(92,89,85,0.5)', 'rgba(12,12,13,0.8)');","patch(2, 'rgba(74,72,72,0.72)', 'rgba(10,10,11,0.95)'); patch(3, 'rgba(136,131,124,0.55)', 'rgba(16,16,17,0.9)');")
open(H,'w',encoding='utf-8').write(s); print('ok', s.count('hvOwn('))
