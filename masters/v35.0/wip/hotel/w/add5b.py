import sys
def ed(p, L):
    s=open(p,encoding='utf-8').read()
    for a,b,*n in L:
        n=n[0] if n else 1; c=s.count(a)
        if c!=n: sys.exit('%s: NOT %d: %d x %r'%(p,n,c,a[:140]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print(p,len(s))
D='masters/v31.0/parts/'
s=open(D+'b_world.js',encoding='utf-8').read()
a=s.index("      { const sx = X + 3.4, sz = Z + 3.9, bulb = 0xffd28a;"); b=s.index("        flush(gL); }\n      roadBits(X, GY_ROAD);")
old=s[a:b]; assert old.count('glow(')==5,(old.count('glow('))
s=s[:a]+"      shrine53(X + 3.4, Z + 3.9);                                      // (v35.0: each bulb a bulb on its wire, a tip of incense an ember with its smoke: they had been soft discs, and in a line, from the side, bars of light: b_worlds_street.js)\n"+s[b+len("        flush(gL); }\n"):]
open(D+'b_world.js','w',encoding='utf-8').write(s)
ed(D+'b_world.js',[("{ parent: gL, h: 0.27, lift: 5,\n        done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.emissive) { q.material.emissive.setHex(0x6a4020); q.material.emissiveIntensity = 0.55; } }) });","{ parent: gL, h: 0.27, lift: 2.4,\n        done: (m) => m.traverse(q => { if (q.isMesh && q.material && q.material.emissive) { q.material.emissive.setHex(0x120a05); q.material.emissiveIntensity = 1; q.material.metalness = Math.min(q.material.metalness, 0.62); q.material.roughness = Math.max(q.material.roughness, 0.42); } }) });      // (v35.0: lit by the bulb over her head (b_worldl_light.js), no longer by a glow of her own, which had made her flat, a thing cut out and seen through)"),
 # the rooms' lamps: a shade each, its glow a picture, on while its lamp is
 ("    const mLampShade508 = M({ color: 0xf0dcb0, roughness: 0.9, emissive: 0x806030, side: THREE.DoubleSide });\n","    const mLampShade508 = M({ color: 0xf0dcb0, roughness: 0.9, emissive: 0x806030, side: THREE.DoubleSide });\n    /* (v35.0: 304's and 214's the same, each on only while its own lamp is; and what glows is a bulb seen through pleated cloth, not one flat colour: b_worldh_hall.js shadePic) */\n    const SHADE53 = { r508: mLampShade508, r304: mLampShade, r214: M({ color: 0xf0dcb0, roughness: 0.9, emissive: 0x806030, side: THREE.DoubleSide }) }; for (const n in SHADE53) { SHADE53[n].emissiveMap = shadePic(); SHADE53[n].emissive.setHex(0xfff0dc); }\n"),
 ("        { const sm = name === 'r508' ? mLampShade508 : mLampShade, sn = name === 'r508' ? 48 : 20;","        { const sm = SHADE53[name] || mLampShade, sn = 48;"),
 ("      mLampShade508.emissiveIntensity = Math.max(0, Math.min(1, lightK('r508Lamp')));","      for (const n in SHADE53) SHADE53[n].emissiveIntensity = Math.max(0, Math.min(1, lightK(n + 'Lamp')));"),
 ("0xffb060, 0.32, { parent: G, rx: 0, look: R.look + 'Lamp' });","0xffb060, 0.32, { parent: G, rx: 0, look: R.look + 'Lamp' }).rlIn = name;"),
 ("0xffb060, 0.22, { parent: G, look: R.look + 'Lamp' });","0xffb060, 0.22, { parent: G, look: R.look + 'Lamp' }).rlIn = name;"),
 ("4.0, 3.4, 0xfff0d8, 0.18, { parent: G, look: R.look + 'Light' });","4.0, 3.4, 0xfff0d8, 0.18, { parent: G, look: R.look + 'Light' }).rlIn = name;"),
 ("1.6, 1.6, 0xfff6e8, 0.3, { parent: G, rx: Math.PI / 2, look: R.look + 'Light' });","1.6, 1.6, 0xfff6e8, 0.3, { parent: G, rx: Math.PI / 2, look: R.look + 'Light' }).rlIn = name;"),
 # a door's stops: the hairline of light beside the leaf (its lower half dark because the dado is)
 ("            flush(G); leafAt(side, no, 0, 0, led); leafInside(side, no); flush(piv);","            { const xs = lx - side * 0.0315, z0 = zc - DOOR_W / 2, z1 = zc + DOOR_W / 2; for (const [a, b] of [[z0, z0 + 0.016], [z1 - 0.016, z1]]) rbox(mFrame, xs, DOOR_H / 2, (a + b) / 2, 0.014, DOOR_H, b - a, 0.002); rbox(mFrame, xs, DOOR_H - 0.009, zc, 0.014, 0.018, DOOR_W, 0.002); }      // (v35.0: the frame's stops the leaf shuts against: without them a hairline of the corridor ran down beside it, bright to half its height, where the dark dado begins)\n            flush(G); leafAt(side, no, 0, 0, led); leafInside(side, no); flush(piv);"),
])
