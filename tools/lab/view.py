# view.py <lab> <film second> <ex,ey,ez> <lx,ly,lz> <vertical fov> <out.jpg> [who]: the film's moment seen from ANYWHERE. With `who` the eye and the look are offsets from that person's place, turned with them (x their left, z before them)
import sys; from hot import *
lab,t,e,l,f,out=sys.argv[1:7]; who=sys.argv[7] if len(sys.argv)>7 else ''
S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'
put(lab,"""(()=>{ if(!window.F1E0){ window.F1E0=f1Eased; f1Eased=(t,keys)=>{ window.F1E0(t,keys); const V=window.VIEW; if(!V) return; let e=new THREE.Vector3(...V.e), l=new THREE.Vector3(...V.l); if(V.who){ const g=cast[V.who].group; for(const q of [e,l]) q.applyAxisAngle(new THREE.Vector3(0,1,0), g.rotation.y).add(g.position); } const d=l.clone().sub(e); yaw.position.copy(e); yaw.rotation.y=Math.atan2(-d.x,-d.z); pitch.rotation.x=Math.atan2(d.y,Math.hypot(d.x,d.z)); camera.rotation.set(0,0,0); camera.fov=V.f; camera.updateProjectionMatrix(); }; } return 'ok'; })()""",40)
put(lab,"(()=>{ window.VIEW={e:[%s],l:[%s],f:%s,who:'%s'}; flLast=0; return 'ok'; })()"%(e,l,f,who),40)
r=ask(lab,'fs',{'t':float(t),'out':out},120); r=ask(lab,'fs',{'t':float(t)+0.001,'out':out},120); print(out.split('/')[-1],r[:120]); put(lab,"(()=>{ window.VIEW=null; return 'ok'; })()",40)
