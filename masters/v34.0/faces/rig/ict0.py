import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from ictlib import *
print('neutral min',NEU.min(0),'max',NEU.max(0)); a,b=RNG['face']; print('face part',NEU[a:b].min(0),NEU[a:b].max(0))
for n in ENAME:
    d=np.linalg.norm(EXP[EI[n]][:9409],axis=1); print('%-18s most %.2f (cm?)  points moved over a tenth of it %d'%(n,d.max(),(d>0.1*d.max()).sum()))
T=part('face'); E=np.vstack([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); l=np.linalg.norm(NEU[E[:,0]]-NEU[E[:,1]],axis=1); print('its face triangles',len(T),'edge median',np.median(l),'90th',np.percentile(l,90))
