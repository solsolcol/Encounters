# bodyjerk.py <lab> <film expr giving a film X or "cur"> <t0> <t1> [fps]: every person of a film stepped as it plays, frame by frame (no drawing): each head, hip and foot read against what carries them
# (the taxi's cabin where they ride in it, else the ground). Lists where a head jumps back and forth faster than a body can, and where someone moves over the ground with their feet not going.
import sys,json,re; from hot import *
lab,expr,t0,t1=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4]); fps=float(sys.argv[5]) if len(sys.argv)>5 else 30
src=r"""(()=>{ const X = %s; const out=[], V=()=>new THREE.Vector3(), dt=1/%g, B={}, find=(P,re)=>{ for (const n in P.bone) if (re.test(n)) return P.bone[n]; return null; };
 const who=Object.keys(cast).filter(n=>cast[n]&&cast[n].ready); const H={}; let n=0; const t00=performance.now();
 for (let t=%g; t<%g; t+=dt) { X.frame(t); n++; const cab=WORLD.CAB&&cabG_().visible; const inv=cab?new THREE.Matrix4().copy(cabG_().matrixWorld).invert():null;
  for (const w of who) { const P=cast[w]; const h=H[w]||(H[w]={r:[],j:0}); if (!P.group||!P.group.visible||P.hidden) { h.l=null; h.r.push(null); continue; }
   P.group.updateMatrixWorld(true); const b=B[w]||(B[w]={h:P.head||find(P,/head$/i),l:find(P,/leftfoot$/i),r:find(P,/rightfoot$/i),k:find(P,/hips$/i)}); const q=[b.h,b.k,b.l,b.r].map(o=>{ const v=V(); if (o) o.getWorldPosition(v); if (inv) v.applyMatrix4(inv); return [v.x,v.y,v.z]; });
   h.r.push([+t.toFixed(3),cab?1:0,q[0],q[1],q[2],q[3],[P.group.position.x,P.group.position.z]]); } }
 const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]); const res={ms:Math.round((performance.now()-t00)/n*10)/10,n};
 for (const w of who) { const r=H[w].r; const W=[]; let cur=null; for (let i=2;i<r.length;i++) { const a=r[i-2],b=r[i-1],c=r[i]; if (!a||!b||!c||a[1]!==c[1]) continue; const s=[0,1,2].map(k=>c[2][k]-2*b[2][k]+a[2][k]), j=Math.hypot(...s)*1000; if (j>6) { if (cur&&c[0]-cur[1]<0.4) { cur[1]=c[0]; cur[2]=Math.max(cur[2],j); cur[3]++; } else W.push(cur=[c[0],c[0],j,1]); } }
  /* gliding: over a second, moved more than 0.35 m, the two ankles' spread along the way hardly changing */
  const G=[]; let g=null; const N=Math.round(1/dt); for (let i=N;i<r.length;i+=Math.round(N/4)) { const a=r[i-N],c=r[i]; if (!a||!c||a[1]||c[1]) continue; const m=Math.hypot(c[6][0]-a[6][0],c[6][1]-a[6][1]); if (m<0.35) continue; const ux=(c[6][0]-a[6][0])/m, uz=(c[6][1]-a[6][1])/m; let lo=9,hi=-9; for (let k=i-N;k<=i;k++) { const q=r[k]; if (!q) continue; const s=(q[4][0]-q[5][0])*ux+(q[4][2]-q[5][2])*uz; lo=Math.min(lo,s); hi=Math.max(hi,s); } if (hi-lo<0.30) { if (g&&c[0]-g[1]<0.6) { g[1]=c[0]; g[2]=Math.min(g[2],hi-lo); } else G.push(g=[+(c[0]-1).toFixed(2),c[0],+(hi-lo).toFixed(2),+m.toFixed(2)]); } }
  res[w]={shake:W.filter(q=>q[3]>=1).map(q=>[q[0],q[1],+q[2].toFixed(0),q[3]]).slice(0,40),glide:G.slice(0,12)}; }
 return JSON.stringify(res); })()"""%(expr,fps,t0,t1)
put(lab,"(()=>{ if (typeof window.cabGf==='undefined') window.cabGf=1; return 'ok'; })()",30)
r=put(lab,"var cabG_ = () => cabG; "+src,560)
m=re.search(r'"(.*)"\s*$',r,re.S)
if not m: print(r[:600]); sys.exit()
d=json.loads(json.loads('"'+m.group(1)+'"')); print(d.pop('n'),'frames,',d.pop('ms'),'ms each')
for w,q in d.items():
    if q['shake'] or q['glide']: print(w); [print('   shake %.2f to %.2f s: up to %d mm in one frame, %d frames'%tuple(k)) for k in q['shake']]; [print('   GLIDE %.2f to %.2f s: ankles part only %.2f m while going %.2f m in a second'%tuple(k)) for k in q['glide']]
