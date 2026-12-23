f='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/above/parts/b_worldu_above.js'; t=open(f,encoding='utf-8').read()
def rep(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:100]); t=t.replace(a,b)
rep("""          const N = units[i + 1], nt = N ? (N[2].roofTop || topOf(N[2])) : base;
""","""          const L = units[i - 1], N = units[i + 1], lt = L ? (L[2].roofTop || topOf(L[2])) : base, nt = N ? (N[2].roofTop || topOf(N[2])) : base;
""")
rep("          const y = top + 0.015, room = r[0] < 0.24 && far < FULL, side = r[1] < 0.5 ? -1 : 1;\n",
"""          /* EACH ROOF IN ONE ORDER FROM ITS FRONT, so nothing stands in anything (measured 23 Dec 2026: the first cut had 42 of the 99 near roofs with a sheet of tin through a stair head,
             washing through a wall, or a thing of these in the street's own tank): the first 4.3 m are the street's own (shopUnit's tank on its stand, aerial and shed), then the washing, then
             the stair head or the room, then the lean-to against the back wall. What stands beside a taller house keeps to the other side: that wall has windows and machines of its own */
          const y = top + 0.015, room = r[0] < 0.24 && far < FULL, head = !room && r[0] < 0.88, lean = !room && r[11] < 0.30 && far <= FULL, tl = lt > top + 0.5, tn = nt > top + 0.5, both = tl && tn, side = tl !== tn ? (tl ? 1 : -1) : r[1] < 0.5 ? -1 : 1;
          let from = dp - 0.6, to = 4.4;                                                                            // (where the stair head or the room begins and ends, back from the front)
""")
rep("rx = cx + side * (w - rw) * 0.42, d0 = 4.2 + 1.5 * r[4],","rx = both ? cx : cx + side * (w - rw) * 0.42, d0 = 4.9 + 1.2 * r[4],")
rep("          } else if (r[0] < 0.88) {","          } else if (head) {")
a=t.index("const lng = r[20] < 0.34, sw = "); b=t.index("\n",a)
t=t[:a]+"const lng = r[20] < 0.34, sw = Math.min(lng ? 3.0 + 0.7 * r[2] : 1.9 + 0.7 * r[2], w - (both ? 1.2 : 0.7)), sd = lng ? 1.9 + 0.5 * r[3] : 2.6 + 1.4 * r[3], sh = 2.3 + 0.75 * r[4], sx = both || r[21] < 0.2 ? cx : cx + side * (w / 2 - sw / 2 - 0.12); from = 5.0 + r[5] * (lean ? 0.3 : dp - 5.4 - sd); to = from + sd; const sz = Z(from + sd / 2);"+t[b:]
rep("/* (tanks","/* (tanks",0)
# the dish on a bare flat cap
rep("""          if (r[15] < 0.36) { const hx = cx + (r[16] - 0.5) * (w - 1.4), hz = Z(0.55 + r[17] * 0.8);                       // a dish on its post, turned up to the south
            bar(mSteelDark, [hx, y, hz], [hx, y + 0.95, hz], 0.025, 4);
            const dg = new THREE.SphereGeometry(0.62, 10, 3, 0, Math.PI * 2, 0, 0.75); _rm.makeRotationX(-2.2).setPosition(hx, y + 1.4, hz - 0.28); geo(mACBody, dg, _rm); }
""","")
i=t.index("lathe(r[10] < 0.32 ? mTankBlue : mTank,"); j=t.index("\n",i)
t=t[:j+1]+"""            if (!nt2 && r[23] >= 0.3 && r[15] < 0.8 && far < FULL) { const hx = sx + (r[16] - 0.5) * (sw - 1.3), hy = y + sh + 0.12;                    // a dish on its post on a cap with no tank, turned up to the south
              bar(mSteelDark, [hx, hy, sz], [hx, hy + 0.5, sz], 0.025, 4); const dg = new THREE.SphereGeometry(0.62, 10, 3, 0, Math.PI * 2, 0, 0.75); _rm.makeRotationX(-2.2).setPosition(hx, hy + 0.95, sz - 0.28); geo(mACBody, dg, _rm); }
"""+t[j+1:]
rep("          if (r[11] < 0.30) {","          if (lean) {")
rep("const d1 = 2.2 + 1.9 * r[12], hw = r[25] < 0.45,","const d1 = Math.min(2.2 + 1.9 * r[12], dp - 0.8 - (head ? to : 6.0)), hw = r[25] < 0.45,")
rep("{ const n = r[13] < 0.5 ? 1 + ((r[14] * 3) | 0) : 0;","{ const n = r[13] < 0.5 && !both ? 1 + ((r[14] * 3) | 0) : 0;")
rep("const ax = cx - side * (w / 2 - 0.42), az = Z(1.7 + k * 1.05);","const ax = cx - side * (w / 2 - 0.36), az = Z(4.95 + k * 1.05);")
rep("{ const lz = Z(2.6 + 2.2 * r[19]), ly = y + 1.72,","{ const lz = Z(4.5 + r[19] * Math.max(0, (head ? from - 0.9 : lean ? 6.4 : 8.6) - 4.5)), ly = y + 1.72,")
open(f,'w',encoding='utf-8').write(t); print('ok')
