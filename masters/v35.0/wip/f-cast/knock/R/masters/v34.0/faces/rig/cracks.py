# places that are one at rest and come apart when moved (cracks), but for the two lips
import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import carry as CA; from ictlib import *; from scipy.spatial import cKDTree
for who in sys.argv[1:]:
    f=CA.carry(who); V=f.V; pr=np.array(sorted(cKDTree(V).query_pairs(4e-5))); lip=f.tw[pr].all(1)&(f.lowtw[pr[:,0]]!=f.lowtw[pr[:,1]]); pr=pr[~lip]; g=np.linalg.norm(f.X[:,pr[:,0]]-f.X[:,pr[:,1]],axis=2).max(0)*1000; b=g>0.05; print(who,'pairs at one place',len(pr),'coming apart by over 0.05 mm',int(b.sum()),'most',g.max().round(2)); 
    if b.any(): print('   where:',np.unique((V[pr[b,0]]*1000).round(0),axis=0)[:20].tolist(),'corners',(f.L[[61,291]]*1000).round(1).tolist())
