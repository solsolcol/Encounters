# jerkall.py <lab>: every film of the chapter made (its clock, its keys), then jerk.py over them
import sys; from hot import *
lab=sys.argv[1]
print(put(lab,"""(()=>{ const o=[], M=(n,f)=>{ try { const X=f(); if (F1.keysOf[n+'_']===undefined) {} o.push(n); return X; } catch(e) { o.push(n+' ERR '+e.message.slice(0,90)); } };
 const keep=(n)=>{ const v=Object.keys(F1.keysOf); return v; }; const FM=FILMSAPI.films, S0=new Set(), LX=new Set(['X']); const K={};
 const grab=(tag,f)=>{ const before=Object.assign({},F1.keysOf); M(tag,f); for (const k in F1.keysOf) if (F1.keysOf[k]!==before[k]) K[tag]=F1.keysOf[k]; };
 const Y0=yaw.position.clone(), R0=yaw.rotation.y; grab('open',()=>FM.open(OP55));
 for (const [i,x,z] of [[0,2.3,-24.4],[1,3.6,-25.2],[2,6.4,-26.6],[3,5.2,-24.4]]) for (const ry of [0,1.57,3.1,4.6]) { yaw.position.set(x,EYE,z); yaw.rotation.y=ry; yaw.updateMatrixWorld(true); grab('knock'+i+'/'+ry,()=>FM.knock(knockClock(S0,FM.knockLead()))); }
 grab('knockB',()=>FM.knockB(knockClockB(S0)));
 for (const ry of [0,1.57,3.1,4.6]) { yaw.position.set(5.4,EYE,-29.4); yaw.rotation.y=ry; yaw.updateMatrixWorld(true); grab('mirror/'+ry,()=>FM.mirror(MR55)); for (const n of [1,2,3]) grab('glimpse'+n+'/'+ry,()=>FM.glimpse(n,GL55)); }
 yaw.position.copy(Y0); yaw.rotation.y=R0; yaw.updateMatrixWorld(true);
 grab('mirrorB',()=>FM.mirrorB(mirrorClockB(S0),false)); grab('mirrorBX',()=>FM.mirrorB(mirrorClockB(LX),true)); grab('close',()=>FM.close(CL55));
 for (const k of ['A','B','C','D']) { grab('end'+k,()=>FILMSAPI.end(k,endClock(k,S0),S0)); grab('end'+k+'x',()=>FILMSAPI.end(k,endClock(k,LX),LX)); }
 F1.keysOf=K; return JSON.stringify(o); })()""",120)[:900])
import subprocess; print(subprocess.run(['python3','jerk.py',lab],capture_output=True,text=True).stdout)
