// doll2.c: a head with its own paint: as doll.c, with a sheet laid by its paint places (three a triangle) where a triangle has one
#include <math.h>
#include <stdlib.h>
static inline float mx(float a,float b){return a>b?a:b;} static inline float mn(float a,float b){return a<b?a:b;}
void doll2(int nv,const float*V,const float*col,const unsigned char*wet,int nt,const int*T,const float*uv /*nt*6, <0: none*/,int tw,int th,const float*tex /*linear*/,int W,int H,float*out){
  float*N=calloc(nv*3,4); float*Z=malloc(W*H*4); for(int i=0;i<W*H;i++)Z[i]=-1e9;
  for(int t=0;t<nt;t++){const int*q=T+3*t; const float*a=V+3*q[0],*b=V+3*q[1],*c=V+3*q[2]; float u[3]={b[0]-a[0],b[1]-a[1],b[2]-a[2]},v[3]={c[0]-a[0],c[1]-a[1],c[2]-a[2]}; float n[3]={u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]}; for(int k=0;k<3;k++)for(int j=0;j<3;j++)N[3*q[k]+j]+=n[j];}
  for(int i=0;i<nv;i++){float*n=N+3*i,l=sqrtf(n[0]*n[0]+n[1]*n[1]+n[2]*n[2])+1e-12f; n[0]/=l;n[1]/=l;n[2]/=l;}
  const float K[3]={-0.5433f,0.4445f,0.7112f},F[3]={0.7552f,0.1079f,0.6473f}; float hh[3]={K[0],K[1],K[2]+1}; float l=sqrtf(hh[0]*hh[0]+hh[1]*hh[1]+hh[2]*hh[2]); hh[0]/=l;hh[1]/=l;hh[2]/=l;
  for(int t=0;t<nt;t++){const int*q=T+3*t; const float*a=V+3*q[0],*b=V+3*q[1],*c=V+3*q[2]; float ar=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]); if(ar<=1e-6f)continue;
    int x0=(int)mx(0,floorf(mn(a[0],mn(b[0],c[0])))),x1=(int)mn(W-1,ceilf(mx(a[0],mx(b[0],c[0])))),y0=(int)mx(0,floorf(mn(a[1],mn(b[1],c[1])))),y1=(int)mn(H-1,ceilf(mx(a[1],mx(b[1],c[1])))); if(x0>x1||y0>y1)continue; const float*w_=uv+6*t;
    for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){float px=x+0.5f,py=y+0.5f; float w1=((px-a[0])*(c[1]-a[1])-(py-a[1])*(c[0]-a[0]))/ar,w2=((b[0]-a[0])*(py-a[1])-(b[1]-a[1])*(px-a[0]))/ar,w0=1-w1-w2; if(w0<0||w1<0||w2<0)continue; float z=w0*a[2]+w1*b[2]+w2*c[2]; int o=(H-1-y)*W+x; if(z<=Z[o])continue; Z[o]=z;
      float n[3]; for(int j=0;j<3;j++)n[j]=w0*N[3*q[0]+j]+w1*N[3*q[1]+j]+w2*N[3*q[2]+j]; float ln=sqrtf(n[0]*n[0]+n[1]*n[1]+n[2]*n[2])+1e-9f; for(int j=0;j<3;j++)n[j]/=ln; float d=n[0]*K[0]+n[1]*K[1]+n[2]*K[2],f=mx(0,n[0]*F[0]+n[1]*F[1]+n[2]*F[2]),h=mx(0,n[0]*hh[0]+n[1]*hh[1]+n[2]*hh[2]); d=mx(0,d*0.8f+0.2f); float L=powf(d,1.15f)*1.25f+f*0.30f+0.20f; float sp=wet[q[0]]?powf(h,180)*1.5f:powf(h,16)*0.045f; float C[3];
      if(w_[0]>=0){float s=(w0*w_[0]+w1*w_[2]+w2*w_[4])*tw-0.5f,r=(w0*w_[1]+w1*w_[3]+w2*w_[5])*th-0.5f; int i0=(int)floorf(s),j0=(int)floorf(r); float fs=s-i0,fr=r-j0; int i1=i0+1<tw?i0+1:tw-1,j1=j0+1<th?j0+1:th-1; if(i0<0)i0=0; if(j0<0)j0=0; for(int j=0;j<3;j++)C[j]=(tex[(j0*tw+i0)*3+j]*(1-fs)+tex[(j0*tw+i1)*3+j]*fs)*(1-fr)+(tex[(j1*tw+i0)*3+j]*(1-fs)+tex[(j1*tw+i1)*3+j]*fs)*fr;}
      else for(int j=0;j<3;j++)C[j]=w0*col[3*q[0]+j]+w1*col[3*q[1]+j]+w2*col[3*q[2]+j];
      for(int j=0;j<3;j++)out[3*o+j]=mn(1,C[j]*L+sp);}}
  free(N);free(Z);}
