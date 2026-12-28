S='/tmp/claude-0/s/917798009212/scratchpad/ag/lens/ac/masters/v32.0/parts/'
import os
def ed(f,L):
    p=S+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:120]); s=s.replace(a,b)
    open(p+'.n','w',encoding='utf-8').write(s); os.replace(p+'.n',p); print(f,len(L))
ed('z_shots_ac.js',[
 ("const THROUGH = { wide: [295.53, 1.375, 0.0], at: [[296.52, 1.49, 0.46], [296.56, 1.44, 0.46]], fov: [54, 36], hand: 0.3,","const THROUGH = { as: 'said', wide: [295.53, 1.245, 0.0], at: [[296.52, 1.375, 0.42], [296.56, 1.38, 0.44]], fov: [54, 38], hand: 0.3,"),
 ("const WATER = { wide: [[301.62, 2.02, 3.74], [301.66, 1.96, 3.76]]","const WATER = { wide: [[301.62, 2.08, 3.84], [301.66, 2.02, 3.84]]"),
 ("const WETFACE = { wide: [[300.62, 1.06, 3.98], [300.72, 1.06, 4.0]], at: [[299.80, 1.02, 3.52], [299.72, 1.02, 3.50]], fov: [40, 27], focus: 'ryan',","const WETFACE = { face: 'ryan', eye: [[300.98, 1.10, 3.94], [301.05, 1.10, 3.96]], size: [0.25, 0.30], x: [-0.08, -0.22], focus: 'ryan',"),
 ("at: [[10.14, 1.42, -5.0], [10.4, 1.4, -5.0]] }, starts: 1.2, ends: 4.1, focus: 'desmond'","at: [[9.76, 1.42, -5.6], [10.05, 1.4, -5.4]] }, starts: 1.2, ends: 4.1, focus: 'desmond'"),
 ("far: [2.7, 2.9], aside: [-0.95, -1.2], up: -0.16, fov: [50, 34], focus: 'jason'","far: [3.3, 3.2], aside: [0.3, 0.1], x: [-0.6, -0.12], up: -0.16, fov: [50, 36], focus: 'jason'"),
 ("far: [2.0, 2.2], aside: [0.42, 0.5], up: -0.1, fov: [54, 34], focus: 'ryan'","far: [2.6, 2.4], aside: [-0.35, -0.3], x: [0.62, 0.34], up: -0.1, fov: [50, 34], focus: 'ryan'"),
 ("to: { eye: [[-1.66, 1.58, 83.25], [-1.72, 1.58, 83.3]], fov: [32, 20] }","to: { eye: [[-1.88, 1.58, 83.40], [-1.86, 1.58, 83.4]], fov: [33, 20.5] }"),
 ("to: { eye: [[296.42, 1.63, 0.34], [296.80, 1.6, 0.30]] }, fov: [38, 26], focus: 'lily', rack: [[2.5, 'ryan'], [4.9, 'lily']]","to: { eye: [[296.48, 1.64, 0.50], [296.80, 1.6, 0.38]] }, fov: [38, 26], focus: 'lily', rack: [[2.5, 'ryan'], [4.9, 'lily']]"),
 ("to: { eye: [[296.42, 1.63, 0.34], [296.80, 1.6, 0.30]] }, fov: [38, 26], focus: 'lily', rack: [[0.9, 'ryan'], [3.7, 'lily']]","to: { eye: [[296.48, 1.64, 0.50], [296.80, 1.6, 0.38]] }, fov: [38, 26], focus: 'lily', rack: [[0.9, 'ryan'], [3.7, 'lily']]"),
 ("to: { at: [[296.90, 1.44, -1.87], [296.86, 1.42, -1.87]] }","to: { at: [[296.76, 1.44, -1.87], [296.70, 1.42, -1.87]] }"),
 ("at: [[296.20, 1.34, 0.0], [296.42, 1.36, -0.1]], fov: [42, 28]","at: [[296.20, 1.44, 0.0], [296.42, 1.44, -0.1]], fov: [42, 28]"),
 ("Object.assign({ t: T.balcony + 2.72, out: ['zavier', 'lily'], push: 1.16, starts: 0.4, ends: 5.4,","Object.assign({ t: T.balcony + 2.72, out: ['zavier', 'lily'], push: 1.12, starts: 0.4, ends: 5.4,"),
 ("wide: [[299.72, 1.5, 4.02], [299.62, 1.5, 4.04]], at: [[300.62, 1.55, 3.28], [300.60, 1.54, 3.28]], fov: [36, 25]","wide: [[299.26, 1.52, 3.98], [299.2, 1.52, 4.0]], at: [[300.60, 1.50, 3.30], [300.50, 1.50, 3.32]], fov: [34, 24]"),
 ("wide: [[297.12, 1.6, 0.44], [297.5, 1.58, 0.5]], at: [[296.42, 1.40, -1.9], [296.52, 1.38, -1.9]], to: { eye: [[297.06, 1.58, 0.22], [297.4, 1.56, 0.2]] }, fov: [36, 25]","wide: [[297.20, 1.6, 0.34], [297.42, 1.58, 0.42]], at: [[296.10, 1.42, -1.9], [296.30, 1.40, -1.9]], to: { eye: [[297.18, 1.59, 0.26], [297.36, 1.57, 0.26]] }, fov: [38, 26]"),
 ("{ t: T.zv54A13 + 2.68, wide: [299.22","{ t: T.zv54A13 + 3.0, wide: [299.22"),
 ("wide: [[10.86, 1.12, -16.6], [10.7, 1.12, -16.6]], at: [[11.45, 1.62, -8.0], [11.3, 1.5, -8.0]], fov: [31, 19], hand: 0.3, key: { side: 26, up: -8, color: PHONE, wide: 60, far: 4, k: 1.1 }, focus: 'jason', rack: [[1.2, 'meiling'], [2.6, 'rose']]","wide: [[11.3, 1.2, -10.2], [11.15, 1.2, -10.2]], at: [[11.44, 1.44, -4.0], [11.32, 1.40, -4.0]], fov: [40, 26], out: ['jason', 'desmond'], hand: 0.3, key: { side: 26, up: -8, color: PHONE, wide: 60, far: 4, k: 1.1 }, focus: 'meiling', rack: [[2.1, 'rose']]"),
 ("wide: [NEARBOY, NEARBOY], at: TWOAT, fov: [40, 27], hand: 0, key: FELL(-28","wide: [NEARBOY, NEARBOY], at: TWOAT, fov: [44, 28], hand: 0, key: FELL(-28"),
 ("far: [2.4, 2.5], aside: [0.35, 0.45], up: -0.1, fov: [54, 36], focus: 'ryan', rack: [[1.5, 'zavier']]","far: [2.6, 2.5], aside: [-0.35, -0.3], x: [0.62, 0.34], up: -0.1, fov: [50, 35], focus: 'ryan', rack: [[1.5, 'zavier']]"),
 ("at: [[-0.12, 1.42, 84.5], [-0.05, 1.4, 84.5]], fov: [36, 25]","at: [[0.0, 1.42, 84.5], [0.05, 1.4, 84.5]], fov: [37, 25]"),
 ("stand: { rose: [0.42, 0.46, 0]","stand: { rose: [0.42, 0.60, 0]"),
 ("{ t: T.zv54C7 + 3.42, two: ['zavier', 'ryan'], eye: [[300.12, 1.22, 1.72], [300.12, 1.22, 1.6]], fov: [46, 28], cut: 'chest'","{ t: T.zv54C7 + 3.42, as: 'said', wide: [[300.14, 1.18, 1.62], [300.14, 1.18, 1.5]], at: [300.13, 1.12, 3.6], fov: [47, 29]"),
])
ed('c_yzac.js',[
 ("const shutAC = (k, T) => (k === 'A' ? T.zv54A13 + 0.75 : T.zv54C8 + 2.7);","const shutAC = (k, T) => (k === 'A' ? T.zv54A13 + 1.35 : T.zv54C8 + 2.7), outAC = (k, T, t) => isAC(k) && t > shutAC(k, T) + AC54.door.shuts + 0.05;"),
 ("(k === 'A' ? T.ly54A3 + 1.75 : k === 'C' ? T.later - 1.35","(k === 'A' ? T.ly54A3 + 0.95 : k === 'C' ? T.later - 1.7"),
 ("[T.zv54A13 + 2.68, { go: [[T.zv54A13 + 2.7, HX - 1.1, 0.35], [T.zv54A13 + 5.6, HX + 0.12, 2.36]] }], [T.zv54A13 + 5.7,","[T.zv54A13 + 2.98, { go: [[T.zv54A13 + 3.0, HX - 1.1, 0.35], [T.zv54A13 + 5.9, HX + 0.12, 2.36]] }], [T.zv54A13 + 6.0,"),
 ("at: { x: 300.62, z: 3.40, ry: -Math.PI / 2 }","at: { x: 300.62, z: 3.34, ry: -88 * DEG }"),
 ("sit: true, eye: 1.2, at: by }]","sit: true, eye: 1.12, at: by }]"),
 ("[T.zv54A13 - 0.95, T.zv54A13 + 2.6, [HX - 2.2, 1.3, -3.6]], [T.zv54A13 + 2.68, T.zv54A14 - 0.3,","[T.zv54A13 - 0.95, T.zv54A13 + 2.9, [HX - 2.2, 1.3, -3.6]], [T.zv54A13 + 2.98, T.zv54A14 - 0.3,"),
])
ed('c_ymorning.js',[
 ("      morningTorch(true);\n","      if (!isAC(k)) morningTorch(true);      // (A and C, 28 Dec 2026: every morning picture of theirs is taken from outside his eyes, and the lamp he carries is what lights it: src/films/shots.mjs `key`)\n"),
 ("const go = (n, j, a, way, b, turn, t0)","const goers = isAC(k) ? names.slice().sort((p, q) => firstOut(k, p) - firstOut(k, q)) : names, go = (n, j, a, way, b, turn, t0)"),
 ("waysApart(names.map((n, j) => go(n, j, PL('leave', n)","waysApart(goers.map((n, j) => go(n, j, PL('leave', n)"),
 ("journeyF(P, t >= later && W.out ? W.out[n] : W.in[n], t); });","journeyF(P, t >= later && W.out ? W.out[n] : W.in[n], t); if (outAC(k, T, t)) hideF(P); });"),
])
