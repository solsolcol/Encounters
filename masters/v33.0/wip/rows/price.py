# price.py <lab> <out.json>: what three street views cost to draw: triangles and draw calls of every pass of one drawn frame (the renderer's own count after each render call, summed)
import sys,json; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad'); from hot import *
lab,out=sys.argv[1:3]; R={}
put(lab,"""(()=>{ const r=window.__enc.renderer; if(!window.__pr){ window.__pr={t:0,c:0,f:0}; const o=r.render.bind(r); r.render=(s,c)=>{ o(s,c); window.__pr.t+=r.info.render.triangles; window.__pr.c+=r.info.render.calls; }; } return 'ok'; })()""",60)
for n,e,l,f in (('along',(-119,2.1,96.3),(-60,8,104),62),('across',(-42,1.2,95.6),(-44,4,117.5),62),('porch',(0,1.6,88.5),(0,12,150),70)):
    put(lab,"""(()=>{ if(!window.F1E0){ window.F1E0=f1Eased; f1Eased=(t,keys)=>{ window.F1E0(t,keys); const V=window.VIEW; if(!V) return; let e=new THREE.Vector3(...V.e), l=new THREE.Vector3(...V.l); f1Set ? 0 : 0; }; } return 'x'; })()""",40) if False else None
    S='/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/'
    import subprocess
    subprocess.run(['python3',S+'view.py',lab,'43.0',','.join(map(str,e)),','.join(map(str,l)),str(f),S+'ag/rows/price-%s-%s.jpg'%(lab,n)],timeout=300,stdout=subprocess.DEVNULL)
    a=put(lab,"""(()=>{ const V={e:[%s],l:[%s],f:%s,who:''}; window.VIEW=V; flLast=0; window.__pr.t=0; window.__pr.c=0; window.__pr.n0=performance.now(); return 'z'; })()"""%(','.join(map(str,e)),','.join(map(str,l)),f),60)
    r=ask(lab,'fs',{'t':43.0,'js':"await new Promise(r=>{ let k=0; const s=()=>{ if(++k===1){ window.__pr.t=0; window.__pr.c=0; } if(k===2){ window.__one={t:window.__pr.t,c:window.__pr.c}; r(); return; } requestAnimationFrame(s); }; requestAnimationFrame(s); }); return JSON.stringify(window.__one);"},200); R[n]=r[:200]; print(n,r[:200],flush=True)
    put(lab,"(()=>{ window.VIEW=null; return 'ok'; })()",40)
json.dump(R,open(out,'w'))
