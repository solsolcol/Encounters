import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from pic import *
print(view0()[:30],flush=True)
LP="""(()=>{ if(!window.FLA0){ window.FLA0=filmLightAim; const v=new THREE.Vector3(); filmLightAim=(cam,k)=>{ if(!window.FLX) return window.FLA0(cam,k); const C=cast.cheryl, Z=cast.zavier; const inF=(P)=>{ if(!P||!P.ready||!P.group.visible||!P.head) return false; P.head.getWorldPosition(v); v.project(cam); return v.z<1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.2; }; if(C&&C.group.visible&&!inF(C)&&inF(Z)){ C.group.visible=false; try{ window.FLA0(cam,k); } finally { C.group.visible=true; } } else window.FLA0(cam,k); }; } window.FLX=0; return 'ok'; })()"""
print(put('frames',LP,60)[:40],flush=True)
def fl(x,k=None):
    put('frames',"(()=>{ window.FLX=%d; FACEK.p55zav=%s; flLast=0; return 'ok'; })()"%(x,k or '[0.88,1.12,1.30]'),60)
fl(0); pic('A',42.0,'t-A42-now'); fl(1); pic('A',42.0,'t-A42-him'); fl(1,'[0.44,0.56,0.65]'); pic('A',42.0,'t-A42-him-half')
fl(0); pic('C',30.0,'t-C30-now'); fl(0,'[0.44,0.56,0.65]'); pic('C',30.0,'t-C30-half'); fl(0)
