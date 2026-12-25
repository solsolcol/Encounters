import os,sys
D=sys.argv[1]+'/'
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
p=D+'index.mjs'; s=open(p,encoding='utf-8').read()
s=ed(s,"A turn on the spot is made on the walk's own legs: half of the walk, two steps a second,","A turn on the spot is made on the walk's own legs: seven tenths of them and a third of its arms, two steps a second,")
s=ed(s,"coming round on the spot, half of the walk's own legs, two steps a second,","coming round on the spot, seven tenths of the walk's own legs and a third of its arms, two steps a second,")
s=ed(s,"an arm that hangs, hangs: in at the ribs, the palm at the thigh,","an arm that hangs, hangs: in at the ribs, outside a jacket's hem, the palm at the thigh,")
open(p+'.new','w',encoding='utf-8').write(s); os.replace(p+'.new',p); print('forty-seven')
