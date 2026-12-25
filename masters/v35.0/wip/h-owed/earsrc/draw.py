# draw.py <raw folder> <out prefix> <yaw deg> <pitch deg> <cx cy cz> <mm wide> <px per mm> : her head's skin and hair straight on from a side, orthographic: the paint alone, the light alone, which piece, which texel (for the ear and the nape)
import sys,json,numpy as np,ctypes,subprocess,os,tempfile
from PIL import Image
D,OUT=sys.argv[1:3]; yaw,pit,cx,cy,cz,mm,ppm=map(float,sys.argv[3:10]); X=json.load(open(D+'/raw.json')); B=np.memmap(D+'/raw.bin',dtype=np.uint8,mode='r')
def A(k):
    t,at,n=X['arrays'][k]; return np.frombuffer(B[at:at+4*n].tobytes(),np.uint32 if t=='u' else np.float32)
U=830.0   # mm a unit
src=r'''
#include <math.h>
void ras(int W,int H,int nt,const int*t,const float*x,const float*y,const float*z,float*Z,int*T,float*b0,float*b1,int off){for(int i=0;i<nt;i++){int a=t[3*i],b=t[3*i+1],c=t[3*i+2];float x0=x[a],x1=x[b],x2=x[c],y0=y[a],y1=y[b],y2=y[c];float ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(ar==0)continue;
int xa=(int)floorf(fminf(x0,fminf(x1,x2))),xb=(int)ceilf(fmaxf(x0,fmaxf(x1,x2))),ya=(int)floorf(fminf(y0,fminf(y1,y2))),yb=(int)ceilf(fmaxf(y0,fmaxf(y1,y2)));if(xa<0)xa=0;if(ya<0)ya=0;if(xb>W-1)xb=W-1;if(yb>H-1)yb=H-1;
for(int j=ya;j<=yb;j++)for(int k=xa;k<=xb;k++){float X=k+0.5f,Y=j+0.5f;float e0=((x1-X)*(y2-Y)-(x2-X)*(y1-Y))/ar,e1=((x2-X)*(y0-Y)-(x0-X)*(y2-Y))/ar,e2=1-e0-e1;if(e0<-1e-5f||e1<-1e-5f||e2<-1e-5f)continue;float d=e0*z[a]+e1*z[b]+e2*z[c];int q=j*W+k;if(d>Z[q]){Z[q]=d;T[q]=i+off;b0[q]=e0;b1[q]=e1;}}}}
'''
so=os.path.join(tempfile.gettempdir(),'enc_ras_owed.so')
if not os.path.exists(so): open(so+'.c','w').write(src); subprocess.check_call(['cc','-O2','-shared','-fPIC','-o',so,so+'.c','-lm'])
L=ctypes.CDLL(so); S=int(mm*ppm); Zb=np.full(S*S,-1e9,np.float32); Tb=np.full(S*S,-1,np.int32); b0=np.zeros(S*S,np.float32); b1=np.zeros(S*S,np.float32); P=lambda a,t:a.ctypes.data_as(ctypes.POINTER(t))
y,p=np.radians([yaw,pit]); F=np.array([np.sin(y)*np.cos(p),np.sin(p),np.cos(y)*np.cos(p)]); R=np.array([np.cos(y),0,-np.sin(y)]); V=np.cross(F,R)
sheet=np.asarray(Image.open(D+'/sheet.img').convert('RGB')).astype(np.float32); hh,ww=sheet.shape[:2]; off=0; pieces=[]
for nm in ('body','face'):
    q=A(nm+'_pos').reshape(-1,3); ix=A(nm+'_ix').astype(np.int32).reshape(-1,3); c=(q[ix].mean(1)-[cx,cy,cz])*U; keep=np.abs(c).max(1)<mm*0.9; ix=ix[keep]; w=(q-np.array([cx,cy,cz],np.float32))*U
    sx=(w@R*ppm+S/2).astype(np.float32); sy=(S/2-w@V*ppm).astype(np.float32); sz=(w@F).astype(np.float32); t=np.ascontiguousarray(ix)
    L.ras(S,S,len(t),P(t,ctypes.c_int),P(sx,ctypes.c_float),P(sy,ctypes.c_float),P(sz,ctypes.c_float),P(Zb,ctypes.c_float),P(Tb,ctypes.c_int),P(b0,ctypes.c_float),P(b1,ctypes.c_float),off); pieces.append((nm,off,len(t),t,A(nm+'_uv').reshape(-1,2),A(nm+'_nor').reshape(-1,3) if nm+'_nor' in X['arrays'] else None)); off+=len(t)
paint=np.zeros((S*S,3),np.float32); light=np.zeros(S*S,np.float32); who=np.zeros(S*S,np.uint8); uvm=np.full((S*S,2),-1,np.float32); front=np.zeros(S*S,np.int8)
for i,(nm,o,n,t,uv,nor) in enumerate(pieces):
    m=(Tb>=o)&(Tb<o+n); f=t[Tb[m]-o]; e0,e1=b0[m][:,None],b1[m][:,None]; e2=1-e0-e1; u=uv[f[:,0]]*e0+uv[f[:,1]]*e1+uv[f[:,2]]*e2; uvm[m]=u; a,b=u[:,0]*ww-0.5,u[:,1]*hh-0.5; ia,ib=np.floor(a).astype(int),np.floor(b).astype(int); fa,fb=(a-ia)[:,None],(b-ib)[:,None]; g=lambda p_,q_: sheet[np.clip(q_,0,hh-1),np.clip(p_,0,ww-1)]
    paint[m]=(g(ia,ib)*(1-fa)+g(ia+1,ib)*fa)*(1-fb)+(g(ia,ib+1)*(1-fa)+g(ia+1,ib+1)*fa)*fb; who[m]=i+1
    if nor is not None: nn=nor[f[:,0]]*e0+nor[f[:,1]]*e1+nor[f[:,2]]*e2; nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9; light[m]=np.clip(nn@F,-1,1); front[m]=np.where(nn@F<0,-1,1)
np.savez_compressed(OUT+'.npz',uv=uvm.reshape(S,S,2),who=who.reshape(S,S),z=Zb.reshape(S,S),paint=paint.reshape(S,S,3).astype(np.uint8)); Image.fromarray(paint.reshape(S,S,3).astype(np.uint8)).save(OUT+'-paint.png'); Image.fromarray((np.clip(light,0,1)*235+15*(who>0)).reshape(S,S).astype(np.uint8)).save(OUT+'-light.png'); Image.fromarray((who.reshape(S,S)*110).astype(np.uint8)).save(OUT+'-who.png'); print(OUT,S,'px; back-facing',round(float((front<0).mean()),4))
