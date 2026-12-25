# pick.py <dir P|D> : asks the scene what stands at named places of named moments: my blocks and the city's (their numbers), and the lamps near
import json,sys
d=sys.argv[1]; H=-1.5707963
lens=lambda n,eye,yaw,pitch,fov: dict(film='mirror',t=1.0,lead=20,out=f'pick-{n}',lens=dict(eye=eye,yaw=yaw,pitch=pitch,fov=fov,hide=True))
film=lambda f,t: dict(film=f,t=t,out=f'pick-{f}-{t}')
bed=lens('bed',[4.45,1.22,-27.05],H-0.42,-0.05,72); glass=lens('glass',[7.30,1.62,-25.2],H-0.10,-0.17,72)
Q=dict(P=[],
       D=[(film('mirror',3.6),[[54,39,69,46],[55,46,69,60]]),(film('endA',67),[[86,56,89,60],[95,48,98,53]]),(film('endA',123.5),[[67,69,83,76],[72,77,84,82],[56,78,66,86]])])[d]
js='''(() => { const B = %s, out = [], ray = new THREE.Raycaster(), v = new THREE.Vector3(), M = []; const mid = ABOVE55.mid.g; scene.traverse(o => { if (o.isInstancedMesh && o.geometry.attributes.aCity) { let vis = true; for (let p = o; p; p = p.parent) if (!p.visible) vis = false; if (vis) M.push(o); } }); camera.updateMatrixWorld(true); mid.updateWorldMatrix(true, true); const m4 = new THREE.Matrix4(), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), cw = camera.getWorldPosition(new THREE.Vector3());
for (const b of B) { const seen = new Map(); for (let i = 0; i <= 14; i++) for (let j = 0; j <= 10; j++) { const x = (b[0] + (b[2] - b[0]) * i / 14) / 50 - 1, y = 1 - (b[1] + (b[3] - b[1]) * j / 10) / 50; ray.setFromCamera({ x, y }, camera); ray.far = 1000; const h = ray.intersectObjects(M, false)[0]; if (!h) continue; const k = M.indexOf(h.object) + ':' + h.instanceId; const e = seen.get(k) || { n: 0, h }; e.n++; seen.set(k, e); }
 const rows = [...seen.values()].sort((a, b) => b.n - a.n).slice(0, 8).map(e => { const o = e.h.object, i = e.h.instanceId; o.getMatrixAt(i, m4); m4.decompose(p, q, s); const a = o.geometry.attributes.aCity, c = o.geometry.attributes.aCity2, L = new THREE.Vector3(); o.localToWorld(L.copy(p)); return (o.name || '?').slice(-34) + ' #' + i + ' at ' + p.x.toFixed(1) + ',' + p.y.toFixed(1) + ',' + p.z.toFixed(1) + ' w ' + s.x.toFixed(1) + ' h ' + s.y.toFixed(1) + ' d ' + s.z.toFixed(1) + ' seed ' + Math.round(a.getX(i) * 4096) + ' lit ' + a.getY(i).toFixed(2) + ' kind ' + a.getW(i) + ' front ' + c.getX(i) + ' far ' + e.h.distance.toFixed(0) + ' m, ' + e.n + ' of 165'; });
 const lamps = []; mid.traverse(o => { if (!o.isPoints) return; const P = o.geometry.attributes.position, C = o.geometry.attributes.aC, A = o.geometry.attributes.aL; for (let i = 0; i < P.count; i++) { v.set(P.getX(i), P.getY(i), P.getZ(i)); o.localToWorld(v); const d = v.distanceTo(cw); v.project(camera); if (v.z > 1) continue; const X = (v.x + 1) * 50, Y = (1 - v.y) * 50; if (X < b[0] - 2 || X > b[2] + 2 || Y < b[1] - 2 || Y > b[3] + 2) continue; lamps.push('lamp #' + i + ' at ' + [P.getX(i), P.getY(i), P.getZ(i)].map(n => n.toFixed(1)) + ' size ' + A.getX(i).toFixed(2) + ' colour ' + [C.getX(i), C.getY(i), C.getZ(i)].map(n => n.toFixed(3)) + ' seen at ' + X.toFixed(1) + ',' + Y.toFixed(1) + ' far ' + d.toFixed(0)); } });
 out.push('BOX ' + b.join(' ')); out.push(...rows.map(r => '  ' + r)); out.push(...lamps.slice(0, 14).map(r => '  ' + r)); }
return out.join('\\n'); })()'''
n=0
for m,B in Q:
    n+=1; json.dump(dict(js='1',shots=[m]),open(f'/root/city/{d}/in/{n}.json','w')); n+=1; json.dump(dict(js='"== '+m['out']+'\\\\n" + '.replace('\\\\','\\')+js%json.dumps(B)),open(f'/root/city/{d}/in/{n}.json','w'))
print(n)
