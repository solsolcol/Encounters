import sys
R='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/tree/masters/v32.0/parts/'
def one(p,a,b,n=1):
    s=open(R+p,encoding='utf-8').read(); assert s.count(a)==n,(p,a[:80],s.count(a)); open(R+p,'w',encoding='utf-8').write(s.replace(a,b))
V='b_zvillage.js'
one(V,"pName = villagePic('w54hawkname', 0.8);\n","pName = villagePic('w54hawkname', 0.8);\n      stallPic54v(pStallA, 0); stallPic54v(pStallB, 1); stalls54v(null);      // (28 Dec 2026: a stall can close, in its own picture: b_worldv_village.js)\n")
one(V,"const setAt = (x, z, ry) => {","const setAt = (x, z, ry, top = mTop) => {")
one(V,"rbox(mTop, x, 0.755, z, 1.2, 0.035, 0.75, 0.012, ry);","rbox(top, x, 0.755, z, 1.2, 0.035, 0.75, 0.012, ry);")
one(V,"      setAt(-7.2, H.z0 - 5.6, 0.3); setAt(-12.4, H.z0 - 6.8, -0.2);\n","      { const mTopN = lit54v({ map: mTop.map, roughness: 0.4 }, 0.07, 0.42); setAt(-7.2, H.z0 - 5.6, 0.3, mTopN); setAt(-12.4, H.z0 - 6.8, -0.2, mTopN); }      // (28 Dec 2026: out in the dark their tops shone as if the hall's lamps hung over them)\n      supper54v({ H });\n")
one(V,"          for (let i = 0; i < L.length; i += 10) many('w5shrub', L.slice(i, i + 10), gV, 1, dimH); }\n","""          /* (28 Dec 2026, two readers of the opening: "hedges of identical green balls". They have grown into one hedge now, b_worldv_village.js; of the bushes themselves five still break its line, in the road's own living leaves, and a young one stands in the gap where one died) */
          hedge54v(VP, [[-21.4, IN0 - 0.45, 0.92], [IN1 + 0.45, 18.75, 0.89], [20.0, P0 - 0.6, 0.95]], gV);
          const own = [[4, 0.86], [13, 0.92], [21, 0.84], [34, 0.42], [41, 0.9]].filter(([i]) => L[i]).map(([i, s]) => Object.assign({}, L[i], { s, y: s < 0.5 ? -0.05 : -0.02 })); many('w5shrub', own, gV, 1, (ims) => { dimH(ims); for (const im of [].concat(ims)) leafy(im, { x: 12.6, z: 100 }); }); }
""")
one(V,"floor(mLawnV, 46.02, 60, 200, 106, -0.03); floor(mLawnV, 64.02, 106, 200, 127.8, -0.03);","floor(mLawnV, 46.02, 60, 78, 106, -0.03); floor(mLawnV, 64.02, 106, 78, 127.8, -0.03);      // (28 Dec 2026: it ends at the beach, 78 m off: beyond is the strait, b_worldv_village.js shore54v)")
one(V,"{ parent: gV, done: (m) => m.traverse(o => { if (!o.isMesh) return; for (const mt of [].concat(o.material)) if (mt && mt.color) mt.color.setRGB(0.1, 0.24, 0.62); }) });","{ parent: gV, done: (m, g1) => taxi54v(g1, m) });      // (28 Dec 2026: painted, not dipped: b_worldv_village.js)")
s=open(R+V,encoding='utf-8').read(); a=s.index("const mTaxiSign = B({"); b=s.index("color: 0xd8d4c0 });",a)+len("color: 0xd8d4c0 });"); s=s[:a]+"const mTaxiSign = B({ map: tex(done(THREE, wTaxiSign54v(), false)), toneMapped: false });"+s[b:]; open(R+V,'w',encoding='utf-8').write(s)
one(V,"      /* ================================================ THE TAXI STAND on the far kerb:","      inland54v(gV);      // (28 Dec 2026: what stands behind the forecourt's trees)\n\n      /* ================================================ THE TAXI STAND on the far kerb:")
S='b_zzsky.js'
one(S,"m.vertexColors = true;\n","m.vertexColors = true; sky54v(m);      // (28 Dec 2026: near the ground, the city's side and the sea's: b_worldv_village.js)\n")
one(S,"SKY54.g.add(far); SKY54.far = far; }","SKY54.g.add(far); SKY54.far = far; shore54v(far, SKY54.g); }")
F='c_yfilm.js'
one(F,"return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t, T); });","return stubFilm('open', keys, [[0, 'VILLAGE']], (t) => { ringF(t, T); stalls54v(t, T); }, null, () => stalls54v(null));")
P='b_worldv_village.js'
one(P,"sh.fragmentShader.replace('#include <map_fragment>', `{ vec2 uv = vMapUv; int i","sh.fragmentShader.replace('#include <map_fragment>', `#ifdef USE_MAP\n{ vec2 uv = vMapUv; int i")
one(P,"  diffuseColor *= c; }`); if","  diffuseColor *= c; }\n#endif`); if")
one(P,"`#include <color_fragment>\n{ vec3 d = normalize(vSk);","`#include <color_fragment>\n#ifdef USE_MAP\n{ vec3 d = normalize(vSk);")
one(P,"far * vColor.rgb * diffuse, lo); }`);","far * vColor.rgb * diffuse, lo); }\n#endif`);")
print('hooks laid')
