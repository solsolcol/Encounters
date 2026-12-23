# fix3.py <parts folder>: what the cut-heads check (cuts.py: every shot stepped on a phone's frame) and the first pictures showed, after fix.py and fix2.py
import sys
P=sys.argv[1].rstrip('/')+'/'; T={}
def rep(f,a,b,what,n=1):
    s=T.get(f) or open(P+f,encoding='utf-8').read(); assert s.count(a)==n,(f,what,s.count(a)); T[f]=s.replace(a,b); print('ok',f,what)
W,Y,C='b_world.js','c_yfilm.js','c_cast.js'
# ---------------- 19 · the opening on a phone: a face in the cab whole, its own side of the picture open to where it looks (a third of her head, then of his, was out of the frame through every one of their singles)
rep(Y,"CW([-0.45, 1.235, 0.80]), [40, 31], CW([0.12, 1.275, 0.27]), CW([-0.455, 1.24, 0.80]), [38.5, 30], { p: [null, CW([-0.40, 1.24, 0.85])] }","CW([-0.45, 1.235, 0.80]), [50, 31], CW([0.12, 1.275, 0.27]), CW([-0.455, 1.24, 0.80]), [48.5, 30], { p: [null, CW([-0.40, 1.225, 0.915]), null, CW([-0.40, 1.23, 0.93])] }",'19 hers')
rep(Y,"CW([0.45, 1.255, 0.76]), [41, 32], CW([-0.19, 1.255, 0.265]), CW([0.452, 1.257, 0.765]), [40, 31.2], { p: [null, CW([0.40, 1.255, 0.81])] }","CW([0.45, 1.255, 0.76]), [50, 32], CW([-0.19, 1.255, 0.265]), CW([0.452, 1.257, 0.765]), [49, 31.2], { p: [null, CW([0.40, 1.245, 0.90])] }",'19 his')
rep(Y,"CW([0.453, 1.258, 0.767]), [39.5, 30.8], CW([-0.14, 1.255, 0.31]), CW([0.455, 1.26, 0.77]), [38.5, 30], { p: [null, CW([0.40, 1.258, 0.81])] }","CW([0.453, 1.258, 0.767]), [51, 30.8], CW([-0.14, 1.255, 0.31]), CW([0.455, 1.26, 0.77]), [50, 30], { p: [null, CW([0.40, 1.248, 0.91]), null, CW([0.40, 1.248, 0.93])] }",'19 his again')
rep(Y,"CW([0.44, 1.255, 0.78]), [41, 32], CW([-0.17, 1.26, 0.23]), CW([0.445, 1.257, 0.78]), [40, 31], { p: [null, CW([0.39, 1.256, 0.82])] }","CW([0.44, 1.255, 0.78]), [50, 32], CW([-0.17, 1.26, 0.23]), CW([0.445, 1.257, 0.78]), [49, 31], { p: [null, CW([0.39, 1.246, 0.91])] }",'19 his thanks')
rep(Y,"[LOB.x + 0.02, 1.3, PO], [46, 36], [LOB.x + 0.85, 1.24, LOB.z - 3.8], [LOB.x - 1.0, 1.3, PO - 2.4], [48, 38], { focus: false }),","[LOB.x + 0.02, 1.3, PO], [54, 36], [LOB.x + 0.85, 1.24, LOB.z - 3.8], [LOB.x - 1.0, 1.3, PO - 2.4], [58, 38], { focus: false, p: [null, INP, null, INP] }),",'19 they come in')
rep(Y,"      const c1 = T.ch55o7 + 3.72, tr0 = T.zv55o8 + 1.62,","      /* (a phone's aim as the two of them come in: between them, so neither walks out of its narrow picture) */\n      const INP = () => { const a = cast.zavier.group.position, b = cast.cheryl.group.position; return [(a.x + b.x) / 2, 1.22, (a.z + b.z) / 2]; };\n      const c1 = T.ch55o7 + 3.72, tr0 = T.zv55o8 + 1.62,",'19 between them')
# ---------------- the mirror's film on a phone: the lens goes between the two of them to the glass (it began with her shoulder alone in it); her face whole as she says it moves by itself
rep(Y,"'between', E6(4.86, 1.50, 3.35), E6(5.76, 1.50, 0.02), [44, 34], E6(5.26, 1.50, 2.30), E6(5.82, 1.51, 0.02), [36, 27], { focus: false }","'between', E6(4.86, 1.50, 3.35), E6(5.76, 1.50, 0.02), [66, 34], E6(5.26, 1.50, 2.30), E6(5.82, 1.51, 0.02), [50, 27], { focus: false, p: [E6(5.30, 1.44, 3.85), E6(5.34, 1.42, 0.02), E6(5.29, 1.48, 2.75), E6(5.62, 1.50, 0.02)] }",'M between')
rep(Y,"'her', E6(5.10, 1.45, 0.52), herF, [42, 32], E6(5.16, 1.45, 0.60), herF, [38, 28.5], {}","'her', E6(5.10, 1.45, 0.52), herF, [48, 32], E6(5.16, 1.45, 0.60), herF, [45, 28.5], { p: [null, headAt('cheryl')] }",'M her')
# (the first blow: her own face in the glass as it jumps, the frame's left edge beside it, her sleeve alone no longer in its corner)
rep(Y,"'edge', E6(5.06, 1.34, 1.18), E6(5.66, 1.60, 0.02), [58, 44], E6(5.12, 1.36, 1.06), E6(5.64, 1.61, 0.02), [55, 41], { focus: false }","'edge', E6(5.36, 1.39, 1.02), E6(5.55, 1.46, 0.02), [54, 42], E6(5.40, 1.40, 0.88), E6(5.56, 1.46, 0.02), [51, 39], { focus: false }",'M edge')
# ---------------- 19 · the wet road never burns white: where many lights' streaks lie over one another the brightest is seen, not their sum
rep(W,"transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });\n      if (ONEPASS) m.forceSinglePass = true; mats.push(m);\n      const zr =",
      "transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, premultipliedAlpha: true });\n"
      "      /* (FRAMES, 23 Dec 2026: they were summed. From a lens low over the road, looking along it, a row of thirty signs lies on one line: thirty dim streaks made one sheet of pure white\n"
      "         beside the car ahead. A point of a wet road shows the one light that is mirrored in it: the brightest of what lies over it is kept, so nothing piles up) */\n"
      "      if (ONEPASS) m.forceSinglePass = true; mats.push(m);\n      const zr =",'19 the road')
# ---------------- the bus and the tuk-tuks: their level picked from where they ARE (each was judged by the spot it was loaded on: near the lens it was drawn in its far level, its paint torn into shards)
rep(W,"stand(R.key, 0, 0, 0, R.turn || 0, { parent: g, done:","stand(R.key, 0, 0, 0, R.turn || 0, { parent: g, moves: true, done:",'the bus its near level near')
# ---------------- 20 · in the morning the road is dry light, no signs lying in it
rep(W,"const e = E.y - GY_ROAD, lk = lightK('street') *","const e = E.y - GY_ROAD, dayK = lookNameW === 'MORNING' ? 0.1 : 1, lk = dayK * lightK('street') *",'20 the road by day')
rep(W,"k *= s.own ? (RMIR.on ? smo(c01((e - 1.1) / 2.6)) : 1) : lk;","k *= s.own ? (RMIR.on ? smo(c01((e - 1.1) / 2.6)) : 1) * dayK : lk;",'20 the lamps by day')
# ---------------- 3 · the light aimed by him in a tight side view too (his face in the picture, the middle of his head past its edge: he counted as out of it, and lay in the dark again: ending A, 66 s)
rep(C,"function flInPic(cam, P) {","function flInPic(cam, P, r = 0) {",'3 how wide a head is')
rep(C,"_flO.applyMatrix4(cam.projectionMatrix);\n      return (1 - smo(c01((Math.abs(_flO.x) - 1) / 0.3))) *","_flO.applyMatrix4(cam.projectionMatrix); const hx = r * 0.115 * cam.projectionMatrix.elements[0] / z;      // (`r`: the share of a head's own half-width it may stand past the edge and still be in the picture)\n      return (1 - smo(c01((Math.abs(_flO.x) - 1 - hx) / 0.3))) *",'3 and still in it')
rep(C,"const w = flInPic(cam, Z) * (1 - flInPic(cam, C));","const w = flInPic(cam, Z, 0.7) * (1 - flInPic(cam, C));",'3 him')
# ---------------- 10 · C: the morning's light on her as she sleeps, from the doors before her
rep(Y,"const EXFL55 = {","const AFL55 = { rim: [0.30, 0.30, 0.31], key: [0.20, 0.20, 0.21], face: [0.36, 0.36, 0.37], side: 1 };      // (the day through the glass doors she faces: from in front her bowed face was the darkest thing in the picture)\n      const EXFL55 = {",'10 her light')
rep(Y,"else if (k === 'C') { hideF(Z); F1.eyesOn = null; dozeF(WORLD.LOBCHAIR.at, WORLD.LOBCHAIR.ry, t); clerkAt(t); }","else if (k === 'C') { hideF(Z); F1.eyesOn = null; dozeF(WORLD.LOBCHAIR.at, WORLD.LOBCHAIR.ry, t); clerkAt(t); filmLightSet(AFL55); }",'10 on her')
# ---------------- phones: slivers of the other one at the picture's edge, out of it or whole
rep(Y,"herF, [40 - 3 * c, 30 - 2.5 * c], {});\n      /* down the length","herF, [40 - 3 * c, 30 - 2.5 * c], { p: [E6(4.22 + 0.07 * c, 1.63, 1.48 + 0.03 * c), null, E6(4.28 + 0.07 * c, 1.62, 1.51 + 0.03 * c), null] });      // (a phone: a hand's breadth further back, so the edge of his hair is out of its narrow picture)\n      /* down the length",'toHer')
rep(Y,": shot(t0, t1, 'glass' + n, glassE(n), hisF, G[n], glassE(n), hisC, [G[n][0] * 0.88, G[n][1] * 0.88], {});",": shot(t0, t1, 'glass' + n, glassE(n), hisF, G[n], glassE(n), hisC, [G[n][0] * 0.88, G[n][1] * 0.88], isB ? { p: [null, offHer(hisF), null, offHer(hisC)] } : {});",'B close from the glass')
rep(Y,"      const glassE = (n) =>","      const offHer = (f) => () => { const q = f(); return [q[0] + 0.041, q[1], q[2] - 0.058]; };      // (B, a phone, his face at its nearest: he a little to the left of the middle, and she, a step behind him, wholly out: a quarter of her face stood at the picture's edge)\n      const glassE = (n) =>",'B off her')
rep(Y,"[X0 - 0.72, 1.56, Z0 + 0.68], hisC, [33, 24.5], {}); }","[X0 - 0.72, 1.56, Z0 + 0.68], hisC, [33, 24.5], k === 'C' ? { p: [[X0 - 0.80, 1.55, Z0 + 0.96], null, [X0 - 0.62, 1.56, Z0 + 0.76], null] } : {}); }      // (C, a phone: from where he stands between the lens and her: one of her eyes looked out from behind his collar)",'C the turning')
rep(Y,"'twoB', Z(4.2, 1.42, 1.9), Z(1.86, 1.30, 3.03), [52, 36], Z(4.34, 1.42, 1.84), Z(1.86, 1.30, 3.03), [52, 36], { focus: false });","'twoB', Z(4.2, 1.42, 1.9), Z(1.86, 1.30, 3.03), [52, 36], Z(4.34, 1.42, 1.84), Z(1.86, 1.30, 3.03), [52, 36], { focus: false, p: [null, Z(1.86, 1.30, 2.985), null, Z(1.86, 1.30, 2.985)] });",'B two')
rep(Y,"{ focus: false, p: [[LX - 0.10, 1.44, LZ + 2.0], [LX + 0.22, 1.16, LBZ + 1.2], [LX - 0.08, 1.44, LZ + 1.8], [LX + 0.24, 1.17, LBZ + 1.2]] });","{ focus: false, p: [[LX + 0.22, 1.44, LZ + 1.65], herGo, [LX + 0.18, 1.44, LZ + 1.5], [LX - 0.30, 1.17, LBZ + 1.5]] });",'D with her, past him')
rep(Y,"return [g.x + 0.28, 1.12, g.z - 0.40]; };","return [g.x + 0.75, 1.14, g.z - 0.50]; };",'D ahead of her')
rep(Y,"(a phone goes with her: its narrow picture stood on the empty floor until she was at the lift)","(a phone goes with her from the desk, and as she nears the lift he stands in it, watching her go)",'D said')
# ---------------- the mirror's film: him whole in the glass too
rep(Y,"'glass6', E6(6.58, 1.50, 2.12),","'glass6', E6(6.63, 1.50, 2.12),",'MB both whole')
for f,s in T.items(): open(P+f,'w',encoding='utf-8').write(s)
print('written',len(T),'files in',P)
