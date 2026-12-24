# mapfix.py: which mesh points stand for the tracker's lip and iris points. The lips touch at rest, so "nearest" cannot tell the upper lip from the lower: the jaw's own shape can
import numpy as np, ictdraw as D
E=D.EXPN; J=D.EXP[E.index('jawOpen')]; L0=(D.NEU[D.LT]*D.LW[...,None]).sum(1); dJ=(J[D.LT]*D.LW[...,None]).sum(1)
UP=[78,191,80,81,82,13,312,311,310,415,308]; LO=[78,95,88,178,87,14,317,402,318,324,308]; UPO=[61,185,40,39,37,0,267,269,270,409,291]; LOO=[61,146,91,181,84,17,314,405,321,375,291]
print('jaw moves (y) inner upper', np.round(dJ[UP,1],2)); print('inner lower', np.round(dJ[LO,1],2)); print('outer upper', np.round(dJ[UPO,1],2)); print('outer lower', np.round(dJ[LOO,1],2))
print('mouth corner jaw vertical travel', dJ[61,1], dJ[291,1], 'lowest travel in the face', J[:9409,1].min())
print('inner points y,z upper', np.round(L0[UP][:,1:],2).tolist()); print('lower', np.round(L0[LO][:,1:],2).tolist())
print('iris points', np.round(L0[468:478],2).tolist()); print('which part they sit on', [int(t[0]) for t in D.LT[468:478]])
for a,(c,f,ang) in D.EYE.items(): print('ball', a, 'centre', np.round(c,2), 'front', np.round(f,2))
print('lids', {i:np.round(L0[i],2).tolist() for i in (159,145,386,374,33,133,263,362)})
