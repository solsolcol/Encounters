const out = []; const near = (x, z, r) => solids.filter(b => { const c = b.box || b; const mn = c.min || {x: c.x0, z: c.z0}, mx = c.max || {x: c.x1, z: c.z1}; return mn && x > mn.x - r && x < mx.x + r && z > mn.z - r && z < mx.z + r; });
return JSON.stringify({ typ: typeof solids, FL5, LOB, CAR, COR: { zl: COR.zl, wall: COR.wall }, st: STATION.lift });
