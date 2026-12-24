import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from ictlib import *; import fit as FT; from scipy.spatial import cKDTree
G={'eyes, upper rim':[246,161,160,159,158,157,173,466,388,387,386,385,384,398],'eyes, lower rim':[7,163,144,145,153,154,155,249,390,373,374,380,381,382],'eye corners':[33,133,263,362],'mouth corners':[61,291],'lips, outer':[40,39,37,0,267,269,270,91,84,17,314,321,181,405],'lips, inner':[78,81,13,311,308,402,14,178],'nose':[1,2,4,98,327,129,358,168,6,197,195,5],'brows':[70,63,105,66,107,300,293,334,296,336],'chin':[152,175,199,200,18]}
q=np.load(F+'/ict/mp478.npz'); M68={36:33,37:160,38:158,39:133,40:153,41:144,42:362,43:385,44:387,45:263,46:373,47:380,60:78,61:81,62:13,63:311,64:308,65:402,66:14,67:178,48:61,54:291}
for who in sys.argv[1:]:
    h=head(who); Z=np.load(F+'/fit-%s.npz'%who); W=Z['W']; L=h.LMU*h.SC; pt=np.full((478,3),np.nan)
    for i in range(468):
        if q['tri'][i,0]>=0 and q['tri'][i].max()<9409: pt[i]=(q['w'][i][:,None]*W[q['tri'][i]]).sum(0)
    for a,b in M68.items(): pt[b]=W[LM68[a]]
    for n,ids in G.items(): e=(pt[ids]-L[ids])*1000; print('  %-16s'%n,'off by',np.round(np.linalg.norm(e,axis=1),1),'| mean dx dy dz',np.nanmean(e,0).round(1))
    C=centre(h); col=np.zeros((len(W),3)); col[:]=(0.5,0.42,0.38); T=part('face','head','socket')
    a,_=draw(W,T,col,0,C,88,6.0); b,_=draw(W,T,col,40,C,88,6.0); s0,_=h.draw({},0,C,88,6.0,asp=1.32,mode='shape',ss=2,lash=False); s1,_=h.draw({},40,C,88,6.0,asp=1.32,mode='shape',ss=2,lash=False)
    save(np.concatenate([s0,a],1),F+'/pic/fit-%s-0.png'%who); save(np.concatenate([s1,b],1),F+'/pic/fit-%s-40.png'%who); print(who,a.shape)
