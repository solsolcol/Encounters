import sys
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/city-e5c4/parts/'
def ed(f,L):
    s=open(D+f,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(D+f,'w',encoding='utf-8').write(s); print(f,len(L))
ed('b_world.js',[
 ("      if (Lp.tuft) Lp.tuft.emissiveIntensity = 0.55 * k * on * f; }","      if (Lp.tuft) Lp.tuft.emissiveIntensity = 0.55 * k * on * f;\n      if (Lp.lit) Lp.lit.w = k * on * f; }                                                          // (what it throws on trees, grass, posts: b_wlight.js)"),
])
ed('b_xroad.js',[
 # what stands in the lamps' light
 ("      const mMesh = night(M({ map: wPic(wMesh54(), 0.4, 0.4), alphaTest: 0.34, side: THREE.DoubleSide, roughness: 0.7, metalness: 0.3 }), 0.7);","      const mMesh = night(M({ map: wPic(wMesh54(), 0.4, 0.4), alphaTest: 0.34, side: THREE.DoubleSide, roughness: 0.7, metalness: 0.3 }), 0.7);\n      for (const m of [mRail, mPost, mMesh]) lampLit(m, { k: 0.5 });"),
 ("      const mLitter = night(M({ map: wPic(wLitter54(54111), 1, 1), alphaTest: 0.5, roughness: 1 }), 0.62);","      const mLitter = night(M({ map: wPic(wLitter54(54111), 1, 1), alphaTest: 0.5, roughness: 1 }), 0.62);\n      for (const m of [mHedgeW, mUnder]) lampLit(m, { k: 1.4 });"),
 ("        { const tm = pic(wTuft(54188)), mTuft = night(M({ map: tm, alphaTest: 0.4, roughness: 1 }), 0.5);","        { const tm = pic(wTuft(54188)), mTuft = lampLit(night(M({ map: tm, alphaTest: 0.4, roughness: 1 }), 0.5), { k: 1.5 });"),
 ("emissive: 0xb07a34, emissiveMap: tm, emissiveIntensity: 0.55 }); TUFT54[s] = m;","emissive: 0xb07a34, emissiveMap: tm, emissiveIntensity: 0.55 }); lampLit(m, { k: 1.5 }); TUFT54[s] = m;"),
 ("          LAMPS.push({ s, i, x: hx, z: hz, k: 1,","          LAMPS.push({ s, i, x: hx, z: hz, k: 1, lit: LAMPU.uLmp.value[i],"),
 ("if (mt) { mt.metalness = 0.3; if (mt.color) mt.color.multiplyScalar(0.6); } }); }","if (mt) { mt.metalness = 0.3; if (mt.color) mt.color.multiplyScalar(0.6); if (mt.isMeshStandardMaterial) lampLit(mt, { k: 0.45, dark: 0.45 }); } }); }"),
 # the trees
 ("        if (mt.roughnessMap || mt.metalnessMap) { mt.roughnessMap = null; mt.metalnessMap = null; mt.needsUpdate = true; } } });\n      /* `near`","        if (mt.roughnessMap || mt.metalnessMap) { mt.roughnessMap = null; mt.metalnessMap = null; mt.needsUpdate = true; } if (mt.isMeshStandardMaterial) leafy(mt); } });\n      /* `near`"),
 # the bank's plants
 ("mt.color.multiplyScalar(0.4); mt.roughness = 1; mt.metalness = 0; } };\n        /* (the simpoh air","mt.color.multiplyScalar(0.4); mt.roughness = 1; mt.metalness = 0; if (mt.isMeshStandardMaterial) lampLit(mt); } };\n        /* (the simpoh air"),
 ("mt.color.multiplyScalar(k); mt.roughness = 1; mt.metalness = 0; } };\n        const STR","mt.color.multiplyScalar(k); mt.roughness = 1; mt.metalness = 0; if (mt.isMeshStandardMaterial) lampLit(mt); } };\n        const STR"),
])
