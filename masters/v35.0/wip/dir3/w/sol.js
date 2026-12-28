const o = { r304: [], r508: [], lob: [], car: [] }, W = [['r304', 1, 6.2, -7, -2], ['r508', 1, 6.2, -75, -70], ['lob', -6, 6, 50, 66], ['car', -1, 1, -60, -53]];
for (const b of blockers()) { if (!b.min || b.isEmpty()) continue; const c = [b.min.x, b.max.x, b.min.z, b.max.z, b.max.y]; for (const [k, x0, x1, z0, z1] of W) if ((c[0] + c[1]) / 2 > x0 && (c[0] + c[1]) / 2 < x1 && (c[2] + c[3]) / 2 > z0 && (c[2] + c[3]) / 2 < z1) o[k].push(c.map(v => +v.toFixed(2))); }
const T = {}; for (const [n, q] of [['pim', cast.pim], ['desmond', cast.desmond], ['lily', cast.lily]]) T[n] = q && q.acts ? Object.keys(q.acts) : null;
o.takes = T; o.bed = things.bag ? [things.bag.position.x, things.bag.position.z] : Object.keys(things).slice(0, 60);
return JSON.stringify(o);
