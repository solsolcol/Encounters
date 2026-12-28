const FN = FILM('open'), film = FN[0], T = FN[1], v = new THREE.Vector3(), q = new THREE.Quaternion(), o = [];
const head = (n) => { const P = cast[n]; if (!P || !P.head) return null; P.group.updateWorldMatrix(true, true); P.head.getWorldPosition(v); P.head.getWorldQuaternion(q); const f = new THREE.Vector3(0, 0, 1).applyQuaternion(q); return [n, +v.x.toFixed(2), +v.z.toFixed(2), Math.round((Math.atan2(f.x, f.z) * 180 / Math.PI + 360) % 360), +(P.group.rotation.y * 180 / Math.PI).toFixed(0)]; };
for (const t of [15.7, 20, 21.5, 23.4, 29.9, 46.6, 50.8, 54.7, 60, 66, 70, 77.6, 79, 80, 80.45, 81, 82, 83.2]) { film.frame(t); o.push([t, ringTurn('ryan', t, T), ringBase('ryan', t, T) * 180 / Math.PI, head('ryan')]); }
return o;
