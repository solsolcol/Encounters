# carsweep.py <lab>: the taxi's body swept along its whole way in the opening against EVERY triangle drawn near it (not a list of things I thought of)
import sys,json,re; from hot import *
lab=sys.argv[1]
src=r"""(()=>{ const X=F1.curFilm, T=OP55; const HL=2.25, HW=0.93, Y0=0.25, Y1=1.55; const v=new THREE.Vector3(), hits={}; 
 const isPart=(m,g)=>{ for(let q=m;q;q=q.parent) if(q===g) return true; return false; };
 const top=(()=>{ let r=WORLD.taxi; while(r.parent) r=r.parent; return r; })(); const poses=[];
 for(let t=T_IN0;t<T.in;t+=0.1){ X.frame(t); const c=cabG.visible, g=c?cabG:WORLD.taxi; if(!g.visible) continue; poses.push([+t.toFixed(2),g.position.x,g.position.y,g.position.z,c?(CAB.th||0):-g.rotation.y,c]); }
 X.frame(T.porch+1); top.updateMatrixWorld(true); const list=[]; top.traverse(m=>{ if(!m.isMesh&&!m.isInstancedMesh) return; if(isPart(m,cabG)||isPart(m,WORLD.taxi)) return; let vis=true; for(let q=m;q;q=q.parent) if(!q.visible&&q!==WORLD.taxi) { vis=false; break; } if(!vis) return; for(const w in cast) if(cast[w]&&cast[w].group&&isPart(m,cast[w].group)) return; list.push(m); });
 const nameOf=(m)=>{ let s=m.name||''; for(let q=m.parent,i=0;q&&i<3&&!s;q=q.parent,i++) s=q.name||''; return s+' ['+((m.material&&(m.material.name||(m.material.color&&m.material.color.getHexString())))||'')+']'; };
 const M=new THREE.Matrix4(); let nt=0;
 for(const m of list){ const geo=m.geometry, p=geo&&geo.attributes.position; if(!p) continue; const n=m.isInstancedMesh?m.count:1; if(m.isSkinnedMesh) continue;
  for(let k=0;k<n;k++){ if(m.isInstancedMesh){ m.getMatrixAt(k,M); M.premultiply(m.matrixWorld);} else M.copy(m.matrixWorld);
   const bb=(geo.boundingBox||(geo.computeBoundingBox(),geo.boundingBox)).clone().applyMatrix4(M); if(bb.max.y<0.1||bb.min.y>1.7||bb.min.z>99||bb.max.z<85||bb.max.x<-60||bb.min.x>45) continue;
   const idx=geo.index, N=idx?idx.count:p.count; const P=new Float32Array(p.count*3); for(let i=0;i<p.count;i++){ v.fromBufferAttribute(p,i).applyMatrix4(M); P[i*3]=v.x;P[i*3+1]=v.y;P[i*3+2]=v.z; }
   for(const [t,cx,cy,cz,th,c] of poses){ if(cx+3<bb.min.x||cx-3>bb.max.x||cz+3<bb.min.z||cz-3>bb.max.z) continue; const co=Math.cos(th), sn=Math.sin(th); let h=0,ex=null;
    for(let i=0;i<N;i+=3){ const a=idx?idx.getX(i):i,b=idx?idx.getX(i+1):i+1,d=idx?idx.getX(i+2):i+2; let lo=[9,9,9],hi=[-9,-9,-9]; for(const q of [a,b,d]){ const dx=P[q*3]-cx,dz=P[q*3+2]-cz; const L=[dx*co+dz*sn, P[q*3+1]-cy, -dx*sn+dz*co]; for(let j=0;j<3;j++){ lo[j]=Math.min(lo[j],L[j]); hi[j]=Math.max(hi[j],L[j]); } }
     nt++; if(hi[0]>-HL&&lo[0]<HL&&hi[2]>-HW&&lo[2]<HW&&hi[1]>Y0&&lo[1]<Y1&&(hi[0]-lo[0]<3)&&(hi[2]-lo[2]<3)){ h++; if(!ex) ex=[P[a*3],P[a*3+1],P[a*3+2]].map(q=>+q.toFixed(2)); } }
    if(h){ const key=nameOf(m)+(n>1?' #'+k:''); const H=hits[key]||(hits[key]={from:t,to:t,n:0,ex}); H.from=Math.min(H.from,t); H.to=Math.max(H.to,t); H.n=Math.max(H.n,h); } } } }
 return JSON.stringify({np:poses.length,nm:list.length,hits}); })()""".replace('T_IN0','OP55.zv55o1+0.5')
r=put(lab,src,500); m=re.search(r'"(.*)"\s*$',r,re.S)
if not m: print(r[:1200]); sys.exit()
d=json.loads(json.loads('"'+m.group(1)+'"')); print('positions of the taxi:',d['np'],' things drawn:',d['nm'])
for k,q in sorted(d['hits'].items(),key=lambda z:z[1]['from']): print('%.1f to %.1f s  %4d triangles inside the car  at %s  %s'%(q['from'],q['to'],q['n'],q['ex'],k[:110]))
