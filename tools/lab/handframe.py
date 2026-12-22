# handframe.py <lab>: her right hand's own frame, from its skin: the palm's normal, the fingers' way, its size, in the hand bone's frame; and what the pulling pose makes of it
import sys,json,re; from hot import *
src=r"""(()=>{ const P=cast.cheryl, X=F1.curFilm; X.frame(OP55.in+1.6); pullOff(); let sk=null; P.group.traverse(o=>{ if(o.isSkinnedMesh&&(!sk||o.geometry.attributes.position.count>sk.geometry.attributes.position.count)&&o.visible) sk=o; });
 const B=PULL.B, hand=B[3], hi=sk.skeleton.bones.indexOf(hand), bi=sk.skeleton.boneInverses[hi]; const g=sk.geometry, p=g.attributes.position, si=g.attributes.skinIndex, sw=g.attributes.skinWeight, v=new THREE.Vector3(), pts=[]; 
 for(let i=0;i<p.count;i++){ let w=0; for(let k=0;k<4;k++) if(si.getComponent(i,k)===hi) w+=sw.getComponent(i,k); if(w>0.6){ v.fromBufferAttribute(p,i).applyMatrix4(sk.bindMatrix).applyMatrix4(bi); pts.push([v.x,v.y,v.z]); } }
 const n=pts.length, c=[0,1,2].map(j=>pts.reduce((a,q)=>a+q[j],0)/n); const C=[[0,0,0],[0,0,0],[0,0,0]]; for(const q of pts) for(let a=0;a<3;a++) for(let b=0;b<3;b++) C[a][b]+=(q[a]-c[a])*(q[b]-c[b])/n;
 const lp=B.map(b=>b.children.filter(q=>q.isBone).map(q=>[q.name,q.position.toArray().map(z=>+z.toFixed(4))]));
 const ws=new THREE.Vector3(); hand.getWorldScale(ws); return JSON.stringify({n,c,C,lp,ws:ws.x,names:B.map(b=>b.name),near:P.near&&P.near.count}); })()"""
r=put('n',src,120); m=re.search(r'"(.*)"\s*$',r,re.S)
if not m: print(r[:900]); sys.exit()
d=json.loads(json.loads('"'+m.group(1)+'"')); import numpy as np
C=np.array(d['C']); w,V=np.linalg.eigh(C); s=d['ws']; print('verts',d['n'],'scale',s,'centre (m)',np.round(np.array(d['c'])*s,4)); 
for k in range(3): print('axis',k,'sd %.4f m'%(np.sqrt(w[k])*s),np.round(V[:,k],4))
print(d['names'],d['lp'])
