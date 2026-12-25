import json,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
def spec(n,key,film,ts,**k): json.dump({"key":key,"film":film,"shots":[{"t":t} if not isinstance(t,dict) else t for t in ts],**k},open(D+n+'.json','w'))
spec('s_ch5B','ch5','endB',[1.5,3,10,17,20,22])
spec('s_ch5D','ch5','endD',[2.4,4,6,9,11,13,18,26,30,36,43])
spec('s_ch5A','ch5','endA',[15,19,21,23,25,28,30.8,31.6,33,35])
spec('s_ch4D','ch4','endD',[4.2,5,12,20,31,34,41,44.2])
spec('s_ch4B','ch4','endB',[5.5,7,10,18.5,22.5,24.5,31])
spec('s_ch4C','ch4','endC',[20,24.5,26,27.5,29,31,33.5,36])
spec('s_ch2A','ch2','endA',[3.9,4.4,4.8,5.2,5.6,6.2])
spec('s_e2c1I','e2c1','intro',[38.6,40,42.6,43.4,44.2,45,46.2])
spec('s_e3c1A','e3c1','endA',[1,2.5,3.5,5,7,9,11.5])
spec('s_e3c1D','e3c1','endD',[3.5,7,11,15,19])
spec('s_e2c4B','e2c4','endB',[4,8,12,14.5,16,17.5])
spec('s_e2c4C','e2c4','endC',[3,7,10,13,15,17.5])
spec('s_e2c5C','e2c5','endC',[19,21,22,23,25])
MS="(() => { const E = window.__enc, S = E.stage, nb = S.sleepers.find(o => o.bed.x < 0 && Math.abs(o.bed.z - 1.5) < 0.01), o = nb.obj, V = E.camera.position.constructor, v = new V(); window.__ms = () => { o.updateWorldMatrix(true, true); let lo = 9, hi = -9, x0 = 9, x1 = -9, z0 = 9, z1 = -9, ends = []; o.traverse(m => { if (!m.isMesh) return; const p = m.geometry.attributes.position; if (m.isSkinnedMesh) m.skeleton.update(); for (let i = 0; i < p.count; i += 5) { m.getVertexPosition ? m.getVertexPosition(i, v) : v.fromBufferAttribute(p, i); v.applyMatrix4(m.matrixWorld); if (v.y < lo) lo = v.y; if (v.y > hi) hi = v.y; x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); z0 = Math.min(z0, v.z); z1 = Math.max(z1, v.z); ends.push([v.x, v.y]); } }); const n = 8, w = (x1 - x0) / n, low = Array(n).fill(9); for (const [x, y] of ends) { const k = Math.min(n - 1, Math.floor((x - x0) / w)); if (y < low[k]) low[k] = y; } let hb = null; o.traverse(q => { if (!hb && /head/i.test(q.name)) hb = q; }); const h = new V(); if (hb) hb.getWorldPosition(h); const r = (a) => a.map(q => +q.toFixed(3)); return { lo: +lo.toFixed(3), hi: +hi.toFixed(3), x: r([x0, x1]), z: r([z0, z1]), low: r(low), head: r([h.x, h.y, h.z]), rot: r([o.rotation.x, o.rotation.y, o.rotation.z]), pos: r([o.position.x, o.position.y, o.position.z]), grp: r(o.parent.position.toArray()), gry: +o.parent.rotation.y.toFixed(3), scale: o.scale.x }; }; return { bed: [nb.bed.x, nb.bed.z, nb.bed.head], BED: S.BED, his: [S.hisBed.x, S.hisBed.z], eye: [E.yaw.position.x, E.yaw.position.y, E.yaw.position.z, E.yaw.rotation.y].map(q => +q.toFixed(3)), m: window.__ms() }; })()"
spec('s_e2c1C','e2c1','endC',[{"t":1,"js":MS}]+[{"t":t,"js":"window.__ms()"} for t in (4,6.4,7.0,7.6,8.4,9.6,10.6,11.6,12.6,14)],files={"old":""})
print(' '.join(sorted(f for f in os.listdir(D) if f.startswith('s_'))))
