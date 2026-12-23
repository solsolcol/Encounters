import sys,json; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from lp import *
base(); t=44.9
def P(js): print(put(LAB,"(()=>{ %s; })()"%js,60)[:1200])
P("camera.updateMatrixWorld(true); const R=new THREE.Raycaster(); R.setFromCamera(new THREE.Vector2(0,-0.55),camera); const h=R.intersectObjects(scene.children,true).filter(h=>{ for(let q=h.object;q;q=q.parent) if(!q.visible) return false; return true; })[0]; window.FLM=h.object.material; const L=[]; scene.traverse(l=>{ if(l.isLight&&l.intensity>0){ let v=true; for(let q=l;q;q=q.parent) if(!q.visible) v=false; if(v) L.push([l.type,l.intensity.toFixed(2),l.color.getHexString(),l.position.toArray().map(v=>+v.toFixed(1)).join(' ')]); } }); return JSON.stringify([FLM.roughness,FLM.metalness,FLM.envMapIntensity,FLM.emissive.getHexString(),FLM.emissiveIntensity,!!FLM.envMap,!!scene.environment,FLM.userData?Object.keys(FLM.userData):null,L,camera.getWorldPosition(new THREE.Vector3()).toArray()])")
P("window._L0=[]; scene.traverse(l=>{ if(l.isDirectionalLight){ window._L0.push([l,l.visible,l.intensity]); } }); FLM.envMapIntensity=0; return 'env0'"); pic('O',t+0.02,'oin_env0')
P("FLM.envMapIntensity=0.25; FLM.roughness=0.45; return 'r45'"); pic('O',t,'oin_r45')
P("FLM.roughness=0.16; return 'back'")
