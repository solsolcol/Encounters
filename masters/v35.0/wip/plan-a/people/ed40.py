import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"S.mine = true; S.r0 = S.r > 0.2 ? S.r : 1; S.rate = 1.9 * g.half; S.ph = lifts(g, w) * D; }","S.mine = true; S.r0 = S.r > 0.2 ? S.r : 1; S.rate = 1.9 * g.half; const at = lifts(g, w) * D; S.gap = t - C.t0 - at; S.gap -= D * Math.round(S.gap / D); S.ph = at; }")
s=ed(s,"    /* how much of it: the whole at the pace the chapter goes,","    /* (from one moment of the walk to another is gone, never leapt: there may be some of it on them already) */\n    if (S.gap) { S.gap *= Math.exp(-d / 0.1); if (Math.abs(S.gap) < 2e-3 || cut) S.gap = 0; } const ph = S.gap ? (((S.ph + S.gap) % D) + D) % D : S.ph;\n    /* how much of it: the whole at the pace the chapter goes,")
s=ed(s,"X.con = [isDown(g, 0, S.ph / D), isDown(g, 1, S.ph / D)];","X.con = [isDown(g, 0, ph / D), isDown(g, 1, ph / D)];")
s=ed(s,"C.turn(q, S.ph, _r);","C.turn(q, ph, _r);")
s=ed(s,"C.hipsAt(S.ph, _e);","C.hipsAt(ph, _e);")
save('index.mjs',s); print('forty')
