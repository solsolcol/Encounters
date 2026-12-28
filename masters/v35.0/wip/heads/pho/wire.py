from draw import *
b=All('../tree/assets/pho.glb'); f=b.P['1']; p=f['pos']; 
def wire(at,half,k,yaw,out):
    b.P={'1':f}; a=see(b,at=at,half=half,k=k,yaw=yaw,lit=False); W,H=int(2*half[0]*k),int(2*half[1]*k); r=np.radians(yaw); R=np.array([[np.cos(r),0,np.sin(r)],[0,1,0],[-np.sin(r),0,np.cos(r)]])
    # (the same turn as see(): read off one point)
    Y=(p-at)*b.mm@R.T; e1=Y[f['idx'][:,1]]-Y[f['idx'][:,0]]; e2=Y[f['idx'][:,2]]-Y[f['idx'][:,0]]; fr=np.cross(e1,e2)[:,2]>0
    V=np.stack([(Y[:,0]+half[0])*k,(half[1]-Y[:,1])*k],1)
    pic=a.copy() if a.shape[0]==H else a
    for t in f['idx'][fr]:
        q=V[t]; 
        if (q[:,0].max()<0) or (q[:,0].min()>W) or (q[:,1].max()<0) or (q[:,1].min()>H): continue
        cv2.polylines(pic,[np.round(q*8).astype(np.int32)],True,(0,90,0),1,cv2.LINE_AA,3)
    cv2.imwrite(out,pic)
wire(np.array([-0.005,0.80,0.14]),(38,24),16,0,'wire-mouth.png'); wire(np.array([-0.03,0.892,0.12]),(26,16),24,0,'wire-eye.png')
wire(np.array([-0.040,0.866,0.12]),(26,16),24,0,'wire-eye.png')
b=All('../tree/assets/pho.glb'); f=b.P['1']; f=dict(f); f['im']=None; b.P={'1':f}
cv2.imwrite('clay.png',np.hstack([see(b,at=np.array([0,0.85,0.02]),half=(80,120),k=6,yaw=y,lit=True) for y in (0,55)]))
