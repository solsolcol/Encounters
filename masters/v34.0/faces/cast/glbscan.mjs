// glbscan.mjs: every skinned model: its head measured on its own bones (triangles, height, sheet, eyes and mouth as pieces, shapes), at its rest pose
import fs from 'fs'; import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { MeshoptDecoder } from 'meshoptimizer';
const F='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/f-cast/', R='/home/user/Encounters/';
await MeshoptDecoder.ready; const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const sk=JSON.parse(fs.readFileSync(F+'skins.json')); const only=process.argv.slice(2); const out=fs.existsSync(F+'heads.json')?JSON.parse(fs.readFileSync(F+'heads.json')):{};
const mul=(a,b)=>{const o=new Array(16); for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0; for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k]; o[c*4+r]=s;} return o;};
const ap=(m,v)=>[m[0]*v[0]+m[4]*v[1]+m[8]*v[2]+m[12],m[1]*v[0]+m[5]*v[1]+m[9]*v[2]+m[13],m[2]*v[0]+m[6]*v[1]+m[10]*v[2]+m[14]];
for(const [f,m] of Object.entries(sk)){ if(!m.skins) continue; if(only.length&&!only.some(o=>f.includes(o))) continue; if(!only.length&&out[f]) continue;
  try{ const d=await io.read(R+f), root=d.getRoot(); const r={keys:m.keys,bytes:m.bytes,joints:m.joints,takes:m.takes.length,meshes:[],tris:0,verts:0,headTris:0,headVerts:0,sheets:[]};
    const pw=new Map(); const world=n=>{ if(pw.has(n)) return pw.get(n); const p=n.getParentNode?n.getParentNode():null; const L=n.getMatrix(); const W=p?mul(world(p),L):L.slice(); pw.set(n,W); return W; };
    const jn=new Set(); for(const s of root.listSkins()) for(const j of s.listJoints()) jn.add(j.getName()); r.jointNames=[...jn];
    const isHead=n=>{ let x=n; while(x&&x.getName){ const nm=x.getName(); if(/head/i.test(nm)&&!/headtop|head_?end|headfront|headgear/i.test(nm)) return true; if(/neck|spine|hips/i.test(nm)) return false; x=x.getParentNode?x.getParentNode():null; } return false; };
    r.headJoints=[...jn].filter(n=>/head/i.test(n)); r.faceJoints=[...jn].filter(n=>/jaw|eye|lid|brow|lip|mouth|tongue|cheek/i.test(n)); r.fingers=[...jn].filter(n=>/thumb|index|middle|ring|pinky|finger/i.test(n)).length;
    let hb=[[1e9,1e9,1e9],[-1e9,-1e9,-1e9]], bb=[[1e9,1e9,1e9],[-1e9,-1e9,-1e9]]; let fwd=null;
    for(const node of root.listNodes()){ const me=node.getMesh(), s=node.getSkin(); if(!me) continue; const J=s?s.listJoints():null; const IB=s&&s.getInverseBindMatrices(); const M=J?J.map((j,i)=>{ const e=IB?IB.getElement(i,[]):[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]; return mul(world(j),e); }):null; const H=J?J.map(isHead):null;
      for(const p of me.listPrimitives()){ const P=p.getAttribute('POSITION'), I=p.getIndices(), JA=p.getAttribute('JOINTS_0'), WA=p.getAttribute('WEIGHTS_0'); const n=P.getCount(); const inHead=new Uint8Array(n); const v=[],j=[],w=[]; const W=world(node);
        for(let i=0;i<n;i++){ P.getElement(i,v); let q; if(M&&JA&&WA){ JA.getElement(i,j); WA.getElement(i,w); q=[0,0,0]; let t=0,hw=0; for(let k=0;k<4;k++){ if(!w[k]) continue; const a=ap(M[j[k]],v); q[0]+=a[0]*w[k]; q[1]+=a[1]*w[k]; q[2]+=a[2]*w[k]; t+=w[k]; if(H[j[k]]) hw+=w[k]; } if(t){ q=q.map(x=>x/t); hw/=t; } if(hw>0.5) inHead[i]=1; } else q=ap(W,v);
          for(let a=0;a<3;a++){ bb[0][a]=Math.min(bb[0][a],q[a]); bb[1][a]=Math.max(bb[1][a],q[a]); if(inHead[i]){ hb[0][a]=Math.min(hb[0][a],q[a]); hb[1][a]=Math.max(hb[1][a],q[a]); } } }
        const T=I?I.getCount()/3:n/3; let ht=0; for(let t=0;t<T;t++){ const a=I?I.getScalar(t*3):t*3,b=I?I.getScalar(t*3+1):t*3+1,c=I?I.getScalar(t*3+2):t*3+2; if(inHead[a]+inHead[b]+inHead[c]>=2) ht++; }
        let hv=0; for(let i=0;i<n;i++) hv+=inHead[i]; const mt=p.getMaterial(); const tx=mt&&mt.getBaseColorTexture(); const sz=tx&&tx.getSize();
        r.meshes.push({node:node.getName(),mat:mt&&mt.getName(),tris:Math.round(T),verts:n,headTris:ht,headVerts:hv,sheet:sz?sz.join('x'):null,sheetKB:tx?Math.round(tx.getImage().byteLength/1024):0,mime:tx?tx.getMimeType():null,alpha:mt&&mt.getAlphaMode(),shapes:p.listTargets().length,skinned:!!M}); r.tris+=Math.round(T); r.verts+=n; r.headTris+=ht; r.headVerts+=hv; } }
    r.shapes=Math.max(0,...r.meshes.map(x=>x.shapes)); r.height=+(bb[1][1]-bb[0][1]).toFixed(3); r.size=[0,1,2].map(a=>+(bb[1][a]-bb[0][a]).toFixed(3)); r.head=hb[1][1]>hb[0][1]?[0,1,2].map(a=>+(hb[1][a]-hb[0][a]).toFixed(3)):null; r.headY=hb[1][1]>hb[0][1]?[+hb[0][1].toFixed(3),+hb[1][1].toFixed(3)]:null;
    r.sheets=root.listTextures().map(t=>({name:t.getName(),size:(t.getSize()||[]).join('x'),kb:Math.round((t.getImage()||[]).byteLength/1024),mime:t.getMimeType()}));
    out[f]=r; console.log(f.slice(7).padEnd(22),'tris',String(r.tris).padStart(7),'head',String(r.headTris).padStart(6),'headbox',r.head?r.head.join('x'):'-','of',r.height,'|',r.meshes.length,'pieces |',r.meshes.map(x=>x.sheet).filter((x,i,a)=>x&&a.indexOf(x)===i).join(',')||'no sheet','| face bones',r.faceJoints.join(',').slice(0,80)||'none','| shapes',r.shapes);
  }catch(e){ console.log(f,'ERROR',e.message.slice(0,200)); out[f]={keys:m.keys,error:e.message}; }
  fs.writeFileSync(F+'heads.json',JSON.stringify(out)); }
