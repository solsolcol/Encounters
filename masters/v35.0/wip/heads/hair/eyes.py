import sys,numpy as np,cv2; sys.path.insert(0,'/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair'); from load import Head; from draw import raster,shade
h=Head(); q=h.P['face']; X=h.X; names=X['pieces']['face']['names']; V,N,U,T=q['pos'],q['nor'],q['uv'],q['ix'].astype(int); bl=h.g('face_t%d'%names.index('blink'),3)*h.SC; print('blink moves', np.linalg.norm(bl,axis=1).max())
R=[]
for (x0,x1) in ((-60,-8),(8,60)):
    r=[]
    for v in (V,V+bl):
        k=(v[T][:,:,2].max(1)>40)&(v[T][:,:,1].max(1)>705)&(v[T][:,:,1].min(1)<748); t=T[k]; fn=np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]); n=np.zeros_like(v); [np.add.at(n,t[:,j],fn) for j in range(3)]; n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
        Z,I,B=raster(v,t,16,x0,x1,708,746); r.append(shade(n,t,I,B)); 
    r.append(shade(N,t,*raster(V,t,16,x0,x1,708,746)[1:],S=h.sheet,U=U)); R.append(np.hstack(r))
cv2.imwrite('pic/ey.png',np.vstack(R)); print(np.vstack(R).shape)
