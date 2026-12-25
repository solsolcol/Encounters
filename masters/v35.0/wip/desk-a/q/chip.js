const [X, T] = FILM('endA'), out = []; X.frame(205); camera.updateMatrixWorld(true); const e = new THREE.Vector3().setFromMatrixPosition(camera.matrixWorld);
const all = []; scene.updateMatrixWorld(true); scene.traverseVisible(o => { if (o.isMesh && o.geometry && o.geometry.attributes.position && !o.isSkinnedMesh) all.push(o); }); out.push(all.length + ' things');
const MA = WORLD.ROOMS.r1203.mirror.at, zw = MA.z !== undefined ? MA.z : MA[2]; out.push("glass " + JSON.stringify(MA));
for (const [nx, ny] of [[.656, .419], [.64, .42], [.67, .42], [.65, .43], [.65, .41], [.60, .42], [.63, .40]]) {
  const d = new THREE.Vector3(nx, ny, .5).unproject(camera).sub(e).normalize(), k = (zw - e.z) / d.z, h = e.clone().addScaledVector(d, k), r = d.clone(); r.z = -r.z;
  const R = new THREE.Raycaster(h.clone().addScaledVector(r, .05), r, 0, 12); let best = []; try { best = R.intersectObjects(all, false).slice(0, 2); } catch (x) { out.push('ray ' + x.message); }
  out.push(nx + ',' + ny + ' on the glass ' + h.x.toFixed(2) + ' ' + h.y.toFixed(2) + ' then ' + best.map(b => { let q = b.object, n = []; while (q && n.length < 4) { if (q.name) n.push(q.name); q = q.parent; } const c = [].concat(b.object.material)[0]; return b.distance.toFixed(2) + ' m ' + n.join(' < ') + ' mat ' + (c && (c.name || (c.color && c.color.getHexString()))) + ' at ' + [b.point.x, b.point.y, b.point.z].map(v => v.toFixed(2)); }).join(' | ')); }
return out.join('\n');
