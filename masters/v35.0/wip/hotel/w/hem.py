import numpy as np, struct
d=open('bed/points.bin','rb').read(); N,C=struct.unpack('<II',d[:8]); P=np.frombuffer(d,'<f4',N*3,8).reshape(N,3).astype('f8'); I=np.frombuffer(d,'<u4',C,8+N*20).reshape(-1,3)
# cut the skin by planes z = const: the outline of the made bed there (outermost point for each angle round (0, .30))
def outline(z0):
    S=[]
    for t in I:
        q=P[t]; s=q[:,2]-z0
        if s.min()>0 or s.max()<0: continue
        pts=[]
        for a,b in ((0,1),(1,2),(2,0)):
            if (s[a]<=0)!=(s[b]<=0): u=s[a]/(s[a]-s[b]); pts.append(q[a]*(1-u)+q[b]*u)
        if len(pts)==2: S.append(pts)
    S=np.array(S)[:,:,:2]; return S
for z0 in (.560,.5665,.572,.905,.913,.9195,.925):
    S=outline(z0); A=S.reshape(-1,2); xs=[-.45,-.44,-.43,-.42,-.41,-.39,-.35,-.25,-.1,0,.1,.25,.35,.39,.41,.42,.43,.44,.45]; r=[]
    for x in xs:
        k=(np.minimum(S[:,0,0],S[:,1,0])<=x)&(np.maximum(S[:,0,0],S[:,1,0])>=x); q=S[k]; 
        if len(q)==0: r.append(np.nan); continue
        u=(x-q[:,0,0])/np.where(abs(q[:,1,0]-q[:,0,0])<1e-9,1,q[:,1,0]-q[:,0,0]); r.append((q[:,0,1]+u*(q[:,1,1]-q[:,0,1])).max())
    print(z0,' '.join('%.3f'%v for v in r),'x',A[A[:,1]>.15][:,0].min().round(3),A[A[:,1]>.15][:,0].max().round(3))
