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
for f,s in T.items(): open(P+f,'w',encoding='utf-8').write(s)
print('written',len(T),'files in',P)
