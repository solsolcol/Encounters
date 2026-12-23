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
for f,s in T.items(): open(P+f,'w',encoding='utf-8').write(s)
print('written',len(T),'files in',P)
