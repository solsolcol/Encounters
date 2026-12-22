# jerk.py <lab>: every film's lens stepped at 30 a second through every shot, on its keys alone (no drawing): where its speed changes in one step more than a hand can change it. Prints the worst of each film
import sys; from hot import *
lab=sys.argv[1]
src=r"""(()=>{ const out=[]; const y0=yaw.position.clone(), r0=yaw.rotation.y, p0=pitch.rotation.x, f0=camera.fov, t0=FT55; const v=(x)=>x;
 for (const n of Object.keys(F1.keysOf||{})) { const K=F1.keysOf[n]; if (!Array.isArray(K)||K.length<2) continue; if (/^knock/.test(n)) { const D=STATION.door.cheryl, G=cast.cheryl.group; G.position.set(D.x,0,D.z); G.rotation.y=D.ry; G.updateMatrixWorld(true); } let L=null, V=null, W=null, w=[]; const cuts=K.filter(k=>k.cut).map(k=>k.t); let ci=0;
  for (let t=K[0].t; t<K[K.length-1].t; t+=1/30) { let cut=false; while (ci<cuts.length && cuts[ci]<=t) { ci++; cut=true; } FT55=t; try { f1Eased(t,K); } catch(e) { out.push([n,'ERR '+e.message]); break; }
   const e=[yaw.position.x,yaw.position.y,yaw.position.z], c=Math.cos(pitch.rotation.x), d=[-Math.sin(yaw.rotation.y)*c, Math.sin(pitch.rotation.x), -Math.cos(yaw.rotation.y)*c], f=camera.fov;
   if (cut||!L) { L={e,d,f}; V=null; continue; } const dv=[e[0]-L.e[0],e[1]-L.e[1],e[2]-L.e[2]], dw=[d[0]-L.d[0],d[1]-L.d[1],d[2]-L.d[2]];
   if (V) { const a=Math.hypot(dv[0]-V[0],dv[1]-V[1],dv[2]-V[2])*30, b=Math.hypot(dw[0]-W[0],dw[1]-W[1],dw[2]-W[2])*30*57.3; if (a>0.25||b>9) w.push([+t.toFixed(2),F1.shot,+a.toFixed(2),+b.toFixed(1)]); } V=dv; W=dw; L={e,d,f}; }
  w.sort((a,b)=>(b[2]/0.25+b[3]/9)-(a[2]/0.25+a[3]/9)); out.push([n,K.length,w.length,w.slice(0,6)]); }
 yaw.position.copy(y0); yaw.rotation.y=r0; pitch.rotation.x=p0; f1Lens(f0); FT55=t0; return JSON.stringify(out); })()"""
r=put(lab,src,200); import json,re
m=re.search(r'"(.*)"\s*$',r); 
for q in json.loads(json.loads('"'+m.group(1)+'"')): print(q)
