import json,sys,math
d,scr=sys.argv[1:3]; film=lambda f,t: dict(film=f,t=t,out=f'{scr}-{f}-{t}')
def at(n,f,t,eye,look,fov,hide=False):
    dx,dy,dz=[look[i]-eye[i] for i in range(3)]; return dict(film=f,t=t,out=f'{scr}-{n}',lens=dict(eye=eye,yaw=math.atan2(-dx,-dz),pitch=math.atan2(dy,math.hypot(dx,dz)),fov=fov,hide=hide))
hands="""(() => { const out = [], v = new THREE.Vector3(), L = []; scene.traverse(o => { if (/^the street: /.test(o.name)) L.push(o); }); const P = L.map(g => { const h = []; g.traverse(q => { if (q.isBone && /(Left|Right)Hand$/.test(q.name)) h.push(q); }); return { g, h, lo: h.map(() => [9, 0, 0, 0]) }; });
for (let t = 0; t < 24; t += 0.2) { WORLD.streetPeople(t); for (const p of P) { if (/walk/.test(p.g.name)) continue; p.g.updateMatrixWorld(true); p.h.forEach((b, i) => { b.getWorldPosition(v); const f = p.g.rotation.y, dx = v.x - p.g.position.x, dz = v.z - p.g.position.z, r = dx * Math.sin(f) + dz * Math.cos(f); if (-r < p.lo[i][0]) p.lo[i] = [-r, v.x, v.y, v.z, t]; }); } }
for (const p of P) { if (/walk/.test(p.g.name)) continue; out.push(p.g.name + ' at ' + p.g.position.toArray().map(a => a.toFixed(2)) + ' ry ' + p.g.rotation.y.toFixed(2) + ' hands furthest out: ' + p.lo.map((a, i) => p.h[i].name + ' ' + (-a[0]).toFixed(2) + ' m at ' + a.slice(1, 4).map(n => n.toFixed(2)) + ' s ' + (a[4] || 0).toFixed(1)).join(' ; ')); }
return out.join('\\n'); })()"""
if scr=='P': Q=[dict(shots=[film('open',t) for t in (3,5,6.2,25,38)])]
else: Q=[dict(shots=[film('open',t) for t in (5,25,40,44)]+[at('ramp2','open',42.6,[-1.7,0.9,81.2],[0.1,0.2,84.6],56),at('man','open',5,[-112.2,1.5,94.6],[-109.6,1.0,92.4],46),at('girl','open',25,[-44.6,1.2,92.0],[-47.55,1.05,92.46],46),at('pole','open',25,[-41.5,1.7,95.5],[-49.7,6.6,92.4],46),at('fruit','open',9,[-80.6,1.5,94.4],[-83.4,1.1,91.3],46)]),dict(js=hands)]
for i,j in enumerate(Q): json.dump(j,open(f'/root/city/{d}/in/{i+1}.json','w'))
