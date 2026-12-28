const o={v:[],f:[],e:[]}; const W=[['v',-7,8,74,104],['f',-14,14,-190,-160]];
for (const b of blockers()) { const c=[(b.min.x+b.max.x)/2,(b.min.z+b.max.z)/2,(b.max.x-b.min.x)/2,(b.max.z-b.min.z)/2,b.max.y]; if (!(c[2]>0)) continue; for (const [k,x0,x1,z0,z1] of W) if (c[0]>x0&&c[0]<x1&&c[1]>z0&&c[1]<z1) o[k].push(c.map(v=>+v.toFixed(2))); }
o.lamps = RS.lamps.map(s=>roadPos(s,0).map(v=>+v.toFixed(2)));
return JSON.stringify(o);
