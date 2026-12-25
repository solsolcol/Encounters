# asym.py: how lopsided the actor's face really is: the same skin solved with the left-right penalty taken down
import sys; sys.path.insert(0,'port'); from lib import *; import a2f3, tempfile
for key,d in (('ch55k3','v3e'),('ch55m3','v3e'),('ch55c3','v3e'),('zv55m1','v3n'),('ck55o1','v3e'),('zv55l1','v3n')):
    idn='Claire' if key.startswith('ch') else 'James'; Z=np.load(f'out/{d}/{key}.npz'); c=json.load(open(H+f'bs_skin_config_{idn}.json')); 
    for s in (100.0,1.0,0.1):
        c['blendshape_params']['strengthSymmetry']=s; p=f'out/_cfg.json'; json.dump(c,open(p,'w')); sv=a2f3.Solve(H+f'bs_skin_{idn}.npz',p); W=np.array([sv(b.astype(np.float64)) for b in Z['b'][::2]]); N=sv.names; o=[]
        for a in ('mouthSmile','mouthFrown','mouthStretch','mouthLowerDown','mouthUpperUp','mouthPress','browDown','browOuterUp','eyeSquint','cheekSquint','noseSneer','eyeBlink'):
            L=W[:,N.index(a+'Left')]; R=W[:,N.index(a+'Right')]; o.append(f'{a} {np.mean(L-R):+.2f}~{np.percentile(np.abs(L-R),95):.2f}')
        print(key,idn,'penalty',s,' '.join(o))
