import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("{ const A = S.snd.map(r => [r[0], I[r[1]], r[2], r[3]]), B = T.snd.map(r => [back(r[0]), J[r[1]], r[2], r[3]]),","{ const beg = (r) => r[2] !== -1, A = S.snd.filter(beg).map(r => [r[0], I[r[1]], r[2], r[3]]), B = T.snd.filter(beg).map(r => [back(r[0]), J[r[1]], r[2], r[3]]),      /* (-1: asked for and there, and none begun: the asker was handed the one that sounds already) */\n     ")
open(p,'w',encoding='utf-8').write(s); print('ok')
