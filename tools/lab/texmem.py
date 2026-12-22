# texmem.py <lab>: every picture the chapter holds on the graphics chip: its size there with its smaller copies, and what draws it
import sys,json,re; from hot import *
lab=sys.argv[1]
src=r"""(()=>{ let r=WORLD.taxi; while(r.parent) r=r.parent; const T=new Map(); const add=(t,m,o)=>{ if(!t||!t.isTexture) return; const s=t.source; let e=T.get(s); const im=t.image||{}; let w=im.width||im.videoWidth||0,h=im.height||im.videoHeight||0; if(Array.isArray(t.image)){ w=t.image[0]&&t.image[0].width; h=w*6; } if(!e){ T.set(s,e={w,h,mip:t.generateMipmaps&&t.minFilter!==1006&&t.minFilter!==1003,use:new Set(),slot:new Set(),name:t.name||'',ver:t.version}); } let n=''; for(let q=o,i=0;q&&i<6;q=q.parent,i++) if(q.name&&!/^(Mesh|Scene|Group|output|Object)/i.test(q.name)){ n=q.name; break; } e.use.add((n||o.name||'?').slice(0,44)); e.slot.add(m); };
 const seen=new Set(); const scan=(root)=>root.traverse(o=>{ const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[]; for(const m of ms){ for(const k in m){ const v=m[k]; if(v&&v.isTexture) add(v,k,o); } if(m.uniforms) for(const k in m.uniforms){ const v=m.uniforms[k]&&m.uniforms[k].value; if(v&&v.isTexture) add(v,'u.'+k,o); } } });
 scan(r); if(typeof window.__enc.vmScene!=='undefined'&&window.__enc.vmScene) scan(window.__enc.vmScene); const L=[...T.values()].map(e=>({mb:e.w*e.h*4*(e.mip?1.333:1)/1048576,w:e.w,h:e.h,use:[...e.use].slice(0,3),n:e.use.size,slot:[...e.slot].join('+'),name:e.name})).filter(e=>e.mb>0).sort((a,b)=>b.mb-a.mb); const tot=L.reduce((a,e)=>a+e.mb,0);
 return JSON.stringify({n:L.length,tot,info:window.__enc.renderer?window.__enc.renderer.info.memory:null,top:L.slice(0,90)}); })()"""
r=put(lab,src,120); m=re.search(r'"(.*)"\s*$',r,re.S)
if not m: print(r[:900]); sys.exit()
d=json.loads(json.loads('"'+m.group(1)+'"')); print('pictures',d['n'],'%.0f MB'%d['tot'],d['info']); c=0
for e in d['top']: c+=e['mb']; print('%6.1f MB (%5.0f) %5dx%-5d %-26s %3d uses  %s %s'%(e['mb'],c,e['w'],e['h'],e['slot'][:26],e['n'],' | '.join(e['use'])[:100],e['name'][:30]))
