import sys,numpy as np; sys.path[:0]=['/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch','/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair']; import crack
for f in sys.argv[1:]:
    V,W,pt,jn,ibm,J=crack.read(f); mm=1700/np.ptp(V[:,1]); C=np.linalg.inv(ibm[jn.index('Head')].T)[:3,3]*mm; L=V*mm-C; print(f.split('/')[-1],jn[:14])
    for y in (-85,-100,-115,-130):
        r=[]
        for x in (-24,-16,-10,-6,-3,0,3,6,10,16,24):
            m=(np.abs(L[:,0]-x)<2.5)&(np.abs(L[:,1]-y)<4)&(L[:,2]>50)
            if m.sum()==0: r.append('%4d: -'%x); continue
            z=L[m][:,2]; k=np.where(m)[0][z>z.max()-6]; w=W[k].mean(0); o=np.argsort(-w)[:4]; r.append('%4d: '%x+' '.join('%s %.2f'%(jn[i][:12],w[i]) for i in o if w[i]>.02)+' sd %.2f'%W[k].std(0).max())
        print(' y',y); print('    '+'\n    '.join(r))
