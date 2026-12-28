const o = {}; o.CROWN = CROWN.slice(0, 6).map(c => [c.x, c.y, c.z, c.r].map(v => v == null ? null : +v.toFixed(2))); o.limb = CST.limb; o.fern = CST.fern; o.sil = (HILL54.silMain ? HILL54.sil.slice(0, HILL54.silMain) : HILL54.sil).map(p => p.map(v => +v.toFixed(1))); o.keys = Object.keys(HILL54);
const [film, T] = FILM('turn'); film.frame(8.5); camera.updateMatrixWorld(true); const v = new THREE.Vector3(); camera.getWorldPosition(v); o.above = v.toArray().map(q => +q.toFixed(2)); o.aboveYaw = YAW(); o.fov = camera.fov;
o.taxi = []; ctx.scene.traverse(n => { if (/taxi/i.test(n.name || '')) { n.getWorldPosition(v); o.taxi.push([n.name, ...v.toArray().map(q => +q.toFixed(1))]); } }); o.taxi = o.taxi.slice(0, 4);
o.pour = [POUR.at, POUR.end || null, Object.keys(POUR)]; o.stool = MORNAT.stool;
return JSON.stringify(o);
