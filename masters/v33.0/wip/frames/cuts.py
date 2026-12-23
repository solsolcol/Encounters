# cuts.py <film ...> [asp=0.462]: every shot of a film stepped four times a second with nothing drawn: whose head the picture's edge goes through, who is wholly out while they speak, and how near the two stand in it
import sys; sys.path.insert(0,'/tmp/claude-0/-home-user-Encounters/7a676c15-af23-5057-b4f6-0a306516eed9/scratchpad/ag/frames'); from lp import *
JS=r"""(()=>{ window.CUTS=(key,mk,asp,dt)=>{ window.FRMF=window.FRMF||{}; const X= key==='O' ? { frame: window.X0f } : (FRMF[key]||(FRMF[key]=mk())); window.VIEW=null; if(key!=='O'&&!X._b){ X._b=1; try{ filmLightSet(null); cabPeople(null); WORLD.cabAt(null); WORLD.taxiAt(null);}catch(e){} if(X.begin) X.begin(F1.api,F1.s); }
  const A0=camera.aspect, V=THREE.Vector3; const T= key==='O' ? OP55 : (X.T||null); const R=[]; let cur=null, lastSig='';
  const END= X.end&&typeof X.end==='number'?X.end:(window.CUTEND||null); const spk=(t)=>{ const TT=window.CUTT; if(!TT) return ''; let s=''; for(const n in TT) if(/^(ch|ck)55/.test(n)||/^zv55/.test(n)) { const a=TT[n], L=(SECS[n]||2.5); if(t>=a&&t<a+L) s=n; } return s; };
  try{ for(let t=0.05;t<(window.CUTEND||60);t+=dt){ camera.aspect=asp; X.frame(t); camera.updateProjectionMatrix(); camera.updateWorldMatrix(true,false); const inv=new THREE.Matrix4().copy(camera.matrixWorld).invert(); const e=new V(); camera.getWorldPosition(e); const sig=F1.shot; const row={}; const k=Math.tan(camera.fov*Math.PI/360);
     for(const n of ['cheryl','zavier','clerk']){ const P=cast[n]; if(!P||!P.ready||!P.group.visible||P.hidden||!P.head) continue; const v=new V(); P.head.updateWorldMatrix(true,false); P.head.getWorldPosition(v); v.y+=0.085; v.applyMatrix4(inv); const z=-v.z; if(z<0.12){ row[n]=null; continue; } row[n]=[v.x/(z*k*asp), v.y/(z*k), 0.105/(z*k*asp), z]; }
     if(!cur||cur.sig!==sig||Math.hypot(e.x-cur.e.x,e.y-cur.e.y,e.z-cur.e.z)>0.55){ cur={sig,t0:t,t1:t,e:e.clone(),P:{},S:new Set()}; R.push(cur); } cur.t1=t; cur.e.copy(e); const sp=spk(t); if(sp) cur.S.add(sp);
     for(const n in row){ const q=row[n]; const p=cur.P[n]||(cur.P[n]={a:9,b:-9,y:0,cut:0,out:0,n:0,z:99,ct:0}); p.n++; if(!q){ p.out++; continue; } const a=q[0]-q[2], b=q[0]+q[2]; p.a=Math.min(p.a,a); p.b=Math.max(p.b,b); p.z=Math.min(p.z,q[3]); const top=q[1]+0.13/(q[3]*k), bot=q[1]-0.12/(q[3]*k);
        const inx=Math.max(0,Math.min(1,b)-Math.max(-1,a))/(b-a), iny=Math.max(0,Math.min(0.78,top)-Math.max(-0.78,bot))/(top-bot), f=inx*iny; if(f<0.02) p.out++; else if(f<0.88){ p.cut++; if(!p.ct) p.ct=t; p.f=Math.min(p.f==null?1:p.f,f); } } } }
  finally{ camera.aspect=A0; camera.updateProjectionMatrix(); }
  return JSON.stringify(R.map(c=>({s:c.sig,t:[+c.t0.toFixed(2),+c.t1.toFixed(2)],say:[...c.S],P:Object.fromEntries(Object.entries(c.P).map(([n,p])=>[n,{x:[+p.a.toFixed(2),+p.b.toFixed(2)],z:+p.z.toFixed(2),cut:p.cut,out:p.out,n:p.n,f:p.f==null?null:+p.f.toFixed(2),ct:+p.ct.toFixed(1)}]))}))); }; return 'laid'; })()"""
CLK={'O':'OP55','K':'(knockClock(new Set(), FILMSAPI.films.knockLead()))','KB':'(knockClockB(new Set()))','M':'MR55','MB':'(mirrorClockB(new Set()))','MX':"(mirrorClockB(new Set(['X'])))"}
def clk(k): return CLK[k] if k in CLK else "(endClock('%s',new Set(%s)))"%(k[0],json.dumps(k[2:].split('+') if len(k)>2 else []))
def cuts(k,asp=0.462,dt=0.25,full=False):
    put(LAB,"(()=>{ window.CUTT=%s; window.CUTEND=window.CUTT.end; return 'c'; })()"%clk(k),200)
    r=put(LAB,"CUTS('%s',%s,%s,%s)"%(k,'null' if k=='O' else mk(k),asp,dt),900); i=r.find('"[')
    try: d=json.loads(json.loads(r[i:r.rindex('"')+1]))
    except Exception as ex: print(k,'ERROR',r[:400]); return []
    print('== %s at %.3f: %d shots'%(k,asp,len(d)),flush=True)
    for c in d:
        w=[]
        for n,p in c['P'].items():
            who={'cheryl':'ch','zavier':'zv','clerk':'ck'}[n]
            if p['cut']>0 and p['cut']>=max(1,0.15*p['n']): w.append('%s CUT %d of %d (least %.2f of the head, from %.1f) x %s'%(n,p['cut'],p['n'],p['f'],p['ct'],p['x']))
            elif full: w.append('%s %s%s'%(n,p['x'],' out' if p['out']==p['n'] else ''))
        inn=[n for n,p in c['P'].items() if p['out']<p['n']]
        if not inn and c['P']: w.append('nobody in it')
        if w: print('  %6.1f to %6.1f %-8s says %-26s %s'%(c['t'][0],c['t'][1],c['s'],','.join(c['say'])[:26],' | '.join(w)),flush=True)
    return d
if __name__=='__main__':
    base(); print(put(LAB,JS,60)[:60]); a=[x for x in sys.argv[1:] if '=' not in x]; asp=[float(x.split('=')[1]) for x in sys.argv[1:] if x.startswith('asp=')] or [0.462]
    for k in a:
        for s in asp: cuts(k,s,full='full=1' in sys.argv)
