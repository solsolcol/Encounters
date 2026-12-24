// open.cpp <in> <out> [rays] · how open the air is over points of a worn thing: in: u32 triangles, u32 points; triangles x 9 f32; triangles x u32 (0 his body, 1 the bag); points x 3 f32; normals x 3 f32. out, 5 f32 a point: open with both in the way, open with his body alone, the open way (the tracer is masters/v34.0/light/sky.cpp's)
#include <cstdio>
#include <cstdint>
#include <cstdlib>
#include <vector>
#include <cmath>
#include <algorithm>
#include <unordered_map>
#include <omp.h>
using namespace std; struct V{float x,y,z;}; static V operator-(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};} static V operator+(V a,V b){return{a.x+b.x,a.y+b.y,a.z+b.z};} static V operator*(V a,float k){return{a.x*k,a.y*k,a.z*k};} static float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;} static V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};} static V norm(V a){float l=sqrtf(dot(a,a));return l>1e-12f?a*(1/l):V{0,1,0};}
struct N{V lo,hi;int l,r,f,c;}; static vector<V>A,E1,E2,C;static vector<int>I;static vector<N>B;
static int build(int s,int e){N n;n.lo={1e9,1e9,1e9};n.hi={-1e9,-1e9,-1e9};V cl=n.lo,ch=n.hi;auto lo=[](V a,V b){return V{min(a.x,b.x),min(a.y,b.y),min(a.z,b.z)};};auto hi=[](V a,V b){return V{max(a.x,b.x),max(a.y,b.y),max(a.z,b.z)};};
 for(int i=s;i<e;i++){int t=I[i];V p=A[t],q=p+E1[t],r=p+E2[t];n.lo=lo(n.lo,lo(p,lo(q,r)));n.hi=hi(n.hi,hi(p,hi(q,r)));cl=lo(cl,C[t]);ch=hi(ch,C[t]);}
 int k=(int)B.size();n.l=n.r=-1;n.f=s;n.c=e-s;B.push_back(n);if(e-s<=4)return k;V d=ch-cl;int ax=d.x>d.y?(d.x>d.z?0:2):(d.y>d.z?1:2);auto g=[&](int t){return ax==0?C[t].x:ax==1?C[t].y:C[t].z;};int m=(s+e)/2;nth_element(I.begin()+s,I.begin()+m,I.begin()+e,[&](int a,int b){return g(a)<g(b);});int l=build(s,m),r=build(m,e);B[k].l=l;B[k].r=r;B[k].c=0;return k;}
static vector<int>K;
static int hit(V o,V d,float mn,float mx,bool&body){int st[64],n=0,h=0;body=false;st[n++]=0;V iv={1/d.x,1/d.y,1/d.z};while(n){const N&b=B[st[--n]];float x0=(b.lo.x-o.x)*iv.x,x1=(b.hi.x-o.x)*iv.x,y0=(b.lo.y-o.y)*iv.y,y1=(b.hi.y-o.y)*iv.y,z0=(b.lo.z-o.z)*iv.z,z1=(b.hi.z-o.z)*iv.z;float t0=max(max(min(x0,x1),min(y0,y1)),max(min(z0,z1),0.f)),t1=min(min(max(x0,x1),max(y0,y1)),min(max(z0,z1),mx));if(t0>t1)continue;if(b.c){for(int i=b.f;i<b.f+b.c;i++){int t=I[i];if(h&&K[t])continue;V p=cross(d,E2[t]);float de=dot(E1[t],p);if(fabsf(de)<1e-14f)continue;float f=1/de;V s=o-A[t];float u=dot(s,p)*f;if(u<0||u>1)continue;V q=cross(s,E1[t]);float v=dot(d,q)*f;if(v<0||u+v>1)continue;float w=dot(E2[t],q)*f;if(w>mn&&w<mx){h=1;if(!K[t]){body=true;return 1;}}}}else{st[n++]=b.l;st[n++]=b.r;}}return h;}
int main(int ac,char**av){FILE*f=fopen(av[1],"rb");int R=ac>3?atoi(av[3]):256;uint32_t h[2];size_t _=fread(h,4,2,f);uint32_t nt=h[0],np=h[1];vector<float>T(nt*9);K.resize(nt);vector<V>P(np),NN(np);_=fread(T.data(),36,nt,f);_=fread(K.data(),4,nt,f);_=fread(P.data(),12,np,f);_=fread(NN.data(),12,np,f);fclose(f);for(uint32_t i=0;i<nt;i++){V a={T[i*9],T[i*9+1],T[i*9+2]},b={T[i*9+3],T[i*9+4],T[i*9+5]},c={T[i*9+6],T[i*9+7],T[i*9+8]};A.push_back(a);E1.push_back(b-a);E2.push_back(c-a);C.push_back((a+b+c)*(1/3.f));}
 I.resize(nt);for(uint32_t i=0;i<nt;i++)I[i]=i;B.reserve(nt);build(0,nt);vector<V>D(R);for(int k=0;k<R;k++){float u=(k+0.5f)/R,a=2.399963f*k,r=sqrtf(u);D[k]={r*cosf(a),r*sinf(a),sqrtf(1-u)};}vector<float>O(np*5);
#pragma omp parallel for schedule(dynamic,256)
 for(int i=0;i<(int)np;i++){V n=norm(NN[i]),u=fabsf(n.x)<0.9f?norm(cross(n,{1,0,0})):norm(cross(n,{0,1,0})),w=cross(n,u);uint32_t s=i*2654435761u;s^=s>>15;float a=(s&0xffff)/65536.f*6.2831853f,ca=cosf(a),sa=sinf(a);V b={0,0,0},p=P[i]+n*0.0010f;int o1=0,o0=0;for(int k=0;k<R;k++){float x=D[k].x*ca-D[k].y*sa,y=D[k].x*sa+D[k].y*ca;V d=u*x+w*y+n*D[k].z;bool bd;int g=hit(p,d,0.0004f,3.f,bd);if(!g){o1++;b=b+d;}if(!bd)o0++;}V q=o1?norm(b):n;float*r=&O[i*5];r[0]=o1/(float)R;r[1]=o0/(float)R;r[2]=q.x;r[3]=q.y;r[4]=q.z;}
 FILE*o=fopen(av[2],"wb");fwrite(O.data(),4,O.size(),o);fclose(o);double s=0;for(uint32_t i=0;i<np;i++)s+=O[i*5];printf("%u points, %u triangles: open %.2f on average\n",np,nt,s/np);}
