S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'
p=S+'ag/rows/parts/b_world.js'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:110]); s=s.replace(a,b)
# the contract with whoever builds the roofs seen from the rooms: a special building brings its own roof; every row handed on whole
rep("        if (o.spec) { if (o.spec.at[0] === u0) cols.push(specBuild(o.spec, o.spec.at[0], o.spec.at[1], zf, f, base)); return; }\n",
    "        if (o.spec) { if (o.spec.at[0] === u0) { const C = specBuild(o.spec, o.spec.at[0], o.spec.at[1], zf, f, base); cols.push(C); for (const U of units) if (U[2].spec === o.spec) { U[2].noRoof = true; U[2].roofTop = C[2]; } } return; }   // (it brings its own roof)\n")
rep("      rowSides(cols, zf, f, base); WALL55.cols.push(...cols);\n", "      rowSides(cols, zf, f); WALL55.cols.push(...cols);\n      (SHOPH.rows || (SHOPH.rows = [])).push({ units, zf, f, base });\n")
# the lit shops held back: his eye goes to the hotel at the street's end, never to a mini mart's glass
rep("mShopInB = B({ color: 0x979797 })", "mShopInB = B({ color: 0x7e7e7e })")
rep("k === 'pharm' ? 0xd8ffe8 : k === 'lobby' ? 0xffd8a0 : 0xf4f8ff, 0.3, { parent: gL, look: 'street' });", "k === 'pharm' ? 0xd8ffe8 : k === 'lobby' ? 0xffd8a0 : 0xe6eef8, k === 'lobby' ? 0.28 : 0.17, { parent: gL, look: 'street' });")
rep("k === 'pharm' ? 0xd8ffe8 : k === 'lobby' ? 0xffd8a0 : 0xf4f8ff, 0.34);", "k === 'pharm' ? 0xd8ffe8 : k === 'lobby' ? 0xffd8a0 : 0xe6eef8, k === 'lobby' ? 0.3 : 0.17);")
rep("if (o.lit) wetSrc(cx, sh + 0.38, Z(0.1), Math.min(2.0, (w - 0.72) * 0.6), 0xfff0d8, 0.2); }", "if (o.lit) wetSrc(cx, sh + 0.38, Z(0.1), Math.min(2.0, (w - 0.72) * 0.6), 0xfff0d8, 0.13); }")
open(p,'w',encoding='utf-8').write(s)
p=S+'ag/rows/parts/b_worldr_rows.js'; s=open(p,encoding='utf-8').read()
rep("pool(mx, base + 0.008, Z(1.2), a1 - a0, 2.8, 0xdcecff, 0.26, { parent: gL, look: 'street' }); wetSrc(mx, base + 1.7, Z(0.2), 2.0, 0xdcecff, 0.28);", "pool(mx, base + 0.008, Z(1.2), a1 - a0, 2.8, 0xdcecff, 0.17, { parent: gL, look: 'street' }); wetSrc(mx, base + 1.7, Z(0.2), 2.0, 0xdcecff, 0.17);")
open(p,'w',encoding='utf-8').write(s); print('p5 in')
