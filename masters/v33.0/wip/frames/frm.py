# frm.py: in my own lab, a film's moment and who a lens would hold there (no picture drawn): each person's head and body across the picture (-1 left edge, 1 right edge), and what stands between the lens and their head and chest
import sys,json; sys.path.insert(0,'/home/user/Encounters/tools/lab'); from hot import *
JS=r"""(()=>{ window.FRMF = window.FRMF || {}; window.FRM = (key, mk, t, lenses, asp) => { asp = asp || 0.462;
  const X = FRMF[key] || (FRMF[key] = mk()); if (X.begin && !X._b) { X._b = 1; try { filmLightSet(null); cabPeople(null); WORLD.cabAt(null); } catch (e) {} X.begin(F1.api, F1.s); } X.frame(t); const V = THREE.Vector3, cam = new THREE.Vector3(); camera.updateWorldMatrix(true,false); camera.getWorldPosition(cam); const dir = new THREE.Vector3(); camera.getWorldDirection(dir);
  const out = { shot: F1.shot, own: [cam.x, cam.y, cam.z, camera.fov].map(v => +v.toFixed(2)), dir: [dir.x, dir.y, dir.z].map(v => +v.toFixed(3)), at: {}, L: [] }, B = {};
  for (const n of ['cheryl', 'zavier', 'clerk']) { const P = cast[n]; if (!P || !P.ready || !P.group.visible || P.hidden) continue; P.group.updateWorldMatrix(true, true); const g = P.group.position; const q = {};
    for (const b of ['Head', 'LeftArm', 'RightArm', 'LeftForeArm', 'RightForeArm', 'LeftHand', 'RightHand', 'Hips']) { const o = slBone(P, b) || (b === 'Head' ? P.head : null); if (!o) continue; const v = new V(); o.getWorldPosition(v); q[b] = v; } if (q.Head) q.Head.y += 0.08; B[n] = q;
    out.at[n] = [g.x, g.z, P.group.rotation.y].map(v => +v.toFixed(2)); }
  const rc = new THREE.Raycaster(); rc.camera = camera; const vis = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; }, who = (o) => { for (let p = o; p; p = p.parent) for (const n in cast) if (cast[n] && cast[n].group === p) return n; return (o.name || (o.parent && o.parent.name) || o.material && o.material.name || 'a wall') + ''; };
  for (const [e, l, f, o] of [[null, null, null, 'as it is']].concat(lenses || [])) { const E = e ? new V(...e) : cam, D = l ? new V(...l).sub(E).normalize() : dir, F = f || camera.fov, R = new V().crossVectors(D, new V(0, 1, 0)).normalize(), U = new V().crossVectors(R, D), k = Math.tan(F * Math.PI / 360); const r = { lens: o || F };
    const px = (v) => { const w = v.clone().sub(E), z = w.dot(D); return z < 0.05 ? null : [w.dot(R) / (z * k * asp), w.dot(U) / (z * k), z]; };
    for (const n in B) { const h = px(B[n].Head); if (!h) { r[n] = 'behind the lens'; continue; } const hw = 0.11 / (h[2] * k * asp); let a = 9, b = -9; for (const q in B[n]) { const p = px(B[n][q]); if (p) { a = Math.min(a, p[0]); b = Math.max(b, p[0]); } }
      let hid = ''; if (Math.abs(h[0]) < 1.1 && o !== 'fast') { const t0 = B[n].Head.clone(), dd = t0.sub(E), dl = dd.length(); rc.set(E, dd.multiplyScalar(1 / dl)); rc.near = 0.03; rc.far = dl - 0.2; let hs = []; try { hs = rc.intersectObjects(scene.children, true); } catch (x) { hid = 'ray ' + x.message.slice(0, 40); } for (const q of hs) { const m = q.object.material; if (!vis(q.object) || !m || Array.isArray(m) ? false : m.transparent || m.visible === false) continue; hid = who(q.object) + ' at ' + q.distance.toFixed(2); break; } }
      r[n] = 'head ' + (h[0] - hw).toFixed(2) + '..' + (h[0] + hw).toFixed(2) + ' y ' + h[1].toFixed(2) + ' body ' + a.toFixed(2) + '..' + b.toFixed(2) + ' ' + h[2].toFixed(2) + 'm' + (hid ? ' HIDDEN BY ' + hid : ''); }
    out.L.push(r); }
  return JSON.stringify(out); }; return 'laid'; })()"""
MK={'A':"()=>{ const L=new Set([]),T=endClock('A',L); return FILMSAPI.end('A',T,L); }",'B':"()=>{ const L=new Set([]),T=endClock('B',L); return FILMSAPI.end('B',T,L); }",'C':"()=>{ const L=new Set([]),T=endClock('C',L); return FILMSAPI.end('C',T,L); }",'D':"()=>{ const L=new Set([]),T=endClock('D',L); return FILMSAPI.end('D',T,L); }",
 'K':"()=>{ const T=knockClock(new Set(), FILMSAPI.films.knockLead()); return FILMSAPI.films.knock(T); }",'M':"()=>FILMSAPI.films.mirror(MR55)",'MB':"()=>{ const T=mirrorClockB(new Set()); return FILMSAPI.films.mirrorB(T,false); }",'G2':"()=>FILMSAPI.films.glimpse(2,GL55)"}
def lay(): return put('frames',JS,60)
def frm(k,t,lenses='[]',asp=0.462):
    r=put('frames',"FRM('%s',%s,%s,%s,%s)"%(k,MK[k],t,lenses,asp),90)
    i=r.find('"{'); 
    try: d=json.loads(json.loads(r[i:]))
    except Exception: print(k,t,r[:300]); return
    print('%s %.1f shot %s eye %s dir %s at %s'%(k,t,d['shot'],d['own'],d['dir'],d['at']))
    for q in d['L']: print('   ',q.pop('lens'),'|',' | '.join('%s: %s'%(n,v) for n,v in q.items()))
