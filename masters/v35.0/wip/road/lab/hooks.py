# hooks.py : the hooks of the light part in the road's, the hill's and the village's parts (each text must stand exactly once)
import sys
R='/tmp/claude-0/s/917798009212/scratchpad/ag/road/tree/masters/v32.0/parts/'
def edit(f,L):
    t=open(R+f,encoding='utf-8').read()
    for a,b in L:
        n=t.count(a)
        if n!=1: sys.exit(f'{f}: {n} times: {a[:120]}')
        t=t.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(t); print(f,len(L),'edits')
edit('b_xroad.js',[
 ("for (let t = 124; t <= L1 - 4; t += 14.5) one(","for (let t = 124; t <= L1 - 4; t += 17) one("),
 ("const mHedgeW = night(M({ map: wPic(wLeaves54(54109), 1.6, 1.6), roughness: 1 }), 0.8);","const mHedgeW = hedge54(wPic(wLeaves54(54109), 1.6, 1.6), 1.6, 1.6);"),
 ("      const wallEnd = B({ map: wPic(wTreeClump54(54115), 12, 14), alphaTest: 0.5, side: THREE.DoubleSide, color: 0xc4c8c4 });","      const wallEnd = forest54(wPic(wTreeClump54(54115), 12, 14), 12, 14, 0xc4c8c4);"),
 ("m.map.wrapT = THREE.ClampToEdgeWrapping; m.map.needsUpdate = true; }\n      const MC =","m.map.wrapT = THREE.ClampToEdgeWrapping; m.map.needsUpdate = true; }\n      { const E54 = [46, HE(186), HE(234), HE(258)]; ends54(wallA, E54, 40, 10.2); ends54(wallB, E54, 52, 16.4); ends54(wallC, [114, L1 + 8, 0, 0], 46, 13.3); }\n      const MC ="),
 ("const env = (u) => Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.55);","const env = (u) => Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.8);"),
 ("      sheen54(mRoad);\n",""),
 ("for (const m of [mHedgeW, mUnder]) lampLit(m, { k: 1.4 });","lampLit(mUnder, { k: 1.1, night: 0.45 });"),
 ("const mDrainBed = M({ color: 0x0c0e0c, roughness: 0.25, metalness: 0.1 });","const mDrainBed = M({ color: 0x0c0e0c, roughness: 0.72, metalness: 0.1 });          // (28 Dec 2026: at 0.25 it threw the night's own low light back as a white strip down the trench, seen looking along it at 127 m)"),
 ("if (e === a) quad(mDrain, p0, p1, p2, p3); else quad(mDrain, p1, p0, p3, p2); }","quad(mDrain, p0, p1, p2, p3); quad(mDrain, p1, p0, p3, p2); }          // (both ways round, 28 Dec 2026: each stood with its back to the trench, and one looked past it into the violet under the world, at 18, 127, 138 and 268 m: C21, 8)"),
 ("const mShoot = lampLit(night(M({ map: wPic(wShoots54(54190), 2.4, 0.6), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1 }), 0.8), { k: 1.3 });","const mShoot = lampLit(night(M({ map: wPic(wShoots54(54190), 2.4, 0.6), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 1 }), 0.30), { k: 0.9, thin: 0.5, olive: 0.2, night: 0.15 });"),
 ("ribbon(mShoot, VIL54.park, L1, 11.77, 11.77, 1.82, 2.42, { swap: true }); ribbon(mShoot, VIL54.park, L1, 12.5, 12.5, 1.82, 2.42, { swap: true, u0: 0 });\n      for (const [a, b] of BANKS) { ribbon(mShoot, a, b, -11.9, -11.9, 2.2, 2.8, { swap: true }); ribbon(mShoot, a, b, -10.2, -10.2, 1.62, 2.22, { swap: true }); }","ribbon(mShoot, VIL54.park, L1, 11.78, 11.78, 1.62, 2.22, { swap: true }); ribbon(mShoot, VIL54.park + 1.1, L1, 12.5, 12.5, 1.66, 2.26, { swap: true });          // (its short ones behind the hedge's own face, only the tall ones over it)"),
 ("m = M({ map: tm, alphaTest: 0.4, roughness: 1, color: 0x6e5a3c, emissive: 0xb07a34, emissiveMap: tm, emissiveIntensity: 0.55 }); lampLit(m, { k: 1.0 });","m = M({ map: tm, alphaTest: 0.4, roughness: 1, color: 0x9a9a86, emissive: 0x7c6a2a, emissiveMap: tm, emissiveIntensity: 0.55 }); lampLit(m, { k: 0.45 });"),
 ("roughness: 1 }), 0.5), { k: 1.2 });","roughness: 1 }), 0.5), { k: 0.45 });"),
 ("for (const m of [mRail, mPost, mMesh]) lampLit(m, { k: 0.5 });","for (const m of [mRail, mPost, mMesh]) lampLit(m, { k: 0.3, night: 0.45 });"),
 ("const dim = (k) => (m) => m.traverse(","const dim = (k, fern) => (m, g) => m.traverse("),
 ("things.tree = place('tree', WK.tree, tx, 0, tz, ry, { parent: gR, done: dim(0.36) });","const fern = fernAt54(tx, tz, ry); things.tree = place('tree', WK.tree, tx, 0, tz, ry, { parent: gR, done: dim(0.36, fern) });"),
 ("const ff = have(WK.treeFar) ? stand(WK.treeFar, tx, 0, tz, ry, { parent: gR, done: farDim }) : null;","const ff = have(WK.treeFar) ? stand(WK.treeFar, tx, 0, tz, ry, { parent: gR, done: (m, g) => { dim(0.36, fern)(m, g); farEnv(m); } }) : null;"),
 ("const farDim = (m) => { dim(0.36)(m); m.traverse(o => { if (o.isMesh && o.material && 'envMapIntensity' in o.material) o.material.envMapIntensity = 3; }); };","const farEnv = (m) => m.traverse(o => { if (o.isMesh && o.material && 'envMapIntensity' in o.material) o.material.envMapIntensity = 3; }), farDim = (m, g) => { dim(0.36)(m, g); farEnv(m); };"),
 ("head: halo54(glow(hx, 6.70, hz, 1.7, 0xffb060, 0.95, 'lamps', gR), 5.2),","head: halo54(glow(hx, 6.82, hz, 1.7, 0xffb060, 0.95, 'lamps', gR), 5.2),"),
 ("halo54(glow(hx, 6.7, hz, 7.0, 0xff8a30, 0.16, 'lamps', gR), 15), beam54(hx, hz)]","halo54(glow(hx, 6.8, hz, 7.0, 0xff8a30, 0.16, 'lamps', gR), 15), beam54(hx, hz)]"),
 ("if (mt.isMeshStandardMaterial) lampLit(mt, { k: 0.45, dark: 0.45 }); } }); }","if (mt.isMeshStandardMaterial) lampLit(mt, { k: 1.1, dark: 0.6, fine: true }); } }); }"),
 ("if (mt.isMeshStandardMaterial) leafy(mt); } });","if (mt.isMeshStandardMaterial) leafy(o, g.position, fern); } });"),
])
y=open(R+'b_yhill.js',encoding='utf-8').read(); a="done: (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; } })"
assert y.count(a)==3,y.count(a); y=y.replace(a,"done: (m, g) => { m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; } }); leafAll(m, g); }")
a="const farDim = (m) => m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; } });"
assert y.count(a)==1; y=y.replace(a,"const farDim = (m, g) => { m.traverse(o => { if (o.isMesh && o.material && o.material.color) { o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; } }); leafAll(m, g); };          // (leaves that are leaves: b_worldz_light.js)")
open(R+'b_yhill.js','w',encoding='utf-8').write(y)
v=open(R+'b_zvillage.js',encoding='utf-8').read()
for n in ('farDimV','farDimE'):
    a=f"const {n} = (m) => m.traverse(o => {{ if (o.isMesh && o.material && o.material.color) {{ o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; }} }});"
    assert v.count(a)==1,(n,v.count(a)); v=v.replace(a,f"const {n} = (m, g) => {{ m.traverse(o => {{ if (o.isMesh && o.material && o.material.color) {{ o.material.color.multiplyScalar(0.34); o.material.roughness = 1; o.material.metalness = 0; if ('envMapIntensity' in o.material) o.material.envMapIntensity = 3; }} }}); leafAll(m, g); }};")
a="        /* THE CAR PARK'S HEDGE: ixora,"
assert v.count(a)==1; v=v.replace(a,'''        /* (28 Dec 2026: and tall ones behind the block, their crowns over its roof: from the road, a hundred metres off and more, its parapet stood across the end of everything as a dark band ruled with a ruler) */
        for (const [x, z, s, ry] of [[-19, 163, 1.85, 0.4], [-8, 168, 2.1, 2.1], [4.5, 162, 1.7, 3.6], [15, 167, 2.05, 5.0], [28, 163, 1.8, 1.2], [41, 167, 2.0, 2.8]]) if (have('w54angfar')) stand('w54angfar', x, -0.3, z, ry, { parent: gV, s, done: farDimE });
'''+a)
open(R+'b_zvillage.js','w',encoding='utf-8').write(v); print('hill 4, village 2')
