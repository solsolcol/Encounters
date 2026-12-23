import re
Q='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/above/'
f=Q+'parts/b_worldu_above.js'; t=open(f,encoding='utf-8').read()
# --- the city: the packing function as proved on the map, then what is drawn from it
i=t.index("    /* THE BLOCKS' OWN INSIDES: rows of small houses"); j=t.index("    /* cars left for the night, seen from a room (the road's own light bodies)")
pack=open(Q+'pack.js',encoding='utf-8').read(); a=pack.index('function abovePack'); b=pack.index("if (typeof module"); body='\n'.join(('    '+l if l else l) for l in pack[a:b].rstrip().split('\n'))
new='''    /* THE BLOCKS' OWN INSIDES (fitted on a map of what stands before it was drawn: masters/v33.0, the ABOVE fork's map): lanes on every line of the city's 30 m grid that nothing stands
       on, the small houses that face them side by side, the back houses and sheds in what is left, one place in six a yard, a big tree in a few. Pure: `taken` the rectangles that
       stand already ([x, z, half width, half depth]), `R` a seeded stream; so it can be run and drawn outside the game */
'''+body+'''
    function aboveCity(parent, taken) {
      const A = aboveMats(), X0 = LOB.x, CZ = ST.rail, R = rng(55730), houses = [], tins = [], tanks = [], cars = [], y = GY_DRIVE + 0.03;
      const laneZ = [YARD55.z0 - 2.6], laneX = []; for (let k = 0; k < 15; k++) { const z = CZ - 210 + 30 * k; if (z < SHOPH.near - 19 && Math.abs(z - YARD55.z0) > 8 || z > SHOPH.far + 16 && z < CZ + 187) laneZ.push(z); } for (let x = -150; x <= 150; x += 30) laneX.push(X0 + x);
      const Pk = abovePack(taken, R, { x0: X0 - 166, x1: X0 + 166, cx: X0, laneZ, laneX, zones: [[CZ - 207, SHOPH.near - 15.5], [SHOPH.far + 15.5, CZ + 183]], trees: 5 }), R2 = rng(55733);
      /* (its seed one that reads as an old plain house in the city's shader: no office's glass, no gallery up its back) */
      const oldSeed = () => { for (let k = 0; k < 60; k++) { const s = Math.round(R2() * 4096) / 4096; if ((s * 17.31) % 1 > 0.94) return s; } return 0.5; };
      for (const [x, z, w, d, front] of Pk.houses) { const k = R2(), r1 = R2(), r2 = R2(), r3 = R2(), h = front ? (k < 0.24 ? 3.4 + r1 * 0.5 : k < 0.80 ? 6.2 + r1 * 0.9 : 9.3 + r1 * 1.4) : (k < 0.6 ? 2.7 + r1 * 0.7 : 5.6 + r1 * 0.8), seed = oldSeed(), fr = front || (r2 < 0.5 ? 3 : 4);
        houses.push({ x, z, w, d, h, y: GY_DRIVE, ry: 0, seed, lit: 0.08 + 0.24 * r2, tone: r3 * 0.6, crown: 0, front: fr, back: fr < 3 ? 3 - fr : 7 - fr });
        if (h < 8.4 && r3 < 0.76) { const tile = r3 < 0.27, acr = w >= d ? r1 < 0.75 : r1 < 0.25, span = acr ? d : w, rh = Math.min(tile ? 0.34 * span : 0.2 * span, tile ? 2.4 : 1.5);       // its ridge along its longer side, mostly
          tins.push({ x, z, y: GY_DRIVE + h, w: (acr ? w : d) + 0.5, d: span + 0.5, h: rh, ry: acr ? 0 : Math.PI / 2, seed, lit: 0, tone: 0, crown: tile ? 10 : 9 }); }
        else if (r1 < 0.5 && w > 3.4) tanks.push({ x: x + (r2 - 0.5) * (w - 1.8), z: z + (r3 - 0.5) * (d - 1.8), y: GY_DRIVE + h, w: 1.1, d: 1.1, h: 1.35, ry: 0, seed: r2, lit: 0, tone: 0, crown: 7 }); }
      /* the lanes: their asphalt under their lamps (the picture's two pools a 30 m), a lamp's point over each, a car left here and there */
      for (const [al, at, a, b] of Pk.lanes) { quadPart(A.lane, ...(al ? [[a, y, at + 2.1], [b, y, at + 2.1], [b, y, at - 2.1], [a, y, at - 2.1]] : [[at + 2.1, y - 0.004, b], [at + 2.1, y - 0.004, a], [at - 2.1, y - 0.004, a], [at - 2.1, y - 0.004, b]]), al ? [a, 0, b, 4.4] : [b, 0, a, 4.4]);
        for (let u = Math.ceil((a - 7.5) / 15) * 15 + 7.5; u <= b; u += 15) ABOVE55.lamps.push(al ? [u, GY_DRIVE + 5.0, at - 1.9, 0.34, 1.0, 0.55, 0.22, 0, 0] : [at - 1.9, GY_DRIVE + 5.0, u, 0.34, 1.0, 0.55, 0.22, 0, 0]);
        if (cars.length < 16 && b - a > 14 && R2() < 0.34) { const u = a + 4 + R2() * (b - a - 8), s = R2() < 0.5 ? 1 : -1; cars.push(al ? { x: u, y: GY_DRIVE + 0.04, z: at + s * 1.15, ry: Math.PI / 2 + (s > 0 ? 0 : Math.PI), suv: R2() < 0.3, c: (R2() * 8) | 0 } : { x: at + s * 1.15, y: GY_DRIVE + 0.04, z: u, ry: s > 0 ? 0 : Math.PI, suv: R2() < 0.3, c: (R2() * 8) | 0 }); } }
      if (houses.length) cityBlocks(parent, houses, "the small houses along the lanes, seen from a room");
      if (tins.length) cityBlocks(parent, tins, "their tin and tile roofs, seen from a room", cityRoofGeo());
      if (tanks.length) cityBlocks(parent, tanks, "their water tanks, seen from a room", cityTankGeo());
      const trees = Pk.trees.map(([x, z, h, ry]) => ({ x, y: GY_DRIVE, z, s: h, ry }));
      if (have('w54rainfar') && trees.length) many('w54rainfar', trees, parent, 0.3, (made) => { for (const im of made) { im.name = 'the rain trees among the houses, seen from a room'; im.frustumCulled = false; im.receiveShadow = false; } }); else if (trees.length) waiting.add('w54rainfar');
      ABOVE55.houses = houses.length; return cars;
    }
'''
t=t[:i]+new+t[j:]
# --- the yard: only its strip by the lane is seen from the twelfth floor (the window's sill hides the rest)
i=t.index("    /* THE HOTEL'S OWN YARD, straight down"); j=t.index("    /* the carts and the kerb's motorbikes seen from a room")
yard='''    /* THE HOTEL'S OWN YARD, under the twelfth floor's windows. From that window the sill hides everything nearer than 13 m from the wall, so what is to be seen stands along the lane:
       the wall and its gate, the guard's hut with its light on, the staff's motorbikes under a tin roof, their cars in the bays, the laundry's low wing with its ducts on the roof, its lit
       door and the hotel's sheets on the lines */
    function aboveYard(parent) {
      const A = aboveMats(), { x0, x1, z0, z1 } = YARD55, y = GY_DRIVE, cars = [], bikes = [], G = 63 & ~32, W0 = x1 - 7.6;
      floor(A.yard, x0, z0, x1, z1, y + 0.01);
      for (const [xa, xb] of [[x0, LOB.x - 9.5], [LOB.x - 3.5, x1]]) boxW(mConcrete, (xa + xb) / 2, y + 1.1, z0, xb - xa, 2.2, 0.18, G);
      for (const px of [x0, x1]) boxW(mConcrete, px, y + 1.1, (z0 + z1) / 2, 0.18, 2.2, z1 - z0, G);
      for (const px of [LOB.x - 9.5, LOB.x - 3.5]) { boxW(mConcrete, px, y + 1.3, z0, 0.36, 2.6, 0.36, G); ABOVE55.lamps.push([px, y + 2.85, z0, 0.26, 1.0, 0.85, 0.6, 0, 0]); }
      for (let k = 0; k <= 7; k++) floor(mLine, LOB.x - 1.4 + k * 2.6 - 0.05, z0 + 0.5, LOB.x - 1.4 + k * 2.6 + 0.05, z0 + 5.2, y + 0.022);
      [[0, 1, false], [1, 0, true], [3, 6, false], [4, 3, false], [6, 7, true]].forEach(([k, c, suv]) => cars.push({ x: LOB.x - 0.1 + k * 2.6, y: y + 0.02, z: z0 + 2.9, ry: k % 2 ? 0 : Math.PI, suv, c }));
      cars.push({ x: LOB.x - 14.2, y: y + 0.02, z: z0 + 8.0, ry: Math.PI / 2 + 0.05, suv: true, c: 0 });                                                          // the hotel's own car
      /* the laundry's wing: a low block from the building to the lane's wall, its ducts and hoods on the roof, its door open on the yard, the sheets on lines over it */
      { const kh = 3.4, wz = (z0 + 0.2 + z1) / 2, wd = z1 - z0 - 0.2; boxW(mStonePale, (W0 + x1) / 2, y + kh / 2, wz, x1 - W0, kh, wd, 63 & ~48); floor(A.roof, W0, z0 + 0.2, x1, z1, y + kh);
        for (const px of [W0 + 0.08, x1 - 0.08]) boxW(mStonePale, px, y + kh + 0.16, wz, 0.16, 0.32, wd, G); boxW(mStonePale, (W0 + x1) / 2, y + kh + 0.16, z0 + 0.28, x1 - W0, 0.32, 0.16, G);
        for (const [vx, vz] of [[W0 + 1.5, z0 + 6.4], [W0 + 1.5, z0 + 9.0]]) { boxW(mGalv, vx, y + kh + 0.3, vz, 0.9, 0.6, 0.9, G); lathe(mGalv, [[0.0, 0], [0.26, 0], [0.26, 1.05], [0.46, 1.1], [0.46, 1.26], [0.0, 1.4]], vx, y + kh + 0.6, vz, 10); }
        boxW(mGalv, W0 + 1.5, y + kh + 0.55, z0 + 7.7, 0.42, 0.42, 1.9, G);
        for (let k = 0; k < 3; k++) { boxW(mACBody, W0 + 6.4, y + kh + 0.55, z0 + 5.8 + k * 1.6, 1.0, 1.1, 1.3, G); lathe(mShopDark, [[0.0, 0], [0.4, 0], [0.4, 0.02], [0.0, 0.021]], W0 + 6.4, y + kh + 1.11, z0 + 5.8 + k * 1.6, 10); }
        const dz = z0 + 4.4, X = W0 - 0.012; quadPart(mRoom, [X, y + 0.02, dz - 0.6], [X, y + 0.02, dz + 0.6], [X, y + 2.15, dz + 0.6], [X, y + 2.15, dz - 0.6], roomCell(dz - 0.6, dz + 0.6, 2.13, 3.3)); quadPart(mRoom, [X, y + 1.2, dz + 2.2], [X, y + 1.2, dz + 4.6], [X, y + 2.1, dz + 4.6], [X, y + 2.1, dz + 2.2], roomCell(dz + 2.2, dz + 4.6, 0.9, 5.1));
        ABOVE55.pools.push([W0 - 1.7, y + 0.03, dz, 5.0]); ABOVE55.lamps.push([W0 - 0.25, y + 2.6, dz, 0.34, 0.85, 0.95, 1.0, 0, 0]);
        for (let q = 0; q < 3; q++) { const lz = z0 + 1.2 + q * 1.35, xa = W0 + 0.6, xb = x1 - 0.5, ly = y + kh + 1.95; for (const px of [xa, xb]) bar(mGalv, [px, y + kh, lz], [px, ly + 0.08, lz], 0.03, 4); bar(mCable, [xa, ly, lz], [xb, ly, lz], 0.01, 3);
          for (let k = 0; k < 3; k++) { if (q === 1 && k === 2) continue; const px = xa + 0.25 + k * 2.05, h = 1.3 + 0.25 * wlh(k + q * 5.0); quadUV(mCloth[2], [px, ly - h, lz], [px + 1.75, ly - h, lz], [px + 1.75, ly, lz], [px, ly, lz]); } } }
      /* the staff's motorbikes, half of them under a tin roof; the guard's hut by the gate */
      { const sx0 = x0 + 0.5, sx1 = x0 + 6.4, sz0 = z0 + 0.4, sz1 = z0 + 3.0; for (const px of [sx0 + 0.1, sx1 - 0.1]) for (const pz of [sz0 + 0.1, sz1 - 0.1]) bar(mGalv, [px, y, pz], [px, y + 2.3, pz], 0.035, 4);
        quad(A.tin, [sx0 - 0.2, y + 2.24, sz1 + 0.35], [sx1 + 0.2, y + 2.24, sz1 + 0.35], [sx1 + 0.2, y + 2.6, sz0 - 0.2], [sx0 - 0.2, y + 2.6, sz0 - 0.2], 0, 0); for (let k = 0; k < 6; k++) bikes.push({ x: sx1 + 0.7 + k * 0.74, y, z: z0 + 1.7, ry: 0.12 * (wlh(k * 3.1) - 0.5), s: 0.84 }); }
      { const hx = LOB.x - 11.2, hz = z0 + 1.35; boxW(mStonePale, hx, y + 1.2, hz, 1.7, 2.4, 1.9, 63 & ~48); boxW(A.roof, hx, y + 2.46, hz, 2.1, 0.12, 2.3, G); quadPart(mRoom, [hx + 0.862, y + 0.95, hz + 0.6], [hx + 0.862, y + 0.95, hz - 0.6], [hx + 0.862, y + 1.95, hz - 0.6], [hx + 0.862, y + 1.95, hz + 0.6], roomCell(hz - 0.6, hz + 0.6, 1.0, 9.7)); ABOVE55.pools.push([hx + 2.2, y + 0.03, hz + 0.4, 4.2]); }
      for (const [lx, lz] of [[LOB.x + 6.4, z0 + 7.2], [LOB.x - 14.0, z0 + 5.4]]) { lathe(mGalv, [[0.0, 0], [0.1, 0], [0.09, 0.5], [0.055, 5.6], [0.0, 5.65]], lx, y, lz, 6); bar(mGalv, [lx, 5.4, lz], [lx, 5.62, lz - 1.0], 0.035, 4); boxW(mSodium, lx, 5.58, lz - 1.1, 0.2, 0.05, 0.42, 63); ABOVE55.lamps.push([lx, 5.55, lz - 1.1, 0.6, 1.0, 0.62, 0.28, 0, 0]); ABOVE55.pools.push([lx, y + 0.03, lz - 1.1, 15.0]); }
      return { cars, bikes };
    }
'''
t=t[:i]+yard+t[j:]
def rep(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a[:90]); t=t.replace(a,b)
rep("[[0.0, 0], [0.52, 0], [0.53, 0.05], [0.53, 1.1], [0.46, 1.24], [0.1, 1.31], [0.0, 1.32]], sx + (nt2 > 1 ? (k - 0.5) * 1.14 : 0), y + sh + 0.12, sz, 12)","[[0.53, 0], [0.53, 1.1], [0.44, 1.26], [0.0, 1.32]], sx + (nt2 > 1 ? (k - 0.5) * 1.14 : 0), y + sh + 0.12, sz, 9)")
rep("[[-152.6, 0.35], [-151.7, 0.28], [-150.6, 0.42], [-127.0, 0.3], [-126.0, 0.38], [-93.0, 0.33],","[[-93.0, 0.33],")
rep("for (const px of [-144.2, -109.5, -71, -47.5, -20.4, 19.6])","for (const px of [-109.5, -71, -47.5, -20.4, 19.6])")
rep("      taken.push([LOB.x, (SHOPH.near + ST.road[0]) / 2 - 6, 230, 16.5], [LOB.x, SHOPH.far + 6, 230, 10.5]);                                                        // the street itself and its two rows\n",
    "      { const n0 = SHOPH.near - 14.8, f1 = SHOPH.far + 14.8; taken.push([LOB.x, (n0 + f1) / 2, 230, (f1 - n0) / 2]); }                                                // the street itself and its two rows, to the backs of their houses\n"
    "      taken.push([(YARD55.x0 + YARD55.x1) / 2, (YARD55.z0 + ST.porch + 1) / 2, (YARD55.x1 - YARD55.x0) / 2 + 0.3, (ST.porch + 1 - YARD55.z0) / 2 + 0.3]);                       // the hotel and its yard\n")
open(f,'w',encoding='utf-8').write(t)
g=Q+'parts/b_world.js'; s=open(g,encoding='utf-8').read(); a="    const ABOVE55 = {"; assert s.count(a)==1; s=s.replace(a,"    const YARD55 = { x0: LOB.x - 26, x1: LOB.x + 26, z0: 39.9, z1: ST.porch - 15.8 };                                                // (the hotel's own yard, from its back to the lane)\n"+a); open(g,'w',encoding='utf-8').write(s)
print('ok')
