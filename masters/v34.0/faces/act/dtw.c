#include <math.h>
#include <string.h>
#include <stdlib.h>
// the cheapest way for our line (n rows) to lie anywhere on theirs (m rows): steps 1:1, 1:2, 2:1
void dtw(int n,int m,int c,const float*U,const float*X,const float*W,float pen,float*last,signed char*B){
  const float INF=1e9f; float*D=malloc(4*m),*D1=malloc(4*m),*C0=malloc(4*m),*C1=malloc(4*m),*C2=malloc(4*m);
  for(int i=0;i<n;i++){
    for(int j=0;j<m;j++){float d=0; for(int k=0;k<c;k++)d+=W[k]*fabsf(U[i*c+k]-X[j*c+k]); D[j]=d;}
    signed char*b=B+(long)i*m;
    if(i==0){memcpy(C0,D,4*m); memset(b,0,m);}
    else for(int j=0;j<m;j++){float a=INF,e=INF,f=INF; if(j>0)a=C1[j-1]+D[j]; if(j>1)e=C1[j-2]+0.5f*(D[j]+D[j-1])+pen; if(i>1&&j>0)f=C2[j-1]+D[j]+D1[j]+pen; if(a<=e&&a<=f){C0[j]=a;b[j]=0;}else if(e<=f){C0[j]=e;b[j]=1;}else{C0[j]=f;b[j]=2;}}
    float*t=C2;C2=C1;C1=C0;C0=t; t=D1;D1=D;D=t;
  }
  memcpy(last,C1,4*m); free(D);free(D1);free(C0);free(C1);free(C2);}
