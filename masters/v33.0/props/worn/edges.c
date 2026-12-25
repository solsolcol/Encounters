/* edges: at each moment, every point of a strap: where it is, how far from his coat (its sign by the smooth normal there), which way the coat faces under it, whether that coat is his sleeve; and the strap's own smooth normal. edges.py reads them */
#define main contact_main
#include "contact.c"
#undef main
int main(int ac,char**av){const char*d=av[1]; int step=atoi(av[2]); M B=load(d,"body"),K=load(d,"bag"); int h[2]; char s[600]; sprintf(s,"%s/mats.h",d); rd(s,h,8); int F=h[0],J=h[1]; f*A=malloc(48L*F*J); sprintf(s,"%s/mats.m",d); rd(s,A,48L*F*J);
 int nf=0; int*fr=malloc(4L*F); for(int i=0;i<F;i+=step) fr[nf++]=i; int ns=0; int*sv=malloc(4L*K.nv); for(int v=0;v<K.nv;v++) if(K.c[v]) sv[ns++]=v;
 unsigned char*uc=calloc(B.nt,1); for(int i=0;i<B.nt;i++){int hd=0; for(int k=0;k<3;k++) hd+=B.c[B.t[3*i+k]]==2; uc[i]=hd==0;}
 f*out=malloc(sizeof(f)*11L*ns*nf);
 #pragma omp parallel for schedule(dynamic,1)
 for(int n=0;n<nf;n++){int i=fr[n]; f*p=malloc(12L*B.nv),*pn=malloc(12L*B.nv),*q=malloc(12L*K.nv),*qn=malloc(12L*K.nv); skin(&B,A+12L*J*i,p); skin(&K,A+12L*J*i,q); norms(B.nv,B.nt,B.t,p,pn); norms(K.nv,K.nt,K.t,q,qn); Gr gc=grid(B.nt,B.t,p,uc);
  for(int a=0;a<ns;a++){int v=sv[a],ti; f x=sdist(&gc,B.t,p,pn,q+3*v,0.08f,&ti); f*o=out+11L*((long)n*ns+a); for(int e=0;e<3;e++){o[e]=q[3*v+e]; o[8+e]=qn[3*v+e];} o[3]=x; f m[3]={0,0,0}; int arm=0; if(ti>=0) for(int k=0;k<3;k++){int w=B.t[3*ti+k]; arm+=B.c[w]==1; for(int e=0;e<3;e++) m[e]+=pn[3*w+e];} f l=sqrtf(m[0]*m[0]+m[1]*m[1]+m[2]*m[2])+1e-12f; for(int e=0;e<3;e++) o[4+e]=m[e]/l; o[7]=arm>=2;}
  free(p);free(pn);free(q);free(qn);free(gc.h);free(gc.l);}
 sprintf(s,"%s/edges.h",d); FILE*O=fopen(s,"wb"); int hh[2]={nf,ns}; fwrite(hh,4,2,O); fwrite(sv,4,ns,O); fwrite(fr,4,nf,O); fclose(O); sprintf(s,"%s/edges.o",d); O=fopen(s,"wb"); fwrite(out,4,11L*ns*nf,O); fclose(O); return 0;}
