# ictgap.py: the open face's own lip gap (mm) under any weights, and our present track laid on it with the very opening it has on our own heads
import sys; sys.path.insert(0,'port'); import numpy as np, draw as d
V=d.V*10; j=d.E[d.EN.index('jawOpen')]*10; f=np.zeros(len(V),bool); f[:9409]=True; mid=np.abs(V[:,0])<9; fr=V[:,2]>np.percentile(V[:9409,2],92)
lo=np.where(f&mid&fr&(j[:,1]<0.72*j[f&mid&fr,1].min()))[0]; top=V[lo,1].max(); lo=lo[V[lo,1]>top-2.0]; up=np.where(f&mid&fr&(np.abs(j[:,1])<0.1*abs(j[lo,1]).max())&(V[:,1]>top-2.5)&(V[:,1]<top+4))[0]
def gap(W,names):
    X=np.stack([d.toIct(w,names) for w in W]); D=d.E[:,:,1]*10; u=V[up,1]+X@D[:,up]; l=V[lo,1]+X@D[:,lo]; return u.min(1)-l.max(1)
if __name__=='__main__':
    print(len(lo),len(up),top); N=['jawOpen']; g0=gap(np.zeros((1,1)),N)[0]; print('rest',g0,[round(gap(np.array([[q]]),N)[0]-g0,1) for q in (0.1,0.2,0.3,0.5,1.0)])
