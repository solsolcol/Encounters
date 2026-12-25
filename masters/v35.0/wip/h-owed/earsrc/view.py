import numpy as np,ctypes,os,subprocess,tempfile
SRC=r'''
#include <math.h>
void ras(int W,int H,int nt,const int*t,const float*x,const float*y,const float*z,float*Z,int*T,float*b0,float*b1){for(int i=0;i<nt;i++){int a=t[3*i],b=t[3*i+1],c=t[3*i+2];float x0=x[a],x1=x[b],x2=x[c],y0=y[a],y1=y[b],y2=y[c];float ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(ar==0)continue;
int xa=(int)floorf(fminf(x0,fminf(x1,x2))),xb=(int)ceilf(fmaxf(x0,fmaxf(x1,x2))),ya=(int)floorf(fminf(y0,fminf(y1,y2))),yb=(int)ceilf(fmaxf(y0,fmaxf(y1,y2)));if(xa<0)xa=0;if(ya<0)ya=0;if(xb>W-1)xb=W-1;if(yb>H-1)yb=H-1;
for(int j=ya;j<=yb;j++)for(int k=xa;k<=xb;k++){float X=k+0.5f,Y=j+0.5f;float e0=((x1-X)*(y2-Y)-(x2-X)*(y1-Y))/ar,e1=((x2-X)*(y0-Y)-(x0-X)*(y2-Y))/ar,e2=1-e0-e1;if(e0<-1e-5f||e1<-1e-5f||e2<-1e-5f)continue;float d=e0*z[a]+e1*z[b]+e2*z[c];int q=j*W+k;if(d>Z[q]){Z[q]=d;T[q]=i;b0[q]=e0;b1[q]=e1;}}}}
'''
so=os.path.join(tempfile.gettempdir(),'enc_ras_owed2.so')
if not os.path.exists(so): open(so+'.c','w').write(SRC); subprocess.check_call(['cc','-O2','-shared','-fPIC','-o',so,so+'.c','-lm'])
L=ctypes.CDLL(so); U=830.0; p_=lambda a,t:a.ctypes.data_as(ctypes.POINTER(t))
def frame(yaw,pit):
    y,p=np.radians([yaw,pit]); F=np.array([np.sin(y)*np.cos(p),np.sin(p),np.cos(y)*np.cos(p)]); R=np.array([np.cos(y),0,-np.sin(y)]); return F,R,np.cross(F,R)
def view(M,yaw,pit,c,mm,ppm,P=None):
    P=M['P'] if P is None else P; T=M['T']; S=int(mm*ppm); F,R,V=frame(yaw,pit); cc=(P[T].mean(1)-c)*U; ids=np.where(np.abs(cc).max(1)<mm*0.95)[0]; w=((P-np.array(c,np.float32))*U).astype(np.float32); sx=(w@R*ppm+S/2).astype(np.float32); sy=(S/2-w@V*ppm).astype(np.float32); sz=(w@F).astype(np.float32)
    Z=np.full(S*S,-1e9,np.float32); Q=np.full(S*S,-1,np.int32); b0=np.zeros(S*S,np.float32); b1=np.zeros(S*S,np.float32); t=np.ascontiguousarray(T[ids].astype(np.int32)); f=ctypes.c_float; i=ctypes.c_int
    L.ras(S,S,len(t),p_(t,i),p_(sx,f),p_(sy,f),p_(sz,f),p_(Z,f),p_(Q,i),p_(b0,f),p_(b1,f)); q=np.where(Q>=0,ids[np.maximum(Q,0)],-1); return dict(S=S,tri=q,b0=b0,b1=b1,z=Z)
def paint(M,v,sheet):
    hh,ww=sheet.shape[:2]; m=v['tri']>=0; t=M['T'][v['tri'][m]]; e0,e1=v['b0'][m][:,None],v['b1'][m][:,None]; u=M['UV'][t[:,0]]*e0+M['UV'][t[:,1]]*e1+M['UV'][t[:,2]]*(1-e0-e1); a,b=u[:,0]*ww-0.5,u[:,1]*hh-0.5; ia,ib=np.floor(a).astype(int),np.floor(b).astype(int); fa,fb=(a-ia)[:,None],(b-ib)[:,None]
    g=lambda p,q: sheet[np.clip(q,0,hh-1),np.clip(p,0,ww-1)]; o=np.zeros((v['S']**2,3),np.float32); o[m]=(g(ia,ib)*(1-fa)+g(ia+1,ib)*fa)*(1-fb)+(g(ia,ib+1)*(1-fa)+g(ia+1,ib+1)*fa)*fb; return o.reshape(v['S'],v['S'],3)
