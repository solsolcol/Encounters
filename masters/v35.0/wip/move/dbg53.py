import sys
s=open(sys.argv[1],encoding='utf-8').read()
a="filmCut: (n, how) => { if (how !== 'draw') return; lodTick(); peopleLevels(); if (HIM53) HIM53.drawn(); },"
assert s.count(a)==1, s.count(a)
b="""filmCut: (n, how) => { if (how !== 'draw') return; lodTick(); peopleLevels(); if (HIM53) HIM53.drawn(); { const Z = cast.zavier, F = HIM53 && HIM53.film; if (F && F.name === 'open' && F.t > 5.8 && F.t < 6.7) { const E = camera.matrixWorld.elements, v = new THREE.Vector3(); Z.head.getWorldPosition(v); let o = []; Z.group.traverse(q => { if (q.isMesh) { let w = q, vis = true; while (w) { if (!w.visible) { vis = false; break; } w = w.parent; } if (vis) o.push([].concat(q.material).map(m => m.name || m.type).join('+') + (q.geometry.index ? q.geometry.index.count / 3 : 0) + (q.material.polygonOffset ? 'off' : '') + (q.layers.mask !== 1 ? 'L' + q.layers.mask : '')); } }); console.error('DBG ' + F.t.toFixed(2) + ' fov ' + camera.fov.toFixed(0) + ' d ' + Math.hypot(E[12] - v.x, E[13] - v.y, E[14] - v.z).toFixed(2) + ' f' + Z.force + ' s' + Z.lvShown + ' :' + o.join(' ')); } } },"""
open(sys.argv[2],'w',encoding='utf-8').write(s.replace(a,b))
