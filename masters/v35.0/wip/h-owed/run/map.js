const B = E.blockers, G = E.groundAt || (() => 0), out = [], me = E.yaw.position; const X0 = 1.6, X1 = 7.7, Z0 = -29.0, Z1 = -23.4, ST = 0.1;
const hit = (x, z) => { const y = 1 + G(x, z); for (const b of B) if (x >= b.min.x && x <= b.max.x && z >= b.min.z && z <= b.max.z && y >= b.min.y && y <= b.max.y) return true; return false; };
for (let z = Z1; z >= Z0; z -= ST) { let l = z.toFixed(1).padStart(6) + ' '; for (let x = X0; x <= X1; x += ST) l += hit(x, z) ? '#' : '.'; out.push(l); }
const near = []; for (const b of B) if (b.max.x > 5.4 && b.min.x < 7.6 && b.max.z > -26.5 && b.min.z < -23.4 && b.min.y < 1 && b.max.y > 1) near.push([b.min.x, b.max.x, b.min.z, b.max.z].map(v => +v.toFixed(2)).join(' ')); return out.join('\n') + '\n' + near.join('\n');
