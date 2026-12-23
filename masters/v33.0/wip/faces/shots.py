import sys; sys.path.insert(0,'/home/user/Encounters/tools/lab'); from hot import *
lab,k=sys.argv[1:3]
js="""(()=>{ const L=new Set([]), T=endClock('%s',L), X=FILMSAPI.end('%s',T,L); X.begin && X.begin(F1.api,F1.s); const V=THREE.Vector3, out=[]; let last='';
 for (let t=0.5;t<%s;t+=1){ try{ X.frame(t);}catch(e){ out.push(t+' ERR '+e.message); break; } const cam=new V(); camera.updateWorldMatrix(true,false); camera.getWorldPosition(cam); const P=cast.zavier; let q=''; if(P&&P.ready&&P.group.visible){ P.group.updateWorldMatrix(true,true); const h=slBone(P,'Head')||P.head, p=new V(); h.getWorldPosition(p); const f=new V(0,0,1).applyQuaternion(P.group.quaternion); const d=cam.clone().sub(p); d.y=0; const dist=d.length(); d.normalize(); const a=Math.round(Math.atan2(f.x*d.z-f.z*d.x, f.x*d.x+f.z*d.z)*180/Math.PI); q=a+'deg '+dist.toFixed(2)+'m fov'+camera.fov.toFixed(0); }
  if(F1.shot!==last||Math.round(t)%%4===0){ out.push(t+' '+F1.shot+' '+q); last=F1.shot; } } return out.join(' | '); })()"""%(k,k,sys.argv[3])
print(put(lab,js,150)[:6000])
