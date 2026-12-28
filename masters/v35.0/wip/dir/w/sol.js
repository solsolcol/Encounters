const o = { v: [], f: [], t: [], h: [] }, W = [['v', -7, 5, 92, 105], ['f', -9, 9, -182, -164], ['t', 5, 16, -24, 8]];
const bl = blockers();
o.n = bl.length; o.keys = bl[0] ? Object.keys(bl[0]) : null;
for (const b of bl) { const c = b.min ? [(b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2, (b.max.x - b.min.x) / 2, (b.max.z - b.min.z) / 2, b.min.y, b.max.y] : [b.x, b.z, b.hx || b.hw || b.w / 2 || b.r, b.hz || b.hd || b.d / 2 || b.r, 0, b.h || 9]; for (const [k, x0, x1, z0, z1] of W) if (c[0] > x0 && c[0] < x1 && c[1] > z0 && c[1] < z1) o[k].push(c.map(v => v == null ? null : +(+v).toFixed(2))); }
return JSON.stringify(o);
