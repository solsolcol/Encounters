import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"if (!S.mine) { S.off = going && ww > 0.9 && vr > 0.3 && Math.abs(vr / Math.max(0.05, S.r * pc) - 1) > 0.33 ? S.off + d : 0; if (S.off > 0.6 || !going) { S.mine = true; S.r0 = S.r > 0.2 ? S.r : 1; S.rate = S.r; } }",
"if (!S.mine) { const q0 = vr / Math.max(0.05, S.r * pc); S.off = going && ww > 0.9 && vr > 0.3 && S.r > 0.2 && (q0 < 0.97 || q0 > 1.33) ? S.off + d : 0; if (S.off > (q0 > 1 ? 0.6 : 0.2) || !going) { S.mine = true; S.r0 = S.r > 0.2 ? S.r : 1; S.rate = S.r; } } else if (going && ww > 0.9 && S.r > 0.2) S.r0 += (S.r - S.r0) * (1 - Math.exp(-d / 0.5));")
s=ed(s,"S.r0 * (q > 0.7 && q < 1.35 ? 1 : Math.max(0.8, Math.min(1.25, Math.sqrt(q))))","S.r0 * (q < 1 ? Math.max(0.8, q) : Math.min(1.25, 1 + Math.max(0, q - 1.35) * 0.6))")
s=ed(s,"and only where a chapter goes over\n     the ground a third faster or slower than its steps do, and goes on so, a clock of its own: the steps a little quicker or slower, the rest of it in their length */",
"and where a chapter goes over the\n     ground slower than its steps do, the steps come as much slower, up to a fifth, each as long as the take has it (today's length, and no foot sliding); where it goes faster they are longer, by up to a third, and only past that quicker */")
save('index.mjs',s); print('thirtyeight')
