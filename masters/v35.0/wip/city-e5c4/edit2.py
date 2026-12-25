D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city-e5c4/parts/'
def ed(f,L):
    s=open(D+f,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s); print(f,len(L))
ed('b_xroad.js',[
 # the lamps' air
 ("            head: glow(hx, 6.76, hz, 1.7, 0xff9c44, 0.95, 'lamps', gR),","            head: halo54(glow(hx, 6.70, hz, 1.7, 0xffb060, 0.95, 'lamps', gR), 5.2),"),
 ("glow(hx, 6.7, hz, 7.0, 0xff8a30, 0.1, 'lamps', gR)] }); });","halo54(glow(hx, 6.7, hz, 7.0, 0xff8a30, 0.16, 'lamps', gR), 15), beam54(hx, hz)] }); });"),
 # the far trees' edges
 ("      /* the crowns' tops, where the lit sky reaches the leaves: only inside the shape */\n","      leafEdge54(x, W, H, seed + 31337, true);\n      /* the crowns' tops, where the lit sky reaches the leaves: only inside the shape */\n"),
 ("          x.beginPath(); x.ellipse(bx, Math.min(H - 2, top + qr * (0.3 + r() * 1.1)), q2, q2 * (0.62 + r() * 0.3), 0, 0, 6.2832); x.fill(); } }\n","          x.beginPath(); x.ellipse(bx, Math.min(H - 2, top + qr * (0.3 + r() * 1.1)), q2, q2 * (0.62 + r() * 0.3), 0, 0, 6.2832); x.fill(); } }\n      leafEdge54(x, W, H, seed + 31337, false);\n"),
 # real trees before the far wall past the sea's gap
 ("        for (let t = 36; t <= 90; t += 12) one(t + (qc() - 0.5) * 4, 59 + (qc() - 0.5) * 4); }","        for (let t = 36; t <= 90; t += 12) one(t + (qc() - 0.5) * 4, 59 + (qc() - 0.5) * 4);\n        /* (v35.0: and on before the wall's second stretch, past the gap: seen along the road its picture's crowns were drawn out into smooth humps with stepped sides) */\n        for (let t = 124; t <= L1 - 4; t += 14.5) one(t + (qc() - 0.5) * 6, 38.5 + (qc() - 0.5) * 6); }"),
 # shoots along the hedge's top and the bank's edge
 ("      ribbon(mHedgeW, VIL54.park, L1, 11.75, 12.75, 1.9, 1.9);","      ribbon(mHedgeW, VIL54.park, L1, 11.75, 12.75, 1.9, 1.9);\n      const mShoot = lampLit(night(M({ map: wPic(wShoots54(54190), 2.4, 0.6), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1 }), 0.8), { k: 1.3 }); mShoot.map.wrapT = THREE.ClampToEdgeWrapping; mShoot.map.needsUpdate = true;\n      ribbon(mShoot, VIL54.park, L1, 11.77, 11.77, 1.82, 2.42, { swap: true }); ribbon(mShoot, VIL54.park, L1, 12.5, 12.5, 1.82, 2.42, { swap: true, u0: 0 });\n      for (const [a, b] of BANKS) { ribbon(mShoot, a, b, -11.9, -11.9, 2.2, 2.8, { swap: true }); ribbon(mShoot, a, b, -10.2, -10.2, 1.62, 2.22, { swap: true }); }"),
])
