# pillar.py <lab>: the taxi's real mesh (and the cabin's, where it stands in for it) against every solid of the porch and the street, through the opening
import sys,json,re; from hot import *
lab=sys.argv[1]
src=r"""(()=>{ const X=F1.curFilm, T=OP55; const res={T:{porch:T.porch,out:T.out,in:T.in}};
 const cols=[[-6,4],[6,4],[-6,11.5],[6,11.5]].map(([x,z])=>({x:LOB.x+x,z:LOB.z+z,h:0.265}));
 const verts=(g)=>{ const out=[]; g.updateMatrixWorld(true); const inv=new THREE.Matrix4().copy(g.matrixWorld).invert(), v=new THREE.Vector3(), M=new THREE.Matrix4(); g.traverse(m=>{ if(!m.isMesh||!m.geometry.attributes.position||/dark under|plate|beam/i.test(m.name)) return; if (m.geometry.type==='PlaneGeometry') return; M.multiplyMatrices(inv,m.matrixWorld); const p=m.geometry.attributes.position; const st=Math.max(1,Math.floor(p.count/6000)); for(let i=0;i<p.count;i+=st){ v.fromBufferAttribute(p,i).applyMatrix4(M); out.push(v.x,v.y,v.z);} }); return new Float32Array(out); };
 X.frame(T.out+0.2); const TV=verts(WORLD.taxi); let bx=[9,-9,9,-9,9,-9]; for(let i=0;i<TV.length;i+=3){ bx[0]=Math.min(bx[0],TV[i]);bx[1]=Math.max(bx[1],TV[i]);bx[2]=Math.min(bx[2],TV[i+1]);bx[3]=Math.max(bx[3],TV[i+1]);bx[4]=Math.min(bx[4],TV[i+2]);bx[5]=Math.max(bx[5],TV[i+2]); } res.taxiBox=bx.map(v=>+v.toFixed(2)); res.nv=TV.length/3;
 X.frame(T.porch+1); const CV_=verts(cabG); let cb=[9,-9,9,-9,9,-9]; for(let i=0;i<CV_.length;i+=3){ cb[0]=Math.min(cb[0],CV_[i]);cb[1]=Math.max(cb[1],CV_[i]);cb[2]=Math.min(cb[2],CV_[i+1]);cb[3]=Math.max(cb[3],CV_[i+1]);cb[4]=Math.min(cb[4],CV_[i+2]);cb[5]=Math.max(cb[5],CV_[i+2]); } res.cabBox=cb.map(v=>+v.toFixed(2));
 const v=new THREE.Vector3(); const rows=[]; for(let t=T.porch-3;t<T.out+6;t+=0.05){ X.frame(t); const g=WORLD.taxi.visible?WORLD.taxi:cabG.visible?cabG:null; if(!g) continue; g.updateMatrixWorld(true); const A=g===cabG?CV_:TV; let mn=1e9, who=-1, ins=0; for(let i=0;i<A.length;i+=3){ v.set(A[i],A[i+1],A[i+2]).applyMatrix4(g.matrixWorld); if (v.y>4) continue; for(let k=0;k<cols.length;k++){ const c=cols[k], dx=Math.max(0,Math.abs(v.x-c.x)-c.h), dz=Math.max(0,Math.abs(v.z-c.z)-c.h), d=Math.hypot(dx,dz); if(d<mn){mn=d;who=k;} if(d===0) ins++; } } rows.push([+t.toFixed(2),g===cabG?'cab':'taxi',+mn.toFixed(2),who,ins,+g.position.x.toFixed(2),+g.position.z.toFixed(2)]); }
 res.rows=rows.filter((r,i)=>r[2]<1.2||i%20===0); return JSON.stringify(res); })()"""
r=put(lab,src,300); m=re.search(r'"(.*)"\s*$',r,re.S)
if not m: print(r[:900]); sys.exit()
d=json.loads(json.loads('"'+m.group(1)+'"')); print({k:v for k,v in d.items() if k!='rows'})
for q in d['rows']: print(q)
