const R = [], f = (v) => +v.toFixed(3), P = cast.desmond, v = new THREE.Vector3();
const TS = []; for (let t = 0; t < 24; t += 0.5) TS.push(t);
/* his body round a place, over his whole rest take: the nearest any of his skin below `top` comes to a wall at x = wx (side s) */
const ext = (x, z, ry, top) => { const E = { x0: 9e9, x1: -9e9, z0: 9e9, z1: -9e9 }; for (const t of TS) { standF(P, x, z, ry, t); P.group.updateMatrixWorld(true); P.group.traverse(o => { if (!o.isSkinnedMesh || !o.visible) return; const n = o.geometry.attributes.position.count, st = Math.max(1, Math.floor(n / 1200)); for (let i = 0; i < n; i += st) { o.getVertexPosition(i, v); v.applyMatrix4(o.matrixWorld); if (v.y > top) continue; E.x0 = Math.min(E.x0, v.x); E.x1 = Math.max(E.x1, v.x); E.z0 = Math.min(E.z0, v.z); E.z1 = Math.max(E.z1, v.z); } }); } return E; };
const say = (w, E, x, z) => R.push(w + ': x ' + f(E.x0 - x) + ' to ' + f(E.x1 - x) + ', z ' + f(E.z0 - z) + ' to ' + f(E.z1 - z));
let x = FL5.x + 0.42, z = FL5.z + CAR.z0 + 0.65; say('car, facing out', ext(x, z, Math.PI, 2.2), x, z);
const ZA = [LOB.x - 3.25, EYE, LOB.z - 3.5]; x = LOB.x - 3.12; z = LOB.z - 4.32; say('counter, to the lens (below its 1.2 m)', ext(x, z, faceTo(x, z, ZA[0], ZA[2]), 1.2), x, z); say('counter, facing it', ext(x, z, -Math.PI / 2, 1.2), x, z);
const E214 = [R214.x + 5.35, EYE, R214.z - 2.95]; x = R214.x + 4.22; z = R214.z - 4.6; say('214, to the lens (below the beds 0.6)', ext(x, z, faceTo(x, z, E214[0], E214[2]), 0.6), x, z);
/* the lobby car's own walls, as drawn: rays from his chest to each side */
const ray = new THREE.Raycaster(); ray.camera = camera; const hits = (o, d, w) => { ray.set(o, d); ray.far = 1.5; const h = ray.intersectObjects(world.children, true).filter(q => q.object.visible && !(q.object.isSkinnedMesh)); R.push(w + ': ' + (h.length ? f(h[0].distance) + ' ' + (h[0].object.name || h[0].object.parent && h[0].object.parent.name || '?') : 'nothing in 1.5 m')); };
scene.updateMatrixWorld(true); const DL = STATION.lift.desmond; hits(new THREE.Vector3(DL.x, 1.1, DL.z), new THREE.Vector3(1, 0, 0), 'lobby car, from him to +x'); hits(new THREE.Vector3(DL.x, 1.1, DL.z), new THREE.Vector3(-1, 0, 0), 'to -x'); hits(new THREE.Vector3(FL5.x + 0.42, 1.1, FL5.z + CAR.z0 + 0.65), new THREE.Vector3(1, 0, 0), 'fifth car, from him to +x');
hits(new THREE.Vector3(LOB.x - 3.12, 1.0, LOB.z - 4.32), new THREE.Vector3(-1, 0, 0), 'from him to the counter, 1.0 m up');
R.push('rest take ' + (P.rest && P.rest.take) + ', its length ' + (P.acts && P.acts[P.rest && P.rest.take] && f(P.acts[P.rest.take].getClip().duration)));
return R.join('\n');
