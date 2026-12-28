# peek.py <head or body .glb> <out.png> : the throat drawn with its paint in five poses
import sys,numpy as np,cv2; sys.path[:0]=['/tmp/claude-0/s/917798009212/scratchpad/ag/heads/scratch','/tmp/claude-0/s/917798009212/scratchpad/ag/heads/hair']; from holes import body,pose; from throat0 import full; from draw import raster
f,o=sys.argv[1:3]; N=body(f); T,UV,im,J=full(f); C,K=N['C'],N['K']; X=N['X']; L=X-C; box=(-45,45,-165,-55) if len(sys.argv)<4 else tuple(float(v) for v in sys.argv[3].split(',')); R=[]
for ps in ((0,0,0),(0,-22,0),(8,-22,-15),(0,-22,15),(-20,-15,0),(20,-15,0)):
    Q=pose(N,*ps,C,K); c=(Q-C)[T].mean(1); m=(c[:,0]>box[0]-20)&(c[:,0]<box[1]+20)&(c[:,1]>box[2]-20)&(c[:,1]<box[3]+20)&(c[:,2]>0); t=T[m]; k=6; Z,I,B=raster(Q-C,t,k,box[0],box[1],box[2],box[3])
    uv=(UV[t[I]]*B[...,None]).sum(2)%1; h,w=im.shape[:2]; col=im[np.clip((uv[...,1]*h).astype(int),0,h-1),np.clip((uv[...,0]*w).astype(int),0,w-1)].copy(); n=np.cross(Q[t[:,1]]-Q[t[:,0]],Q[t[:,2]]-Q[t[:,0]]); n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9; g=np.clip(0.35+0.65*np.abs(n[I][...,2]),0,1); bk=(n[I][...,2]<0); col=(col*g[...,None]); col[bk]=col[bk]*0.6+np.array([90,0,0]); col[I<0]=(255,0,255); col=np.ascontiguousarray(np.clip(col,0,255).astype(np.uint8)); cv2.putText(col,str(ps),(5,15),0,.45,(255,255,255),1); R.append(col)
cv2.imwrite(o,np.vstack([np.hstack(R[:3]),np.hstack(R[3:])]))
