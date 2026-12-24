/* contact: his whole posed body against the worn bag, frame by frame, true distances to the nearest triangle (its sign by the smooth normal there), and what the film's own camera sees of a strap sunk in the coat */
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <omp.h>
typedef float f; typedef struct{int nv,nt; f*p; int*j; f*w; int*t; int*c; f*q;} M;
static void rd(const char*fn,void*b,size_t n){FILE*F=fopen(fn,"rb"); if(!F||fread(b,1,n,F)!=n){fprintf(stderr,"short %s\n",fn); exit(2);} fclose(F);}
static M load(const char*d,const char*n){char s[600]; int h[2]; sprintf(s,"%s/%s.h",d,n); rd(s,h,8); M m={h[0],h[1]}; m.p=malloc(12L*m.nv); m.j=malloc(16L*m.nv); m.w=malloc(16L*m.nv); m.t=malloc(12L*m.nt); m.c=malloc(4L*m.nv); m.q=malloc(4L*m.nv);
 sprintf(s,"%s/%s.p",d,n); rd(s,m.p,12L*m.nv); sprintf(s,"%s/%s.j",d,n); rd(s,m.j,16L*m.nv); sprintf(s,"%s/%s.w",d,n); rd(s,m.w,16L*m.nv); sprintf(s,"%s/%s.t",d,n); rd(s,m.t,12L*m.nt); sprintf(s,"%s/%s.c",d,n); rd(s,m.c,4L*m.nv); sprintf(s,"%s/%s.q",d,n); rd(s,m.q,4L*m.nv); return m;}
static void skin(M*m,const f*A,f*o){for(int i=0;i<m->nv;i++){f x=0,y=0,z=0,*p=m->p+3*i; for(int k=0;k<4;k++){f w=m->w[4*i+k]; if(w<=0) continue; const f*a=A+12*m->j[4*i+k]; x+=w*(a[0]*p[0]+a[1]*p[1]+a[2]*p[2]+a[3]); y+=w*(a[4]*p[0]+a[5]*p[1]+a[6]*p[2]+a[7]); z+=w*(a[8]*p[0]+a[9]*p[1]+a[10]*p[2]+a[11]);} o[3*i]=x;o[3*i+1]=y;o[3*i+2]=z;}}
static void norms(int nv,int nt,int*t,f*p,f*n){memset(n,0,12L*nv); for(int i=0;i<nt;i++){f*a=p+3*t[3*i],*b=p+3*t[3*i+1],*c=p+3*t[3*i+2]; f u[3]={b[0]-a[0],b[1]-a[1],b[2]-a[2]},v[3]={c[0]-a[0],c[1]-a[1],c[2]-a[2]},m[3]={u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]}; for(int k=0;k<3;k++) for(int e=0;e<3;e++) n[3*t[3*i+k]+e]+=m[e];}
 for(int i=0;i<nv;i++){f l=sqrtf(n[3*i]*n[3*i]+n[3*i+1]*n[3*i+1]+n[3*i+2]*n[3*i+2]); if(l>1e-20f) for(int e=0;e<3;e++) n[3*i+e]/=l;}}
/* nearest place on a triangle */
static f near_(const f*p,const f*a,const f*b,const f*c,f*bc){f ab[3],ac[3],ap[3]; for(int e=0;e<3;e++){ab[e]=b[e]-a[e];ac[e]=c[e]-a[e];ap[e]=p[e]-a[e];}
#define D(x,y) (x[0]*y[0]+x[1]*y[1]+x[2]*y[2])
 f d1=D(ab,ap),d2=D(ac,ap); f u,v; if(d1<=0&&d2<=0){u=0;v=0;goto o;} f bp[3]={p[0]-b[0],p[1]-b[1],p[2]-b[2]}; f d3=D(ab,bp),d4=D(ac,bp); if(d3>=0&&d4<=d3){u=1;v=0;goto o;} f vc=d1*d4-d3*d2; if(vc<=0&&d1>=0&&d3<=0){u=d1/(d1-d3);v=0;goto o;}
 f cp[3]={p[0]-c[0],p[1]-c[1],p[2]-c[2]}; f d5=D(ab,cp),d6=D(ac,cp); if(d6>=0&&d5<=d6){u=0;v=1;goto o;} f vb=d5*d2-d1*d6; if(vb<=0&&d2>=0&&d6<=0){u=0;v=d2/(d2-d6);goto o;} f va=d3*d6-d5*d4; if(va<=0&&(d4-d3)>=0&&(d5-d6)>=0){v=(d4-d3)/((d4-d3)+(d5-d6));u=1-v;goto o;} {f dn=1/(va+vb+vc);u=vb*dn;v=vc*dn;}
 o: bc[0]=1-u-v;bc[1]=u;bc[2]=v; f s=0; for(int e=0;e<3;e++){f q=a[e]+u*ab[e]+v*ac[e]-p[e]; s+=q*q;} return s;}
#define G 0.02f
typedef struct{int nx,ny,nz; f o[3]; int*h; int*l; int n;} Gr;
static Gr grid(int nt,int*t,f*p,unsigned char*use){Gr g; f lo[3]={9,9,9},hi[3]={-9,-9,-9}; for(int i=0;i<nt;i++) if(use[i]) for(int k=0;k<3;k++) for(int e=0;e<3;e++){f x=p[3*t[3*i+k]+e]; if(x<lo[e])lo[e]=x; if(x>hi[e])hi[e]=x;} for(int e=0;e<3;e++) g.o[e]=lo[e]-0.001f; g.nx=(int)((hi[0]-lo[0])/G)+2; g.ny=(int)((hi[1]-lo[1])/G)+2; g.nz=(int)((hi[2]-lo[2])/G)+2; long N=(long)g.nx*g.ny*g.nz; g.h=calloc(N+1,4); int*cnt=calloc(N+1,4);
 for(int ps=0;ps<2;ps++){ for(int i=0;i<nt;i++) if(use[i]){int a[3],b[3]; for(int e=0;e<3;e++){f mn=9,mx=-9; for(int k=0;k<3;k++){f x=p[3*t[3*i+k]+e]; if(x<mn)mn=x; if(x>mx)mx=x;} a[e]=(int)((mn-g.o[e])/G); b[e]=(int)((mx-g.o[e])/G);} for(int x=a[0];x<=b[0];x++) for(int y=a[1];y<=b[1];y++) for(int z=a[2];z<=b[2];z++){long c=((long)x*g.ny+y)*g.nz+z; if(!ps) g.h[c+1]++; else g.l[g.h[c]+cnt[c]++]=i;}} if(!ps){for(long c=0;c<N;c++) g.h[c+1]+=g.h[c]; g.n=g.h[N]; g.l=malloc(4L*(g.n+1));}} free(cnt); return g;}
/* signed distance: within `far`; 9 for none. cl: the class of the nearest triangle's first point */
static f sdist(Gr*g,int*t,f*p,f*n,const f*q,f far,int*ti){f best=far*far; int bt=-1; f bb[3]; int c[3],r=(int)(far/G)+1; for(int e=0;e<3;e++) c[e]=(int)floorf((q[e]-g->o[e])/G);
 for(int R=0;R<=r;R++){ if(bt>=0&&best<(R-1)*G*(R-1)*G&&R>0) break; for(int x=c[0]-R;x<=c[0]+R;x++){ if(x<0||x>=g->nx) continue; for(int y=c[1]-R;y<=c[1]+R;y++){ if(y<0||y>=g->ny) continue; int edge=(abs(x-c[0])==R||abs(y-c[1])==R); for(int z=c[2]-R;z<=c[2]+R;z+=(edge||R==0)?1:2*R){ if(z<0||z>=g->nz) continue; long k=((long)x*g->ny+y)*g->nz+z; for(int i=g->h[k];i<g->h[k+1];i++){int T=g->l[i]; f bc[3]; f d=near_(q,p+3*t[3*T],p+3*t[3*T+1],p+3*t[3*T+2],bc); if(d<best){best=d;bt=T;memcpy(bb,bc,12);}}}}}}
 if(ti)*ti=bt; if(bt<0) return 9; f v[3]={0,0,0},m[3]={0,0,0}; for(int k=0;k<3;k++) for(int e=0;e<3;e++){v[e]+=bb[k]*p[3*t[3*bt+k]+e]; m[e]+=bb[k]*n[3*t[3*bt+k]+e];} f s=(q[0]-v[0])*m[0]+(q[1]-v[1])*m[1]+(q[2]-v[2])*m[2]; f d=sqrtf(best); return s<0?-d:d;}
static void raster(int nt,int*t,f*sp,f*Z,int*I,int w,int h){for(int i=0;i<nt;i++){f*a=sp+3*t[3*i],*b=sp+3*t[3*i+1],*c=sp+3*t[3*i+2]; if(a[2]<0.03f||b[2]<0.03f||c[2]<0.03f) continue; f mx=fminf(a[0],fminf(b[0],c[0])),Mx=fmaxf(a[0],fmaxf(b[0],c[0])),my=fminf(a[1],fminf(b[1],c[1])),My=fmaxf(a[1],fmaxf(b[1],c[1])); int x0=(int)ceilf(mx-0.5f),x1=(int)floorf(Mx-0.5f),y0=(int)ceilf(my-0.5f),y1=(int)floorf(My-0.5f); if(x0<0)x0=0; if(y0<0)y0=0; if(x1>=w)x1=w-1; if(y1>=h)y1=h-1; if(x0>x1||y0>y1) continue;
 f den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]); if(fabsf(den)<1e-9f) continue; f id=1/den; for(int y=y0;y<=y1;y++) for(int x=x0;x<=x1;x++){f px=x+0.5f,py=y+0.5f; f u=((b[1]-c[1])*(px-c[0])+(c[0]-b[0])*(py-c[1]))*id,v=((c[1]-a[1])*(px-c[0])+(a[0]-c[0])*(py-c[1]))*id,r=1-u-v; if(u<0||v<0||r<0) continue; f z=1/(u/a[2]+v/b[2]+r/c[2]); int k=y*w+x; if(z<Z[k]){Z[k]=z;I[k]=i;}}}}
int main(int ac,char**av){const char*d=av[1]; int step=atoi(av[2]); M B=load(d,"body"),K=load(d,"bag"); int h[2]; char s[600]; sprintf(s,"%s/mats.h",d); rd(s,h,8); int F=h[0],J=h[1]; f*A=malloc(48L*F*J),*Cm=malloc(4L*7*F),*Gp=malloc(4L*5*F),*At=malloc(4L*F); sprintf(s,"%s/mats.m",d); rd(s,A,48L*F*J); sprintf(s,"%s/mats.cam",d); rd(s,Cm,28L*F); sprintf(s,"%s/mats.grp",d); rd(s,Gp,20L*F); sprintf(s,"%s/mats.at",d); rd(s,At,4L*F);
 int asp=ac>3?atoi(av[3]):0; int W=asp?1280:468,Hh=asp?720:1012; int NB=40; f lo=ac>4?atof(av[4]):0,hi=ac>5?atof(av[5]):1e9;
 int nf=0; int*fr=malloc(4L*F); for(int i=0;i<F;i+=step) if(At[i]>=lo&&At[i]<=hi) fr[nf++]=i;
 /* classes. body: 0 coat, 1 arm, 2 head and hair, 3 legs. bag: 0 the bag, 1 his left strap, 2 his right */
 unsigned char*uc=calloc(B.nt,1),*ua=calloc(B.nt,1),*ub=calloc(K.nt,1); for(int i=0;i<B.nt;i++){int a=0,c=0,hd=0; for(int k=0;k<3;k++){int q=B.c[B.t[3*i+k]]; a+=q==1; c+=q==0; hd+=q==2;} uc[i]=hd==0; ua[i]=a>0;} for(int i=0;i<K.nt;i++) ub[i]=1;
 FILE*O=fopen(av[6]?av[6]:"/dev/stdout","w");
 #pragma omp parallel for schedule(dynamic,1) ordered
 for(int n=0;n<nf;n++){int i=fr[n]; f*p=malloc(12L*B.nv),*pn=malloc(12L*B.nv),*q=malloc(12L*K.nv),*qn=malloc(12L*K.nv); skin(&B,A+12L*J*i,p); skin(&K,A+12L*J*i,q); norms(B.nv,B.nt,B.t,p,pn); norms(K.nv,K.nt,K.t,q,qn); Gr gc=grid(B.nt,B.t,p,uc),gb=grid(K.nt,K.t,q,ub);
  f mc[2][40],xc[2][40],ma[2][40]; for(int a=0;a<2;a++) for(int b=0;b<40;b++){mc[a][b]=9;xc[a][b]=-9;ma[a][b]=9;} f sack=9,sacka=9,armb=9,hairb=9; int ab=-1,hb=-1,sb=-1,sac=-1;
  for(int v=0;v<K.nv;v++){int ti; f x=sdist(&gc,B.t,p,pn,q+3*v,0.04f,&ti); int arm=ti>=0&&(B.c[B.t[3*ti]]==1); if(K.c[v]){int sd=K.c[v]-1,b=(int)(K.q[v]/0.02f); if(b<0||b>39) continue; if(arm){if(x<ma[sd][b])ma[sd][b]=x;} else {if(x<mc[sd][b])mc[sd][b]=x; if(x<9&&x>xc[sd][b])xc[sd][b]=x;}} else if(arm){if(x<sacka){sacka=x;sac=v;}} else if(x<sack){sack=x;sb=v;}}
  for(int v=0;v<B.nv;v+=1) if(B.c[v]==2){f x=sdist(&gb,K.t,q,qn,p+3*v,0.03f,0); if(x<hairb){hairb=x;hb=v;}}
  /* as the camera has it */
  f*c=Cm+7*i,*g=Gp+5*i; f fw[3]={c[3],c[4],c[5]},l=sqrtf(fw[0]*fw[0]+fw[1]*fw[1]+fw[2]*fw[2]); for(int e=0;e<3;e++)fw[e]/=l; f rt[3]={-fw[2],0,fw[0]}; l=sqrtf(rt[0]*rt[0]+rt[2]*rt[2]); rt[0]/=l; rt[2]/=l; f up[3]={rt[1]*fw[2]-rt[2]*fw[1],rt[2]*fw[0]-rt[0]*fw[2],rt[0]*fw[1]-rt[1]*fw[0]}; f fl=Hh/2.0f/tanf(c[6]*0.5f*3.14159265f/180),cy=cosf(g[3]),sy=sinf(g[3]);
  f*sp=malloc(12L*(B.nv+K.nv)); for(int v=0;v<B.nv+K.nv;v++){f*o=v<B.nv?p+3*v:q+3*(v-B.nv); f x=cy*o[0]+sy*o[2]+g[0]-c[0],y=o[1]+g[1]-c[1],z=-sy*o[0]+cy*o[2]+g[2]-c[2]; f dz=x*fw[0]+y*fw[1]+z*fw[2],dx=x*rt[0]+z*rt[2],dy=x*up[0]+y*up[1]+z*up[2]; sp[3*v]=W/2.0f+fl*dx/fmaxf(dz,1e-4f); sp[3*v+1]=Hh/2.0f-fl*dy/fmaxf(dz,1e-4f); sp[3*v+2]=dz;}
  f*Zb=malloc(4L*W*Hh),*Zk=malloc(4L*W*Hh); int*Ib=malloc(4L*W*Hh),*Ik=malloc(4L*W*Hh); for(int k=0;k<W*Hh;k++){Zb[k]=Zk[k]=1e9;Ib[k]=Ik[k]=-1;} raster(B.nt,B.t,sp,Zb,Ib,W,Hh); raster(K.nt,K.t,sp+3L*B.nv,Zk,Ik,W,Hh);
  int see=0,sunk=0,deep=0,sees=0,asunk=0; f wd=0; int hist[2][40]; memset(hist,0,sizeof hist); for(int k=0;k<W*Hh;k++) if(Ik[k]>=0){int T=K.t[3*Ik[k]],cl=K.c[T]; if(Zk[k]<Zb[k]){see++; if(cl)sees++; int bt=Ib[k]; if(bt>=0&&ua[bt]&&Zb[k]-Zk[k]<0.02f){f*a=sp+3*B.t[3*bt],*b=sp+3*B.t[3*bt+1],*c2=sp+3*B.t[3*bt+2]; f ar=(b[0]-a[0])*(c2[1]-a[1])-(b[1]-a[1])*(c2[0]-a[0]); if(ar<0)asunk++;}} else if(cl){f dd=Zk[k]-Zb[k]; int bt=Ib[k]; if(dd<0.025f&&uc[bt]){sunk++; if(dd>0.004f)deep++; if(dd>wd)wd=dd; int b=(int)(K.q[T]/0.02f); if(b>=0&&b<40)hist[cl-1][b]++;}}}
  #pragma omp ordered
  {fprintf(O,"F %.3f sack %.4f %d sacka %.4f %d armb %.4f %d hairb %.4f %d see %d sees %d sunk %d deep %d wd %.4f asunk %d\n",At[i],sack,sb,sacka,sac,armb,ab,hairb,hb,see,sees,sunk,deep,wd,asunk); for(int a=0;a<2;a++){fprintf(O,"S%d",a); for(int b=0;b<36;b++) fprintf(O," %.4f/%.4f/%.4f/%d",mc[a][b],xc[a][b],ma[a][b],hist[a][b]); fprintf(O,"\n");}}
  free(p);free(pn);free(q);free(qn);free(sp);free(Zb);free(Zk);free(Ib);free(Ik);free(gc.h);free(gc.l);free(gb.h);free(gb.l);}
 fclose(O); return 0;}
