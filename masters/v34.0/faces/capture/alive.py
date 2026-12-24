import numpy as np, glob, os
R={}
for f in sorted(glob.glob('cr-*.npz')):
    z=np.load(f); R[os.path.basename(f)[3:-4]]=z['b']; names=[str(n) for n in z['names']]
A=np.concatenate(list(R.values())); print('frames', len(A), 'clips', len(R))
neu=np.concatenate([v for k,v in R.items() if 'NEU' in k])
p=np.nanpercentile(A,[50,99,100],axis=0)
emo={e:np.nanmean(np.concatenate([v for k,v in R.items() if e in k]),0) for e in ('NEU','ANG','DIS','FEA','HAP','SAD')}
print('%-20s %6s %6s %6s | mean by feeling NEU ANG DIS FEA HAP SAD'%('value','median','p99','max'))
o=np.argsort(p[1])
for i in o: print('%-20s %6.3f %6.3f %6.3f | %s'%(names[i],p[0][i],p[1][i],p[2][i],' '.join('%.2f'%emo[e][i] for e in emo)))
