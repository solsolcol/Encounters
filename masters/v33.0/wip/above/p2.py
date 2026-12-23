p='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/above/parts/b_world.js'
s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
# 1. the rows' houses kept for their roofs
rep("      return units;\n    }\n    /* the far side, opposite the porch","      (SHOPH.rows || (SHOPH.rows = [])).push({ units, zf, f, base });                                       // (R156: their roofs, seen from a room: b_worldu_above.js)\n      return units;\n    }\n    /* the far side, opposite the porch")
# 2. the lists of what stands kept, the lot built once the city's own pieces are drawn
rep("        if (lows.length) UPONLY.push(cityBlocks(gLs, lows, \"the city's low roofs, seen from a room\")); WORLD_CITY.lows = lows.length;","        ABOVE55.standing = [blocks, lows];\n        if (lows.length) UPONLY.push(cityBlocks(gLs, lows, \"the city's low roofs, seen from a room\")); WORLD_CITY.lows = lows.length;")
rep("      flush(gLs);\n      cityMist(gLs, LOB.x, 34,","      flush(gLs);\n      aboveBuild(ABOVE55.standing);                                                                        // (R153, R156: the roofs, the lanes, the yard, seen from a room)\n      cityMist(gLs, LOB.x, 34,")
# 3. the traffic seen from a room: one speed a lane (two cars of one lane ran through each other), a bus and two tuk-tuks among the cars
a="""      { const cars = [], LZ = [[ST.road[0] + 2.3, 1], [ST.road[0] + 6.0, 1], [STX.medZ[1] + 2.2, -1], [STX.medZ[1] + 6.2, -1]];
        for (let i = 0; i < 15; i++) { const [z, dir] = LZ[i % 4]; cars.push([z, dir, 9 + R() * 6, R() * 660]); }
"""
b="""      { const cars = [], LZ = [[ST.road[0] + 2.3, 1], [ST.road[0] + 6.0, 1], [STX.medZ[1] + 2.2, -1], [STX.medZ[1] + 6.2, -1]], LV = [12.4, 14.1, 11.3, 13.2], V = [], R4 = rng(55731);
        for (let i = 0; i < 30; i++) R();                                                                   // (the numbers the fifteen cars took, so whatever follows is dealt as before)
        /* (23 Dec 2026) five to a lane, one speed a lane: each had its own, and once they had bodies two of a lane ran through each other. A bus on the far side, a tuk-tuk each way */
        LZ.forEach(([z, dir], k) => { for (let i = 0; i < 5; i++) { const key = k === 2 && i === 1 ? 'w55bus' : (k === 1 && i === 3) || (k === 3 && i === 2) ? 'w55tuk' : (i * 3 + k) % 4 === 2 ? 'w55suvup' : 'w55carup';
          const hl = key === 'w55bus' ? 5.62 : key === 'w55tuk' ? 1.46 : 2.1, hw = key === 'w55bus' ? 0.95 : key === 'w55tuk' ? 0.36 : 0.62, x0 = i * 132 + (R4() - 0.5) * 84 + k * 37; V.push({ z, dir, v: LV[k], x0, key }); cars.push([z, dir, LV[k], x0, hl, hw]); } });
"""
rep(a,b)
rep("          const L = cars.map(([z, dir, v, x0], i) => ({ z, dir, ve: Math.round(v * 1000 / 660) * 660 / 1000 * dir, x0, key: i % 4 === 2 ? 'w55suvup' : 'w55carup', tint: TINT[(i * 3) % TINT.length] }));\n",
    "          const L = V.map(({ z, dir, v, x0, key }, i) => ({ z, dir, ve: Math.round(v * 1000 / 660) * 660 / 1000 * dir, x0, key, tint: TINT[(i * 3) % TINT.length], ry: key === 'w55bus' || key === 'w55tuk' ? (dir > 0 ? Math.PI : 0) : null }));\n          aboveRoad(gLs, L.filter(c => c.ry != null));                                                       // (their noses point to -x in their files)\n")
rep("for (const [z, dir, v, x0] of cars) for (const [dx, dz, c] of [[2.1, 0.62, [1.0, 0.93, 0.8]], [2.1, -0.62, [1.0, 0.93, 0.8]], [-2.1, 0.66, [1.0, 0.07, 0.04]], [-2.1, -0.66, [1.0, 0.07, 0.04]]]) {",
    "for (const [z, dir, v, x0, hl = 2.1, hw = 0.62] of cars) for (const [dx, dz, c] of [[hl, hw, [1.0, 0.93, 0.8]], [hl, -hw, [1.0, 0.93, 0.8]], [-hl, hw + 0.04, [1.0, 0.07, 0.04]], [-hl, -hw - 0.04, [1.0, 0.07, 0.04]]]) {")
rep("S.im.setMatrixAt(i, CARS55.m.makeRotationY(c.dir > 0 ? -Math.PI / 2 : Math.PI / 2).setPosition(x, GY_ROAD, c.z)); });",
    "CARS55.m.makeRotationY(c.ry != null ? c.ry : c.dir > 0 ? -Math.PI / 2 : Math.PI / 2).setPosition(x, GY_ROAD, c.z); if (S.base) CARS55.m.multiply(S.base); S.im.setMatrixAt(i, CARS55.m); });")
# 4. the city's shader: a clay tile roof (kind 10) beside the tin (9)
rep("      '    float ridge = tin * (1.0 - smoothstep(0.1, 0.22 + rm, abs(vCityL.z)));',\n",
    "      '    float tile = step(9.5, kind);',                                                                    // (R156: a clay tile roof: its courses across the slope, its colour the house's own)\n"
    "      '    vec3 tilc = mix(seed < 0.45 ? vec3(0.34, 0.15, 0.10) : (seed < 0.75 ? vec3(0.26, 0.19, 0.15) : vec3(0.12, 0.22, 0.19)), vec3(0.16, 0.15, 0.14), 0.45 * n1) * (0.75 + 0.5 * n2);',\n"
    "      '    tcol = mix(tcol, tilc, tile); ribs = mix(ribs, mix(1.0, 0.72 + 0.28 * smoothstep(0.1, 0.5, fract(abs(vCityL.z) / 0.34)), 1.0 - clamp((rpx.y - 0.06) / 0.10, 0.0, 1.0)), tile);',\n"
    "      '    float ridge = tin * (1.0 - smoothstep(0.1, 0.22 + rm, abs(vCityL.z)));',\n")
open(p,'w',encoding='utf-8').write(s)
q='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/above/parts/b_worldu_above.js'
t=open(q,encoding='utf-8').read()
add='''    /* the bus and the tuk-tuks among the cars: their files' far bodies alone, one instanced mesh a kind, moved by the city's clock with the cars (cityTick, CARS55) */
    function aboveRoad(parent, list) {
      const by = {}; for (const c of list) (by[c.key] = by[c.key] || []).push(c);
      for (const key in by) { const L = by[key]; if (!have(key)) { waiting.add(key); continue; }
        parseOnce(key).then(({ scene: src }) => { if (!alive) return; src.updateMatrixWorld(true); let far = null; src.traverse(o => { if (o.isMesh && /_far$/.test(o.name)) far = o; }); if (!far) return;
          const mat = far.material.clone(); mats.push(mat); bronzeLift({ material: mat }); const im = new THREE.InstancedMesh(far.geometry, mat, L.length); im.name = "the traffic's " + key.slice(3) + ', seen from a room'; im.visible = upW != null; im.frustumCulled = false; im.castShadow = im.receiveShadow = false;
          im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); parent.add(im); owned.push(im); UPONLY.push(im); CARS55.sets.push({ im, cars: L, base: far.matrixWorld.clone() }); }); }
    }
'''
m="    /* THE LOT: called once by the city's block"
assert t.count(m)==1; t=t.replace(m,add+m); open(q,'w',encoding='utf-8').write(t); print('patched')
