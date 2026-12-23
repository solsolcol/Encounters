# close.py <lab>: one person's eye close from the side in the game's own light, the lid held where it is told (read by the shader and by the shapes alike)
import sys,time; sys.path.insert(0,'/home/user/Encounters/tools/lab'); from hot import *
lab=sys.argv[1]; S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'
print(put(lab,"""(()=>{ if(!window.F1E1){ window.F1E1=f1Eased; f1Eased=(t,keys)=>{ window.F1E1(t,keys); const V=window.VW2; if(!V) return; const U=cast[V.who].faceU, a=U.e.value[0].clone(), b=U.e.value[1].clone(), left=b.clone().sub(a).normalize(), up=new THREE.Vector3(0,1,0), fw=left.clone().cross(up).normalize(), r=V.a*Math.PI/180, T=V.sd>0?b:a, d=fw.multiplyScalar(Math.cos(r)).add(left.multiplyScalar(Math.sin(r)*V.sd)).normalize(), e=T.clone().addScaledVector(d,V.d), l=T.clone().addScaledVector(new THREE.Vector3(0,1,0),V.up||0), q=l.clone().sub(e); yaw.position.copy(e); yaw.rotation.y=Math.atan2(-q.x,-q.z); pitch.rotation.x=Math.atan2(q.y,Math.hypot(q.x,q.z)); camera.rotation.set(0,0,0); camera.fov=V.f; camera.updateProjectionMatrix(); }; }
 window.LIDHOLD=(who,b)=>{ const P=cast[who]; let n=0; P.group.traverse(o=>{ const m=o.morphTargetInfluences; if(m&&m.length===11){ if(b===null){ delete m[0]; m[0]=0; } else Object.defineProperty(m,0,{get:()=>b,set(){},configurable:true,enumerable:true}); n++; } }); const u=P.faceU.b; if(b===null){ delete u.value; u.value=0; } else Object.defineProperty(u,'value',{get:()=>b,set(){},configurable:true,enumerable:true}); return n; }; return 'hooked'; })()""",60)[:120],flush=True)
t=43.0; k=0
for q in sys.argv[2:]:
    n,who,sd,a,d,f,b=q.split(':'); print(n,put(lab,"(()=>{ window.VW2={who:'%s',sd:%s,a:%s,d:%s,f:%s,up:0}; const r=LIDHOLD('%s',%s); flLast=0; return 'meshes '+r; })()"%(who,sd,a,d,f,who,b),60)[:60],flush=True)
    for i in range(2): k+=1; r=ask(lab,'xs',{'t':t+0.4*(k%2),'out':S+'lab/%s/pic/%s.jpg'%(lab,n)},120)
    print('  ',n,r[:60],flush=True)
print(put(lab,"(()=>{ window.VW2=null; LIDHOLD('zavier',null); LIDHOLD('cheryl',null); return 'let go'; })()",60)[:60]); print('CLOSEDONE')
