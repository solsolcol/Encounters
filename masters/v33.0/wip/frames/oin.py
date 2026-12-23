import sys,json; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from lp import *
base(); t=float(sys.argv[1])
def P(js): print(put(LAB,"(()=>{ %s; })()"%js,60)[:900])
pic('O',t,'oin_a'); pic('O',t+0.01,'oin_b')
P("const o=[]; const F=[]; camera.updateMatrixWorld(true); const R=new THREE.Raycaster(); for(const [nx,ny] of [[-0.4,-0.5],[0,-0.55],[0.5,-0.6]]){ R.setFromCamera(new THREE.Vector2(nx,ny),camera); const H=R.intersectObjects(scene.children,true).filter(h=>{ for(let q=h.object;q;q=q.parent) if(!q.visible) return false; return h.distance<14; }); o.push([nx,ny,H.slice(0,7).map(h=>[(h.object.name||h.object.type), (h.object.material&&(h.object.material.name||h.object.material.type)), h.object.material&&h.object.material.blending, h.point.toArray().map(v=>+v.toFixed(2)).join(' '), h.distance.toFixed(1)])]); } return JSON.stringify(o)")
