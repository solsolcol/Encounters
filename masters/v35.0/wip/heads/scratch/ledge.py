# ledge.py <dump> : what stands over each open eye of a head: a column down the middle of each eye (and a quarter to each side), from 12 mm over the open edge to the edge: height mm, how far forward, which way it faces (up +), its paint; and the skin round
import sys,numpy as np; sys.path.insert(0,'.'); import facedraw as F
h=F.Head(sys.argv[1]); f=h.P['face']; P=f['pos']*h.SC*1000; N=f['nor']; N=N/np.linalg.norm(N,axis=1,keepdims=True); qx,qy=h.place(f['pos']); v,tr,u=h.num(np.clip(qx,0,1),np.clip(qy,0,1)); inn=(qx>0)&(qx<1)&(qy>0)&(qy<1)
col=F.read(h.T,f['uv'][:,0]%1,f['uv'][:,1]%1); lin=np.where(col>0.04045,((col+0.055)/1.055)**2.4,col/12.92); Y=lin@[0.2126,0.7152,0.0722]
E=[(P[:,0]<0),(P[:,0]>0)]
for s,nm in zip(E,('right','left')):
    for a,b in ((0.2,0.35),(0.42,0.58),(0.65,0.8)):
        k=s&inn&(u>a)&(u<b)&(v>-1.0)&(v<0.4); H=v[k]*tr[k]*1000; o=np.argsort(H)
        print(nm,'across %.2f..%.2f'%(a,b)); 
        for lo in np.arange(-12,3,1.0):
            m=(H>=lo)&(H<lo+1)
            if m.sum()>3: print('   %5.1f mm over the edge: n %3d  forward z %.1f..%.1f  faces up %.2f (%.2f..%.2f) paint lum %.3f rgb %s'%(-lo-0.5,m.sum(),P[k][m,2].min(),P[k][m,2].max(),N[k][m,1].mean(),N[k][m,1].min(),N[k][m,1].max(),Y[k][m].mean(),(255*np.median(col[k][m],0)).astype(int)))
